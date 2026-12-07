$(document).ready(function () {
	var xmlNameWidth = 0, selectListHeight = 90;
	xmlNameWidth = $("#dashboardName").parent().parent().width();
	$("#groupName").select2({
		tags: true,
		width: xmlNameWidth - 3,
		selectListHeight: selectListHeight
	});
});

