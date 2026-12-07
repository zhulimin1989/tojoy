function initTip() {
    /*$("*[oldtitle]").on("mouseover", function() {
     var options = {
     text : $(this).attr('oldtitle')
     };
     $(this).tooltip(options);
     });
     $("*[oldtitle]").on("mouseout", function() {
     $(this).tooltip('close');
     });*/
    $("*[titletip]").on("click", function () {
        var target = $(this);
        $("#popbox").children(":first").html($(this).attr('titletip'));
        $("#popbox").popbox({
            target: target,
            width: 450
        });
        $(".processInstId").off("click").on("click", function () {
        });
    });
}

function claimUserClick() {
    openmailtree(document.frmMain, 'claimUser');
    return false;
}

//地址薄
function openmailtree(form, mail_target, mycmd) {
    form.cmd.value = mycmd;
    form.mail_target.value = mail_target;
    form.groupstylevalue.value = '';
    window.open('../commons/wait.htm', 'openmailtree', 'left=50,top=50,width=700,height=400,location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=no,resizable=no');
    form.target = "openmailtree";
    form.submit();
    return false;
}

function openFlexAddressTree2(targetUser) {
    var metaDataMapUUID = "<range>ORG</range><selector>OPTION</selector><root></root><sourceField>ORGUSER.UID</sourceField><targetField>" + targetUser + "</targetField><leafType>USER</leafType><layer>|</layer><filterClass></filterClass><delimiter> </delimiter>";
    var mail_user = '';
    var url = encodeURI('./w?sid=' + frmMain.sid.value + '&cmd=CLIENT_UI_ADVANCEADDRESS_OPEN&groupstyle=0&mail_user=' + mail_user + '&metaDataMapUUID=' + metaDataMapUUID);
    window.open(url, '_blank', 'left=50,top=50,width=360,height=380,location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=no,resizable=no');
    return false;
}

$(document).ready(function () {
    // $('#content_container_process').height($(window).height() - $('#content_container_process').offset().top - 65);
    var fullHeight = parent.jQuery(window).height();
    jQuery("#nav-area").css('height', fullHeight - 67);
    //绑定tab click
    var tabs = jQuery("li[name=navtab]");
    tabs.bind("click", function () {
        var navtabId = jQuery(this).attr("navtabId");
        $("li[active=true]").removeClass("tab-active").addClass("tab-normal").removeAttr("active");
        $(this).removeClass("tab-normal").addClass("tab-active").attr("active", "true");
        jQuery(".nav-items-container").hide();
        jQuery("#" + navtabId).show();
    });
    initTip();
    isCancelProcessSettingSB = $("#isCancelProcessSettingSB").switchButton({
        showtextflag: true, //显示文字
        ontext: "生效", //开显示文字
        offtext: "失效", //关显示文字
        swwidth: 70, //宽度
        swheight: 24//高度
    });
});
var isCancelProcessSettingSB;//重置流程-是否应用流程撤销配置
//搜索流程实例
function processInstSearch() {
    $.simpleAlert("正在查询...", "loading", "no", {model: true});
    awsui.ajax.request({
        type: "POST",
        url: "./jd?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=CONSOLE_PRM_MAIN_SUBPROCESSINST_GETPROCESS_DATA_HTML",
        data: "processInstId=" + $('#parentProcessInstId').val(),
        dataType: "json",
        success: function (ro) {
            initTip();
            $('#processInstListTable tbody').html(ro.data.processHtml);
        },
        complete: function (xhr, ts) {
            $.simpleAlert("close");
        }
    });
}

