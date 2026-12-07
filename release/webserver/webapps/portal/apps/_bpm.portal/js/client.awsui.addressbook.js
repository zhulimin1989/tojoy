var adressTree; // 树
var treeSetting = { // 树形配置
	dataModel: {
		data: treeData
	},
	checkbox: choiceType == "single" ? false : true,
	inheritOnlyVisible: leafType == "dept",
	event: {
		beforeExpand: expand,
		onCheck: checkNode,
		onClick: clickNode,
		onDblClick: dblClickNode
	}
};
var separator = " ";
if (isAdvMode) {
	separator = config.separator || ",";
}
var sourceFields = sourceField.split(",");
var targetFields = targetField.split(",");
var stObj = {};
var currentSourceField = "";
var isMapFormat = false;
if (config.filter && config.filter.addressSetting) {
	isMapFormat = config.filter.addressSetting.isMapFormat;
} else if (config.commonfilter && config.commonfilter.isMapFormat) {
	isMapFormat = config.commonfilter.isMapFormat;
}
for (var i = 0; i < sourceFields.length; i++) {
	if (sourceFields[i] && targetFields[i]) {
		stObj[sourceFields[i]] = targetFields[i];
		if (targetFields[i] == config.boItemName) {
			currentSourceField = sourceFields[i];
		}
	}
}
var confirmBtn;
try {
	confirmBtn = parent.$("#id-awsui-win-frm-2013address_dialog button:first"); // 确定按钮
} catch (e) {
	try {
		confirmBtn = $(parent.document.getElementById("confirmBtn")); // 确定按钮
	} catch (e) {
	}
}
$(document).ready(function () {
	if (confirmBtn) {
		if (choiceType == "single") {
			$("#selectTr").hide();
			confirmBtn.attr("disabled", "true");
			confirmBtn.addClass("disable");
		} else if (selectData && selectData.length == 0) {
			confirmBtn.attr("disabled", "true");
			confirmBtn.addClass("disable");
		}
	}
	try {
		var pc = parent.$("#id-awsui-win-frm-2013address_dialog .dlg-content");
		pc.css("border-width", "0px");
	} catch (e) {
	}
	var width = $(window).width() - 5;
	var height = $(window).height();
	$("#nav_tab").outerWidth(width - 5);
	$("#selectDiv").outerWidth(width);
	$("#searchDiv").outerWidth(width - 2);
	$("#mainDiv").outerWidth(width).height($("#selectDiv").is(":visible") ? height - $("#selectDiv").outerHeight() - 20 : height - 5);
	$("#main_content").outerWidth(width - 1).height($("#mainDiv").height() - 50);
	//人员历史记录高度
	$("#main_content_left").width($("#main_content").width() - $("#main_content_right").width() - 5);
	$(".main_content_user").outerHeight(height).height($("#main_content").height() + 5);
	$("#main_content_right").height($("#main_content_left").height() - 1);
	var addressType = config.filter.addressType;
	//是不是人员地址簿
	var showHistoryPanel = false;
	if (addressType == "user") {
		//判断是不是高级模式
		if (config.filter.isAdvMode) {
			//高级模式下判断叶子节点类型
			var leafType = config.filter.addressSetting.leafType;
			if (leafType == "user") {
				for (var key in sourceFields) {
					if (sourceFields[key] == "UID") {
						showHistoryPanel = true;
						break;
					}
				}
			}
		}
		else {
			showHistoryPanel = true;
			var leafType = "user";
			
		}
	}
	//地址簿是自定义数据源不显示历史
	if (!showHistoryPanel || hasSourceDataClass == "true") {
		$("#main_content_right").hide();
		$("#main_content_left").width($("#main_content").width());
	} else {
		//初始化选择历史
		getHistoryData();
	}
	// 页签
	if (config.filter && config.filter.addressSetting) {
		var range = config.filter.addressSetting.range;
		var leafType = config.filter.addressSetting.leafType;
		if (leafType == "dept") {
			range = "department";
		} else if (leafType == "team") {
			range = "team";
		}
		if (range != "all") {
			if (range.indexOf("department") < 0 && hasSourceDataClass != "true") {
				$("#nav_tab a[tit=org]").remove();
			}
			if (range.indexOf("role") < 0 || hasSourceDataClass == "true" || noRoleAndTeam) {
				$("#nav_tab a[tit=role]").remove();
			}
			if (range.indexOf("position") < 0 || hasSourceDataClass == "true" || !existPositions || noRoleAndTeam) {
				$("#nav_tab a[tit=position]").remove();
			}
			if (range.indexOf("team") < 0 || hasSourceDataClass == "true" || noRoleAndTeam) {
				$("#nav_tab a[tit=team]").remove();
			}
			if (!$("#nav_tab a:first").hasClass("active")) {
				$("#nav_tab a:first").click();
			}
		}
	}
	// 删除按钮
	$("#selectDiv").on("mouseover", function () {
		if ($(".awsui-item").length > 0) {
			$("#deleteAll").show();
		}
	});
	$("#selectDiv").on("mouseleave", function () {
		$("#deleteAll").hide();
	});
	initAWSUITab("main_content");
	// 初始化搜索框
	var lang = "zh-CN";
	if (language == "en") {
		lang = "en";
	} else if (language == "big5") {
		lang = "zh-TW";
	}
	var searchOpt = {
		width: $("#main_content").width(),
		multiple: true,
		language: lang,
		dropdownCssClass: "awsui-select2-dropdown-height",
		placeholder: 请输入查询条件,
		templateResult: templateResult,
		ajax: {
			url: './jd?sid=' + sid + '&cmd=CLIENT_AWSUI_ADDRESS_SEARCH',
			dataType: 'json',
			delay: 250,
			data: function (params) {
				var query = {
					type: leafType, // 查询类型
					config: BASE64.encoder(awsui.encode(config)),
					appId: appId,
					sourceField: sourceField,
					keyWord: params.term,// 搜索框内输入的内容
					page: params.page || 1,// 第几页，分页
					limit: 12// 每页显示多少行
				};
				return query;
			},
			processResults: function (data, params) {
				params.page = params.page || 1;
				var list = data.data.list;
				handleWebChatShow(list,"search");
				setTimeout(function(){
					bindWWOpenData();
				},200);
				return {
					results:list ,
					pagination: {
						more: params.page < data.data.totalPageNum
					}
				};
			}
		},
		minimumInputLength: 1
	};
	try {
		var userAgent = navigator.userAgent.toLowerCase();
		var browserVersion = (userAgent.match(/.+(?:rv|it|ra|ie)[\/: ]([\d.]+)/) || [])[1];
		if (navigator.appName == "Microsoft Internet Explorer" && browserVersion == 9) {
			delete searchOpt.multiple;
		}
	} catch (e) {
	}
	$("#search").select2(searchOpt);
	$(".select2").width($(".select2").width() - 1).css("margin-left", "1px");
	$("#search").on("change", function (e) {
		var data = $(this).select2("data")[0];
		if (!data) {
			return;
		}
		data.name = data.text;
		if (choiceType == "single") {
			$("#selectDiv .awsui-item").remove();
			addItem(data);
			confirmBtn.click();
		} else {
			addItem(data);
			$(this).empty();
			$(this).val([]).trigger("change");
		}
	});
	handleWebChatShow(treeData);
	adressTree = awsui.tree.init($("#addressTree"), treeSetting);
	bindWWOpenData();
	expandCompanyTreeNode();
	$("#addressTree").attr("groupType", "org");
	$("#nav_tab a").on("click", function () {
		if ($(this).attr("tit") != undefined) {
			var type = $(this).attr("tit");
			if(window.isDingDingDaRuntime && (type == "position" || type == "role" || type == "team")){
				openUpgradeService("权限组",true);
				return;
			}
			if (type != $("#addressTree").attr("groupType")) {
				changeGroupAddress(type);
			}
			if (type == 'team') {
				$(".teammanager").show();
			} else {
				$(".teammanager").hide();
			}
		}
	});
	$("#nav_tab a:first").click();
	//初始值
	$.each(selectData, function (i, item) {
		addItem(item);
	});
	// 没能对应到人员和部门的值
	if (unkownValue) {
		$.each(unkownValue, function (i, item) {
			addItem(item);
		});
	}
	//群组管理操作
	if (config.filter.isAddTeam == true) {
		var displayVal = "display:none;";
		if (config.filter.addressSetting.range == "team") {
			displayVal = "";
		}
		var teamHtml = $("<a class=\"awsui-iconfont teammanager\" style='" + displayVal + "margin: 0px;padding: 0px;position: relative;margin-left: -7px;top: 12px;font-size: 13px;font-weight: bold;color: #00BB9C;'>&#58915;</a>");
		teamHtml.attr("title", 管理群组);
		teamHtml.off('click').on('click', function () {
			openTeam();
		});
		$("#searchBtn").before(teamHtml);
	}
	$('#searchMore').off('keyup').on('keyup', function (event) {
		if (event.keyCode == "13") {
			if ($('#searchMore').val() == "") {
				return;
			}
			awsui.ajax.request({
				url: "./jd",
				type: "POST",
				dataType: "json",
				data: {
					sid: sid,
					cmd: "CLIENT_AWSUI_ADDRESS_SEARCH_MORE_COMPANY",
					config: awsui.encode(config),
					appId: appId,
					keyWord: $('#searchMore').val(),// 搜索框内输入的内容
					limit: 50,// 每页显示多少行
					isAC: false
				},
				success: function (r) {
					var newTreeData = r.data.treeData;
					handleWebChatShow(newTreeData);
					adressTree.refresh(treeSetting.dataModel);
					bindWWOpenData();
					for (var i = 0; i < newTreeData.length; i++) {
						// treeData.push(newTreeData[i]);
						var newNode = newTreeData[i];
						adressTree.addNodeByTarget(newNode, "_9999999999_", "before");
						adressTree.initIcon(newNode);
					}
					adressTree.initEvent();
					adressTree.initStyles();
					console.log(treeData)
				}
			});
		}
	});
});
function handleWebChatShow(treeData,type){
	if(isYijingWechat) {
		for (var item of treeData) {
			if(type){
				if("user" == type){
					item.name = "<ww-open-data type=\"userName\" style=\"display:inline-block;\" openid=\"" + item.sourceName + "\"></ww-open-data>";
				}else if("search" == type){
					if (item.type == "user") {
						var deptPath = item.deptPath;
						var arr = deptPath.split("/");
						var deptPathArr = [];
						for (var i of arr) {
							if (i != "") {
								deptPathArr.push("<ww-open-data type=\"departmentName\" openid=\"" + i + "\"></ww-open-data>");
							}
						}
						var showtextsuffixNew = "(" + item.id + ")" + deptPathArr.join("/");
						if (item.isUserMap && item.isDisplayMapText == "true") {
							showtextsuffixNew += "(兼)"
						}
						if (item.searchShowRoleName) {
							showtextsuffixNew += "<span name='add_ShowRole'  style=\"color: #66BB6A;font-size:12px;\">item.roleName</span>";
						}
						item.showtextsuffix = showtextsuffixNew;
						item.text = "<ww-open-data type=\"userName\" openid=\"" + item.sourceName + "\"></ww-open-data>";
					} else if (item.type == "dept") {
						var showtextsuffix = item.showtextsuffix;
						var arr = showtextsuffix.split("/");
						var showtextsuffixNew = [];
						for (var i of arr) {
							if (i != "") {
								showtextsuffixNew.push("<ww-open-data type=\"departmentName\" openid=\"" + i + "\"></ww-open-data>");
							}
						}
						item.showtextsuffix = showtextsuffixNew.join("/");
						item.text = "<ww-open-data type=\"departmentName\" openid=\"" + item.sourceName + "\"></ww-open-data>";
					}
				}
			}else {
				if (item.type == "user") {
					item.name = "<ww-open-data type=\"userName\" openid=\"" + item.sourceName + "\"></ww-open-data>";
				} else if (item.type == "dept") {
					item.name = "<ww-open-data type=\"departmentName\" openid=\"" + item.sourceName + "\"></ww-open-data>";
					;
				}
			}
		}
	}
}
function handleWebChatShowSingle(type,displayText){
	if(window.isYijingWechat) {
		if ("user" == type) {
			if (displayText.indexOf("<") == -1) {
				return "<ww-open-data type=\"userName\" openid=\"" + displayText + "\"></ww-open-data>";
			}
		} else if ("dept" == type) {
			return "<ww-open-data type=\"departmentName\" openid=\"" + displayText + "\"></ww-open-data>";
		}
	}else{
		return displayText;
	}
}
function bindWWOpenData() {
	if(window.isYijingWechat) {
		var querySelector = document.querySelectorAll('ww-open-data');
		try {
			if (self.frameElement && self.frameElement.tagName == "IFRAME") {
				top.window.WWOpenData.bindAll(querySelector);
			} else {
				window.WWOpenData.bindAll(querySelector);
			}
		} catch (e) {
			console.log("WWOpenData.bind不存在");
		}
		//
		// if (window.WWOpenData && window.WWOpenData.bind) {
		// 	console.log("WWOpenData.bind存在");
		// 	window.WWOpenData.bind(document.querySelector('ww-open-data'));
		// } else {
		// 	console.log("WWOpenData.bind不存在");
		// }
	}
}
//获取选择的历史记录
function getHistoryData() {
	var type = "sign, participantsAddress, participant,team";
	if (type.indexOf(config.boItemName) > -1) {
		config.processInstId = parent.$("#processInstId").val();
	}
	awsui.ajax.request({
		url: "./jd",
		type: "POST",
		dataType: "json",
		data: {
			sid: sid,
			cmd: "CLIENT_AWSUI_ADDRESS_GET_HISTORY_DATA",
			appId: appId,
			config: awsui.encode(config)
		},
		success: function (r) {
			var historyData = r.data.historyRecords;
			handleWebChatShow(historyData,"user");
			mapUserInfo = r.data.mapUserInfo;
			if (historyData.length > 0) {
				for (var i = 0; i < historyData.length; i++) {
					showHistory(historyData[i]);
				}
			}
			else {
				var noDataHtml = '<div id="nocontent" class="content" style="width: 100%;text-align: center">';
				noDataHtml += '<span class="icon" message-type="no_content" style="width: 100%"><img style="width: 100px;height: 100px;"  src="../commons/js/jquery/themes/default/ui/images/messagePage/no_content.png"></span>';
				noDataHtml += '<span class="title" style="display: inline-block;width: 100%">暂无历史人员</span>';
				noDataHtml += '</div>';
				$("#main_content_right_content").append(noDataHtml);
				$("#nocontent").css('padding-top', $("#main_content_right_content").height() / 7);
			}
			bindWWOpenData();
		}

	});
}

