$(document).ready(function () {
	initTree();
	initSousuo(); // 搜索相关
});

function initSousuo() { // 初始化搜索框
	$("#buttonedit").width($(window).width() - 50);
	$("#buttonedit").buttonedit({
		iconCls: "search",
		onClick: function () { // 单击事件
			searchDictByName();
		}
	});
	// 回车事件
	$('#buttonedit').keydown(function (e) {
		if (e.keyCode == 13) {
			searchDictByName();
		}
	});
}

function searchDictByName() { // 执行搜索
	var condition = $("#buttonedit").val().trim();
	if (condition == "") {
		return;
	}
	$.simpleAlert("searching.....", "loading");
	var p = {
		type: "POST",
		url: "./jd",
		data: {
			sid: $("#sid").val(),
			condition: condition,
			cmd: 'CONSOLE_M_TREEDICT_DEPARTMENT_SEARCH'
		},
		dataType: "json",
		alert: false,
		success: function (r) {
			$.simpleAlert("close");
			if (r.result == "ok") {
				$("#dictionaryTree").hide();
				$("#back").show();
				var departmentArray = r.data.array;
				getHtml(departmentArray);
			}
		}
	};
	awsui.ajax.request(p);
}

function getHtml(departmentArray) {　// 构造table
	$(".searchCont").show();
	$("#departmentTree").hide();
	var html = "";
	if (departmentArray.length == 0) {
		html = $('<div class="awsui-message-page" style="width:92%;position: fixed;top: 65%;height: 50%;margin-top: -100px;">' +
			'<div class="content">' +
			'<span class="icon" message-type="no_content"></span>' +
			'<span class="title">无数据</span>' +
			'</div>' +
			'</div>');
		$(document.body).append(html);
		awsuiMessagePage();
	} else {
		$(document.body).children(".awsui-message-page").remove();
		var index = 0;
		for (var i = 0; i < departmentArray.length; i++) {
			index = i + 1;
			var o = departmentArray[i];
			var click = "onclick='selectThisVal(this)'";
			html += "<tr class='hov' " + click + " name='" + o["name"] + "' id='" + o.id + "'  pathId='" + o.pathId + "'>";
			html += "<td align='center'>" + index + "</td>";
			html += "<td>" + o.name + "</td>";
			html += "<td>" + o.path + "</td>";
			html += "</tr>";
		}
	}
	$("#searcontent").html(html);
}

function selectThisVal(tr) {  // 行选择事件
	$("tr.current").removeClass("current");
	$("#buttonedit").val($(tr).attr("name"));
	$(tr).addClass("current");
}

function getVal(selectedKeys) { // 回填数值
	if ($("tr.current").length == 0) {
		$.simpleAlert(请选择部门节点, "info", 1000, {model: true});
		return;
	} else {
		var tr = $("tr.current");
		var deptId = tr.attr("id");
		var pathId = tr.attr('pathId');
		if (selectedKeys) {
			var keys = selectedKeys.trim().split(" ");
			var pids = [];
			for (var i = 0; i < keys.length; i++) {
				if (keys[i] && pathId.indexOf(keys[i]) > -1) {
					$.simpleAlert(移动部门节点不能包含目标部门节点, "info", 1000, {model: true});
					return false;
				}
				for (var n = 0; n < pids.length; n++) {
					if (pids[n].indexOf(keys[i]) > -1) {
						$.simpleAlert(移动部门节点不能包含目标部门节点, "info", 1000, {model: true});
						return false;
					}
				}
			}
		}
		parent.$("#DEPTID").val(tr.attr("id"));
		parent.$("#DEPT").val(tr.attr("name"));
		parent.FrmDialog.close();
	}
}

function backToTree() {　// 返回到结构树
	$(document.body).children(".awsui-message-page").remove();
	$("#back").hide();
	$(".searchCont").hide();
	$("#departmentTree").show();
}

