/**
 * @author wzw 2016-01-14 自定义树结构
 */
var orgTree;
var orgTab;
var orgGrid;
var dragNode;
var treeDraggable = true;
$(document).ready(function() {
	$(window).layout({
		head : {
			show : false
		},
		bottom : {
			show : false
		},
		left : {
			target : "#org_left",
			closable : false
		},
		right : {
			target : "#org_right"
		},
		separater : {
			width : 0,
			target : "#simple-layout-separater"
		}
	});
	initTree();
	$(window).keypress(function(event) {
		var key;
		if (window.event) {
			key = event.keyCode;
		} else if (event.which) {
			key = event.which;
		}
		if (key && key == 13) {
			return false;
		}
	});

	//初始化搜索框
	//$("#buttoneditLiveSearch").buttonedit({
	//	onLiveSearch : function(e) {
	//		initOrgGridKeyPress(e);
	//	}
	//});
});
// 组织结构图tab
function initOrgDataViewZone(treeNode) {
	if (treeNode != null) {
		var nodeType = treeNode.type;
		if (nodeType == "Company" || nodeType == "Department" || nodeType == "VC" || nodeType == "VD") {
			OrgDataViewZone.location = encodeURI("./w?sid=" + sessionId + "&cmd=CONSOLE_M_ORG_DATA_VIEW_PORTAL&rootNodeType=" + nodeType + "&id=" + treeNode.id.substring(15));
		} else {
			OrgDataViewZone.location = encodeURI("./w?sid=" + sessionId + "&cmd=CONSOLE_M_ORG_DATA_VIEW_PORTAL&rootNodeType=&id=");
		}
	} else {
		OrgDataViewZone.location = encodeURI("./w?sid=" + sessionId + "&cmd=CONSOLE_M_ORG_DATA_VIEW_PORTAL&rootNodeType=department&id=" + departmentId);
	}

}

// 初始化组织结构tree
function initTree() {
	awsui.ajax.request({
		type : "POST",
		url : "./jd",
		dataType : "text",
		data : {
			sid : sessionId,
			cmd : "CONSOLE_M_ORG_TREE_JSON",
			requestType : 'OrgRoot',
			param1 : '0',
			param2 : '',
			param3 : ''
		},
		success : function(ro) {
			initTreeDom(ro);
		}
	});
}

function initTreeDom(data) {
	data = [{
		"id" : "1",
		"open" : false,
		"name" : "root",
		"type" : "root",
		"value" : "-1"
	}, {
		"id" : "1-0",
		"open" : false,
		"name" : "城市1",
		"type" : "cs",
		"value" : "cs1",
		"pid" : "1"
	}, {
		"id" : "1-0-0",
		"open" : false,
		"name" : "大区1",
		"type" : "dq",
		"value" : "dq1",
		"pid" : "1-0",
	}, {
		"id" : "1-0-1",
		"open" : false,
		"name" : "大区2",
		"type" : "dq",
		"value" : "dq2",
		"pid" : "1-0",
	}, {
		"id" : "1-1",
		"open" : false,
		"name" : "城市2",
		"type" : "cs",
		"value" : "cs2",
		"pid" : "1"
	}, {
		"id" : "1-1-0",
		"open" : false,
		"name" : "大区3",
		"type" : "dq",
		"value" : "dq3",
		"pid" : "1-1",
	}];
	var orgJson = data;
	var setting;
	var settingEvent;
	if (treeDraggable) {//支持拖拽
		settingEvent = {
			onDrop : onDrop,
			beforeDrag : beforeDrag,
			beforeDrop : beforeDrop,
			onClick : mouseDown,
			beforeExpand : mouseUp
		};
	} else {//不支持
		settingEvent = {
			onClick : mouseDown,
			beforeExpand : mouseUp
		};
	}
	setting = {
		dblClickToExpand : true,
		animate : true,
		animateTime : 300,
		sort : true,
		event : settingEvent,
		dataModel : {
			data : data
		}
	};
	orgTree = awsui.tree.init($("#org_tree"), setting);
	expandRootTreeNode();
}

// 组织树拖动之前事件
function beforeDrag(treeNode) {
	var pid = treeNode.pid;
	dragNode = orgTree.getNodeById(pid);
	if (treeNode.type == 'sq') {//只有社区时才可以拖拽
		return true;
	} else {
		return false;
	}
}

