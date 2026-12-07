$(document).ready(function() {
	var backEditor ;
	var uiref = $("#uiRef").val();
	if (uiref != "") {
		uiref = JSON.parse(unescape(uiref));
	} else {
		uiref = {
			type : "NORMAL"
		};
	}
	var opt1 = $("#dictkey").find("option");
	if ($("#key").val() != "") {
		$("#dictkey").val($("#key").val()).trigger("change");
		UIUtil.getFieldData(parent.$("#appId").val(),$("#key").val(),uiref.dictkeyField);
	}else if(opt1.length > 0){
		UIUtil.getFieldData(parent.$("#appId").val(),opt1.eq(0).val(),uiref.dictkeyField);
	}
	isSetCascade(uiref.type);
	$("input[id^=chk]").each(function() {
		$(this).on("ifChecked", function() {
			isSetCascade(this.id.replace("chk", ""));
		});
	});
	if (uiref.type == 'KEYDICT') {
		$("#dkFieldS").val(uiref.dkFieldS).trigger("change");
		$("#dkFieldValue").val(uiref.dkFieldValue).trigger("change");
	}
	if (uiref.type == 'json') {
	        $("#jsonDataSource").customSelect(uiref.jsonDataSource);
	        $("#jsonKey").val(uiref.jsonKey);
	        $("#jsonValue").val(uiref.jsonValue);
	        $("#jsonRoot").val(uiref.jsonRoot);
	}
	if (parent.parent.dictTitle) {
		var contextData = {};
		if (parent.parent.dictFormulaTableData == 'dictFormulaTableData') {
			contextData.data = ["*"]
		} else {
			contextData.data = ["APP"];
		}
		contextData.appId = parent.$("#appId").val();
		var option = {
			sid: frmMain.sid.value,
			inDialog: true,
			defaultValue: $("#nomalValue").val(),
			contextData: contextData,
			targetWindow: parent,
			id: "nomalValue"
		}
		$("#nomalValue").awsFormula(option);
		var displayOption = option;
		displayOption.id = "display"
		displayOption.defaultValue = $("#display").val();
		$("#display").awsFormula(displayOption);
		var fileNameOption = option;
		fileNameOption.id = "fileName"
		fileNameOption.defaultValue = $("#fileName").val();
		$("#fileName").awsFormula(fileNameOption);
	} else {
		//At公式
		$("#nomalValue").atFormula({
			sid: frmMain.sid.value,
			height: 100
		});
		$("#display").atFormula({
			sid: frmMain.sid.value
		});
		$("#fileName").atFormula({
			sid: frmMain.sid.value
		});
		$("#sql").atFormula({
			sid: frmMain.sid.value,
			height: 77
		});
	}
});
//常量demo
function initExample() {
	var value = "A|B|C|D";
	$("#nomalValue").val(value);
}

//保存
function saveConfig(rowData) {
	var json = {};
	var upType = $("input[name='upType']:checked").val();
	switch(upType) {
		case  "NORMAL":
			if ("" != $("#nomalValue").val()) {
				json["type"] = "NORMAL";
				json["cons"] = $("#nomalValue").val();
			} else {
				$.simpleAlert("[" + 常量 + "]" + 不允许为空, "info", 2000, {
					model : true
				});
				return false;
			}
			break;
		case  "SQL":
			var display = $("#display").val();
			var fileName = $("#fileName").val();
			var sql = $("#sql").val();
			if (fileName.trim() == "") {
				$.simpleAlert("[" + 取值字段名 + "]" + 不允许为空, "info", 2000, {
					model : true
				});
				return false;
			}
			if (sql.trim() == "") {
				$.simpleAlert("[" + SQL语句 + "]" + 不允许为空, "info", 2000, {
					model : true
				});
				return false;
			}
			json["type"] = "SQL";
			json["sqlget"] = fileName;
			json["sqlshow"] = display;
			json["sqlselect"] = $("#sql").val();
			json["dbsource"] = $("#DBSOURCE :selected").val();
			break;
		case  "json":
			var jds = $('#jsonDataSource').val();
			if (jds.trim() == "") {
				$.simpleAlert("[" + 数据源 + "]" + 不允许为空, "info", 2000, {
					model : true
				});
				return false;
			}
			json["type"] = "json";
	                json["jsonDataSource"] = $('#jsonDataSource').val();
	                json["jsonKey"] = $('#jsonKey').val();
	                json["jsonValue"] = $('#jsonValue').val();
	                json["jsonRoot"] = $('#jsonRoot').val();
			break;
		case  "KEYDICT":
			json["type"] = "KEYDICT";
			if ($.trim($("#dictkey").val()) == "") {
				$.simpleAlert("[" + 配置 + "]" + 不允许为空, "info", 2000, {
					model : true
				});
				return false;
			}
			json["keydict"] = $("#dictkey").val();
			var dval = frmMain.dictkeyField.value;
			var dkfval = frmMain.dkFieldValue.value;
			if(dval != null && dval != ""){
				json["dictkeyField"] = frmMain.dictkeyField.value;
				json["dkFieldS"] = frmMain.dkFieldS.value;
				json["dkFieldValue"] = frmMain.dkFieldValue.value;
			}else{
				if(dkfval != ""){
					$.simpleAlert("[" + 数据过滤 + "]" + 信息配置不完整, "info", 2000, {
						model : true
					});
					return false;
				}
			}
			break;
	}
	rowData["UIREF"] = json;
	parent.grid.awsGrid("setEditData", rowData);
	parent.FrmDialog.close();
}

function isSetCascade(val) {
	$("tbody[id^=sel_tbody]").hide();
	//frmMain.trigger('click');
	$("#sel_tbody" + val).show();
	if (val == 'SQL') {
		var fixie = 0;
		if (parent.isIE()) {
			fixie = 7;
		}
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
		//parent.fixedSelect($("#DBSOURCE"), $("#DBSOURCE").parent().parent().outerWidth() + 1 + fixie);
		var select2Opt = {
			width: "100%"
		}
		$("#DBSOURCE").select2(select2Opt);
	}else if (val == 'KEYDICT') {
		//$("#dkFieldValue").next().hide();
		setTimeout(function(){
			$("#dictkey").select2({
				width: $("#dictkey").parent().outerWidth() - 1//设置下拉框的宽度
			});
		},1);
		// var a = $("#dictkeyField").parent().outerWidth();
		// var b = $("#dkFieldS").parent().outerWidth();
		// var w = $("#dictkey").parent().outerWidth() - a - b - 21;
		// $("#dkFieldValue").css({
		// 	width : w,
		// 	"min-width" : w
		// });
	}else if (val == 'json') {
		var fixie = 0;
		if (parent.isIE()) {
			fixie = 7;
		}
		//parent.fixedSelect($("#jsonDataSource"), $("#jsonDataSource").parent().parent().outerWidth() + 1 + fixie);
		var select2Opt = {
			width: "100%"
		}
		$("#jsonDataSource").select2(select2Opt);
	}
	$("#chk" + val).check("option", "checked", true);
}

