/**
 * @author zhangmeng 2013-12-11 组织模型
 */
var orgTree;
var orgTab;
var orgGrid;
var dragNode;
$(document).ready(function () {
	$(window).layout({
		head: {
			show: false
		},
		bottom: {
			show: false
		},
		left: {
			target: "#org_left",
			closable: false
		},
		right: {
			target: "#org_right"
		},
		separater: {
			width: 0,
			target: "#simple-layout-separater"
		}
	});
	versionManager.init();
	orgTab = awsui.tabs.init($("#awsui-tabs"), {
		contentPanel: $("#awsui-tabs-content"),
		focusShowAfter: function (tab) {
			if (tab.index == "OrgList") {
				try {
					var center = $("#OrgListZone").contents().find("#center");
					if (center.width() == 0 || center.height() == 0) { // 如果grid所在div显示不全，那么重新刷新页面
						document.getElementById('OrgListZone').contentWindow.location.reload(true);
					}
				} catch (e) {
				}
			}
		}
	});
	$("#org_tree_div").height($("#org_left").height() - $("#left").height() - ($("#org_version_div").is(":visible") ? $("#org_version_div").outerHeight() : 0) - 2);
	initOrgTree();
	initOrgTab();
	// 初始化组织模型gird
	$("#awsui-tabs").find(".awsui-tabs-items").click(function () {
		var index = $(this).attr("index");
		if (index == 'OrgDataViewZone') {
			var treeNode = orgTree.getSelectedNode();
			initOrgDataViewZone(treeNode);
		}
	});
	$(window).keypress(function (event) {
		var key;
		if (window.event) {
			key = event.keyCode;
		} else if (event.which) {
			key = event.which;
		}
		if (key && key == 13) {
			return false;
		}
	});
	//初始化搜索框
	$("#buttoneditLiveSearch").buttonedit({
		onLiveSearch: function (e) {
			initOrgGridKeyPress(e);
		}
	});
	if (isHigh3PAuditor) {
		$("#buttoneditLiveSearch").attr("disabled", "disabled");
	}
});

// 组织结构图tab
function initOrgDataViewZone(treeNode) {
	if (treeNode != null) {
		var nodeType = treeNode.type;
		if (nodeType == "Company" || nodeType == "Department" || nodeType == "VC" || nodeType == "VD") {
			OrgDataViewZone.location = encodeURI("./w?sid=" + sessionId + "&cmd=CONSOLE_M_ORG_DATA_VIEW_PORTAL&rootNodeType=" + nodeType + "&id=" + treeNode.id.substring(15));
		} else {
			OrgDataViewZone.location = encodeURI("./w?sid=" + sessionId + "&cmd=CONSOLE_M_ORG_DATA_VIEW_PORTAL&rootNodeType=&id=");
		}
	} else {
		OrgDataViewZone.location = encodeURI("./w?sid=" + sessionId + "&cmd=CONSOLE_M_ORG_DATA_VIEW_PORTAL&rootNodeType=department&id=" + departmentId);
	}
}

// 初始化组织结构tab
function initOrgTab() {
	var setting = {
		item: {
			title: 列表,
			index: "OrgList"
		},
		close: false
	};
	var sid = document.getElementsByName("sid")[0].value;
	var url = "./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_COMPANY_LIST";
	$("#OrgListZone").attr("src", url);
	orgTab.addTab(setting);
	if (!isHigh3PAuditor) {
		var setting = {
			item: {
				title: 组织结构图,
				index: "OrgDataViewZone"
			},
			close: false
		};
		orgTab.addTab(setting);
	}
	orgTab.focusTab("OrgList");
}

// 动态创建组织结构tab
function createOrgTab(title, index, url, frameName) {
	var setting = {
		item: {
			title: title,
			index: index
		},
		close: true
	};
	if ($("#org_right").find(".awsui-layout-iframe[index=" + index + "]").length) {
		orgTab.focusTab(index);
		return;
	}
	var html = $("<iframe allowfullscreen='true' webkitallowfullscreen='true' name='" + frameName + "' index=" + index + " class='awsui-layout-iframe' frameborder='0' height='100%' width='100%' src='" + url + "'></iframe>").appendTo(orgTab.tabContentPanel);
	orgTab.addTab(setting);
}

// 初始化组织结构tree
function initOrgTree() {
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		dataType: "json",
		data: {
			sid: sessionId,
			cmd: "CONSOLE_M_ORG_TREE_JSON",
			requestType: 'OrgRoot',
			param1: '0',
			param2: '',
			param3: '',
			extendParams: JSON.stringify({
				showRole: true
			})
		},
		success: function (orgJson) {
			var data = orgJson.concat(orgList);
			var setting;
			var settingEvent;
			if (treeDraggable && !isHigh3PAuditor) {//支持拖拽
				settingEvent = {
					onDrop: onDrop,
					beforeDrag: beforeDrag,
					beforeDrop: beforeDrop,
					onClick: mouseDown,
					beforeExpand: mouseUp
				};
			} else {//不支持
				if (isHigh3PAuditor) {
					settingEvent = {
						beforeExpand: mouseUp
					};
				} else {
					settingEvent = {
						onClick: mouseDown,
						beforeExpand: mouseUp
					};
				}
			}
			setting = {
				dblClickToExpand: true,
				animate: true,
				animateTime: 300,
				sort: true,
				event: settingEvent,
				nodeDefaultOpenMenu: false,
				dataModel: {
					data: data
				}
			};
			if ($("#showDepartmentRole").val() == "true") {
				setting.contextMenu = {
					target: "#org_tree_menu",
					items: [
						{
							text: "绑定角色/岗位",
							tit: "bindingRole",
							isShow: function (e) {
								var node = orgTree.getNodeById(departmentRoleObj.tool.getLiByDom($(e.target)))
								if (node.type == "departmentRole") {
									return false;
								}
								orgTree.menuObj = node;
								return true;
							},
							method: function (obj) {
								openRoleWin(orgTree.menuObj);
								$(setting.contextMenu.target).menu("close");
							}
						},
						{
							text: "解除该绑定角色/岗位",
							tit: "bindingRole",
							isShow: function (e) {
								var node = orgTree.getNodeById(departmentRoleObj.tool.getLiByDom($(e.target)))
								if (node.type == "Department") {
									return false;
								}
								orgTree.menuObj = node;
								return true;
							},
							method: function (obj) {
								departmentRoleObj.unBindingRole(obj);
								$(setting.contextMenu.target).menu("close");
							}
						}
					]
				}
				$("#org_tree").on("click.removeMenu", function () {
					$(setting.contextMenu.target).menu("close");
				})
			}
			orgTree = awsui.tree.init($("#org_tree"), setting);
			if (orgJson.length > 1) {
				expandCompanyTreeNode(orgJson[1].param1);
			}
		}
	});
}

