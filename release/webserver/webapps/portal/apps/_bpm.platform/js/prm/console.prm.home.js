var taskChart;
var processChart;
$(document).ready(function() {
    //计算高度
    $("#processInstTable").height($(window).height()/2-90);
    $("#processInstBar").height($(window).height()/2-101);
    $("#taskInstTable").height($(window).height()/2-90);
	$("#taskInstBar").height($(window).height() / 2 - 101);
    if ("root" != parent.parent.treeObj.getSelectedNode().type) {//左侧树选中根节点时不默认加载
        //总的统计数据
        statData('', '','');
	} else {
		try {
			if (parent.parent.openType == 'process') {
				// var frameObj = $("iframe[name=" + parent.parent.window.name + "]", parent.parent.parent.window.document);
				// processInstSearch(null, "BPMDV", $(frameObj).attr("processDefVersionId"));
				statData("BMPDV", parent.parent.processDefVersionId,'');
			}
		} catch (e) {
		}
	}
    $(window).resize(function(){
    	if(processChart!=null){
    	    processChart.resize();
	    }
	    if(taskChart!=null){
	        taskChart.resize();
	    }
    });
});

function statData(requestType, param1, param2) {
    setTimeout("searchAjax('" + requestType + "','" + param1 + "','" + param2 + "')", 10);
}

function searchAjax(requestType, param1, param2) {
    $.simpleAlert(正在执行统计 + '...', 'loading', 'no');
    var appid = parent.parent.appId;
    awsui.ajax.request({
        type: "POST",
        url: "./jd?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=CONSOLE_PRM_MAIN_HOME_STAT_DATA_JSON&appId=" + appid,
        data: "requestType=" + requestType + "&param1=" + encodeURIComponent(param1) + "&param2=" + encodeURIComponent(param2),
        dataType: "json",
        success: function (ro) {
            $.simpleAlert("close");
            renderPage(ro.data);
        }
    });
}

