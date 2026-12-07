var ars;
var prefix = "_ck";
var departmentBut, roleBut, positionBtn, teamBut, isDisplayMapBut, singleUserBut, readonlyWriteBut, reissueBut, performerdepartment, performerisDisplayMap, performerreadonly, performerteam, performerrole, performerposition;
jQuery(document).ready(function () {
	try {
		try {
			if (parent.PALProcessLockState) {
				$("#name,#no").attr("disabled", 'disabled');
			}
		} catch (e) {
		}
		try {
			if (isReadOnlyAppAuth) {
				$(".awsui-user-profile").removeAttr("userid").removeAttr("userid");
				$(".console-item[propstag=\"toolbar-button\"]").remove();
				$(".comments_op,#FormToolbar,#addBtnItem,.extend_op,.readonlycls,.datas_list_title_btn,.datas_list_btn_edit,.datas_list_btn_del").remove();
				if ($("#dwExtendBtnPanel .console-item").length == 0) {
					$("#dwExtendBtn").remove();
					$("#butNoMsg").show();
					$("#butNoMsg").parent().css("height", "95%");
				}
				$(".delButton,.awsui-item-del,.selectRange_add,.refreshButton").remove();
				$(".address_config i").removeAttr("onclick");
				$(".awsui-numberbox-arrow span").unbind("mouseup");
				$("#formListHtml .xboxcontent td div").remove();
				$(".awsui-container-menu-btn ").addClass("disable").removeClass("active");
			}
		} catch (e) {
		}
		$("#tdcDatePanel input").on("click", function (e) {
			e.stopPropagation();
		});
		var mailTempleId = $("#emailNotifyTemplate").val();
		$("#start_notifyTpl input[name='start_mailradiogroup'][value='" + mailTempleId + "']").check("check");
		initExSetting();
		if ($("#processDefVersionId").val() != '') {
			$("#name").i18n({
				metadataType: "PROCESSNODE_NAME_",
				keyID: $("#processDefVersionId").val() + "_" + $("#elementId").val(),
				appId: $("#appId").val(), //页面上有appId的input可以不用写
				sid: $("#sid").val(), //页面上有sid的input可以不用写
				uiType: "input"
			});
		}
		var fullHeight = parent.jQuery("#properties_frame").height();
		if (fullHeight < parent.jQuery("#properties_frame").parent().height()) {
			fullHeight = parent.jQuery("#properties_frame").parent().height();
		}
		// ifram高度显示区域高度
		var topHeight = jQuery(".toolbar-tab-box").height();
		// 设置显示区域高度
		var cha = fullHeight - topHeight - 5;
		jQuery("#toolbar-area").css('height', cha);
		// 初始化tab
		var tabs = jQuery("li[name=toolbartab]");
		$("#layerFrom").numberbox({
			width: (window.innerWidth * 0.7 - 60) * 0.11 - 21,
		});
		$("#layerTo").numberbox({
			width: (window.innerWidth * 0.7 - 60) * 0.11 - 21
		});
		
		function promptInfo() {
			if ($.trim(jQuery("#formListHtml").html()) == "") {
				//jQuery("#formListHtml").html("<tr><td align='center'>" + 请点击右上方 + "“" + 表单库 + "”" + 按钮绑定一个表单 + "</td></tr>");
				// $.simpleAlert("请绑定一个表单", "info", 1000);
				openForms();// 在console.m.process.design.userTask.prop.form.data.js中定义
			}
		}
		
		var addressSetting;
		if ($("#addressSetting").val() != "" && $("#addressSetting").val() != "{}") {
			addressSetting = JSON.parse(BASE64.decoder($("#addressSetting").val()));
		}
		
		function initAddressOpt() {
			initCompanySelect2Page.init({
				target: $("#performercompanyList"),
				type: "entry",
				value: "",
				editable: true,
				tags: true,
				multiple: true,
				seperator: ","
			})
			var op = getConsolePropertiesListSWStyle(function () {
			});
			performerdepartment = $("#performerdepartment").switchButton(op);
			performerrole = $("#performerrole").switchButton(op);
			performerposition = $("#performerposition").switchButton(op);
			performerteam = $("#performerteam").switchButton(op);
			performerreadonly = $("#performerreadonly").switchButton(op);
			performerisDisplayMap = $("#performerisDisplayMap").switchButton(op);
			$("#performerlayerFrom").keyup(function () {
				var val = $("#performerlayerFrom").val();
				var reg = new RegExp("^[0-9]*$");
				if (!reg.test(val)) {
					$("#performerlayerFrom").val(0);
				}
			});
			$("#performerlayerTo").keyup(function () {
				var val = $("#performerlayerTo").val();
				var reg = new RegExp("^[0-9]*$");
				if (!reg.test(val)) {
					$("#performerlayerTo").val(0);
				}
			});
			$("#addmoveAdrBut").click(function (event) {
				var addressSetting;
				if ($("#addmoveAddrSetting").val() != "" && $("#addmoveAddrSetting").val() != "{}") {
					addressSetting = awsui.decode(BASE64.decoder($("#addmoveAddrSetting").val()));
				} else if ($("#addressSetting").val() != "" && $("#addressSetting").val() != "{}") {
					addressSetting = awsui.decode(BASE64.decoder($("#addressSetting").val()));
					if (addressSetting != "" && typeof (addressSetting.addmoveAdrSetting) != "undefined") {
						addressSetting = addressSetting.addmoveAdrSetting;
					} else {
						addressSetting = "";
					}
				}
				initOptAddressData(addressSetting, 2);
				var h = $(window).height() - 40;
				var buttons = [];
				if (!isReadOnlyAppAuth) {
					buttons.push({
						text: '确定', cls: "blue", handler: function () {
							var addrOptVal = $('input:radio[name="addrOptRadio"]:checked').val();
							if ((addrOptVal == '1') && !validateAddmoveUserAddressClassify()) {
								$.simpleAlert("[分类方式]" + "至少选择一项", "info");
								return false;
							}
							$("#addressOptTr").dialog("close");
							$("#addrDataSourceClass").val(""); //清空数据源切换隐藏值
							saveAddmoveAddrSetting();
							parent.enableAll();
						}
					});
				}
				buttons.push({
					text: '取消', handler: function () {
						$("#addressOptTr").dialog("close");
						$("#addrDataSourceClass").val("");
						parent.enableAll();
					}
				});
				$("#addressOptTr").dialog({
					height: h > 567 ? 567 : h,
					title: "地址簿选项",
					buttons: buttons,
					onClose: function () {
						$("#addrDataSourceClass").val("");
					}
				});
				parent.disableAll();
				event.stopPropagation();
				event.preventDefault();
				return false;
			});
		}
		
		consolePropertiesListClickEvent.init("#addressOptTr");
		$("input[name ='addrOptRadio']").check().on("ifChanged", function (e) {
			if ($(this).prop('checked')) {
				var type = $(this).attr("value");
				if (type == '1') {//常规配置
					$("#addrOptDefaultSetting").show();
					$("#optDataSourceSetting").hide();
					var optSourceDataClass = $("#optSourceDataClass").val();
					if (optSourceDataClass != "") {
						$("#addrDataSourceClass").val(optSourceDataClass);
						$("#optSourceDataClass").val("");
					}
				}
				if (type == '2') {//过滤数据源配置
					$("#addrOptDefaultSetting").hide();
					$("#optDataSourceSetting").show();
					var addrDataSourceClass = $("#addrDataSourceClass").val();
					if (addrDataSourceClass != "") {
						$("#optSourceDataClass").val(addrDataSourceClass);
					}
				}
			}
		});
		initAddressOpt();
		if (addressSetting && addressSetting.range != null) {
			$("#addressOpt").prop("checked", true);
			$("#addressOptTab").show();
		}
		if ($("#transferRestrictionType1").val() == "1") {
			$("#transferRestrictionTypeCheck").prop("checked", true);
			$("#transferRestrictionType").val($("#transferRestrictionType1").val());
		}
		if (routeExt.userOrderPolicy != "none") {
			$("#userOrderPolicyCheck").prop("checked", true);
		}
		$("#userOrderPolicy").val(routeExt.userOrderPolicy);
		routePublic.initRouteSkip();
		routePublic.initParams();
		tabs.bind("click", function () {
				var toolbarId = jQuery(this).attr("toolbarId");
				tabs.attr("class", "tab-normal").removeAttr("active");
				jQuery(this).attr({
					"class": "tab-active",
					"active": "true"
				});
				jQuery(".toolbar-items-container").hide();
				jQuery("#" + toolbarId).show();
				jQuery("#toolbar-area").show();
				jQuery("#activeAppFrame").height(cha - 5);
				if (toolbarId == 'toolbar-start') {
					$("#transaction-console-menu").show();
					if ($("#dynamicJumpInputSpan").legnth > 0) {
						if (isDynamicJump == true) {
							$("#dynamicJumpInputSpan").show();
						} else {
							$("#dynamicJumpInputSpan").hide();
						}
					}
				} else if (toolbarId == 'toolbar-extendAttr') {// 扩展属性
					// 下面两个函数来自console.m.process.design.userTask.prop.extendAttr.js
					setExtendPropertyHeight();
					initExtendPropertyCombobox();
				} else if (toolbarId == "toolbar-view") {// 参与者
					if (!$("#" + toolbarId).data("initOnce")) {
						var opt = {};
						// 添加返回displayValue配置
						opt.valueField = "displayField";
						routePublic.initAll();
						$("#" + toolbarId).data("initOnce", true);
					}
					initSelect("toolbar-view");
					window["serviceParams-service_Codemirror"].refresh();
					window["taskId-public_Codemirror"].refresh();
					window["teamIdsAt-team_Codemirror"].refresh();
					window["fromatuser_Codemirror"].refresh();
					window["fromAtRole_Codemirror"].refresh();
					if(window["fromAtTeam_Codemirror"]){
						window["fromAtTeam_Codemirror"].refresh();
					}
					$(".awsui-container-fxAt[codemirror=codemirror]").each(function () {
						window[$(this).attr("id") + "_Codemirror"].refresh();
					});
					$("input[name=rangeId][codemirror=codemirror]").each(function () {
						window[$(this).attr("id") + "_Codemirror"].refresh();
					});
					if ($("#companyIdsAt-companymenu").css("display") == "block") {
						window["companyIdsAt-company_Codemirror"].refresh();
					}
				} else if (toolbarId == "toolbar-event") {// 事件触发器
					initSelect(toolbarId);
					$("#rtType").trigger("change");
				} else if (toolbarId == "toolbar-button") {// 扩展按钮
					// $("#butExec").checkClass({
					// sid : $("#sid").val(),
					// basedClassName :
					// ["com.actionsoft.bpms.bpmn.engine.listener.ValueListenerInterface"],
					// inputLabel : "执行动作"
					// });
				} else if (toolbarId == "toolbar-monitoring") {// 时限
					initSelect(toolbarId);
				} else if (toolbarId == "toolbar-notifyPolicy") {// 通知
					initSelect(toolbarId);
				} else if (toolbarId == "toolbar-gateway") {// 隐形网关
					initSelect(toolbarId);
				} else if (toolbarId == 'toolbar-data') {// 表单应用
					if (!isReadOnlyAppAuth) {
						promptInfo();
					}
				}
				if (isReadOnlyAppAuth) {
					$(".awsui-user-profile").attr("userid", "").css("cursor", "default");
					$("select").next().find(".select2-selection").off("keydown");
					$(".awsui-address").unbind("click").css("background", "#f6f6f6");
					$(".awsui-container").css("background", "#f6f6f6")
					$(".awsui-address,#address_atSeldepartmentIds0").unbind("dblclick");
					$("select,input[type!=hidden]").attr("disabled", "disabled");
					// $(".awsui-select").parent().addClass("disable");
					$(".console-menu-btn").each(function () {
						if ($(this).find('.awsui-iconfont').length > 0 && $(this).attr('id') != 'skip_if_btn') {
							$(this).off("hover");
							$(this).off("click");
							$(this).addClass('')
						}
					});
					$('.console-item,.awsui-iconfont').unbind('click');
					$(".console-menu-btn-active").removeClass('console-menu-btn-active');
					$(".description").html('暂无内容');
					$('.readonlyHide,.awsui-item-del,.rangeDel,.selectRange_add').remove();
					$('#roleSelcontainer i').removeClass('active').removeAttr('onclick');
					$(".awsui-container-menu-btn").removeAttr('onclick');
					$("select").next().find('.select2-selection').unbind("keydown")
					$("input").each(function () {
						if ($(this).attr("data-switchery") == "true") {//开关
							try {
								var switchButton = eval($(this).attr("id") + "SwBtn");
								switchButton.disable();
							} catch (e) {
							}
						}
						if ($(this).hasClass("select2-hidden-accessible")) {//select2
							$(this).prop("disabled", true);
							$(this).next().find(".select2-selection").off("keydown");
						}
					});
					$('.icheckbox_minimal-grey,.console-menu-btn-txt').addClass('disable');
					$(".awsui-container-menu-btn").addClass("disable").removeClass("active");
				}
			}
		);
		$("#isBatchComplete").check("option", "checked", isBatchComplete);
		$("#isClaimTask").check("option", "checked", isClaimTask);
		$("#isDynamicTask").check("option", "checked", isDynamicTask);
		$("#isIgnoreTask").check("option", "checked", isIgnoreTask);
		if (isPrintForm == false) {
			$("div[name=printConfig]").hide();
		} else {
			$("div[name=printConfig]").show();
		}
		$("#isPrintForm").on("ifChanged", function () {
			changePrint();
		});
		$("#isShareOpinion").check("option", "checked", isShareOpinion);
		$("#isShortMessageNotify").check("option", "checked", isShortMessageNotify);
		$("#isTraceOpinion").check("option", "checked", isTraceOpinion);
		buttonListNum = parseInt(jQuery('#buttonListNum').val());
		// 自由跳转
		showOrHideDynamicJumpNumsHtml();
		$("#isDynamicJump").on("ifChanged", function () {
			showOrHideDynamicJumpNumsHtml();
		});
		try {
			$dom("butExec").onchange = checkCls;
			targetChange(STYLE_FORM);
		} catch (e) {
		}
		// 路由页面使用
		readyFunction();
		try {
			ars = new ARS();
		} catch (e) {
		}
		// 初始化@公式
		initAtCommand();
		// 仅存储模式隐藏标签页
		hiddenTab();
		// 表单应用,兼容DW初始时
		if (jQuery("li[name=toolbartab].tab-active").attr("toolbarId") == 'toolbar-data') {
			promptInfo();
		}
		// 入库
		// 是否安装kms
		if (isKMSAppActive == true) {
			$("#kmsUnabled").hide();
			if (formToKMSOptionOption == 'none') {
				$("#kmsNode").show();
				$(".kms_op").hide();
				$(".kms_item").css("border-bottom", "0px");
				$("#kmsBtnPanel").css("text-align", "center");
			} else {
				$(".kms_op,#kmsBtn-console-menu").show();
			}
		} else {
			$(".kms_op,#kmsBtn-console-menu,#kmsNode").hide();
			$("#kmsUnabled").show();
			$("#kmsBtnPanel").css("text-align", "center");
			$(".kms_item").css("border-bottom", "0px");
			// $('#formToKMSDimension').prop('disabled', true);
		}
		//审核菜单模板 多选按钮事件
		$("#masterChk").on("ifClicked", function () {
			if (!$(this).prop("checked")) {
				$('.auditmenus_tr[type="checkbox"]').check("option", "checked", true);
			} else {
				$('.auditmenus_tr[type="checkbox"]').check("option", "checked", false);
			}
		});
		initTaskCCNotifyTplDownSelectBtns();
		//初始化所有按钮事件
		initSwitchButtons();
		//基本属性的初始化地址簿
		openAddressConfigDlg();
		initAddressConfig();
		//初始化审核菜单
		initComments();
		//初始化kms
		initKms();
		initStartNotifyPanel();
		consolePropertiesListClickEvent.init("#initAddressBtn2,#commonProp,#initCommentsBtn,#intiTimeDurationBtn,#initFormKms,#initAddressBtn,#isStartNotifyTmpPanel");
		//属性可编辑的编辑时，阻止影响开关的状态
		$(".console-item").find("input[type=text]").off("click").on("click", function (e) {
			e.stopPropagation();
			e.preventDefault();
		});
		$("#start_notifyMailPanel").off("click").on("click", function (e) {
			e.stopPropagation();
			e.preventDefault();
		});
		$(window).resize(function () {
			resizeFun
		});
		resizeFun();
	} catch (e) {
		$("#propertiesMaker").hide();
		throw e;
	}
	$("#propertiesMaker").hide();
	hidePropTag();
	//打印次数
	initPrintConfig();
	if (isReadOnlyAppAuth) {
		$(".console-menu-btn").each(function () {
			if ($(this).find('.awsui-iconfont').length > 0) {
				$(this).off("hover");
				$(this).off("click");
			}
		});
		$(".console-menu-btn-active").removeClass('console-menu-btn-active');
		$('.readonlyHide').remove();
	}
});