// 打开角色
function openRoleWin(node) {
	try {
		disableAll();
	} catch (e) {
	}
	var dHeight = frmMain.user_id.value.length == 0 ? 520 : 600;
	var dWidth = frmMain.user_id.value.length == 0 ? 320 : 400;
	var winWidth = frmMain.user_id.value.length == 0 ? 220 : 295;
	var html = "<div id='settingRole' title='" + 选择角色 + "' style='width:"
		+ dHeight
		+ "px;height:"
		+ dWidth
		+ "px;display:none;'><div id='content' class='dlg-content' style='height:"
		+ winWidth
		+ "px;'>"
		+ "<iframe name='roleDialog' id='roleDialog'  frameborder=0 style='width:100%;height:100%;'   src=''></iframe></div></div>";
	$("#displayArea").append(html);
	var url = './w?sid=' + frmMain.sid.value + '&cmd=CONSOLE_M_ORG_ROLES_SELECT&isMultiple=false';
	$("#roleDialog").attr("src", url);
	window.openRoleWinCallback = function (selectNode) {
		if (selectNode.pid == null || selectNode.pid == "root") {
			return
		}
		try {
			enableAll();
		} catch (e) {
		}
		//var selectNode = $("#roleDialog")[0].contentWindow.roleTree.getSelectedNode();
		if (selectNode != null) {
			departmentRoleObj.bindingRole(node.param1, selectNode.id.replace("Role_", ""), node.id);
			//$("#roleDialog")[0].contentWindow.mouseDown(selectNode);
			$("#settingRole").dialog("close");
		}
	}
	$("#settingRole").dialog({
		title: 选择角色,
		buttons: [{
			text: 关闭,
			handler: function () {
				try {
					enableAll();
				} catch (e) {
				}
				$("#settingRole").dialog("close");
			}
		}],
		onClose: function () {
			try {
				enableAll();
			} catch (e) {
			}
		}
	});
}

var departmentRoleObj = {
	bindingRole: function (deptId, roleId, nodeId) {
		$.simpleAlert("正在执行", "loading");
		var that = this;
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "JSON",
			alert: false,
			data: {
				sid: sessionId,
				cmd: "CONSOLE_M_ORG_DEPARTMENTROLE_ADD",
				departmentId: deptId,
				roleId: roleId
			},
			success: function (ro) {
				$.simpleAlert("close");
				if (ro.result == "ok") {
					$.simpleAlert(ro.msg, "ok", 2000);
					//刷新节点
					that.refreshDataAndViewTreeNode(nodeId);
				} else {
					$.simpleAlert(ro.msg, "error");
				}
			}
		});
	},
	unBindingRole: function () {
		var node = orgTree.menuObj;
		var that = this;
		$.simpleAlert("正在执行", "loading");
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "JSON",
			alert: false,
			data: {
				sid: sessionId,
				cmd: "CONSOLE_M_ORG_DEPARTMENTROLE_DELETE",
				departmentId: node.param2,
				roleId: node.param1
			},
			success: function (ro) {
				$.simpleAlert("close");
				if (ro.result == "ok") {
					$.simpleAlert(ro.msg, "ok", 2000);
					//刷新节点
					that.refreshDataAndViewTreeNode(node.pid);
				} else {
					$.simpleAlert(ro.msg, "error");
				}
			}
		});
	},
	refreshDataAndViewTreeNode: function (id) {
		$("#tree_ul_" + id).remove();
		var node = orgTree.getNodeById(id);
		mouseUp(node);
		orgTree.expandNode(orgTree.getNodeDomById(id), true);
		$("#tree_switch_" + id).removeClass("root-close");
		$("#tree_switch_" + id).addClass("root-open");
	},
	tool: {
		getLiByDom: function (obj, max) {
			max = max == null ? 0 : max;
			if (max > 10) {
				return null;
			}
			if (obj.is("li[li_index]")) {
				return obj.attr("li_index");
			} else {
				return this.getLiByDom(obj.parent(), ++max);
			}
		}
	}
}

// 组织树拖动之前事件
function beforeDrag(treeNode) {
	try {
		$(orgTree.setting.contextMenu.target).menu("close");
	} catch (e) {
	}
	if ($("#isSecUser").val() == "true") {
		return false;
	}
	var pid = treeNode.pid;
	dragNode = orgTree.getNodeById(pid);
	if ((treeNode.type == 'User' && !treeNode.teamId) || treeNode.type == 'Department' || treeNode.type == "VU" || treeNode.type == "VD") {
		return true;
	} else {
		return false;
	}
}

// 组织树拖动事件
function beforeDrop(target, source, sort) {
	if ($("#isSecUser").val() == "true") {
		return false;
	}
	var point = sort;
	if (target.id == source.id) {
		$.simpleAlert(位置无效, "info", 2000);
		return false;
	}
	if (sort == undefined && source.pid == target.id) {
		$.simpleAlert(位置无效, "info", 2000);
		return false;
	}
	if (sort == undefined && source.id == target.pid) {
		$.simpleAlert(位置无效, "info", 2000);
		return false;
	}
	if (!sort) {
		point = "append";
		if (target.type == 'Department' && source.type == 'User' && source.id.indexOf("AWS_NODE_OU_ID_") > -1) {
			return true;
		} else if (target.type == 'Department' && source.type == 'Department') {
			return true;
		} else if (target.type == 'Company' && source.type == 'Department') {
			return true;
		} else if (target.type == 'VC' && source.type == 'VD') {
			return true;
		} else if (target.type == 'VD' && source.type == 'VD') {
			return true;
		} else if (target.type == 'VD' && source.type == 'VU') {
			return true;
		} else {
			return false;
		}
	} else {
		if (target.type == 'Department' && source.type == 'Department') {
			return true;
		} else if (target.type == 'User' && source.type == 'User' && source.id.indexOf("AWS_NODE_OU_ID_") > -1) {
			return true;
		} else if (target.type == 'Company' && source.type == 'Company') {
			return true;
		} else if (target.type == 'VD' && source.type == 'VD') {
			return true;
		} else if (target.type == 'VU' && source.type == 'VU') {
			return true;
		} else {
			return false;
		}
	}
}

