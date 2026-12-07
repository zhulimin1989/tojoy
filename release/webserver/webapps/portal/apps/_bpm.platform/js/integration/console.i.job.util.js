$(function(){
	$("input[name='type']").check().on("ifChanged", function(){
		showCycleDiv(this.value);
	});
});

function applySchedule() {
    return save('CONSOLE_I_JOB_SCHEDULE_APPLY');
}

function executeSchedule() {
	var planId = $("input[name='planId']").val();
	if (planId == "" || planId == "0") {
		$.simpleAlert("请先保存定时器");
		return;
	}
	doExecute(planId);
}

function doExecute(planId) {
	var userParam = document.all.userParam.value;
	var params = {
		userParam: BASE64.encoder(userParam),
		planId: planId
	};
	var url = './jd?sid=' + sid + '&cmd=CONSOLE_I_JOB_SCHEDULE_EXECUTE';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			$.simpleAlert("执行成功", "ok");
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
	return false;
}

function checkDayStr(obj, text, minNum, maxNum) {
    var numbers = obj.value.split(",");
    var mn = 0 + minNum;
    var mx = 0 + maxNum;
    for (var i = 0; i < numbers.length; i++) {
        // 测试整数
        if (!checkPosInt(numbers[i])) {
            $.simpleAlert(text + "应该为英文逗号分割的正整数", "info");
            return false

        }
        if (numbers[i] < minNum || numbers[i] > maxNum) {
            $.simpleAlert(text+"数字应该在" + minNum + "~" + maxNum, "info");
            return false;
        }

    }
    if (!checkSort(numbers)) {
        $.simpleAlert(text + "请从小到大录入", "info", 2000);
        return false;
    }
    return true;
}

function checkNotificationElement() {
	
	//通知事件
	if ($("#notification-success").prop("checked") || $("#notification-fail").prop("checked")) {
		if ($("#notificationListSel").length > 0 && $("#notificationListSel").val() == null) {
			$.simpleAlert("请选择通知列表", "info", 2000);
			return false;
		}
	}
	return true;
}

//通知规则处理
function setNotificationFormData() {
	
	//通知事件
	var notificationEvent = "";
	if ($("#notification-success").prop("checked")) {
		notificationEvent += "1,";
	}
	if ($("#notification-fail").prop("checked")) {
		notificationEvent += "2";
	}
	frmMain.notificationEvent.value = notificationEvent;
	//选中的通知模板
	var selectedNotificationTemplate = "";
	$("input[name='mailradiogroup']").each(function (i, ele) {
		if ($(ele).prop("checked")) {
			selectedNotificationTemplate += "mail:" + $(ele).val() + ",";
		}
	});
	$("input[name='smsradiogroup']").each(function (i, ele) {
		if ($(ele).prop("checked")) {
			selectedNotificationTemplate += "sms:" + $(ele).val() + ",";
		}
	});
	$("input[name='dingradiogroup']").each(function (i, ele) {
		if ($(ele).prop("checked")) {
			selectedNotificationTemplate += "ding:" + $(ele).val() + ",";
		}
	});
	$("input[name='wechatradiogroup']").each(function (i, ele) {
		if ($(ele).prop("checked")) {
			selectedNotificationTemplate += "wechat:" + $(ele).val() + ",";
		}
	});

    $("input[name='feishuradiogroup']").each(function (i, ele) {
        if ($(ele).prop("checked")) {
            selectedNotificationTemplate += "feishu:" + $(ele).val() + ",";
        }
    });
	if (selectedNotificationTemplate.length > 0) {
		selectedNotificationTemplate = selectedNotificationTemplate.substring(0, selectedNotificationTemplate.length - 1);
	}
	frmMain.notificationTemplate.value = selectedNotificationTemplate;
}

function timezChange(val) {
    if (val == 0) {
    	$("#periodTR2").hide();
      //  document.getElementById("period").disabled = true;
        //$("#period").addClass("disable");
    } else {
    	$("#periodTR2").show();
       // document.getElementById("period").disabled = false;
       // $("#period").removeClass("disable");
    }
    if (val == -1 || val == 0) {
		$("#timez").hide();
	} else {
		$("#timez").show();
	}
}

function initSysConfig() {
    try {
        document.all.name.readOnly = true;
        $("#name").addClass("disable");
        document.all.name.title = "系统任务的[任务名称]不允许编辑";
    } catch(e) {
    }
    try {
        document.all.classz.readOnly = true;
        $("#classz").addClass("disable");
        document.all.classz.title = "系统任务的[任务执行类]不允许编辑";
    } catch(e) {
    }
    try {
        document.all.desc.readOnly = true;
        $("#desc").addClass("disable");
        document.all.desc.title = "系统任务的[描述]不允许编辑";
    } catch(e) {
    }
}

