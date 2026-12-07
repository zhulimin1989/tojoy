var tree;
var datas;
$(function() {
	$(window).resize(function() {
			$("#AWSAddressTreeDiv").height($(window).height()-45);
	      });
	$(window).trigger('resize');
	$("#buttonedit").buttonedit({
		iconCls : "forms-icon search",
		onClick : function() {
			securitySearch(frmMain, 'CLIENT_UI_AC_ADDRESSBOOK_PAGE');
		}
	});
    var tObj =document.getElementById("buttonedit");
    var sPos = $("#buttonedit").val().length;
    setCaretPosition(tObj, sPos);
    $("#buttonedit").keydown(function(event){
        if(event.keyCode == 13){
        	event.preventDefault();
            securitySearch(frmMain, 'CLIENT_UI_AC_ADDRESSBOOK_PAGE');
            return false;
		}
    });
	if(roleDisplay){
		$("#secondGroup").show();
	}
	if (assignmentType == 0) {
		$("#secondGroup").removeClass("active");
		$("#fisrtGroup").addClass("active");
	}
	if (assignmentType == 1) {
		$("#fisrtGroup").removeClass("active");
		$("#secondGroup").addClass("active");
	}
	$(".group").find(".groupStyle").bind("click", function() {
		var groupStyleValue = $(this).attr("value");
		$("input[name='orgType']").val(groupStyleValue);
		selectSecurityType1(frmMain, 'CLIENT_UI_AC_ADDRESSBOOK_PAGE');
	});
	var setting = {
		dblClickToExpand : true,
		checkbox : true,
		autoHeight : true,
		event : {
			checkChange : function(node, checked) {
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
			beforeExpand : loadNodes
		},
		dataModel : {
			data : datas
		}
	};
	tree = awsui.tree.init($("#AWSAddressTreeDiv"), setting);
});

function setCaretPosition(tObj, sPos){
    if(tObj.setSelectionRange){
            tObj.setSelectionRange(sPos, sPos);
            tObj.focus();
    }else if(tObj.createTextRange){
        var rng = tObj.createTextRange();
        rng.move('character', sPos);
        rng.select();
    }
}
function loadNodes(treeNode) {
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
				assignmentType : 1,
				cmd : "CONSOLE_COMMON_ACCESSCONTROL_TREELOADER_DATA_JSON"
			}
		};
		var childNode = tree.getData(dataModel);
		var nodes = eval(childNode);
		tree.buildChilren(nodes, treeNode);
	}
}

//选择授权方式
function selectSecurityType1(form, mycmd) {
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
	var search = form.search.value;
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

function getSelectedNode() {
	var selectList = tree.getCheckedNodes();
	var appendACStr = "";
	for ( i = 0; i < selectList.length; i++) {
		node = selectList[i];
		if (node.type == 'Company') {
			var objId = node.id.substring(15);
			var orgType =  'company';
			appendACStr = appendACStr + objId + '|' + orgType + "|" + node.returnname + ';';
		} else if (node.type == 'Department') {
			var objId = node.id.substring(15);
			var orgType =  'department';
			appendACStr = appendACStr + objId + '|' + orgType + "|" + node.returnname + ';';
		} else if (node.type == 'user') {
			//var objId =  node.id.substring(15);
			var objId = node.uid;
			var orgType = 'user';
			appendACStr = appendACStr + objId + '|' + orgType + "|" + node.returnname + ';';
		} else if (node.type == 'Role') {
			var objId = node.id;
			var orgType = 'role';
			appendACStr = appendACStr + objId + '|' + orgType + "|" + node.returnname + ';';
		}
	}
	if (appendACStr == '') {
		$.simpleAlert("请选择节点", "info", 2000);
		return false;
	}
	 appendACStr=appendACStr.substr(0,appendACStr.length-1);
	return appendACStr;
}