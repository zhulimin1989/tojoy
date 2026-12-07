$(function() {
    if (triggerRule.length > 0) {
        initRule(triggerRule);
        setRadioChecked(triggerRule[0]);
        showCycleDiv(triggerRule[0]);
    }
});

function getHttpDef() {
    if ($("#httpUuid").val() == '') {
        $.simpleAlert("[CC HTTP]不允许为空", "info", 2000);
        return false;
    }

    return $("#httpUuid").val();
}

function save(cmd) {
    if (!checkInput()) {
        return false;
    } else {
    	var cz = $("#httpUuid").val();
        if (cz == '') {
            $.simpleAlert("[CC HTTP]不允许为空", "info", 2000);
            return false;
        }
        frmMain.cmd.value = cmd;
        frmMain.triggerRule.value = getTriggerRule();
        var params = {id:cz, startCondition:$("#startCondition").val(), reqArgs:$("#reqArgs").val()};
        frmMain.userParam.value = awsui.encode(params);
		//通知规则
		setNotificationFormData();
		$(".awsui-btn").attr("disabled", true);
		$(".awsui-btn").addClass("disable");
        awsui.ajax.request({
            type : "POST",
            url : "./jd",
        	async : false,
            data : $(frmMain).serialize(),
            success : function(r) {
				var that = parent;
				if (parentSideBar == "1") {
					var rightContentFrames = window.top.$("#frmMain").find(".content-right-content-frames[tit=job]");
					that = rightContentFrames[0].contentWindow;
				}
				that.changeText(r);
				var id = $("input[name='planId']").val();
				if (id == "" && r.data.planId != null) {
					id = r.data.planId;
				}
				//var parentSideBar = 1;
				var url = "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_I_JOB_SCHEDULE_OPEN&planId=" + id + "&appId=" + $("#appId").val() + "&jobType=" + $("input[name=jobGroup]").val() + "&parentSideBar=" + parentSideBar;
				//var url = "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_I_JOB_SCHEDULE_OPEN&planId=" + id+"&appId="+$("#appId").val() + "&jobType=" + $("input[name=jobGroup]").val();
				window.location.href = url;
				that.loadJobList("refresh");
            }
        });
    }
}

// 检测输入交验
function checkInput() {
    if (document.all.name.value == "") {
        $.simpleAlert("[任务名称]不允许为空", "info", 2000);
        return false;
    }
    if (document.all.name.value.length>120) {
        $.simpleAlert("[任务名称]长度不允许超出120个字符", "info", 2000);
        return false;
    }
    if (document.all.startCondition.value.length>480) {
        $.simpleAlert("[调用条件]长度不允许超出480个字符", "info", 2000);
        return false;
    }
    if (document.all.reqArgs.value.length>480) {
        $.simpleAlert("[请求参数]长度不允许超出480个字符", "info", 2000);
        return false;
    }
    if (document.all.desc.value.length>480) {
        $.simpleAlert("[描述]长度不允许超出480个字符", "info", 2000);
        return false;
    }
    if (getHttpDef() == false) {
        return false;
    }

    if (triggerChecked() === false) {
        return false;
    }
	if (!checkNotificationElement()) {
		return false;
	}

    return true;
}
