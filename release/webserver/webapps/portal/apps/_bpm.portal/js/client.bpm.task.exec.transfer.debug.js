var 工作移交 = "工作移交";
var 移交给了 = "移交给了";
var 提交 = "提交";
var 正在处理 = "正在处理";
var isMobile = parent.$("#isMobile").val() == "true";
$(document).ready(function(){
    var transferContent = "<div id=\"transferContent\" class=\"awsui-size-x-large awsui-hide\" >\n" +
        "\t\t\t\t<div style='height: 378px;overflow: auto;'>" +
        "<table class=\"awsui-table awsui-table-thin\" id='transferTable'>\n" +
        "\t\t\t\t\t<tbody>\n" +
        "\t\t\t\t\t</tbody>\n" +
        "\t\t\t\t</table>\n" +
        "\t\t\t</div></div>";
    var mobileContent = "<div id='mobileTransferDiv' style='display: none'>" +
        "<header class=\"mui-bar mui-bar-nav\" id=\"userHeader\" style=\"background-color:#fff;\">\n" +
        "<button type=\"button\" class=\"mui-action-back mui-btn mui-btn-blue mui-btn-link mui-btn-nav mui-pull-left\" onclick=\"document.getElementById(\" dialog_toolbar_extend_btn_action_page_frame_mobile').contentwindow.choosetranferback();return=\"\" false;'=\"\" id=\"chooseTransferBack\"><span class=\"mui-icon mui-icon-left-nav\" style=\"padding-right:0;color:#4d4d4d\"></span><span style=\"color:#343434;\">返回</span></button>\n" +
        "<button type=\"button\" id=\"chooseTransferorDone\" class=\"mui-btn mui-btn-blue mui-btn-link mui-pull-right\" onclick=\"document.getElementById(\" dialog_toolbar_extend_btn_action_page_frame_mobile').contentwindow.chooseTransferorDone();return=\"\" false;'=\"\">提交</button>\n" +
        "</header>" +
        "<div class='mui-content'><div class=\"mui-address-dept-div mui-checkbox mui-deparment-list-ellipsis\">工作转交</div></div>" +
        "<ul id='transfertableul' class=\"mui-table-view\"></ul>" +
        "</div></div>";
    $(parent.document.body).append(transferContent);
    $(parent.document.body).append(mobileContent);
});

function showTransferDlg(participant, processInstId, mycmd, callback) {
    if (typeof (processInstId) != "undefined" && processInstId != "") {
        awsui.ajax.request({
            url: "./jd?sid=" + $('#sid').val() + "&cmd=" + mycmd + "&processInstId=" + processInstId,
            data: "",
            type: "POST",
            dataType: "json",
            loadingText: 正在处理,
            alert: false,
            success: function (r) {
                if (r.result == "ok") {
                    if (typeof (r.data) != "undefined" && r.data.length > 0) {
                        getUserTransferList(participant, r.data, callback);
                        var buttons = [];
                        buttons.push({
                            text: 提交, cls: "blue", handler: function () {
                                var transferUserArray = new Array();
                                parent.$("#transferContent input[type='checkbox']:checked").each(function (index, value) {
                                    var transferUser = {};
                                    transferUser.firstUserId = $(value).attr("firstUserId"); //转交申请人
                                    transferUser.transferUserId = $(value).attr("transferUserId"); //转交接收人
                                    transferUserArray.push(transferUser);
                                });
                                parent.enableAll();
                                parent.$("#transferContent").dialog("close");
                                callback(transferUserArray);
                            }
                        });
                        buttons.push({
                            text: 取消, handler: function () {
                                parent.enableAll();
                                parent.$("#transferContent").dialog("close");
                            }
                        });
                        if (!isMobile) {
                            var tableContent = parent.$("#transferTable").find("tr").length;
                            if (tableContent > 0) {
                                parent.$("#transferContent input[type='checkbox']").each(function (index, value) {
                                    $(value).check();//初始化复选框
                                });
                                parent.disableAll();
                                parent.$("#transferContent").dialog({
                                    width: 800,
                                    height: 460,
                                    draggable: false,
                                    title: 工作移交,
                                    buttons: buttons,
                                    onClose: function () {
                                        parent.enableAll();
                                    }
                                });
                            } else {
                                //不弹出工作移交弹出框，直接提交
                                sendCallback(callback);
                            }
                        }
                    } else {
                        sendCallback(callback);
                    }
                } else if (r.result == "error") {
                    $.simpleAlert(r.msg, "error");
                }
            }
        });
    }
}

