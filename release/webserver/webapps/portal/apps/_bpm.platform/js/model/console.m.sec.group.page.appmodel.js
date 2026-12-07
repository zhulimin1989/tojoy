$(document).ready(function() {
	//初始化toolbar
	initToolBar();
	//授权
	$("#btnSave").click(function() {
		execMyCommand(document.frmMain, 'CONSOLE_M_SEC_GROUP_APPMODEL_SAVE');
	});
	//刷新
	$("#btnRefresh").click(function() {
		execMyCommand(document.frmMain, 'CONSOLE_M_SEC_GROUP_APPMODEL_OPEN');
	});
	//全部选中
	$("#btnSelectAll").click(function() {
        selectList(document.frmMain,true);
	});
	//全部不选
	$("#btnSelectNone").click(function() {
        selectList(document.frmMain, '');
	});
	//添加
	$("#btnAdd").click(function() {
        openAddDialog();
    });

	renderNavListPanel();

    //搜索
    $("#systemPermiSearch").buttonedit({
        onLiveSearch: function (e) {
            searchPerInit(e);
        }
    });
});
function searchPerInit(e) {
    var key;
    if (window.event) {
        key = e.keyCode;
    } else if (e.which) {
        key = e.which;
    }
    if (key == 37 || key == 38 || key == 39 || key == 40) {
        return false;
    }
    var searchValue = $("#systemPermiSearch").val();
    if (searchValue.length >= 1) {//
        var isSearched=false;
        $(".systemDiv").each(function (index,ele) {
            $(ele).removeClass("showSearch");
           // $(ele).find(".nav-checkbox-label").removeClass("highLight");
            clearSelection($(".nav-checkbox-label"));//先清空一下上次高亮显示的内容；
            var title = $(ele).find(".nav-checkbox-label").text();
            if(title.indexOf(searchValue)>-1){
                $(ele).addClass("showSearch");
               // $(ele).find(".nav-checkbox-label").addClass("highLight");
                isSearched=true;
            }
        });
        if (!isSearched) {
            $(".navPanel").hide();
            $("#no-security").show();
			//$(".awsui-message-page").height($("#frmMain").height()-$("#toolbar").height()-20);
        }else{
            $(".navPanel").show();
            $("#no-security").hide();
            $(".showSearch").siblings().hide();
            $(".showSearch").show();
            highlight($(".nav-checkbox-label"),searchValue);
        }
    } else if (searchValue.length == 0 ) {
        clearSelection($(".nav-checkbox-label"));//先清空一下上次高亮显示的内容；
        $(".systemDiv").each(function (index,ele) {
            $(ele).show();
            $(".navPanel").show();
            $("#no-security").hide();
        });
    }

}
function highlight(target,searchWords){
    clearSelection(target);//先清空一下上次高亮显示的内容；
    var regExp = new RegExp(searchWords, 'g');//创建正则表达式，g表示全局的，如果不用g，则查找到第一个就不会继续向下查找了；
    target.each(function(){
        var html = $(this).html();
        var newHtml = html.replace(regExp, '<div class="highLight" >'+searchWords+'</div>');//将找到的关键字替换，加上highlight属性；
        $(this).html(newHtml);//更新文章；
    });
}

function clearSelection(target){
    target.each(function(){
        $(this).find('.highLight').each(function()//找到所有highlight属性的元素；
        {
            $(this).replaceWith($(this).html());//将他们的属性去掉；
        });
    });
}

function openAddDialog() {
    var pdlg = parent.parent.FrmDialog;
    var dlg = pdlg.open({
        width: 816,
        height: 500,
        id: "addSystemDlg",
        title: '添加',
        url: './w',
        data: {
            sid: $('input[name="sid"]').val(),
            cmd: 'CONSOLE_M_SEC_GROUP_APPMODEL_ADDSYSDLG_OPEN',
            groupId: document.frmMain.groupId.value
        },
		buttons:[{text:'确定',cls:"blue",handler:function(){
				dlg.win().saveAaddsysdlg();
                pdlg.close();
			}},{text:'取消',cls:"",handler:function(){
				//dlg.win().cancelAddsysdlg();
				pdlg.close();
			}}]
    });
}

