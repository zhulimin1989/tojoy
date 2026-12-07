/**
 * @type 地址薄 add by zhangmeng
 * @date 2014-07-06
 */
var orgGrid;
var adressTree;
var showCompany = true;
var setting = {
	autoHight: true,
	dblClickToExpand: false,
	animateTime: 200,
	animate: true,
	autoHeight: true,
	checkbox: true,
	event: {
		beforeExpand: mouseUp,
		onCheck: checkDept,
		onClick: clickNode
	}
};
$(document).ready(function () {
	if ($(window).width() < 600) {
		$("#search").width(120);
	}
	if ($("#select_company").children().length == 1) { //如果单位只有一个值，则隐藏
		showCompany = false;
		$("#select_company").parent().parent().hide();
	}
	if (!isAdvMode && addressType == "user") {
		initGroupStyle();
		initCommonUserAddress(isSingle);
	} else if (isAdvMode && addressType == "user") {
		initGroupStyle();
		if (config.filter.addressSetting.rootDetpId != "") {
			$("#select_company").parent().parent().hide();
		}
		initAdvancedUserAddress(isSingle);
	} else if (addressType == "dept") {
		initDepartmentAddress(isSingle);
		if (config.filter.range == "vDept" || (config.filter.addressSetting && config.filter.addressSetting.rootDetpId != "")) {
			$("#select_company").parent().parent().hide();
		}
	}
	removeSpan();
	var bodyHeight = $(window).height() - $("#show_head").height();
	if (leafType == "team") { // 团队地址簿， 隐藏单位，打开公共团队
		$("#select_company").parent().parent().hide();
		if (adressTree) {
			if (config.filter.addressSetting.rootDetpId == 'private') {
				$("#tree_switch_AWS_NODE_OT_ID_private").trigger("mouseup");
			} else {
				$("#tree_switch_AWS_NODE_OT_ID_public").trigger("mouseup");
			}
		} else {
			$("#tree_switch_AWS_NODE_OT_ID_public").trigger("mouseup");
		}
	}
	if ($("#select_company").is(":hidden")) {//是否隐藏){
		$("#search").width($("#search").parent().width() - 10);
	}
	$("#addressTree").css({
		"height": bodyHeight - 8,
		"overflow: ": "auto"
	});
	setTimeout(function () {
		//定位节点(存在滚动条时)
		try {
			var ids = userDepartmentIds.split("|");
			var dNodeId = ids[ids.length - 1];
			var dNode = adressTree.getNodeLiDomById(dNodeId);
			var currUserNode = dNode.find("li[li_index*='" + window.top.uniqueId + "']");
			if (currUserNode != null && currUserNode.length > 0) {
				$("#addressTree").scrollTop(currUserNode.position().top - bodyHeight / 2);
			} else {
				$("#addressTree").scrollTop(dNode.position().top);
			}
		} catch (e) {
		}
	}, 200);
	$("#addressValue").css({
		"height": bodyHeight,
		"overflow: ": "auto"
	});
	$("#removeAll").css({
		"top": bodyHeight - 20
	});
	$(".addressCompanyTree").css({
		"height": bodyHeight - 8
	});
	var isMobile = parent.$("#isMobile").val();
	var flag = "#show_left";
	if (isMobile == "true") {
		flag = "#show_right";
	}
	$(flag).height(bodyHeight);
	var isMobile = parent.$("#isMobile").val();
	if (isMobile == true || isMobile == "true") {
		$("#search").parent("td").width(150);
		$("#select_company").width(108);
		$("#select_company").next().width(100);
		$("#select_company").next().children().width(95);
		$("#select_company").parent().css("paddingLeft", 30);
	}
	$("#search").buttonedit({
		onLiveSearch: function () {
			initOrgGridKeyPress();
		}
	});
	$("#search").next().css("cursor", "pointer").on("click", function () {
		initOrgGrid();
	});
	$("#liveOrgSearchGrid").css("max-height", bodyHeight + "px");
	if (isMobile == true || isMobile == "true") {
		setTimeout(function () {
			if (!isAdvMode) {
				$("#addressTree").width(150);
			}
		}, 1000);
		if (!isAdvMode) {
			$("#addressValue").css("width", "55%");
			var w = $(window).width() - 40;
			var h = $(window).height() - 140;
			$("#addressValue").css("height", 300);
			$("#rangDiv").width(w);
			$("#companyDiv").width(w);
			$("#show_head").width(w);
			$(".addressCompanyTree").width(150);
		}
	}
	$("#checkAll").on("ifChanged", function () {
		if ($(this).prop("checked")) {
			$("td.t_check  input[type=checkbox]").check("check");
		} else {
			$("td.t_check  input[type=checkbox]").check("uncheck");
		}
	});
});

/**
 * 普通地址簿
 */
function initCommonUserAddress(isSingle) {
	initOrgGridKeyPress();
	initAdressTree();
	initAddress(targetAddress, "comm");
	$("select[name=selectMail]").dblclick(function () {
		removeitem();
	});
}

function initGroupStyle() {
	var isMobile = parent.$("#isMobile").val();
	var flag = "#show_left";
	if (isMobile == "true") {
		flag = "#show_right";
	}
	//如果显示方式只有一种，则隐藏
	if ($(flag).find(".groupStyle").length == 1) {
		$(flag).hide();
		$("#show_right").width("99%");
		$(".companyTree").width("68%");
		$("#addressTree").width("99%");
	} else {
		checkGroup();
		$(flag).find(".groupStyle").bind("click", function () {
			var groupStyle = $(this);
			var groupStyleValue = groupStyle.attr("value");
			groupStyle.addClass('active').siblings().removeClass('active');
			changeGroupAddress(groupStyleValue);
			checkGroup();
		});
	}
}

/**
 * 角色和团队，隐藏选择单位
 */
function checkGroup() {
	if ($("div.active").attr("value") != 0 && $("#select_company").parent().parent().is(":visible")) {
		$("select[name='select_company']").parent().parent().hide();
	} else if (showCompany && $("div.active").attr("value") == 0 && $("#select_company").parent().parent().is(":hidden")) {
		$("#select_company").parent().parent().show();
	}
}

/**
 * 高级地址簿 setting.checkbox为true 则为为多选 false则为单选
 */
function initAdvancedUserAddress(isSingle) {
	setting.checkbox = !isSingle;
	setting.event.beforeExpand = clickAdvanceNode;
	if (config.filter.addressSetting.leafType != 'user') {
		setting.checkInherit = false;
	}
	initAdressTree("advanced");
	initOrgGridKeyPress();
	initAddress(targetAddress, "adv");
}

/**
 * 部门地址簿
 *
 */
