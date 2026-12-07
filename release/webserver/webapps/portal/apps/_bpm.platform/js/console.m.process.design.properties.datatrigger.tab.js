jQuery(document).ready(function () {
	initDataTriggerItems();
	
	if(isReadOnlyAppAuth) {
		var container = window.document.body;
		var links = $("<script  type='text/javascript' src='../apps/_bpm.platform/js/model/console.m.model.detail.readonly.js'  media='screen'/>");
		$(container).parent().find("head").append(links);
	}
});
/**
 * 初始化数据触发器Tab
 */
function initDataTriggerItems() {
	var container = $("#dataTriggerContainer");
	container.empty();
	var dataTriggerItems = parse2JSON("dataTriggerItems");
	if (typeof(dataTriggerItems)!="undefined"&&dataTriggerItems!="" && dataTriggerItems.length>0){
		$('#dataTriggerSize').val(dataTriggerItems.length);
		for(var i=0;i<dataTriggerItems.length;i++) {
			var dataTriggerModel = dataTriggerItems[i];
			appendDataTriggerPanel(container, i, dataTriggerModel);
		}
		showDeleteBtn();
	}else{
		$(".addDataEvent").hide();
		$("#dataTriggerNoData").show();
	}

}
/**
 * 添加数据触发器
 */
function addDataTriggerEvent() {
	var container = $("#dataTriggerContainer");
	var dataTriggerSize = $('#dataTriggerSize').val();
	var addIndex = parseInt(dataTriggerSize) + 1;
	$('#dataTriggerSize').val(addIndex);
	appendDataTriggerPanel(container,addIndex);
	showDeleteBtn();
	$(".addDataEvent").show();
	$("#dataTriggerNoData").hide();
	
}

function appendDataTriggerPanel(container,index,dataTriggerModel) {
	/*console.log("--------->>>dataTriggerModel:");
	console.log(dataTriggerModel);*/
	renderDataTriggerItem(container,index);
	sortContainer(container);
	/*if ($(".dataEventContainer").length>1){
		$(".dataEventContainer").each(function (index,ele) {
			if(index>0){
				if($(ele).find(".dataTriggerDivider").length==0)
				 $(ele).append(renderDivider());
			}
		});
	}*/
	//初始化监控类型Select2组件
	initMonitoringType(index);
	//初始化监控对象Select2组件
	initMonitoringTarget(index);
	//初始化触发动作Select2组件
	initTriggerAction(index);
	initTriggerAction2(index);
	
	//监控类型联动事件
	$("#monitoringType_"+index).on("select2:select",function(evt){
		var id = evt.params.data.id;
		showTargetType(id,index);
	});
	//监控对象切换事件
	$("#monitoringTarget_"+index).on("select2:select", function (evt) {
		var id = evt.params.data.id;
		
	});
	
	var executionModeSwitch = $("#executionModeSwitch_"+index).switchButton({
		showtextflag : true,//显示文字
		color : '#5FB878',//开背景色
		secondaryColor : '#f5f5f5',//关背景色
		jackColor : '#FFFFFF',//按钮色
		onColor : '#fff', //开字体颜色
		offColor : '#949494',//关字体颜色
		ontext : "异步",//开显示文字
		offtext : "同步",//关显示文字
		swwidth : 60,//宽度
		swheight : 20,//高度
		fontSize : 12,
		change : function() {
			$("#executionModeRemark_"+index+"_"+$("#executionModeSwitch_"+index).prop("checked")).show().css("display","inline-block");
			$("#executionModeRemark_"+index+"_"+!$("#executionModeSwitch_"+index).prop("checked")).hide();
		}
	});
	executionModeSwitch.changeStatus(true);
	$("#executionModeRemark_"+index+"_true").show().css("display","inline-block");
	$("#executionModeRemark_"+index+"_false").hide();
	
	
	var logSWitch_ = $("#logSWitch_"+index).switchButton({
		showtextflag : true,//显示文字
		color : '#5FB878',//开背景色
		secondaryColor : '#f5f5f5',//关背景色
		jackColor : '#FFFFFF',//按钮色
		onColor : '#fff', //开字体颜色
		offColor : '#949494',//关字体颜色
		ontext : "开启",//开显示文字
		offtext : "关闭",//关显示文字
		swwidth : 60,//宽度
		swheight : 20,//高度
		fontSize : 12,
		change : function() {
		}
	});
	logSWitch_.changeStatus(true);
	
	$(".dataTriggerItemId_"+index).text(new UUID().id);
	
	if (typeof (dataTriggerModel)!="undefined"){
		//基本信息
		container.find("#title_"+index).val(dataTriggerModel.title);
		container.find("#monitoringType_"+index).val(dataTriggerModel.monitoringType).trigger("change");
		container.find("#monitoringTarget_"+index).val(dataTriggerModel.monitoringTarget).trigger("change");
		if (dataTriggerModel.monitoringType=="current_form"){
			//如果是当前数据源，则需要设置监控对象（当前流程/DW激活的表单）和监控动作（新增数据/修改数据/删除数据）
			$(".related_mtype0_"+index).show();
			$(".related_mtype1_"+index).hide();
			container.find("#triggerAction_"+index).val(dataTriggerModel.monitoringTriggerAction).trigger("change");
		} else {
			//如果是特定动作，则需要设置动作类型（如特定节点的审核菜单被执行、流程被撤销、流程被作废、流程被终止，特定节点任务被收回）
			$(".related_mtype0_"+index).hide();
			$(".related_mtype1_"+index).show();
			container.find("#triggerAction2_"+index).val(dataTriggerModel.monitoringTriggerAction).trigger("change");
		}
		//条件
		var conditionGroups = dataTriggerModel.conditionGroups;
		if (conditionGroups.length>0) {
			container.find(".addDataTriggerConditionGroupBtn").show().css("display","inline-block");;
			for(var g = 0;g<conditionGroups.length;g++){
				var conditionModel = conditionGroups[g];
				var groupIndex = conditionModel.groupOrderIndex;
				var group = container.find("#dataTriggerConditionsItems_"+index).find("#conditiongroup_"+index+"_"+groupIndex);
				if (group.length==0){
					$('#groupSize').val(groupIndex);
					initDataTriggerConditionGroups(index,groupIndex);
					group = container.find("#dataTriggerConditionsItems_"+index).find("#conditiongroup_"+index+"_"+groupIndex);
				}
				var currentGroup = $('#groupSize').val();
				if (groupIndex<=currentGroup){
					$('#groupSize').val(currentGroup);
				}
				group.find(".emptyTipGroup").hide();
				group.find(".condition_item_tabletrgroup").show();
				group.find(".item_text_"+groupIndex).show();
				var groupContainer = group.find("#item_body_trgroup_"+groupIndex);
				
				$('#conditionSize').val(conditionGroups.length);
				appendDataTriggerConditionItem(groupContainer,g,index,conditionModel);
			}
		}else{
		
		}
		
		
		//动作同步异步
		if("async" in dataTriggerModel){
			executionModeSwitch.changeStatus(dataTriggerModel.async);
			$("#executionModeRemark_"+index+"_"+dataTriggerModel.async).show().css("display","inline-block");
			$("#executionModeRemark_"+index+"_"+!dataTriggerModel.async).hide();
		}
		//执行日志
		if("log" in dataTriggerModel){
			logSWitch_.changeStatus(dataTriggerModel.log);
		}
		
		var conditionTriggerAction = dataTriggerModel.triggerAction;
		for(var g = 0;g<conditionTriggerAction.length;g++){
			var actionModel = conditionTriggerAction[g];
			var actions = container.find("#dataTriggerConditionActionItems_"+index);
			appendDataTriggerActionItem(actionModel,actions,index);
		}
		
		if("id" in dataTriggerModel){
			$(".dataTriggerItemId_"+index).text(dataTriggerModel.id);
		}
	}else{
		////获取焦点
		$(".dataEventContainer[tabIndex='"+index+"']").focus();
	}
	
	
}
function showTargetType(monitoringType,index) {
	if (monitoringType=="current_form"){
		//如果是当前数据源，则需要设置监控对象（当前流程/DW激活的表单）和监控动作（新增数据/修改数据/删除数据）
		$(".related_mtype0_"+index).show();
		$(".related_mtype1_"+index).hide();
	} else {
		//如果是特定动作，则需要设置动作类型（如特定节点的审核菜单被执行、流程被撤销、流程被作废、流程被终止，特定节点任务被收回）
		$(".related_mtype0_"+index).hide();
		$(".related_mtype1_"+index).show();
	}
}
function renderDivider() {
   return $('<div class="dataTriggerDivider"><div class="nextTxt">下一个</div></div>');
}
/**
 * 渲染数据触发器
 * @param container 数据出发器dataTriggerContainer
 * @param index 数据触发器Index
 * containername 为了区别showDeleteBtn所在容器
 */
