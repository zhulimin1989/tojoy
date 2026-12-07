var datas;
$(document).ready(function() {
	$(window).resize(function() {
		$('#pushdiv').height($(window).height() - 120);
        $('#_body').height($(window).height()-50);
    });
    $(window).trigger('resize');
	$("#text").click(function() {
		openTree();
		$("#text").blur();
	});
	$("#push").click(function() {
		push();
	});
});
function openTree(resourceType) {
	var dlg = FrmDialog.open({
		title : "推送提醒",
		width : 700,
		fixed:false,
		model:false,
		height : 380,
		id:"selectuserdlgid",
		url : "./w",
		data : {
			sid : sid,
			cmd : "CONSOLE_BYOD_MDM_PUSH_NOTIFICATIONS_ORGTREE",
			resourceType : ""
		},
		buttons : [{
			text : "确定",
			cls : "blue",
			handler : function() {
				var data = dlg.win().getSelectedNode();
				var datas = data.split(";");
				var ids = "";
				var name = "";
				var orgtype = "";
				for (var i = 0; i < datas.length; i++) {
					var nodes = datas[i];
					var node = nodes.split("|");
					ids = ids + node[0] + " ";
					orgtype=node[1] ;
					name = name + node[2] + ",";
				}
				ids = ids.substr(0, ids.length - 1);
				name = name.substr(0, name.length - 1);
				$("#text").val(name);
				$("#ids").val(ids);
				$("#orgtype").val(orgtype);
				dlg.close();
			}
		}, {
			text : "关闭",
			handler : function() {
				dlg.close();
			}
		}]
	});
}

//推送
function push() {
	var pushTo = $.trim($("#text").val());
	var pushmessage = $.trim($("#pushmessage").val());
		if(pushTo==null||pushTo==""){
				$.simpleAlert('[推送人员]不允许为空', 'info', 1000);
				return false;
		}
		if(pushmessage==null || pushmessage==""){
				$.simpleAlert('[推送内容]不允许为空', 'info', 1000);
				return false;
		}
		if(regexDataHtml(trim(pushmessage))){
		 	$.simpleAlert("[推送内容]不能包含标签信息", 'info', 2000);
		 	return false;
		 }
		if(pushmessage.replace(/\s/g, "").length>60){
			$.simpleAlert("[推送内容]不允许超过60位字符", 'info', 2000);
			return false;
		}
	$.simpleAlert("正在推送内容......","loading");
	var selectedItems = $("#ids").val();
	var url = './jd?sid=' + sid + '&cmd=CONSOLE_BYOD_MDM_PUSHNOTIFICATION_PUSH&t=' + Math.random();
	awsui.ajax.post(url, {
		pushmessage : pushmessage,
		uidOrRolesOrDepartment : selectedItems.toString()
	}, function(responseObject) {
		$.simpleAlert("close");
		$.simpleAlert(responseObject['msg'],responseObject['result'],2000);
	}, 'json');
}
/**
	 * 去除空格
	 * @param {} Str
	 * @return {}
	 */
	function trim(str){   
	    str = str.replace(/^(\s|\u00A0)+/,'');   
	    for(var i=str.length-1; i>=0; i--){   
	        if(/\S/.test(str.charAt(i))){   
	            str = str.substring(0, i+1);   
	            break;   
	        }   
	    }   
	    return str;   
	}
	/**
	 * 正则表达式去除html标签
	 * @param {} str
	 * @return {}
	 */
	function regexDataHtml(str){
		var regex = /<[^>].*?>/g;//正则表达式去除html标签
		var bool = regex.test(str);
		return bool;
	}