function initDepartmentAddress(isSingle) {
	var isMobile = parent.$("#isMobile").val();
	var flag = "#show_left";
	if (isMobile == "true") {
		flag = "#show_right";
	}
	$(flag).hide();
	$("#show_right").width("99%");
	if (!isSingle) {
		$("#addressTree").css("width", "69%");
		$("#addressValue").show();
		initAddress(targetAddress, "adv");
	}
	setting.checkbox = isSingle ? false : true;
	setting.checkInherit = false;
	setting.event.beforeExpand = clickDepartment;
	setting.dataModel = {
		data: addressJson
	};
	adressTree = awsui.tree.init($("#addressTree"), setting);
	initOrgGridKeyPress();
}

function clickNode(treeNode, event) {
	event = event ? event : window.event;
	
	//选中父级节点
	function checkParent(id, type) {
		var node = adressTree.getParentNodeById(id);
		if (node == null) {
			return;
		}
		if (!adressTree.setting.checkInherit) {
			return;
		}
		adressTree.config.treeObj.find("#ckb_" + node.id).prop("checked", type);
		if (node.pid != 0) {
			//递归 如果不是根目录继续选中
			checkParent(node.id, type);
		}
	}
	
	if (isSingle) {
		if (leafType == "user" && treeNode.requestType == "user") {
			enableAll(true);
		} else if (leafType == "dept" && (treeNode.requestType == "Department" || treeNode.requestType == "NoOpenDept" || treeNode.requestType == "VD")) {
			enableAll(true);
		} else if (leafType == "team" && treeNode.type == "Team") {
			enableAll(true);
		} else {
			disableAll(true);
		}
	} else {
		var nodeDom = adressTree.getNodeDomById(treeNode.id);
		var checkDom = $(nodeDom).children('input');
		var check = $(checkDom).is(":checked");
		var ck = $(checkDom);
		$(checkDom).prop("checked", !check);
		checkDept(checkDom);
		/**
		 *实现子节点选中父节点同时选中，子节点 取消父节点若有其他子节点被选中则不取消父节点
		 */
		//存在子项
		if (ck.attr("doc") == null) {
			//当启用checkbox并且checkInherit为true时，启用父级和子级选中状态的继承
			if (adressTree.setting.checkInherit) {
				//如果未打开则出发打开事件
				ck.parent().next().find("input[type=checkbox]").each(function () {
					this.checked = ck.is(":checked");
				});
			}
		} else {
			var type = ck.is(":checked");
			//如果存在其他子项选中，则不撤销父级选中状态
			var checked = ck.parent().parent().siblings().find("input[type=checkbox]:checked");
			if (checked.length > 0) {
				event.stopPropagation();
				return;
			}
			checkParent(ck.attr("value"), type);
		}
		//阻止冒泡
		event.stopPropagation();
	}
}

/**
 * 加载部门树节点
 */
function clickDepartment(treeNode) {
	if (treeNode.requestType == 'Department') {
		var sid = $("#sid").val();
		var id = treeNode.id;
		var dataModel = {
			url: "./w?sid=" + sid,
			method: "POST",
			dataType: "text",
			params: {
				requestType: treeNode.requestType,
				param2: treeNode.param2,
				param3: treeNode.id,
				param1: treeNode.param1,
				config: awsui.encode(config),
				cmd: 'CLIENT_M_XMLDICT_PUBLIC_TREE_JSON'
			}
		};
        adressTree.loadChildrenNode(dataModel,treeNode);
		/*var childNode = adressTree.getData(dataModel);
		adressTree.buildChilren(eval(childNode), treeNode);*/
	}
}

function clickAdvanceNode(treeNode) {
	if (!adressTree.exsitsChildren(treeNode.id)) {
		var id = treeNode.id;
		var dataModel = {
			url: "./w",
			method: "POST",
			dataType: "text",
			params: {
				sid: $("#sid").val(),
				requestType: treeNode.requestType,
				param1: treeNode.param1,
				param2: treeNode.param2,
				cmd: 'CLIENT_UI_ADDRESS_ADVANCED_SUBJSON',
				param3: treeNode.id,
				config: awsui.encode(config),
				appId: $("#appId").val(),
				param4: leafType
			}
		};
		var childNode = adressTree.getData(dataModel);
		adressTree.buildChilren(childNode, treeNode);
	}
}

// 切换显示分组的方式（地址本、组。。）
function changeGroupAddress(type) {
	var isMobile = parent.$("#isMobile").val();
	if (type == undefined) {
		var flag = "#show_left";
		if (isMobile == "true") {
			flag = "#show_right";
		}
		type = 0;
		try {
			type = groupstyle;
			var first = $(flag).find(".active").first().attr("value");
			if (first && !isNaN(first)) {
				type = parseInt(first);
			}
		} catch (e) {
		}
	}
	var cmd = "CLIENT_UI_ADDRESS_JSON";
	if (isAdvMode) {
		cmd = "CLIENT_UI_ADVANCED_ADDRESS_JSON";
	}
	if (addressType == "dept" || targetField == "") {
		awsui.ajax.request({
			url: "./jd",
			type: "POST",
			dataType: "json",
			data: {
				sid: $('#sid').val(),
				cmd: cmd,
				appId: $("#appId").val(),
				companyId: $("#select_company").val(),
				group: type,
				addressType: addressType,
				sourceField: sourceField
			},
			success: function (data) {
				setting.dataModel = {
					data: data
				};
				$("#addressTree").empty();
				adressTree = awsui.tree.init($("#addressTree"), setting);
				if (type == 0 && addressType == "user") {
					expandCompanyTreeNode();
				}
			}
		});
	} else if (addressType == "user" && targetField != "") {
		changeAdvancedAddress(type);
	}
}

function changeAdvancedAddress(type) {
	awsui.ajax.request({
		url: "./jd",
		type: "POST",
		dataType: "json",
		data: {
			sid: $('#sid').val(),
			appId: $("#appId").val(),
			cmd: "CLIENT_UI_ADVANCED_ADDRESS_JSON",
			companyId: $("#select_company").val(),
			group: type,
			config: awsui.encode(config)
		},
		success: function (data) {
			setting.dataModel = {
				data: data
			};
			$("#addressTree").empty();
			adressTree = awsui.tree.init($("#addressTree"), setting);
			setTimeout(function () {
				if (type == 0 && addressType == "user") {
					expandCompanyTreeNode("advanced");
				} else if (type = '2') {
					var object1 = adressTree.config.treeObj.find("[tbindex='AWS_NODE_OT_ID_public']");
					var object2 = adressTree.config.treeObj.find("[tbindex='AWS_NODE_OT_ID_private']");
					if (object1.length > 0) {
						adressTree.expandNodes(object1, true);
					}
					if (object2.length > 0) {
						adressTree.expandNodes(object2, true);
					}
				}
			}, 500);
		}
	});
}

/**
 * 获取地址簿value
 */