/**
 * 渲染列表
 * @param sysIdArr 添加弹出框选中的子系统以及子系统下的菜单数据组
 */
function renderNavListPanel(sysIdArr) {
    var navArr = $("#navArr").text();
    if (navArr!="" && typeof navArr !="undefined"){
        navArr = $.parseJSON(navArr)[0];
    }
	if (typeof(sysIdArr)!="undefined"){
        navArr = sysIdArr;
	}else{
        $(".navPanel").empty();
	}
    var len = navArr.length;
	for (var i=0;i<len;i++) {
		var system = navArr[i];
        if (typeof(sysIdArr)!="undefined"){
            system = $.parseJSON(system);
        }
        var isExistSys  = $("#sys_table_"+system['id']).length;
        if(isExistSys>0){
            continue;
        }
		/*console.log("子系统-----》"+system);
        console.log(system);*/
        var isManagerS = system['isManager']?"checked":"";
        var isActivityS = system['activity'];
        var disabledS = isActivityS ? "":"disabled";
        var titleS = "";
        if (!isActivityS){
            titleS = "该功能菜单所在子系统已经被关闭";
        }
		var directory = system['directory'];
        var isCollapse = (typeof directory =="undefined")||directory.length==0?"block":"none";
		//最外层子系统
		var systemDiv = $('<div class="systemDiv"></div>');
        <!--收起效果-->
    	var collapsediv = $('<div class="collapsediv" style="display: '+isCollapse+';"></div>');
        var systemNavName = $('<div class="systemNavName" title="'+titleS+'"></div>');
        var systemNavCheckbox = $('<input class="nav-checkbox systemNavCheckbox navcheckbox" id="'+system['id']+'" value="'+system['id']+'" type="checkbox" '+isManagerS+' '+disabledS+'/> <label class="nav-checkbox-label '+disabledS+'">'+htmlEncode(system['nameI18N'])+'</label>');
        var unfoldicon = $('<div class="unfoldicon"><span><i class="awsui-iconfont" style="color: #ACACAD;">&#xe62b;</i></span></div>');
        systemDiv.append(collapsediv.append(systemNavName.append(systemNavCheckbox)).append(unfoldicon));
        <!--展开效果-->
		if (isCollapse=="block") {//如果没有二级目录则不显示展开的table
            $(".navPanel").append(systemDiv);
        	continue;
		}
		var table = $('<table id="sys_table_'+system['id']+'" class="expandTable" style="display: '+(isCollapse=="none"?"":"none")+'"  width="100%" border="0" cellpadding="0" cellspacing="0" align="center"></table>');
        systemDiv.append(table);
        var tbody = $('<tbody></tbody>');
		var tr = $('<tr></tr>');
        <!--左侧子系统菜单-->
		var td_left = $('<td class="left_td" align="center"></td>');
		var icon96 = system['icon96']==""?"../console/images/logo256.png":system['icon96'];
        var systemNavIcon = $('<div class="systemNavIcon"><img style="width:20%;" src="'+icon96+'"/></div>');
		
		//判断是否是iconFont,兼容历史icon
		var iconFontCode = system['iconFontCode'];
		if (typeof (iconFontCode)!="undefined" && iconFontCode!=""){
			systemNavIcon =$('<div class="systemNavIcon"><i class="awsui-iconfont" style="font-size: 55px;color: '+system['iconFontColor']+';">'+iconFontCode+'</i></div>');
		}
        
        var systemNavName_expand = $('<div class="systemNavName_expand" title="'+titleS+'"> </div>');
        var systemNavCheckbox = $('<input class="nav-checkbox systemNavCheckbox navcheckbox" id="system0_'+system['id']+'" value="'+system['id']+'" type="checkbox" '+isManagerS+' '+disabledS+'/><label class="nav-checkbox-label '+disabledS+'">'+htmlEncode(system['nameI18N'])+'</label>');
        systemNavName_expand.append(systemNavCheckbox);

        var unfoldicon_expand = $('<div class="unfoldicon_expand"></div>');
        var collapseicon = $('<span class="collapseicon"><i class="awsui-iconfont" style="font-size: 12px;color: #cecece;">&#58922;</i></span><span class="collapsetxt">点击收起</span>');
        unfoldicon_expand.append(collapseicon);

        td_left.append(systemNavIcon).append(systemNavName_expand).append(unfoldicon_expand);
        <!--右侧目录-->
		var td_right = $('<td class="right_td"></td>');
		//第二层目录菜单
		if ((typeof directory) !="undefined") {
            var dirLen = directory.length;
            for(var d=0;d<dirLen;d++){
                var directoryModel = directory[d];
                var isManagerD = directoryModel['isManager']?"checked":"";
                var isActivityD = directoryModel['activity'];
                var disabledD = isActivityS&&isActivityD?"":"disabled";
                var titleD = "";
                if (!isActivityS||!isActivityD) {
                    if (!isActivityD){
                        titleD = "该功能目录已经被关闭";
                    }
                    if (!isActivityS){
                        titleD = "该功能菜单所在子系统已经被关闭";
                    }
                }
                /*console.log("目录 -----》"+directoryModel);
                console.log(directoryModel);*/
                var functionArr = directoryModel["function"];
                var dirnavdiv = $('<div class="dirnavdiv"> </div>');
                var dirNavName = $('   <div class="dirNavName" title="'+titleD+'"> </div>');
                var dirNavCheckbox = $('<input class="nav-checkbox dirNavCheckbox navcheckbox" id="'+directoryModel['id']+'" pid="system0_'+system['id']+'" value="'+directoryModel['id']+'" type="checkbox" '+isManagerD+' '+disabledD+'/><label class="nav-checkbox-label '+disabledD+'" for="checkboxClick000">'+htmlEncode(directoryModel['nameI18N'])+'</label>');
                dirnavdiv.append(dirNavName.append(dirNavCheckbox));
                td_right.append(dirnavdiv);

                //第三层功能菜单
				if ((typeof functionArr) !="undefined") {
                    var funLen = functionArr.length;
                    var functiondiv = $('<div class="functiondiv">');
                    td_right.append(functiondiv);
                    for (var f=0;f<funLen;f++){
                        var functionModel = functionArr[f];
                        var isManagerF = functionModel['isManager']?"checked":"";
                        var isActivityF = functionModel['activity'];
                        var disabledF = isActivityS&&isActivityD&&isActivityF ? "":"disabled";
                        var titleF =htmlEncode(functionModel['nameI18N'])+"</br>";// functionModel['nameI18N']+"</br>";
                        if (!isActivityS||!isActivityD||!isActivityF) {
                            if (!isActivityF){
                                titleF = "该功能菜单已经被关闭";
                            }
                            if (!isActivityD){
                                titleF = "该功能菜单所在的目录已经被关闭";
							}
                            if (!isActivityS){
                                titleF = "该功能菜单所在子系统已经被关闭";
                            }
                        }
                        /*console.log("功能 -----》"+functionModel);
                        console.log(functionModel);*/
						/*是否显示仅存储类型的DW的可新建*/
						var showDWSec = functionModel['showDWSec'];
						//功能菜单宽度
						var funcNavCheckboxLabelCls = showDWSec==false?"funcNavCheckboxLabel":"funcNavCheckboxLabel2";
                        var funNavName = $('<div class="funNavName" title="'+titleF+'"> </div>') ;
                        var funCheckbox = $('<input class="nav-checkbox funcNavCheckbox navcheckbox" id="'+functionModel['id']+'" pid="'+directoryModel['id']+'" value="'+functionModel['id']+'" type="checkbox" '+isManagerF+' '+disabledF+'/> <label class="nav-checkbox-label '+funcNavCheckboxLabelCls+' '+disabledF+'" for="'+functionModel['id']+'">'+(htmlEncode(functionModel['nameI18N']))+'</label>');
                        funNavName.append(funCheckbox);

                        /*仅存储类型的DW是否可新建*/
                        if (showDWSec) {
                            var startTxt = "可增删";
                            var processGroupId = functionModel['processGroupId'];
                            var processDefId = functionModel['processDefId'];
                            var isHaveDWsec = functionModel['isHaveDWsec']?"checked":"";
                            var isStartCheckbox = $('<input class="nav-checkbox DWSecCheckbox" pid="'+functionModel['id']+'" processGroupId="'+processGroupId+'" processDefId="'+processDefId+'" value="'+processDefId+'" type="checkbox" '+isHaveDWsec+' '+disabledF+'/> <label class="nav-checkbox-label '+disabledF+'" style="color:#b39920" for="'+functionModel['id']+'">'+startTxt+'</label>');
                            funNavName.append(isStartCheckbox);
                        }

                        functiondiv.append(funNavName);
                    }
				}
            }
            table.append(tbody.append(tr.append(td_left).append(td_right)));
		}
        $(".navPanel").append(systemDiv);
		if (!isSuperMaster) {
			$(".navPanel").find("input[type = 'checkbox']").attr("disabled", "disabled");
		}
	}

	//无数据消息提示
    if ($(".systemDiv").length == 0) {
        $("#no-security").show();
    }else{
        $("#no-security").hide();
    }

    //没有目录则不显示下拉icon
    $(".collapsediv").each(function(){
        var that = $(this);
        if (that.next().length<=0){
            that.find(".unfoldicon").hide();
        }
    });

    //点击展开
    expandEvent();

    //点击收起
    collapseEvent();

    //子系统菜单checkbox改变事件
    $(".systemNavCheckbox").change(function(event){
        systemNavCheckboxEvent($(this));
        event.stopPropagation();
    });
    //目录菜单checkbox改变事件
    $(".dirNavCheckbox").change(function(event){
        dirNavCheckboxEvent($(this));
        event.stopPropagation();
    });
    //功能菜单checkbox改变事件
    $(".funcNavCheckbox").change(function(event){
        funcNavCheckboxEvent($(this));
        event.stopPropagation();
    });
    //DW仅存储增删权限
	$(".DWSecCheckbox").change(function(event){
		DWSecCheckboxEvent($(this));
		event.stopPropagation();
	});
}

