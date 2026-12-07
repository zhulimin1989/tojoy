$(document).ready(function () {
		if (setDataList.groups == null || setDataList.groups.length == 0) {
			$(".groupNodes").html("<div style=\"text-align: center; padding: 20px;\"></div>");
			$(".addGroupBtn.legn").hide();
			var btnHtm = "<button type=\"button\" class=\"button blue custom addGroupBtn group\" onclick=\"buildGroup.appendGroupObj();\" style=\"float: none; display: inline-block;\">" + 创建分组 + "</button>";
			$(".groupNodes div").append(btnHtm);
		} else {
			buildGroup.appendGroupObj(setDataList.groups);
		}
		// 初始化组件
		$(window).resize(function () {
			$(".groupNodes").height($(window).height() - $("#titlelegend").height() - 58);
		});
		$("#buttoneditLiveSearch").buttonedit({
			onLiveSearch: function (e) {
				initDelegationRangeData($("#buttoneditLiveSearch").val());
			}
		});
		$(".groupNodes").height($(window).height() - $("#titlelegend").height() - $("#menuACDiv").height() - 63);
});

//打开流程选择框
function openDelegationRange(obj) {
	if (rangeDataList == null) {
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			alert: false,
			data: {
				cmd: "com.actionsoft.apps.workbench_delegation_processlist",
				sid: $('#sid').val()
			},
			success: function (data) {
				rangeDataList = data;
				initDelegationRangeData();
			}
		});
	}
	$("#delegationRangeDlg").dialog({
		buttons: [{
			text: 确定,
			cls: "blue",
			handler: function () {
				$("#usersuper").children("div:first").html("");
				tempContext = [];
				$("input:checkbox:checked").each(function () {
					var p = $(this);
					tempContext.push({
						value: p.attr("id"),
						name: p.attr("name")
					});
				});
				buildGroup.appendProcessObj(obj, tempContext);
				$("#delegationRangeDlg").dialog("close");
			}
		}]
	});
	$("#content").css("height", $("#content").parent().height() - 100);
	$("#delegationDataList").css("height", $("#content").parent().height() - 130);
}