function triggerChecked() {
    var key = getRuleType();
    if (key == '1' && !checkDayStr(document.all.daysOfWeek, '每周天', 1, 7)) {
        return false;
    }
    if (key == '2' && !checkDayStr(document.all.daysOfMonth, '每月天', 1, 31)) {
        return false;
    }
    if (key == '5') {
        if (document.all.cronExp.value == "") {
            $.simpleAlert("[Cron表达式]不允许为空", "info", 2000);
            return false;
        }
        $.ajax({
            type : "POST",
            url : encodeURI("../ajax?cmd=CONSOLE_I_JOB_SCHEDULE_CRON_CHECK&cron=" + document.all.cronExp.value + "&sid=" + document.all.sid.value),
            success : function(msg) {
                if (msg != "1") {
                    $.simpleAlert("[Cron表达式]不正确", "info", 2000);
                    return false;
                }
            }
        });
    }
    if (key == '6') {
        if (document.all.timez.value!="-1"&&document.all.timez.value!="0"&&!checkPosInt(document.all.timez.value)) {
            $.simpleAlert("[重复次数]应该为正整数", "info", 2000);
            return false;
        }

        if (document.all.timez.value != "0") {
            if (!checkPosInt(document.all.period.value)) {
                $.simpleAlert("[执行间隔]应该为正整数", "info", 2000);
                return false;
            }
        }
    }

    if (key == '7') {
        if (document.all.trigger.value == "") {
            $.simpleAlert("[触发器]不允许为空", "info", 2000);
            return false;
        }
    }

    return true;
}

function getTriggerRule() {
    var ruleType = getRuleType();
    var rule = ruleType;
    switch (ruleType) {
        case '0': {
            rule += ":" + $("#hour").val();
            rule += ":" + $("#minute").val();
            break;
        }
        case '1': {
            rule += ":" + $("#daysOfWeek").val();
            rule += ":" + $("#hour").val();
            rule += ":" + $("#minute").val();
            break;
        }
        case '2': {
            rule += ":" + $("#daysOfMonth").val();
            rule += ":" + $("#hour").val();
            rule += ":" + $("#minute").val();
            break;
        }
        case '3': {
            rule += ":" + $("#monthOfSession").val();
            rule += ":" + $("#dayOfSession").val();
            rule += ":" + $("#hour").val();
            rule += ":" + $("#minute").val();
            break;
        }
        case '4': {
            rule += ":" + $("#monthOfYear").val();
            rule += ":" + $("#dayOfYear").val();
            rule += ":" + $("#hour").val();
            rule += ":" + $("#minute").val();
            break;
        }
        case '5': {
            rule += ":" + $("#cronExp").val();
            break;
        }
        case '6': {
            rule += ":" + $("#period").val();
            rule += ":" + $("#timez").val();
            break;
        }
        case '7': {
            rule += ":" + $("#trigger").val();
            break;
        }
    }
    return rule;
}

// 取得频率规则类型
function getRuleType() {
    var ruleTypes = document.all.type;
    var key;
    for (var i = 0; i < ruleTypes.length; i++) {
        if (ruleTypes[i].checked == true) {
            key = ruleTypes[i].value;
            break;
        }
    }
    return key;
}

function initRule(array) {
    var key = array[0];
    switch (key) {
        case '0': {
            select(document.all.hour, array[1]);
            select(document.all.minute, array[2]);
            break;
        }
        case '1': {
            document.all.daysOfWeek.value = array[1];
            select(document.all.hour, array[2]);
            select(document.all.minute, array[3]);
            break;
        }
        case '2': {
            document.all.daysOfMonth.value = array[1];
            select(document.all.hour, array[2]);
            select(document.all.minute, array[3]);
            break;
        }
        case '3': {
            select(document.all.monthOfSession, array[1]);
            select(document.all.dayOfSession, array[2]);
            select(document.all.hour, array[3]);
            select(document.all.minute, array[4]);
            break;
        }
        case '4': {
            select(document.all.monthOfYear, array[1]);
            select(document.all.dayOfYear, array[2]);
            select(document.all.hour, array[3]);
            select(document.all.minute, array[4]);
            break;
        }
        case '5': {
            document.all.cronExp.value = array[1];
            break;
        }
        case '6': {
            document.all.period.value = array[1];
            var vv = array[2];
		    if (vv != "-1" && vv != "0") {
				vv = "1";
			}
		    $("#fixedFreSelect").customSelect(vv);
            document.all.timez.value = array[2];
            timezChange(vv);
            break;
        }
        case '7': {
            document.all.trigger.value = array[1] == undefined ? "" : array[1];
            break;
        }
    }
}

