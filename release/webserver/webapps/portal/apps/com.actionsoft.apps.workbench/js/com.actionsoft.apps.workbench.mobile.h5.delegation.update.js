//初始化方法
var applicantPicker;
var roles = [];
$(function () {
	mui.init();
	mui.os.plus = false;
    applicantPicker = new mui.PopPicker();
    getApplicationIdentity();

//	var startPicker = new mui.DtPicker({
//		type:"date"
//	});
	var endPicker = new mui.DtPicker({
		type: "date"
	});
//	$("#delegateuser").address({inDialog:false});
	try {
//		  UIInit.initUIComponentAddress('delegateuser',{"placeholder":"","addressType":"user","isAdvMode":false});
		UIInit.initUIComponentAddress('delegateUserName', {"placeholder": "", "addressType": "user", "isAdvMode": true, "companyList": "", "addressSetting": {"rootDetpId": "", "isDisplayMap": false, "rootHide": false, "hideSubDeptAsCompany": false, "isDisplayOtherMap": false, "layerFrom": "", "layerTo": "", "range": "department|team", "delimiter": ",", "choiceType": "single", "itemDisplayType": "all", "leafType": "user", "filterClass": ""}, "sourceField": "UID,USERNAME", "targetField": "delegateuser,delegateUserName"});
	} catch (e) {
		if (window.console) {
			console.log(e)
		}
		;
	}
//	
	//返回
	$("#returnMobileButton").off('click').on('click', function () {
		window.location.href = "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.workbench_mobile_h5_delegation_page";
	});
    //申请人身份
    $("#applicant").off("click").on("click", function () {
        applicantPicker.show(function (selectItems) {
            $("#applicant").val(selectItems[0].text);
            $("#applicantId").val(selectItems[0].value);

        })
    });
	//开始时间
	$("#startTimeIcon,#startTime").off("click").on("click", function () {
		startPicker.show(function (selectItems) {
			$("#startTime").val(selectItems);
		})
	});
	//失效时间
	$("#endTimeIcon,#endTime").off("click").on("click", function () {
		endPicker.show(function (selectItems) {
			$("#endTime").val(selectItems);
		})
	});
	//提交委托
	// $("#saveDelegationBtn").off("click").on("click", function () {
	// 	disableBtn();
	// 	saveDelegation();
	// });
	mui('.mui-tab-item').off('tap').on('tap', 'button', function (e) {
		disableBtn();
		saveDelegation();
	});
	resizeDiv();//自适应DIV高度
	// 当改变窗口大小时自适应DIV高度
	$(window).off("resize.main").on("resize.main", function () {
		resizeDiv();
	});
});

function getApplicationIdentity () {
    awsui.ajax.request({
        url: './jd',
        type: 'POST',
        dataType: 'json',
        alert: false,
        data: {
            sid: $("#sid").val(),
            uid: $("#applicantuser").val(),
            cmd: 'com.actionsoft.apps.workbench_get_applicationrole'
        },
        success: function (r) {
            var roleArr = r.data.roleArr;
            for (var i = 0; i < roleArr.length; i++) {
                roles.push({text:roleArr[i].text,value:roleArr[i].id})
            }
            applicantPicker.setData(roles);
            initDelegationData();//初始化委托数据
        },fail:function () {
            initDelegationData();//初始化委托数据
        }
    });
}

function onAddressSelectedEvent(boItemName, val, jsonVal, valueUids) {
    console.log(boItemName)
    if (boItemName == 'delegateUserName') {
        getDelegateIdentity(val);
    }
}

function getDelegateIdentity (val) {
    var valueUids = [];
    valueUids.push(val)
    awsui.ajax.request({
        url: './jd',
        type: 'POST',
        dataType: 'json',
        alert: false,
        data: {
            sid: $("#sid").val(),
            cmd: 'com.actionsoft.apps.workbench_get_delegaterole',
            valueUids: JSON.stringify(valueUids)
        },
        success: function (r) {
            $("#delegateuserIdentity").val(r.data.ids);
        }
    });
}

//自适应DIV高度
var resizeDiv = function () {
	var auto_width = $(".from-item").width();
	$('#username,.awsui-buttonedit-wrap').width(auto_width - 200);
	$('.from-input').width(auto_width - 200);
};