//var groupsJson = {
//	setting: {},
//	groups: [
//		{
////			title: "",
//			datas: [{
///				value: "",
//				name: "",
//				icon: ""
//			}]
//		}
//	]
//};
var buildGroup = {
	buildGroupHtml: function (group, i) {
		var groupName = "";
		var title = "";
		var displayOpen = "";
		var displayClose = "";
		var isLast = false;
		if (group != null) {
			groupName = group.name;
			title = group.title;
			if (group.displayType == "close") {
				displayClose = "checked = \"checked\"";
				displayOpen = "";
			} else {
				displayClose = "";
				displayOpen = "checked = \"checked\"";
			}
		} else {
			i = $("span[name=num]").length;
			displayClose = "";
			displayOpen = "checked = \"checked\"";
		}
		var html = "\t\t\t\t\t<div class=\"groupNode\">\n" +
			"\t\t\t\t\t\t<table name=\"nodeInfo\" class=\"nodeInfo\">\n" +
			"\t\t\t\t\t\t\t<colgroup>\n" +
			"\t\t\t\t\t\t\t\t<col width=\"20%\"/>\n" +
			"\t\t\t\t\t\t\t\t<col />\n" +
			"\t\t\t\t\t\t\t\t<col width=\"142px\"/>\n" +
			"\t\t\t\t\t\t\t</colgroup>\n" +
			"\t\t\t\t\t\t\t<tr>\n" +
			"\t\t\t\t\t\t\t\t<td  ><span name=\"num\">" + (i + 1) + "</span>、" + 分组标题 + "</td>\n" +
			"\t\t\t\t\t\t\t\t<td><span class=\"required\"> <input   class=\"txt\" type=\"text\" maxlength='200' value=\"" + title + "\" name=\"groupName\" style=\"width: 98%;\"></span></td>\n<td>";
		html += "\t\t\t\t\t\t\t\t<button name=\"delGroupBtn\" type=\"button\" class=\"button red custom\" style='margin-right:0px;' onclick=\"buildGroup.delGroupBtn(this);\" >" + 删除 + "</button>\n";
		html += "\t\t\t\t\t\t\t\t<img name=\"upGroupBtn\" class=\"custom updown\" src='../apps/_bpm.platform/img/model/navup.gif' onclick=\"buildGroup.up(this);\" />\n";
		html += "\t\t\t\t\t\t\t\t<img name=\"downGroupBtn\" class=\"custom updown\" src='../apps/_bpm.platform/img/model/navdown.gif' onclick=\"buildGroup.down(this);\" />";
		html += "</td>\n" +
			"\t\t\t\t\t\t\t</tr>\n" +
			"\t\t\t\t\t\t\t<tr>\n" +
			"\t\t\t\t\t\t\t\t<td >" + 流程组列表展示状态 + "</td>" +
			"\t\t\t\t\t\t\t\t<td ><input class=\"awsui-radio\" " + displayOpen + " name=\"listDisplayType" + i + "\"  value=\"open\" type=\"radio\">" +
			"<label class=\"awsui-radio-label\" for=\"rdo1\">" + 展开 + "</label>" +
			"<input class=\"awsui-radio\" name=\"listDisplayType" + i + "\" " + displayClose + "  value=\"close\" type=\"radio\">" +
			"<label class=\"awsui-radio-label\" for=\"rdo2\">" + 合并 + "</label></td>" +
			"\t\t\t\t\t\t\t</tr>\n" +
			"\t\t\t\t\t\t</table>\n" +
			"\t\t\t\t\t\t<table name=\"processInfos\" class=\"processInfos\"  >\n" +
			"\t\t\t\t\t\t\t<colgroup> <col width=\"37%\"/> <col /> <col width=\"60\"/> </colgroup>\n" +
			"\t\t\t\t\t\t\t<tr>\n" +
			"\t\t\t\t\t\t\t\t<th style=\"text-align: left;\">" + 流程名称 + "</th>\n" +
			"\t\t\t\t\t\t\t\t<th style=\"text-align: left;cursor:help;\">" + 图标路径 + "</th>\n" +
			"\t\t\t\t\t\t\t\t<th><img name=\"addProcess\" onclick=\"openDelegationRange(this);\" title=\"" + 添加流程 + "\"  class=\"processAdd\" src=\"../commons/img/add1_16.png\" border=\"0\"></img></th>\n" +
			"\t\t\t\t\t\t\t</tr>\n";
		if (group != null && group.datas != null) {
			for (var i = 0, size = group.datas.length; i < size; i++) {
				html += this.buildProcessHtml(group.datas[i]);
			}
		}
		html += "\t\t\t\t\t\t</table>\n" +
			"\t\t\t\t\t</div>";
		return html;
	},
	appendGroupObj: function (groups) {
		var html = "";
		if (groups == null) {
			if ($(".groupNodes .addGroupBtn").length > 0) {
				$(".addGroupBtn.group").hide();
				$(".addGroupBtn.legn").fadeIn(500);
				$(".groupNodes").html("");
			}
			html += this.buildGroupHtml();
		} else {
			for (var i = 0, size = groups.length; i < size; i++) {
				html += this.buildGroupHtml(groups[i], i);
			}
		}
		$(".groupNodes").append(html);
		if (groups != null) {
			this.refreshSelectProcessDiv();
		} else {
			$("input[name=groupName]:last").focus();
		}
		this.refreshSortBtns();
		$("input[type='radio']").check();
	},
	refreshSortBtns: function () {
		var size = $(".groupNode").length;
		$(".groupNode").each(function (i) {
			//控制sort的显示隐藏
			if (size == 1) {
				$(this).find(".updown").hide();
			} else {
				if (i == 0) {
					$(this).find("img[name=upGroupBtn]").hide();
					$(this).find("img[name=downGroupBtn]").show();
				} else if (i == size - 1) {
					$(this).find("img[name=upGroupBtn]").show();
					$(this).find("img[name=downGroupBtn]").hide();
				} else {
					$(this).find(".updown").show();
				}
			}
		});
	},
	buildProcessHtml: function (data) {
		var icon = data.icon != null ? data.icon : "";
		var html = "";
		html += "<tr class='hoverTr'>";
		html += "<td processid=\"" + data.value + "\"><span title='" + data.name + "'>" + data.name + "</span></td>";
		html += "<td><input placeholder=\"" + 请使用像素图片格式例如 + "../console/images/logo32.png\" class=\"txt\" type=\"text\" style=\"width: 98%;\" maxlength='300' value=\"" + icon + "\" name=\"processIcon\"></td>";
		html += "<td><img name=\"delProcess\" onclick=\"buildGroup.delProcessBtn(this);\" title=\"" + 删除流程 + "\"  class=\"processAdd\" src=\"../commons/img/delete1_16.png\" border=\"0\"></img></td>";
		html += "</tr>";
		return html;
	},
	appendProcessObj: function (obj, datas) {
		var html = "";
		for (v in datas) {
			html += this.buildProcessHtml(datas[v]);
		}
		$(obj).parent().parent().parent().append(html);
		this.refreshSelectProcessDiv();
	},
	delGroupBtn: function (obj) {
		$(obj).parent().parent().parent().parent().parent().remove();
		this.refreshNum();
		this.refreshSelectProcessDiv();
	},
	delProcessBtn: function (obj) {
		$(obj).parent().parent().remove();
		this.refreshSelectProcessDiv();
	},
	refreshNum: function () {
		var spans = $("span[name=num]");
		spans.each(function (i) {
			$(this).text(i + 1);
		});
	},
	refreshSelectProcessDiv: function () {
		$(".app").show();
		//f标识0为不显示，通过标识可以避免父层结构的判断
		var processDivf1 = $(".processDiv").attr("f", "1");
		processDivf1.show();
		processDivf1.find("label").removeClass("marginLeft22");
		processDivf1.find(".icheckbox_minimal-grey").show();
		$("td[processid]").each(function () {
			var checkobj = $("#" + $(this).attr("processid"));
			checkobj.check("uncheck");
			var checkobjp = checkobj.parent();
			checkobjp.parent().attr("f", "0");
			checkobjp.hide().next().addClass("marginLeft22");
		});
		$(".app").each(function () {
			if ($(this).find(".processDiv[f=1]").length == 0) {
				$(this).hide();
			}
		});
	},
	getDatas: function () {
		var groups = [];
		var flag = true;
		if ($(".groupNode").length == 0) {
			return null;
		}
		$(".groupNode").each(function (i) {
			var title = $(this).find("input[name=groupName]").val();
			var pix = 分组2 + " " + (i + 1) + "：";
			if ($.trim(title) == "") {
				flag = false;
				$.simpleAlert(pix + "[" + 分组标题 + "]" + 不允许为空, "info", 2000);
				return false;
			}
			var process = $(this).find("td[processid]");
			if (process.length == 0) {
				flag = false;
				$.simpleAlert(pix + 请至少选择一条流程, "info", 2000);
				return false;
			}
			var datas = [];
			process.each(function () {
				var td = $(this);
				datas.push({
					value: td.attr("processid"),
					name: td.text(),
					icon: td.parent().find("input[name=processIcon]").val()
				});
			});
			var displayType = $(this).find("input[type='radio']:checked").val();
			groups.push({
				title: title,
				datas: datas,
				displayType: displayType
			});
		});
		if (flag) {
			return groups;
		}
		return flag;
	},
	up: function (obj) {
		var gobj = this.findPrevObj($(obj), ".groupNode");
		gobj.after(gobj.prev());
		this.refreshSortBtns();
		this.refreshNum();
	},
	down: function (obj) {
		var gobj = this.findPrevObj($(obj), ".groupNode");
		gobj.before(gobj.next());
		this.refreshSortBtns();
		this.refreshNum();
	},
	findPrevObj: function (obj, selector) {
		var p = obj.parent();
		if (p.is("body")) {
			return null;
		}
		if (p.is(selector)) {
			return p;
		} else {
			return this.findPrevObj(p, selector);
		}
	}
};

