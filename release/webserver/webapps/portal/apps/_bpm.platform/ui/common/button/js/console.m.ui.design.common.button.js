/**
 * add by zhangmeng
 * 2014-04-20 UI组件按钮组件
 */
$(document).ready(function() {
			$("#URL").on("ifClicked", function() {
						UIConfig.isCascade(0);
					});
			$("#JavaScript").on("ifClicked", function() {
						UIConfig.isCascade(1);
					});
			UIConfig.initConfigJson();
			parent.$("#DisplayFrame").height(document.body.scrollHeight+15);
	var contextData = {};
	var formulaData = [];
	formulaData.push("BO_" + parent.parent.boDefId);
	contextData.data = formulaData;
	contextData.appId = parent.$("#appId").val();
	var options = {
			sid: frmMain.sid.value,
			inDialog: true,
			defaultValue: $("#buttonValue").val(),
			contextData: contextData,
		targetWindow: parent.parent.parent,
		id: "buttonValue",
		CodeMirrorhintsStyle: "width:80%;height:120px;"
	}
	$("#buttonValue").awsFormula(options);
		   $("#buttonValue").css("width", $("#buttonName").width());
	setTimeout(function () {
		$("body").css("width", $("body").width() - 1 + "px");
	}, 100);
});

/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	//获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson : function() {
		var data = {};
		data.buttonValue = frmMain.buttonValue.value;
		data.buttonName=frmMain.buttonName.value;
		if(frmMain.buttonName.value==""){
			data.error=按钮名称不允许为空;
			return awsui.encode(data);
		}
		if (frmMain.buttonValue.value == "") {
			data.error="[" + 配置信息不允许为空;
			if($("#JavaScript").prop("checked")){
				data.error="[" + 条件事件不允许为空;
			}

			return awsui.encode(data);
		}
		if (frmMain.buttonValue.value.indexOf("</script>") >= 0) {
			data.error=点击事件不允许包含script结束标签;
			return awsui.encode(data);
		}
		data.JavaScript=$("#JavaScript").prop("checked");
		data.URL=$("#URL").prop("checked");
		data.readonlyEfficient=$("#readonlyEfficient").prop("checked");
		return awsui.encode(data);
	},
	//初始化UI组件设置界面
	initConfigJson : function() {
		 //初始化配置表单
		if(componentSetting.buttonName){
		  this.initForm();
		}
	},
	initForm:function(){
		$("#JavaScript").check("option", "checked", componentSetting.JavaScript);
		if(componentSetting.JavaScript){
			UIConfig.isCascade(1);
		}else{
			UIConfig.isCascade(2);
		}
		$("#URL").check("option", "checked", componentSetting.URL);
		$("#readonlyEfficient").check("option", "checked", componentSetting.readonlyEfficient);
		$("#buttonValue").val(componentSetting.buttonValue);
		$("#buttonName").val(componentSetting.buttonName);
		parent.$("#DisplayFrame").height(document.body.scrollHeight);
	},
	isCascade:function(val){
		if (val == '1') {
			$('#h2').show();
			$("#event").html("").html(点击事件);
			$('#h1').hide();
		} else {
			$('#h2').hide();
			$("#event").html("").html(配置信息);
			$('#h1').show();
		}
		$("#buttonValue").val("");
		if (window["buttonValue_Codemirror"]) {
			initFormulaEditor("", window["buttonValue_Codemirror"]);
		}
		parent.$("#DisplayFrame").height(document.body.scrollHeight);
	},
	isSetValue : function(val) {
		var jsChecked = $("#JavaScript").prop("checked");
		var URLChecked = $("#URL").prop("checked");
		if (val=="JavaScript") {
			$("#buttonValue").val('test()');
		} else {
			$("#buttonValue").val('http://www.actionsoft.com.cn');
		}
	},
	isSetCascade : function() {
		$("#buttonValue").val("");
	}
};



