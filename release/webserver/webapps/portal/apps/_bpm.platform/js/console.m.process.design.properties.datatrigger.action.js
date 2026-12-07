var targetBOItemsMap = new Map();
var sourceBOItemsMap = new Map();

/**
 * 获取目标数据源字段option
 * @param boItemsData boData
 * @returns {Map}
 */
function targetBoItemsJSON2Map(boItemsData){
	/*console.log("targetBoItemsJSON2Map()执行时间：");
	console.time();*/
	if(typeof (boItemsData)!="undefined" && boItemsData!=null && boItemsData.length>0) {
		for (var i = 0; i < boItemsData.length; i++) {
			if ("fields" in boItemsData[i]) {
				var id = boItemsData[i].id;
				var group = boItemsData[i]["fields"];
				targetBOItemsMap.set(id,group);
			}
		}
	}
	//console.timeEnd();
	return targetBOItemsMap;
}
/**
* @param actionType 动作类型
* @param isFilter 是否是过滤条件
* @param isNew 用于判断修改/新增数据动作类型是新增部分还是修改部分 new：新增；update：修改
 */
function targetBoItemsJsonBy(targetBoDefIds,actionType,isFilter,isNew){
	/*console.log("targetBoItemsJsonBy()执行时间：");
	console.time();*/
	var result = [];
	if(typeof (targetBoDefIds)!="undefined" && targetBoDefIds!=""){
		var targetids = targetBoDefIds.split(",");
		for(var i=0;i<targetids.length;i++){
			var targetId = targetids[i];
			var targetBOItems = targetBOItemsMap.get(targetId);
			if(isFilter){
				//如果是过滤条件，则加载所有字段包括内置字段
				result = result.concat(targetBOItems);
			}else{
				var newfields = [];
				for(var f=0;f<targetBOItems.length;f++){
					var field = targetBOItems[f];
					var fieldName = field.fieldName;
					var isBuiltIn = field.isBuiltIn;
					//如果不是过滤条件，需要根据动作类型判断加载哪些字段。新增类目标不显示创建人创建时间创建人组织修改人修改时间，可以显示ID，BINDID；修改类目标不可以显示ID、BINDID、创建人、修改人等，要系统指定
					if(typeof(isBuiltIn)!="undefined"&&!isBuiltIn){
						newfields.push(field);
					}
				}
				result = result.concat(newfields);
			}
		}
	}
	//console.timeEnd();
	return result;
}

/**
 * 获取源数据源字段option
 * @returns {Map}
 */
function sourceBoItemsJSON2Map(){
	/*console.log("sourceBoItemsJSON2Map()执行时间：");
	console.time();*/
	if(typeof (currentBOItemData)!="undefined" && currentBOItemData!=null && currentBOItemData.length>0) {
		for (var i = 0; i < currentBOItemData.length; i++) {
			if ("children" in currentBOItemData[i]) {
				var def = {id:"",text:"请选择..."};
				var result = [];
				result.push(def);
				var group = currentBOItemData[i]["children"];
				result = result.concat(group);
				sourceBOItemsMap.set(currentBOItemData[i].id,result);
			}
		}
	}
	//console.timeEnd();
	return sourceBOItemsMap;
}
/**
 * 流程属性-数据触发器-动作设置侧边栏打开页面JS
 */
jQuery(document).ready(function () {
	$.simpleAlert("正在加载...","loading");
	sourceBoItemsJSON2Map();
	//设置侧边栏Title
	var sidebarFm = parent.$("#datatrigger_sidebar_content");//侧边栏iframe
	var sibarTitle = $("#dataTrigger_"+actionType).attr("sidebar-title");
	sidebarFm.parent().parent().find(".awsui-sidebar-title").text(sibarTitle);
	$("#sid").val(parent.$("#sid").val());

	//显示哪个动作设置的页面
	$("#dataTrigger_"+actionType).show();

	if(actionType=="updateCurrentForm") {
		//渲染修改当前表单设置弹出页面
		initCurrentFormField();
		$.simpleAlert("close");
	} else if(actionType=="deleteData"){
		//删除数据
		initPage(actionType+"_input",actionType);
		$("input[name='radioGroup']").on("ifChanged",function(){//切换删除数据类型
			if ($(this).attr("id")=="instanceCk"){//表单实例数据
				$("#addInstanceTools").show();
				$("#addBOTools").hide();
				$("#addBOTools").find(".delete_bo_fields_container").empty();
			} else{//符合条件的记录
				$("#addBOTools").show();
				$("#addInstanceTools").hide();
				var container = $(".delete_instance_container");
				container.empty();
				$("#addBOTools").find(".delete_bo_fields_container").hide();
				$("#"+actionType+"NoData").show();
			}
			getBoItems(actionType,$("#"+actionType+"_input").val());
		});
		$("#instanceCk").check("check");
		var actionSets = parse2Json2( getParaentHiddenSetting());//parse2JSON("actionSets");
		if(typeof (actionSets)!="undefined"&&actionSets!="")
		 	$("#"+actionSets.deleteType).check("check");

	}else if(actionType=="sendNotice"){
		initDataTriggerNotifyPanel();

			var objId = "sendContent";
			if (window[objId + "_Codemirror"] == null) {
				var contextData = {};
				contextData.data = [];
				contextData.appId = appId;
				contextData.processDefId = processDefId;
				var option = {
					sid: parent.$("#sid").val(),
					defaultValue: $(this).val(),
					contextData: contextData,
					id: objId
				}
				$("#sendContent").awsFormula(option);
			}

		$("#sendContent").next().height(156);
		$.simpleAlert("close");
	}else{
		if(actionType=="addNewData"){
			$("input[name='creater']").on("ifChanged",function(){//切换发起人类型
				if ($(this).attr("id")=="isDesignatedaccount"){//指定账户
					$("#addnewdata_creater_address").parent().parent().show().css("display","inline-block");
					var options = {
						allowAnyValue:true,
						dialogId : "batchUpdateReport",
						filter : {
							addressType: "user",
							isAdvMode: true,
							addressSetting: {
								layerFrom: "1",
								layerTo: "3",
								range: "department|position|role|team",
								delimiter: " ",
								choiceType: "single",
								leafType: "user"
							},
							sourceField : "UID",
							targetField : "addnewdata_creater_address"
						},
						inDialog : false//是否在dialog内部
					};
					$("#addnewdata_creater_address").address(options);
				} else{//
					$("#addnewdata_creater_address").parent().parent().hide();
					$("#addnewdata_creater_address").val("").trigger("change");
				}
			});
			$("input[name='createInsType']").on("ifChanged",function(){//切换新增类型
				if ($(this).attr("id")=="createNewInstance"){//同步创建新实例
					$("#addInstanceCondition_createData").hide();

					if($("#addNewData_input").val()==null||$("#addNewData_input").val()==""){
						$(".fieldremark").hide();
					}else{
						$("#createins").show();
						$("#existins").hide();
					}
				} else{//
					$("#existins").show();
					$("#createins").hide();
					$("#addInstanceCondition_createData").show();
					if($("#addNewData_input").val()==null||$("#addNewData_input").val()==""){
						$(".fieldremark").hide();
					}

				}
			});
			$("#isMyself").check("check");
			$("#createNewInstance").check("check");

			var actionSets = parse2Json2( getParaentHiddenSetting());//parse2JSON("actionSets");
			if(typeof (actionSets)!="undefined"&&actionSets!=""){
				$("#isProcess").val(actionSets.isProcess);
				//是否是流程
				if(actionSets.isProcess==="true"){
					$("#processCreater").show();
					$("#addInstanceCondition_createData").css("margin-top","30px");
					if("createrType" in actionSets){
						if (actionSets.createrType==0){
							$("#isMyself").check("check");
						} else{
							$("#isDesignatedaccount").check("check");
							$("#addnewdata_creater_address").val(actionSets.creater).trigger("change");
						}
					}else {
						$("#isMyself").check("check");
					}
				}else{
					$("#processCreater").hide();
					$("#addInstanceCondition_createData").css("margin-top","0");
				}

				if("createInsType" in actionSets){
					if (actionSets.createInsType=='createNewInstance'){
						$("#createNewInstance").check("check");
						$("#createins").show();
						$("#addInstanceCondition_createData").hide();

					} else{
						$("#existins").show();
						$("#createins").hide();
						$("#addInExistingInstance").check("check");
						$("#addInstanceCondition_createData").show();

					}
				}else {
					$("#createins").show();
					$("#createNewInstance").check("check");
					$("#addInstanceCondition_createData").hide();
				}

			}
		}

		initPage(actionType+"_input",actionType);
		getBoItems(actionType,$("#"+actionType+"_input").val(),false);

	}

});
function formatState (state) { // select2的前缀实现方法
	if (!state.id) { return state.text; }
	var color = state.iconFontColor
	var code = typeof(state.iconFontCode)=="undefined"?"":state.iconFontCode;
	var $state = $("<span><i class='awsui-iconfont' style='font-size:12px;color:"+color+"'>" + code + "</i> " + state.text + "</span>");
	return $state;
}
function initPage(typeId,type) {
	//所有表单数组
	var form_opt = {width: '100%',placeholder:"请选择目标表单",templateResult: formatState,data: parse2JSON("formsArr")};
	$("#"+typeId).select2(form_opt);
	var actionSets = parse2Json2( getParaentHiddenSetting());
	if(typeof (actionSets)!="undefined"&&actionSets!=""){
		$("#"+typeId).val(actionSets.targetForm).trigger("change");
		$("#isProcess").val(actionSets.isProcess);
	}

	$("#"+typeId).on("select2:select", function (evt) {
		var id = evt.params.data.id;
		var isProcess = evt.params.data.isProcess;
		$("#isProcess").val(isProcess);
		getBoItems(type,id,true);
		$("#addBOBtn_"+actionType).click(function () {
			if (id==null||id=="") {
				$.simpleAlert("请选择目标表单", "info");
				return;
			}
		});
	});
	$("#addBOBtn_"+actionType).click(function () {
		if ($("#"+typeId).val()=="") {
			$.simpleAlert("请选择目标表单", "info");
			return;
		}
	});
}
/**
 * 切换目标表单后，获取该表单的BO表
 * @param type
 * @param formId
 * @param isCreate 是否是新建（解决修改/新建动作类型，修改部分删除BO表后再次打开还会自动加载一个BO表的问题）
 */
function getBoItems(type,formId,isCreate) {

	if (formId==null||formId==""){
		if($("#"+actionType+"Content").find(".bo_fields_p").length==0){
			$("#"+actionType+"NoData").prev().hide();
			$(".fieldremark").hide();
			$("#"+actionType+"NoData").show();
		}
		$.simpleAlert("close");
		return;
	}

	var url = './jd?sid=' + parent.$("#sid").val() + '&cmd=CONSOLE_M_PROCESS_DESIGNER_DATATRIGGER_GETBO_BY_FORMID&t=' + Math.random();
	awsui.ajax.post(url, {
		formId: formId,
		actionType:actionType
	}, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			var boData = responseObject.data.data;//目标表单的所有BO表
			targetBoItemsJSON2Map(boData);
			var boSize = boData.length;
			if (type=="addNewData"){
				var isProcess = $("#isProcess").val();
				//是否是流程
				if(isProcess==="true") {
					$("#processCreater").show();
					$("#addInstanceCondition_createData").css("margin-top", "30px");
				}else{
					$("#processCreater").hide();
					$("#addInstanceCondition_createData").css("margin-top", "0px");
				}
				initNewDataHtml(boData);
				var targetBoDefIds = responseObject.data.boDefIds_noSubBo;
				$("#targetBODefId_cr_hidden").val(targetBoDefIds);
				addFilters(targetBoDefIds);

			} else if(type == "updateData"){
				var container = $(".update_bo_fields_container");
				container.empty();//切换目标表单时清空页面
				$("#addBOBtn_"+actionType).parent().parent().parent().show();
				$(".fieldremark").hide();
				initBtnMenu(boData,isCreate);
				if (boSize==1){
					initUpdateDataHtml(boData[0]);
					$(".bo_fields_p_del").remove();
					$("#addBOBtn_"+actionType).parent().parent().parent().hide();
				}
			} else if(type == "deleteData"){

				var deleteType = $('input[name="radioGroup"]:checked').val();
				if (deleteType=="instanceCk") {//实例数据
					var container = $(".delete_instance_container");
					container.empty();
					//删除数据-选择表单实例数据时,前端页面不显示子表数据
					var targetBoDefIds = responseObject.data.boDefIds_noSubBo;
					$("#targetBODefId_hidden").val(targetBoDefIds);
					initInstanceDataHtml(targetBoDefIds);
				}else{
					var container = $(".delete_bo_fields_container");
					container.empty();
					$(".fieldremark").hide();
					//删除数据-选择符合条件的记录时
					$("#addBOBtn_"+actionType).parent().parent().parent().show();
					initBtnMenu(boData,isCreate);
					if (boSize==1){
						initBOFieldsDataHtml(boData[0]);
						$(".bo_fields_p_del").remove();
						$("#addBOBtn_"+actionType).parent().parent().parent().hide();
					}
				}
			} else if(type == "addOrUpdateData"){
				var container = $(".addorupdate_bo_fields_container");
				container.empty();
				$("#addBOBtn_"+actionType).parent().parent().parent().show();
				initBtnMenu(boData,isCreate);
				if (boSize==1){
					initAddOrUpdateDataHtml(boData[0],null,isCreate);
					$(".bo_fields_p_del").remove();
					$("#addBOBtn_"+actionType).parent().parent().parent().hide();
				}
				//切换目标表单时需要重新渲染
				initAddOrUpdateDataHtml(boData[0],boData,isCreate);
				var targetBoDefIds = responseObject.data.boDefIds_noSubBo;
				$("#targetBODefId_addOrUp_hidden").val(targetBoDefIds);
				addFilters(targetBoDefIds);
			}


			if($("#"+actionType+"Content").find(".bo_fields_p").length==0){
				$("#"+actionType+"NoData").prev().hide();
				$("#addBOTools").show();//Bug #61233
				$(".fieldremark").hide();
				$("#"+actionType+"NoData").show();
			}
			$.simpleAlert("close");
		} else {

		}
	}, 'json');
}

/**
 * 初始化Menu
 * @param boData
 */
function initBtnMenu(boData,isCreate) {
	$("#addBOBtnMenu_"+actionType).empty();
	for(var m=0;m<boData.length;m++) {
		var boModel = boData[m];
		var li = $('<li class="rowHeight '+actionType+'_li" boId="'+boModel.id+'" >'+boModel.boName+'</li>');
		var hiddenV = $('<div id="'+actionType+'_hiddenValue_'+boModel.id+'" class="awsui-hide">'+JSON.stringify(boModel)+'</div>');
		$("#addBOBtnMenu_"+actionType).append(li).append(hiddenV);
	}

	$("."+actionType+"_li").each(function (index,ele) {
		$(ele).off("click").on("click",function (e) {
			var boModel = parse2JSON(actionType+"_hiddenValue_"+$(ele).attr("boId"));
			if (actionType=="updateData") {
				initUpdateDataHtml(boModel);
			}else if(actionType=="deleteData"){
				initBOFieldsDataHtml(boModel);
			} else if(actionType == "addOrUpdateData"){
				initAddOrUpdateDataHtml(boModel,null,true);
			}

			//关闭菜单
			$("#addBOBtnMenu_"+actionType).hide();
		});
	});

	$("#addBOBtn_"+actionType).click(function() {
		$("#addBOBtnMenu_"+actionType).menu({
			target: $("#addBOBtn_addOrUpdate"),
			useTargetPosition: false,
			top: 5,
			left: 95
		});
	});

	renderSelectedMenu();
}

/**
 * 添加BO表Menu选择BO
 */
