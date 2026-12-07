/**
 * add by zhangmeng 复选组
 * 2014-04-08 
 */
$(document).ready(function() {
	if (window.isDingDingDaRuntime) {
		$("#sql").siblings("strong").append("<br/>").append(仅支持查询当前应用及关联应用的BO表);
	}
	var dbsourceOpt = {
		width: "100%"
	}
	$("#dbsource").select2(dbsourceOpt);
	var select2Opt = {
		width: "100%"
	}
	$("#jsonDataSource").select2(select2Opt);
	var backEditor;
	UIConfig.initConfigJson();
	$("#chk0").on("ifClicked", function() {
		UIConfig.isSetCascade('0');
	});
	$("#chk1").on("ifClicked", function() {
		var oldId = $("#dataSourceType .awsui-radio:checked").attr("id");
		UIConfig.isSetCascade('1');
	});
	$("#chk2").on("ifClicked", function() {
		UIConfig.isSetCascade('2');
	});
	$("#chk3").on("ifClicked", function() {
		UIConfig.isSetCascade('3');
	});
});
/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	//获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson : function() {
		var configJson=this.configJson();
		return awsui.encode(configJson);
	},
	//初始化UI组件设置界面
	initConfigJson : function() {
		if (componentSetting.dataType) {
			this.initForm();
		}else{
			$("#chk0").check("option", "checked", true);
			UIConfig.isSetCascade("0");
		}
	},
	//初始化配置
	initForm : function() {
		if(componentSetting.dataType=="sampleText"){
			frmMain.nomalValue.value=componentSetting.data;
			$("#chk0").check("option", "checked", true);
			UIConfig.isSetCascade("0");
		}else if(componentSetting.dataType == "json"){
			$("#chk2").check("option", "checked", true);
			$("#jsonDataSource").customSelect(componentSetting.jsonDataSource);
			$("#jsonKey").val(componentSetting.jsonKey);
            $("#jsonValue").val(componentSetting.jsonValue);
            $("#jsonRoot").val(componentSetting.jsonRoot);
			UIConfig.isSetCascade("2");
		}else if(componentSetting.dataType == "dictKey"){
			$("#chk3").check("option", "checked", true);
			$("#dictkeyField").attr("defaultValue",componentSetting.dictkeyField);
			UIConfig.isSetCascade("3");
			$("#dictkey").customSelect(componentSetting.dictKey);
			$("#dkFieldS").customSelect(componentSetting.dkFieldS);
			$("#dkFieldValue").val(componentSetting.dkFieldValue);
		}else{//SQL数据v
			$("#chk1").check("option", "checked", true);
			var fileName = "";
			if (componentSetting.mapping) {
				fileName = componentSetting.mapping.source;
			}
			var display=componentSetting.display;
			var sql=componentSetting.data.sql;
			var dbsource=componentSetting.dataType=="localJDBC"?"local":componentSetting.data.id;
			//$("#dbsource").customSelect(dbsource);
			$("#dbsource").val(dbsource);
			$("#fileName").val(fileName);
			$("#sql").val(sql);
			$("#num").val("");
			if(Object.prototype.toString.apply(display)=='[object Object]'){
				display="";
			}
			UIConfig.isSetCascade("1");
			$("#display").val(display);
		}
		var separator = componentSetting.separator;
		if (separator == " ") {
			$("input[name='separator'][value=' ']").check("option", "checked", true);
		} else if (separator == "|") {
			$("input[name='separator'][value='|']").check("option", "checked", true);
		} else {
			$("input[name='separator'][value=',']").check("option", "checked", true);
		}
		$("#readonlyDisplayAll").check("option", "checked", componentSetting.readonlyDisplayAll);
		$("#num").val(componentSetting.num);
	},//被动级联配置
	isSetCascade:function(val){
		if (val == '0') {//常量
			$('#keyboardSupport').hide(); 
			$('#jsonSetting').hide(); 
			$('.dictInfo').hide();
			$("#nomalExample").show();
			$("#nomal").show();
		} else if(val == '1'){//SQL数据
			$('#keyboardSupport').show();
			$('#jsonSetting').hide(); 
			$("#nomalExample").hide();
			$("#nomal").hide();
			$('.dictInfo').hide();
			if(typeof (backEditor) =='undefined'){
				backEditor = $("#sql").awsfullsql({
					codeMirrorDef:{
						lineNumbers:false,
						theme:'eclipse'
					},
					fullSqlDef:{
						isFull:false
					}
				});
			}
		}else if (val == '2') {//JSON数据
			$('#keyboardSupport').hide(); 
			$('#jsonSetting').show(); 
			$('.dictInfo').hide();
			$("#nomalExample").hide();
			$("#nomal").hide();
		}else if (val == '3') {//键值字典
			$('#keyboardSupport').hide();
			$('#jsonSetting').hide(); 
			$("#nomalExample").hide();
			$("#nomal").hide();
			$('.dictInfo').show();
			if(frmMain.dictkey == undefined){
				$("#dkFieldValue").parent().parent().hide();
			}
			$("#require").on("remove",function(){
				$("#dkFieldValue").parent().parent().show();
			});
			UIUtil.dictkeyFieldChange();
			if (window["dkFieldValue_Codemirror"]) {
				window["dkFieldValue_Codemirror"].refresh();
			}
		}
		parent.$("#DisplayFrame").height(document.body.scrollHeight);
	 },
	 //常量demo
	 initExample:function(){
	 	var value="A|B|C|D";
	 	$("#nomalValue").val(value);
	 },
	 //数据源json
	 configJson : function() {
		var data = {};
		var upType = $("#dataSourceType .awsui-radio:checked").attr("value");;
		data.num=$("#num").val().trim();
		data.readonlyDisplayAll = $("#readonlyDisplayAll").prop("checked");
		var reg =/^[1-9]\d*$/;
		if(data.num==""){
			data.error=每行显示个数不允许为空;
			return data;
		}else if (!reg.test(data.num)) {
			data.error = 每行显示个数必须为正整数;
			return data;
		}
		data.separator = $("input[name='separator']:checked").val();
		data.isAdvance = $("#isAdvance").prop("checked");//是否启用高级模式
		if (upType == "0") {//SQL数据
			if (frmMain.nomalValue.value.trim().length == 0) {//验证
				data.error=配置不允许为空;
				return data;
			}
			data.data=frmMain.nomalValue.value;
			data.dataType="sampleText";
		}else if(upType == "2"){
			data.dataType = "json";
			data.jsonDataSource = frmMain.jsonDataSource.value.trim();
			data.jsonKey = frmMain.jsonKey.value.trim();
			data.jsonValue = frmMain.jsonValue.value.trim();
			data.jsonRoot = frmMain.jsonRoot.value.trim();
		}else if(upType == "3"){
			if(frmMain.dictkey == undefined){ //先验证是否已经关联基础字典
				data.error = 请先关联基础字典;
				return data;
			}else if (frmMain.dictkey.value.trim().length == 0) {//验证
				data.error = 配置不允许为空;
				return data;
			}
			data.dataType = "dictKey";
			data.dictKey =frmMain.dictkey.value;
			data.dictkeyField = frmMain.dictkeyField.value;
			data.dkFieldS = frmMain.dkFieldS.value;
			data.dkFieldValue = frmMain.dkFieldValue.value;
		}else if (upType == "1") {//SQL数据
			if (frmMain.fileName.value.trim().length == 0) {//验证
				data.error=取值字段名不允许为空;
				return data;
			}
			if (frmMain.sql.value.trim().length == 0) {
				data.error=SQL语句不允许为空;
				return data;
			}
			//source是数据源的标识； target该场景不需要回填
			data.mapping = {
				source : frmMain.fileName.value.trim(),
				target : "this"
			};
			data.display=frmMain.display.value.trim();//显示字段
			var dataSource = frmMain.dbsource.value;
			if (dataSource == "local") {//本地数据源
				data.dataType = "localJDBC";
				data.data = {
					sql : frmMain.sql.value
				};
			} else {//cc数据源
				data.dataType = "ccJDBC";
				data.data = {
					id : dataSource,
					sql : frmMain.sql.value
				};
			}
		}else{	//常量
			data.data=frmMain.nomalValue.value;
			data.dataType="sampleText";
		}
		return data;
	}
};
