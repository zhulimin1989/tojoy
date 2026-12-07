var defaultSequenceFlow;
var default_gateWay_flag = true;
// function changeDefaultSequence(){
//     var elementId=jQuery("#elementId").val();
//     var defaultSequenceFlow=jQuery("#defaultSequenceFlow").val();
//     parent.BPMNBiz.setDefaultLine(elementId,defaultSequenceFlow);
//     setDefaultLineStyle();
// }

$(function () {
    defaultSequenceFlow = $("#defaultSequenceFlow").val();
    if(defaultSequenceFlow == 0 || defaultSequenceFlow == "" || defaultSequenceFlow == undefined){
        default_gateWay_flag = false;
    }
    gateway_btn();
    default_gateway_select_data(defaultSequenceFlow);
	consolePropertiesListClickEvent.init("#default_gateway_content");

})

/**
 * 默认网关走向 select2下拉框 初始化
 */
function default_gateway_select_data(vid) {
    var defaultName = "无";
    var result = selectOption2Arr("defaultSequenceFlow",defaultName,vid);
    var gateWayData = result.data;
    defaultName = result.btnName;
	if (typeof parent.isReadOnlyAppAuth != 'undefined' && parent.isReadOnlyAppAuth) {
		gateWayData = [];
	}
    $("#default_gateway_div").downSelect([ // 每行对应的按钮列表
        {
            btnId: "gatewayOption_new",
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
    $("#gatewayOption_new").css("max-width",'77%');
}

//默认网关开关 初始化
function gateway_btn(){
	var gatewayOpt = getConsolePropertiesListSWStyle(function () {
		if ($("#default_gateway").prop("checked") == true) {
			$("#default_gateway_div").show();
			var defaultId = $("#defaultSequenceFlow option:eq(1)").val();  //默认选中 第二个值  第一个是自定义的0
			default_gateway_select_data(defaultId);
			$("#defaultSequenceFlow").val(defaultId);
			setDefaultLineStyle();
		} else {
			$("#defaultSequenceFlow").val("");
			$("#default_gateway_div").hide();
			setDefaultLineStyle();
		}
		var eleId = $("#elementId").val();
		parent.BPMNBiz.setDefaultLine(eleId, $("#defaultSequenceFlow").val());   //去除 网关默认 横线
	});
    var default_gateway = $("#default_gateway").switchButton(gatewayOpt);
    if(default_gateWay_flag){
        $("#default_gateway_div").show();
    }
    default_gateway.changeStatus(default_gateWay_flag);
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
        if(val != 0){  //自定义的空选项 不加入新的下拉框展示
            arr.push(json);
        }
    });
    return {data:arr,btnName:btnName};
}