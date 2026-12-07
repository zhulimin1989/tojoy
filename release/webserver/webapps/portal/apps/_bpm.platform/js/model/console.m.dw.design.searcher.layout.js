$(document).ready(function() {
	if ($("#layoutType").val() == "list") {
		isSetCascade('0')
	} else {
		isSetCascade('1')
	}
	$("#chk0").on("ifChecked", function() {
		isSetCascade('0');
	});
	$("#chk1").on("ifChecked", function() {
		isSetCascade('1');
	});
	$("#tdGroup").customSelect($("#tdGroup2").val());
	var width = $("#dwLeftCls").outerWidth();
	parent.fixedSelect($("#tdGroup"),width);
});

//保存
function saveConfig() {
	var layoutType = $("input[name='layoutType']:checked").val();
	var tdGroup = $("#tdGroup").val();
	var dwLeftCls = $("#dwLeftCls").val();
	var textCls = $("#textCls").val();
	var dwRightCls = $("#dwRightCls").val();
	var autoSearch = $("#autoSearch").prop("checked");
	var tileOpen = $("#o_open").prop("checked");
	var params = {
		layoutType : layoutType,
		tdGroup : tdGroup,
		textCls : textCls,
		dwLeftCls : dwLeftCls,
		dwRightCls : dwRightCls,
		autoSearch : autoSearch,
		tileOpen : tileOpen,
		cmd : "CONSOLE_M_DW_DESIGN_SEARCHER_LAYOUT_SAVE",
		sid : parent.$("#sid").val(),
		appId : parent.$("#appId").val(),
		processGroupId : parent.parent.$("#processGroupId").val(),
		dwViewId : parent.$("#dwViewId").val()
	}
	awsui.ajax.request({
		url : './jd',
		type : 'POST',
		data : params,
		alert : false,
		success : function(ro) {
			if (ro.result == "ok") {
				parent.layoutSimpleAlert(保存成功, "ok", 2000);
				parent.FrmDialog.close();
			} else {
				var msg = ro.msg;
				if (ro.data && ro.data.desc){
					msg += "\n"+ro.data.desc;
				}
				parent.layoutSimpleAlert(msg, "error", 2000);
			}
		}
	});
}

function isSetCascade(val) {
	if (val == '0') {// 列表
		$('#keyboardSupport').hide();
		$('#listSupport').show();
	} else if (val == '1') {//平铺
		$('#listSupport').hide();
		$('#keyboardSupport').show();
	}
	$("#chk" + val).check("option", "checked", true);
}

function exampleFun(obj, e) {
	parent.$.confirm({
		title : false,
		content : $(obj).attr("show"),
		type : "alert",
		model : false
	});
	e.stopPropagation();
}