function getDeparmentValue() {
	var selectNode = adressTree.getSelectedNode();
	var sources = sourceField.split(",");
	var target = targetField.split(",");
	var data = {};
	if (selectNode) {
		if (!selectNode.id) {
			$.simpleAlert(请选择树节点, "info", 2000, {
				model: true
			});
			return false;
		}
		for (var i = 0; i < sources.length; i++) {
			data[target[i]] = selectNode[sources[i]];
		}
		return awsui.encode(data);
	} else {
		if (config.inDialog) {
			var selectRow = orgGrid.awsGrid("getRows")[0];
			if (selectRow) {
				for (var i = 0; i < sources.length; i++) {
					data[target[i]] = selectRow[sources[i].toUpperCase()];
				}
				return awsui.encode(data);
			}
		}
	}
}

/**
 * 高级地址簿 单选取值
 */
function getAdvancedSelectValue() {
	var selectNode = adressTree.getSelectedNode();
	var sources = sourceField.split(",");
	var target = targetField.split(",");
	var data = {};
	if (selectNode) {
		if (!selectNode.id) {
			$.simpleAlert(请选择树节点, "info", 2000, {
				model: true
			});
		}
		var sourceId = selectNode.UID || selectNode.DEPTID || selectNode.param1 || "";
		for (var i = 0; i < sources.length; i++) {
			var temp = selectNode[sources[i]];
			temp = paraseCustom(temp, sourceId);
			data[target[i]] = temp;
		}
		return awsui.encode(data);
	} else {//获得模糊搜索grid选中的数据
		if (config.inDialog && config.filter.addressSetting.choiceType.indexOf("single") == 0) {
			var selectRow = orgGrid.awsGrid("getRows")[0];
			if (selectRow) {
				for (var i = 0; i < sources.length; i++) {
					data[target[i]] = selectRow[sources[i].toUpperCase()];
				}
				return awsui.encode(data);
			}
		}
	}
}

/**
 * 整理自定义回填内容需要的sourceId
 * @returns {string}
 */
function getSourceIds() {
	var sourceIds = "";
	for (var x = 0; x < mailList().length; x++) {
		var sourceId = $(mailList().options[x]).attr("sourceId");
		if (sourceId) {
			sourceIds += sourceId + ",";
		}
	}
	if (sourceIds.endWith(",")) {
		sourceIds = sourceIds.substring(0, sourceIds.length - 1);
	}
	return sourceIds;
}

/**
 * 执行解析自定义回填内容
 * @param atString
 */
function paraseCustom(atString, sourceIds) {
	if (atString.indexOf("[[") == -1) {
		return atString;
	}
	if (atString.indexOf("@") == -1) {
		return unescape(atString).replace("[[", "").replace("]]", "");
	}
	// 解析@公式
	sourceIds = sourceIds || getSourceIds();
	if (!sourceIds) {
		return atString;
	}
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		async: false,
		data: {
			sid: $("#sid").val(),
			cmd: "CLIENT_UI_ADDRESS_ADVANCED_CUSTOM_EXECUTEAT",
			leafType: leafType,
			sourceIds: sourceIds,
			atString: atString
		},
		success: function (r) {
			atString = r.data;
		}
	});
	return atString;
}

/**
 * 高级地址簿多选
 */
function getAdvancedMultipartValue() {
	var delimiter = config.filter.addressSetting.delimiter;
	var le = targetField.split(",").length;
	var targetFields = targetField.split(",");
	var data = {};
	var temp = "";
	for (var y = 0; y < le; y++) {
		for (var x = 0; x < mailList().length; x++) {
			var option = mailList().options[x].value;
			option = option.replace("&lt;", "<").replace("&gt;", ">");
			option = getmailListOptions(option);
			var values = option.split(delimiter);
			if (!values[y] || values[y] == "null")
				continue;
			temp = temp + values[y].replace(/&nbsp;/g, " ") + delimiter;
			if (x == mailList().length - 1) {
				if (temp.endWith(delimiter)) {
					temp = temp.substring(0, temp.length - 1);
					temp = paraseCustom(temp);
					data[targetFields[y]] = temp;
					temp = "";
				}
			}
		}
	}
	return awsui.encode(data);
}

/**
 *转义地址本中获取的值将 user1<u d> admin user2<w e> aa转义成 user1<u&nbsp;d> admin user2<w&nbsp;e> aa
 */
function getmailListOptions(str) {
	var options = str.match(/<[^>]+>/g);
	for (var i = 0; options != null && i < options.length; i++) {
		var s1 = options[i].replace(/\s/g, "&nbsp;");
		str = str.replace(options[i], s1);
	}
	return str;
}

function initAdressTree(type) {
	setting.dataModel = {
		data: addressJson
	};
	adressTree = awsui.tree.init($("#addressTree"), setting);
	expandCompanyTreeNode(type);
}

// 展开当前用户公司节点
function expandCompanyTreeNode(type) {
	var isMobile = parent.$("#isMobile").val();
	var flag = "#show_left";
	if (isMobile == "true") {
		flag = "#show_right";
	}
	$(flag).find(".groupStyle").first().addClass('active').siblings().removeClass('active');
	var groupValue = $(flag).find(".groupStyle").first().attr("value");
	var ids = userDepartmentIds.split("|");
	for (var index = 0; index < ids.length; index++) {
		var dNodeId = ids[index];
		var dNode = adressTree.getNodeById(dNodeId);
		if (dNode != undefined) {
			if (groupValue == 0) {
				if (type == "advanced") {
					clickAdvanceNode(dNode);
				} else {
					mouseUp(dNode);
				}
				var itemId = adressTree.config.treeObj.find("[tbindex='" + dNode.id + "']");
				adressTree.expandNode(itemId);
			} else {
				changeGroupAddress(groupValue);
			}
		}
	}
}

function mouseUp(treeNode) {
	if (!adressTree.exsitsChildren(treeNode.id)) {
		var id = treeNode.id;
		var dataModel = {
			url: "./w",
			method: "POST",
			dataType: "text",
			params: {
				sid: $("#sid").val(),
				requestType: treeNode.requestType,
				param1: treeNode.param1,
				param2: treeNode.param2,
				cmd: 'CLIENT_UI_ADDRESS_SUBJSON',
				param3: treeNode.id,
				param4: addressType
			}
		};
		var childNode = adressTree.getData(dataModel);
		adressTree.buildChilren(childNode, treeNode);
	}
}

// 单独的搜索方法
function initOrgGrid() {
	var val = $("#search").val();
	if (!val) {
		if ($("#liveOrgSearchGrid").is(":visible")) {
			closeGrid();
		}
		return;
	}
	val = leafType + '_' + val;
	if ($("#liveOrgSearchGrid").is(":hidden")) {
		showGrid();
	}
	if ($.trim(val).length > 0) {
		var tempConfig = config;
		delete tempConfig.formData;
		initOrgSearchGrid($("#select_company").val(), val + "^" + awsui.encode(tempConfig), "CLIENT_UI_OBJECT_SEARCH");
		$("#liveOrgSearchGrid").position({
			of: $("#search"),
			my: "left top",
			at: "left bottom"
		});
	} else {
		closeGrid();
	}
}