function renderSelectedMenu() {
	//回填
	var actionSets = parse2Json2( getParaentHiddenSetting());//parse2JSON("actionSets");
	if(typeof (actionSets)!="undefined"&&actionSets!=""){
		var settings = actionSets.settings;

		if(actionType=="addOrUpdateData"){//Bug #60408
			settings = settings.update_params;
		}
		if (settings.length>0){
			for(var i=0;i<settings.length;i++){
				var targetBoId = settings[i].targetBO;
				$("."+actionType+"_li[boId='"+targetBoId+"']").click();
			}
		}
	}
}
function getParaentHiddenSetting() {
	var parentIfm ="";
	if (pageFlag=="processPage"){
		parentIfm =$("#frmMain",window.parent.document).find("iframe[tit='bmportal']").contents().find(".awsui-layout-iframe:visible").contents().find("iframe[id='properties_frame']");
		if(parentIfm.length==0){
			parentIfm = $("#frmMain",window.parent.document).find("iframe[src='./w?sid="+$("#sid").val()+"&cmd=CONSOLE_M_BM_PORTAL']").contents().find(".awsui-layout-iframe:visible").contents().find("iframe[id='properties_frame']");
		}
		if(isDingtalk() || parentIfm.length==0){
            parentIfm =$("iframe[id='properties_frame']",window.parent.document);
        }
	}else{
		parentIfm =$("#frmMain",window.parent.document).find("iframe[tit='bmportal']").contents().find(".awsui-layout-iframe:visible").contents().find("iframe[id='processPropertyp_iframe']");
		if(parentIfm.length==0){
			parentIfm = $("#frmMain",window.parent.document).find("iframe[src='./w?sid="+$("#sid").val()+"&cmd=CONSOLE_M_BM_PORTAL']").contents().find(".awsui-layout-iframe:visible").contents().find("iframe[id='processPropertyp_iframe']");
		}
        if(isDingtalk() || parentIfm.length==0){
            parentIfm =$("iframe[id='processPropertyp_iframe']",window.parent.document);
        }
	}
	return parentIfm.contents().find(".settingHidden[id='"+actionId+"_hidden']").text();
}
/*----修改当前表单------*/
/**
 * 初始化修改当前表单-字段列表
 */
function initCurrentFormField() {
	var container = $(".formFieldItems");
	container.empty();
	var data ;
	if(actionType=="updateCurrentForm"){
		if(actionId!=""){
			data = parse2Json2(getParaentHiddenSetting());
			data = data.settings;
		}
	}

	appendCurrentFormField(container,data);
}
/**
 * 设置修改当前表单-添加字段
 */
function appendCurrentFormField(container,data) {

	if (typeof (data)!="undefined"&& data.length>0) {
		for (var i = 0; i < data.length; i++) {
			var field = data[i];
			var tmpDate = new Date();
			var tmpid = "compareVal" + i + "_" + tmpDate.getTime();
			var field_item = $('<div class="awsui-input-group field_item update_current_from_item" containerName="update_current_from_item"></div>');
			var field_item_col1 = $('<span class="awsui-col-md-5 awsui-col-sm-5 awsui-col-xs-5"></span>');
			var field_item_col1_content = $('<select name="bofield" class="resourceSet"></select>');
			field_item_col1.append(field_item_col1_content);
			var field_item_col2 = $('<span class="awsui-col-md-1 awsui-col-sm-1 awsui-col-xs-1 field_item_text_align_c">修改为</span>');
			var field_item_col3 = $('<span class="awsui-col-md-5 awsui-col-sm-5 awsui-col-xs-5" style="width:45%;"></span>');
			var field_item_col3_content = $('<input type="text" id="' + tmpid + '" placeholder="支持@公式。如果置为空，请输入空" value="' + field.compareValue + '" class="compareVal awsui-at"/>');
			field_item_col3.append(field_item_col3_content);
			var field_item_col4 = $('<span class="awsui-col-md-1 awsui-col-sm-1 awsui-col-xs-1 field_item_del del" containerName="update_current_from_item" onclick="deleteField(this);"><i class="awsui-iconfont">&#xe626;</i></span>');
			field_item.append(field_item_col1).append(field_item_col2).append(field_item_col3).append(field_item_col4);
			container.append(field_item);
			var opt = getSourceBoMetadataSelectOption(field.resourceSet, setDisabled(),false,false);

			field_item_col1_content.boMetadataSelect(opt);
		}
	}
	var tmpDate2 = new Date();
	var field_item = $('<div class="awsui-input-group field_item update_current_from_item" containerName="update_current_from_item"></div>');
	var field_item_col1 = $('<span class="awsui-col-md-5 awsui-col-sm-5 awsui-col-xs-5"></span>');
	var field_item_col1_content =$('<select name="bofield" class="resourceSet" isnew="true"></select>');
	field_item_col1.append(field_item_col1_content);
	var field_item_col2 = $('<span class="awsui-col-md-1 awsui-col-sm-1 awsui-col-xs-1 field_item_text_align_c">修改为</span>');
	var field_item_col3 = $('<span class="awsui-col-md-5 awsui-col-sm-5 awsui-col-xs-5" style="width:45%;"></span>');
	var field_item_col3_content = $('<input id="compareVal_' + tmpDate2.getTime() + '_2" type="text" placeholder="支持@公式。如果置为空，请输入空" value="" class="compareVal awsui-at" />');
	field_item_col3.append(field_item_col3_content);
	var field_item_col4 = $('<span class="awsui-col-md-1 awsui-col-sm-1 awsui-col-xs-1 field_item_del del" containerName="update_current_from_item" onclick="deleteField(this);"><i class="awsui-iconfont">&#xe626;</i></span>');
	field_item.append(field_item_col1).append(field_item_col2).append(field_item_col3).append(field_item_col4);
	container.append(field_item);
	field_item_col3_content.tooltip();
	field_item_col1_content.boMetadataSelect(getSourceBoMetadataSelectOption("",setDisabled(),false,false));
	field_item_col1_content.on("select2:select", function (evt) {
		if($(evt.currentTarget).attr("isnew")=="true"){
			$(evt.currentTarget).attr("isnew","false");
			//修改当前表单设置-添加字段按钮点击事件
			appendCurrentFormField(container);

			container.find(".update_current_from_item:last").prev().append(field_item_col4);
			container.find(".update_current_from_item:last").find(".del").remove();
		}
		//刷新同级下拉列表禁用状态
		$("select.resourceSet").each(function (index,ele) {
			$(this).boMetadataSelect(getSourceBoMetadataSelectOption($(this).val(),setDisabled(),false,false));
		});
	});
	container.find(".update_current_from_item:last").find(".del").remove();

	if($(".update_current_from_item").length>0){
		$("#updateCurrentFormNoData").prev().show();
		$("#updateCurrentFormNoData").hide()
	}

	initAt("","",container);
	showDeleteBtn();
}
//循环currentBOItemData数据，已选择的设置disabled:true
function setDisabled(deleteId) {
	if(typeof (currentBOItemData)!="undefined" && currentBOItemData!=null && currentBOItemData.length>0){
		for (var i = 0; i < currentBOItemData.length; i++) {
			var newObj = {};
			if ("children" in currentBOItemData[i]) {
				var newGroup = [];
				var group = currentBOItemData[i]["children"];
				for (var n = 0; n < group.length; n++) {
					var obj = group[n];
					obj.disabled = false;
					if(obj.id==""){
						newGroup.push(obj);
						continue;
					}
					if(typeof (deleteId)!="undefined" && deleteId==obj.id){
						obj.disabled = false;
						continue;
					}
					$(".update_current_from_item").each(function (index,ele) {
						var selected = $(ele).find("select").val();
						if( selected!=""&&selected==obj.id){
							obj.disabled = true;
						}
					});
					var isBuiltIn = obj.isBuiltIn;
					if(typeof (isBuiltIn)!="undefined"&&!isBuiltIn){
						newGroup.push(obj);
						continue;
					}
				}
				currentBOItemData[i].children = newGroup;
			}else{
				var obj = currentBOItemData[i];
				if(obj.id==""){
					continue;
				}
				if(typeof (deleteId)!="undefined" && deleteId==obj.id){
					obj.disabled = false;
					continue;
				}
				var isBuiltIn = obj.isBuiltIn;
				if(typeof (isBuiltIn)!="undefined"&&!isBuiltIn){

				}
				$(".update_current_from_item").each(function (index,ele) {
					var selected = $(ele).find("select").val();
					if(selected!=""&&selected==obj.id){
						obj.disabled = true;
					}
				});
			}
		}
	}

	return currentBOItemData;
}
/**
 * 设置修改当前表单-删除字段
 */
function deleteField(item) {
	var options = {
		title : "提示",
		content:"确定要删除吗?",
		onConfirm: function(){
			$(item).parent().remove();
			$.simpleAlert("删除成功","ok");
			var tmpDate2 = new Date();
			var deleteId = $(item).parent().find("select").val();
			var container = $(".formFieldItems");
			$(".update_current_from_item:last").remove();
			var field_item = $('<div class="awsui-input-group field_item update_current_from_item" containerName="update_current_from_item"></div>');
			var field_item_col1 = $('<span class="awsui-col-md-5 awsui-col-sm-5 awsui-col-xs-5"></span>');
			var field_item_col1_content =$('<select name="bofield" class="resourceSet" isnew="true"></select>');
			field_item_col1.append(field_item_col1_content);
			var field_item_col2 = $('<span class="awsui-col-md-1 awsui-col-sm-1 awsui-col-xs-1 field_item_text_align_c">修改为</span>');
			var field_item_col3 = $('<span class="awsui-col-md-5 awsui-col-sm-5 awsui-col-xs-5" style="width:45%;"></span>');
			var field_item_col3_content = $('<input type="text" id="compareVal_' + tmpDate2.getTime()+'"  value="" class="awsui-input compareVal awsui-at"  placeholder="支持@公式。如果置为空，请输入空"/>');
			field_item_col3.append(field_item_col3_content);
			var field_item_col4 = $('<span class="awsui-col-md-1 awsui-col-sm-1 awsui-col-xs-1 field_item_del del" containerName="update_current_from_item" onclick="deleteField(this);"><i class="awsui-iconfont">&#xe626;</i></span>');
			field_item.append(field_item_col1).append(field_item_col2).append(field_item_col3).append(field_item_col4);
			container.append(field_item);

			field_item_col1_content.boMetadataSelect(getSourceBoMetadataSelectOption("",setDisabled(deleteId),false,false));
			field_item_col1_content.on("select2:select", function (evt) {
				if($(evt.currentTarget).attr("isnew")=="true"){
					$(evt.currentTarget).attr("isnew","false");
					//修改当前表单设置-添加字段按钮点击事件
					appendCurrentFormField(container);
					//设置为不可编辑
				}
			});

			initAt("","",container);
			if($(".update_current_from_item").length==0){
				$("#updateCurrentFormNoData").prev().hide();
				$("#updateCurrentFormNoData").show()
			}
		},
		onCancel : function(){

		}
	};
	$.confirm(options);

}

/*----修改当前表单end------*/


/*----新增数据------*/
/**
 * 初始化新增数据-字段列表
 */
function initNewDataHtml(boData) {
	var container = $(".bo_fields_container");
	container.empty();
	appendBOFields(container,boData);
}
function deleteFieldsContainerItem(item){
	var options = {
		title : "提示",
		content:"确定要删除吗?",
		onConfirm: function(){
			if (actionType=="deleteData"){
				$(item).parent().remove();
				if($("#addBOTools").find(".bo_fields_p").length==0) {
					$("#addBOTools").find(".delete_bo_fields_container").hide();
					$(".fieldremark").hide();
					$("#" + actionType + "NoData").show();
				}
			} else if(actionType=="addOrUpdateData"){
				$(item).parent().parent().remove();
			} else{
				$(item).parent().remove();
				if($("#"+actionType+"Content").find(".bo_fields_p").length==0){
					$("#"+actionType+"NoData").prev().hide();
					$(".fieldremark").hide();
					$("#"+actionType+"NoData").show();
				}
			}
			$.simpleAlert("删除成功","ok");
		},
		onCancel : function(){

		}
	};
	$.confirm(options);
}
/**
 * 追加目标表单的BO字段列表
 * @param container 容器
 * @param boData 目标表单里的所有BO表数据
 */
function appendBOFields(container,boData) {
	for(var m=0;m<boData.length;m++){
		var boModel = boData[m];
		var boFields = boModel.fields;

		var bo_fields_p=$('<div class="bo_fields_p" ></div>');

		var bo_fields_info_p=$('<div class="awsui-input-group bo_fields_info_p"></div>');
		var bo_fields_info_p_col=$('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4" style="margin-top: 10px;"></span>');
		var target_bo_name = $('<div class="target_bo_name" targetBoId="'+boModel.id+'"><input class="awsui-input" style="font-weight: bold;background-color: #f8f8f8;" type="text" readonly value="'+boModel.boName+'"/></div>');
		bo_fields_info_p.append(bo_fields_info_p_col.append(target_bo_name));
		var triangle_col = $('<span class="awsui-col-md-3 awsui-col-sm-3 awsui-col-xs-3" style="padding-right:16px;"></span>');
		var triangle_=$('<div class="border-triangle-left"></div>');
		var triangle_auto = $('<div class="auto" onclick="autoMapping(this);">自动匹配</div>');
		var triangle_reset = $('<div class="reset" onclick="resetAllField(this);">重置</div>');
		var openclose = $('<div style="display: inline-block;color: #5C5C5C;font-size: 12px;text-align: center; cursor: pointer;width: 100%;" onclick="openOrClose(this);" isShow="true"  title="收起"><i class="awsui-iconfont">&#xe606;</i></div>');
		triangle_col.append(triangle_.append(triangle_auto).append(triangle_reset)).append(openclose);
		bo_fields_info_p.append(triangle_col);
		var source_bo_col =$('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4" style="margin-top: 10px;"></span>');
		//请选择源表单数据源
		var source_bo_select = $('<select class="sourceBO source_field_bo_'+boModel.id+'" boDataIndex="'+m+'"></select>');
		source_bo_col.append(source_bo_select);
		bo_fields_info_p.append(source_bo_col);
		var sourceBo_opt = {
			width:"108%",
			allowClear:true,
			placeholder:"请选择源表单数据源",
			callback:function(data){
				var boDataIndex = data.$element.attr("boDataIndex");
				var bo_fields_items_ = data.$element.parent().parent().parent().find(".bo_fields_items");
				if(data.$element.val()==null || data.$element.val()==""){
					appendBOFieldsItemsContent(bo_fields_items_,boData[boDataIndex].fields,"","new");
					$(".bo_fields_items[targetBoId='"+boData[boDataIndex].id+"']").parent().find(".auto").hide();
					$(".bo_fields_items[targetBoId='"+boData[boDataIndex].id+"']").parent().find(".reset").hide();
				}
			},
			data:parse2JSON("sidebar_boArr")
		};
		source_bo_select.select2(sourceBo_opt);

		//bo字段
		var bo_fields_items = $('<div class="bo_fields_items" targetBoId="'+boModel.id+'"></div>');

		bo_fields_p.append(bo_fields_info_p).append(bo_fields_items);
		container.append(bo_fields_p);

		getSourceBoMetadataSelectData(bo_fields_items,boFields,source_bo_select.val(),"new");

		source_bo_select.on("select2:select", function (evt) {
			var id = evt.params.data.id;
			var boDataIndex = $(evt.currentTarget).attr("boDataIndex");
			getSourceBoMetadataSelectData($(evt.currentTarget).parent().parent().parent().find(".bo_fields_items"),boData[boDataIndex].fields,id,"new");
			$(".bo_fields_items[targetBoId='"+boData[boDataIndex].id+"']").parent().find(".auto").show();
			$(".bo_fields_items[targetBoId='"+boData[boDataIndex].id+"']").parent().find(".reset").show();
		});




		//先渲染【新增部分】源表单数据源的select2组件以及字段选择器，后边再给要匹配的字段赋值，否则赋值的时候找不到元素
		var actionSets = parse2Json2( getParaentHiddenSetting()); //parse2JSON("actionSets");
		if (typeof (actionSets)!="undefined"&&actionSets!=""){
			var settings = actionSets.settings;
			/**新增/修改数据动作的【新增部分】初始化【源表单数据源】**/
			if("add_params" in settings){
				if ("add_fields" in settings.add_params){
					var fields = settings.add_params.add_fields;
					if (fields.length>0){
						for(var i=0;i<fields.length;i++) {
							var setting = fields[i];
							if ("resourceBO" in setting) {
								var resourceBO = setting.resourceBO;
								var targetBO = setting.targetBO;
								if (boModel.id==targetBO){
									$(".addPart").find(".source_field_bo_"+targetBO).val(resourceBO).trigger("change");
									getSourceBoMetadataSelectData($(".addPart").find(".bo_fields_items[targetBoId='"+targetBO+"']"),boModel.fields,resourceBO,"new");
								}
							}
						}
					}
				}

			}
			/**新增/修改数据动作的【新增部分】初始化【源表单数据源】end**/

			/**新增数据动作的初始化【源表单数据源】**/
			if("fields" in settings){
				if(settings.fields.length>0){
					for(var i=0;i<settings.fields.length;i++) {
						var setting = settings.fields[i];
						if ("resourceBO" in setting) {
							var resourceBO = setting.resourceBO;
							var targetBO = setting.targetBO;
							if (boModel.id==targetBO){
								$(".source_field_bo_"+targetBO).val(resourceBO).trigger("change");
								getSourceBoMetadataSelectData(bo_fields_items,boModel.fields,resourceBO,"new");
							}
						}
					}
				}
			}
			/**新增数据动作的初始化【源表单数据源】end**/
		}
	}

	showDeleteBtn();

	setTimeout(function () {setBOField("new");}, 1500); //稍稍延迟回填，否则boMetadataSelect组件还没初始化成功赋值不上

	if($("#"+actionType+"Content").find(".bo_fields_p").length>0){
		$("#"+actionType+"NoData").prev().show();
		$("#"+actionType+"NoData").hide();
		if($("#createNewInstance").prop("checked")){
			$("#createins").show();
		}else{
			$("#existins").show();
		}

	}
}
function getSourceBoMetadataSelectData(container,targetBoFields,sourceBoId,isNew) {
	var sourceBoFields = sourceBOItemsMap.get(sourceBoId);
	appendBOFieldsItemsContent(container,targetBoFields,sourceBoFields,isNew);
}
/**
 * 新增数据-字段回填设置
 * @param flag 用于回填时定位元素 new:新增时自动匹配的字段；update:符合条件要修改的字段
 */
