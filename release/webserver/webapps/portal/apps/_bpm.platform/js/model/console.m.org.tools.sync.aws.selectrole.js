/**
 * add by zhangmeng
 *
 * 2014-03-12
 */
var roleTree;
$(document).ready(function () {
	initTree();
	if (roleType == "") {
		$("#queryValue").css("width", "80%");
		$("#roleTypeSel").css("display", "inline-block");
		var selectOpt = {
			width: "15%"
		};
		$("#roleTypeSel").select2(selectOpt);
		$('#roleTypeSel').on('select2:select', function (evt) {
			var data = evt.params.data;
			queryForm();
		});
	} else {
		$("#roleTypeSel").hide();
		$("#queryValue").css("width", "99%");
	}
	$("#queryValue").buttonedit({
		onLiveSearch: function (e) {
			queryForm();
			return false;
		}
	});
});

//初始化树
function initTree() {
	awsui.ajax.request({
		url: "./w",
		method: "POST",
		data: {
			groupName: "",
			filter: "",
			mark: 1,
			isMultiple: isMultiple,
			roleType: roleType,
			sid: document.getElementsByName('sid')[0].value,
			cmd: "CONSOLE_M_ORG_ROLES_SELECT"
		},
		success: function (data) {
			data = eval(data);
			var setting = {
				checkbox: isMultiple,
				dblClickToExpand: true,
				event: {
					onCheck: getCheckValue,
					beforeExpand: beforeExpand,
					onClick: multlpleClick
				},
				dataModel: {
					data: data
				}
			};
			roleTree = awsui.tree.init($("#roleTree"), setting);
			//初始化参数 开始
			var ids = "";
			var names = "";
			if (parent.roleTarget) {
				ids = parent.document.getElementsByName(parent.roleTargetId)[0].value;
				names = parent.document.getElementsByName(parent.roleTarget)[0].value;
			} else {
				ids = parent.document.getElementsByName("roleId")[0]!=undefined ? parent.document.getElementsByName("roleId")[0].value : "";
				//names = parent.document.getElementsByName("roleName")[0].value;
			}
			if (ids != "" && ids != null) {
				expandPidNodes(names, data);
				//初始化值(多选)
				setTimeout(function () {
					if (isMultiple) {
						var idsarray = ids.split(",");
						for (var i = 0; i < idsarray.length; i++) {
							idsarray[i] = "Role_" + idsarray[i];
						}
						roleTree.setCheckNodes(idsarray, true);
						for (var i = 0; i < idsarray.length; i++) {
							var pids = new Array();
							roleTree.getParentIdsById(idsarray[i], pids);
							roleTree.setCheckNodes(pids, true);
						}
					} else {
						roleTree.selectNode("Role_" + ids, true);
					}
				}, 10)
			}
			//初始化参数 结束
		}
	});
};

//点击 单选
function mouseDown(treeNode) {
	if (treeNode.pid.indexOf('Role_Group_') == 0 || treeNode.roleId.length > 0 || (treeNode.iconFont && (treeNode.iconFont.code == "&#59048;") || treeNode.iconFont.code == "&#xec78;")) {
		var roleName = treeNode.groupName + "/" + treeNode.name;
		if (parent.roleTarget) {
			parent.document.getElementById(parent.roleTarget).value = roleName;
			parent.document.getElementsByName(parent.roleTargetId)[0].value = treeNode.id.substring(5);
		} else {
			parent.document.getElementById("roleName").value = roleName;
			parent.document.getElementsByName("roleId")[0].value = treeNode.id.substring(5);
		}
	}
}

//多选点击 展开节点
function getCheckValue(node, data) {
	if (!isMultiple) {
		return false;
	}
	if ($(node).get(0).checked) {
		var domnode = roleTree.getNodeDomById(data.id);
		roleTree.expandNode(domnode, true);
	}
}

function setMultipleValues() {
	var isClose = false;
	if (isMultiple) {
		var selectNodes = roleTree.getCheckedNodes();
		if (selectNodes.length > 0) {
			var names = "";
			var ids = new Array();
			for (var i = 0; i < selectNodes.length; i++) {
				var selectNode = selectNodes[i];
				if (selectNode.iconFont && (selectNode.iconFont.code == "&#xec78;" || selectNode.iconFont.code == "&#59048;")) {
					names += (selectNode.groupName + "/" + selectNode.name + ",");
					ids.push(selectNode.id.substring(5));
				}
			}
			if (names != "") {
				names = names.substring(0, names.length - 1);
			}
			if (parent.roleTarget) {
				parent.document.getElementById(parent.roleTarget).value = names;
				parent.document.getElementById(parent.roleTarget).title = names;
				parent.document.getElementsByName(parent.roleTargetId)[0].value = ids;
			} else {
				parent.document.getElementById("roleName").value = names;
				parent.document.getElementById("roleName").title = names;
				parent.document.getElementsByName("roleId")[0].value = ids;
			}
			isClose = true;
		}
	} else {
		var selectNode = roleTree.getSelectedNode();
		if (selectNode != null) {
			mouseDown(selectNode);
			isClose = true;
		}
	}
	if(isClose){
		if(parent.nodeHelper){
			parent.nodeHelper.refreshNode(parent.roleTargetId);
		}
	}
	return isClose;
}