//格式化搜索结果
function templateResult(state) {
	var POSITIONNAME ="";
	if(state.POSITIONNAME){
		POSITIONNAME = state.POSITIONNAME;
	}
	if (state.showtextsuffix) {
		var $state = $("<span >" + state.text + POSITIONNAME+" <span style='color:#ccc;font-size:12px;'>" + state.showtextsuffix + "</span></span>");
		return $state;
	}
	return state.text;
}

//切换显示分组的方式（地址本、组。。）
function changeGroupAddress(type) {
	$.simpleAlert("正在加载...", "loading");
	awsui.ajax.request({
		url: "./jd",
		type: "POST",
		dataType: "json",
		data: {
			sid: sid,
			cmd: "CLIENT_AWSUI_ADDRESSBOOK_GROUPDATA",
			appId: appId,
			groupType: type,
			address: awsui.encode(config),
			leafType: leafType
		},
		success: function (data) {
			treeSetting.dataModel = {
				data: data
			};
			$("#addressTree").empty();
			adressTree = awsui.tree.init($("#addressTree"), treeSetting);
			$("#addressTree").attr("groupType", type);
			if (type == "org") {
				expandCompanyTreeNode()
			}
			$.simpleAlert("close");
		}
	});
}

//展开当前用户公司节点
function expandCompanyTreeNode() {
	var ids = userDepartmentIds.split("|");
	for (var index = 0; index < ids.length; index++) {
		var dNodeId = ids[index];
		var dNode = adressTree.getNodeById(dNodeId);
		if (dNode && dNode != undefined) {
			expand(dNode);
			var itemId = adressTree.config.treeObj.find("[tbindex='" + dNode.id + "']");
			adressTree.expandNode(itemId);
			if (index == ids.length - 1) {
				$("#addressTree").scrollTop($("li[li_index=" + dNodeId + "]")[0].offsetTop);
			}
			// expand(dNode, function () {
			// 	if (dNode) {
			// 		var itemId = adressTree.config.treeObj.find("[tbindex='" + dNode.id + "']");
			// 		adressTree.expandNode(itemId);
			// 		if (index == ids.length - 1) {
			// 			$("#addressTree").scrollTop($("li[li_index=" + dNodeId + "]")[0].offsetTop);
			// 		}
			// 	}
			// });
		}
	}
}