//流程实例相关操作
function processInstOperate(processInstId, operationFlag, ext1) {
    var otherData = '';
    if (operationFlag == 'delete') {
        awsui.MessageBox.confirm("提示", "确认删除该流程实例吗？", function () {
            doProcessInstOperate(processInstId, operationFlag);
        }, function () {
        });
    } else if (operationFlag == 'take') {
        awsui.MessageBox.confirm(提示, 确认补发该流程实例吗, function () {
        	var str = "<select id='selSEQ' class='awsui-select' style='opacity:1;margin-left:6px;'>";
        	$.each(ext1, function(index, obj){
	        		str += "<option value='" + obj.id + "'>" + obj.text + "</option>";
        	});
        	str += "</select>";
        	$.confirm({
        		title : 提示,
				width : 360,
        		content : 补发分支 + str,
        		onConfirm:function(){
        			 doProcessInstOperate(processInstId, operationFlag, $("#selSEQ").val());
        		},
        		onClose:function(){}
        	});
        }, function () {
        });
    } else if (operationFlag == 'suspend') {
        awsui.MessageBox.confirm("提示", "确认挂起该流程实例吗？", function () {
            doProcessInstOperate(processInstId, operationFlag);
        }, function () {
        });
    } else if (operationFlag == 'resume') {
        awsui.MessageBox.confirm("提示", "确认恢复该流程实例吗？", function () {
            doProcessInstOperate(processInstId, operationFlag);
        }, function () {
        });
    } else if (operationFlag == 'terminate') {
        awsui.MessageBox.confirm("提示", "确认终止该流程实例吗？", function () {
            doProcessInstOperate(processInstId, operationFlag);
        }, function () {
        });
    } else if (operationFlag == 'cancel') {
        awsui.MessageBox.confirm("提示", "确认取消该流程实例吗？", function () {
            doProcessInstOperate(processInstId, operationFlag);
        }, function () {
        });
    } else if (operationFlag == 'restart') {
        if ($.trim($('#processResetReason').val()) == '') {
            $.simpleAlert('[重置原因]不允许为空', "info", 2000);
            return;
        }
        var otherDataJO = {processResetReason: $('#processResetReason').val(), isCancelProcessSetting: $('#isCancelProcessSettingSB')[0].checked};
        doProcessInstOperate(processInstId, operationFlag, JSON.stringify(otherDataJO));
    } else if (operationFlag == 'reactive') {
        if ($('#activitySelect option:selected').attr('type') == 'userTask' && $.trim($('#targetUser').val()) == '') {
            $.simpleAlert('[执行人]不允许为空', "info", 2000);
            return;
        }
        if ($.trim($('#reactiveReason').val()) == '') {
            $.simpleAlert('[复活原因]不允许为空', "info", 2000);
            return;
        }
        var option = $('#activitySelect option:selected');
        otherData = {};
        otherData.activitySelect = $('#activitySelect').val();
        otherData.targetUser = (option.attr('type') == 'userTask' ? $('#targetUser').val() : "");
        // otherData.compensationClazz = $('#compensationClazz').val();
        otherData.isClearHistory = $('#isClearHistory:checked').length == 1 ? "true" : "false";
        otherData.reactiveReason = $('#reactiveReason').val();
        doProcessInstOperate(processInstId, operationFlag, JSON.stringify(otherData));
    }
}