function setBOField(flag) {
	//如果是编辑，则回填值
	var actionSets = parse2Json2( getParaentHiddenSetting());//parse2JSON("actionSets");
	if (typeof (actionSets)!="undefined"&&actionSets!=""){
		var settings = actionSets.settings;
		if("add_params" in settings){
			if("add_filters" in settings.add_params){
				setBOField2(settings.add_params.add_filters,"new");
			}
			if("add_fields" in settings.add_params){
				setBOField2(settings.add_params.add_fields,"new");
			}
			//return 不能return 否则修改的数据不能回填
		}
		if("update_params" in settings){
			setBOField2(settings.update_params,"update");
			//return;
		}
		if ("fields" in settings){
			setBOField2(settings.fields,flag);
		}
		setBOField2(settings,flag);
	}
}
function setBOField2(settings,flag) {
	if (settings.length>0){
		for(var i=0;i<settings.length;i++) {
			var setting = settings[i];
			var fields = setting.fields;
			if (typeof (fields)!="undefined"&&fields.length>0){
				for(var j=0;j<fields.length;j++){
					var fieldModel = fields[j];
					if (typeof (fieldModel)!="undefined"){
						var resourceFieldId = fieldModel.resourceSet;
						var compareFieldId = fieldModel.compareValue;
						var compareType = fieldModel.compareType;
						$(".mappingType_"+actionType+"."+flag+"[resourceFieldId='"+resourceFieldId+"']").val(compareType).trigger("change");
						$(".sign_"+actionType+"."+flag+"[resourceFieldId='"+resourceFieldId+"']").show();
						if (compareType==0){//源表单字段
							var select = $("select.compareVal_"+actionType+"."+flag+"[resourceFieldId='"+resourceFieldId+"']");
							var isFind = false;
							$(select ).find( "option").each(function () {
								if ($(this).val() == compareFieldId) {
									isFind = true;
									return;
								}
							});
							if (isFind) {
								select.val(compareFieldId).trigger("change");
							} else {
								var text = "[已删除]";
								$("<option value='"+compareFieldId+"'>" + text + "</option>").appendTo($(select));
								select.val(compareFieldId).trigger("change");
							}
						} else{//@公式
							var input = $("input.compareVal_"+actionType+"."+flag+"[resourceFieldId='"+resourceFieldId+"']");
							input.parent().show().prev().hide();
							input.val(compareFieldId);
							initFormulaEditor(compareFieldId, window[input.attr("id") + "_Codemirror"]);
						}

					}
				}
			}
		}
	}
}
/**
 * 新增数据类型--重置方法
 */
function resetAllField(target) {
	var bo_fields_items = $(target).parent().parent().parent().parent().find(".bo_fields_items");

	bo_fields_items.find(".compareVal").val("").trigger("change");
	//提示信息隐藏
	bo_fields_items.find(".tipMessage").hide();
	//标记隐藏
	bo_fields_items.find(".sign_"+actionType).hide();
}
function openOrClose(target) {
	var isShow = $(target).attr("isShow");
	if (isShow=="true"){
		$(target).attr("isShow","false");
		$(target).attr("title","展开");
		$(target).html('<i class="awsui-iconfont">&#xe627;</i>');
		$(target).parent().parent().parent().find(".bo_fields_items").hide();
	}else{
		$(target).attr("isShow","true");
		$(target).attr("title","收起");
		$(target).html('<i class="awsui-iconfont">&#xe606;</i>');
		$(target).parent().parent().parent().find(".bo_fields_items").show();
	}

}
/**
 * 自动列出目标表单的BO的所有字段
 * @param bo_fields_items 字段列表容器
 * @param boFields 目标表单所有BO的字段列表
 * @param boDefId 目标表单里的所有BO定义id
 * @param flag 用于回填时定位元素 new:新增时自动匹配的字段；update:符合条件要修改的字段
 */
function appendBOFieldsItemsContent(bo_fields_items,boFields,sourceBoMetaData,flag) {
	bo_fields_items.empty();
	var newfields = [];
	for(var f=0;f<boFields.length;f++){
		var field = boFields[f];
		var isBuiltIn = field.isBuiltIn;
		//如果不是过滤条件，需要根据动作类型判断加载哪些字段。新增类目标和修改类目标不可以显示ID、BINDID、创建人、修改人等，要系统指定
		if(typeof (isBuiltIn)!="undefined"&&!isBuiltIn){
			newfields.push(field);
		}
	}
	//目标表单数据源字段（自动列出所有字段）
	for(var f=0;f<newfields.length;f++){
		var boFieldModel = newfields[f];
		var tmpDate = new Date();
		var tmpid = "compareVal" + f + "_" + tmpDate.getTime();
		if(typeof (boFieldModel.id)!="undefined"&&boFieldModel.id!="" ){
			var field_item = $('<div class="awsui-input-group field_item" containerName="fieldItem"></div>');
			var field_item_col1 = $('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4"></span>');
			var field_item_col1_fname = $('<input type="text"  targetFieldId="'+boFieldModel.id+'" value="'+boFieldModel.name+'" class="awsui-input resourceSet" componentId="'+boFieldModel.componentId+'" columnType="'+boFieldModel.columnType+'" fieldName="'+boFieldModel.fieldName+'" fieldLength="'+boFieldModel.fieldLength+'" readonly />');
			var field_item_col2 = $('<span class="awsui-col-md-1 awsui-col-sm-1 awsui-col-xs-1 field_item_text_align_c">设置为</span>');
			//类型：1源表单字段值 2公式
			var field_item_col3 = $('<span class="awsui-col-md-2 awsui-col-sm-2 awsui-col-xs-2"></span>');
			var field_item_col3_con = $('<select name="mappingType" class="mappingType '+flag+' mappingType_'+actionType+'" resourceFieldId="'+boFieldModel.id+'"></select>');
			//源表单数据源字段
			var field_item_col4 = $('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4 compareValSelect2Span"></span>');
			var field_item_col4_fname = $('<select class="compareVal '+flag+' compareVal_'+actionType+'" resourceFieldId="'+boFieldModel.id+'"></select>');

			var field_item_col4_row = $('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4 compareValSpan" style="display: none"></span>');
			var field_item_col4_fname2 = $('<input id="' + tmpid + '" class="awsui-input awsui-at compareVal ' + flag + ' compareVal_' + actionType + '" resourceFieldId="' + boFieldModel.id + '" placeholder="支持@公式。如果置为空，请输入空"/>');
			field_item_col4_row.append(field_item_col4_fname2);
			//标记
			var field_item_col5 = $('<span class="awsui-col-md-1 awsui-col-sm-1 awsui-col-xs-1 sign '+flag+' sign_'+actionType+'" resourceFieldId="'+boFieldModel.id+'"><i class="awsui-iconfont">&#xe639;</i></span>');
			bo_fields_items.append(field_item.append(field_item_col1.append(field_item_col1_fname)).append(field_item_col2).append(field_item_col3.append(field_item_col3_con)).append(field_item_col4.append(field_item_col4_fname)).append(field_item_col4_row).append(field_item_col5));

			var sourceBoSelected = bo_fields_items.parent().find(".sourceBO").val();
			if (sourceBoMetaData==""||(typeof (sourceBoSelected)!="undefined"&&sourceBoSelected==null)){
				field_item_col3_con.select2({
					width: '100%',
					data: [
						{id: "1", text: "固定值"}
					]
				});
			} else{
				field_item_col3_con.select2(getCompareTypeOption());
			}


			field_item_col3_con.on("select2:select", function (evt) {
				var id = evt.params.data.id;
				var item = evt.currentTarget;
				var spanTarget = $(item.parentElement.nextElementSibling);
				if (id==0){
					spanTarget.show();
					$(item.parentElement.nextElementSibling.nextElementSibling).hide();
					spanTarget.parent().find("p").show();
					spanTarget.parent().find(".sign_"+actionType).show();
				} else{
					spanTarget.hide();
					$(item.parentElement.nextElementSibling.nextElementSibling).find("input").val("")
					$(item.parentElement.nextElementSibling.nextElementSibling).show();
					//如果是公式，隐藏字段匹配相关的提示信息
					spanTarget.parent().find("p").hide();
					spanTarget.parent().find(".sign_"+actionType).hide();
				}
			});
			field_item_col4_fname2.blur(function(e){
				if($(e.target).val()!=""){
					$(e.target).parent().parent().find(".sign_"+actionType).show();
				}else{
					$(e.target).parent().parent().find(".sign_"+actionType).hide();
				}

			});
			if (boDefIds==""||sourceBoMetaData==""){//Bug #59630
				field_item_col4.hide();
				field_item_col4_row.find("input").val("");
				field_item_col4_row.show();
			}

			field_item_col4_fname.boMetadataSelect(getSourceBoMetadataSelectOption("",sourceBoMetaData,true,true));

			field_item_col4_fname.on("select2:select", function (evt) {
				var resourceColumnType = evt.params.data.columnType;
				var resourceComponentId = evt.params.data.componentId;
				var resourceFieldName = evt.params.data.fieldName;
				var resourceLength = evt.params.data.fieldLength;
				var resourceSpan = $(evt.target).parent().parent();
				var resourceSetParam = resourceSpan.find(".resourceSet");
				var fieldName = resourceSetParam.attr("fieldName") ;
				var columnType = resourceSetParam.attr("columnType") ;
				var componentId = resourceSetParam.attr("componentId");
				var length = resourceSetParam.attr("fieldLength") ;
				appendTips(fieldName,resourceFieldName,columnType,resourceColumnType,length,resourceLength,componentId,resourceComponentId,resourceSpan);
				resourceSpan.find(".sign_"+actionType).show();
			});
		}
	}

	var targetBoid = bo_fields_items.parent().find(".target_bo_name").attr("targetBoId");
	var sourceBoid = bo_fields_items.parent().find(".sourceBO").val();
	initAt(sourceBoid,targetBoid,bo_fields_items.parent());
}
function addFilters(targetBoDefIds) {
	var container = $(".create_instance_container");
	if(actionType=="addOrUpdateData"){
		container = $(".addOrUp_instance_container");
	}
	container.empty();
	var bo_fields_p=$('<div class="bo_fields_p"></div>');
	//过滤条件
	var conditions = $("<div class='bo_conditions' targetBoId='"+targetBoDefIds+"'></div>")


	bo_fields_p.append(conditions);
	container.append(bo_fields_p);

	addInstance(container.find(".bo_conditions"),targetBoDefIds);

	showDeleteBtn();
	var actionSets = parse2Json2( getParaentHiddenSetting());//parse2JSON("actionSets");
	if (typeof (actionSets)!="undefined"&&actionSets!=""){
		if($("#"+actionType+"_input").val()==actionSets.targetForm){
			renderInstanceRow(targetBoDefIds);
		}

	}
}
/**
 * 新增数据-删除字段设置
 */
function deleteSettingField(item) {
	var options = {
		title : "提示",
		content:"确定要删除吗?",
		onConfirm: function(){
			$(item).parent().remove();
			$.simpleAlert("删除成功","ok");
			if (actionType=="deleteData"){

			}
		},
		onCancel : function(){

		}
	};
	$.confirm(options);
}
/*----新增数据end------*/

/*----修改数据------*/
/**
 * 初始化修改数据-字段列表
 */
function initUpdateDataHtml(boData) {
	var container = $(".update_bo_fields_container");

	if (typeof (boData)!="undefined" && boData!="" && typeof (boData)=="string"){
		boData = JSON.parse(boData);
	}
	appendUpdateBOFields(container,boData);
}
function appendUpdateBOFields(container,boModel){
	var boFields = boModel.fields;
	if ($(".bo_fields_p[targetBoId='"+boModel.id+"']").length>0){
		return;
	}
	var bo_fields_p=$('<div class="bo_fields_p" targetBoId="'+boModel.id+'" containerName="fieldsContainer" ></div>');
	var delPanel = $('<div class="del bo_fields_p_del"  containerName="fieldsContainer"  onclick="deleteFieldsContainerItem(this);"><i class="awsui-iconfont">&#xe626;</i></div>');
	bo_fields_p.append(delPanel);

	var bo_fields_info_p=$('<div class="awsui-input-group bo_fields_info_p"></div>');
	var bo_fields_info_p_col=$('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4" style="margin-top: 10px;"></span>');
	var target_bo_name = $('<div class="target_bo_name" targetBoId="'+boModel.id+'"><input class="awsui-input" style="font-weight: bold;background-color: #f8f8f8;" type="text" readonly value="'+boModel.boName+'"/></div>');
	bo_fields_info_p.append(bo_fields_info_p_col.append(target_bo_name));
	var triangle_col = $('<span class="awsui-col-md-3 awsui-col-sm-3 awsui-col-xs-3" style="padding-right:16px;"></span>');
	var triangle_=$('<div class="border-triangle-left"></div>');
	var triangle_addCondition = $('<div class="addFilterCondition" onclick="appendBOFieldsFiltersItem(\''+boModel.id+'\')">添加过滤条件</div>');

	var triangle_auto = $('<div class="auto" onclick="autoMapping(this);">自动匹配</div>');
	var triangle_reset = $('<div class="reset" onclick="resetAllField(this);">重置</div>');
	var openclose = $('<div style="display: inline-block;color: #5C5C5C;font-size: 12px;text-align: center; cursor: pointer;width: 100%;" onclick="openOrClose(this);" isShow="true"  title="收起"><i class="awsui-iconfont">&#xe606;</i></div>');

	triangle_col.append(triangle_.append(triangle_addCondition).append(triangle_auto).append(triangle_reset)).append(openclose);
	bo_fields_info_p.append(triangle_col);
	var source_bo_col =$('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4" style="margin-top: 10px;"></span>');
	//请选择源表单数据源
	var source_bo_select = $('<select class="sourceBO sourceBO_'+actionType+'" targetBoId="'+boModel.id+'"></select>');
	source_bo_col.append(source_bo_select);
	bo_fields_info_p.append(source_bo_col);
	var sourceBo_opt = {
		width:"108%",
		allowClear:true,
		placeholder:"请选择源表单数据源",
		callback:function(data){
			var bo_conditions_ = data.$element.parent().parent().parent().find(".bo_conditions");
			var bo_fields_items_ = data.$element.parent().parent().parent().find(".bo_fields_items");
			if(data.$element.val()==null || data.$element.val()==""){
				cleareSourceBoSelectVal(bo_conditions_,bo_fields_items_,boModel.id,boFields);
			}
		},
		data:parse2JSON("sidebar_boArr")
	};
	source_bo_select.select2(sourceBo_opt);
	//过滤条件
	var conditions = $('<div class="bo_conditions" targetBoId="'+boModel.id+'"></div>');

	var description = $('<div class="description">对符合过滤条件的数据，进行以下字段的修改</div>');
	//bo字段
	var bo_fields_items = $('<div class="bo_fields_items" targetBoId="'+boModel.id+'"></div>');

	bo_fields_p.append(bo_fields_info_p).append(conditions).append(description).append(bo_fields_items);
	container.append(bo_fields_p);

	//目标表单数据源字段（自动列出所有字段）
	getSourceBoMetadataSelectData(bo_fields_items,boFields,source_bo_select.val(),"update");


	source_bo_select.on("select2:select", function (evt) {
		var id = evt.params.data.id;
		conditions.empty();
		appendBOFieldsFiltersItem(boModel.id);
		getSourceBoMetadataSelectData(bo_fields_items,boFields,id,"update");
		$(".bo_fields_items[targetBoId='"+boModel.id+"']").parent().find(".auto").show();
		$(".bo_fields_items[targetBoId='"+boModel.id+"']").parent().find(".reset").show();
	});



	//先渲染源表单数据源的select2组件以及字段选择器，后边再给过滤条件的字段和要修改的字段赋值，否则赋值的时候找不到元素
	var actionSets = parse2Json2( getParaentHiddenSetting());//parse2JSON("actionSets");
	if (typeof (actionSets)!="undefined"&&actionSets!=""){
		var settings = actionSets.settings;
		if (settings.length>0){
			for(var i=0;i<settings.length;i++) {
				var setting = settings[i];
				if ("resourceBO" in setting) {
					var resourceBO = setting.resourceBO;
					var targetBO = setting.targetBO;
					if (boModel.id==targetBO){
						$(".sourceBO_"+actionType+"[targetBoId='"+targetBO+"']").val(resourceBO).trigger("change");
						getSourceBoMetadataSelectData(bo_fields_items,boModel.fields,resourceBO,"update");
					}
					$(".bo_fields_items[targetBoId='"+targetBO+"']").parent().find(".auto").show();
					$(".bo_fields_items[targetBoId='"+targetBO+"']").parent().find(".reset").show();
				}else{
					var targetBO = setting.targetBO;
					if (boModel.id==targetBO){
						$(".sourceBO_"+actionType+"[targetBoId='"+targetBO+"']").val("").trigger("change");
						appendBOFieldsItemsContent(bo_fields_items,boModel.fields,"","update");
					}
					$(".bo_fields_items[targetBoId='"+targetBO+"']").parent().find(".auto").hide();
					$(".bo_fields_items[targetBoId='"+targetBO+"']").parent().find(".reset").hide();
				}
			}
		}
	}
	//默认有一条空的过滤条件设置
	appendBOFieldsFiltersItem(boModel.id);

	//回填过滤条件
	setBOFieldFilters(boModel.id);

	//显示删除按钮
	showDeleteBtn();

	//回填符合过滤条件的要修改的字段。稍稍延迟回填，否则boMetadataSelect组件还没初始化成功赋值不上
	setTimeout(function () { setBOField("update"); }, 1500);

	if($("#"+actionType+"Content").find(".bo_fields_p").length>0){
		$("#"+actionType+"NoData").prev().show();
		$(".fieldremark").show();
		$("#"+actionType+"NoData").hide();
	}

	$(".bo_conditions").find(".awsui-at.compareVal_filter_updateData").each(function () {
		window[$(this).attr("id") + "_Codemirror"].refresh();
	});

}