/**
 * 点击节点
 */
function clickNode(curNode) {
	if (choiceType == "single") {
		if (leafType == curNode.type) {
			$("#selectDiv .awsui-item").remove();
			addItem(curNode);
			$("#main_content_right_content").children('div').css('background', '#fff');
			$("div[sourceid='" + curNode.sourceId + "']").parent().css('background', '#e0eeff');
			confirmBtn.removeAttr("disabled");
			confirmBtn.removeClass("disable");
		} else {
			confirmBtn.attr("disabled", "true");
			confirmBtn.addClass("disable");
		}
	} else {
		var nodeDom = adressTree.getNodeDomById(curNode.id);
		var checkDom = $(nodeDom).children('input');
		checkDom.click();
		//阻止冒泡
		// event.stopPropagation();
	}
}

/**
 * 双击节点
 */
function dblClickNode(curNode) {
	if (choiceType == "single") {
		if (leafType == curNode.type) {
			$("#selectDiv .awsui-item").remove();
			addItem(curNode);
			if(parent.atAddressOnce){
				parent.atAddressOnce.diaConfirm()
			}else{
				confirmBtn.click();
			}
		}
	}
}

/**
 * 展开节点
 */
function expand(treeNode, callback) {
	if (!adressTree.exsitsChildren(treeNode.id)) {
		var id = treeNode.id;
		var pid = treeNode.id;
		if (treeNode.type == 'roleGroup') {
			pid += '_' + treeNode.name;
		}
		var roleType = "";
		var tit = $("#nav_tab a.active").attr("tit");
		if (tit == "role") {
			roleType = "0";
		} else if (tit == "position") {
			roleType = "1";
		}
		var dataModel = {
			url: "./jd",
			method: "POST",
			params: {
				sid: sid,
				cmd: 'CLIENT_AWSUI_ADDRESS_SUBJSON',
				pid: pid,
				pType: treeNode.type,
				sourceField: sourceField,
				config: awsui.encode(config),
				appId: appId,
				treeNodeData :  awsui.encode(treeNode),
				roleType: roleType,
				leafType: leafType
			}
		};
		//adressTree.loadChildrenNode(dataModel,treeNode,callback);
		var childNode = adressTree.getData(dataModel);
		handleWebChatShow(childNode)
		adressTree.buildChilren(childNode, treeNode);
		bindWWOpenData();
	}
}

