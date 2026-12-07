var treeObj;
var appId = "";
$(document).ready(function() {
	$(window).layout({
		left: {
			target: "#leftDiv",
			closable: false
		},
		right: {
			target: "#rightDiv"
		},
		separater: {
			target: "#separaterDiv"
		}
	});
	if (openType == 'process'||openType == 'processDef') {
		$("#leftDiv").hide();
		$("#rightDiv").css({
			left: '0px',
			width: '100%'
		});
		$("#separaterDiv").hide();
		//窗口发生变化的时候
		$(window).off("resize.layout").on("resize.layout", function () {
			$("#rightDiv").css({
				// width: window.innerWidth,
				left: 0
			});
			$("#rightDiv").css({
				height: window.innerHeight,
				top: 0
			});
		});
	}
    var treeDataUrl = "./w?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=CONSOLE_PRM_TREE_DATA_JSON";
    var setting = {
        showIcon : true,
        dblClickToExpand : true,
        event : {
            onClick : onTreeClick,
            beforeExpand : getChildren
        },
        dataModel : {
            url : treeDataUrl,
            method : "GET",
            dataType : "text",
            params : {
                requestType : 'BMroot',
                param1 : 0,
                param2 : '',
                param3 : ''
            }
        }
    };
    treeObj = awsui.tree.init($("#navTree"), setting);
    treeObj.focusNode("root");
    //加载右侧页面
    $('#mainFrame').attr("src", "./w?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=CONSOLE_PRM_MAIN_OPEN&appId=" + appId);
});
function getChildren(treeNode) {
    var nodeId = treeNode.id.substring(15);
    if (treeNode.type == 'root') {
        treeObj.setting.dataModel.params.appId = '';
        treeObj.setting.dataModel.params.requestType = 'root';
        treeObj.setting.dataModel.params.param1 = "0";
        treeObj.setting.dataModel.params.param2 = "";
    } else if (treeNode.type == 'BMApp') {
        treeObj.setting.dataModel.params.appId = treeNode.appid;
        treeObj.setting.dataModel.params.requestType = treeNode.type;
        treeObj.setting.dataModel.params.param1 = nodeId;
        treeObj.setting.dataModel.params.param2 = treeNode.appid;
    } else if (treeNode.type == 'BMCategory') {
        treeObj.setting.dataModel.params.appId = treeNode.appid;
        treeObj.setting.dataModel.params.requestType = 'BMCategory';
        treeObj.setting.dataModel.params.param1 = treeNode.name;
        treeObj.setting.dataModel.params.param2 = treeNode.appid;
    } else if (treeNode.type == 'BMPDGroup') {
        treeObj.setting.dataModel.params.appId = treeNode.appid;
        treeObj.setting.dataModel.params.requestType = 'BMPDGroup';
        treeObj.setting.dataModel.params.param1 = treeNode.groupId;
        treeObj.setting.dataModel.params.param2 = treeNode.appid;
    } else if (treeNode.type == 'BMPD') {
        treeObj.setting.dataModel.params.appId = treeNode.appid;
        treeObj.setting.dataModel.params.requestType = 'BMPD';
        treeObj.setting.dataModel.params.param1 = treeNode.processDefId;
    }
    if (treeNode.open != null) {
        var result = treeObj.getData(treeObj.setting.dataModel);
        treeObj.buildChilren(result, treeNode);
    }
}

/*click节点，main页面查询*/
function getParam1(treeNode){
    var param1 = "";
    if (treeNode.type == 'root') {
        param1 = "";
    } else if (treeNode.type == 'BMApp') {
        param1 = treeNode.id;
    } else if (treeNode.type == 'BMCategory') {
        param1 = treeNode.name;
    } else if (treeNode.type == 'BMPDGroup') {
        param1 = treeNode.groupId;
    } else if (treeNode.type == 'BMPD') {
        param1 = treeNode.processDefId;
    } else if (treeNode.type == 'BMTask') {
        param1 = treeNode.taskId;
    }
    return param1;
}
function onTreeClick(treeNode) {
    if ('root' == treeNode.type) {
        $.confirm({
            title: "请确认",
            content: "业务模型库的查询可能比较耗时，继续吗",
            onConfirm: function () {
                treeClickCallback(treeNode);
            },
            onCancel: function () {
            }
        });
    }
    else {
        treeClickCallback(treeNode);
    }
}

