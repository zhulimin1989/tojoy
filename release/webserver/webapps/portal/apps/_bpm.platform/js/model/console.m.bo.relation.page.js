function createRelation(){
	openDetail("");
}
function removeRelation(){
	var list=selectChecked(frmMain);
	if(list==''){
		$.simpleAlert(请选择要删除的记录, "info", 2000, {model:false});
		return false;
	}
	var options = {
			title : 提示,
			content:确定要删除吗 ,
			onConfirm: function(){
				execMyCommandRemove(frmMain,'CONSOLE_M_BO_DESIGN_RELATION_ITEM_DELETE');
			}
	};
	$.confirm(options);
}
function openDetail(relationId) {
	var form = frmMain
	form.cmd.value = "CONSOLE_M_BO_DESIGN_RELATION_ITEM_OPEN";
	form.relationId.value = relationId;
	buttons =[
			{text:确定,cls:"blue",handler:function(){}},
			{text:关闭,handler:function(){}}
		]
	buttons[0].handler = function(){
		var childwin = FrmDialog.win();
		childwin.saveRelation();
	}
	buttons[1].handler = function(){FrmDialog.close();}
	FrmDialog.open({
		title : relationId == ''?新建约束关系:查看约束关系,
		width :800,
		height : $(window).height() - 150,
		url:"./w",
		data : {
			sid : form.sid.value,
			cmd : 'CONSOLE_M_BO_DESIGN_RELATION_ITEM_OPEN',
			relationId: form.relationId.value,
			boDefId :form.boDefId.value
		},
		buttons:buttons
	});
}
function execMyCommandRemove(form, mycmd) {
	var list=selectChecked(form);
	if(list==''){
		$.simpleAlert(请选择要删除的记录, "info", 2000, {model:false});
		return false;
	}
	form.cmd.value = mycmd;
	form.indexList.value = list;
	form.target = "_self";
	form.submit();
	return false;
}
