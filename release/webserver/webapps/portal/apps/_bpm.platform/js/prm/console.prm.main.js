var prmTabs;
$(document).ready(function () {
	if (parent.window.openType == 'process'||parent.window.openType == 'processDef') {
		if (hasActiveBPA) {
			$("#designer_tab .tab3").show();
		}
		$("#designer_tab").show();
	}
	prmTabs = awsui.tabs.init($("#prmTabs"), {
		contentPanel: $("#prmTabs-content"),
		onClick: function (clickedTab, isSearch) {
			var param1 = parent.getParam1(parent.treeObj.getSelectedNode());
			var index = clickedTab.index;
			try {
				$("#taskInstFrame").contents().find('.allchk').removeClass("allchk");
			} catch (e) {
			}
			try {
				$("#processInstFrame").contents().find('.allchk').removeClass("allchk");
			} catch (e) {
			}
			if (index == 'nav-tab-overview') {
				if ($("#homeFrame").attr('src') == null || $("#homeFrame").attr('src') == '') {
					$("#homeFrame").attr('src', "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_PRM_MAIN_HOME_OPEN&appId=" + parent.appId);
				} else {
					try {
						var parentName = parent.window.name;
						if (parentName && parentName.indexOf("AWS_BM_Tab_WF") > -1) {
							try {
								$("#homeFrame")[0].contentWindow.statData("BMPD", parent.processDefId,'');
							} catch (e) {
								$("#homeFrame")[0].statData("BMPD", parent.processDefId);
							}
						} else {
                            var param2 = '';
                            if (parent.treeObj.getSelectedNode().type == 'BMTask') {
                                param2 = parent.treeObj.getSelectedNode().pid;
                            }
                            try {
                                $("#homeFrame")[0].contentWindow.statData(parent.treeObj.getSelectedNode().type, param1, param2);
                            } catch (e) {
                                $("#homeFrame")[0].statData(parent.treeObj.getSelectedNode().type, param1, param2);
                            }
						}
					} catch (e) {

					}
				}
				// if (parent.openType == 'process') {
				$("#claimCount").hide();
				// $('#homeFrame').contents().find("#processBarTitle:first,#taskBarTitle:first").text(parent.treeObj.getSelectedNode().processName);
			} else if (index == 'nav-tab-process_inst') {

				//判断是否是选中的task节点，如果是则选中父节点
				if (parent.treeObj.getSelectedNode().type == 'BMTask') {
					parent.treeObj.focusNode(parent.treeObj.getParentNodeById(parent.treeObj.getSelectedNode().id).id);
				}
				if ($("#processInstFrame").attr('src') == null || $("#processInstFrame").attr('src') == '') {
					$("#processInstFrame").attr('src', "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_PRM_MAIN_PROCESSINST_OPEN");
				} else {
					var treeNodeType = parent.treeObj.getSelectedNode().type;
					var treePath = parent.getTreePath(parent.treeObj.getSelectedNode());
					if (parent.isProcessListShowDW === false && ("root" == treeNodeType || "BMApp" == treeNodeType || "BMCategory" == treeNodeType)) {
						treePath += '（' + 不显示DW + '）';
					}
					$('#processInstFrame').contents().find("#treePath:first").html(treePath);
					if ("root" != parent.treeObj.getSelectedNode().type) {//左侧树选中根节点时不默认加载
						$("#processInstFrame")[0].contentWindow.processInstSearch(null, parent.treeObj.getSelectedNode().type, param1, true);
					}
				}
				$("#claimCount").hide();
			} else if (index == 'nav-tab-task_inst') {
				if ($("#taskInstFrame").attr('src') == null || $("#taskInstFrame").attr('src') == '') {
					$("#taskInstFrame").attr('src', "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_PRM_MAIN_TASKINST_OPEN&appId=" + parent.appId);
				} else {
					$('#taskInstFrame').contents().find("#treePath:first").html(parent.getTreePath(parent.treeObj.getSelectedNode()));
					if ("root" != parent.treeObj.getSelectedNode().type) {//左侧树选中根节点时不默认加载
						$("#taskInstFrame")[0].contentWindow.taskInstSearch(null, parent.treeObj.getSelectedNode().type, param1, true);
					}
				}
				$("#claimCount").hide();
			} else if (index == 'nav-tab-userclaimtask_inst') {
				$("#claimCount").show();
				//获取无人执行Tab的总数
				/*
				// awsui.ajax.request({
				//     type: "POST",
				//     url: "./jd?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=CONSOLE_PRM_CLAIMINST_COUNT_QUERY",
				//     data: "requestType=" + treeNode.type + "&param1=" + encodeURIComponent(param1) + "&appId=" + appId,
				//     dataType: "json",
				//     success: function (ro) {
				//         $('#mainFrame').contents().find("#claimCount:first").text(ro.data.claimCount);
				//     }
				// });
				此段注释代码是从console.prm.portal.js移植过来的，本意是在其他tab不查询无人执行总数
				*/
				if ($("#claimInstFrame").attr('src') == null || $("#claimInstFrame").attr('src') == '') {
					$("#claimInstFrame").attr('src', "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_PRM_MAIN_CLAIMINST_OPEN");
				} else {
					$('#claimInstFrame').contents().find("#treePath:first").html(parent.getTreePath(parent.treeObj.getSelectedNode()));
					if ("root" != parent.treeObj.getSelectedNode().type) {//左侧树选中根节点时不默认加载
						$("#claimInstFrame")[0].contentWindow.claimInstSearch(null, parent.treeObj.getSelectedNode().type, param1, true);
					}
				}
			} else if (index == 'nav-tab-extension_inst') {
				$("#claimCount").hide();
				if ($("#extInstFrame").attr('src') == null || $("#extInstFrame").attr('src') == '') {
					$("#extInstFrame").bind('load', function () {
						$('#extInstFrame').contents().find("#treePath:first").html(parent.getTreePath(parent.treeObj.getSelectedNode()));
						if (isSearch == undefined) {
							//默认查询一次
							$("#extInstFrame")[0].contentWindow.extensionInst(parent.treeObj.getSelectedNode().type, param1);
						} else if (isSearch == 'false') {
							//此种情况不需要默认查询
						}
						$("#extInstFrame").unbind('load');
					});
					$("#extInstFrame").attr('src', "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_PRM_MAIN_EXTENSION&appId=" + parent.appId);
				} else {
					$('#extInstFrame').contents().find("#treePath:first").html(parent.getTreePath(parent.treeObj.getSelectedNode()));
					if ("root" != parent.treeObj.getSelectedNode().type) {//左侧树选中根节点时不默认加载
						$("#extInstFrame")[0].contentWindow.extensionInst(parent.treeObj.getSelectedNode().type, param1);
					}
				}
			}
			return true;
		}
	});
	prmTabs.addTab({
		item: {
			title: 流程实例,
			index: "nav-tab-process_inst"
		},
		close: false
	});
	prmTabs.addTab({
		item: {
			title: 任务实例,
			index: "nav-tab-task_inst"
		},
		close: false
	});
	prmTabs.addTab({
		item: {
			title: 无执行人 + "<span id='claimCount' class='operation' style='background-color:#df5555;display: none;'>" + initClaimCount + "</span>",
			index: "nav-tab-userclaimtask_inst"
		},
		close: false
	});
	prmTabs.addTab({
		item: {
			title: 首页,
			index: "nav-tab-overview"
		},
		close: false
	});
	if (extensionIframe != "" && extensionIframe != null) {
		if (parent.window.openType == 'process') {
		} else {
			prmTabs.addTab({
				item: {
					title: 扩展工具,
					index: "nav-tab-extension_inst"
				},
				close: false
			});
		}
	}
	prmTabs.focusTab("nav-tab-process_inst");
	$(window).layout({
		head: {
			target: "#headDiv"
		},
		right: {
			target: "#rightDiv"
		}
	});
	$("#processInstFrame").attr('src', "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_PRM_MAIN_PROCESSINST_OPEN");
	if (parent.openType == 'process') {
		$("#claimCount").hide();
	}
});