function doProcessInstOperate(processInstId, operationFlag, otherData) {
    $.simpleAlert("正在执行操作...", "loading", "no", {model: true});
    awsui.ajax.request({
        method: "POST",
        url: "./jd",
        data: {
            sid: $('#sid').val(),
            cmd: 'CONSOLE_PRM_MAIN_PROCESSINST_OPERATION_SAVE',
            processInstId: processInstId,
            operationFlag: operationFlag,
            otherData: otherData
        },
        // dataType: "json",
        alert: false,
        ok: function (ro) {
            if (awsui.ajax.ok(ro)) {
                if (operationFlag == 'delete') {
                    $.simpleAlert('删除成功', "ok", {
                        callback: function () {
                            processInstSearch();
                            taskInstSearch();
                        }
                    });
                } else if (operationFlag == 'suspend') {
                    $.simpleAlert('挂起成功', "ok", {
                        callback: function () {
                            processInstSearch();
                            taskInstSearch();
                        }
                    });
                } else if (operationFlag == 'resume') {
                    $.simpleAlert('恢复成功', "ok", {
                        callback: function () {
                            processInstSearch();
                            taskInstSearch();
                        }
                    });
                } else if (operationFlag == 'terminate') {
                    $.simpleAlert('终止成功', "ok", {
                        callback: function () {
                            processInstSearch();
                            taskInstSearch();
                        }
                    });
                } else if (operationFlag == 'cancel') {
                    $.simpleAlert('取消成功', "ok", {
                        callback: function () {
                            processInstSearch();
                            taskInstSearch();
                        }
                    });
                } else if (operationFlag == 'restart') {
                    $.simpleAlert('重置成功', "ok", {
                        callback: function () {
                            $('#processResetDialog').dialog('close');
                            processInstSearch();
                            taskInstSearch();
                        }
                    });
                } else if (operationFlag == 'reactive') {
                    $.simpleAlert('复活成功', "ok", {
                        callback: function () {
                            $('#processReactiveDialog').dialog('close');
                            processInstSearch();
                            taskInstSearch();
                        }
                    });
                }
            } else {
                processInstSearch((pageNO - 1) * limit + 1);
                if (operationFlag == 'reactive') {
                    $('#processReactiveDialog').dialog('close');
                } else if (operationFlag == 'restart') {
                    $('#processResetDialog').dialog('close');
                }
            }
    		if (operationFlag == 'take') {
    			$.simpleAlert("close");
				awsui.ajax.alert(ro, false);
			}
        },
        err: function (ro) {
            if (operationFlag == 'reactive') {
                $('#processReactiveDialog').dialog('close');
            } else if (operationFlag == 'restart') {
                $('#processResetDialog').dialog('close');
            }
    		if (operationFlag == 'take') {
    			$.simpleAlert("close");
				awsui.ajax.alert(ro, false);
			}else{
				$.simpleAlert(ro.msg, ro.result);				
			}
        },
        complete: function (xhr, ts) {
            // $.simpleAlert("close");
        }
    });
}

//打开重置窗口
function openResetWindow(processInstId) {
    $('#processResetReason').val('');
    isCancelProcessSettingSB.changeStatus(true);
    $("#processResetDialog").dialog({
        height: 210,
        buttons: [{
            text: '确定',
            cls: "blue",
            handler: function () {
                processInstOperate(processInstId, 'restart');
            }
        }, {
            text: '取消',
            handler: function () {
                $("#processResetDialog").dialog('close');
            }
        }]
    });
}

//打开复活窗口
function openReactiveWindow(processInstId) {
    $.simpleAlert("正在打开复活窗口...", "loading", "no", {model: true});
    awsui.ajax.request({
        type: "POST",
        url: "./jd?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=CONSOLE_PRM_MAIN_PROCESSINST_REACTIVE_DATA_HTML",
        data: "processInstId=" + processInstId,
        dataType: "json",
        success: function (ro) {
            $("#processReactiveDialog").dialog({
                height: 300,
                buttons: [{
                    text: '确定',
                    cls: "blue",
                    handler: function () {
                        processInstOperate(processInstId, 'reactive');
                    }
                }, {
                    text: '取消',
                    handler: function () {
                        $("#processReactiveDialog").dialog('close');
                    }
                }]
            });
            $('#processReactiveTable').html(ro.data.html);
			$("#activitySelect").select2({minimumResultsForSearch: -1, width: "100%"});
            $("#isClearHistory").check();
            // $('#activitySelect').trigger('onchange');
            $("input[name='targetUser']").address({
                filter: {
                    "addressSetting": {
                        "choiceType": "single",
                        "delimiter": " ",
                        "filterClass": "",
						"isDisplayMap": true,
						"isMapFormat": true,
                        "isDisplayOtherMap": false,
                        "layerFrom": "",
                        "layerTo": "",
                        "leafType": "user",
						"range": "department|position|role|team",
                        "rootDetpId": ""
                    },
                    "addressType": "user",
                    "isAdvMode": true,
                    "sourceField": "USERNAMEALIAS",
                    "targetField": "targetUser",
                }
            });
            activitySelectChange();
        },
        complete: function (xhr, ts) {
            $.simpleAlert("close");
        }
    });
}

