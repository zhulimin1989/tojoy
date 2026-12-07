var isAllowCopyBtn;
var singleTmpBtn;
$(document).ready(function () {
	var initCopyConfig = JSON.parse($("#copyConfig").val());
	var isAllowCopyVal = false;
	if ($("#isCopyConfig").val() == 'true') {
		if(initCopyConfig.isAllowCopy){
			isAllowCopyVal = true;
		}else {
			isAllowCopyVal = false;
		}
	}else {
		isAllowCopyVal = true;
	}
	//初始化SwitchButton
	isAllowCopyBtn = initSwitchButton("isAllowCopy", isAllowCopyVal, function () {
		if ($("#isAllowCopy").prop("checked") == true) {
		} else {
		}
	});
	var singleTmpVal = false;
	if ($("#isCopyConfig").val() == 'true' && initCopyConfig.copyFormType == "fixCopyTmp") {
		singleTmpVal = true;
	}
	//初始化SwitchButton
	singleTmpBtn = initSwitchButton("singleTmp", singleTmpVal, function () {
		if ($("#singleTmp").prop("checked") == true) {
			$("#fixCopyTmpSelectDown").show();
			$("#singleTmpSelectDown").hide();
			$("#copyTmpTip").html("由管理员设定历史表单作为模板");
			selectFixTmp();
			$("#fixbackcontent").show();
		} else {
			$("#fixCopyTmpSelectDown").hide();
			$("#singleTmpSelectDown").show();
			$("#copyTmpTip").html("使用个人历史任务的数据作为模板填写表单");
			$("#fixbackcontent").hide();
		}
	});
	$("#fixCopyTmpSelectDown").downSelect([
		{
			btnId: "fixCopyTmpBtn",
			type: "html",
			active:true,
			backgroundColor:"#FFB800",
			color:"#634700",
			name: "固定模板"
		}
	]);
	$("#singleTmpSelectDown").downSelect([
		{
			btnId: "singleTmpBtn",
			type: "html",
			active:true,
			backgroundColor:"#FFB800",
			color:"#634700",
			name: "个人模板"
		}
	]);
	if ($("#isCopyConfig").val() == 'true' && initCopyConfig.copyFormType == "fixCopyTmp") {
		$("#fixCopyTmpSelectDown").show();
		$("#singleTmpSelectDown").hide();
		$("#copyTmpTip").html("由管理员设定历史表单作为模板");
	} else {
		$("#fixCopyTmpSelectDown").hide();
		$("#singleTmpSelectDown").show();
	}
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
	} else {
		$("#fixCopyTmpBtn").on("click", function () {
			selectFixTmp()
		});
	}
	//根据copyConfig 初始化页面配置
	var isCopyConfig = $("#isCopyConfig").val();
	if (copyOrHistoryType == 'historyField') {
		$("#SecurityTable .awsui-iconfont").addClass('history_item');
		$(".formCopyTable,.copy_head").hide();
		$(".historycls").show();
		var historyConfig = JSON.parse($("#historyConfig").val());
		$("input[name='formcopyfiled']").check("option", "checked", false);
		if (historyConfig.selectField != undefined) {
			var selectField = historyConfig.selectField;
			for (var n in selectField) {
				var list = selectField[n];
				for (var key in list) {
					$("input[name='formcopyfiled'][boitemmodelid='" + key + "']").check("option", "checked", true);
				}
			}
		}
		if (historyConfig.keyField != undefined) {
			var keyField = historyConfig.keyField;
			for (var bodefId in keyField) {
				var tip = keyField[bodefId];
				$("#keyField_" + bodefId).val(tip);
			}
		}
	} else {
		var isCopyConfig = $("#isCopyConfig").val();
		if (isCopyConfig == "true") {
			var initCopyConfig = JSON.parse($("#copyConfig").val());
			//初始化是否允许复制
			var isAllowCopy = initCopyConfig.isAllowCopy;
			if (isAllowCopy) {
				$("#isAllowCopy").check("option", "checked", true);
			} else {
				$("#isAllowCopy").check("option", "checked", false);
			}
			//初始化选择模板
			var initCopyFormType = initCopyConfig.copyFormType;
			if (initCopyFormType == "singleTmp") {
				$("#fixbackcontent").hide();
			}
			else {
				$("#fixCopyTmp").check("option", "checked", true);
				var initFixForm = initCopyConfig.fixForm;
				var initBackFixForm = "";
				var arr = [];
				for (var key in initFixForm) {
					arr.push(initFixForm[key]);
				}
				for (key in arr) {
					var srr = arr[key].split(";");
					initBackFixForm += "<div style='width: 96%;padding: 5px' class='select_tmp_del' >" +
						"<input onblur='change_tmp_name(this)' class='awsui-input' id='" + srr[0] + "' bindId='" + srr[1] + "' name='change_select_tmp' value='" + srr[2] + "' select_time='" + srr[3] + "'>" +
						"<i onclick='select_tem_del(this)' style='color:#D9422F;margin-left:5px;font-size: 16px; cursor: pointer;line-height:28px' class='awsui-iconfont'>&#58918;</i>" +
						"</div>";
					//initBackFixForm += "<div class='fixtmp' id='" + srr[0] + "' bindId='" + srr[1] + "' name='" + srr[2] + "' title='" + srr[2] + "'>" + srr[2] + "</div>";
				}
				$("#fixbackcontent").html(initBackFixForm);
				$("#fixbackcontent").show();
			}
			//初始化选择字段 火狐是null google 是"{}"
			var selectField = initCopyConfig.selectField;
			var count = 0;
			for (var key in selectField) {
				count++;
			}
			if (count != 0) {
				var initSelectFiled = JSON.stringify(initCopyConfig.selectField);
				$("input[name='formcopyfiled']").each(function (i, n) {
					var id = $(this).attr("boitemmodelid");
					if (initSelectFiled.indexOf(id) > 0) {
						$(this).check("option", "checked", false);
					}
				});
			} else {
				$("input[name='formcopyfiled']").each(function (i, n) {
					$(this).check("option", "checked", true);
				});
			}
			var unAllChecked = true;
			$("input[name='formcopyfiled']").each(function (i, n) {
				if (!$(this).is(":checked")) {
					unAllChecked = false;
				}
			});
			if (!unAllChecked) {
				$(".checkAll").check("option", "checked", false);
			}
		}
	}
	//全选
	$(".checkAll").on("ifClicked", function () {
		if (!$(this).is(":checked")) {
			$("input[name='formcopyfiled']").each(function () {
				$(this).check("option", "checked", true);
			});
		}
		else {
			$("input[name='formcopyfiled']").each(function () {
				$(this).check("option", "checked", false);
			});
		}
	});
	$(".singleCheck").on("ifChanged", function () {
		var isAllChecked = true;
		$("input[name='formcopyfiled']").each(function () {
			if (!$(this).is(":checked")) {
				isAllChecked = false;
			}
		});
		if (!isAllChecked) {
			$(".checkAll").check("option", "checked", false);
		}
		else {
			$(".checkAll").check("option", "checked", true);
		}
	});
	$("input[name='temtype']").on("ifChecked", function () {
		if ($(this).val() == "fixCopyTmp") {
			$("tr[id^=fixtmpcontent]").show();
			selectFixTmp("fixCopyTmp");
		}
		else {
			$("tr[id^=fixtmpcontent]").hide();
		}
	});
	/*if ($("#singleTmp").prop("checked")) {
		$("#fixbackcontent").hide();
	}*/
	consolePropertiesListClickEvent.init("#console-item-td");
});

