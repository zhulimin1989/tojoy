$(document).ready(function() {
	if (baseData.length == 0) {
		$("#context").hide();
		$("#no-security").show();
	}
	resizewin();
	if (baseData.length > 0) {
		createNodeByData(baseData);
		if (!isSuperMaster) {
			$("input[type='checkbox']").attr("disabled", "disabled");
			$("input[type='text']").addClass("disable").attr("disabled", "disabled");
			$(".deleteBoNodeImg").hide();
			$(".btna").hide();
		}
	}
	var contextData = {};
	contextData.data = [];
	var option = {
		sid: frmMain.sid.value,
		inDialog: true,
		contextData: contextData,
		targetWindow: parent,
		defaultValue: "",
		id: "batchText",
		height: 53,
	}
	$("#batchText").awsFormula(option);
	//刷新  $(".fieldarea .CodeMirror").width()
	$("#btnRefresh").click(function () {
		window.location = "./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_DATA_OPEN&groupId=" + frmMain.groupId.value;
	});
});
var setCodemirrorStyle = false;
function resizewin() {
	$(window).on('resize', function(e) {
		$("#context").height($(window).height() - $("#tooltip").outerHeight() - $(".awsui-toolbar").outerHeight() - 20);
	});
	$("#context").height($(window).height() - $("#tooltip").outerHeight() - $(".awsui-toolbar").outerHeight() - 20);
}

function getCheckAndDataByParam(param, data) {
	var obj = data[param];
	if (obj == null) {
		return {
			check : "",
			text : ""
		};
	} else {
		if (typeof obj == "string") {
			return {
				check : "",
				text : " value=\"" + obj + "\""
			}
		} else if (typeof obj == "boolean") {
			return {
				check : obj ? " checked=checked " : "",
				text : ""
			}
		}
	}
}

