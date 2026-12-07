var tree, roleTree;
$(function(){
	tree = createTree(true, datas);
	roleTree = createTree(false, roleDatas);
});

function saveOrgrole(){
		var appendACStr = "";
		var selectList = tree.getCheckedNodes();
		var org = [];
		for ( i = 0; i < selectList.length; i++) {
			node = selectList[i];
			if (node.type == 'company') {
				var objId = node.id;
				var orgType = 'c';
				org.push(objId + '|' + orgType);
				appendACStr = appendACStr + objId + '|' + orgType + ' ';
			} else if (node.type == 'department') {
				var objId = node.id;
				var orgType = 'd';
				org.push(objId + '|' + orgType);
				appendACStr = appendACStr + objId + '|' + orgType + ' ';
			}
		}

		if (appendACStr == '') {
			$.simpleAlert(aws_portal_请首先在目录树中勾选要授权的对象再点击此按钮, "info", 2000);
			return false;
		}

		var selectList = roleTree.getCheckedNodes();
		var roleIds = [];
		for (i = 0; i < selectList.length; i++) {
			node = selectList[i];
			var objId = node.id;
			roleIds.push(objId);
		}
		var roleList = roleIds.join(",");
		if (roleList == "") {
			$.simpleAlert(aws_portal_请选择角色岗位, "info");
			return false;
		}

		appendACStr = org.join(',') + ";" + roleList;
		awsui.ajax.request({
		    url : "./jd",
		    method : "POST",
		    async : false,
		    alert : false,
		    data : {
		    	sid : $("#sid").val(),
				"cmd" : "CONSOLE_COMMON_ASSIGN_ORGROLE_SAVE",
				"perm" : parent.$("input[name='groupId']").val(),
				"permStr" : appendACStr
			},
			ok : function(r) {
				awsui.ajax.alert(r, true, function(){
					parent.parent.AWS_Security_Group_Page_8.location.href = "./w?sid="+ frmMain.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_ROLESECURITY_OPEN&groupId=" + parent.$("input[name='groupId']").val();					
				});
			}
		});
}

function createTree(main, data) {
	var setting = {
			dblClickToExpand : true,
			checkbox : true,
			autoHeight : true,
			event : {
				checkChange : function(node, checked) {
					var tree = main ? window.tree : roleTree;
					if (node.id.indexOf('AWS_NODE_OC_ID_') == 0) {/*选择全单位*/
						var chs = tree.getNodeIdsByPid("AWS_TREE_ROOT");
						$.each(chs, function(i, cNode) {
							if (cNode.indexOf('AWS_NODE_OC_ID_') == -1) {
								tree.toggleNodeUI(cNode, checked);
								//隐藏该节点
							}
						});
					}
					if (node.type == 'Department') {
						var chs = tree.getNodeIdsByPid(node.id);
						$.each(chs, function(i, cNode) {
							if (tree.isChecked(cNode) == true) {//节点被选择了,则取消选择它
								tree.toggleCheck(cNode, false);
							}
							tree.toggleNodeUI(cNode, checked);
							//隐藏该节点
						});
					}
					return false;
				},
				beforeExpand : function(n) {
					loadNodes(n, main ? tree : roleTree);
				}
			},
			dataModel : {
				data : data
			}
		};

		var t = awsui.tree.init($("#" + (main ? "AWSAddressTreeDiv" : "ROLETree")), setting);
		return t;
}

function loadNodes(treeNode, tree) {
	if (treeNode.open === false && !tree.exsitsChildren(treeNode.id)) {
		var dataModel = {
			url : "./w?sid=" + $("input[name=sid]").val(),
			method : "POST",
			dataType : "text",
			params : {
				requestType : treeNode.type,
				param1: "RoleGroup" == treeNode.type ? treeNode.name : treeNode.id,
				param2: treeNode.id,
				resourceTableName : treeNode.resourceTableName,
				invoke : $("input[name=invoke]").val(),
				assignmentType : 3,
				cmd : "CONSOLE_COMMON_ACCESSCONTROL_TREELOADER_DATA_JSON"
			}
		};
		var childNode = tree.getData(dataModel);
		var nodes = eval(childNode);
		tree.buildChilren(nodes, treeNode);
	}
}

//选择单位
function selectCompany(form, mycmd) {
	form.cmd.value = "CONSOLE_COMMON_ASSIGN_ORGROLE_COMPANY_SELECT";
	form.target = "_self";
	form.submit();
	disableAll(form);
	return false;
}