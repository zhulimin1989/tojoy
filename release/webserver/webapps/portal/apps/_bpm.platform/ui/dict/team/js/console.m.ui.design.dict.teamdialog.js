$(document).ready(function() {
	//初始化页签高度
	var framH = window.innerHeight - 41;
	if (!$.browser.isMobile) {
		$("#commonTable,#personTable").height(framH);
	}
	function stopPropagation(e){
	    e=window.event||e;
	    if(document.all){  //只有ie识别
	        e.cancelBubble=true;
	    }else{
	        e.stopPropagation();
	    }
	}
	//鼠标滚动事件
	$('#commonTable,#personTable').mousewheel(function (e) {
		stopPropagation(e);
    });
	
    //私人小组弹出框
    $('#manager').hide();
    //公共,私人小组单选按钮
    $("#content input[name=\"teamrad\"]").on("ifChecked", function() {
        $('#' + boItemName + 'VAL', parent.document).val($(this).attr('tname'));
        $('#' + boItemName, parent.document).val($(this).val());
        window.parent.FrmDialog.close();
    });
    function showMang(){
    	if($("#personId").hasClass("active")){
			$('#manager').css('display', 'inline-block');
    	}
    }
    showMang();
    //管理按钮操作
    $('#manager').off('click').on('click', function() {
        window.open('./w?sid=' + sid + '&cmd=CLIENT_M_ORG_TEAM_MANAGER');
    });
	$("#checkAll").on("ifChanged", function () {
		if ($(this).prop("checked")) {
			$("td.t_check  input[type=checkbox]").check("check");
		} else {
			$("td.t_check  input[type=checkbox]").check("uncheck");
		}
	});
    /*新增团队dialog*/
    $('#add').off('click').on('click', function() {
		$("#addTeamDia").dialog({
            title: 新增群组,
            width: 550,
            buttons: [{
                text: 确定,
                cls: 'blue',
                handler: function() {
                    var newName = $('#addTeamName').val();
                    var flag = true;
                    if (newName == "") {
                        flag = false;
                        $.simpleAlert(群组名称不允许为空);
                    }
                    var ptid = $('#tpid').val();
                    if (flag) {
                        disableAll();
                        awsui.ajax.request({
                            type: "POST",
                            url: "./jd",
                            data: {
                                team_id: "",
                                team_name: $('#addTeamName').val(),
                                pteam_id:ptid,
                                sid: sid,
                                cmd: 'CLIENT_M_ORG_TEAM_MANAGER_ADDORUPDATE'
                            },
                            ok: function(r) {
                            	 $.simpleAlert(保存成功,'ok');
                              	setTimeout(function(){
                                    window.location.href = './w?sid=' + sid + '&cmd=CLIENT_M_ORG_TEAM_MANAGER';
                              	},500);
                                //请求处理成功
                            },
                            err: function(r) {
                                enableAll();
                                //$.simpleAlert(团队名称不允许重复);
                            }
                        });
                    }
                }
            }]
        });
    });
    /*删除团队*/
    $('#remove').off('click').on('click', function() {
        var teamIds = '';
        $('.team_manager input[type="checkbox"]:checked').each(function() {
            teamIds += $(this).val() + ' ';
        });
        if (teamIds.trim().length == 0) {
			$.simpleAlert(请选择要删除的记录);
        } else {
            $.confirm({
                title: 提示,
				content: 确定要删除吗,
                onConfirm: function() {
                    awsui.ajax.request({
                        type: 'POST',
                        url: './jd',
                        data: {
                            teamIds: teamIds,
                            cmd: 'CLIENT_M_ORG_TEAM_MANAGER_DELETE',
                            sid: sid
                        },
                        ok: function(r) {
                            window.location.href = './w?sid=' + sid + '&cmd=CLIENT_M_ORG_TEAM_MANAGER';
                        },
                        err: function() {
                            alert('error');
                        }
                    });
                }
            });
        }
    });

    /*删除团队成员*/
    $("#perremove").off('click').on('click', function() {
        var userIds = '';
        $('.personTab input[type="checkbox"]:checked').each(function() {
            userIds += $(this).val() + ' ';
        });
        if (userIds.trim().length == 0) {
            $.simpleAlert(删除选项不允许为空);
        } else {
            $.confirm({
                title: 提示,
				content: 确定要删除吗,
                onConfirm: function() {
                    awsui.ajax.request({
                        type: 'post',
                        url: './jd',
                        data: {
                            sid: sid,
                            cmd: 'CLIENT_M_ORG_TEAM_MANAGER_MEMBER_DEL',
                            team_id: nowTeamId,
                            user_id: userIds,
                        },
                        ok: function(r) {
                            window.location.href = './w?sid=' + sid + '&cmd=CLIENT_M_ORG_TEAM_MANAGER_MEMBER_PAGE&teamid=' + nowTeamId + '';
                        },
                        err: function() {
                            alert('err');
                        }
                    });
                },
                onCancel: function() {}
            });
        }
    });
    /*新增团队成员*/
    var options = {
		callback: function () {
			var member_user = $("#team_address").val();
			if (member_user != '') {
				awsui.ajax.request({
					type: 'POST',
					url: './jd?sid=' + sid + '&cmd=CLIENT_M_ORG_TEAM_MANAGER_MEMBER_ADD',
					data: 'team_id=' + nowTeamId + '&member_user=' + $("#team_address").val(),
					success: function (msg) {
						if (msg.result == 'ok') {
							window.location.href = './w?sid=' + sid + '&cmd=CLIENT_M_ORG_TEAM_MANAGER_MEMBER_PAGE&teamid=' + nowTeamId + '';
						}
					}
				});
			}
		},
        filter: {
            "addressSetting": {
                "choiceType": "multiple",
                "delimiter": " ",
                "filterClass": "",
                "isDisplayMap": false,
                "isDisplayOtherMap": false,
                "layerFrom": "",
                "layerTo": "",
                "leafType": "user",
                "range": "department",
                "rootDetpId": ""
            },
            "addressType": "user",
            "isAdvMode": true,
            "sourceField": "UID",
            "targetField": "team_address"
        }
    }
	if ($("#team_address").length > 0) {
		$("#team_address").address(options);
	} // 调用地址簿}
	$('#peradd').off('click').on('click', function () {
		
         $('#team_address').next().click();
    });
	// $("#team_address").off("blur").on("blur", function() { // 给地址簿注册一个失去焦点事件
	//
	// });

    /*返回至团队界面操作*/
    $("#perreturn").off('click').on('click', function() {
        window.location.href = './w?sid=' + sid + '&cmd=CLIENT_M_ORG_TEAM_MANAGER';
    });
    
    /*-------------移动端代码-----------------*/
    //单选按钮  移动端
    $('.mui-team-rad').off('click').on('click',function(){
	   	 showval = $(this).attr('tname');
	   	 hisval = $(this).val();
   });

    
    //给字母填加点击事件
//    $('#presonNav').off('click').on('click',function(){
//    	var hei = $("#commonTable").height();
//    	mui('.mui-scroll-wrapper').scroll().scrollTo(0,-hei,100);//100毫秒滚动到顶
//    });
//    $('#commomNav').off('click').on('click',function(){
//    	mui('.mui-scroll-wrapper').scroll().scrollTo(0,0,100);//100毫秒滚动到顶
//    });
    //父团队
	// $("#tpname").buttonedit({
	// 	iconCls:"icon-address",
	// });
	var opt = { //添加
		filter : {
		    addressSetting:{
		       	range:"team",
		        choiceType:"single",
		        leafType:"team",
		        rootDetpId : "private"
		    },
		    sourceField:"TEAMNAME,TEAMID",
		    targetField:"tpname,tpid",
		},
	    inDialog : true
	};
	if ($("#tpname").length > 0) {
		$("#tpname").address(opt);// 调用地址簿
	}
});

