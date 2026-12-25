//! AWS App Builder: build AWS app modules into their own jars.
//!
//! Adds Tools > Build Artifacts. Modules are discovered from the project's
//! `apps/install/*` folders that contain Java sources in `src/`, so a newly
//! added module appears without touching this plugin. The build itself
//! (javac + jar) runs from Rust: no script file in the project is needed.

use openidea_plugin::{Error, Invocation, NotificationLevel, PickItem, Plugin, Project, Task, host, register_plugin};

const OUTPUT_CHANNEL: &str = "Build Artifacts";
const LIST_TITLE: &str = "Build Artifacts - 选择要构建的应用";
const ALL_KEY: &str = "all";
const ALL_LABEL: &str = "全部应用";

#[derive(Clone)]
struct Module {
    id: String,
    name: String,
}

#[derive(Default)]
struct AppBuilder;

fn normalize_path(path: &str) -> String {
    path.replace('\\', "/")
}

fn relative_after(path: &str, marker: &str) -> Option<String> {
    let p = normalize_path(path);
    let idx = p.find(marker)?;
    Some(p[idx + marker.len()..].to_owned())
}

fn fnv1a(parts: &[&str]) -> u64 {
    let mut hash: u64 = 0xcbf2_9ce4_8422_2325;
    for part in parts {
        for byte in part.as_bytes() {
            hash ^= u64::from(*byte);
            hash = hash.wrapping_mul(0x0000_0100_0000_01b3);
        }
        hash ^= 0xff;
        hash = hash.wrapping_mul(0x0000_0100_0000_01b3);
    }
    hash
}

fn extract_xml_name(xml: &str) -> Option<String> {
    let start = xml.find("<name>")? + "<name>".len();
    let end = xml[start..].find("</name>")? + start;
    let name = xml[start..end].trim();
    if name.is_empty() { None } else { Some(name.to_owned()) }
}

fn extract_quoted_jars(text: &str) -> Vec<String> {
    let mut jars = Vec::new();
    let bytes = text.as_bytes();
    let mut i = 0;
    while i < bytes.len() {
        let quote = bytes[i];
        if quote == b'\'' || quote == b'"' {
            let start = i + 1;
            let mut j = start;
            while j < bytes.len() && bytes[j] != quote {
                j += 1;
            }
            if j < bytes.len() {
                if let Ok(value) = std::str::from_utf8(&bytes[start..j]) {
                    if value.to_ascii_lowercase().ends_with(".jar") {
                        jars.push(normalize_path(value));
                    }
                }
                i = j + 1;
                continue;
            }
        }
        i += 1;
    }
    jars
}

fn extract_jdk(text: &str) -> Option<String> {
    let idx = text.find("jdk = \"")? + "jdk = \"".len();
    let end = text[idx..].find('"')? + idx;
    let jdk = text[idx..end].trim();
    if jdk.is_empty() { None } else { Some(jdk.to_owned()) }
}

/// Reads the JDK chosen for the module in Project Structure (`settings.toml`),
/// falling back to the project-wide `[languages.java]` JDK.
fn module_jdk(settings: &str, module: &str) -> Option<String> {
    let key = format!("\"apps/install/{module}\"");
    if let Some(idx) = settings.find(&key) {
        let end = (idx + 500).min(settings.len());
        if let Some(jdk) = extract_jdk(&settings[idx..end]) {
            return Some(normalize_path(&jdk));
        }
    }
    if let Some(idx) = settings.rfind("[languages.java]") {
        if let Some(jdk) = extract_jdk(&settings[idx..]) {
            return Some(normalize_path(&jdk));
        }
    }
    extract_jdk(settings).map(|jdk| normalize_path(&jdk))
}

fn extract_language_level(text: &str) -> Option<String> {
    let marker = "languageLevel = \"";
    let idx = text.find(marker)? + marker.len();
    let end = text[idx..].find('"')? + idx;
    let level = text[idx..end].trim();
    if level.is_empty() { None } else { Some(level.to_owned()) }
}