/**
 * 追加空的过滤条件
 * @param targetBoId 目标BO定义ID
 */
function appendBOFieldsFiltersItem(targetBoId) {
	var tmpDate = new Date();
	var tmpid = "compareVal_" + tmpDate.getTime();
	var conditions = $(".bo_conditions[targetBoId='"+targetBoId+"']");
	if(actionType=="addOrUpdateData"){//这里区别是修改部分的过滤条件
		conditions = $(".updatePart").find(".bo_conditions[targetBoId='"+targetBoId+"']");
	}
	var field_item = $('<div class="awsui-input-group field_item" containerName="fieldItem"></div>');
	var field_item_col1 = $('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4 required"></span>');
	var field_item_col1_fname = $('<select class="resourceSet resourceSet_filter '+actionType+'"></select>');
	var field_item_col2 = $('<span class="awsui-col-md-1 awsui-col-sm-1 awsui-col-xs-1 field_item_text_align_c">等于</span>');
	//类型：1源表单字段值 2公式
	var field_item_col3 = $('<span class="awsui-col-md-2 awsui-col-sm-2 awsui-col-xs-2"></span>');
	var field_item_col3_con = $('<select name="mappingType" class="mappingType mappingType_filter_'+actionType+'"></select>');
	//源表单数据源字段
	var field_item_col4 = $('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4 compareValSelect2Span required"></span>');
	var field_item_col4_fname = $('<select class="compareVal compareVal_filter_'+actionType+'"></select>');
	var field_item_col4_row = $('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4 compareValSpan" style="display: none;"></span>');
	var field_item_col4_fname2 = $('<input id="' + tmpid + '" class="awsui-input awsui-at compareVal compareVal_filter_' + actionType + '" placeholder="支持@公式。如果判断空，请输入空"></input>');
	field_item_col4_row.append(field_item_col4_fname2);
	//删除一行设置
	var field_item_col5 = $('<span class="awsui-col-md-1 awsui-col-sm-1 awsui-col-xs-1 field_item_del del" containerName="fieldItem" onclick="deleteSettingField(this)"><i class="awsui-iconfont">&#xe626;</i></span>');
	conditions.append(field_item.append(field_item_col1.append(field_item_col1_fname)).append(field_item_col2).append(field_item_col3.append(field_item_col3_con)).append(field_item_col4.append(field_item_col4_fname)).append(field_item_col4_row).append(field_item_col5));

	var targetBOFields = targetBoItemsJsonBy(targetBoId,actionType,true,"update");
	field_item_col1_fname.boMetadataSelect(getSourceBoMetadataSelectOption("",targetBOFields));

	field_item_col1_fname.on("select2:select", function (evt) {
		var id = evt.params.data.id;
		field_item_col4_fname.attr("targetFieldId",id);
		field_item_col1_fname.attr("targetFieldId",id);
		var fieldName = evt.params.data.fieldName;
		var unique = evt.params.data.unique;
		var resourceSpan = $(evt.target).parent().parent();
		checkUniqueTipMessage(fieldName,unique,resourceSpan);
	});
	var sourceBODefIds = $(".sourceBO_"+actionType+"[targetBoId='"+targetBoId+"']").val();
	//typeof (sourceBODefIds)!="undefined"删除类型-符合条件的类型，可以选择源表单数据源
	if (typeof (sourceBODefIds)!="undefined"&&(sourceBODefIds==null || sourceBODefIds=="")) {
		field_item_col3_con.select2({
			width: '100%',
			data: [
				{id: "1", text: "固定值"}
			]
		});
	}else{
		field_item_col3_con.select2(getCompareTypeOption());
	}


	field_item_col3_con.on("select2:select", function (evt) {
		var id = evt.params.data.id;
		if (id==0){
			var item = evt.currentTarget;
			$(item.parentElement.nextElementSibling).show();
			$(item.parentElement.nextElementSibling.nextElementSibling).hide();
		} else{
			var item = evt.currentTarget;
			$(item.parentElement.nextElementSibling).hide();
			$(item.parentElement.nextElementSibling.nextElementSibling).find("input").val("")
			$(item.parentElement.nextElementSibling.nextElementSibling).show();
		}
	});
	if (boDefIds==""||(typeof (sourceBODefIds)!="undefined" &&(sourceBODefIds==null || sourceBODefIds==""))){//Bug #59630
		field_item_col4.hide();
		field_item_col4_row.find("input").val("");
		field_item_col4_row.show();
	}

	if (typeof (sourceBODefIds)=="undefined"){
		sourceBODefIds = boDefIds;
	}

	var sourceBOFields = [];
	if(typeof (sourceBODefIds)!="undefined" && sourceBODefIds!=""&& sourceBODefIds!=null) {
		var targetids = sourceBODefIds.split(",");
		for (var i = 0; i < targetids.length; i++) {
			var targetId = targetids[i];
			sourceBOFields = sourceBOFields.concat(sourceBOItemsMap.get(targetId)) ;
		}
	}
	field_item_col4_fname.boMetadataSelect(getSourceBoMetadataSelectOption("",sourceBOFields));

	initAt(sourceBODefIds,targetBoId,conditions);
	//显示删除按钮
	showDeleteBtn();

}

/**
 * 过滤条件回填
 * @param targetBoId 添加的BO定义ID
 */
function setBOFieldFilters(targetBoId) {
	//如果是编辑，则回填值
	var actionSets = parse2Json2( getParaentHiddenSetting());//parse2JSON("actionSets");
	if (typeof (actionSets)!="undefined"&&actionSets!=""){
		var settings = actionSets.settings;
		if("add_params" in settings){
			if("add_filters" in settings.add_params){
				setBOFieldFilters2(settings.add_params.add_filters,targetBoId);
			}
			if("add_fields" in settings.add_params){
				setBOFieldFilters2(settings.add_params.add_fields,targetBoId);
			}
		}
		if("update_params" in settings){
			setBOFieldFilters2(settings.update_params,targetBoId);
		}
		if("filters" in settings){
			setBOFieldFilters2(settings.filters,targetBoId);
		}
		setBOFieldFilters2(settings,targetBoId);
	}
}
function setBOFieldFilters2(settings,targetBoId) {
	if (settings.length>0){
		for(var i=0;i<settings.length;i++){
			var targetBO = settings[i].targetBO;
			if (targetBO===targetBoId) {
				var filters = settings[i].filters;
				if (typeof (filters)!="undefined"&&filters.length>0){
					var conditions = $(".bo_conditions[targetBoId='"+targetBoId+"']");
					conditions.empty();
					appendBOFieldsFiltersContent(conditions,filters,targetBoId);
				}
			}
		}
	}
}
/**
 * 渲染已设置的过滤条件
 * @param conditions 容器
 * @param filters 过滤条件数组
 * @param targetBoId 目标BO定义ID
 */
function appendBOFieldsFiltersContent(conditions,filters,targetBoId) {
	for(var f=0;f<filters.length;f++){
		var tmpDate = new Date();
		var tmpid = "compareVal" + f + "_" + tmpDate.getTime();
		var fieldModel = filters[f];
		if (typeof (fieldModel)!="undefined"){
			var resourceFieldId = fieldModel.resourceSet;
			var compareFieldId = fieldModel.compareValue;
			var field_item = $('<div class="awsui-input-group field_item" containerName="fieldItem"></div>');
			var field_item_col1 = $('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4"></span>');
			var field_item_col1_fname = $('<select class="resourceSet resourceSet_filter'+actionType+'" targetFieldId="'+resourceFieldId+'"></select>');
			var field_item_col2 = $('<span class="awsui-col-md-1 awsui-col-sm-1 awsui-col-xs-1 field_item_text_align_c">等于</span>');
			//类型：1源表单字段值 2公式
			var field_item_col3 = $('<span class="awsui-col-md-2 awsui-col-sm-2 awsui-col-xs-2"></span>');
			var field_item_col3_con = $('<select name="mappingType" class="mappingType"></select>');
			//源表单数据源字段
			var field_item_col4 = $('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4 compareValSelect2Span"></span>');
			var field_item_col4_fname = $('<select class="compareVal compareVal_filter_'+actionType+'" targetFieldId="'+resourceFieldId+'"></select>');
			var field_item_col4_row = $('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4 compareValSpan" style="display: none;"></span>');
			var field_item_col4_fname2 = $('<input id="' + tmpid + '" class="awsui-input awsui-at compareVal compareVal_filter_' + actionType + '" placeholder="支持@公式。如果判断空，请输入空"></input>');
			field_item_col4_row.append(field_item_col4_fname2);
			//删除一行设置
			var field_item_col5 = $('<span class="awsui-col-md-1 awsui-col-sm-1 awsui-col-xs-1 field_item_del del" containerName="fieldItem" onclick="deleteSettingField(this)"><i class="awsui-iconfont">&#xe626;</i></span>');
			conditions.append(field_item.append(field_item_col1.append(field_item_col1_fname)).append(field_item_col2).append(field_item_col3.append(field_item_col3_con)).append(field_item_col4.append(field_item_col4_fname)).append(field_item_col4_row).append(field_item_col5));

			var targetBOFields = targetBoItemsJsonBy(targetBoId,actionType,true,"update");
			field_item_col1_fname.boMetadataSelect(getSourceBoMetadataSelectOption(resourceFieldId,targetBOFields));

			field_item_col1_fname.on("select2:select", function (evt) {
				var id = evt.params.data.id;
				field_item_col4_fname.attr("targetFieldId",id);
				field_item_col1_fname.attr("targetFieldId",id);
				var fieldName = evt.params.data.fieldName;
				var unique = evt.params.data.unique;
				var resourceSpan = $(evt.target).parent().parent();
				checkUniqueTipMessage(fieldName,unique,resourceSpan);
			});

			var sourceBODefIds = $(".sourceBO_"+actionType+"[targetBoId='"+targetBoId+"']").val();
			if (typeof(sourceBODefIds)!="undefined"&&(sourceBODefIds==null || sourceBODefIds=="")) {

				field_item_col3_con.select2({
					width: '100%',
					data: [
						{id: "1", text: "固定值"}
					]
				});
			}else{
				field_item_col3_con.select2(getCompareTypeOption());
			}

			field_item_col3_con.on("select2:select", function (evt) {
				var id = evt.params.data.id;
				if (id==0){
					var item = evt.currentTarget;
					$(item.parentElement.nextElementSibling).show();
					$(item.parentElement.nextElementSibling.nextElementSibling).hide();
				} else{
					var item = evt.currentTarget;
					$(item.parentElement.nextElementSibling).hide();
					$(item.parentElement.nextElementSibling.nextElementSibling).find("input").val("")
					$(item.parentElement.nextElementSibling.nextElementSibling).show();
				}
			});
			if (boDefIds==""){//Bug #59630
				field_item_col4.hide();
				field_item_col4_row.find("input").val("");
				field_item_col4_row.show();
			}
			var sourceBODefIds = $(".sourceBO_"+actionType+"[targetBoId='"+targetBoId+"']").val();

			if (fieldModel.compareType==0){
				if (typeof(sourceBODefIds)=="undefined"){
					sourceBODefIds = boDefIds;
				}
				field_item_col4.show();
				field_item_col4_row.hide();
				var sourceBOFields = [];
				if(typeof (sourceBODefIds)!="undefined" && sourceBODefIds!=""&& sourceBODefIds!=null) {
					var targetids = sourceBODefIds.split(",");
					for (var i = 0; i < targetids.length; i++) {
						var targetId = targetids[i];
						sourceBOFields = sourceBOFields.concat(sourceBOItemsMap.get(targetId)) ;
					}
				}
				field_item_col4_fname.boMetadataSelect(getSourceBoMetadataSelectOption(compareFieldId,sourceBOFields));
			} else{
				if (typeof(sourceBODefIds)=="undefined"){
					sourceBODefIds = boDefIds_noSubBo;
				}
				field_item_col4.hide();
				field_item_col4_row.show();
				field_item_col4_fname2.val(compareFieldId);

				var sourceBOFields = [];
				if(typeof (sourceBODefIds)!="undefined" && sourceBODefIds!=""&& sourceBODefIds!=null) {
					var targetids = sourceBODefIds.split(",");
					for (var i = 0; i < targetids.length; i++) {
						var targetId = targetids[i];
						sourceBOFields = sourceBOFields.concat(sourceBOItemsMap.get(targetId)) ;
					}
				}
				field_item_col4_fname.boMetadataSelect(getSourceBoMetadataSelectOption("",sourceBOFields));
			}
			field_item_col3_con.val(fieldModel.compareType).trigger("change");
		}
	}
	initAt(sourceBODefIds,targetBoId,conditions);
	showDeleteBtn();
}
/*----修改数据end------*/

/*----删除数据------*/
/**
 * 初始化删除数据-表单实例
 */
function initInstanceDataHtml(targetBoDefIds) {
	var container = $(".delete_instance_container");
	container.empty();
	appendInstanceHtml(container,targetBoDefIds);
}

/**
 * 追加表单实例条件
 * @param container 容器
 * @param boDefIds 目标表单BO定义ID
 */
function appendInstanceHtml(container,targetBoDefIds){
	var bo_fields_p=$('<div class="bo_fields_p"></div>');
	//过滤条件
	var conditions = $("<div class='bo_conditions' targetBoId='"+targetBoDefIds+"'></div>")


	bo_fields_p.append(conditions);
	container.append(bo_fields_p);

	addInstance(container.find(".bo_conditions"),targetBoDefIds);
	showDeleteBtn();

	var actionSets = parse2Json2( getParaentHiddenSetting());//parse2JSON("actionSets");
	if (typeof (actionSets)!="undefined"&&actionSets!=""){
		var settings = actionSets.settings;
		if (settings.length>0){
			for(var i=0;i<settings.length;i++){
				//if(settings[i].targetBO==targetBoDefIds){

					renderInstanceRow(targetBoDefIds);
				//}

			}
		}
	}

	if($("#"+actionType+"Content").find(".bo_fields_p").length>0){
		$("#addInstanceTools").show();
		$("#"+actionType+"NoData").hide();
		$(".fieldremark").show();
	}
}

