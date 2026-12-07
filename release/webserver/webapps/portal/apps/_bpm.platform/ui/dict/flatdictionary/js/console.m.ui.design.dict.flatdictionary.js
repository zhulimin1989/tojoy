/**
 * add by zhangmeng 平板数据字典 2014-04-08
 */
var isFullPathSW;
$(document).ready(function() {
	var select2Opt = {
		width: "100%"
	}
	$("#dbsource").select2(select2Opt);
	$("#dictkey").select2(select2Opt);
	
	if (window.initBOConfig) {
		window.initBOConfig();
	}
	isFullPathSW=$("#isFullPath").switchButton({
		change : function() {
			if ($("#isFullPath")[0].checked) {
				$("#fullPathDelimiter").parents("tr").show();
			} else {
				$("#fullPathDelimiter").parents("tr").hide();
			}
		}
	});
	//$($("#dbsource").next()).css("width",'97.5%');
	parent.$("#DisplayFrame").height(document.body.scrollHeight);
	UIConfig.initConfigJson();
	parent.$("#DisplayFrame").height($(".frmMainText").height());
	parent.$("body").width("100%");// IE10下面出现横向滚动条了
	if (window.isDingDingDaRuntime) {
		$("#sql").siblings("strong").append("<br/>").append(仅支持查询当前应用及关联应用的BO表);
	}
});
/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	// 获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson : function() {
		var configJson = this.configJson();
		return awsui.encode(configJson);
	},
	// 初始化UI组件设置界面
	initConfigJson : function() {
		if (componentSetting.data) {
			this.initForm();
		}else{
			//没有值的时候初始化空的
			$("#sql").awsfullsql({
				codeMirrorDef:{
					lineNumbers:false,
					theme:'eclipse'
				},
				fullSqlDef:{
					isFull:false
				}
			});
			$("#placeholder").val(componentSetting.placeholder);
		}
		if (window.initBoFormData) {
			window.initBoFormData(componentSetting.boUrlFormData);
		}
	},
	// 初始化配置
	initForm : function() {
		var fileName = "";
		var showName = "";
		var isFullPath = false;
		var fullPathDelimiter = " ";
		if (componentSetting.mapping) {
			fileName = componentSetting.mapping.source;
			showName = componentSetting.mapping.showName;
			isFullPath = componentSetting.mapping.isFullPath;
			fullPathDelimiter = componentSetting.mapping.fullPathDelimiter;
		}
		var fuzzySearch = componentSetting.fuzzySearch;
		var mode = componentSetting.mode;
		var sql = componentSetting.data.sql;
		var dataType = componentSetting.dataType;
		var source1 = componentSetting.display?componentSetting.display.source1:"";
		var source2 = componentSetting.display?componentSetting.display.source2:"";
		var dbsource;
		if(componentSetting.dataType == "localJDBC"){
			dbsource = "local";
		}else if(componentSetting.dataType == "dictKey"){
			dbsource = 'dictKey';
		}else{
			dbsource = componentSetting.data.id;
		}
		
		$("input[name='fuzzySearch'][value='" + fuzzySearch + "']").check("option", "checked", true);
		$("input[name='mode'][value='" + mode + "']").check("option", "checked", true);
		$("#dbsource").customSelect(dbsource);
		$("#dbsource").change();
		$("#fileName").val(fileName);
		$("#showName").val(showName);
		isFullPathSW.changeStatus(isFullPath);
		$("#isFullPath").trigger("change");
		$("#fullPathDelimiter").val(fullPathDelimiter);
		if(dbsource == 'dictKey'){
			$('#dictkey').val(componentSetting.dictKey).trigger("change");
		}else{
			$("#sql").val(sql);
			$("#source1").val(source1);
			$("#source2").val(source2);
			$("#sql").awsfullsql({
				codeMirrorDef:{
					lineNumbers:false,
					theme:'eclipse'
				},
				fullSqlDef:{
					isFull:false
				}
			});
		}
		$("#placeholder").val(componentSetting.placeholder);
		parent.$("#DisplayFrame").height(document.body.scrollHeight);
	},
	// 数据源json
	configJson : function() {
		var data = {};
		data.mode = $("input[name='mode']:checked").val();
		data.fuzzySearch = $("input[name='fuzzySearch']:checked").val();
		data.placeholder = $("#placeholder").val();
		
		if (frmMain.showName.value.trim().length == 0) {//验证
			data.error = 显示字段名不允许为空;
			return data;
		}
		if (frmMain.fileName.value.trim().length == 0) {//验证
			data.error = 取值字段名不允许为空;
			return data;
		}
		if($("#isFullPath")[0].checked){
			if($("#fullPathDelimiter").val().trim().length == 0){
				data.error = 回填分隔符不允许为空;
				return data;
			}
		}
		
		var dataSource = frmMain.dbsource.value;
		if(dataSource=='dictKey'){
			if (frmMain.dictkey == undefined || frmMain.dictkey.value == "") {
				data.error = 键值字典不允许为空;
				return data;
			};
		}else{
			if (frmMain.source1.value.trim().length == 0) {
				data.error = 主分类字段名不允许为空;
				return data;
			}
			if (frmMain.sql.value.trim().length == 0) {
				data.error = SQL语句不允许为空;
				return data;
			}
		}
		data.mapping = {
			source : frmMain.fileName.value.trim(), //是数据源的标识
			showName : frmMain.showName.value.trim(),
			target : "this",//该场景不需要回填，固定为this，即自己,
			isFullPath : $("#isFullPath")[0].checked,
			fullPathDelimiter : $("#fullPathDelimiter").val()
		};
		var dataSource = frmMain.dbsource.value;
		if (dataSource == "local") {//本地数据源
			data.dataType = "localJDBC";
			data.data = {
				sql : frmMain.sql.value.trim()
			};
			data.display = {
				source1 : frmMain.source1.value.trim(), //主分类字段名
				source2 : frmMain.source2.value.trim()//次分类字段名
			};
		} else if (dataSource == 'dictKey'){
			data.dataType = "dictKey";
			data.dictKey = frmMain.dictkey.value;
			data.codeRule = $("#dictkey option[value='"+frmMain.dictkey.value+"']").attr('codeRule');
			data.data = {
			};
		} else {//cc数据源
			data.dataType = "ccJDBC";
			data.data = {
				id : dataSource,
				sql : frmMain.sql.value
			};
			data.display = {
				source1 : frmMain.source1.value.trim(), //主分类字段名
				source2 : frmMain.source2.value.trim()//次分类字段名
			};
		}
		var boUrlFormData = window.boUrlFormConfig();
		if (boUrlFormData.error != undefined) {
			data.error = boUrlFormData.error;
		} else {
			data.boUrlFormData = boUrlFormData;
		}
		return data;
	}
}; 
var doChange = function(){
	if($("#dbsource").val()=='dictKey'){
		$(".dbsource").hide();
		$(".dictInfo").show();
		UIUtil.dictkeyFieldChange();
		parent.$("#DisplayFrame").height(document.body.scrollHeight);
	}else{
		$(".dbsource").show();
		$(".dictInfo").hide();
		parent.$("#DisplayFrame").height(document.body.scrollHeight);
	}
};