//加载子节点
function beforeExpand(treeNode) {
	var roleTypeTmp = roleType;
	if(roleType == ""){
		roleTypeTmp= $("#roleTypeSel").val();
	}
	
	if (treeNode && treeNode.iconFont && treeNode.iconFont.code != "&#59048;") {
		var sid = document.getElementsByName('sid')[0].value;
		var id = treeNode.id;
		var dataModel = {
			url: "./jd?sid=" + sid,
			method: "POST",
			dataType: "json",
			params: {
				groupName: treeNode.name,
				mark: treeNode.id,
				roleType: roleTypeTmp,
				filter: "",
				cmd: 'CONSOLE_M_ORG_ROLES_SELECT'
			},
			callback: function (result) {
				//roleTree.buildChilren(result, treeNode);
			}
		};
		var childNode = roleTree.getData(dataModel);
		roleTree.buildChilren(eval(childNode), treeNode);
		roleTree.loadChildrenNode(dataModel, treeNode);
	}
}

function multlpleClick(treeNode) {
	if (isMultiple) {
		var check = $("#ckb_" + treeNode.id).get(0);
		check.checked = !check.checked;
		if (check.checked) {
			getCheckValue($(check), treeNode);
		}
		var nodeDom = roleTree.getNodeDomById(treeNode.id);
		var checkDom = $(nodeDom).children('input');
		var check = $(checkDom).is(":checked");
		var ck = $(checkDom);
		/**
		 *实现子节点选中父节点同时选中，子节点 取消父节点若有其他子节点被选中则不取消父节点
		 */
		//存在子项
		if (ck.attr("doc") == null) {
			//当启用checkbox并且checkInherit为true时，启用父级和子级选中状态的继承
			if (roleTree.setting.checkInherit) {
				//如果未打开则出发打开事件
				ck.parent().next().find("input[type=checkbox]").each(function () {
					this.checked = ck.is(":checked");
				});
			}
		} else {
			var type = ck.is(":checked");
			//如果存在其他子项选中，则不撤销父级选中状态
			var checked = ck.parent().parent().siblings().find("input[type=checkbox]:checked");
			if (checked.length > 0) {
				event.stopPropagation();
				return;
			}
			checkParent(ck.attr("value"), type);
		}
		
		//选中父级节点
		function checkParent(id, type) {
			var node = roleTree.getParentNodeById(id);
			if (node == null) {
				return;
			}
			if (!roleTree.setting.checkInherit) {
				return;
			}
			roleTree.config.treeObj.find("#ckb_" + node.id).prop("checked", type);
			if (node.pid != 0) {
				//递归 如果不是根目录继续选中
				checkParent(node.id, type);
			}
		}
		
		//阻止冒泡
		event.stopPropagation();
	}else{
		if(parent.openRoleWinCallback){
			parent.openRoleWinCallback(treeNode);
		}
	}
}

//查询
function queryForm() {
	var queryValue = $('#queryValue').val();
	var roleTypeTmp = roleType;
	if(roleType == ""){
		roleTypeTmp= $("#roleTypeSel").val();
	}
	awsui.ajax.request({
		url: "./w",
		method: "POST",
		data: {
			isMultiple: isMultiple,
			groupName: "",
			filter: jQuery.trim(queryValue),
			mark: 1,
			sid: document.getElementsByName('sid')[0].value,
			roleType: roleTypeTmp,
			cmd: "CONSOLE_M_ORG_ROLES_SELECT"
		},
		success: function (data) {
			var setting = {
				checkbox: isMultiple,
				dblClickToExpand: true,
				event: {
					onCheck: getCheckValue,
					beforeExpand: beforeExpand,
					onClick: multlpleClick
				},
				dataModel: {
					data: eval(data)
				}
			};
			$("#roleTree").html("");
			roleTree = awsui.tree.init($("#roleTree"), setting);
			var winHeight = $(window).height();
			$("#roleTree").css("height", winHeight - 50);
		}
	});
}

function expandPidNodes(names, data) {
	if (names == "" || data == null) {
		return false;
	}
	var nameas = names.split(",");
	var tempStr = "";
	for (var i in nameas) {
		var temp = nameas[i].split("/");
		var pname = temp[0];
		if (tempStr.indexOf(pname) == -1) {
			tempStr += pname + " ";
		}
	}
	var pNameArray = tempStr.replace(/ $/, "").split(" ");
	var pIdArray = new Array();
	for (var i in data) {
		for (var j in pNameArray) {
			if (data[i].name == pNameArray[j]) {
				pIdArray.push(data[i].id);
				break;
			}
		}
	}
	for (var i in pIdArray) {
		var pid = pIdArray[i];
		var domnode = roleTree.getNodeDomById(pid);
		roleTree.expandNode(domnode, true);
	}
}
