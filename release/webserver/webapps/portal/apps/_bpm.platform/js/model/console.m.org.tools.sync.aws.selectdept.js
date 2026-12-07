/*
* 平台部门
*/
function $$(id){
	return document.getElementById(id) ? document.getElementById(id) : document.getElementsByNames(id)[0] ;
}
var departTree;
var filter='';
$(document).ready(function() {
			initTree();
		})
function initTree() {
	var  h= $(window).height();
			$('body').css({
						height : h + "px"
					});
	var setting = {
		dblClickToExpand : true,
		event : {
			beforeExpand : mouseUp
		},
		dataModel : {
			data :depts
		}
	}
	departTree = awsui.tree.init($("#deptSelect"), setting);
}
function mouseUp(treeNode) {
	if (!departTree.existsChildren(treeNode.id)) {
		var sid = document.getElementsByName('sid')[0].value;
		var dataModel = {
			url : "./w?sid=" +sid,
			method : "POST",
			dataType : "text",
			params : {
				deptId : treeNode.id.substring(15),
				filter : filter,
				cmd : 'CONSOLE_M_ORG_DEPARTMENT_SELECT'
			}
		}
		var childNode = departTree.getData(dataModel);
		departTree.buildChilren(eval(childNode), treeNode);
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
					cmd : "CONSOLE_M_ORG_ROLES_SELECT"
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
					}
					$("#deptSelect").html("");
					departTree= awsui.tree.init($("#deptSelect"), setting);
				}
			})
}
