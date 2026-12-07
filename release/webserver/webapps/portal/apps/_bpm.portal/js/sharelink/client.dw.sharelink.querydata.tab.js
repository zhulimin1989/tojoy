/**
 * 外链查询JS
 */
$(document).ready(function() {
	ShareLinkUtil.initShareLinkData(linkData,1);
	
	initAdvancedFilters();
	
	initSwitchButton();
	
});
function initAdvancedFilters() {
	
	$(".resourceSet").select2({width:'100%'});
}
function initSwitchButton() {
	var executionModeSwitch0 = $("#readonlyDetails").switchButton({
		showtextflag : true,//显示文字
		color : '#5FB878',//开背景色
		secondaryColor : '#f5f5f5',//关背景色
		jackColor : '#FFFFFF',//按钮色
		onColor : '#fff', //开字体颜色
		offColor : '#949494',//关字体颜色
		ontext : "",//开显示文字
		offtext : "",//关显示文字
		swwidth : 60,//宽度
		swheight : 20,//高度
		fontSize : 12
	});
	var executionModeSwitch1 = $("#searchByPassword").switchButton({
		showtextflag : true,//显示文字
		color : '#5FB878',//开背景色
		secondaryColor : '#f5f5f5',//关背景色
		jackColor : '#FFFFFF',//按钮色
		onColor : '#fff', //开字体颜色
		offColor : '#949494',//关字体颜色
		ontext : "",//开显示文字
		offtext : "",//关显示文字
		swwidth : 60,//宽度
		swheight : 20,//高度
		fontSize : 12
	});
	var executionModeSwitch2 = $("#searchByLimitTime").switchButton({
		showtextflag : true,//显示文字
		color : '#5FB878',//开背景色
		secondaryColor : '#f5f5f5',//关背景色
		jackColor : '#FFFFFF',//按钮色
		onColor : '#fff', //开字体颜色
		offColor : '#949494',//关字体颜色
		ontext : "",//开显示文字
		offtext : "",//关显示文字
		swwidth : 60,//宽度
		swheight : 20,//高度
		fontSize : 12
	});
}

/**
 * 添加强制过滤规则
 */
function addFilterEvent() {
	var container = $('.field_items');
	appendDataTriggerConditionItem(container);
}
/**
 * 追加条件
 * @param container
 */
function appendDataTriggerConditionItem(container,conditionModel){
	var currentDate = new Date();
	var currentTime = currentDate.getTime();
	
	
	var conditionItem =$('<div class="conditionItem" containerName="conditionItem"></div>');
	var resourceSetDiv =$('<div class="tddiv" style="width:30%;display: inline-block;"></div>');
	var compareTypeDiv =$('<div class="tddiv" style="width:21%;margin-left: 10px;display: inline-block;"></div>');
	var compareValDiv =$('<div class="tddiv" style="width:30%;margin-left: 10px;display: inline-block;line-height: 26px;"></div>');
	var custumDiv =$('<div class="tddiv" style="width:60%;margin-left: 10px;display: inline-block;line-height: 26px;display: none;"></div>');
	var deleteDiv =$('<div class="del_btn del readonlyHide" containerName="conditionItem" style="width:10%;line-height: 26px;position: absolute;top: 0px;right: 10px;display: inline-block;" onclick="deleteConditionItem(this);"><i class="awsui-iconfont" >&#xe626;</i></div>');
	var resourceSet_select = $('<select class="resourceSet" columnType="TEXT"></select>');
	var compareType_select = $('<select class="compareType"></select>');
	var compareVal_at = $('<span class="formula_panel" style="width: 100%;"><input id="compareVal_' + currentTime + '" class="awsui-input awsui-at compareVal"/></span>');
	var custum_at = $("<span class=\"formula_panel\"><input id='at_"  + currentTime + "' style='width: 88%  !important;margin-left: 0px;' class='txt awsui-input awsui-at custom_at' placeholder='请输入条件不能换行,返回TRUE或FALSE'></span>");
	
	resourceSetDiv.append(resourceSet_select);
	compareTypeDiv.append(compareType_select);
	compareValDiv.append(compareVal_at);
	custumDiv.append(custum_at);
	
	conditionItem.append(resourceSetDiv).append(compareTypeDiv).append(compareValDiv).append(custumDiv).append(deleteDiv);
	container.append(conditionItem);
	//ShareLinkUtil.initAt();
	
	resourceSetSelectChange("TEXT",compareTypeDiv,compareValDiv,custumDiv,"=",false);
	
	var opt5 = {
		sid:sid,
		width: '100%',
		multiple: false,
		closeOnSelect: true,
		placeholder:  "请选择...",
		showBOFieldName: false,
		showAfterIcon:true,
		//data:conditionData,
		boItemType:"persistence"
	};
	if (typeof (conditionModel)!="undefined"){
		opt5.defaultValue = conditionModel.resourceSet;
		if (conditionModel.resourceSet=="custom_condition"){
			custum_at.find(".custom_at").val(conditionModel.compareValue);
			compareTypeDiv.hide();
			compareValDiv.hide();
			custumDiv.show();
			//initFormulaEditor(conditionModel.compareValue, window[custum_at.find(".custom_at").attr("id") + "_Codemirror"]);
		}else{
			compareVal_at.find(".compareVal").val(conditionModel.compareValue);
			resourceSetSelectChange(conditionModel.columnType,compareTypeDiv,compareValDiv,custumDiv,conditionModel.compareType,conditionModel.isGrid);
			compareType_select.val(conditionModel.compareType).trigger("change");
			if (conditionModel.compareType=="isnull"||conditionModel.compareType=="isnotnull"||conditionModel.compareType=="*isnull"||conditionModel.compareType=="*isnotnull") {
				//initFormulaEditor(conditionModel.compareValue, window[compareVal_at.find(".compareVal").attr("id") + "_Codemirror"]);
				compareValDiv.hide();
			}else{
				compareValDiv.show();
				//initFormulaEditor(conditionModel.compareValue, window[compareVal_at.find(".compareVal").attr("id") + "_Codemirror"]);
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
//	window[compareValDiv.find(".compareVal").attr("id") + "_Codemirror"].refresh();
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
			//window[custumDiv.find(".custom_at").attr("id") + "_Codemirror"].refresh();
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
