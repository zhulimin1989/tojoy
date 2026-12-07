var isCancelProcessSwBtn, isTrackFormSwitchSwBtn, isReminderTaskSwBtn, istaskOpenTypeSwBtn, isSecurityLayerSwBtn, accessSecurityTypeCheckboxSwBtn, isTimeDurationComplexSwBtn, isWariningTimeDurationComplexSwBtn, isQuickStartSwBtn, isFormSummarySwBtn;
jQuery(document).ready(function () {
	var isDw = $("#toolbar-startup").length == 0;
	var doReadyFunc = function () {
		try {
			var isDw = $("#toolbar-startup").length == 0;
			if (typeof iconfontArray != 'undefined') {
				$("#proIcon").css("background", $("#iconFontColor").val());
				if (!(typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth)) {
					var hh = 90;
					if (window.innerHeight > 340) {
						hh = window.innerHeight - 340;
					} else {
						hh = window.innerHeight * 0.7;
					}
					$('#proIcon').iconPicker({
						height: hh,
						type: 'background',
						icon: iconFontCode,
						background: $("#iconFontColor").val(),
						iconList: iconfontArray, //需要展示的字体库图标数组，数组结构参照：icon.array.js文档，如：var iconfontArray = [["公司", ""],["主页", "&#xe601;"]]
						callback: function (item, options) { //点击图标回调函数
							item.find(".awsui-iconfont").html(options.icon);
							$("#iconFontCode").val(options.icon);
							$("#iconFontColor").val(options.background);
							try {
								//调用钉钉设置图标方法
								setIconfont(options.icon, options.background);
							} catch (e) {
							}
						}
					});
					$("#processName").i18n({
						metadataType: "PROCESS_NAME_",
						keyID: $("#versionId").val(),
						appId: $("#appId").val(), //页面上有appId的input可以不用写
						sid: $("#sid").val(), //页面上有sid的input可以不用写
						uiType: "input"
					});
				} else {
					$("#proIcon i").css("cursor", "default");
					$(".awsui-public-box-title").html('');
				}
			}
			var isDw = $("#toolbar-startup").length == 0;
			var fullHeight = parent.jQuery("#properties_frame").height(); //ifram高度显示区域高度
			var topHeight = jQuery(".toolbar-tab-box").height();  //设置显示区域高度
			var cha = fullHeight - topHeight - 5;
			if (isDw) {
				parent.$("#properties_frame").get(0).contentWindow.initExSetting();
			} else {
				jQuery("#toolbar-area").css('height', cha);
				initExSetting();
			}
			//初始化tab
			var tabs = jQuery("li[name=toolbartab]");
			tabs.bind("click", function () {
				var toolbarId = jQuery(this).attr("toolbarId");
				if (toolbarId == 'toolbar-startup') {
					var winHeight = $(window).height();
					if (winHeight < 260) {
						winHeight = 430;
					}
					var frameHeight = winHeight - 260;
					if (frameHeight < 200) {
						frameHeight = 200;
					}
					$("#startupFrame").css("height", frameHeight);
					var processDefId = $("#versionId").val();
					if (processDefId == "") {//版本ID为空时，是流程第一次新建，可以使用流程ID
						processDefId = $("#processDefId").val();
					}
					var url = './w?sid=' + frmMain.sid.value + '&cmd=CONSOLE_M_COMMON_SECURITYGROUP_OPEN&permissionType=process&id=' + processDefId;
					$("#startupFrame").attr("src", url);
					setQuickStart();
					setFormSummary();
				} else if (toolbarId == 'toolbar-dataview') {
				} else if (toolbarId == 'toolbar-view') {
					$("#rtType").trigger("change");
					isShowNoViewContent();
				} else if (toolbarId == 'toolbar-template' && $("#templateFrame").attr("src") == "") {
					var url;
					var processDefId = $("#processDefId").val() || $("#versionId").val();
					if ($("#isTpl").val() == "true") {
						var url = './w?sid=' + frmMain.sid.value + '&cmd=com.actionsoft.apps.addons.tpl_manager&processDefId=' + processDefId;
					} else {
						var url = './w?sid=' + frmMain.sid.value + '&cmd=com.actionsoft.apps.addons.tpl_log&processDefId=' + processDefId;
					}
					$("#templateFrame").attr("src", url);
				}
				tabs.attr("class", "tab-normal").removeAttr("active");
				jQuery(this).attr({
					"class": "tab-active",
					"active": "true"
				});
				jQuery(".toolbar-items-container").hide();
				jQuery("#" + toolbarId).show();
				if (toolbarId == 'toolbar-extendAttr') {
					setExtendPropertyHeight();//该函数来自console.m.process.design.userTask.prop.extendAttr.js
					// initExSetting();
					initExtendPropertyCombobox();
				}
				if (toolbarId == 'toolbar-startup') {
					setQuickStart();
					setFormSummary();
				}
				if (toolbarId == 'toolbar-data') {
					if (!(typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth)) {
						if (!window["defaultValue_Codemirror"]) {
							var contextData = {};
							contextData.data = [];
							contextData.appId = parent.$("#appId").val();
							contextData.processDefId = parent.$("#processDefId").val();
							var options = {
								sid: frmMain.sid.value,
								inDialog: true,
								defaultValue: "",
								contextData: contextData,
								targetWindow: parent,
								id: "defaultValue"
							}
							$("#defaultValue").awsFormula(options);
						} else {
							window["defaultValue_Codemirror"].refresh();
						}
					}
					$("#variableType").select2();
					isShowNoMessageContent("varTable", "noVariableContent");
					isShowButtons(".messageRowCls", ".messageDelBtnCls");
				}
				if (toolbarId == "toolbar-message") {
					isShowNoMessageContent("messageTable", "noMessageContent");
				}
				if (toolbarId == "toolbar-signal") {
					$("#signalType").select2();
					isShowNoMessageContent("signalTable", "noSignalContent");
				}
				if (toolbarId == 'toolbar-dataview') {
					$(".awsui-code-content").find(".awsui-at").each(function () {
						window[$(this).attr("id") + "_Codemirror"].refresh();
					});
				}
				if (typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth) {
					$("select,input[type!=hidden]").attr("disabled", "disabled");
					$('.console-item').unbind('click');
					$(".console-menu-btn").off("hover");
					$(".console-menu-btn-active").removeClass('console-menu-btn-active');
					$("input").each(function () {
						if ($(this).attr("data-switchery") == "true") {//开关
							var switchButton = eval($(this).attr("id") + "SwBtn");
							switchButton.disable();
						}
						if ($(this).hasClass("select2-hidden-accessible")) {//select2
							$(this).prop("disabled", true);
						}
					});
					$("#buttonCreateVar").remove();
				}
			});
			//主动触发
			jQuery("input[name='isCancelProcess']").trigger('onclick');
			jQuery("#accessSecurityType").trigger('onchange');
			jQuery("#extendPropertyShow").trigger('onchange');
			setTimeout(function () {
				$('#shortMessageNotifyTemplate').css("width", "98%");
				if ($("#shortMessageNotifyTemplate").length > 0 && !(typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth)) {
					if (!window["shortMessageNotifyTemplate_Codemirror"]) {
						var contextData = {};
						contextData.data = [];
						contextData.appId = parent.$("#appId").val();
						contextData.processDefId = parent.$("#processDefId").val();
						var options = {
							sid: frmMain.sid.value,
							inDialog: true,
							defaultValue: $('#shortMessageNotifyTemplate').val(),
							contextData: contextData,
							targetWindow: parent,
							id: "shortMessageNotifyTemplate"
						}
						$("#shortMessageNotifyTemplate").awsFormula(options);
						$("#shortMessageNotifyTemplate").next().css("width", "98%");
					} else {
						window["shortMessageNotifyTemplate_Codemirror"].refresh();
					}
				}
				$("#isCancelProcess").on("ifChanged", function () {
					setCancelProcess();
				});
				setCancelProcess();
				$("#isQuickStart").on("ifChanged", function () {
					setQuickStart();
				});
				setQuickStart();
				$("#isFormSummary").on("ifChanged", function () {
					setFormSummary();
				});
				setFormSummary();
			}, 10);
			//数据访问策略 图片控制
			setAccessSecurityAjax();
			if (isDw) {
				$("#rtType").trigger("change");
				$('#processAdministrator').css('width', 145);
			} else {
				setTimeout(function () {
					$('#processAdministrator').css('width', '98%');
				}, 10);
				$('#processAdministrator').css('width', '98%');
			}
			var currentObj = $('<pre>').hide().appendTo(document.body);
			$(currentObj).html($("#createUser").val()).css('font', "normal 13px");
			var width = currentObj.width();
			currentObj.remove();
			$('#createUserText').width(width + 10);
			var dwWidth = isDw ? 59 : 0;
			$("#processAdministratorTeam").width($('#createUserText').parent().parent().width() - $('#createUserText').width() - 10 - dwWidth + (isDw ? 2 : 0));
			$("#processAdministratorTeam").css("margin-left", "-5px");
			$("#processAdministratorRole").width($('#createUserText').parent().parent().width() - 11 - dwWidth + (isDw ? 2 : 0));
			$("#processAdministratorRole").css("margin-top", "3px");
			$("#createUserText").next().css("border-left", "none");
			//初始化select组件
			initSelect2();
			//初始化开关operateType
			initSwitchButtons();
			//初始化downSelect按钮组件
			initPopboxButtons();
			//初始化属性item点击事件
			initItemClickEvent();
			//鼠标经过显示事件触发器的刷新删除按钮
			showEventButtons();
			initProcessNotifyPanel();
			if (typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth) {
				$("select,input[type!=hidden]").attr("disabled", "disabled");
				$(".readonlyHide").remove();
			}
		} catch (e) {
			$("#propertiesMaker").hide();
			if (typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth) {
				$("select,input[type!=hidden]").attr("disabled", "disabled");
				$(".readonlyHide").remove();
			}
			throw e;
		}
		$("#propertiesMaker").hide();
		hidePropTag();
	}
	//外网速度延迟可能获取不到parent.$("#properties_frame").get(0).contentWindow.initExSetting
	if (isDw) {
		var checkIsReady = function(){
			setTimeout(function(){
				if(parent.$("#properties_frame").get(0).contentWindow.initExSetting != null){
					doReadyFunc();
				}else{
					checkIsReady();
				}
			},50);
		}
		if(parent.$("#properties_frame").get(0).contentWindow.initExSetting != null){
			doReadyFunc();
		}else{
			checkIsReady();
		}
	}else{
		doReadyFunc();
	}
});