function checkDept(obj) {
	$("#awsui-address-rootDetpIdAddress .awsui-address-btn").click();
	$('#rootDetpIdAt').next().hide();
	$("#rootDetpIdAt").val('');
	$(".awsui-container-menu-btn.active").removeClass("active");
	$(obj).addClass("active");
	$("#awsui-address-rootDetpIdAddress").show();
	$(".address_config i[val=at]").css("color", "#aaa");
}

function inputAt(obj) {
	$(".awsui-container-menu-btn.active").removeClass("active");
	$(obj).addClass("active");
	$("#awsui-address-rootDetpIdAddress").hide();
	// $('#rootDetpIdAt').show();
	$('#rootDetpIdAt').next().show();
	$("#rootDetpIdAddress").val('');
	$("#awsui-address-rootDetpIdAddress .awsui-item").remove();
	$(".address_config i[val=at]").css("color", "#fff");
}

function initAddressConfig() {
	$("#layerFrom").keyup(function () {
		var val = $("#layerFrom").val();
		var reg = new RegExp("^[0-9]*$");
		if (!reg.test(val)) {
			$("#layerFrom").val(0);
		}
	});
	$("#layerTo").keyup(function () {
		var val = $("#layerTo").val();
		var reg = new RegExp("^[0-9]*$");
		if (!reg.test(val)) {
			$("#layerTo").val(0);
		}
	});
	var rootDetpId = $("#rootDetpId").val()
	var deptOption = {
		filter: {
			addressType: "dept",//地址簿类型
			isAdvMode: true,//是否启用高级模式
			sourceField: "DEPTID,DEPTNAME",
			addressSetting: {
				choiceType: "multiple",
				range: "department",
				leafType: "dept"//叶子节点类型,user:用户; dept:部门
			},
			isLiveSearch: false,
			allowAnyValue: true
		}
	};
	addressAtFx.init({
		addressSet: deptOption,
		sid: $("#sid").val(),
		target: $("#parent_address"), //页面上的一个div的jquery对象
		inputId: "rootDetpId",  //对应数据框的id
		data: null //初始数据，默认是空 格式 {value:"valuevalue"}
	});
}

function hidePropTag() {
	var hides = filterScheme["userTaskProps"];
	if ($.inArray("isDynamicJump", hides) > -1) {
		$("#dynamicJumpInputSpan,#passbyBtn").remove();
		$("#isBatchCompleteBtn").removeClass('console-no-left-radius');
	}
	//根据配置隐藏
	var hideArr = ["printFormMaxTimes", "printConfigSel", "printPageSize", "printCommentControl"];
	for (var k = 0; k < hideArr.length; k++) {
		var vv = hideArr[k];
		if ($.inArray(vv, hides) > -1) {
			$("#" + vv + "Span").hide();
		} else {
			$("#" + vv + "Span").addClass("hide_print");
		}
	}
	var chid = $("#isPrintForm-console-menu").find(".hide_print");
	if (chid.length > 0 && chid.length < 4) {
		$(chid[0]).removeClass('console-no-left-radius');
	}
}

function resizeFun() {
	var w = window.innerWidth;
	var btn = w - 50;
	if ($.browser.isIE) {
		btn = btn - 65;
	}
	var ww = btn * 0.666666667;
	var w2 = btn * 0.166666667;
	$("#extendBtnPanel .awsui-col-sm-8,#auditMenuListTable .awsui-col-sm-8").css('max-width', ww);
	$("#extendBtnPanel .awsui-col-sm-2,#auditMenuListTable .awsui-col-sm-2").css('max-width', w2);
}

function checkAddressSetting() {
	if (isHighSecurity) {
		if ($("#isDelegateTask").prop("checked")) {//开启三员 的模式，添加过滤 高密级人员不能把委托权限下放到低秘级人员
			$("#filterClass").val("com.actionsoft.apps.workbench.util.FilterSecurityLevel");
		} else {
			$("#filterClass").val("");
		}
	}
}