function initOrgGridKeyPress() {
	$("#search").off("keyup").on("keyup", function (event) {
		key = event.which;
		if (key == "27") {
			closeGrid();
		} else {
			initOrgGrid();
		}
	});
	// 如果高度不够，修正grid高度
	if ($("#liveOrgSearchGrid").height() > $("#liveOrgSearchGrid").parents().find("#companyTree").height()) {
		$("#liveOrgSearchGrid").height($("#liveOrgSearchGrid").parents().find("#companyTree").height());
		$("#liveOrgSearchGrid").css("overflow-y", "auto");
	}
	return false;
}

function closeGrid() {
	$("#liveOrgSearchGrid").hide();
}

function showGrid() {
	$("#liveOrgSearchGrid").show();
}

function initOrgSearchGrid(companyId, serchKey, cmd) {
	if (orgGrid) {
		reloadGrid(orgGrid, cmd, companyId, serchKey);
	} else {
		createAwsOrgGridGrid(companyId, serchKey, cmd);
	}
}

function reloadGrid(grid, cmd, companyId, serchKey) {
	DM = grid.awsGrid("option", "dataModel");
	DM.curPage = 1;
	DM.getUrl = function () {
		return {
			url: "./jd",
			data: {
				sid: $("#sid").val(),
				cmd: cmd,
				companyId: companyId,
				currentPage: DM.curPage,
				groupType: groupstyle,
				limit: DM.rPP,
				query: serchKey,
				appId: $("#appId").val()
			}
		};
	};
	grid.awsGrid("refreshDataAndView");
}

var orgGrid;

function createAwsOrgGridGrid(companyId, serchKey, cmd) {
//	var flag = false;
	var userHidden = true;
	var deptHidden = true;
	var teamHidden = true;
	if (leafType == 'user') {
		userHidden = false;
	} else if (addressType == 'dept' || leafType == 'dept') {
		deptHidden = false;
	} else if (leafType == 'team') {
		teamHidden = false;
	}
	var gridWidth = 580;
	if ($(window).width() < 580) {
		gridWidth = $(window).width();
	}
	var isMobile = parent.$("#isMobile").val();
	if (isMobile == true || isMobile == "true") {
		gridWidth = 305;
	}
	var obj = {
		width: gridWidth,
		wrap: false,
		numberCellWidth: 30,
		topVisible: false,
		title: 搜索用户模型,
		flexHeight: true,
		scrollModel: {
			horizontal: true
		}
	};
	obj.colModel = [{
		title: "",
		dataIndx: 1,
		checkbox: true,
		id: "ck_parent",
		resizable: false,
		align: "center",
		sortable: false,
		hidden: isSingle,
		width: 30
	}, {
		title: 账户,
		width: 90,
		dataType: "string",
		dataIndx: "UID",
		sortable: false,
		hidden: userHidden
	}, {
		title: 姓名,
		width: 90,
		dataType: "string",
		dataIndx: "USERNAME",
		sortable: false,
		hidden: userHidden
	}, {
		title: 部门名称,
		width: 90,
		dataType: "string",
		dataIndx: "DEPTNAME",
		sortable: false,
		hidden: deptHidden
	}, {
		title: 角色,
		width: 200,
		dataType: "string",
		dataIndx: "ROLE",
		sortable: false,
		hidden: true
	}, {
		title: 公司名称,
		width: 200,
		dataType: "string",
		dataIndx: "COMPANYNAME",
		sortable: false,
		hidden: true
	}, {
		title: 公司ID,
		width: 210,
		align: 'center',
		dataType: "string",
		dataIndx: "COMPANYNO",
		sortable: false,
		hidden: true
	}, {
		title: 部门ID,
		width: 150,
		align: 'center',
		dataType: "string",
		dataIndx: "DEPTID",
		sortable: false,
		hidden: deptHidden
	}, {
		title: 部门编码,
		width: 200,
		align: 'center',
		dataType: "string",
		dataIndx: "DEPTNO",
		sortable: false,
		hidden: true
	}, {
		title: 用户帐号,
		width: 200,
		dataType: "string",
		dataIndx: "USERNAMEALIAS",
		sortable: false,
		hidden: true
	}, {
		title: 角色ID,
		width: 210,
		align: 'center',
		dataType: "string",
		dataIndx: "ROLEID",
		sortable: false,
		hidden: true
	}, {
		title: 员工代码,
		width: 200,
		dataType: "string",
		dataIndx: "USERNO",
		sortable: false,
		hidden: true
	}, {
		title: "email",
		width: 210,
		dataType: "string",
		dataIndx: "EMAIL",
		sortable: false,
		hidden: true
	}, {
		title: 部门全路径,
		width: 550,
		dataType: "string",
		dataIndx: "DEPTFULLPATHNAME",
		sortable: false,
		hidden: !teamHidden,
		render: function (ui) {
			var record = ui.rowData;
			var dataIndx = ui.dataIndx;
			var value = record[dataIndx];
			return "<div title='" + value + "' style='width:100%;'>" + value + "</div>";
		}
	}, {
		title: 团队ID,
		width: 260,
		align: 'center',
		dataType: "string",
		dataIndx: "TEAMID",
		sortable: false,
		hidden: teamHidden
	}, {
		title: 团队名称,
		width: 270,
		align: 'center',
		dataType: "string",
		dataIndx: "TEAMNAME",
		sortable: false,
		hidden: teamHidden
	}];
	obj.dataModel = {
		location: "remote",
		sorting: "remote",
		paging: "remote",
		dataType: "JSON",
		method: "POST",
		curPage: 1, // 当前页
		rPP: 10, // 页数
		sortDir: "up", // 排序规则
		getUrl: function () {
			return {
				url: "./jd",
				data: {
					sid: $("#sid").val(),
					cmd: cmd,
					companyId: companyId,
					currentPage: this.curPage,
					groupType: $(".groupStyle").attr("value"),
					limit: this.rPP,
					query: serchKey,
					appId: $("#appId").val()
				}
			};
		},
		getData: function (dataJSON) {
			return {
				curPage: dataJSON.curPage,
				totalRecords: dataJSON.totalRecords,
				data: dataJSON.data
			};
		}
	};
	orgGrid = $("#liveOrgSearchGrid").awsGrid(obj);
	orgGrid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndxPage, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		orgGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	orgGrid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndxPage, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		orgGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	orgGrid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndxPage, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				orgGrid.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				orgGrid.awsGrid("selection", {
					type: 'row',
					method: 'add',
					rowIndx: rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
		if (config.inDialog && config.filter.addressSetting.choiceType.indexOf("single") == 0) {
			enableAll(true);
		}
	});
	var pageOpt = {
		strPage: " {0}  {1} ",
		strFirstPage: 第一页,
		strPrevPage: 上一页,
		strNextPage: 下一页,
		strLastPage: 尾页,
		strRefresh: 刷新,
		strRpp: 每页记录 + ":",
		strDisplay: "{0}-{1}，" + 共 + " {2} " + 条
	};
	orgGrid.find(".pq-pager").awsGridPager("option", pageOpt);
	$(".pq-pager").append("<input type='button' class='ui-button ui-widget ui-state-default ui-corner-all ui-button-icon-only' onclick='closeGrid();' id='orgclose' style='margin-right:3px;cursor:pointer;width:40px;height: 21px;float:right;' value='" + 关闭 + "' />");
	if (!config.inDialog || !config.filter || config.filter.addressSetting.choiceType.indexOf("single") < 0) {
		$(".pq-pager").append("<input type='button' class='ui-button ui-widget ui-state-default ui-corner-all ui-button-icon-only' onclick='insertTo();' style='margin-right:3px;border: 1px solid #2375BE;color: #ffffff;background-color: #2375BE;cursor:pointer;width:40px;height: 21px;float:right;' value='" + 确定 + "' />");
	}
}

