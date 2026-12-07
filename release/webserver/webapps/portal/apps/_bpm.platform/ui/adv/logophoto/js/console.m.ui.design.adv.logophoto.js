/**
 * ui组件图片标识
 * author zhangmeng
 * date 2014-4-24
 */
$(function(){
	UIConfig.initConfigJson();
	if(parent.parent.$("#uicomponent_right").height()>430){
		parent.$("#DisplayFrame").height(parent.parent.$("#uicomponent_right").height()-260);
	}else{
		parent.$("#DisplayFrame").height(220);
	}
	$("#url").css("width", "97.7%");
});

/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	//获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson : function() {
		var data = this.configJson();
		return awsui.encode(data);
	},
	//初始化UI组件设置界面
	initConfigJson : function() {
		// $("#url").atFormula({
		// 	sid : sessionId
		// });

		if (componentSetting != 0) {
			this.initForm();
		}
		var contextData = {};
		var formulaData = [];
		formulaData.push("BO_" + parent.parent.boDefId);
		contextData.data = formulaData;
        try {
            contextData.appId = parent.parent.$("#appId").val();
        } catch (e) {
            contextData.appId = parent.parent.settingParam.appId;
        }
		var options = {
			height: 28,
				sid: sessionId,
				inDialog: true,
				defaultValue: $("#url").val(),
				contextData: contextData,
			targetWindow: parent.parent.parent,
			id: "url"
		}
		$("#url").awsFormula(options);
	},
	//初始化配置表单
	initForm:function(){
		var url=componentSetting.url;
		$("#url").val(url);

		var picWidth = componentSetting.pic_width;
		if (picWidth == null || picWidth == "") {
			$("#pic_width").val("200");
		} else {
			$("#pic_width").val(picWidth);
		}

		var picHeight = componentSetting.pic_height;
		if (picHeight == null || picHeight == "") {
			$("#pic_height").val("200");
		} else {
			$("#pic_height").val(picHeight);
		}

		var picTitle = componentSetting.pic_title;
		if (picTitle == null || picTitle == "") {
			$("#pic_title").val("图片设置");
		} else {
			$("#pic_title").val(picTitle);
		}
	},
	 //数据源json
	 configJson : function() {
		var data = {};
		 data.url = $("#url").val();
		 if ($("#url").val().trim() == "") {
			data.error="[图片标识]不允许为空";
		}
		 if (!$("#url").val().match(/^(\w|-|@|\(|\)|,)*$/)) {
			data.error="[图片标识]包含不允许的特殊字符";
		}

		data.pic_width = $("#pic_width").val();
		data.pic_height = $("#pic_height").val();
		data.pic_title = $("#pic_title").val();

		return data;
	}
};



