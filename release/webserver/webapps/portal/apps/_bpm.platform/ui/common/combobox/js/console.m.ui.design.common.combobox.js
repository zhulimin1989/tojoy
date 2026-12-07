/**
 * add by zhangmeng 下拉列表
 * 2014-04-08
 */
function initPage() {
	fixWidth();
	$(window).on("resize", function () {
		fixWidth();
	});
}

function fixWidth() {
	var wid = $("#placeholder").width();
	dbsource = $("#dbsource").parent();
	jsonDataSource = $("#jsonDataSource").parent();
	dictkeyField = $("#dictkeyField").parent();
	dkFieldS = $("#dkFieldS").parent();
	//fixSelectWidth(wid - 1, dbsource);
	//fixSelectWidth(wid - 1, jsonDataSource);
	fixSelectWidth(wid * 0.28, dictkeyField);
	fixSelectWidth(wid * 0.34, dkFieldS);
	$("#dkFieldValue").css("width", wid * 0.4);
	orgsel = parent.$("#orgsel").parent();
	fixSelectWidth(wid - 61, orgsel);
	orgsel.css("width", wid - 61);
	$("#dkFieldValue").next().css("width", wid - $("#dictkeyField").next().width() - $("#dkFieldS").next().width());
}

function fixSelectWidth(wid, $span) {
	// $span.css("width", wid);
	$span.children("select").css("width", wid + 10);
	$span.children("span").css("width", wid - 11);
}
$(document).ready(function () {
	if (window.isDingDingDaRuntime) {
		$("#sql").siblings("strong").append("<br/>").append(仅支持查询当前应用及关联应用的BO表);
	}
	var dbsourceOpt = {
		width: "100%"
	}
	$("#dbsource").select2(dbsourceOpt);
	var backEditor;
	var valueEditor;
	if (window.initBOConfig) {
		window.initBOConfig();
	}
	UIConfig.initConfigJson();
	// $("#sql").atFormula({
	// 	sid : $("#sid").val()
	// });
	//里程碑设置
	$('#isMilestone').on('ifChanged',function(){
	   if($(this).prop('checked')){
		   $('.milestoneConfig').show();
		   $("#isRadioMoblie").check("option", "checked", false);
		   $("#mobileConf").hide();
	   }else{
		   $('.milestoneConfig').hide();
	    }
	   parent.$("#DisplayFrame").height(document.body.scrollHeight);
	});
	$('#multiple0').on('ifChanged',function(){
		if($(this).prop('checked')){
			$("#isMilestone").check("option", "checked", false);
			$("#isMilestone").check("disable");
		} else {
			$("#isMilestone").check("enable");
		}
	});
	var showResultsSearch = function(){
		var mul = $("input[name=multiple]:checked").val();
		var edit = $("input[name=editable]:checked").val();
		if(mul == "0" && edit == "0"){
			$("#resultsSearchTr").show();
		}else{
			$("#resultsSearchTr").hide();
		}
	}
	showResultsSearch();
	//模糊搜素显示
	$("input[name=multiple]").on('ifChanged',function(){
		showResultsSearch();
	});
	$("input[name=editable]").on('ifChanged',function(){
		showResultsSearch();
	});
	$("#chk0").on("ifClicked", function () {
		UIConfig.isSetCascade('0');
	});
	$("#chk1").on("ifClicked", function () {
		var oldId = $("#dataSourceType .awsui-radio:checked").attr("id");
		UIConfig.isSetCascade('1');
	});
	$("#chk2").on("ifClicked", function () {
		UIConfig.isSetCascade('2');
	});
	$("#chk3").on("ifClicked", function () {
		UIConfig.isSetCascade('3');
	});
	$("#isAdvance").on("ifChanged", function () {
		UIConfig.isSetCascade('4');
	});
	$("#isRadioMoblie").on("ifClicked", function () {
		if ($(this).prop("checked")) {
			$("#mobileConf").hide();
		} else {
			$("#mobileConf").show();
			$("#isMilestone").check("option", "checked", false);
			$('.milestoneConfig').hide();
		}
		parent.$("#DisplayFrame").height(document.body.scrollHeight);
	});
	checkSetuniValTr();
	if ($("#dkFieldValue").length == 1) {
		$("#dkFieldValue").on("blur", checkSetuniValTr);
	}
	if (parent.$("#tooltip").length == 0) { // 适配单独出现的场景，如基础字典
		$("body").css("padding", "10px").css("overflow-x", "hidden").css("overflow-y", "auto");
		$("#sql").parent().next().hide();
		$("#sql").width("97.7%");
		$("#isRadioMoblie").parent().parent().parent().hide();
	}
	parent.$("#DisplayFrame").height($(".frmMainText").height());
	parent.$("body").width("100%");// IE10下面出现横向滚动条了
});
/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	//获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson: function () {
		var configJson = this.configJson();
		return awsui.encode(configJson);
	},
	//初始化UI组件设置界面
	initConfigJson: function () {
		if (componentSetting.dataType) {
			this.initForm();
		} else {
			$("#placeholder").val(componentSetting.placeholder);
		}
		if (window.initBoFormData) {
			window.initBoFormData(componentSetting.boUrlFormData);
		}
	},
	//初始化配置
	initForm: function () {
		$("#placeholder").val(componentSetting.placeholder);
		if (componentSetting.dataType == "sampleText") {
			frmMain.nomalValue.value = componentSetting.data;
			parent.$("#DisplayFrame").height(document.body.scrollHeight);
		} else if (componentSetting.dataType == "dictKey") {
			$("#chk3").check("option", "checked", true);
			$("#dictkeyField").attr("defaultValue", componentSetting.dictkeyField);
			$("#dictkey").customSelect(componentSetting.dictKey);
			UIConfig.isSetCascade("3");
			$("#dkFieldS").val(componentSetting.dkFieldS);
			$("#dkFieldValue").val(componentSetting.dkFieldValue);
		} else if (componentSetting.dataType == "json") {
			$("#chk2").check("option", "checked", true);
			$("#jsonDataSource").customSelect(componentSetting.jsonDataSource);
			$("#jsonKey").val(componentSetting.jsonKey);
			$("#jsonValue").val(componentSetting.jsonValue);
			$("#jsonTip").val(componentSetting.jsonTip);
			$("#jsonRoot").val(componentSetting.jsonRoot);
			$("#dataUIBuilderClass").val(componentSetting.dataUIBuilderClass);
			if(componentSetting.URLParams){
				$("#URLParams").val(JSON.stringify(componentSetting.URLParams));
			}
			if(componentSetting.cascadeParams){
				for(var mm in componentSetting.cascadeParams){
					$("#cascadeParams1").val(mm);
					$("#cascadeParams2").val(componentSetting.cascadeParams[mm]);
				}
			}
			UIConfig.isSetCascade("2");
		} else {//SQL数据
			$("#chk1").check("option", "checked", true);
			var fileName = "";
			if (componentSetting.mapping) {
				fileName = componentSetting.mapping.source;
			}
			var display = componentSetting.display;
			var sql = "";
			var valueTrans = "";
			var dbsource = "local";
			if (componentSetting.data) {
				sql = componentSetting.data.sql;
				valueTrans = componentSetting.valueTrans;
				dbsource = componentSetting.dataType == "localJDBC" ? "local" : typeof (componentSetting.data) == 'undefined' ? "local" : componentSetting.data.id;
			}
			//$("#dbsource").customSelect(dbsource);
			$("#dbsource").val(dbsource);
			$("#fileName").val(fileName);
			$("#sql").val(sql);
			$("#valueTrans").val(valueTrans);
			if(typeof (valueEditor) =='undefined'){
				valueEditor = $("#valueTrans").awsfullsql({
					codeMirrorDef:{
						lineNumbers:false,
						theme:'eclipse'
					},
					fullSqlDef:{
						isFull:false
					}
				});
			}

			if (Object.prototype.toString.apply(display) == '[object Object]') {
				display = "";
			}
			$("#display").val(display);
			if (componentSetting.setunival == false) {
				$("#setunival").check("option", "checked", false);
			}
			UIConfig.isSetCascade("1");
			//fullscreen(sql);
			parent.$("#DisplayFrame").height(document.body.scrollHeight);
		}
		$("#exportDataValidity").check("option", "checked", componentSetting.exportDataValidity == false ? false : true);
		//radioMobile
		if (componentSetting.isRM) {
			$("#isRadioMoblie").check("option", "checked", true);
			$("#mobileConf").show();
			$("#RMW").val(componentSetting.Rwidth);
			$("#RMH").val(componentSetting.Rheight);
			$("#lrFontSize").val(componentSetting.lrFontSize);
			$("#fontSize").val(componentSetting.fontSize);
			parent.$("#DisplayFrame").height(document.body.scrollHeight);
		}
		if (componentSetting.isAdvance) {//是否启用高级模式
			$("#isAdvance").check("option", "checked", true);
			UIConfig.isSetCascade('4');
			var separator = componentSetting.separator;
			var listWidth = componentSetting.listWidth;
			var maxHeight = componentSetting.maxHeight;
			var multiple = componentSetting.multiple == true ? "1" : "0";
			var editable = componentSetting.editable == true ? "1" : "0";
			var resultsSearch = componentSetting.resultsSearch == true ? "1" : "0";
			$("#listWidth").val(listWidth);
			$("#maxHeight").val(maxHeight);
			$("input[name='multiple'][value='" + multiple + "']").check("option", "checked", true);
			$("input[name='editable'][value='" + editable + "']").check("option", "checked", true);
			$("input[name='resultsSearch'][value='" + resultsSearch + "']").check("option", "checked", true);
			if (separator == " ") {
				$("input[name='separator'][value=' ']").check("option", "checked", true);
			} else if (separator == "|") {
				$("input[name='separator'][value='|']").check("option", "checked", true);
			} else {
				$("input[name='separator'][value=',']").check("option", "checked", true);
			}
			if($("#multiple0").is(":checked")) {
				$("#isMilestone").check("option", "checked", false);
				$("#isMilestone").check("disable");
			} else {
				$("#isMilestone").check("enable");
			}
			parent.$("#DisplayFrame").height(document.body.scrollHeight);
		}
		if(componentSetting.isMilestone){
			$("#isMilestone").check("option", "checked", true);
			$('.milestoneConfig').show();
			var milestoneConfig = componentSetting.milestoneConfig;
			$("#overCol").val(milestoneConfig.overCol);
			$("#curCol").val(milestoneConfig.curCol);
			$("#notStartCol").val(milestoneConfig.notStartCol);
			$("#overFontCol").val(milestoneConfig.overFontCol);
			$("#curFontCol").val(milestoneConfig.curFontCol);
			$("#notStartFontCol").val(milestoneConfig.notStartFontCol);
			$("#showMaxNum").val(milestoneConfig.showMaxNum);
			parent.$("#DisplayFrame").height(document.body.scrollHeight);
		}
	}, //被动级联配置
	isSetCascade: function (val) {
		var flag = $("#isAdvance").prop("checked");
		if (val == '0') {//常量
			$('#keyboardSupport').hide();
			$('#jsonSetting').hide();
			$("#nomalExample").show();
			$("#nomal").show();
			$('.dictInfo').hide();
			$(".event").hide();
			if (flag) {
				$("#advanceSetting").show();
				$(".event").show();
			} else {
				$("#advanceSetting").hide();
			}
			parent.$("#DisplayFrame").height($(".frmMainText").height());
		} else if (val == '1') {//SQL数据
			$('#keyboardSupport').show();
			$('#jsonSetting').hide();
			$("#nomalExample").hide();
			$("#nomal").hide();
			$('.dictInfo').hide();
			$(".event").show();
			if (flag) {
				$("#advanceSetting").show();
			} else {
				$("#advanceSetting").hide();
			}
			//加载codemirror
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
			parent.$("#DisplayFrame").height($(".frmMainText").height());

		} else if (val == '2') {//JSON数据
			$('#keyboardSupport').hide();
			$("#nomalExample").hide();
			$('#jsonSetting').show();
			$("#nomal").hide();
			$('.dictInfo').hide();
			$(".event").hide();
			parent.$("#DisplayFrame").height($(".frmMainText").height());
		} else if (val == '3') {//键值字典
			$('#keyboardSupport').hide();
			$('#jsonSetting').hide();
			$("#nomalExample").hide();
			$("#nomal").hide();
			$('.dictInfo').show();
			$(".event").hide();
			if (frmMain.dictkey == undefined) {
				$("#dkFieldValue").parent().parent().hide();
				$(".dictInfo:last").hide();
			}
			$("#require").on("remove", function () {
				$("#dkFieldValue").parent().parent().show();
				$(".dictInfo:last").show();
			});
			if (flag) {
				$("#advanceSetting").show();
				$(".event").show();
			} else {
				$("#advanceSetting").hide();
			}
			if ($("#dictkey").val() != "") {
				UIUtil.dictkeyFieldChange($("#dictkey"));
			} else {
				UIUtil.dictkeyFieldChange();
			}
			var wid = $("#placeholder").width();
			$("#dkFieldValue").next().css("width", wid - wid * 0.28 - wid * 0.34 - 1);
			setTimeout(function () {
				parent.$("#DisplayFrame").height($(".frmMainText").height() + 80);
			}, 100);
		} else {//是否启用高级模式
			if (flag) {
				$("#advanceSetting").show();
				$(".event").show();
				if($("#multiple0").is(":checked")) {
					$("#isMilestone").check("option", "checked", false);
					$("#isMilestone").check("disable");
				}
				parent.$("#DisplayFrame").height($(".frmMainText").height());
				$("#dkFieldValue").next().css("width", $("#dictkey").next().width() - $("#placeholder").width() * 0.28 - $("#placeholder").width() * 0.34 - 3);
			} else {
				$("#isMilestone").check("enable");
				$("#advanceSetting").hide();
				parent.$("#DisplayFrame").height($(".frmMainText").height() + $(".event").height());
				$("#dkFieldValue").next().css("width", $("#dictkey").next().width() - $("#placeholder").width() * 0.28 - $("#placeholder").width() * 0.34 + 8);
			}
		}
		checkSetuniValTr();
	},
	//常量demo
	initExample: function () {
		var value = "A|B|C|D";
		$("#nomalValue").val(value);
	},
	//数据源json
	configJson: function () {
		var data = {};
		data.placeholder = $("#placeholder").val();
		var upType = $("#dataSourceType .awsui-radio:checked").attr("value");
		data.boItemId = frmMain.boItemId.value;
		data.isAdvance = $("#isAdvance").prop("checked");
		//是否启用高级模式
		if (upType == "0") {//常量
			if (frmMain.nomalValue.value.trim().length == 0) {//验证
				data.error = 配置不允许为空;
				return data;
			}
			data.dataType = "sampleText";
			data.data = frmMain.nomalValue.value;
		} else if (upType == "1") {//SQL数据
			if (frmMain.fileName.value.trim().length == 0) {//验证
				data.error = 取值字段名不允许为空;
				return data;
			}
			if (frmMain.sql.value.trim().length == 0) {
				data.error = SQL语句不允许为空;
				return data;
			}
			//source是数据源的标识； target该场景不需要回填
			data.mapping = {
				source: frmMain.fileName.value.trim(),
				target: "this"
			};
			data.display = frmMain.display.value.trim();
			//显示字段
			var dataSource = frmMain.dbsource.value;
			if (dataSource == "local") {//本地数据源
				data.dataType = "localJDBC";
				data.data = {
					sql: frmMain.sql.value
				};
			} else {//cc数据源
				data.dataType = "ccJDBC";
				data.data = {
					id: dataSource,
					sql: frmMain.sql.value
				};
			}
			data.valueTrans = frmMain.valueTrans.value.trim();
		} else if (upType == "2") { // JSON数据
			data.dataType = "json";
			data.jsonDataSource = frmMain.jsonDataSource.value.trim();
			data.jsonKey = frmMain.jsonKey.value.trim();
			data.jsonValue = frmMain.jsonValue.value.trim();
			data.jsonTip = frmMain.jsonTip.value.trim();
			if (data.jsonDataSource.trim().length == 0) {
				data.error = 数据源不允许为空;
				return data;
			}
			if (data.jsonKey.trim().length == 0) {
				data.error = 显示键名不允许为空;
				return data;
			}
			if (data.jsonValue.trim().length == 0) {
				data.error = 取值键名不允许为空;
				return data;
			}
			data.jsonRoot = frmMain.jsonRoot.value.trim();
			data.dataUIBuilderClass = frmMain.dataUIBuilderClass.value.trim();
			data.appId = $("#appId").val();
			var parseJson = function(val){
				if(val != ""){
					try{
						return JSON.parse(val);
					}catch(e){
						return false;
					}
				}else{
					return null;
				}
			}
			var URLParams = parseJson(frmMain.URLParams.value.trim());
			if(URLParams === false){
				data.error = URL参数格式不正确;
				return data;
			}
			data.URLParams = URLParams;
			var cascadeKey = $("#cascadeParams1").val().trim();
			var cascadeCol = $("#cascadeParams2").val().trim();
			if(cascadeKey != "" && cascadeCol != ""){
				data.cascadeParams = {};
				data.cascadeParams[cascadeKey] = cascadeCol;
			}else if(cascadeKey == "" && cascadeCol == ""){
				//默认执行
			}else{
				data.error = 级联参数填写不完整;
				return data;
			}
		} else if (upType == "3") { // 键值字典
			if (frmMain.dictkey == undefined) { //先验证是否已经关联基础字典
				data.error = 请先关联基础字典;
				return data;
			} else if (frmMain.dictkey.value.trim().length == 0) {//验证是否选择基础字典
				data.error = 配置不允许为空;
				return data;
			}
			data.dataType = "dictKey";
			data.dictKey = frmMain.dictkey.value;
			data.dictkeyField = frmMain.dictkeyField.value;
			data.dkFieldS = frmMain.dkFieldS.value;
			data.dkFieldValue = frmMain.dkFieldValue.value;
		}
		if (data.isAdvance) {//高级模式
			data.separator = $("input[name='separator']:checked").val();
			data.listWidth = $("#listWidth").val();
			data.maxHeight = $("#maxHeight").val();
			if ($.trim(data.listWidth).length > 0 && !UIUtil.isNum(data.listWidth)) {
				data.error = 列表宽度必须是数字类型;
				return data;
			}
			if ($.trim(data.maxHeight).length > 0 && !UIUtil.isNum(data.maxHeight)) {
				data.error = 最大高度必须是数字类型;
				return data;
			}
			data.multiple = $("input[name='multiple']:checked").val() == 1 ? true : false;
			data.editable = $("input[name='editable']:checked").val() == 1 ? true : false;
			data.resultsSearch = $("input[name='resultsSearch']:checked").val() == 1 ? true : false;
			data.mode = "adv";
		} else {//普通模式
			data.mode = "common";
		}
		data.exportDataValidity = $("#exportDataValidity").prop("checked");
		data.setunival = $("#setunival").prop("checked");
		//是否手机单选界面
		var isRM = $("#isRadioMoblie").prop("checked");
		if (isRM) {
			data.isRM = true;
			var rmw = $("#RMW").val();
			var rmh = $("#RMH").val();
			var lrf = $("#lrFontSize").val();
			var f = $("#fontSize").val();
			if (!/^[0-9]*$/g.test(rmw)) {
				data.error = 界面参数宽只能填写数字;
				return data;
			}
			if (!/^[0-9]*$/g.test(rmh)) {
				data.error = 界面参数高只能填写数字;
				return data;
			}
			if (!/^[0-9]*$/g.test(lrf)) {
				data.error = "[" + 界面参数 + "-" + 翻页字体大小 + "]" + 只能填写数字;
				return data;
			}
			if (!/^[0-9]*$/g.test(f)) {
				data.error = 界面参数数据字体大小只能填写数字;
				return data;
			}
			data.Rwidth = rmw;
			data.Rheight = rmh;
			data.lrFontSize = lrf;
			data.fontSize = f;
		}
	    //是否勾选里程碑展示
		var isMilestone = $('#isMilestone').prop("checked");
		if (isMilestone) {
			var reg = /^[1-9]\d*$/;
			var showMaxNum = $('#showMaxNum').val();
			if (showMaxNum == "") {
				data.error = 最大显示个数不允许为空;
				return data;
			} else if (!reg.test(showMaxNum)) {
				data.error = 最大显示个数必须为正整数;
				return data;
			}
			data.isMilestone = true;
			data.milestoneConfig = {
				showMaxNum: showMaxNum,
				overCol: $('#overCol').val(),
				curCol : $('#curCol').val(),
				notStartCol : $("#notStartCol").val(),
				overFontCol: $('#overFontCol').val(),
				curFontCol : $('#curFontCol').val(),
				notStartFontCol : $("#notStartFontCol").val()
			}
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

// 没有级联相关信息，则隐藏级联策略
function checkSetuniValTr() {
	var sql = $("#sql").val();
	var dkFieldValue = $("#dkFieldValue").val();
	var dkFieldValueObj = $("#dkFieldValue");
	if (window.dkFieldValueCodeMirror) {
		dkFieldValue = window.dkFieldValueCodeMirror.getValue();
		dkFieldValueObj = $("#dkFieldValue").next();
	}
	if (($("#sql").is(":visible") && sql && sql.indexOf("$") > -1) || (dkFieldValueObj.is(":visible") && dkFieldValue && dkFieldValue.indexOf("$") > -1)) {
		$("#setunival").parent().parent().parent().show();
	} else {
		$("#setunival").parent().parent().parent().hide();
	}
}