//清空数据
function clearTeamVal(boItemName,type){
	if(type=='multiple'){
    	$(".mui-team-chk").check("option", "checked", false);
    	
	}else{
		$(".mui-team-rad").check("option", "checked", false);
		showval = '';
  	    hisval = '';
	}
}

/*more按钮事件*/
function pop(obj, pid) {
		var showp = obj.parentNode.nextSibling;
		//$(showp).show();
		if($(showp).css('display') == 'none') {
			$(showp).fadeIn('normal', null, function() {
				$(showp).addClass('popshow');
				$(document).off("click.close").on("click.close", function(e){
					if($(showp).hasClass('popshow')) {
						$(showp).hide().removeClass('popshow');
					}
				});
			});
		} else {
			$(showp).hide().removeClass('popshow');
		}
}

/*tab标签change事件*/
function onchange(tab, newTabId) {
    if (newTabId == "tab1") {
        $('#manager').hide();
    } else {
		$('#manager').css('display', 'inline-block');
    }
}

var hisval='';
var showval='';

function setRadio(){
	if(hisval==''){
		hisval = $('.mui-team-rad:checked').val();
		showval =  $('.mui-team-rad:checked').attr('tname');
	}
	 $('#' + boItemName + 'VAL', parent.document).val(showval);
     $('#' + boItemName, parent.document).val(hisval);
}

