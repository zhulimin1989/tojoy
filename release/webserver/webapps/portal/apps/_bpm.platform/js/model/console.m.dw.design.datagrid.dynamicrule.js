var isReadOnlyAppAuth = false;
try {
	if (parent.isReadOnlyAppAuth) {
		isReadOnlyAppAuth = true;
		document.write('<script type="text/javascript" src="../apps/_bpm.platform/js/model/console.m.model.detail.readonly.js"><\/script>');
	}
} catch (e) {
}
$(document).ready(function () {
	$("#dynamicRule_fontSize").keyup(function () {
		var val = $("#dynamicRule_fontSize").val();
		var reg = new RegExp("^[0-9]*$");
		if (!reg.test(val)) {
			$("#dynamicRule_fontSize").val(0);
		}
	});
	if (isReadOnlyAppAuth) {
		$("button").remove();
	}
	DWDynamicRule.buildAwsformulaData();
	setTimeout(function () {
		try {
			DWDynamicRule.init();
		} catch (e) {
			$("#propertiesMaker").hide();
			throw e;
		}
		$("#propertiesMaker").hide();
	}, 1);
});
var DWDynamicRule = {
	calcRule: [
		["=", 等于],
		["!=", 不等于],
		[">", 大于],
		[">=", 大于等于],
		["<", 小于],
		["<=", 小于等于],
		["contain", 包含],
		["noContain", 不包含]
	],
	cellThenRule: [
		["at", 通过公式显示一个值],
		["sql", 通过显示一个值],
		["icon", 转换为图标],
		["originalField", 显示原字段值]
	],
	cellThenRuleForVirtual: [
		["at", 通过公式显示一个值],
		["sql", 通过显示一个值],
		["icon", 转换为图标],
		["field", 显示其他字段的值]
	],
	init: function () {
		var that = this;
		//this.targetDom = $("#dynamicRuleContent");
		this.targetDom = $("#dynamicRuleContent").find("#dynamicRuleContent-items");
		this.ruleBottom = $("#dynamicRuleContent").find("#rulebottom");
		var win_h = $(window).height();
		var list_y = this.targetDom.offset().top;
		this.targetDom.css("height", (win_h - list_y) + "px");
		var datas;
		try {
			datas = JSON.parse(unescape(dynamicrule));
		} catch (e) {
		}
		if (datas != null) {
			this.createRule(datas);
		}
		colorSelect.init({
			target: $("#dynamicRule_bgColor"),
			setValue: function (val) {
			}
		});
		colorSelect.init({
			target: $("#dynamicRule_fontColor"),
			setValue: function (val) {
			}
		});
		try {
			$.ajax({
				url: "../commons/awsui/js/icon.array.js", success: function (s) {
					eval(s);
					that.tool.icons.datas = iconfontArray;
					that.tool.icons.init({
						datas: that.icons,
						target: $("[name=then_icon]")
					})
				}
			})
		} catch (e) {
		}
		if (datas == null) {
			DWDynamicRule.createRule()
		}
	},
	getValue: function () {
		var datas = [];
		var errorData = [];
		this.targetDom.find("div[name=dynamicRule]").each(function (a) {
			var data = {}
			var thendatas = [];
			var aerrror = [];
			var iftrs = $(this).find("tr[name='if_tr']");
			var iftext = $(this).find("textarea[name='if_text']");
			if (iftext.is(":hidden")) {
				var ifdata = [];
				iftrs.each(function (b) {
					var field = $(this).find("[name=if_field]").val();
					var calc = $(this).find("[name=if_rule]").val();
					var value = $(this).find("[name=if_val]").val();
					var dataType = $(this).find("[name=if_field]").children('option:selected').attr("t");
					var boType = $(this).find("[name=if_field]").children('option:selected').attr("botype");
					ifdata.push({
						field: field,
						calc: calc,
						value: value,
						boType: boType,
						dataType: dataType
					});
				});
				data["if"] = ifdata;
			} else {
				if ($.trim(iftext.val()) == "") {
					aerrror.push({
						msg: JavaScript脚本不允许为空
					});
				} else {
					data["ifScript"] = $.trim(iftext.val());
				}
			}
			var thentrs = $(this).find("tr[name='then_tr']");
			thentrs.each(function (c) {
				var thenData = {
					type: $(this).find("[name=then_rowOrCell]").val()
				}
				if (thenData.type == "dw_current_row") {
					thenData["checkHide"] = $(this).find("[name=then_check]").prop("checked");
				} else {
					thenData["ruleType"] = $(this).find("[name=then_type]").val();
					var value = "";
					switch (thenData["ruleType"]) {
						case "at" :
							value = $(this).find("[name=then_at]").val();
							if ($.trim(value) == "") {
								aerrror.push({
									i: c,
									msg: 公式不允许为空
								});
							}
							break;
						case "sql" :
							value = $(this).find("[name=then_sql]").val();
							if ($.trim(value) == "") {
								aerrror.push({
									i: c,
									msg: SQL语句不允许为空
								});
							}
							break;
						case "icon" :
							value = $(this).find("[name=then_icon]").val();
							if ($.trim(value) == "") {
								aerrror.push({
									i: c,
									msg: 图标代码不允许为空
								});
							}
							break;
						case "field" :
							value = $(this).find("[name=then_field]").val();
							break;
					}
					thenData["value"] = value;
				}
				var style = $(this).find("[name=then_style]").data("value");
				if (style != null) {
					thenData["style"] = style;
				}
				thendatas.push(thenData);
			});
			errorData.push({
				i: a,
				error: aerrror
			});
			data["then"] = thendatas;
			datas.push(data)
		});
		var errorMsg = this.buildMsgHtml(errorData);
		if (errorMsg != false) {
			return {
				result: "error",
				msg: errorMsg
			}
		}
		return {
			result: "ok",
			datas: datas
		};
	},
	buildMsgHtml: function (errorData) {
		var html = [];
		for (var i = 0, size_i = errorData.length; i < size_i; i++) {
			var errorDatum = errorData[i];
			if (errorDatum.error.length > 0) {
				html.push("<b>" + 第 + (errorDatum.i + 1) + 条规则 + "</b>");
				for (var j = 0, size_j = errorDatum.error.length; j < size_j; j++) {
					var errorElement = errorDatum.error[j];
					if (errorElement.i != null) {
						html.push(第 + (errorElement.i + 1) + 个结果 + errorElement.msg);
					} else {
						html.push(errorElement.msg);
					}
				}
			}
		}
		if (html.length == 0) {
			return false;
		}
		return "<div id='dynamicRuleError' style='max-height:230px;overflow:auto;margin-right:10px;padding-right: 13px;'>" + html.join("<br>") + "</div>";
	},
	changeIfFieldCalc: function (obj) {
		var $obj = $(obj), type = $obj.find("option[value='" + $obj.val() + "']").attr("t"), value = $obj.val();
		var $tr = this.tool.findParentObj($obj, "tr[name='if_tr']");
		var selrule = $tr.find("select[name=if_rule]");
		var opts = [], selVal = "", calcValue = selrule.val();
		if (selrule.hasClass("select2-hidden-accessible")) {
			selrule.select2("destroy")
		}
		selrule.empty();
		for (var i = 0, size_i = this.calcRule.length; i < size_i; i++) {
			var calc = this.calcRule[i], name = calc[0], label = calc[1];
			if (type == "TEXT") {
				if ($.inArray(name, [">", ">=", "<", "<="]) > -1) {
					continue;
				}
			} else if (type = "NUMBER" || type == "DATE") {
				if ($.inArray(name, ["contain", "noContain"]) > -1) {
					continue;
				}
			}
			if (calcValue == name) {
				selVal = name;
			}
			opts.push({
				text: label,
				id: name
			});
		}
		selrule.select2({
			minimumResultsForSearch: -1,
			selectListHeight: 150,
			data: opts
		});
		if (selVal != "") {
			selrule.val(selVal).trigger("change");
		}
	},
	changeThenType: function (obj) {
		var $obj = $(obj);
		var $tr = this.tool.findParentObj($obj, "tr[name='then_tr']");
		$tr.find("[n=type]").hide();
		switch ($obj.val()) {
			case "at" :
				$tr.find("[name=then_at_span]").show();
				break;
			case "sql" :
				$tr.find("[name=then_sql_span]").show();
				break;
			case "icon" :
				$tr.find("[name=then_icon_span]").show();
				break;
			case "field" :
				$tr.find("[name=then_field_span]").show();
				break;
		}
	},
	changeThenRowOrCell: function (obj) {
		var $obj = $(obj);
		var $tr = this.tool.findParentObj($obj, "tr[name='then_tr']");
		if ($obj.val() == "dw_current_row") {
			$tr.find("div[name=then_type_span]").hide();
			$tr.find("td[name=then_cellValue]").hide();
			$tr.find("div[name=then_check_span]").show();
		} else {
			$tr.find("div[name=then_check_span]").hide();
			$tr.find("td[name=then_cellValue]").show();
			$tr.find("div[name=then_type_span]").show();
			$tr.find("select[name=then_type]").trigger("change");
			DWDynamicRule.reBuildThenType(obj);
		}
	},
	reBuildThenType: function (obj) {
		var $obj = $(obj);
		var $tr = this.tool.findParentObj($obj, "tr[name='then_tr']");
		var botype = $(obj).find("option:selected").attr("botype");
		var thenTypeSelectObj = $tr.find("select[name=then_type]");
		var opts = [], selVal = "", calcValue = thenTypeSelectObj.val();
		if (thenTypeSelectObj.hasClass("select2-hidden-accessible")) {
			thenTypeSelectObj.select2("destroy")
		}
		thenTypeSelectObj.empty();
		if (botype != undefined && botype == "") {
			//代表是虚拟字段
			thenTypeSelectObj.append(DWDynamicRule.buildThenVirtualCellElement());
		} else {
			thenTypeSelectObj.append(DWDynamicRule.buildThenCellElement());
		}
		thenTypeSelectObj.boMetadataSelect({
			minimumResultsForSearch: -1,
			allowClear: false,
			selectListHeight: 150
		});
		if (selVal == "") {
			selVal = "at";
		}
		thenTypeSelectObj.val(selVal).trigger("change");
	},
	createRule: function (datas) {
		var that = this;
		var html = this.buildRuleHtml(datas);
		var $ruleObj = $(html);
		if (isReadOnlyAppAuth) {
			$ruleObj.find("i.awsui-iconfont").remove();
		}
		//this.targetDom.append($ruleObj);
		this.ruleBottom.before($ruleObj);
		$ruleObj.each(function (i) {
			var ifData = datas == null ? null : datas[i]["if"];
			that.bindIf($(this).find("tr[name=if_tr]"), ifData);
			$(this).find("textarea[name=if_text]").atFormula({
				sid: $("#sid").val()
			});
			var thenData = datas == null ? null : datas[i]["then"];
			that.bindThen($(this).find("tr[name=then_tr]"), thenData);
		});
		this.refreshDelBtn();
		this.refreshIndexNum();
		this.delBtnMouseEvent();
		if (isReadOnlyAppAuth) {
			$("select,input,textarea").addClass("disable").attr('disabled', 'disabled');
		}
	},
	delRule: function (obj) {
		var that = this;
		var $obj = $(obj);
		var options = {
			title: 提示,
			content: 确定要删除此规则 + "？",
			onConfirm: function () {
				that.tool.findParentObj($obj, "div[name=dynamicRule]").remove();
				DWDynamicRule.refreshIndexNum();
			}
		};
		$.confirm(options);
	},
	changeEdit: function (obj, t) {
		var $obj = $(obj);
		var $div = this.tool.findParentObj($obj, ".dynamicRule_if");
		var spanList = $div.find(".ruleadd");
		var spanEdit = $div.find(".ruleEdit");
		var spanEditText = spanEdit.find("span");
		var spanEditBtn = spanEdit.find(".ruleEditi");
		var spanEditToList = spanEdit.find(".ruleListi");
		var iftable = $div.find("table[name=if_table]");
		var iftext = $div.find("textarea[name=if_text]");
		var if_text_req = $div.find("span[name=if_text_req]");
		if (t == 0) {
			//转为编辑
			spanList.hide();
			spanEditText.show();
			spanEditBtn.hide();
			spanEditToList.show();
			iftable.hide();
			iftext.show();
			if_text_req.show();
			spanEdit.attr("awsui-qtip", 列表);
			spanEdit.attr("onclick", "DWDynamicRule.changeEdit(this,1)")
		}
		if (t == 1) {
			//转为列表
			spanList.show();
			spanEditText.hide();
			spanEditBtn.show();
			spanEditToList.hide();
			iftable.show();
			if_text_req.hide();
			iftext.hide();
			spanEdit.attr("awsui-qtip", 编辑);
			spanEdit.attr("onclick", "DWDynamicRule.changeEdit(this,0)")
		}
	},
	buildRuleHtml: function (datas) {
		datas = datas == null ? [{}] : datas;
		var scriptPlaceHolder = 编写JavaScript脚本需要返回boolean类型的值 + 例如 + "\nif(rowData.COLUMN1 == 1 || rowData.COLUMN2 == 2){\n\treturn true;\n}\nreturn false;";
		var html = [];
		for (var i = 0, size_i = datas.length; i < size_i; i++) {
			var datum = datas[i];
			var ifScript = datum["ifScript"] != null;
			html.push("<div name=\"dynamicRule\">");
			// html.push("<div class='ruleindex'>" + (i + 1) + "、</div>");
			html.push("<i  title=\"" + 删除此规则 + "\" class=\"awsui-iconfont ruleDel\" onclick=\"DWDynamicRule.delRule(this)\">&#58918;</i>");
			html.push("<div class=\"dynamicRule_if\">");
			html.push("    <div class=\"if_title\">");
			html.push("<span class='ruleindex'>" + (i + 1) + "、</span>");
			html.push("        <span title=\"" + 添加一个条件 + "\" class=\"ruleadd\" onclick=\"DWDynamicRule.createIf(this)\"  style='", ifScript ? "display:none;" : "", "'>");
			html.push("            " + 如果);
			html.push("            <i class=\"awsui-iconfont \" >&#58915;</i>");
			html.push("        </span>");
			html.push("        <span awsui-qtip=\"", ifScript ? 列表 : 编辑, "\" class=\"ruleEdit\" onclick=\"DWDynamicRule.changeEdit(this,0)\" style=''><span style='", ifScript ? "" : "display:none;", "'>");
			html.push("            " + 如果);
			html.push("            </span><i class=\"awsui-iconfont ruleEditi\" style='", ifScript ? "display:none;" : "", "'>&#58956;</i>");
			html.push("            <i class=\"awsui-iconfont ruleListi\" style='", ifScript ? "" : "display:none;", "'>&#58992;</i>");
			html.push("        </span>");
			html.push("    </div>");
			html.push("    <table name=\"if_table\" style='", ifScript ? "display:none;" : "", "'>");
			html.push("        <colgroup>");
			html.push("            <col width=\"22%\"/>");
			html.push("            <col width=\"25%\"/>");
			html.push("            <col width=\"calc(53% - 25px)\"/>");
			html.push("            <col width=\"25px\"/>");
			html.push("        </colgroup>");
			html.push(this.buildIfHtml(datum["if"]));
			html.push("    </table>");
			html.push("    <span class='required' name=\"if_text_req\" style=\"", ifScript ? "" : "display:none;", "\"><textarea name=\"if_text\" width=\"100%\" class=\"awsui-textarea\" placeholder='", scriptPlaceHolder, "' >", ifScript ? datum["ifScript"] : "", "</textarea></span>");
			html.push("</div>");
			html.push("<div class=\"dynamicRule_then\">");
			html.push("    <div class=\"then_title\">");
			html.push("        <span title=\"" + 添加一个结果 + "\" class=\"ruleadd\" onclick=\"DWDynamicRule.createThen(this)\">");
			html.push("            " + 那么);
			html.push("            <i class=\"awsui-iconfont \" >&#58915;</i>");
			html.push("        </span>");
			html.push("    </div>");
			html.push("    <table name=\"then_table\" style=\"width:100%;\">");
			html.push("        <colgroup>");
			html.push("            <col width=\"22%\"/>");
			html.push("            <col width=\"25%\"/>");
			html.push("            <col width=\"calc(53% - 25px)\"/>");
			html.push("            <col width=\"25px\"/>");
			html.push("        </colgroup>");
			html.push(this.buildThenHtml(datum["then"]));
			html.push("    </table>");
			html.push("</div>");
			html.push("</div>");
		}
		return html.join("");
	},
	createIf: function (obj) {
		var $obj = $(obj);
		var $table = this.tool.findParentObj($obj, "div.dynamicRule_if").find("table[name=if_table]");
		var $newIf = $(this.buildIfHtml());
		$table.append($newIf);
		this.bindIf($newIf);
		this.refreshDelBtn();
	},
	bindIf: function ($ifObj, datas) {
		$ifObj.find("select[name=if_field]").boMetadataSelect({
			matcher: select2MatchCustom,
			allowClear: false,
			selectListHeight: 150
		})
		var ifRuleObj = $ifObj.find("select[name=if_rule]");
		ifRuleObj.select2({
			matcher: select2MatchCustom,
			selectListHeight: 150
		});
		var ifValueObj = $ifObj.find("input[name=if_val]");
		for (const ifValueObjElement of ifValueObj) {
			// if (!ifValueObjElement.next().hasClass("CodeMirror")) {
			if (!$(ifValueObjElement).next().hasClass("CodeMirror")) {
				var contextData = {};
				var formulaData = [];
				formulaData.push("BO_" + boId);
				contextData.data = formulaData;
				contextData.showRelateModel = false;
				contextData.showOrgnaization = false;
				var options = {
					width: $(ifValueObjElement).width() + 12,
					lineWrapping: false,
					sid: $("#sid").val(),
					inDialog: true,
					contextData: contextData,
					targetWindow: parent,
					id: $(ifValueObjElement).attr("id"),
					defaultValue: $(ifValueObjElement).val()
				};
				$(ifValueObjElement).awsFormula(options);
			}
		}
		if (datas != null) {
			$ifObj.each(function (i) {
				var id = $(this).find("input[name=if_val]").attr("id");
				if (window[id + "_Codemirror"]) {
					initFormulaEditor(datas[i].value, window[id + "_Codemirror"]);
				}
				$(this).find("input[name=if_val]").val(datas[i].value);
			});
		}
		$("tr[name=if_tr]").hover(function () {
			$(this).find("#if_tr_span").show();
		}, function () {
			$(this).find("#if_tr_span").hide();
		});
		$("tr[name=then_tr]").hover(function () {
			$(this).find("#then_tr_span").show();
		}, function () {
			$(this).find("#then_tr_span").hide();
		});
	},
	removeIf: function (obj) {
		var $obj = $(obj);
		this.tool.findParentObj($obj, "tr").remove();
		this.refreshDelBtn();
	},
	createThen: function (obj) {
		var $obj = $(obj);
		var $table = this.tool.findParentObj($obj, "div.dynamicRule_then").find("table[name=then_table]");
		var $newThen = $(this.buildThenHtml())
		$table.append($newThen);
		this.bindThen($newThen);
		this.refreshDelBtn();
	},
	bindThen: function ($thenObj, datas) {
		$thenObj.each(function (i) {
			var rowOrCellObj = $(this).find("select[name=then_rowOrCell]");
			var typeObj = $(this).find("select[name=then_type]");
			var atObj = $(this).find("input[name=then_at]");
			var sqlObj = $(this).find("input[name=then_sql]");
			var iconObj = $(this).find("input[name=then_icon]");
			var fieldObj = $(this).find("select[name=then_field]");
			var style = $(this).find("button[name=then_style]");
			var check = $(this).find("input[name=then_check]");
			fieldObj.select2({
				matcher: select2MatchCustom,
				selectListHeight: 150
			});
			rowOrCellObj.boMetadataSelect({
				matcher: select2MatchCustom,
				allowClear: false,
				selectListHeight: 150
			});
			typeObj.select2({
				minimumResultsForSearch: -1,
				selectListHeight: 150
			});
			check.check();
			if (datas != null) {
				var data = datas[i];
				switch (data.ruleType) {
					case "at":
						atObj.val(data.value);
						if (window[atObj.attr("id") + "_Codemirror"]) {
							initFormulaEditor(data.value, window[atObj.attr("id") + "_Codemirror"]);
						}						break;
					case "sql":
						sqlObj.val(data.value);
						break;
					case "icon":
						iconObj.val(data.value).addClass("iconInput");
						iconObj.prev().html(data.value);
						break;
					case "field":
						//fieldObj.val(data.value).trigger("change.select2");
						break;
				}
				if (data.style != null) {
					style.data("value", data.style);
					style.text(更改外观);
					style.css("width", "90px");
				}
			}
			if (!atObj.next().hasClass("CodeMirror")) {
				var contextData = {};
				var formulaData = [];
				formulaData.push("BO_" + boId);
				contextData.data = formulaData;
				contextData.showRelateModel = false;
				contextData.showOrgnaization = false;
				var width = atObj.width();
				if (width < 120) {
					width = atObj.parent().parent().width() - 15;
				}
				var options = {
					width: width,
					lineWrapping: false,
					sid: $('#sid').val(),
					contextData: contextData,
					targetWindow: parent,
					id: atObj.attr("id"),
					defaultValue: atObj.val()
				}
				var cm = atObj.awsFormula(options);
				cm.on('focus', function () {
					atObj.next().find(".CodeMirror-cursor").css("height", "15.2px");
				});
				$(this).trigger("click");
			}
			if (!sqlObj.next().hasClass("CodeMirror")) {
				var contextData = {};
				var formulaData = [];
				formulaData.push("BO_" + boId);
				contextData.data = formulaData;
				contextData.showRelateModel = false;
				contextData.showOrgnaization = false;
				var options = {
					width: sqlObj.parent().parent().width() - 14,
					lineWrapping: false,
					sid: $('#sid').val(),
					contextData: contextData,
					targetWindow: parent,
					id: sqlObj.attr("id"),
					defaultValue: sqlObj.val()
				}
				var cm = sqlObj.awsFormula(options);
				cm.on('focus', function () {
					sqlObj.next().find(".CodeMirror-cursor").css("height", "15.2px");
					if (window.isDingDingDaRuntime) {
						openUpgradeService("SQL数据源");
						$(this).blur();
					}
				});
				$(this).trigger("click");
			}
		});
		$("tr[name=then_tr]").hover(function () {
			$(this).find("#then_tr_span").show();
		}, function () {
			$(this).find("#then_tr_span").hide();
		});
	},
	removeThen: function (obj) {
		var $obj = $(obj);
		this.tool.findParentObj($obj, "tr").remove();
		this.refreshDelBtn();
	},
	changeShow: function (obj) {
		var $obj = $(obj);
		if ($obj.data("value") == null) {
			$obj.data("value", {
				fontSize: "",
				color: "",
				bgColor: ""
			});
		}
		var data = $obj.data("value");
		$("#dynamicRule_fontSize").val(data.fontSize);
		colorSelect.setColorVal($("#dynamicRule_fontColor"), data.color);
		colorSelect.setColorVal($("#dynamicRule_bgColor"), data.bgColor);
		var buttons = [{
			text: 确定,
			cls: "blue",
			handler: function () {
				var fontSize = $.trim($("#dynamicRule_fontSize").val()), fontColor = $.trim($("#dynamicRule_fontColor").val()), bgColor = $.trim($("#dynamicRule_bgColor").val());
				if (fontSize != "" || fontColor != "" || bgColor != "") {
					$obj.data("value", {
						fontSize: fontSize,
						color: fontColor,
						bgColor: bgColor
					});
					$obj.text(更改外观);
				} else {
					$obj.data("value", {});
				}
				$("#dynamicRule_changeShow").dialog("close");
			}
		}]
		if (isReadOnlyAppAuth) {
			buttons = [];
		}
		$("#dynamicRule_changeShow").dialog({
			width: 290,
			buttons: buttons
		});
	},
	chooseIcon: function (obj) {
		var $obj = $(obj);
		this.tool.icons.show($obj);
	},
	delBtnMouseEvent: function () {
		this.targetDom.find("div[name=dynamicRule]").mouseenter(function () {
			$(this).find(".ruleDel").css("display", "inline-block");
		}).mouseleave(function () {
			$(this).find(".ruleDel").css("display", "none");
		});
	},
	refreshDelBtn: function () {
		this.targetDom.find("div[name=dynamicRule]").each(function () {
			if ($(this).find("select[name=if_field]").length > 1) {
				$(this).find("i[name='if_rule_del']").show();
			} else {
				$(this).find("i[name='if_rule_del']").hide();
			}
			if ($(this).find("select[name=then_rowOrCell]").length > 1) {
				$(this).find("i[name='then_rule_del']").show();
			} else {
				$(this).find("i[name='then_rule_del']").hide();
			}
		});
	},
	refreshIndexNum: function () {
		this.targetDom.find("div[name=dynamicRule]").each(function (i, ele) {
			var index = i + 1;
			$(ele).find(".ruleindex").html(index + "、");
		});
	},
	buildThenHtml: function (datas) {
		datas = datas ? datas : [{
			type: "", //row or field
			ruleType: "", //row-checkbox , cell-at/sql/icon/field
			value: "",
			checkHide: false
		}];
		var html = [];
		for (var i = 0, size_i = datas.length; i < size_i; i++) {
			var date = new Date();
			var thenId = date.getTime() + "_then_" + i;
			var datum = datas[i];
			var cellHide = "", rowHide = "";
			var cellAtHide, cellSqlHide, cellIconHide, cellFieldHide;
			cellAtHide = cellSqlHide = cellIconHide = cellFieldHide = "display:none;";
			if (datum.type == "dw_current_row") {
				cellHide = "display:none;"
			} else {
				rowHide = "display:none;"
				switch (datum.ruleType) {
					case "at":
						cellAtHide = ""
						break;
					case "sql":
						cellSqlHide = ""
						break;
					case "icon":
						cellIconHide = ""
						break;
					case "field":
						cellFieldHide = ""
						break;
					case "originalField":
						break;
					default:
						cellAtHide = ""
				}
			}
			var keyId = this.tool.generateIndexKey();
			html.push("<tr name='then_tr'>");
			html.push("    <td>");
			html.push("        <select style='width: 95%' name=\"then_rowOrCell\" onchange=\"DWDynamicRule.changeThenRowOrCell(this)\">");
			html.push("            <optgroup iconFontCode=''  label=\"" + 影响此行 + "\">");
			html.push("            <option value=\"dw_current_row\" ", datum.type == "dw_current_row" ? "selected" : "", ">" + 此行 + "</option>");
			html.push("			</optgroup>");
			html.push("            <optgroup iconFontCode='' label=\"" + 影响此行的列 + "\">");
			html.push(this.buildFieldOpts(datum.type, datum.type != "dw_current_row"));
			html.push("			</optgroup>");
			html.push("        </select>");
			html.push("    </td>");
			html.push("    <td>");
			html.push("        <div name=\"then_type_span\" style='", cellHide, "'>");
			html.push("            <select  style='width: 95%' name=\"then_type\" onchange=\"DWDynamicRule.changeThenType(this)\" class=\"centerSelect\">");
			html.push(this.buildThenCellOpts(datum.ruleType, datum.type));
			html.push("            </select>");
			html.push("        </div>");
			html.push("        <div  style=\"", rowHide, "\" name=\"then_check_span\">");
			html.push("            <input  type=\"checkbox\" name=\"then_check\" class=\"awsui-checkbox\" ", datum.checkHide === true ? "checked" : "", " id=\"tempId", keyId, "\" value=\"true\"/>");
			html.push("            <label for=\"tempId", keyId, "\">" + 隐藏选择框 + "</label>");
			html.push("        </div>");
			html.push("    </td>");
			html.push("    <td  style=\"text-align:right\">");
			html.push("        <table class=\"handleTable\">");
			html.push("            <tr>");
			html.push("                <td name='then_cellValue' width=\"calc(100% - 95px);\" style='text-align: left;'>");
			html.push("                    <span class=\"required\" name=\"then_at_span\" n=\"type\"  style='", cellAtHide, "'>");
			html.push("                            <input id='" + thenId + "' class=\"awsui-input\" name=\"then_at\" placeholder=\"@" + 公式 + "\" type=\"text\"/>");
			html.push("                    </span>");
			html.push("                            <span class=\"required\" name=\"then_sql_span\" n=\"type\" style=\"", cellSqlHide, "\">");
			html.push("                            <input class=\"awsui-input\" name=\"then_sql\" placeholder=\"" + 输入一个查询结果只有唯一一个数据的语句 + "\" type=\"text\"/>");
			html.push("                    </span>");
			html.push("                    <span class=\"required\" name=\"then_icon_span\" n=\"type\" style=\"", cellIconHide, "position:relative;\">");
			html.push("                        <i class=\"awsui-iconfont preview\" title = \"" + 图片预览效果如果显示不正确请检查是否符合库代码格式或是否存在库中 + "\"></i>");
			html.push("                        <input   class=\"awsui-input\" readonly  name=\"then_icon\" type=\"text\" placeholder=\"" + 请选择一个库的图标代码 + "\" onkeydown=\"DWDynamicRule.tool.icons.change(this)\"/>");
			html.push("                        <i class=\"awsui-iconfont chooseIcon\" onclick=\"DWDynamicRule.chooseIcon(this)\">&#58883;</i>");
			html.push("                    </span>");
			html.push("                    <span name=\"then_field_span\" n=\"type\" style=\"", cellFieldHide, "\">");
			html.push("                            <select name=\"then_field\" style=\"width:100%;\">");
			html.push(this.buildFieldOpts(datum.ruleType == "field" ? datum.value : ""));
			html.push("                            </select>");
			html.push("                    </span>");
			html.push("                </td>");
			html.push("                <td width=\"95px;\">");
			html.push("                    <button type=\"button\" class=\"awsui-btn\" name='then_style' onclick=\"DWDynamicRule.changeShow(this)\" style=\"width:90px;\">" + 配置外观 + "</button>");
			html.push("                </td>");
			html.push("            </tr>");
			html.push("        </table>");
			html.push("    </td>");
			html.push("    <td>");
			html.push("    <span id='then_tr_span' style='display: none'>");
			html.push("        <i class=\"awsui-iconfont ruleremove\" name='then_rule_del' onclick=\"DWDynamicRule.removeThen(this)\" style='display:none;'>&#59134;</i>");
			html.push("    </span>");
			html.push("    </td>");
			html.push("</tr>");
		}
		return html.join("");
	},
	buildIfHtml: function (datas) {
		datas = datas ? datas : [{
			field: "",
			calc: "",
			value: ""
		}];
		var html = [];
		for (var i = 0, size_i = datas.length; i < size_i; i++) {
			var date = new Date();
			var ifId = date.getTime() + "_if_" + i;
			var datum = datas[i];
			html.push("<tr name='if_tr'>");
			html.push("    <td>");
			html.push("        <select style='width: 95%' name=\"if_field\" onchange='DWDynamicRule.changeIfFieldCalc(this)'>");
			html.push(this.buildFieldOpts(datum.field));
			html.push("        </select>");
			html.push("    </td>");
			html.push("    <td>");
			html.push("        <select style='width: 95%' name=\"if_rule\" class=\"centerSelect\">");
			html.push(this.buildCalcRuleOpts(datum.calc));
			html.push("        </select>");
			html.push("    </td>");
			html.push("    <td style=\"text-align:right\" >");
			html.push("        <input id='" + ifId + "' name=\"if_val\" class=\"awsui-input\" type=\"text\" placeholder=\"" + 输入一个值 + "\"  title=\"" + 如果判断空请输入空 + "\" />");
			html.push("    </td>");
			html.push("    <td>");
			html.push("    <span id='if_tr_span' style='display: none'>");
			html.push("        <i class=\"awsui-iconfont ruleremove\"  name='if_rule_del'  onclick=\"DWDynamicRule.removeIf(this)\">&#59134;</i>");
			html.push("    </span>");
			html.push("    </td>");
			html.push("</tr>");
		}
		return html.join("");
	},
	queryBoType: function (thenField) {
		var result = "";
		var gridFields = this.gridFields;
		if (gridFields == null) {
			if (!parent.grid) {
				gridFields = this.getVueGridData();
			} else {
				var gridData = parent.grid.awsGrid("option").dataModel.data;
				var sysRows = parent.sysRows;
				gridFields = this.gridFields = gridData.concat(sysRows);
			}
		}
		for (var i = 0, size_i = gridFields.length; i < size_i; i++) {
			var field = gridFields[i], name = getFieldValueByType(field, "COLUMN_FIELD"), label = getFieldValueByType(field, "COLUMN_LABEL"), type = getFieldValueByType(field, "COLUMN_DATATYPE"), handleType = getFieldValueByType(field, "HANDLETYPE"), boType = getFieldValueByType(field, "BOTYPE");
			if (thenField == name) {
				result = boType;
			}
		}
		return result;
	},
	buildThenCellOpts: function (val, thenField) {
		var options = [];
		var boType = this.queryBoType(thenField);
		var cellThenRuleS = this.cellThenRule;
		if (boType == undefined) {
			cellThenRuleS = this.cellThenRuleForVirtual;
		}
		for (var i = 0, size_i = cellThenRuleS.length; i < size_i; i++) {
			var calc = cellThenRuleS[i], name = calc[0], label = calc[1];
			var check = val == name ? " selected " : "";
			options.push("<option ", check, " value='", name, "'>", label, "</option>")
		}
		return options.join("");
	},
	buildThenCellElement: function (val) {
		var options = "";
		for (var i = 0, size_i = this.cellThenRule.length; i < size_i; i++) {
			var calc = this.cellThenRule[i], name = calc[0], label = calc[1];
			var check = val == name ? " selected " : "";
			options += "<option" + check + "  value='" + name + "' >" + label + "</option>";
		}
		return options;
	},
	buildThenVirtualCellElement: function (val) {
		var options = "";
		for (var i = 0, size_i = this.cellThenRuleForVirtual.length; i < size_i; i++) {
			var calc = this.cellThenRuleForVirtual[i], name = calc[0], label = calc[1];
			var check = val == name ? " selected " : "";
			options += "<option" + check + "  value='" + name + "' >" + label + "</option>";
		}
		return options;
	},
	buildCalcRuleOpts: function (val) {
		var options = [];
		for (var i = 0, size_i = this.calcRule.length; i < size_i; i++) {
			var calc = this.calcRule[i], name = calc[0], label = calc[1];
			var check = val == name ? " selected " : "";
			options.push("<option ", check, " value='", name, "'>", label, "</option>")
		}
		return options.join("");
	},
	buildAwsformulaData: function () {
		var gridFields = this.gridFields;
		if (gridFields == null) {
			if (!parent.grid) {
				gridFields = this.getVueGridData();
			} else {
				var gridData = parent.grid.awsGrid("option").dataModel.data;
				var sysRows = parent.sysRows;
				gridFields = this.gridFields = gridData.concat(sysRows);
			}
		}
		for (var i = 0, size_i = gridFields.length; i < size_i; i++) {
			var field = gridFields[i], name = getFieldValueByType(field, "COLUMN_FIELD"), label = getFieldValueByType(field, "COLUMN_LABEL"), type = getFieldValueByType(field, "COLUMN_DATATYPE"), handleType = getFieldValueByType(field, "HANDLETYPE"), boType = getFieldValueByType(field, "BOTYPE");
			//过滤掉四种不在列表中显示的字段类型 html排版 二维码  附件  图片标识
			var filterArr = ["AWSUI.HTMLEditor", "AWSUI.XCode", "AWSUI.File", "AWSUI.LogoPhoto"];
			if (filterArr.contains(boType)) {
				continue;
			}
			var nameFilterArr = ["_BINDID", "_ID"];
			if (nameFilterArr.contains(name)) {
			}
		}
	},
	getVueGridData: function () {
		var dwSettingTmp = parent.$doExec("getSetting");
		var dataView = dwSettingTmp.dataView;
		for (var i = 0; i < dataView.length; i++) {
			var item = dataView[i];
			if (item.id == dwViewId) {
				return item.datagrid.column;
			}
		}
	},
	buildFieldOpts: function (val, isFirstCheck) {
		var options = [];
		var gridFields = this.gridFields;
		if (gridFields == null) {
			if (!parent.grid) {
				gridFields = this.getVueGridData();
			} else {
				var gridData = parent.grid.awsGrid("option").dataModel.data;
				var sysRows = parent.sysRows;
				gridFields = this.gridFields = gridData.concat(sysRows);
			}
		}
		//isFirstCheck 是特殊需求
		if (isFirstCheck) {
			//如果无匹配值默认check第一个字段
			for (var i = 0, size_i = gridFields.length; i < size_i; i++) {
				if (val == getFieldValueByType(gridFields[i], "COLUMN_FIELD")) {
					isFirstCheck = false;
					break;
				}
			}
		}
		for (var i = 0, size_i = gridFields.length; i < size_i; i++) {
			var field = gridFields[i], name = getFieldValueByType(field, "COLUMN_FIELD"), label = getFieldValueByType(field, "COLUMN_LABEL"), type = getFieldValueByType(field, "COLUMN_DATATYPE"), handleType = getFieldValueByType(field, "HANDLETYPE"), boType = getFieldValueByType(field, "BOTYPE");
			//过滤掉四种不在列表中显示的字段类型 html排版 二维码  附件  图片标识
			var filterArr = ["AWSUI.HTMLEditor", "AWSUI.XCode", "AWSUI.File", "AWSUI.LogoPhoto"];
			if (filterArr.contains(boType)) {
				continue;
			}
			var nameFilterArr = ["_BINDID", "_ID"];
			if (nameFilterArr.contains(name)) {
				continue;
			}
			var check = "";
			if (isFirstCheck) {
				if (i == 0) {
					check = " selected ";
				}
			} else if (val == name) {
				check = " selected ";
			}
			options.push("<option ", check, "\" value='", name, "' t='", type, "'botype='", boType, "'columnType='", type, "' >", label, "</option>")
		}
		return options.join("");
	},
	tool: {
		icons: {
			init: function () {
				var html = [];
				for (var i = 0, size_i = this.datas.length; i < size_i; i++) {
					var datum = this.datas[i];
					html.push("<div class='choose_icons' value='" + datum[1].replace("&#", "") + "'><div class='awsui-iconfont choose_icon' >" + datum[1] + "</div><div class='choose_title'>" + datum[0] + "</div></div>");
				}
				$("#di_content").append(html.join(""));
				var that = this;
				$(".choose_icons").on("click", function () {
					that.getValue($(this));
				});
			},
			show: function (obj) {
				this.obj = obj;
				$("#dynamicRule_icons_dg").dialog({
					width: 590,
					height: 500
				})
			},
			change: function (obj) {
				$(obj).addClass("iconInput");
				$(obj).prev().html($(obj).val());
			},
			getValue: function (sel) {
				var text = sel.attr("value");
				this.obj.prev().val("&#" + text).addClass("iconInput");
				this.obj.prev().prev().html("&#" + text);
				$("#dynamicRule_icons_dg").dialog("close");
			}
		},
		IdIndex: 0,
		generateIndexKey: function () {
			return this.IdIndex++;
		},
		findParentObj: function (thisObj, parentSelector, index) {
			index = index == null ? 0 : index;
			if (thisObj.is(parentSelector)) {
				return thisObj;
			} else {
				index++;
				if (index < 10) {
					return this.findParentObj(thisObj.parent(), parentSelector, index);
				} else {
					return null;
				}
			}
		}
	}
}
var colorSelect = {
	colorDatas:
		[{"title": "f44336", "member": ["ffebee", "ffcdd2", "ef9a9a", "e57373", "ef5350", "f44336", "e53935", "d32f2f", "c62828", "b71c1c"]}, {"title": "e91e63", "member": ["fce4ec", "f8bbd0", "f48fb1", "f06292", "ec407a", "e91e63", "d81b60", "c2185b", "ad1457", "880e4f"]}, {"title": "9c27b0", "member": ["f3e5f5", "e1bee7", "ce93d8", "ba68c8", "ab47bc", "9c27b0", "8e24aa", "7b1fa2", "6a1b9a", "4a148c"]},
			{"title": "673ab7", "member": ["ede7f6", "d1c4e9", "b39ddb", "9575cd", "7e57c2", "673ab7", "5e35b1", "512da8", "4527a0", "311b92"]}, {"title": "3f51b5", "member": ["e8eaf6", "c5cae9", "9fa8da", "7986cb", "5c6bc0", "3f51b5", "3949ab", "303f9f", "283593", "1a237e"]}, {"title": "2196f3", "member": ["e3f2fd", "bbdefb", "90caf9", "64b5f6", "42a5f5", "2196f3", "1e88e5", "1976d2", "1565c0", "0d47a1"]},
			{"title": "03a9f4", "member": ["e1f5fe", "b3e5fc", "81d4fa", "4fc3f7", "29b6f6", "03a9f4", "039be5", "0288d1", "0277bd", "01579b"]}, {"title": "00bcd4", "member": ["e0f7fa", "b2ebf2", "80deea", "4dd0e1", "26c6da", "00bcd4", "00acc1", "0097a7", "00838f", "006064"]}, {"title": "009688", "member": ["e0f2f1", "b2dfdb", "80cbc4", "4db6ac", "26a69a", "009688", "00897b", "00796b", "00695c", "004d40"]},
			{"title": "4caf50", "member": ["e8f5e9", "c8e6c9", "a5d6a7", "81c784", "66bb6a", "4caf50", "43a047", "388e3c", "2e7d32", "1b5e20"]}, {"title": "8bc34a", "member": ["f1f8e9", "dcedc8", "c5e1a5", "aed581", "9ccc65", "8bc34a", "7cb342", "689f38", "558b2f", "33691e"]}, {"title": "cddc39", "member": ["f9fbe7", "f0f4c3", "e6ee9c", "dce775", "d4e157", "cddc39", "c0ca33", "fbc02d", "f9a825", "f57f17"]},
			{"title": "ffeb3b", "member": ["fffde7", "fff9c4", "fff59d", "fff176", "ffee58", "ffeb3b", "fdd835", "fbc02d", "f9a825", "f57f17"]}, {"title": "ff9800", "member": ["fff3e0", "ffe0b2", "ffcc80", "ffb74d", "ffa726", "ff9800", "fb8c00", "f57c00", "ef6c00", "e65100"]}, {"title": "ff5722", "member": ["fbe9e7", "ffccbc", "ffab91", "ff8a65", "ff7043", "ff5722", "f4511e", "e64a19", "d84315", "bf360c"]},
			{"title": "795548", "member": ["efebe9", "d7ccc8", "bcaaa4", "a1887f", "8d6e63", "795548", "6d4c41", "5d4037", "4e342e", "3e2723"]}, {"title": "9e9e9e", "member": ["fafafa", "f5f5f5", "eeeeee", "e0e0e0", "bdbdbd", "9e9e9e", "757575", "616161", "424242", "212121"]}, {"title": "607d8b", "member": ["eceff1", "cfd8dc", "b0bec5", "90a4ae", "78909c", "607d8b", "546e7a", "455a64", "37474f", "263238"]}],
	option: {},
	init: function (opt) {
		$.extend(this.option, opt);
		$(opt.target).data("colorConfig", opt);
		this.changeColor(this.option.target.val());
		if ($("#colorSelect .colorBlock").length == 0) {
			var html = [];
			for (var i = 0, size_i = this.colorDatas.length; i < size_i; i++) {
				var colorDatum = this.colorDatas[i];
				html.push("<div name=\"colors\" class=\"colorBlock\" style=\"background-color: #" + colorDatum.title + "\">");
				html.push("<div class=\"mbar\">");
				html.push("<div class=\"mbarc\">");
				for (var j = colorDatum.member.length - 1; j > -1; j--) {
					var memberElement = colorDatum.member[j];
					html.push("<div class=\"members\" value=\"#" + memberElement + "\" style=\"background-color: #" + memberElement + "\"/>");
				}
				html.push("<div class=\"members\" value=\"#" + colorDatum.title + "\" style=\"background-color: #" + colorDatum.title + "\"/>");
				html.push("</div>");
				html.push("</div>");
				html.push("</div>");
			}
			$("<div id='color-mask'/>").insertAfter($("#colorSelect "));
			$("#colorSelect ").html(html.join(""));
			this.initBindEvent();
		}
		this.bindEvent();
	},
	initBindEvent: function () {
		var that = this;
		$("#colorSelect  .colorBlock").on("mouseover", function () {
			var mbar = $(this).find(".mbar");
			mbar.show();
			var delay = 1000;
		}).on("mouseout", function () {
			var mbar = $(this).find(".mbar");
			mbar.hide();
		});
		$("#colorSelect  .members").on("click", function () {
			that.setValue($(this));
		});
		$("#color-mask").on("click", function () {
			that.closeColor();
			return true;
		});
	},
	closeColor: function () {
		$("#colorSelect ").hide();
		$("#color-mask").hide();
	},
	bindEvent: function () {
		var that = this, target = this.option.target;
		$(target).off("input").on("input", function () {
			that.changeColor($(this).val(), target);
		});
		$(target).off("click").on("click", function () {
			that.openColor($(this));
		});
	},
	openColor: function (obj) {
		var opt = obj.data("colorConfig"), target = $(opt.target), offset = target.offset();
		this.option = opt;//open时仍然配置重新赋值，初始化的步骤已执行完毕
		$("#colorSelect").css({
			top: offset.top + target.outerHeight(),
			left: offset.left
		});
		$("#colorSelect").show();
		$("#color-mask").show();
	},
	setValue: function (obj) {
		var colorval = obj.attr("value");
		//open时仍然保存当前对象
		this.option.target.val(colorval);
		this.changeColor(colorval);
		if (this.option.setValue) {
			this.option.setValue(colorval);
		}
	},
	changeColor: function (val, target) {
		target = target ? target : this.option.target;
		$(target).css("background-color", "#fff");
		$(target).css("color", "#444");
		$(target).css("background-color", val);
		if ($(target).css("backgroundColor") != null) {
			$(target).css("color", this.tool.reverseColorRgb($(target).css("backgroundColor").toUpperCase()));
		}
	},
	setColorVal: function (obj, value) {
		obj.val(value);
		this.changeColor(value, obj);
	},
	tool: {
		reverseColorHex: function (text) {
			return this.colorHex(this.reverseColorRgb(this.colorRgb(text)));
		},
		reverseColorRgb: function (text) {
			text = text.replace("RGB(", "").replace(")", "");
			var rgbarr = text.split(",");
			var min = 255 - rgbarr[0];
			//需求只是文字能看清
			min = min < 164 && min > 90 ? 14 : min;
			rgbarr[0] = min
			rgbarr[1] = min
			rgbarr[2] = min
			return "RGB(" + rgbarr.join(",") + ")";
		},
		reg: /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/,//十六进制颜色值的正则表达式
		/*RGB颜色转换为16进制*/
		colorHex: function (text) {
			var that = text;
			if (/^(rgb|RGB)/.test(that)) {
				var aColor = that.replace(/(?:\(|\)|rgb|RGB)*/g, "").split(",");
				var strHex = "#";
				for (var i = 0; i < aColor.length; i++) {
					var hex = Number(aColor[i]).toString(16);
					if (hex === "0") {
						hex += hex;
					}
					strHex += hex;
				}
				if (strHex.length !== 7) {
					strHex = that;
				}
				return strHex;
			} else if (this.reg.test(that)) {
				var aNum = that.replace(/#/, "").split("");
				if (aNum.length === 6) {
					return that;
				} else if (aNum.length === 3) {
					var numHex = "#";
					for (var i = 0; i < aNum.length; i += 1) {
						numHex += (aNum[i] + aNum[i]);
					}
					return numHex;
				}
			} else {
				return that;
			}
		},
		/*16进制颜色转为RGB格式*/
		colorRgb: function (text) {
			var sColor = text.toLowerCase();
			if (sColor && this.reg.test(sColor)) {
				if (sColor.length === 4) {
					var sColorNew = "#";
					for (var i = 1; i < 4; i += 1) {
						sColorNew += sColor.slice(i, i + 1).concat(sColor.slice(i, i + 1));
					}
					sColor = sColorNew;
				}
				//处理六位的颜色值
				var sColorChange = [];
				for (var i = 1; i < 7; i += 2) {
					sColorChange.push(parseInt("0x" + sColor.slice(i, i + 2)));
				}
				return "RGB(" + sColorChange.join(",") + ")";
			} else {
				return sColor;
			}
		}
	}
}
var columnFieldMap = {
	"align": "COLUMN_ALIGN",
	"COLUMN_ALIGN": "align",
	"backHide": "BACKHIDE",
	"BACKHIDE": "backHide",
	"colALias": "COLUMN_ALIAS",
	"COLUMN_ALIAS": "colALias",
	"COLUMN_TABLE": "colTable",
	"colTable": "COLUMN_TABLE",
	"colTableAlias": "COLUMN_TABLEALIAS",
	"COLUMN_TABLEALIAS": "colTableAlias",
	"count": "COLUMN_ISCOUNT",
	"COLUMN_ISCOUNT": "count",
	"datatype": "COLUMN_DATATYPE",
	"COLUMN_DATATYPE": "datatype",
	"event": "COLUMN_EVENT",
	"COLUMN_EVENT": "event",
	"export": "COLUMN_EXPORT",
	"COLUMN_EXPORT": "export",
	"field": "COLUMN_FIELD",
	"COLUMN_FIELD": "field",
	"handleType": "HANDLETYPE",
	"HANDLETYPE": "handleType",
	"id": "COLUMN_ID",
	"COLUMN_ID": "id",
	"isfilter": "COLUMN_ISFILTER",
	"COLUMN_ISFILTER": "isfilter",
	"ishidden": "COLUMN_ISHIDDEN",
	"COLUMN_ISHIDDEN": "ishidden",
	"isusedvalue": "COLUMN_ISUSEDVALUE",
	"COLUMN_ISUSEDVALUE": "isusedvalue",
	"label": "COLUMN_LABEL",
	"COLUMN_LABEL": "label",
	"columnAction": "COLUMN_ACTION",
	"COLUMN_ACTION": "columnAction",
	"boType": "DISPLACE",
	"DISPLACE": "boType",
	"colrefbehaviorid": "COLUMN_BEHAVIOR",
	"COLUMN_BEHAVIOR": "colrefbehaviorid",
	"colbehaviortarget": "COLUMN_BEHAVIORTARGET",
	"COLUMN_BEHAVIORTARGET": "colbehaviortarget",
	"upshowrule": "COLUMN_UPSHOWRULE",
	"COLUMN_UPSHOWRULE": "upshowrule",
	"upDataClassName": "COLUMN_UPSHOWRULECLASSNAME",
	"COLUMN_UPSHOWRULECLASSNAME": "upDataClassName",
	"tableheadsort": "COLUMN_TABLEHEADSORT",
	"COLUMN_TABLEHEADSORT": "tableheadsort",
	"sort": "COLUMN_SORT",
	"COLUMN_SORT": "sort",
	"showrule": "COLUMN_SHOWRULE",
	"COLUMN_SHOWRULE": "showrule",
	"securityLevel": "COLUMN_SECURITYLEVEL",
	"COLUMN_SECURITYLEVEL": "securityLevel",
	"security": "COLUMN_SECURITY",
	"COLUMN_SECURITY": "security",
	"required": "COLUMN_ISREQUIRED",
	"COLUMN_ISREQUIRED": "required",
	"orderindex": "ORDERINDEX",
	"ORDERINDEX": "orderindex",
	"length": "COLUMN_LENGTH",
	"COLUMN_LENGTH": "length",
	"bgcolor": "COLUMN_FONTCOLOR",
	"COLUMN_FONTCOLOR": "bgcolor",
	"id": "ID",
	"ID": "id",
	"boType": "BOTYPE",
	"BOTYPE": "boType"
}

function getFieldValueByType(obj, name) {
	if (obj[name] == undefined) {
		return obj[columnFieldMap[name]];
	} else {
		return obj[name];
	}
}