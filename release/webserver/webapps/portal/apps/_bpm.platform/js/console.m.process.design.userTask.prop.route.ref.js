var roleTree;
var isReadOnlyAppAuth = false;
try {
	if (parent.isReadOnlyAppAuth) {
		isReadOnlyAppAuth = true;
	}
} catch (e) {
}
$(document).ready(function () {
	refreshPbtn(reflist);
	initTable();
	initTree();
	if (isReadOnlyAppAuth) {
		$(".refTitleDiv").remove();
	}
	// if(reflist.length == 0){
	// 	OPT_1.style.display = 'none';
	// 	OPT_2.style.display = '';
	// }
});

function initNoDataMessage() {
	var h = $(window).height() - $("#no-content-wrap").offset().top;
	$("#no-content-wrap").height(h);
	awsuiMessagePage();
}

function changeOPT(obj, type) {
	$(".refTitle").removeClass("active");
	if (type == 0) {
		OPT_1.style.display = '';
		OPT_2.style.display = 'none';
	} else {
		OPT_1.style.display = 'none';
		OPT_2.style.display = '';
	}
	$(obj).addClass("active");
}

function refreshPbtn(list) {
	if (list.length > 0) {
		parent.$('#taskOpenTypeBtn').addClass('console-menu-btn-active');
		parent.$("#transferRestrictionType").val(1);
	} else {
		//parent.$('#taskOpenTypeBtn').removeClass('console-menu-btn-active');
		parent.$("#transferRestrictionType").val(0);
	}
}

function initTable() {
	var html = [];
	if (reflist.length > 0) {
		$("#no-content-wrap").hide();
		var removeBtn = isReadOnlyAppAuth ? "" : "<i class=\"awsui-iconfont rangeDel\"  onclick='removeRef(this);'>&#58918;</i>"
		for (var i = 0, size_i = reflist.length; i < size_i; i++) {
			var r = reflist[i];
			html.push("<tr refid='", r.id, "'>")
			html.push("<td style='padding: 8px 15px;'>");
			html.push(r.category);
			html.push("</td>");
			html.push("<td style='padding: 8px 15px;'>");
			html.push("<div class='name_text'>", r.name, "</div>");
			html.push(removeBtn);
			html.push("</td>");
			html.push("</tr>");
		}
	}else{
		$("#no-content-wrap").show()
	}
	$("#OPT_1_tbody").html(html.join(""));
	initNoDataMessage();
}

var deleteItems = [];

function removeRef(obj) {
	var options = {
		title : '删除',
		content: '确定要删除吗?',
		onConfirm: function(){
			var $tr = $(obj).parent().parent();
			deleteItems.push($tr.attr("refid"));
			//Bug #54049.删除的时候角色树同步一下勾选开始
			for (var i = 0; i < deleteItems.length; i++) {
				$("#ckb_AWS_NODE_OR_ID_"+deleteItems[i]).check("uncheck");
			}
			//Bug #54049.删除的时候角色树同步一下勾选结束
			$tr.remove();
		},
		onClose : function(){}
	};
	$.confirm(options);
}

function initTree() {
	//$("#roleTree").height($(window).height() - 60);
	awsui.ajax.request({
		url: "../r/w",
		method: "POST",
		data: {
			sid: document.getElementsByName('sid')[0].value,
			cmd: "CONSOLE_M_PROCESS_USERTASK_SETTINGROUTEREF_ROLEGROUP_DATA_JSON",
			requestType: 'RoleGroup',
			param1: '',
			param2: '',
			param3: ''
		},
		success: function (data) {
			var setting = {
				dblClickToExpand: true, //是否双击展开节点
				checkbox: true, //是否启用tree节点的checkbox
				autoHeight: true, //自动高度
				event: {
					beforeExpand: beforeExpand//节点展开之前事件返回 当前节点信息
				},
				dataModel: {
					data: eval(data)
				}
			};
			roleTree = awsui.tree.init($("#roleTree"), setting);
		},
		failure: function () {
			$.simpleAlert(初始化失败, "error", 2000);
		}
	});
}

function beforeExpand(treeNode) {
	//如果是父节点并且存在子节点执行加载
	if (treeNode.open != null && !roleTree.exsitsChildren(treeNode.id)) {
		var dataModel = {
			url: "../r/w",
			params: {
				sid: document.getElementsByName('sid')[0].value,
				cmd: "CONSOLE_M_PROCESS_USERTASK_SETTINGROUTEREF_ROLEGROUP_DATA_JSON",
				requestType: 'Role',
				param1: treeNode.id,
				param2: treeNode.name,
				param3: $("#routeRef").attr("value")
			},
			method: "POST",
			dataType: "JSON"
		};
		var data = roleTree.getData(dataModel);
		roleTree.buildChilren(data, treeNode, "reload");
	}
}

function doAjax(params) {
	disableAll();
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		data: params,
		dataType: "json",
		alert: false,
		success: function (ro) {
			enableAll();
			$.simpleAlert("close");
			deleteItems = [];
			if (ro.result == "ok") {
				$("#routeRef").val(ro.data.routeRef);
				$("#selectRouteType").val(ro.data.selectRouteType);
				window.reflist = ro.data.list;
				refreshPbtn(reflist)
				initTable();
				changeOPT($(".refTitle.leftBtn"), 0);
				$.simpleAlert("保存成功", "ok", 2000);
			} else {
				var msg = ro.msg;
				$.simpleAlert(msg, "error", 2000);
			}
		}
	});
}

//保存路由对象参数
function saveSourceObj(num) {
	var params = {
		sid: $("#sid").val(),
		selectRouteType: $("#selectRouteType").val(),
		elementId: $("#elementId").val(),
		processDefId: $("#processDefId").val(),
		index: $("#index").val()
	};
	if ($(".refTitle.active").is(".rightBtn")) {
		//添加
		var selectList = roleTree.getCheckedNodes();
		var tmpStr = "";
		for (i = 0; i < selectList.length; i++) {
			node = selectList[i];
			var objId = node.id.substring(15, node.id.length);
			tmpStr = tmpStr + " " + objId;
		}
		params.cmd = "CONSOLE_M_PROCESS_USERTASK_SETTINGROUTEREF_SAVE";
		params.index = num;
		params.sourceId = tmpStr;
		params.OPT = 1;
		if (num) {
			parent.document.getElementById("tempRouteRef").value = tmpStr;
		} else {
			parent.document.getElementById("transferRestriction").value = tmpStr;
		}
	} else {
		//删除
		if(deleteItems.length == 0){
			$.simpleAlert("没有需要保存的操作","info",2000);
			return;
		}
		var oldItems = [];
		$("#OPT_1_tbody tr").each(function(){
			oldItems.push($(this).attr("refid"));
		});
		var oldSelect = oldItems.join(" ");
		params.cmd = "CONSOLE_M_PROCESS_USERTASK_SETTINGROUTEREF_SAVE";
		params.sourceId = oldSelect;
		params.OPT = 0;
		if (num) {
			parent.document.getElementById("tempRouteRef").value = oldSelect;
		} else {
			parent.document.getElementById("transferRestriction").value = oldSelect;
		}
	}
	doAjax(params);
}

function closeWin() {
	if (parent.AWSORGOperateWinObj) {
		parent.AWSORGOperateWinObj.hide();
	} else {
		window.close();
	}
}
