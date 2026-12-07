$(document).ready(function() {
	//初始化toolbar
	initToolBar();
	//授权
	$("#btnSave").click(function() {
		if ($("#btnSave")[0].className.indexOf("disable") > -1)
			return;
		saveProcessSec();
	});
	//刷新
	$("#btnRefresh").click(function() {
		execMyCommand(document.frmMain, 'CONSOLE_M_SEC_GROUP_WORKFLOWLIST');
	});
	//全部选中
	$("#btnSelectAll").click(function() {
		selectList(document.frmMain, 'checked');
	});
	//全部不选
	$("#btnSelectNone").click(function() {
		selectList(document.frmMain, '');
	});
	
	//添加
	$("#btnAdd").click(function() {
		openAddDialog();
	});
	
	renderProcessListPanel();
	
	//搜索
	$("#processPermiSearch").buttonedit({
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
	var searchValue = $("#processPermiSearch").val();
	if (searchValue.length >= 1) {//
		var isSearched=false;
		$(".systemDiv").each(function (index,ele) {
			$(ele).removeClass("showSearch");
			clearSelection($(".nav-checkbox-label"));//先清空一下上次高亮显示的内容；
			var title = $(ele).find(".nav-checkbox-label").text();
			if(title.indexOf(searchValue)>-1){
				$(ele).addClass("showSearch");
				isSearched=true;
			}
		});
		if (!isSearched) {
			$(".appArrDataPanel").hide();
			$("#no-security").show();
			$(".awsui-message-page").height($("#frmMain").height()-$("#ptoolbar").height()-20);
		}else{
			$(".appArrDataPanel").show();
			$("#no-security").hide();
			$(".showSearch").siblings().hide();
			$(".showSearch").show();
			highlight($(".nav-checkbox-label"),searchValue);
		}
	} else if (searchValue.length == 0 ) {
		clearSelection($(".nav-checkbox-label"));//先清空一下上次高亮显示的内容；
		$(".systemDiv").each(function (index,ele) {
			$(ele).show();
			$(".appArrDataPanel").show();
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
	var pdlg =  parent.parent.FrmDialog;//top.window.FrmDialog;
	var dlg = pdlg.open({
		width: 816,
		height: 500,
		id: "addProcessDlg",
		title: '添加',
		url: './w',
		data: {
			sid: $('input[name="sid"]').val(),
			cmd: 'CONSOLE_M_SEC_GROUP_WORKFLOWLIST_ADDDLG_OPEN',
			groupId: document.frmMain.groupId.value
		},
		buttons:[{text:'确定',cls:"blue",handler:function(){
				dlg.win().saveAddAppsdlg();
				pdlg.close();
			}},{text:'取消',cls:"",handler:function(){
				pdlg.close();
			}}]
	});
}

/**
 * 渲染列表
 * @param appIdArr 添加弹出框选中的应用以及应用下的流程数据组
 */
function renderProcessListPanel(appIdArr) {
	var appArrData = $("#appArrData").text();
	if (appArrData!="" && typeof appArrData !="undefined"){
		appArrData = $.parseJSON(appArrData);
	}
	if (typeof(appIdArr)!="undefined"){
		appArrData = appIdArr;
	}else{
		$(".appArrDataPanel").empty();
	}
	var len = appArrData.length;
	for (var i=0;i<len;i++) {
		var appModel = appArrData[i];
		if (typeof(appIdArr)!="undefined"){
			appModel = $.parseJSON(appModel);
		}
		/*console.log("子系统-----》"+system);
        console.log(system);*/
		
		var processCategories = appModel['processCategories'];
		var isCollapse = (typeof processCategories =="undefined")||processCategories.length==0?"block":"none";
		//最外层应用
		var systemDiv = $('<div class="systemDiv"></div>');
		<!--收起效果-->
		var collapsediv = $('<div class="collapsediv" style="display: '+isCollapse+';"></div>');
		var systemNavName = $('<div class="systemNavName"></div>');
		var systemNavCheckbox = $(' <label class="nav-checkbox-label">'+appModel['appName']+'</label>');
		var unfoldicon = $('<div class="unfoldicon"><span><i class="awsui-iconfont" style="color: #ACACAD;">&#xe62b;</i></span></div>');
		systemDiv.append(collapsediv.append(systemNavName.append(systemNavCheckbox)).append(unfoldicon));
		<!--展开效果-->
		var table = $('<table id="sys_table_'+appModel['appId']+'" class="expandTable" style="display: '+(isCollapse=="none"?"":"none")+'"  width="100%" border="0" cellpadding="0" cellspacing="0" align="center"></table>');
		systemDiv.append(table);
		var tbody = $('<tbody></tbody>');
		var tr = $('<tr></tr>');
		<!--左侧应用-->
		var td_left = $('<td class="left_td" align="center"></td>');
		var icon96 = appModel['icon96']==""?"../console/images/logo256.png":appModel['icon96'];
		var systemNavIcon = $('<div class="systemNavIcon"><img style="width:20%;" src="'+icon96+'"/></div>');
		
		//判断是否是iconFont,兼容历史icon
		var iconFontCode = appModel['iconFontCode'];
		if (typeof (iconFontCode)!="undefined" && iconFontCode!=""){
			systemNavIcon =$('<div class="systemNavIcon"><i class="awsui-iconfont" style="font-size: 55px;color: '+appModel['iconFontColor']+';">'+iconFontCode+'</i></div>');
		}
		
		
		var systemNavName_expand = $('<div class="systemNavName_expand"> </div>');
		var systemNavCheckbox = $('<input class="nav-checkbox systemNavCheckbox navcheckbox" id="appId_'+appModel['appId']+'" value="'+appModel['appId']+'" type="checkbox" checked '+'/><label class="nav-checkbox-label">'+appModel['appName']+'</label>');
		systemNavName_expand.append(systemNavCheckbox);
		
		var unfoldicon_expand = $('<div class="unfoldicon_expand"></div>');
		var collapseicon = $('<span class="collapseicon"><i class="awsui-iconfont" style="font-size: 12px;color: #cecece;">&#58922;</i></span><span class="collapsetxt">点击收起</span>');
		unfoldicon_expand.append(collapseicon);
		
		td_left.append(systemNavIcon).append(systemNavName_expand).append(unfoldicon_expand);
		<!--右侧流程群组-->
		var td_right = $('<td class="right_td"></td>');
		//第二层流程群组
		if ((typeof processCategories) !="undefined") {
			var categoryLen = processCategories.length;
			for(var d=0;d<categoryLen;d++){
				var groupModel = processCategories[d];
				var processCategoryName = groupModel['processCategoryName'];
				
				/*console.log("目录 -----》"+directoryModel);
				console.log(directoryModel);*/
				var processArr = groupModel["process"];
				var dirnavdiv = $('<div class="dirnavdiv"> </div>');
				var dirNavName = $('   <div class="dirNavName"> </div>');
				var dirNavCheckbox = $('<label class="nav-checkbox-label" for="checkboxClick000">'+processCategoryName+'</label>');
				dirnavdiv.append(dirNavName.append(dirNavCheckbox));
				td_right.append(dirnavdiv);
				
				//第三层流程
				if ((typeof processArr) !="undefined") {
					var processLen = processArr.length;
					var functiondiv = $('<div class="functiondiv">');
					td_right.append(functiondiv);
					for (var f=0;f<processLen;f++){
						var processModel = processArr[f];
						var processDefId = processModel['processDefId'];
						var processDefName = processModel['processDefName'];
						var isManagerP = processModel['isManager']?"checked":"";
						if (typeof(appIdArr)!="undefined"){//Bug #56059 如果是弹出框添加的则默认勾选
							isManagerP = "checked";
						}
						/*console.log("功能 -----》"+functionModel);
						console.log(functionModel);*/
						var funNavName = $('<div class="funNavName"> </div>') ;
						var funCheckbox = $('<input class="nav-checkbox funcNavCheckbox processcheckbox" pid="appId_'+appModel['appId']+'" id="'+processDefId+'" value="'+processDefId+'" type="checkbox" '+isManagerP+'/> <label class="nav-checkbox-label funcNavCheckboxLabel" for="'+processDefId+'">'+processDefName+'</label>');
						funNavName.append(funCheckbox);
						functiondiv.append(funNavName);
					}
				}
			}
			table.append(tbody.append(tr.append(td_left).append(td_right)));
		}
		$(".appArrDataPanel").append(systemDiv);
		if (!isSuperMaster) {
			$(".appArrDataPanel").find("input[type = 'checkbox']").attr("disabled", "disabled");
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
	//应用checkbox改变事件
	$(".systemNavCheckbox").change(function(event){
		systemNavCheckboxEvent($(this));
		event.stopPropagation();
	});
	//流程checkbox改变事件
	$(".funcNavCheckbox").change(function(event){
		funcNavCheckboxEvent($(this));
		event.stopPropagation();
	});
}
function systemNavCheckboxEvent(target) {
	var id = target.attr("id");
	var checked = target.prop("checked");
	var sysId = target.val();//Bug #50430 注意收起的div的checkbox
	var $checkbox = $(".right_td").find(".funcNavCheckbox[pid='"+id+"']");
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

function funcNavCheckboxEvent(target) {
	var id = target.attr("id");
	var pid = target.attr("pid");
	var checked = target.prop("checked");
	//该流程所在应用
	var $sysCheckbox = $(".left_td").find(".systemNavCheckbox[id='"+pid+"']");
	if(checked){
		$sysCheckbox.prop("checked",true);
	}else{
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
	if (!isSuperMaster) {
		$("#btnSave").hide();
	}
}

function saveProcessSec() {
	$("#btnSave").addClass("disable");
	$.simpleAlert("","loading");
	awsui.ajax.request({
		type : "POST",
		url : "./jd",
		data : {
			sid : frmMain.sid.value,
			cmd : 'CONSOLE_M_SEC_GROUP_SECURITYWORKFLOW_SAVE',
			securityList : getProcessSelectChecked(frmMain),
			groupId : frmMain.groupId.value
		},
		ok : function(r) {
			//刷新本页面
			location.href = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_WORKFLOWLIST&groupId=" + frmMain.groupId.value);
		}
	});
}

function execMyCommand(form, mycmd) {
	$.simpleAlert('已刷新', "info", 1000, {
			model : true,
			callback:function(){
				form.cmd.value = mycmd;
				form.target = "_self";
				form.submit();
				disableAll(form);
			}
		});
}

function selectList(form, checkflag) {
	for (var i = 0; i < form.elements.length; i++) {
		if (!form.elements[i].disabled)
			form.elements[i].checked = checkflag;
	}
}

function getProcessSelectChecked(){
	var result = [];
	$(".processcheckbox").each(function(index,ele){
		var obj = {};
		obj.id = ele.value;
		obj.isChecked = ele.checked;
		result.push(obj);
	});
	return JSON.stringify(result);
}