fn normalize_language_level(level: &str) -> String {
    let level = level.trim();
    if level.is_empty() {
        return "1.8".to_owned();
    }
    if level.starts_with("1.") {
        return level.to_owned();
    }
    if level.chars().all(|c| c.is_ascii_digit()) {
        if let Ok(n) = level.parse::<u32>() {
            // javac 8 spells levels 1.8; older-style "8" is accepted from settings.
            if n <= 8 {
                return format!("1.{n}");
            }
        }
    }
    level.to_owned()
}

/// Reads the module's language level from `settings.toml`, falling back to
/// the project-wide `[languages.java]` level.
fn module_language_level(settings: &str, module: &str) -> String {
    let key = format!("\"apps/install/{module}\"");
    if let Some(idx) = settings.find(&key) {
        let end = (idx + 500).min(settings.len());
        if let Some(level) = extract_language_level(&settings[idx..end]) {
            return normalize_language_level(&level);
        }
    }
    if let Some(idx) = settings.rfind("[languages.java]") {
        if let Some(level) = extract_language_level(&settings[idx..]) {
            return normalize_language_level(&level);
        }
    }
    extract_language_level(settings)
        .map(|level| normalize_language_level(&level))
        .unwrap_or_else(|| "1.8".to_owned())
}

fn is_windows_path(path: &str) -> bool {
    let bytes = path.as_bytes();
    (bytes.len() >= 2 && bytes[0].is_ascii_alphabetic() && bytes[1] == b':')
        || path.starts_with("//")
        || path.starts_with("\\\\")
}

fn jdk_bin(jdk: &str, tool: &str) -> String {
    let file = if is_windows_path(jdk) {
        format!("{tool}.exe")
    } else {
        tool.to_owned()
    };
    format!("{}/bin/{file}", jdk.trim_end_matches(['/', '\\']))
}

fn cmd_arg_safe(arg: &str) -> bool {
    !arg.is_empty()
        && arg
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || "/\\.:-_+=@,".contains(c))
}

/// Runs a tool under the module's JDK through the platform launcher (`cmd` on
/// Windows, `sh` on Unix), so the JDK path is not baked into the manifest's
/// `process:` capabilities. Arguments that need quoting go through environment
/// variables because Windows escapes literal quotes passed to `cmd /c`.
fn launcher_command(jdk: &str, tool: &str, args: &[String]) -> Result<host::Command, Error> {
    let exe = jdk_bin(jdk, tool);
    if is_windows_path(jdk) {
        const PREFIX: &str = "TOJOY_BUILD_ARTIFACTS";
        let exe_var = format!("{PREFIX}_EXE");
        let mut envs: Vec<(String, String)> = vec![(exe_var.clone(), format!("\"{exe}\""))];
        let mut parts: Vec<String> = vec![format!("%{exe_var}%")];
        let mut index = 0usize;
        for arg in args {
            if cmd_arg_safe(arg) {
                parts.push(arg.clone());
            } else {
                let name = format!("{PREFIX}_{index}");
                index += 1;
                envs.push((name.clone(), format!("\"{}\"", arg.replace('"', ""))));
                parts.push(format!("%{name}%"));
            }
        }
        if envs.len() > 64 {
            return Err("too many quoted arguments for the command launcher".into());
        }
        let line = parts.join(" ");
        let mut cmd = host::Command::new("cmd").args(["/d", "/s", "/c", line.as_str()]);
        for (name, value) in envs {
            cmd = cmd.env(&name, &value);
        }
        Ok(cmd)
    } else {
        // `sh -c 'exec "$0" "$@"' <exe> args...` keeps the executable path and
        // arguments separated from shell parsing.
        let mut sh_args: Vec<String> = vec!["-c".to_owned(), "exec \"$0\" \"$@\"".to_owned(), exe];
        sh_args.extend(args.iter().cloned());
        Ok(host::Command::new("sh").args(sh_args))
    }
}

