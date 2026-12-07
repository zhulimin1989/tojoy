var bmtabs;
$(document).ready(function () {
	var archurl;
	if (frmMain.boType.value == 'TABLE') {
		archurl = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_BO_DESIGN_MAP_OPEN&boDefId=');
	} else {
		archurl = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_BO_DESIGN_VIEW_OPEN&boDefId=');
	}
	initDs();
	$('.view_area').hide();
	resetNameWidth();
	$("#entityNameTemp").focus();
});

function initDs() {
	$("#target").select2({width: "100%"});
	$("#groupName").select2({
		tags: true,
		selectListHeight: 90
	});
	$("#boType").select2({
		tags: true,
		selectListHeight: 90
	});
	$("#target").on('change', function(e){
		if($("#target").val()!='_local'&&$("#target").val()!=""&&$("#target").val()!= null&&window.isDingDingDaRuntime){
           $("#target").val("_local").trigger("change");
           openUpgradeService("SQL数据源");
           return;
		}
	});
}

function createViewTab(title, type, index, headerContainer, contentContainer, url, close, frameName) {
	var setting = {
		item: {
			title: title,
			index: index,
			type: type
		},
		close: close
	};
	if (contentContainer.find(".awsui-layout-iframe[index=" + index + "]").length) {
		headerContainer.focusTab(index);
		return;
	}
	var html = $("<iframe  id= '" + index + "' allowfullscreen='true' webkitallowfullscreen='true' name='" + frameName + "' index=" + index + " class='awsui-layout-iframe' height='100%' src='" + url + "'></iframe>").appendTo(contentContainer);
	headerContainer.addTab(setting, function () {
	});
}

function resetNameWidth(){
	$("#entityNameTemp").width($(".entityNameDiv").width() - $("#showPrefix").outerWidth() - 12);
}

function changePage(obj) {
	if (obj.value == 'VIEW') {
		frmMain.entityExit.value = viewPrefix;
		$("#showPrefix").text(viewPrefix);
		$('.view_area').show();
		$("#viewSQL").awsfullsql();
	} else {
		frmMain.entityExit.value = boPrefix;
		$("#showPrefix").text(boPrefix);
		//切换时清空view属性值
		frmMain.viewType.value = '';
		frmMain.viewSQL.value = '';
		$('.view_area').hide();
		if (obj.value == 'STRUCTURE') {
			$('#target').closest("tr").css("display", "none");
		} else {
			$('#target').closest("tr").css("display", "");
		}
	}
	resetNameWidth();
}