function getFormData(id, content) { // 获取其他的表单数据
	var val = "";
	var delimiter = config.separator;
	var type = parent.$("input[name='" + id + "']:first").attr("type").toLowerCase();
	;
	switch (type) {
		case 'radio':
			val = parent.$("input[name='" + id + "']:checked").attr("value");
			return val;
		case 'checkbox':
			parent.$("input[name='" + id + "']:checked").each(function () {
				val += $(this).attr("value") + delimiter;
			});
			if (val.endsWith(delimiter)) {
				val = val.substring(0, val.length - 1);
			}
			return val;
		default:
	}
	return "";
}

// /////////////////////////选择人员////////////////////////////////////////
function initAddress(list, type) {
	// 高级地址簿
	if (type == "adv" && list.length > 0) {
		var isGrid = config.isGrid;
		var delimiter = config.separator;
		if (typeof list == "string") {
			list = getmailListOptions(list);
			if (list.indexOf("[") == 0) {
				list = list.replace("[", "").replace("]", "").replace(/\"/g, "");
				list = list.split(",");
			} else {
				list = list.split(delimiter);
			}
		}
		for (var m = 0; m < list.length; m++) {
			var v = "";
			targetField = config.filter.targetField || config.filter.deptTargetField; // 把部门回填的表单项加上
			if (targetField.length > 1 && (!config.inDialog || config.dialogId != "")) {
				var spanV = ""; // 如果待选区只显示name，那么会使用这个字段
				var boItemName = config.boItemName;
				var targetFields = targetField.split(",");
				for (var j = 0; j < targetFields.length; j++) {
					var temp;
					if (isGrid) { //兼容ajax子表数据
						var record = parent.$("#" + config.gridId).awsGrid("getRowData", config.gridRowIndx);
						temp = record[targetFields[j]];
					} else {
						var content = config.dialogId ? parent.$("#" + config.dialogId).contents() : $(parent.document);
						var target = content.find("#" + targetFields[j]);
						if (target) {
							temp = target.val() || target.html();
						}
						if (!temp) { // 其他val()取不到的组件
							temp = getFormData(targetFields[j], content);
						}
					}
					temp = getmailListOptions(temp);
					var item = temp.split(delimiter)[m] ? temp.split(delimiter)[m] : "";
					v += (item + delimiter);
					if (targetFields[j] == boItemName) {
						spanV += (item + delimiter);
					}
				}
				if (v.endWith(delimiter)) {
					v = v.substring(0, v.length - 1);
				}
				if (spanV.endWith(delimiter)) {
					spanV = spanV.substring(0, spanV.length - 1);
				}
			} else { // 只为了旧数据
				var spanValues = list[m].split(delimiter);
				v = spanValues[0];
			}
			if (v.length > 0) {
				v = v.replace("<", "&lt;").replace(">", "&gt;").replace(/&nbsp;/g, " ");
				mailList().options[mailList().options.length] = new Option(v, v, 0, 0);
				if (!isSingle) { // 如果单选没有必要执行addSpan
					var temp = v;
					if (config.filter.addressSetting.itemDisplayType == "name" && spanV) {
						temp = spanV;
					}
					addSpan(mailList().options.length, temp);
				}
			}
		}
	} else if (type == "comm") {// 普通地址簿
		try {
			var separator = ",";
			if (config.separator) {
				separator = config.separator;
			}
			list = getmailListOptions(list);
			var srcAddressList = list.split(separator);
			for (var i = 0; i < srcAddressList.length; i++) {
				if (srcAddressList[i] != 'undefined' && srcAddressList[i] != '') {
					var v = srcAddressList[i].replace("<", "&lt;");
					v = v.replace(">", "&gt;").replace(/&nbsp;/g, " ");
					mailList().options[mailList().options.length] = new Option(v, v, 0, 0);
					addSpan(mailList().options.length, v);
				}
			}
		} catch (e) {
		}
	}
	removeSpan();
}

/**
 * 把数组转换成特定符号分割的字符串
 */
function arrayToString(arr, separator) {
	if (!separator)
		separator = "";
	// separator为null则默认为空
	var str = arr.join(separator);
	str = str.replace(/\&lt;/g, "<");
	str = str.replace(/\&gt;/g, ">");
	return str;
}

function getMailArray() {
	var array = [];
	for (var x = 0; x < mailList().length; x++) {
		array = array.concat(mailList().options[x].value);
	}
	return array;
}

// 获取list列表
function getSelectList(separator) {
	return arrayToString(getMailArray(), separator);
}

// grid选中回填
function insertTo() {
	var boItemName = config.boItemName;
	var value; // 取值
	var json = {};　// 回填多个字段，回填的值存这里，给selected事件使用
	var rows = orgGrid.awsGrid("getRows");
	var sourceId = "";
	if (rows.length > 0) {
		if (!isSingle && targetField != "") {// 高級地址簿多选
			for (var i = 0; i < rows.length; i++) {
				rows[i].type = 'user';
				addMultiItem(rows[i]);
			}
		} else if (isSingle && targetField != "" && addressType != 'dept') {
			var sourceFields = sourceField.split(",");
			var targetFields = targetField.split(",");
			if (config.isGrid) {
				parent.$("#" + config.gridId).awsGrid("quitEditMode");
			}
			for (var m = 0; m < sourceFields.length; m++) {
				row = rows[0];
				var fieldName = targetFields[m];
				var sourceName = sourceFields[m]
				if (boItemName == fieldName) {
					value = row[sourceName];
					sourceId = row.UID || row.DEPTID;
				}
				json[fieldName] = row[sourceName];
				if (config.isGrid) {
					var record = parent.$("#" + config.gridId).awsGrid("getRowData", config.gridRowIndx);
					record[fieldName] = row[sourceName];
					parent.$("#" + config.gridId).awsGrid("setEditData", record);
					parent.$("#" + config.gridId).awsGrid("refreshRow", {
						rowIndx: config.gridRowIndx
					});
				} else {
					var id = sourceName;
					var values = row[id].split(config.separator);
					var target = parent.$("#" + fieldName);
					if (target.length == 1) {
						target.focus();
						var v = row[id];
						v = paraseCustom(v, sourceId);
						target.val(v);
						if (target.hasClass("awsui-select")) { // select
							target.customSelect(values[0]);
							target.val(values[0]);
						} else if (target.hasClass("awsui-combobox")) {
							target.setComboboxVal(row[id]);
						} else if (target.attr("type") == "select2") {
							var v = row[id];
							var sp = config.separator || ",";
							if (v.indexOf(sp) > 0) {
								v = v.split(sp);
							}
							target.val(v).trigger("change");
						}
						if (target.is(":hidden") && target.parent().find("label")) {
							target.parent().find("label").html(row[id]);
						}
						target.blur();
					} else { // 单选组、复选组
						var type = $("input[name='" + id + "']:first").attr("type").toLowerCase();
						switch (type) {
							case 'radio':
								var radio = $("input[name='" + id + "'][value='" + values[0] + "']");
								if (radio.is(":visible")) {
									radio.check("option", "checked", true);
								} else {
									var src = $("input[name='" + id + "']:first").prev().attr("src");
									var uncheck = src.replace("icheck_radio_check", "icheck_radio_uncheck");
									var check = src.replace("icheck_radio_uncheck", "icheck_radio_check");
									$("input[name='" + id + "']").prev().attr("src", uncheck);
									$("input[name='" + id + "']").prop("checked", false);
									radio.prop("checked", true);
									radio.prev().attr("src", check);
								}
								break;
							case 'checkbox':
								if ($("input[name='" + id + "'][value='" + values[0] + "']").is(":visible")) {
									$("input[name='" + id + "']").check("option", "checked", false);
									$.each(values, function (i, val) {
										$("input[name='" + id + "'][value='" + val + "']").check("option", "checked", true);
									});
								} else {
									var src = $("input[name='" + id + "']:first").prev().attr("src");
									var uncheck = src.replace("icheck_checkbox_check", "icheck_checkbox_uncheck");
									var check = src.replace("icheck_checkbox_uncheck", "icheck_checkbox_check");
									$("input[name='" + id + "']").prev().attr("src", uncheck);
									$("input[name='" + id + "']").prop("checked", false);
									$.each(values, function (i, val) {
										var checkbox = $("input[name='" + id + "'][value='" + val + "']");
										checkbox.prop("checked", true);
										checkbox.prev().attr("src", check);
									});
								}
								break;
							default:
						}
					}
					//如果扩展代码包含onchange事件,在回填之后执行该事件  by wangb
					var inp = parent.$("#" + fieldName).get(0);
					if (inp && inp.onchange) {
						if (inp.fireEvent) {
							inp.fireEvent("onchange");
						} else {
							var evt = document.createEvent('HTMLEvents');
							evt.initEvent('change', true, true);
							inp.dispatchEvent(evt);
						}
					}
				}
			}
			// 如果表单配置了选择事件，则执行该事件
			var selectEvent = parent.onAddressSelectedEvent;
			if (selectEvent) {
				parent.onAddressSelectedEvent(boItemName, value, json);
			}
			window.parent.callback = parent.$("#" + boItemName).data("callback");
			if (parent.callback) {
				parent.callback();
			}
			parent.FrmDialog.close();
		} else if (addressType == 'dept') {
			var deptSourceField = config.filter.deptSourceField;
			var deptSourceFields = deptSourceField.split(",");
			var deptTargetField = config.filter.deptTargetField;
			var deptTargetFields = deptTargetField.split(",");
			if (config.isGrid) {
				parent.$("#" + config.gridId).awsGrid("quitEditMode");
			}
			row = rows[0];
			for (var m = 0; m < deptSourceFields.length; m++) {
				var sourceName = deptSourceFields[m];
				var fieldName = deptTargetFields[m];
				if (boItemName == fieldName) {
					value = row[sourceName];
				}
				json[fieldName] = row[sourceName];
				if (config.isGrid) {
					var record = parent.$("#" + config.gridId).awsGrid("getRowData", config.gridRowIndx);
					record[fieldName] = row[sourceName];
					parent.$("#" + config.gridId).awsGrid("setEditData", record);
					parent.$("#" + config.gridId).awsGrid("refreshRow", {
						rowIndx: config.gridRowIndx
					});
				} else {
					parent.document.getElementById(fieldName).value = row[sourceName];
				}
				//如果扩展代码包含onchange事件,在回填之后执行该事件  by wangb
				var inp = parent.$("#" + fieldName).get(0);
				if (inp && inp.onchange) {
					if (inp.fireEvent) {
						inp.fireEvent("onchange");
					} else {
						var evt = document.createEvent('HTMLEvents');
						evt.initEvent('change', true, true);
						inp.dispatchEvent(evt);
					}
				}
			}
			// 如果表单配置了选择事件，则执行该事件
			var selectEvent = parent.onAddressSelectedEvent;
			if (selectEvent) {
				parent.onAddressSelectedEvent(boItemName, value, json);
			}
			window.parent.callback = parent.$("#" + boItemName).data("callback");
			if (parent.callback) {
				parent.callback();
			}
			parent.FrmDialog.close();
		} else {
			for (var i = 0; i < rows.length; i++) {
				additem(rows[i].UID, rows[i].USERNAME, config.valueType);
			}
		}
	}
	closeGrid();
	var isMobile = parent.$("#isMobile").val();
	if (isMobile == true || isMobile == "true") {
		var boItemName = getFiled();
		parent.$('#' + boItemName + '_div').hide();
		parent.$('#aws-form-container').show();
	}
}

function getFiled() {
	var id = parent.$("iframe[id$='_ifm']").attr("id");
	if (id.indexOf("_ifm") > -1) {
		id = id.substring(0, id.indexOf("_ifm"));
	}
	return id;
}

function selectTo(nodes) {
	for (var i = 0; i < nodes.length; i++) {
		if (nodes[i].UID) {
			additem(nodes[i].UID, nodes[i].name, config.valueType);
		}
	}
}

// 单击 部门checkbox子部门全部加载
function checkMultiDept(node, isSingle) {
	var delimiter = config.filter.addressSetting.delimiter;
	var curNode = adressTree.getNodeById($(node).val());
	// 点击的当前节点
	if (!$(node).prop("checked")) {
		if (curNode.type != 'user' && config.filter.addressSetting.leafType != 'user') {
			var mailArray = getMailArray();
			for (var i = 0; i < mailArray.length; i++) {
				var sourceFields = sourceField.split(",");
				var item = new Array();
				for (var m = 0; m < sourceFields.length; m++) {
					item.push(curNode[sourceFields[m]]);
				}
				var date = item.join(delimiter);
				if (date == mailArray[i]) {
					mailList().options[i].selected = true;
					$(".awsui-supertext-items[id=" + (parseInt(i) + 1) + "]").remove();
				}
			}
		} else if (curNode.type != 'user' && config.filter.addressSetting.leafType == 'user') {//
			var nodes = adressTree.getChildrenByPid(curNode.id);
			var mailArray = getMailArray();
			for (var i = 0; i < mailArray.length; i++) {
				for (var j = 0; j < nodes.length; j++) {
					var node = nodes[j];
					var sourceFields = sourceField.split(",");
					var item = new Array();
					for (var m = 0; m < sourceFields.length; m++) {
						item.push(node[sourceFields[m]]);
					}
					var date = item.join(delimiter);
					if (date.replace("<", "&lt;").replace(">", "&gt;") == mailArray[i]) {
						mailList().options[i].selected = true;
						$(".awsui-supertext-items[id=" + (parseInt(i) + 1) + "]").remove();
					}
				}
			}
		} else if (curNode.type == 'user') {// 用户节点
			var mailArray = getMailArray();
			for (var i = 0; i < mailArray.length; i++) {
				var sourceFields = sourceField.split(",");
				var item = new Array();
				for (var m = 0; m < sourceFields.length; m++) {
					item.push(curNode[sourceFields[m]]);
				}
				var date = item.join(delimiter);
				if (date.replace("<", "&lt;").replace(">", "&gt;").replace(" ", "&nbsp;") == mailArray[i].replace(" ", "&nbsp;")) {
					mailList().options[i].selected = true;
					$(".awsui-supertext-items[id=" + (parseInt(i) + 1) + "]").remove();
				}
			}
		}
		removeitem();
		$(".awsui-supertext-items").each(function (index, dom) {
			$(dom).attr("id", index + 1);
		});
	} else {
		if (curNode.iconCls == 'department' && leafType == 'dept') {
			addMultiItem(curNode);
		} else if (config.filter.addressSetting.leafType == 'user') {
			if (curNode.type != 'user') {
				expandChildNode(curNode, 0);
				var itemId = adressTree.config.treeObj.find("[tbindex='" + curNode.id + "']");
				adressTree.expandNode(itemId, true);
				var nodes = adressTree.getChildrenByPid(curNode.id);
				var sourceId = "";
				for (var i = 0; i < nodes.length; i++) {
					var node = nodes[i];
					var sourceFields = sourceField.split(",");
					var item = new Array();
					if (node.type == 'user') {
						sourceId = node.UID || "";
						var itemStr = "";
						for (var m = 0; m < sourceFields.length; m++) {
							var itemValue = node[sourceFields[m]].replace("<", "&lt;").replace(">", "&gt;");
							item.push(itemValue);
							itemStr += itemValue;
							if (m != sourceFields.length - 1) {
								itemStr += delimiter;
							}
						}
						var date = item.join(delimiter);
						var flag = false;
						for (var y = 0; y < mailList().length; y++) {
							var option = mailList().options[y].value;
							if (option == date) {
								flag = true;
								break;
							}
						}
						if (!flag) {
							mailList().options[mailList().options.length] = new Option(date, date, 0, 0);
							if (sourceId) {
								$("#selectMail option:last").attr("sourceId", sourceId);
							}
							addSpan(mailList().options.length, itemStr);
						}
					}
				}
			} else {
				addMultiItem(curNode);
			}
		} else if (leafType == 'team' && curNode.type == 'Team') {
			addMultiItem(curNode);
		}
	}
}

// 将地址从树上添加到list或反选删除
function checkDept(node) {
	if (!isSingle && config.filter) {// 高級地址簿多选
		checkMultiDept(node, isSingle);
	} else {
		var curNode = adressTree.getNodeById($(node).val());
		if (!$(node).prop("checked")) {
			if (curNode.type != 'user') { //部门节点
				var nodes = adressTree.getChildrenByPid(curNode.id);
				var mailArray = getMailArray();
				for (var i = 0; i < mailArray.length; i++) {
					for (var j = 0; j < nodes.length; j++) {
						if (nodes[j].UID) {// 是用户
							if (joinAliasName(nodes[j].UID, nodes[j].name, config.valueType) == mailArray[i]) {
								mailList().options[i].selected = true;
								$(".awsui-supertext-items[id=" + (parseInt(i) + 1) + "]").remove();
							}
						}
					}
				}
			} else if (curNode.type == 'user') {// 用户节点
				var mailArray = getMailArray();
				for (var i = 0; i < mailArray.length; i++) {
					if (joinAliasName(curNode.UID, curNode.name, config.valueType) == mailArray[i]) {
						mailList().options[i].selected = true;
						$(".awsui-supertext-items[id=" + (parseInt(i) + 1) + "]").remove();
					}
				}
			}
			removeitem();
			$(".awsui-supertext-items").each(function (index, dom) {
				$(dom).attr("id", index + 1);
			});
		} else {
			if (curNode.type != 'user') {
				expandChildNode(curNode, 0);
				var itemId = adressTree.config.treeObj.find("[tbindex='" + curNode.id + "']");
				adressTree.expandNode(itemId, true);
				var nodes = adressTree.getChildrenByPid(curNode.id);
				selectTo(nodes);
			} else {
				additem(curNode.UID, curNode.name, config.valueType);
			}
		}
	}
	return false;
}

var expandNum = 0;

/**
 * 递归全部展开
 *
 * @param {}
 *            curNode
 */
function expandChildNode(curNode, num) {
	if (num == 0) {
		expandNum = 0;
	}
	if (isAdvMode) {
		clickAdvanceNode(curNode);
	} else {
		mouseUp(curNode);
	}
	var itemId = adressTree.config.treeObj.find("[tbindex='" + curNode.id + "']");
	adressTree.expandNode(itemId, true);
	var nodes = adressTree.getChildrenByPid(curNode.id);
	expandNum += nodes.length;
	if (expandNum > 100) {
		$.simpleAlert(已加载超过条数据, "info");
		return;
	}
	if (nodes.length > 0) {
		for (var j = 0; j < nodes.length; j++) {
			var node = nodes[j];
			if (node.type != 'user') {
				expandChildNode(node);
			}
		}
	}
}

function subStringOnline(str) {
	if (str.indexOf("<" + 兼职 + ">") > 0) {
		str = str.substring(0, str.indexOf('<' + 兼职 + '>'));
	}
	if (str.indexOf('<img src=../commons/img/') > 0) {
		return str.substring(0, str.indexOf('<img src=../commons/img/') - 1);
	} else {
		return str;
	}
}

// 拼装别名 0 aliasname / 1 uid /2 uname 默认以别名显示
function joinAliasName(uid, uname, valueType) {
	uname = subStringOnline(uname);
	if (valueType == 1) {
		return uid;
	} else if (valueType == 2) {
		return uname;
	} else {
		var aliasName = uid;
		if (uid != uname) {
			aliasName = aliasName + '&lt;' + uname + '&gt;';
		}
		return aliasName;
	}
}

// 高级地址簿多选
function addMultiItem(node) {
	if (config.filter) {
		if (config.filter.addressSetting) {
			if (config.filter.addressSetting.delimiter) {
				var sourceId = "";
				var delimiter = config.filter.addressSetting.delimiter;
				var itemDisplayType = config.filter.addressSetting.itemDisplayType;
				var sourceFields = sourceField.split(",");
				var item = new Array();
				var itemStr = "";
				if (node.type == 'user' || (node.type != 'user' && config.filter.addressSetting.leafType != 'user')) {
					for (var m = 0; m < sourceFields.length; m++) {
						var v = node[sourceFields[m]].replace("<", "&lt;");
						v = v.replace(">", "&gt;").replace(/\s/g, "&nbsp;");
						item.push(v);
						if (itemDisplayType == "all") {
							itemStr += v;
							if (m != sourceFields.length - 1) {
								itemStr += delimiter;
							}
						}
					}
					sourceId = node.UID || node.DEPTID || node.param1 || "";
					if (itemDisplayType == "name") {
						if (leafType == 'user') {
							itemStr += node ? node.USERNAMEALIAS : "";
						} else if (leafType == 'dept') {
							itemStr += node ? node.DEPTNAME : "";
						} else if (leafType == 'team') {
							itemStr += node ? node.TEAMNAME : "";
						}
					}
					var date = item.join(delimiter);
					var flag = false;
					for (var y = 0; y < mailList().length; y++) {
						var option = mailList().options[y].value;
						if (option.replace(/\s/g, "&nbsp;") == date.toString().replace(/\s/g, "&nbsp;")) {
							flag = true;
							break;
						}
					}
					if (!flag) {
						mailList().options[mailList().options.length] = new Option(date, date, 0, 0);
						if (sourceId) {
							$("#selectMail option:last").attr("sourceId", sourceId);
						}
						addSpan(mailList().options.length, itemStr.replace("<", "&lt;").replace(">", "&gt;"));
					}
				}
			}
		}
	}
}

// 将地址加入到list,如果已经存在就不再添加
function additem(uid, uname, valueType) {
	uname = subStringOnline(uname);
	flag = true;
	for (var y = 0; y < mailList().length; y++) {
		var myopt = mailList().options[y];
		var optUid = myopt.value;
		if (optUid.indexOf('&lt;') > -1) {
			optUid = optUid.substring(0, optUid.indexOf('&lt;'));
		}
		if (optUid == uid) {
			flag = false;
			break;
		}
	}
	if (flag) {
		var aliasName = joinAliasName(uid, uname, valueType);
		mailList().options[mailList().options.length] = new Option(aliasName, aliasName, 0, 0);
		addSpan(mailList().options.length, aliasName);
	}
}

function addSpan(id, val) {
	if (val != "") {
		var addressPanel = $(".addressCompanyTree");
		if (addressPanel != null && addressPanel.length > 0) {
			var html = "<span class='awsui-supertext-items' id='" + id + "' >" + "<span style='cursor: pointer;' class='awsui-supertext-item current'>" + val + "</span>" + "<span class='forms-icon down close closecondition'></span></span>";
			if (addressPanel.html().indexOf(html) < 0) {
				addressPanel.append(html);
			}
		}
		removeSpan();
		enableAll(true);
	}
}

function mailList() {
	return frmMain.selectMail;
}

// 删除选中
function removeitem() {
	for (var x = mailList().length - 1; x >= 0; x--) {
		var opt = mailList().options[x];
		if (opt.selected) {
			mailList().options[x] = null;
		}
	}
	if (mailList().length == 0) {
		var dlgId = "address_dialog";
		var dlg = parent.FrmDialog.get(dlgId);
		parent.$("#" + dlg.name().substring(0, dlg.name().indexOf("-frm" + dlgId)) + dlgId + " .blue").attr("disabled", "true");
		parent.$("#" + dlg.name().substring(0, dlg.name().indexOf("-frm" + dlgId)) + dlgId + " .blue").addClass("disable");
	}
}

// 通过ID删除span
function removeSpanById(id) {
	$(".awsui-supertext-items[id=" + (parseInt(id) + 1) + "]").remove();
	$(".awsui-supertext-items").each(function (index, dom) {
		$(dom).attr("id", index + 1);
	});
}

function removeSpan() {
	$(".addressCompanyTree").find(".close").bind("click", function () {
		$(this).parent().fadeOut(function () {
			try {
				var id = parseInt($(this).attr("id")) - 1;
				mailList().options[id].selected = true;
			} catch (e) {
				var id = parseInt($(this).attr("id"));
				mailList().options[id].selected = true;
			}
			removeitem();
			$(this).remove();
			$(".awsui-supertext-items").each(function (index, dom) {
				$(dom).attr("id", index + 1);
			});
		});
	});
}

function enableAll(isParent) {
	if (isParent) {
		parent.$("#id-awsui-win-frm-2013address_dialog .blue").removeAttr("disabled").removeClass("disable");
	} else {
		$(".blue").removeAttr("disabled").removeClass("disable");
	}
}

function disableAll(isParent) {
	if (isParent) {
		parent.$("#id-awsui-win-frm-2013address_dialog .blue").attr("disabled", "disabled").addClass("disable");
	} else {
		$(".blue").attr("disabled", "disabled").addClass("disable");
	}
}

// 全部移走
function delAll() {
	console.log(2222)
	var tmp = "";
	for (var x = 0; x < mailList().length; x++) {
		tmp += mailList().options[x].value + ' ';
		mailList().options[x] = new Option(mailList().options[x].value, mailList().options[x].value, x, x + 1);
	}
	removeitem();
	$(".addressCompanyTree").html("");
	$("input[type=checkbox]:checked").prop("checked", false);
	//enableAll(true);
}

/*---------------地址簿群组操作------------------------*/

//打开 地址簿群组操作
function openTeam() {
	$('#id-awsui-win-frm-2013address_dialog', parent.window.document).hide()
	var url = './w?sid=' + $("#sid").val() + '&cmd=CLIENT_M_ORG_TEAM_ADDRESS_MANAGER&flag=addressTeam';
	var dialog = parent.FrmDialog;
	var dialogHeight = window.outerHeight / 2;
	var teamd = dialog.open({
		width: 780,
		height: dialogHeight,
		url: url,
		title: 我的群组,
		data: {},
		id: "addressTeamDlg",
		onClose: function () {
			$('#id-awsui-win-frm-2013address_dialog', parent.window.document).show();
			$('#show_left #teamModel').click();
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
