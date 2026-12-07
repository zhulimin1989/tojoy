var UIConfig = {
    //获取UI组件的配置信息，由UI组件设置界面会调用
    //该函数必须实现
    getConfigJson: function() {
        var configJson = this.configJson();
        //返回组件的配置的json格式，json数据根据需求进行定义
        return awsui.encode(configJson); //一个字符串形式的json数据
    },
    //由于HTML页面的数据并不在Java代码中处理，需要该函数将组件的配置信息初始化到界面上
    initConfigJson: function() {
        //根据实际需求处理表单内容
        $('#userAdvancedSeparated').hide();
        this.initForm();
    },
    isSetCascadeChoiceType: function(type) {
        if (type == 'multiple') {
            $("tr[id^=userAdvancedSeparated]").show();
        } else if (type == 'single') {
            $("tr[id^=userAdvancedSeparated]").hide();
        }
        parent.$("#DisplayFrame").height(document.body.scrollHeight);
    },
    //数据源
    configJson: function() {
        var data = {};
        var teamSetting = {};
        //选择模式
        teamSetting.choiceType = $('#single').prop("checked") ? "single" : "multiple";
        //分隔符
        teamSetting.selimiter = $("#delimiter0").prop("checked") ? " " : ",";
        data.teamSetting = teamSetting;
        return data;
    },
    initForm: function() {
    	var choiceType = 'multiple';
    	var selimiter = ',';
    	if(componentSetting.teamSetting!=undefined){
    		 choiceType = componentSetting.teamSetting.choiceType;
             selimiter = componentSetting.teamSetting.selimiter;
    	}
        if (choiceType == "multiple") {
            $("tr[id^=userAdvancedSeparated]").show();
            $('#multiple').check("option", "checked", true);
            if (selimiter == ',') {
                $('#delimiter1').check("option", "checked", true);
            } else {
                $('#delimiter0').check("option", "checked", true);
            }
        } else {
            $("tr[id^=userAdvancedSeparated]").hide();
            $('#single').check("option", "checked", true);
        }
        //targetFieldValue = componentSetting.targetField;
    }
}

//页面准备好后的代码处理
$(document).ready(function() {
    //调用初始化的方法，用于界面展示
    UIConfig.initConfigJson();
    //后续的逻辑根据实际需求处理
    $("#single").on("ifClicked", function() {
        UIConfig.isSetCascadeChoiceType('single');
    });
    $("#multiple").on("ifClicked", function() {
        UIConfig.isSetCascadeChoiceType('multiple');
    });
});