fn module_from_source_path(path: &str) -> Option<String> {
    let p = normalize_path(path);
    let marker = "apps/install/";
    let idx = p.find(marker)? + marker.len();
    let rest = &p[idx..];
    let end = rest.find("/src/")?;
    let id = &rest[..end];
    if id.is_empty() { None } else { Some(id.to_owned()) }
}

impl AppBuilder {
    fn discover_modules(project: &Project) -> Result<Vec<Module>, Error> {
        let files = project.find_files("apps/install/*/src/**/*.java", 100_000)?;
        let mut ids: Vec<String> = files
            .iter()
            .filter_map(|f| module_from_source_path(f))
            .collect();
        ids.sort();
        ids.dedup();
        if ids.is_empty() {
            return Err("apps/install 下没有包含 Java 源码的模块".into());
        }

        let mut modules = Vec::new();
        for id in ids {
            let manifest = format!("apps/install/{id}/manifest.xml");
            let name = project
                .read_file(&manifest)
                .ok()
                .and_then(|xml| extract_xml_name(&xml))
                .unwrap_or_else(|| id.clone());
            modules.push(Module { id, name });
        }
        Ok(modules)
    }

    fn classpath(project: &Project, module: &str, all_ids: &[String]) -> Vec<String> {
        let mut jars = Vec::new();

        // OpenIDEA's project libraries list covers bin/lib (ignored by git, so
        // find_files does not see it) and bin/jdbc.
        if let Ok(settings) = project.read_file(".openidea/settings.toml") {
            jars.extend(extract_quoted_jars(&settings));
        }

        // Module-local jars, including ones not listed in settings yet.
        if let Ok(found) = project.find_files(&format!("apps/install/{module}/lib/*.jar"), 5000) {
            jars.extend(found.into_iter().map(|p| normalize_path(&p)));
        }

        let app_jars: Vec<String> = all_ids.iter().map(|id| format!("{id}.jar")).collect();
        jars.retain(|jar| {
            let file_name = jar.rsplit('/').next().unwrap_or(jar);
            !app_jars.iter().any(|app| app.eq_ignore_ascii_case(file_name))
        });
        jars.sort();
        jars.dedup();
        jars
    }

    fn write_arg_files(
        project: &Project,
        module: &str,
        sources: &[String],
        cp: &[String],
    ) -> Result<(String, Option<String>), Error> {
        let arg_dir = format!("out/build-apps/_args/{module}");
        let src_arg = format!("{arg_dir}/sources.txt");
        let mut src_text = String::new();
        for source in sources {
            src_text.push('"');
            src_text.push_str(&normalize_path(source));
            src_text.push_str("\"\n");
        }
        project.write_file(&src_arg, &src_text)?;

        if cp.is_empty() {
            return Ok((src_arg, None));
        }
        let cp_arg = format!("{arg_dir}/classpath.txt");
        let cp_text = format!("-cp \"{}\"\n", cp.join(";"));
        project.write_file(&cp_arg, &cp_text)?;
        Ok((src_arg, Some(cp_arg)))
    }

    fn run_streaming(
        project: &Project,
        cmd: &host::Command,
        task: &Task,
    ) -> Result<(Option<i32>, String), Error> {
        let child = host::start(cmd, Some(project))?;
        let mut combined = String::new();
        loop {
            if task.is_cancelled() {
                let _ = child.kill();
                return Err(Error::Cancelled);
            }
            let chunk = child.wait(400)?;
            if !chunk.stdout.is_empty() {
                let _ = host::output_append(OUTPUT_CHANNEL, &chunk.stdout);
                combined.push_str(&chunk.stdout);
            }
            if !chunk.stderr.is_empty() {
                let _ = host::output_append(OUTPUT_CHANNEL, &chunk.stderr);
                combined.push_str(&chunk.stderr);
            }
            if let Some(code) = chunk.status {
                while let Ok(tail) = child.poll(65536) {
                    if !tail.stdout.is_empty() {
                        let _ = host::output_append(OUTPUT_CHANNEL, &tail.stdout);
                        combined.push_str(&tail.stdout);
                    }
                    if !tail.stderr.is_empty() {
                        let _ = host::output_append(OUTPUT_CHANNEL, &tail.stderr);
                        combined.push_str(&tail.stderr);
                    }
                    if tail.stdout.is_empty() && tail.stderr.is_empty() {
                        break;
                    }
                }
                return Ok((Some(code), combined));
            }
        }
    }