function renderDataTriggerItem(container,index){
	var dataEventContainer = $('<div class="dataEventContainer" id="dataEventContainer_'+index+'" tabIndex="'+index+'"  containerName="dataEventContainer"></div>');
	var dragPanel =$('<div class="del dragPanel readonlyHide"  containerName="dataEventContainer" ><i class="awsui-iconfont">&#xe8e5;</i></div>'); //
	var delPanel = $('<div class="del delPanel readonlyHide"  containerName="dataEventContainer"  onclick="deleteDataTriggerItem(this);"><i class="awsui-iconfont">&#xe626;</i></div>');
	var content = $('<div class="awsui-code-content awsui-public-border awsui-public-radius console-classify"></div>');
	//增加标题模块
	//var titleFluid = $('<div class="awsui-container-fluid"></div>');
	var titleRow = $('	<div class="awsui-row"></div>');
	var titlePanel = $( '	<div class="awsui-col-sm-12 awsui-col-md-12 awsui-col-xs-12"></div>');
	var titleTitle = $('	<span class="console-title" style="cursor: pointer;">标题</span>');
	var titleSpan = $('<span class="awsui-input-wrapper"></span>');
	var titleInput = $('<input style="margin-bottom: 10px" type="text" placeholder="标题" class="awsui-input datatriggerTitle" id="title_'+index+'"/>');
	titlePanel.append(titleTitle).append(titleSpan.append(titleInput));
	titleRow.append(titlePanel);
	
	var monitorFluid = $('	<div class="awsui-container-fluid"></div>');
	var monitorRow = $('	<div class="awsui-row"></div>');
	var monitorPanel = $( '	<div class="awsui-col-sm-4 awsui-col-md-4 awsui-col-xs-4"></div>');
	var monitorTitle = $('	<span class="console-title">监控类型</span>');
	var monitorSpan = $('<span class="awsui-input-wrapper"></span>');
	var monitorSelect = $('	<select name="monitoringType" class="monitoringType" id="monitoringType_'+index+'"></select>');
	monitorPanel.append(monitorTitle).append(monitorSpan.append(monitorSelect));
	
	//<!--监控类型是当前数据源时，设置监控动作-->
	var monitoringTargetCol = $( '	<div class="awsui-col-sm-4 awsui-col-md-4 awsui-col-xs-4 related_mtype0_'+index+'"></div>');
	var monitoringTargetTitle = $( '	<span class="console-title">监控对象</span>');
	var monitoringTargetSpan = $( '<span class="awsui-input-wrapper"></span>');
	var monitoringTargetSelect = $( '	<select name="monitoringTarget" class="monitoringTarget" id="monitoringTarget_'+index+'"></select>');
	monitoringTargetCol.append(monitoringTargetTitle).append(monitoringTargetSpan.append(monitoringTargetSelect));
	
	var triggerActionCol = $( '	<div class="awsui-col-sm-4 awsui-col-md-4 awsui-col-xs-4 related_mtype0_'+index+'"></div>');
	var triggerActionTitle = $( '	<span class="console-title">触发动作</span>');
	var triggerActionSelect = $( '<select name="triggerAction" class="triggerAction" id="triggerAction_'+index+'"></select>');
	triggerActionCol.append(triggerActionTitle).append(triggerActionSelect);
	
	//	<!--监控类型是特定动作时，设置监控动作-->
	var triggerAction2Col = $( '	<div class="awsui-col-sm-8 awsui-col-md-8 awsui-col-xs-8 related_mtype1_'+index+'" style="display: none;"></div>');
	var triggerAction2Title = $( '	<span class="console-title">监控动作</span>');
	var triggerAction2Span = $( '<span class="awsui-input-wrapper"></span>');
	var triggerAction2Select = $( '	<select name="triggerAction2" class="triggerAction2" id="triggerAction2_'+index+'"></select>');
	triggerAction2Col.append(triggerAction2Title).append(triggerAction2Span.append(triggerAction2Select));
	
	monitorFluid.append(titleRow).append(monitorRow.append(monitorPanel).append(monitoringTargetCol).append(triggerActionCol).append(triggerAction2Col));
	
	// <!--条件组start-->
	var conditionFluid = $( '	<div class="awsui-container-fluid"></div>');
	var conditionRow = $( '	<div class="awsui-row"></div>');
	var dataTriggerConditions = $( '	<div class="dataTriggerConditions"></div>');
	var dataTriggerConditionsRemark = $( '	<div class="dataTriggerConditionsRemark"></div>');
	var ifdataTriggerConditionsRemark = $( '	<div class="dataTriggerConditionsRemark width" >IF 如果满足以下条件时</div>');
	var addCondition = $( '<div class="addDataTriggerCondition addDataTriggerConditionItemBtn readonlyHide" onclick="initAddConditionItemEvent(\''+index+'\');"><i class="addBtnIconFont awsui-iconfont">&#xe623;</i>添加条件</div>');
	var addGroup = $( '<div class="addDataTriggerCondition addDataTriggerConditionGroupBtn readonlyHide" onclick="initAddDataTriggerConditionGroupEvent(\''+index+'\')"><i class="addBtnIconFont awsui-iconfont">&#xe623;</i>添加组</div>');
	var conditionsItems = $( '<div class="awsui-row" class="dataTriggerConditionsItems" id="dataTriggerConditionsItems_'+index+'"></div>');
	conditionFluid.append(conditionRow.append(dataTriggerConditions.append(dataTriggerConditionsRemark.append(ifdataTriggerConditionsRemark).append(addCondition).append(addGroup)))).append(conditionsItems);
	// <!--条件组end-->
	
	// <!--动作模块start-->
	var actionFluid = $( '	<div class="awsui-container-fluid"></div>');
	var actionRow = $( '	<div class="awsui-row" style="position: relative;"></div>');
	var actionRemark = $( '	<div class="dataTriggerConditionsRemark"></div>');
	var actionRemarkThen = $( '<div class="dataTriggerConditionsRemark width">THEN 那么执行以下动作</div>');
	//同步异步
	var executionMode = $('<div class="executionMode"></div>');
	var executionModeRemark = $('<div class="executionModeRemark" id="executionModeRemark_'+index+'_true">异步执行，不影响正常操作，出错回滚以下动作</div>');
	var executionModeRemark2 = $('<div class="executionModeRemark" id="executionModeRemark_'+index+'_false">同步执行，用户需等待操作成功与否</div>');
	var executionModeSwitch = $('<div class="executionModeSwitch"><input type="checkbox" name="executionModeSwitch_'+index+'" id="executionModeSwitch_'+index+'"/></div>');
	executionMode.append(executionModeRemark).append(executionModeRemark2).append(executionModeSwitch);
	//执行日志
	var logSWitchDiv = $('<div class="logSWitchDiv"></div>');
	var logSWitchRemark = $('<div class="logSWitchRemark" id="logSWitchRemark'+index+'">执行日志</div>');
	var logSWitch = $('<div class="logSWitch"><input type="checkbox" name="logSWitch_'+index+'" id="logSWitch_'+index+'"/></div>');
	logSWitchDiv.append(logSWitchRemark).append(logSWitch);
	
	var addAction = $( '<div class="addDataTriggerCondition readonlyHide addDataTriggerConditionActionItemBtn_'+index+'" onclick="initAddActionEvent(\''+index+'\')"><i class="addBtnIconFont awsui-iconfont">&#xe623;</i>添加动作</div>');
	
	var actions = $('<ul id="dataTrigger_actions_'+index+'" class="awsui-menu"></ul>');
	var action1 = $('<li class="rowHeight" onclick="openSettingPage(\'\',\'updateCurrentForm\',\''+index+'\');">修改当前表单</li>');
	var action2 = $('<li class="rowHeight" onclick="openSettingPage(\'\',\'addNewData\',\''+index+'\');">新增数据</li>');
	var action3 = $('<li class="rowHeight" onclick="openSettingPage(\'\',\'updateData\',\''+index+'\');">修改数据</li>');
	var action4 = $('<li class="rowHeight" onclick="openSettingPage(\'\',\'deleteData\',\''+index+'\');">删除数据</li>');
	var action5 = $('<li class="rowHeight" onclick="openSettingPage(\'\',\'addOrUpdateData\',\''+index+'\');">修改/新增数据</li>');
	var action6 = $('<li class="rowHeight" onclick="openSettingPage(\'\',\'sendNotice\',\''+index+'\');">发送消息</li>');
	actions.append(action1).append(action2).append(action3).append(action4).append(action5).append(action6);
	var dataTriggerConditionActionItems = $( '<div class="awsui-row" class="dataTriggerConditionActionItems" id="dataTriggerConditionActionItems_'+index+'"></div>');
	
	actionFluid.append(actionRow.append(actionRemark.append(actionRemarkThen).append(addAction).append(actions)).append(executionMode).append(logSWitchDiv)).append(dataTriggerConditionActionItems);
	// 	<!--动作模块end-->
	
	content.append(monitorFluid).append(conditionFluid).append(actionFluid);
	dataEventContainer.append(dragPanel).append(delPanel).append(content).append($('<div style="display: inline-block;color: #cecece;margin: 2px 5px 5px 12px;">ID:<div  style="display: inline-block;margin: 2px 0px 5px 12px;" class="dataTriggerItemId dataTriggerItemId_'+index+'"></div></div>'));
	container.append(dataEventContainer);
	
	sortActions(dataTriggerConditionActionItems);

}
/**
 * 拖动某个触发器的执行动作排序
 * */