function hidePropTag() {
	if (typeof (filterScheme) != "undefined") {
		var hides = filterScheme["processProps"];
		if ($.inArray("isSecurityLayer", hides) > -1 && $.inArray("accessSecurityType", hides) > -1) {
			$("#okControl").hide();
		}
		if ($.inArray("cancelProcessExclusiveActivitiesInput", hides) > -1) {
			$("#canelNode").remove();
			$("#historyPanel").removeClass('console-no-left-radius');
		}
		if ($.inArray("trackDiagramType", hides) > -1) {
			$("#trackFormBtn").remove();
			$("#allowTrackFormNode").removeClass('console-no-left-radius');
		}
		if ($.inArray("isTrackForm", hides) > -1) {
			$("#allowTrackFormNode").remove();
		}
		var commonOp = ["isDraftRemove", "isCancelProcess", "isCancelTask", "trackTag", "mailNotifyTemplate", "isTransferPriority", "taskOpenType"];
		var hideFlag = true;
		for (var k = 0; k < commonOp.length; k++) {
			if ($.inArray(commonOp[k], hides) < 0) {
				hideFlag = false;
				break;
			}
		}
		if (hideFlag) {
			$("#commonOp").hide();
		}
	}
	//cancelDownSelectBtnsPanel
}

/*****************20190902 改版新增js方法start***********************/
//初始化select组件
function initSelect2() {
	if (typeof processLevelType == 'undefined') {
		return false;
	}
	/**常规设置TAB**/
	var opt = {
		width: '97%',
		data: [
			{id: "0", text: "不指定"},
			{id: "1", text: "顶级流程"},
			{id: "2", text: "子流程"}
		]
	};
	$("#processLevelType").select2(opt);
	$("#processLevelType").val(processLevelType).trigger("change");
	$("#categoryName").select2({width: '100%'});
	$("#categoryName").val(parent.categoryName).trigger("change");
	//跟踪图样式
	$("#trackDiagramType").select2();
	//使用"默认任务催办模板"
	$("#mailNotifyTemplate").select2();
	/**事件触发器TAB**/
	//事件类型
	$("#rtType").select2({placeholder: "请选择事件类型"});
	//java类名
	$("#className").select2({placeholder: "请选择一个类"});
	if (typeof (formSummaryMeta) != "undefined") {
		var data = formSummaryMeta;
		for (var i = 0; i < data.length; i++) {
			var group = data[i]["children"];
			for (var n = 0; n < group.length; n++) {
				var obj = group[n];
				if (obj.id == "") {
					continue;
				}
				if (obj.boName == "" || obj.boName == null) {
				} else {
					obj.id = obj["boName"] + "." + obj["fieldName"];
				}
				if ($.inArray(obj.id, formSummary) > -1) {
					obj.selected = true;
				}
			}
		}
		var opt = {
			sid: $("#sid").val(),
			width: '100%',
			multiple: true,
			closeOnSelect: true,
			placeholder: "请选择...",
			defaultValue: formSummary,
			showBOFieldName: false,
			data: formSummaryMeta
		};
		$("#formSummary").boMetadataSelect(opt);
	}
}

function initSwitchButtons() {
	//作废
	initSwitchButtonsSimple("isDraftRemove", (typeof (isDraftRemove) != "undefined") ? isDraftRemove : '');
	//收回
	initSwitchButtonsSimple("isCancelTask", (typeof (isCancelTask) != "undefined") ? isCancelTask : '');
	//撤销
	cancelProcessSwitchBtn();
	//跟踪
	trackFormSwitch();
	//催办
	reminderSwBtn();
	//传递
	initSwitchButtonsSimple("isTransferPriority", (typeof (isTransferPriority) != "undefined") ? isTransferPriority : '');
	//链接
	taskOpenTypeSwBtn();
	//分布式
	initSwitchButtonsSimple("isMatrixDistributed", (typeof (isMatrixDistributed) != "undefined") ? isMatrixDistributed : '');
	//数据防篡改
	initSwitchButtonsSimple("isDataTamperProof", true);
	//任务防篡改
	initSwitchButtonsSimple("isTaskTamperProof", true);
	//审批防篡改
	initSwitchButtonsSimple("isApprovalTamperProof", true);
	//保密级别
	securityLayerSwBtn();
	//加固表单访问
	accessSecurityTypeSwBtn();
	//合理完成时限
	timeDurationComplexSwBtn();
	//宽延警告时限
	wariningTimeDurationComplexSwBtn();
	//默认标题
	quickStartSwBtn();
	//任务摘要
	formSummarySwBtn();
	//手机启动
	initSwitchButtonsSimple("isMobileStart", (typeof (isMobileStart) != "undefined") ? isMobileStart : '');
	//启动流程选身份
	initSwitchButtonsSimple("isMapRoleSelectAtStart", (typeof (isMapRoleSelectAtStart) != "undefined") ? isMapRoleSelectAtStart : '');
	//办理任务选身份
	initSwitchButtonsSimple("isIgnoreMapRoleSelect", (typeof (isIgnoreMapRoleSelect) != "undefined") ? isIgnoreMapRoleSelect : '');
}

function initSwitchButtonsSimple(id, isChecked) {
	var op = getConsolePropertiesListSWStyle();
	var switchBtn = $("#" + id).switchButton(op);
	if (typeof (switchBtn) != "undefined")
		switchBtn.changeStatus(isChecked);
	itemBindSwitchName(id, isChecked);
	return switchBtn;
}

//item绑定switch对象
function itemBindSwitchName(id, isCheck) {
	var item = $(".console-item[itemname=" + id + "]");
	item.attr("checkBoxId", id);
	//改变title字体颜色,选中样式console-txt-open
	var consoleOptTitle = item.find(".console-opt-title");
	var consoleOptDesc = item.find(".console-type");
	if (isCheck) {
		consoleOptTitle.addClass("console-txt-open");
		consoleOptDesc.removeClass("console-desc-close");
	} else {
		consoleOptTitle.removeClass("console-txt-open");
		consoleOptDesc.addClass("console-desc-close");
	}
}

//撤销
function cancelProcessSwitchBtn() {
	var op = getConsolePropertiesListSWStyle(function () {
		if ($("#isCancelProcess").prop("checked") == true) {
			$("#cancelDownSelectBtnsPanel").show();
			//开的时候需要将被隐藏的元素赋值为现在保存的值
			$("#cancelProcessExclusiveRule option").each(function () { //遍历全部option
				if ($(this).attr("selected") == "selected") {
					$("#cancelProcessExclusiveRule").val($(this).val()).trigger("change");
				}
			});
			$("#cancelProcessExclusiveActivitiesInput").val("");
			if (typeof (isResetLostHistory) != "undefined" && isResetLostHistory) {
				$("#isResetLostHistory").check("check");
			} else {
				$("#isResetLostHistory").check("uncheck");
			}
		} else {
			$("#cancelDownSelectBtnsPanel").hide();
			//关的时候需要初始化被隐藏的元素的值
			$("#cancelProcessExclusiveRule").val("1").trigger("change");
			$("#cancelProcessExclusiveActivitiesInput").val("");
			$("#isResetLostHistory").check("uncheck");
		}
	});
	isCancelProcessSwBtn = $("#isCancelProcess").switchButton(op);
	if (typeof (isCancelProcessSwBtn) != "undefined") {
		isCancelProcessSwBtn.changeStatus(isCancelProcess);
		itemBindSwitchName("isCancelProcess", isCancelProcess);
	}
	if (typeof (isCancelProcess) != "undefined" && isCancelProcess) {
		$("#cancelDownSelectBtnsPanel").show();
	} else {
		$("#cancelDownSelectBtnsPanel").hide();
	}
}