    fn last_error_line(output: &str) -> String {
        output
            .lines()
            .rev()
            .find(|l| !l.trim().is_empty())
            .unwrap_or("build failed")
            .trim()
            .to_owned()
    }

    fn run_build(
        project: &Project,
        module: &Module,
        all_ids: &[String],
    ) -> Result<Option<String>, Error> {
        let label = &module.name;
        let id = &module.id;
        let title = format!("Build Artifacts: {label} ({id})");
        let _ = host::output_append(OUTPUT_CHANNEL, &format!("\n===== Build {label} ({id}) =====\n"));

        let task = host::begin_task(&title, true);
        task.report(0, Some(2), Some(&format!("compiling {label}...")));

        let glob = format!("apps/install/{id}/src/**/*.java");
        let mut sources = project.find_files(&glob, 100_000)?;
        if sources.is_empty() {
            let msg = format!("{label} 没有 Java 源码");
            host::notify(NotificationLevel::Error, "Build Artifacts", &msg);
            return Err(msg.into());
        }
        sources.sort();

        // A fingerprint of the source list keeps output from a previous naming
        // (after a file is renamed or removed) out of the new jar.
        let normalized_sources: Vec<String> = sources.iter().map(|s| normalize_path(s)).collect();
        let hash_input: Vec<&str> = normalized_sources.iter().map(String::as_str).collect();
        let hash = fnv1a(&hash_input);
        let out_rel = format!("out/build-apps/{id}-{hash:016x}");
        let jar_rel = format!("apps/install/{id}/lib/{id}.jar");

        // Create the output directory, module lib directory and arg files
        // through project.write (it creates missing directories).
        project.write_file(&format!("{out_rel}/.openidea-build"), "")?;
        if !project.exists(&format!("apps/install/{id}/lib"))? {
            project.write_file(&format!("apps/install/{id}/lib/.keep"), "")?;
        }

        let cp = Self::classpath(project, id, all_ids);
        let (src_arg, cp_arg) = Self::write_arg_files(project, id, &sources, &cp)?;

        let settings = project.read_file(".openidea/settings.toml").unwrap_or_default();
        let jdk = module_jdk(&settings, id).ok_or_else(|| {
            format!("无法从 .openidea/settings.toml 读取模块 {id} 的 JDK 配置")
        })?;
        let language_level = module_language_level(&settings, id);

        let mut javac_args: Vec<String> = vec![
            "-J-Duser.language=en".to_owned(),
            "-J-Duser.country=US".to_owned(),
            "-encoding".to_owned(),
            "UTF-8".to_owned(),
            "-source".to_owned(),
            language_level.clone(),
            "-target".to_owned(),
            language_level,
            "-nowarn".to_owned(),
            "-d".to_owned(),
            out_rel.clone(),
        ];
        if let Some(cp_arg) = cp_arg {
            javac_args.push(format!("@{cp_arg}"));
        }
        javac_args.push(format!("@{src_arg}"));

        let javac_cmd = launcher_command(&jdk, "javac", &javac_args)?;
        let (status, output) = Self::run_streaming(project, &javac_cmd, &task)?;
        if status != Some(0) {
            let msg = format!("{label} 编译失败 (exit {status:?}): {}", Self::last_error_line(&output));
            host::notify(NotificationLevel::Error, "Build Artifacts", &msg);
            return Err(msg.into());
        }

        task.report(1, Some(2), Some(&format!("packaging {label}...")));

        // Top-level package directories to put in the jar (skips the marker file).
        let marker = format!("apps/install/{id}/src/");
        let mut top_dirs: Vec<String> = sources
            .iter()
            .filter_map(|s| relative_after(s, &marker))
            .filter_map(|rel| rel.split('/').next().map(str::to_owned))
            .filter(|part| !part.is_empty())
            .collect();
        top_dirs.sort();
        top_dirs.dedup();

        let mut jar_args: Vec<String> = vec![
            "cMf".to_owned(),
            jar_rel.clone(),
            "-C".to_owned(),
            out_rel.clone(),
        ];
        if top_dirs.is_empty() {
            jar_args.push(".".to_owned());
        } else {
            jar_args.extend(top_dirs);
        }
        let jar_cmd = launcher_command(&jdk, "jar", &jar_args)?;
        let (status, output) = Self::run_streaming(project, &jar_cmd, &task)?;
        if status != Some(0) {
            let msg = format!("{label} 打包失败 (exit {status:?}): {}", Self::last_error_line(&output));
            host::notify(NotificationLevel::Error, "Build Artifacts", &msg);
            return Err(msg.into());
        }

        // Copy non-Java resources from src into the jar, like the previous script.
        if let Ok(resources) = project.find_files(&format!("apps/install/{id}/src/**/*"), 20_000) {
            let mut res_rels: Vec<String> = resources
                .iter()
                .filter(|p| {
                    let lower = p.to_ascii_lowercase();
                    !lower.ends_with(".java") && !lower.ends_with(".iml")
                })
                .filter_map(|p| relative_after(p, &marker))
                .collect();
            res_rels.sort();
            res_rels.dedup();

            let src_rel = format!("apps/install/{id}/src");
            for chunk in res_rels.chunks(40) {
                let mut upd_args: Vec<String> = vec!["uf".to_owned(), jar_rel.clone()];
                for rel in chunk {
                    upd_args.push("-C".to_owned());
                    upd_args.push(src_rel.clone());
                    upd_args.push(rel.clone());
                }
                let upd_cmd = launcher_command(&jdk, "jar", &upd_args)?;
                let (status, output) = Self::run_streaming(project, &upd_cmd, &task)?;
                if status != Some(0) {
                    let msg = format!(
                        "{label} 打包资源失败 (exit {status:?}): {}",
                        Self::last_error_line(&output)
                    );
                    host::notify(NotificationLevel::Error, "Build Artifacts", &msg);
                    return Err(msg.into());
                }
            }
        }

        task.report(2, Some(2), Some("done"));

        let msg = format!("{label} 构建成功");
        host::notify(NotificationLevel::Info, "Build Artifacts", &msg);
        let _ = host::output_append(OUTPUT_CHANNEL, &format!("\n-> {jar_rel}\n"));
        Ok(Some(msg))
    }
}

