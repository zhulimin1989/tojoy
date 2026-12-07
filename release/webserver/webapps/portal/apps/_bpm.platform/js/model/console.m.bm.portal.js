var bmtabs;
$(document).ready(function () {
    $(window).layout({
        right: {
            target: "#center"
        }
    });
    bmtabs = awsui.tabs.init($("#awsui-tabs"), {
        contentPanel: $("#awsui-tabs-content"),
        onCloseTab: function (obj) {
            //更新流程checkout
            try {
                var msg = parent.confirmWhenExit(obj, undefined);
                if (msg) {
                    if (confirm(msg)) {
                        parent.exitCallBack();
                        return true;
                    } else {
                        return false;
                    }
                }
            } catch (e) {
            }
            if (obj.prev()) {
                bmtabs.focusTab(obj.prev().attr("index"));
            }
            //更新表单的checkout
            //try {
            //	parent.exitFormCallBack();
            //} catch(e) {
            //}
            //if (getExplorer() == "IE" || getExplorer() == "Firefox") {
            //	reloadPreForm(obj);
            //}
            return true;
        },
        onClick: function (obj) {
            /*if (getExplorer() == "IE" || getExplorer() == "Firefox") {
                reloadForm(obj);
            }*/
            return true;
        }
    });
    addTab($("#bm_navigation"), 导航, 'bm_navigation', encodeURI("./w?sid=" + sessionId + "&cmd=CONSOLE_M_BM_NAVIGATION&createNewModelByAppId=" + createNewModelByAppId));
    bmtabs.focusTab('bm_navigation');

    //添加默认的tab
    function addTab(obj, title, index, url) {
        obj.attr("src", url);
        var setting = {
            item: {
                title: title,
                index: index,
                type: 'iframe'
            },
            close: false
        };
        obj.appendTo(bmtabs.tabContentPanel);
        bmtabs.addTab(setting, function () {
        });
    };
});

/**
 *重新刷新表单设计界面  解决多页签切换后页面错乱问题
 */
function reloadForm(obj) {
    var index = obj.index;
    var parentIframe = $("iframe[index='" + index + "']");
    var iframe = parentIframe.contents().find("iframe[name^='AWS_FormModel_Page_']");
    if (iframe.length > 0) {
        iframe.get(0).contentWindow.location = iframe.get(0).contentWindow.location;
    }
}

//关闭时重新装载之前的iframe
function reloadPreForm(obj) {
    var index = obj.attr("index");
    var preObj = $("div[index='" + index + "']").prev();
    var ind = preObj.attr("index");
    var parentIframe = $("iframe[index='" + ind + "']");
    var iframe = parentIframe.contents().find("iframe[name^='AWS_FormModel_Page_']");
    if (iframe.length > 0) {
        iframe.get(0).contentWindow.location = iframe.get(0).contentWindow.location;
    }
}

/*
 title: tab 名字
 index: tabid
 url : url
 icon :tab icon 未实现
 framename: frame名字
 refresh: 是否刷新未实现
 */
function createViewTab(index, title, icon, url, frameName, refresh) {
    var setting = {
        item: {
            title: title,
            index: index,
            type: 'iframe'
        },
        close: true
    };
    if (bmtabs.tabContentPanel.find(".awsui-layout-iframe[index=" + index + "]").length) {
        bmtabs.focusTab(index);
        bmtabs.setTitle(index, title);
        return;
    }
    var html = $("<iframe allowfullscreen='true' scrolling='no' webkitallowfullscreen='true' name='" + frameName + "' index=" + index + " class='awsui-layout-iframe' frameborder='0' height='100%' width='100%'></iframe>").appendTo(bmtabs.tabContentPanel);
    html.attr("src", url);
    bmtabs.addTab(setting, function () {
    });
}

function setCurrentTabName(tabTitle) {
    var currentTab = bmtabs.getCurrentTab();
    bmtabs.setTitle(currentTab.attr('index'), tabTitle);
}

