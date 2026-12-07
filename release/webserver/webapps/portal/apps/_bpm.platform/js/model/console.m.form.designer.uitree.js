var tree;
var setting;
//js onload入口
$(document).ready(function () {
	initUITree();
});

//初始化UI树
function initUITree() {
	var params = {};
	params.sid = sid;
	params.cmd = "CONSOLE_M_FORM_DESIGN_UITREEJSON";
	params.formId = parent.$("#formId").val();
	params.pid = "1";
	params.fromItemId = parent.fromItemId;
	params.boName = parent.boName;
	parent.formUtil.doAjax(params, function (json) {
		var data = awsui.decode(json);
		var timer = null;
		setting = {
			dblClickToExpand: true,
			opDefDblClick: true, //双击节点时，是否屏蔽默认的展开节点操作，执行自定义双击事件
			animate: true,
			animateTime: 300,
			sort: true,
			event: {
				onClick: function (node) {
					clearTimeout(timer);
					timer = setTimeout(function () { //在单击事件中添加一个setTimeout()函数，设置单击事件触发的时间间隔
						nodeClick(node);
					}, 300);
				},
				afterLoad: function () {
				},
				afterExpand: function () {
					var hiddenFields = parent.hiddenFields;
					var uiIds = parent.uiIds;
					if (hiddenFields.length > 0) {
						var arr = hiddenFields.split(',');
						for (var item in arr) {
							var name = arr[item];
							$('#tree_icon_' + uiIds[name]).addClass('hidden-icon');
							$('#tree_span_' + uiIds[name]).addClass('hidden-title');
						}
					}
				},
				onDblClick: function (node) {
					clearTimeout(timer);
					nodeDblClick(node);
				},
				beforeExpand: beforeExpendNode
			},
			dataModel: {
				data: data
			}
		};
		var goBoModelFun = function () {
			var node = tree.getSelectedNode();
			var data = {
				"id": "000000000000000" + node.boId,
				"name": node.boTitle,
				"appid": node.appId,
				"type": "BMBO",
                "iconCls": "treeBMBO",
                "iconClsName": "treeBMBO"
			}
			var bmnavigation = parent.parent.parent.$("#bm_navigation");
			if (bmnavigation.length == 0) {
				bmnavigation = parent.parent.$("#bm_navigation");
			}
			bmnavigation.get(0).contentWindow.createViewTabs(data);
			$('#rightMenuPanel').hide();
		}
		setting.contextMenu = {
			items: [
				{text: 查看存储模型, tit: "showBo", method: goBoModelFun, left: 55}
			],
			target: '#rightMenuPanel'
		}
		tree = awsui.tree.init($("#tree"), setting);
		$("#tree").height(parent.$("#panel_datasource").height());
		$("#tree a[tbindex='2']").attr('title', 双击表名打开存储模型);
		//展开根节点
		var nodes = tree.getRootNode();
		for (var i = 0; i < nodes.length; i++) {
			//nodes[i];
			expendNode(tree.getRootNode()[i]);
		}
		;
		$("#tree #tree_ul_3>li a").attr('title', 单击右键打开存储模型);
	}, "text", "./w", parent.parent.$);
};

// 加载树子节点
function beforeExpendNode(treeNode) {
	if (!tree.existsChildren(treeNode.id)) {
		var id = treeNode.id;
		var dataModel = {
			url: "./w?sid=" + sid,
			method: "POST",
			dataType: "text",
			params: {
				formId: parent.$("#formId").val(),
				pid: id,
				cmd: 'CONSOLE_M_FORM_DESIGN_UITREEJSON',
				fromItemId: parent.fromItemId,
				boName: parent.boName
			}
		};
		var childNode = tree.getData(dataModel);
		tree.buildChilren(eval(childNode), treeNode);
		//addButtonListener();
	}
}

//展开节点
function expendNode(treeNode) {
	var itemId = tree.config.treeObj.find("[tbindex='" + treeNode.id + "']");
	tree.expandNode(itemId);
}

//刷新指定节点
function refreshNode(treeNode) {
	var id = treeNode.id;
	var parentTreeNode = tree.getParentNodeById(id);
	refreshParentNode(parentTreeNode);
}

//刷新父节点
function refreshParentNode(parentTreeNode) {
	var pid = parentTreeNode.id;
	var dataModel = {
		url: "./w?sid=" + sid,
		method: "POST",
		dataType: "text",
		params: {
			formId: parent.$("#formId").val(),
			pid: pid,
			cmd: 'CONSOLE_M_FORM_DESIGN_UITREEJSON',
			fromItemId: parent.fromItemId,
			boName: parent.boName
		}
	};
	tree.refreshNode({
		id: pid,
		dataModel: dataModel
	});
}