/**
 * 勾选节点
 */
function checkNode(node) {
	var curNode = adressTree.getNodeById($(node).val());
	if (!$(node).prop("checked")) { // 删除旧数据
		if (curNode.type == leafType) {
			$("#selectDiv").find("#" + $.escapeSelector(curNode.sourceId)).remove();
			$(":input[sourceid='" + $.escapeSelector(curNode.sourceId) + "']").check("option", "checked", false);
			$(":input[sourceid='" + $.escapeSelector(curNode.sourceId) + "']").parent().css('background', '#fff');
		}
	} else { // 添加新数据
		if (curNode.type == leafType) {
			addItem(curNode);
			$(":input[sourceid='" + $.escapeSelector(curNode.sourceId) + "']").check("option", "checked", true);
			$(":input[sourceid='" + $.escapeSelector(curNode.sourceId) + "']").parent().css('background', '#e0eeff');
		} else {
			expandChildNode(curNode);
			var nodes = adressTree.getChildrenByPid(curNode.id);
			for (var i = 0; i < nodes.length; i++) {
				if (nodes[i].type == "user") {
					addItem(nodes[i]);
				}
			}
		}
	}
	return false;
}

/**
 * 递归全部展开
 */
function expandChildNode(curNode) {
	// expand(curNode, function () {
	// 	var itemId = adressTree.config.treeObj.find("[tbindex='" + curNode.id + "']");
	// 	adressTree.expandNode(itemId, true);
	// 	var nodes = adressTree.getChildrenByPid(curNode.id);
	// 	if (nodes.length > 0) {
	// 		for (var j = 0; j < nodes.length; j++) {
	// 			var node = nodes[j];
	// 			if (node.type != 'user') {
	// 				expandChildNode(node);
	// 			}
	// 		}
	// 	}
	// });
	expand(curNode);
	/*var itemId = adressTree.config.treeObj.find("[tbindex='" + curNode.id + "']");
	adressTree.expandNode(itemId, true);*/
	var nodes = adressTree.getChildrenByPid(curNode.id);
	if (nodes.length > 0) {
		for (var j = 0; j < nodes.length; j++) {
			var node = nodes[j];
			if (node.type != 'user') {
				expandChildNode(node);
			}
		}
	}
}

/**
 * 返回值
 */