function getTeamValue(boItemName, config) {
        var selimiter = config.teamSetting.selimiter;
        var tarHidVal = '';
        var tarShowVal = '';
        $('#commonTable input[type="checkbox"]:checked').each(function() {
            if (selimiter == ',') {
                tarShowVal += $(this)[0].name + ','
            } else {
                tarShowVal += $(this)[0].name + ' '
            }
            tarHidVal += $(this).val() + selimiter;
        });
        $('#personTable input[type="checkbox"]:checked').each(function() {
            if (selimiter == ',') {
                tarShowVal += $(this)[0].name + ','
            } else {
                tarShowVal += $(this)[0].name + ' '
            }
            tarHidVal += $(this).val() + selimiter;
        });
        tarHidVal = tarHidVal.substring(0, tarHidVal.length - 1);
        tarShowVal = tarShowVal.substring(0, tarShowVal.length - 1)
        $('#' + boItemName + 'VAL', parent.document).val(tarShowVal);
        $('#' + boItemName, parent.document).val(tarHidVal);
    }
    /*修改团队*/
function execMyCommand(teamid, tname) {
    $("#changeTeamName").val(tname);
    $("#changeTeamDia").dialog({
        title: 修改群组,
        width: 550,
        buttons: [{
            text: 确定,
            cls: 'blue',
            handler: function() {
                awsui.ajax.request({
                    type: 'post',
                    url: './jd',
                    data: {
                        sid: sid,
                        cmd: 'CLIENT_M_ORG_TEAM_MANAGER_ADDORUPDATE',
                        teamid: teamid,
                        team_name: $("#changeTeamName").val()
                    },
                    ok: function(r) {
                    	 $.simpleAlert(修改成功,'ok');
                     	setTimeout(function(){
                            window.location.href = './w?sid=' + sid + '&cmd=CLIENT_M_ORG_TEAM_MANAGER';
                     	},500);
                    },
                    err: function() {
                        alert('err');
                    }
                });
            }
        }]
    });
}

/*排序*/
function memberOrder(membId, tmpcmd) {
    awsui.ajax.request({
        type: 'post',
        url: './jd',
        data: {
            sid: sid,
            cmd: tmpcmd,
            team_id: nowTeamId,
            teamMemberId: membId
        },
        ok: function() {
            window.location.href = './w?sid=' + sid + '&cmd=CLIENT_M_ORG_TEAM_MANAGER_MEMBER_PAGE&teamid=' + nowTeamId + '';
        },
        err: function() {
            alert('err');
        }
    });
}

/*管理成员信息*/
function showPersons(teamid) {
    window.open('./w?sid=' + sid + '&cmd=CLIENT_M_ORG_TEAM_MANAGER_MEMBER_PAGE&teamid=' + teamid + '');
}

/*AC权限*/
function openAC(teamId, resourceName) {
    var dlg = FrmDialog.open({
        title: 共享群组,
        width: 700,
        height: 380,
        url: "./w",
        data: {
            sid: sid,
            cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
            resourceId: teamId, //业务对象Id
            resourceType: "platform.shareTeam" //注册的AC资源类型，全局不重复
        },
        buttons: [{
            text: 添加,
            cls: "blue",
            handler: function() {
                dlg.win().saveAC();
            }
        }, {
            text: 关闭,
            handler: function() {
                dlg.close();
            }
        }]
    });
    
    //移动端 确定操作
}
