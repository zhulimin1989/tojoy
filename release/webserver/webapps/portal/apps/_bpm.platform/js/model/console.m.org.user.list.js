var $grid;
$(document).ready(function(){
	initTreesALayout();
	
	//初始化toolbar
	initToolbar();
	
	buildGrid();
	
	$("#refresh").bind("click",function(){
		$grid.awsGrid("refreshDataAndView");
	});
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
		left:{
				target:"#left",
				title:"导航"
			},
		separater:{
			target :"#layout-separater"
		},
		right:{
			target:"#right"
		}
    });
    awsui.ajax.request({
	    type : "POST",
	    url : "./jd",
	    data : {
			sid :sessionId,
			cmd :'CONSOLE_M_ORG_TREE_JSON',
			requestType:"OrgRoot",
			param1:"0",
			param2:"",
			param3:""
		},
	    dataType:"text",
	    ok : function(jsonData) {
		   	 setting.dataModel = {
				data : eval("("+jsonData+")")
			 };
			 awsTreeNode = awsui.tree.init($("#OrgTree"),setting);
	    }
	});
}

function buildGrid() {
	var obj = {
		width: "99.8%",                    //宽度设为100%
		height: "94%",
		sortable: false,				  //禁止排序
		wrap : false, 					  //单元格内容超出后内容隐藏显示
		scrollModel: {horizontal:false},  //是否开启水平滚动
		numberCellWidth: 30,
		bottomVisible: false,
		topVisible:false
	};
	
	obj.colModel = [
		{
			title : "名称",
			width : 500,
			dataType : "string",
			dataIndx : "name"
		}, {
			title : "授权",
			width : 60,
			resizable:false,
			align : "center",
			dataType : "string",
			dataIndx : "operatecommand"
		}, {
			title : "扩展信息",
			width : 10,
			resizable:false,
			dataType : "string",
			dataIndx : "extendinfo",
			hidden:true
		}
	];
    
    $grid = $("#org_grid").awsGrid(obj);
    
}

//初始化toolbar
function initToolbar(){
	$("#grid_toolbar").append($("<div class='awsui-toolbar fixed' style='position:fixed;'><span type='button' class='button' id='refresh' style='margin-right:10px;'>刷新</span></div>"));
}

function loadData(treeNode){
	if(treeNode.open != null && !awsTreeNode.exsitsChildren(treeNode.id)){
		var parentNodeId = treeNode.id.substring(15);
		var dataModel;
		if(treeNode.type == 'Company'){
			var dataModel = {
				url : "./jd?sid=" + sessionId,
				method : "POST",
				dataType : "text",
				params : {
					cmd : 'CONSOLE_M_ORG_TREE_JSON',
					requestType:'Company',
					param1:parentNodeId,
					param2:'isSetSecurity',
					param3:treeNode.id
				}
			};
		}
		if(treeNode.type == 'Department'){
			var dataModel = {
				url : "./jd?sid=" + sessionId,
				method : "POST",
				dataType : "text",
				params : {
					cmd : 'CONSOLE_M_ORG_TREE_JSON',
					requestType:'Department',
					param1:parentNodeId,
					param2:'isSetSecurity',
					param3:treeNode.id
				}
			};
		}
		var childNode = awsTreeNode.getData(dataModel);
		awsTreeNode.buildChilren(eval(childNode), treeNode);
	}
}
//点击加号图片加载节点
function clickNode(treeNode){
	var nodeType = treeNode.type;
	var nodeId = treeNode.id;
	var paramId = nodeId.substring(15);
	if (nodeType == "Department") {
		if (treeNode.isMaster) {
				//动态获取dataModel
				var dataM = $grid.awsGrid("option", "dataModel");
				awsui.ajax.request({
				    type : "POST",
				    url : "./jd",
				    data : {
						sid : sessionId,
						cmd : "CONSOLE_M_ORG_USERLIST_DATA_JSON",
						companyId : treeNode.companyId,
						departmentId : paramId
					},
				    dataType:"json",
				    ok : function(r) {
							dataM.data= r.data.data;
							$grid.awsGrid("refreshDataAndView");
				    }
				});
				// 设置grid的title
				awsui.ajax.request({
				    type : "POST",
				    url : "./jd",
				    data : {
						sid : sessionId,
						cmd : "CONSOLE_M_ORG_GET_DEPARTMENT_FULLNAME_NAV",
						companyId : treeNode.companyId,
						departmentId : paramId
					},
				    dataType:"json",
				    ok : function(r) {
						$("#title").html(r.msg);
				    }
				});
		}
	}
}

function openDirectory(form, departmentId, companyId, parentId) {

	var dataM = $grid.awsGrid("option", "dataModel");
	awsui.ajax.request({
	    type : "POST",
	    url : "./jd",
	    data : {
			sid : sessionId,
			cmd : "CONSOLE_M_ORG_USERLIST_DATA_JSON",
			companyId : companyId,
			departmentId : departmentId
		},
	    dataType:"json",
	    ok : function(r) {
	    	dataM.data= r.data.data;
			$grid.awsGrid("refreshDataAndView");
	    }
	});
	// 设置grid的title
	awsui.ajax.request({
	    type : "POST",
	    url : "./jd",
	    data : {
			sid : sessionId,
			cmd : "CONSOLE_M_ORG_GET_DEPARTMENT_FULLNAME_NAV",
			companyId : companyId,
			departmentId : departmentId
		},
	    dataType:"json",
	    ok : function(r) {
			$("#title").html(r.msg);
	    }
	});
}

function openWindow(title,width,height){
	$("#dialog-normal").attr("title",title);
	$("#dialog-normal").dialog();
}

function setUserSecurity(form, companyId, departmentId, userId, userName, mycmd) {
	openWindow("用户[" + userName + "]直接授权到权限组", 700, 400);
	form.cmd.value = mycmd;
	form.companyId.value = companyId;
	form.departmentId.value = departmentId;
	form.userId.value = userId;
	form.target = "AWS_ORG_Operate_DlgPage";
	form.submit();
	return false;
}