function getValue() {
	var data = {};
	var value = {};
	var showValue = ""; //显示值
	var jsonArray = []; //显示值
	var jsonValue = {}; //显示值
	// var valueUids = "["; //当前值uid
	var gridValue = []; // 子表显示值
	var valueUids = []; // 子表显示值
	var uids = [];//人员uid
	if (config.separator) {
		separator = config.separator;
	}
	for (var i = 0; i < targetFields.length; i++) {
		var sf = sourceFields[i];
		var tf = targetFields[i];
		var arr = [];
		var unkown = []; // 未知的值
		$("#selectDiv .awsui-item").each(function (i, item) {
			if ($(item).attr(sf) != undefined) {
				if (sf == "USERNAMEALIAS" && $(item).attr("uid")) {
					var uidVal = $(item).attr("uid");
					if (uidVal.indexOf("|") > -1) {
						var newVal = $(item).attr(sf) + uidVal.substring(uidVal.indexOf("|"));
						arr.push(newVal);
					} else {
						arr.push($(item).attr(sf));
					}
				} else {
					arr.push($(item).attr(sf));
				}
			} else {
				unkown.push($(item).attr("name"))
			}
			if (tf == addressDomId || addressDomId == "Address_" + tf) { // 装载显示值
				var val = $(item).attr(sf) || $(item).attr("name");
				if (sf == "USERNAMEALIAS" && $(item).attr("uid") && $(item).attr("uid").indexOf("|") > -1) {
					var uidVal = $(item).attr("uid");
					val = $(item).attr(sf) + uidVal.substring(uidVal.indexOf("|"));
				}
				var name = $(item).attr("name");
				var text = name;
				var icon = "";
				var type = "";
				if (leafType == "user" && (sf == "USERNAMEALIAS" || sf == "UID")) {
					var uid = $(item).attr(sf);
					var userNameAlias = $(item).attr(sf);
					if (uid) {
						icon = "&#58939;";
						type = "user";
						name = handleWebChatShowSingle("user",name);
						var dispalyText = name;
						if (addressDomId != 'sign' && addressDomId != 'team' && addressDomId != 'participant' && parent.window.addressChangeRender && typeof parent.window.addressChangeRender == "function") {
							uid = uid.substring(0, uid.indexOf("<"));
							if (uid == "") {
								uid = userNameAlias;
							}
							dispalyText = parent.window.addressChangeRender("", $(this), sf, tf, uid, name, null, "");
						} else {
							if (sf == "USERNAMEALIAS") {
								var uid = uid.substring(0, uid.indexOf("<"));
							}
						}
						text = "<span userid='" + ($(this).attr("uid") ? $(this).attr("uid") : uid) + "' class='awsui-user-profile'>" + dispalyText + "</span>";
					}
				} else if (leafType == "dept" && sf == "DEPTID") {
					if(parent.dwId != null && parent.addressConfig != null){
						name = handleWebChatShowSingle("dept",name);
						//DW显示名称即可
						text = name;
					}else{
						if ($(item).attr("fullPathName")) {
							text = $(item).attr("fullPathName");
						}
					}

					icon = "&#59318;";
					type = "dept";
				} else if (leafType == "team" && sf == "TEAMID") {
					icon = "&#58945;";
					type = "team";
				} else if (leafType == "user" && sf == "SECURITYLEVEL") {
					name = $(item).attr("securityLabel");
					text = name;
				} else if (leafType == "user" && sf == "USERNAME") {
					name = $(item).attr(sf);
					name = handleWebChatShowSingle("user", name);
					text = name;
				} else if (sf == "DEPTNAME") {
					name = $(item).attr(sf);
					name = handleWebChatShowSingle("dept", name);
					text = name;
				} else if ($(item).attr(sf)) {
					name = $(item).attr(sf);
					text = name;
				}
				showValue += "<div class='awsui-item' uid='" + $(item).attr("uid") + "' sourceId='" + $(item).attr("id") + "' value='" + val + "' type='" + type + "'>";
				jsonValue = {};
				jsonValue.uid = $(item).attr("uid");
				jsonValue.sourceId = $(item).attr("id");
				jsonValue.value = val;
				jsonValue.type = type;
				var iconStr = "";
				if (icon) {
					iconStr = "<div class='awsui-item-icon awsui-iconfont'>" + icon + "</div>";
				}
				showValue += iconStr;
				jsonValue.icon = icon;
				showValue += "<div class='awsui-item-t'>" + text + "</div>";
				if (leafType == "user" && (sf == "USERNAMEALIAS" || sf == "UID")) {
					jsonValue.text = dispalyText;
				} else {
					jsonValue.text = text;
				}
				showValue += "<div class='awsui-item-del awsui-iconfont' onclick='deleteItem(this);return false;'>&#xec7b;</div></div>";
				gridValue.push(name);
				valueUids.push($(item).attr("uid") ? $(item).attr("uid") : $(item).attr("id"));
			}
			jsonArray.push(jsonValue);
			uids.push($(item).attr("uid") ? $(item).attr("uid") : $(item).attr("id"));
		});
		if (tf == addressDomId || "Address_" + tf == addressDomId) {
			arr = $.merge(unkown, arr);
		}
		value[tf] = arr.join(separator);
	}
	data.value = value;
	data.showValue = showValue;
	data.jsonValue = jsonArray;
	data.valueUids = valueUids;
	data.gridValue = gridValue.join(separator);
	if (config.filter.addressType == "user") {
		addHistoryData(valueUids, config);
	}
	return data;
}

/**
 * 增加历史记录数据 10条
 */
function addHistoryData(historyData, config) {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		data: {
			sid: sid,
			cmd: "CLIENT_AWSUI_ADDRESS_ADD_HISTORY_DATA",
			historyData: awsui.encode(historyData),
			config: awsui.encode(config)
		},
		success: function (r) {
		}
	});
}

/**
 * 展示历史记录
 * @param historyData
 */
function showHistory(historyData) {
	var div = "<div  class='history_item' style='color: #555; cursor: pointer; padding-left: 5px;'>";
	var userPhoto = "<img style ='width: 14px; height: 14px; border-radius: 50%;' src='" + historyData.userPhoto + "'/>";
	var isShowJz = "";
	if (historyData.isHasDisPlay) {
		isShowJz = "(兼)";
	}
	if ("single" == choiceType) {//单选
		var verticalAlign = !parent.dd ?  "vertical-align: top;" : ""; //易鲸云样式优化
		div += "<div class='awsui-item-icon awsui-iconfont single_photo' style='height: 18px; line-height: 18px; color: #555;"+verticalAlign+"'>" + userPhoto + "</div>";
		div += "<div  title='" + historyData.pathName + "' ";
		div += "pid='" + historyData.pid + "' ";
		div += "username='" + historyData.name + "' ";
		div += "id='" + historyData.id + "' ";
		div += "sourceId='" + historyData.sourceId + "' ";
		div += "sourceName='" + historyData.sourceName + "' ";
		div += "uid='" + historyData.uid + "' ";
		for (var m = 0; m < sourceFields.length; m++) {
			div += sourceFields[m] + "='" + historyData[sourceFields[m]] + "' ";
		}
		div += "userPhoto='" + historyData.userPhoto + "' ";
		div += "onclick='show_menu(this);' ondblclick='dbHistorySelectedEvent(this)' class='awsui-item-t' style=' width:105px;cursor:pointer;line-height: 15.64px; overflow: hidden;text-overflow: ellipsis;white-space: nowrap;vertical-align: middle;'>" + historyData.name + "</div>" + isShowJz + "</label>";
	}
	else {
		div += "<input class='awsui-checkbox' name='his_seleced'";
		div += "pid='" + historyData.pid + "' ";
		div += "username='" + historyData.name + "' ";
		div += "id='" + historyData.id + "' ";
		//div += "value='" + historyData.uid + "' ";
		div += "sourceId='" + historyData.sourceId + "'";
		div += "sourceName='" + historyData.sourceName + "' ";
		//div += "uid='" + historyData.uid + "' ";
		div += "pathName='" + historyData.pathName + "' ";
		div += "userPhoto='" + historyData.userPhoto + "' ";
		for (var m = 0; m < sourceFields.length; m++) {
			div += sourceFields[m] + "='" + historyData[sourceFields[m]] + "' ";
		}
		div += "onclick='historyInputEvent(this);' value='" + historyData.uid + "' type='checkbox' for='" + historyData.id + "' >";
		///////////////
		div += "<label class='awsui-checkbox-label' style='height: 18px; line-height: 18px; cursor: pointer;'>";
		div += "<div class='awsui-item-icon awsui-iconfont single_photo' style='cursor: pointer;font-size: 14px; height: 18px; line-height: 18px; color: #555;'>" + userPhoto + "</div>";
		div += "<div  title='" + historyData.pathName + "' class='awsui-item-t' style='height: 18px; line-height: 18px;width: 90px;' ";
		div += "pid='" + historyData.pid + "' ";
		div += "username='" + historyData.name + "' ";
		div += "id='" + historyData.id + "' ";
		//div += "value='" + historyData.uid + "' ";
		div += "sourceId='" + historyData.sourceId + "' ";
		div += "sourceName='" + historyData.sourceName + "' ";
		//div += "uid='" + historyData.uid + "' ";
		for (var m = 0; m < sourceFields.length; m++) {
			div += sourceFields[m] + "='" + historyData[sourceFields[m]] + "' ";
		}
		div += "pathName='" + historyData.pathName + "' ";
		div += "userPhoto='" + historyData.userPhoto + "' ";
		div += "onclick='show_menu(this);'" + historyData.uid + "'>" + historyData.name + "</div>" + isShowJz + "</label>";
	}
	div += "</div>";
	$("#main_content_right_content").append(div);
	//计算宽度-有问题先注释
	if ("single" == choiceType) {
		var historyItemWith=$(".history_item").width();
		var photoWidth = $(".single_photo").width();
		$(".history_item").find(".awsui-item-t").width(historyItemWith - photoWidth - 2);
	}else {
		var historyItemWith=$(".history_item").width();
		var photoWidth = $(".single_photo").width();
		var inputWidth = $(".awsui-checkbox").width();
		$(".history_item").find(".awsui-item-t").width(historyItemWith - photoWidth - inputWidth - 22);
	}
}

