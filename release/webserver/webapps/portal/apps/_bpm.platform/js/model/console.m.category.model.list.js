//更改分类名称
 function modifyCategory(id,categoryName){
 	var oldName=categoryName;
	categoryName= prompt("请输入新的分类名称:",categoryName)
	if (categoryName=="" ||categoryName ==null || oldName==categoryName){
		return false;
	}else{
		frmMain.categoryName.value=categoryName;
	} 	
 	frmMain.cmd.value="AWS_Sys_ModelCategory_Modify";
 	frmMain.id.value=id;
 	frmMain.target="_self";
 	frmMain.submit();
 	return false; 	
 }

//新建分类
 function createCategory(){
	var categoryName= prompt("请输入分类名称:",'')
	if (categoryName=="" ||categoryName ==null ){
		return false;
	}else{
		frmMain.categoryName.value=categoryName;
	} 	
 	frmMain.cmd.value="AWS_Sys_ModelCategory_Create";
 	frmMain.target="_self";
 	frmMain.submit();
 	return false; 	
 }

//删除分类
 function removeCategory(id){	
    	if ( false==confirm("确认要删除这个分类吗？") ){
    		return false;
    	} 	
 	frmMain.cmd.value="AWS_Sys_ModelCategory_Remove";
 	frmMain.id.value=id;
 	frmMain.target="_self";
 	frmMain.submit();
 	return false; 	
 }
 
//合并分类
 function mergeCategory(id){	
	var selectList=selectChecked(frmMain);
	if (selectList==''){
		alert('请选中您要合并的分类。');
		return false;
	}	
	selectList=trim(selectList);
	if(selectList.indexOf(" ")==-1){
		alert('请至少选定2个要合并的分类名。');
		return false;	
	} 	
    	if ( false==confirm("确认要将选定的分类合并成一个新的分类吗？") ){
    		return false;
    	} 	
	var categoryName= prompt("请输入合并后的新分类名称:",'')
	if (categoryName=="" ||categoryName ==null ){
		return false;
	}else{
		frmMain.categoryName.value=categoryName;
	}     	
 	frmMain.cmd.value="AWS_Sys_ModelCategory_Merge";
 	frmMain.id.value=selectList;
 	frmMain.target="_self";
 	frmMain.submit();
 	return false; 	
 } 
 
  function openAc(resourceId,resourceType){	 
	FrmDialog.open({
		title : "AC授权",
		width : 750,
		height : 380,
		url : "./w",
		data : {
			sid : $("input[name=sid]").val(),
			cmd : "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId : resourceId,
			resourceType : resourceType
		},
		buttons : [{
					text : '添加',
					cls : "blue",
					handler : function() {
						FrmDialog.win().saveAC();
					}
				}, {
					text : '关闭',
					handler : function() {
						FrmDialog.close();
					}
				}]
	});
 } 