//跟踪
function trackFormSwitch() {
	var trackFormOpt = getConsolePropertiesListSWStyle(function () {
		if ($("#isTrackFormSwitch").prop("checked") == true) {
			$("#trackDownSelectBtnsPanel").show();
			//开的时候需要将被隐藏的元素赋值为现在保存的值
			if (isTrackForm) {
				$("#isTrackForm").check("check");
			} else {
				$("#isTrackForm").check("uncheck");
			}
			if (trackDiagramType == "-1") {
				$('#trackDiagramType option:eq(0)').attr('selected', 'selected');
				$("#trackFormBtn").find(".console-menu-btn-txt").text($('#trackDiagramType option:eq(0)').text());
			} else {
				$("#trackDiagramType").val(trackDiagramType).trigger("change");
			}
		} else {
			$("#trackDownSelectBtnsPanel").hide();
			//关的时候需要初始化被隐藏的元素的值
			$("#isTrackForm").check("uncheck");
			$("#trackDiagramType").val("-1").trigger("change");
		}
	});
	isTrackFormSwitchSwBtn = $("#isTrackFormSwitch").switchButton(trackFormOpt);
	//根据 trackDiagramType（跟踪图风格样式）的值判断是否开关：-1是关 其他值的时候是开
	var isTrackSwitch = false;
	if ($("#trackDiagramType").val() != "-1") {
		isTrackSwitch = true;
		$("#trackDownSelectBtnsPanel").show();
	} else {
		isTrackSwitch = false;
		$("#trackDownSelectBtnsPanel").hide();
	}
	if (typeof (isTrackFormSwitchSwBtn) != "undefined")
		isTrackFormSwitchSwBtn.changeStatus(isTrackSwitch);
	itemBindSwitchName("isTrackFormSwitch", isTrackSwitch);
}

//催办
function reminderSwBtn() {
	var reminderTaskOpt = getConsolePropertiesListSWStyle(function () {
		if ($("#isReminderTask").prop("checked") == true) {
			$("#reminderDownSelectBtnsPanel").show();
			/*var originalV = $("#mailNotifyTemplate option[selected]").val();
			if (typeof (originalV)=="undefined"||originalV=="") {
				$('#mailNotifyTemplate option:eq(1)').attr('selected','selected');
				$("#reminderTplBtn").find(".console-menu-btn-txt").text("使用\""+$('#mailNotifyTemplate option:eq(1)').text()+"\"");
			}else{
				$("#mailNotifyTemplate").val(originalV).trigger("change");
			}*/
		} else {
			$("#mailNotifyTemplate").val("").trigger("change");
			$("input[name='process-messageType']").check("uncheck");
			$("#reminderDownSelectBtnsPanel").hide();
			//无需邮件催办，原来的select的无需邮件催办选中即$("#mailNotifyTemplate").val("");
			//$("#mailNotifyTemplate").val("").trigger("change");
		}
	});
	isReminderTaskSwBtn = $("#isReminderTask").switchButton(reminderTaskOpt);
	var isR = false;
	//var rtype = $("#mailNotifyTemplate").val();
	var notifyConfigStr = $("#notifyConfig").val();
	if (typeof (notifyConfigStr) != "undefined" && notifyConfigStr != "") {
		var notifyConfigJson = JSON.parse(notifyConfigStr);
		if (notifyConfigJson.taskReminder && notifyConfigJson.taskReminder.length > 0) {
			$("#reminderDownSelectBtnsPanel").show();
			isR = true;
		} else {
			$("#reminderDownSelectBtnsPanel").hide();
			isR = false;
		}
	} else {
		var rtype = $("#mailNotifyTemplate").val();
		if (rtype == "") {
			$("#reminderDownSelectBtnsPanel").hide();
			isR = false;
		} else {
			$("#reminderDownSelectBtnsPanel").show();
			isR = true;
		}
	}
	if (typeof (isReminderTaskSwBtn) != "undefined")
		isReminderTaskSwBtn.changeStatus(isR);
	itemBindSwitchName("isReminderTask", isR);
}

//任务打开方式
function taskOpenTypeSwBtn() {
	//任务打开方式
	var taskOpenTypeOpt = getConsolePropertiesListSWStyle(function () {
		if ($("#istaskOpenType").prop("checked") == true) {
			$("#taskOpenTypeDownSelectBtnsPanel").show();
			$("#taskOpenType").val("_blank").trigger("change");
		} else {
			$("#taskOpenTypeDownSelectBtnsPanel").hide();
			$("#taskOpenType").val("").trigger("change");
		}
	});
	istaskOpenTypeSwBtn = $("#istaskOpenType").switchButton(taskOpenTypeOpt);
	var openType = $("#taskOpenType").val();
	var isOpen = false;
	if (openType == "") {
		$("#taskOpenTypeDownSelectBtnsPanel").hide();
		isOpen = false;
	} else {
		$("#taskOpenTypeDownSelectBtnsPanel").show();
		isOpen = true;
	}
	if (typeof (istaskOpenTypeSwBtn) != "undefined")
		istaskOpenTypeSwBtn.changeStatus(isOpen);
	itemBindSwitchName("istaskOpenType", isOpen);
}

//传递
function transferPrioritySwBtn() {
	var transferPriorityS = $("#isTransferPriority").switchButton(op);
	transferPriorityS.changeStatus(isTransferPriority);
}

//分布式
function matrixDistributedSwBtn() {
	var MatrixDistributedS = $("#isMatrixDistributed").switchButton(op);
	MatrixDistributedS.changeStatus(isMatrixDistributed);
}

//保密级别
function securityLayerSwBtn() {
	var securityLayerOpt = getConsolePropertiesListSWStyle(function () {
		if ($("#isSecurityLayer").prop("checked") == true) {
			$("#securityLayerDownSelectBtnsPanel").show();
			$("#initSecurityLayer").val(initSecurityLayer).trigger("change");
		} else {
			$("#securityLayerDownSelectBtnsPanel").hide();
			$("#initSecurityLayer").val(0).trigger("change");
		}
	});
	isSecurityLayerSwBtn = $("#isSecurityLayer").switchButton(securityLayerOpt);
	isSecurityLayerSwBtn.changeStatus(isSecurityLayer);
	itemBindSwitchName("isSecurityLayer", isSecurityLayer);
	if (isSecurityLayer) {
		$("#securityLayerDownSelectBtnsPanel").show();
	} else {
		$("#securityLayerDownSelectBtnsPanel").hide();
	}
}

//加固表单访问
function accessSecurityTypeSwBtn() {
	var accessSecurityOpt = getConsolePropertiesListSWStyle(function () {
		if ($("#accessSecurityTypeCheckbox").prop("checked") == true) {
			$("#acTypeDownSelectBtnsPanel").show();
			$("#accessSecurityType").val(1).trigger("change");
			$('#accessSecurityTypeACFont').show();
		} else {
			$("#acTypeDownSelectBtnsPanel").hide();
			$("#accessSecurityType").val(0).trigger("change");
		}
		accessSecurityTypeChangeListener($("#accessSecurityType"));
	});
	accessSecurityTypeCheckboxSwBtn = $("#accessSecurityTypeCheckbox").switchButton(accessSecurityOpt);
	var isS = false;
	if (accessSecurityType == "0") {
		$("#acTypeDownSelectBtnsPanel").hide();
		isS = false;
	} else {
		isS = true;
		$("#acTypeDownSelectBtnsPanel").show();
	}
	if (typeof (accessSecurityTypeCheckboxSwBtn) != "undefined")
		accessSecurityTypeCheckboxSwBtn.changeStatus(isS);
	itemBindSwitchName("accessSecurityTypeCheckbox", isS);
}

