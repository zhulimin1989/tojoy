$(document).ready(function() {
	var backEditor;
	UIConfig.initConfigJson();
	if(parent.$("#tooltip").length == 0){ // 适配单独出现的场景，如基础字典
		$("body").css("padding","10px");
		var tr = $("#ck1").parent().parent().parent();
		tr.css("visibility", "hidden");
		tr.next().css("visibility", "hidden");
	}
	var dbsourceOpt = {
		width: "100%"
	}
	$("#dbsource").select2(dbsourceOpt);
	parent.$("#DisplayFrame").height($(".frmMainText").height());
});
/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	//获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson : function() {
		var data = this.configJson();
		return awsui.encode(data);
	},
	configJson: function () {
		var data = {};
		data.listHeight = frmMain.listHeight.value;
		data.autoHeight = $("#autoHeight").prop("checked") + "";
		data.placeholder = frmMain.placeholder.value;
		data.fnKey1 = $("#ck1").prop("checked") + "";
		data.fnKey2 = $("#ck2").prop("checked") + "";
		data.fnKey3 = $("#ck3").prop("checked") + "";
		data.lineFeed = $("#lineFeed").prop("checked") + ""
		data.key = frmMain.key.value;
		data.search = $("#search0").prop("checked") ? "0" : "1";
		if (data.search == "1") {
			if ($.trim(frmMain.recordNum.value).length == 0) {
				data.error = 显示记录数不允许为空;
				return data;
			}
			if (!UIUtil.isNum(frmMain.recordNum.value)) {
				data.error = 显示记录数必须是数字类型;
				return data;
			}
			if (frmMain.fileName.value.length == 0) {//验证
				data.error = 字段名不允许为空;
				return data;
			}
			if (frmMain.sql.value.trim().length == 0) {
				data.error = SQL语句不允许为空;
				return data;
			}
			data.mapping = {
				source: frmMain.fileName.value.trim(),
				target: "this"
			};
			var dataSource = frmMain.dbsource.value;
			if (dataSource == "local") {
				data.dataType = "localJDBC";
				data.data = {
					sql: frmMain.sql.value
				};
			} else {
				data.dataType = "ccJDBC";
				data.data = {
					id: dataSource,
					sql: frmMain.sql.value
				};
			}
			data.pageSize = frmMain.recordNum.value;
		}
		return data;
	},
	//初始化UI组件设置界面
	initConfigJson : function() {
		this.initForm();
	},
	initForm : function() {
		$("#search0").on("ifClicked", function () {
			UIConfig.isSetCascade(0);
		});
		$("#search1").on("ifClicked", function () {
			if(window.isDingDingDaRuntime){
				openUpgradeService("SQL数据源",true,2);
				setTimeout(function(){
					$("#search0").check("check");
				},50);
				return false;
			}
			UIConfig.isSetCascade(1);
		});
		if(componentSetting){
			$("#listHeight").val(componentSetting.listHeight?componentSetting.listHeight:"100");
			$("#placeholder").val(componentSetting.placeholder);
			if (componentSetting.autoHeight != "true") {
				$("#autoHeight").check("option", "checked", false);
				$("#listHeight").prop("disabled", false).removeClass("disable");
			}
			$("#autoHeight").on("ifChanged",function(){
				if($(this).prop("checked")){
					$("#listHeight").prop("disabled", true).addClass("disable");
				} else {
					$("#listHeight").prop("disabled", false).removeClass("disable");
				}
			});
			//快捷键 ctrl alt shift
			for (var i = 1; i < 4; i++) {
				var fnKey=componentSetting["fnKey"+i];
				if(fnKey=="true"){
				 $("#ck"+i).check("option", "checked", true);
				}
			}
			if (componentSetting.lineFeed) {
				$("#lineFeed").check("option", "checked", (componentSetting.lineFeed == 'true' ? true : false));
			}
			var selectValue = componentSetting.key;//其他A-Z键
			$("#key").customSelect(selectValue);
			if (componentSetting.search == "1") {
				var recordNum = componentSetting.pageSize;
				var dbsource = componentSetting.dataType == "localJDBC" ? "local" : typeof (componentSetting.data) == 'undefined' ? "local" : componentSetting.data.id;
				var fileName = componentSetting.mapping.source;
				var sql = typeof (componentSetting.data) == 'undefined' ? "" : componentSetting.data.sql;
				$("#recordNum").val(recordNum);
				//$("#dbsource").customSelect(dbsource);
				$("#dbsource").val(dbsource);
				$("#fileName").val(fileName);
				$("#sql").val(sql);
				this.isSetCascade("1");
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
				parent.$("#DisplayFrame").height(document.body.scrollHeight+15);
			}
		}
	},
	//控制键盘参考“是”“否” 选中
	isSetCascade: function (val) {
		if (val == '1') {
			$("#search1").check("option", "checked", true);
			$("#search0").check("option", "checked", false);
			$('#keyboardSupport').show();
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
		} else {
			$("#search0").check("option", "checked", true);
			$("#search1").check("option", "checked", false);
			$('#keyboardSupport').hide();
			this.resetValue();
			parent.$("#DisplayFrame").height($(".frmMainText").height());
		}
	},
	//重置数据
	resetValue: function () {
		$("#recordNum").val(20);
		$("#dbsource").val("local");
		$("#fileName").val("");
		$("#sql").val("");
		//$("#sql").awsfullsql();
		//parent.$("#DisplayFrame").height(document.body.scrollHeight);
	}
};
