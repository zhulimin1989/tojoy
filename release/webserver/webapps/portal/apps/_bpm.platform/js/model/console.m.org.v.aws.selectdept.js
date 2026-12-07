/*
 * 平台部门
 */

var vDepartTree;
var filter = '';
$(document).ready(function() {
	var h = $(window).height();
	$('body').css({
		height : h + "px"
	});
	initTree();
});
function initTree() {

	var setting = {
		dblClickToExpand : true,
		event : {
			beforeExpand : mouseUp
		},
		dataModel : {
			data : depts
		}
	};
	vDepartTree = awsui.tree.init($("#deptSelect"), setting);
}

function mouseUp(treeNode) {
	if (!vDepartTree.existsChildren(treeNode.id)) {
		var sid = document.getElementsByName('sid')[0].value;
		var dataModel = {
			url : "./w?sid=" + sid,
			method : "POST",
			dataType : "text",
			params : {
				deptId : treeNode.id.substring(15),
				filter : filter,
				cmd : 'CONSOLE_M_ORG_VDEPT_SELECT'
			}
		};
		var childNode = vDepartTree.getData(dataModel);
		vDepartTree.buildChilren(eval(childNode), treeNode);
	}
}

function queryForm() {
	var queryValue = $('#queryValue').val();
	awsui.ajax.request({
		url : "./w",
		method : "POST",
		data : {
			filter : queryValue,
			sid : document.getElementsByName('sid')[0].value,
			cmd : "CONSOLE_M_ORG_VDEPT_SELECT"
		},
		success : function(data) {
			var setting = {
				dblClickToExpand : true,
				event : {
					beforeExpand : mouseUp
				},
				dataModel : {
					data : eval(data)
				}
			};
			$("#deptSelect").html("");
			vDepartTree = awsui.tree.init($("#deptSelect"), setting);
		}
	});
}