var codemirrorInputs = [];
function createNodeByData(datas, type) {
	$("#context").show();
	$("#no-security").hide();
	var html = "";
	var type = type ? " type=\"" + type + "\"" : "";
	var nodelength = $("div[name=boNode]").length;
	for (var i = 0, size = datas.length; i < size; i++) {
		var data = datas[i];
		var boId = " boId=\"" + data["boId"] + "\"";
		var boName = data["boName"];
		var appId = data.appId;
		var appName = data.appName;
		var appImgUrl = data.appImgUrl;
		var category = data.category;
		var isSub = data["isSub"];
		var obj = getCheckAndDataByParam("hide", data);
		var checkhide = obj.check;
		var inputhide = obj.text;
		obj = getCheckAndDataByParam("add", data);
		var checkadd = obj.check;
		var inputadd = obj.text;
		obj = getCheckAndDataByParam("del", data);
		var checkdel = obj.check;
		var inputdel = obj.text;

		html += "			<div name = \"boNode\" " + type + " class=\"boNode\"" + boId + ">";
		html += "				<table width=\"100%\">";
		html += "					<tr>";
		html += "						<td width=\"3%\" class=\"sortNum\">" + (i + nodelength + 1) + "</td>";
		html += "						<td width=\"97%\">";
		html += "								<table name=\"boTable\" class=\"table table-bordered\">";
		html += "									<tr name= \"head\"" + boId + " style=\"height:31px;cursor: pointer;\"  state=\"down\" onclick=\"upDownNode(this)\">";
		html += "										<th style=\"text-align:center;width:3%;border-right: 0px;\"><input type=\"checkbox\" " + boId + " name=\"selectNode\" class=\"ui-checkbox\" onclick=\"stopEvent(event);\"/></th>";
		html += "										<th style=\"width:" + (isSub ? "36" : "82") + "%;border-right: 0px;border-left: 0px;\"> " + "<img src='" + appImgUrl + "'>" + "<span title='" + appId + "'> " + appName + "</span> &raquo; " + category + " &raquo; " + boName + "</th>";
		html += "										<th style=\"width:" + (isSub ? "58" : "12") + "%;border-left: 0px;border-right: 0px;    line-height: 31px;\" colspan=\"3\">";
		if (isSub) {
			html += "											<span name=\"showSub\" class=\"boSet\">";
			html += "												<input type=\"checkbox\" name=\"hideSubc\"" + checkhide + "class=\"ui-checkbox\" id=\"hsub_" + data["boId"] + "\" />";
			html += "												&nbsp;<label  for=\"hsub_" + data["boId"] + "\"  style=\"margin-right:14px;display:inline-block;\">隐藏子表</label>";
			html += "												<input type=\"text\"  placeholder=\"自定义条件，结果返回true/false\" id='hideCustomInfo_" + data["boId"] + "' name=\"hideCustomInfo\" class=\"awsui-input\" " + inputhide + "  style=\"width:200px;\" />";
			codemirrorInputs.push("hideCustomInfo_" + data["boId"])
			html += "											</span>";
			html += "											<span name=\"addSub\" class=\"boSet\">" ;
			html += "												<input type=\"checkbox\" name=\"addSubc\"" + checkadd + " class=\"ui-checkbox\"  id=\"asub_" + data["boId"] + "\" />";
			html += "												&nbsp;<label  for=\"asub_" + data["boId"] + "\"  style=\"margin-right:5px;display:inline-block;\">不允许新增</label>";
			html += "												<input type=\"text\"  placeholder=\"自定义条件，结果返回true/false\" id='addCustomInfo_" + data["boId"] + "' name=\"addCustomInfo\" class=\"awsui-input\"" + inputadd + " style=\"width:200px;\" />";
			codemirrorInputs.push("addCustomInfo_" + data["boId"])
			html += "											</span>";
			html += "											<span name=\"delSub\" class=\"boSet\">";
			html += "												<input type=\"checkbox\" name=\"delSubc\" " + checkdel + "class=\"ui-checkbox\"   id=\"dsub_" + data["boId"] + "\" />";
			html += "												&nbsp;<label  for=\"dsub_" + data["boId"] + "\"  style=\"margin-right:5px;display:inline-block;\">不允许删除</label>";
			html += "												<input type=\"text\"  placeholder=\"自定义条件，结果返回true/false\" id='delCustomInfo_" + data["boId"] + "' name=\"delCustomInfo\" class=\"awsui-input\"" + inputdel + " style=\"width:200px;\" />";
			codemirrorInputs.push("delCustomInfo_" + data["boId"])
			html += "											</span>";
			html += "											<img src=\"../commons/img/alert1_16.png\" title=\"自定义条件优先于勾选的值\" style=\" vertical-align: top;margin-top: 6px;\"  onclick=\"stopEvent(event);\"/>";
		}
		html += "										</th>";
		html += "										<th style=\"width:" + (isSub ? "3" : "3") + "%;border-left: 0px; min-width: 37px;\">";
		html += "											<span name=\"button\" class=\"rightBtn\">";
		html += "												<img class=\"deleteBoNodeImg\" src=\"../commons/img/delete1_16.png\" onclick = \"deleteBoNode(this,event)\" style=\" vertical-align: top;\" />";
		// html += " <img src=\"../commons/img/up16.png\" awsui-qtip=\"收起字段配置\" onclick=\"upNode(this)\"/>";
		html += "												<img src=\"../commons/img/down16.png\"  awsui-qtip=\"展开字段配置\" onclick=\"upDownNode(this,event)\" style=\" vertical-align: top;\" />";
		html += "											</span>";
		html += "										</th>";
		html += "									</tr>";
		html += "								</table>";
		html += "							<div name=\"fieldarea\" class=\"fieldarea\">";
		html += "								<table name=\"boItemTable\" class=\"table table-bordered noBorderTop\">";
		html += "									<tr>";
		html += "										<th rowspan=\"2\" style=\"text-align:center;width:3%;\" class=\"noBorderTop\" ><input type=\"checkbox\" name=\"fieldAllSel\" class=\"ui-checkbox\"" + boId + "/></th>";
		html += "										<th rowspan=\"2\" style=\"width:18%;\" class=\"noBorderTop\" >名称</th>";
		html += "										<th rowspan=\"2\" style=\"width:18%;\" class=\"noBorderTop\" >标题</th>";
		html += "										<th style=\"text-align: center;width:61%;\" colspan=\"4\" class=\"noBorderTop\" >权限控制&nbsp;<img src=\"../commons/img/alert1_16.png\" style=\"vertical-align: top;\"  title=\"自定义条件优先于勾选的值\"/></th>";
		html += "									</tr>";
		html += "									<tr" + boId + ">";
		html += "										<th colspan=\"2\"><input type=\"checkbox\"  name=\"fieldHideAllSel\" class=\"ui-checkbox\" " + boId + "  id=\"chah_" + data["boId"] + "\"/>&nbsp;<label  for=\"chah_" + data["boId"] + "\">全选隐藏</label>";
		html += "										<a href=\"#\" class=\"btna\" onclick=\"batchsetHide(this,'" + boName + "')\" >批量设置</a></th>";
		html += "										<th colspan=\"2\"><input type=\"checkbox\" name=\"fieldReadAllSel\" class=\"ui-checkbox\"" + boId + " id=\"char_" + data["boId"] + "\"/>&nbsp;<label  for=\"char_" + data["boId"] + "\">全选只读</label>";
		html += "										<a href=\"#\" class=\"btna\" onclick=\"batchsetRead(this,'" + boName + "')\" >批量设置</a></th>";
		html += "									</tr>";
		for (var j = 0, sizej = data["fields"].length; j < sizej; j++) {
			var f = data["fields"][j];
			var fid = " fid=\"" + f["id"] + "\"";
			var name = f["name"];
			var label = f["label"];
			obj = getCheckAndDataByParam("hide", f);
			var checkfhide = obj.check;
			var inputfhide = obj.text;
			obj = getCheckAndDataByParam("read", f);
			var checkfread = obj.check;
			var inputfread = obj.text;
			html += "									<tr" + boId + fid + " " + type + " >";
			html += "										<td style=\"text-align:center;\"><input type=\"checkbox\"" + fid + " name=\"fieldSel\" class=\"ui-checkbox\"/></td>";
			html += "										<td>" + name + "</td>";
			html += "										<td>" + label + "</td>";
			html += "										<td class=\"checktd\"><input type=\"checkbox\"  " + checkfhide + " name=\"fieldHideSel\" id=\"chbh_" + f["id"] + "\" class=\"ui-checkbox\"/>&nbsp;<label  for=\"chbh_" + f["id"] + "\">隐藏</label></td>";
			html += "										<td class=\"fieldtxttd\"><input type=\"text\"  placeholder=\"自定义条件，结果返回true/false\" class=\"awsui-input fieldtxt\" id=\"fieldHideTxt"+f["id"]+"\" name=\"fieldHideTxt\"" + inputfhide + "></td>";
			html += "										<td class=\"checktd\"><input type=\"checkbox\" " + checkfread + "  name=\"fieldReadSel\" id=\"chbr_" + f["id"] + "\" class=\"ui-checkbox\"/>&nbsp;<label  for=\"chbr_" + f["id"] + "\">只读</label></td>";
			html += "										<td class=\"fieldtxttd\"><input type=\"text\"  placeholder=\"自定义条件，结果返回true/false\" class=\"awsui-input fieldtxt\" id=\"fieldReadTxt"+f["id"]+"\" name=\"fieldReadTxt\"" + inputfread + "></td>";
			html += "									</tr>";
			codemirrorInputs.push("fieldHideTxt"+f["id"], "fieldReadTxt"+f["id"])
		}
		html += "								</table>";
		html += "							</div>";
		html += "						</td>";
		html += "					</tr>";
		html += "				</table>";
		html += "		</div>";
	}
	$("#context").append($(html));
	createInputCodemirror(codemirrorInputs);
	bindEvent(datas);
	if (!setCodemirrorStyle) {
		setCodemirrorStyle = true;
		var w = ($("#context").width() - 48) * 0.61 / 2 - 15;
		var ele = document.createElement("style");
		ele.innerHTML = ".CodeMirror-hints{width:" + w + "px;}";
		document.getElementsByTagName('head')[0].appendChild(ele);
	}
}

