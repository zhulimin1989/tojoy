var sid;
var pass_strategyValue;   //通过策略 选中值
var defaultSequenceFlow; //默认网关走向 选中值
var pass_strategy_flag = false;   //通过时策略 开关状态
var default_gateWay_flag = true;   //默认网关走向 开关状态

$(function(){
	// var w = $("#complexImpl").width();
	// $("#cancelIncoming").parent().width(w);
	// $("#cancelIncoming").prev().width(w - 10);
	sid = $("input[name='sid']").val();
	var contextData = {};
	contextData.data = ["APP"];
	contextData.appId = parent.$("#appId").val();
	contextData.processDefId = parent.$("#processDefId").val();
	var option = {
		sid: sid,
		inDialog: true,
		defaultValue: $("#activationCondition").val(),
		contextData: contextData,
		targetWindow: parent,
		id: "activationCondition"
	}
	$("#activationCondition").awsFormula(option);
    pass_strategyValue = $("#cancelIncoming").val();
    defaultSequenceFlow = $("#defaultSequenceFlow").val();
    if(pass_strategyValue == "cancel") {
        pass_strategy_flag = true;
    }
    if(!pass_strategy_flag){
        $("#pass_strategy_div").hide();
    }
    if(defaultSequenceFlow == 0 || defaultSequenceFlow == "" || defaultSequenceFlow == undefined){
        default_gateWay_flag = false;
    }
    pass_strategy_data(pass_strategyValue);
    pass_strategy();
    gateWay_btn();
    defaultGateWay_select_data(defaultSequenceFlow);
	consolePropertiesListClickEvent.init("#default_gateway_content,#pass_strategy_content");

    $("#help_btn").click(function () { helpBtnClickEvent() });
});

function helpBtnClickEvent() {
    $(".arrow").css("left",'58%');
}

//通过时策略 初始化
function pass_strategy() {
    var gateWayOpt = {
        showtextflag: false,
        color : '#82b1ec',//开背景色
        onBtnColor: "#1a73e8",
        onColor: "#1a73e8",
        secondaryColor : '#bdc1c6',//关背景色
        swwidth: 30,//宽度
        swheight: 12,//高度
        change: function () {
            if ($("#pass_strategy").prop("checked") == true) {
                $("#pass_strategy_div").show();
                var defaultId = $("#cancelIncoming option:eq(1)").val();
                pass_strategy_data(defaultId);
                $("#cancelIncoming").val(defaultId);
            } else {
                $("#pass_strategy_div").hide();
                $("#cancelReason").hide();
                $("#cancelIncoming").val("");  //赋值给 通过策略下拉框
            }
        }
    };
    var pass_strategy = $("#pass_strategy").switchButton(gateWayOpt);
    if (pass_strategy_flag) {
        $("#pass_strategy_div").show();
    }
    pass_strategy.changeStatus(pass_strategy_flag);
}

/**
 * 通过时策略 select2下拉框 初始化
 */
function pass_strategy_data(vid) {
    var defaultName = "无";
    var result = selectOption2Arr("cancelIncoming",defaultName,vid);
    var data = result.data;
    defaultName = result.btnName;
	if (typeof parent.isReadOnlyAppAuth != 'undefined' && parent.isReadOnlyAppAuth) {
		data = [];
	}
    $("#pass_strategy_div").downSelect([ // 每行对应的按钮列表
        {
            btnId: "pass_strategy_div_new",
            name: defaultName,
            type: "radio",//单选类型的
            suffix:'<i class="awsui-iconfont" id="help_btn">&#58921;</i>',//后缀，支持html
            width:"100%",
            active:true,
            popbox: {
                width: 200,
                dataList: data
            },
            callback: function (btnId, item) {
                $("#"+btnId).find(".console-menu-btn-txt").text(item.find('.title').text());
                var vid = item.find('.title').parent().parent().attr("id");
                $("#cancelIncoming").val(vid);  //赋值给 通过策略下拉框
                // if(vid == "cancel"){
                //     $("#cancelReason").show();
                // }else{
                //     $("#cancelReason").hide();
                // }
            }
        }
    ]);
    $("#pass_strategy_div_new").css("max-width",'88%');
    var elementId =  $("#elementId").val();
    $("#help_btn").popBox({
        position:"bottom",
        content:'<span>可以在流程属性扩展属性中定义KEY：<br/><b>COMPLEX_GATEWAY_CANCEL_REASON_'+elementId+'<span id="gatewayId"></span></b>，<br>用于任务取消时在审批记录中的原因展示</span>',
    })

}

//默认网关开关 初始化
function gateWay_btn(){
    var gateWayOpt = {
        showtextflag : false,
        color : '#82b1ec',//开背景色
        onBtnColor: "#1a73e8",
        onColor: "#1a73e8",
        secondaryColor : '#bdc1c6',//关背景色
        swwidth : 30,//宽度
        swheight : 12,//高度
        change: function () {
            if ($("#default_gateway").prop("checked") == true) {
                $("#gateWayDiv").show();
                var defaultId = $("#defaultSequenceFlow option:eq(1)").val();
                defaultGateWay_select_data(defaultId);
                $("#defaultSequenceFlow").val(defaultId);
                var eleId = $("#elementId").val();
                parent.BPMNBiz.setDefaultLine(eleId, defaultId);   //去除 网关默认 横线
                setDefaultLineStyle();
            } else {
                $("#gateWayDiv").hide();
                $("#defaultSequenceFlow").val("");
                setDefaultLineStyle();
            }
        }
    };
    var default_gateway = $("#default_gateway").switchButton(gateWayOpt);
    if(default_gateWay_flag){
        $("#gateWayDiv").show();
    }
    default_gateway.changeStatus(default_gateWay_flag);
}

/**
 * 默认网关走向 select2下拉框 初始化
 */
function defaultGateWay_select_data(vid) {
    var defaultName = "无";
    var result = selectOption2Arr("defaultSequenceFlow",defaultName,vid);
    var gateWayData = result.data;
    defaultName = result.btnName;
	if (typeof parent.isReadOnlyAppAuth != 'undefined' && parent.isReadOnlyAppAuth) {
		gateWayData = [];
	}
    $("#gateWayDiv").downSelect([ // 每行对应的按钮列表
        {
            btnId: "gateWayOption_new",
            name: defaultName,
            type: "radio",//单选类型的
            width:"100%",
            active:true,
            popbox: {
                width: 300,
                dataList: gateWayData
            },
            callback: function (btnId, item) {
                $("#"+btnId).find(".console-menu-btn-txt").text(item.find('.title').text());
                var vid = item.find('.title').parent().parent().attr("id");
                $("#defaultSequenceFlow").val(vid);
                parent.BPMNBiz.setDefaultLine($("#elementId").val(), vid);  //添加 网关默认 横线
                setDefaultLineStyle();
            }
        }
    ]);
    $("#gateWayOption_new").css("max-width",'77.98%');
}



/**
 * select的option选项转换为Array
 * @param id select的id
 * @param btnName popbox按钮显示内容（select被选中的选项的内容）
 * @param value
 */
function selectOption2Arr(id,btnName,value){
    var arr = new Array(); //定义数组
    $("#"+id+" option").each(function(){ //遍历全部option
        var json = {};
        var val = $(this).val();
        var txt = $(this).text(); //获取option的内容
        json.name = txt;
        json.id=val;
        if(value == val){
            json.active = true;
            btnName = txt;
        }
        if(val != 0){
            arr.push(json);
        }
    });
    return {data:arr,btnName:btnName};
}
