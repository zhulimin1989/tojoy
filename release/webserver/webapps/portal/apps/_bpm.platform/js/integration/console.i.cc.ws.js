/**
 * by zhangmeng 2013.11.25
 */
$(document).ready(function() {
	$(document).layout({
				head : {
					show : false
				},
				bottom : {
					show : false
				},
				right : {
					target : "#ws_right",
					closable : true
				},
				left : {
					show : false
				}
			});
	jmsButtomTab = awsui.tabs.init($("#awsui-tabs"), {
				contentPanel : $("#tabs-panel"),
				tabPosition : "bottom"
			});
	var cmds=[];
	for (var i = 0; i < tabArray.length; i++) {
		var tabNameAndType = tabArray[i].split("|");
		var tabName = tabNameAndType[0];
		var cmd = tabNameAndType[1];
		jmsButtomTab.addTab({
					item : {
						title : tabName,
						index : tabName
					},
					close : false
				});
				cmds.push(cmd);
	}
	$("#awsui-tabs").find(".awsui-tabs-items").click(function() {
		var index = $(this).attr("index");
		if (index == '基本信息') {
			AWS_CC_WS_0.location= encodeURI('./w?sid='+ sid+ '&cmd='+ cmds[0]+ '&id='+ id);
		} else if(index == '服务调用'){
			$("#AWS_CC_WS_1").attr("src", encodeURI('./w?sid='+ sid+ '&cmd='+ cmds[1]+ '&id='+ id))
		}else if(index == '安全设置'){
			$("#AWS_CC_WS_2").attr("src", encodeURI('./w?sid='+ sid+ '&cmd='+ cmds[2]+ '&id='+ id))
		}
	})
	$("#awsui-tabs div[index=基本信息]").trigger("click");
	jmsButtomTab.focusTab("基本信息");
})
		