function resetFormulaLabelMap(boId) {
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		dataType: "json",
		alert: false,
		data: {
			sid: frmMain.sid.value,
			cmd: 'CLIENT_M_FORMULA_EDITOR_GET_BO_DATA_MAP',
			boId: boId,
		},
		ok: function (r) {
			var data = r.data.data;
			if (data && data[0]) {
				formulaLabelMap = $.extend(true, formulaLabelMap, data[0]);
				boExpressKeywords = boExpressKeywords.concat(formulaLabelMap, data[1]);
			}
		}
	});
}

function createFieldByData(field, type) {
	$("#context").show();
	$("#no-security").hide();
	for ( var boId in field) {
		var html = "";
		var datas = field[boId];
		for (var j = 0, sizej = datas.length; j < sizej; j++) {
			var f = datas[j];
			var fid = " fid=\"" + f["id"] + "\"";
			var name = f["name"];
			var label = f["label"];
			obj = getCheckAndDataByParam("hide", f);
			var checkfhide = obj.check;
			var inputfhide = obj.text;
			obj = getCheckAndDataByParam("read", f);
			var checkfread = obj.check;
			var inputfread = obj.text;
			html += "									<tr boId=\"" + boId + "\"" + fid + " type=\"" + type + "\" >";
			html += "										<td style=\"text-align:center;\"><input type=\"checkbox\"" + fid + " name=\"fieldSel\" class=\"ui-checkbox\"/></td>";
			html += "										<td>" + name + "</td>";
			html += "										<td>" + label + "</td>";
			html += "										<td class=\"checktd\"><input type=\"checkbox\"  " + checkfhide + " name=\"fieldHideSel\" id=\"chbh_" + f["id"] + "\" class=\"ui-checkbox\"/>&nbsp;<label  for=\"chbh_" + f["id"] + "\">隐藏</label></td>";
			html += "										<td class=\"fieldtxttd\"><input type=\"text\"  placeholder=\"自定义条件，结果返回true/false\" class=\"awsui-input fieldtxt\" id=\"fieldReadTxt"+f["id"]+"\" name=\"fieldHideTxt\"" + inputfhide + "></td>";
			html += "										<td class=\"checktd\"><input type=\"checkbox\" " + checkfread + "  name=\"fieldReadSel\" id=\"chbr_" + f["id"] + "\" class=\"ui-checkbox\"/>&nbsp;<label  for=\"chbr_" + f["id"] + "\">只读</label></td>";
			html += "										<td class=\"fieldtxttd\"><input type=\"text\"  placeholder=\"自定义条件，结果返回true/false\" class=\"awsui-input fieldtxt\" id=\"fieldReadTxt"+f["id"]+"\" name=\"fieldReadTxt\"" + inputfread + "></td>";
			html += "									</tr>";
		}
		var div = $("div[boId=" + boId + "]");
		var tbody = div.find("table[name=boItemTable] tbody");
		tbody.append(html);
		tbody.find("input[type=text]").atFormula({
			sid : frmMain.sid.value
		});
		div.find("div[name=fieldarea]").css("height", "auto");
		if (sautoHeight[boId]) {
			sautoHeight[boId] = null;
		}

	}
}

