//子页面的ui组件窗口

function openWindow(title,datas){
	FrmDialog.open({
			title: title,
			width: 500,
			height: 380,
		    url: "./w",
		    data: datas,
		    buttons:[
					{text:确定,cls:'blue',handler:function(){getUIComponentConfig();}},
					{text:取消,handler:function(){onCancel();}}
				]
		});
	var rtFieldDisplayRef = datas.config;
	if(title == 'AWSUI.Currency'){
		$("#symbol").val(rtFieldDisplayRef);
	}
}
function getUIComponentConfig(){
	var commonConfigWin = $("#id-awsui-win-frm-2013 iframe").get(0).contentWindow;
	var componentSetting = commonConfigWin.UIConfig.getConfigJson();
	var  json = awsui.decode(componentSetting);
	if(json.error){
		$.simpleAlert(json.error,'info',2000);
		return false;
	}
	window.frames["extendsProperty"].$("#rtFieldDisplayRef").val(componentSetting);
	FrmDialog.close();
}
function onConfirm(){
	var displaySql="";
	var frameName = FrmDialog.win();
	if (frameName.needDisplay == true) {
		var vvv = frameName.initEditor?frameName.initEditor():null;
		if (vvv === false) {
			return false;
		} else if (vvv != null) {
			displaySql = vvv;
		} else {
			displaySql = frameName.getDisplayValue();
			if(displaySql.replace(/(^\s*)|(\s$)/g,'')==''){
				var options = {
					title : 提示,
					content:请配置正确的参考值信息,
					type:"alert"
				};
				$.confirm(options);
				return false;
			}
		}
	}
	if(frameName.type.value=='digger'){//digger配置
		extendsProperty.document.getElementById('rtFieldDisplayRef').value = displaySql;
	}else if(frameName.type == 'uerworkview'){
		 setUIComponnetValue(displaySql);
	}else {//xml数据字典配置
		if(getIframeName()==null){
			var tabFrame=frameName.dictName;
			tabFrame=escapUnderLine(tabFrame);
			if(document.getElementById(tabFrame) == null || typeof(document.getElementById(tabFrame))=='undefined'){
					eval(getIframeName()).setUIComponnetValue(displaySql);
			}else{
					eval(tabFrame).setUIComponnetValue(displaySql);
			}
		}else {
			eval(getIframeName()).setUIComponnetValue(displaySql);
		}
	}
	FrmDialog.close();
}

function onCancel(){
    FrmDialog.close();
}

function escapUnderLine(str){
	str=unescape(str);
	var newStr,reUnderLine,rePoint;
	reUnderLine = /\-/g;rePoint=/\./g;
	newStr=str.replace(reUnderLine,'_');
	newStr=newStr.replace(rePoint,'_');
	return newStr;
}
function openDebugSqlDialog(title,url){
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