//根据个人转交设置,得到用户最终转交关系
function getUserTransferList(participant,data, callback) {
    var applicantUserArray = new Array(); //全部申请人
    var transferUserArray = new Array();  //全部转交接收人
    var userTransferArray = new Array();  //最终转交关系
    //1.遍历json放入数组
    $.each(data, function (index, item) {
        var applicantUserId = item.applicantUserId;
        var transferUserId = item.transferUserId;
        applicantUserArray.push(applicantUserId);
        transferUserArray.push(transferUserId);
    });
    //2.遍历json通过比较数组得到工作最终转交关系
    $.each(data, function (index, item) {
        var msg = "(";
        var transferUserId = item.transferUserId;
        var applicantUserId = item.applicantUserId;
        //在申请人数组中找转交接收人,如果存在则存在转交关系
        var isExistTransfer = $.inArray(transferUserId, applicantUserArray);
        if (isExistTransfer >= 0) { //存在转交关系
            msg += item.applicantUser + 移交给了 + item.transferUser + ",";
            var userTransfer = Object.assign({}, cycleSearchTransfer(applicantUserArray, transferUserArray, isExistTransfer, msg, data));
            userTransfer.firstUserId = applicantUserId;
            userTransferArray.push(userTransfer);
        } else {
            msg += item.applicantUser + 移交给了 + item.transferUser + ")";
            item.msg = msg;
            userTransferArray.push(item);
        }
    });
    //3.生成工作转交关系弹出框页面
    var contentHtml = "";
    $.each(userTransferArray, function (index, item) {
        var firstUserId = "";
        if (typeof (item.firstUserId) != 'undefined') {
            firstUserId = item.firstUserId;
        } else {
            firstUserId = item.applicantUserId;
        }
        if (participant.indexOf(firstUserId) > -1) {
            if (!isMobile) {
                contentHtml += "<tr><td style='width: 30%;border-top:1px solid #ffffff'><input class=\"awsui-checkbox\" style='margin-top: 8px;cursor: pointer;' id=\"transferCheckbox\" type=\"checkbox\" firstUserId=\"" + firstUserId + "\" transferUserId=\"" + item.transferUserId + "\">" +
                    "<label class=\"awsui-checkbox-label\" for='transferCheckbox'> <span userid=\"" + item.transferUserId + "\" class=\"awsui-user-profile owner\">" + item.transferUser + "</span></label></td>" +
                    "<td style='border-top:1px solid #ffffff'>" + item.msg + "</td></tr>";
            } else {
                contentHtml += "<li class=\"mui-table-view-cell mui-indexed-list-item mui-checkbox mui-right mui-transfer-li\" style=\"width:98%\">" +
                    "<div class=\"mui-address-li-div\"><img class=\"mui-address-img\" src=\"" + item.transferUserPhoto + "\"></div>" +
                    "<div class=\"mui-transfer-div\" style=\"line-height:21px;height:auto;\">" +
                    "<input name=\"transferCheckbox\" firstUserId=\"" + firstUserId + "\" transferUserId=\"" + item.transferUserId + "\"  type=\"checkbox\" class=\"mui-transfer-checkbox right6\" style='top: 17px' />" +
                    "<a class=\"mui-deparment-list-ellipsis\">" + item.transferUser + "<br /><span class=\"mui-transfer-user-extend\" style=\"white-space: normal;word-break: break-all;overflow: hidden;\">" + item.msg + "</span></a>";
            }
        }
    });

    if (!isMobile) {
        parent.$("#transferTable").empty();
        parent.$("#transferTable").append(contentHtml);
    } else {
        parent.$("#transfertableul").empty();
        parent.$("#transfertableul").append(contentHtml);
        if(contentHtml == ""){
            //没有工作转交，直接发送
            sendCallback(callback);
            return false;
        }
        parent.$("#MD_Div").hide();
        parent.$("#boItemNameSearch_div").html(parent.$("#mobileTransferDiv").html());
        parent.$("#boItemNameSearch_div").show();
        parent.$("#mobileTransferDiv").show();
        //mobile返回按钮回调
        parent.$("#chooseTransferBack").off("tap").on("tap", function () {
            chooseTransferBack();
            return false;
        });
        //mobile提交按钮回调
        parent.$("#chooseTransferorDone").off("tap").on("tap", function () {
            chooseTransferorDone(callback);
            return false;
        });
    }
}

//递归查找转交关系
function cycleSearchTransfer(applicantUserArray, transferUserArray, index, msg, transferData) {
    msg += transferData[index].applicantUser + 移交给了 + transferData[index].transferUser + ",";
    var isExistTransfer = $.inArray(transferData[index].transferUserId, applicantUserArray);
    if (isExistTransfer >= 0) { //存在转交关系
        return cycleSearchTransfer(applicantUserArray, transferUserArray, isExistTransfer, msg, transferData);
    } else {
        msg = msg.substring(0, msg.length - 1);
        transferData[index].msg = msg + ")";
        return transferData[index];
    }
}

function chooseTransferBack() {
    parent.$("#boItemNameSearch_div").hide();
    parent.$("#boItemNameSearch_div").html('');
    parent.$("#mobileTransferDiv").hide();
    parent.$("#MD_Div").show();
    parent.$('[name=MD-Toolbar]').find('button').removeAttr('disabled');
}

function chooseTransferorDone(callback) {
    var transferUserArray = new Array();
    parent.$('input[name="transferCheckbox"]:checked').each(function (index, value) {
        var transferUser = {};
        transferUser.firstUserId = $(value).attr("firstUserId"); //转交申请人
        transferUser.transferUserId = $(value).attr("transferUserId"); //转交接收人
        transferUserArray.push(transferUser);
    });
    callback(transferUserArray);
}

function sendCallback(callback) {
    var transferUserArray = new Array();
    callback(transferUserArray);
}