function initTree() {
	var setting = {
			dblClickToExpand: true,
			autoHeight: true,
			event: {
				beforeExpand: mouseUp
			},
			dataModel: {
				data: treeJson
			}
		}
	;
	departmentTree = awsui.tree.init($("#departmentTree"), setting);
}

function checkTreeNode(selectedKeys, targetId, isCompany) {
	if (selectedKeys) {
		var keys = selectedKeys.trim().split(" ");
		var pids = [];
		if (isCompany) {
			departmentTree.getParentIdsById("AWS_NODE_OC_ID_" + targetId, pids);
		} else {
			departmentTree.getParentIdsById("AWS_NODE_OD_ID_" + targetId, pids);
		}
		for (var i = 0; i < keys.length; i++) {
			if (keys[i] && keys[i].indexOf(targetId) > -1) {
				$.simpleAlert(移动部门节点不能包含目标部门节点, "info", 1000, {model: true});
				return true;
			}
			for (var n = 0; n < pids.length; n++) {
				if (pids[n].indexOf(keys[i]) > -1) {
					$.simpleAlert(移动部门节点不能包含目标部门节点, "info", 1000, {model: true});
					return true;
				}
			}
		}
	} else {
		return false;
	}
}

function mouseDown(treeNode, pContentWindow) {
	if (!treeNode) {
		$.simpleAlert(请选择部门节点, "info", 1000, {model: true});
		return;
	}
	if (treeNode.isManager != undefined && !treeNode.isManager) {
		$.simpleAlert("您选择的部门没有权限", "info", 1000, {model: true});
		return;
	}
	var idField = frmMain.idField.value;
	var nameField = frmMain.nameField.value;
	if (treeNode.pid) {
		if (treeNode.pid.indexOf('AWS_NODE_OC_ID_') == 0 || treeNode.pid.indexOf('AWS_NODE_OD_ID_') == 0) {
			if (pContentWindow == "") {
				if (checkTreeNode(parent.selectedKeys, treeNode.param1))
					return;
				parent.document.getElementById(idField).value = treeNode.param1;
				parent.document.getElementById(nameField).value = treeNode.name;
				parent.FrmDialog.close();
			} else {
				if (pContentWindow.document) {
					if (checkTreeNode(pContentWindow.selectedKeys, treeNode.param1))
						return;
					pContentWindow.document.getElementById(idField).value = treeNode.param1;
					pContentWindow.document.getElementById(nameField).value = treeNode.name;
					parent.FrmDialog.close();
				}
			}
		} else if (treeNode.pid == 'root') {
			if (pContentWindow.document && pContentWindow.document.getElementById("COMPANYID")) {
				var companyID = treeNode.id.replace("AWS_NODE_OC_ID_", "");
				if (checkTreeNode(pContentWindow.selectedKeys, companyID, true))
					return;
				pContentWindow.document.getElementById("COMPANYID").value = companyID;
				pContentWindow.document.getElementById(nameField).value = treeNode.name;
				parent.FrmDialog.close();
			} else {
				$.simpleAlert(请选择部门节点, "info", 1000, {model: true});
			}
		} else {
			$.simpleAlert(请选择部门节点, "info", 1000, {model: true});
		}
	} else {
		$.simpleAlert(请选择部门节点, "info", 1000, {model: true});
	}
}

function mouseUp(treeNode) {
	if (treeNode.requestType == 'Department') {
		var sid = $("#sid").val();
		var id = treeNode.id;
		var dataModel = {
			url: "./w?sid=" + sid,
			method: "POST",
			dataType: "text",
			params: {
				requestType: treeNode.requestType,
				param2: treeNode.param2 + '^console',
				param3: treeNode.id,
				param1: treeNode.param1,
				cmd: 'CLIENT_M_XMLDICT_PUBLIC_TREE_JSON'
			}
		};
		var childNode = departmentTree.getData(dataModel);
		departmentTree.buildChilren(eval(childNode), treeNode);
	}
}