function historyInputEvent(obj) {
	var node = {};
	var UID = $(obj).attr("uid");
	var USERNAME = $(obj).attr("username");
	var ID = $(obj).attr("id");
	var sourceId = $(obj).attr("sourceId");
	var sourceName = $(obj).attr("sourceName");
	var name = $(obj).attr("username");
	var type = "user";
	node.UID = UID;
	node.USERNAME = USERNAME;
	node.id = ID;
	node.name = name;
	node.sourceId = sourceId;
	node.sourceName = sourceName;
	node.type = type;
	//根据取值字段给node复制
	for (var i = 0; i < sourceFields.length; i++) {
		var sourField = sourceFields[i];
		node[sourField] = $(obj).attr(sourField);
	}
	if (choiceType == "single") {
		$("#selectDiv .awsui-item").remove();
		addItem(node);
		confirmBtn.removeAttr("disabled");
		confirmBtn.removeClass("disable");
	}
	else {
		if ($(obj).prop("checked")) {
			$(obj).parent().css('background', '#e0eeff');
			$("#selectDiv").find("#" + $.escapeSelector(sourceId)).remove();
			$(":input[sourceId='" + $(obj).attr("sourceId") + "']").check("option", "checked", true);
			$("#ckb_" + $.escapeSelector(node.id)).check("option", "checked", true);
			addItem(node);
		}
		else {
			$(obj).parent().css('background', '#fff');
			$("#selectDiv").find("#" + $.escapeSelector(sourceId)).remove();
			$(":input[sourceId='" + $(obj).attr("sourceId") + "']").check("option", "checked", false);
			$("#ckb_" + $.escapeSelector(node.id)).check("option", "checked", false);
		}
	}
}

function show_menu(obj) {
	//转办 加签 传阅 办理 表单的时候展示菜单
	var userMapInfos = mapUserInfo[$(obj).attr("sourceid")];
	var selectHistory = function () {
		var id = $(this).attr("tit");
		var ids = id.split(",");
		var key = ids[2];
		//根据取值字段给node复制
		for (var i = 0; i < sourceFields.length; i++) {
			var sourField = sourceFields[i];
			$(obj).attr(sourField, userMapInfos[key][sourField]);
		}
		$(obj).attr("uid", ids[0]);
		$(obj).attr("id", ids[1]);
		historySelectedEvent(obj,"menu");
		$(this).parent().hide();
	};
	var targetId = $(obj).attr("id");
	//只有一个主职的时候不展示菜单
	if (userMapInfos.length > 0 && userMapInfos.length == 1) {
		//var ids = userMapInfos[0].userMapId.split(",");
		$(obj).attr("uid", userMapInfos[0].uid);
		$(obj).attr("id", userMapInfos[0].id);
		historySelectedEvent(obj,"tree");
	}
	else {
		var itemData = [];
		for (var key in userMapInfos) {
			var menuData = {};
			if (userMapInfos[key].isHasDisPlay) {
				menuData["text"] = "(兼)" + userMapInfos[key].depName;//+ userMapInfos[key].roleName
			}
			else {
				menuData["text"] = userMapInfos[key].depName;//+ userMapInfos[key].roleName
			}
			menuData["icon"] = $(obj).attr("userPhoto");
			menuData["method"] = selectHistory;
			if(config.isGrid&&!config.filter.isAdvMode){
				if (config.commonfilter.isMapFormat) {
					menuData["tit"] = userMapInfos[key].userMapId + "," + userMapInfos[key].id + "," + key;
				}
				else {
					menuData["tit"] = userMapInfos[key].uid + "," + userMapInfos[key].id + "," + key;
				}
			}
			else {
				if (config.filter.addressSetting.isMapFormat) {
					menuData["tit"] = userMapInfos[key].userMapId + "," + userMapInfos[key].id+","+key;
				}
				else {
					menuData["tit"] = userMapInfos[key].uid + "," + userMapInfos[key].id+","+key;
				}
			}
			
			menuData["title"] = userMapInfos[key].pathName + userMapInfos[key].roleName;
			itemData.push(menuData);
		}
		$(".awsui-menu").menu({//初始化菜单
			target: $("#" + targetId),
			items: itemData
		});
		//循环menu下的li
		$(".awsui-menu").find('li').each(function (i) {
			var title = userMapInfos[i].pathName;
			$(this).attr('title', title);
			$(this).css('white-space','nowrap').css('overflow','hidden').css('text-overflow','ellipsis'); //57694
		});
		//给li绑定双击事件
		$(".awsui-menu").css('left', 'unset');
		$(".awsui-menu").css('right', '5px');
		//设置li图片的样式
		$('.awsui-menu li img').css('border-radius', '50%');
	}
}


