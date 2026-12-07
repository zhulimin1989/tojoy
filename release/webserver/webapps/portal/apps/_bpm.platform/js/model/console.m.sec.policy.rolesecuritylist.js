var tabs_ ;
$(document).ready(function(){
	//初始化树
	initTreesALayout();
	//初始化tab
	tabs_ = awsui.tabs.init($("#tabs"),{contentPanel:$("#awsui-tabs-content")});
	initSecurityView();
});
var awsTreeNode;
function initTreesALayout(){
	
	var setting = {
		dblClickToExpand:true,
		event:{
			onClick:clickNode,
			beforeExpand:loadData
		}
	};
	//laylout
	$(window).layout({
        head:{
            show:false  
        },
        bottom:{
            show:false
        },
        left:{
            target:"#role-left",
            title:"导航"
        },
        right:{
            target:"#role-right"
        },
        separater:{
            target :"#role-layout-separater"
        }
    });
    //RoleTree
    awsui.ajax.request({
	    type : "POST",
	    url : "./jd",
	    data : {
			sid :sessionId,
			cmd :'CONSOLE_M_ORG_TREE_JSON',
			requestType:'RoleRoot',
			param1:'0',
			param2:'',
			param3:''
		},
	    dataType:"text",
	    success : function(jsonData) {
		   	 setting.dataModel = {
				data : eval("("+jsonData+")")
			 };
			 awsTreeNode = awsui.tree.init($("#RoleTree"),setting);
	   }
	});
}

function initSecurityView(){
	var setting = {
		item:{
			title:"可访问的权限组",
			index:"AWS_NODE_RT_ID_Role"
		}
	};
	var html = $("<iframe name='AWS_NODE_RT_ID_Role' id='AWS_NODE_RT_ID_Role' index='AWS_NODE_RT_ID_Role' class='awsui-layout-iframe' frameborder=0 width=100% height=100% src=''></iframe>").appendTo(tabs_.tabContentPanel);
	tabs_.addTab(setting);
}
//点击加号图片加载子节点
function loadData(treeNode){
	
		if(treeNode.open != null && !awsTreeNode.exsitsChildren(treeNode.id)){
			var dataModel = {
			url : "./jd?sid=" + sessionId,
			method : "POST",
			dataType : "text",
			params : {
				cmd : 'CONSOLE_M_ORG_TREE_JSON',
				requestType:'RoleGroup',
				param1:treeNode.name,
				param2:'',
				param3:''
			}
		};
		var childNode = awsTreeNode.getData(dataModel);
		awsTreeNode.buildChilren(eval(childNode), treeNode);
    }
	
}

function clickNode(treeNode){
	if(treeNode.id.indexOf("AWS_NODE_RG_ID_") < 0){
		var paramId = treeNode.id.substring(15);
		treeNode.url = encodeURI("./w?sid=" + sessionId + "&cmd=CONSOLE_M_ORG_ROLESECURITY_LIST&roleId=" + paramId);
		changeTab(treeNode);
	}
}

function changeTab(treeNode){
	if(treeNode.id != 'AWS_NODE_RT_ID_Role'){
		tabs_.tabContainer.find(".current").attr("index", treeNode.index);
		tabs_.tabContainer.find(".current").text("角色:["+treeNode.name+"]-可访问的权限组");
		$(".awsui-layout-iframe:first").attr("src", treeNode.url);
		$(".awsui-layout-iframe:first").attr("id", treeNode.id);
		$(".awsui-layout-iframe:first").attr("index", treeNode.id);
		$(".awsui-layout-iframe:first").attr("name", treeNode.id);
	}
}
