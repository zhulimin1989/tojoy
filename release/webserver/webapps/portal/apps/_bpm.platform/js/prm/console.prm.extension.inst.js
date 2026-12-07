var prmTabs;
$(document).ready(function () {
    $('#prmTabs-content').height($(window).height() - $('#prmTabs-content').offset().top - 45);
    prmTabs = awsui.tabs.init($("#prmTabs"), {
        contentPanel: $("#prmTabs-content"),
        tabPosition: "bottom",
        onClick: function (clickedTab, isSearch) {
            var index = clickedTab.index;
            if (index == 'nav-tab-migrate') {
                if ($("#migrateFrame").attr('src') == null || $("#migrateFrame").attr('src') == '') {
					$("#migrateFrame").attr('src', "./w?sid=" + $('#sid').val() + "&cmd=com.actionsoft.apps.prm.migrate.main");
                } else {
                    $("#migrateFrame")[0].contentWindow.migrateFun(parent.parent.treeObj.getSelectedNode().type, parent.parent.getParam1(parent.parent.treeObj.getSelectedNode()));
                }
            } else if (index == 'nav-tab-remove') {
                if ($("#removeFrame").attr('src') == null || $("#removeFrame").attr('src') == '') {
                    $("#removeFrame").bind('load', function () {
                        if (isSearch == undefined) {
                            //默认查询一次
                            $("#removeFrame")[0].contentWindow.removeInstSearch(parent.parent.treeObj.getSelectedNode().type, parent.parent.getParam1(parent.parent.treeObj.getSelectedNode()));
                        } else if (isSearch == 'false') {
                            //此种情况不需要默认查询
                        }
                    });
					$("#removeFrame").attr('src', "./w?sid=" + $('#sid').val() + "&cmd=com.actionsoft.apps.prm.remove.main");
                } else {
                    //查询
                    $("#removeFrame")[0].contentWindow.removeInstSearch(parent.parent.treeObj.getSelectedNode().type, parent.parent.getParam1(parent.parent.treeObj.getSelectedNode()));
                }
            } else if (index == 'com.actionsoft.apps.prm.archive') {
                if ($("#archiveFrame").attr('src') == null || $("#archiveFrame").attr('src') == '') {
                    $("#archiveFrame").bind('load', function () {
                        // if (isSearch == undefined) {
                        // 	//默认查询一次
                        // 	$("#removeFrame")[0].contentWindow.removeInstSearch(parent.parent.treeObj.getSelectedNode().type, parent.parent.getParam1(parent.parent.treeObj.getSelectedNode()));
                        // } else if (isSearch == 'false') {
                        // 	//此种情况不需要默认查询
                        // }
                    });
                    $("#archiveFrame").attr('src', "./w?sid=" + $('#sid').val() + "&cmd=" + clickedTab.homeCmd);
                } else {
                    $("#archiveFrame").attr('src', "./w?sid=" + $('#sid').val() + "&cmd=" + clickedTab.homeCmd);
                    //查询
                    //$("#removeFrame")[0].contentWindow.removeInstSearch(parent.parent.treeObj.getSelectedNode().type, parent.parent.getParam1(parent.parent.treeObj.getSelectedNode()));
                }
            }
            return true;
        }
    });
    if (migrateApp != "") {
        prmTabs.addTab({
            item: {
                title: "流程任务批量转移",
                index: "nav-tab-migrate"
            },
            close: false
        });
    }
    if (removeApp != "") {
        prmTabs.addTab({
            item: {
                title: "实例数据批量删除",
                index: "nav-tab-remove"
            },
            close: false
        });
    }
    if (extensionList.length == 3) {
        var obj = extensionList[2];
        prmTabs.addTab({
            item: {
                title: obj.appName,
                index: obj.index,
                homeCmd: obj.homeCmd
            },
            close: false
        });
    }
    prmTabs.focusTab("nav-tab-" + firstAppName);
	$("#" + firstAppName + "Frame").attr('src', "./w?sid=" + $('#sid').val() + "&cmd=com.actionsoft.apps.prm." + firstAppName + ".main");
});
var migrateApp;
var removeApp;
var firstAppName;
function extensionInst(requestType_p, param_p) {//alert(start_p+"="+ requestType_p+"="+ param_p+"="+ isCondition);
    var currentTab = prmTabs.getCurrentTab();
    var index = currentTab.attr("index");
    if (index == 'nav-tab-migrate') {
        $("#migrateFrame")[0].contentWindow.migrateFun(requestType_p, param_p);
    } else if (index == 'nav-tab-remove') {
        //查询
        $("#removeFrame")[0].contentWindow.removeInstSearch(requestType_p, param_p, null);
    }
}
//重置表单
function resetCondition() {
    document.frmMain.reset();
    /*$('#controlState').customSelect("");

     $('#navigationIntervalStart,#navigationIntervalEnd').text('');
     $('#dateInterval').val('');
     //侵入组建式写法，默认初始清空
     $('#emptyButton').trigger('click');*/
}
function resizeWin() {
    $('#prmTabs-content').height($(window).height() - $('#prmTabs-content').offset().top - 45);
}