function bindEvent(datas) {
	for (var i = 0, size = datas.length; i < size; i++) {
		var data = datas[i];
		var boId = data["boId"];
		$("div[boId=" + boId + "]").each(function() {
			bindAllSelect($(this).find("input[name=fieldAllSel]"), $(this).find("input[name=fieldSel]"));
			bindAllSelect($(this).find("input[name=fieldHideAllSel]"), $(this).find("input[name=fieldHideSel]"));
			bindAllSelect($(this).find("input[name=fieldReadAllSel]"), $(this).find("input[name=fieldReadSel]"));
		});
	}
	$("input[type=text]").atFormula({
		sid : frmMain.sid.value
	});
}
function bindAllSelect(allcheck, othercheck) {
	allcheck.off("click").on("click", function() {
		if ($(this).prop("checked")) {
			othercheck.prop("checked", true);
		} else {
			othercheck.removeAttr("checked");
		}
	});
	othercheck.off("click").on("click", function() {
		var that = this;
		var isAll = true;
		if ($(this).prop("checked")) {
			othercheck.each(function() {
				if (!$(that).is($(this)) && !$(this).prop("checked")) {
					isAll = false;
					return false;
				}
			});
			if (isAll) {
				allcheck.prop("checked", true);
			}
		} else {
			allcheck.removeAttr("checked");
		}
	});
}
function bindAllSelectCheckBox(allcheck, othercheck) {
	allcheck.on("ifClicked", function() {
		if (!$(this).prop("checked")) {
			othercheck.check("check");
		} else {
			othercheck.check("uncheck");
		}
	});
	othercheck.on("ifClicked", function() {
		var that = this;
		var isAll = true;
		if (!$(this).prop("checked")) {
			othercheck.each(function() {
				if (!$(that).is($(this)) && !$(this).prop("checked")) {
					isAll = false;
					return false;
				}
			});
			if (isAll) {
				allcheck.check("check");
			}
		} else {
			allcheck.check("uncheck");
		}
	});
}

