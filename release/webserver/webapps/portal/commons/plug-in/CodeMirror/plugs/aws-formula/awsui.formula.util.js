//初始化TextMarker标签
function createSpan(id, name, type) {
	//初始化标记
	var span = document.createElement("span");
	span.setAttribute("awsui-qtip", "text:'" + id + "'");
	span.setAttribute("class", "CodeMirror-widget cm-field-" + type);
	span.setAttribute("data-field", id);
	if (window.isYijingWechat && type == "User") {
		if (name.indexOf("ww-open-data")>-1) {
			span.innerHTML = "<span class=\"cm-field cm-field-" + type + "\">" + name + "</span>";
		} else {
			span.innerHTML = "<span class=\"cm-field cm-field-" + type + "\">" + "<ww-open-data type='userName' openid =" + name + "></ww-open-data>" + "</span>";
		}
	} else if (window.isYijingWechat && type == "Department") {
		if (name.indexOf("ww-open-data")>-1) {
			span.innerHTML = "<span class=\"cm-field cm-field-" + type + "\">" + name + "</span>";
		} else {
			span.innerHTML = "<span class=\"cm-field cm-field-" + type + "\">" + "<ww-open-data type='departmentName' openid =" + name + "></ww-open-data>" + "</span>";
		}
	} else {
		span.innerHTML = "<span class=\"cm-field cm-field-" + type + "\">" + name + "</span>";
	}
	return span;
}