// 组织树拖动后对树的保存
function onDrop(target, source, sort) {
	var sNode = source.id;
	var tNode = target.id;
	var spNodeid = source.pid;
	var tpNodeid = target.pid;
	if (!tpNodeid) {
		tpNodeid = "root";
	}
	var point = sort;
	if (confirm(确定要移动该节点吗)) {
		if (!sort) {
			point = "append";
			if (target.type == 'Department' && source.type == 'User') {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					dataType: "json",
					loadingText: 正在排序 + "...",
					data: {
						sid: sessionId,
						cmd: "CONSOLE_M_ORG_USER_MOVE_SAVE",
						companyId: source.companyId,
						userId: source.userId,
						newDeptId: target.id.substring(15),
						point: point
					},
					success: function (r) {
						//刷新节点
						refreshTreeByDrop(target, tNode, tpNodeid, spNodeid, sort);
					}
				});
			} else if (target.type == 'Department' && source.type == 'Department') {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					loadingText: 正在排序 + "...",
					dataType: "json",
					data: {
						sid: sessionId,
						cmd: "CONSOLE_M_ORG_DEPT_MOVE_SAVE",
						companyId: source.companyId,
						departmentId: source.id.substring(15),
						newDeptId: target.id.substring(15),
						point: point
					},
					success: function (r) {
						//刷新节点
						refreshTreeByDrop(target, tNode, tpNodeid, spNodeid, sort);
					}
				});
			} else if (target.type == 'Company' && source.type == 'Department') {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					loadingText: 正在排序 + "...",
					dataType: "json",
					data: {
						sid: sessionId,
						cmd: "CONSOLE_M_ORG_DEPT_MOVE_SAVE",
						companyId: target.param1,
						departmentId: source.id.substring(15),
						newDeptId: target.id.substring(15),
						idList: source.id.substring(15)
					},
					success: function (r) {
						//刷新节点
						refreshTreeByDrop(target, tNode, tpNodeid, spNodeid, sort);
					}
				});
			} else if ((target.type == 'VC' && source.type == 'VD') || (target.type == 'VD' && source.type == 'VD')) {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					loadingText: 正在排序 + "...",
					dataType: "json",
					data: {
						sid: sessionId,
						cmd: "CONSOLE_M_ORG_V_DEPARTMENT_MOVE_SAVE",
						companyId: source.id.substring(15),
						departmentId: source.id.substring(15),
						targetId: target.id.substring(15),
						point: point
					},
					success: function (r) {
						//刷新节点
						refreshTreeByDrop(target, tNode, tpNodeid, spNodeid, sort);
					}
				});
			} else if (target.type == 'VD' && source.type == 'VU') {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					dataType: "json",
					loadingText: 正在排序 + "...",
					data: {
						sid: sessionId,
						cmd: "CONSOLE_M_ORG_V_USER_MOVE_SAVE",
						companyId: source.companyId,
						userId: source.userId,
						targetId: target.id.substring(15),
						point: point
					},
					success: function (r) {
						//刷新节点
						refreshTreeByDrop(target, tNode, tpNodeid, spNodeid, sort);
					}
				});
			}
		} else {
			if (target.type == 'User' && source.type == 'User') {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					dataType: "json",
					loadingText: 正在排序 + "...",
					data: {
						sid: sessionId,
						cmd: "CONSOLE_M_ORG_USER_TREE_ORDER",
						departmentId: source.deptId,
						sourceUserId: source.userId,
						targetUserId: target.userId,
						point: point
					},
					success: function (r) {
						//刷新节点
						refreshTreeByDrop(target, tNode, tpNodeid, spNodeid, sort);
					}
				});
			} else if (target.type == 'Department' && source.type == 'Department') {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					loadingText: 正在排序 + "...",
					dataType: "json",
					data: {
						sid: sessionId,
						cmd: "CONSOLE_M_ORG_DEPT_MOVE_SAVE",
						companyId: source.companyId,
						departmentId: source.id.substring(15),
						newDeptId: target.id.substring(15),
						point: point
					},
					success: function (r) {
						//刷新节点
						refreshTreeByDrop(target, tNode, tpNodeid, spNodeid, sort);
					}
				});
			} else if (target.type == 'Company' && source.type == 'Company') {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					loadingText: 正在排序 + "...",
					dataType: "json",
					data: {
						sid: sessionId,
						cmd: "CONSOLE_M_ORG_COMPANY_TREE_ORDER",
						sourceCompanyId: source.id.substring(15),
						targetCompanyId: target.id.substring(15),
						point: point
					},
					success: function (r) {
						//刷新节点
						refreshTreeByDrop(target, tNode, tpNodeid, spNodeid, sort);
					}
				});
			} else if (target.type == 'VD' && source.type == 'VD') {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					dataType: "json",
					loadingText: 正在排序 + "...",
					data: {
						sid: sessionId,
						cmd: "CONSOLE_M_ORG_V_DEPARTMENT_MOVE_SAVE",
						companyId: source.id.substring(15),
						departmentId: source.id.substring(15),
						targetId: target.id.substring(15),
						point: point
					},
					success: function (r) {
						//刷新节点
						refreshTreeByDrop(target, tNode, tpNodeid, spNodeid, sort);
					}
				});
			} else if (target.type == 'VU' && source.type == 'VU') {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					dataType: "json",
					loadingText: 正在排序 + "...",
					data: {
						sid: sessionId,
						cmd: "CONSOLE_M_ORG_V_USER_MOVE_SAVE",
						companyId: source.companyId,
						userId: source.id.substring(15),
						targetId: target.id.substring(15),
						point: point
					},
					success: function (r) {
						//刷新节点
						refreshTreeByDrop(target, tNode, tpNodeid, spNodeid, sort);
					}
				});
			}
		}
	} else {
		return false;
	}
}

function refreshTreeByDrop(target, tNode, tpNodeid, spNodeid, sort) {
	//刷新目标节点
	var exNode_t_p = orgTree.getNodeById(tpNodeid);
	var exNode_s_p = orgTree.getNodeById(spNodeid);
	var exNode_t = orgTree.getNodeById(tNode);
	//刷新拖动的的节点
	loadOrgTreeNode(exNode_s_p);
	loadOrgTreeNode(exNode_t_p);
	//选中当前节点
	if (sort) {
		mouseDown(exNode_t_p);
		var itemId = orgTree.config.treeObj.find("[tbindex='" + tpNodeid + "']");
		orgTree.expandNode(itemId);
	} else {
		mouseDown(target);
		var itemId = orgTree.config.treeObj.find("[tbindex='" + tNode + "']");
		orgTree.expandNode(itemId);
	}
}