/**
 * 添加一条空实例数据条件
 * @param conditions
 * @param boFields 目标表单BO定义ID
 */
function addInstance(conditions,targetBoDefIds) {
	//隐藏域，用于直接添加实例字段时初始化select2的值
	if (actionType=="addNewData"){
		targetBoDefIds = $("#targetBODefId_cr_hidden").val();
	}else if(actionType=="addOrUpdateData"){
		targetBoDefIds = $("#targetBODefId_addOrUp_hidden").val();
	} else{
		targetBoDefIds = $("#targetBODefId_hidden").val();
	}


	if (typeof (conditions)=="undefined"){
		if (actionType=="addNewData"){
			conditions = $(".create_instance_container").find(".bo_conditions");
		} else if(actionType=="addOrUpdateData"){
			conditions = $(".addOrUp_instance_container").find(".bo_conditions");
		} else{
			conditions = $(".delete_instance_container").find(".bo_conditions");
		}

	}
	if (typeof (conditions)=="undefined" || targetBoDefIds=="") {
		$.simpleAlert("请选择目标表单","info");
		return;
	}
	var tmpDate = new Date();
	var tmpId = "compareVal_" + tmpDate.getTime();
	var field_item = $('<div class="awsui-input-group field_item" containerName="fieldItem"></div>');
	var field_item_col1 = $('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4 required"></span>');
	var field_item_col1_fname = $('<select class="resourceSet"></select>');
	var field_item_col2 = $('<span class="awsui-col-md-1 awsui-col-sm-1 awsui-col-xs-1 field_item_text_align_c">等于</span>');
	//类型：1源表单字段值 2公式
	var field_item_col3 = $('<span class="awsui-col-md-2 awsui-col-sm-2 awsui-col-xs-2"></span>');
	var field_item_col3_con = $('<select name="mappingType" class="mappingType"></select>');
	//源表单数据源字段
	var field_item_col4 = $('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4 compareValSelect2Span required"></span>');
	var field_item_col4_fname = $('<select class="compareVal"/>');
	var field_item_col4_row = $('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4 compareValSpan" style="display: none;"></span>');
	var field_item_col4_fname2 = $('<input id="' + tmpId + '" class="awsui-input awsui-at compareVal"  placeholder="支持@公式。如果判断空，请输入空"></input>');
	field_item_col4_row.append(field_item_col4_fname2);
	//删除一行设置
	var field_item_col5 = $('<span class="awsui-col-md-1 awsui-col-sm-1 awsui-col-xs-1 field_item_del del" containerName="fieldItem" onclick="deleteSettingField(this)"><i class="awsui-iconfont">&#xe626;</i></span>');
	conditions.append(field_item.append(field_item_col1.append(field_item_col1_fname)).append(field_item_col2).append(field_item_col3.append(field_item_col3_con)).append(field_item_col4.append(field_item_col4_fname)).append(field_item_col4_row).append(field_item_col5));

	var targetBOFields = targetBoItemsJsonBy(targetBoDefIds,actionType,true,"new");
	field_item_col1_fname.boMetadataSelect(getSourceBoMetadataSelectOption("",targetBOFields));
	field_item_col1_fname.on("select2:select", function (evt) {
		var fieldName = evt.params.data.fieldName;
		var unique = evt.params.data.unique;
		var resourceSpan = $(evt.target).parent().parent();
		checkUniqueTipMessage(fieldName,unique,resourceSpan);
	});
	field_item_col3_con.select2(getCompareTypeOption());
	field_item_col3_con.on("select2:select", function (evt) {
		var id = evt.params.data.id;
		if (id==0){
			var item = evt.currentTarget;
			$(item.parentElement.nextElementSibling).show();
			$(item.parentElement.nextElementSibling.nextElementSibling).hide();
		} else{
			var item = evt.currentTarget;
			$(item.parentElement.nextElementSibling).hide();
			$(item.parentElement.nextElementSibling.nextElementSibling).find("input").val("")
			$(item.parentElement.nextElementSibling.nextElementSibling).show();
		}
	});
	if (boDefIds==""){//Bug #59630
		field_item_col4.hide();
		field_item_col4_row.find("input").val("");
		field_item_col4_row.show();
	}

	if(actionType=="addNewData"||actionType=="addOrUpdateData"||(actionType=="deleteData"&&$("#deleteDataContent").find('input[name="radioGroup"]:checked').val()=="instanceCk")){//如果是删除数据类型，并且是实例条件类型
		var sourceBOFields = [];
		if(typeof (boDefIds_noSubBo)!="undefined" && boDefIds_noSubBo!="") {
			var targetids = boDefIds_noSubBo.split(",");
			for (var i = 0; i < targetids.length; i++) {
				var targetId = targetids[i];
				sourceBOFields = sourceBOFields.concat(sourceBOItemsMap.get(targetId)) ;
			}
		}
		field_item_col4_fname.boMetadataSelect(getSourceBoMetadataSelectOption("",sourceBOFields));
	}else{
		var sourceBOFields = [];
		if(typeof (boDefIds)!="undefined" && boDefIds!="") {
			var targetids = boDefIds.split(",");
			for (var i = 0; i < targetids.length; i++) {
				var targetId = targetids[i];
				sourceBOFields = sourceBOFields.concat(sourceBOItemsMap.get(targetId)) ;
			}
		}
		field_item_col4_fname.boMetadataSelect(getSourceBoMetadataSelectOption("",sourceBOFields));
	}

	showDeleteBtn();

	initAt("",targetBoDefIds,conditions);
}

/**
 *
 * 回填实例数据
 */
function renderInstanceRow(targetBoId){
	//如果是编辑，则回填值
	var actionSets = parse2Json2( getParaentHiddenSetting());//parse2JSON("actionSets");
	if (typeof (actionSets)!="undefined"&&actionSets!=""){
		var settings = actionSets.settings;
		if("filters" in settings){
			var filters = settings.filters;
			if (typeof (filters)!="undefined"&&filters.length>0){
				var conditions = $(".bo_conditions[targetBoId='"+targetBoId+"']");
				conditions.empty();
				appendBOFieldsFiltersContent(conditions,filters,targetBoId);
			}
			return;
		}
		if("add_params" in settings){
			if("add_filters" in settings.add_params){
				var filters = settings.add_params.add_filters;
				if (typeof (filters)!="undefined"&&filters.length>0){
					var conditions = $(".addOrUp_instance_container").find(".bo_conditions[targetBoId='"+targetBoId+"']");
					conditions.empty();
					appendBOFieldsFiltersContent(conditions,filters,targetBoId);
				}
				return;
			}
		}
		if (settings.length>0){
			for(var i=0;i<settings.length;i++){
				var filters = settings[i].filters;
				if (typeof (filters)!="undefined"&&filters.length>0){
					var conditions = $(".bo_conditions[targetBoId='"+targetBoId+"']");
					conditions.empty();
					appendBOFieldsFiltersContent(conditions,filters,targetBoId);
				}
			}
		}
	}
}
function initBOFieldsDataHtml(boData) {
	var container = $(".delete_bo_fields_container");
	appendBOFieldsHtml(container,boData);
}

function appendBOFieldsHtml(container,boModel){
	if (container.find(".bo_fields_p[targetBoId='"+boModel.id+"']").length>0){
		return;
	}
	var bo_fields_p=$('<div class="bo_fields_p" containerName="fieldsContainer"  targetBoId="'+boModel.id+'"></div>');
	var delPanel = $('<div class="del bo_fields_p_del"  containerName="fieldsContainer"  onclick="deleteFieldsContainerItem(this);"><i class="awsui-iconfont">&#xe626;</i></div>');
	bo_fields_p.append(delPanel);
	var bo_fields_info_p=$('<div class="awsui-input-group bo_fields_info_p"></div>');
	var bo_fields_info_p_col=$('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4" style="margin-top: 10px;"></span>');
	var target_bo_name = $('<div class="target_bo_name" targetBoId="'+boModel.id+'"><input class="awsui-input" style="font-weight: bold;background-color: #f8f8f8;" type="text" readonly value="'+boModel.boName+'"/></div>');
	bo_fields_info_p.append(bo_fields_info_p_col.append(target_bo_name));
	var triangle_col = $('<span class="awsui-col-md-3 awsui-col-sm-3 awsui-col-xs-3" style="padding-right:16px;"></span>');
	var triangle_addCondition = $('<div class="auto" style="line-height: 47px;" onclick="appendBOFieldsFiltersItem(\''+boModel.id+'\');"><i class="addBtnIconFont awsui-iconfont">&#xe623;</i>添加过滤条件</div>');


	triangle_col.append(triangle_addCondition);
	bo_fields_info_p.append(triangle_col);

	//过滤条件
	var conditions = $("<div class='bo_conditions' targetBoId='"+boModel.id+"'></div>");

	bo_fields_p.append(bo_fields_info_p).append(conditions);
	container.append(bo_fields_p);

	//默认有一条空的过滤条件设置
	appendBOFieldsFiltersItem(boModel.id);

	//回填过滤条件
	setBOFieldFilters(boModel.id);

	showDeleteBtn();

	$("#addBOTools").show();
	$("#addBOTools").find(".delete_bo_fields_container").show();
	$(".fieldremark").show();
	$("#"+actionType+"NoData").hide();

}
/*----删除数据end------*/

