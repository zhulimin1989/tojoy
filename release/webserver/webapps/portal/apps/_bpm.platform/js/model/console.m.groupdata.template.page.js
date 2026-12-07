var templateTree;
$(document).ready(function(){
	$('#treeWrapper').css('height',$(window).height());
	initNavTree();
});
function initNavTree(){
	//相当于刷新树
	$("#templatetree").html('');
	var dataUrl = './jd?sid='+sessionId+'&cmd=CONSOLE_M_SEC_GROUP_DATA_TREE_AJAXDATA_OPEN';
	var setting = {
		checkbox:true,
		showIcon:true,
		dblClickToExpand:true,
		event:{
			beforeExpand: loadChildNode,
			onCheck:onCheck
		},
		dataModel:{
			url:dataUrl,
			method:"GET",
			dataType:"text",
			params:{
				requestType:'BMRoot',
				param1:'0',
				param2: '',
				param3: ''
			}
		}
	};
	templateTree = awsui.tree.init($('#templatetree'),setting);
	currentnode = templateTree.getRootNode()[0];
}
function loadChildNode(node){
	ontemplateTreeBeforeLoad(node)
}
//动态改变导航树参数的方法
function ontemplateTreeBeforeLoad(node) {
	var nodeId = node.id.substring(15);
	if (node.type == 'BMRoot') {
		templateTree.setting.dataModel.params.appId = ''
		templateTree.setting.dataModel.params.requestType = 'BMRoot';
		templateTree.setting.dataModel.params.param1 = "0";
		templateTree.setting.dataModel.params.param2 = "";
		templateTree.setting.dataModel.params.param3 = "nocheck";
		buildChildNode(node,templateTree.setting);
	} else if (node.type == 'BMApps') {
		templateTree.setting.dataModel.params.appId = node.appid;
		templateTree.setting.dataModel.params.requestType = node.type;
		templateTree.setting.dataModel.params.param1 = nodeId;
		templateTree.setting.dataModel.params.param2 = node.appid;
		templateTree.setting.dataModel.params.param3 = "nocheck";
		buildChildNode(node,templateTree.setting);
	} else if (node.type == 'BMCategory') {
		templateTree.setting.dataModel.params.appId = node.appid;
		templateTree.setting.dataModel.params.requestType = 'BMBOCategory';
		templateTree.setting.dataModel.params.param1 = nodeId;
		templateTree.setting.dataModel.params.param2 = "";
		templateTree.setting.dataModel.params.param3 = "1";
		templateTree.setting.dataModel.params.param4 = node.name;
		buildChildNode(node,templateTree.setting);
	} 
}
function buildChildNode(treeNode,setting){
	if(treeNode.open != null && !templateTree.exsitsChildren(treeNode.id)){
		var result = templateTree.getData(setting.dataModel);
		//特殊处理这块节点的pid需要重新指定 
		for(i=0;i<result.length;i++){
			result[i].pid = treeNode.id;
		}
		templateTree.buildChilren(result, treeNode);
	}
}

function onCheck(ck, node){
	//勾选bo时展开其子节点
	if (node.type == 'BMBO') {
		var treeItem = templateTree.getNodeDomById(node.id);
		templateTree.expandNode(treeItem, true);
	}
}

function existCheck(){
	var allCheckedNodes = templateTree.getCheckedNodes();
	for (var i = 0; i < allCheckedNodes.length; i++) {
		var treeNode = allCheckedNodes[i];
		var nodeId = treeNode.id.substring(15);
		if(templateType=="bofield" && treeNode.type=='BMBOField') {
			var fieldName = treeNode['name'];
			fieldName = fieldName.substring(0,fieldName.indexOf('/'));
			if(mapList.indexOf("|"+fieldName+"|")==-1) {
				return true;
			}
		}
	}
	
	return false;
} 

//获取勾选的bo字段对象
function getValue(){
	var allCheckedNodes = templateTree.getCheckedNodes();
	return allCheckedNodes;
}