//设置指定index的tab name，仅表单设计器调用
function setFormTabNameByIndex(tabTitle) {
    var currentTab = bmtabs.getCurrentTab();
    bmtabs.setTitle(currentTab.attr('index'),"<i class='awsui-iconfont' style='color:#57c6bc;font-size: 16px;padding-right: 5px;'>&#xe706;</i>" + tabTitle);
}

//设置指定index的tab name，仅字典设计器调用
function setDictionaryTabNameByIndex(tabTitle, type) {
    var iconStr = "<i class='awsui-iconfont' style='color:#fb9a66;font-size: 16px;padding-right: 5px;'>&#xe7dc;</i>";
    if (typeof (type) != 'undefined' && type == 'createCD') {//参考录入
        iconStr = "<i class='awsui-iconfont' style='color:#f87b79;font-size: 16px;padding-right: 5px;'>&#59063;</i>";
    }
    var currentTab = bmtabs.getCurrentTab();
    bmtabs.setTitle(currentTab.attr('index'), iconStr + tabTitle);
}

//设置指定index的tab name，仅流程设计器调用
function setTabNameByIndex(index, tabTitle,iconFontColor,iconFontCode) {
    if(typeof(iconFontColor) == "undefined"){
        iconFontColor = "#73abec";
    }
    if(typeof(iconFontCode) == "undefined"){
        iconFontCode = "&#58981;";
    }
    if (typeof index == 'string' && index != null) {
        bmtabs.setTitle(index, "<i class='awsui-iconfont' style='color:"+iconFontColor+";font-size: 16px;padding-right: 5px;'>"+iconFontCode+"</i> " + tabTitle);
    } else {
        bmtabs.setTitle(bmtabs.getCurrentTab().attr('index'), "<i class='awsui-iconfont' style='color:"+iconFontColor+";font-size: 16px;padding-right: 5px;'>"+iconFontCode+"</i> " + tabTitle);
    }
}

//设置指定index的tab name，仅DMN设计器调用
function setDmnTabNameByIndex(index, tabTitle) {
    if (typeof index == 'string' && index != null) {
        bmtabs.setTitle(index, "<i class='awsui-iconfont' style='color:#57c3e6;font-size: 16px;'>&#xe8e7;</i> " + tabTitle);
    } else {
        bmtabs.setTitle(bmtabs.getCurrentTab().attr('index'), "<i class='awsui-iconfont' style='color:#57c3e6;font-size: 16px;'>&#xe8e7;</i> " + tabTitle);
    }
}

//设置指定index的tab name，仅仪表盘DS调用
function setDSTabNameByIndex(index, tabTitle, iconCode, iconColor) {
    let code = '&#xe8e8;';
    let color = '#ab74f5';
    if (typeof iconCode !== 'undefined' && iconCode != null && iconCode.length > 0) {
        code = iconCode;
    }
    if (typeof iconColor !== 'undefined' && iconColor != null && iconColor.length > 0) {
        color = iconColor;
    }
    if (typeof index == 'string' && index != null) {
        bmtabs.setTitle(index, "<i class='awsui-iconfont' style='color:" + color + ";font-size: 16px;padding-right: 5px;'>" + code + "</i> " + tabTitle);
    } else {
        bmtabs.setTitle(bmtabs.getCurrentTab().attr('index'), "<i class='awsui-iconfont' style='color:" + color + ";font-size: 16px;padding-right: 5px;'>" + code + "</i> " + tabTitle);
    }
}

function closeCurrentTab() {
    var currentTab = bmtabs.getCurrentTab();
    bmtabs.closeTab(currentTab.attr('index'));
}

//用于列表删除模型时,关闭模型已经打开的tabs uuids以空格连接
function closeModelTab(uuids) {
    var arr = uuids.split(" ");
    for (var i = 0; i < arr.length; i++) {
        bmtabs.closeTab(arr[i]);
    }
}