function saveProcessSetting(enableCallback) {
	var groups = buildGroup.getDatas();
	if (groups === false) {
		enableCallback();
		return false;
	}
	var setDataList = {
		setting: {},
		groups: groups
	};
	$.simpleAlert(正在保存 + "...", "loading");
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		dataType: "json",
		alert: false,
		data: {
			cmd: "com.actionsoft.apps.workbench_processSetting_save",
			sid: $('#sid').val(),
			datas: awsui.encode(setDataList)
		},
		success: function (data) {
			enableCallback();
			$.simpleAlert("close");
			if (data.result == "ok") {
				$.simpleAlert(保存成功, "ok", 2000);
			} else {
				$.simpleAlert(data.msg, data.result, 2000);
			}
		}
	});
}

//初始化流程数据，将获取的json以表格形式展现
function initDelegationRangeData(appNameStr) {
	$("#processRange").children('tbody').html("");
	var list = rangeDataList.data.list;
	var oldProcessGroupId = null;
	var oldAppId = null;
	if (list.length > 0) {
		$("#delegationDataList").show();
		$("#noDataTip").hide();
		for (var i = 0; i < list.length; i++) {
			var processDef = list[i];
			var processGroupId = processDef.processGroupId;
			var processGroupName = processDef.processGroupName;
			var appIcon = processDef.appIcon;
			var appName = processDef.appName;
			var appId = processDef.appId;
			var processDefId = processDef.processDefId;
			var processDefName = processDef.name;
			if (!appNameStr || appName.indexOf(appNameStr) > -1 || appId.indexOf(appNameStr) > -1 || processDefName.indexOf(appNameStr) > -1) {
				if (oldAppId != appId) {
					$("#processRange").children('tbody').append("<tr class='app' name='" + appId + "'></tr>");
					$(".app[name='" + appId + "']").append("<td name='" + appId + "'></td>");
					$("td[name='" + appId + "']").append("<legend class='processAppName' id='" + appId + "'>" + appName + "<span class='checkTool rcheck' onclick='checkEvent(this,0)'>" + 反选 + "</span><span class='checkTool checkA' onclick='checkEvent(this,1)'>" + 全选 + "</span></legend>");
					oldAppId = appId;
				}
				var checked = "";
				var processDiv = "<div class='processDiv' title='" + processGroupName + "/" + processDefName + "'><input class='awsui-checkbox processDef' " + checked + " id='" + processDefId + "' name='" + processDef.name + "' value='" + processDefId + "' type='checkbox' /><label class='awsui-checkbox-label' for='" + processDefId + "'>" + processGroupName + "/" + processDefName + "</label></div>";
				$("td[name='" + appId + "']").append(processDiv);
				//$(".processdef[name='" + processGroupId + "']:last").append("<td style='vertical-align: top;'><input class='awsui-checkbox processDef' " + checked + " id='" + processDefId + "' name='" + processDef.name + "' value='" + processDefId + "' type='checkbox' /><label class='awsui-checkbox-label' for='" + processDefId + "'>" + processDefName + "</label></td>");
			}
		}
		$(".processDef").check();
		buildGroup.refreshSelectProcessDiv();
		$.simpleAlert("close");
	} else {
		$("#delegationDataList").hide();
		$("#noDataTip").show();
	}
}