//解析公式 str:需要解析的字符串  editor:赋值的编辑器
function initFormulaEditor(str, editor) {
	var editorValue = [], n = [];
	if (str) {
		var s = str.split("\n");
		forEach(s, function (t, s) {
			var r = "", o = s.split(/(@form\([0-9a-zA-Z._]+,[0-9a-zA-Z._]+\))|(%_[0-9a-zA-Z._]+_%)|(\$\[[0-9a-zA-Z._]+\])|(#\[[0-9a-zA-Z._]+\])|(@form\(|@gridFirst\(|@gridLast\(|@gridSum\(|@gridAvg\(|@gridMax\(|@gridMin\()+([0-9a-zA-Z._]+,[0-9a-zA-Z._]+(?=,|\)))|(\\,|\\\(|\\\)|\\\\)|(@processVar\([\u4e00-\u9fa5_a-zA-Z0-9]+\))|(@env\([\u4e00-\u9fa5_a-zA-Z0-9]+[\,(ext1|ext2|ext3)]*\))|(@[uid|companyId|departmentId|roleId|teamId]+\([0-9,A-z._-]+\))/g).filter(Boolean);
			forEach(o, function (editorValue, s) {
				if (isNull(s)) return;
				var o, l = "BOITEMNAME", c;
				if (/^(@form\([0-9a-zA-Z._]+\,[0-9a-zA-Z._]+\))/.test(s)) {
					c = s.replace("@form(", "").replace(")", "").replace(",", ".");
					formulaLabelMap && (o = formulaLabelMap[c]);
					if (isNull(o)) {
						r += s;
						return;
					}
				} else if (/^(%_[0-9a-zA-Z._]+_%)/.test(s)) {
					c = s.replace("%_", "").replace("_%", "");
					formulaLabelMap && (o = formulaLabelMap[c]);
					if (isNull(o)) {
						r += s;
						return;
					}
					l = "common_field";
				} else if (/^\\,/.test(s)) {
					o = ",";
				} else if (/^\\\(/.test(s)) {
					o = "(";
				} else if (/^\\\)/.test(s)) {
					o = ")";
				} else if (/^\\\\/.test(s)) {
					o = "\\";
				} else if (/^(\$\[[0-9a-zA-Z._]+\])/.test(s)) {
					c = s.replace("$[", "").replace("]", "");
					var contextData = editor.getOption("contextData");
					if (typeof contextData != "undefined" && typeof contextData.data != "undefined" && $.inArray(contextData.data)) {
						var arr = contextData.data;
						for (var i = 0; i < arr.length; i++) {
							var arrElement = arr[i];
							if (typeof arrElement == "string" && arrElement.indexOf("$_BO_") > -1) {
								var id = arrElement.replace("$_BO_", "");
								if (id != null && formulaLabelMap[id] != null) {
									if (formulaLabelMap[id][c] != null) {
										o = formulaLabelMap[id][c];
										break;
									}
								}
							}
						}
					}
					if (typeof o == "undefined") {
						formulaLabelMap && (o = formulaLabelMap[c]);
					}
					if (isNull(o)) {
						r += s;
						return;
					}
					o = "$[" + o + "]";
					l = "source";
				} else if (/^(#\[[0-9a-zA-Z._]+\])/.test(s)) {
					c = s.replace("#[", "").replace("]", "");
					var contextData = editor.getOption("contextData");
					if (typeof contextData != "undefined" && typeof contextData.data != "undefined" && $.inArray(contextData.data)) {
						var arr2 = contextData.data;
						for (var j = 0; j < arr2.length; j++) {
							var arrElement2 = arr2[j];
							if (typeof arrElement2 == "string" && arrElement2.indexOf("#_BO_") > -1) {
								var id = arrElement2.replace("#_BO_", "");
								if (id != null && formulaLabelMap[id] != null) {
									if (formulaLabelMap[id][c] != null) {
										o = formulaLabelMap[id][c];
										break;
									}
								}
							}
						}
					}
					if (typeof o == "undefined") {
						c = s.replace("#[", "").replace("]", "");
						formulaLabelMap && (o = formulaLabelMap[c]);
					}
					if (isNull(o)) {
						r += s;
						return;
					}
					o = "#[" + o + "]";
					l = "target";
				} else if (/^([0-9a-zA-Z._]+,[0-9a-zA-Z._]+)/.test(s)) {
					c = s.replace(",", ".");
					formulaLabelMap && (o = formulaLabelMap[c]);
					if (isNull(o)) {
						r += s;
						return;
					}
					l = "BOITEMNAME_PARAM";
				} else if (/^(@processVar\([\u4e00-\u9fa5_a-zA-Z0-9]+\))/.test(s)) {
					o = s.replace("@processVar(", "").replace(")", "");
					if (isNull(o)) {
						r += s;
						return;
					}
					l = "common_field";
				} else if (/^(@env\([\u4e00-\u9fa5_a-zA-Z0-9]+[\,(ext1|ext2|ext3)]*\))/.test(s)) {
					o = s.replace("@env(", "").replace(")", "");
					if (isNull(o)) {
						r += s;
						return;
					}
					l = "ccVar";
				} else if (/^(@[uid|companyId|departmentId|roleId|teamId]+\([0-9,A-z._-]+\))/.test(s)) {
					c = s;
					formulaLabelMap && (o = formulaLabelMap[c]);
					if (isNull(o)) {
						r += s;
						return;
					}
					if (s.indexOf("uid") > -1) {
						l = "User";
					} else if (s.indexOf("companyId") > -1) {
						l = "Company";
					} else if (s.indexOf("departmentId") > -1) {
						l = "Department";
					} else if (s.indexOf("roleId") > -1) {
						l = "Role";
					} else if (s.indexOf("teamId") > -1) {
						l = "Team";
					} else {
					}
				} else {
					r += s;
					return;
				}
				h = CodeMirror.Pos(t, r.length);
				r += s;
				var p = CodeMirror.Pos(t, r.length);
				n.push({from: h, to: p, field: s, invalid: l, label: o});
			}), editorValue.push(r);
		});
	}
	editor.setValue(editorValue.join("\n")), forEach(n, function (t, i) {
		markField(i, editor);
	});
	try {
		bindWWOpenData();
	} catch (e) {
	}
}

function markField(e, editor) {
	editor.markText(e.from, e.to, {
		handleMouseEvents: !0,
		atomic: !0,
		replacedWith: createSpan(e.field, e.label, e.invalid)
	});
	CodeMirror.signal(editor.doc.cm, "endCompletion", editor.doc.cm);
}

function forEach(t, e) {
	if (Array.isArray(t) || t instanceof jQuery) for (var i = 0, a = t.length; i < a && !1 !== e.apply(t[i], [i, t[i]]); i++) ;
	else if (t && "object" == typeof t) for (var n in t) if (t.hasOwnProperty(n) && !1 === e.apply(t[n], [n, t[n]])) break;
}

function isNull(t) {
	return null == t;
}