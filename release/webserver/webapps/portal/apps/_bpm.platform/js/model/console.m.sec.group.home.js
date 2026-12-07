var tabs_;
$(document).ready(function () {
	//初始化tree 
	initTrees();
	//初始化layout
	initLayout();
	//初始化权限搜索
	//初始化tab
	tabs_ = awsui.tabs.init($("#tabs"), {
		contentPanel: $("#awsui-tabs-content"),
	});
	initSecurityView();
	//初始化搜索框
	$("#buttoneditLiveSearch").buttonedit({
		onLiveSearch: function (e) {
			initSecGridKeyPress(e);
		}
	});
});

function initLayout() {
	//laylout
	$(window).layout({
		left: {
			target: "#left",
			//title:"功能导航",
			closable: false
		},
		separater: {
			width: 0,
			target: "#layout-separater"
		},
		right: {
			target: "#right"
		}
	});
}

var awsTreeNode;

function initTrees() {
	var setting = {
		dblClickToExpand: true,
		event: {
			onClick: clickNode,
			beforeExpand: loadList2
		},
		showTitle: true
	};
	//SecurityTree
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		data: {
			sid: sessionId,
			cmd: 'CONSOLE_M_ORG_TREE_JSON',
			requestType: "SecurityRoot",
			param1: "0",
			param2: "",
			param3: ""
		},
		dataType: "text",
		success: function (jsonData) {
			setting.dataModel = {
				data: eval("(" + jsonData + ")")
			};
			awsTreeNode = awsui.tree.init($("#SecurityTree"), setting);
		}
	});
}

//使指定节点选中	
function setNodeSelect(id) {
	var itemId = awsTreeNode.config.treeObj.find("[tbindex='" + id + "']");
	awsTreeNode.config.treeObj.find(".tree-items.current").removeClass("current");
	$("a[tbindex$=" + id + "]").addClass("current");
}

function initSecurityView() {
	var setting = {
		item: {
			title: "列表",
			index: "AWS_NODE_RT_ID_Org"
		}
	};
	var html = $("<iframe name='SecurityListZone' id='SecurityListZone' index='AWS_NODE_RT_ID_Org' class='awsui-layout-iframe' frameborder=0 src='" + homeURL + "'></iframe>").appendTo(tabs_.tabContentPanel);
	tabs_.addTab(setting);
}

//加载打开列表
function clickNode(treeNode) {
	if (treeNode.id == "securityTreeRoot0") {
		return;
	} else if (treeNode.id == "ToolNode") {
		return;
	} else {
		createViewTab(treeNode);
	}
}

function loadList2(treeNode) {
	if (!treeNode || !treeNode.pid) {
		return;
	}
	if (treeNode.open != null) {
		var dataModel = {
			url: "./jd?sid=" + sessionId,
			method: "POST",
			dataType: "text",
			params: {
				cmd: 'CONSOLE_M_ORG_TREE_JSON',
				requestType: 'SecurityCategory',
				param1: treeNode.id,
				param2: treeNode.name,
				param3: ''
			}
		};
		var childNode = awsTreeNode.getData(dataModel);
		awsTreeNode.refreshNode({id: treeNode.id, data: childNode});
	}
}

//点击节点加号
function loadList(treeNode) {
	if (treeNode.open != null) {
		var dataModel = {
			url: "./jd?sid=" + sessionId,
			method: "POST",
			dataType: "Json",
			params: {
				cmd: 'CONSOLE_M_ORG_TREE_JSON',
				requestType: 'SecurityCategory',
				param1: treeNode.id,
				param2: treeNode.name,
				param3: ''
			}
		};
		var childNode = awsTreeNode.getData(dataModel);
		awsTreeNode.refreshNode({id: treeNode.id, data: childNode});
	}
}

function createViewTab(treeNode) {
	if (treeNode.id == 'AWS_NODE_RT_ID_Org' || treeNode.pid == 'AWS_NODE_RT_ID_Org') {
		SecurityListZone.location = treeNode.url;
		tabs_.focusTab("AWS_NODE_RT_ID_Org");
		return;
	} else {
		var tabId = treeNode.id;
		var name = treeNode.name;
		var tempName = $.trim(name);
		if (tempName.length < 1) {
			name = name.replace(/\s/g, "&nbsp;");
		}
		var setting = {
			item: {
				title: name,
				index: treeNode.id
			},
			contextMenu: true,
			contextMenuTarget: "contextMenu1",
			close: true
		};
		if ($("#right").find(".awsui-layout-iframe[index=" + tabId + "]").length) {
			tabs_.focusTab(tabId);
			return;
		}
		html = $("<iframe  class='awsui-layout-iframe' name='tabIframe' index='" + tabId + "' style='width:100%;' frameborder='0' height='100%' src='" + treeNode.url + "'></iframe>").appendTo(tabs_.tabContentPanel);
		tabs_.addTab(setting);
	}
}

function getTabs() {
	return tabs_;
}

function getTrees() {
	return awsTreeNode;
}

function reloadTree() {
	$("#SecurityTree").html("");
	initTrees();
	$.simpleAlert("已刷新", "info", 1000);
}