function dbHistorySelectedEvent(obj) {
	var userMapInfos = mapUserInfo[$(obj).attr("sourceid")];
	if (userMapInfos.length > 0 && userMapInfos.length == 1) {
		$(obj).attr("uid", userMapInfos[0].uid);
		$(obj).attr("id", userMapInfos[0].id);
	}
	var node ={};
	var UID = $(obj).attr("uid");
	var USERNAME=$(obj).attr("username");
	var ID = $(obj).attr("id");
	var sourceId =$(obj).attr("sourceId");
	var sourceName =$(obj).attr("sourceName");
	var name=$(obj).attr("username");
	var type = "user";
	node.UID=UID;
	node.USERNAME=USERNAME;
	node.id=ID;
	node.name=name;
	node.sourceId=sourceId;
	node.sourceName=sourceName;
	node.type=type;
	//根据取值字段给node复制
	for (var i = 0; i < sourceFields.length; i++) {
		var sourField = sourceFields[i];
		node[sourField] = $(obj).attr(sourField);
	}
	if (choiceType == "single") {
		$("#selectDiv .awsui-item").remove();
		addItem(node);
		confirmBtn.click();
	}
}
//历史人员勾选事件"input[name='radioChange']"
function historySelectedEvent(obj,clickForm) {
	var node = {};
	var UID = $(obj).attr("uid");
	var USERNAME = $(obj).attr("username");
	var ID = $(obj).attr("id");
	var sourceId = $(obj).attr("sourceId");
	var sourceName = $(obj).attr("sourceName");
	var name = $(obj).attr("username");
	var type = "user";
	node.UID = UID;
	node.USERNAME = USERNAME;
	node.id = ID;
	node.name = name;
	node.sourceId = sourceId;
	node.sourceName = sourceName;
	node.type = type;
	//根据取值字段给node复制
	for (var i = 0; i < sourceFields.length; i++) {
		var sourField = sourceFields[i];
		node[sourField] = $(obj).attr(sourField);
	}
	if (choiceType == "single") {
		$("#selectDiv .awsui-item").remove();
		addItem(node);
		if(clickForm=="menu"){
			confirmBtn.click();
		}
		else {
			$("#main_content_right_content").children('div').css('background', '#fff');
			$(".tree-items.current").each(function (i) {
				$(this).removeClass("current");
			});
			$("#tree_li_" + $.escapeSelector(node.id)).children().addClass("current");
			$(obj).parent().css('background', '#e0eeff');
			confirmBtn.removeAttr("disabled");
			confirmBtn.removeClass("disable");
		}
		
		//改变背景色
		/*$("#main_content_right_content").children('div').css('background', '#fff');
		$(".tree-items.current").each(function (i) {
			$(this).removeClass("current");
		});
		$("#tree_li_" + $.escapeSelector(node.id)).children().addClass("current");
		$(obj).parent().css('background', '#e0eeff');
		confirmBtn.removeAttr("disabled");
		confirmBtn.removeClass("disable");*/
	}
	else {
		$("#selectDiv").find("#" + $.escapeSelector(sourceId)).remove();
		$(":input[sourceId='" + $(obj).attr("sourceId") + "']").check("option", "checked", true);
		$("#ckb_" + $.escapeSelector(node.id)).check("option", "checked", true);
		//添加选中背景色
		$(obj).parent().parent().css('background', '#e0eeff');
		addItem(node);
	}
}

/**
 * 添加item
 */
var indx = 0;
function addItem(node) {
	if ($("#empty").is(":visible")) {
		$("#empty").hide();
	}
	var hasFlag = false;//已存在
	var hasTarget = false;
	if ($("#selectDiv").find("div[domsourcefield]").length > 0) {//避免再次打开可以重复选择
		var sourceField = $($("#selectDiv").find("div[domsourcefield]")[0]).attr("domsourcefield");
		var val = node[sourceField];
		if (sourceField != "SECURITYLEVEL" && val && val != "" && $("#selectDiv").find("div[name='" + $.escapeSelector(val) + "']").length > 0) {
			hasTarget = true;
		}
	}
	var obj = $("#selectDiv").find("#" + $.escapeSelector(node.sourceId));
	if (obj.length > 0) {
		if (isMapFormat && currentSourceField != "") {
			if ((currentSourceField == 'USERNAME' || currentSourceField == "UID" || currentSourceField == 'USERNAMEALIAS')) {
				if (node.UID) {
					obj.each(function () {
						if (obj.attr("uid") && obj.attr("uid") == node.UID) {
							hasFlag = true;
						}
					});
				} else {
					hasFlag = true;
				}
			} else {
				obj.each(function () {
					if (obj.attr(currentSourceField.toLowerCase()) && obj.attr(currentSourceField.toLowerCase()) == node[currentSourceField]) {
						hasFlag = true;
					}
				});
			}
		} else {
			hasFlag = true;
		}
	}
	if (!hasFlag  && !hasTarget) {
		// if ($("#selectDiv").find("#" + $.escapeSelector(node.sourceId)).length == 0) {
		var name = node.sourceName || node.name;
		var fullPathName = "";
		if ("dept" == node.type) {
			name = handleWebChatShowSingle("dept",name);
			fullPathName = node.fullPathName;
		}
		var div = "<div class='awsui-item' " + (node.UID ? "uid='" + node.UID + "'" : "") + " id='" + (node.sourceId) + "' name='" + name + "' type='" + node.type + "' " + (fullPathName == "" ? "" : "fullPathName='" + fullPathName + "'") + ">";
		var profile = name;
		if (node.type) {
			var icon = "&#58939;";
			if (node.type == "dept") {
				icon = "&#59318;";
			} else if (node.type == "team") {
				icon = "&#58945;";
			}
			div += "<div class='awsui-item-icon awsui-iconfont'>" + icon + "</div>";
			if (node.type == "user") {
				name = handleWebChatShowSingle("user",name);
				profile = "<span userid='" + (node.UID ? node.UID : node.sourceId) + "' class='awsui-user-profile'>" + name + "</span>";
			}
		}
		div += "<div class='awsui-item-t'>" + profile + "</div>";
		div += "<div class='awsui-item-del awsui-iconfont' onclick='deleteItem(this);return false;'>&#xec7b;</div></div>";
		var $div = $(div);
		$("#selectDiv").append($div);
		if (node.addressDomId) {
			$div.attr("domsourcefield", node.domSourceField);
		}
		$.each(sourceFields, function (index, f) { // 赋值
			var nodeVal = node[f];
			if (choiceType == 'multiple') {
				//解决回填多个字段时，再次打开修改数据，点击确定，回填至其他字段的值不对
				if (!nodeVal) {
					var targetItem = stObj[f];
					if (targetItem && f != currentSourceField) {
						var targetVal = "";
						try {
							targetVal = parent.$("#" + targetItem).val();
						} catch (e) {
						}
						if (targetVal) {
							var valArr = targetVal.split(separator);
							if (valArr.length > indx) {
								nodeVal = valArr[indx];
							}
						}
					}
				}
			}
			$div.attr(f, nodeVal);
		});
		if (node.securityLabel) {
			$div.attr("securityLabel", node.securityLabel);
		}
		indx++;
		$("#selectDiv").scrollTop($("#selectDiv")[0].scrollHeight - $("#selectDiv").height()); // 滚动到底
		bindWWOpenData();
	}
	if ($("#selectDiv .awsui-item").length > 0 && confirmBtn.prop("disabled")) {
		confirmBtn.removeClass("disable");
		confirmBtn.prop("disabled", "");
	}
}

