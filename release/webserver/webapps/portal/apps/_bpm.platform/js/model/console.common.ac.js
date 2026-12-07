var tree, roleTree;
$(function() {
	$("#buttonedit").buttonedit({
		iconCls : "forms-icon search",
		onClick : function() {
			securitySearch(frmMain, 'CONSOLE_COMMON_AC_SEARCH');
		}
	});
	$("#buttonedit").keydown(function(e){
		var code = e.keyCode ? e.keyCode : e.which;
		if(code == 13){
			securitySearch(frmMain, 'CONSOLE_COMMON_AC_SEARCH');
		}
	});
	$("#buttonedit").focus().val($("#buttonedit").val());
	$("[name=acTypeNameOpt]").on("ifClicked", function () {
		frmMain.accessMode.value = $(this).val();
		changeType(frmMain, 'CONSOLE_COMMON_ACCESSCONTROL_CHANGE_TYPE_PAGE');
		return false;
	});
	$("div[value=" + assignmentType + "][class='groupStyle']").addClass("active");
	if (assignmentType == 0) {
		$("#fisrtGroup").addClass("active");
	}
	checkGroup();
	$(".group").find(".groupStyle").bind("click", function() {
		var groupStyle = $(this);
		var groupStyleValue = groupStyle.attr("value");
		groupStyle.addClass('active').siblings().removeClass('active');
		$("input[name='orgType']").val(groupStyleValue);
		selectSecurityType(frmMain, 'CONSOLE_COMMON_ACCESSCONTROL_COMPANY_OPEN');
	});

	if (($("#securityType").height() + $("#securityList").height() + $("#securityOpt").height()) < $(window).height()) {
		var treeHeight = $(window).height() - ($("#securityType").height() + $("#securityList").height() + $("#securityOpt").height()) - 30;
		treeHeight = treeHeight < 140 ? 140 : treeHeight;
		$("#AWSAddressTreeDiv").height(treeHeight);
		$("#AWSAddressTreeDiv").width($(window).width() - 120);
	}
	
	tree = createTree(true, datas);
	if (assignmentType == 3) {
		roleTree = createTree(false, roleDatas);
		$("#ROLETree").height($("#AWSAddressTreeDiv").height());
	}
	
	var resourceId = $("input[name=resourceId]").val();
	if(resourceId=="sms_id"){
		$("#acTypetd").css("width","170px");
		$("#acTypetd").after($("<p>/每月</p>"));
	}
});

function createTree(main, data) {
	var setting = {
			dblClickToExpand : true,
			checkbox : true,
			autoHeight : true,
			showTitle : true,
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
							if (tree.isChecked(cNode) == false) {//节点被选择了,则取消选择它
								tree.toggleNodeUI(cNode, checked);
							}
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

function checkGroup(){ //角色和团队，隐藏选择单位
	if($("div.active").attr("value") != 0 && $("div.active").attr("value") != 3 && $("select[name='select_company']").parent().parent().css("display") != "none"){
		$("select[name='select_company']").parent().parent().hide();
		$("input[name='orgType']").val($(".active").attr("value"));
	} else if(($("div.active").attr("value") == 0 || $("div.active").attr("value") == 3) && $("select[name='select_company']").parent().parent().css("display") == "none"){
		$("#select_company").parent().parent().show();
	}
}
function loadNodes(treeNode, tree) {
	if (treeNode.open === false && !tree.exsitsChildren(treeNode.id)) {
		var dataModel = {
			url : "./w?sid=" + $("input[name=sid]").val(),
			method : "POST",
			dataType : "text",
			params : {
				requestType : treeNode.type,
				param1 : "RoleGroup" == treeNode.type ? treeNode.param1 : treeNode.id,
				resourceTableName : treeNode.resourceTableName,
				invoke : $("input[name=invoke]").val(),
				assignmentType : assignmentType,
				cmd : "CONSOLE_COMMON_ACCESSCONTROL_TREELOADER_DATA_JSON"
			}
		};
		var childNode = tree.getData(dataModel);
		var nodes = eval(childNode);
		tree.buildChilren(nodes, treeNode);
	}
}

//选择授权方式
function selectSecurityType(form, mycmd) {
	form.cmd.value = mycmd;
	form.target = "_self";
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
function securitySearch(form, mycmd) {
	form.cmd.value = mycmd;
	form.target = "_self";
	form.submit();
	disableAll(form);
	return false;
}

function changeType(form, mycmd) {
	form.cmd.value = mycmd;
	form.target = "_self";
	form.submit();
	disableAll(form);
	return false;
}

//选择单位
function selectCompany(form, mycmd) {
	form.cmd.value = mycmd;
	form.target = "_self";
	form.submit();
	disableAll(form);
	return false;
}

//删除指定的AC
function removeAC(form, myCmd, acId) {
	var options = {
		title : 提示,
		content : 确认要移走这个权限吗,
		model : true,
		onConfirm : function() {
			form.cmd.value = myCmd;
			form.id.value = acId;
			form.target = "_self";
			form.submit();
			disableAll(form);
		}
	};
	$.confirm(options);
}

//保存授权
function saveAC(form, mycmd) {
	if (form == null) {
		form = $("form[name=frmMain]")[0];
		mycmd = "CONSOLE_COMMON_ACCESSCONTROL_CREATE";
	}
	var appendACStr = "";
	//格式为 id|{company|department|user|role|team}
	//在树上勾选的对象
	var selectList = tree.getCheckedNodes();
	for ( i = 0; i < selectList.length; i++) {
		node = selectList[i];
		if (node.type == 'Company') {
			var objId = node.id.substring(15);
			var orgType = 'company';
			appendACStr = appendACStr + objId + '|' + orgType + ' ';
		} else if (node.type == 'Department') {
			var objId = node.id.substring(15);
			var orgType = 'department';
			appendACStr = appendACStr + objId + '|' + orgType + ' ';
		} else if (node.type == 'user') {
			var objId = node.uid;
			var orgType = 'user';
			appendACStr = appendACStr + objId + '|' + orgType + ' ';
		} else if (node.type == 'Team') {
			var objId = node.id.substring(15);
			var orgType = 'team';
			appendACStr = appendACStr + objId + '|' + orgType + ' ';
		} else if (node.type == 'Role') {
			var objId = node.id.substring(15);
			var orgType = 'role';
			appendACStr = appendACStr + objId + '|' + orgType + ' ';
		}
	}

	if (appendACStr == '') {
		$.simpleAlert(aws_portal_请首先在目录树中勾选要授权的对象再点击此按钮, "info", 2000);
		return false;
	}

	if (assignmentType == 3) {
		var selectList = roleTree.getCheckedNodes();
		var roleIds = [];
		for (i = 0; i < selectList.length; i++) {
			node = selectList[i];
			var objId = node.id.substring(15);
			roleIds.push(objId);
		}
		var roleList = roleIds.join(",");
		if (roleList == "") {
			$.simpleAlert(aws_portal_请选择角色, "info");
			return false;
		}
		
		appendACStr += ";" + roleList;
	}
	
	form.cmd.value = mycmd;
	form.acOrgId.value = appendACStr;
	form.target = "_self";
	form.submit();
	disableAll(form);

	return false;
}