function treeClickCallback(treeNode) {
    if (treeNode.appid) {
        appId = treeNode.appid;
    }
    var param1 = getParam1(treeNode);
    var index = $('#mainFrame')[0].contentWindow.prmTabs.getCurrentTab().attr("index");
    if (index == 'nav-tab-overview') {
        if (treeNode.type != 'BMTask') {
            //加载右侧页面
            $('#mainFrame').contents().find('#homeFrame')[0].contentWindow.statData(treeNode.type, param1);
            $('#mainFrame').contents().find('#homeFrame').contents().find("#treeNodeId:first").val(treeNode.id);
            //修改title
            // $('#mainFrame').contents().find('#homeFrame').contents().find("#processBarTitle:first,#taskBarTitle:first").text(treeNode.processName);
        } else {
            turnOnTaskInst(treeNode);
        }
    } else if (index == 'nav-tab-process_inst') {//调用相关tab的查询和表单重置
        if (treeNode.type != 'BMTask') {
            $('#mainFrame').contents().find('#processInstFrame')[0].contentWindow.processInstSearch(null, treeNode.type, param1);
            $('#mainFrame').contents().find('#processInstFrame')[0].contentWindow.resetCondition();
            //改变导航显示
            var treeNodeType = treeObj.getSelectedNode().type;
            var treePath = getTreePath(treeNode);
            if (isProcessListShowDW === false && ("root" == treeNodeType || "BMApp" == treeNodeType || "BMCategory" == treeNodeType)) {
                treePath += '（不显示DW）';
            }
            $('#mainFrame').contents().find('#processInstFrame').contents().find("#treePath:first").html(treePath);
            $('#mainFrame').contents().find('#processInstFrame').contents().find("#treeNodeId:first").val(treeNode.id);
        } else {//点击具体节点
            //切换到'任务实例'查询
            turnOnTaskInst(treeNode);
        }
    } else if (index == 'nav-tab-task_inst') {
        $('#mainFrame').contents().find('#taskInstFrame')[0].contentWindow.taskInstSearch(null, treeNode.type, param1);
        $('#mainFrame').contents().find('#taskInstFrame')[0].contentWindow.resetCondition();
        //改变导航显示
        $('#mainFrame').contents().find('#taskInstFrame').contents().find("#treePath:first").html(getTreePath(treeNode));
        $('#mainFrame').contents().find('#taskInstFrame').contents().find("#treeNodeId:first").val(treeNode.id);
    } else if (index == 'nav-tab-userclaimtask_inst') {
        $('#mainFrame').contents().find('#claimInstFrame')[0].contentWindow.claimInstSearch(null, treeNode.type, param1);
        $('#mainFrame').contents().find('#claimInstFrame')[0].contentWindow.resetCondition();
        //改变导航显示
        $('#mainFrame').contents().find('#claimInstFrame').contents().find("#treePath:first").html(getTreePath(treeNode));
        $('#mainFrame').contents().find('#claimInstFrame').contents().find("#treeNodeId:first").val(treeNode.id);
    } else if (index == 'nav-tab-extension_inst') {
        $('#mainFrame').contents().find('#extInstFrame')[0].contentWindow.extensionInst(treeNode.type, param1);
        $('#mainFrame').contents().find('#extInstFrame')[0].contentWindow.resetCondition();
        //改变导航显示
        $('#mainFrame').contents().find('#extInstFrame').contents().find("#treePath:first").html(getTreePath(treeNode));
        $('#mainFrame').contents().find('#extInstFrame').contents().find("#treeNodeId:first").val(treeNode.id);
    }
}
function getTreePath(treeNode) {
    var treePath = '';
    var treePathArray = new Array();
    for (var i = 0; treeNode != null && treeObj.getNodeLevel(treeNode.id) >= 0; i++) {
        treePathArray[i] = treeNode.name;
		treeNode = treeObj.getParentNodeById($.escapeSelector(treeNode.id));
    }
    for (var i = treePathArray.length - 1; i >= 0; i--) {
        treePath += treePathArray[i];
        if (i != 0) {
            treePath += "&nbsp;<span style='color:#0066cc;'>&raquo;</span>&nbsp;";
        }
    }
    return treePath;
}

//选中对应的node
function selectNodeById(id) {
    //默认选中'流程库'节点
    treeObj.focusNode(id);
}

//获取根节点的tid
function getRootId() {
    return "root";
}

function turnOnTaskInst(treeNode) {
    if ($('#mainFrame').contents().find('#taskInstFrame:first').attr('src') == null) {
        //页面加载完成后的操作
        $('#mainFrame').contents().find('#taskInstFrame:first').bind('load', function() {
            doSearch(treeNode);
            //取消绑定
            $('#mainFrame').contents().find('#taskInstFrame:first').unbind('load');
        });
    } else {
        doSearch(treeNode);
    }

    //切换到任务tab
    // $('#mainFrame')[0].contentWindow.prmTabs.focusTab("nav-tab-task_inst");

    $('#mainFrame').contents().find("#prmTabs div[index=nav-tab-task_inst]").trigger("click");
}

function doSearch(treeNode) {
    //执行查询
    $('#mainFrame').contents().find('#taskInstFrame')[0].contentWindow.taskInstSearch(null, treeNode.type, getParam1(treeNode));
    $('#mainFrame').contents().find('#taskInstFrame')[0].contentWindow.resetCondition();
    //改变导航显示
    $('#mainFrame').contents().find('#taskInstFrame').contents().find("#treePath:first").html(getTreePath(treeNode));
    $('#mainFrame').contents().find('#taskInstFrame').contents().find("#treeNodeId:first").val(treeNode.id);
    // //选中节点
    // treeObj.selectNode(treeNode.id);
}