//合理完成时限
function timeDurationComplexSwBtn() {
	var timeOpt = getConsolePropertiesListSWStyle(function () {
		if ($("#isTimeDurationComplex").prop("checked") == true) {
			$("#tdcDatePanel").show();
			jQuery('#durationDays').val(durationDays);
			jQuery('#durationHours').val(durationHours);
			jQuery('#durationMinutes').val(durationMinutes);
			jQuery('#durationSeconds').val(durationSeconds);
			jQuery('#durationMilliseconds').val(durationMilliseconds);
			var frmMain = document.getElementById('frmMain');
			frmMain.timeDurationText.value = jQuery('#durationDays').val() + "Days," + jQuery('#durationHours').val() + "Hours," + jQuery('#durationMinutes').val() + "Minutes," + jQuery('#durationSeconds').val() + "Seconds," + jQuery('#durationMilliseconds').val() + "Milliseconds";
			var WORKDAY = parseInt(jQuery('#WORKDAY').val());
			var duration = ((parseInt(jQuery('#durationDays').val()) * WORKDAY) + parseInt(jQuery('#durationHours').val())) * 3600000 + parseInt(jQuery('#durationMinutes').val()) * 60000 + parseInt(jQuery('#durationSeconds').val()) * 1000 + parseInt(jQuery('#durationMilliseconds').val());
			frmMain.timeDuration.value = duration;
		} else {
			//关闭时清空数据
			jQuery('#durationDays').val(0);
			jQuery('#durationHours').val(0);
			jQuery('#durationMinutes').val(0);
			jQuery('#durationSeconds').val(0);
			jQuery('#durationMilliseconds').val(0);
			$("#tdcDatePanel").hide();
			var frmMain = document.getElementById('frmMain');
			frmMain.timeDurationText.value = jQuery('#durationDays').val() + "Days," + jQuery('#durationHours').val() + "Hours," + jQuery('#durationMinutes').val() + "Minutes," + jQuery('#durationSeconds').val() + "Seconds," + jQuery('#durationMilliseconds').val() + "Milliseconds";
			var WORKDAY = parseInt(jQuery('#WORKDAY').val());
			var duration = ((parseInt(jQuery('#durationDays').val()) * WORKDAY) + parseInt(jQuery('#durationHours').val())) * 3600000 + parseInt(jQuery('#durationMinutes').val()) * 60000 + parseInt(jQuery('#durationSeconds').val()) * 1000 + parseInt(jQuery('#durationMilliseconds').val());
			frmMain.timeDuration.value = duration;
		}
	});
	isTimeDurationComplexSwBtn = $("#isTimeDurationComplex").switchButton(timeOpt);
	if (typeof (isTimeDurationComplexSwBtn) != "undefined")
		isTimeDurationComplexSwBtn.changeStatus(isTimeDurationComplex);
	if ($("#isTimeDurationComplex").prop("checked") == true) {
		$("#tdcDatePanel").show();
	} else {
		$("#tdcDatePanel").hide();
	}
	if (typeof (isTimeDurationComplex) != "undefined")
		itemBindSwitchName("isTimeDurationComplex", isTimeDurationComplex);
}

//宽延警告时限
function wariningTimeDurationComplexSwBtn() {
	var warntimeOpt = getConsolePropertiesListSWStyle(function () {
		setWariningTimeDurationComplex();
	});
	isWariningTimeDurationComplexSwBtn = $("#isWariningTimeDurationComplex").switchButton(warntimeOpt);
	if (typeof (isWariningTimeDurationComplexSwBtn) != "undefined")
		isWariningTimeDurationComplexSwBtn.changeStatus(isWariningTimeDurationComplex);
	setWariningTimeDurationComplex();
	if (typeof (isWariningTimeDurationComplex) != "undefined")
		itemBindSwitchName("isWariningTimeDurationComplex", isWariningTimeDurationComplex);
}

//启动设置 默认标题任务
function quickStartSwBtn() {
	var quickStartOpt = getConsolePropertiesListSWStyle(function () {
		setQuickStart();
	});
	isQuickStartSwBtn = $("#isQuickStart").switchButton(quickStartOpt);
	if (typeof (isQuickStartSwBtn) != "undefined")
		isQuickStartSwBtn.changeStatus(isQuickStart);
	setQuickStart();
	if (typeof (isQuickStart) != "undefined")
		itemBindSwitchName("isQuickStart", isQuickStart);
}

//启动设置 默认标题任务
function formSummarySwBtn() {
	var quickStartOpt = getConsolePropertiesListSWStyle(function () {
		setFormSummary();
	});
	isFormSummarySwBtn = $("#isFormSummary").switchButton(quickStartOpt);
	if (typeof (isFormSummarySwBtn) != "undefined")
		isFormSummarySwBtn.changeStatus(isFormSummary);
	setFormSummary();
	if (typeof (isFormSummary) != "undefined")
		itemBindSwitchName("isFormSummary", isFormSummary);
}

//初始化表格里进阶按钮
function initPopboxButtons() {
	//撤销downselect按钮组
	initCancelDownSelectBtns();
	//跟踪downSelect按钮组
	initTrackDownSelectBtns();
	//催办downSelect按钮组
	//initReminderDownSelectBtns();
	initReminderNotifyTplDownSelectBtns();
	//链接downSelect按钮组
	initTaskOpenTypeDownSelectBtns();
	//保密级别downSelect按钮组
	initSecurityLayerDownSelectBtns();
	//加固表单访问downSelect按钮组
	initAcTypeDownSelectBtns();
}

/**
 * 撤销downselect按钮组
 */
function initCancelDownSelectBtns() {
	var passbyBtnName = "经过";
	var result = selectOption2Arr("cancelProcessExclusiveRule", passbyBtnName, false, "");
	var passByContentArr = result.data;
	passbyBtnName = result.btnName;
	var cancelBtnName = "无条件撤销";
	initcancelProcessExclusiveActivitiesInput();
	var result2 = selectOption2Arr("cancelProcessExclusiveActivitiesInput", cancelBtnName, false, "");
	var canelNodeArr = result2.data;
	cancelBtnName = result2.btnName.length == 0 ? cancelBtnName : result2.btnName;
	var selectedCancelNodeIds = result2.selectedNodeIds;
	var resetLostHisBtnName = "保留历史审批记录";
	var resetLostHistoryArr = [];
	if (typeof (isResetLostHistory) != "undefined") {
		var result3 = txt2Arr(isResetLostHistory, resetLostHisBtnName);
		resetLostHistoryArr = result3.data;
		resetLostHisBtnName = result3.btnName;
	}
	if (typeof (isResetLostHistory) != "undefined" && isResetLostHistory) {
		$("#isResetLostHistory").check("check");
	} else {
		$("#isResetLostHistory").check("uncheck");
	}
	var passBtn = {
		btnId: "passbyBtn",
		name: passbyBtnName,
		type: "radio",//单选类型的
		active: true,
		popbox: {
			width: 90,
			title: "",//单选时无效
			selectAllBtn: "",//单选时无效
			dataList: passByContentArr
		},
		callback: function (btnId, item) {
			setBtnName(btnId, item);
			var id = $(item).attr("id");
			$("#cancelProcessExclusiveRule").val(id).trigger("change");
		}
	};
	var cancelBtn = {
		btnId: "canelNode",//按钮对应的id
		id: selectedCancelNodeIds,
		name: cancelBtnName,//按钮对应的值
		type: "checkbox",//设置展开呈现形式，checkbox是多选形式，radio是单选形式
		active: true,
		width: 155,
		popbox: {
			width: '500',//设置展开内容的宽度，不设置就自适应
			title: "不允许撤销节点",
			selectAllBtn: true,
			dataList: canelNodeArr
		},
		callback: function (btnId, checkboxIdArr, data) {
			//回填进阶按钮名称start
			var nameArr = [];
			var selectedIds = [];
			if (data.length > 0) {
				$.each(data, function (i, el) {
					nameArr.push(el.name);
					selectedIds.push(el.id);
				});
				cancelBtn.id = selectedIds;
				var text = nameArr[0];
				if (nameArr.length > 1) {
					text = nameArr[0] + "(" + nameArr.length + ")";
				}
				cancelBtn.name = text;
				$('#' + btnId).find('.console-menu-btn-txt').text(text);
			} else {
				cancelBtn.id = selectedIds;
				cancelBtn.name = "无条件撤销";
				$('#' + btnId).find('.console-menu-btn-txt').text("无条件撤销");
			}
			//回填进阶按钮名称end
			//回调函数，返回的是当前所选中checkbox的id   ////添加btnId，方便开发人员定位元素
			if (checkboxIdArr.length > 0) {
				$("#cancelProcessExclusiveActivitiesInput").val(selectedIds).trigger("change");
			} else {
				$("#cancelProcessExclusiveActivitiesInput").val("").trigger("change");
			}
			renderCancelButtons(data, passBtn, cancelBtn, hisBtn);
		}
	};
	var hisBtn = {
		btnId: "historyPanel",
		name: resetLostHisBtnName,
		type: "radio",//单选类型的
		active: true,
		// width:'40%',
		popbox: {
			width: 150,
			title: "",//单选时无效
			selectAllBtn: "",//单选时无效
			dataList: resetLostHistoryArr
		},
		callback: function (btnId, item) {
			setBtnName(btnId, item);
			var id = $(item).attr("id");
			$("#isResetLostHistory").check(id);
		}
	};
	renderCancelButtons(selectedCancelNodeIds, passBtn, cancelBtn, hisBtn);
}