var isCheckedClassTrigger = false;
// 显示层
function showCycleDiv(key) {
    switch (key) {
        case '0': {
        	$("#weekDiv").hide();
        	$("#monthDiv").hide();
        	$("#quarterDiv").hide();
        	$("#yearDiv").hide();
        	$("#awsDiv").hide();
        	$("#hhmmssDiv").show();
        	$("#cronDiv").hide();
        	$("#triggerDiv").hide();
            break;
        }
        case '1': {
        	$("#weekDiv").show();
        	$("#monthDiv").hide();
        	$("#quarterDiv").hide();
        	$("#yearDiv").hide();
        	$("#awsDiv").hide();
        	$("#hhmmssDiv").show();
        	$("#cronDiv").hide();
        	$("#triggerDiv").hide();
            break;
        }
        case '2': {
        	$("#weekDiv").hide();
        	$("#monthDiv").show();
        	$("#quarterDiv").hide();
        	$("#yearDiv").hide();
        	$("#awsDiv").hide();
        	$("#hhmmssDiv").show();
        	$("#cronDiv").hide();
        	$("#triggerDiv").hide();
            break;
        }
        case '3': {
        	$("#weekDiv").hide();
        	$("#monthDiv").hide();
        	$("#quarterDiv").show();
        	$("#yearDiv").hide();
        	$("#awsDiv").hide();
        	$("#hhmmssDiv").show();
        	$("#cronDiv").hide();
        	$("#triggerDiv").hide();
        	$("#monthOfSession").customSelect();
            $("#dayOfSession").customSelect();
            break;
        }
        case '4': {
        	$("#weekDiv").hide();
        	$("#monthDiv").hide();
        	$("#quarterDiv").hide();
        	$("#yearDiv").show();
        	$("#awsDiv").hide();
        	$("#hhmmssDiv").show();
        	$("#cronDiv").hide();
        	$("#triggerDiv").hide();
            $("#monthOfYear").customSelect();
            $("#dayOfYear").customSelect();
            break;
        }
        case '5': {
        	$("#weekDiv").hide();
        	$("#monthDiv").hide();
        	$("#quarterDiv").hide();
        	$("#yearDiv").hide();
        	$("#awsDiv").hide();
        	$("#hhmmssDiv").hide();
        	$("#cronDiv").show();
        	$("#triggerDiv").hide();
            break;
        }
        case '6': {
        	$("#weekDiv").hide();
        	$("#monthDiv").hide();
        	$("#quarterDiv").hide();
        	$("#yearDiv").hide();
        	$("#awsDiv").show();
        	$("#hhmmssDiv").hide();
        	$("#cronDiv").hide();
        	$("#triggerDiv").hide();
            $("#fixedFreSelect").customSelect();
            break;
        }
        case '7': {
        	$("#weekDiv").hide();
        	$("#monthDiv").hide();
        	$("#quarterDiv").hide();
        	$("#yearDiv").hide();
        	$("#awsDiv").hide();
        	$("#hhmmssDiv").hide();
        	$("#cronDiv").hide();
        	$("#triggerDiv").show();
            if (!isCheckedClassTrigger) {
            	$("#trigger").checkClass({
        			sid : document.all.sid.value,
        			appId : function(){$("#appId").val()},
        			type : "trigger"
        		});
                isCheckedClassTrigger = true;
            }
            break;
        }
    }
}

//img action...
function changeArea(obj, rowData) {
    var obj = document.getElementById(obj);
    var rowData = document.getElementById(rowData);
    var sourceIMG = obj.src.substring(obj.src.lastIndexOf("/") + 1);
    if (sourceIMG == "collapsed_button.gif") {
        obj.src = "../apps/_bpm.platform/img/model/expanded_button.gif";
        rowData.style.display = "";
    } else {
        obj.src = "../apps/_bpm.platform/img/model/collapsed_button.gif";
        rowData.style.display = "none";
    }
}

//-------------
function checkNull(obj, msg) {
    if (obj.value == "") {
        alert(msg);
        obj.focus();
        return false;
    } else {
        return true;
    }
}

// 检测正整数
function checkPosInt(x) {
    var reg = new RegExp("^[1-9][0-9]*$");
    return reg.test(x);
}

// 检测排序,是否从小到大排列
function checkSort(arryObj) {
    var mn = -1;
    var mx;
    for (var i = 0; i < arryObj.length; i++) {
        if (mn < parseInt(arryObj[i])) {
            mn = parseInt(arryObj[i]);
        } else {
            return false;
        }
    }
    return true;
}

function goBack() {
    var sid = document.all.sid.value;
    window.location.href = encodeURI("./w?sid=" + sid + "&cmd=CONSOLE_I_JOB_SCHEDULE_LIST");
}

// 设置radio
function setRadioChecked(checkValue) {
    checkRadio(document.all.type, checkValue);
}

function checkRadio(r, v) {
    for (var i = 0; i < r.length; i++) {
        if (r[i].value == v) {
            $(r[i]).check("option", "checked", true);
            break;
        }
    }
}

function select(sel, value) {
    for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i].value == value) {
            sel.options[i].selected = true;
            $(sel).customSelect(value);
            break;
        }
    }
}

function changeFixedFreSelect(obj) {
    if ($(obj).val() == "-1" || $(obj).val() == "0") {
        $("#timez").val($(obj).val());
    } else {
        $("#timez").val("");
    }
    timezChange($(obj).val());
}