function renderPage(stat) {
    var treeNodeType = parent.parent.treeObj.getSelectedNode().type;
    if (isStatShowDW === false && ("root" == treeNodeType || "BMApp" == treeNodeType || "BMCategory" == treeNodeType)) {
        $('#processInstTH').text(流程实例 + '（' + 不包含DW数据 + '）');
    } else {
        $('#processInstTH').text(流程实例);
    }
    $('#activeOverviewPanel').height($(window).height() - 40);
    //流程实例统计
    var processInstBarJson = stat.processInst;
    //初始化流程实例表格
    $('#processInstTable tr').each(function(index, tr) {
        if (index == 1) {
            $(tr).find('td:last').html("<a href='#' onclick = 'turnOnProcessInstTemp (\"active\")' title='"+processInstBarJson.active +"'>" + processInstBarJson.active + "</a>");
        } else if (index == 2) {
            $(tr).find('td:last').html("<a href='#' onclick = 'turnOnProcessInstTemp (\"suspend\")' title='"+processInstBarJson.suspend+"'>" + processInstBarJson.suspend + "</a>");
        } else if (index == 3) {
            $(tr).find('td:last').html("<a href='#' onclick = 'turnOnProcessInstTemp (\"end\")' title='"+processInstBarJson.end+"'>" + processInstBarJson.end + "</a>");
        } else if (index == 4) {
            $(tr).find('td:last').html("<a href='#' onclick = 'turnOnProcessInstTemp (\"terminate\")' title='"+processInstBarJson.terminate+"'>" + processInstBarJson.terminate + "</a>");
        } else if (index == 5) {
            $(tr).find('td:last').html("<a href='#' onclick = 'turnOnProcessInstTemp (\"cancel\")' title='"+processInstBarJson.cancel+"'>" + processInstBarJson.cancel + "</a>");
        }
    });
    var processPlot = $("#processInstBar").chart({
    	grid : {
    		x:50,
    		x2:30,
    		y:25,
    		y2:25
    	},
        tooltip : {
            trigger : 'axis'
        },
        legend : {
            data : [流程实例数],
            x : "center",
            selectedMode : false
        },
        xAxis : [{
            type : 'category',
            data : [活动, 挂起, 结束, 终止, 取消],
            splitLine : {
                show : true
            }
        }],
        yAxis : [{
            type : 'value',
            splitArea : {
                show : true
            }
        }],
        series : [{
            name : 流程实例数,
            type : 'bar',
            data : [processInstBarJson.active, processInstBarJson.suspend, processInstBarJson.end, processInstBarJson.terminate, processInstBarJson.cancel]
        }],click:processChartClick,loadSuccess:processChartLoaded
    });
    function processChartLoaded(chart){
		processChart = chart;
	}
    //流程实例bar点击事件
    function processChartClick(item) {
        if (item == null) {
            return;
        }
        var state = '';
        if (item.dataIndex == 0) {
            state = 'active';
        } else if (item.dataIndex == 1) {
            state = 'suspend';
        } else if (item.dataIndex == 2) {
            state = 'end';
        } else if (item.dataIndex == 3) {
            state = 'terminate';
        } else if (item.dataIndex == 4) {
            state = 'cancel';
        }
        turnOnProcessInstTemp(state);
    };
    //任务实例统计
    var taskInstBarJson = stat.taskInst;
    //初始化任务实例表格
    $('#taskInstTable tr').each(function(index, tr) {
        if (index == 1) {
            $(tr).find('td:first').next().html("<a href='#' onclick = 'turnOnTaskInstTemp(\"active\")' title='"+taskInstBarJson.active+"'>" + taskInstBarJson.active+ "</a>");
            $(tr).find('td:last').html("<a href='#' onclick = 'turnOnTaskInstTemp(\"cancel\")' title='"+taskInstBarJson.cancel+"'>" + taskInstBarJson.cancel + "</a>");
        } else if (index == 2) {
            $(tr).find('td:first').next().html("<a href='#' onclick = 'turnOnTaskInstTemp(\"suspend\")' title='"+taskInstBarJson.suspend+"'>" + taskInstBarJson.suspend + "</a>");
            $(tr).find('td:last').html("<a href='#' onclick = 'turnOnTaskInstTemp(\"compensate\")' title='"+taskInstBarJson.compensate+"'>" + taskInstBarJson.compensate + "</a>");
        } else if (index == 3) {
            $(tr).find('td:first').next().html("<a href='#' onclick = 'turnOnTaskInstTemp(\"error\")' title='"+taskInstBarJson.error+"'>" + taskInstBarJson.error + "</a>");
            $(tr).find('td:last').html("<a href='#' onclick = 'turnOnTaskInstTemp(\"delete\")' title='"+taskInstBarJson['delete'] +"'>" + taskInstBarJson['delete'] + "</a>");
        } else if (index == 4) {
            $(tr).find('td:first').next().html("<a href='#' onclick = 'turnOnTaskInstTemp(\"complete\")' title='"+taskInstBarJson.complete+"'>" + taskInstBarJson.complete + "</a>");
            $(tr).find('td:last').html("<a href='#' onclick = 'turnOnTaskInstTemp(\"terminate\")' title='"+taskInstBarJson.terminate+"'>" + taskInstBarJson.terminate + "</a>");
        } else if (index == 5) {
            $(tr).find('td:first').next().html("<a href='#' onclick = 'turnOnClaimInstTemp()' title='"+taskInstBarJson.noperson+"'>" + taskInstBarJson.noperson + "</a>");
        }
    });
    var screenWidth = window.screen.width;//屏幕分辨率
    var data = [活动, 挂起, 出错, 完成, 取消, 补偿, 删除, 终止, 无执行人];
    if(screenWidth<=1280){
    	data = [活动, '\n' + 挂起, 出错, '\n' + 完成, 取消, '\n' + 补偿, 删除, '\n' + 终止, 无执行人]
    }
    var taskPlot = $("#taskInstBar").chart({
    	grid : {
    		x:50,
    		x2:30,
    		y:25,
    		y2:35
    	},
        tooltip : {
            trigger : 'axis'
        },
        legend : {
            data : [任务实例数],
            x : "center",
            selectedMode : false
        },
        xAxis : [{
            type : 'category',
            data : data,
            axisLabel :{
            	interval:0
            },
            splitLine : {
                show : true
            }
        }],
        yAxis : [{
            type : 'value',
            splitArea : {
                show : true
            }
        }],
        series : [{
            name : 任务实例数,
            type : 'bar',
            data : [taskInstBarJson.active, taskInstBarJson.suspend, taskInstBarJson.error, taskInstBarJson.complete, taskInstBarJson.cancel, taskInstBarJson.compensate, taskInstBarJson['delete'], taskInstBarJson.terminate, taskInstBarJson.noperson]
        }],click:taskChartClick,loadSuccess:taskChartLoaded
    });
    function taskChartLoaded(chart){
		taskChart = chart;
	}
    //任务实例bar点击事件
    function taskChartClick(item) {
        if (item == null) {
            return;
        }
        var state = '';
        if (item.dataIndex == 0) {
            state = 'active';
        } else if (item.dataIndex == 1) {
            state = 'suspend';
        } else if (item.dataIndex == 2) {
            state = 'error';
        } else if (item.dataIndex == 3) {
            state = 'complete';
        } else if (item.dataIndex == 4) {
            state = 'cancel';
        } else if (item.dataIndex == 5) {
            state = 'compensate';
        } else if (item.dataIndex == 6) {
            state = 'delete';
        } else if (item.dataIndex == 7) {
            state = 'terminate';
        } else if (item.dataIndex == 8) {
            state = 'noperson';
        }
        var tid = $('#treeNodeId').val();
        if (tid == '') {
            tid = parent.parent.getRootId();
        }
        if (item.dataIndex == 8) {
            turnOnClaimInst(parent.parent.treeObj.getNodeById(tid));
        } else {
            turnOnTaskInst(parent.parent.treeObj.getNodeById(tid), state);
        }
    };
}