//渲染撤销相关的按钮
function renderCancelButtons(selectedIds, passBtn, cancelBtn, historyBtn) {
	var option = [];
	//如果没有撤销节点，则不显示【经过】按钮
	if (selectedIds.length > 0) {
		for (var p = 0; p < passBtn.popbox.dataList.length; p++) {
			if (passBtn.popbox.dataList[p].active) {
				passBtn.name = passBtn.popbox.dataList[p].name;
			}
		}
		option.push(passBtn);
	}
	option.push(cancelBtn);
	for (var h = 0; h < historyBtn.popbox.dataList.length; h++) {
		if (historyBtn.popbox.dataList[h].active) {
			historyBtn.name = historyBtn.popbox.dataList[h].name;
		}
	}
	option.push(historyBtn);
	$("#cancelDownSelectBtnsPanel").downSelect(option);
	setcanelBtnName("canelNode", cancelBtn);
}

function setcanelBtnName(id, cancelBtn) {
	//Bug #54474 不可撤销的节点需要修改，参见流程设计器属性注意事项4
	var nameArr = cancelBtn.name;
	if (typeof (cancelBtn.name) == "string") {
		nameArr = cancelBtn.name.split(",");
	}
	var text = nameArr[0];
	if (nameArr.length > 1) {
		text = nameArr[0] + "(" + nameArr.length + ")";
	}
	if (text != "无条件撤销") {
		text = text + "不允许撤销";
	}
	$('#' + id).find('.console-menu-btn-txt').text(text);
}

/**
 * 跟踪downselect按钮组
 */
function initTrackDownSelectBtns() {
	var trackFormBtnName = "BPMN流程图";
	var result = selectOption2Arr("trackDiagramType", trackFormBtnName, true, "-1");
	var trackFormContentArr = result.data;
	trackFormBtnName = result.btnName;
	var allowTrackFormNodeBtnName = "允许查看表单数据";
	var allowTrackArr = [];
	if (typeof (isTrackForm) != "undefined") {
		var result2 = allowForm(isTrackForm, allowTrackFormNodeBtnName);
		allowTrackArr = result2.data;
		allowTrackFormNodeBtnName = result2.btnName;
	}
	if (window.isTrackForm) {
		$("#isTrackForm").check("check");
	} else {
		$("#isTrackForm").check("uncheck");
	}
	var option = [{
		btnId: "trackFormBtn",
		name: trackFormBtnName,
		type: "radio",
		active: true,
		width: 112,
		popbox: {
			width: 150,
			title: "",
			selectAllBtn: "",
			dataList: trackFormContentArr
		},
		callback: function (btnId, item) {
			setBtnName(btnId, item);
			var id = $(item).attr("id");
			$("#trackDiagramType").val(id).trigger("change");
		}
	}, {
		btnId: "allowTrackFormNode",
		name: allowTrackFormNodeBtnName,
		type: "radio",
		active: true,
		popbox: {
			width: 150,
			title: "",
			selectAllBtn: "",
			dataList: allowTrackArr
		},
		callback: function (btnId, item) {
			setBtnName(btnId, item);
			var id = $(item).attr("id");
			$("#isTrackForm").check(id);
		}
	}];
	$("#trackDownSelectBtnsPanel").downSelect(option);
}

/**
 * 催办downselect按钮组
 */
function initReminderDownSelectBtns() {
	var reminderTplBtnName = "使用\"默认任务催办模板\"";
	var result = selectOption2Arr("mailNotifyTemplate", reminderTplBtnName, true, "");
	var reminderTplContentArr = result.data;
	reminderTplBtnName = result.btnName;
	var height = reminderTplContentArr.length < 5 ? "auto" : 120;
	var option;
	if (reminderTplContentArr.length > 0) {
		if (reminderTplContentArr.length > 1) {
			option = [{
				btnId: "reminderTplBtn",
				name: reminderTplBtnName,
				type: "radio",
				height: height,
				suffix: "<i2 class=\"awsui-iconfont\" style=\"cursor:pointer;font-size: 15px;\" onclick=\"overviewRemindEmailTemplete();\">&#59170;</i2>",//后缀，支持html
				popbox: {
					width: 150,
					title: "",
					selectAllBtn: "",
					dataList: reminderTplContentArr
				},
				callback: function (btnId, item) {
					setBtnName(btnId, item);
					var id = $(item).attr("id");
					$("#mailNotifyTemplate").val(id).trigger("change");
				}
			}];
		} else if (reminderTplContentArr.length == 1) {
			$('#mailNotifyTemplate option:eq(1)').attr('selected', 'selected');
			option = [{
				btnId: "reminderTplBtn",
				name: "使用\"默认任务催办模板\" &nbsp; | &nbsp;<i2 class=\"awsui-iconfont\" style=\"cursor:pointer;font-size: 15px;\" onclick=\"overviewRemindEmailTemplete();\">&#59170;</i2>",
				type: "html"
			}];
		}
		$("#reminderDownSelectBtnsPanel").downSelect(option);
	} else {
		//邮件应用未开启，该行不可点击
		$("div[itemname=isReminderTask]").removeAttr("checkboxid");
	}
}

function initReminderNotifyTplDownSelectBtns() {
	var height = ($(window).height() - 30) / 2 - 62;
	$("#process-notifyTpl").css("max-height", height);
	var option = [ // 每行对应的按钮列表
		{
			btnId: "reminderTplBtn",
			name: "请选择通知模板",
			active: true,
			width: 200,
			//设置btnId按钮的宽度
			domId: "process-notifyPanel",
			popbox: {
				width: "500px"
			},
			callback: function (btnId, item) {
			}
		}
	]
	$("#reminderDownSelectBtnsPanel").downSelect(option);
}