function initSwitchButton(id, isChecked, changeEvent) {
	var op = getConsolePropertiesListSWStyle(changeEvent);
	var switchBtn = $("#" + id).switchButton(op);
	switchBtn.changeStatus(isChecked);
	var consoleOptTitle = $("div[itemname=" + id + "]").find(".console-opt-title");
	if (isChecked) {
		consoleOptTitle.addClass("console-txt-open");
	} else {
		consoleOptTitle.removeClass("console-txt-open");
	}
	$(".console-item[itemname=" + id + "]").attr("checkboxname", id + "SwBtn");
	return switchBtn;
}

//修改标题重新复制
function change_tmp_name(obj) {
	$(obj).attr('value', $(obj).val());
}

//删除模板
function select_tem_del(obj) {
	var options = {
		title: "提示",
		content: "确定要删除吗？执行删除操作会使该模板失效",
		onConfirm: function () {
			$(obj).parent().remove();
			if ($("#fixbackcontent").children().length == 0) {
				$("#fixbackcontent").hide();
			}
		},
		onClose: function () {
			return;
		}
	};
	$.confirm(options);
}

//选择模板作为指定模板
function selectFixTmp(fixCopyTmp) {
	//获取选中的模板
	parent.$("#copyDialog").hide();
	var height = parent.$("#copyDialog").height();
	var width = parent.$("#copyDialog").width();
	var copyfrmdlg = parent.FrmDialog;
	copyfrmdlg.open({
		height: height,
		width: width,
		title: "选择模板",
		url: "./w",
		data: {
			sid: $("input[name=sid]").val(),
			cmd: "CLIENT_COMMON_FORM_COPY_PAGE",
			tmpType: fixCopyTmp,
			processInstDefId: "",
			userTaskModelVersionId: $("#userTaskModelVersionId").val(),
			userTaskProcessActivityId: $("#userTaskProcessActivityId").val(),
			consoleType: "console",
			condition: "",
			pageIndex: 0
		},
		buttons: [
			{
				text: 确定, cls: "blue", handler: function () {
					var selectTmpBack = "";
					var secondFrm = $("#id-awsui-win-frm-2013-frm", parent.window.document);
					var firstFrm = $("#copyIframe", parent.window.document);
					var selectedTmp = false;
					$(secondFrm).contents().find('input:checked').each(function () {
						if ($(this).is(":checked")) {
							var id = $(this).attr("id");
							var select_time = $(this).attr("select_time");
							var bindid = $(this).attr("bindid");
							var tmp_value = $(this).attr("name");
							var has_selected = false;//是否选择过
							$("#fixbackcontent").children('div').find('input').each(function () {
								var tem_back_id = $(this).attr("id");
								if (id == tem_back_id) {
									has_selected = true;
								}
							});
							if (!has_selected) {
								selectTmpBack += "<div style='width: 96%;padding: 5px' class='select_tmp_del' >" +
									"<input onblur='change_tmp_name(this)' class='awsui-input' select_time='" + select_time + "' id='" + id + "' bindId='" + bindid + "' name='change_select_tmp' value='" + tmp_value + "'>" +
									"<i onclick='select_tem_del(this)' style='color:#D9422F;font-size: 20px; padding-left: 5px;cursor: pointer;' class='awsui-iconfont'>&#58918;</i>" +
									"</div>";
								selectedTmp = true;
							}
						}
					});
					if (selectedTmp) {
						$(firstFrm).contents().find("#fixbackcontent").append(selectTmpBack);
						//$(firstFrm).contents().find("#fixbackcontent").show();
					} else {
						$(firstFrm).contents().find("#singleTmp").check("option", "checked", true);
						//$(firstFrm).contents().find("#fixbackcontent").hide();
					}
					copyfrmdlg.close();
				}
			},
			{
				text: 取消, handler: function () {
					if ($("#fixbackcontent").children().length == 0) {
						$("#fixbackcontent").hide();
					}
					parent.$("#copyDialog").show();
					copyfrmdlg.close();
				}
			}
		],
		onClose: function () {
			parent.$("#copyDialog").show();
		}
	});
}

