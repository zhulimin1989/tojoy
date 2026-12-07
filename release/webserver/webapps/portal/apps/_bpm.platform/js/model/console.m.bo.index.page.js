$(function(){
	$("#autoSeleCbx").on("ifClicked",function(){
		autoSelectAll("autoSeleCbx",frmMain);
	})
	$("#autoSeleAddCbx").on("ifClicked",function(){
		autoSelectAll("autoSeleAddCbx",frmMain);
	})
	if (typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth) {
		$("input[type=checkbox],.icheckbox_minimal-grey").attr("disabled", 'disabled').addClass("disable");
	}
})

function createIndex(){
	buttons =[
			{text:确定,cls:"blue",handler:function(){
				var childwin = FrmDialog.win();
				var form = childwin.document.frmMain;
				savePage(form);
			}},
			{text:关闭,handler:function(){
				FrmDialog.close();
			}}
		]
	var form = frmMain
	form.cmd.value = "CONSOLE_M_BO_DESIGN_INDEX_CREATE";
	FrmDialog.open({
		title : 新建索引,
		width :700,
		height : 380,
		url:"./w",
		data : {
			sid : form.sid.value,
			cmd : 'CONSOLE_M_BO_DESIGN_INDEX_CREATE',
			boDefId :form.boDefId.value
		},
		buttons:buttons
	});
}
function removeIndex(){
	var list=selectChecked(frmMain);
	if(list==''){
		$.simpleAlert(请选择要删除的记录, "info", 2000, {model:false});
		return false;
	}
	var options = {
			title : 提示,
			content:确定要删除吗 ,
			onConfirm: function(){
				execMyCommandRemove(frmMain,'CONSOLE_M_BO_DESIGN_INDEX_DELETE');
			}
	};
	$.confirm(options);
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
function savePage(form){
	var selectList = FrmDialog.win().$("#fields").val();
	if (selectList == '') {
		$.simpleAlert(请从列表中选中参与索引的字段, "info", 2000);
		return false;
	} 
	if(boItems){
		var boitemArr = boItems.split("|");
		var boTypeArr = boTypes.split("|");
		for(i=0;i<boitemArr.length;i++){
			if(boitemArr[i] == selectList && boTypeArr[i] == $("#indexType").val()){
				$.simpleAlert(请勿添加重复索引, "info", 2000);
				return false;
			}
		}
	}
	form.fieldName.value = selectList;
	sendAjaxRequest(form, 'CONSOLE_M_BO_DESIGN_INDEX_SAVE');
}
function sendAjaxRequest(form,mycmd){
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		data : {
			sid : form.sid.value,
			cmd : mycmd,
			boDefId : form.boDefId.value,
			indexType : form.indexType.value,
			fieldName : form.fieldName.value
		},
		ok : function(r) {
			FrmDialog.close();
			window.location="./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_BO_DESIGN_INDEX_OPEN&boDefId=" + form.boDefId.value;
		}
	});
}
function autoSelectAll(id,form) {
	var val = $("#"+id).check("option", "checked");
	$("#"+id).check("option", "checked", !val);
	for (var i = 0; i < form.elements.length; i++) {
		if (form.elements[i].type=="checkbox") {
			if(form.elements[i].id!=id){
				try{
	            	$(form.elements[i]).check("option", "checked", !val);
		        }catch(e){
		        	console.log(e);
		        }
			}
		}
	}
}
