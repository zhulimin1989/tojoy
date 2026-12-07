// 引用模版相关
$(function(){
	if (processDesignerOpenByTab == 'false') {
		$("#designer_tab").hide();
		$("#designer_header").css("margin-top", "0px");
	}
	if($("#tplSource").val()) {
		$("#bar_list_arrange [ac=lock]").prev().remove()
		$("#bar_list_arrange [ac=lock]").remove()
		$("#bar_list_arrange [ac=unlock]").remove();
	}
});

function templateAction() {
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		data : {
			cmd : 'com.actionsoft.apps.addons.tpl_show_before',
			sid : $("#sid").val(),
			processDefId : $("#processDefId").val()
		},
		success : function(r) {
			if(r.result == "ok"){
				FrmDialog.open({
					id : 'tplList',
					title : 引用模版,
					width : 800,
					height : 450,
					url : "./w",
					data : {
						sid : $("#sid").val(),
						appId : $("#appId").val(),
						cmd : "com.actionsoft.apps.addons.tpl_list",
						processDefId : $("#processDefId").val()
					},
					buttons : [{
						text : 确定,
						cls : 'blue',
						handler : function() {
							var win = window.frames["id-awsui-win-frm-2013-frmtplList"];
							win.Tpl.impTemplate();
						}
					},{
						text : 查看,
						cls : 'green',
						handler : function(){
							var win = window.frames["id-awsui-win-frm-2013-frmtplList"];
							win.Tpl.preview();
						}
					},{
						text : 关闭,
						handler : function() {
							FrmDialog.close();
						}
					}]
				});
			}
		}
	});
}