//特殊场景请自行添加逻辑
function refreshNavAndList(searchKeyParam) {
    try {
        var win = document.getElementById('bm_navigation').contentWindow;
        try {
            //bm_navigation.AWS_BM_Main_Workspace_Frame_ID.location.href = bm_navigation.AWS_BM_Main_Workspace_Frame_ID.location.href;
            win.AWS_BM_Main_Workspace_Frame_ID.location.href = win.AWS_BM_Main_Workspace_Frame_ID.location.href;
        } catch (e) {
        }
        if (typeof win.refreshNode != 'undefined' && win.refreshNode != null) {
            //流程组改名时
            if (win.refreshNode.type == 'BMPDGroup' && typeof searchKeyParam != 'undefined' && searchKeyParam != '') {
                var parentNode = win.bmtree.getNodeById(win.refreshNode.pid);
                win.refreshNode.name = searchKeyParam;
                win.bmtree.refreshNodeById(win.refreshNode);
                //不好使
            } else {
                win.loadChildNode(win.refreshNode, 'reload');
                // if (win.refreshNode.type == 'BMPDGroup') {
                // 	win.loadChildNode(win.refreshNode, 'reload');
                // } else {
                // 	var currentNode = win.bmtree.getSelectedNode(); !!!居然都指定refreshnode了为什么还要刷新选择的
                // 	if (typeof currentNode != 'undefined') {
                // 		win.loadChildNode(currentNode, 'reload');
                // 	}
                // }
            }
        } else {
            //刷新树节点
            var currentNode = win.bmtree.getSelectedNode();
            if (typeof currentNode != 'undefined') {
                if (currentNode.hasOwnProperty('open')) {
                    if (typeof searchKeyParam != 'undefined' && searchKeyParam != '') {
                        var parentNode = win.bmtree.getNodeById(currentNode.pid);
                        win.loadChildNode(parentNode, 'reload');
                    } else {
                        win.loadChildNode(currentNode, 'reload');
                    }
                } else {
                    if (currentNode.type == "BMDWCategory") {
                        return;
                    }
                    var parentNode = win.bmtree.getNodeById(currentNode.pid);
                    win.loadChildNode(parentNode, 'reload');
                }
            }
        }
    } catch (e) {
    }
}

//流程复制
function refreshProcessList(processDefId) {
    try {
        var win = document.getElementById('bm_navigation').contentWindow;
        try {
            win.AWS_BM_Main_Workspace_Frame_ID.location.href = win.AWS_BM_Main_Workspace_Frame_ID.location.href;
        } catch (e) {
        }
        if (processDefId != undefined && processDefId != '') {
            var node = win.bmtree.getNodeById("AWS_NODE_WF_ID_" + processDefId);
            if (node != undefined && node.pid != '') {
                var proGroupNode = win.bmtree.getNodeById(node.pid);
                if (proGroupNode != undefined && proGroupNode.pid != '') {
                    var parentNode = win.bmtree.getNodeById(proGroupNode.pid);
                    win.loadChildNode(parentNode, 'reload');
                }
            }
        }
    } catch (e) {
    }
}

// 刷新树节点
function refreshCurrentTreeNode(nodeId, type) {
    var win = document.getElementById('bm_navigation').contentWindow;
    if (typeof nodeId != 'undefined' && nodeId != null && typeof type == 'string') {
        switch (type) {
            case 'bo':
                nodeId += 'AWS_NODE_BO_ID_';
                break;
            case 'fm':
                nodeId += 'AWS_NODE_FM_ID_';
                break;
            case 'rp':
                nodeId += 'AWS_NODE_RP_ID_';
                break;
            case 'dw':
                nodeId += 'AWS_NODE_UV_ID_';
                break;
            case 'pd':
                nodeId += 'AWS_NODE_WF_ID_';
                break;
            case 'pdg':
                nodeId += 'AWS_NODE_WG_WF_';
                break;
            default:
                $.simpleAlert('刷新失败未找到节点【' + nodeId + '】', 'info', 2000, {
                    model: true
                });
        }
        win.loadChildNode(win.bmtree.getNodeById(nodeId), 'reload');
    }
}