function findParentTr(obj, num) {
	num = num != null ? num : 1;
	if ($(obj).is("tr")) {
		return $(obj);
	} else {
		if (num == 15) {
			// 15层级则视为找不到
			return null;
		}
		return findParentTr($(obj).parent(), num);
	}
}

function refreshSortNum() {
	$("div[name=boNode]").each(function(v, i) {
		$(this).find(".sortNum").html(v + 1);
	});
	if ($("div[name=boNode]").length == 0) {
		$("#context").hide();
		$("#no-security").show();
	}
}

function deleteAjax(json, func) {
	if (json.table.length == 0 && json.field.length == 0) {
		if (func) {
			func();
			$.simpleAlert("删除成功", "ok", 2000);
		}
		return;
	}
	awsui.ajax.request({
		type : "POST",
		url : "./jd",
		data : {
			sid : frmMain.sid.value,
			cmd : "CONSOLE_M_SEC_GROUP_DATA_DELETE",
			delData : escape(JSON.stringify(json)),
			groupId : frmMain.groupId.value
		},
		alert : false,
		dataType : "json",
		success : function(r) {
			if (r.result == "ok") {
				$.simpleAlert("删除成功", r.result, 2000);
				if (func) {
					func();
				}
			} else {
				$.simpleAlert(r.msg, r.result, 2000);
			}
		}
	});
}

function deleteBoNodes() {
	var node = $("input[name=selectNode]:checked");
	var fields = $("input[name=fieldSel]:checked");
	if (node.length + fields.length == 0) {
		$.simpleAlert("请至少选择一条记录进行删除");
		return;
	}
	awsui.MessageBox.confirm("信息提示", "确定要删除吗？", function() {
		var json = {
			"table" : [],
			"field" : []
		};
		var nodeMap = {};
		var trArray = [];
		node.each(function() {
			var key = findParentTr(this).attr("boId");
			nodeMap[key] = key;
			if ($("div[boId=\"" + key + "\"]").attr("type") != "new") {
				json.table.push(key);
			}
		});
		fields.each(function() {
			var tr = findParentTr($(this));
			var boId = tr.attr("boId");
			if (nodeMap[boId]) {// 如果boId已勾选则不处理
				return true;
			}
			if (tr.attr("type") != "new") {
				json.field.push(boId + "|" + tr.attr("fid"));
			}
			trArray.push({
				"dom" : tr,
				"boId" : boId
			});
		});
		deleteAjax(json, function() {
			for ( var key in nodeMap) {
				$("div[boId=" + key + "]").remove();
			}
			refreshSortNum();
			for (var i = 0, size = trArray.length; i < size; i++) {
				var boId = trArray[i]["boId"];
				trArray[i]["dom"].remove();
				$("div[boId=" + boId + "]").find("div[name=fieldarea]").css("height", "auto");
				if (sautoHeight[boId]) {
					sautoHeight[boId] = null;
				}
			}
		});
	}, null);
	return;
}

