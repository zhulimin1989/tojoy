$(document).ready(function(){
	
	$("#btnRefresh").click(function(){
		execMyCommand(frmMain, 'CONSOLE_M_ORG_USERSECURITY_SECURITYLIST_OPEN');
		return false;
	});
	renderNavListPanel();
});
/**
 * 渲染列表
 * @param sysIdArr 添加弹出框选中的子系统以及子系统下的菜单数据组
 */
function renderNavListPanel() {
	var navArr = $("#navArr").text();
	if (navArr!="" && typeof navArr !="undefined"){
		navArr = $.parseJSON(navArr);
	}
	$(".navPanel").empty();
	var len = navArr.length;
	for (var i=0;i<len;i++) {
		var system = navArr[i];
		/*console.log("子系统-----》"+system);
        console.log(system);*/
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
		var systemNavCheckbox = $('<label class="nav-checkbox-label '+disabledS+'">'+htmlEncode(system['nameI18N'])+'</label>');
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
		var systemNavCheckbox = $('<label class="nav-checkbox-label '+disabledS+'">'+htmlEncode(system['nameI18N'])+'</label>');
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
				var iconfont_ok = $('<i class="awsui-iconfont" style="font-size:12px;color:#5aa55a;margin-left: 3px;vertical-align: middle;">&#xe639;</i>');
				var dirNavName = $('   <div class="dirNavName" title="'+titleD+'"> </div>');
				var dirNavCheckbox = $('<label class="nav-checkbox-label '+disabledD+'" for="checkboxClick000">'+htmlEncode(directoryModel['nameI18N'])+'</label>');
				dirnavdiv.append(iconfont_ok).append(dirNavName.append(dirNavCheckbox));
				td_right.append(dirnavdiv);
				
				//第三层功能菜单
				if ((typeof functionArr) !="undefined") {
					var funLen = functionArr.length;
					var functiondiv = $('<div class="functiondiv">');
					td_right.append(functiondiv);
					for (var f=0;f<funLen;f++){
						var functionModel = functionArr[f];
						var isActivityF = functionModel['activity'];
						var disabledF = isActivityS&&isActivityD&&isActivityF ? "":"disabled";
						var titleF = "";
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
						var funNavName = $('<div class="funNavName" title="'+titleF+'"> </div>') ;
						var funCheckbox = $(' <label class="nav-checkbox-label funcNavCheckboxLabel '+disabledF+'" for="'+functionModel['id']+'">'+htmlEncode(functionModel['nameI18N'])+'</label>');
						funNavName.append(funCheckbox);
						iconfont_ok = $('<i class="awsui-iconfont" style="font-size:12px;color:#5aa55a;vertical-align: middle;">&#xe639;</i>');
						functiondiv.append(funNavName.prepend(iconfont_ok));
					}
				}
			}
			table.append(tbody.append(tr.append(td_left).append(td_right)));
		}
		$(".navPanel").append(systemDiv);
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
function execMyCommand(form, mycmd) {
	$.simpleAlert(已刷新, "info",1000,{model:true,callback:function(){
		form.cmd.value = mycmd;
		form.target = "_self";
		form.submit();
		disableAll(form);
	}});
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