// 树节点点击事件
function mouseDown(treeNode) {
	try {
		$(orgTree.setting.contextMenu.target).menu("close");
	} catch (e) {
	}
	var currentTab = orgTab.getCurrentTab();
	var currentIndex = currentTab.attr('index');
	if (currentIndex == 'OrgDataViewZone') {
		var treeNode = orgTree.getSelectedNode();
		initOrgDataViewZone(treeNode);
		return false;
	}
	var url;
	if (treeNode.cls == "disable") {
		if (treeNode.id != 'AWS_NODE_RT_ID_Org' && treeNode.type != 'Company' && treeNode.type != 'Department') {
			return;
		}
	}
	var sid = document.getElementsByName("sid")[0].value;
	if (treeNode.id == 'AWS_NODE_RT_ID_Org' || (treeNode.type == 'Company' && "AWS_NODE_OC_ID_" == treeNode.id)) {
		url = "./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_COMPANY_LIST";
		$("#OrgListZone").attr("src", url);
		orgTab.focusTab("OrgList");
		return false;
	}
	if (treeNode.type == 'Company') {
		var boxType;
		url = encodeURI("./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_DEPT_LIST&boxType=0&companyId=" + treeNode.id.substring(15) + "&parentId=0");
		$("#OrgListZone").attr("src", url);
		orgTab.focusTab("OrgList");
		return false;
	}
	if (treeNode.name == 更多账户 + "...") {
		url = encodeURI("./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_DEPT_LIST&boxType=0&companyId=" + treeNode.companyId + "&parentId=" + treeNode.deptId);
		$("#OrgListZone").attr("src", url);
		orgTab.focusTab("OrgList");
		return false;
	}
	if (treeNode.type == 'Department' && treeNode.name != 更多部门 + "...") {
		url = encodeURI("./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_DEPT_LIST&boxType=" + treeNode.boxType + "&companyId=" + treeNode.companyId + "&parentId=" + treeNode.id.substring(15));
		$("#OrgListZone").attr("src", url);
		orgTab.focusTab("OrgList");
		return false;
	}
	if (treeNode.name == 更多部门 + "...") {
		url = encodeURI("./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_DEPT_LIST&boxType=0&companyId=" + treeNode.companyId + "&parentId=" + treeNode.parentId);
		$("#OrgListZone").attr("src", url);
		orgTab.focusTab("OrgList");
		return false;
	}
	if (treeNode.type == 'departmentRole') {
		url = encodeURI("./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_DEPT_LIST&boxType=0&companyId=" + treeNode.param3 + "&parentId=" + treeNode.param2 + "&roleId=" + treeNode.param1);
		$("#OrgListZone").attr("src", url);
		orgTab.focusTab("OrgList");
		return false;
	}
	if (treeNode.type == 'RoleRoot') {
		url = encodeURI("./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_ROLE_GROUP_LIST");
		$("#OrgListZone").attr("src", url);
		orgTab.focusTab("OrgList");
		return false;
	}
	if (treeNode.type == 'RoleGroup') {
		url = "./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_ROLE_LIST&groupName=" + encodeURIComponent(treeNode.groupName);
		$("#OrgListZone").attr("src", url);
		orgTab.focusTab("OrgList");
		return false;
	}
	if (treeNode.type == 'TeamRoot') { // 团队根
		url = "./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_TEAM_LIST";
		$("#OrgListZone").attr("src", url);
		orgTab.focusTab("OrgList");
		return false;
	}
	if (treeNode.type == 'Team') { // 共有私有分类
		if (treeNode.requestType == 'TeamGroup') {
			url = "./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_TEAM_LIST&pid=" + treeNode.id.substring(15);
			$("#OrgListZone").attr("src", url);
			orgTab.focusTab("OrgList");
			return false;
		}
		var hasleaf = treeNode.hasleaf;
		if (hasleaf == 'true') {  //有子节点 右侧展示出子节点列表
			url = "./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_TEAM_LIST&pid=" + treeNode.param1;
			$("#OrgListZone").attr("src", url);
			orgTab.focusTab("OrgList");
			return false;
		} else {     //无子节点 右侧展示团队详细信息
			url = "./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_TEAM_OPEN&team_id=" + treeNode.id.substring(15);
			//$("#OrgListZone").attr("src", url);
			//orgTab.focusTab("OrgList");
			var tabId = treeNode.param1;
			var setting = {
				item: {
					title: treeNode.name,
					index: tabId
				},
				contextMenu: true,
				contextMenuTarget: "contextMenu1",
				close: true
			};
			if (orgTab.existsTab(tabId)) {
				orgTab.focusTab(tabId);
			} else {
				html = $("<iframe index='" + tabId + "' frameborder='0' height='100%' width='100%' class='awsui-layout-iframe' src='" + url + "'></iframe>").appendTo(orgTab.tabContentPanel);
				orgTab.addTab(setting);
			}
			return false;
		}
	}
	if (treeNode.type == 'VOrgRoot') {
		url = encodeURI("./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_V_COMPANY_LIST&groupName=");
		$("#OrgListZone").attr("src", url);
		orgTab.focusTab("OrgList");
		return false;
	}
	if (treeNode.type == 'VG') {
		url = "./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_V_COMPANY_LIST&groupName=" + encodeURIComponent(treeNode.name);
		$("#OrgListZone").attr("src", url);
		orgTab.focusTab("OrgList");
		return false;
	}
	if (treeNode.type == 'VC') {
		url = encodeURI("./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_V_DEPARTMENT_LIST&companyId=" + treeNode.id.substring(15) + "&parentId=0");
		$("#OrgListZone").attr("src", url);
		orgTab.focusTab("OrgList");
		return false;
	}
	if (treeNode.type == 'VD') {
		url = encodeURI("./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_V_DEPARTMENT_LIST&parentId=" + treeNode.id.substring(15) + "&companyId=0");
		$("#OrgListZone").attr("src", url);
		orgTab.focusTab("OrgList");
		return false;
	}
	var tabUrl = "";
	var tabId = treeNode.id;
	if (treeNode.type == 'User') {
		tabUrl = "./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_USER_OPEN&user_id=" + treeNode.userId + "&select_company=" + treeNode.companyId + "&select_dept=" + treeNode.deptId;
		tabId = treeNode.userId;
	}
	if (treeNode.type == 'Role') {
		tabUrl = htmlSrc = "./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_ROLE_OPEN&role_id=" + encodeURI(treeNode.id.substring(15)) + "&groupName=" + encodeURI(treeNode.param1);
	}
	if (treeNode.type == 'VU') {
		tabUrl = htmlSrc = "./w?sid=" + sid + "&cmd=CONSOLE_M_ORG_V_USER_OPEN&user_id=" + encodeURI(treeNode.id.substring(15));
		tabId = treeNode.userId;
	}
	if ($("#org_right").find(".awsui-layout-iframe[index=" + tabId + "]").length) {
		orgTab.focusTab(tabId);
		return;
	}
	var setting = {
		item: {
			title: treeNode.name,
			index: tabId
		},
		contextMenu: true,
		contextMenuTarget: "contextMenu1",
		close: true
	};
	if (treeNode.type == 'User' || treeNode.type == 'VU' || treeNode.type == 'EVENT_NODE' || treeNode.type == 'LDAP_NODE' || treeNode.type == 'FREEZE_NODE' || treeNode.type == 'Role') {
		html = $("<iframe index='" + tabId + "' frameborder='0' height='100%' width='100%' class='awsui-layout-iframe' src='" + tabUrl + "'></iframe>").appendTo(orgTab.tabContentPanel);
		orgTab.addTab(setting);
	}
}

