// JavaScript Document
function execChangeCompany(form) {
	form.cmd.value = "CONSOLE_M_ORG_USERPOWER_WEB_LIST";
	disableAll(form);
	form.submit();
}

function execViewPower(form, cmd, userId) {
	form.cmd.value = cmd;
	form.userId.value = userId;
	disableAll(form);
	form.submit();
}