function checkEvent(obj, type) {
	var checkboxs = $(obj).parent().parent().find(".processDiv .awsui-checkbox:visible");
	if (type == 0) {
		//反选
		checkboxs.each(function (e) {
			if ($(this).prop("checked")) {
				$(this).check("option", "checked", false);
			} else {
				$(this).check("option", "checked", true);
			}
		});
	} else {
		//全选
		checkboxs.check("option", "checked", true);
	}
}

function setAc(id) {
	var winSize = autoWinSize();
	var width = winSize.width < 640 ? 640 : winSize.width;
	FrmDialog.open({
		title: 自定义菜单权限,
		closable: false,
		width: width,
		height: 410,
		url: "./w",
		data: {
			sid: $("input[name=sid]").val(),
			cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId: id,
			resourceType: "workbench.customMenu"
		},
		buttons: [{
			text: 添加,
			cls: "blue",
			handler: function () {
				FrmDialog.win().saveAC();
			}
		}, {
			text: 关闭,
			handler: function () {
				FrmDialog.close();
			}
		}]
	});
}

function changeACAfter(ac) {
	var resourceID = ac.resourceID;
	if (ac.list.length > 0) {
		$("button[menuid=" + resourceID + "]").text(已授权);
	} else {
		$("button[menuid=" + resourceID + "]").text(acSetName);
	}
}

function autoWinSize() {
	var clientHeight = document.documentElement.clientHeight - 100;
	var clientWidth = document.documentElement.clientWidth * 0.85;
	var ex = getExplorer();
	var exheight = 24;
	if ("Firefox" == ex) {
		exheight += 10;
	}
	if ("IE" == ex) {
		exheight += 15;
	}
	if (clientWidth < 600) {
		clientWidth = 600;
	}
	if (clientWidth > 800) {
		clientWidth = 800;
	}
	if (clientHeight < 200) {
		clientHeight = 200;
	}
	if (clientHeight > 496) {
		clientHeight = 496 + exheight;
	}
	return {
		height: clientHeight,
		width: clientWidth
	};
}