// 加载树子节点
function mouseUp(treeNode) {
	try {
		$(orgTree.setting.contextMenu.target).menu("close");
	} catch (e) {
	}
	if (!orgTree.existsChildren(treeNode.id)) {
		var sid = document.getElementsByName("sid")[0].value;
		var id = treeNode.id;
		var dataModel = {
			url: "./jd",
			method: "POST",
			dataType: "json",
			params: {
				sid: sid,
				requestType: treeNode.type,
				param1: treeNode.param1,
				param2: treeNode.param2 != null ? treeNode.param2 : "",
				param3: id,
				cmd: 'CONSOLE_M_ORG_TREE_JSON',
				extendParams: JSON.stringify({
					showRole: true
				})
			}
		};
		var childNode = orgTree.getData(dataModel);
		orgTree.buildChilren(eval(childNode), treeNode);
	}
}

//展开当前用户公司节点
function expandCompanyTreeNode(companyid) {
	var cNodeId = "AWS_NODE_OC_ID_" + companyid;
	var companyNode = orgTree.getNodeById(cNodeId);
	mouseUp(companyNode);
	mouseDown(companyNode);
	var itemId = orgTree.config.treeObj.find("[tbindex='" + companyNode.id + "']");
	orgTree.expandNode(itemId);
}

// 刷新树节点
function loadOrgTreeNode(treeNode) {
	var dataUrl;
	if (!treeNode || treeNode.name == 组织机构) {
		dataUrl = './w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_TREE_JSON&requestType=OrgRoot&param1=' + treeNode.name + '&param2=isSetSecurity&param3=' + treeNode.name;
	} else if (treeNode.type == 'VC' || treeNode.type == 'VG') {
		dataUrl = './w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_TREE_JSON&requestType=' + treeNode.type + '&param1=' + treeNode.param1 + '&param2=isSetSecurity&param3=' + treeNode.id;
	} else if (treeNode.type == 'VD') {
		dataUrl = './w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_TREE_JSON&requestType=' + treeNode.type + '&param1=' + treeNode.pid + '&param2=isSetSecurity&param3=' + treeNode.param1;
	} else {
		dataUrl = './w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_TREE_JSON&requestType=' + treeNode.type + '&param1=' + treeNode.param1 + '&param2=isSetSecurity&param3=' + treeNode.param1;
	}
	orgTree.setting.dataModel.url = encodeURI(dataUrl);
	orgTree.setting.dataModel.dataType = "text";
	orgTree.setting.dataModel.method = "POST";
	var data = orgTree.getData(orgTree.setting.dataModel, treeNode.id);
	orgTree.buildChilren(data, treeNode, 'reload');
	$("ul[id$='" + treeNode.param1 + "']").css({
		display: ""
	});
	orgTree.initEvent();
	orgTree.initStyles();
}

function focusField(field) {
	field.value = '';
}

function blurField(field) {
	field.value = 快速搜索;
}

/** **************************search start********************************** */

function getSid() {
	return document.getElementsByName('sid')[0].value;
}

function reloadGrid(grid, cmd, serchKey) {
	if (grid) {
		grid.awsGrid("destroy");
	}
	createAwsOrgGridGrid(serchKey, cmd);
}

function initOrgSearchGrid(serchKey, cmd) {
	serchKey = encodeURI(serchKey);
	if (orgGrid) {
		reloadGrid(orgGrid, cmd, serchKey);
	} else {
		createAwsOrgGridGrid(serchKey, cmd);
	}
	$(document).on("mousedown.initGrid", function (e) {
		closeGrid();
	});
	$("#liveOrgSearchGrid").on("mousedown.initGrid_", function (e) {
		e.stopPropagation();
		return false;
	});
}

function closeGrid() {
	$("#liveOrgSearchGrid").hide();
}

function showGrid() {
	$("#liveOrgSearchGrid").show();
}

