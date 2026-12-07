/*
 * 流程创建时绑定表单
 */

var tree;
var filter = '';
var groupName = '';
function getParam(type, g, f, pid) {
	if (g == undefined) {
		g = groupName;
	}
	if (f == undefined) {
		f = filter;
	}
	var t = "root";
	if (pid == undefined) {
		pid = 'root';
	}
	if (type) {
		t = type;
	}
	var param = {
		sid : parent.jQuery("#sid").val(),
		appId : jQuery("#appId").val(),
		cmd : "CONSOLE_M_PROCESS_USERTASK_ACTIVEAPP_SELECTFORM_DATA_JSON",
		type : t,
		categoryName : g,
		pid : pid,
		filter : f,
		from: $("#from").val(),
		processDefId : parent.parent.$("#processDefId").val()
	};
	return param;
}


jQuery(document).ready(function() {
	$("#formSelect").css("height", $(window).height()-40);
	initTree();
	// 实时查询
    $("#queryValue").buttonedit({
        onLiveSearch: function(e) {
            queryForm();
            return false;
        }
    });
});

function initTree() {
	jQuery.ajax({
		type : "POST",
		dataType : "JSON",
		async : false,
		url : "./w",
		data : getParam(),
		success : function(datas) {
			var setting = {
				event : {
					beforeExpand : loadData,
					//onClick : onTreeclick,
					onDblClick : onTreeDblClick
				},
				sort : false,
				dblClickToExpand : false,
				showTitle : true,
				dataModel : {
					data : datas
				}
			};
			tree = awsui.tree.init($("#formSelect"), setting);
		}
	});
}

function loadData(treeNode) {
	//如果是父节点并且存在子节点执行加载
	if (treeNode.open != null && !tree.exsitsChildren(treeNode.id) && (treeNode.id != 'root')) {
		var gn = groupName;
		if (treeNode.id.indexOf('Group') > -1) {
			gn = treeNode.name;
		}
		var dataModel = {
			url : "./w",
			params : getParam('getChildren', gn, filter, treeNode.id),
			method : "POST",
			dataType : "JSON"
		};
		var data = tree.getData(dataModel);
		tree.buildChilren(data, treeNode);
	}
}

// 展开根下节点
function treeExpand() {
	var currentnode = tree.getRootNode();
	id = currentnode[0].id;
	var treeItem = tree.treeObj.find("[tbindex='" + id + "']");
	tree.expandNode(treeItem);
}

function onTreeDblClick(treeNode) {
	if (treeNode) {
		var processDefId = parent.jQuery('#processDefId').attr('value');
		var elementId = parent.jQuery('#elementId').attr('value');
		parent.selectFrom(processDefId, elementId);
	} else {
		return false;
	}
}

function queryForm() {
	var queryValue = $('#queryValue').val();
	queryValue=queryValue.trim();
	$.ajax({
		url : "./w",
		method : "POST",
		data : {
			sid : jQuery("#sid").val(),
			appId : jQuery("#appId").val(),
			cmd : "CONSOLE_M_PROCESS_USERTASK_ACTIVEAPP_SELECTFORM_DATA_JSON",
			type : "",
			categoryName : "",
			pid : "root",
			filter : queryValue
		},
		success : function(data) {
			var setting = {
				dblClickToExpand : true,
				event : {
					beforeExpand : loadData,
					onClick : onTreeDblClick
				},
				dataModel : {
					data : eval(data)
				}
			};
			$("#formSelect").html("");
			tree = awsui.tree.init($("#formSelect"), setting);
		},
		failure : function() {
			$.simpleAlert(初始化失败, "error", 2000);
		}
	});

	return false;
	// SelectForms.getFormsTree().getLoader().baseParams.filter = queryValue;
	// SelectForms.getFormsTree().getLoader().baseParams.groupName = '';
	// SelectForms.getFormsTree().getRootNode().reload();
}

String.prototype.trim=function(){
	return this.replace(/(^\s*)|(\s*$)/g, "");
};
