$(document).ready(function() {
	showProcessGroupDocument(taskData.data);
});
var showProcessGroupDocument=function (taskData) {
	if(taskData==undefined){
		$("#docmentTable").append('<div class="apps-no-record"><p style="line-height:normal;padding-top:80px;">' + 暂无文档说明 + '</p></div>');
	}else{
		for (var i = 0; i < taskData.length; i++) {
			$("#docmentTable").append('<fieldset id="fs' + i + '"></fieldset>');
			$("#fs" + i).append('<legend>' + taskData[i].name + '</legend>');
			$("#fs" + i).append('<div class="awsui-ux">' + taskData[i].document + '</div>');
		}
	}
};