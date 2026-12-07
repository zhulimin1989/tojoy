function formatState(state) {
	if (!state.hasField) {
		return state.text;
	}
	var $state = state.text + "（" + 存在 + "【" + $("input#name", parent.document).val() + "】）";
	return $state;
}
var CONFIGFUN = {
	initData: function () {
		parent.$("#DisplayFrame").height($(".frmMainText").height() + 5); //
		CONFIGFUN.radioFun();
	},
	initFormModelSel: function (formModelSel, relateField) {
		awsui.ajax.request({
				url: './jd',
				type: 'POST',
				dataType: 'json',
				alert: false,
				data: {
					sid: $("#sid").val(),
					cmd: 'CONSOLE_M_FORM_DESIGN_BO_GET_FORM_DATA',
					appId: $("input[name=appId]", parent.document).val(),
					boItemName: $("input#name", parent.document).val(),
					boType: $("input[name=hrefRadio]:checked").attr("id")
				},
				success: function (r) {
					if (r.data) {
						$("#formModelSel option").remove();
						$("#formModelSel optgroup").remove();
						var opt1 = {
							placeholder: 请选择,
							data: r.data.formData,
							templateResult: formatState,
							dropdownCssClass: "awsui-select2-dropdown-height-formModelSel"
						};
						$("#formModelSel").select2(opt1);
						$("#formModelSel").val(formModelSel).trigger("change");
						if (formModelSel != '' && formModelSel != null && formModelSel != undefined) {
							CONFIGFUN.initRelateField($("#formModelSel").val(), relateField);
						} else {
							CONFIGFUN.initRelateField($("#formModelSel").val(), "");
						}
						$("#formModelSel").on("change", function () {
							CONFIGFUN.initRelateField($("#formModelSel").val(), relateField);
						});
						$("#formModelSel").on("select2:open", function (e) {
							//parent.$("#DisplayFrame").height($(".frmMainText").height() + 180);
						});
						$("#formModelSel").on("select2:close", function (e) {
							parent.$("#DisplayFrame").height($(".frmMainText").height());
						});
					}
				}
			}
		);
	}
	,
	initRelateField: function (formId, relateField) {
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			dataType: 'json',
			alert: false,
			data: {
				sid: $("#sid").val(),
				cmd: 'CONSOLE_M_BO_DESIGN_URL_FIELD_DATA',
				formId: formId,
				boItemName: $("input#name", parent.document).val(),
				boType: $("input[name=hrefRadio]:checked").attr("id")
			},
			success: function (r) {
				if (r.data) {
					$("#relateField option").remove();
					$("#relateField optgroup").remove();
					var placeHolder = 默认该表单主表相同字段名单选;
					if ($("input[name=hrefRadio]:checked").attr("id") == 'subForm') {
						placeHolder = 默认该表单子表首个相同字段名单选;
					}
					var targetId = r.data.targetId;
					var opt2 = {
						allowClear: true,
						placeholder: placeHolder,
						data: r.data.data,
						dropdownCssClass: "awsui-select2-dropdown-height",
						showBOFieldName: true
					};
					$('#relateField').boMetadataSelect(opt2);
					// $("#relateField").select2(opt2);
					if ($("#componentId", parent.document).val() == 'AWSUI.Text') {
						parent.$("#DisplayFrame").height(document.body.scrollHeight);
						$("#relateField").on("select2:open", function (e) {
							//$("#select2-relateField-results").css("height", "120px");
						});
					} else {
						//parent.$("#DisplayFrame").height(document.body.scrollHeight);
					}
					if (relateField != undefined && relateField != '') {
						$("#relateField").val(relateField).trigger("change");
					} else if (targetId != "") {
						$("#relateField").val(targetId).trigger("change");
					}
					$("#relateField").on("select2:open", function (e) {
						//parent.$("#DisplayFrame").height(document.body.scrollHeight);
					});
					$("#relateField").on("select2:close", function (e) {
						//parent.$("#DisplayFrame").height(document.body.scrollHeight);
					});
				}
			}
		});
	},
	radioFun: function () {
		$("#nothing").on("ifChecked", function () {
			$(".commontr,.windowpos,#URLTr").hide();
			parent.$("#DisplayFrame").height($(".frmMainText").height());
		});
		$("#mainForm").on("ifChecked", function () {
			$(".commontr,.windowpos").show();
			$("#URLTr").hide();
			if (!begin) {
				CONFIGFUN.initFormModelSel("");
			}
			begin = false;
			if ($("#sourceField").val() == '') {
				$("#sourceField").val("$[" + $("input#name", parent.document).val() + "]");
			}
			if ($("input[name=positionRadio]:checked").attr('id') == 'sideBarWin') {
				$("#sideBarParam").show();
			} else {
				$("#sideBarParam").hide();
			}
			parent.$("#DisplayFrame").height($(".frmMainText").height() + 10); //58050 网格字典 配置链接后，页面出现了双滚动条
		});
		$("#sideBarWin").on("ifChecked", function () {
			$("#sideBarParam").show();
			$("#sideBarTitle").val('');
			$("#sideBarWidth").val('99%');
			parent.$("#DisplayFrame").height($(".frmMainText").height());
		});
		$("#newWin").on("ifChecked", function () {
			$("#sideBarParam").hide();
			parent.$("#DisplayFrame").height($(".frmMainText").height());
		});
		$("#subForm").on("ifChecked", function () {
			$(".commontr,.windowpos").show();
			$("#URLTr").hide();
			$("#relateField").attr('title', 默认该表单子表首个相同字段名单选);
			if (!begin) {
				CONFIGFUN.initFormModelSel("");
			}
			begin = false;
			if ($("#sourceField").val() == '') {
				$("#sourceField").val("$[" + $("input#name", parent.document).val() + "]");
			}
			if ($("input[name=positionRadio]:checked").attr('id') == 'sideBarWin') {
				$("#sideBarParam").show();
			} else {
				$("#sideBarParam").hide();
			}
			parent.$("#DisplayFrame").height($(".frmMainText").height() +10);//58050 网格字典 配置链接后，页面出现了双滚动条
		});
		$("#subForm").on("ifUnchecked", function () {
			$("#relateField").attr('title', 默认该表单主表首个相同字段名单选);
			parent.$("#DisplayFrame").height($(".frmMainText").height());
		});
		$("#setUrl").on("ifChecked", function () {
			$("#URLTr").show();
			$(".commontr").hide();
			$(".windowpos").show();
			if ($("input[name=positionRadio]:checked").attr('id') == 'sideBarWin') {
				$("#sideBarParam").show();
			}
			parent.$("#DisplayFrame").height($(".frmMainText").height());
		});
		$("#setUrl").on("ifUnchecked", function () {
			$("#URLTr").hide();
			$("#URLValue").val("");
			$(".commontr").show();
			parent.$("#DisplayFrame").height($(".frmMainText").height());
		});
	},
	chkSideBarWidth: function (data) {
		var hrefSelVal = data.hrefSelVal;
		if (hrefSelVal == 'setUrl') {
			if ($.trim(data.urlVal) == "") {
				return "URL" + 地址不允许为空;
			}
		} else if (hrefSelVal != 'nothing') {
			if ($.trim(data.formModelId) == "") {
				return 表单模型不允许为空;
			}
			if ($.trim(data.sourceFieldVal) == "") {
				return 取值字段不允许为空;
			}
			if ($.trim(data.relateFieldVal) == "") {
				return 关联字段不允许为空;
			}
		}
		if (data.winPosition == 'sideBarWin') {
			var barW = data.barWidth;
			if (barW == '') {
				return 侧边栏宽度不允许为空;
			}
			var tmpW = barW;
			if (barW.indexOf("%") > -1) {
				tmpW = barW.substring(0, barW.indexOf("%"));
			}
			if (isNaN(tmpW)) {
				return 侧边栏宽度必须为数字;
			} else {
				if (tmpW < 0) {
					return 侧边栏宽度必须大于 + "0";
				}
			}
		}
	}
}
window.initBOConfig = function () {
	CONFIGFUN.initData();
}
var begin = true;
window.initBoFormData = function (configData) {
	var sourceFieldV = "";
	if (configData != undefined) {
		if (typeof configData == "string") {
			configData = awsui.decode(configData);
		}
		var hrefSelVal = configData.hrefSelVal
		var winPosition = configData.winPosition;
		var formModelSel = configData.formModelId;
		var relateField = configData.relateFieldVal;
		$("#" + hrefSelVal).check("option", "checked", true);
		if (hrefSelVal == 'subForm' || hrefSelVal == 'mainForm') {
			CONFIGFUN.initFormModelSel(formModelSel, relateField);
		} else {
			begin = false;
		}
		if ("nothing" == hrefSelVal) {
			$(".commontr,.windowpos,#URLTr,#sideBarParam").hide();
		} else if (hrefSelVal == 'setUrl') {
			$("#URLValue").val(configData.urlVal);
			$("#URLTr").show();
			$(".commontr").hide();
		} else {
			var sourceFieldVal = configData.sourceFieldVal;
			if (sourceFieldVal == '') {
				sourceFieldVal = "$[" + $("input#name", parent.document).val() + "]";
			}
			var stateVal = configData.stateVal;
			$("#sourceField").val(sourceFieldVal);
			sourceFieldV = sourceFieldVal;
			$("#" + stateVal).check("option", "checked", true);
		}
		$("#" + winPosition).check("option", "checked", true);
		if (winPosition == 'sideBarWin') {
			$("#sideBarParam").show();
			var bartitle = configData.barTitle;
			if (bartitle) {
				bartitle = "";
			}
			$("#sideBarTitle").val(decodeURI(configData.barTitle));
			$("#sideBarWidth").val(configData.barWidth);
		} else {
			$("#sideBarParam").hide();
		}
	} else {
		$(".commontr,.windowpos,#URLTr,#sideBarParam").hide();
		begin = false;
	}
	var contextData = {};
	var formulaData = [];
	formulaData.push("BO_" + parent.parent.boDefId);
	contextData.data = formulaData;
	contextData.click = ["$[]", "form"];
	contextData.appId = $("input[name=appId]", parent.document).val();
	var options = {
		sid: $("#sid").val(),
		inDialog: true,
		defaultValue: sourceFieldV,
		contextData: contextData,
		targetWindow: parent.parent.parent,
		id: "sourceField"
	}
	$("#sourceField").awsFormula(options);
	
}
window.boUrlFormConfig = function () {
	var data = {};
	var hrefSelVal = $("input[name=hrefRadio]:checked").attr("id");
	data.hrefSelect = false;
	data.hrefSelVal = hrefSelVal;
	if (hrefSelVal == 'setUrl') {
		data.urlVal = $("#URLValue").val();
	} else if (hrefSelVal != 'nothing') {
		data.formModelId = $("#formModelSel").val();
		data.sourceFieldVal = $("#sourceField").val();
		data.relateFieldVal = $("#relateField").val();
		data.stateVal = $("input[name=stateRadio]:checked").attr("id");
	}
	if (hrefSelVal != 'nothing') {
		var winPosition = $("input[name=positionRadio]:checked").attr('id');
		data.winPosition = winPosition;
		if (winPosition == 'sideBarWin') {
			data.barTitle = encodeURI($("#sideBarTitle").val());
			data.barWidth = $("#sideBarWidth").val();
		}
		var flag = CONFIGFUN.chkSideBarWidth(data);
		if (flag != undefined) {
			return {"error": flag};
		}
	}
	return data;
}
