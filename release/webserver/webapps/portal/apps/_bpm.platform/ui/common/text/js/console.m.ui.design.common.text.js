$(document).ready(function () {
	var backEditor;
	if (window.initBOConfig) {
		window.initBOConfig();
	}
	$("#search0").on("ifClicked", function () {
		UIConfig.isSetCascade(0);
	});
	$("#search1").on("ifClicked", function () {
		if(window.isDingDingDaRuntime){
			openUpgradeService("SQL数据源",true,2);
			setTimeout(function(){
				$("#search0").check("check");
			},50);
			return false;
		}
		UIConfig.isSetCascade(1);
	});
	UIConfig.initConfigJson();
	barcodeDataSourceUI.initScanCode();
	//UIConfig.uiTypeLoadFun();
	//parent.$("#DisplayFrame").height(document.body.scrollHeight);
	if (parent.$("#tooltip").length == 0) { // 适配单独出现的场景，如基础字典
		$("body").css("padding", "10px");
		$("#sql").parent().next().hide();
		$("#sql").width("97.7%");
		$("#isClearAllText").parent().parent().parent().hide()
	}
	var dbsourceOpt = {
		width: "100%"
	}
	$("#dbsource").select2(dbsourceOpt);
	UIConfig.uiTypeClickFun();
	UIConfig.uiTypeLoadFun();
	parent.$("#DisplayFrame").height($(".frmMainText").height());
});
/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	//获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson: function () {
		var data = this.configJson();
		return awsui.encode(data);
	},
	//初始化UI组件设置界面
	initConfigJson: function () {
		var dbsource = componentSetting.dataType == "localJDBC" || componentSetting.data == null ? "local" : componentSetting.data.id;
		$("#dbsource").val(dbsource);
		//初始化配置表单
		if (componentSetting.search && componentSetting.search == "1") {
			this.initForm();
		} else {
			$("#placeholder").val(componentSetting.placeholder);
			var isClearAllText = componentSetting.isClearAllText;
			if (isClearAllText == undefined) {
				isClearAllText = true;
			}
			$("#isClearAllText").check("option", "checked", isClearAllText);
			//parent.$("#DisplayFrame").height(document.body.scrollHeight);
			this.isSetCascade(0);
		}
		try {
			if (window.initBoFormData) {
				window.initBoFormData(componentSetting.boUrlFormData);
			}
		} catch (e) {
		}
		if (componentSetting.barCode) {
			$("#barCode").check("option", "checked", true);
		}
		$("input[name='extendType'][value='" + componentSetting.extendType + "']").check("check");
		$("input[name='extendType'][value='" + componentSetting.extendType + "']").click();
		if (componentSetting.extendType == "url") {
			$(".www_tr_").show();
			$("input[name='http'][value='" + componentSetting.uiTypeUrlHttp + "']").check("check");
			$("input[name='openObj'][value='" + componentSetting.uiTypeUrlOpenObj + "']").check("check");
		}
		if (componentSetting.extendType == "url") {
			if (componentSetting.uiTypeUrlOpenObj == "sidebar") {
				//$("#sideView_tr_").show();
				$("#sideViewTitle").val(componentSetting.uiTypeUrlOpenObjTitle);
				$("#sideViewWidth").val(componentSetting.uiTypeUrlOpenObjWidth);
			}
		}
		if (componentSetting.extendType != "text") {
			$("#urlSettingTable").hide();
			$("#emptyTip").hide();
		}
	},
	//初始化配置表单
	initForm: function () {
		var fileName = componentSetting.mapping.source;
		var sql = typeof (componentSetting.data) == 'undefined' ? "" : componentSetting.data.sql;
		var recordNum = componentSetting.pageSize;
		var keysearch = componentSetting.search;
		$("#recordNum").val(recordNum);
		$("#placeholder").val(componentSetting.placeholder);
		//$("#dbsource").customSelect(dbsource);
		$("#fileName").val(fileName);
		$("#sql").val(sql);
		this.isSetCascade(keysearch);
		if (typeof (backEditor) == 'undefined') {
			backEditor = $("#sql").awsfullsql({
				codeMirrorDef: {
					lineNumbers: false,
					theme: 'eclipse'
				},
				fullSqlDef: {
					isFull: false
				}
			});
		}
		var isClearAllText = componentSetting.isClearAllText;
		if (isClearAllText == undefined) {
			isClearAllText = true;
		}
		$("#isClearAllText").check("option", "checked", isClearAllText);
	},
	//控制键盘参考“是”“否” 选中
	isSetCascade: function (val) {
		if (val == '1') {
			$("#search1").check("option", "checked", true);
			$("#search0").check("option", "checked", false);
			$('#keyboardSupport').show();
			if (typeof (backEditor) == 'undefined') {
				backEditor = $("#sql").awsfullsql({
					codeMirrorDef: {
						lineNumbers: false,
						theme: 'eclipse'
					},
					fullSqlDef: {
						isFull: false
					}
				});
			}
			parent.$("#DisplayFrame").height($(".frmMainText").height());
		} else {
			$("#search0").check("option", "checked", true);
			$("#search1").check("option", "checked", false);
			$('#keyboardSupport').hide();
			this.resetValue();
			parent.$("#DisplayFrame").height($(".frmMainText").height());
		}
	},
	//重置数据
	resetValue: function () {
		$("#recordNum").val(20);
		$("#dbsource").val("local");
		$("#fileName").val("");
		$("#sql").val("");
	},
	//数据源json
	configJson: function () {
		var data = {};
		data.search = $("#search0").prop("checked") ? "0" : "1";
		data.placeholder = $("#placeholder").val();
		var dataSource = frmMain.dbsource.value;
		if (dataSource == "local") {
			data.dataType = "localJDBC";
			data.data = {
				sql: frmMain.sql.value
			};
		} else {
			data.dataType = "ccJDBC";
			data.data = {
				id: dataSource,
				sql: frmMain.sql.value
			};
		}
		if (data.search == "1") {
			if ($.trim(frmMain.recordNum.value).length == 0) {
				data.error = 显示记录数不允许为空;
				return data;
			}
			if (!UIUtil.isNum(frmMain.recordNum.value)) {
				data.error = 显示记录数必须是数字类型;
				return data;
			}
			if (frmMain.fileName.value.length == 0) {//验证
				data.error = 字段名不允许为空;
				return data;
			}
			if (frmMain.sql.value.trim().length == 0) {
				data.error = SQL语句不允许为空;
				return data;
			}
			data.mapping = {
				source: frmMain.fileName.value.trim(),
				target: "this"
			};
			data.pageSize = frmMain.recordNum.value;
		}
		data.isClearAllText = $("#isClearAllText").prop("checked");
		data.barCode = $("#barCode").prop("checked");
		var boUrlFormData = window.boUrlFormConfig();
		if (boUrlFormData.error != undefined) {
			data.error = boUrlFormData.error;
		} else {
			data.boUrlFormData = boUrlFormData;
		}
		data.extendType = $("input[name='extendType']:checked").val();
		if (data.extendType == "text") {
		} else {
			if (data.extendType == "phone") {//手机
			} else if (data.extendType == "mail") {//邮箱
			} else if (data.extendType == "url") {//url
				data.uiTypeUrlHttp = $("input[name='http']:checked").val();
				data.uiTypeUrlOpenObj = $("input[name='openObj']:checked").val();
				if (data.uiTypeUrlOpenObj == "sidebar") {//记录侧边栏配置
					if ($.trim(frmMain.sideViewWidth.value).length == 0) {
						data.error = "URL宽度不允许为空";
						return data;
					}
					data.uiTypeUrlOpenObjWidth = frmMain.sideViewWidth.value;//宽度
					data.uiTypeUrlOpenObjTitle = frmMain.sideViewTitle.value;//标题
				}
			} else {
				data.extendType = "text";
			}
		}
		data.scanCodeAutoSubmit=barcodeDataSourceUI.saveCommitAndRefresh();
		return data;
	},
	/*add begin renpei 20200505*/
	uiTypeClickFun: function () {

		//文本
		$("#textId").on("ifChecked", function () {
			$(".www_tr_").hide();
			/*扫码录入*/
			$("#barCode").parent().show();
			$("#barCode").check("uncheck");
			$("#barCode").check("enable");
			$("label[for='barCode']").show();
			$("#urlSettingTable").show();
			$("#emptyTip").show();
			$("#sideView_tr_").hide();
			parent.$("#DisplayFrame").height($(".frmMainText").height());
		});
		//手机号
		$("#phoneId").on("ifChecked", function () {
			$("#nothing").check("check");
			$(".www_tr_").hide();
			if ($("#barCode").prop("checked")) {
				$("label[for='barCode']").click();
			}
			$("#barCode").parent().show();
			$("#barCode").check("uncheck");
			$("#barCode").check("disable");
			$("label[for='barCode']").show();
			$("#urlSettingTable").hide();
			$("#emptyTip").hide();
			$("#sideView_tr_").hide();
			parent.$("#DisplayFrame").height($(".frmMainText").height());
		});
		//邮箱
		$("#mailId").on("ifChecked", function () {
			$("#nothing").check("check");
			$(".www_tr_").hide();
			/*扫码录入*/
			$("#barCode").parent().show();
			$("#barCode").check("uncheck");
			$("#barCode").check("disable");
			$("label[for='barCode']").show();
			$("#urlSettingTable").hide();
			$("#emptyTip").hide();
			$("#sideView_tr_").hide();
			parent.$("#DisplayFrame").height($(".frmMainText").height());
		});
		//网址
		$("#urlId").on("ifChecked", function () {
			$("#nothing").check("check");
			$(".www_tr_").show();
			/*扫码录入*/
			$("#barCode").parent().show();
			$("#barCode").check("uncheck");
			$("#barCode").check("disable");
			$("label[for='barCode']").show();
			$("#urlSettingTable").hide();
			$("#emptyTip").hide();
			parent.$("#DisplayFrame").height($(".frmMainText").height());
		});
	},
	uiTypeLoadFun: function () {
	}
	/*add end renpei 20200505*/
};
//hul 加载扫码组件
var barcodeDataSourceUI = {
	initScanCode: function () {
		var that = this;
		var uiTypeSelected = $("#textId").prop("checked") ? true : false;
		if (uiTypeSelected) {
			$("#emptyTip").show();
			$("#urlSettingTable").show();
		} else {
			that.sannCodeUncheck();
		}
		$("#barCode").on("ifChanged", function () {
			that.uiTypeClickFun();
		});
		that.uiTypeClickFun();
	},
	uiTypeClickFun: function () {
		var isChecked = $("#barCode").prop("checked");
		//判断键盘参考的选项
		var searchRadio = $("#search0").prop("checked") ? "0" : "1";//1:是   0：否
		if (isChecked) {
			barcodeDataSourceUI.sannCodeSelected();
		} else {
			barcodeDataSourceUI.sannCodeUncheck();
		}
	},
	sannCodeSelected: function () {
		$(".search_radio").hide();
		//使键盘参考设置为否
		$("#search0").trigger("ifClicked", function () {
			$("#search0").check("check");
		});
		$("#scanCodeAutoSubmit").parent().show();
		$("#scanCodeAutoSubmitLabel").show();
		$("#scanCodeAutoSubmitLabel").siblings("span").show();
		var checked = componentSetting.scanCodeAutoSubmit;
		if(checked!=undefined){
			if(checked){
				$("#scanCodeAutoSubmit").check("check");
			}else {
				$("#scanCodeAutoSubmit").check("uncheck");
			}
		}
		this.resize();
	},
	sannCodeUncheck: function () {
		$(".search_radio").show();
		$("#scanCodeAutoSubmit").check("uncheck");
		$("#scanCodeAutoSubmit").parent().hide();
		$("#scanCodeAutoSubmitLabel").hide();
		$("#scanCodeAutoSubmitLabel").siblings("span").hide();
		componentSetting.scanCodeAutoSubmit=false;
		var uiTypeSelected=$("#textId").prop("checked")?true:false;
		if(uiTypeSelected){
			$("#barCode").check("enable");
		}else {
			$("#barCode").check("uncheck");
			$("#barCode").check("disable");
		}
		this.resize();
	},
	resize: function () {
		parent.$("#DisplayFrame").height($(".frmMainText").height());
	},
	saveCommitAndRefresh:function () {
		var scanCodeAutoSubmit={};
		var scanCodeCheckVal=$("#scanCodeAutoSubmit").prop("checked") ? true : false;
		return scanCodeAutoSubmit=scanCodeCheckVal;
	}
};