//复活流程-----检查补偿实现类
function checkCompensationClazz() {
    var className = $.trim($('#compensationClazz').val());
    if (className == '') {
        return;
    }
    awsui.ajax.request({
        type: "POST",
        url: "./jd?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=CONSOLE_PRM_MAIN_PROCESSINST_REACTIVE_COMPENSATIONCLAZZ_QUERY",
        data: "className=" + className,
        dataType: "json",
        success: function (ro) {
            $('#compensationClazzSpan').html(ro.msg);
        }
    });
}

//复活流程------节点切换
function activitySelectChange() {
    var option = $('#activitySelect option:selected');
    if (option.attr('type') != 'userTask') {
        $('#targetUser').parent().parent().parent().parent().hide();
    } else {
        $('#targetUser').parent().parent().parent().parent().show();
    }
}

//以下是任务tab的js
$(document).ready(function () {
    $('#content_container_task').height($(window).height() - $('#content_container_task').offset().top - 65);
})

//搜索任务实例
function taskInstSearch() {
    $.simpleAlert("正在查询...", "loading", "no", {model: true});
    awsui.ajax.request({
        type: "POST",
        url: "./jd?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=CONSOLE_PRM_MAIN_SUBPROCESSINST_GETTASK_DATA_HTML",
        data: "processInstId=" + $('#parentProcessInstId').val(),
        success: function (ro) {
            initTip();
            $('#taskInstListTable tbody').html(ro.data.taskHtml);
        },
        complete: function (xhr, ts) {
            $.simpleAlert("close");
        }
    });
}

function taskInstOperate(taskInstId, operationFlag) {
    var otherData = '';
    if (operationFlag == 'delete') {
        awsui.MessageBox.confirm("提示", "确认删除该任务实例吗？", function () {
            doTaskInstOperate(taskInstId, operationFlag);
        }, function () {
        });
    } else if (operationFlag == 'suspend') {
        awsui.MessageBox.confirm("提示", "确认挂起该任务实例吗？", function () {
            doTaskInstOperate(taskInstId, operationFlag);
        }, function () {
        });
    } else if (operationFlag == 'resume') {
        awsui.MessageBox.confirm("提示", "确认恢复该任务实例吗？", function () {
            doTaskInstOperate(taskInstId, operationFlag);
        }, function () {
        });
    } else if (operationFlag == 'transfer') {
        $("#participant").val("");
        $("#opinion").val("");
        var dialogWidth = 600;
        if ($(window).width() < 600) {
            dialogWidth = $(window).width() - 20;
        }
        $("#taskTransferDialog").dialog({
            title: "移交任务",
            width: dialogWidth,
            height: 220,
            buttons: [{
                text: '确定',
                cls: "blue",
                handler: function () {
                    createDelegateTask(document.frmMain, taskInstId);
                }
            }, {
                text: '取消',
                handler: function () {
                    $("#taskTransferDialog").dialog('close');
                }
            }]
        });
        $("input[name='participant']").address({
            filter: {
                "addressSetting": {
                    "choiceType": "single",
                    "delimiter": " ",
                    "filterClass": "",
                    "isDisplayMap": false,
                    "isDisplayOtherMap": false,
                    "layerFrom": "",
                    "layerTo": "",
                    "leafType": "user",
					"range": "department|position|role|team",
                    "rootDetpId": ""
                },
                "addressType": "user",
                "isAdvMode": true,
                "sourceField": "USERNAMEALIAS",
                "targetField": "participant"
            }
        });
        return;
    } else if (operationFlag == 'claim') {
        if ($.trim($('#claimUser').val()) == '') {
            $.simpleAlert('请选择认领人', "info", 2000);
            return;
        }
        otherData = $.trim($('#claimUser').val());
        doTaskInstOperate(taskInstId, operationFlag, otherData);
    } else if (operationFlag == 'jump') {
        parent.$("#dialog_c_m_page_area").css({height: 400});
        $("#BTN_Default_Action").text("下一步");
        var width = $(window).width() - 50;
        if (width > 800) {
            width = 800;
        }
        var url = './w?sid=' + $('#sid').val() + '&cmd=CLIENT_BPM_TASK_URGE_TASK_PAGE&taskInstId=' + taskInstId;
        $("#dialog_toolbar_action").dialog({
            title: "任务跳转",
            width: width,
            model: true,
            onClose: function () {
                $("#dialog_toolbar_action_page_frame").attr("src", "../commons/wait.htm");
                cancleJump(taskInstId);
            }
        });
        $('#dialog_toolbar_action_page_frame').attr('src', url);
        return;
    } else if (operationFlag == 'retry') {
        awsui.MessageBox.confirm("提示", "确认重试执行该任务实例吗？", function () {
            doTaskInstOperate(taskInstId, operationFlag);
        }, function () {
        });
    } else if (operationFlag == 'ignore') {
        awsui.MessageBox.confirm("提示", "确认忽略该任务实例吗？", function () {
            doTaskInstOperate(taskInstId, operationFlag);
        }, function () {
        });
    } else if (operationFlag == 'cancel') {
        if ($.trim($('#taskCancelReason').val()) == '') {
            $.simpleAlert('[取消原因]不允许为空', "info", 2000);
            return;
        }
        otherData = $('#taskCancelReason').val();
        doTaskInstOperate(taskInstId, operationFlag, otherData);
    }
}

