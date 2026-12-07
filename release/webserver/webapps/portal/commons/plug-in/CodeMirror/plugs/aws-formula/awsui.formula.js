document.write("<link rel=\"stylesheet\" href=\"../commons/plug-in/CodeMirror/plugs/aws-formula/theme/aws.formula.css\">");
document.write("<script type=\"text/javascript\" src=\"../commons/plug-in/CodeMirror/plugs/aws-formula/addon/hint/aws.at-hint.js\"></script>");
document.write("<script type=\"text/javascript\" src=\"../commons/plug-in/CodeMirror/plugs/aws-formula/mode/aws-at/aws.at.js\"></script>");
document.write("<script type=\"text/javascript\" src=\"../commons/plug-in/CodeMirror/plugs/aws-formula/awsui.formula.util.js\"></script>");
(function ($) {
	/**
	 *
	 * @param options 配置参数
	 * @returns {Function|*}
	 */
	$.fn.awsFormula = function (options) {
		var temp = $(this);
		var defaults = {
			height: 26,
			theme: "aws-formula",	//设置主题
			foldGutter: true,
			gutters: ["CodeMirror-linenumbers", "CodeMirror-foldgutter"],
			matchBrackets: true,	//括号匹配
			mode: {name: "awsAt"},  //提示语言
			defaultTable: [1, 2, 3],
			autofocus: false,
			lineWrapping: true
			//CodeMirrorhintsStyle:"";
			// readOnly: "nocursor"
		};
		//获取渲染数据
		var contextData = {};
		if (options.contextData) {
			contextData = options.contextData;
		}
		var defaultValue = "";
		if (options.defaultValue) {
			defaultValue = options.defaultValue;
		}

		var opt = defaults;
		//解析option
		if (options) opt = $.extend(true, defaults, options);
		var initSqlTextArea = "<div class='rightDiv' style='z-index: 10;position: absolute;top: 6px;right:0px;padding-right:2px;cursor: pointer;background: #fff;'><i formulaid='" + opt.id + "' id='openFormulaDialog' class='awsui-iconfont ' style='color: #aaa;font-size: 14px;'>&#xe78f;</i></div>";
		var editor = CodeMirror.fromTextArea(temp[0], opt);
		temp.next().append(initSqlTextArea);
		if (temp.attr("title")) {
			temp.next().attr("awsui-qtip", temp.attr("title"));
		} else if (temp.attr("placeholder")) {
			temp.next().attr("awsui-qtip", temp.attr("placeholder"));
		}
		if (opt.CodeMirrorhintsStyle) {
			insetCodeMirrorhintsStyle(opt.CodeMirrorhintsStyle);
		}
		editor.on("keyup", function (cm, event) {
			//所有的字母和'@'在键按下之后都将触发自动完成
			if (!cm.state.completionActive &&
				((event.keyCode >= 65 && event.keyCode <= 90) || event.keyCode == 50 || event.keyCode == 8)) {
				CodeMirror.commands.autocomplete(cm, null, {completeSingle: false});
			}
			if (event.keyCode == 8) {
				$("li,span").tooltip().closeAll();
			}
		});
		editor.on("change", function (cm, event) {
			//所有的字母和'@'和删除按钮在键按下之后都将触发自动完成
			temp[0].value = cm.getValue();
		});
		if (opt.defaultValue) {
			getCacheFormulaLableMap(contextData, defaultValue);
			initFormulaEditor(opt.defaultValue, editor, opt.type);
		}
		temp.next().find("#openFormulaDialog").off("click").on("click", function (e) {
			e.stopPropagation();
			openFormulaDlg($(this).attr("formulaid"));
		});
		//设置自定义提示函数
		if (opt.atExpressKeywords) editor.keywords = opt.atExpressKeywords;
		//更改初始化高度
		editor.setSize(opt.width, opt.height);
		temp.attr("codemirror", "codemirror");
		var objId = temp.attr("id");
		window[objId + "_Codemirror"] = editor;
		return editor;
	};
})(jQuery);