function sortActions(dataTriggerConditionActionItems) {
	dataTriggerConditionActionItems.sortable();
}
/**
 * 拖动某个触发器排序
 * */
function sortContainer(dataEventContainer){
	dataEventContainer.sortable();
}
/**
 * 删除数据出发器
 * @param item
 */
function deleteDataTriggerItem(item) {
	var options = {
		title : "提示",
		content:"确定要删除吗?",
		onConfirm: function(){
			$(item).parent().remove();
			if($("#dataTriggerContainer").find(".dataEventContainer").length==0){
				$(".addDataEvent").hide();
				$("#dataTriggerNoData").show();
			}
			/*if ($(".dataEventContainer").length>0){
				$(".dataEventContainer").each(function (index,ele) {
					if(index==0){
						if($(ele).find(".dataTriggerDivider").length>0)
							$(ele).find(".dataTriggerDivider").remove();
					}
				});
			}*/
			$.simpleAlert("删除成功","ok");
		},
		onCancel : function(){
		
		}
	};
	$.confirm(options);
	
}

/**
 * 初始化监控类型Select2
 */
function initMonitoringType(index) {
	var data =[
		{id: "current_form", text: "当前数据源"},
		{id: "special_action", text: "特定动作"}
	];
	if(!isProcess){
		data =[
			{id: "current_form", text: "当前数据源"}
		];
	}
	var opt = {
		width: '97%',
		data:data
	};
	$("#monitoringType_"+index).select2(opt);
}

/**
 * 初始化监控对象Select2
 */