function deleteBoNode(obj,event) {
	var tr = findParentTr(obj);
	var name = tr.children().eq(1).text();
	awsui.MessageBox.confirm("信息提示", "确定要删除吗？<br>即将删除表：" + $.trim(name) + "的配置", function() {
		var boId = tr.attr("boId");
		var json = {
			"table" : [],
			"field" : []
		};
		if ($("div[boId=\"" + boId + "\"]").attr("type") != "new") {
			json.table.push(boId);
		}
		deleteAjax(json, function() {
			$("div[boId=" + boId + "]").remove();
			refreshSortNum();
		});
	}, null);
	stopEvent(event);
}

var sautoHeight = {};
function upDownNode(obj,event) {
	obj = $(obj);
	var time = 200;
	var ptr = findParentTr(obj);
	if (obj.is("tr")) {
		obj = obj.find("span[name=button] img").eq(1);
	}
	var boId = ptr.attr("boId");
	var div = $("div[boId=" + boId + "]").find("div[name=fieldarea]");
	var state = ptr.attr("state");
	if (state == "up") {
		obj.attr("src", "../commons/img/down16.png");
		obj.attr("awsui-qtip", "展开字段配置");
		ptr.attr("state", "down");
		div.animate({
			height : "0px"
		}, time, function() {
			div.hide();
		});
	} else {
		obj.attr("src", "../commons/img/up16.png");
		obj.attr("awsui-qtip", "收起字段配置");
		ptr.attr("state", "up");
		var autoHeight = sautoHeight[boId];
		autoHeight = autoHeight == null ? div.css('height', 'auto').height() : autoHeight;
		sautoHeight[boId] = autoHeight;
		div.css('height', 0);
		div.show();
		div.animate({
			height : autoHeight
		}, time, function() {

		});
	}
	if(event)
	stopEvent(event);
	
	refreshCodemirror();
}

function batchsetHide(obj, boName) {
	openTextBox(obj, boName, "hide");
}

function batchsetRead(obj, boName) {
	openTextBox(obj, boName, "read");
}

function openTextBox(obj, boName, type) {
	var boId = findParentTr($(obj)).attr("boId");
	$("#dlgname").html(boName);
	$("#dlgtype").html(type == "hide" ? "隐藏" : "只读");
	$("#batchText").val("");
	var typeDom = type == "hide" ? "fieldHideTxt" : "fieldReadTxt";
	var typeCheck = type == "hide" ? "fieldHideSel" : "fieldReadSel";
	var checks = $("div[boId=" + boId + "]").find("input[name=" + typeCheck + "]:checked");
	if (checks.length == 0) {
		$.simpleAlert("请至少选择一条记录进行批量设置");
		return false;
	}
	var contextDatatmp = {};
	contextDatatmp.data = ["BO_" + boId];
	window["batchText_Codemirror"].setOption("contextData", contextDatatmp);
	var buttons = [ {
		text : '确定',
		cls : "blue",
		handler : function() {
			var val = $("#batchText").val();
			if ($.trim(val) != "") {
				if (checks.length > 0) {
					checks.each(function() {
						findParentTr($(this)).find("input[name=" + typeDom + "]").each(function () {
							initFormulaEditor(val, window[$(this).attr("id") + "_Codemirror"]);
						});
						
					});
				} else {
					$.simpleAlert("请至少选择一条记录进行批量设置");
				}
			}
			$("#dlg").dialog("close");
		}
	}, {
		text : '批量清空',
		cls : "red",
		handler : function() {
			if (checks.length > 0) {
				checks.each(function() {
					findParentTr($(this)).find("input[name=" + typeDom + "]").each(function () {
						initFormulaEditor("", window[$(this).attr("id") + "_Codemirror"]);
					});
				});
			} else {
				$.simpleAlert("请至少选择一条记录进行批量设置");
			}
			$("#dlg").dialog("close");
		}
	}, {
		text : '关闭',
		handler : function() {
			$("#dlg").dialog("close");
		}
	} ]
	$("#dlg").dialog({
		buttons : buttons
	});
	setTimeout(function () {
		initFormulaEditor("", window["batchText_Codemirror"]);
	}, 100);
}

