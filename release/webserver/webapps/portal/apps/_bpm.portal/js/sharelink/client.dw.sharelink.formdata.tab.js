/**
 * 外链分享JS
 */
$(document).ready(function() {

});

function showShareLinkAC() {
	$("#sharelinkACDlg").dialog({
		height:520,
		buttons:[
			{
				text:'确定',cls:"blue",handler:function(){ //具体要实现什么操作请自行实现
					$("#sharelinkACDlg").dialog("close");
				}
			},
			{
				text:'取消',handler:function(){ //具体要实现什么操作请自行实现
					$("#sharelinkACDlg").dialog("close");
				}
			}
		]
	});
}