function initMonitoringTarget(index) {
	var boArr = parse2JSON("boArr");
	var opt = {
		width: '97%',
		data: boArr
	};
	$("#monitoringTarget_"+index).select2(opt);
}

/**
 * 初始化触发动作Select2(监控类型为当前数据源)
 */
function initTriggerAction(index) {
	var opt = {
		width: '97%',
		placeholder:  "请选择...",
		multiple:true,
		closeOnSelect:false,
		data: [
			{id: "add", text: "新增数据"},
			{id: "update", text: "修改数据"},
			{id: "delete", text: "删除数据"}
		]
	};
	$("#triggerAction_"+index).select2(opt);
}
function formatState (state) { // select2的前缀实现方法
	if (!state.id) { return state.text; }
	var color = typeof(state.iconFontColor)=="undefined"?"#6ba3e7":state.iconFontColor;
	var code = typeof(state.iconFontCode)=="undefined"?"":state.iconFontCode;
	var $state = $("<span><i class='awsui-iconfont' style='font-size:14px;color:"+color+"'>" + code + "</i> " + state.text + "</span>");
	return $state;
}
/**
 * 初始化触发动作Select2(监控类型为特定动作)
 */
function initTriggerAction2(index) {
	var opt = {
		width: '97%',
		placeholder:  "请选择...",
		multiple:true,
		closeOnSelect:false,
		templateResult: formatState,
		data: parse2JSON("dataTrigger_monitory_options")
	};
	$("#triggerAction2_"+index).select2(opt);
}
/**
 * 初始化组
 */
function initDataTriggerConditionGroups(index,groupIndex) {
	var container = $("#dataTriggerConditionsItems_"+index);
	//container.empty();
	appendDataTriggerConditionGroupItem(container,index,groupIndex);
}
/**
 * 追加组
 * @param container 所在触发器
 * @param dataTriggerIndex 数据触发器Index
 * @param groupIndex 所在组的Index
 */
function appendDataTriggerConditionGroupItem(container,dataTriggerIndex,groupIndex) {
	var panel = $('<div class="conditionGroup" datatriggerindex="'+dataTriggerIndex+'" groupindex="'+groupIndex+'" id="conditiongroup_'+dataTriggerIndex+'_'+groupIndex+'" containerName="conditionGroup"></div>');
	var delGroupBtn = $('<div class="del_btn del readonlyHide" containerName="conditionGroup" style="width:18px;line-height: 26px;position: absolute;top: 7px;" onclick="deleteConditionGroup(this);"><i class="awsui-iconfont" >&#xe626;</i></div>');
	panel.append(delGroupBtn);
	var panelTable = $('<table id="conditionList_'+groupIndex+'" border="0" cellpadding="0" style="margin-top: 0px;" cellspacing="0" width="100%"></table>');
	var panelTableTbody = $('<tbody></tbody>');
	var panelTableTbodyTr = $('<tr id="trgroup_'+groupIndex+'" class="itemTr"></tr>');
	var panelTableTbodyTd = $('<td height="222" width="100%" vertical-align="middle" colspan="2"></td>');
	var itemTable = $('	<table width="100%" border="0" cellpadding="0" cellspacing="0"></table>');
	var itemTableTbody = $('	<tbody></tbody>');
	var itemTableTbodyOrTr = $('<tr id="orlinetr_'+groupIndex+'"></tr>');
	var itemTableTbodyOrTd = $('<td colspan="2" style="font-weight:bold;font-size:16px;position: relative;" align="center"></td>');
	var orTextDiv = $('<div class="orTextDiv orTextDivtrgroup" id="orTextDivtrgroup_'+groupIndex+'" name="orTextDiv"></div>');
	var orTextDivFont = $('<div id="orTextDivFont_'+groupIndex+'" class="orTextDivFont"></div>');
	var orText = $('<span id="orText_'+groupIndex+'" class="orText">或者</span>');
	orTextDiv.append(orTextDivFont.append(orText));
		
	var item_local_chkgroup = $('<div id="item_local_chkgroup_'+groupIndex+'" class="item-local" name="item_local_move"></div>')	;
	var upBtnDiv = $('<div id="upBtnDiv_'+groupIndex+'" class="upBtnDiv"></div>');
	var upBtn = $('<a id="upBtn_'+groupIndex+'" href="#" trid="trgroup1" onclick="upGroup($(this).attr(\'trId\'));return false;" style="display: none;"><i class="awsui-iconfont" style="color: #5FB878;" title="上移一个位置"></i></a>')	;
	upBtnDiv.append(upBtn);
	
	
	var downBtnDiv = $('<div id="downBtnDiv_'+groupIndex+'"></div>');
	var downBtn =$('<a id="downBtn_'+groupIndex+'" href="#" trid="trgroup_'+groupIndex+'" onclick="downGroup($(this).attr(\'trId\'));return false;" style="display: inline;"><i class="awsui-iconfont" style="color: #5FB878;" title="下移一个位置"></i></a>')	;
	downBtnDiv.append(downBtn);
	itemTableTbodyOrTd.append(orTextDiv).append(item_local_chkgroup);//.append(upBtnDiv).append(downBtnDiv));
	itemTableTbodyOrTr.append(itemTableTbodyOrTd);
	
	var itemTableTbodyAndTr = $('<tr></tr>');
	var itemTableTbodyAndTd = $('<td style="width: 10%"></td>');
	var group_item_left =$('<div id="group_item_left_'+groupIndex+'" class="group_item_left"></div>');
	var item_left_font = $('<div id="item_left_font_'+groupIndex+'" class="item_left_font"></div>');
	var item_left_font_and = $('<div id="item_left_font_and_'+groupIndex+'" class="item_left_font_and">AND</div>');
	var item_left_check = $('<div id="item_left_check_'+groupIndex+'" class="item_left_check"></div>');
	
	var item_left_check_input = $('<input type="checkbox" id="groupId_'+groupIndex+'" name="groupId_'+groupIndex+'" value="" groupInd="' + groupIndex + '" class="awsui-checkbox groupCk"/>');
	
	
	var item_right_td = $('<td valign="top" width="90%"></td>');
	var group_item_right = $('<div id="group_item_right_'+groupIndex+'" class="group_item_right" conditionitems="true"></div>');
	var condition_table = $('<table name="condition_table" width="100%" border="0" cellpadding="0" cellspacing="0" id="condition_item_tabletrgroup_'+groupIndex+'" class="condition_item_tabletrgroup"></table>');
	var condition_table_thead = $('<thead></thead>');
	var condition_table_thead_tr =$('<tr class="item_text_'+groupIndex+'"></tr>');
	var item_title1 = $('<th class="item_title" style="padding-left:12px;width:220px;">表达式</th>');
	var item_title2 = $('	<th class="item_title" style="width: 160px;padding-left: 10px;"></th>');
	var item_title3 = $('<th class="item_title" style="width: 250px;    padding-left: 10px;"></th>');
	var item_title4 = $('<th class="item_title" style="width: 50px"></th>');
	var item_body = $('<tbody name="item_body" id="item_body_trgroup_'+groupIndex+'"></tbody>');
		
	var emptyTip = $('<div id="emptyTiptrgroup_'+groupIndex+'" name="emptyTip" class="emptyTipGroup">勾选左侧复选框，点击左上方“添加条件”按钮添加条件，“添加组”可以添加另外一组条件</div>');
	
	condition_table.append(condition_table_thead.append(condition_table_thead_tr.append(item_title1).append(item_title2).append(item_title3).append(item_title4))).append(item_body);
	itemTableTbodyAndTr.append(itemTableTbodyAndTd.append(group_item_left.append(item_left_font.append(item_left_font_and)).append(item_left_check.append(item_left_check_input)))).append(item_right_td.append(group_item_right.append(condition_table).append(emptyTip)));
	
	
	panelTable.append(panelTableTbody.append(panelTableTbodyTr.append(panelTableTbodyTd.append(itemTable.append(itemTableTbody.append(itemTableTbodyOrTr).append(itemTableTbodyAndTr))))));
	panel.append(panelTable);
	
	container.append(panel);
	item_left_check_input.check();
	registEvent();
	
	showDeleteBtn();
	
	var firstGroup = $("#dataTriggerConditionsItems_"+dataTriggerIndex+">.conditionGroup:first");//$("#dataTriggerConditionsItems_"+dataTriggerIndex+" :first");
	firstGroup.find("#orlinetr_"+groupIndex).hide();
	
	if ($("#dataTriggerConditionsItems_"+dataTriggerIndex).find(".conditionGroup").length==1){
		$("input[name='groupId_"+groupIndex+"']").check("check");
	}else if($("#dataTriggerConditionsItems_"+dataTriggerIndex).find(".conditionGroup").length>1){
		$("input[name='groupId_"+groupIndex+"']:last").check("check");
	}
	container.parent().find(".addDataTriggerConditionGroupBtn").show().css("display","inline-block");
}