function openTreeAdd() {
	var waiturl = "../commons/wait.htm";
	var buttons = [ {
		text : '确定',
		cls : "blue",
		handler : function() {
			var childwin = FrmDialog.win();
			var result = childwin.getValue();
			if (!result) {
				return false;
			}
			if (result.length == 0) {
				$.simpleAlert("请选择数据信息", "info", 2000);
				return false;
			}
			var curData = getData();
			// 去重处理
			var os = repeatBuildData(curData, result);
			var obj = os[0];
			var msgs = os[1];
			if (obj.table.length > 0) {
				createNodeByData(obj.table, "new");
				var boId = obj.table[0]["boId"];
				if (boIdList.indexOf(boId) < 0) {
					resetFormulaLabelMap(boId);
					boIdList += "," + boId;
				}
			}
			createFieldByData(obj.field, "new");
			var msgstr = "";
			for(var i=0;i<msgs.length;i++){
				var msg = msgs[i];
				msgstr += msg.mt + "已存在";
				for(var j=0;j<msg.mf.length;j++){
					msgstr += j == 0 ? "，并添加字段：" : "、";
					msgstr += msg.mf[j];
				}
				msgstr += i== msgs.length -1 ? "" : "<br>";
			}
			FrmDialog.close();
			if(msgstr.length > 0){
				var time = msgstr.length / 15*1000;
				$.simpleAlert(msgstr,"info",time < 2000 ? 2000 : time);
			}
		}
	}];
	var width = 480;
	var height = 500;
	FrmDialog.open({
		width : width,
		height : height,
		title : '添加数据对象',
		url : encodeURI("./w?sid=" + $("input[name=sid]").val() + "&cmd=CONSOLE_M_SEC_GROUP_DATA_TREE_OPEN"),
		buttons : buttons
	});
}

function repeatBuildData(curData, result) {
	var obj = {
		table : [],
		field : {}
	};
	var msgs = [];
	for (var j = 0, sizej = result.length; j < sizej; j++) {
		var r = result[j];
		for (var i = 0, size = curData.length; i < size; i++) {
			var c = curData[i];
			var isExisttable = false;
			if (c.boId == r.boId) {// 此表存在
				var msg = {
					mt : (r.boName),
					mf : []
				};
				isExisttable = true;
				// 对比字段
				var exists = [];
				// 存放已经存在的字段
				for (var m = 0, msize = r.fields.length; m < msize; m++) {
					var rf = r.fields[m];
					var isExist = false;
					for (var k = 0, ksize = c.fields.length; k < ksize; k++) {
						var cf = c.fields[k];
						if (rf.id == cf.id) {
							isExist = true;
							exists.push(cf.id);
							break;
						}
					}
					if (!isExist) {
						msg.mf.push(rf.label);
						if (obj.field[c.boId]) {
							obj.field[c.boId].push(rf);
						} else {
							obj.field[c.boId] = [ rf ];
						}
					}
				}
				if (exists.length != c.fields.length) {
					// 存在已废除的字段
					for (var k = 0, ksize = c.fields.length; k < ksize; k++) {
						var cf = c.fields[k];
						var temp = false;
						for (var m = 0, msize = exists.length; m < msize; m++) {
							if (exists[m] == cf.id) {
								break;
								temp = true;
							}
						}
						if (!temp) {
							console.log(c.boName + "的字段" + cf.name + "已经废除");
						}
					}
				}
				// 废除字段判断结束
				// 对比字段结束
				msgs.push(msg);
				break;
			}
		}
		if (!isExisttable) {
			obj.table.push(r);
		}
	}
	return [obj,msgs];
}