function initTaskCCNotifyTplDownSelectBtns() {
	var height = ($(window).height() - 30) / 2 - 62;
	$("#taskcc-notifyTpl").css("max-height", height);
	var option = [ // 每行对应的按钮列表
		{
			btnId: "taskCCTplBtn",
			name: "请选择传阅模板",
			active: true,
			width: 142,
			//设置btnId按钮的宽度
			domId: "taskcc-notifyPanel",
			popbox: {
				width: "500px"
			},
			callback: function (btnId, item) {
			}
		}
	]
	$("#taskCCDownSelectBtnsPanel").downSelect(option);
	$("input[name='taskcc-messageType']").on("ifChanged", function () {
		var messageTypes = "";
		$("input[name='taskcc-messageType']:checked").each(function () {
			messageTypes += $("label[for='" + $(this).attr("id") + "']").html() + ",";
		});
		if (messageTypes.length > 0) {
			messageTypes = messageTypes.substring(0, messageTypes.length - 1);
		} else {
			messageTypes = "请选择传阅模板";
		}
		$("#taskCCTplBtn").find(".console-menu-btn-txt").html(messageTypes);
		if ($(this).prop("checked")) {
			if ($(this).val() == "mail") {
				if ($("input[name='taskcc_mailradiogroup']:checked").length == 0) {
					$("input[name='taskcc_mailradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "message") {
				if ($("input[name='taskcc_smsradiogroup']:checked").length == 0) {
					$("input[name='taskcc_smsradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "dingTalk") {
				if ($("input[name='taskcc_dingdingradiogroup']:checked").length == 0) {
					$("input[name='taskcc_dingdingradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "enterpriseWechat") {
				if ($("input[name='taskcc_wechatradiogroup']:checked").length == 0) {
					$("input[name='taskcc_wechatradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "feishu") {
				if ($("input[name='taskcc_feishuradiogroup']:checked").length == 0) {
					$("input[name='taskcc_feishuradiogroup'][defaultflag='1']").check("check");
				}
			}
		} else {
			if ($(this).val() == "mail") {
				$("input[name='taskcc_mailradiogroup']").check("uncheck");
				$("#taskcc-notifyTpl .selectedMailTpl").html("");
			} else if ($(this).val() == "message") {
				$("input[name='taskcc_smsradiogroup']").check("uncheck");
				$("#taskcc-notifyTpl .selectedSmsTpl").html("");
			} else if ($(this).val() == "dingTalk") {
				$("input[name='taskcc_dingdingradiogroup']").check("uncheck");
				$("#taskcc-notifyTpl .selectedDingTpl").html("");
			} else if ($(this).val() == "enterpriseWechat") {
				$("input[name='taskcc_wechatradiogroup']").check("uncheck");
				$("#taskcc-notifyTpl .selectedWechatTpl").html("");
			} else if ($(this).val() == "feishu") {
				$("input[name='taskcc_feishuradiogroup']").check("uncheck");
				$("#taskcc-notifyTpl .selectedFeishuTpl").html("");
			}
		}
	});
	$("input[name='taskcc_mailradiogroup']").on("ifChecked", function () {
		$("input[name='taskcc-messageType'][value='mail']").check("check");
	});
	$("input[name='taskcc_smsradiogroup']").on("ifChecked", function () {
		$("input[name='taskcc-messageType'][value='message']").check("check");
	});
	$("input[name='taskcc_dingdingradiogroup']").on("ifChecked", function () {
		$("input[name='taskcc-messageType'][value='dingTalk']").check("check");
	});
	$("input[name='taskcc_wechatradiogroup']").on("ifChecked", function () {
		$("input[name='taskcc-messageType'][value='enterpriseWechat']").check("check");
	});
	$("input[name='taskcc_feishuradiogroup']").on("ifChecked", function () {
		$("input[name='taskcc-messageType'][value='feishu']").check("check");
	});
	//不可用的隐藏
	if (messageType_disableMail.indexOf("disabled") > -1) {
		$("#taskcc-notifyTpl .mailTplPanel").hide();
	}
	if (messageType_disableSMS.indexOf("disabled") > -1) {
		$("#taskcc-notifyTpl .smsTplPanel").hide();
	}
	if (messageType_disableWechat.indexOf("disabled") > -1) {
		$("#taskcc-notifyTpl .wechatTplPanel").hide();
	}
	if (messageType_disableDingDing.indexOf("disabled") > -1) {
		$("#taskcc-notifyTpl .dingTplPanel").hide();
	}
	if (messageType_disableFeishu.indexOf("disabled") > -1) {
		$("#taskcc-notifyTpl .feishuTplPanel").hide();
	}
	//根据通知类型和模板的json初始化显示
	var notifyConfig = $("#notifyConfig").val();
	if (notifyConfig != "") {
		var notifyConfigJson = JSON.parse(notifyConfig);
		if (notifyConfigJson.taskCC) {
			var taskCCArr = notifyConfigJson.taskCC;
			for (var i = 0; i < taskCCArr.length; i++) {
				var json = taskCCArr[i];
				var notifyType = json.notifyType;
				var templateId = json.templateId;
				if (notifyType == "mail") {
					$("input[name='taskcc-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='taskcc_mailradiogroup'][value='" + templateId + "']").check("check");
				} else if (notifyType == "message") {
					$("input[name='taskcc-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='taskcc_smsradiogroup'][value='" + templateId + "']").check("check");
				} else if (notifyType == "dingTalk") {
					$("input[name='taskcc-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='taskcc_dingdingradiogroup']").check("check");
				} else if (notifyType == "enterpriseWechat") {
					$("input[name='taskcc-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='taskcc_wechatradiogroup']").check("check");
				} else if (notifyType == "feishu") {
					$("input[name='taskcc-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='taskcc_feishuradiogroup']").check("check");
				}
			}
		}
	} else {
		$("input[name='taskcc-messageType'][value='dingTalk']").check("check");
		$("input[name='taskcc-messageType'][value='enterpriseWechat']").check("check");
	}
}

function initStartNotifyPanel() {
	$("input[name='start-messageType']").on("ifChanged", function (e) {
		if ($(this).prop("checked")) {
			if ($(this).val() == "mail") {
				if ($("input[name='start_mailradiogroup']:checked").length == 0) {
					$("input[name='start_mailradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "message") {
				if ($("input[name='start_smsradiogroup']:checked").length == 0) {
					$("input[name='start_smsradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "dingTalk") {
				if ($("input[name='start_dingdingradiogroup']:checked").length == 0) {
					$("input[name='start_dingdingradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "enterpriseWechat") {
				if ($("input[name='start_wechatradiogroup']:checked").length == 0) {
					$("input[name='start_wechatradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "feishu") {
				if ($("input[name='start_feishuradiogroup']:checked").length == 0) {
					$("input[name='start_feishuradiogroup'][defaultflag='1']").check("check");
				}
			}
		} else {
			if ($(this).val() == "mail") {
				$("input[name='start_mailradiogroup']").check("uncheck");
				$("#start_notifyTpl .selectedMailTpl").html("");
			} else if ($(this).val() == "message") {
				$("input[name='start_smsradiogroup']").check("uncheck");
				$("#start_notifyTpl .selectedSmsTpl").html("");
			} else if ($(this).val() == "dingTalk") {
				$("input[name='start_dingdingradiogroup']").check("uncheck");
				$("#start_notifyTpl .selectedDingTpl").html("");
			} else if ($(this).val() == "enterpriseWechat") {
				$("input[name='start_wechatradiogroup']").check("uncheck");
				$("#start_notifyTpl .selectedWechatTpl").html("");
			} else if ($(this).val() == "feishu") {
				$("input[name='start_feishuradiogroup']").check("uncheck");
				$("#start_notifyTpl .selectedFeishuTpl").html("");
			}
		}
	});
	$("input[name='start_mailradiogroup']").on("ifChecked", function () {
		$("input[name='start-messageType'][value='mail']").check("check");
	});
	$("input[name='start_smsradiogroup']").on("ifChecked", function () {
		$("input[name='start-messageType'][value='message']").check("check");
	});
	$("input[name='start_dingdingradiogroup']").on("ifChecked", function () {
		$("input[name='start-messageType'][value='dingTalk']").check("check");
	});
	$("input[name='start_wechatradiogroup']").on("ifChecked", function () {
		$("input[name='start-messageType'][value='enterpriseWechat']").check("check");
	});
	$("input[name='start_feishuradiogroup']").on("ifChecked", function () {
		$("input[name='start-messageType'][value='feishu']").check("check");
	});
	//不可用的隐藏
	if (messageType_disableMail.indexOf("disabled") > -1) {
		$("#start_notifyTpl .mailTplPanel").hide();
	}
	if (messageType_disableSMS.indexOf("disabled") > -1) {
		$("#start_notifyTpl .smsTplPanel").hide();
	}
	if (messageType_disableWechat.indexOf("disabled") > -1) {
		$("#start_notifyTpl .wechatTplPanel").hide();
	}
	if (messageType_disableDingDing.indexOf("disabled") > -1) {
		$("#start_notifyTpl .dingTplPanel").hide();
	}
	if (messageType_disableFeishu.indexOf("disabled") > -1) {
		$("#start_notifyTpl .feishuTplPanel").hide();
	}
	//根据通知类型和模板的json初始化显示
	var notifyConfig = $("#notifyConfig").val();
	if (notifyConfig != "") {
		var notifyConfigJson = JSON.parse(notifyConfig);
		if (notifyConfigJson.taskReceived) {
			var taskReceivedArr = notifyConfigJson.taskReceived;
			for (var i = 0; i < taskReceivedArr.length; i++) {
				var json = taskReceivedArr[i];
				var notifyType = json.notifyType;
				var templateId = json.templateId;
				if (notifyType == "mail") {
					$("input[name='start-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='start_mailradiogroup'][value='" + templateId + "']").check("check");
				} else if (notifyType == "message") {
					$("input[name='start-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='start_smsradiogroup'][value='" + templateId + "']").check("check");
				} else if (notifyType == "dingTalk") {
					$("input[name='start-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='start_dingdingradiogroup']").check("check");
				} else if (notifyType == "enterpriseWechat") {
					$("input[name='start-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='start_wechatradiogroup']").check("check");
				} else if (notifyType == "feishu") {
					$("input[name='start-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='start_feishuradiogroup']").check("check");
				}
			}
		} else {
			if ($("#emailNotifyTemplate").val() != '') {
				$("input[name='start-messageType'][value='mail']").check("check");
				$("input[name='start_mailradiogroup'][value='" + $("#emailNotifyTemplate").val() + "']").check("check");
			}
		}
	} else {
		if ($("#emailNotifyTemplate").val() != '') {
			$("input[name='start-messageType'][value='mail']").check("check");
			$("input[name='start_mailradiogroup'][value='" + $("#emailNotifyTemplate").val() + "']").check("check");
		}
		$("input[name='start-messageType'][value='dingTalk']").check("check");
		$("input[name='start-messageType'][value='enterpriseWechat']").check("check");
	}
}

function initKms() {
	$('#kmsBtn-console-menu').downSelect([ // 每行对应的按钮列表
			{
				btnId: "formToKMSOptionOptionBtn",
				type: "radio",
				active: true,
				popbox: {
					width: 200,
					dataList: [
						{
							id: "none",
							name: "不入库",
							active: formToKMSOptionOption == "none" || formToKMSOptionOption == ""
						},
						{
							id: "attachment",
							name: "表单附件",
							active: formToKMSOptionOption == "attachment"
						},
						{
							id: "url",
							name: "表单链接和表单附件",
							active: formToKMSOptionOption == "url"
						}
					]
				},
				callback: function (btnId, item, data) { //回调函数
					if (item.attr("id") == 'none') {
						kmsswitchBtn.changeStatus(false);
						$("#kmsNode").show();
						$(".kms_op").hide();
						$(".kms_item").css("border-bottom", "0px");
						$("#kmsBtnPanel").css("text-align", "center");
					}
					$("#formToKMSOptionOption").val(item.attr("id"));
					$('#' + btnId).find('.console-menu-btn-txt').text(item.find('.title').text());
				}
			},
			{
				btnId: 'formToKMSDimension',
				type: 'html',
				active: true,
				name: formToKMSOptionDimensionNames == "" ? "选择知识目录" : formToKMSOptionDimensionNames,
				callback: function (btnId) { //回调函数
				}
			}
		]
	);
	$("#formToKMSDimension").off("click").on("click", function () {
		formToKMSDimensionClick();
	});
	if (isKMSAppActive == true) {
		if (formToKMSOptionOption != 'none') {
			if (formToKMSOptionDimensionNames == '') {
				$("#formToKMSOptionOption").val('');
				formToKMSOptionDimensionIdJA = [];
			}
		}
	}
}

function initComments() {
	var opinionOptionData = [{id: "opinion0", name: "留言可填", active: opinionOptionVal == 0},
		{id: "opinion1", name: "留言必填", active: opinionOptionVal == 1},
		{id: "opinion4", name: "留言和附件可填", active: opinionOptionVal == 4},
		{id: "opinion5", name: "留言和附件必填", active: opinionOptionVal == 5},
		{id: "opinion6", name: "留言必填附件可填", active: opinionOptionVal == 6},
		{id: "opinion2", name: "隐藏", active: opinionOptionVal == 2}];
	$('#commenetOp-console-menu').downSelect([ // 每行对应的按钮列表
			{
				btnId: "commentPositionBtn",
				type: "radio",
				width: 130,
				active: true,
				popbox: {
					width: 160,
					dataList: [
						{
							id: "pos0",
							name: "表单内",
							active: commentPostionVal == 0
						},
						{
							id: "pos1",
							name: "执行窗口",
							active: commentPostionVal == 1
						},
						{
							id: "pos2",
							name: "工具栏",
							active: commentPostionVal == 2
						},
						{
							id: "pos3",
							name: "工具栏和办理窗口",
							active: commentPostionVal == 3
						}
					]
				},
				callback: function (btnId, item, data) { //回调函数
					var commentPostionV = "0";
					if (item.attr("id") == "pos1") {
						commentPostionV = "1";
					} else if (item.attr("id") == "pos2") {
						commentPostionV = "2";
					} else if (item.attr("id") == "pos3") {
						commentPostionV = "3";
					}
					$("#commentPosition").val(commentPostionV);
					$('#' + btnId).find('.console-menu-btn-txt').text(item.find('.title').text());
				}
			},
			{
				btnId: "opinionOptionBtn",
				type: "radio",
				width: 129,
				active: true,
				popbox: {
					width: 186,
					height: 163,
					dataList: opinionOptionData
				},
				callback: function (btnId, item, data) { //回调函数
					var commentPostionV = "0";
					if (item.attr("id") == "opinion1") {
						commentPostionV = "1";
					} else if (item.attr("id") == "opinion4") {
						commentPostionV = "4";
					} else if (item.attr("id") == "opinion5") {
						commentPostionV = "5";
					} else if (item.attr("id") == "opinion6") {
						commentPostionV = "6";
					} else if (item.attr("id") == "opinion2") {
						commentPostionV = "2";
					}
					$("#opinionOption").val(commentPostionV);
					$('#' + btnId).find('.console-menu-btn-txt').text(item.find('.title').text());
				}
			}
		]
	);
	if (isCommentsLibCkbox) {//commentsLibFilter
		var commLibData = [];
		var commentsLibFilterArr = commentsLibFilter.split(",");
		for (var i = 0; i < commentsLibFilterData.length; i++) {
			var vv = commentsLibFilterData[i];
			var act = false;
			for (var m = 0; m < commentsLibFilterArr.length; m++) {
				if (commentsLibFilterArr[m] == vv) {
					act = true;
					break;
				}
			}
			var ob = {
				id: vv,
				name: vv,
				active: act
			}
			commLibData.push(ob);
		}
		var initId = [];
		var initName = "可选范围：全部";
		if (commentsLibFilter.length > 0) {
			initId = commentsLibFilterArr;
			initName = "";
		}
		if ($('#isCommentsLib-console-menu').length > 0) {
			$('#isCommentsLib-console-menu').downSelect([ // 每行对应的按钮列表
					{
						btnId: "isCommentsLibBtn",
						id: initId,//当前按钮显示所选中对应的id
						name: initName, //按钮所对应显示的文本值，如果id不存在或为[]的时候，需要初始化按钮显示的内容
						type: 'checkbox',//设置展开呈现形式，checkbox是多选形式，radio是单选形式
						active: true,
						popbox: {
							title: '可选范围',
							width: 300,
							selectAllBtn: true,
							//设置展开内容的宽度，不设置就自适应
							dataList: commLibData
						},
						callback: function (btnId, item, data) { //回调函数
							var valArr = [];
							if (data.length > 0) {
								$.each(data, function (i, el) {
									valArr.push(el.id);
								});
								var text = "可选范围：" + valArr[0] + "(" + valArr.length + ")"
								$('#' + btnId).find('.console-menu-btn-txt').text(text);
							} else {
								$('#' + btnId).find('.console-menu-btn-txt').text('可选范围：全部');
							}
							$("#commentsLibFilter").val(valArr.join(","));
						}
					}
				]
			);
			if (commentsLibFilter.length > 0) {
				var text = "可选范围：" + commentsLibFilterArr[0] + "(" + commentsLibFilterArr.length + ")"
				$('#isCommentsLibBtn').find('.console-menu-btn-txt').text(text);
			}
		}
	}
	$("#temModel").off("click").on("click", function (e) {
		e.stopPropagation();
		showAuditModel();
	});
	$("#addNewComments").off("clcik").on("click", function (e) {
		e.stopPropagation();
		showAuditList();
	})
}

function openAddressConfigDlg() {
	$(".taskAddressSetBtn").on("click", function (e) {
		e.stopPropagation();
		var srcId = e.srcElement.id;
		if (srcId == "dyType4Address") {
			$("#singleUserPanel").show();
		} else {
			$("#singleUserPanel").hide();
		}
		var addressSetting;
		if ($("#addressConfig").attr("value") != "" && $("#addressConfig").attr("value") != "{}") {
			addressSetting = awsui.decode(BASE64.decoder($("#addressConfig").attr("value")));
		}
		if (typeof (addressSetting) != "undefined") {
			if (srcId == "dyType0Address") {//传阅
				var ccAdrSetting = addressSetting.ccAdrSetting;
				if (ccAdrSetting != "" && typeof (ccAdrSetting) != "undefined") {
					initAddressDlgData(ccAdrSetting.filter);
				} else {
					if (addressSetting.forRange != "" && addressSetting.forRange.indexOf("adr_cc") > -1) {
						initAddressDlgData(addressSetting.filter);
					} else {
						setDefaultPubAdrSetting();
					}
				}
			} else if (srcId == "dyType1Address") {//转办
				var delAdrSetting = addressSetting.delAdrSetting;
				if (delAdrSetting != "" && typeof (delAdrSetting) != "undefined") {
					initAddressDlgData(delAdrSetting.filter);
				} else {
					if (addressSetting.forRange != "" && addressSetting.forRange.indexOf("adr_del") > -1) {
						initAddressDlgData(addressSetting.filter);
					} else {
						setDefaultPubAdrSetting();
					}
				}
			} else if (srcId == "dyType2Address") {//加签
				var signAdrSetting = addressSetting.signAdrSetting;
				if (signAdrSetting != "" && typeof (signAdrSetting) != "undefined") {
					initAddressDlgData(signAdrSetting.filter);
				} else {
					if (addressSetting.forRange != "" && addressSetting.forRange.indexOf("adr_sign") > -1) {
						initAddressDlgData(addressSetting.filter);
					} else {
						setDefaultPubAdrSetting();
					}
				}
			} else if (srcId == "dyType3Address") {//协同
				var teamAdrSetting = addressSetting.teamAdrSetting;
				if (teamAdrSetting != "" && typeof (teamAdrSetting) != "undefined") {
					initAddressDlgData(teamAdrSetting.filter);
				} else {
					if (addressSetting.forRange != "" && addressSetting.forRange.indexOf("adr_team") > -1) {
						initAddressDlgData(addressSetting.filter);
					} else {
						setDefaultPubAdrSetting();
					}
				}
			} else if (srcId == "dyType4Address") {//补签
				var reissueAdrSetting = addressSetting.reissueAdrSetting;
				if (reissueAdrSetting != "" && typeof (reissueAdrSetting) != "undefined") {
					initAddressDlgData(reissueAdrSetting.filter);
				} else {
					initAddressDlgData(addressSetting.filter);
				}
			}
		} else {
			setDefaultPubAdrSetting();
		}
		parent.disableAll();
		var buttons = [];
		if (!isReadOnlyAppAuth) {
			buttons.push({
				text: '确定', cls: "blue", handler: function () {
					var addrOptVal = $('input:radio[name="addrOptRadio"]:checked').val();
					if ((addrOptVal == '1') && !validateAddressClassify()) {
						$.simpleAlert("[分类方式]" + "至少选择一项", "info");
						return false;
					}
					saveAddrConfig(srcId);
					$("#addrSetting").dialog("close");
					parent.enableAll();
				}
			});
		}
		buttons.push({
			text: '取消', handler: function () {
				$("#addrSetting").dialog("close");
				parent.enableAll();
				$("#addrDataSourceClass").val(""); //清空数据源切换隐藏值
			}
		})
		$("#addrSetting").dialog({
			title: 地址簿选项,
			height: window.innerHeight * 0.9,
			width: window.innerWidth * 0.7,
			buttons: buttons,
			onClose: function () {
				$("#addrDataSourceClass").val(""); //清空数据源切换隐藏值
			}
		});
	});
	$("input[name ='addrRadio']").check().on("ifChanged", function (e) {
		if ($(this).prop('checked')) {
			var type = $(this).attr("value");
			if (type == '1') {//常规配置
				$("#addrDefaultSetting").show();
				$("#dataSourceSetting").hide();
				var sourceDataClass = $("#sourceDataClass").val();
				if (sourceDataClass != "") {
					$("#addrDataSourceClass").val(sourceDataClass);
					$("#sourceDataClass").val("");
				}
			}
			if (type == '2') {//过滤数据源配置
				$("#addrDefaultSetting").hide();
				$("#dataSourceSetting").show();
				var addrDataSourceClass = $("#addrDataSourceClass").val();
				if (addrDataSourceClass != "") {
					$("#sourceDataClass").val(addrDataSourceClass);
				}
			}
		}
	});
}

function setDefaultPubAdrSetting() {
	//默认初始化配置
	var filter = {};
	defaultPubAdrSetting(filter);
	initAddressDlgData(filter);
	showDefaultAddressDiv();
}

function initAddressDlgData(filter) {
	if (window.isDingDingDaRuntime) {
		$("#sourceDataClass,#filterClass").on("focus", function () {
			openUpgradeService("Java事件", true);
			$(this).blur();
			return false;
		});
	}
	if (filter.addressSetting != null && typeof (filter.addressSetting) != "undefined") {
		var adrRange = filter.addressSetting.range;
		var adrMap = filter.addressSetting.isDisplayMap;
		var adrSingleUser = filter.addressSetting.singleUser;
		var adrReadonly = filter.readonly;
		if (adrRange.indexOf("department") > -1) {
			departmentBut.changeStatus(true);
			$("div[checkboxid=department] .console-opt-title").addClass('console-txt-open');
		} else {
			departmentBut.changeStatus(false);
			$("div[checkboxid=department] .console-opt-title").removeClass('console-txt-open');
		}
		if (adrRange.indexOf("position") > -1) {
			positionBut.changeStatus(true);
			$("div[checkboxid=position] .console-opt-title").addClass('console-txt-open');
		} else {
			positionBut.changeStatus(false);
			$("div[checkboxid=position] .console-opt-title").removeClass('console-txt-open');
		}
		if (adrRange.indexOf("role") > -1) {
			roleBut.changeStatus(true);
			$("div[checkboxid=role] .console-opt-title").addClass('console-txt-open');
		} else {
			roleBut.changeStatus(false);
			$("div[checkboxid=role] .console-opt-title").removeClass('console-txt-open');
		}
		if (adrRange.indexOf("team") > -1) {
			teamBut.changeStatus(true);
			$("div[checkboxid=team] .console-opt-title").addClass('console-txt-open');
		} else {
			teamBut.changeStatus(false);
			$("div[checkboxid=team] .console-opt-title").removeClass('console-txt-open');
		}
		if (adrMap) {
			isDisplayMapBut.changeStatus(true);
			$("div[checkboxid=isDisplayMap] .console-opt-title").addClass('console-txt-open');
		} else {
			isDisplayMapBut.changeStatus(false);
			$("div[checkboxid=isDisplayMap] .console-opt-title").removeClass('console-txt-open');
		}
		if (adrSingleUser) {
			singleUserBut.changeStatus(true);
			$("div[checkboxid=singleUser] .console-opt-title").addClass('console-txt-open');
		} else {
			singleUserBut.changeStatus(false);
			$("div[checkboxid=singleUser] .console-opt-title").removeClass('console-txt-open');
		}
		if (!adrReadonly) {
			readonlyWriteBut.changeStatus(true);
			$("div[checkboxid=readonlyWrite] .console-opt-title").addClass('console-txt-open');
		} else {
			readonlyWriteBut.changeStatus(false);
			$("div[checkboxid=readonlyWrite] .console-opt-title").removeClass('console-txt-open');
		}
		$("#rootDetpId").val(filter.addressSetting.rootDetpId);
		var layerFrom = filter.addressSetting.layerFrom;
		$("#layerFrom").val(layerFrom == '' ? 0 : layerFrom);
		var layerTo = filter.addressSetting.layerTo;
		$("#layerTo").val(layerTo == '' ? 0 : layerTo);
		$("#filterClass").val(filter.addressSetting.filterClass);
		var sourceDataClass = filter.addressSetting.sourceDataClass;
		if (typeof (sourceDataClass) == 'undefined') {
			sourceDataClass = "";
			showDefaultAddressDiv();
		} else if (sourceDataClass != "") {
			showDataSourceDiv();
		} else {
			showDefaultAddressDiv();
		}
		$("#sourceDataClass").val(sourceDataClass);
		var rootDetpId = filter.addressSetting.rootDetpId;
		if (rootDetpId.indexOf("@") == -1) {
			rootDetpId = rootDetpId.split("|").join(' ');
		}
		setTimeout(function () {
			addressAtFx.setVal(
				$("#parent_address"),
				{value: rootDetpId}
			)
		}, 1)
	}
}

var kmsswitchBtn;

function showDefaultAddressDiv() {
	$("#addrDefaultRdo").check("option", "checked", true);
	$("#addrDefaultSetting").show();
	$("#dataSourceSetting").hide();
}

function showDataSourceDiv() {
	$("#addrDataSourceRdo").check("option", "checked", true);
	$("#addrDefaultSetting").hide();
	$("#dataSourceSetting").show();
}

function initSwitchButtons() {
	//传阅
	initSwitchButtonsSimple("isCCTask", isCCTask, function () {
		if ($("#isCCTask").prop("checked") == true) {
			$("#ccTask-console-menu-div").show();
			$("#taskCCDownSelectBtnsPanel").show();
		} else {
			$("#ccTask-console-menu-div").hide();
			$("#taskCCDownSelectBtnsPanel").hide();
		}
		checkAddressSetting();
	});
	//转办
	initSwitchButtonsSimple("isDelegateTask", isDelegateTask, function () {
		if ($("#isDelegateTask").prop("checked") == true) {
			$("#delegateTask-console-menu-div").show();
		} else {
			$("#delegateTask-console-menu-div").hide();
		}
		checkAddressSetting();
	});
	//允许自由跳转
	initSwitchButtonsSimple("isDynamicJump", isDynamicJump, function () {
		if ($("#isDynamicJump").prop("checked") == true) {
			$("#dynamicJumpInputSpan").show();
		} else {
			$("#dynamicJumpInputSpan").hide();
			$("#isBatchCompleteBtn").removeClass('console-no-left-radius');
		}
	});
	if (!isDynamicJump) {
		$("#isBatchCompleteBtn").removeClass('console-no-left-radius');
	}
	//特事特办
	initSwitchButtonsSimple("isSupplyUnusualTransfer", isSupplyUnusualTransfer, function () {
	});
	//打印
	initSwitchButtonsSimple("isPrintForm", isPrintForm, function () {
		if ($("#isPrintForm").prop("checked") == true) {
			$("#isPrintForm-console-menu").parent().show();
			$("#isPrintForm-console-menu").show();
		} else {
			$("#isPrintForm-console-menu").hide();
		}
	});
	//显示审核菜单
	initSwitchButtonsSimple("isSupplyComment", isSupplyComment, function () {
		if ($("#isSupplyComment").prop("checked") == true) {
			$(".commentsOptions").show();
			if (templateCommArr.length > 0) {
				$('#temModel').show();
			}
			$(".commentsNull").hide();
			$(".commentsAll").show();
			$("#commenetOp-console-menu").children().show();
			$("#commenetOp-console-menu").show();
			$("#auditMenuListTable").show();
			if (isCommentsLibCkbox == true) {
				$("#commentsLibTr").show();
			}
		} else {
			$(".commentsOptions").hide();
			$('#temModel').hide();
			$(".commentsNull").show();
			$(".commentsAll").hide();
			$("#commenetOp-console-menu").children().hide();
			$("#auditMenuListTable,#commentsLibTr").hide();
		}
	});
	initSwitchButtonsSimple("isCommentsLib", isCommentsLib, function () {
		if ($("#isCommentsLib").prop("checked") == true) {
			$("#isCommentsLib-console-menu").show();
		} else {
			$("#isCommentsLib-console-menu").hide();
		}
	});
	//通知
	initSwitchButtonsSimple("isStartNotifyTmp", false, function () {
		if ($("#isStartNotifyTmp").prop("checked") == true) {
			$("#start_notifyTpl").show();
			$("#startNotifyTmpNull").hide();
			$("#start_notifyMailPanel").show();
		} else {
			$("#start_notifyTpl").hide();
			$("#startNotifyTmpNull").show();
			$("#start_notifyMailPanel").hide();
		}
	});
	var emailNotifyType = $("#emailNotifyType").val();
	if (emailNotifyType == 2) {
		isStartNotifyTmpSwBtn.changeStatus(true);
		if (window.tplloginBtnSwBtn) {
			tplloginBtnSwBtn.changeStatus(true);
		}
	} else if (emailNotifyType == 3) {
		isStartNotifyTmpSwBtn.changeStatus(true);
		if (window.tplloginBtnSwBtn) {
			tplloginBtnSwBtn.changeStatus(false);
		}
	}
	if ($("#isStartNotifyTmp").prop("checked") == true) {
		$("#start_notifyTpl").show();
		$("#startNotifyTmpNull").hide();
		$("#start_notifyMailPanel").show();
	} else {
		$("#start_notifyTpl").hide();
		$("#startNotifyTmpNull").show();
		$("#start_notifyMailPanel").hide();
	}
	//任务完成期限
	var timeDurationBtnFlag = false;
	if ($("#durationDays").val() != '0' || $("#durationHours").val() != '0' || $("#durationMinutes").val() != '0' || $("#durationSeconds").val() != '0' || $("#durationMilliseconds").val() != '0') {
		timeDurationBtnFlag = true;
	}
	initSwitchButtonsSimple("timeDurationBtn", timeDurationBtnFlag, function () {
		if ($("#timeDurationBtn").prop("checked") == true) {
			$("#timeDuration-console-menu ,#tdcDatePanel").show();
		} else {
			//关闭时清空数据
			jQuery('#durationDays').val(0);
			jQuery('#durationHours').val(0);
			jQuery('#durationMinutes').val(0);
			jQuery('#durationSeconds').val(0);
			jQuery('#durationMilliseconds').val(0).trigger('change');
			$("#timeDuration-console-menu #tdcDatePanel").hide();
		}
	});
	if (timeDurationBtnFlag) {
		$("#timeDuration-console-menu ,#tdcDatePanel").show();
	}
	var wariningTimeDurationBtnFlag = false;
	if ($("#durationWarningDays").val() != '0' || $("#durationWarningHours").val() != '0' || $("#durationWarningMinutes").val() != '0' || $("#durationWarningSeconds").val() != '0' || $("#durationWarningMilliseconds").val() != '0') {
		wariningTimeDurationBtnFlag = true;
	}
	initSwitchButtonsSimple("wariningTimeDurationBtn", wariningTimeDurationBtnFlag, function () {
		if ($("#wariningTimeDurationBtn").prop("checked") == true) {
			$("#wariningTimeDuration-console-menu,#warnTdcDatePanel").show();
		} else {
			jQuery('#durationWarningDays').val("0");
			jQuery('#durationWarningHours').val("0");
			jQuery('#durationWarningMinutes').val("0");
			jQuery('#durationWarningSeconds').val("0");
			jQuery('#durationWarningMilliseconds').val("0").trigger("change");
			$("#wariningTimeDuration-console-menu,#warnTdcDatePanel").hide();
		}
	});
	if (wariningTimeDurationBtnFlag) {
		$("#wariningTimeDuration-console-menu,#warnTdcDatePanel").show();
	}
	//表单归档
	var kmsop = getConsolePropertiesListSWStyle(function () {
		if (isKMSAppActive) {
			if ($("#kmsBtn").prop("checked") == true) {
				$("#formToKMSOptionOptionBtn").val("attachment").trigger("change");
				$(".kms_op,#kmsBtn-console-menu").show();
				$("#kmsUnabled,#kmsNode").hide();
				$("#kmsBtnPanel").css("text-align", "unset");
				$(".kms_item").css("border-bottom", "1px solid #e9e9e9");
				$("#formToKMSOptionOptionBtn").find(".console-menu-btn-txt").text("表单附件");
				$("#formToKMSOptionOptionBtn").find(".console-menu-btn-txt").attr("id", "attachment");
				$("#formToKMSOptionOption").val('attachment');
			} else {
				// $("#formToKMSOptionOptionBtn").find(".console-menu-btn-txt").text("不入库");
				$("#formToKMSOptionOption").val('none');
				// $("#formToKMSOptionOptionBtn").find(".console-menu-btn-txt").attr("id", "none");
				$(".kms_op,#kmsBtn-console-menu").hide();
				$("#kmsBtnPanel").css("text-align", "center");
				$(".kms_item").css("border-bottom", "0px");
				$("#kmsNode").show();
			}
		} else {
			kmsswitchBtn.changeStatus(false);
		}
	});
	if (!isKMSAppActive) {
		kmsop.disabled = true;
	}
	var openkms = false;
	if (isKMSAppActive && formToKMSOptionOption != 'none') {
		openkms = true;
	}
	kmsswitchBtn = $("#kmsBtn").switchButton(kmsop);
	kmsswitchBtn.changeStatus(openkms);
	//地址簿
	initAddrForm();
	//阅办  会签  加签 协同 补签
	var selVal = jQuery("#dynamicBehaviorType").val();
	for (var i = 0; i < 5; i++) {
		var checkVal = jQuery("#dynamicBehaviorType" + i).val();
		// 总开关和选项同时开启时候有效
		var itemChecked = selVal.indexOf(" " + checkVal) > -1 && isDynamicTask;
		if (i == 2) {
			initSwitchButtonsSimple(("dynamicBehaviorType" + i), itemChecked, function (a) {
				if ($("#dynamicBehaviorType2").prop("checked") == true) {
					$("#dynamicBehaviorType2-console-menu-div").show();
				} else {
					$("#dynamicBehaviorType2-console-menu-div").hide();
				}
				if ($("input[name^=dynamicBehaviorType]:checked").length > 0) {
					$("#isDynamicTask").check("option", "checked", true);
				}
				checkAddressSetting();
			});
		} else if (i == 3) {
			initSwitchButtonsSimple(("dynamicBehaviorType" + i), itemChecked, function (a) {
				if ($("#dynamicBehaviorType3").prop("checked") == true) {
					$("#dynamicBehaviorType3-console-menu-div").show();
				} else {
					$("#dynamicBehaviorType3-console-menu-div").hide();
				}
				if ($("input[name^=dynamicBehaviorType]:checked").length > 0) {
					$("#isDynamicTask").check("option", "checked", true);
				}
				checkAddressSetting();
			});
		} else if (i == 4) {
			//补签
			var op = getConsolePropertiesListSWStyle(function () {
				if ($("#dynamicBehaviorType4").prop("checked") == true) {
					$("#dynamicBehaviorType4-console-menu-div").show();
				} else {
					$("#dynamicBehaviorType4-console-menu-div").hide();
				}
				if ($("input[name^=dynamicBehaviorType]:checked").length > 0) {
					$("#isDynamicTask").check("option", "checked", true);
				}
				checkAddressSetting();
			});
			reissueBut = $("#dynamicBehaviorType" + i).switchButton(op);
			if (itemChecked) {
				reissueBut.changeStatus(true);
				$("#dynamicBehaviorType4-console-menu-div").show();
			} else {
				reissueBut.changeStatus(false);
				$("#dynamicBehaviorType4-console-menu-div").hide();
			}
			//判断串并签是否开启
			var sequential = $("#sequential").val();
			if (sequential == "-1") {
				$("#dynamicBehaviorType4Panel").hide();
			} else {
				$("#dynamicBehaviorType4Panel").show();
			}
		} else {
			initSwitchButtonsSimple(("dynamicBehaviorType" + i), itemChecked, function (a) {
				if ($("input[name^=dynamicBehaviorType]:checked").length > 0) {
					$("#isDynamicTask").check("option", "checked", true);
				}
			});
		}
	}
	if (selVal.length > 0) {
		$("#isDynamicTask").check("option", "checked", true);
	}
	//初始化显示
	//审核菜单
	$("#commentPosition").val(commentPostionVal);
	$("#opinionOption").val(opinionOptionVal);
	if ($("#dynamicBehaviorType2").prop("checked") == true) {
		$("#dynamicBehaviorType2-console-menu-div").show();
	}
	if ($("#dynamicBehaviorType3").prop("checked") == true) {
		$("#dynamicBehaviorType3-console-menu-div").show();
	}
	if ($("#dynamicBehaviorType4").prop("checked") == true) {
		$("#dynamicBehaviorType4-console-menu-div").show();
	}
	if (isCCTask == true) {
		$("#ccTask-console-menu-div").show();
		$("#taskCCDownSelectBtnsPanel").show();
	} else {
		$("#taskCCDownSelectBtnsPanel").hide();
	}
	if (isDelegateTask) {
		$("#delegateTask-console-menu-div").show();
		checkAddressSetting();
	}
	$("#transaction-console-menu").show();
	if (isDynamicJump == true) {
		$("#dynamicJumpInputSpan").show();
	} else {
		$("#dynamicJumpInputSpan").hide();
	}
	if (isPrintForm == true) {
		$("#isPrintForm-console-menu").parent().show();
		$("#isPrintForm-console-menu").show();
	} else {
		$("#isPrintForm-console-menu").parent().hide();
	}
	if (isSupplyComment) {
		$(".commentsOptions").show();
		if (templateCommArr.length > 0) {
			$('#temModel').show();
		}
		$(".commentsNull").hide();
		$(".commentsAll").show();
		$("#commenetOp-console-menu").children().show();
		$("#commenetOp-console-menu").show();
		$("#auditMenuListTable").show();
		if (isCommentsLibCkbox == true) {
			$("#commentsLibTr").show();
			if (isCommentsLib) {
				$("#isCommentsLib-console-menu").show();
			}
		}
	} else {
		$(".commentsOptions").hide();
		$('#temModel').hide();
		$(".commentsNull").show();
		$(".commentsAll").hide();
		$("#commenetOp-console-menu").children().hide();
		$("#auditMenuListTable").hide();
	}
}

function initSwitchButtonsSimple(id, isChecked, changeEvt) {
	changeEvt = changeEvt == null ? function () {
	} : changeEvt;
	var op = getConsolePropertiesListSWStyle(changeEvt);
	if (id == 'kmsBtn' && !isKMSAppActive) {
		op.disabled = true;
	}
	var switchBtn = $("#" + id).switchButton(op);
	if (switchBtn) {
		switchBtn.changeStatus(isChecked);
	}
}

// 地址簿高级选项
function showAddrSetting(obj) {
	$("#addrSetting").popbox({
		target: obj,
		width: 650,
		height: 220
	});
}

// 初始化地址配置
function initAddrForm() {
	var op = getConsolePropertiesListSWStyle(function () {
	});
	departmentBut = $("#department").switchButton(op);
	roleBut = $("#role").switchButton(op);
	positionBut = $("#position").switchButton(op);
	teamBut = $("#team").switchButton(op);
	isDisplayMapBut = $("#isDisplayMap").switchButton(op);
	singleUserBut = $("#singleUser").switchButton(op);
	readonlyWriteBut = $("#readonlyWrite").switchButton(op);
}

// 保存地址选项
function saveAddrConfig(srcId) {
	var addressSetting = {};
	var rootDetpId = '';
	var dd = $("#rootDetpId").val();
	if (dd.indexOf("@") > -1) {
		rootDetpId = $("#rootDetpId").val();
	} else {
		rootDetpId = dd.split(' ').join("|");
	}
	addressSetting.rootDetpId = rootDetpId;
	// 根部门ID
	var layerFrom = $("#layerFrom").val();
	if (layerFrom == '0') {
		layerFrom = '';
	}
	addressSetting.layerFrom = layerFrom;
	// 部门层级 开始ID
	var layerTo = $("#layerTo").val();
	addressSetting.layerTo = layerTo == '0' ? "" : layerTo;
	// 部门层级 结束ID
	addressSetting.isDisplayMap = $("input[name='isDisplayMap']").prop("checked");
	// 是否显示本公司兼任
	// addressSetting.isDisplayOtherMap = $("input[name='isDisplayOtherMap']").prop("checked");
	// 是否显示兼任其他公司
	// range:org/role/team（组合形式）
	var department = $("input[name='department']:checked").val();
	var role = $("input[name='role']:checked").val();
	var position = $("input[name='position']:checked").val();
	var team = $("input[name='team']:checked").val();
	var range = "";
	if (department != undefined) {
		range = department + "|";
	}
	if (position != undefined) {
		range = range + position + "|";
	}
	if (role != undefined) {
		range = range + role + "|";
	}
	if (team != undefined) {
		range = range + team + "|";
	}
	if (range.endWith("|")) {
		range = range.substring(0, range.length - 1);
	}
	addressSetting.range = range;
	// 过滤事件
	addressSetting.filterClass = $("#filterClass").val();
	//数据源过滤事件
	addressSetting.sourceDataClass = $("#sourceDataClass").val();
	if (typeof (srcId) != "undefined" && srcId == "dyType4Address") {
		addressSetting.singleUser = $("input[name='singleUser']").prop("checked");
	}
	$("#addrDataSourceClass").val(""); //清空数据源切换隐藏值
	var opt = {filter: {}};
	var setFilter = {filter: {}};
	var adrConfig = $("#addressConfig").attr("value");
	if (adrConfig != "" && typeof (adrConfig) != "undefined") {
		opt = awsui.decode(BASE64.decoder(adrConfig));
	} else {
		defaultPubAdrSetting(opt.filter);
	}
	if (typeof (opt.forRange) == "undefined") {
		opt.forRange = "";
	}
	if (typeof (opt.filter.addressSetting) != "undefined") {
		opt.filter.addressSetting.sourceDataClass = "";
	}
	// 只读
	setFilter.filter.readonly = !$("#readonlyWrite").prop("checked");
	setFilter.filter.addressSetting = addressSetting;
	if (srcId != "" && typeof (srcId) != "undefined") {
		if (srcId == "dyType0Address") {//传阅
			opt.ccAdrSetting = setFilter;
		} else if (srcId == "dyType1Address") {//转办
			opt.delAdrSetting = setFilter;
		} else if (srcId == "dyType2Address") {//加签
			opt.signAdrSetting = setFilter;
		} else if (srcId == "dyType3Address") {//协同
			opt.teamAdrSetting = setFilter;
		} else if (srcId == "dyType4Address") {//补签
			opt.reissueAdrSetting = setFilter;
		}
	}
	$("#addressConfig").attr("value", BASE64.encoder(awsui.encode(opt)));
}

function defaultPubAdrSetting(filter) {
	addressSetting = {};
	addressSetting.range = "department|position|role|team";
	filter.addressSetting = addressSetting;
	filter.readonly = false;
	filter.addressSetting.isDisplayMap = false;
	filter.addressSetting.filterClass = "";
	filter.addressSetting.layerFrom = "";
	filter.addressSetting.layerTo = "";
	filter.addressSetting.rootDetpId = "";
	filter.addressSetting.sourceDataClass = "";
	filter.forRange = "adr_cc|adr_del|adr_sign|adr_team";
}

function hiddenTab() {
	var type = jQuery("#type").val();
	if (type == "display:none;") {
		var tabs = jQuery("li[name=toolbartab]");
		var toolbarId = jQuery("#li3").attr("toolbarId");
		jQuery("#li3").removeClass("tab-normal").addClass("tab-active").siblings().removeClass("tab-active").addClass("tab-normal");
		jQuery("#li3").attr({
			"active": "true"
		});
		jQuery(".toolbar-items-container").hide();
		jQuery("#" + toolbarId).show();
		jQuery("#toolbar-area").show();
	}
}

function initSelect(id) {
	$("#" + id + " .awsui-selects").each(function (i) {
		if ($(this).data('render') == null) {
			$(this).removeClass('awsui-selects').addClass('awsui-select').customSelect().data('render', true);
		}
	});
}

function $dom(arg) {
	return document.getElementById(arg) ? document.getElementById(arg) : document.getElementsByName(arg)[0];
}

// 事件
function validateRT(formId) {
	if (window.isDingDingDaRuntime) {
		openUpgradeService("Java事件", true);
		return;
	}
	var isExistEvent = false;
	var form = document.getElementById(formId);
	var className = jQuery('#className').val();
	if (className == '') {
		$.simpleAlert("[Java" + 类名 + "]" + 不允许为空, "info", 2000);
		return;
	}
	if (!checkValue(className, "[Java" + 类名 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符)) {
		return false;
	}
	// var reg = new RegExp('^[a-zA-Z_$][a-zA-Z0-9_$.]*$');
	// if(!reg.test(className)){
	// $.simpleAlert("java类名不符合java规范", "info", 2000);
	// return false;
	// }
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
	form.cmd.value = 'CONSOLE_M_PROCESS_USERTASK_RUNTIMECLASS_VALIDATE';
	jQuery.ajax({
		type: "POST",
		url: "./w?sid=" + form.sid.value + '&cmd=' + form.cmd.value,
		data: jQuery('#' + formId + '').serializeArray(),
		success: function (msg) {
			eventAutoInjectionExtendParams();
			form.reset();
			$("#rtType").trigger("change");
			$('#rtListTable').append(msg);
			isShowNoViewContent();
			//鼠标经过显示事件触发器的刷新删除按钮
			showEventButtons();
		}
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

function isShowNoViewContent() {
	//判断是否显示无内容提示
	var trCount = $("#rtListTable").find("tr").length;
	if (trCount > 1) {
		$(".noViewContent").hide();
	} else {
		$(".noViewContent").show();
	}
}

// 是否显示人工审核菜单表格
function isShowOrNoAuditMenu() {
	var isSelected = jQuery("#isSupplyComment").prop("checked");
	var auditMenuListTable = jQuery("#auditMenuListTableDiv");
	if (isSelected) {
		auditMenuListTable.show();
		if (isCommentsLibCkbox == true) {
			$("#commentsLibTr").show();
		}
	} else {
		auditMenuListTable.hide();
		$("#commentsLibTr").hide();
	}
}

function removeRTClass(obj) {
	var options = {
		title: 提示,
		content: 确认要卸载这个类吗 + "?",
		mode: true,
		onConfirm: function () {
			jQuery(obj).parent().parent().parent().parent().remove();
			deleteParamsByRTClass(obj);
			isShowNoViewContent();
		}
	};
	$.confirm(options);
}

function $v(id) {
	return document.getElementById(id).value;
}

function initAtCommand() {
	var sid = frmMain.sid.value;
	$('#departmentIdsAt-department').atFormula({
		sid: sid
	});
	$('#roleIdsAt-role').atFormula({
		sid: sid
	});
	jQuery('#unit_1').atFormula({
		sid: sid
	});
	jQuery('#rootInputFrom_1').atFormula({
		sid: sid
	});
	jQuery('#rDeptFP').atFormula({
		sid: sid
	});
	jQuery('#stepUser').atFormula({
		sid: sid
	});
	initTargetFeld("messageUser");
	// jQuery('#taskTitle').atFormula({
	// 	sid: sid
	// });
	// 时限
	$('#mailTo').atFormula({
		sid: sid
	});
	initTargetFeld("taskTarget");
	var contextData = {};
	contextData.data = [];
	contextData.appId = parent.$("#appId").val();
	contextData.processDefId = parent.$("#processDefId").val();
	var option = {
		sid: sid,
		inDialog: true,
		defaultValue: $("#commentsCycleCoverRule").val(),
		contextData: contextData,
		targetWindow: parent,
		id: "commentsCycleCoverRule"
	}
	$("#commentsCycleCoverRule").awsFormula(option);
	var bizRuleOption = option;
	bizRuleOption.id = "bizRule";
	bizRuleOption.defaultValue = $("#bizRule").val();
	$("#bizRule").awsFormula(bizRuleOption);
	$("#bizRule").next().addClass("formula_css2");
	var excuteSqlOption = option;
	excuteSqlOption.id = "excuteSql";
	excuteSqlOption.defaultValue = $("#excuteSql").val();
	$("#excuteSql").awsFormula(excuteSqlOption);
	$("#excuteSql").next().addClass("formula_css2");
	var costOption = option;
	costOption.id = "cost";
	costOption.defaultValue = $("#cost").val();
	$("#cost").awsFormula(costOption);
	$("#cost").next().addClass("formula_css2");
	var bizTimeOption = option;
	bizTimeOption.id = "bizTime";
	bizTimeOption.defaultValue = $("#bizTime").val();
	$("#bizTime").awsFormula(bizTimeOption);
	$("#bizTime").next().addClass("formula_css2");
	var serviceParamsOption = option;
	serviceParamsOption.id = "serviceParams-service";
	serviceParamsOption.defaultValue = $("#serviceParams-service").val();
	$("#serviceParams-service").awsFormula(serviceParamsOption);
	var taskIdpublicOption = option;
	taskIdpublicOption.id = "taskId-public";
	taskIdpublicOption.defaultValue = $("#taskId-public").val();
	$("#taskId-public").awsFormula(taskIdpublicOption);
	var teamIdsAtTeamOption = option;
	teamIdsAtTeamOption.id = "teamIdsAt-team";
	teamIdsAtTeamOption.defaultValue = $("#teamIdsAt-team").val();
	$("#teamIdsAt-team").awsFormula(teamIdsAtTeamOption);
	var companyIdsAtOption = option;
	companyIdsAtOption.id = "companyIdsAt-company";
	companyIdsAtOption.defaultValue = $("#companyIdsAt-company").val();
	$("#companyIdsAt-company").awsFormula(companyIdsAtOption);
	var fromatuserOption = option;
	fromatuserOption.id = "fromatuser";
	if ($("#fromatuser").length > 0) {
		fromatuserOption.defaultValue = $("#fromatuser").val();
		$("#fromatuser").awsFormula(fromatuserOption);
		$("#fromatuser").next().addClass("formula_css3");
	}
	var fromAtRoleOption = option;
	fromAtRoleOption.id = "fromAtRole";
	if ($("#fromAtRole").length > 0) {
		fromAtRoleOption.defaultValue = $("#fromAtRole").val();
		$("#fromAtRole").awsFormula(fromAtRoleOption);
		$("#fromAtRole").next().addClass("formula_css3");
	}
	var claimRoleDiv_atOption = option;
	claimRoleDiv_atOption.id = "claimRoleDiv_at";
	if ($("#claimRoleDiv_at").length > 0) {
		claimRoleDiv_atOption.defaultValue = $("#claimRoleDiv_at").val();
		$("#claimRoleDiv_at").awsFormula(claimRoleDiv_atOption);
		$("#claimRoleDiv_at").next().addClass("formula_css4");
		$("#claimRoleDiv_at").next().hide();
		$("#claimRoleDiv_at").next().find(".rightDiv")[0].style.setProperty("right", "1px", "important");
		$("#claimRoleDiv_at").next().find(".CodeMirror-scroll").css("width", "95%");
	}
	var fromAtTeamOption = option;
	fromAtTeamOption.id = "fromAtTeam";
	if ($("#fromAtTeam").length > 0) {
		fromAtTeamOption.defaultValue = $("#fromAtTeam").val();
		$("#fromAtTeam").awsFormula(fromAtTeamOption);
		$("#fromAtTeam").next().addClass("formula_css3");
	}
	var formToKMSCardNameOption = option;
	formToKMSCardNameOption.id = "formToKMSCardName";
	if ($("#formToKMSCardName").length > 0) {
		formToKMSCardNameOption.defaultValue = $("#formToKMSCardName").val();
		$("#formToKMSCardName").awsFormula(formToKMSCardNameOption);
		$("#formToKMSCardName").next().addClass("formula_css2");
	}
	var KMSOptionOption = option;
	KMSOptionOption.id = "formToKMSOptionCardCreateUser";
	if ($("#formToKMSOptionCardCreateUser").length > 0) {
		KMSOptionOption.defaultValue = $("#formToKMSOptionCardCreateUser").val();
		$("#formToKMSOptionCardCreateUser").awsFormula(KMSOptionOption);
		$("#formToKMSOptionCardCreateUser").next().addClass("formula_css2");
	}
	var taskTitleOption = option;
	taskTitleOption.id = "taskTitle";
	taskTitleOption.defaultValue = $("#taskTitle").val();
	$("#taskTitle").awsFormula(taskTitleOption);
	$("#taskTitle").next().addClass("formula_css2");
	var compensateSQLOption = option;
	compensateSQLOption.height = 76;
	compensateSQLOption.id = "compensateSQL";
	compensateSQLOption.defaultValue = $("#compensateSQL").val();
	$("#compensateSQL").awsFormula(compensateSQLOption);
	$('#customRuleVal').atFormula({
		sid: sid
	});
	$('#notifyMessageTpl').atFormula({
		sid: sid
	});
}

var roleTarget;
var roleTargetId;

function openRoles(name, id, isMultiple) {
	if (isMultiple == null) {
		isMultiple = false;
	}
	roleTarget = name;
	roleTargetId = id;
	if (($("#" + id).val() != "" || $("#" + name).val() != "") && $("#selectRoleDialog .button.red").length == 0) {
		$("#selectRoleDialog .button.blue").after("<button class='button red' onclick='clearValue(this);return false;'>" + 清除 + "</button>");
	}
	var url = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_ROLES_SELECT&isMultiple=' + isMultiple + '&filter=&mark=&groupName=&newTime=' + new Date().toLocaleString());
	openDialog('selectRoleIframe', 'selectRoleDialog', 500, 300, 设置角色岗位, url);
	parent.disableAll();
}

function openDialog(iframeId, dialogId, width, height, title, url, unFixed) {
	var h;
	if (!unFixed) {
		if (window.screen.availHeight < 900) {
			h = $(window).height() - 140;
		} else {
			h = $(window).height();
			h = h > height ? height : h;
		}
	} else {
		h = height;
	}
	if (document.getElementById(dialogId).style.display != 'none') {
		jQuery("#" + dialogId).dialog("close");
	}
	jQuery('#' + iframeId).attr('src', url);
	jQuery('#' + dialogId).attr('title', title);
	jQuery('#' + dialogId + "Content").css({
		width: width,
		height: h
	});
	jQuery("#" + dialogId).dialog();
}

function selectRole(objName, objId) {
	var selectRoleIframe = $("#selectRoleIframe")[0].contentWindow;
	var isClose = selectRoleIframe.setMultipleValues();
	if (isClose) {
		jQuery("#selectRoleDialog").dialog("close");
	} else {
		$.simpleAlert("请选择一个角色/岗位", "info");
	}
}

function clearValue(obj) {
	$("#" + roleTargetId).val("");
	$("#" + roleTarget).val("");
	$("#selectRoleIframe")[0].contentWindow.$("#roleTree input:checked").prop("checked", false);
	$(obj).remove();
	nodeHelper.refreshNode(roleTargetId);
}

function openDepartment(name, id) {
	ars.height = 260;
	ars.width = 500;
	ars.openDepartment(name, id);
}

function openVDept(name, id) {
	ars.height = 260;
	ars.width = 500;
	ars.openVDept(name, id);
}

function displayEl(id, show) {
	$dom(id).style.display = show ? "" : "none";
}

function clickDiy() {
	displayEl("menu101_1", $("#diy_1").prop("checked") && $("#menu101").get(0).style.display != "none");
}

// 加签
function displayAddParticipantsTypeDiv() {
	if (jQuery('#isDynamicTask').attr("checked")) {
		document.getElementById('AddParticipantsTypeDiv').style.display = '';
		var selVal = jQuery("#dynamicBehaviorType").val();
		for (var i = 0; i < 5; i++) {
			var checkVal = jQuery("#dynamicBehaviorType" + i).val();
			var itemChecked = selVal.indexOf(" " + checkVal) > -1;
			jQuery("#dynamicBehaviorType" + i).check("option", "checked", itemChecked);
		}
	} else {
		document.getElementById('AddParticipantsTypeDiv').style.display = 'none';
		setDynamicBehaviorTypeVal();
	}
}

function setDynamicBehaviorTypeVal() {
	var val = "";
	for (var i = 0; i < 5; i++) {
		if ($("#dynamicBehaviorType" + i).prop("checked")) {
			val += " " + jQuery("#dynamicBehaviorType" + i).val();
		}
	}
	jQuery("#dynamicBehaviorType").val(val);
}

function setKMS() {
	var formToKMSOption = {
		dimensionIdJsonArray: formToKMSOptionDimensionIdJA,
		option: $('#formToKMSOptionOption').val(),
		cardName: $('#formToKMSCardName').val(),
		cardCreateUser: $('#formToKMSOptionCardCreateUser').val()
	};
	$('#formToKMSOption').val(JSON.stringify(formToKMSOption));
}

// 改变审核菜单状态
function changeAuditStatus(obj) {
	if ($("#isSupplyComment").prop("checked")) {
		jQuery("div[name='audit']").show();
	} else {
		jQuery("div[name='audit']").hide();
	}
	return true;
}

// 改变邮件模版状态
function changeEmail(obj) {
	if (obj != null) {
		if (obj.value == 2 || obj.value == 3) {
			$("#emailTemplateSpan").show();
			//$("#emailTemplateSpanTitle").show();
			$("#start_notifyTpl").show();
		} else {
			$("#emailTemplateSpan").hide();
			$("#start_notifyTpl").hide();
			//$("#emailTemplateSpanTitle").hide();
		}
		isEnableEmailPreview();
	}
	return true;
}

// 显示邮件模版预览
function isEnableEmailPreview() {
	if ($("#emailNotifyTemplate").val() == "") {
		$("#emailNotifyTemplateIcon").css("color", "#cacaca");
		$("#emailNotifyTemplateIcon").off("click").attr("onClick", null);
	} else {
		$("#emailNotifyTemplateIcon").css("color", "#333");
		$("#emailNotifyTemplateIcon").off("click").on("click", function () {
			overviewEmailTempleteUserTask();
		});
	}
}

// 显示邮件模版预览
function overviewEmailTempleteUserTask(form) {
	previewMailTemplate($("#emailNotifyTemplate option:selected").text(), unescape($("#emailNotifyTemplate option:selected").attr("templateContent")));
}

function previewMailTemplate(templateName, mailContent) {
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
}

function checkRange(objType, obj, isCheck) {
	if (isNaN(obj.value)) {
		$.simpleAlert(不是数值类型, "info", 2000);
		obj.focus();
		obj.style.border = "dashed #FF3300 1px";
		return false;
	}
	if (objType == 'Days') {
		if (Number(obj.value) > 999 || Number(obj.value) < 0) {
			$.simpleAlert(天数必须999之间的数值, "info", 2000);
			obj.focus();
			obj.style.border = "dashed #FF3300 1px";
			return false;
		}
	} else if (objType == 'Hours') {
		if (Number(obj.value) > 24 || Number(obj.value) < 0) {
			$.simpleAlert(小时必须为24之间的数值, "info", 2000);
			obj.focus();
			obj.style.border = "dashed #FF3300 1px";
			return false;
		}
	} else if (objType == 'Minutes') {
		if (Number(obj.value) > 60 || Number(obj.value) < 0) {
			$.simpleAlert(分钟必须为60之间的数值, "info", 2000);
			obj.focus();
			obj.style.border = "dashed #FF3300 1px";
			return false;
		}
	} else if (objType == 'Seconds') {
		if (Number(obj.value) > 60 || Number(obj.value) < 0) {
			$.simpleAlert(秒必须为60之间的数值, "info", 2000
			)
			;
			obj.focus();
			obj.style.border = "dashed #FF3300 1px";
			return false;
		}
	} else if (objType == 'Milliseconds') {
		if (Number(obj.value) > 1000 || Number(obj.value) < 0) {
			$.simpleAlert(毫秒必须为1000之间的数值, "info", 2000
			)
			;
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
	// Complex Value!
	var durationDays = $dom('durationDays').value;
	var durationHours = $dom('durationHours').value;
	var durationMinutes = $dom('durationMinutes').value;
	var durationSeconds = $dom('durationSeconds').value;
	var durationMilliseconds = $dom('durationMilliseconds').value;
	var durationWarningDays = $dom('durationWarningDays').value;
	var durationWarningHours = $dom('durationWarningHours').value;
	var durationWarningMinutes = $dom('durationWarningMinutes').value;
	var durationWarningSeconds = $dom('durationWarningSeconds').value;
	var durationWarningMilliseconds = $dom('durationWarningMilliseconds').value;
	var WORKDAY = parseInt(jQuery('#WORKDAY').val());
	var duration = ((parseInt(durationDays) * WORKDAY) + parseInt(durationHours)) * 3600000 + parseInt(durationMinutes) * 60000 + parseInt(durationSeconds) * 1000 + parseInt(durationMilliseconds);
	var durationWarning = ((parseInt(durationWarningDays) * WORKDAY) + parseInt(durationWarningHours)) * 3600000 + parseInt(durationWarningMinutes) * 60000 + parseInt(durationWarningSeconds) * 1000 + parseInt(durationWarningMilliseconds);
	$dom('timeDuration').value = duration;
	$dom('wariningTimeDuration').value = durationWarning;
	$dom('timeDurationText').value = durationDays + "Days," + durationHours + "Hours," + durationMinutes + "Minutes," + durationSeconds + "Seconds," + durationMilliseconds + "Milliseconds";
	$dom('wariningTimeDurationText').value = durationWarningDays + "Days," + durationWarningHours + "Hours," + durationWarningMinutes + "Minutes," + durationWarningSeconds + "Seconds," + durationWarningMilliseconds + "Milliseconds";
}

// 设置参与者中所需的所有值
function setRouteTxtValue() {
	var routeTxt = $('#routeTypetemp option:selected').text();
	var stepTogetherUser = $('#stepTogetherUser').val();
	if (typeof (stepTogetherUser) != "undefined") {
		stepTogetherUser = stepTogetherUser.replace(/(['])/g, '&#39;');
	}
	if ($('#stepTogetherUser').length == 0) {
		try {
			stepTogetherUser = JSON.parse($("#potentialOwnerModel").val())["name"]
			if (stepTogetherUser != "" && stepTogetherUser != null) {
				$("#stepTogetherUserCheck").prop("checked", true);
			}
		} catch (e) {
		}
	}
	var humanPerformerId = $("#humanPerformerId").val();
	var potentialOwnerId = $("#potentialOwnerId").val();
	if (/["]/.test(stepTogetherUser)) {
		$.simpleAlert("[" + 可选参与者 + "]" + 不允许包含英文双引号, "info", 2500);
		return false;
	}
	var formalExpression = "";
	if ($("#routeTypetemp").val() == "com.actionsoft.bpms.commons.performer.impl.user.FixUsers") {
		formalExpression = $("#uids-user").val();
	}
	var humanPerformer = {
		id: humanPerformerId,
		name: routeTxt,
		resourceAssignmentExpressionModel: {
			formalExpression: formalExpression // stepUser 存的是固定参与者值
		}
	};
	if (!$("#stepTogetherUserCheck").prop("checked")) {
		stepTogetherUser = "";
	}
	var potentialOwnerModel = {
		id: potentialOwnerId,
		name: stepTogetherUser
	};
	humanPerformer = JSON.stringify(humanPerformer);
	potentialOwnerModel = JSON.stringify(potentialOwnerModel);
	$("#humanPerformer").val(humanPerformer);
	// 参与者
	$("#potentialOwnerModel").val(potentialOwnerModel);
	// 生成json
	var routeJson = saveJson();
	if (routeJson == null || routeJson == false) {
		return false;
	}
	$("#routeTxt").val(routeJson);
}

function setTaskName() {
	var userTaskName = jQuery("#name").val();
	setShapeText(userTaskName);
}

function showOrHideDynamicJumpNumsHtml() {
	var newData = [];
	var dynamicJumpValName = '';
	for (var i = 0; i < dynamicJumpIUserTaskIdsData.length; i++) {
		var d = dynamicJumpIUserTaskIdsData[i];
		if (d.id == elementId) {
			continue;//过滤掉自己
		}
		newData.push(d);
		if (dynamicJumpValName == '' && dynamicJumpVal.indexOf(d.id) > -1) {
			dynamicJumpValName = d.name;
		}
	}
	var dynamicJumpValOp = [];
	if (dynamicJumpVal.length > 0) {
		dynamicJumpValOp = dynamicJumpVal.split(",");
	}
	var wh = window.innerHeight / 2;
	var len = newData.length;
	var hhh = 'auto';
	if (len > 6) {
		var hh = (len / 3 + (len % 3 > 0 ? 1 : 0)) * 30 + 30;
		if (hh < wh) {
			hhh = hh;
		} else {
			hhh = wh;
		}
	}
	var popb = {
		title: "仅限后续节点为人工任务时有效",
		selectAllBtn: true,
		width: 450,
		dataList: newData
	};
	if (hhh != 'auto') {
		popb.height = hhh;
	}
	$('#transaction-console-menu').downSelect([ // 每行对应的按钮列表
		{
			btnId: "dynamicJumpInputSpan", //按钮对应的id
			id: dynamicJumpValOp,
			name: "可自由跳转至",
			type: 'checkbox',
			active: true,
			popbox: popb,
			callback: function (btnId, checkboxIdArr) {
				var nameArr = [];
				var ids = [];
				$.each(this.popbox.dataList, function (i, el) {
					$.each(checkboxIdArr, function (j, item) {
						var id = item.replace(btnId + "_", "");
						if (id == el.id && !ids.contains(id)) {
							nameArr.push(el.name);
							ids.push(id);
						}
					});
				});
				if (nameArr.length > 0) {
					var text = "可自由跳转至：" + nameArr[0] + "(" + nameArr.length + ")";
					$('#' + btnId).find('.console-menu-btn-txt').text(text);
				} else {
					$('#' + btnId).find('.console-menu-btn-txt').text("可自由跳转至");
				}
				$("#dynamicJumpInput").val(ids.join(",")).trigger("change");
			}
		}, {
			btnId: "isBatchCompleteBtn",
			type: "radio",
			id: isBatchComplete ? "canBatch" : "notBatch",
			name: isBatchComplete ? "允许批量办理任务" : "禁用批量办理任务",
			active: true,
			popbox: {
				width: 150,
				dataList: [ //点击按钮展示的数据
					{
						id: "canBatch",
						name: '允许批量办理任务',
					},
					{
						id: "notBatch",
						name: '禁用批量办理任务',
					}]
			},
			callback: function (btnId, item) { //回调函数
				if (item.attr("id") == "canBatch") {
					$("#isBatchComplete").check("option", "checked", true);
				} else {
					$("#isBatchComplete").check("option", "checked", false);
				}
				$('#' + btnId).find('.console-menu-btn-txt').text(item.find('.title').text());
			}
		}
	]);
	if (dynamicJumpValOp.length > 0) {
		var text = "可自由跳转至：" + dynamicJumpValName + "(" + dynamicJumpValOp.length + ")";
		$('#dynamicJumpInputSpan').find('.console-menu-btn-txt').text(text);
	}
	if (jQuery("#isDynamicJump").attr("checked")) {
		jQuery("#jumpRange,#jumpRangeInputSpan").show();
	}
}

function changePrint() {
	var checked = jQuery("#isPrintForm").is(":checked");
	var printFormMaxTimesLabel = jQuery("#printFormMaxTimesLabel");
	var printFormMaxTimes = jQuery("#printFormMaxTimes");
	if (checked) {
		// printFormMaxTimesLabel.show();
		// printFormMaxTimes.show();
		// jQuery("#printConfigLabel").show();
		// jQuery("#printConfigSpan").show();
		// jQuery(".printConfig").show();
		$("div[name=printConfig]").show();
	} else {
		// printFormMaxTimesLabel.hide();
		// printFormMaxTimes.hide();
		// jQuery("#printConfigLabel").hide();
		// jQuery("#printConfigSpan").hide();
		// jQuery(".printConfig").hide();
		$("div[name=printConfig]").hide();
	}
}

function initPrintConfig() {
	$("#printFormMaxTimesTemp").keyup(function () {
		var val = $("#printFormMaxTimesTemp").val();
		var reg = new RegExp("^[0-9]*$");
		if (!reg.test(val)) {
			$("#printFormMaxTimesTemp").val(0);
		}
	});
	$("input[name='printFormMaxTimesRadio']").on("ifClicked", function () {
		if ($(this).val() == "0") {
			$("#printFormMaxTimesTemp").attr("disabled", true);
			$("#printFormMaxTimesTemp").numberbox({
				width: 40,
				disabled: true,
				size: "small"
			});
			$("#printFormMaxTimes").val("-1");
			$("#printFormMaxTimesTemp").val("0");
		} else {
			$("#printFormMaxTimesTemp").removeAttr("disabled");
			$("#printFormMaxTimesTemp").val(0);
			$("#printFormMaxTimesTemp").numberbox({
				width: 40,
				size: "small"
			});
		}
	});
	//打印
	var printSizeInitName = "不限次数";
	if (printFormMaxTimes != "-1") {
		printSizeInitName = "打印" + printFormMaxTimes + "次";
		$("#printFormMaxTimesTemp").numberbox({
			width: 40,
			size: "small",
			defaultValue: printFormMaxTimes
		});
		$("#printFormMaxTimesRadiox2").check("option", "checked", true);
	} else {
		$("#printFormMaxTimesRadiox1").check("option", "checked", true);
		$("#printFormMaxTimesTemp").numberbox({
			width: 40,
			disabled: true,
			size: "small",
			defaultValue: '0'
		});
	}
	var controlData = [];
	var printSizeId = "nomorlW", printSizeName = "默认页面宽度", printFormId = "";
	if ($("#printConfig").val() == "{}") {
	} else {
		var json = awsui.decode($("#printConfig").val());
		if (json.printTemplateFormDefId != undefined) {
			$('#printConfigSel').val(json.printTemplateFormDefId);
			var displayVal = decodeURI(printFormName);
			if (displayVal == "无") {
				displayVal = "不指定";
			}
			$('#printConfigSel').attr("displayVal", displayVal);
			printFormId = json.printTemplateFormDefId;
		}
		if (json.printCommentControl) {
			$("#printCommentControl").val(json.printCommentControl);
			controlData = json.printCommentControl.split("|");
		}
		if (json.printPageSize != undefined) {
			if (json.printPageSize != "") {
				printSizeId = "A4W";
				printSizeName = "A4纸宽度";
			}
			$("#printPageSize").val(json.printPageSize);
		}
	}
	var opt = {
		width: 329,
		data: controlData,
		placeholder: "填写要打印的审核菜单名称，留空打印全部。按回车键确认",
		query: function (query) {
			var data = {
				results: []
			};
			data.results.push({id: query.term, text: query.term});
			query.callback(data);
		},
		multiple: true
	};
	var printCommentControlSel = $("#printCommentControlSel").select2(opt);
	$("#printCommentControlSel").val(controlData).trigger('change');
	var printConfigSelSpanShowName = decodeURIComponent(printFormName);
	if (printConfigSelSpanShowName == "无" || printConfigSelSpanShowName == "") {
		printConfigSelSpanShowName = "不指定";
	}
	$('#isPrintForm-console-menu').downSelect([ // 每行对应的按钮列表
		{
			btnId: 'printConfigSelSpan',
			type: 'radio',
			id: printFormId,
			name: printConfigSelSpanShowName,
			active: true,
			popbox: {
				width: 200,
				dataList: printFormObj
			},
			callback: function (btnId, item, data) {
				$('#printConfigSel').val(data.id);
				$('#printConfigSel').attr("displayVal", (data.id == "" ? "无" : data.name));
				$('#' + btnId).find('.console-menu-btn-txt').text(item.find('.title').text());
				//如果是表单打印模板 隐藏掉页面宽度和审批意见控制
				if (data.type == "form") {
					$("#printPageSizeSpan").css("display", "inline-block");
					$("#printCommentControlSpan").css("display", "inline-block");
				} else if (data.type == "formprint") {
					$("#printPageSizeSpan").css("display", "none");
					$("#printCommentControlSpan").css("display", "none");
				} else {
					$("#printPageSizeSpan").css("display", "inline-block");
					$("#printCommentControlSpan").css("display", "inline-block");
				}
			}
		},
		{
			btnId: 'printPageSizeSpan',
			id: printSizeId,
			name: printSizeName,
			type: 'radio',
			active: true,
			width: 120,
			popbox: {
				width: 120,
				dataList: [ //点击按钮展示的数据
					{
						id: "nomorlW",
						name: "默认页面宽度",
					},
					{
						id: "A4W",
						name: 'A4纸宽度'
					}]
			},
			callback: function (btnId, item, data) {
				$('#' + btnId).find('.console-menu-btn-txt').text(item.find('.title').text());
				var val = "";
				if (item.attr("id") == 'A4W') {
					val = "margin:0;padding:0;width:21cm;min-height:29.7cm;margin:0 auto;";
				}
				$('#printPageSize').val(val);
			}
		},
		{
			btnId: 'printFormMaxTimesSpan',
			domId: "printFormMaxTimesContent",
			name: printSizeInitName,
			active: true,
			width: 80,
			popbox: {
				width: 235
			},
			callback: function (btnId, item) { //回调函数
				if (!item.is(':visible')) {
					var val = $("#printFormMaxTimesTemp").val();
					if ($("input[name=printFormMaxTimesRadio]:checked").val() == '0') {
						val = '';
					}
					if (val == '-1' || val == "") {
						$('#' + btnId).find('.console-menu-btn-txt').text("不限次数");
						$("#printFormMaxTimesRadiox1").check("option", "checked", true);
						$("#printFormMaxTimes").val(-1);
					} else {
						$('#' + btnId).find('.console-menu-btn-txt').text("打印" + val + "次");
						$("#printFormMaxTimesRadiox2").check("option", "checked", true);
						$("#printFormMaxTimes").val(val);
					}
				}
			}
		},
		{
			btnId: 'printCommentControlSpan',
			domId: "printCommentControlContent",
			name: "审批记录控制",
			active: true,
			popbox: {
				width: 329,
			},
			callback: function (btnId, item) { //回调函数
				if (!item.is(':visible')) {
					$("#printCommentControlContent .select2-search__field").click();
					var vv = $("#printCommentControlSel").val();
					if (vv == null) {
						vv = [];
					}
					$("#printCommentControl").val(vv.join("|"));
				}
			}
		}
	]);
	//处理默认
	// $("#isPrintForm-console-menu").css("width", "460px");
	$("#printFormMaxTimesSpan").css("display", "inline-block");
	var json = awsui.decode($("#printConfig").val());
	for (var i = 0; i < printFormObj.length; i++) {
		var info = printFormObj[i];
		if (info.id == json.printTemplateFormDefId) {
			var type = info.type;
			if (type == "form") {
				$("#printPageSizeSpan").css("display", "inline-block");
				$("#printCommentControlSpan").css("display", "inline-block");
			} else if (type == "formprint") {
				$("#printPageSizeSpan").css("display", "none");
				$("#printCommentControlSpan").css("display", "none");
			}
		}
	}
	$("#printConfigSelSpan span").css({
		maxWidth: '130px',
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: 'nowrap'
	});
}

// 指定打印模板
function setPrintConfig() {
	var jsonStr = {};
	var optionVal = $("#printConfigSel").val();
	var optionName = $('#printConfigSel').attr("displayVal");
	jsonStr.printTemplateFormDefId = optionVal;
	jsonStr.optionName = (optionName == undefined ? "" : optionName);
	jsonStr.printCommentControl = $("#printCommentControl").val();
	jsonStr.printPageSize = $("#printPageSize").val();
	$("#printConfig").val(awsui.encode(jsonStr));
}

String.prototype.replaceAll = function (reallyDo, replaceWith, ignoreCase) {
	if (!RegExp.prototype.isPrototypeOf(reallyDo)) {
		return this.replace(new RegExp(reallyDo, (ignoreCase ? "gi" : "g")), replaceWith);
	} else {
		return this.replace(reallyDo, replaceWith);
	}
};

/**
 * 获取select的值
 *
 * @param {}
 *            radioID
 * @return {}
 */
function getValueFromSelect(selectID) {
	var select = $dom(selectID);
	for (i = 0; i < select.options.length; i++) {
		if (select.options[i].selected) {
			return select.options[i].value;
		}
	}
}

/**
 * 获取checkbox的值
 *
 * @param {}
 *            radioID
 * @return {}
 */
function getValueFromCheckbox(checkboxID) {
	return $dom(checkboxID).checked ? '1' : '0';
}

function getRemoveButton() {
	var html = "";
	html += "<a href='#' onclick=\"removeSelect(this);return false;\"><i class=\"awsui-iconfont\" style='color:red'>&#58918;</i></a>";
	return html;
}

function removeSelect(name) {
	var options = {
		title: 提示,
		content: 确定要删除吗,
		model: true,
		onConfirm: function () {
			jQuery(name).parent().parent().remove();
		}
	};
	$.confirm(options);
}

// 知识库-选择维度
function formToKMSDimensionClick() {
	$('#formToKMSDimensionDialog iframe').attr('src', encodeURI("./w?sid=" + $('#sid').val() + '&cmd=com.actionsoft.apps.kms_usertask_html&formToKMSOptionDimensionIdJA=' + JSON.stringify(formToKMSOptionDimensionIdJA)));
	$("#formToKMSDimensionDialog").dialog({
		title: 设置知识目录,
		width: ($(window).width() * 0.7),
		height: ($(window).height() * 0.7),
		buttons: [{
			text: 确定,
			cls: "blue",
			handler: function () {
				var checkedNodes = $('#formToKMSDimensionDialog iframe')[0].contentWindow.usertaskDimensionTree.getCheckedNodes();
				var checkedDimensionIdArray = [];
				var checkedDimensionIdName = '';
				for (var i = 0; i < checkedNodes.length; i++) {
					checkedDimensionIdArray[i] = checkedNodes[i].id;
					checkedDimensionIdName += checkedNodes[i].name + " ";
				}
				formToKMSOptionDimensionIdJA = JSON.parse(JSON.stringify(checkedDimensionIdArray));
				if (checkedDimensionIdName.length > 0) {
					checkedDimensionIdName = checkedDimensionIdName.substring(0, checkedDimensionIdName.length - 1);
				}
				$("#formToKMSDimension span").html(checkedDimensionIdName);
				$("#formToKMSDimensionDialog").dialog('close');
				if (checkedNodes.length == 0) {
					$("#formToKMSDimension span").html('选择知识目录');
				}
				parent.enableAll();
			}
		}, {
			text: 取消,
			handler: function () {
				$("#formToKMSDimensionDialog").dialog('close');
				parent.enableAll();
			}
		}]
	});
	parent.disableAll();
}

var initTargetFeld = function (id) {
	var options = {
		callback: null,
		filter: {
			addressType: "user",//地址簿类型
			isAdvMode: true,//是否启用高级模式
			addressSetting: {
				range: "department|position|role|team",//department:部门,role:角色,team:团队
				choiceType: "multiple",//single:单选; multiple:多选
				leafType: "user",//叶子节点类型,user:用户;dept:部门
			},
			sourceField: "UID",
			targetField: id
		},
		separator: " ", //逗号 空格……分隔符
	};
	var dom = $("#" + id);
	dom.atFormula({
		sid: $("#sid").val()
	});
	dom.css({
		"border-right": 0,
		"width": "calc(100% - 24px)",
		"border-top-right-radius": 0,
		"border-bottom-right-radius": 0,
		"padding-right": "0px",
		"color": "rgb(0, 136, 0)"
	});
	dom.parent().append("<input type=\"text \"  id='" + id + "Btn'   class=\"awsui-input\"/>");
	id = id + "Btn";
	$("#" + id).address(options);
	var obj = $("#awsui-address-" + id);
	obj.find(".awsui-iconfont.awsui-address-btn");
	obj.find("#awsui-placeholder-" + id).remove();
	obj.css({
		"border-left": "0px",
		"display": "inline-block",
		"width": "18px",
		"margin-left": "-5px",
		"border-top-left-radius": 0,
		"border-bottom-left-radius": 0,
		"border-color": "#e9e9e9"
	});
}
var routePublic = {
	initAll: function () {
		//初始化赋值相关属性，兼容旧存储机制
		this.initParams();
		//$("#ignoreOptionVal").customSelect(routeExt["ignoreOptionVal"]); ignoreOptionVal暂时就一个值
		$(".selectRange_table").find("input[id^=rangeId_]").each(function () {
			window[$(this).attr("id") + "_Codemirror"].refresh();
		});
		if ($("#ClaimRole-custommenu i.spe").hasClass("active")) {
			$("#claimRoleDiv_at").next().show();
		}
		if(window["claimRoleDiv_at_Codemirror"]){
		window["claimRoleDiv_at_Codemirror"].refresh();
		}
		this.initRouteParams();
		//this.initRouteSkip();
	},
	initParams: function () {
		$("#isHistoryRoute").prop("checked", routeExt["isHistoryRoute"]);
		$("#includeSelf").prop("checked", routeExt["includeSelf"]);
		$("#multiSelect").prop("checked", routeExt["multiSelect"] == null || routeExt["multiSelect"]);
		$("#multiSelectDisabledCheckBox").prop("checked", routeExt["multiSelectDisabledCheckBox"]);
	},
	initRouteSkip: function () {
		var defaultCheckeds = [], edits = [];
		this.initIfSkip(defaultCheckeds);
		$("#routeTxtSkipParams").consolePropertiesList({
			edits: edits,
			defaultCheckeds: defaultCheckeds,
			callback: function (item) { //返回元素
				var $skipIfCheck = item.find("#skip_ifCheck");
				if ($skipIfCheck.length > 0) {
					if (!$skipIfCheck.prop("checked")) {
						$("#skip_if-console-menuDiv").hide();
					} else {
						$("#skip_if-console-menuDiv").show();
					}
				}
			}
		});
	},
	routeSameCheckAll: function () {
		$("#if_route_same_td").find("input[name=route_same]").each(function () {
			$(this).check("option", "checked", !$(this).prop("checked"));
		});
	},
	userSameCheckAll: function () {
		$("#if_users_same_td").find("input[name=users_same]").each(function () {
			$(this).check("option", "checked", !$(this).prop("checked"));
		});
	},
	initIfSkip: function (defaultCheckeds) {
		var isCheck = false;
		//判断ignoreOptions有效性
		if (routeExt["ignoreOptions"] != null && routeExt["ignoreOptions"] != "") {
			var ids = routeExt["ignoreOptions"].split(",");
			var newIds = [];
			for (var i = 0, size = ids.length; i < size; i++) {
				var ignoreOption = ids[i];
				newIds.push(ignoreOption);
				var nodeId = ignoreOption.indexOf("r@") > -1 ? ignoreOption.substring(2, ignoreOption.length) : ignoreOption;
				var isValid = true;
				var node = parent.Model.getShapeById(nodeId);
				if (node == undefined && ignoreOption.length >= 36) {
					isValid = false;
				}
				if (!isValid) {
					newIds.splice(newIds.indexOf(ignoreOption), 1);
				}
			}
			routeExt["ignoreOptions"] = newIds.join(",");
		}
		/*路过选项相关*/
		var uhtml = [];
		for (var i = 0; i < dynamicJumpIUserTaskIdsData.length; i++) {
			var d = dynamicJumpIUserTaskIdsData[i];
			var checked = ("," + routeExt["ignoreOptions"]).indexOf("," + d.id) > -1 ? "checked" : "";
			if (checked != "") {
				isCheck = true;
			}
			uhtml.push("<div class=\"if_item\">");
			uhtml.push("<input name=\"users_same\"  params  id=\"users_same_", i, "\" value=\"", d.id, "\" type=\"checkbox\" ", checked, " class=\"awsui-checkbox\"/>");
			uhtml.push("<label class=\"awsui-checkbox-label\" for=\"users_same_", i, "\"  title=\"", d.name, "\">", d.name, "</label>");
			uhtml.push("</div>");
		}
		if (uhtml.length == 0) {
			$("#routePublicuserSameTr1,#routePublicuserSameTr2").hide();
			$("#routePublicuserSameTr1").prev().find("td").css("padding-bottom", "0");
		}
		$("#if_users_same_td").append(uhtml.join(""));
		$("#if_users_same_td").find("input[name=users_same]").check();
		var rhtml = [];
		for (var i = 0; i < ignoreDataUserTaskIds.length; i++) {
			var d = ignoreDataUserTaskIds[i];
			var checked = (routeExt["ignoreOptions"] && routeExt["ignoreOptions"].indexOf("r@" + d.id) > -1) ? "checked" : "";
			if (checked != "") {
				isCheck = true;
			}
			rhtml.push("<div class=\"if_item\">");
			rhtml.push("<input name=\"route_same\" params  id=\"route_same", i, "\" value=\"r@", d.id, "\" type=\"checkbox\"", checked, " class=\"awsui-checkbox\"/>");
			rhtml.push("<label class=\"awsui-checkbox-label\" for=\"route_same", i, "\"  title=\"", d.name, "\">", d.name, "</label>");
			rhtml.push("</div>");
		}
		if (rhtml.length == 0) {
			$("#routePublicrouteSameTr1,#routePublicrouteSameTr2").hide();
			$("#routePublicrouteSameTr1").prev().find("td").css("padding-bottom", "0");
		}
		$("#if_route_same_td").append(rhtml.join(""));
		$("#if_route_same_td").find("input[name=route_same]").check();
		if (routeExt["ignoreOptions"] && routeExt["ignoreOptions"].indexOf("samePrevTaskUser") > -1) {
			isCheck = true;
			$("#if_samePrevTaskUser").check("option", "checked", true);
		}
		if (routeExt["ignoreOptions"] && routeExt["ignoreOptions"].indexOf("sameNextTaskRouteParticipant") > -1) {
			isCheck = true;
			$("#if_sameNextTaskRouteParticipant").check("option", "checked", true);
		}
		if (routeExt["ignoreOptions"] && routeExt["ignoreOptions"].indexOf("notFindUser") > -1) {
			isCheck = true;
			$("#if_notFindUser").check("option", "checked", true);
		}
		if (routeExt["ignoreOptions"] && routeExt["ignoreOptions"].indexOf("customRule") > -1 && routeExt["customRuleVal"] != "" && routeExt["customRuleVal"] != null) {
			$("#if_customRuleText").val(routeExt["customRuleVal"]);
			$("#if_customRuleText").show();
			isCheck = true;
			$("#if_customRule").check("option", "checked", true);
		}
		$("#if_customRule").on("ifChanged", function () {
			if ($(this).prop("checked")) {
				$("#if_customRuleText").show();
			} else {
				$("#if_customRuleText").hide();
			}
		});
		var contentMaxH = function () {
			var maxH = $("#toolbar-area").height() - 130;
			return maxH > 400 ? 400 : maxH;
		}
		$("#if_skinContent").css({"max-height": contentMaxH()});
		$('#skip_if-console-menuDiv').downSelect([
			{
				btnId: "skip_if_btn",
				name: $("#if_skinContent input[type=checkbox]:checked").length == 0 ? "未配置" : "跳过的条件",
				suffix: "<i class=\"awsui-iconfont \" style='left: auto;font-size: 13px;position: absolute;top: 1px;' onclick='return showIgnoreOptionHelp(event);'>&#58933;</i>",
				active: true,
				width: 200, //设置btnId按钮的宽度
				domId: "if_skinContent",
				callback: function (btnId, item) { //回调函数
					if (!$("#if_skinContent").is(':visible')) {
						var size = $("#if_skinContent input[type=checkbox]:checked").length;
						var text = "跳过的条件(" + size + ")";
						if (size > 0) {
							$('#' + btnId).find('.console-menu-btn-txt').text(text);
						} else {
							$('#' + btnId).find('.console-menu-btn-txt').text("未配置");
						}
					}
					var menuContentDom = $("#if_skinContent").parent().parent().parent();
					var sl = $("#skip_if_btn").offset().left;
					var dsiw = menuContentDom.width();
					var sibw = $("#skip_if_btn").width();
					menuContentDom.css({
						"left": sl - (dsiw - sibw) - 12,
						"height": "auto !important",
						"max-height": contentMaxH()
					});
				}
			}
		]);
		if (routeExt["ignoreOptions"] == "") {
			$("#skip_if-console-menuDiv").hide();
		}
		if (isCheck) {
			defaultCheckeds.push({id: "skip_ifCheck"});
			$("#skip_if-console-menuDiv").show();
		}
	},
	initRouteParams: function () {
		var defaultCheckeds = [], edits = [], that = this;
		this.initStepTogetherUser(defaultCheckeds);
		this.initSequentials(defaultCheckeds);
		if (routeExt.isSupportMap || routeExt.isSupportMap == null) {
			defaultCheckeds.push({id: "isSupportMap-public"});
		}
		$("#transferRestrictionType").val($("#transferRestrictionType1").val());
		if ($("#transferRestrictionType1").val() == "1") {
			$("#taskOpenTypeBtn").show().addClass("console-menu-btn-active");
			defaultCheckeds.push({id: "transferRestrictionTypeCheck"});
		}
		if (routeExt.multiSelect) {
			$("#multiSelectDisabledCheckBoxDiv").prev().css("border-bottom", "1px solid #e9e9e9");
			$("#multiSelectDisabledCheckBoxDiv").show();
		} else {
			$("#multiSelectDisabledCheckBoxDiv").prev().css("border-bottom", "none");
			$("#multiSelectDisabledCheckBoxDiv").hide();
		}
		if ($("#isHistoryRoute").prop("checked")) {
			defaultCheckeds.push({id: "isHistoryRoute"});
		}
		if ($("#includeSelf").prop("checked")) {
			defaultCheckeds.push({id: "includeSelf"});
		}
		if ($("#multiSelectDisabledCheckBox").prop("checked")) {
			defaultCheckeds.push({id: "multiSelectDisabledCheckBox"});
		}
		if ($("#multiSelect").prop("checked")) {
			defaultCheckeds.push({id: "multiSelect"});
		}
		$("#routeTxtParams").consolePropertiesList({
			edits: edits,
			defaultCheckeds: defaultCheckeds,
			callback: function (item, a, b) { //返回元素
				var $multiSelect = item.find("#multiSelect");
				var $stepTogetherUser = item.find("#stepTogetherUserCheck");
				var $transferRestrictionTypeCheck = item.find("#transferRestrictionTypeCheck");
				var $sequentialsCheck = item.find("#sequentialsCheck");
				var $userOrderPolicyCheck = item.find("#userOrderPolicyCheck");
				if ($userOrderPolicyCheck.length > 0) {
					if ($userOrderPolicyCheck.prop("checked")) {
						$("#userOrderPolicyBtn-console-menuDiv").show();
					} else {
						$("#userOrderPolicyBtn-console-menuDiv").hide();
					}
				}
				if ($sequentialsCheck.length > 0) {
					if ($sequentialsCheck.prop("checked")) {
						$("#sequentials-console-menuDiv").show();
						var seq = $("div[data-id=sequentialsBtn]").find("li.console-active").attr("id");
						$("#sequential").val(seq == null ? 0 : seq.replace("sequentialsBtn_", ""));
						that.sequentialsChange(seq == null ? 0 : seq.replace("sequentialsBtn_", ""));
						//串并签控制补签按钮
						$("#dynamicBehaviorType4Panel").show();
						reissueBut.changeStatus(false);
						$("#dynamicBehaviorType4-console-menu-div").hide();
						$("div[checkboxid=dynamicBehaviorType4] .console-opt-title").removeClass('console-txt-open');
						var addUser = $("#addUser").prop("checked");
						//添加人员地址簿选项
						if (addUser) {
							$("#addmoveAdrBut").show();
						} else {
							$("#addmoveAdrBut").hide();
						}
					} else {
						$("#sequentials-console-menuDiv").hide();
						$("#sequential").val(-1);
						that.sequentialsChange(-1);
						//串并签控制补签按钮
						reissueBut.changeStatus(false);
						$("#dynamicBehaviorType4-console-menu-div").hide();
						$("div[checkboxid=dynamicBehaviorType4] .console-opt-title").removeClass('console-txt-open');
						$("#dynamicBehaviorType4Panel").hide();
						//添加人员地址簿选项
						$("#addmoveAdrBut").hide();
					}
				}
				if ($transferRestrictionTypeCheck.length > 0) {
					if ($transferRestrictionTypeCheck.prop("checked")) {
						$("#taskOpenTypeBtn").show()
					} else {
						$("#taskOpenTypeBtn").hide()
					}
				}
				if ($stepTogetherUser.length > 0) {
					if ($stepTogetherUser.prop("checked")) {
						$("#stepTogetherUserDiv").show();
					} else {
						$("#stepTogetherUserDiv").hide();
					}
				}
				if ($multiSelect.length > 0) {
					if (!$multiSelect.prop("checked")) {
						$("#multiSelectDisabledCheckBoxDiv").prev().css("border-bottom", "none");
						$("#multiSelectDisabledCheckBoxDiv").hide();
					} else {
						$("#multiSelectDisabledCheckBoxDiv").prev().css("border-bottom", "1px solid #e9e9e9");
						$("#multiSelectDisabledCheckBoxDiv").show();
					}
				}
			}
		});
	},
	initStepTogetherUser: function (defaultCheckeds) {
		var stepTogetherUserData = null;
		try {
			stepTogetherUserData = {value: JSON.parse($("#potentialOwnerModel").val())["name"]}
		} catch (e) {
		}
		addressAtFx.init({
			addressSet: {
				inDialog: true,
				filter: {
					isAdvMode: true,
					addressSetting: {
						choiceType: "multiple"
					},
					sourceField: "UID,UID"
				},
				isLiveSearch: false
			},
			target: $("#stepTogetherUserDiv"),
			inputId: "stepTogetherUser",
			sid: $("#sid").val(),
			data: stepTogetherUserData
		});
		$("#stepTogetherUserDiv").click(function (e) {
			e.stopPropagation();
			e.preventDefault();
			return false;
		});
		var stepTogetherUserIsNull = stepTogetherUserData == null || stepTogetherUserData.value == null || stepTogetherUserData.value == "";
		if (stepTogetherUserIsNull) {
			$("#stepTogetherUserDiv").hide()
		}
		if (!stepTogetherUserIsNull) {
			defaultCheckeds.push({id: "stepTogetherUserCheck"});
		}
	},
	setMultiSelect: function (open) {
		try {
			if (open) {
				$("#multiSelectDisabledCheckBoxDiv").removeClass("console-disabled");
				$("#multiSelectDiv").removeClass("console-disabled");
				window.multiSelectSwBtn.enable()
				window.multiSelectDisabledCheckBoxSwBtn.enable()
			} else {
				$("#multiSelectDisabledCheckBoxDiv").addClass("console-disabled");
				$("#multiSelectDiv").addClass("console-disabled");
				window.multiSelectSwBtn.disable()
				window.multiSelectDisabledCheckBoxSwBtn.disable()
			}
		} catch (e) {
		}
	},
	sequentialsChange: function (loopType) {
		if (loopType == -1) {//使用循环或限定1人时隐藏选中/禁选
			this.setMultiSelect(false);
		} else {
			var loopCardinality = $("#loopCardinality").val();
			if (loopCardinality == 1) {
				this.setMultiSelect(false);
			} else {
				this.setMultiSelect(true);
			}
		}
		try {
			parent.BPMNBiz.setUserTaskNoteDataAttributes(elementId, loopType);
			parent.isSave = true;
		} catch (e) {
		}
	},
	initSequentials: function (defaultCheckeds) {
		var that = this;
		var sequential = $("#sequential").val();
		if (sequential == "-1") {
			$("#loopCardinality").val(-1); //非并行串行时，设置-1，保存时再设置成1
			$("#sequentials-console-menuDiv").hide();
		} else {
			defaultCheckeds.push({id: "sequentialsCheck"});
			$("#sequentials-console-menuDiv").show();
		}
		setTimeout(function () {
			that.sequentialsChange(sequential);
		}, 1);
		if (routeExt["userOrderPolicy"] != "none" && routeExt["userOrderPolicy"] != "" && routeExt["userOrderPolicy"] != null) {
			defaultCheckeds.push({id: "userOrderPolicyCheck"});
			$("#userOrderPolicyBtn-console-menuDiv").show();
		} else {
			$("#userOrderPolicyBtn-console-menuDiv").hide();
		}
		var userOrderPolicy = routeExt["userOrderPolicy"] != null && routeExt["userOrderPolicy"] != "" && routeExt["userOrderPolicy"] != "none" ? routeExt["userOrderPolicy"] : "deptPriorityOrder";
		$("#userOrderPolicy").val(userOrderPolicy);//确定后会判定好值。
		var userOrderPolicyKeyLable = {
			none: "不排序",
			deptPriorityOrder: "账户按部门层级排序",
			mgrPriorityOrder: "账户按管理者优先排序",
			deptPriorityOrderDesc: "账户按部门层级倒序"
		}
		var loopCardinality = $("#loopCardinality").val();
		loopCardinality = loopCardinality == "" ? -1 : parseInt(loopCardinality);
		var loopCardinalityList = [{
			id: "userOrderPolicyBtn_-1",
			value: -1,
			name: "不限定人数",
			active: i == loopCardinality
		}]
		for (var i = 1, size_i = 100; i <= size_i; i++) {
			loopCardinalityList.push({
				id: "userOrderPolicyBtn_" + i,
				value: i,
				name: "限定" + i + "人",
				active: i == loopCardinality
			});
		}
		var addUser = $("#addUser").prop("checked");
		var removeUser = $("#removeUser").prop("checked");
		
		function getAddOrRemoveUserTitle(addUser, removeUser) {
			var showTitle = "";
			if (addUser && removeUser) {
				showTitle = "开启添加人员,删除人员";
			} else if (addUser) {
				showTitle = "开启添加人员";
			} else if (removeUser) {
				showTitle = "开启删除人员";
			} else {
				showTitle = "添加/删除人员";
			}
			return showTitle;
		}
		
		$("#addOrRemoveBtn_add").check("option", "checked", addUser);
		$("#addOrRemoveBtnBtn_remove").check("option", "checked", removeUser);
		if (addUser && sequential != -1) {
			$("#addmoveAdrBut").show();
		} else {
			$("#addmoveAdrBut").hide();
		}
		// $("#addOrRemoveBtn_add,#addOrRemoveBtnBtn_remove").on("ifChanged",function(){
		// 	var t = getAddOrRemoveUserTitle($("#addOrRemoveBtn_add").prop("checked"),$("#addOrRemoveBtnBtn_remove").prop("checked"));
		// 	$("#addOrRemoveBtn console-menu-btn-txt").text(t);
		// });
		$("#completionCondition2").on("keyup.num,change.num,blur.num", function () {
			$(this).val(AWSFilterNumber($(this).val()));
		});
		// {
		// 	id: "userOrderPolicyBtn_none",
		// 		value: "none",
		// 	name: userOrderPolicyKeyLable["none"],
		// 	active: userOrderPolicy == "none"
		// },
		$('#userOrderPolicyBtn-console-menuDiv').downSelect([{
			btnId: "userOrderPolicyBtn", //按钮对应的id
			name: userOrderPolicyKeyLable[userOrderPolicy], //按钮对应的值
			type: 'radio',
			active: true,
			popbox: {
				width: 168,
				dataList: [
					{
						id: "userOrderPolicyBtn_deptPriorityOrder",
						value: "deptPriorityOrder",
						name: userOrderPolicyKeyLable["deptPriorityOrder"],
						active: userOrderPolicy == "deptPriorityOrder"
					},
					{
						id: "userOrderPolicyBtn_mgrPriorityOrder",
						value: "mgrPriorityOrder",
						name: userOrderPolicyKeyLable["mgrPriorityOrder"],
						active: userOrderPolicy == "mgrPriorityOrder"
					},
					{
						id: "userOrderPolicyBtn_deptPriorityOrderDesc",
						value: "deptPriorityOrderDesc",
						name: userOrderPolicyKeyLable["deptPriorityOrderDesc"],
						active: userOrderPolicy == "deptPriorityOrderDesc"
					}
				]
			},
			callback: function (btnId, checkboxIdArr, data) {
				$("#userOrderPolicy").val(data.value);
				$('#' + btnId).find('.console-menu-btn-txt').text(data.name);
			}
		}]);
		//-1  0 串签 1 并签
		$('#sequentials-console-menuDiv').downSelect([ // 每行对应的按钮列表
			{
				btnId: "sequentialsBtn", //按钮对应的id
				name: sequential == "1" ? '并签' : "串签", //按钮对应的值
				type: 'radio',
				width: 53,
				active: true,
				popbox: {
					width: 68,
					title: "",//单选时无效
					selectAllBtn: "",//单选时无效f
					dataList: [ //点击按钮给展开的层传渲染数据
						{
							id: "sequentialsBtn_0",  //渲染当前元素的id
							value: 0,
							name: '串签',  //checkbox所显示的内容
							active: sequential != "1"
						},
						{
							id: "sequentialsBtn_1",
							value: 1,
							name: '并签',
							active: sequential == "1"
						}
					]
				},
				callback: function (btnId, checkboxIdArr, data) {
					var seq = data.value;
					$("#sequential").val(seq);
					that.sequentialsChange(seq);
					if (seq == 1) {
						$("#addOrRemoveBtn").addClass("console-radius-bg");
						$("#sequential_async").css("visibility", "visible");
					} else {
						$("#sequential_async").css("visibility", "hidden");
					}
					$('#' + btnId).find('.console-menu-btn-txt').text(data.name);
				}
			}
			, {
				btnId: "loopCardinalityBtn",
				name: loopCardinality == "-1" ? "不限定人数" : "限定" + loopCardinality + "人", //按钮对应的值
				type: 'radio',
				active: true,
				width: 90,
				popbox: {
					width: 118,
					height: 140,
					title: "",//单选时无效
					selectAllBtn: "",//单选时无效f
					dataList: loopCardinalityList
				},
				callback: function (btnId, checkboxIdArr, data) {
					$("#loopCardinality").val(data.value);
					if (parseInt(data.value, 10) == 1) {
						that.setMultiSelect(false);
					} else {
						that.setMultiSelect(true);
					}
					$('#' + btnId).find('.console-menu-btn-txt').text(data.name);
				}
			}
			, {
				name: getAddOrRemoveUserTitle(addUser, removeUser),
				active: true,//addUser || removeUser,
				btnId: "addOrRemoveBtn",
				//width: 100,
				domId: "addOrDelUserContent",
				callback: function (btnId, checkboxIdArr) {
					$("#addUser").prop("checked", $("#addOrRemoveBtn_add").prop("checked"));
					$("#removeUser").prop("checked", $("#addOrRemoveBtnBtn_remove").prop("checked"));
					var add = $("#addOrRemoveBtn_add").prop("checked");
					var remove = $("#addOrRemoveBtnBtn_remove").prop("checked");
					var $btnId = $("#" + btnId);
					if (add) {
						$("#addmoveAdrBut").show();
					} else {
						$("#addmoveAdrBut").hide();
					}
					/*if (add || remove) {
						$btnId.addClass("console-menu-btn-active");
					} else {
						$btnId.removeClass("console-menu-btn-active");
					}*/
					$btnId.find('.console-menu-btn-txt').text(getAddOrRemoveUserTitle(add, remove));
				}
			},
			{
				btnId: "sequential_async",
				name: " 任务完成率",
				active: true,
				width: 100,
				domId: "sequential_asyncContent",
				callback: function (data) {
					$("#isShareOpinion").prop("checked", $("#isShareOpinion2").prop("checked"));
					$("#isClaimTask").prop("checked", $("#isClaimTask2").prop("checked"));
					$("#completionCondition").val($("#completionCondition2").val());
				}
			}
		]);
		$("#isShareOpinion").prop("checked", isShareOpinion);
		$("#isClaimTask").prop("checked", isClaimTask);
		$("#isShareOpinion2").check("option", "checked", isShareOpinion);
		$("#isClaimTask2").check("option", "checked", isClaimTask);
		if (sequential == "1") {
			$("#addOrRemoveBtn").addClass("console-radius-bg")
			$("#sequential_async").css("visibility", "visible");
		} else {
			$("#sequential_async").css("visibility", "hidden");
		}
	}
}
