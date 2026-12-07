var oldGroupName = "";
$(document).ready(function() {
	if (!structure) {
		$("#structure_tr").hide();
	}else{
		$("#target_tr").hide();
	}
	init();
	oldGroupName = $("select[name='groupName']").val();
	var opt = {
		width: 140
	};
	$("#groupName").select2(opt);
	$("#boType").select2(opt);
})
function init() {
	//初始化模型管理员
	var currentObj = $('<pre>').hide().appendTo(document.body);
	$(currentObj).html($("#createUser").val()).css('font', "normal 13px");
	var width = currentObj.width();
	currentObj.remove();
	$('#createUserText').width(width + 10);
	$("#processAdministrator").width(jQuery('#createUserText').parent().parent().width() - $('#createUserText').width());
	$("#processAdministrator").css("margin-left", "-4px");
	$("#processMangeRole").width(jQuery('#createUserText').parent().parent().width() + 3);
	$("#processMangeRole").css("margin-top", "4px");
	$("#createUserText").next().css("border-left", "none");
	//初始化模型管理员供选择的ui宽带
	//$("#managerUl").width($("#master").width()+10);
}

function searchAppName() {
	var key = jQuery("#master").val().trim();
	var keyArr = key.split(',');
	var searchKey = keyArr[keyArr.length - 1];
	var param = {
		"query" : searchKey,
		"param1" : $("#appId").val(),
		"param2" : '',
		"param3" : '',
		"opt" : ''
	};
	awsui.ajax.request({
		url : './jd',
		type : "POST",
		url : "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_COMMON_LIVESEARCH_DATA_JSON",
		data : param,
		dataType : "json",
		success : function(r) {
			var lis = "";
			for (var i = 0; i < r.length; i++) {
				var isCheck = "";
				var value = r[i]['displayField'].substring(0, r[i]['displayField'].indexOf("<"));
				for (var j = 0; j < keyArr.length; j++) {
					if (value == keyArr[j]) {
						isCheck = "checked";
					}
				}
				lis += "<li><input type='checkbox'  " + isCheck + " value='" + r[i]['displayField'] + "' style='vertical-align: middle;' onclick='toMaster(this)'>" + r[i]['displayField'] + "</li>";
			}
			$("#managerUl").html(lis);
			$("#managerUl").menu({
				target : $("#master")
			});
		}
	});
}

function toMaster(param) {
	var totalMaster = [];
	var selMasters = [];
	var flag = false;
	var i = 0;
	$("#managerUl input[type='checkbox']").each(function() {
		var selMaster = $(this).val().substring(0, $(this).val().indexOf("<"));
		if ($(this).prop('checked')) {
			selMasters[i] = selMaster;
			i++;
		}
	});
	$("#master").val(selMasters.join(','));
}

function checkMaster() {
	var master = [];
	awsui.ajax.request({
		url : './jd',
		type : "POST",
		async : false,
		url : "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_COMMON_LIVESEARCH_DATA_JSON",
		data : {
			"query" : '',
			"param1" : $("#appId").val(),
			"param2" : '',
			"param3" : '',
			"opt" : ''
		},
		dataType : "json",
		success : function(r) {
			for (var i = 0; i < r.length; i++) {
				master[i] = r[i]['displayField'].substring(0, r[i]['displayField'].indexOf("<"));
			}
		}
	});
	return master;
}

function saveBaseData() {
	var form = frmMain;
	if (form.entityTitle.value == null || form.entityTitle.value.length == 0 || form.entityTitle.value.trim().length == 0) {
		$.simpleAlert('[' + 存储标题 + ']' + 不允许为空, 'info', 2000, {
			model : true
		});
		return false;
	}
	if (!validateLengthAndSpace(模型管理员, form.master.value)) {
		return false;
	}
	if (!validateLengthAndSpace(模型管理员, form.master.value, 1000, true, false)) {
		return false;
	}
	/*else{
	var master = checkMaster();
	var selMaster = $("#master").val().trim().split(',');
	for(var i = 0; i<selMaster.length; i++){
	var count=0;
	for(var j = 0; j<master.length; j++){
	if(selMaster[i] !=master[j]){
	count++;
	}
	}
	if(count == master.length){
	$.simpleAlert("[" + 模型管理员 + "]" + 不正确,"info",2000);
	return false;
	}
	}
	}*/
	/******************************************/
	if (!validateLengthAndSpace(存储标题, form.entityTitle.value, 100, true, false)) {
		return false;
	}
	/******************************************/
	if (form.entityName.value.indexOf(".") > -1) {
		$.simpleAlert('[' + 表 + '/' + 视图名称 + ']' + 不允许包含特殊字符, 'info', 2000, {
			model : true
		});
		return false;
	}
	if (!validateLengthAndSpace(存储名称, form.entityName.value)) {
		return false;
	}
	if (!validateLengthAndSpace(存储名称, form.entityName.value, 50, false, false)) {
		return false;
	}
	disableAll();
	awsui.ajax.request({
		url : './jd',
		type : "POST",
		dataType : "json",
		data : {
			sid : $("#sid").val(),
			cmd : 'CONSOLE_M_BO_DESIGN_BASEDATA_SAVE',
			appId : form.appId.value,
			boDefId : form.boDefId.value,
			entityTitle : form.entityTitle.value,
			collection : form.collection.value,
			groupName : form.groupName.value,
			boType : form.boType.value,
			master : $("#createUserText").html(),
			isManaged : $("#managed").prop("checked"),
			securityLevel : $("#securityLevel").val()
		},
		ok : function(r) {
			enableAll();
			try {
				parent.parent.setCurrentTabName("<img src='../commons/img/model/biz/bo16.png' width='16'> " + form.entityTitle.value);
			} catch (e) {
			}
			try {
				parent.parent.refreshNavAndList();
			} catch (e) {
			}
			//刷新历史记录
			refreshHis('bo');
			if (oldGroupName != form.groupName.value) {
				refreshTree();
			}
			var data = r.data;
			if (data != undefined && data.oldTitle != undefined) {
				awsui.ajax.request({
					url: './jd',
					type: "POST",
					dataType: "json",
					data: {
						sid: $("#sid").val(),
						cmd: 'CONSOLE_M_BO_DESIGN_SMART_UPDATE_FORM_TITLE',
						boDefId: form.boDefId.value,
						oldTitle: data.oldTitle
					},
					ok: function (r) {
						var boNotify = r.data.boNotify;
						if (boNotify != undefined && boNotify.title != undefined) {
							$.notification({
								title: boNotify.title,
								description: boNotify.description,
								icon: "&#xe75e;",
								delay: 20000,
								fontSize: 45
							});
						}
					}
				});
			}
		},
		err: function(r) {
			window.location = "./w?sid="+$("#sid").val()+"&cmd=CONSOLE_M_BO_DESIGN_BASEDATA_OPEN&boDefId="+$("input[name='boDefId']").val();
		}
	});
}

function refreshTree() {
	try {
		var bmnvWin = parent.parent.document.getElementById('bm_navigation').contentWindow;
		bmnvWin.refreshBMTree();
	} catch (e) {
	}
}