function doTaskInstOperate(taskInstId, operationFlag, otherData) {
    $.simpleAlert("正在执行操作...", "loading", "no", {model: true});
    awsui.ajax.request({
        method: "POST",
        url: "./jd",
        data: {
            sid: $('#sid').val(),
            cmd: 'CONSOLE_PRM_MAIN_TASKINST_OPERATION_SAVE',
            taskInstId: taskInstId,
            operationFlag: operationFlag,
            otherData: otherData
        },
        // dataType: "json",
        alert: false,
        ok: function (ro) {
            if (awsui.ajax.ok(ro)) {
                if (operationFlag == 'delete') {
                    $.simpleAlert('删除成功', "ok", {
                        callback: function () {
                            taskInstSearch();
                        }
                    });
                } else if (operationFlag == 'suspend') {
                    $.simpleAlert('挂起成功', "ok", {
                        callback: function () {
                            taskInstSearch();
                        }
                    });
                } else if (operationFlag == 'resume') {
                    $.simpleAlert('恢复成功', "ok", {
                        callback: function () {
                            taskInstSearch();
                        }
                    });
                } else if (operationFlag == 'claim') {
                    $.simpleAlert('分配成功', "ok", {
                        callback: function () {
                            taskInstSearch();
                            $('#taskClaimDialog').dialog('close');
                        }
                    });
                } else if (operationFlag == 'retry') {
                    $.simpleAlert('重试成功', "ok", {
                        callback: function () {
                            taskInstSearch();
                        }
                    });
                } else if (operationFlag == 'ignore') {
                    $.simpleAlert('忽略成功', "ok", {
                        callback: function () {
                            taskInstSearch();
                        }
                    });
                } else if (operationFlag == 'cancel') {
                    $.simpleAlert('取消成功', "ok", {
                        callback: function () {
                            taskInstSearch();
                            flagGlobal = '';
                            $('#taskCancelDialog').dialog('close');
                        }
                    });
                }
            } else {
                if (operationFlag == 'cancel') {
                    $('#taskCancelDialog').dialog('close');
                } else if (operationFlag == 'claim') {
                    $('#taskClaimDialog').dialog('close');
                }
            }
        },
        err: function (ro) {
            if (operationFlag == 'cancel') {
                $('#taskCancelDialog').dialog('close');
            } else if (operationFlag == 'claim') {
                $('#taskClaimDialog').dialog('close');
            }
            $.mask('close');
            $.simpleAlert(ro.msg, ro.result);
        },
        complete: function (xhr, ts) {
            // $.simpleAlert("close");
        }
    });
}

