function $$(arg) {
	return document.getElementById(arg)
			? document.getElementById(arg)
			: document.getElementsByName(arg)[0];
}
function saveStore() {
	if ($$("transacted").checked) {
		$$("transacted").value = "true";
	} else {
		$$("transacted").value = "false";
	}
	$$("frmMain").cmd.value = "CONSOLE_I_CC_JMS_SESSION_SAVE";
	$$("frmMain").submit();
	return false;
}