function initProcessNotifyPanel() {
	$("input[name='process-messageType']").on("ifChanged", function () {
		var messageTypes = "";
		$("input[name='process-messageType']:checked").each(function () {
			messageTypes += $("label[for='" + $(this).attr("id") + "']").html() + ",";
		});
		if (messageTypes.length > 0) {
			messageTypes = messageTypes.substring(0, messageTypes.length - 1);
		} else {
			messageTypes = "请选择通知模板";
		}
		$("#reminderTplBtn").find(".console-menu-btn-txt").html(messageTypes);
		if ($(this).prop("checked")) {
			if ($(this).val() == "mail") {
				if ($("input[name='process_mailradiogroup']:checked").length == 0) {
					$("input[name='process_mailradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "message") {
				if ($("input[name='process_smsradiogroup']:checked").length == 0) {
					$("input[name='process_smsradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "dingTalk") {
				if ($("input[name='process_dingdingradiogroup']:checked").length == 0) {
					$("input[name='process_dingdingradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "enterpriseWechat") {
				if ($("input[name='process_wechatradiogroup']:checked").length == 0) {
					$("input[name='process_wechatradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "feishu") {
				if ($("input[name='process_feishuradiogroup']:checked").length == 0) {
					$("input[name='process_feishuradiogroup'][defaultflag='1']").check("check");
				}
			}
		} else {
			if ($(this).val() == "mail") {
				$("input[name='process_mailradiogroup']").check("uncheck");
				$("#process-notifyTpl .selectedMailTpl").html("");
			} else if ($(this).val() == "message") {
				$("input[name='process_smsradiogroup']").check("uncheck");
				$("#process-notifyTpl .selectedSmsTpl").html("");
			} else if ($(this).val() == "dingTalk") {
				$("input[name='process_dingdingradiogroup']").check("uncheck");
				$("#process-notifyTpl .selectedDingTpl").html("");
			} else if ($(this).val() == "enterpriseWechat") {
				$("input[name='process_wechatradiogroup']").check("uncheck");
				$("#process-notifyTpl .selectedWechatTpl").html("");
			} else if ($(this).val() == "feishu") {
				$("input[name='process_feishuradiogroup']").check("uncheck");
				$("#process-notifyTpl .selectedFeishuTpl").html("");
			}
		}
	});
	$("input[name='process_mailradiogroup']").on("ifChecked", function () {
		$("input[name='process-messageType'][value='mail']").check("check");
	});
	$("input[name='process_smsradiogroup']").on("ifChecked", function () {
		$("input[name='process-messageType'][value='message']").check("check");
	});
	$("input[name='process_dingdingradiogroup']").on("ifChecked", function () {
		$("input[name='process-messageType'][value='dingTalk']").check("check");
	});
	$("input[name='process_wechatradiogroup']").on("ifChecked", function () {
		$("input[name='process-messageType'][value='enterpriseWechat']").check("check");
	});
	$("input[name='process_feishuradiogroup']").on("ifChecked", function () {
		$("input[name='process-messageType'][value='feishu']").check("check");
	});
	//不可用的隐藏
	if (typeof (messageType_disableMail) != "undefined" && messageType_disableMail.indexOf("disabled") > -1) {
		$("#process-notifyTpl .mailTplPanel").hide();
	}
	if (typeof (messageType_disableSMS) != "undefined" && messageType_disableSMS.indexOf("disabled") > -1) {
		$("#process-notifyTpl .smsTplPanel").hide();
	}
	if (typeof (messageType_disableWechat) != "undefined" && messageType_disableWechat.indexOf("disabled") > -1) {
		$("#process-notifyTpl .wechatTplPanel").hide();
	}
	if (typeof (messageType_disableDingDing) != "undefined" && messageType_disableDingDing.indexOf("disabled") > -1) {
		$("#process-notifyTpl .dingTplPanel").hide();
	}
	if (typeof (messageType_disableFeishu) != "undefined" && messageType_disableFeishu.indexOf("disabled") > -1) {
		$("#process-notifyTpl .feishuTplPanel").hide();
	}
	//根据通知类型和模板的json初始化显示
	var notifyConfig = $("#notifyConfig").val();
	if (typeof (notifyConfig) != "undefined" && notifyConfig != "") {
		var notifyConfigJson = JSON.parse(notifyConfig);
		if (notifyConfigJson.taskReminder) {
			var reminderTaskArr = notifyConfigJson.taskReminder;
			for (var i = 0; i < reminderTaskArr.length; i++) {
				var json = reminderTaskArr[i];
				var notifyType = json.notifyType;
				var templateId = json.templateId;
				if (notifyType == "mail") {
					$("input[name='process-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='process_mailradiogroup'][value='" + templateId + "']").check("check");
				} else if (notifyType == "message") {
					$("input[name='process-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='process_smsradiogroup'][value='" + templateId + "']").check("check");
				} else if (notifyType == "dingTalk") {
					$("input[name='process-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='process_dingdingradiogroup']").check("check");
				} else if (notifyType == "enterpriseWechat") {
					$("input[name='process-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='process_wechatradiogroup']").check("check");
				} else if (notifyType == "feishu") {
					$("input[name='process-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='process_feishuradiogroup']").check("check");
				}else if (notifyType == "systemNotice") {
					$("input[name='process-messageType'][value='" + notifyType + "']").check("check");
				}
			}
		} else {
			if ($("#mailNotifyTemplate").val() != '') {
				$("input[name='process-messageType'][value='mail']").check("check");
				$("input[name='process_mailradiogroup'][value='" + $("#mailNotifyTemplate").val() + "']").check("check");
			}
		}
	} else {
		if ($("#mailNotifyTemplate").val() != '') {
			$("input[name='process-messageType'][value='mail']").check("check");
			$("input[name='process_mailradiogroup'][value='" + $("#mailNotifyTemplate").val() + "']").check("check");
		}
	}
}

/**
 * 链接downselect按钮组
 */
function initTaskOpenTypeDownSelectBtns() {
	var option = [{
		btnId: "taskOpenTypeBtn",
		type: "html",
		active: true,
		backgroundColor: "#FFB800",
		color: "#634700",
		name: "新窗口打开"//可以是任意值，支持显示html
	}];
	$("#taskOpenTypeDownSelectBtnsPanel").downSelect(option);
	$("#taskOpenTypeBtn").find("span").css("cursor", "default");
}

/**
 * 保密级别downselect按钮组
 */
function initSecurityLayerDownSelectBtns() {
	var securityLayerBtnName = "手动选择";
	if (typeof (initSecurityLayer) != "undefined")
		$("#initSecurityLayer").val(initSecurityLayer).trigger("change");
	var result = selectOption2Arr("initSecurityLayer", securityLayerBtnName, false, "");
	var securityLayerBtnArr = result.data;
	securityLayerBtnName = result.btnName;
	//默认第一个
	if (securityLayerBtnName.length == 0 && securityLayerBtnArr.length > 0) {
		securityLayerBtnArr[0].active = true;
	}
	var option = [{
		btnId: "securityLayerBtn",
		name: securityLayerBtnName,
		type: "radio",
		active: true,
		width: 84,
		popbox: {
			width: 90,
			title: "",
			selectAllBtn: "",
			dataList: securityLayerBtnArr
		},
		callback: function (btnId, item) {
			setBtnName(btnId, item);
			var id = $(item).attr("id");
			$("#initSecurityLayer").val(id).trigger("change");
		}
	}];
	$("#securityLayerDownSelectBtnsPanel").downSelect(option);
}

/**
 * 加固表单访问downSelect按钮组
 */
function initAcTypeDownSelectBtns() {
	var processDefId = $("#processDefId").val();
	// greenBallImg:可授予访问权限 grayBallHref:流程未保存不能授予访问权限 yellowBallImg:已授予访问权限
	var acBtnName = '<i3 id="greenBallImg" class="awsui-iconfont" style="top: 0px;color:#ffffff;cursor:pointer;display:none;" onclick="openAc(\'frmMain1\',\'' + processDefId + '\',\'platform.process\');"  awsui-qtip="可授予访问权限">&#58894;</i3>'
		+ '<i3 id="grayBallHref" class="awsui-iconfont" style="top: 0px;color:#a8a8a8;cursor:default;display:none;" awsui-qtip="流程未保存不能授予访问权限">&#58894;</i3>'
		+ '<i3 id="yellowBallImg" class="awsui-iconfont" style="top: 0px;color:#008ED5;cursor:pointer;display:none;" onclick="openAc(\'frmMain1\',\'' + processDefId + '\',\'platform.process\');"  awsui-qtip="已授予访问权限">&#58894;</i3>';
	var option = [{
		btnId: "accessSecurityTypeBtn",
		type: "html",
		active: true,
		backgroundColor: "#FFB800",
		color: "#634700",
		name: "仅参与者可访问"
	}, {
		btnId: "accessSecurityTypeACFont",
		type: "html",
		active: true,
		backgroundColor: "#FFB800",
		name: acBtnName
	}];
	$("#acTypeDownSelectBtnsPanel").downSelect(option);
	$("#accessSecurityTypeBtn").find("span").css("cursor", "default");
	$("#accessSecurityType").val(accessSecurityType).trigger("change");
	accessSecurityTypeChangeListener($("#accessSecurityType"));
}

/**
 * select的option选项转换为Array
 * @param id select的id
 * @param btnName popbox按钮显示内容（select被选中的选项的内容）
 * @param isFilterData 是否过滤数据（除去对应开关的option）
 * @returns {{data: any[], btnName: *}}
 */
function selectOption2Arr(id, btnName, isFilterData, filterVal) {
	var arr = new Array(); //定义数组
	var btnNames = [];
	var selectedNodeIds = [];
	$("#" + id + " option").each(function () { //遍历全部option
		var json = {};
		var val = $(this).val();
		var txt = $(this).text(); //获取option的内容
		json.name = txt;
		json.id = val;
		json.active = $(this).attr("selected") == "selected" ? true : false;
		if (typeof (isFilterData) != "undefined" && isFilterData) {
			if (val != filterVal) {
				arr.push(json);
				//过滤掉被开关代替的选项，进阶按钮的内容默认是第一个选项。如：催办 开关关闭指无需邮件提醒，再次打开默认是"默认任务催办模板"
				btnName = arr[0].name;
				selectedNodeIds.push(arr[0].id);
			}
		} else {
			arr.push(json);
		}
		//过滤数据之后，如果生效的选项有被选中的，则进阶按钮的内容是被选中的选项的txt
		if ($(this).attr("selected") == "selected") {
			btnNames.push(txt);
			selectedNodeIds.push(val);
		}
	});
	btnName = btnNames;
	return {data: arr, btnName: btnName, selectedNodeIds: selectedNodeIds};
}

function txt2Arr(isResetLostHistory, resetLostHisBtnName) {
	var resetLostHistoryArr = new Array(); //定义数组
	var json = {};
	json.name = "保留历史审批记录";
	json.id = "uncheck";
	var json2 = {};
	json2.name = "清空历史审批记录";
	json2.id = "check";
	if (typeof (isResetLostHistory) != "undefined" && isResetLostHistory) {
		resetLostHisBtnName = "清空历史审批记录";
		json2.active = true;
	} else {
		resetLostHisBtnName = "保留历史审批记录";
		json.active = true;
	}
	resetLostHistoryArr.push(json);
	resetLostHistoryArr.push(json2);
	return {data: resetLostHistoryArr, btnName: resetLostHisBtnName};
}

function allowForm(isTrackForm, trackFormBtnName) {
	var array = new Array(); //定义数组
	var json = {};
	json.name = "允许查看表单数据";
	json.id = "check";
	var json2 = {};
	json2.name = "禁止查看表单数据";
	json2.id = "uncheck";
	if (isTrackForm) {
		trackFormBtnName = "允许查看表单数据";
		json.active = true;
	} else {
		trackFormBtnName = "禁止查看表单数据";
		json2.active = true;
	}
	array.push(json);
	array.push(json2);
	return {data: array, btnName: trackFormBtnName};
}

function setBtnName(btnId, item) {
	$("#" + btnId).find(".console-menu-btn-txt").text(item.find('.title').text());
}

function initItemClickEvent() {
	consolePropertiesListClickEvent.init("#operat,#security,#processPerformance,#startup-itemcontaint");
	$("#tdcDatePanel,#warnTdcDatePanel").find("input[class=awsui-input]").off('click').on('click', function (e) {
		e.preventDefault();
		e.stopPropagation();
	});
}

function showEventButtons() {
	$(".eventItem").each(function (index, ele) {
		$(ele).hover(function () {
			$(ele).find(".processEventNameCls").find(".awsui-iconfont").show();
		}, function () {
			$(ele).find(".processEventNameCls").find(".awsui-iconfont").hide();
		});
	});
}

/*****************20190902 改版新增js方法end***********************/

function initcancelProcessExclusiveActivitiesInput() {
	$("#cancelProcessExclusiveRule").select2();
	//初始化不允许撤销节点
	//setTimeout(function() {
	var newData = [];
	if (typeof (store) != "undefined") {
		for (var i = 0; i < store.length; i++) {
			var temp = store[i];
			if (temp.value) {
				var item = {
					id: temp.value,
					text: temp.label
				};
				newData.push(item);
			}
		}
	}
	var opt = {
		multiple: true,
		height: 24,
		width: 200,
		editable: false,
		placeholder: '请选择节点',
		data: newData
	};
	$("#cancelProcessExclusiveActivitiesInput").select2(opt);
	if (typeof (selectArray) != "undefined" && selectArray) {
		$("#cancelProcessExclusiveActivitiesInput").val(selectArray.split(",")).trigger("change");
	}
	//}, 100);
}

//数据访问策略 图片控制
function setAccessSecurity() {
	var val = $("#accessSecurityType").val();
	var greenBtn = $("#greenBallImg");
	var grayBtn = $('#grayBallImg');
	var yellowBtn = $('#yellowBallImg');
	if (val == 1) {
		if (isAC) {
			greenBtn.hide();
			grayBtn.hide();
			yellowBtn.show();
		} else {
			greenBtn.show();
			grayBtn.hide();
			yellowBtn.hide();
		}
	} else {
		greenBtn.hide();
		grayBtn.hide();
		yellowBtn.hide();
	}
}

function setAccessSecurityAjax() {
	var params = {};
	params.sid = $("#sid").val();
	params.cmd = "CONSOLE_M_PROCESS_DESIGNER_SECURITY_AJAX";
	params.processDefId = $("#processDefId").val();
	jQuery.ajax({
		type: "POST",
		url: "./jd",
		data: params,
		success: function (r) {
			isAC = r.isAC;
			setAccessSecurity();
		}
	});
}

function setCancelProcess() {
	if ($("#isCancelProcess").prop("checked")) {
		$(".cancelProcess").show();
		$("#cancelProcessExclusiveActivitiesLabelTd").show();
		$("#cancelProcessExclusiveActivitiesInputTd").show();
	} else {
		$(".cancelProcess").hide();
		$("#cancelProcessExclusiveActivitiesLabelTd").hide();
		$("#cancelProcessExclusiveActivitiesInputTd").hide();
	}
}

function setWariningTimeDurationComplex() {
	if ($("#isWariningTimeDurationComplex").prop("checked")) {
		$("#warnTdcDatePanel").show();
		jQuery('#durationWarningDays').val(durationWarningDays);
		jQuery('#durationWarningHours').val(durationWarningHours);
		jQuery('#durationWarningMinutes').val(durationWarningMinutes);
		jQuery('#durationWarningSeconds').val(durationWarningSeconds);
		jQuery('#durationWarningMilliseconds').val(durationWarningMilliseconds);
		var frmMain = document.getElementById('frmMain');
		frmMain.wariningTimeDurationText.value = jQuery('#durationWarningDays').val() + "Days," + jQuery('#durationWarningHours').val() + "Hours," + jQuery('#durationWarningMinutes').val() + "Minutes," + jQuery('#durationWarningSeconds').val() + "Seconds," + jQuery('#durationWarningMilliseconds').val() + "Milliseconds";
		var WORKDAY = parseInt(jQuery('#WORKDAY').val());
		var durationWarning = ((parseInt(jQuery('#durationWarningDays').val()) * WORKDAY) + parseInt(jQuery('#durationWarningHours').val())) * 3600000 + parseInt(jQuery('#durationWarningMinutes').val()) * 60000 + parseInt(jQuery('#durationWarningSeconds').val()) * 1000 + parseInt(jQuery('#durationWarningMilliseconds').val());
		frmMain.wariningTimeDuration.value = durationWarning;
	} else {
		$("#warnTdcDatePanel").hide();
		jQuery('#durationWarningDays').val("0");
		jQuery('#durationWarningHours').val("0");
		jQuery('#durationWarningMinutes').val("0");
		jQuery('#durationWarningSeconds').val("0");
		jQuery('#durationWarningMilliseconds').val("0");
		var frmMain = document.getElementById('frmMain');
		frmMain.wariningTimeDurationText.value = jQuery('#durationWarningDays').val() + "Days," + jQuery('#durationWarningHours').val() + "Hours," + jQuery('#durationWarningMinutes').val() + "Minutes," + jQuery('#durationWarningSeconds').val() + "Seconds," + jQuery('#durationWarningMilliseconds').val() + "Milliseconds";
		var WORKDAY = parseInt(jQuery('#WORKDAY').val());
		var durationWarning = ((parseInt(jQuery('#durationWarningDays').val()) * WORKDAY) + parseInt(jQuery('#durationWarningHours').val())) * 3600000 + parseInt(jQuery('#durationWarningMinutes').val()) * 60000 + parseInt(jQuery('#durationWarningSeconds').val()) * 1000 + parseInt(jQuery('#durationWarningMilliseconds').val());
		frmMain.wariningTimeDuration.value = durationWarning;
	}
}

function setFormSummary() {
	$('#fsct').off('click').on('click', function (e) {
		e.preventDefault();
		e.stopPropagation();
	});
	if ($("#isFormSummary").prop("checked")) {
		$("#fsct").show();
	} else {
		$("#fsct").hide();
	}
}

function setQuickStart() {
	if (!window["defaultInstanceTitle_Codemirror"]) {
		var contextData = {};
		contextData.data = [];
		contextData.appId = parent.$("#appId").val();
		contextData.processDefId = $("#processDefId").val();
		var options = {
			sid: frmMain.sid.value,
			inDialog: true,
			defaultValue: $('#defaultInstanceTitle').val(),
			contextData: contextData,
			targetWindow: parent,
			id: "defaultInstanceTitle"
		}
		if ($("#defaultInstanceTitle").length > 0) {
			$("#defaultInstanceTitle").awsFormula(options);
		}
	}
	$('.CodeMirror').off('click').on('click', function (e) {
		e.preventDefault();
		e.stopPropagation();
	});
	if ($("#isQuickStart").prop("checked")) {
		$("#defaultInstanceTitle").next().show();
		window["defaultInstanceTitle_Codemirror"].refresh();
		// $('#defaultInstanceTitle').atFormula({
		// 	sid: frmMain.sid.value
		// });
	} else {
		$("#defaultInstanceTitle").next().hide();
	}
}

/**
 * 验证
 *
 */
function checkProcessProperties() {
	if (jQuery('#processAdministrator').val() == '') {
		$.simpleAlert("[" + 流程管理员 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	return true;
}

function isCancelProcessListener(obj) {
	if (obj.checked == true) {
		$(".cancelProcess").show();
		jQuery('#cancelProcessExclusiveActivitiesLabelTd').show();
		jQuery('#cancelProcessExclusiveActivitiesInputTd').show();
	} else {
		$(".cancelProcess").hide();
		jQuery('#cancelProcessExclusiveActivitiesLabelTd').hide();
		jQuery('#cancelProcessExclusiveActivitiesInputTd').hide();
	}
}

function isAutoArchivesListener(obj) {
	if (obj.checked == true) {
		jQuery('#archivesIdLabel,#archivesId').show();
	} else {
		jQuery('#archivesIdLabel,#archivesId').hide();
	}
}

function accessSecurityTypeChangeListener(obj) {
	if (obj.value == '1' || $(obj).val() == "1") {
		$("#accessSecurityType").width(135);
		$('#accessSecurityTypeACFont').show();
	} else {
		//$('#accessSecurityTypeACFont').hide();
		$("#accessSecurityType").width(159);
	}
	setAccessSecurityAjax();
}

function checkRange(objType, obj, isCheck) {
	if (isNaN(obj.value)) {
		$.simpleAlert(不是数值类型, "info", 2000);
		obj.focus();
		return false;
	}
	if (objType == 'Days') {
		if (new Number(obj.value) > 999 || new Number(obj.value) < 0) {
			$.simpleAlert(天数必须为之间的数值, "info", 2000);
			obj.focus();
			obj.style.border = "dashed #FF3300 1px";
			return false;
		}
	} else if (objType == 'Hours') {
		if (new Number(obj.value) > 24 || new Number(obj.value) < 0) {
			$.simpleAlert(小时必须为之间的数值, "info", 2000);
			obj.focus();
			obj.style.border = "dashed #FF3300 1px";
			return false;
		}
	} else if (objType == 'Minutes') {
		if (new Number(obj.value) > 60 || new Number(obj.value) < 0) {
			$.simpleAlert(分钟必须为之间的数值, "info", 2000);
			obj.focus();
			obj.style.border = "dashed #FF3300 1px";
			return false;
		}
	} else if (objType == 'Seconds') {
		if (new Number(obj.value) > 60 || new Number(obj.value) < 0) {
			$.simpleAlert(秒必须为之间的数值, "info", 2000);
			obj.focus();
			obj.style.border = "dashed #FF3300 1px";
			return false;
		}
	} else if (objType == 'Milliseconds') {
		if (new Number(obj.value) > 1000 || new Number(obj.value) < 0) {
			$.simpleAlert(毫秒必须为之间的数值, "info", 2000);
			obj.focus();
			obj.style.border = "dashed #FF3300 1px";
			return false;
		}
	}
	if (isCheck) {
		return;
	}
	if (obj.value == '') {
		obj.value = '0';
	}
	var frmMain = document.getElementById('frmMain');
	frmMain.timeDurationText.value = jQuery('#durationDays').val() + "Days," + jQuery('#durationHours').val() + "Hours," + jQuery('#durationMinutes').val() + "Minutes," + jQuery('#durationSeconds').val() + "Seconds," + jQuery('#durationMilliseconds').val() + "Milliseconds";
	frmMain.wariningTimeDurationText.value = jQuery('#durationWarningDays').val() + "Days," + jQuery('#durationWarningHours').val() + "Hours," + jQuery('#durationWarningMinutes').val() + "Minutes," + jQuery('#durationWarningSeconds').val() + "Seconds," + jQuery('#durationWarningMilliseconds').val() + "Milliseconds";
	var WORKDAY = parseInt(jQuery('#WORKDAY').val());
	var duration = ((parseInt(jQuery('#durationDays').val()) * WORKDAY) + parseInt(jQuery('#durationHours').val())) * 3600000 + parseInt(jQuery('#durationMinutes').val()) * 60000 + parseInt(jQuery('#durationSeconds').val()) * 1000 + parseInt(jQuery('#durationMilliseconds').val());
	frmMain.timeDuration.value = duration;
	var durationWarning = ((parseInt(jQuery('#durationWarningDays').val()) * WORKDAY) + parseInt(jQuery('#durationWarningHours').val())) * 3600000 + parseInt(jQuery('#durationWarningMinutes').val()) * 60000 + parseInt(jQuery('#durationWarningSeconds').val()) * 1000 + parseInt(jQuery('#durationWarningMilliseconds').val());
	frmMain.wariningTimeDuration.value = durationWarning;
}

function openAc(form, resourceId, resourceType) {
	var height;
	if (window.screen.availHeight < 900) {
		height = $(window).height() - 50;
	} else {
		height = $(window).height();
	}
	height = height > 450 ? 450 : height;
	FrmDialog.open({
		title: AC授权,
		width: 750,
		height: height,
		url: "./w",
		data: {
			sid: $("input[name=sid]").val(),
			cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId: resourceId,
			resourceType: resourceType
		},
		buttons: [{
			text: 添加,
			cls: "blue",
			handler: function () {
				FrmDialog.win().saveAC();
			}
		}, {
			text: 关闭,
			handler: function () {
				FrmDialog.close();
				setAccessSecurityAjax();
			}
		}]
	});
}

function initSelect(id) {
	$("#" + id + " .awsui-selects").each(function (i) {
		if ($(this).data('render') == null) {
			$(this).removeClass('awsui-selects').addClass('awsui-select').customSelect().data('render', true);
		}
	});
}

/**填充不允许撤销节点hidden*/
function initCancelUserTask() {
	var val = ($("#cancelProcessExclusiveActivitiesInput").val() || []).join(",");
	jQuery('#cancelProcessExclusiveActivities').val(val);
}

function validateRT(formId) {
	if(window.isDingDingDaRuntime){
		openUpgradeService("Java事件",true);
		return;
	}
	var form = document.getElementById(formId);
	var className = jQuery('#className').val();
	if (jQuery.trim(className) == '') {
		$.simpleAlert("[" + Java类名 + "]" + 不允许为空, "info", 2000);
		return;
	}
	if (!checkValue(className, "[" + Java类名 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符)) {
		jQuery("input[name='className']").css("border", "dashed #FF3300 1px");
		jQuery("input[name='className']").focus();
		return false;
	}
	var isExistEvent = false;
	jQuery('#rtListTable font[name="rtType"]').each(function (index, element) {
		if (form.rtType.value == jQuery(this).text()) {
			$.simpleAlert(此事件类型已经被注册, "info", 2000);
			isExistEvent = true;
			return false;
		}
	});
	if (isExistEvent) {
		return;
	}
	form.cmd.value = 'CONSOLE_M_PROCESS_RUNTIMECLASS_VALIDATE';
	form.appId.value = parent.jQuery('#appId').val();
	jQuery.ajax({
		type: "POST",
		url: "./w?sid=" + form.sid.value + '&cmd=' + form.cmd.value,
		data: jQuery('#' + formId + '').serializeArray(),
		success: function (msg) {
			if (!window.isDw) {
				eventAutoInjectionExtendParams();
			}
			form.reset();
			$('#rtType').val("").trigger("change");
			$('#className').val("").trigger("change");
			jQuery('#rtListTable').append(msg);
			isShowNoViewContent();
			//鼠标经过显示事件触发器的刷新删除按钮
			showEventButtons();
		}
	});
}

function removeRTClass(obj) {
	var options = {
		title: 提示,
		content: 确定要删除吗,
		mode: true,
		onConfirm: function () {
			jQuery(obj).parent().parent().parent().parent().remove();
			deleteParamsByRTClass(obj);
			isShowNoViewContent();
		}
	};
	$.confirm(options);
}

function setProcessTitle() {
	var processName = jQuery("#processName").val();
	parent.process.title = processName;
	//更新泳池的文字
	var pools = parent.BPMNBiz.getPools();
	if (pools.length == 1) {
		var pool = pools[0];
		setShapeText(pool, processName)
	}
	//更新标签的文字
	parent.BPMNBiz.refreshVersion(parent.process.version, parent.process.versionStatus);
}

function addSec(id, type) {
	var Dwidth = $(document).width();
	var Dheight = $(document).height();
	FrmDialog.open({
		title: 授权,
		width: Dwidth - 80,
		height: Dheight - 80,
		url: "./w",
		data: {
			sid: frmMain.sid.value,
			cmd: "CLIENT_M_COMMON_SECURITYGROUP_ADD",
			id: id,
			permissionType: type
		},
		buttons: [{
			text: 确定,
			cls: 'blue',
			handler: function () {
				disableAll();
				FrmDialog.win().saveSec();
				parent.enableAll();
			}
		}, {
			text: 取消,
			handler: function () {
				FrmDialog.close();
				parent.enableAll();
			}
		}]
	});
	parent.disableAll();
}

function overviewRemindEmailTemplete() {
	var templateName = $("#mailNotifyTemplate option:selected").text();
	var mailContent = unescape($("#mailNotifyTemplate option:selected").attr("templateContent"));
	$("#previewMailTemplateDiv").html(unescape(mailContent));
	$("#previewMailTemplateDiv").dialog({
		title: templateName,
		width: $(document).width() - 100,
		height: $(document).height() - 100,
		onClose: function () {
			$("#previewMailTemplateDiv").html("");
		},
		buttons: [{
			text: 关闭,
			handler: function () {
				$("#previewMailTemplateDiv").dialog("close");
				$("#previewMailTemplateDiv").html("");
			}
		}]
	});
	$("#previewMailTemplateDiv").find("div.dlg-content").css("overflow", "auto");
	//隐藏popbox
	setTimeout(function () {
		$("div[data-id=reminderTplBtn]").hide();
	}, 50);
}

function isShowNoViewContent() {
	//判断是否显示无内容提示
	var trCount = $("#rtListTable").find("tr").length;
	if (trCount > 1) {
		$(".noViewContent").hide();
	} else {
		$(".noViewContent").show();
	}
}