/*----新增/修改数据------*/
function initAddOrUpdateDataHtml(boModel,boData,isCreate) {
	var container = $(".addorupdate_bo_fields_container");

	appendAddOrUpdateBOFields(container,boModel,boData,isCreate);
}
function appendAddOrUpdateBOFields(container,boModel,boData,isCreate){
	var canCreate = true;
	if (!isCreate) {
		var actionSets =parse2Json2( getParaentHiddenSetting());// parse2JSON("actionSets");
		if (typeof (actionSets)!="undefined"&&actionSets!="") {
			var settings = actionSets.settings;
			if ("update_params" in settings) {
				if (settings.update_params.length == 0) {
					canCreate = false;
				}
			}
		}
	}

	if(canCreate&&$(".updatePart[targetBoId='"+boModel.id+"']").length==0){
		var bo_fields_p=$('<div class="bo_fields_p" containerName="fieldsContainer" ></div>');
		var delPanel = $('<div class="del bo_fields_p_del"  containerName="fieldsContainer"  onclick="deleteFieldsContainerItem(this);"><i class="awsui-iconfont">&#xe626;</i></div>');
		bo_fields_p.append(delPanel);
		var bo_fields_info_p=$('<div class="awsui-input-group bo_fields_info_p"></div>');
		var bo_fields_info_p_col=$('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4" style="margin-top: 10px;"></span>');
		var target_bo_name = $('<div class="target_bo_name" targetBoId="'+boModel.id+'"><input class="awsui-input" style="font-weight: bold;background-color: #f8f8f8;" type="text" readonly value="'+boModel.boName+'"/></div>');
		bo_fields_info_p.append(bo_fields_info_p_col.append(target_bo_name));
		var triangle_col = $('<span class="awsui-col-md-3 awsui-col-sm-3 awsui-col-xs-3" style="padding-right:16px;"></span>');
		var triangle_=$('<div class="border-triangle-left"></div>');
		var triangle_addCondition = $('<div class="addFilterCondition" onclick="appendBOFieldsFiltersItem(\''+boModel.id+'\');">添加过滤条件</div>');

		var triangle_auto = $('<div class="auto" onclick="autoMapping(this);">自动匹配</div>');
		var triangle_reset = $('<div class="reset" onclick="resetAllField(this);">重置</div>');
		var openclose = $('<div style="display: inline-block;color: #5C5C5C;font-size: 12px;text-align: center; cursor: pointer;width: 100%;" onclick="openOrClose(this);" isShow="true"  title="收起"><i class="awsui-iconfont">&#xe606;</i></div>');

		triangle_col.append(triangle_.append(triangle_addCondition).append(triangle_auto).append(triangle_reset)).append(openclose);

		bo_fields_info_p.append(triangle_col);
		var source_bo_col =$('<span class="awsui-col-md-4 awsui-col-sm-4 awsui-col-xs-4" style="margin-top: 10px;"></span>');
		//请选择源表单数据源
		var source_bo_select = $('<select class="sourceBO source_filter_bo_'+boModel.id+' sourceBO_'+actionType+'" targetBoId="'+boModel.id+'"></select>');
		source_bo_col.append(source_bo_select);
		bo_fields_info_p.append(source_bo_col);
		var sourceBo_opt = {
			width:"108%",
			allowClear:true,
			placeholder:"请选择源表单数据源",
			callback:function(data){
				if(data.$element.val()==null || data.$element.val()==""){
					var bo_conditions_ = data.$element.parent().parent().parent().find(".bo_conditions");
					var bo_fields_items_ = data.$element.parent().parent().parent().find(".bo_fields_items");
					cleareSourceBoSelectVal(bo_conditions_,bo_fields_items_,boModel.id,boFields);
				}
			},
			data:parse2JSON("sidebar_boArr")
		};
		source_bo_select.select2(sourceBo_opt);
		//过滤条件
		var conditions = $("<div class='bo_conditions' targetBoId='"+boModel.id+"'></div>");

		var description = $("<div class='description'>对符合过滤条件的数据，进行以下字段的修改</div>")
		//bo字段
		var bo_fields_items = $('<div class="bo_fields_items" targetBoId="'+boModel.id+'"></div>');

		bo_fields_p.append(bo_fields_info_p).append(conditions).append(description).append(bo_fields_items);

		//目标表单数据源字段（自动列出所有字段）
		var boFields = boModel.fields;
		getSourceBoMetadataSelectData(bo_fields_items,boFields,source_bo_select.val(),"update");

		source_bo_select.on("select2:select", function (evt) {
			var id = evt.params.data.id;
			conditions.empty();
			appendBOFieldsFiltersItem(boModel.id);
			getSourceBoMetadataSelectData(bo_fields_items,boFields,id,"update");
			$(".bo_fields_items[targetBoId='"+boModel.id+"']").parent().find(".auto").show();
			$(".bo_fields_items[targetBoId='"+boModel.id+"']").parent().find(".reset").show();
		});



		var updatePart = $('<div class="updatePart" targetBoId="'+boModel.id+'"></div>');
		if(container.find(".updatePart").find(".dataTriggerDivider").length==0){
			updatePart.append('<div class="fieldremark"><div class="fieldremark_left">字段</div><div class="fieldremark_right">值</div></div>	');
			updatePart.append($('<div class="dataTriggerDivider" style="margin-top:15px;margin-bottom:15px;"><div class="nextTxt">修改策略</div></div>'));

		}

		updatePart.append(bo_fields_p);
		if(container.find(".updatePart").length==1){
			container.find(".updatePart:last").after(updatePart);
		}else{
			if (container.find(".updatePart").length==0){
				if(container.find("#createInsTypeRow").length>0){
					container.find("#createInsTypeRow").parent().prepend(updatePart);
				}else{
					container.append(updatePart);
				}

			} else{
				container.find(".updatePart:last").after(updatePart);
			}
		}

		//先渲染【修改部分】的源表单数据源的select2组件以及字段选择器，后边再给过滤条件的字段和要修改的字段赋值，否则赋值的时候找不到元素
		var actionSets =parse2Json2( getParaentHiddenSetting());// parse2JSON("actionSets");
		if (typeof (actionSets)!="undefined"&&actionSets!=""){
			var settings = actionSets.settings;
			if("update_params" in settings){
				if (settings.update_params.length>0){
					for(var i=0;i<settings.update_params.length;i++) {
						var setting = settings.update_params[i];
						if ("resourceBO" in setting) {
							var resourceBO = setting.resourceBO;
							var targetBO = setting.targetBO;
							if (boModel.id==targetBO){
								$(".updatePart").find(".source_filter_bo_"+targetBO).val(resourceBO).trigger("change");
								getSourceBoMetadataSelectData($(".updatePart").find(".bo_fields_items[targetBoId='"+targetBO+"']"),boModel.fields,resourceBO,"update");
							}
							$(".updatePart").find(".bo_fields_items[targetBoId='"+targetBO+"']").parent().find(".auto").show();
							$(".updatePart").find(".bo_fields_items[targetBoId='"+targetBO+"']").parent().find(".reset").show();
						}else{
							var targetBO = setting.targetBO;
							if (boModel.id==targetBO){
								$(".updatePart").find(".source_filter_bo_"+targetBO).val("").trigger("change");
								appendBOFieldsItemsContent($(".updatePart").find(".bo_fields_items[targetBoId='"+targetBO+"']"),boModel.fields,"","update");
							}
							$(".updatePart").find(".bo_fields_items[targetBoId='"+targetBO+"']").parent().find(".auto").hide();
							$(".updatePart").find(".bo_fields_items[targetBoId='"+targetBO+"']").parent().find(".reset").hide();

						}
					}
				}else{
					//$(".updatePart").remove();
				}
			}
		}

		//默认有一条空的过滤条件设置
		appendBOFieldsFiltersItem(boModel.id);
		//回填过滤条件
		setBOFieldFilters(boModel.id);
	}
	if(!canCreate&&$(".updatePart").length>0){
		$(".updatePart").remove();
	}
	if(boData!=null){
		container.append($('<div class="dataTriggerDivider"><div class="nextTxt">新增策略</div></div>'));
		var rowIns = $('<div id="createInsTypeRow" class="awsui-row" style="position: relative;height:32px;border-top: 1px solid #f1f1f1;line-height: 13px;width: 98%;margin-left: 10px;">');
		var insTitle = $('<div class="awsui-col-xs-6 awsui-col-sm-6 awsui-col-md-6 awsui-col-lg-6 awsui-form-parent" style="position: absolute;"><div class="description" style="margin-left:-5px;line-height: 13px;">若找不到符合过滤条件的数据，则根据以下配置在目标表单中新增数据</div></div>');
		var insd1= $('<div class="awsui-col-xs-5 awsui-col-sm-5 awsui-col-md-5 awsui-col-lg-5 awsui-form-parent" style="position: absolute;right: 3%"></div>');
		var insd2= $('<div class="awsui-col-xs-5 awsui-col-sm-5 awsui-col-md-5 awsui-col-lg-5" style=""></div>');
		var insin1= $('<input class="awsui-radio" name="createInsType_updateOrAdd" id="createNewInstance_updateOrAdd" value="createNewInstance" type="radio"/>');
		var insla1= $('<label class="awsui-radio-label" for="createNewInstance_updateOrAdd">同步创建新实例</label>');

		var insd3= $('<div class="awsui-col-xs-5 awsui-col-sm-5 awsui-col-md-5 awsui-col-lg-5" style=""></div>');
		var insin2= $('<input class="awsui-radio" name="createInsType_updateOrAdd" id="addInExistingInstance_updateOrAdd" value="addInExistingInstance" type="radio"/>');
		var insla2= $('<label class="awsui-radio-label" for="addInExistingInstance_updateOrAdd">在已有实例新增</label>');

		insd1.append(insd2.append(insin1).append(insla1)).append(insd3.append(insin2).append(insla2));

		rowIns.append(insTitle).append(insd1);


		var row = $('<div id="processCreater_addOrUpdate" class="awsui-row" style="width: 98%;height:32px;position: relative;border-top: 1px solid #f1f1f1;border-bottom: 1px solid #f1f1f1;margin-left: 10px;">');
		var description2 = $('<div class="awsui-col-xs-5 awsui-col-sm-5 awsui-col-md-5 awsui-col-lg-5 awsui-form-parent" style="position: absolute;line-height: 13px;"><div class="description" style="margin-left: -5px;">实例选项</div></div>');
		var d1= $('<div class="awsui-col-xs-7 awsui-col-sm-7 awsui-col-md-7 awsui-col-lg-7 awsui-form-parent" style="position: absolute;left: 13%"></div>');
		var d2= $('<div class="awsui-col-xs-3 awsui-col-sm-3 awsui-col-md-3 awsui-col-lg-3" style=""></div>');
		var in1= $('<input class="awsui-radio" name="creater_updateOrAdd" id="isMyself_updateOrAdd" value="0" type="radio"/>');
		var la1= $('<label class="awsui-radio-label" for="isMyself_updateOrAdd">发起人是自己</label>');

		var d3= $('<div class="awsui-col-xs-3 awsui-col-sm-3 awsui-col-md-3 awsui-col-lg-3" style=""></div>');
		var in2= $('<input class="awsui-radio" name="creater_updateOrAdd" id="isDesignatedaccount_updateOrAdd" value="1" type="radio"/>');
		var la2= $('<label class="awsui-radio-label" for="isDesignatedaccount_updateOrAdd">指定账户</label>');

		var d4= $('<div class="awsui-col-xs-5 awsui-col-sm-5 awsui-col-md-5 awsui-col-lg-5"></div>');
		var in3= $('<span class="required"><input type="text" id="addnewdata_creater_address_updateOrAdd" class="awsui-input" style="width:200px;display:none;"/></span>');

		d1.append(d2.append(in1).append(la1)).append(d3.append(in2).append(la2)).append(d4.append(in3));

		row.append(description2).append(d1);

		//修改/新增数据-新增部分增加过滤条件设置
		var addInstanceCondition_addOrUpdateData = $('<div id="addInstanceCondition_addOrUpdateData"></div>');
		var add_new_data_p = $('<div class="add_new_data_p"></div>');
		var rowfilter = $('<div class="awsui-row"></div>');
		var col2 = $('<div class="awsui-col-xs-2 awsui-col-sm-2 awsui-col-md-2 awsui-col-lg-2 awsui-text" style="width:100px;"></div>');
		var addBtn = $('<div class="addFormField" onclick="addInstance();" style="padding-left: 0px;"><i class="addBtnIconFont awsui-iconfont">&#xe623;</i>添加过滤条件</div>');

		var col9 = $('<div class="awsui-col-xs-9 awsui-col-sm-9 awsui-col-md-9 awsui-col-lg-9 awsui-form-parent"><p class="trigger_txt">符合以下条件的表单实例,该表单各BO表的BINDID数据范围</p></div>');

		var container_ins = $('<div class="addOrUp_instance_container"></div>');
		addInstanceCondition_addOrUpdateData.append(add_new_data_p.append(rowfilter.append(col2.append(addBtn)).append(col9))).append(container_ins);

		var addPart = $('<div class="addPart"></div>');

		container.append(rowIns).append(row).append(addInstanceCondition_addOrUpdateData).append(addPart);

		appendBOFields(addPart,boData);

		in1.check();
		in2.check();
		insin1.check();
		insin2.check();

		if(actionType=="addOrUpdateData"){
			if(isCreate){
				var isProcess = $("#isProcess").val();
				//是否是流程
				if(isProcess==="true") {
					$("#processCreater_addOrUpdate").show();

				}else{
					$("#processCreater_addOrUpdate").hide();

				}
			}


			$("input[name='creater_updateOrAdd']").on("ifChanged",function(){//切换发起人类型
				if ($(this).attr("id")=="isMyself_updateOrAdd"){//发起人是自己
					$("#addnewdata_creater_address_updateOrAdd").parent().parent().hide();
					$("#addnewdata_creater_address_updateOrAdd").val("").trigger("change");
				} else{//指定账户
					$("#addnewdata_creater_address_updateOrAdd").parent().parent().show().css("display","inline-block");
					var options = {
						allowAnyValue:true,
						dialogId : "batchUpdateReport",
						filter : {
							addressType: "user",
							isAdvMode: true,
							addressSetting: {
								layerFrom: "1",
								layerTo: "3",
								range: "department|position|role|team",
								delimiter: " ",
								choiceType: "single",
								leafType: "user"
							},
							sourceField : "UID",
							targetField : "addnewdata_creater_address_updateOrAdd"
						},
						inDialog : false//是否在dialog内部
					};
					$("#addnewdata_creater_address_updateOrAdd").address(options);
				}
			});
			$("input[name='createInsType_updateOrAdd']").on("ifChanged",function(){//切换新增类型
				if ($(this).attr("id")=="createNewInstance_updateOrAdd"){//同步创建新实例
					$("#addInstanceCondition_addOrUpdateData").hide();
				} else{//
					$("#addInstanceCondition_addOrUpdateData").show();
				}
			});
			$("#isMyself_updateOrAdd").check("check");
			$("#createNewInstance_updateOrAdd").check("check");
			var actionSets = parse2Json2( getParaentHiddenSetting());
			if(isCreate==false&&typeof (actionSets)!="undefined"&&actionSets!=""){

				if((actionSets.isProcess==true || actionSets.isProcess==="true")) {
					$("#processCreater_addOrUpdate").show();
					if("createrType" in actionSets){
						if (actionSets.createrType==0){
							$("#isMyself_updateOrAdd").check("check");
						} else{
							$("#isDesignatedaccount_updateOrAdd").check("check");
							$("#addnewdata_creater_address_updateOrAdd").val(actionSets.creater).trigger("change");
						}
					}else {
						$("#isMyself_updateOrAdd").check("check");
					}
				}else{
					$("#processCreater_addOrUpdate").hide();
				}

				if("createInsType" in actionSets){
					if (actionSets.createInsType=='createNewInstance'){
						$("#createNewInstance_updateOrAdd").check("check");
						$("#addInstanceCondition_addOrUpdateData").hide();
					} else{
						$("#addInExistingInstance_updateOrAdd").check("check");
						$("#addInstanceCondition_addOrUpdateData").show();
					}
				}else {
					$("#createNewInstance_updateOrAdd").check("check");
					$("#addInstanceCondition_addOrUpdateData").hide();
				}
			}
		}
	}

	showDeleteBtn();

	if($("#"+actionType+"Content").find(".bo_fields_p").length>0){
		$("#"+actionType+"NoData").prev().show();
		$("#"+actionType+"NoData").hide();
		$(".fieldremark").show();
	}
}

/*----新增/修改数据end------*/


