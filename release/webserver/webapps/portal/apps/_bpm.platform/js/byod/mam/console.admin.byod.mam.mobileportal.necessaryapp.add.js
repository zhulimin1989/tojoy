$(document).ready(function() {
	$("#add_OS").on("change",function(){
    	searchNecessary();
    });
});
function searchNecessary(){
   		var add_os =$("#add_OS").val();
   		var add_se=$("#add_SE").val(); 
   		var params={};
		params.sid=sid;
		params.cmd="CONSOLE_BYOD_MAM_NECESSARYAPP_LIST_SEARCH_ADD";
		params.add_os=add_os;
		params.add_se=add_se;
		BYODUtil.doAjax(params,function(data){
				$("#addNecessaryAppTable").html(data);
		});
}