function saveData() {
	var ja = getData();
	awsui.ajax.request({
		type : "POST",
		url : "./jd",
		data : {
			sid : frmMain.sid.value,
			cmd : "CONSOLE_M_SEC_GROUP_DATA_SAVE",
			securityData : escape(JSON.stringify(ja)),
			groupId : frmMain.groupId.value
		},
		alert : false,
		dataType : "json",
		success : function(r) {
			if (r.result == "ok") {
				$.simpleAlert("保存成功", r.result, 2000);
				$("div[type=new]").removeAttr("type");
			} else {
				$.simpleAlert(r.msg, r.result, 2000);
			}
		}
	});
}

function getData() {
	var ja = [];
	$("div[name=boNode]").each(function() {
		var jo = {};
		var thiso = $(this);
		// var boName = data["boName"];
		// var isSub = data["isSub"];
		jo.boId = thiso.attr("boId");
		var temp = getCheckOrTextValue("hideSubc", "hideCustomInfo", thiso);
		if (temp != null) {
			jo.hide = temp;
		}
		temp = getCheckOrTextValue("addSubc", "addCustomInfo", thiso);
		if (temp != null) {
			jo.add = temp;
		}
		temp = getCheckOrTextValue("delSubc", "delCustomInfo", thiso);
		if (temp != null) {
			jo.del = temp;
		}
		jo.fields = [];
		var thisfields = $(this).find("tr[fid]");
		thisfields.each(function() {
			var fobj = {};
			fobj.id = $(this).attr("fid");
			temp = getCheckOrTextValue("fieldHideSel", "fieldHideTxt", $(this));
			if (temp != null) {
				fobj.hide = temp;
			}
			temp = getCheckOrTextValue("fieldReadSel", "fieldReadTxt", $(this));
			if (temp != null) {
				fobj.read = temp;
			}
			// fobj.name;
			// fobj.label;
			jo.fields.push(fobj);
		});
		ja.push(jo);
	});
	return ja;
}

function getCheckOrTextValue(namec, namet, obj) {
	var text = obj.find("input[name=" + namet + "]").val();
	if ($.trim(text) != "") {
		return text;
	}
	if (obj.find("input[name=" + namec + "]").prop("checked")) {
		return "true";
	}
	return "false";
}

function stopEvent(e) {
	e.stopPropagation();
	e.cancelBubble = true;
}

function createInputCodemirror(codemirrorInputs) {
	//初始化codemirror文本框
	var contextData = {};
	contextData.data = [];
	var option = {
		sid: frmMain.sid.value,
		inDialog: true,
		contextData: contextData,
		targetWindow: parent,
	}
	for (var i = 0; i< codemirrorInputs.length; i++){
		if (!window[codemirrorInputs[i] + "_Codemirror"]) {
			var $this = $("#" + codemirrorInputs[i]);
			option["defaultValue"] = $this.val();
			var id = $this.attr("id");
			option["id"] = $this.attr("id");
			var boid = $this.parent().parent().attr("boid");
			var appId = "";
			if (id.indexOf("hideCustomInfo_") > -1 || id.indexOf("addCustomInfo_") > -1 || id.indexOf("delCustomInfo_") > -1) {
				boid = id.replace($this.attr("name") + "_", "");
				appId = $this.parents("tr[boid=" + boid + "]").find("th span[title]").attr("title");
			} else {
				appId = $this.parents("div[boid=" + $this.parent().parent().attr("boid") + "]").find("th span[title]").attr("title");
			}
			option["contextData"]["data"] = ["BO_" + boid];
			option["contextData"]["appId"] = appId;
			$this.awsFormula(option);
			$(".CodeMirror").on("click", function (e) {
				e.stopPropagation();//阻止事件冒泡即可
			})
		}
	}
}

function refreshCodemirror(){
	for (var i = 0; i< codemirrorInputs.length; i++){
		window[codemirrorInputs[i] + "_Codemirror"].refresh();
	}
}