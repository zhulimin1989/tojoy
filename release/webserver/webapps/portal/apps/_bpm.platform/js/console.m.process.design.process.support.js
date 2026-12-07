$(function(){
	$("#variableType").change(function(){
		if ($(this).val() == "File") {
			$("#defaultVDiv").hide();
		}else{
			$("#defaultVDiv").show();
		}
	});
	isShowButtons(".messageRowCls",".messageDelBtnCls");
});

function deleteVariable(obj, vname) {
	var frmMain = document.getElementById('frmMain3');
	var options = {
        title : 提示,
        content:确定要删除吗,
        onConfirm: function(){
            jQuery(obj).parent().parent().remove();
	        var names = frmMain.variableNameArray.value;
	        var newNames = names.substring(0, names.indexOf(vname + ',')) + names.substring(names.indexOf(vname + ',') + (vname + ',').length, names.length)
	        frmMain.variableNameArray.value = newNames;
			isShowNoMessageContent("varTable","noVariableContent");
	        return true;
        }
    };
    $.confirm(options);
}

function createVariable() {
	var frmMain = document.getElementById('frmMain3');
	var vName = jQuery('#variableName').val();
	var valid = new RegExp(/[0-9]/);
	if (valid.test(vName.charAt(0))) {
		$.simpleAlert("[" + 变量名称 + "]" + 不以 + 数字 + 开头, "info", 2000);
		return false;
	}
	valid = /[\u4E00-\u9FA5\uF900-\uFA2D]/;
	// if (valid.test(vName)) {
	// 	alertInfo(不能使用中文或者双字节字符);
	// 	return false;
	// }
	if (vName.length > 120) {
		$.simpleAlert("[" + 变量名称 + "]" + 长度不允许超过120个字符, "info", 2000);
		return false;
	}
	if (vName == '') {
		$.simpleAlert("[" + 变量名称 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	if (vName.toUpperCase().indexOf('BO_') == 0) {
		$.simpleAlert("[" + 变量名称 + "]" + 不以 + "BO" + 开头, "info", 2000);
		return false;
	}
	if (checkSymbols(vName) || vName.indexOf('(') > -1 || vName.indexOf(')') > -1 || vName.indexOf('[') > -1 || vName.indexOf(']') > -1 || vName.indexOf(' ') > -1 ) {
		$.simpleAlert("[" + 变量名称 + "]" + 不允许包含空格 + "()[]|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, "info", 2000);
		jQuery("input[name='variableName']").css("border", "dashed #FF3300 1px");
		jQuery("input[name='variableName']").focus();
		return false;
	}

	var names = frmMain.variableNameArray.value;
	var nameArray = names.split(',');
	var curName = jQuery('#variableName').val();
	for (var i = 0; i < nameArray.length; i++) {
		if (curName == nameArray[i]) {
			var myInfo = 变量名称 + '：[' + curName + ']' + 已经存在如果需要修改请先删除后再添加;
			$.simpleAlert(myInfo, "info", 2000);
			return;
			break;
		}
	}

	var addHtml = '';
	addHtml += ("<tr height='26' class='messageRowCls'>\n");
	addHtml += ("<td class='messageContent'>");
	addHtml += ("<b><font color='#676767' name='variableName'>");
	addHtml += (vName);
	var t = jQuery('#variableType').val();
	var variableTypeTitle = "字符串";
	var def = "";
	if (t == "String") {
	} else if (t == "Number") {
		def = "0";
		variableTypeTitle = "整数值";
	} else if (t == "Double") {
		def = "0.0";
		variableTypeTitle = "浮点数";
	} else {
		def = "null";
		variableTypeTitle = "附件";
	}
	addHtml += ("</font></b>(<font name='variableType' value='" + t + "'>" + variableTypeTitle + "</font>)&nbsp;=&nbsp;");
	addHtml += (jQuery('#defaultValue').val().length == 0 ? def : escapeHtml(jQuery('#defaultValue').val()));
	addHtml += ("<textarea style='display:none;' name='defaultValue'>" + escapeHtml(jQuery('#defaultValue').val()) + "</textarea>\n");
	addHtml += "</td><td class='messagebtn'><a href='#' class='messageDelBtnCls' onclick='deleteVariable(this,\"" + vName + "\");return false;'><i class='awsui-iconfont'>&#58918;</i></a></td>\n";
	addHtml += ("</tr>\n");
	names += (vName + ',');
	frmMain.variableNameArray.value = names;
	jQuery('#varTable').append(addHtml);
	isShowNoMessageContent("varTable","noVariableContent");
	isShowButtons(".messageRowCls",".messageDelBtnCls");
	//清空框值
	jQuery('#variableType').val('String').trigger("change");
	jQuery('#defaultValue').val('').trigger("change");
	window['defaultValue_Codemirror'].setValue('');
	jQuery('#variableName').val('').trigger("change");
}

function escapeHtml(string) {
    var entityMap = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': '&quot;',
        "'": '&#39;',
        "/": '&#x2F;'
    };
    return String(string).replace(/[&<>"'\/]/g, function (s) {
        return entityMap[s];
    });
}

/*填充流程变量hidden*/
function initVar() {
	var varAttrArray = new Array();
	jQuery('#varTable tr').each(function(index, element) {
		var td = jQuery(this).children("td:first");
		var defaultValueInputs = td.find('textarea[name=defaultValue]');
		if (defaultValueInputs.length != 0) {
			var varAttrs = {};
			varAttrs.variableName = td.find('font[name="variableName"]').text();
			varAttrs.variableType = td.find('font[name="variableType"]').attr("value");
			varAttrs.defaultValue = defaultValueInputs.val();
			varAttrArray.push(varAttrs);
		}
	});
	jQuery('#processVars').val(awsui.encode(varAttrArray));
}

//---------------------------------------------------------------------------------------------------
function deleteSignal(obj, vname) {
	var frmMain = document.getElementById('frmMain4');
	var options = {
        title : 提示,
        content:确定要删除吗 ,
        onConfirm: function(){
            jQuery(obj).parent().parent().remove();
	        var names = frmMain.signalNameArray.value;
	        var newNames = names.substring(0, names.indexOf(vname + ',')) + names.substring(names.indexOf(vname + ',') + (vname + ',').length, names.length)
	        frmMain.signalNameArray.value = newNames;
			isShowNoMessageContent("signalTable","noSignalContent");
	        return true;
        }
    };
    $.confirm(options);
}

function createSignal() {
	var frmMain = document.getElementById('frmMain4');
	var vName = jQuery('#signalName').val();
	if (vName == '') {		
		$.simpleAlert("[" + 信号名称 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	
	if (checkSymbols(vName) || vName.indexOf(' ') > -1 || vName.indexOf('(') > -1 || vName.indexOf(')') > -1 || vName.indexOf('[') > -1 || vName.indexOf(']') > -1) {
		$.simpleAlert("[" + 信号名称 + "]" + 不允许包含空格 + "()[]|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, "info", 2000);
		jQuery("input[name='signalName']").css("border", "dashed #FF3300 1px");
		jQuery("input[name='signalName']").focus();
		return false;
	}

	var names = frmMain.signalNameArray.value;
	var nameArray = names.split(',');
	var curName = jQuery('#signalName').val();
	for (var i = 0; i < nameArray.length; i++) {
		if (curName == nameArray[i]) {
			var myInfo = 变量名称 + '：[' + curName + ']' + 已经存在如果需要修改请先删除后再添加;
			$.simpleAlert(myInfo, "info", 2000);
			return;
			break;
		}
	}

	var addHtml = '';
	addHtml += ("<tr height='26' class='messageRowCls'>\n");
	addHtml += ("<td class='messageContent'>");
	addHtml += ("<b><font color='#676767' name='signalName'>");
	addHtml += (vName);
	addHtml += ("</font></b>(<font name='signalType'>" + jQuery('#signalType').val() + "</font>)&nbsp;");
	addHtml += "</td><td class='messagebtn'><a href='#' class='messageDelBtnCls' onclick='deleteSignal(this,\"" + vName + "\");return false;'><i class='awsui-iconfont'>&#58918;</i></a></td>\n";
	addHtml += ("</tr>\n");
	names += (vName + ',');
	frmMain.signalNameArray.value = names;
	jQuery('#signalTable').append(addHtml);
	isShowNoMessageContent("signalTable","noSignalContent");
	isShowButtons(".messageRowCls",".messageDelBtnCls");
	//清空框值
	jQuery('#signalType').val('').trigger("change");
	jQuery('#signalName').val('').trigger("change");
}

/*填充流程变量hidden*/
function initSignal() {
	var varAttrArray = [];
	jQuery('#signalTable tr').each(function(index, element) {
		var td = jQuery(this).children("td:first");
		if (td.length > 0) {
			var signalName = td.find('font[name="signalName"]').text();
			var signalType = td.find('font[name="signalType"]').text();
			varAttrArray.push({
				id : parent.Utils.newId(),
				name : signalName,
				type : signalType
			});
		}
	});

	jQuery('#signals').val(awsui.encode(varAttrArray));
}

//---------------------------------------------------------------------------------------------------
function deleteMessage(obj, vname) {
	var frmMain = document.getElementById('frmMain5');
	var options = {
        title : 提示,
        content:确定要删除吗 ,
        onConfirm: function(){
            jQuery(obj).parent().parent().remove();
	        var names = frmMain.messageNameArray.value;
	        var newNames = names.substring(0, names.indexOf(vname + ',')) + names.substring(names.indexOf(vname + ',') + (vname + ',').length, names.length)
	        frmMain.messageNameArray.value = newNames;
			isShowNoMessageContent("messageTable","noMessageContent");
	        return true;
        }
    };
    $.confirm(options);
}

function createMessage() {
	var frmMain = document.getElementById('frmMain5');
	var vName = jQuery('#messageName').val();
	if (vName == '') {		
		$.simpleAlert("[" + 消息名称 + "]" + 不允许为空, "info", 2000);
		return;
	}
	if (checkSymbols(vName) || vName.indexOf(' ') > -1 || vName.indexOf('(') > -1 || vName.indexOf(')') > -1 || vName.indexOf('[') > -1 || vName.indexOf(']') > -1) {
		$.simpleAlert("[" + 消息名称 + "]" + 不允许包含空格 + "()[]|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, "info", 2000);
		jQuery("input[name='signalName']").css("border", "dashed #FF3300 1px");
		jQuery("input[name='signalName']").focus();
		return false;
	}
	var names = frmMain.messageNameArray.value;
	var nameArray = names.split(',');
	var curName = jQuery('#messageName').val();
	for (var i = 0; i < nameArray.length; i++) {
		if (curName == nameArray[i]) {
			var myInfo = 变量名称 + '：[' + curName + ']' + 已经存在如果需要修改请先删除后再添加;
			$.simpleAlert(myInfo, "info", 2000);
			return;
			break;
		}
	}

	var addHtml = '';
	addHtml += "<tr height='26' class='messageRowCls'>\n";
	addHtml += "<td class='messageContent'>";
	addHtml += "<b><font color='#676767' name='messageName'>";
	addHtml += vName;
	addHtml += "</font></b>";
	//addHtml += ("</font></b>(<font name='messageType'>" + jQuery('#messageType').val() + "</font>)&nbsp;");
	addHtml += "</td><td class='messagebtn'><a href='#' class='messageDelBtnCls' onclick='deleteMessage(this,\"" + vName + "\");return false;'><i class='awsui-iconfont'>&#58918;</i></a></td>\n";
	addHtml += "</tr>\n";
	names += vName + ',';
	frmMain.messageNameArray.value = names;
	jQuery('#messageTable').append(addHtml);
	
	isShowNoMessageContent("messageTable","noMessageContent");
	
	isShowButtons(".messageRowCls",".messageDelBtnCls");
	//清空框值
	jQuery('#messageType').val('').trigger("change");
	jQuery('#messageName').val('').trigger("change");
}
function isShowNoMessageContent(tableId,noContentClass){
	//判断是否显示无内容提示
	var trCount = $("#"+tableId).find("tr").length;
	if (trCount>0){
		$("."+noContentClass).hide();
	}else{
		$("."+noContentClass).show();
	}
}
function isShowButtons(item,btns){
	$(item).each(function(index,ele){
		$(ele).hover(function(){
			$(ele).find(btns).show();
		},function(){
			$(ele).find(btns).hide();
		});
	});
	
}
/*填充流程变量hidden*/
function initMessage() {
	var varAttrArray = [];
	jQuery('#messageTable tr').each(function(index, element) {
		var td = jQuery(this).children("td:first");
		if (td.length > 0) {
			var name = td.find('font[name="messageName"]').text();
			var type = td.find('font[name="messageType"]').text();
			varAttrArray.push({
				id : parent.Utils.newId(),
				name : name,
				type : type
			});
		}
	});

	jQuery('#messages').val(awsui.encode(varAttrArray));
}