function enableBtu() {
	$("#saveDelegationBtn").removeAttr("disabled");
}

function disableBtn() {
	$("#saveDelegationBtn").attr("disabled", 'disabled');
}

//初始化数据
function initDelegationData() {
	if (!delefationModel) return;
	if (delefationModel.length > 0) {
		$("#delegateUserName").val(delegateName).trigger("change");;//代理人
		$("#delegateuser").val(delefationModel[0].delegateUser);//代理人
		$("#applicantuser").val(delefationModel[0].applicantUser);//委托人
		var beginTime = delefationModel[0].beginTime;
		if (beginTime.indexOf("|") > 0) {
			beginTime = beginTime.split("|")[0];
		}
		$("#startTime").val(beginTime);//开始时间
		var endTime = delefationModel[0].endTime;
		if (endTime.indexOf("|") > 0) {
			endTime = endTime.split("|")[0];
		}
		$("#endTime").val(endTime);//失效时间
		$("#reason").val(delefationModel[0].delegateReason);//委托说明
        var delegateuserIdentityText = delefationModel[0].delegateuserIdentityText;
        if (delegateuserIdentityText) {
            var applicantCompanyId = delefationModel[0].applicantCompanyId;
            var applicantDeptId = delefationModel[0].applicantDeptId;
            var applicantRoleId = delefationModel[0].applicantRoleId;
            var updateApplicationId = applicantCompanyId + "|" + applicantDeptId + "|" + applicantRoleId;
            applicantPicker.pickers[0].setSelectedValue(updateApplicationId, 2000);
            for (var i = 0; i < roles.length; i++) {
                if(roles[i].value == updateApplicationId){
                    $("#applicant").val(roles[i].text);
                    $("#applicantId").val(roles[i].value);
                }
            }
            var delegateCompanyId = delefationModel[0].delegateCompanyId;
            var delegateDeptId = delefationModel[0].delegateDeptId;
            var delegateRoleId = delefationModel[0].delegateRoleId;
            var delegateUids = delegateCompanyId + "|" + delegateDeptId + "|" + delegateRoleId;
            $("#delegateuserIdentity").val(delegateUids);
        }
	}
}

function saveDelegation() {
	var scopetype = 0;
	var scopeList = [];
	var delegateuser = $("#delegateuser").val();
	var applicantuser = $("#applicantuser").val();
	delegateuser = delegateuser.replace(/<(.*?)>/g, "");
	var begin = $("#startTime").val();
	var end = $("#endTime").val();
	var reason = $("#reason").val();
	var time = 2000;
	if (delegateuser == "") {
		$.simpleAlert("代理人不允许为空", "info", time);
		enableBtu();
		return false;
	}
	if (begin == "") {
		$.simpleAlert("生效时间不允许为空", "info", time);
		enableBtu();
		return false;
	}
	if (end == "") {
		$.simpleAlert("失效时间不允许为空", "info", time);
		enableBtu();
		return false;
	}
	if (begin > end) {
		$.simpleAlert("失效时间不能小于生效时间", "info", time);
		enableBtu();
		return false;
	}
	if (reason == "") {
		$.simpleAlert("委托说明不允许为空", "info", time);
		enableBtu();
		return false;
	} else {
		if (reason.toLowerCase().indexOf("<script>") > -1 || reason.toLowerCase().indexOf("</script>") > -1) {
			$.simpleAlert("委托说明不允许包含脚本", "info", time);
			enableBtu();
			return false;
		}
	}
	if (reason.length > 200) {
		$.simpleAlert("委托说明不允许超出200字", "info", time);
		enableBtu();
		return false;
	}
    var applicantId = $("#applicantId").val();//委托人身份
    var delegateuserIdentity = $("#delegateuserIdentity").val()//代理人身份
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		dataType: "json",
		data: {
			cmd: "com.actionsoft.apps.workbench_delegation_update",
			sid: $("#sid").val(),
			delegationId: $("#delegationId").val(),
            applicantuserIdentity: applicantId,
            delegateuserIdentity: delegateuserIdentity,
			userIds: delegateuser,
			end: end
		},
		success: function (data) {
			window.location.href = "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.workbench_mobile_h5_delegation_page";
		}
	});
}