function systemNavCheckboxEvent(target) {
    var id = target.attr("id");
	var checked = target.prop("checked");
    var sysId = target.val();//Bug #50430 注意收起的div的checkbox
    var $checkbox = $(".right_td").find(".dirNavCheckbox[pid="+id+"]");
    if(checked){
        $checkbox.prop("checked",true);
        $("#"+sysId).prop("checked",true);
    }else{
        $checkbox.prop("checked",false);
        $("#"+sysId).prop("checked",false);
    }
    //联动目录
	$checkbox.change();
}
function dirNavCheckboxEvent(target) {
    var id = target.attr("id");
	var checked = target.prop("checked");
    //该目录下所有的功能菜单
    var $checkbox = $(".functiondiv").find(".funcNavCheckbox[pid="+id+"]");
	//该目录所在子系统
	var sysId =  target.attr("pid");
	var $sysCheckbox = $(".left_td").find(".systemNavCheckbox[id="+sysId+"]");
    if(checked){
        $checkbox.prop("checked",true);
		$sysCheckbox.prop("checked",true);
    }else{
        $checkbox.prop("checked",false);
		//如果该功能菜单没有选中，则取消仅存储DW的增删权限选中状态
		var funcId = $checkbox.attr("id");
		var $dwCheckbox = $(".right_td").find(".DWSecCheckbox[pid="+funcId+"]");
		$dwCheckbox.prop("checked",false);
    }
}
function funcNavCheckboxEvent(target) {
	var id = target.attr("id");
    var pid = target.attr("pid");
	var checked = target.prop("checked");
    //该功能菜单所在目录
    var $checkbox = $(".right_td").find(".dirNavCheckbox[id="+pid+"]");
    //该功能菜单所在子系统
    var sysId = $checkbox.attr("pid");
    var $sysCheckbox = $(".left_td").find(".systemNavCheckbox[id="+sysId+"]");
    if(checked){
		$checkbox.prop("checked",true);
        $sysCheckbox.prop("checked",true);
    }else{
    	//如果该功能菜单没有选中，则取消仅存储DW的增删权限选中状态
		var $dwCheckbox = $(".right_td").find(".DWSecCheckbox[pid="+id+"]");
		$dwCheckbox.prop("checked",false);
	}
}
function DWSecCheckboxEvent(target) {
	var pid = target.attr("pid");
	var checked = target.prop("checked");
	//该增删权限所关联的功能菜单
	var $checkbox = $(".right_td").find(".funcNavCheckbox[id="+pid+"]");
	//该功能菜单所在目录
	var dirId = $checkbox.attr("pid");
	var $dirCheckbox = $(".right_td").find(".dirNavCheckbox[id="+dirId+"]");
	//该功能菜单所在子系统
	var sysId = $dirCheckbox.attr("pid");
	var $sysCheckbox = $(".left_td").find(".systemNavCheckbox[id="+sysId+"]");
	if(checked){
		$checkbox.prop("checked",true);
		$dirCheckbox.prop("checked",true);
		$sysCheckbox.prop("checked",true);
	}
}
function expandEvent() {
	$(".collapsediv").off("click").on("click",function(e){
		var target = $(this);
		//没有目录菜单的点击不展开
		if (target.next().length<=0){
			return false;
		}
        target.hide();
        target.next().show();
        e.stopPropagation();
	});
}
function collapseEvent() {
    $(".unfoldicon_expand").unbind("click").bind("click",function(){
        var target = $(this);
        target.parent().parent().parent().parent().parent().find(".expandTable").hide();
        target.parent().parent().parent().parent().parent().find(".collapsediv").show();
    });
}
function initToolBar() {
	if (isSuperMaster) {
		$('#btnSave').attr("style", "display:");
	}
}