//打开流程实例tab
function turnOnProcessInst(treeNode, state) {
    var processInstFrameSrc = $('#processInstFrame:first', window.parent.document).attr('src');
    if (!processInstFrameSrc || processInstFrameSrc == '../commons/wait.htm') {
	    parent.$("#tab_process").val("true");
	    parent.$('#prmTabs div[index=nav-tab-process_inst]:first').trigger('click', ["false"]);
        //页面加载完成后的操作
        $('#processInstFrame:first', window.parent.document).bind('load', function() {
            doProcessSearch(treeNode, state);
            //取消绑定
            $('#processInstFrame:first', window.parent.document).unbind('load');
        });
    } else {
        doProcessSearch(treeNode, state);
        parent.prmTabs.focusTab("nav-tab-process_inst");
    }
}

//流程实例查询
function doProcessSearch(treeNode, state) {
    $('#processInstFrame',window.parent.document)[0].contentWindow.resetCondition();
    //选中对应状态
    $('#processInstFrame', window.parent.document).contents().find("#controlState:first").customSelect(state);
    //执行查询
	if (!treeNode) {
		try {
			if (parent.parent.window.name && parent.parent.window.name.indexOf("AWS_BM_Tab_WF") > -1) {
				// var frameObj = $("iframe[name=" + parent.parent.window.name + "]", parent.parent.parent.window.document);
				$('#processInstFrame', window.parent.document)[0].contentWindow.processInstSearch(null, "BMPDV", parent.processDefVersionId, true);
			}
		} catch (e) {
		}
	} else {
		var param1 = parent.parent.getParam1(parent.parent.treeObj.getSelectedNode());
		$('#processInstFrame', window.parent.document)[0].contentWindow.processInstSearch(null, treeNode.type, param1, true);
		//改变导航显示
		var treeNodeType = parent.parent.treeObj.getSelectedNode().type;
		var treePath = parent.parent.getTreePath(treeNode);
		if (parent.parent.isProcessListShowDW === false && ("root" == treeNodeType || "BMApp" == treeNodeType || "BMCategory" == treeNodeType)) {
			treePath += '（' + 不显示DW + '）';
		}
		$('#processInstFrame', window.parent.document).contents().find("#treePath:first").html(treePath);
		$('#processInstFrame', window.parent.document).contents().find("#treeNodeId:first").val(treeNode.tId);
		//选中节点
		//parent.parent.treeObj.focusNode(treeNode.id);
	}
}

//打开任务实例tab
function turnOnTaskInst(treeNode, state) {
	if (parent.parent.window.name && parent.parent.window.name.indexOf("AWS_BM_Tab_WF") > -1) {
		treeNode = undefined;
	}
	var taskInstFrameSrc = $('#taskInstFrame:first', window.parent.document).attr('src');
    if (!taskInstFrameSrc || taskInstFrameSrc == '../commons/wait.htm') {
        parent.$("#tab_task").val("true");
    	parent.$('#prmTabs div[index=nav-tab-task_inst]:first').trigger('click', ["false"]);
        //页面加载完成后的操作
        $('#taskInstFrame:first', window.parent.document).bind('load', function() {
            doTaskSearch(treeNode, state);
            //取消绑定
            $('#taskInstFrame:first', window.parent.document).unbind('load');
        });
    } else {
        doTaskSearch(treeNode, state);
        parent.prmTabs.focusTab("nav-tab-task_inst");
    }
}