/**
 * 删除组
 * @param item
 */
function deleteConditionGroup(item) {
	var options = {
		title : "提示",
		content:"确定要删除吗?",
		onConfirm: function(){
			var conditionGroupContainer = $(item).parent().parent().parent();
			$(item).parent().remove();
			if(conditionGroupContainer.find(".conditionGroup").length==0){
				conditionGroupContainer.find(".addDataTriggerConditionGroupBtn").hide();
			}
			$.simpleAlert("删除成功","ok");
		},
		onCancel : function(){
		
		}
	};
	$.confirm(options);
}
/**
 * 只能选中一个组
 */
function registEvent() {
	$('.groupCk').off("ifChanged").on('ifChanged', function () {
		if ($(this).prop('checked')) {
			var chId = $(this).attr("id");
			$('.groupCk[type="checkbox"][id!=' + chId + ']').check('uncheck');
			if ($('#' + chId).val() != "group1") {
				$('#btnRemove').show();
			}
		} else {
			$('#btnRemove').hide();
		}
	});
}
/**
 * 添加组按钮
 * @param index 数据触发器Index
 */
function initAddDataTriggerConditionGroupEvent(index) {
	var container = $("#dataTriggerConditionsItems_"+index);
	var tmpIndex = "0";
	$(".conditionGroup").each(function (inx,ele) {
		var groupIndex = $(ele).attr("groupindex");
		if(parseInt(groupIndex)>parseInt(tmpIndex)){
			tmpIndex = groupIndex;
		}
	});
	
	var addIndex = parseInt(tmpIndex) + 1;
	$('#groupSize').val(addIndex);
	appendDataTriggerConditionGroupItem(container,index,addIndex);
	
}

/**
 * 添加条件
 * @param index 数据触发器Index
 */
function initAddConditionItemEvent(index) {
	if($("#dataTriggerConditionsItems_"+index).find(".conditionGroup").length==0){
		initAddDataTriggerConditionGroupEvent(index);
	}
	var groupIndex = getTrGroupId(index);
	if (typeof (groupIndex)=="undefined" || groupIndex == "") {
		$.simpleAlert("请选择一个组", "info");
		return;
	}
	//根据数据出发器ID和组ID获取组对象
	var group = $("#conditiongroup_"+index+"_"+groupIndex);
	group.find(".emptyTipGroup").hide();
	group.find(".condition_item_tabletrgroup").show();
	group.find(".item_text_"+groupIndex).show();
	var container = group.find("#item_body_trgroup_"+groupIndex);
	
	var conditionSize = $('#conditionSize').val();
	var addIndex = parseInt(conditionSize) + 1;
	$('#conditionSize').val(addIndex);
	appendDataTriggerConditionItem(container,addIndex,index);
}

/**
 * 获取某个数据触发器的某个组ID
 * @param index 数据触发器Index
 * @returns {string}
 */
function getTrGroupId(index) {
	var val = "";
	$("#dataTriggerConditionsItems_"+index).find("input[type='checkbox']").each(function () {
		if ($(this).prop("checked")) {
			val = $(this).attr("groupInd");
		}
	});
	return val;
}

/**
 * 追加条件
 * @param container 所在组的tbody
 * @param groupIndex 所在组的Index
 */
