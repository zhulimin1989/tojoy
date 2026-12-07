/**
 * add by zhangmeng
 * 2014-04-20 UI组件附件组件
 */
var upLoadField = [上传时间 + "|CREATEDATE", 上传人 + "|CREATEUSER"];
var imageType = ["gif", "jpg", "jpeg", "png", "bmp", "tif", "tiff", "jpeg2000", "psd", "svg", "dxf", "wmf", "emf", "eps", "tga", "pcx"];
var defaultpicVal = "gif,jpg,jpeg,png,bmp,tif,tiff,jpeg2000,psd,svg,dxf,wmf,emf,eps,tga,pcx";
var defaultfileVal = "doc,docx,xls,xlsx,ppt,pptx,pdf";
var waterPosition = [
	{value: "lefttop", text: 左上},
	{value: "righttop", text: 右上},
	{value: "leftbottom", text: 左下},
	{value: "rightbottom", text: 右下}
];
var waterFontColor = [
	{value: "white", text: 白色},
	{value: "gray", text: 灰色},
	{value: "black", text: 黑色},
	{value: "red", text: 红色},
	{value: "orange", text: 橙色},
	{value: "yellow", text: 黄色},
	{value: "blue", text: 蓝色}
];
$(document).ready(function () {
	//AT公式
	// $(".awsui-at").atFormula({
	// 	sid: sessionId
	// });

	var contextData = {};
	contextData.data = ["APP"];
    try {
        contextData.appId = parent.parent.$("#appId").val();
    } catch (e) {
        contextData.appId = parent.parent.settingParam.appId;
    }
	var option = {
		sid: sessionId,
		inDialog: true,
		defaultValue: $("#waterMarkFlag").val(),
		contextData: contextData,
		targetWindow: parent.parent,
		id: "waterMarkFlag"
	}
	$("#waterMarkFlag").awsFormula(option);

	$("#uiTypeAlbum").on("ifClicked", function () {
		UIConfig.isSetCascade('album');
		$("#timeLimitTr,#timeWaterFlagTr").show();

	});
	$("#uiTypeList").on("ifClicked", function () {
		UIConfig.isSetCascade('list');
		$("#timeLimitTr,#timeWaterFlagTr").hide();
	});
	$("#anyFile").on("ifClicked", function () {
		UIConfig.isSetCascade('anyFile');
		$("#timeLimitTr,#timeWaterFlagTr").hide();
	});
	$("#camera").on("ifClicked", function () {
		UIConfig.isSetCascade('camera');
		$("#timeLimitTr").hide();
		$("#timeWaterFlagTr").show();
	});
	UIConfig.initConfigJson();
	if(!isActiveWPS){
		$(".fileWatermark,.fileWatermarkFont,.fileWatermarkFontColor").hide();
	}
	parent.$("#DisplayFrame").height(document.body.scrollHeight);
	parent.$("body").width("100%");// IE10下面出现横向滚动条了
});
/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	// 获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson: function () {
		var configJson = this.configJson();
		return configJson;
	},
	// 初始化UI组件设置界面
	initConfigJson: function () {
		// 初始化配置表单
		if (componentSetting.uiType || componentSetting.anyFile) {
			this.initForm();
		} else {
			UIConfig.isSetCascade('anyFile');
			$("#manualSort").on("ifChanged", function () {
				if ($(this).prop("checked")) {
					$(".UnManualSortCls").hide();
				} else {
					$(".UnManualSortCls").show();
				}
			});
		}
	},
	initForm: function () {
		var uiType = componentSetting.uiType;
		if (uiType == undefined && $("input[name='uiType']:checked").length > 0) {
			uiType = $("input[name='uiType']:checked").val();
		}
		var fileCount = componentSetting.fileCount;
		var field = componentSetting.uploadField;
		var fileMaxSize = componentSetting.fileMaxSize;
		var isCompressMarkCheck = componentSetting.isCompressMark;
		if (isCompressMarkCheck) $("#isCompressMark").check("option", "checked", true);
		var ifWaterOriginalDcCheck = componentSetting.ifWaterOriginalDc;
		if (ifWaterOriginalDcCheck) $("#ifWaterOriginalDc").check("option", "checked", true);
		var timeWaterFlag = componentSetting.timeWaterFlag;//时间水印
		if (timeWaterFlag) $("#timeWaterFlag").check("option", "checked", true);
		if (componentSetting.isEncrypt === undefined) {
			componentSetting.isEncrypt = true;
		}
		//2021-03-12WPS预览水印
		var fileWatermark = componentSetting.fileWatermark;
		var fileWatermarkFont = componentSetting.fileWatermarkFont;
		var fileWatermarkFontColor = componentSetting.fileWatermarkFontColor;
		//WPS预览水印At公式
		var txt = document.getElementById('fileWatermark');
		txt.style.height='30px';
		txt.style.overflow = "auto";
		var wcontextData = {};
		var wformulaData = [];
		wformulaData.push("BO_" + parent.parent.boDefId);
		wcontextData.data = wformulaData;
        try {
            wcontextData.appId = parent.parent.$("#appId").val();
        } catch (e) {
            wcontextData.appId = parent.parent.settingParam.appId;
        }
		var woption = {
			sid: sessionId,
			inDialog: true,
			defaultValue: fileWatermark,
			contextData: wcontextData,
			targetWindow: parent.parent,
			id: "fileWatermark"
		}
		$("#fileWatermark").awsFormula(woption);


		this.renderOfficeSwitchButtonInfo(componentSetting);
		$("#isEncrypt").check("option", "checked", componentSetting.isEncrypt);
		//手动排序时  其他排序方式被隐藏
		if (componentSetting.manualSort === undefined) {
			componentSetting.manualSort = false;
		}
		$("#manualSort").check("option", "checked", componentSetting.manualSort);
		if (componentSetting.manualSort) {
			$(".UnManualSortCls").hide();
		} else {
			$(".UnManualSortCls").show();
		}
		$("#manualSort").on("ifChanged", function () {
			if ($(this).prop("checked")) {
				$(".UnManualSortCls").hide();
			} else {
				$(".UnManualSortCls").show();
			}
		});


		$("input[name='uiType'][value=" + uiType + "]").check("option", "checked", true);
		$("input[name='sortField'][value=" + componentSetting.sortField + "]").check("option", "checked", true);
		$("input[name='sortType'][value=" + componentSetting.sortType + "]").check("option", "checked", true);
		$("#fileCount").val(fileCount);
		$("#fileMaxSize").val(fileMaxSize);
		$("#fileClassificationList").val(componentSetting.fileClassificationList);
		$("#fileWatermark").val(fileWatermark);//2021-03-12WPS预览水印
		$("#fileWatermarkFont").val(fileWatermarkFont);//2021-03-12WPS预览水印
		$("#fileWatermarkFontColor").val(fileWatermarkFontColor);//2021-03-12WPS预览水印

		$("#waterMarkFlag").val(componentSetting.waterMarkFlag);
		$("#compressFlag").val(componentSetting.compressFlag);
		$("#waterMarkFontColor").val(componentSetting.waterMarkFontColor);
		$("#waterMarkFontSize").val(componentSetting.waterMarkFontSize);
		$("#waterMarkPosition").val(componentSetting.waterMarkPosition);  //weizhi
		var fields = field.split(",");
		//CREATEDATE|100px|true
		for (var i = 0; i < fields.length; i++) {
			var info = fields[i].split("|");
			$("input[name='" + info[1] + "']").check("option", "checked", eval(info[3]));
			$("input[name='" + info[1] + "_WIDTH']").val(info[2]);
		}
		if (uiType == "album") {
			var albumExt = componentSetting.albumExtList;
			$("#albumExtList").val(albumExt);
			$("#timeLimitTr,#timeWaterFlagTr").show();
			var timeLimit = componentSetting.timeLimit;
			$("#timeLimit").val(timeLimit);
		} else if (uiType == "list") {
			$("#officeExtList").val(componentSetting.uiSetting.officeExtList);
			$("#downFileCheck").check("option", "checked", componentSetting.uiSetting.downFileCheck);
			$("#isOnlineEdit").check("option", "checked", componentSetting.uiSetting.isOnlineEdit);
			$("#isReadOnlyDownloadable").check("option", "checked", componentSetting.uiSetting.isReadOnlyDownloadable);
			$("#isPrint").check("option", "checked", componentSetting.uiSetting.isPrint);
		} else if (uiType == "anyFile") {
			$("#anyFileExtList").val(componentSetting.uiSetting.anyFileExtList);
		} else {
			$("#timeWaterFlagTr").show();
		}
		this.isSetCascade(uiType);
		if (canUseOfficePreviewFlag) {
			//处理预览开关默认显示预览信息
			this.chargePreviewInfo(uiType);
		} else {
			$(".officeExtCls").hide();
		}
		parent.$("#DisplayFrame").height(document.body.scrollHeight);
		if (window["waterMarkFlag_Codemirror"]) {
			initFormulaEditor(componentSetting.waterMarkFlag, window["waterMarkFlag_Codemirror"]);
		}
	},
	isSetCascade: function (val) {
		if (val == "album") {
			$("#albumExt").show();
			$("#albumExt1").hide();
			$("#albumExt2").hide();
			$("#albumExt3").show();
			$("#albumExt3 td:first-child").html(开启压缩水印);
			$("#officeExt").hide();
			$(".officeExtCls").hide();
			$("#officeText").hide();
			$("#sendNextStepTr").hide();
			$(".anyfile").hide();
			$(".fileWatermark").hide();
			$(".fileWatermarkFont").hide();
			$(".fileWatermarkFontColor").hide();
			$("#albumExtList").combobox({
				width: "99.5%",
				height: 23,
				source: imageType,
				multiple: true,
				editable: false,
				listHeight: 100
			});
			$("#waterMarkPosition").combobox({
				width: "99.5%",
				height: 23,
				source: waterPosition,
				multiple: false,
				editable: false,
				selectVal: 'rightbottom',
				listHeight: 100
			});
			$("#waterMarkFontColor").combobox({
				width: "99.5%",
				height: 23,
				source: waterFontColor,
				multiple: false,
				editable: false,
				selectVal: 'white',
				listHeight: 100
			});
			var albumExt = componentSetting.albumExtList;
			if (albumExt) {
				$("#albumExtList").setComboboxVal(albumExt);
			}
			parent.$("#DisplayFrame").height(document.body.scrollHeight + 60);
			$("#albumExt3").off("click").on("click",function (e) {
				var isCheck = $("#isCompressMark").prop('checked');
				if (isCheck) {
					$("#albumExt1").show();
					$("#albumExt2").show();
					$("#albumExt4").show();
					$("#albumExt5").show();
					$("#albumExt6").show();
					$("#albumExt7").check("uncheck");
					$("#albumExt7").check("disable");
				} else {
					$("#albumExt1").hide();
					$("#albumExt2").hide();
					$("#albumExt4").hide();
					$("#albumExt5").hide();
					$("#albumExt6").hide();
					$("#albumExt7").hide();
				}
				parent.$("#DisplayFrame").height(document.body.scrollHeight);
			});
			$("#albumExt3").click();//触发事件
		} else if (val == "list") {
			$("#albumExt").hide();
			$("#albumExt1").hide();
			$("#albumExt2").hide();
			$("#albumExt3").hide();
			$("#albumExt4").hide();
			$("#albumExt5").hide();
			$("#albumExt6").hide();
			$("#officeExt").show();
			$("#sendNextStepTr").show();
			$(".fileWatermark").show();
			$(".fileWatermarkFont").show();
			$(".fileWatermarkFontColor").show();
			$(".anyfile").hide();
			$("#officeText").show();
			$("#officeExtList").combobox({
				width: "99.5%",
				height: 23,
				source: ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'pdf'],
				multiple: true,
				editable: false,
				listHeight: 100
			});
			$("#downFileCheck").check("option", "checked", false);
			if (componentSetting.uiSetting && componentSetting.uiSetting.officeExtList) {
				$("#officeExtList").setComboboxVal(componentSetting.uiSetting.officeExtList);
			}
			parent.$("#DisplayFrame").height(document.body.scrollHeight);
			this.renderOfficeSwitchButtonInfo(componentSetting);
			if (canUseOfficePreviewFlag) {
				$("input[name='canPreviewOfficeFlag']").on("change", function () {
					UIConfig.chargePreviewInfo($("input[name=uiType]:checked").val());
				});
			} else {
				$(".officeExtCls").hide();
			}
			if (canUseOfficePreviewFlag) {
				if ($("#canPreviewOfficeFlag").prop("checked")) {
					//$(".officeExtCls").show();
					$(".officeExtCls").hide();
					// $(".officeExtCls.anyfile").show();
				} else {
					$(".officeExtCls").hide();
					// $(".officeExtCls.anyfile").show();
				}
			} else {
				$(".officeExtCls").hide();
			}
			parent.$("#DisplayFrame").height(document.body.scrollHeight);
		} else if (val == "anyFile") {
			$("#albumExt").hide();
			$("#albumExt1").hide();
			$("#albumExt2").hide();
			$("#albumExt3").hide();
			$("#albumExt4").hide();
			$("#albumExt5").hide();
			$("#albumExt6").hide();
			$("#officeExt").hide();
			$("#officeText").hide();
			$("#sendNextStepTr").show();
			$(".fileWatermark").show();
			$(".fileWatermarkFont").show();
			$(".fileWatermarkFontColor").show();
			$(".anyfile").show();
			$("#downFileCheck").check("option", "checked", false);
			parent.$("#DisplayFrame").height(document.body.scrollHeight);
			if (canUseOfficePreviewFlag) {
				this.renderOfficeSwitchButtonInfo(componentSetting);
				$(".officeExtCls").hide();
				// $(".officeExtCls.anyfile").show();
			} else {
				$(".officeExtCls").hide();
			}
			parent.$("#DisplayFrame").height(document.body.scrollHeight);
		} else if (val == "camera") {
			$("#albumExt").hide();
			$("#albumExt1").hide();
			$("#albumExt2").hide();
			$("#albumExt3").show();
			$("#albumExt4").hide();
			$("#albumExt5").hide();
			$("#albumExt6").hide();
			$("#albumExt7").hide();
			$("#officeExt").hide();
			$(".officeExtCls").hide();
			$("#officeText").hide();
			$("#sendNextStepTr").hide();
			$(".anyfile").hide();
			$(".fileWatermark").hide();
			$(".fileWatermarkFont").hide();
			$(".fileWatermarkFontColor").hide();
			$("#albumExt3 td:first-child").html(开启水印);
			$("#waterMarkPosition").combobox({
				width: "99.5%",
				height: 23,
				source: waterPosition,
				multiple: false,
				editable: false,
				selectVal: 'rightbottom',
				listHeight: 100
			});
			$("#waterMarkFontColor").combobox({
				width: "99.5%",
				height: 23,
				source: waterFontColor,
				multiple: false,
				editable: false,
				selectVal: 'white',
				listHeight: 100
			});
			$("#albumExt3").off("click").on("click",function (e) {
				var isCheck = $("#isCompressMark").prop('checked');
				if (isCheck) {
					$("#albumExt7").check("check");
					$("#albumExt7").check("disable");
					$("#albumExt1").show();
					$("#albumExt4").show();
					$("#albumExt5").show();
					$("#albumExt6").show();
				} else {
					$("#albumExt1").hide();
					$("#albumExt4").hide();
					$("#albumExt5").hide();
					$("#albumExt6").hide();
					$("#albumExt7").hide();
				}
				parent.$("#DisplayFrame").height(document.body.scrollHeight);
			});
			$("#albumExt3").click();//触发事件
		}
	},
	getConfigJson: function () {
		var data = {};
		data.isEncrypt = $("#isEncrypt").prop("checked");
		data.manualSort = $("#manualSort").prop("checked");
		var uiType = $("input[name='uiType']:checked").val();
		data.fileCount = frmMain.fileCount.value;
		data.fileClassificationList = frmMain.fileClassificationList.value;
		if (regexDataHtml(data.fileClassificationList)) {
			data.error = 文件分类 + 不允许包括特殊字符 + " ";
			return awsui.encode(data);
		}
		//2021-03-12WPS预览水印
		data.fileWatermark = frmMain.fileWatermark.value;
		data.fileWatermarkFont = frmMain.fileWatermarkFont.value;
		data.fileWatermarkFontColor = frmMain.fileWatermarkFontColor.value;

		data.sortField = $("input[name='sortField']:checked").val();
		data.sortType = $("input[name='sortType']:checked").val();
		data.compressFlag = frmMain.compressFlag.value;
		data.waterMarkFlag = frmMain.waterMarkFlag.value;
		data.waterMarkPosition = $("#waterMarkPosition").combobox("option", "value");
		data.waterMarkFontColor = $("#waterMarkFontColor").combobox("option", "value");
		data.waterMarkFontSize = 30;
		if ($.trim($('#waterMarkFontSize').val()).length > 0) {
			data.waterMarkFontSize = parseInt($('#waterMarkFontSize').val().replace('px', ''));
			if (!UIUtil.isNum(data.waterMarkFontSize)) {
				data.error = 水印文字大小必须是数字类型;
				return awsui.encode(data);
			}
		}
		if ($.trim(data.fileCount).length > 0 && !UIUtil.isNum(data.fileCount)) {
			data.error = 最大上传个数必须是数字类型;
			return awsui.encode(data);
		}
		data.fileMaxSize = frmMain.fileMaxSize.value;
		if ($.trim(data.fileMaxSize).length > 0 && !UIUtil.isNum(data.fileMaxSize)) {
			data.error = 单个文件大小必须是数字类型;
			return awsui.encode(data);
		}
		// data.createuser_width = frmMain.createuser_width.value;
		// if ($.trim(data.createuser_width).length > 0 && !UIUtil.isNum(data.createuser_width)) {
		// 	data.error = 上传人宽度必须是数字类型;
		// 	return awsui.encode(data);
		// }
		// data.createdate_width = frmMain.createdate_width.value;
		// if ($.trim(data.createdate_width).length > 0 && !UIUtil.isNum(data.createdate_width)) {
		// 	data.error = 上传时间宽度必须是数字类型;
		// 	return awsui.encode(data);
		// }
		// data.filesize_width = frmMain.filesize_width.value;
		// if ($.trim(data.filesize_width).length > 0 && !UIUtil.isNum(data.filesize_width)) {
		// 	data.error = 文件大小宽度必须是数字类型;
		// 	return awsui.encode(data);
		// }
		var uploadField = "";
		var createuser = $("#createuser").prop("checked");
		var createUserWidth = '';//$("#createuser_width").val();
		uploadField = 上传人 + "|CREATEUSER|" + createUserWidth + "|" + createuser + ",";
		var createdate = $("#createdate").prop("checked");
		var createdateWidth = '';// $("#createdate_width").val();
		uploadField = uploadField + 上传时间 + "|CREATEDATE|" + createdateWidth + "|" + createdate + ",";
		var filesize = $("#filesize").prop("checked");
		var filesizeWidth = '';// $("#filesize_width").val();
		uploadField = uploadField + 大小 + "|FILESIZE|" + filesizeWidth + "|" + filesize + ",";
		var authorization = $("#authorization").prop("checked");
		var authorizationWidth = '';// $("#authorization_width").val();
		uploadField = uploadField + 授权 + "|AUTHORIZATION|" + authorizationWidth + "|" + authorization + ",";
		if (uiType == "album") {//相册
			/* 水印压缩预览 */
			var watermark = $("#watermark").prop("checked");
			var watermarkWidth = $("#watermark_width").val();
			uploadField = uploadField + 水印 + "|WATERMARK|" + watermarkWidth + "|" + watermark + ",";
			var compress = $("#compress").prop("checked");
			var compressWidth = $("#compress_width").val();
			uploadField = uploadField + 压缩 + "|COMPRESS|" + compressWidth + "|" + compress + ",";
			var preview = $("#preview").prop("checked");
			var previewWidth = '';// $("#preview_width").val();
			uploadField = uploadField + 预览 + "|PREVIEW|" + previewWidth + "|" + preview;
			var timeLimit = $("#timeLimit").val();
			if ($.trim(timeLimit).length > 0 && !UIUtil.isNum(timeLimit)) {
				data.error = 时长限制必须是数字类型;
				return awsui.encode(data);
			}
			data.timeLimit = timeLimit;
		}
		data.uploadField = uploadField;
		if (uiType == "album") {//相册
			data.uiType = "album";
			var picval = $("#albumExtList").combobox("option", "value");
			if (picval == "") {
				picval = defaultpicVal;
			}
			data.albumExtList = picval;
			data.isCompressMark = $("#isCompressMark").prop("checked");
			data.ifWaterOriginalDc = $("#ifWaterOriginalDc").prop("checked");
			data.timeWaterFlag = $("#timeWaterFlag").prop("checked");
			this.renderSwitchButtonValueInfo("canPreviewOfficeFlag", data);
		} else if (uiType == "list") {//列表
			data.uiType = "list";
			var defFileval = $("#officeExtList").combobox("option", "value") == null ? $("#officeExtList").val() : $("#officeExtList").combobox("option", "value");
			if (defFileval == "") {
				defFileval = defaultfileVal;
			}
			data.uiSetting = {
				downFileCheck: $("#downFileCheck").prop("checked"),
				officeExtList: defFileval,
				isOnlineEdit: $("input[name='isOnlineEdit']:checked").val() == 否 ? false : true,
				isReadOnlyDownloadable: $("input[name='isReadOnlyDownloadable']:checked").val() == 否 ? false : true,
				isPrint: $("input[name='isPrint']:checked").val() == 否 ? false : true
			};
			this.renderSwitchButtonValueInfo("canPreviewOfficeFlag", data);
			this.renderSwitchButtonValueInfo("canEditFlag", data);
			this.renderSwitchButtonValueInfo("canCopyFlag", data);
			this.renderSwitchButtonValueInfo("canPrintFlag", data);
			this.renderSwitchButtonValueInfo("canSaveFlag", data);
		} else if (uiType == "anyFile") {//提供任意文件选项
			var preview = $("#preview").prop("checked");
			var previewWidth = '';// $("#preview_width").val();
			uploadField = uploadField + 预览 + "|PREVIEW|" + previewWidth + "|" + preview;
			data.uploadField = uploadField;
			data.anyFile = true;
			data.uiSetting = {
				downFileCheck: $("#downFileCheck").prop("checked"),
				anyFileExtList: $("#anyFileExtList").val().trim()
			};
			this.renderSwitchButtonValueInfo("canPreviewOfficeFlag", data);
		} else if (uiType == "camera") {//手机拍照
			var preview = $("#preview").prop("checked");
			var previewWidth = '';
			uploadField = uploadField + 预览 + "|PREVIEW|" + previewWidth + "|" + preview;
			data.uploadField = uploadField;
			data.uiType = "camera";
			data.isCompressMark = $("#isCompressMark").prop("checked");
			data.ifWaterOriginalDc = $("#ifWaterOriginalDc").prop("checked");
			data.timeWaterFlag = $("#timeWaterFlag").prop("checked");
			this.renderSwitchButtonValueInfo("canPreviewOfficeFlag", data);
		}
		return awsui.encode(data);
	},
	chargePreviewInfo: function (uiType) {
		if (uiType == "list") {
			var canPreviewOfficeFlag = $("#canPreviewOfficeFlag").prop("checked");
			if (canPreviewOfficeFlag) {
				$(".previewInfo").hide();
				//不允许编辑
				$('.copyflagtdcls').empty();
				$('.copyflagtdcls').append("<input type='checkbox' class='js-switch' id='canCopyFlag' name='canCopyFlag'  value='1' />");
				UIConfig.renderSwitchButtonInfo(支持复制FILE, 不支持复制FILE, "canCopyFlag", "1", false);
				$('.printflagtdcls').empty();
				$('.printflagtdcls').append("<input type='checkbox' class='js-switch' id='canPrintFlag' name='canPrintFlag'  value='1' />");
				UIConfig.renderSwitchButtonInfo(支持打印FILE, 不支持打印FILE, "canPrintFlag", "1", false);
				$('.saveflagtdcls').empty();
				$('.saveflagtdcls').append("<input type='checkbox' class='js-switch' id='canSaveFlag' name='canSaveFlag'  value='1' />");
				UIConfig.renderSwitchButtonInfo(支持本地保存FILE, 不支持本地保存FILE, "canSaveFlag", "1", false);

				$('.saveflagtdcls').empty();
				$('.saveflagtdcls').append("<input type='checkbox' class='js-switch' id='canSaveFlag' name='canSaveFlag'  value='1' />");
				UIConfig.renderSwitchButtonInfo(支持在线编辑FILE, 不支持在线编辑FILE, "canEditFlag", "1", false);
			} else {
				$(".previewInfo").hide();
			}
		}
	}
	, renderSwitchButtonInfo: function (ontext, offtext, eleId, swvalue, disabled) {
		if ($('#' + eleId).parent().find(".switchery").length == 0) {
			//渲染预览开关
			var swopt = {ontext: ontext, offtext: offtext, swwidth: 150, swheight: 20, fontSize: 13, color: "#64BD63", disabled: disabled};
			var elementSW = $('#' + eleId).switchButton(swopt);
			if (swvalue == "0") {
				//开
				$('#' + eleId).val("0");
				elementSW.changeStatus(true);
				$('#' + eleId).attr("checked", 'checked');
			} else if (swvalue == "1") {
				//关
				$('#' + eleId).val("1");
				elementSW.changeStatus(false);
				$('#' + eleId).removeAttr("checked");
			} else {
				//
				$('#' + eleId).val("0");
				elementSW.changeStatus(true);
				$('#' + eleId).attr("checked", 'checked');
			}
		}
		return elementSW;
	},
	renderSwitchButtonValueInfo: function (eleId, data) {
		var swbtnval = $("#" + eleId).prop("checked");
		if (swbtnval) {
			data[eleId] = "0";
		} else {
			data[eleId] = "1";
		}
	},
	renderOfficeSwitchButtonInfo: function (componentSetting) {
		//渲染预览开关
		var previewSw = this.renderSwitchButtonInfo(支持预览FILE, 不支持预览FILE, "canPreviewOfficeFlag", componentSetting.canPreviewOfficeFlag, false);
		var editSw = this.renderSwitchButtonInfo(支持在线编辑FILE, 不支持在线编辑FILE, "canEditFlag", componentSetting.canEditFlag, false);
		var copySw = this.renderSwitchButtonInfo(支持复制FILE, 不支持复制FILE, "canCopyFlag", componentSetting.canCopyFlag, false);
		var printSw = this.renderSwitchButtonInfo(支持打印FILE, 不支持打印FILE, "canPrintFlag", componentSetting.canPrintFlag, false);
		var saveSw = this.renderSwitchButtonInfo(支持本地保存FILE, 不支持本地保存FILE, "canSaveFlag", componentSetting.canSaveFlag, false);
		$("input[name='canEditFlag']").on("change", function () {
			var canEditFlag = $("input[name='canEditFlag']:checked").val();
			if (canEditFlag == "0") {
				//允许编辑
				$('.copyflagtdcls').empty();
				$('.copyflagtdcls').append("<input type='checkbox' class='js-switch' id='canCopyFlag' name='canCopyFlag' checked value='0' />");
				UIConfig.renderSwitchButtonInfo(支持复制FILE, 不支持复制FILE, "canCopyFlag", "1", false);
				$('.printflagtdcls').empty();
				$('.printflagtdcls').append("<input type='checkbox' class='js-switch' id='canPrintFlag' name='canPrintFlag' checked value='0' />");
				UIConfig.renderSwitchButtonInfo(支持打印FILE, 不支持打印FILE, "canPrintFlag", "1", false);
				$('.saveflagtdcls').empty();
				$('.saveflagtdcls').append("<input type='checkbox' class='js-switch' id='canSaveFlag' name='canSaveFlag' checked value='0' />");
				UIConfig.renderSwitchButtonInfo(支持本地保存FILE, 不支持本地保存FILE, "canSaveFlag", "1", false);
			} else {
				//不允许编辑
				$('.copyflagtdcls').empty();
				$('.copyflagtdcls').append("<input type='checkbox' class='js-switch' id='canCopyFlag' name='canCopyFlag' checked value='0' />");
				UIConfig.renderSwitchButtonInfo(支持复制FILE, 不支持复制FILE, "canCopyFlag", "1", true);
				$('.printflagtdcls').empty();
				$('.printflagtdcls').append("<input type='checkbox' class='js-switch' id='canPrintFlag' name='canPrintFlag' checked value='0' />");
				UIConfig.renderSwitchButtonInfo(支持打印FILE, 不支持打印FILE, "canPrintFlag", "1", true);
				$('.saveflagtdcls').empty();
				$('.saveflagtdcls').append("<input type='checkbox' class='js-switch' id='canSaveFlag' name='canSaveFlag' checked value='0' />");
				UIConfig.renderSwitchButtonInfo(支持本地保存FILE, 不支持本地保存FILE, "canSaveFlag", "1", true);
			}
		});
	}
};

/**
 * 正则表达式验证是否包含特殊标签
 * @param {} str
 * @return {}
 */
function regexDataHtml(str) {
	var regEx = /<[^>].*?>/g;//正则表达式去除html标签
	var bool = regEx.test(str);
	regEx = /["'&\/\\]/ig;
	bool = bool || regEx.test(str);
	return bool;
}