//鼠标点击事件
function nodeClick(node) {
	//检查当前节点上是否可以执行click 解决第一次在节点上点击编辑事件时冒泡问题
	if (!$("#tree_icon_" + node.id).hasClass('hidden-icon')) {
		if (node.name && node.componentHtml) {
			var tmpUi = parent.$("#designer_ifr").contents().find("#" + node.title);
			if (tmpUi.length > 0) {
				parent.addUIExsitCss(tmpUi);
			}
		}
	}
};

//鼠标双击事件
function nodeDblClick(node) {
	//检查当前节点上是否可以执行click 解决第一次在节点上点击编辑事件时冒泡问题
	if (!$("#tree_icon_" + node.id).hasClass('hidden-icon')) {
		if (!node.pid) {
			var data = {
				"id": "000000000000000" + node.boId,
				"name": node.boTitle,
				"appid": node.appId,
				"type": "BMBO",
                "iconCls": node.iconCls,
                "iconClsName": node.iconClsName
			}
			var bmnavigation = parent.parent.parent.$("#bm_navigation");
			if (bmnavigation.length == 0) {
				bmnavigation = parent.parent.$("#bm_navigation");
			}
			bmnavigation.get(0).contentWindow.createViewTabs(data);
		}
		if (node.name && node.componentHtml) {
			parent.insertEditor(node.name + "|" + node.componentHtml + "|" + node.title, "ui");
		}
	}
};

// 数据源管理
function openDataSourceManager(event) {
	var uuid = parent.getUUID();
	var node = tree.getNodeById("3");
	var w = 700;
	var h = 350;
	//+_uuid
	var url = "./w?sid=" + sid + "&cmd=CONSOLE_M_FORM_DESIGN_MANAGER_DATASOURCE&formDefId=" + parent.$("#formId").val();
	parent.dataDialog = parent.openDialog("subSheet", "BO" + 模型, w, h, url, undefined, function () {
		addDataSource(node);
	});
	event.stopPropagation();
}

//添加表单动作
function addDataSource(parentNode) {
	var win = parent.$("#" + parent.FrmDialog.name()).get(0).contentWindow;
	var clients = "";
	var templateFile = {};
	var theme = {};
	parent.parent.$("#tabs").children().children("div[index*='AWS_FormModel_Page_']").each(function () {
		var iframeId = $(this).attr("index");
		var iframeWin = parent.parent.$("#" + iframeId).get(0).contentWindow;
		var content = parent.parent.$("#" + iframeId).contents().find("#formName").val();
		var themeAppId = iframeWin.currentThemeAppId;
		var client = iframeWin.clientType;
		if (client == "pc") {
			content += ".htm";
		} else if (client == "mobile") {
			content += "_m.htm";
		} else {
			content += "_t.htm";
		}
		templateFile[client] = content;
		theme[client] = themeAppId;
	});
	var datas = win.getGridData();
	var client = parent.clientType;
	if (datas) {
		var params = {};
		params.sid = win.sid;
		params.cmd = "CONSOLE_M_FORM_DESIGN_ADD_DATASOURCE_ACTION";
		params.formDefId = win.formDefId;
		params.boModelId = win.selectBoId;
		params.modifyData = datas;
		params.client = client;
		params.formName = parent.$("#formName").val();
		parent.formUtil.doAjax(params, function (r) {
			if (r.result == "ok") {
				if (parentNode) {
					//展开父节点
					expendNode(parentNode);
					//刷新父节点
					refreshParentNode(parentNode);
				}
				parent.subMap = r.data.subMap;
				parent.subMapCopy = r.data.subMapCopy;
				parent.subcont = r.data.count;
			}
			// parent.parent.$.simpleAlert(r.msg, r.result, 2000);
			//刷新外部formlist列表
			var win = parent.parent.parent.$("#bm_navigation").contents().find("#AWS_BM_Main_Workspace_Frame_ID").get(0).contentWindow;
			//win.location=win.location.href+"&tmp"+Math.random();
			if (parent.crateType == "Bo") {
				//获取平台默认风格触发自动生成
				var appDiv = parent.$("div[class='apply']").first();
				var appDiv = parent.$("input[id^='" + parent.currentThemeAppId + "']").parent();
				var btn = appDiv.children("div").children("button");
				parent.autoBuildHtml(btn);
			} else {
				parent.parent.loadForm();
			}
		}, "json", "./jd", parent.parent.$);
		parent.FrmDialog.close();
	} else if (datas == undefined) {
		parent.FrmDialog.close();
	}
}

String.prototype.replaceAll = function (reallyDo, replaceWith, ignoreCase) {
	if (!RegExp.prototype.isPrototypeOf(reallyDo)) {
		return this.replace(new RegExp(reallyDo, (ignoreCase ? "gi" : "g")), replaceWith);
	} else {
		return this.replace(reallyDo, replaceWith);
	}
};