// 组织树拖动事件
function beforeDrop(target, source, sort) {
	var point = sort;
	if (target.id == source.id) {
		$.simpleAlert("位置无效", "info", 2000);
		return false;
	}
	if (sort == undefined && source.pid == target.id) {
		$.simpleAlert("位置无效", "info", 2000);
		return false;
	}
	if (sort == undefined && source.id == target.pid) {
		$.simpleAlert("位置无效", "info", 2000);
		return false;
	}
	//之后是逻辑判断
	if ("above" == sort && target.type == "sq") {
		alert("放在类型是[" + target.type + "]名字是[" + target.name + "]上面");
		return true;
	}
	if ("below" == sort && target.type == "sq") {
		alert("放在类型是[" + target.type + "]名字是[" + target.name + "]下面");
		return true;
	}
	if (null == sort) {
		if (target.type == "wg") {
			alert("放在类型是[" + target.type + "]名字是[" + target.name + "]的里边");
			return true;
		}
		if (target.type == "sq") {
			alert("与类型是[" + target.type + "]名字是[" + target.name + "]交换位置");
			return true;
		}
	}
	return false;
}

// 组织树拖动后对树的保存
function onDrop(target, source, sort) {
	var sNode = source.id;
	var tNode = target.id;
	var spNodeid = source.pid;
	var tpNodeid = target.pid;
	if (!tpNodeid) {
		tpNodeid = "root";
	}
	if (confirm("确定要移动该节点吗?")) {
		//之后是逻辑判断
		if ("above" == sort && target.type == "sq") {
			alert("放在类型是[" + target.type + "]名字是[" + target.name + "]上面");
			//判断相应求取，自己写CMD处理数据
			awsui.ajax.request({
				type : "POST",
				url : "./jd",
				dataType : "json",
				loadingText : "正在排序...",
				data : {
					sid : sessionId,
					cmd : "自己写持久化CMD逻辑"
				},
				success : function(r) {
					//刷新节点
					refreshTreeByDrop(target, tNode, tpNodeid, spNodeid, sort);
				}
			});
		}
		if ("below" == sort && target.type == "sq") {
			alert("放在类型是[" + target.type + "]名字是[" + target.name + "]下面");
			//判断相应求取，自己写CMD处理数据
		}
		if (null == sort) {
			if (target.type == "wg") {
				alert("放在类型是[" + target.type + "]名字是[" + target.name + "]的里边");
				//判断相应求取，自己写CMD处理数据
			}
			if (target.type == "sq") {
				alert("与类型是[" + target.type + "]名字是[" + target.name + "]交换位置");
				//判断相应求取，自己写CMD处理数据
			}
		}
	}
	return false;
}

function refreshTreeByDrop(target, tNode, tpNodeid, spNodeid, sort) {
	//刷新目标节点
	var exNode_t_p = orgTree.getNodeById(tpNodeid);
	var exNode_s_p = orgTree.getNodeById(spNodeid);
	var exNode_t = orgTree.getNodeById(tNode);
	//刷新拖动的的节点
	loadOrgTreeNode(exNode_s_p);
	loadOrgTreeNode(exNode_t_p);
	//选中当前节点
	if (sort) {
		mouseDown(exNode_t_p);
		var itemId = orgTree.config.treeObj.find("[tbindex='" + tpNodeid + "']");
		orgTree.expandNode(itemId);
	} else {
		mouseDown(target);
		var itemId = orgTree.config.treeObj.find("[tbindex='" + tNode + "']");
		orgTree.expandNode(itemId);
	}
}

// 树节点点击事件
function mouseDown(treeNode) {
	if (treeNode.cls == "disable") {
		return;
	}
	var url;
	if (treeNode.type == 'cs') {
		//此处写城市的对应打开的页面url
		url = "./w?sid=" + sessionId + "&cmd=CLIENT_DW_PORTAL&processGroupId=obj_72491f38a6384e51884d16877bffbae4&appId=com.actionsoft.apps.dw.test";
		var querydata = "&condition=[{tp:'文本',cp:'like',fd: 'NAME',cv:'ffs'}]";
		//condition 中参数说明
		//tp 类型（文本，数值，日期）
		//cp 比较方式（like，not like，=，!=, >,>=, <,<=）
		//fd 字段名称（对应高级查询字段英文名和唯一标识拼在一起，大写）
		//cv 值
		//必须添加相应条件以区分不同城市的条件
		url += querydata;
	}
	if (treeNode.type == 'dq') {
		//此处写大区的对应打开的页面url
		url = "./w?sid=" + sessionId + "&cmd=CLIENT_DW_PORTAL&processGroupId=obj_72491f38a6384e51884d16877bffbae4&appId=com.actionsoft.apps.dw.test";
		var querydata = "";
		//以下略，条件需自己写
		url += querydata;
	}
	if (treeNode.type == 'wg') {
		//此处写网格的对应打开的页面url
		url = "./w?sid=" + sessionId + "&cmd=CLIENT_DW_PORTAL&processGroupId=obj_72491f38a6384e51884d16877bffbae4&appId=com.actionsoft.apps.dw.test";
		var querydata = "";
		url += querydata;
	}
	if (treeNode.type == 'sq') {
		//此处写社区的对应打开的页面url
		url = "./w?sid=" + sessionId + "&cmd=CLIENT_DW_PORTAL&processGroupId=obj_72491f38a6384e51884d16877bffbae4&appId=com.actionsoft.apps.dw.test";
		var querydata = "";
		url += querydata;
	}
	if (url != null) {
		$("#OrgListZone").attr("src", url);
		return false;
	}
}

