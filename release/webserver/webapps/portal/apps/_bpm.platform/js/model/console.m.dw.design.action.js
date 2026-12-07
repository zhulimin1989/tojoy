var columnDrill = {
	sourceOpt : {
		width : 165,
		height : 25,
		tags : true,
		placeholder : 常量值,
		data : []
	},
	bindIdOpt :{
		width : 142,
		menuMaxHeight : 150,
		height : 25,
		placeholder : 请选择,
		editable : false,
		data : [],
		select: function (item, data) {
			var value = data.value;
			var changeEvent = window.onComboboxChangeEvent;
			if (changeEvent) {
				window.onComboboxChangeEvent("bindId", $(this), value);
			}
		}
	},
	boIdOpt : {
		width : 148,
		menuMaxHeight : 120,
		placeholder : 请选择,
		editable : false,
		data : []
	},
	boNameOpt : {
		width : 167,
		height : 25,
		tags : true,
		placeholder : 请选择
	},
	taskInstIdOpt :{
		width : 167,
		menuMaxHeight : 150,
		placeholder : 请选择,
		editable : false,
		data : []
	},
	targetOpt : {
		width : 170,
		placeholder : 请选择,
		data : []
	},
	sourceId : 1,
	initPage :function (columnAction,objDiv,type){ // 初始化页面
		$("#urlDemo").text("http://www.xxx.com?param1=@uid&param2=$[boid]&param3=$[BO_ACT_USER.NAME]");
		var that = this;
		this.objDiv = objDiv == null ? $("#actionDialog") : objDiv;
		this.objDiv.find(".awsui-radio[name=type]").off("ifChecked").on("ifChecked",function(){
			that.initDiv($(this).attr("value"));
		});
		this.objDiv.find("#report").check("option","checked", true);
		that.resetForm(columnAction,type);
		if(!columnAction){
			that.initDiv("report");
		}
	},
	initDiv : function (type){ // 切换div
		this.objDiv.find("div[id^=div]").hide();
		if(type == "event"){
			this.objDiv.find("#div_event").show();
			this.objDiv.find("#tr_title").hide();
		} else {
			this.objDiv.find("#tr_title").show();
			if(type == "report"){
				this.objDiv.find("#div_report").show();
				this.objDiv.find("#category").change(function(e,dv){
					columnDrill.changeDataViewSel(this,dv);
				});
			} else if(type == "form"){
				this.objDiv.find("#div_form").show();
			} else if(type == "url"){
				this.objDiv.find("#div_url").show();
			}
		}
	},
	resetForm :function (columnAction,type){ // 重置表单
		var that = this;
		this.objDiv.find("#mapping").html("");
		this.objDiv.find(".awsui-select").customSelect("");
		this.objDiv.find("#targetWindow").customSelect("self");
		this.objDiv.find(".txt").val("");
		if(type == "chart"){ // 图标不需要钻取表单，但需要处理mappingSource
			var str = $("#mappingSource").attr("value");
			this.sourceOpt.data = JSON.parse(unescape(str));
		}else{
			this.renderForm();
		}
		if(columnAction){
			var type = columnAction.type;
			this.objDiv.find("#" + type).check("option","checked", true);
			this.objDiv.find("#title").val(columnAction.title?columnAction.title:"");
			this.objDiv.find("#targetWindow").customSelect(columnAction.targetWindow?columnAction.targetWindow:"");
			if(type == "report"){
				this.objDiv.find("#category").customSelect(columnAction.category);
				this.objDiv.find("#category").trigger("change",columnAction.dataView);
				var mapping = columnAction.mapping;
				for(var i=0; i<mapping.length; i++){
					var item = mapping[i];
					if(item.source && item.target) {
						that.addTr(item);
					}
				}
			} else if(type == "form"){
				if(columnAction.bindId){
					this.objDiv.find("#bindId").setComboboxVal(columnAction.bindId);
				}
				if(columnAction.boId){
					this.objDiv.find("#boId").setComboboxVal(columnAction.boId);
				}
				if(columnAction.taskInstId){
					this.objDiv.find("#taskInstId").setComboboxVal(columnAction.taskInstId);
				}
				setSelect2Val(this.objDiv.find("#boName"), columnAction.boName?columnAction.boName:"");
				this.objDiv.find("#formDefId").customSelect(columnAction.formDefId?columnAction.formDefId:"");
				this.objDiv.find("#action").customSelect(columnAction.action?columnAction.action:"T");
			} else if(type == "url"){
				this.objDiv.find("#urlValue").val(columnAction.urlValue?columnAction.urlValue:"");
			} else if(type == "event"){
				this.objDiv.find("#behavior").customSelect(columnAction.eventValue?columnAction.eventValue:"")
			}
		} else {
			this.objDiv.find("#action").customSelect("T");
		}
	},
	renderForm : function(){ // 渲染bindId
		var griddata = grid.awsGrid("option").dataModel.data;
		this.bindIdOpt.data = [];
		this.boIdOpt.data = [];
		this.taskInstIdOpt.data = [];
		var str = $("#mappingSource").attr("value");
		this.sourceOpt.data = JSON.parse(unescape(str));
		if(dwReportType == 1 &&  $("#dataSourceTypeBO").prop("checked")){ // 普通报表bo数据源
			var o = {
					value :"_BINDID",
					text : 流程实例ID
			};
			this.bindIdOpt.data.push(o);
			o = {
				value : "boId",
				text : "BOID"
			}
			this.boIdOpt.data.push(o);
		}
		for (var i = 0; i < griddata.length; i++) {
			var item = griddata[i];
			if(item.COLUMN_STATE == "1" || item.COLUMN_STATE == "2"){ // 动态列、统计值不作为钻取值
				continue;
			}
			var tableName = item.COLUMN_TABLEALIAS || item.COLUMN_TABLE;
			var fieldName;
			if(item.field){
				fieldName = item.field.indexOf(".")>0 ? item.field : (tableName + "." + item.field); // 交叉报表
			} else {
				fieldName = tableName + "." + item.COLUMN_FIELD; // 普通报表
			}
			o = {
				value :  fieldName,
				label : item.COLUMN_LABEL
			};
			this.bindIdOpt.data.push(o);
			this.boIdOpt.data.push(o);
			this.taskInstIdOpt.data.push(o);
			o = {
				id : "$[" + fieldName +"]",
				text : item.COLUMN_LABEL
			};
			this.sourceOpt.data.push(o);
	    }
		this.objDiv.find("#boTr").show();
		this.objDiv.find("#bindId").combobox(this.bindIdOpt);
		this.objDiv.find("#boId").combobox(this.boIdOpt);
		this.objDiv.find("#taskInstId").combobox(this.taskInstIdOpt);
		this.objDiv.find("#boName").select2(columnDrill.boNameOpt).val("").trigger("change");
	},
	addTr : function (item){ // 添加一行
		if(!item) {
			if(!this.objDiv.find("#category").val()){
				$.simpleAlert(请先选择模型分类);
				return;
			} else if(!this.objDiv.find("#dataView").val()){
				$.simpleAlert(请先选择DW名称);
				return;
			}
		}
		var del = "<span class='require_delete' onclick='columnDrill.deleteTr(this);'><img src='../commons/img/delete1_16.png'></span>";
		var disable = "";
		if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
			del = "";
			disable = "disabled";
		}
		var trHtml = "<tr><td  class='label'>" + 下级字段名 + "</td><td><select " + disable + " class='target'></select></td><td></td><td class='label'>" + 值 + "</td><td><select " + disable + " class='source'></select></td><td style='text-align: center;'>" + del + "</td></tr>";
		this.objDiv.find("#mapping").append($(trHtml));
		var target = this.objDiv.find(".target:last");
		var source = this.objDiv.find(".source:last");
		target.select2(columnDrill.targetOpt);
		source.select2(columnDrill.sourceOpt);
		if(item){
			// if(columnDrill.targetOpt.data.length == 0){
				//兼容targetOpt在初始化时数据获取的靠后问题
				target.data("initData",item.target);
			// }
			target.val(item.target).trigger("change");
			source.val(item.source).trigger("change");
		//	setSelect2Val(source, item.source);
		}
	},
	deleteTr : function (span){ // 删除一行
		$(span).parent().parent().remove();
	},
	changeDataViewSel :function (obj,dv){ // 切换分类
		var value = obj.value;
		var that = this;
		if (value == ""){
			that.objDiv.find("#dataView").html("<option value=''>" + 请选择 + "</option>");
			that.objDiv.find("#dataView").customSelect("");
			that.objDiv.find("#dataView").trigger("change");
			return;
		}
		var param = {
			url : './jd',
			type : 'POST',
			dataType : "json",
			data : {
				cmd : "CONSOLE_M_DW_DESIGN_LAYOUTE_DWDATA",
				appId : $('#appId').val(),
				sid : $("#sid").val(),
				dwViewId : "",
				processGroupId : $('#processGroupId').val(),
				appIdandCate : value
			},
			success : function(ro) {
				if (ro.result == "ok") {
					that.objDiv.find("#dataView").html(ro.data.options);
					if(ro.data.default){
						that.objDiv.find("#dataView").customSelect(ro.data.default);
					}
					if(dv){
						that.objDiv.find("#dataView").customSelect(dv);
						that.objDiv.find("#dataView").trigger("change");
					}
				}
			}
		}
		awsui.ajax.request(param);
	},
	changeTarget:function (obj){
		var value = obj.value;
		var that = this;
		if (value == ""){
			columnDrill.targetOpt.data = [];
			that.objDiv.find(".target").select2(columnDrill.targetOpt);
			return;
		}
		var param = {
			url : './jd',
			type : 'POST',
			dataType : "json",
			data : {
				cmd : "CONSOLE_M_DW_DESIGN_ACTION_FIELD_SOURCE",
				sid : $("#sid").val(),
				appId : $('#appId').val(),
				processGroupId : $('#processGroupId').val(),
				pgIdANDdvId : value
			},
			alert : false,
			success : function(ro) {
				if (ro.result == "ok") {
					columnDrill.targetOpt.data = ro.data.fieldSource;
					var target = that.objDiv.find(".target");
					target.select2(columnDrill.targetOpt);
					target.each(function(){
						var t = $(this);
						if(t.data("initData") != null){
							t.val(t.data("initData")).trigger("change.select2");
							t.data("initData",null);
						}
					});
				}
			}
		}
		awsui.ajax.request(param);
	},
	getActionValue : function (){
		var actionDiv = this.objDiv;
		var clear = false;
		var title = actionDiv.find("#title").val();
		var targetWindow =	actionDiv.find("#targetWindow").val();
		var type = actionDiv.find(".awsui-radio[name=type]:checked").attr("value");
		var columnAction = {
				title : title,
				type : type,
				targetWindow : targetWindow
		};
		if(type == "report"){
			columnAction.category = actionDiv.find("#category").val();
			columnAction.dataView = actionDiv.find("#dataView").val();
			if(!columnAction.category){
				return 模型分类不允许为空;
			}
			if(!columnAction.dataView){
				return DW名称不允许为空;
			}
			var mapping = [];
			var temp = {}; // 去重
			actionDiv.find("#mapping tr").each(function(){
				var target = $(this).find(".target").val();
				var source = $(this).find(".source").val();
				if(source && target && !temp[target]) {
					temp[target] = "1";
					var item = {
							target : target,
							source : source
					};
					mapping.push(item);
				}
			});
			if(mapping.length == 0){
				return 请至少配置一组完整的映射字段;
			}
			columnAction.mapping = mapping;
		} else if(type == "form"){
			columnAction.bindId = actionDiv.find("#bindId").val();
			columnAction.boName = actionDiv.find("#boName").val();
			columnAction.boId = actionDiv.find("#boId").val();
			if(!columnAction.bindId && (!columnAction.boName || !columnAction.boId)){
				return 如果不指定流程实例的话则表名和记录为必填;
			}
			columnAction.taskInstId = actionDiv.find("#taskInstId").val();
			columnAction.formDefId = actionDiv.find("#formDefId").val();
			columnAction.action = actionDiv.find("#action").val();
		} else if(type == "url"){
			columnAction.urlValue = actionDiv.find("#urlValue").val();
			if(!columnAction.urlValue) {
				clear = true;
			}
		} else if(type == "event"){
			columnAction.eventValue = actionDiv.find("#behavior").val();
			if(!columnAction.eventValue){
				clear = true;
			}
		}
		if(clear){
			return false;
		} else {
			return columnAction;
		}
	},
	openActionDialog : function (rowData, rowIndx, dataIndx, grid){ // 打开dialog
		var pddr = $("#paramsDialog div.rtab");
		var ad =  $("#actionDialog");
		var buttons = [];
		if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		} else {
			buttons.push({
				text: 确定,
				cls: "blue",
				handler: function () {
					var result = columnDrill.getActionValue();
					if (typeof result == "string") {
						$.simpleAlert(result);
					} else {
						if (typeof result == "object") {
							rowData[dataIndx] = result;
						} else {
							rowData[dataIndx] = "";
						}
						grid.awsGrid("setEditData", rowData);
						grid.awsGrid("refreshRow", {
							rowIndx: rowData.rowIndx
						});
						ad.dialog("close");
					}
				}
			}, {
				text: 清除,
				cls: "red",
				handler: function () {
					rowData[dataIndx] = "";
					grid.awsGrid("setEditData", rowData);
					grid.awsGrid("refreshRow", {
						rowIndx: rowData.rowIndx
					});
					ad.dialog("close");
					$.simpleAlert(清除成功, "ok");
				}
			});
		}
		buttons.push({
			text : 取消,
			handler : function() {
				ad.dialog("close");
			}
		})
		ad.dialog({
			title : 配置列行为,
			width : 590,
			height : 400,
			buttons : buttons
		});
		var columnAction = rowData[dataIndx];
		if(columnAction){
			if(typeof(columnAction) == "string"){
				columnAction = awsui.decode(columnAction);
			}
			this.initPage(columnAction);
		} else {
			this.initPage();
		}
	    $("#actionDialog").show();
	},
	chartReport : {
		init : function(actionC,obj){
			if($("#actionDialog:hidden").length > 0){
				$("#actionDialog").find("#form").parent().hide().next().hide();
				$("#actionDialog").find("#event").parent().hide().next().hide();
				$("#urlValue").width(434);
				$("#actionDialog").show();
				$("#actionDialog").find("#title").attr("disabled","disabled").attr("placeholder",图形报表不可用);
				$(".urlParamInfo").hide();
			}
			columnDrill.initPage(actionC,obj,"chart");
		}
	}
}

function setSelect2Val(obj, values) {
	if (values == null) {
		return;
	}
	var valArray = values;
	if(typeof values == "string"){
		valArray = values.split(",");
	}
	var isTags = obj.data("select2").options.options.tags;
	if (isTags == "true" || isTags === true) {
		var html = "";
		for (var i = 0, size = valArray.length; i < size; i++) {
			var val = valArray[i];
			if (val == null || val == "") {
				continue;
			}
			if (obj.find("option[value=\"" + val + "\"]").length == 0) {
				html += "<option  data-select2-tag=\"true\" value=\"" + val + "\">" + val + "</option>";
			}
		}
		obj.append(html);
	}
	obj.val(valArray).trigger("change");
}

$(function () {
	try {
		if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
			$(".require_add").remove();
			$("#actionDialog #div_event button").remove();
		}
	} catch (e) {
	}
})