impl Plugin for AppBuilder {
    fn run_command(
        &mut self,
        id: &str,
        ctx: &Invocation,
        _arg: Option<&str>,
    ) -> Result<Option<String>, Error> {
        if id != "build-artifacts" {
            return Err(Error::NotFound(format!("unknown command: {id}")));
        }

        let project = ctx
            .project()
            .ok_or_else(|| Error::Invalid("没有打开的项目".to_owned()))?;

        let modules = Self::discover_modules(&project)?;
        let all_ids: Vec<String> = modules.iter().map(|m| m.id.clone()).collect();

        let mut items = vec![PickItem::new(ALL_KEY, ALL_LABEL).description("构建全部应用模块")];
        for module in &modules {
            let label = if module.name == module.id { &module.id } else { &module.name };
            items.push(PickItem::new(&module.id, label).description(&module.id));
        }
        let Some(key) = host::pick(LIST_TITLE, &items)? else {
            return Ok(None);
        };

        if key == ALL_KEY {
            let mut last = None;
            for module in &modules {
                last = Self::run_build(&project, module, &all_ids)?;
            }
            Ok(last)
        } else {
            let module = modules
                .iter()
                .find(|m| m.id == key)
                .ok_or_else(|| Error::NotFound(format!("unknown module: {key}")))?;
            Self::run_build(&project, module, &all_ids)
        }
    }
}

register_plugin!(AppBuilder);