// 创建组织模型 grid
function createAwsOrgGridGrid(serchKey, cmd) {
	serchKey = serchKey.replace(/&/g, '$');
	var obj = {
		wrap: false,
		width: 830,
		numberCellWidth: 30,
		topVisible: false,
		title: 搜索组织模型,
		// flexHeight: true,
		height: 326,//此高度适配chrome和firefox
		rowClick: function (event, ui) {
			setTimeout(function () {
				var rows = orgGrid.awsGrid("getRows");
				if (rows.length > 0) {
					var params = rows[0].params;
					var obj = params.split(",")[0];
					closeGrid();
					var arr = params.split(",");
					if (obj == 'company') {
						var id = arr[1];
						var name = arr[2];
						expandDept(id, "", "company");
						setTimeout(function () {
							var target = $("#tree_span_AWS_NODE_OC_ID_" + id);
							if (target.length == 1) {
								var top = target.offset().top - 48;
								$("#org_tree").animate({
									scrollTop: top + "px"
								});
							}
							openCompany(id, name);
						}, 500);
					} else if (obj == 'dept') {
						var parentId = arr[1];
						var departmentId = arr[2];
						var companyId = arr[3];
						var deptFullId = arr[4];
						expandDept(companyId, deptFullId, "dept");
						var deptName = arr[5];
						var nav = "AWS_NODE_OC_ID_" + companyId + params.split(",")[4];
						setTimeout(function () {
							var target = $("#tree_span_AWS_NODE_OD_ID_" + departmentId);
							if (target.length == 1) {
								var top = target.offset().top - 48;
								$("#org_tree").animate({
									scrollTop: top + "px"
								});
							}
							openDepartment(parentId, departmentId, companyId, deptName);
						}, 500);
						OrgListZone.location = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_ORG_DEPT_LIST&boxType=0&companyId=" + companyId + "&parentId=" + departmentId;
					} else if (obj == 'user') {
						var companyId = arr[1];
						var departmentId = arr[2];
						var userId = arr[3];
						var userName = arr[4];
						var deptFullId = arr[5];
						expandDept(companyId, deptFullId, "user");
						var nav = "AWS_NODE_OC_ID_" + companyId + params.split(",")[4];
						setTimeout(function () {
							var target = $("#tree_span_AWS_NODE_OU_ID_" + departmentId + "_" + userId);
							if (target.length == 1) {
								var top = target.offset().top - 48;
								$("#org_tree").animate({
									scrollTop: top + "px"
								});
							}
							openUser(companyId, departmentId, userId, userName);
						}, 500);
					} else if (obj == 'role') {
						var roleId = params.split(",")[1];
						var name = params.split(",")[2];
						openRole(roleId, name);
					} else if (obj == 'team') {
						var teamId = params.split(",")[1];
						var name = params.split(",")[2];
						openTeam(teamId, name);
					}
				}
			}, 100);
		},
		scrollModel: {
			horizontal: false
		}
	};
	obj.colModel = [{
		title: 组织模型,
		width: 200,
		dataType: "string",
		dataIndx: "result",
		sortable: false
	}, {
		title: 描述,
		width: 598,
		dataType: "string",
		dataIndx: "desc",
		sortable: false
	}, {
		title: 参数,
		width: 0,
		dataType: "string",
		hidden: true,
		dataIndx: "params",
		sortable: false
	}];
	obj.dataModel = {
		location: "remote",
		sorting: "remote",
		paging: "remote",
		dataType: "JSON",
		method: "POST",
		curPage: 1, // 当前页
		rPP: 10, // 页数
		sortDir: "up", // 排序规则
		getUrl: function () {
			return {
				url: "./w",
				data: "sid=" + encodeURI(getSid()) + "&cmd=" + cmd + "&currentPage=" + this.curPage + "&limit=" + this.rPP + "&query=" + serchKey
			};
		},
		getData: function (dataJSON) {
			return {
				curPage: dataJSON.curPage,
				totalRecords: dataJSON.totalRecords,
				data: dataJSON.data
			};
		}
	};
	orgGrid = $("#liveOrgSearchGrid").awsGrid(obj);
	//orgGrid.append("<div id='orgclose' class='dlg-close' onclick='closeGrid(\"1\");' style='position:absolute;top:6px;right:7px;width:25px;height:25px;    background: transparent url(../commons/js/jquery/themes/default/ui/images/dialog.png) 0px -25px no-repeat;background-size:cover'></div>");
	var dlg_closeicon = $('<span id="orgclose" class="dlg-close" onclick="closeGrid(\'1\');" style="position:absolute;top:7px;right:7px;"><i class="awsui-iconfont" style="font-size:16px;color:#ACACAD;">&#59134;</i></span>');
	orgGrid.append(dlg_closeicon);
}

// 展开对应人员、部门
function expandDept(companyId, deptFullId, type) {
	// 关闭其他单位
	var data = orgTree.setting.dataModel.data;
	for (var i = 0; i < data.length; i++) {
		var node = data[i];
		if (node.iconCls == "root") {
			var id = node.param1;
			var obj = orgTree.config.treeObj.find(".tree-items[tbindex$='" + id + "']");
			if (obj && obj.find(".root-open").length > 0) {
				orgTree.collapse(obj);
			}
		}
	}
	// 展开当前单位
	var obj = orgTree.config.treeObj.find(".tree-items[tbindex$='" + companyId + "']");
	if (obj.length > 0) {
		var id = "tree_span_" + obj.attr("tbindex");
		$("#" + id).click();
		orgTree.expandNodes(obj, true);
	}
	// 展开部门
	if (type != "company") {
		var arr = deptFullId.split("|");
		for (var i = 0; i < arr.length; i++) {
			var s = arr[i];
			if (s) {
				if (i == arr.length - 1) {
					var id = "tree_span_" + s;
					$("#" + id).click();
				}
				var obj = orgTree.getNodeDomById(s);
				if (obj.length > 0) {
					orgTree.expandNodes(obj, true);
				}
			}
		}
	}
}

function initOrgGridKeyPress(e) {
	if (window.event) {
		key = e.keyCode;
	} else if (e.which) {
		key = e.which;
	}
	if (key == "27") {
		closeGrid();
	} else {
		var val = $("#buttoneditLiveSearch").val();
		if ($("#liveOrgSearchGrid").is(":hidden")) {
			showGrid();
		}
		if (val != "" && val != 搜索 + " " + 业务模型 && val != 搜索 + " " + 组织模型) {//val!=""&&
			var top = $("#buttoneditLiveSearch").offset().top;
			var left = $("#buttoneditLiveSearch").offset().left;
			$("#liveOrgSearchGrid").css("top", top + 21);
			$("#liveOrgSearchGrid").css("left", left);
			initOrgSearchGrid(val, "CONSOLE_M_ORG_OBJECT_SEARCH");
		}
	}
	return false;
}

/** **************************search end********************************** */

function treeExpand(id, nodeList) {
	if (id == null) {
		id = currentnode.id;
	}
	if (id != 'root') {
		var treeItem = orgTree.treeObj.find("[tbindex='" + id + "']");
		orgTree.expandNode(treeItem);
	}
	var nodeIds = orgTree.getNodeIdsByPid(id);
	for (var i = 0; i < nodeIds.length; i++) {
		var mcid = nodeIds[i];
		if (nodeList.indexOf(mcid) > -1) {
			treeExpand(mcid, nodeList);
		}
	}
}

function reloadTree() {
	$("#org_tree").html("");
	initOrgTree();
	$.simpleAlert(已刷新, "info", 1000);
}

