
function initCompensationEvent(){
	//var compensationEvent = '{"activityRef":"' + jQuery("#activityRef").val() + '","waitForCompletion":'+jQuery("input:radio[name=waitForCompletion]:checked").val()+'}';
	var compensationEvent = '{"activityRef":"' + jQuery("#activityRef").val() + '","waitForCompletion":'+jQuery("input:radio[name=waitForCompletion]:checked").val()+'}';
	jQuery("#eventDefinitions").val('[' + compensationEvent + ']');
}

function initErrorEvent(){
	var errorEvent = '{"errorCode":"' + jQuery("#errorCode").val() + '"}';
	jQuery("#eventDefinitions").val("["+errorEvent+"]");
}
function getRange(re) {
	return re.source.slice(1, -1);
}
function validateNCName(){
	var errorRefVal = $("#errorCode").val();
	if (errorRefVal == "") {
		return true;
	}
	var ncNameReg = new RegExp('^[' + getRange(NCNameXmlChars.letter) + '_][' + getRange(NCNameXmlChars.letter) + getRange(NCNameXmlChars.digit) + '\\.\\-_' + getRange(NCNameXmlChars.combiningChar) + getRange(NCNameXmlChars.extender) + ']*$');
	if(ncNameReg.test(errorRefVal) === false){
		$.simpleAlert(异常代码不符合的标准, "error");
		return false;
	}
	return true;
}

//item绑定switch对象
function itemBindSwitchNameForExtendAttr(id) {
	$(".console-item[itemname=" + id + "]").attr("checkboxname", id + "SwBtn");
}