//执行移交动作
function createDelegateTask(form, taskInstId) {
    if ($("#participant").val() == '') {
        $.simpleAlert("[移交给]不允许为空", "info", 2000);
        return false;
    }
    if ($("#opinion").val() == '') {
        $.simpleAlert("[原因]不允许为空", "info", 2000);
        return false;
    }
    $.ajax({
        type: "POST",
        url: "./jd",
        data: {
            taskInstId: taskInstId,
            sid: $("#sid").val(),
            participant: $("#participant").val(),
            cmd: "CONSOLE_PRM_TASK_TRANSFER_SAVE",
            opinion: $("#opinion").val()
        },
        success: function (ro) {
            if (ro.result == 'ok') {
                $('#taskTransferDialog').dialog('close');
                $.simpleAlert("移交成功", "ok", 2000, {
                    callback: function () {
                        taskInstSearch();
                    }
                });
            } else {
                $.simpleAlert("移交失败," + ro.msg, "error", 2000);
            }
        }
    });
}

function openClaimWindow(taskInstId) {
    $("#taskClaimDialog").dialog({
        height: 120,
        buttons: [{
            text: '确定',
            cls: "blue",
            handler: function () {
                taskInstOperate(taskInstId, 'claim');
            }
        }, {
            text: '取消',
            handler: function () {
                $("#taskClaimDialog").dialog('close');
            }
        }]
    });
}

//打开流程图片窗口
function openProcessBigImg(obj) {
    var bigimg = $(obj).attr('bigimg');
    if (bigimg) {
        $("#processBigImgDialog").dialog({
            height: 340
        });
        $("#bigimg").attr("src", bigimg);
    }
}

//打开流程跟踪图
function openTrack(form, processInstId, mycmd) {
    form.processInstId.value = processInstId;
    form.cmd.value = mycmd;
    var newwin = "TrackProcessInstance" + processInstId;
    var mywin = window.open('../commons/wait.htm', newwin, 'location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes,left=0,top=0,width=' + screen.availWidth + ',height=' + screen.availHeight + '');
    mywin.moveTo(0, 0);
    mywin.resizeTo(screen.availWidth, screen.availHeight);
    form.target = newwin;
    form.submit();
}

//打开取消窗口
function openCancelWindow(taskInstId) {
    $('#taskCancelReason').val('');
    $("#taskCancelDialog").dialog({
        height: 170,
        buttons: [{
            text: '确定',
            cls: "blue",
            handler: function () {
                taskInstOperate(taskInstId, 'cancel');
            }
        }, {
            text: '取消',
            handler: function () {
                $("#taskCancelDialog").dialog('close');
            }
        }]
    });
}

//特事特办 确认页面点击取消
function cancleJump(taskInstId) {
    awsui.ajax.request({
        alert: false,
        type: "POST",
        url: "./jd?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=CLIENT_BPM_TASK_URGECANCEL_TASK_PAGE&taskInstId=" + taskInstId,
        dataType: "json",
        success: function (ro) {
            $('#dialog_toolbar_action').dialog('close');
        }
    });
}

var AWSTaskExec = {
    //跳转成功
    alertMessageAndCloseWindow: function (processInstId, taskInstId, msg) {
        AWSFormMainUI.enableButton();
        $("#dialog_toolbar_action").dialog("close");
        //错误情况处理
        $.simpleAlert(msg, "ok", {
            model: true,
            callback: function () {
                sumData = "";//防止删除后，数目不变
                taskInstSearch();
            }
        });
    },
    //点击跳转按钮时，该任务已结束或不能执行跳转任务
    alertMessageNotCloseWindow: function (processInstId, taskInstId, msg) {
        $("#dialog_toolbar_action").dialog("close");
        //错误情况处理
        $.simpleAlert(msg, "warning", {
            model: true
        });
    }
};
var AWSFormMainUI = {
    //跳转前
    disableButton: function () {
        $(".dlg-close").hide();
        disableAll("dialog_toolbar_action");
    },
    //跳转后
    enableButton: function () {
        $(".dlg-close").show();
        enableAll("dialog_toolbar_action");
    }
};

