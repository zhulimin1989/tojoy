$(document).ready(function(){
	$(window).layout({
		left : {
			target : "#uicomponent_left",
			closable : false
		},
		separater:{
			target : "#uicomponent_sep",
			show:false
		},
		right:{
			target:'#uicomponent_right'
		}
	});
	initComponentTree();
   $(window).trigger("resize.layout");
});
function initComponentTree(){
	//相当于刷新树
	$("#uicomponent_tree").html('');
	var dataUrl = encodeURI('./jd?sid=' + sessionId + '&cmd=CONSOLE_M_BO_DESIGN_DISPLAY_UITREE_JSONDATA');
	var setting = {
		showIcon:true,
		dblClickToExpand:true,
		event:{
			beforeExpand: loadChildNode,
			onClick: openConfigView
		},
		dataModel:{
			url:dataUrl,
			method:"GET",
			dataType:"text",
			params:{
				pid : "",
				requestType:'root',
				param1:'0'
			}
		}
	};
	uicomponentTree = awsui.tree.init($('#uicomponent_tree'),setting);
	//展开所有树节点
	currentnode = uicomponentTree.getRootNode();
	//获取所有分组节点id
	var chidIds = uicomponentTree.getNodeIdsByPid(currentnode[0].id);
	for(var i=0;i<chidIds.length;i++){
		treeExpand(chidIds[i]);
	}
	//选中默认的ui组件
	selectTreeNode(componentId);
	
}
function selectTreeNode(componentId){
	if(document.getElementById('tree_span_'+componentId.replace('.','_'))){//该组件存在时
		$('#tree_span_'+componentId.replace('.','_')).trigger('click');
	}else{
		$("span[id^='tree_span_AWSUI_']:first").trigger('click');
	}
}
function treeExpand(id){
	if(id.indexOf('AWS_UI_Map_Root')==0){
		var treeItem = uicomponentTree.config.treeObj.find("[tbindex='"+id+"']");
		uicomponentTree.expandNode(treeItem);
	}
}
function openConfigView(node){
	if (node.type = 'node' && typeof node.pid !='undefined' &&node.iconCls!='actionsoftFormUIComponent_group') {
		var componentId = node.id.replace('_', '.');
		//需要动态拼凑URL，适应按钮上一个、下一个、树点击更换UI的操作
		var configurl = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_BO_DESIGN_DISPLAY_VIEW&boDefId=" + boDefId + "&mapId=" + frmMain.mapId.value + "&componentId=" + componentId;
		configurl += "&source=" + encodeURI(source) + "&prefix=" + prefix + "&suffix=" + suffix;
		try {
			$('#ui_config')[0].contentWindow.location.href = configurl;
		} catch (e) {
			$('#ui_config')[0].location.href = configurl;
		}
	} 
}
function loadChildNode(node){
	onUIComponentTreeBeforeLoad(node)
}
//动态改变ui component树参数的方法
function onUIComponentTreeBeforeLoad(node) {
	var nodeId = node.id.substring(15).replace('_','.');;
	uicomponentTree.setting.dataModel.params.requestType = 'node';
	uicomponentTree.setting.dataModel.params.param1 = node.name;
	uicomponentTree.setting.dataModel.params.pid = node.id;
	uicomponentTree.setting.dataModel.params.param2 = "";
	uicomponentTree.setting.dataModel.params.param3 = "";
	buildChildNode(node,uicomponentTree.setting)
}

function buildChildNode(treeNode,setting){
	if(treeNode.open != null && !uicomponentTree.exsitsChildren(treeNode.id)){
		var result = uicomponentTree.getData(setting.dataModel);
		uicomponentTree.buildChilren(result, treeNode);
	}
}