function initDataTriggerNotifyPanel() {
	$("input[name='dataTrigger-messageType']").on("ifChanged", function () {
		if ($(this).prop("checked")) {
			if ($(this).val() == "mail") {
				if ($("input[name='dataTrigger_mailradiogroup']:checked").length == 0) {
					$("input[name='dataTrigger_mailradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "message") {
				if ($("input[name='dataTrigger_smsradiogroup']:checked").length == 0) {
					$("input[name='dataTrigger_smsradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "dingTalk") {
				$("#sendNotice_ContentRow").show();
				if ($("input[name='dataTrigger_dingdingradiogroup']:checked").length == 0) {
					$("input[name='dataTrigger_dingdingradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "enterpriseWechat") {
				$("#sendNotice_ContentRow").show();
				if ($("input[name='dataTrigger_wechatradiogroup']:checked").length == 0) {
					$("input[name='dataTrigger_wechatradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "feishu") {
				$("#sendNotice_ContentRow").show();
				if ($("input[name='dataTrigger_feishuradiogroup']:checked").length == 0) {
					$("input[name='dataTrigger_feishuradiogroup'][defaultflag='1']").check("check");
				}
			}
		} else {
			if ($(this).val() == "mail") {
				$("input[name='dataTrigger_mailradiogroup']").check("uncheck");
				$("#dataTrigger-notifyTpl .selectedMailTpl").html("");
			} else if ($(this).val() == "message") {
				$("input[name='dataTrigger_smsradiogroup']").check("uncheck");
				$("#dataTrigger-notifyTpl .selectedSmsTpl").html("");
			} else if ($(this).val() == "dingTalk") {
				$("input[name='dataTrigger_dingdingradiogroup']").check("uncheck");
				$("#dataTrigger-notifyTpl .selectedDingTpl").html("");
			} else if ($(this).val() == "enterpriseWechat") {
				$("input[name='dataTrigger_wechatradiogroup']").check("uncheck");
				$("#dataTrigger-notifyTpl .selectedWechatTpl").html("");
			} else if ($(this).val() == "feishu") {
				$("input[name='dataTrigger_feishuradiogroup']").check("uncheck");
				$("#dataTrigger-notifyTpl .selectedFeishuTpl").html("");
			}
			if(!$("input[name='dataTrigger_wechatradiogroup']").prop("checked")&&!$("input[name='dataTrigger_dingdingradiogroup']").prop("checked")&&!$("input[name='dataTrigger_feishuradiogroup']").prop("checked")){
				/*window["sendContent_Codemirror"].setValue('')
				$("#sendContent").val("");*/
				$("#sendNotice_ContentRow").hide();


			}
		}
	});
	$("input[name='dataTrigger_mailradiogroup']").on("ifChecked", function () {
		$("input[name='dataTrigger-messageType'][value='mail']").check("check");
	});
	$("input[name='dataTrigger_smsradiogroup']").on("ifChecked", function () {
		$("input[name='dataTrigger-messageType'][value='message']").check("check");
	});
	$("input[name='dataTrigger_dingdingradiogroup']").on("ifChecked", function () {
		$("input[name='dataTrigger-messageType'][value='dingTalk']").check("check");
	});
	$("input[name='dataTrigger_wechatradiogroup']").on("ifChecked", function () {
		$("input[name='dataTrigger-messageType'][value='enterpriseWechat']").check("check");
	});
	$("input[name='dataTrigger_feishuradiogroup']").on("ifChecked", function () {
		$("input[name='dataTrigger-messageType'][value='feishu']").check("check");
	});
	//不可用的隐藏
	if (typeof (messageType_disableMail)!="undefined"&&messageType_disableMail.indexOf("disabled") > -1) {
		$("#dataTrigger-notifyTpl .mailTplPanel").hide();
	}
	if (typeof (messageType_disableSMS)!="undefined"&&messageType_disableSMS.indexOf("disabled") > -1) {
		$("#dataTrigger-notifyTpl .smsTplPanel").hide();
	}
	if (typeof (messageType_disableWechat)!="undefined"&&messageType_disableWechat.indexOf("disabled") > -1) {
		$("#dataTrigger-notifyTpl .wechatTplPanel").hide();
	}
	if (typeof (messageType_disableDingDing)!="undefined"&&messageType_disableDingDing.indexOf("disabled") > -1) {
		$("#dataTrigger-notifyTpl .dingTplPanel").hide();
	}
	if (typeof (messageType_disableFeishu)!="undefined"&&messageType_disableFeishu.indexOf("disabled") > -1) {
		$("#dataTrigger-notifyTpl .feishuTplPanel").hide();
	}



	var sendTo = null;
	//根据通知类型和模板的json初始化显示
	var actionSets =parse2Json2( getParaentHiddenSetting());// parse2JSON("actionSets");
	if (typeof (actionSets)!="undefined"&&actionSets!="") {
		var notifyConfig = actionSets.settings;
		if (typeof (notifyConfig)!="undefined"&&notifyConfig != "") {
			var notifyConfigJson = notifyConfig;
			if (notifyConfigJson.taskReminder) {
				var reminderTaskArr = notifyConfigJson.taskReminder;
				for (var i = 0; i < reminderTaskArr.length; i++) {
					var json = reminderTaskArr[i];
					var notifyType = json.notifyType;
					var templateId = json.templateId;
					if (notifyType == "mail") {
						$("input[name='dataTrigger-messageType'][value='" + notifyType + "']").check("check");
						$("input[name='dataTrigger_mailradiogroup'][value='" + templateId + "']").check("check");
					} else if (notifyType == "message") {
						$("input[name='dataTrigger-messageType'][value='" + notifyType + "']").check("check");
						$("input[name='dataTrigger_smsradiogroup'][value='" + templateId + "']").check("check");
					} else if (notifyType == "dingTalk") {
						$("input[name='dataTrigger-messageType'][value='" + notifyType + "']").check("check");
						$("input[name='dataTrigger_dingdingradiogroup']").check("check");
					} else if (notifyType == "enterpriseWechat") {
						$("input[name='dataTrigger-messageType'][value='" + notifyType + "']").check("check");
						$("input[name='dataTrigger_wechatradiogroup']").check("check");
					} else if (notifyType == "feishu") {
						$("input[name='dataTrigger-messageType'][value='" + notifyType + "']").check("check");
						$("input[name='dataTrigger_feishuradiogroup']").check("check");
					}
				}
			}
			sendTo = notifyConfigJson.sendTo;
			//$("#sendTo").val(notifyConfigJson.sendTo).trigger("change");
			$("#sendContent").val(notifyConfigJson.sendContent);
		}
	}

	FixUsers(sendTo);
}

function FixUsers(sendTo) {
    var isDing = isDingtalk();
    var config = {
        addressSet: {
            inDialog: isDing ? false : true,
            filter: {
                isAdvMode: true,
                addressSetting: {
                    choiceType: "multiple"
                },
                sourceField: "UID,UID"
            },
            isLiveSearch: false
        },
        target: $("#dataTrigger_uids_user_div"),
        inputId: "sendTo",
        sid: parent.$("#sid").val(),
        data: sendTo != null ? {value: sendTo} : null
    }
    if (isDing) {
        config.targetWindow = parent.parent;
    }
    addressAtFx.init(config);
}
/**
 * 清空源表单数据表，修改类型不显示源表单数据源选项并且后边选项变更为@公式输入框
 * @param conditionsPanel
 * @param fieldsPanel
 * @param boId
 * @param boFields
 */
function cleareSourceBoSelectVal(conditionsPanel,fieldsPanel,boId,boFields) {
	conditionsPanel.empty();
	appendBOFieldsFiltersItem(boId);
	appendBOFieldsItemsContent(fieldsPanel,boFields,"","update");
	$(".bo_fields_items[targetBoId='"+boId+"']").parent().find(".auto").hide();
	$(".bo_fields_items[targetBoId='"+boId+"']").parent().find(".reset").hide();
}

function canelActionEvent() {
	parent.$.mask("close");
	var parentIfm ="";
	if (pageFlag=="processPage"){
		parentIfm =$("#frmMain",window.parent.document).find("iframe[tit='bmportal']").contents().find(".awsui-layout-iframe:visible").contents().find("iframe[id='properties_frame']");
		if(parentIfm.length==0){
			parentIfm = $("#frmMain",window.parent.document).find("iframe[src='./w?sid="+$("#sid").val()+"&cmd=CONSOLE_M_BM_PORTAL']").contents().find(".awsui-layout-iframe:visible").contents().find("iframe[id='properties_frame']");
		}
        if(isDingtalk() || parentIfm.length==0){
            parentIfm =$("iframe[id='properties_frame']",window.parent.document);
        }
	}else{
		parentIfm =$("#frmMain",window.parent.document).find("iframe[tit='bmportal']").contents().find(".awsui-layout-iframe:visible").contents().find("iframe[id='processPropertyp_iframe']");
		if(parentIfm.length==0){
			parentIfm = $("#frmMain",window.parent.document).find("iframe[src='./w?sid="+$("#sid").val()+"&cmd=CONSOLE_M_BM_PORTAL']").contents().find(".awsui-layout-iframe:visible").contents().find("iframe[id='processPropertyp_iframe']");
		}
        if(isDingtalk() || parentIfm.length==0){
            parentIfm =$("iframe[id='processPropertyp_iframe']",window.parent.document);
        }
	}
	parentIfm.contents().find("#window-mask").remove();
	var w = $(window).width();
	parent.$(".awsui-sidebar").animate({
		'right': '-' + w + 'px'
	}, 1000);
}

function getFilterParams(filters,ele) {
	var filterItem = {};
	var v1=$(ele).find(".resourceSet").val();
	var mt = $(ele).find(".mappingType").val();
	var v2="";
	if(mt==0){
		v2 = $(ele).find("select.compareVal").val();
	}else{
		v2 = $(ele).find("input.compareVal").val();
	}
	if (v1!=""&&v2!=""){
		filterItem.resourceSet = v1;
		filterItem.compareType = mt;
		filterItem.compareValue =v2;
		filters.push(filterItem);
	}
	return filters;
}
function getFieldParams(fields,item) {
	var fieldItem = {};
	fieldItem.resourceSet = $(item).find(".resourceSet").attr("targetFieldId");
	fieldItem.compareType = $(item).find(".mappingType").val();
	var cv = "";
	if(fieldItem.compareType==0){
		cv = $(item).find("select.compareVal").val();
	}else{
		cv = $(item).find("input.compareVal").val();
	}
	fieldItem.compareValue = cv;
	if (cv!=""){
		fields.push(fieldItem);
	}
	return fields;
}
function saveActionData() {
	var text = "";
	var desc = "";
	var formParamNum = 0;//设置的表单数据源个数
	var filterParamNum=0;//设置的过滤条件个数

	var actionItemSettings = {};//动作参数信息
	actionItemSettings.id=new UUID().id;
	actionItemSettings.actionType = actionType;
	if (actionType=="updateCurrentForm"){
		text="修改当前表单";
		desc="将数据同步新增到指定DW或流程";
		var $currentFromItem = $(".update_current_from_item");
		/*获取参数结果集**/
		var params = [];
		$currentFromItem.each(function (index,ele) {
			var param = {};
			var v1= $(ele).find(".resourceSet").val();
			var v2=$(ele).find(".compareVal").val();
			if (v1!=""&&v2!=""){
				param.resourceSet = v1;//bo字段id
				param.compareValue = v2;
				param.index = "";
				params.push(param);
			}
		});
		formParamNum = params.length;
		actionItemSettings.settings = params;

	} else if(actionType=="addNewData"){
		var isSave = true;
		text="新增数据";
		desc="将数据同步新增到指定DW或流程";
		var $addNewDataContent = $("#addNewDataContent");
		var $addNewCondition = $addNewDataContent.find(".create_instance_container");
		var $addNewFields = $addNewDataContent.find(".bo_fields_container");
		var targetForm = $addNewDataContent.find("#"+actionType+"_input").val();//目标表单
		var createInsType = $addNewDataContent.find('input[name="createInsType"]:checked').val();
		var createrType = $addNewDataContent.find('input[name="creater"]:checked').val();
		var creater = $addNewDataContent.find("#addnewdata_creater_address").val();//发起人
		var params=[];

		var filters = [];
		$addNewCondition.find(".bo_fields_p").each(function (index,ele) {
			$(ele).find(".field_item").each(function (indx,item) {
				filters = getFilterParams(filters,item);
			});
			filterParamNum += filters.length;
		});

		$addNewFields.find(".bo_fields_p").each(function (index,ele) {
			var param = {};
			param.resourceBO = $(ele).find(".sourceBO").val();
			param.targetBO = $(ele).find(".target_bo_name").attr("targetBoId");
			var fields =[];
			$(ele).find(".field_item").each(function (indx,item) {
				fields = getFieldParams(fields,item);
			});
			formParamNum += fields.length;
			param.fields = fields;
			param.resourceBO = $(ele).find(".sourceBO").val();
			param.targetBO = $(ele).find(".target_bo_name").attr("targetBoId");
			if (fields.length>0){
				params.push(param);
			}
		});

		actionItemSettings.targetForm = targetForm;
		actionItemSettings.isProcess = $("#isProcess").val();
		actionItemSettings.createInsType = createInsType;
		actionItemSettings.createrType = createrType;
		actionItemSettings.creater = creater;
		if(createrType=="1"&&(creater==""||creater==null)){
            try {
                window.parent.parent.parent.$.simpleAlert("请选择指定账户", "info");
            } catch (e) {
                $.simpleAlert("请选择指定账户", "info");
            }
			return false;
		}
		if(createInsType == "addInExistingInstance"&&filters.length==0){
			isSave = false;
		}
		if(!isSave){
            try {
                window.parent.parent.parent.$.simpleAlert("请设置至少一条过滤条件", "info");
            } catch (e) {
                $.simpleAlert("请设置至少一条过滤条件", "info");
            }
			return false;
		}
		var settings = {};
		settings.filters=filters;
		settings.fields=params;
		actionItemSettings.settings = settings;

	} else if(actionType=="updateData"){
		var isSave = true;
		text="修改数据";
		desc="修改符合过滤条件的数据";
		var $updateDataContent = $("#updateDataContent");
		var targetForm = $updateDataContent.find("#"+actionType+"_input").val();//目标表单
		var params=[];
		$updateDataContent.find(".bo_fields_p").each(function (index,ele) {
			var param = {};
			param.resourceBO = $(ele).find(".sourceBO").val();
			param.targetBO = $(ele).find(".target_bo_name").attr("targetBoId");
			var filters = [];
			$(ele).find(".bo_conditions").find(".field_item").each(function (indx,item) {
				filters = getFilterParams(filters,item);
			});

			var fields =[];
			$(ele).find(".bo_fields_items").find(".field_item").each(function (indx,item) {
				fields = getFieldParams(fields,item);
			});
			formParamNum += fields.length;
			filterParamNum += filters.length;
			param.filters = filters;
			param.fields = fields;
			if(filters.length==0){
				isSave = false;
			}
			if (fields.length>0||filters.length>0) {
				params.push(param);
			}

		});
		if(!isSave){
            try {
                window.parent.parent.parent.$.simpleAlert("请设置至少一条过滤条件", "info");
            } catch (e) {
                $.simpleAlert("请设置至少一条过滤条件", "info");
            }
			return false;
		}
		actionItemSettings.targetForm = targetForm;
		actionItemSettings.settings = params;

	} else if(actionType=="deleteData"){
		var isSave = true;
		text="删除数据";
		desc="删除符合条件的数据";
		var $deleteDataContent =  $("#deleteDataContent");
		var targetForm = $deleteDataContent.find("#"+actionType+"_input").val();//目标表单
		var deleteType = $deleteDataContent.find('input[name="radioGroup"]:checked').val();
		var params = [];
		if (deleteType=="instanceCk") {//实例数据条件
			var param = {};
			var filters = [];
			$deleteDataContent.find(".delete_instance_container").find(".bo_conditions").find(".field_item").each(function (index,ele) {
				filters = getFilterParams(filters,ele);
			});
			filterParamNum += filters.length;
			param.filters = filters;
			if(filters.length==0){
				isSave = false;
			}
			if (filters.length>0) {
				params.push(param);
			}

		}else{
			$deleteDataContent.find(".delete_bo_fields_container").find(".bo_fields_p").each(function (index,ele) {
				var param= {};
				var targetBo = $(ele).find(".target_bo_name").attr("targetBoId");
				var filters = [];
				$(ele).find(".bo_conditions").find(".field_item").each(function (index,item) {
					filters = getFilterParams(filters,item);
				});
				param.targetBO = targetBo;
				filterParamNum += filters.length;
				param.filters = filters;
				if(filters.length==0){
					isSave = false;
				}
				if (filters.length>0) {
					params.push(param);
				}
			});

		}
		if(!isSave){
            try {
                window.parent.parent.parent.$.simpleAlert("请设置至少一条过滤条件", "info");
            } catch (e) {
                $.simpleAlert("请设置至少一条过滤条件", "info");
            }
			return false;
		}
		actionItemSettings.targetForm = targetForm;
		actionItemSettings.deleteType = deleteType;
		actionItemSettings.settings = params;

	} else if(actionType=="addOrUpdateData"){
		text="修改/新增数据";
		desc="修改或同步新增到指定DW或流程";
		//修改部分
		var isSave = true;
		var $addOrUpdateDataContent = $("#addOrUpdateDataContent");
		var $updatePart = $addOrUpdateDataContent.find(".updatePart");
		var targetForm = $addOrUpdateDataContent.find("#"+actionType+"_input").val();//目标表单
		var update_params=[];
		$updatePart.find(".bo_fields_p").each(function (index,ele) {
			var param = {};
			param.resourceBO = $(ele).find(".sourceBO").val();
			param.targetBO = $(ele).find(".target_bo_name").attr("targetBoId");
			var filters = [];
			$(ele).find(".bo_conditions").find(".field_item").each(function (indx,item) {
				filters = getFilterParams(filters,item);
			});

			var fields =[];
			$(ele).find(".bo_fields_items").find(".field_item").each(function (indx,item) {
				fields = getFieldParams(fields,item);
			});
			param.filters = filters;
			param.fields = fields;
			filterParamNum += filters.length;
			formParamNum +=fields.length;
			if(filters.length==0){
				isSave = false;
			}
			if (fields.length>0||filters.length>0) {
				update_params.push(param);
			}

		});


		//新增部分
		var $addPart = $addOrUpdateDataContent.find(".addPart");
		var $addNewCondition = $addOrUpdateDataContent.find(".addOrUp_instance_container");
		var createInsType = $addOrUpdateDataContent.find('input[name="createInsType_updateOrAdd"]:checked').val();
		var createrType = $addOrUpdateDataContent.find('input[name="creater_updateOrAdd"]:checked').val();
		var creater = $addOrUpdateDataContent.find("#addnewdata_creater_address_updateOrAdd").val();//发起人

		//新增部分的过滤条件
		var add_filters = [];
		$addNewCondition.find(".bo_fields_p").each(function (index,ele) {
			$(ele).find(".field_item").each(function (indx,item) {
				add_filters = getFilterParams(add_filters,item);
			});
			filterParamNum += add_filters.length;
		});

		var add_params=[];
		$addPart.find(".bo_fields_p").each(function (index,ele) {
			var param = {};
			param.resourceBO = $(ele).find(".sourceBO").val();
			param.targetBO = $(ele).find(".target_bo_name").attr("targetBoId");
			var fields =[];
			$(ele).find(".field_item").each(function (indx,item) {
				fields = getFieldParams(fields,item);
			});
			param.fields = fields;
			formParamNum += fields.length;

			if (fields.length>0) {
				add_params.push(param);
			}
		});
		actionItemSettings.targetForm = targetForm;
		actionItemSettings.isProcess =  $("#isProcess").val();
		actionItemSettings.createInsType = createInsType;
		actionItemSettings.createrType = createrType;
		actionItemSettings.creater = creater;
		if(createrType=="1"&&(creater==""||creater==null)){
            try {
                window.parent.parent.parent.$.simpleAlert("请选择指定账户", "info");
            } catch (e) {
                $.simpleAlert("请选择指定账户", "info");
            }
			return false;
		}
		if(createInsType == "addInExistingInstance" && add_filters.length==0){
			isSave = false;
		}

		if(!isSave){
            try {
                window.parent.parent.parent.$.simpleAlert("请设置至少一条过滤条件", "info");
            } catch (e) {
                $.simpleAlert("请设置至少一条过滤条件", "info");
            }
			return false;
		}


		var settings = {};
		settings.update_params=update_params;

		var addPartParams = {};
		addPartParams.add_filters=add_filters;
		addPartParams.add_fields = add_params;
		settings.add_params=addPartParams;

		actionItemSettings.settings = settings;
	}else if(actionType=="sendNotice"){
		var $sendNoticeContent = $("#sendNoticeContent");
		if ($sendNoticeContent.find("input[name='dataTrigger-messageType']:checked").length == 0) {
            try {
                window.parent.parent.parent.$.simpleAlert("请选择催办通知模板", "info", 2000);
            } catch (e) {
                $.simpleAlert("请选择催办通知模板", "info", 2000);
            }
			return false;
		} else {
			if ($sendNoticeContent.find("input[name='dataTrigger-messageType'][id='dataTrigger_notifyMail']").prop("checked")) {
				if ($sendNoticeContent.find("input[name='dataTrigger_mailradiogroup']:checked").length == 0) {
                    try {
                        window.parent.parent.parent.$.simpleAlert("邮件通知模板不能为空", "info", 2000);
                    } catch (e) {
                        $.simpleAlert("邮件通知模板不能为空", "info", 2000);
                    }
					return false;
				}
			}
			if ($sendNoticeContent.find("input[name='dataTrigger-messageType'][id='dataTrigger_notifysms']").prop("checked")) {
				if ($sendNoticeContent.find("input[name='dataTrigger_smsradiogroup']:checked").length == 0) {
                    try {
                        window.parent.parent.parent.$.simpleAlert("短信通知模板不能为空", "info", 2000);
                    } catch (e) {
                        $.simpleAlert("短信通知模板不能为空", "info", 2000);
                    }
					return false;
				}
			}
		}
		text="发送消息";
		desc="发送通知消息";
		/*获取参数结果集**/
		var notifyConfig = {};
		var taskReminder = [];
		if ($sendNoticeContent.find("input[name='dataTrigger-messageType']:checked").length > 0) {
			$sendNoticeContent.find("input[name='dataTrigger-messageType']:checked").each(function () {
				var notify = {};
				notify.notifyType = $(this).val();
				formParamNum += $(this).val()+",";
				if ($(this).val() == "mail") {
					notify.templateId = $sendNoticeContent.find("input[name='dataTrigger_mailradiogroup']:checked").val();
				} else if ($(this).val() == "message") {
					notify.templateId = $sendNoticeContent.find("input[name='dataTrigger_smsradiogroup']:checked").val();
				}
				taskReminder.push(notify);
			});
		}
		notifyConfig.taskReminder = taskReminder;
		notifyConfig.sendTo = $("#sendTo").val();
		var sendContent = $("#sendContent").val();
		if(!$("input[name='dataTrigger_wechatradiogroup']").prop("checked")&&!$("input[name='dataTrigger_dingdingradiogroup']").prop("checked")&&!$("input[name='dataTrigger_feishuradiogroup']").prop("checked")){
			sendContent = "";
		}
		notifyConfig.sendContent = sendContent;
		actionItemSettings.settings = notifyConfig;

		if($("#sendTo").val()==""||$("#sendTo").val()==null){
            try {
                window.parent.parent.parent.$.simpleAlert("请填写接收对象", "info");
            } catch (e) {
                $.simpleAlert("请填写接收对象", "info");
            }
			return false;
		}
	}
	actionItemSettings.text=text;
	actionItemSettings.desc=desc;
	actionItemSettings.formParamNum=formParamNum;
	actionItemSettings.filterParamNum=filterParamNum;

	//将该动作追加到THEN
	var parentIfm ="";
	if (pageFlag=="processPage"){
		parentIfm =$("#frmMain",window.parent.document).find("iframe[tit='bmportal']").contents().find(".awsui-layout-iframe:visible").contents().find("iframe[id='properties_frame']");
		if(parentIfm.length==0){
			parentIfm = $("#frmMain",window.parent.document).find("iframe[src='./w?sid="+$("#sid").val()+"&cmd=CONSOLE_M_BM_PORTAL']").contents().find(".awsui-layout-iframe:visible").contents().find("iframe[id='properties_frame']");
		}
        if(isDingtalk() || parentIfm.length==0){
            parentIfm =$("iframe[id='properties_frame']",window.parent.document);
        }
	}else{
		parentIfm =$("#frmMain",window.parent.document).find("iframe[tit='bmportal']").contents().find(".awsui-layout-iframe:visible").contents().find("iframe[id='processPropertyp_iframe']");
		if(parentIfm.length==0){
			parentIfm = $("#frmMain",window.parent.document).find("iframe[src='./w?sid="+$("#sid").val()+"&cmd=CONSOLE_M_BM_PORTAL']").contents().find(".awsui-layout-iframe:visible").contents().find("iframe[id='processPropertyp_iframe']");
		}
        if(isDingtalk() || parentIfm.length==0){
            parentIfm =$("iframe[id='processPropertyp_iframe']",window.parent.document);
        }
	}
	var container = parentIfm.contents().find("div[id='dataTriggerConditionActionItems_"+index+"']");
	parentIfm[0].contentWindow.appendDataTriggerActionItem(actionItemSettings,container,index);

    try {
        window.parent.parent.parent.$.simpleAlert("保存成功", "ok");
    } catch (e) {
        $.simpleAlert("保存成功", "ok");
    }
}

/**
 * 自动匹配
 */
function autoMapping(target) {
	var container = $(target).parent().parent().parent().parent();
	var targetBoId = container.find(".target_bo_name").attr("targetBoId");
	var sourceBoId = container.find(".sourceBO").val();

	var url = './jd?sid=' + parent.$("#sid").val() + '&cmd=CONSOLE_M_PROCESS_DESIGNER_DATATRIGGER_AUTO_MAPPING&t=' + Math.random();
	awsui.ajax.post(url, {
		targetBoId: targetBoId,
		sourceBoId:sourceBoId
	}, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			var boFields = responseObject.data.boFields;
			var bo_fields_items = container.find(".bo_fields_items");
			if(typeof (boFields)!="undefined" && boFields.length>0){
				for (var i=0;i<boFields.length;i++){
					var boField = boFields[i];
					bo_fields_items.find(".mappingType_"+actionType+"[resourceFieldId='"+boField.resourceSet+"']").val("0").trigger("change");
					var select = bo_fields_items.find("select.compareVal_"+actionType+"[resourceFieldId='"+boField.resourceSet+"']");
					select.val(boField.compareValue).trigger("change");
					select.parent().show();
					select.parent().next().hide();

					var tipTxt = boField.tipTxt;
					if (tipTxt!=""){
						if(select.parent().parent().find("p").length==0)
							select.parent().parent().append($('<p class="tipMessage">'+tipTxt+'</p>'));
						else
							select.parent().parent().find("p").show().text(tipTxt);
					}else{
						select.parent().parent().find("p").hide();
					}

					select.parent().parent().find(".sign_"+actionType).show();
				}
			}else{
				$.simpleAlert("没有可匹配的字段","info");
			}
		} else {

		}
	}, 'json');
}

function showDeleteBtn() {
	$(".field_item,.bo_fields_p").mouseover(function (e) {
		if (!$(e.target).hasClass("awsui-at")) {
			var type = $(this).attr("containerName");
			$(this).find(".del[containerName='"+type+"']").show();
		}
	});
	$(".field_item,.bo_fields_p").mouseout(function(e) {
		if ($("#expTree").is(":visible")==false)
			$(e.currentTarget).find(".del").hide();
	});
}

function parse2Json2(dataArr) {
	if (typeof dataArr !="undefined" && dataArr!=""){
		return JSON.parse(dataArr);
	}
	return "";
}

function parse2JSON(id) {
	var dataArr = $("#"+id).text();
	return parse2Json2(dataArr);
}
function isFindDeleteField(defaultValue,sourceBoMetaData){
	//将值赋给select，如果select中没有该值，拼一个option进去，显示已删除字样
	var isFind = false;
	if(sourceBoMetaData!=null && sourceBoMetaData.length>0){
		for(var i=0;i<sourceBoMetaData.length;i++){
			var tmpData = sourceBoMetaData[i];
			if(tmpData.hasOwnProperty("children")){
				var children = tmpData.children;
				if(children){
					for(var c=0;c<children.length;c++){
						var tmpId = children[c].id;
						if (defaultValue!=""&&tmpId == defaultValue) {
							isFind = true;
							return sourceBoMetaData;
						}
					}
				}
			}else{
				var tmpId = tmpData.id;
				if (defaultValue!=""&&tmpId == defaultValue) {
					isFind = true;
					return sourceBoMetaData;
				}
			}

		}
	}
	if(defaultValue!=""&&!isFind){
		var deleteField = {};
		deleteField.id=defaultValue;
		deleteField.columnType= "TEXT";
		deleteField.fieldLength= "128";
		deleteField.fieldName= "TID"
		deleteField.iconFontCode= "&#xe86b;"
		deleteField.iconFontColor= "";
		deleteField.isBuiltIn=false;
		deleteField.isGrid=false;
		deleteField.isUnique= true;
		deleteField.name= "[已删除]"+defaultValue;
		deleteField.text="[已删除]"+defaultValue;
		sourceBoMetaData.push(deleteField);
	}
	return sourceBoMetaData;
}
function getSourceBoMetadataSelectOption(defaultValue,sourceBoMetaData,showBOFieldName,isClear) {
	if(defaultValue!=""&&typeof(sourceBoMetaData)!="undefined"){
		sourceBoMetaData = isFindDeleteField(defaultValue,sourceBoMetaData);
	}

	var opt = {
		sid:parent.$("#sid").val(),
		width: '100%',
		multiple: false,
		closeOnSelect: true,
		placeholder:  "请选择...",
		allowClear:isClear,
		showBOFieldName: showBOFieldName,
		defaultValue:defaultValue,
		data: sourceBoMetaData,
		callback:function(data){
			if(data.$element.val()==""){
				//提示信息隐藏
				data.$element.parent().parent().find(".tipMessage").hide();
				//标记隐藏
				data.$element.parent().parent().find(".sign_"+actionType).hide();
			}
		},
		renderData: function (data,isAll) {
			if(isAll){
				for (var i = 0; i < data.length; i++) {
					if ("children" in data[i]) {
						var group = data[i]["children"];
						for (var n = 0; n < group.length; n++) {
							var obj = group[n];
							if(obj.id==""){
								continue;
							}
							obj.id = obj["boName"] + "." + obj["fieldName"]
							if(defaultValue==obj.id){
								obj.selected = true;
							}

							if(actionType=="updateCurrentForm"){
								$(".update_current_from_item").each(function (index,ele) {
									var selected = $(ele).find("select").val();
									if(selected!=""&&selected==obj.id){
										obj.disabled = true;
									}
								});

							}
						}
					}else{
						var obj = data[i];
						if("boName" in obj){
							if(obj.id==""){
								continue;
							}
							obj.id =obj["boName"] + "." + obj["fieldName"];
							if(defaultValue==obj.id){
								obj.selected = true;
							}
						}

						if(actionType=="updateCurrentForm"){
							$(".update_current_from_item").each(function (index,ele) {
								var selected = $(ele).find("select").val();
								if(selected!=""&&selected==obj.id){
									obj.disabled = true;
								}
							});
						}
					}
				}
			}else{
				if(actionType=="updateCurrentForm"){
					$(".update_current_from_item").each(function (index,ele) {
						var selected = $(ele).find("select").val();
						if(selected!=""&&selected==data.id){
							data.disabled = true;
						}
					});
				}
			}
			return data;
		}
	};
	return opt;
}

/**
 *
 */
function getCompareTypeOption() {
	if(boDefIds==""){
		return opt = {
			width: '100%',
			data: [
				{id: "1", text: "固定值"}
			]
		};
	}
	return opt = {
		width: '100%',
		data: [
			{id: "0", text: "表单值"},
			{id: "1", text: "固定值"}
		]
	};
}

function initAt(sourceBoDefIds,targetBoDefIds,container) {
	var contextData = {};
	var formulaData=[];

	if(typeof(sourceBoDefIds)!="undefined" && sourceBoDefIds !=""&& sourceBoDefIds !=null){
		if(actionType=="deleteData"){
			sourceBoDefIds = boDefIds_noSubBo;
		}
		var sourceArr = sourceBoDefIds.split(",");
		for(var s =0;s<sourceArr.length;s++){//源
			formulaData.push("$_BO_"+sourceArr[s]);
		}
	}else{
		var sourceArr = boDefIds.split(",");
		for(var s =0;s<sourceArr.length;s++){//源
			formulaData.push("$_BO_"+sourceArr[s]);
		}
	}

	if(actionType!="addNewData"){//Bug #61532
		if( typeof(targetBoDefIds)!="undefined"&&targetBoDefIds!=""){
			var targetArr = targetBoDefIds.split(",");
			for(var s =0;s<targetArr.length;s++){//目标
				formulaData.push("#_BO_"+targetArr[s]);
			}
		}
	}

	if(actionType=="deleteData") {
		var $deleteDataContent =  $("#deleteDataContent");
		var deleteType = $deleteDataContent.find('input[name="radioGroup"]:checked').val();
		if (deleteType=="instanceCk") {//实例数据条件
			container = $("#addInstanceTools").find(".bo_conditions");
		}else{
			container = $("#addBOTools").find(".bo_conditions");
		}
	}
	container.find('.awsui-at').each(function () {
		var objId = $(this).attr("id");
		if (window[objId + "_Codemirror"] == null) {
			contextData.data = formulaData;
			contextData.appId = appId;
			contextData.addObjectFieldType = true;
			var option = {
				sid: parent.$("#sid").val(),
				defaultValue: $(this).val(),
				contextData: contextData,
				id: objId
			}
			$(this).awsFormula(option);
		}else{
			window[objId + "_Codemirror"].setOption("contextData",contextData);
		}
	});
}

function appendTips(fieldName,resourceFieldName,columnType,resourceColumnType,length,resourceLength,componentId,resourceComponentId,resourceSpan){
	var ctxt = parseColumnType(columnType);
	var rectxt = parseColumnType(resourceColumnType);
	if (fieldName==resourceFieldName) {
		if(columnType!=resourceColumnType){
			if(resourceSpan.find("p").length==0){
				resourceSpan.append($('<p class="tipMessage">可能存在数据类型匹配问题，目标字段类型为['+ctxt+']，源字段类型为['+rectxt+']</p>'));
			}else{
				resourceSpan.find("p").show().text("可能存在数据类型匹配问题，目标字段类型为["+ctxt+"]，源字段类型为["+rectxt+"]");
			}
			return;
		}
		if(length!=resourceLength&&length<resourceLength){
			if(resourceSpan.find("p").length==0){
				resourceSpan.append($('<p class="tipMessage">可能存在数据截取问题，目标字段长度为'+length+'，源字段长度为'+resourceLength+'</p>'));
			}else{
				resourceSpan.find("p").show().text("可能存在数据截取问题，目标字段长度为"+length+"，源字段长度为"+resourceLength+"");
			}

			return;
		}
	}
	if(columnType!=resourceColumnType){
		if(resourceSpan.find("p").length==0){
			resourceSpan.append($('<p class="tipMessage">可能存在数据匹配问题，目标字段类型为['+ctxt+']；源字段类型为['+rectxt+']</p>'));
		}else{
			resourceSpan.find("p").show().text("可能存在数据匹配问题，目标字段类型为["+ctxt+"]；源字段类型为["+rectxt+"]");
		}
		return;
	}else if(columnType==resourceColumnType){
		if(columnType=="DATE"){
			if(componentId!=resourceComponentId){
				if(resourceSpan.find("p").length==0){
					resourceSpan.append($('<p class="tipMessage">可能存在数据截取问题，目标字段为'+(componentId=="AWSUI.Date"?"日期":"日期时间")+'，源字段为'+(resourceComponentId=="AWSUI.Date"?"日期":"日期时间")+'</p>'));
				}else{
					resourceSpan.find("p").show().text("可能存在数据截取问题，目标字段为"+(componentId=="AWSUI.Date"?"日期":"日期时间")+"，源字段为"+(resourceComponentId=="AWSUI.Date"?"日期":"日期时间")+"");
				}
			}
		}else{
			if(length<resourceLength){
				if(resourceSpan.find("p").length==0){
					resourceSpan.append($('<p class="tipMessage">可能存在数据截取问题，目标字段长度为'+length+'，源字段长度为'+resourceLength+'</p>'));
				}else{
					resourceSpan.find("p").show().text("可能存在数据截取问题，目标字段长度为"+length+"，源字段长度为"+resourceLength+"");
				}
			}

		}
		return;
	}else{
		resourceSpan.find("p").hide();
	}
}
function parseColumnType(columnType) {
	var  columnTypeTxt = "";
	if ("TEXT"==columnType){
		columnTypeTxt = "文本";
	}else if ("DATE"==columnType){
		columnTypeTxt = "日期";
	} else if ("NUMBER"==columnType){
		columnTypeTxt = "数值";
	} else if ("BIGTEXT"==columnType){
		columnTypeTxt = "大文本";
	} else if ("VIRTUAL"==columnType){
		columnTypeTxt = "持久化类型-虚拟字段";
	} else if ("ENTITY"==columnType){
		columnTypeTxt = "持久化类型-实体字段";
	}
	return columnTypeTxt;
}

function checkUniqueTipMessage(fieldName,unique,resourceSpan){
	var uniqueArr = null;
	if(typeof(unique)!="undefined"&&unique!=""&&fieldName!="ID"){
		uniqueArr = unique.split(",");
	}
	var conditionsDiv = resourceSpan.parent();
	var alreadyCondition = "";
	conditionsDiv.find(".resourceSet").each(function (i,ele) {
		alreadyCondition +=$(ele).val().substring($(ele).val().indexOf(".")+1,$(ele).val().length)+",";
	});
	if(alreadyCondition!=""){
		alreadyCondition = alreadyCondition.substring(0,alreadyCondition.length-1);
	}
	var alreadyArr = alreadyCondition.split(",");

	if (Check(alreadyArr,uniqueArr)||alreadyArr.indexOf("ID")>-1) {
		conditionsDiv.find("p").hide();
	}else{
		conditionsDiv.find(".field_item").each(function (idx,ele) {
			var item = $(ele);
			if(item.find("p").length==0){
				item.append($('<p class="tipMessage">该字段不是唯一索引字段，可能会匹配出多条删除记录（如业务如此，可忽略该提示) </p>'));
			}else{
				item.find("p").show().text("该字段不是唯一索引字段，可能会匹配出多条删除记录（如业务如此，可忽略该提示）");
			}
		});
		return;
	}
}

function Check(A,B) {
	var i, j;
	var totalmatches = 0;
	if(typeof(B)=="undefined"||B==null){
		return false;
	}
	for (i = 0; i < B.length; i++) {
		for (j = 0; j < A.length; ++j) {
			if (B[i] == A[j]) {
				totalmatches++;
			}
		}
	}
	if (totalmatches ==B.length) {
		return true;
	} else {
		return false;
	}
}

function isDingtalk() {
    var result = false;
    try {
        var u = navigator.userAgent;
        if (u.indexOf("DingTalk") > -1 || top.window.yijingPortal) {
            result = true;
        }
    } catch (e) {
    }
    return result;
}