var versionManager = {
	init: function () {
		var that = this;
		var isTask = $("#hasVersionChange").val();
		if (isTask != "<#hasVersionChange>" && isTask != "success" && isTask != "" && isTask != "none") {
			that.checkTask();
		}
		$("#org_version_div .settingVersion").click(function () {
			that.openSetting();
		});
		$("#org_version_div .changeVersion").click(function () {
			that.openChange();
		});
		if ($("#versionState").val() == "design") {
			this.setVersionHtml({
				version: "design"
			});
		}
		$("#checkDcontent input[name=dif_all]").click(function () {
			var checkinput = $("#dif_tbody input[name=dif_check]");
			if ($(this).prop("checked")) {
				$("#dif_tbody tr").addClass("sel");
			} else {
				$("#dif_tbody tr").removeClass("sel");
			}
			checkinput.prop("checked", $(this).prop("checked"))
		});
	},
	openSetting: function () {
		var winSize = this.tool.autoWinSize(800);
		var buttons = [{
			text: 关闭,
			handler: function () {
				FrmDialog.close();
			}
		}];
		FrmDialog.open({
			width: winSize.width,
			height: winSize.height,
			buttons: buttons,
			title: 版本管理,
			url: './w',
			model: true,
			data: {
				cmd: 'CONSOLE_M_ORG_VERSIONMANAGER_PAGE',
				sid: sessionId,
				config: ""
			},
			id: "setVersionByDialog"
		});
	},
	openChange: function () {
		var orgVersionDiv = $("#org_version_div .changeVersion");
		var state = orgVersionDiv.hasClass("release") ? "design" : "release";
		var that = this;
		$.confirm({
			title: "提示",
			content: "确定切换到" + (state == "design" ? "设计版本" : "正式版本") + "？",
			model: true,
			onConfirm: function () {
				that.changeVersion({
					version: state
				});
			}
		});
	},
	changeVersion: function (obj) {
		var that = this;
		if (this.changing) {
			return;
		}
		disableAll();
		this.changing = true;
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "JSON",
			data: {
				sid: sessionId,
				cmd: "CONSOLE_M_ORG_CHANGEORGVERSION",
				config: JSON.stringify(obj)
			},
			success: function (ro) {
				that.changing = false;
				if (ro.result == "ok") {
					that.reloadPage();
				}
			}
		});
		this.setVersionHtml(obj);
	},
	setVersionHtml: function (obj) {
		var orgVersionDiv = $("#org_version_div");
		orgVersionDiv.removeClass("release").removeClass("history").removeClass("design");
		orgVersionDiv.addClass(obj.version);
		var text = "组织结构当前为“正式版”";
		var changeVersionText = "切换到设计版视图";
		if (obj.version == "design") {
			text = "组织结构当前为“设计版”";
			changeVersionText = "切换到正式版视图";
		} else if (obj.version == "history") {
			text = "组织结构当前为“历史版本”";
			changeVersionText = "切换到设计版视图";
		}
		orgVersionDiv.find("#versionDesc").text(text);
		orgVersionDiv.find(".changeVersion").attr("awsui-qtip", changeVersionText).removeClass("release").removeClass("design").removeClass("history").addClass(obj.version);
	},
	createDesign: function () {
		var that = this;
		$.simpleAlert("创建设计版本", "loading");
		disableAll();
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "JSON",
			alert: false,
			data: {
				sid: sessionId,
				cmd: "CONSOLE_M_ORG_EXEC_CREATEDESIGN"
			},
			success: function (ro) {
				if (ro.result == "ok") {
					that.checkTask(true);
				} else {
					try {
						FrmDialog.close();
					} catch (e) {
					}
					$.simpleAlert(ro.msg, "error");
				}
			}
		});
	},
	doCheckTask: function (isNeedRefresh) {
		var that = this;
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "JSON",
			data: {
				sid: sessionId,
				cmd: "CONSOLE_M_ORG_CHECK_VERSIONMANAGER_TASK"
			},
			success: function (ro) {
				$.simpleAlert("close");
				try {
					FrmDialog.close();
				} catch (e) {
				}
				var data = ro.data;
				if (ro.result == "ok" && data.state != "fail") {
					var msg = that.getMsgByState(data.state, data.urlJson);
					var title = "";
					if (data.action == "ORG_CREATE_DESIGN") {
						title = "正在创建设计版";
					} else if (data.action == "ORG_RELEASE_DESIGN") {
						title = "正在将设计版发布为正式版";
					}
					if (data.state == "success" || data.state == "none") {
						that.checkStateMsgOver();
						if (isNeedRefresh) {
							if (data.action == "ORG_CREATE_DESIGN") {
								$.simpleAlert("创建成功，即将切换到设计版本", "loading");
								setTimeout(function () {
									that.changeVersion({version: "design"});
								}, 2000);
							}
							if (data.action == "ORG_RELEASE_DESIGN") {
								$.simpleAlert("发布成功，即将切换到正式版本", "loading");
								setTimeout(function () {
									that.changeVersion({version: "release"});
								}, 2000);
							}
						} else {
							if (data.action == "ORG_CREATE_DESIGN") {
								$.simpleAlert("创建成功", "ok", 2000);
							}
							if (data.action == "ORG_RELEASE_DESIGN") {
								$.simpleAlert("发布成功", "ok", 2000);
							}
						}
					} else {
						that.showCheckStateMsg(title, msg);
					}
				} else {
					var msg = that.getMsgByState(data.state, data.urlJson);
					$.simpleAlert(msg, "error");
					enableAll();
					that.checkStateMsgOver();
				}
			}
		});
	},
	showCheckStateMsg: function (title, msg) {
		var obj = $("#versionStateMsg");
		obj.find(".state_title").text(title);
		obj.find(".state_content").text(msg);
		var h = $(window).height();
		var w = $(window).width();
		obj.show();
		var oh = obj.outerHeight();
		var ow = obj.outerWidth();
		obj.css({
			left: (w - ow) / 2,
			top: (h - oh) / 2 - 60
		});
		$("#versionMask").show();
		disableAll();
	},
	checkStateMsgOver: function () {
		var obj = $("#versionStateMsg");
		$("#versionMask").hide();
		obj.hide();
		window.clearInterval(versionManager.intId);
		enableAll();
	},
	reloadPage: function () {
		window.location.reload();
	},
	checkTask: function (isNeedRefresh) {
		var that = this;
		if (versionManager.intId != null) {
			window.clearInterval(versionManager.intId);
		}
		that.doCheckTask(isNeedRefresh);
		versionManager.intId = self.setInterval(function () {
			that.doCheckTask(isNeedRefresh);
		}, 1000);
	},
	doReleaseDesign: function (syncDatas) {
		var that = this;
		$.simpleAlert("准备发布版本", "loading");
		disableAll();
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "JSON",
			data: {
				sid: sessionId,
				cmd: "CONSOLE_M_ORG_EXEC_RELEASE",
				config: syncDatas
			},
			success: function (ro) {
				if (ro.result == "ok") {
					that.checkTask(true);
				}
			}
		});
	},
	releaseDesign: function () {
		var that = this;
		//data存储差异信息
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "JSON",
			alert: false,
			data: {
				sid: sessionId,
				cmd: "CONSOLE_M_ORG_CHECKRELEASEDATA_JSON"
			},
			success: function (ro) {
				if (ro.result == "ok") {
					FrmDialog.close();
					var data = ro.data.data;
					//检查正式版与设计版的数据差异
					if (data.length == 0) {
						//无差异
						that.doReleaseDesign();
					} else {
						//有差异，展示列表，进行选择性同步
						that.showDif(data);
					}
				} else {
					var msg = ro.msg;
					try {
						FrmDialog.close();
					} catch (e) {
					}
					if (ro.data && ro.data.desc) {
						msg += "\n" + ro.data.desc;
					}
					$.simpleAlert(msg, "error");
				}
			}
		});
	},
	showDif: function (datas) {
		var html = [], that = this;
		for (var i = 0, size_i = datas.length; i < size_i; i++) {
			var datum = datas[i];
			html.push("<tr>");
			html.push("<td style=\"text-align: center;\"><input type=\"checkbox\" class=\"ui-checkbox\"  name=\"dif_check\" value=\"", i, "\"></td>");
			html.push("<td style=\"text-align: center;\">", i + 1, "</td>");
			html.push("<td>", datum.name, "</td>");
			html.push("<td>", datum.company, "</td>");
			html.push("<td>", datum.dept, "</td>");
			html.push("<td>", datum.role, "</td>");
			html.push("<td style=\"text-align: center;\">", datum.state == "new" ? "新增" : "已注销", "</td>");
			html.push("</tr>");
		}
		$("#dif_tbody").html(html.join(""));
		$("#dif_tbody input[name=dif_check]").click(function (e) {
			var $tr = $(this).parent().parent();
			if ($tr.hasClass("sel")) {
				$tr.removeClass("sel");
			} else {
				$tr.addClass("sel");
			}
			e.stopPropagation();
		});
		$("#checkDcontent input[name=dif_all]").prop("checked", false);
		$("#dif_tbody tr").click(function () {
			var $tr = $(this), $input = $tr.find("input[name=dif_check]");
			$input.prop("checked", !$input.prop("checked"));
			if ($tr.hasClass("sel")) {
				$tr.removeClass("sel");
			} else {
				$tr.addClass("sel");
			}
		});
		versionManager.versionDifDatas = datas;
		//渲染
		var winSize = this.tool.autoWinSize();
		var buttons = [{
			text: "同步到设计版并发布",
			cls: "blue",
			handler: function () {
				that.doDataSync(that.doReleaseDesign);
				$("#checkDifferences").dialog("close");
			}
		}, {
			text: 关闭,
			handler: function () {
				$("#checkDifferences").dialog("close");
			}
		}];
		$("#checkDifferences").dialog({
			width: winSize.width,
			height: winSize.height,
			buttons: buttons
		});
	},
	doDataSync: function (callback) {
		var versionDifDatas = versionManager.versionDifDatas;
		var selects = [], that = this;
		$("#dif_tbody input[name=dif_check]:checked").each(function () {
			selects.push(versionDifDatas[$(this).val()]);
		});
		if (selects.length == 0) {
			$.confirm({
				title: "提示",
				content: "确定发布设计版" + "？",
				secondaryConfirm: true,
				secondaryConfirmInfo: "不进行任何同步数据操作",
				model: true,
				onConfirm: function () {
					if (callback) {
						callback.apply(that);
					}
				}
			});
		} else {
			if (callback) {
				callback.apply(that, [JSON.stringify({data: selects})]);
			}
		}
	},
	getMsgByState: function (state, urlJson) {
		if (state == "loading") {
			return "正在加载";
		}
		if (state == "none") {
			return "无任务";
		} else if (state == "createHistortyTable") {
			return "开始备份数据";
		} else if (state == "syncDatas") {
			return "同步数据中";
		} else if (state.indexOf("copyToHistoryDatas") > -1) {
			var msgs = state.split("-");
			return "备份" + msgs[1] + "表数据";
		} else if (state == "deleteDesignTable") {
			return "开始复制数据";
		} else if (state.indexOf("copyToReleaseDatas") > -1) {
			var msgs = state.split("-");
			return "复制" + msgs[1] + "表数据";
		} else if (state == "refreshCache") {
			return "刷新缓存";
		} else if (state == "clearDesignTable") {
			return "清除设计版数据";
		} else if (state == "deleteReleaseTable") {
			return "清除正式版数据";
		} else if (state == "createDesignTable") {
			return "开始创建设计版副本";
		} else if (state.indexOf("copyDatas") > -1) {
			var msgs = state.split("-");
			return "复制" + msgs[1] + "表数据";
		} else if (state == "fail") {
			if (urlJson != null) {
				try {
					return "执行过程中出现错误：" + urlJson.msg;
				} catch (e) {
				}
			}
		}
	},
	tool: {
		getExplorer: function () {
			var explorer = window.navigator.userAgent;
			if (!!window.ActiveXObject || "ActiveXObject" in window) {
				return "IE";
			}
			// firefox
			else if (explorer.indexOf("Firefox") >= 0) {
				return "Firefox";
			}
			// Chrome
			else if (explorer.indexOf("Chrome") >= 0) {
				return "Chrome";
			}
			// Opera
			else if (explorer.indexOf("Opera") >= 0) {
				return "Opera";
			}
			// Safari
			else if (explorer.indexOf("Safari") >= 0) {
				return "Safari";
			}
		},
		autoWinSize: function (maxWidth) {
			var clientHeight = document.documentElement.clientHeight - 100;
			var clientWidth = document.documentElement.clientWidth * 0.70;
			var ex = this.getExplorer();
			var exheight = 24;
			if ("Firefox" == ex) {
				exheight += 10;
			}
			if ("IE" == ex) {
				exheight += 15;
			}
			if (clientWidth < 600) {
				clientWidth = 600;
			}
			if (maxWidth != null && maxWidth < clientWidth) {
				clientWidth = maxWidth;
			}
			if (clientHeight < 200) {
				clientHeight = 200;
			}
			if (clientHeight > 496) {
				clientHeight = 496 + exheight;
			}
			return {
				height: clientHeight,
				width: clientWidth
			};
		}
	}
}