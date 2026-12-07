var selectnode;
var tree;
$(function(){
	$("#buttonedit").buttonedit({
		iconCls : "forms-icon search",
		onClick : function() {
			securitySearch(frmMain, 'CONSOLE_BYOD_MDM_ORGANIZATION');
		}
	});
	var setting= {
		dblClickToExpand:true,
		checkbox:false,
		autoHeight:true,
		event:{
			onClick:selectNode,
			checkChange:function(node,checked){
				if(node.id.indexOf('AWS_NODE_OC_ID_')==0){/*选择全单位*/
					var chs=tree.getNodeIdsByPid("AWS_TREE_ROOT");
					$.each(chs, function(i,cNode){
						if(cNode.indexOf('AWS_NODE_OC_ID_') == -1){							
							tree.toggleNodeUI(cNode, checked);//隐藏该节点
						}
					});
				}
				if(node.type=='Department') {
					var chs=tree.getNodeIdsByPid(node.id);
					$.each(chs, function(i,cNode){	
						if(tree.isChecked(cNode) == true){//节点被选择了,则取消选择它
							tree.toggleCheck(cNode,false);
						}
						tree.toggleNodeUI(cNode,checked);//隐藏该节点						
					});
				}
			
				return false;
			},
			beforeExpand:loadNodes
		},
 		dataModel: {
 			data: datas
 		}
 };
	tree=awsui.tree.init($("#AWSAddressTreeDiv"),setting);
});
function selectNode(node){
	selectnode=node;
}
function loadNodes(treeNode){
	if(treeNode.open ===false && !tree.exsitsChildren(treeNode.id)){
		var dataModel = {
			url: "./w?sid=" + $("input[name=sid]").val(),
			method: "POST",
			dataType: "text",
			params: {
				requestType: treeNode.type,
				param1 : "RoleGroup" == treeNode.type ? treeNode.param1 : treeNode.id,
				resourceTableName:treeNode.resourceTableName,
				invoke:$("input[name=invoke]").val(),
				assignmentType : 1,
				cmd: "CONSOLE_COMMON_ACCESSCONTROL_TREELOADER_DATA_JSON"
			}
		};
		var childNode = tree.getData(dataModel);
		var nodes=eval(childNode);
		tree.buildChilren(nodes, treeNode);
    }
}

//选择授权方式
function selectSecurityType(form,mycmd){
	form.cmd.value=mycmd;
	form.target="_self";
	form.submit();
	disableAll(form);
	return false; 	
 }
 /**
  * 信息模糊检索
  * @param {} form
  * @param {} mycmd
  * @return {Boolean}
  */
 function securitySearch(form,mycmd){
 	var search=form.search.value;
 	form.cmd.value=mycmd;
 	form.target="_self";
 	form.submit();
 	disableAll(form);
	return false; 	
 }
 function changeType(form,mycmd){
	form.cmd.value=mycmd;
	form.target="_self";
 	form.submit();
 	disableAll(form);
 	return false; 	
 }
  
//选择单位
function selectCompany(form,mycmd){
	form.cmd.value=mycmd;
	form.target="_self";
	form.submit();
	disableAll(form);
	return false; 	
 } 
 
 