function appendDataTriggerConditionItem(container,groupIndex,index,conditionModel){
	var currentDate = new Date();
	var currentTime = currentDate.getTime();
	var tr = $('<tr></tr>');
	var td = $('<td colspan="4"></td>');
	var conditionItem =$('<div class="conditionItem" groupindex="'+groupIndex+'" containerName="conditionItem"></div>');
	
	var resourceSetDiv =$('<div class="tddiv" style="width:30%;"></div>');
	var compareTypeDiv =$('<div class="tddiv" style="width:21%"></div>');
	var compareValDiv =$('<div class="tddiv" style="width:30%;line-height: 26px;"></div>');
	var custumDiv =$('<div class="tddiv" style="width:60%;line-height: 26px;display: none;"></div>');
	var deleteDiv =$('<div class="del_btn del readonlyHide" containerName="conditionItem" style="width:10%;line-height: 26px;position: absolute;top: 7px;" onclick="deleteConditionItem(this);"><i class="awsui-iconfont" >&#xe626;</i></div>');
	var resourceSet_select = $('<select class="resourceSet" columnType="TEXT"></select>');
	var compareType_select = $('<select class="compareType"></select>');
	var compareVal_at = $('<span class="formula_panel" style="width: 100%;"><input id="compareVal_' + groupIndex + "_" + currentTime + '" class="awsui-input awsui-at compareVal"/></span>');
	var custum_at = $("<span class=\"formula_panel\"><input id='at_" + groupIndex + "_" + currentTime + "' name='at_" + index + "'  style='width: 88%  !important;margin-left: 0px;' class='txt awsui-input awsui-at custom_at' placeholder='请输入条件不能换行,返回TRUE或FALSE'></span>");
	
	resourceSetDiv.append(resourceSet_select);
	compareTypeDiv.append(compareType_select);
	compareValDiv.append(compareVal_at);
	custumDiv.append(custum_at);
	
	tr.append(td.append(conditionItem.append(resourceSetDiv).append(compareTypeDiv).append(compareValDiv).append(custumDiv).append(deleteDiv)));
	container.append(tr);
	initAt(groupIndex + "_" + currentTime);
	
	resourceSetSelectChange("TEXT",compareTypeDiv,compareValDiv,custumDiv,"=",false);
	
	var opt5 = {
		sid:$("#sid").val(),
		width: '100%',
		multiple: false,
		closeOnSelect: true,
		placeholder:  "请选择...",
		showBOFieldName: false,
		showAfterIcon:true,
		data:conditionData,
		boItemType:"persistence"
	};
	if (typeof (conditionModel)!="undefined"){
		opt5.defaultValue = conditionModel.resourceSet;
		if (conditionModel.resourceSet=="custom_condition"){
			custum_at.find(".custom_at").val(conditionModel.compareValue);
			compareTypeDiv.hide();
			compareValDiv.hide();
			custumDiv.show();
			initFormulaEditor(conditionModel.compareValue, window[custum_at.find(".custom_at").attr("id") + "_Codemirror"]);
		}else{
			compareVal_at.find(".compareVal").val(conditionModel.compareValue);
			resourceSetSelectChange(conditionModel.columnType,compareTypeDiv,compareValDiv,custumDiv,conditionModel.compareType,conditionModel.isGrid);
			compareType_select.val(conditionModel.compareType).trigger("change");
			if (conditionModel.compareType=="isnull"||conditionModel.compareType=="isnotnull"||conditionModel.compareType=="*isnull"||conditionModel.compareType=="*isnotnull") {
				initFormulaEditor(conditionModel.compareValue, window[compareVal_at.find(".compareVal").attr("id") + "_Codemirror"]);
				compareValDiv.hide();
			}else{
				compareValDiv.show();
				initFormulaEditor(conditionModel.compareValue, window[compareVal_at.find(".compareVal").attr("id") + "_Codemirror"]);
			}
		}
	}
	
	resourceSet_select.boMetadataSelect(opt5);
	
	var isFind = false;
	if(typeof (conditionModel)!="undefined"){
		$(resourceSet_select).find( "option").each(function () {
			
				if ($(this).val() == conditionModel.resourceSet) {
					isFind = true;
					return;
				}
		});
		if (isFind) {
		
		} else {
			var text = "[已删除]"+conditionModel.resourceSet;
			$("<option value='"+conditionModel.resourceSet+"'>" + text + "</option>").appendTo($(resourceSet_select));
			resourceSet_select.val(conditionModel.resourceSet).trigger("change");
		}
	}
	
	compareType_select.on("select2:select", function (evt) {
		var id = evt.params.data.id;
		compareTypeSelectChange(id,compareTypeDiv,compareValDiv,custumDiv);
	});
	
	resourceSet_select.on("select2:select", function (evt) {
		var columnType = evt.params.data.columnType;
		var id = evt.params.data.id;
		var isGrid = evt.params.data.isGrid;
		$(evt.target).attr("isGrid",isGrid);
		resourceSetSelectChange(columnType,$(evt.target).parent().next(),compareValDiv,custumDiv,"=",isGrid,id);
	});
	showDeleteBtn();
}
function resourceSetSelectChange(columnType,target,compareValDiv,custumDiv,compareType,isGrid,id) {
	var compareTypeParamData_TEXT = [
		{id: "=", text: "等于"},
		{id: "<>", text: "不等于"},
		{id: "like", text: "包含"},
		{id: "notlike", text: "不包含"},
		{id: "isnull", text: "为空"},
		{id: "isnotnull", text: "不为空"}
	];
	var compareTypeParamData_TEXT_SUB = [
		{id: "=", text: "等于"},
		{id: "<>", text: "不等于"},
		{id: "like", text: "包含"},
		{id: "notlike", text: "不包含"},
		{id: "isnull", text: "为空"},
		{id: "isnotnull", text: "不为空"},
		{id: "*=", text: "全部等于"},
		{id: "*<>", text: "全部不等于"},
		{id: "*like", text: "全部包含"},
		{id: "*notlike", text: "全部不包含"},
		{id: "*isnull", text: "全部为空"},
		{id: "*isnotnull", text: "全部不为空"}
	];
	var compareTypeParamData_DATE = [
		{id: "=", text: "等于"},
		{id: ">", text: "大于"},
		{id: "<", text: "小于"},
		{id: ">=", text: "大于等于"},
		{id: "<=", text: "小于等于"},
		{id: "<>", text: "不等于"},
		{id: "isnull", text: "为空"},
		{id: "isnotnull", text: "不为空"}
	];
	var compareTypeParamData_DATE_SUB = [
		{id: "=", text: "等于"},
		{id: ">", text: "大于"},
		{id: "<", text: "小于"},
		{id: ">=", text: "大于等于"},
		{id: "<=", text: "小于等于"},
		{id: "<>", text: "不等于"},
		{id: "isnull", text: "为空"},
		{id: "isnotnull", text: "不为空"},
		{id: "*=", text: "全部等于"},
		{id: "*>", text: "全部大于"},
		{id: "*<", text: "全部小于"},
		{id: "*>=", text: "全部大于等于"},
		{id: "*<=", text: "全部小于等于"},
		{id: "*<>", text: "全部不等于"},
		{id: "*isnull", text: "全部为空"},
		{id: "*isnotnull", text: "全部不为空"}
	];
	var compareTypeParamData_NUMBER = [
		{id: "=", text: "等于"},
		{id: ">", text: "大于"},
		{id: "<", text: "小于"},
		{id: ">=", text: "大于等于"},
		{id: "<=", text: "小于等于"},
		{id: "<>", text: "不等于"}
	];
	var compareTypeParamData_NUMBER_SUB = [
		{id: "=", text: "等于"},
		{id: ">", text: "大于"},
		{id: "<", text: "小于"},
		{id: ">=", text: "大于等于"},
		{id: "<=", text: "小于等于"},
		{id: "<>", text: "不等于"},
		{id: "*=", text: "全部等于"},
		{id: "*>", text: "全部大于"},
		{id: "*<", text: "全部小于"},
		{id: "*>=", text: "全部大于等于"},
		{id: "*<=", text: "全部小于等于"},
		{id: "*<>", text: "全部不等于"}
	];
	target.empty();
	var dd2 = $('<select class="compareType" columnType="'+columnType+'"></select>');
	target.append(dd2);
	var compareType_opt = {
		placeholder:"请选择",
		width: '100%'
	};
	target.show();
	compareValDiv.show();
	window[compareValDiv.find(".compareVal").attr("id") + "_Codemirror"].refresh();
	custumDiv.hide();
	if(typeof (columnType)=="undefined"||columnType=="TEXT"){
		if(isGrid||isGrid=="true"||compareType.indexOf("*")==0){
			compareType_opt.data = compareTypeParamData_TEXT_SUB;
		}else{
			compareType_opt.data=compareTypeParamData_TEXT;
		}
		
		if (typeof (id)!="undefined"&&id=="custom_condition"){
			//自定义
			target.hide();
			compareValDiv.hide();
			custumDiv.show();
			window[custumDiv.find(".custom_at").attr("id") + "_Codemirror"].refresh();
		}
	}else if(columnType=="DATE"){
		if(isGrid||isGrid=="true"||compareType.indexOf("*")==0){
			compareType_opt.data = compareTypeParamData_DATE_SUB;
		}else {
			compareType_opt.data = compareTypeParamData_DATE;
		}
	}else if(columnType=="NUMBER"){
		if(isGrid||isGrid=="true"||compareType.indexOf("*")==0){
			compareType_opt.data = compareTypeParamData_NUMBER_SUB;
		}else {
			compareType_opt.data = compareTypeParamData_NUMBER;
		}
	}else{
		if(isGrid||isGrid=="true"||compareType.indexOf("*")==0){
			compareType_opt.data = compareTypeParamData_TEXT_SUB;
		}else {
			compareType_opt.data = compareTypeParamData_TEXT;
		}
	}
	
	dd2.select2(compareType_opt);
	dd2.on("select2:select", function (evt) {
		var id = evt.params.data.id;
		compareTypeSelectChange(id,target,compareValDiv,custumDiv);
	});
	dd2.val(compareType).trigger("change");
}
function compareTypeSelectChange(id,compareTypeDiv,compareValDiv,custumDiv) {
	if (id=="isnull"||id=="isnotnull"||id=="*isnull"||id=="*isnotnull") {
		compareTypeDiv.show();
		compareValDiv.hide();
		custumDiv.hide();
	}else if(id=="-999"){
		custumDiv.show();
		compareTypeDiv.hide();
		compareValDiv.hide();
	}else{
		custumDiv.hide();
		compareTypeDiv.show();
		compareValDiv.show();
	}
}
/**
 * 删除条件
 */
