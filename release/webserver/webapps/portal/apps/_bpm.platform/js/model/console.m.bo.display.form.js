$(document).ready(function() {
	var isIE = window.navigator.userAgent.indexOf("MSIE") >= 1;
	if (!isIE) {
		document.getElementById('componentExtendCode').rows = 3;
	}
	var txt = document.getElementById('tooltip');
	txt.style.height = '45px';
	txt.style.overflow = "auto";
	var contextData = {};
	var formulaData = [];
	formulaData.push("BO_" + parent.boDefId);
	contextData.data = formulaData;
	try {
		contextData.appId = parent.$("#appId").val();
	} catch (e) {
		contextData.appId = parent.appId;
	}
	var option = {
		height: $("#tooltip").height(),
		sid: frmMain.sid.value,
		inDialog: true,
		defaultValue: $("#tooltip").val(),
		contextData: contextData,
		targetWindow: parent.parent,
		id: "tooltip"
	}
	$("#tooltip").awsFormula(option);
	$("#tooltip").css("overflow-x","hidden");
	
	//取消回车换行ΩΩΩ
	$('#tooltip,#componentExtendCode').keypress(function (event) {
		event = event || window.event;
		if (event.keyCode == 13) {
			event.cancelBubble=true;
			event.preventDefault();
			event.stopPropagation();
		}
	});
});


function locationDisplayFrame(config, fieldName, displayType, mapId, boDefId) {
	//config参数已经没有意义了，后端会读取
	if(displayType=="") {
		return;
	}
	var tempMapId = frmMain.mapId.value;
	var url  = './w?'+'sid='+frmMain.sid.value+'&cmd='+'CONSOLE_M_UI_CONFIG'+'&boItemId='+tempMapId+'&uiId='+displayType+'&boDefId='+boDefId+'&fieldName='+document.getElementById('name').value+"&config="+awsui.encode(config)+"&appId="+frmMain.appId.value;
	DisplayFrame.location = encodeURI(url);
	return false;
}

function openDebugSqlDialog(title, url) {
	buttons =[
		{text:关闭,handler:function(){FrmDialog.close();}}
	]
	dlg = FrmDialog.open({
		title : title,
		width : 400,
		height : 200,
		url : url,
		data : {},
		buttons:buttons
	});
}