function insetCodeMirrorhintsStyle(style) {
	var ele = document.createElement("style");
	ele.innerHTML = ".CodeMirror-hints{" + style + "}";
	document.getElementsByTagName('head')[0].appendChild(ele);
}
var formulaDlgConfig = {};
function openFormulaDlg(id) {
	var editorVode = window[id + "_Codemirror"];
	var sid = editorVode.getOption("sid");
	if (!sid) {
		if ($("#sid").length > 0) {
			sid = $("#sid").val();
		} else if ($("input[name=sid]").length > 0) {
			sid = $("input[name=sid]").val();
		} else if (parent.$("#sid").length > 0) {
			sid = parent.$("#sid").val();
		}
	}
	if (sid == "" || sid == undefined) {
		return;
	}
	var dialogWidth = 850;
	var dialogHeight = window.innerHeight * 0.9;
	var inDialog = editorVode.getOption("inDialog");
	if (inDialog == false) {
		dialogWidth = $(window).width() - 50;
		dialogHeight = $(window).height() - 50;
	}
	var dialogAt = FrmDialog;
	if (inDialog) {
		dialogAt = parent.FrmDialog;
	}
	var targetWindow = editorVode.getOption("targetWindow");
	if (targetWindow) {
		dialogAt = targetWindow.FrmDialog;
		dialogHeight = $(targetWindow).innerHeight() * 0.9;
	}
	if (dialogAt == undefined) {
		dialogAt = FrmDialog;
		targetWindow = window;
	}
	if (editorVode.getOption("dialogHeight")) {
		dialogHeight = editorVode.getOption("dialogHeight");
	}
	if (editorVode.getOption("dialogWidth")) {
		dialogWidth = editorVode.getOption("dialogWidth");
	}
	formulaDlgConfig = {
		id: editorVode.getOption("id"),
		targetWindow: targetWindow,
		inDialog: inDialog
	}
	var contextData = editorVode.getOption("contextData");
	contextData.defaultValue = window[id + "_Codemirror"].getValue();
	var dlgAt = dialogAt.open({
		id: "awsformulaeditor_dialog",
		title: "公式编辑器",
		width: dialogWidth,
		height: dialogHeight,
		url: "./w",
		data: {
			sid: sid,
			cmd: 'CLIENT_M_FORMULA_EDITOR_MAIN_PAGE',
			contextData: awsui.encode(contextData)
		},
		buttons: [
			{
				text: '确定', cls: "blue", handler: function () {
					var frameObj = $("#id-awsui-win-frm-2013-frmawsformulaeditor_dialog");
					if (formulaDlgConfig.targetWindow) {
						frameObj = formulaDlgConfig.targetWindow.$("#id-awsui-win-frm-2013-frmawsformulaeditor_dialog");
					} else if (formulaDlgConfig.inDialog) {
						frameObj = parent.$("#id-awsui-win-frm-2013-frmawsformulaeditor_dialog");
					}
					var value = frameObj[0].contentWindow.getVal();
					var tmpCodeMirror = window[formulaDlgConfig.id + "_Codemirror"];
					getCacheFormulaLableMap(contextData, value);
					initFormulaEditor(value, tmpCodeMirror, false);
					dlgAt.close("commonAtRule_dialog");
				}
			},
			{
				text: '取消', handler: function () {
					dlgAt.close("commonAtRule_dialog");
				}
			}
		],
		loadBeforeCallback: function () {
			//弹出框高度不够时，在弹出框内容框外层套一层盒子把高度撑起来
			if (dialogHeight < 400) {
				var dialogContentHeight = $("#id-awsui-win-frm-2013awsformulaeditor_dialog").find(".dialog-wrap.dlg-content").height();
				if (typeof (dialogContentHeight) == "undefined" || dialogContentHeight == null || dialogContentHeight <= 0) {
					dialogContentHeight = 200;
				}
				$("#id-awsui-win-frm-2013awsformulaeditor_dialog").find(".dialog-wrap.dlg-content").wrap("<div style='height: " + dialogContentHeight + "px" + ";overflow-y: auto'></div>");
				$("#id-awsui-win-frm-2013awsformulaeditor_dialog").find(".dialog-wrap.dlg-content").css({
					"height": dialogHeight
				});
			}
		}
	});
}

function getCacheFormulaLableMap(contextData, defaultValue) {
	var sid = "";
	if ($("#sid").length > 0) {
		sid = $("#sid").val();
	} else if ($("input[name=sid]").length > 0) {
		sid = $("input[name=sid]").val();
	} else if (parent.$("#sid").length > 0) {
		sid = parent.$("#sid").val();
	}
	if (sid != '') {
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			async: false,
			data: {
				sid: sid,
				contextData: JSON.stringify(contextData),
				content: JSON.stringify(defaultValue),
				cmd: 'CLIENT_M_FORMULA_EDITOR_PARSE_CONTENT'
			},
			ok: function (r) {
				if (r.data != null && r.data.formulaLabelMapCache != undefined) {
					var formulaLabelMapCache = r.data.formulaLabelMapCache;
					if (formulaLabelMapCache != null) {
						var tmp = $.extend(formulaLabelMap, formulaLabelMapCache);
						formulaLabelMap = tmp;
					}
				}
			}
		});
	}
}