function deleteConditionItem(target) {
	var options = {
		title : "提示",
		content:"确定要删除吗?",
		onConfirm: function(){
			$(target).parent().parent().parent().remove();
			$.simpleAlert("删除成功","ok");
		},
		onCancel : function(){
		
		}
	};
	$.confirm(options);
	
}

/**
 * 追加动作
 * @param item 动作数据内容
 * @param container 所在数据触发器
 * @param index 数据触发器Index
 */
function appendDataTriggerActionItem(item,container,index) {
	if (typeof (item)!="undefined"){
		var dataTriggerConditionActionItem = $('<div id="'+item.id+'" type="'+item.actionType+'" class="dataTriggerConditionActionItem"  containerName="dataTriggerConditionActionItem"></div>');
		var isExist = container.find("div[type='"+item.actionType+"']").length>0;
		if (isExist)
			dataTriggerConditionActionItem = container.find("div[type='"+item.actionType+"']").empty();
		var actionNameCol = $('<div class="awsui-col-sm-2 awsui-col-md-2 awsui-col-xs-2"></div>');
		var actionName =$('<span class="actionName">'+item.text+'</span>');
		var txtCol = $('<div class="awsui-col-sm-9 awsui-col-md-9 awsui-col-xs-9"></div>');
		var txtCol1 = $('<div class="awsui-col-sm-5 awsui-col-md-5 awsui-col-xs-5"></div>');
		var txtSpan = $('<span class="console-type">'+item.desc+'</span>');
		var txtCol2 = $('<div class="awsui-col-sm-7 awsui-col-md-7 awsui-col-xs-7"></div>');
		var txtCol2Span = $('<span class="console-menu console-type"></span>');
		var txt = "";
		if (item.actionType=="sendNotice") {
			var sendType = item.formParamNum;
			if (sendType!=0&&sendType.indexOf("0")==0){
				sendType = sendType.substring(1,sendType.length-1);
				sendType = sendType.split(",");
				if(sendType.length>0){
					for (var s=0;s<sendType.length;s++){
						var t = sendType[s];
						if (t=="mail"){
							txt+="邮件,";
						}else if (t=="message"){
							txt+="短信,";
						}else if(t=="enterpriseWechat"){
							txt+="企业微信,";
						}else if(t=="dingTalk"){
							txt+="阿里钉钉,";
						} else if (t=="feishu") {
							txt+="飞书,";
						}
					}
				}
			}
			if (txt!=""){
				txt = txt.substring(0,txt.length-1);
			}
		}else{
			if (item.formParamNum>0){
				txt += "已设置("+item.formParamNum+")个表单数据源";
			}
			if (item.filterParamNum>0) {
				if (txt.length==0) {
					txt += "已设置("+item.filterParamNum+")个过滤条件";
				}else {
					txt += ",("+item.filterParamNum+")个过滤条件";
				}
			}
		}
		if (item.formParamNum==0&&item.filterParamNum==0){
			txt += "未设置，暂不可用";
			txtCol2Span.addClass("action_setting_warning");
		}
		txtCol2Span.text(txt);
		var manageCol = $('<div class="awsui-col-sm-1 awsui-col-md-1 awsui-col-xs-1 manage_btns" ></div>');
		var deleteBtn = $('<div class="del_btn del readonlyHide"  containerName="dataTriggerConditionActionItem"><i class="awsui-iconfont"  onclick="deleteActionItem(\''+item.id+'\');">&#xe626;</i></div>');
		var settingBtn = $('<div class="setting_btn readonlyHide" ><i class="awsui-iconfont" onclick="openSettingPage(\''+item.id+'\',\''+item.actionType+'\',\''+index+'\');">&#xe615;</i></div>');
		
		manageCol.append(settingBtn).append(deleteBtn);
		actionNameCol.append(actionName);
		txtCol.append(txtCol1.append(txtSpan)).append(txtCol2.append(txtCol2Span));
		dataTriggerConditionActionItem.append(actionNameCol).append(txtCol).append(manageCol);
		
		//字段设置隐藏域
		var hiddenVal = $('<div id="'+item.id+'_hidden" class="awsui-hide settingHidden">'+JSON.stringify(item)+'</div>');
		
		dataTriggerConditionActionItem.append(hiddenVal);
		if(!isExist)
		container.append(dataTriggerConditionActionItem);
		
		
	}
	showDeleteBtn();
}



