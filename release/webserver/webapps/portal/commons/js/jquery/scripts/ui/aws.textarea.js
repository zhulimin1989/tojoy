document.write("<link rel=\"stylesheet\" href=\"../commons/plug-in/CodeMirror/5.58.3/lib/codemirror.css\" />");
document.write("<link rel=\"stylesheet\" href=\"../commons/js/jquery/themes/default/ui/aws.textarea.css\" />");
document.write("<link rel=\"stylesheet\" href=\"../commons/plug-in/CodeMirror/5.58.3/theme/eclipse.css\">");//eclipse
document.write("<link rel=\"stylesheet\" href=\"../commons/plug-in/CodeMirror/5.58.3/theme/dracula.css\">");
document.write("<link rel=\"stylesheet\" href=\"../commons/plug-in/CodeMirror/5.58.3/theme/idea.css\">");//idea
document.write("<script src=\"../commons/plug-in/CodeMirror/5.58.3/lib/codemirror.js\"></script>");
document.write("<script src=\"../commons/plug-in/CodeMirror/5.58.3/addon/edit/matchbrackets.js\"></script>");
document.write("<script src=\"../commons/plug-in/CodeMirror/5.58.3/addon/selection/active-line.js\"></script>");
document.write("<script src=\"../commons/plug-in/CodeMirror/5.58.3/mode/sql/sql.js\"></script>");
document.write("<link rel=\"stylesheet\" href=\"../commons/plug-in/CodeMirror/5.58.3/addon/hint/show-hint.css\" />");
document.write("<script src=\"../commons/plug-in/CodeMirror/5.58.3/addon/hint/show-hint.js\"></script>");
document.write("<script src=\"../commons/plug-in/CodeMirror/5.58.3/addon/hint/sql-hint.js\"></script>");
(function ($) {
	/**
	 *
	 * @param options 配置参数
	 * @param isFull  是否放大模式
	 * @returns {Function|*}
	 */
	$.fn.awsfullsql = function (options) {
		var isReadOnlyAppAuthFlag = false;
		try {
			if ((typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) || (typeof parent.isReadOnlyAppAuth != 'undefined' && parent.isReadOnlyAppAuth)) {
				isReadOnlyAppAuthFlag = true;
			}
		} catch (e) {
		}
		var tempFullSql = $(this);
		var autofocus = true;
		if (isReadOnlyAppAuthFlag) {
			autofocus = false;
		}
		var defaults = {
			mode: 'text/x-mariadb',
			styleActiveLine: true, // 当前行背景高亮
			autofocus: autofocus,//是否在初始化时自动获取焦点。默认情况是关闭的。但是，在使用textarea并且没有明确指定值的时候会被自动设置为true。
			smartIndent: true,//自动缩进
			lineNumbers: true,//是否在编辑器左侧显示行号。
			theme: "dracula",//theme 主题必须加相应的主题css
			lineWrapping: true,//在长行时文字是换行(wrap)还是滚动(scroll)，默认为滚动(scroll)
			matchBrackets: true,//括号匹配
			extraKeys: {"Ctrl": "autocomplete"},
			hintOptions: {
				tables: {
					users: ["name", "score", "birthDate"],
					countries: ["name", "population", "size"]
				}
			}
			// 自动提示配置
		};
		var isFull = false;
		var opt = defaults;
		//解析option
		if (options) {
			if (options.codeMirrorDef) {
				opt = $.extend(true, defaults, options.codeMirrorDef);
			}
			if (options.fullSqlDef) {
				isFull = options.fullSqlDef.isFull;
			}
		}
		var tempFullId = tempFullSql.attr("id");
		//var initWidth=tempFullSql.width();
		var initSqlTextArea = "<div style='position: relative;width: 100%;height: 120px;'>";
		initSqlTextArea += "<div class='leftDiv' style='float: left;width: 100%;'><textarea  id='" + tempFullId + "awssql' name='" + tempFullId + "awssql'  value='' class='awsui-textarea awsui-at'></textarea></div>";
		if (!isFull) {
			initSqlTextArea += "<div class='rightDiv' style='float: right;z-index: 4;position: relative;right: 17px;top: -32px;cursor: pointer;'><i  title='放大' class='awsui-iconfont fullscreen' style='color: #c2c2c2;font-size: 23px;'>&#xe800;</i></div>";
		} else {
			initSqlTextArea += "<div class='rightDiv' onclick='exitFullScreenDlg();' style='float: right;z-index: 4999;position: relative;right: 17px;top: -32px;cursor: pointer;'><span><i class='awsui-iconfont' style='color: #c2c2c2;font-size: 23px;' >&#xe7fe;</i></span></div>";
		}
		initSqlTextArea += "</div>";
		tempFullSql.after(initSqlTextArea);
		tempFullSql.hide();
		var sqlfulleditor;
		var sqlArea = $("#" + tempFullId + 'awssql');
		sqlfulleditor = CodeMirror.fromTextArea(sqlArea[0], opt);
		if (isReadOnlyAppAuthFlag) {
			sqlfulleditor.setOption("readOnly", true);
		} else {
			sqlfulleditor.on("keyup", function (cm, event) {
				//所有的字母和'$','{','.'在键按下之后都将触发自动完成
				if (!cm.state.completionActive &&
					((event.keyCode >= 65 && event.keyCode <= 90) || event.keyCode == 52 || event.keyCode == 219 || event.keyCode == 190)) {
					CodeMirror.commands.autocomplete(cm, null, {completeSingle: false});
				}
				tempFullSql.val(sqlfulleditor.getValue());
			});
		}
		if (tempFullSql.val()) {
			sqlfulleditor.setValue(tempFullSql.val());
		}
		$('.fullscreen').click(function () {
			var winHeight = window.screen.availHeight - 400;
			var winWidth = window.screen.availWidth - 400;
			var appId = "";
			try {
				if ($("#appId").length > 0) {
					var appId = $("#appId").val();
					if (appId == '' || appId.indexOf("<#") > -1) {
						appId = parent.$("#appId").val();
					}
				}
			} catch (e) {
			}
			var dlg = window.top.FrmDialog.open({
				width: winWidth,
				height: winHeight,
				id: "aws_sql_fullscreen_dlg",
				closable: false,
				url: './w',
				data: {
					sid: $("#sid").val(),
					cmd: "CONSOLE_COMMON_SQL_FULLSCREEN",
					sqlVal: sqlfulleditor.getValue(),
					appId: appId
				},
				onClose: function () {
					tempFullSql.val($(dlg.wrap).find('iframe').contents().find('#full_sql_dlg').val());
					sqlfulleditor.setValue($(dlg.wrap).find('iframe').contents().find('#full_sql_dlg').val());
				}
			});
		});
		//更改初始化高度
		sqlfulleditor.setSize('', '120px');
		if (isReadOnlyAppAuthFlag) {
			$('.CodeMirror-cursors').remove();
		}
		return sqlfulleditor;

	};
})(jQuery);