/**
 * add by zhangmeng
 * 2013-12-13
 */
function localRun() {
	var url = "./w?sid=" + sid
			+ "&cmd=CONSOLE_I_DI_SIMULATE_OPEN&type=local&xmtfile=" + xmtfile;
	$('#addModelIframe').attr('src', url)
	$('#addModel-dialog').attr('title', '本地模拟')
	$("#addModel-dialog").dialog();
}
function wsRun() {
	var url = "./w?sid=" + sid
			+ "&cmd=CONSOLE_I_DI_SIMULATE_OPEN&type=service&xmtfile=" + xmtfile;
	$('#addModelIframe').attr('src', url)
	$('#addModel-dialog').attr('title', '服务模拟')
	$("#addModel-dialog").dialog({
				buttons : [{
							text : '确定',
							cls : "blue",
							handler : function() {
								$("#addModelIframe")[0].contentWindow.save();
							}
						}, {
							text : '关闭',
							handler : function() {
								$("#addModel-dialog").dialog("close");
							}
						}]
			});
}
function refresh() {
	$("#xmtImg").html("");
	$("#xmtImg").html("<img src = '" + xmtImgSrc + "'>");
	 $.simpleAlert("已刷新","info",2000,{model:true});
}
$(function() {
			$(".awsui-linkbutton").click(function() {
						var id = $(this).attr("id");
						if (id == 'localrun') {//本地模拟
							localRun();
						} else if (id == 'wsrun') {// 服务模拟
							wsRun();
						} else if (id == 'refresh') {//刷新完成
							refresh();
						}
					});
		});