/**
 * 添加动作按钮
 */
function initAddActionEvent(index) {
	var target = $("#dataTrigger_actions_"+index);
	var offtsetBottom = $(window).height()-target.prev().offset().top;
	var targetHeight = target.height()+target.prev().height();
	var top = 0;
	if(offtsetBottom>=targetHeight){
		top=30;
	}else if(offtsetBottom<targetHeight){
		top=-(target.height());
	}
	$("#dataTrigger_actions_"+index).menu({
		target:$(".addDataTriggerConditionActionItemBtn_"+index),
		useTargetPosition:false,
		top:top,
		left:158,
		callback:function () {
			$("#dataTrigger_actions_"+index).menu("close");
		}
	});
}

/**
 * 动作设置
 * var data= [
 {id:"action_type_updateCurrentForm",type: "updateCurrentForm", text: "修改当前表单",desc:"将数据同步新增到指定DW或流程",formParamNum:0,filterParamNum:0},
 {id:"action_type_addNewData",type: "addNewData", text: "新增数据",desc:"将数据同步新增到指定DW或流程",formParamNum:0,filterParamNum:0},
 {id:"action_type_updateData",type: "updateData", text: "修改数据",desc:"修改符合过滤条件的数据",formParamNum:0,filterParamNum:0},
 {id:"action_type_deleteData",type: "deleteData", text: "删除数据",desc:"删除符合条件的数据",formParamNum:0,filterParamNum:0},
 {id:"action_type_addOrUpdateData",type: "addOrUpdateData", text: "新增/修改数据",desc:"修改或同步新增到指定DW或流程",formParamNum:0,filterParamNum:0},
 {id:"action_type_sendNotice",type: "sendNotice", text: "发送消息",desc:"",formParamNum:0,filterParamNum:0}
 ];
 * @param type
 */
function openSettingPage(actionId,type,index) {
	$("#dataTrigger_actions_"+index).menu("close");
	var url ="./w?sid="+$("#sid").val()+"&cmd=CONSOLE_M_PROCESS_DESIGNER_DATATRIGGER_ACTIONSETTING&actionId="+actionId+"&actionType="+type+"&processDefId="+$("#processDefId").val()+"&index="+index+"&pageFlag="+pageFlag;
	var options= {
		url:url,
		title: " ",
		closeText: "",
		width: "70%",
		isMode: true,
		duration: "slow",
		topZone:"show",
		iframeId: "datatrigger_sidebar_content",
		onClose : function() {
			$.mask("close");
		}
	};
	try {
		parent.parent.parent.$.openSidebar(options);
		parent.parent.parent.$("#datatrigger_sidebar_content").parent().parent().css("z-index", "299");
		//弹出框增加遮罩
		$.mask();
		//弹出框的遮罩部分点击时关闭侧边栏并且关闭遮罩
		$("#window-mask").click(function () {
			//触发父页面的遮罩点击事件，否则会有关闭弹出框，父页面还有遮罩的问题
			parent.parent.parent.$("#window-mask").click();
		});
	} catch (e) {
		openCurrentIframeSettingPage(actionId,type,index);
	};
}

function openCurrentIframeSettingPage(actionId,type,index) {
	$("#dataTrigger_actions_"+index).menu("close");
	var url ="./w?sid="+$("#sid").val()+"&cmd=CONSOLE_M_PROCESS_DESIGNER_DATATRIGGER_ACTIONSETTING&actionId="+actionId+"&actionType="+type+"&processDefId="+$("#processDefId").val()+"&index="+index+"&pageFlag="+pageFlag;
	var options= {
		url:url,
		title: " ",
		closeText: "",
		width: "70%",
		isMode: true,
		duration: "slow",
		topZone:"show",
		iframeId: "datatrigger_sidebar_content",
		onClose : function() {
			$.mask("close");
		}
	};
	//弹出框增加遮罩
	$.mask();
	parent.$.openSidebar(options);
	try {
		parent.$("#datatrigger_sidebar_content").parent().parent().css("z-index", "399");
	} catch (e) {
	}
	//弹出框的遮罩部分点击时关闭侧边栏并且关闭遮罩
	$("#window-mask").click(function () {
		//触发父页面的遮罩点击事件，否则会有关闭弹出框，父页面还有遮罩的问题
		parent.$("#window-mask").click();
	});
}

/**
 * 删除动作
 */
function deleteActionItem(id) {
	var options = {
		title : "提示",
		content:"确定要删除吗?",
		onConfirm: function(){
			$("#"+id).remove();
			$.simpleAlert("删除成功","ok");
		},
		onCancel : function(){
		
		}
	};
	$.confirm(options);
}



function showDeleteBtn() {
	$(".dataEventContainer,.dataTriggerConditionActionItem,.conditionGroup,.conditionItem").hover(function (e) {
		var type = $(this).attr("containerName");
		$(this).find(".del[containerName='"+type+"']").show();
		e.stopPropagation();
	},function (e) {
		var type = $(this).attr("containerName");
		$(this).find(".del[containerName='"+type+"']").hide();
		e.stopPropagation();
	});
	
}

function initAt(groupIndex) {
	var contextData = {};
	contextData.data = [];
	contextData.appId = parent.$("#appId").val();
	contextData.addObjectFieldType = true;
	contextData.processDefId = parent.$("#processDefId").val();
	var options = {
		sid: $("#sid").val(),
		inDialog: true,
		defaultValue: "",
		contextData: contextData,
		targetWindow: parent,
		id: "compareVal_" + groupIndex
	}
	$("#compareVal_" + groupIndex).awsFormula(options);
	var atOption = options;
	atOption.id = "at_" + groupIndex;
	atOption.defaultValue = $("#at_" + groupIndex).val();
	$("#at_" + groupIndex).awsFormula(options);
	$("#at_" + groupIndex).next().css("width", "88%");
}

function parse2JSON(id) {
	var dataArr = $("#"+id).text();
	if (typeof dataArr !="undefined" && dataArr!=""){
		dataArr = JSON.parse(dataArr);
	}
	return dataArr;
}