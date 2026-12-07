//参考录入
function openTabEditDic(boId,formItemDefId){
	var url='./w?sid='+frmMain.sid.value+'&cmd=CONSOLE_M_XMLDICT_EDIT_WEB&dictName='+document.getElementById('xmlFile'+formItemDefId).value+'&boId='+boId+'&type=createCD&appId='+document.getElementById("appId").value+"&isHiddenDataSource=false";
	if(parent.parent.parent.parent.document.getElementById('BMPreviewPanelID')!=null){
		parent.parent.parent.parent.createViewTab('AWS_BM_Main_OpenEditDic_Tab_ID', 'XML' + 参考录入编辑器, '',url, 'AWS_BM_Main_Workspace_Frame_ID');
	}else{
		window.open(url,'XML' + 参考录入编辑器,'location=no,menubar=yes,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes,width=860,height=500');
	}
	return false;
}

 
function showFilter() {
	var options = {
		title : 提示,
		content : "<table><tr><td>" + 请输入模糊值 + "<br>*-" + 显示所有数据 + ":</td></tr><tr><td><input id = 'textValue' class='txt' type='text'/></td></tr></table>",
		onConfirm : function() {
			var filterValue = $("#textValue").val();
			if (filterValue == "" || filterValue == null) {
			} else {
				 var $idOpt=$("#sMetaData option") ? $("#sMetaData option") : $("#pMetaData option");
				 var $id=$("#sMetaData") ? $("#sMetaData") : $("#pMetaData");
				 var count = $idOpt.length;
			      for(var i=0;i<count;i++){
			      	if($idOpt.get(i).text.indexOf(filterValue.toUpperCase()) > -1 || filterValue == '*')
			            {
			            	$id.customSelect($idOpt.get(i).value);
			                break;
			            }
			        }
			}
		},
		onCancel : function() {
			return 1;
		}
	};
	$.confirm(options);
}

function openMetaDataCard(a,b,c){
	parent.parent.frames["bm_navigation"].openMetaDataCard(a,b,c);
}