/**
 * 删除item
 */
function deleteItem(span) {
	var sourceId = $(span).parent().attr("id");
	$(span).parent().remove();
	if (sourceId) {
		sourceId = $.escapeSelector("A" + sourceId);
		sourceId = sourceId.substr(1, sourceId.length - 1);
		$("#main_content").find("input[id*=" + sourceId + "]").attr("checked", false);
		//去调选中的背景色
		$(":input[sourceid='" + sourceId + "']").parent().css('background', '#fff');
	}
	if ($(".awsui-item").length == 0) {
		$("#empty").show();
	}
}

/**
 * 删除全部备选数据
 */
function deleteAllItem() {
	$(".awsui-item").remove();
	$("#empty").show();
	$("#deleteAll").hide();
	$(".history_item").css('background', '#fff');
	$("#main_content").find("input[type=checkbox]").attr("checked", false);
}

/**
 * 打开搜索框
 */
function openSearch() {
	$("#nav_tab").hide();
	$("#searchDiv").show();
	$("#searchDiv").css({marginLeft: -1});
	$(".select2-selection").click();
	// .animate({
	// 	marginLeft: -1
	// },function(){
	// 	$(".select2-selection").click();
	// });
}

/**
 * 返回导航
 */
function backToTab() {
	$("#searchDiv").hide().css("margin-left", "600px");
	$("#nav_tab").show();
}

/*---------------地址簿群组操作------------------------*/

//打开 地址簿群组操作
function openTeam() {
	$('#id-awsui-win-frm-2013address_dialog', parent.window.document).hide()
	var url = './w?sid=' + sid + '&cmd=CLIENT_M_ORG_TEAM_ADDRESS_MANAGER&flag=addressTeam';
	var dialog = parent.FrmDialog;
	var windowH = window.outerHeight || (window.screen.availHeight - 40);
	var dialogHeight = windowH / 2 + 10;
	var teamd = dialog.open({
		width: 800,
		height: dialogHeight,
		url: url,
		title: 我的群组,
		data: {},
		id: "addressTeamDlg",
		onClose: function () {
			$('#id-awsui-win-frm-2013address_dialog', parent.window.document).show();
			changeGroupAddress("team");
		}
	});
}

/*创建团队*/
function createTeam() {
	$('#id-awsui-win-frm-2013-frmaddressTeamDlg', parent.window.document)[0].src = './w?sid=' + sid + '&cmd=CLIENT_M_ORG_TEAM_ADDRESS_OPEN&opType=addressAddTeam';
}

/*修改团队*/
function execMyCommand(teamId) {
	$('#id-awsui-win-frm-2013-frmaddressTeamDlg', parent.window.document)[0].src = './w?sid=' + sid + '&cmd=CLIENT_M_ORG_TEAM_ADDRESS_OPEN&team_id=' + teamId + '&opType=addressAddTeam';
}

/*删除团队*/
function teamRemove() {
	var teamIds = '';
	$('.team_manager input[type="checkbox"]:checked').each(function () {
		teamIds += $(this).val() + ' ';
	});
	if (teamIds.trim().length == 0) {
		$.simpleAlert(请选择要删除的记录);
	} else {
		$.confirm({
			title: 提示,
			content: 确定要删除吗,
			onConfirm: function () {
				awsui.ajax.request({
					type: 'POST',
					url: './jd',
					data: {
						teamIds: teamIds,
						cmd: 'CLIENT_M_ORG_TEAM_MANAGER_DELETE',
						sid: sid
					},
					ok: function (r) {
						window.location.href = './w?sid=' + sid + '&cmd=CLIENT_M_ORG_TEAM_ADDRESS_MANAGER';
					},
					err: function () {
						alert('error');
					}
				});
			}
		});
	}
}

/*团队  AC权限*/
function openAC(teamId, resourceName) {
	var dialog = parent.FrmDialog;
	var dlg = dialog.open({
		title: 共享群组,
		width: window.innerWidth - 20,
		height: window.innerHeight - 20,
		url: "./w",
		onClose: function () {
			$('#id-awsui-win-frm-2013addressTeamDlg', parent.window.document).find(".dialog-wrap.dlg-content").css("border-width", "1px");
		},
		data: {
			sid: sid,
			cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId: teamId, //业务对象Id
			resourceType: "platform.shareTeam" //注册的AC资源类型，全局不重复
		},
		buttons: [{
			text: 添加,
			cls: "blue",
			handler: function () {
				dlg.win().saveAC();
			}
		}, {
			text: 关闭,
			handler: function () {
				$('#id-awsui-win-frm-2013addressTeamDlg', parent.window.document).find(".dialog-wrap.dlg-content").css("border-width", "1px");
				dlg.close();
			}
		}]
	});
}