// 加载树子节点
function mouseUp(treeNode) {
	var id = treeNode.id;
	if (!orgTree.existsChildren(id)) {
		var dataModel = {
			url : "./jd",
			method : "POST",
			dataType : "text",
			params : {
				sid : sessionId,
				requestType : treeNode.type,
				pid : id,
				cmd : 'client' //需要实现一个请求获取子数据
			}
		};
		//var childNode = orgTree.getData(dataModel); //注意！！！！正常用此方法获取如下栗子的数据
		var childNode = null;
		// 栗子开始---------------------------------------以大区1为父节点为例
		if (id == "1-0-0") {
			childNode = [{
				"id" : id + "-0",
				"open" : false,
				"name" : "网格1",
				"type" : "wg",
				"value" : "wg1",
				"pid" : id,
			}, {
				"id" : id + "-1",
				"open" : false,
				"name" : "网格2",
				"type" : "wg",
				"value" : "wg2",
				"pid" : id,
			}];
		}
		if (id == "1-0-0-0") {
			childNode = [{
				"id" : id + "-0",
				"name" : "社区1",
				"type" : "sq",
				"value" : "sq1",
				"pid" : id,
			}, {
				"id" : id + "-1",
				"name" : "社区2",
				"type" : "sq",
				"value" : "sq2",
				"pid" : id,
			}];
		}
		if (id == "1-0-0-1") {
			childNode = [{
				"id" : id + "-0",
				"name" : "社区3",
				"type" : "sq",
				"value" : "sq3",
				"pid" : id,
			}, {
				"id" : id + "-1",
				"name" : "社区4",
				"type" : "sq",
				"value" : "sq4",
				"pid" : id,
			}];
		}
		// 栗子结束---------------------------------------说明，以上数据是要在java端处理成类似格式的json串，此处为测试写了些没用的判断
		orgTree.buildChilren(eval(childNode), treeNode);
	}
}

//默认展开根节点
function expandRootTreeNode() {
	var cNodeId = "1";
	var companyNode = orgTree.getNodeById(cNodeId);
	mouseUp(companyNode);
	mouseDown(companyNode);
	var itemId = orgTree.config.treeObj.find("[tbindex='" + companyNode.id + "']");
	orgTree.expandNode(itemId);
}

// 刷新树节点
function loadOrgTreeNode(treeNode) {
	var dataUrl;
	if (!treeNode || treeNode.name == '组织机构') {
		dataUrl = './w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_TREE_JSON&requestType=OrgRoot&param1=' + treeNode.name + '&param2=isSetSecurity&param3=' + treeNode.name;
	} else if (treeNode.type == 'VC' || treeNode.type == 'VG') {
		dataUrl = './w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_TREE_JSON&requestType=' + treeNode.type + '&param1=' + treeNode.param1 + '&param2=isSetSecurity&param3=' + treeNode.id;
	} else if (treeNode.type == 'VD') {
		dataUrl = './w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_TREE_JSON&requestType=' + treeNode.type + '&param1=' + treeNode.pid + '&param2=isSetSecurity&param3=' + treeNode.param1;
	} else {
		dataUrl = './w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_TREE_JSON&requestType=' + treeNode.type + '&param1=' + treeNode.param1 + '&param2=isSetSecurity&param3=' + treeNode.param1;
	}
	orgTree.setting.dataModel.url = dataUrl;
	orgTree.setting.dataModel.dataType = "text";
	orgTree.setting.dataModel.method = "POST";
	var data = orgTree.getData(orgTree.setting.dataModel, treeNode.id);
	orgTree.buildChilren(data, treeNode, 'reload');
	$("ul[id$='" + treeNode.param1 + "']").css({
		display : ""
	});
	orgTree.initEvent();
	orgTree.initStyles();
}

function treeExpand(id, nodeList) {
	if (id == null) {
		id = currentnode.id;
	};
	if (id != 'root') {
		var treeItem = orgTree.treeObj.find("[tbindex='" + id + "']");
		orgTree.expandNode(treeItem);
	}
	var nodeIds = orgTree.getNodeIdsByPid(id);
	for (var i = 0; i < nodeIds.length; i++) {
		var mcid = nodeIds[i];
		if (nodeList.indexOf(mcid) > -1) {
			treeExpand(mcid, nodeList);
		}
	}
}

function reloadTree() {
	$("#org_tree").html("");
	initOrgTree();
	$.simpleAlert("树节点已成功刷新", "info", 200, {
		model : true
	});
}