function execMyCommand(form, mycmd) {
	$.simpleAlert("","loading");
	form.cmd.value = mycmd;
	if (mycmd == 'CONSOLE_M_SEC_GROUP_APPMODEL_SAVE') {
		form.securityList.value = getSelectChecked(form);
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			alert: false,
			data: {
				sid: frmMain.sid.value,
				cmd: mycmd,
				securityList: form.securityList.value,
				groupId: form.groupId.value
			},
			ok: function (r) {
				location.href = encodeURI("./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_APPMODEL_OPEN&groupId=" + form.groupId.value);
			},
			err: function (r) {
				if (r.result == "error") {
					$.simpleAlert(r.msg + ":该权限组已被删除，请重新创建", "warning", "2000");
					setTimeout(function () {
						var index = parent.parent.tabs_.tabContainer.find(".current").attr("index");
						parent.parent.tabs_.closeTab(index);
					}, 2000);
					return false;
				}
				$.simpleAlert(r.msg, "info", 2000, {
					callback: function () {
						location.href = encodeURI("./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_MOBILEAPP_OPEN&groupId=" + form.groupId.value);
					}
				});
			},
			error: function (d) {
				alert(d);
			}
		});
	} else {
		$.simpleAlert('已刷新', "info", 1000, {
			model : true,
			callback : function() {
				form.target = "_self";
				form.submit();
				disableAll(form);
			}
		});
	}
}