$(function(){
	$("input[name='targetcontrol']").on("ifChanged", function () {
		if ($("#addtarget").prop("checked")) {
			$(".add").show();
			$(".delete").hide();
		} else {
			$(".add").hide();
			$(".delete").show();
		}
	});
});

//实例控制
function instControl(processInstId, taskInstId, sequential, targets) {
	if (sequential === true && targets.length > 0) {//串签有未创建的实例才允许删除
	} else {
		$("#deletetarget").check("disable");
	}

	$("#targetaddress").val("").trigger("change");
	$("#addtarget").check("option", "checked", true);
	var targetCheckbox = "";
	if(sequential){ //串签才有可能删除
		for (var i = 0; i < targets.length; i++) {
			targetCheckbox += '<input class="awsui-checkbox" name="targetsub" id="target' + i + '" value="' + targets[i].id + '" type="checkbox">' +
				'<label class="awsui-checkbox-label" for="target' + i + '">' + targets[i].v + '</label>';
		}
	}
	$("#targetcheckboxtd").html(targetCheckbox);
	$("input[type='checkbox']").check();

	$("#targetaddress").val("").trigger("change");
	var options = {
			filter: {
				addressType: "user",
				isAdvMode: true,
				addressSetting: {
					layerFrom: "",
					layerTo: "",
					range: "department|position|role|team",
					delimiter: " ",
					choiceType: "multiple",
					leafType: "user"
				},
				sourceField: "UID",
				targetField: "targetaddress"
			}
		};
	$("#targetaddress").address(options);
	$("#controlDialog").dialog({
		title: 实例控制,
		height: 210,
		buttons: [{
			text: 确定,
			cls: "blue sure",
			handler: function () {
				var targets = "";
				var operate = "add";
				if ($("#addtarget").prop("checked")) {
					if ($("#targetaddress").val() == '') {
						$.simpleAlert("请选择办理人");
						return;
					}
					targets = $("#targetaddress").val();
				} else {
					operate = "delete";
					$("input[name='targetsub']:checked").each(function () {
						targets += $(this).val() + " ";
					});
					if (targets == '') {
						$.simpleAlert("请选择删除项");
						return;
					}
					if (sequential === true) {
						var length = $("input[name='targetsub']").length;
						var checkedLen = $("input[name='targetsub']:checked").length;
						if (length == checkedLen) {
							$.simpleAlert("至少保留一个实例");
							return;
						}
					}
				}
				$("#controlDialog").find(".sure").attr("disabled", "disabled");
				awsui.ajax.request({
					type: "POST",
					url: "./jd?sid=" + $('#sid').val() + "&cmd=CONSOLE_PRM_MAIN_TASKINST_CHANGE_SUBINST",
					data: {
						processInstId: processInstId,
						taskInstId: taskInstId,
						operate: operate,
						targets : awsui.encode({
							t : targets,
							lr : ' '
						})
					},
					dataType: "json",
					ok: function (ro) {
						$.simpleAlert("操作成功", "ok", 2000, {
							callback: function () {
								$("#controlDialog").find(".sure").removeAttr("disabled");
								$("#controlDialog").dialog('close');
							}
						});
					},
					err: function (r) {
						$.simpleAlert(r.msg, r.result);
						$("#controlDialog").find(".sure").removeAttr("disabled");
					}
				});
			}
		}, {
			text: 取消,
			handler: function () {
				$("#controlDialog").dialog('close');
			}
		}]
	});
}