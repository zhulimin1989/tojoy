var UserWin = null;
function showVORGHome(form, id, title) {
	FrmDialog.open({
		title : 虚拟组织,
		width : 650,
		height : 450,
		url : "./w",
		id : "VorgView",
		data : {
			sid : form.sid.value,
			cmd : 'CONSOLE_M_ORG_DATA_VIEW_PORTAL',
			id : id,
			rootNodeType : form.rootNodeType.value
		}

	});

}