//任务实例查询
function doTaskSearch(treeNode, state) {
    $('#taskInstFrame',window.parent.document)[0].contentWindow.resetCondition();
    //选中对应状态
    $('#taskInstFrame', window.parent.document).contents().find("#controlState:first").customSelect(state);
    //执行查询
	if (!treeNode) {
		try {
			if (parent.parent.window.name && parent.parent.window.name.indexOf("AWS_BM_Tab_WF") > -1) {
				// var frameObj = $("iframe[name=" + parent.parent.window.name + "]", parent.parent.parent.window.document);
				$('#taskInstFrame', window.parent.document)[0].contentWindow.taskInstSearch(null, "BMPDV", parent.processDefVersionId, true);
			}
		} catch (e) {
		}
	} else {
		var param1 = parent.parent.getParam1(parent.parent.treeObj.getSelectedNode());
		$('#taskInstFrame', window.parent.document)[0].contentWindow.taskInstSearch(null, treeNode.type, param1, true);
		//改变导航显示
		$('#taskInstFrame', window.parent.document).contents().find("#treePath:first").html(parent.parent.getTreePath(parent.parent.treeObj.getSelectedNode()));
		$('#taskInstFrame', window.parent.document).contents().find("#treeNodeId:first").val(treeNode.tId);
	}
    //选中节点
    //parent.parent.treeObj.focusNode(treeNode.tId);
}

//打开无人执行tab
function turnOnClaimInst(treeNode) {
    var claimInstFrameSrc = $('#claimInstFrame:first', window.parent.document).attr('src');
    if (!claimInstFrameSrc || claimInstFrameSrc == '../commons/wait.htm') {
        parent.$("#tab_no").val("true");
    	parent.$('#prmTabs div[index=nav-tab-userclaimtask_inst]:first').trigger('click', ["false"]);
        //页面加载完成后的操作
        $('#claimInstFrame:first', window.parent.document).bind('load', function() {
            doClaimSearch(treeNode);
            //取消绑定
            $('#claimInstFrame:first', window.parent.document).unbind('load');
        });
    } else {
        doClaimSearch(treeNode);
        parent.prmTabs.focusTab("nav-tab-userclaimtask_inst");
    }
}

//无人执行查询
function doClaimSearch(treeNode) {
    $('#claimInstFrame',window.parent.document)[0].contentWindow.resetCondition();
    //执行查询
    var param1 = parent.parent.getParam1(parent.parent.treeObj.getSelectedNode());
	if (!treeNode) {
		try {
			if (parent.parent.window.name && parent.parent.window.name.indexOf("AWS_BM_Tab_WF") > -1) {
				// var frameObj = $("iframe[name=" + parent.parent.window.name + "]", parent.parent.parent.window.document);
				// var processdata = eval("(" + $(frameObj).attr("processData") + ")");
				$('#claimInstFrame', window.parent.document)[0].contentWindow.claimInstSearch(null, "BMPDGroup", parent.processGroupId, true);
			}
		} catch (e) {
		}
	} else {
		$('#claimInstFrame', window.parent.document)[0].contentWindow.claimInstSearch(null, treeNode.type, param1, true);
		//改变导航显示
		$('#claimInstFrame', window.parent.document).contents().find("#treePath:first").html(parent.parent.getTreePath(treeNode));
		$('#claimInstFrame', window.parent.document).contents().find("#treeNodeId:first").val(treeNode.tId);
	}
    //选中节点
    //var node = parent.parent.treeObj.getNodeById(treeNode.tId);
    //parent.parent.treeObj.focusNode(treeNode.id);
}

function turnOnProcessInstTemp(state) {
    var tid = $('#treeNodeId').val();
	if (tid == '') {
        tid = parent.parent.treeObj.getSelectedNode().id;
    }
	if (parent.parent.window.name && parent.parent.window.name.indexOf("AWS_BM_Tab_WF") > -1) {
		tid = "111";
	}
    turnOnProcessInst(parent.parent.treeObj.getNodeById(tid), state);
}

function turnOnTaskInstTemp(state) {
    var tid = $('#treeNodeId').val();
    if (tid == '') {
        tid = parent.parent.treeObj.getSelectedNode().id;
    }
	if (parent.parent.window.name && parent.parent.window.name.indexOf("AWS_BM_Tab_WF") > -1) {
		tid = "111";
	}
    turnOnTaskInst(parent.parent.treeObj.getNodeById(tid), state);
}

function turnOnClaimInstTemp() {
    var tid = $('#treeNodeId').val();
    if (tid == '') {
        tid = parent.parent.treeObj.getSelectedNode().id;
    }
	if (parent.parent.window.name && parent.parent.window.name.indexOf("AWS_BM_Tab_WF") > -1) {
		tid = "111";
	}
    turnOnClaimInst(parent.parent.treeObj.getNodeById(tid));
}

//窗口大小变化
function resizeWin(){
	//计算高度
    $("#processInstTable").height($(window).height()/2-90);
    $("#processInstBar").height($(window).height()/2-101);
    $("#taskInstTable").height($(window).height()/2-90);
    $("#taskInstBar").height($(window).height()/2-101);
    if(processChart!=null){
    	processChart.resize();
    }
    if(taskChart!=null){
        taskChart.resize();
    }
}
