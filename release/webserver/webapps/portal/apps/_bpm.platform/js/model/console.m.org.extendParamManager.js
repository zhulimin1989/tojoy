$(function () {
	orgExtendManagerPage.init();
	if(top.extendParamsReadOnly && top.extendParamsReadOnly[configObj.time]){
		$("body").append('<script type="text/javascript" src="../apps/_bpm.platform/js/model/console.m.model.detail.readonly.js"><\/script>');
		parent.$(".dlg-button").find(".button.blue").remove();
		$(".param_default_div").each(function(){
			if(!$(this).hasClass("sel")){
				$(this).remove();
			}
		});
		for (var i = 0, size_i = orgExtendManagerPage.switchBtn.length; i < size_i; i++) {
			var switchBtnElement = orgExtendManagerPage.switchBtn[i];
			switchBtnElement.disable();
			$(".param_add").remove();
			$(".awsui-iconfont.iLeft").remove();
		}
	}
});
/*
**   { extend1 : {required:true,showName:"xxxx",uiType:"list/text",uiConfig:{datas:[{val1:"show1"},{val2:"show2"}]}}}
 */
var orgExtendManagerPage = {
	orgConstant: {
		i18n: [{"name": "cn", "title": "简体中文"}, {"name": "en", "title": "English"}, {"name": "big5", "title": "繁體中文"}],
		keyList: [
			"extend1", "extend2", "extend3", "extend4", "extend5"
		]
	},
	switchBtn : [],
	validataDatas: {},
	bindEventMap: {},
	init: function () {
		var html = [];
		var datas = JSON.parse(unescape(window.datas));
		for (var i = 0, size_i = this.orgConstant.keyList.length; i < size_i; i++) {
			var tableIndx = this.orgConstant.keyList[i];
			html.push(this.buildTable(tableIndx, datas[tableIndx]));
		}
		$("#orgExtendParamDiv").append(html.join(""));
		this.execBind();
	},
	addTable: function () {
		$("#orgExtendParamDiv").append(this.buildTable("customxxx"));
		this.execBind();
	},
	buildTable: function (tableIndx, data) {
		var html = [];
		if (data == null) {
			data = {
				required: false,
				showName: {
					cn: "",
					en: "",
					big5: ""
				},
				uiType: "text",
			}
		}
		data.type = "mainTable";
		this.bindEventMap[tableIndx] = data;
		html.push("<div id=\"", tableIndx, "\" class=\"param_node\">");
		html.push("<fieldset>");
		html.push("<legend>" + 扩展属性, tableIndx.replace("extend", ""), "</legend>");
		html.push("<table width=\"100%\" class=\"awsui-ux\">");
		html.push("<tr>");
		html.push("<td width=\"20%\" class=\"param_td_title\">" + 标签文字 + "</td>");
		html.push("<td width=\"80%\">");
		html.push("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" class=\"param_table1\">");
		html.push("<tr>");
		html.push(this.buildI18nText());
		html.push("</tr>");
		html.push("</table>");
		html.push("</td>");
		html.push("</tr>");
		html.push("<tr>");
		html.push("<td class=\"param_td_title\">" + 类型 + "</td>");
		html.push("<td>");
		html.push("<div class='param_type_div'>")
		html.push("<input type=\"radio\" id=\"uiType_", tableIndx, "_0\" name=\"uiType_", tableIndx, "\" class=\"awsui-radio\" checked value=\"text\"/>");
		html.push("<label class=\"awsui-radio-label\"  for=\"uiType_", tableIndx, "_0\" style='margin-right:6px;'>" + 单行 + "</label>");
		html.push("<input type=\"radio\" id=\"uiType_", tableIndx, "_1\" name=\"uiType_", tableIndx, "\" class=\"awsui-radio toleft\" value=\"list\"/>");
		html.push("<label class=\"awsui-radio-label\"  for=\"uiType_", tableIndx, "_1\">" + 列表 + "</label>");
		html.push("</div>");
		html.push("<span style='float:right'><input type=\"checkbox\" name=\"param_required\"/></span>");
		html.push("</td>");
		html.push("</tr>");
		html.push("<tr name=\"param_textConfig\">");
		html.push("<td class=\"param_td_title\">" + 默认值 + "</td>");
		html.push("<td>");
		html.push("<input maxlength='125' type=\"text\" class=\"awsui-input\"  name=\"param_text_default\"/>");
		html.push("</td>");
		html.push("</tr>");
		html.push("<tr name=\"param_listConfig\" style=\"display:none;\">");
		html.push("<td class=\"param_td_title param_add_td\">" + 属性列表 + "<br>");
		html.push("<div class=\"param_add\" onclick=\"orgExtendManagerPage.orgListManager.add(this,'", tableIndx, "')\"><i class=\"awsui-iconfont\">&#xe623;</i>" + 添加属性 + "</div>");
		html.push("</td>");
		html.push("<td name=\"param_list_td\">");
		html.push(this.orgListManager.buildTable({
			tableIndx: tableIndx,
			uiConfig: data.uiConfig
		}));
		html.push("</td>");
		html.push("</tr>");
		html.push("</table>");
		html.push("</fieldset>");
		html.push("</div>");
		return html.join("");
	},
	setI18nText: function (obj, data) {
		var langs = this.tool.getI18nConfig();
		for (var i = 0, size_i = langs.length; i < size_i; i++) {
			var lang = langs[i];
			obj.find("input[name=" + lang.name + "]").val(data[lang.name]);
		}
	},
	getI18nText: function (nodeObj, data) {
		var langs = this.tool.getI18nConfig();
		for (var i = 0, size_i = langs.length; i < size_i; i++) {
			var lang = langs[i];
			data[lang.name] = nodeObj.find("input[name=" + lang.name + "]").val();
		}
		return data;
	},
	buildI18nText: function () {
		var html = [];
		var langs = this.tool.getI18nConfig();
		for (var i = 0, size_i = langs.length; i < size_i; i++) {
			var lang = langs[i];
			html.push("<td><input maxlength='25' type=\"text\" class=\"awsui-input \" name=\"", lang.name, "\" placeholder=\"", lang.title, "\"/></td>");
		}
		return html.join("");
	},
	bindEvent: function (tableIndx, obj) {
		var $table = $("#" + tableIndx);
		var showNames = obj.showName;
		this.setI18nText($table, showNames);
		var switchButton = $table.find('input[name=param_required]').prop("checked", obj.required).switchButton({
			showtextflag: true,
			color: '#5FB878',
			secondaryColor: '#E2E2E2',
			ontext: 必填,
			offtext: 选填,
			swheight : 25
		});
		this.switchBtn.push(switchButton);
		var $radio = $table.find("input[name=uiType_" + tableIndx + "]");
		if (obj.uiType == "text") {
			$table.find("input[name=param_text_default]").val(obj.defaultVal);
		} else if (obj.uiType == "list") {
			$table.find("tr[name=param_textConfig]").hide();
			$table.find("tr[name=param_listConfig]").show();
			$table.find("#uiType_" + tableIndx + "_1").prop("checked", true);
		}
		$radio.on("ifChecked", function () {
			if ($(this).val() == "list") {
				$table.find("tr[name=param_textConfig]").hide();
				$table.find("tr[name=param_listConfig]").show();
			} else if ($(this).val() == "text") {
				$table.find("tr[name=param_listConfig]").hide();
				$table.find("tr[name=param_textConfig]").show();
			}
		})
		$radio.check();
	},
	execBind: function () {
		for (var key in this.bindEventMap) {
			var obj = this.bindEventMap[key];
			if (obj.type == "param_list_check") {
				this.orgListManager.bindEvent(key, obj);
			} else if (obj.type == "mainTable") {
				this.bindEvent(key, obj);
			}
		}
		this.bindEventMap = [];
	},
	getDatas: function () {
		if(window.isReadOnlyAppAuth && isReadOnlyAppAuth){
			return false;
		}
		this.validataDatas = {};
		var $nodes = $(".param_node");
		var datas = [], that = this;
		$nodes.each(function () {
			var data = {showName: {}}, $this = $(this);
			var tableIndx = $this.attr("id");
			that.getI18nText($this, data.showName);
			data.required = $this.find("input[name=param_required]").prop("checked");
			data.uiType = $this.find("input[name=uiType_" + tableIndx + "]:checked").val();
			if (data.uiType == "list") {
				data.uiConfig = that.orgListManager.getDatas(tableIndx);
			} else if (data.uiType == "text") {
				data.defaultVal = $this.find("input[name=param_text_default]").val();
			}
			datas.push(data);
		});
		var msg = this.buildValidataMsg();
		if (typeof msg === "string") {
			$.simpleAlert(msg, "info", 2000);
			return false;
		}
		return datas;
	},
	buildValidataMsg: function () {
		var isOk = true;
		var msg = [];
		for (var i = 0, size_i = this.orgConstant.keyList.length; i < size_i; i++) {
			var tableIndx = this.orgConstant.keyList[i];
			var v = this.validataDatas[tableIndx];
			if (v) {
				msg.push(扩展属性 + tableIndx.replace("extend", ""));
				isOk = false;
				for (var j = 0, size_j = v.length; j < size_j; j++) {
					var vElement = v[j];
					msg.push(第lineStart + (vElement.index + 1) + 行lineEnd + vElement.msg);
				}
			}
		}
		if (isOk) {
			return true;
		} else {
			return "<div style='max-height: 300px;overflow: auto;'>" + msg.join("<br>") + "</div>";
		}
	},
	pushValidata: function (tableIndx, obj) {
		var validataData = this.validataDatas[tableIndx];
		if (!validataData) {
			validataData = this.validataDatas[tableIndx] = [];
		}
		validataData.push(obj);
	},
	orgListManager: {
		buildTable: function (obj) {
			var datas = obj.uiConfig == null ? null : obj.uiConfig.list;
			var tableIndx = obj.tableIndx;
			if (datas == null) {
				datas = [{
					id: "",
					text: "",
					default: false
				}]
			}
			var html = new Array();
			html.push("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" class=\"param_table2\">");
			html.push("<colgroup>");
			html.push("<col/>");
			html.push("<col/>");
			html.push("<col width=\"98px;\"/>");
			html.push("</colgroup>");
			html.push("<tbody id='param_list_tbody_", tableIndx, "' name=\"param_list_tbody\">");
			for (var i = 0, size_i = datas.length; i < size_i; i++) {
				var datum = datas[i];
				html.push(this.buildTr(datum, tableIndx));
			}
			html.push("</tbody>");
			html.push("</table>");
			return html.join("");
		},
		buildTr: function (data, tableIndx) {
			if (data == null) {
				data = {
					id: "",
					text: "",
					defaultVal: false
				}
			}
			data.type = "param_list_check";
			var html = new Array();
			var key = this.tool.generateCheckId();
			orgExtendManagerPage.bindEventMap[key] = data;
			html.push("<tr id='param_list_tr_", key, "'>");
			html.push("<td class=\"required\">");
			html.push("<input type=\"text\" maxlength='120' placeholder='" + 取值 + "' class=\"awsui-input awsui-input-sm\" name=\"param_list_val\"/>");
			html.push("</td>");
			html.push("<td>");
			html.push("<input type=\"text\" maxlength='1500' placeholder='" + 显示值 + "' class=\"awsui-input awsui-input-sm\" name=\"param_list_show\"/>");
			html.push("</td>");
			html.push("<td>");
			html.push("<div class=\"param_opt\">");
			html.push("<div class=\"param_default_div\">");
			html.push("<input type=\"checkbox\" class=\"awsui-checkbox\" value=\"1\" id=\"", key, "\" name=\"param_list_default_", tableIndx, "\"/>");
			html.push("<label class=\"awsui-radio-label\"  for=\"", key, "\" class=\"param_list_label\">" + 默认值 + "</label>");
			html.push("</div>");
			html.push("<i class=\"awsui-iconfont iLeft\" onclick=\"orgExtendManagerPage.orgListManager.del(this)\">&#xe626;</i>");
			html.push("</div>");
			html.push("</td>");
			html.push("</tr>");
			return html.join("");
		},
		getDatas: function (tableIndx) {
			var $tbody = $("#param_list_tbody_" + tableIndx);
			var datas = [];
			$tbody.find("tr").each(function (k, i) {
				var $this = $(this);
				var id = $this.find("input[name=param_list_val]").val();
				var name = $this.find("input[name=param_list_show]").val();
				var defaultVal = $this.find("input[name=param_list_default_" + tableIndx + "]").prop("checked");
				if (id == "") {
					orgExtendManagerPage.pushValidata(tableIndx, {
						type: "list",
						index: k,
						msg: "[" + 取值 + "]" + 不允许为空
					})
				}
				datas.push({
					id: id,
					text: $.trim(name) == "" ? id : name,
					defaultVal: defaultVal
				})
			});
			return {list: datas};
		},
		bindEvent: function (key, initData) {
			var $tr = $("#param_list_tr_" + key);
			$tr.find("input[name=param_list_val]").val(initData.id);
			$tr.find("input[name=param_list_show]").val(initData.text);
			var $input = $("#" + key);
			$input.check();
			if (initData.defaultVal) {
				$input.parent().parent().addClass("sel");
				$input.check("option", "checked", true);
			}
			$input.on("ifClicked", function () {
				var $this = $(this);
				if ($this.prop("checked")) {
					$this.check("uncheck");
					$this.parent().parent().removeClass("sel");
					return;
				}
				var name = $this.attr("name");
				$("input[name=" + name + "]").check("uncheck");
				$this.check("checked");
				var $tbody = orgExtendManagerPage.tool.findParentObj($this, "tbody");
				$tbody.find(".sel").removeClass("sel");
				$this.parent().parent().addClass("sel");
			});
		},
		add: function (obj, tableIndx) {
			var $tbody = $("#param_list_tbody_" + tableIndx);
			$tbody.append(this.buildTr(null, tableIndx));
			orgExtendManagerPage.execBind();
		},
		del: function (obj) {
			var $tr = orgExtendManagerPage.tool.findParentObj($(obj), "tr");
			if ($tr.parent().find("tr").length == 1) {
				$.simpleAlert(最后行不允许删除, "info", 2000);
				return;
			}
			$tr.remove();
		},
		tool: {
			checkId: 0,
			generateCheckId: function () {
				return "param_list_default_" + this.checkId++;
			}
		}
	},
	tool: {
		IdIndex: 0,
		generateIndexKey: function () {
			return this.IdIndex++;
		},
		getI18nConfig: function () {
			var langs = orgExtendManagerPage.orgConstant.i18n;
			//var langs = awsLangs;
			return langs;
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