function focusField(field) {
	field.value = '';
}

function blurField(field) {
	field.value = '快速搜索';
}

/** **************************search start********************************** */
var secGrid;

function getSid() {
	return document.getElementsByName('sid')[0].value;
}

function reloadGrid(grid, cmd, serchKey) {
	DM = grid.awsGrid("option", "dataModel");
	DM.curPage = 1;
	DM.getUrl = function () {
		return {
			url: "./w",
			data: "sid=" + encodeURI(getSid()) + "&cmd=" + cmd
			+ "&currentPage=" + DM.curPage + "&limit=" + DM.rPP
			+ "&query=" + serchKey
		};
	};
	grid.awsGrid("refreshDataAndView");
}

function initSecSearchGrid(serchKey, cmd) {
	if (secGrid) {
		reloadGrid(secGrid, cmd, serchKey);
	} else {
		createAwsSecGrid(serchKey, cmd);
	}
	$(document).on("mousedown.initGrid", function (e) {
		closeGrid();
	});
	$("#liveSecSearchGrid").on("mousedown.initGrid_", function (e) {
		e.stopPropagation();
		return false;
	});
}

function closeGrid() {
	$("#liveSecSearchGrid").hide();
}

function showGrid() {
	$("#liveSecSearchGrid").show();
}

// 创建权限模型 grid
function createAwsSecGrid(serchKey, cmd) {
	var obj = {
		wrap: false,
		width: 880,
		numberCellWidth: 30,
		topVisible: false,
		title: "搜索权限模型",
		// flexHeight: true,
		height: 326,//此高度适配chrome和firefox
		rowClick: function (event, ui) {
			setTimeout(function () {
				var rows = secGrid.awsGrid("getRows");
				if (rows.length > 0) {
					var params = rows[0].params;
					var obj = params.split(",")[0];
					closeGrid();
					if (obj == 'sec') {
						var id = params.split(",")[1];
						var perminssionName = params.split(",")[2];
						$("#SecurityListZone").get(0).contentWindow.openSecurity(frmMain, id, "CONSOLE_M_SEC_GROUP_OPEN", perminssionName);
					}
				}
			}, 100);
		},
		scrollModel: {
			horizontal: false
		}
	};
	obj.colModel = [{
		title: "分类",
		width: 130,
		dataType: "string",
		dataIndx: "category",
		sortable: false
	}, {
		title: "名称",
		width: 300,
		dataType: "string",
		dataIndx: "name",
		sortable: false
	}, {
		title: "说明",
		width: 439,
		dataType: "string",
		dataIndx: "desc",
		sortable: false
	}, {
		title: "参数",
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
				data: "sid=" + encodeURI(getSid()) + "&cmd=" + cmd
				+ "&currentPage=" + this.curPage + "&limit=" + this.rPP
				+ "&query=" + serchKey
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
	secGrid = $("#liveSecSearchGrid").awsGrid(obj);
	// $(".aws-grid-top.ui-widget-header .aws-grid-title").hide();
	// $(".aws-grid-top.ui-widget-header").show();
	$(".aws-grid-top.ui-widget-header").append("<span id=\"orgclose\" class=\"dlg-close\" onclick=\"closeGrid('1');\" style=\"position:absolute;top:7px;right:7px;\"><i class=\"awsui-iconfont\" style=\"font-size:16px;color:#ACACAD;\"></i></span>");
	var dlg_closeicon = $('<span id="orgclose" class="dlg-close" onclick="closeGrid(\'1\');" style="position:absolute;top:7px;right:7px;"><i class="awsui-iconfont" style="font-size:16px;color:#ACACAD;">&#59134;</i></span>');
	secGrid.append(dlg_closeicon);
	// 选中行的事件
	secGrid.on("awsgridrowselect", function (evt, ui) {
		checkValue();
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		secGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	// 关闭选中行事件
	secGrid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		secGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	//判断是否选中系统管理员组
	var checkValue = function () {
		var selectionArray = secGrid.awsGrid("getRows");
		$(selectionArray).each(function (index, dom) {
			var data = doom.val;
		});
	}
}

function initSecGridKeyPress(e) {
	if (window.event) {
		key = e.keyCode;
	} else if (e.which) {
		key = e.which;
	}
	//alert(key);
	if (key == "27") {
		closeGrid();
	} else {
		var val = $("#buttoneditLiveSearch").val();
		if ($("#liveSecSearchGrid").is(":hidden")) {
			showGrid();
		}
		if (val != "" && val != "搜索 业务模型" && val != "搜索 组织模型" && val != "搜索 权限模型") { //val!=""&&
			var top = $("#buttoneditLiveSearch").offset().top;
			var left = $("#buttoneditLiveSearch").offset().left;
			$("#liveSecSearchGrid").css("top", top + 26);
			$("#liveSecSearchGrid").css("left", left);
			initSecSearchGrid(encodeURI(val), "CONSOLE_M_SEC_OBJECT_SEARCH");
		}
	}
	return false;
}

/** **************************search end********************************** */