function selectList(form, checkflag) {
	for (var i = 0; i < form.elements.length; i++) {
		if (!form.elements[i].disabled)
			form.elements[i].checked = checkflag;
	}
}
function getSelectChecked() {
	var selected = {};
	selected.navselected = getNavSelectChecked();
	selected.dwselected = getDWSelectChecked();
	if (!$.isEmptyObject(selected))
		return JSON.stringify(selected);
	else
		return "";
}
function getNavSelectChecked(){
	var result = [];
	$(".navcheckbox").each(function(index,ele){
		var obj = {};
		obj.id = ele.value;
		obj.isChecked = ele.checked;
		result.push(obj);
	});
	return JSON.stringify(result);
}

function getDWSelectChecked(){
	var result = [];
	$(".DWSecCheckbox").each(function(index,ele){
		var obj = {};
		obj.id = ele.value;
		obj.isChecked = ele.checked;
		result.push(obj);
	});
	return JSON.stringify(result);
}
function htmlEncode(str){
	var RexStr = /\<|\>|\"|\'|\&|\s+/g;
	str = str.replace(RexStr, function (MatchStr) {
		switch (MatchStr) {
			case "<":
				return "&lt;";
				break;
			case ">":
				return "&gt;";
				break;
			case "\"":
				return "&quot;";
				break;
			case "'":
				return "&#39;";
				break;
			case "&":
				return "&amp;";
				break;
			case " ":
				return "&nbsp;";
				break;
			default:
				return "&nbsp;";
				break;
		}
	});
	if(str.indexOf("undefined")>0){
		str = str;
	}
	return str;
}