function changeTab(indx) {
	if (indx == 1) {
		var newsrc = "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_M_PROCESS_DESIGNER_PORTAL";
		newsrc += "&processDefId=" + parent.processDefId;
		newsrc += "&categoryName=" + encodeURI(parent.categoryName);
		newsrc += "&processGroupId=" + parent.processGroupId;
		newsrc += "&processGroupName=" + encodeURI(parent.processGroupName);
		newsrc += "&isSupport=true";
		newsrc += "&appId=" + parent.appId;
		parent.window.location.href = newsrc;
	} else {
		parent.window.location.href = "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.coe.bpa_console_process&processDefVerId=" + parent.processDefVersionId;
	}


}

function selectTreeNode(index) {
	//取到对应页面的导航，相应选中左侧树的节点
	if (index == 'nav-tab-overview') {
		var treeNodeId = $('#homeFrame').contents().find("#treeNodeId:first").val();
		if (treeNodeId == null || treeNodeId == '') {
			treeNodeId = parent.getRootId();
		}
		parent.selectNodeById(treeNodeId);
	} else if (index == 'nav-tab-process_inst' && $("#processInstFrame").attr('src') && $("#processInstFrame").attr('src') != '') {
		var treeNodeId = $('#processInstFrame').contents().find("#treeNodeId:first").val();
		if (treeNodeId == null || treeNodeId == '') {
			treeNodeId = parent.getRootId();
		}
		parent.selectNodeById(treeNodeId);
	} else if (index == 'nav-tab-task_inst' && $("#taskInstFrame").attr('src') && $("#taskInstFrame").attr('src') != '') {
		var treeNodeId = $('#taskInstFrame').contents().find("#treeNodeId:first").val();
		if (treeNodeId == null || treeNodeId == '') {
			treeNodeId = parent.getRootId();
		}
		parent.selectNodeById(treeNodeId);
	} else if (index == 'nav-tab-userclaimtask_inst' && $("#claimInstFrame").attr('src') && $("#claimInstFrame").attr('src') != '') {
		var treeNodeId = $('#claimInstFrame').contents().find("#treeNodeId:first").val();
		if (treeNodeId == null || treeNodeId == '') {
			treeNodeId = parent.getRootId();
		}
		parent.selectNodeById(treeNodeId);
	} else if (index == 'nav-tab-extension_inst' && $("#extInstFrame").attr('src') && $("#extInstFrame").attr('src') != '') {
		var treeNodeId = $('#extInstFrame').contents().find("#treeNodeId:first").val();
		if (treeNodeId == null || treeNodeId == '') {
			treeNodeId = parent.getRootId();
		}
		parent.selectNodeById(treeNodeId);
	}
}

function showTaskTab() {
	$("li[active=true]").removeClass("tab-active").addClass("tab-normal").removeAttr("active");
	$('#nav-tab-task_inst').removeClass("tab-normal").addClass("tab-active").attr("active", "true");
	$(".nav-items-container").hide();
	$("#nav-tab-task_inst").show();
}
