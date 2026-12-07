var tree;

$(document).ready(function(){
	//初始化toolbar
	initToolBar();
	//授权
	$("#btnSave").click(function() {
		execMyCommand(document.frmMain, 'CONSOLE_M_SEC_GROUP_BPAORG_SAVE');
	});
	//刷新
	$("#btnRefresh").click(function() {
		execMyCommand(document.frmMain, 'CONSOLE_M_SEC_GROUP_BPAORG_OPEN');
	});
	//全部选中
	$("#btnSelectAll").click(function() {
		selectList(document.frmMain, 'checked');
	});
	//全部不选
	$("#btnSelectNone").click(function() {
		selectList(document.frmMain, '');
	});
	
	var selectedDatas = $("input[name=selectedDatas]").val();
	//resizeTreePanel();
	var setting = {//可选中
		/*dblClickToExpand : true,*/
		checkbox : true,
		/*checkInherit:true,*/
		autoHeight : true,
		event : {
			checkChange : function(node, checked) {
				if (node.id.indexOf('AWS_NODE_RT_ID_Org') == 0) {/*选择全单位*/
					var chs = tree.getChildrenByPid(node.id);
					$.each(chs, function(i, cNode) {
						if (tree.isChecked(cNode) == true) {//节点被选择了,则取消选择它
							tree.toggleCheck(cNode, false);
						}
						tree.toggleNodeUI(cNode, checked);
						//隐藏该节点
					});
				}
				if (node.id.indexOf('AWS_NODE_RT_ID_Role') == 0) {/*选择岗位角色*/
					var chs = tree.getChildrenByPid(node.id);
					$.each(chs, function(i, cNode) {
						if (tree.isChecked(cNode) == true) {//节点被选择了,则取消选择它
							tree.toggleCheck(cNode, false);
						}
						tree.toggleNodeUI(cNode, checked);
						//隐藏该节点
					});
				}
				
				if (node.type == 'Company') {
					var chs = tree.getChildrenByPid(node.id);
					$.each(chs, function(i, cNode) {
						if (tree.isChecked(cNode) == true) {//节点被选择了,则取消选择它
							tree.toggleCheck(cNode, false);
						}
						tree.toggleNodeUI(cNode, checked);
						//隐藏该节点
					});
				}
				if (node.type == 'Department') {
					var chs = tree.getChildrenByPid(node.id);
					$.each(chs, function(i, cNode) {
						if (tree.isChecked(cNode) == true) {//节点被选择了,则取消选择它
							tree.toggleCheck(cNode, false);
						}
						tree.toggleNodeUI(cNode, checked);
						//隐藏该节点
					});
				}
				if (node.type == 'RoleGroup') {
					var chs = tree.getChildrenByPid(node.id);
					$.each(chs, function(i, cNode) {
						if (tree.isChecked(cNode) == true) {//节点被选择了,则取消选择它
							tree.toggleCheck(cNode, false);
						}
						tree.toggleNodeUI(cNode, checked);
					});
				}
				return false;
			},
			beforeExpand : loadData,
			afterExpand:function(node){
				if (!isSuperMaster) {
					$("input[type=checkbox]").addClass("disable").attr("disabled", "disabled");
				}
				//判断该节点是否被授权
				/*var chs = tree.getChildrenByPid(node.id);
				$.each(chs, function(i, cNode) {
					if (selectedDatas.indexOf(cNode.id)>-1){
						tree.toggleCheck(cNode, true);
					}
					//console.log(chs.id);
				});*/
			},
			afterLoad: function () {//tree加载完成后执行
				if (!isSuperMaster) {
					$("input[type=checkbox]").addClass("disable").attr("disabled", "disabled");
				}
			}
		},
		dataModel:{
			data:array
		}
	};
	tree = awsui.tree.init($("#orgtree"), setting);
	
	$("#orgtree").css("overflow","hidden");
	
	
	
	
	
	
	
});
function initToolBar() {
	if (isSuperMaster) {
		$('#btnSave').attr("style", "display:");
	}
}

function execMyCommand(form, mycmd) {
	form.cmd.value = mycmd;
	if (mycmd == 'CONSOLE_M_SEC_GROUP_BPAORG_SAVE') {
		form.securityList.value = selectChecked(form);
		awsui.ajax.request({
			type : "POST",
			url : "./jd",
			data : {
				sid : frmMain.sid.value,
				cmd : mycmd,
				securityList : form.securityList.value,
				groupId : form.groupId.value
			},
			alert : false,
			dataType : "json",
			success : function(r) {
				if (r.result == "ok") {
					$.simpleAlert(r.msg, r.result, 2000);
				} else {
					$.simpleAlert(r.msg, "info", 2000, {
						callback : function() {
							location.href = encodeURI("./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_MOBILEAPP_OPEN&groupId=" + form.groupId.value);
						}
					});
				}
			}
		});
	} else {
		$.simpleAlert('已刷新', "info", 1000, {
			model : true,
			callback : function() {
//				form.target = "_self";
//				form.submit();
//				disableAll(form);
			}
		});
	}
}

function selectChecked(form) {
	var x = "";
	for (var i = 0; i < form.elements.length; i++) {
		if ((true == form.elements[i].checked) && (form.elements[i].type == 'checkbox')) {
			x = (x + " " + form.elements[i].value);
		}
	}
	return x;
}

function selectList(form, checkflag) {
	for (var i = 0; i < form.elements.length; i++) {
		if (!form.elements[i].disabled)
			form.elements[i].checked = checkflag;
	}
}

function loadData(treeNode){
	if(treeNode.open != null && !tree.exsitsChildren(treeNode.id)){
		var parentNodeId = treeNode.id.substring(15);
		var param1 = treeNode.param1;
		var dataModel;
		if(treeNode.type == 'Company'){
			var dataModel = {
				url : "./jd?sid=" + sid,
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
				url : "./jd?sid=" + sid,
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
		if(treeNode.type == 'RoleGroup'){
			var dataModel = {
				url : "./jd?sid=" + sid,
				method : "POST",
				dataType : "text",
				params : {
					cmd : 'CONSOLE_M_ORG_TREE_JSON',
					requestType:'RoleGroup',
					param1:param1,
					param2:'isSetSecurity',
					param3:treeNode.id
				}
			};
		}
		var childNode = tree.getData(dataModel);
		tree.buildChilren(eval(childNode), treeNode);
	}
}
function resizeTreePanel(){
	$(window).resize(function() {
		var winHeight = $(window).height();
		$("#orgtreepanel").height(winHeight-62);
		$("#orgpanel").height(winHeight-58);
	});
	$(window).trigger('resize');
}