$(function() {
    if(document.getElementById('classz').type == "text"){
        $("#classz").checkClass({
            sid : document.all.sid.value,
			appId : function(){return $("#appId").val();},
			type : "job"
        });
    }

    // nativecall和常规job共用一个模板，但nc需要隐藏自定义参数
	if ($("input[name='jobGroup']").val() == 'NativeCall') {
		$(".param_tr").hide();
	}
   $("#isStateful").prop("checked", $("#isStateful").val() == "true");
   $("#concurrent").prop("checked", $("#concurrent").val() == "true");
   $("#concurrent,#isStateful").check("update").on("ifChanged",function(){
	   $(this).val($(this).prop("checked"));
    });
    if (triggerRule.length > 0) {
        initRule(triggerRule);
        setRadioChecked(triggerRule[0]);
        showCycleDiv(triggerRule[0]);
    }
    
	$("input[name=classz]").attr("awsui-qtip", interfaceMessageError);
});
function save(cmd) {
    if (!checkInput()) {
        return false;
    } else {
        frmMain.triggerRule.value = getTriggerRule();
        frmMain.cmd.value = cmd;
		//通知规则
		setNotificationFormData();
		var disabled = $(frmMain).find(':input:disabled').removeAttr('disabled');
        var serialized = $(frmMain).serializeArray();
        disabled.attr('disabled','disabled');
		$(".awsui-btn").attr("disabled", true);
		$(".awsui-btn").addClass("disable");
		
        awsui.ajax.request({
            type : "POST",
            url : "./jd",
            data : serialized,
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
				window.location.href = url;
				that.loadJobList("refresh");
			}
        });
    }
}

// 检测输入交验
function checkInput() {
	if (document.all.appId != null && document.all.appId.value == "") {
        $.simpleAlert(applicationNameIsNotEmpty, "info", 2000);
        return false;
    }
    
    if (document.all.name.value == "") {
        $.simpleAlert(taskNameNotEmpty, "info", 2000);
        return false;
    }
    if (document.all.name.value.length>120) {
        $.simpleAlert(taskNameLenthLength, "info", 2000);
        return false;
    }
    if (document.all.classz.value == "") {
        var tmpTitle = taskExecute;
		if (newJobFlag != undefined && newJobFlag != null && newJobFlag != "" && newJobFlag == "1") {
			if ($("#td_cz").text() != tmpTitle) {
				tmpTitle = 'CC NativeCall'
			}
		} else {
			if ($("#td_cz").prev().text() != tmpTitle) {
				tmpTitle = 'CC NativeCall'
			}
		}
       
         $.simpleAlert("["+tmpTitle+"]"+notEmpty, "info", 2000);
        return false;
    }
    if (document.all.userParam.value.length>480) {
        $.simpleAlert(customerParamLength, "info", 2000);
        return false;
    }
    if (document.all.desc.value.length>480) {
        $.simpleAlert(descriptionLength, "info", 2000);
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
function checkConcurrent(obj){
    if(obj.checked == true){
        obj.value = "true";
    }else{
        obj.value = "false";
    }
}
