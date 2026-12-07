/** 该js中存放与dmn基本属性相关的方法*/
var isCacheResultBut, isRecordLogBut,managedBut;
$(document).ready(function () {
    $("#categoryName").select2({width:'100%'});
    var op = getConsolePropertiesListSWStyle(function () {
    });
    isCacheResultBut = $("#isCacheResult").switchButton(op);
    isRecordLogBut = $("#isRecordLog").switchButton(op);
    var managedOp = getApplicationListSWStyle();
    managedBut = $("#managed").switchButton(managedOp);
    initBasicInfoSettingBut();
    propertiesButtonClickEvent("#basicInfoContent");
    $("#propertiesMaker").hide();
})

//初始化所有基本信息按钮
function initBasicInfoSettingBut() {
    if (typeof (extendInfo) != "") {
        var info = awsui.decode(extendInfo);
        //监控日志
        if (typeof (info.isRecordLog) != "undefined" && info.isRecordLog) {
            isRecordLogBut.changeStatus(true);
            $("div[checkboxid=isRecordLog] .console-title").addClass('console-txt-open');
        } else {
            isRecordLogBut.changeStatus(false);
            $("div[checkboxid=isRecordLog] .console-title").removeClass('console-txt-open');
        }
        //缓存结果
        if (typeof (info.isCacheResult) != "undefined" && info.isCacheResult) {
            isCacheResultBut.changeStatus(true);
            $("div[checkboxid=isCacheResult] .console-title").addClass('console-txt-open');
        } else {
            isCacheResultBut.changeStatus(false);
            $("div[checkboxid=isCacheResult] .console-title").removeClass('console-txt-open');
        }

        //应用受管
        if (typeof (info.isManaged) != "undefined" && info.isManaged) {
            managedBut.changeStatus(true);
        } else {
            managedBut.changeStatus(false);
        }
    }
}

function getConsolePropertiesListSWStyle(changeEvt) {
    return {
        showtextflag: false,
        color: '#82b1ec',//开背景色
        onBtnColor: '#1a73e8',
        onColor: '#1a73e8',
        secondaryColor: '#bdc1c6',//关背景色
        swwidth: 30,//宽度
        swheight: 12,//高度
        change: changeEvt
    }
}

function getApplicationListSWStyle() {
    return {
        color: '#D9422F',//开背景色
        secondaryColor: '#009688',//关背景色
        onColor: '#FFFFFF',
        offColor:'#FFFFFF',
        jackColor: '#FFFFFF',
        swwidth: 70,
        swheight: 20,
        ontext: 受管, //开显示文字
        offtext: 不受管, //关显示文字
        change: function () {
            if ($("#managed").prop("checked") == true) {
                $("#tip").show();
            } else {
                $("#tip").hide();
            }
        }
    }
}

function propertiesButtonClickEvent(idSelector) {
    $(idSelector).find(".console-item").each(function (index, element) {
        var item = $(element);
        var swBtnId = $(this).attr("checkBoxId");
        var objName = swBtnId + "SwBtn";
        var isCheck = $("#" + swBtnId).prop("checked");
        //开关状态为关闭时改变title和描述信息的字体颜色。title选中样式console-txt-open；描述信息为了不修改各页面，选中样式保持原来默认的class而设置非选中样式为console-desc-close
        if (isCheck) {
            $(this).find(".console-title").addClass("console-txt-open");
            $(this).find(".console-type").removeClass("console-desc-close");
        } else {
            $(this).find(".console-title").removeClass("console-txt-open");
            $(this).find(".console-type").addClass("console-desc-close");
        }
        item.off('click').on('click', function (e) {
            var $target = $(e.target);
            var isCheck = $("#" + swBtnId).prop("checked");
            var consoleOptTitle = $(this).find(".console-title");
            var consoleOptDesc = $(this).find(".console-type");
            if ($target.hasClass("switchery") || e.target.tagName == "SMALL" || $target.parents().children(".console-menu-btn").length > 0) {
                if (isCheck) {
                    consoleOptTitle.addClass("console-txt-open");
                    consoleOptDesc.removeClass("console-desc-close");
                } else {
                    consoleOptTitle.removeClass("console-txt-open");
                    consoleOptDesc.addClass("console-desc-close");
                }
                return;
            }
            if (typeof (swBtnId) != "undefined" && typeof (name) != "undefined") {
                //改变item绑定的ischeck的值
                //改变开关状态
                eval("window." + objName + ".changeStatus(" + (!isCheck) + ")");
                //执行开关change事件
                var fn = eval("window." + objName + ".options.change");
                if (typeof fn != "undefined") {
                    eval("window." + objName + ".options.change()");
                }
                //改变title字体颜色,选中样式console-txt-open
                if (isCheck) {
                    consoleOptTitle.removeClass("console-txt-open");
                    consoleOptDesc.addClass("console-desc-close");
                } else {
                    consoleOptTitle.addClass("console-txt-open");
                    consoleOptDesc.removeClass("console-desc-close");
                }
                //隐藏popbox弹出框
                $(this).find(".console-menu-btn").each(function (idx, ele) {
                    var popboxId = $(ele).attr("id");
                    $("div[data-id=" + popboxId + "]").hide();
                });
            }
            e.preventDefault();
            e.stopPropagation();
        });
    });
}