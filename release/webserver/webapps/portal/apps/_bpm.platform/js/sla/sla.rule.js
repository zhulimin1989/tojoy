$(function(){
	var jHeight = $(window).height() - $(".sla-content-panel").offset().top;
	$(".sla-content-panel").height(jHeight);
	//each box
	$(".sla-alarm-box").box({
		height: 150
	})
	$(".sla-alarm-box").mouseenter(function () {
		$(this).css("background", "#e9ecec");
	}).mouseout(function () {
		$(this).css("background", "#DBDFDF");
	});
	
	
	$("button").css("margin-bottom","6px").click(function(){
		var tid = $(this).attr("tid");
		var item = {};
		$(this).closest("tr").find("td").each(function(index,obj){
			if(index==0){
				item.metric = $(obj).find("select").val();
			}else if(index==1){
				item.happen = $(obj).find("select").val();
			}else if(index==2){
				item.continuous = $(obj).find("input").val();
			}else if(index==3){
				item.scope = $(obj).find("select").val();
			}else if(index==4){
				item.condition = $(obj).find("select").val();
			}else if(index==5){
				item.value = $(obj).find("input").val();
			}else if(index==6){
				item.level = $(obj).find("select").val();
			}else if(index==7){
				item.email = $(obj).find("input").val();
			} else if (index == 8) {
				item.notificationlist = $(obj).find(".notificationlist").val();
				item.notificationtpl = $(obj).find(".notificationtpl").val();
			}
		});
		
	  var myreg = /^([a-zA-Z0-9]+[_|\_|\.]?)*[a-zA-Z0-9]+@([a-zA-Z0-9]+[_|\_|\.]?)*[a-zA-Z0-9]+\.[a-zA-Z]{2,3}$/;
	  if (item.email != "" && !myreg.test(item.email)) {
		   	if (tid == "add" || tid == "save") {
		   		$.simpleAlert("告警人员邮箱不合法");
		   		return;
			}
	  }
		
		var area = $(this).closest(".alarmArea");
		var p = area.find(".rule-title-left p");
		item.name = p.find("input").val();
		var p = area.find(".rule-title-right input");
		item.stat = p.prop("checked");
		var f = function() {
			awsui.ajax.request({
			    url : "./jd",
			    method : "POST",
			    data : {
			    	sid : $("#sid").val(),
			    	cmd : "CONSOLE_SLA_ALARM_CONF",
			    	data : awsui.encode(item),
			    	op : tid
			    },
			    ok : function() {
			    	if (tid == "add") {
			    		window.location.reload(true);
					} else if (tid == "delete") {
						area.remove();
						window.location.reload(true);
					} else if (tid == "save") {
					}
			    }
			});
		}
		 if (tid == "delete") {
				$.confirm({
					title : "提示",
					content : "确定要删除吗?",
					onConfirm: function(){
						f();
					}
				});
		 }else{
			 f();
		 }
	});
	$(".switch").each(function(index, v) {
		$(v).switchButton({
			swwidth : 64,
			swheight : 24,
			change : function() {
				var checked = $(this).prop("checked");
				var id = $(this).attr("id");
				if (id == "slaservice") {
					awsui.ajax.request({
					    url : "./jd",
					    data : {
					    	sid : $("#sid").val(),
					    	cmd : "CONSOLE_SLA_ALARM_CONF",
					    	data : checked,
					    	op : "SwitchSla"
					    }
					});
				}else{
					var p = $(this).closest(".alarmArea").find(".rule-title-left p");
					var add = p.find("input").attr("type") == 'text';
					if (!add) {
						awsui.ajax.request({
						    url : "./jd",
						    data : {
						    	sid : $("#sid").val(),
						    	cmd : "CONSOLE_SLA_ALARM_CONF",
						    	data : awsui.encode({
						    		name : p.find("input").val(),
						    		stat : checked
						    	}),
						    	op : "SwitchAlarm"
						    },
						    err : function() {
						    	window.location.reload(true);
						    }
						});
					}else{
						//
					}
				}
			}
		});
	});
	initNav();

	$('table tr').find('td:eq(1)').find("select").change(
			function() {
				initScopeSelect($(this));
			}).each(function(index, obj) {
		initScopeSelect($(obj));
	});
	//SLA设置通知列表
	$(".setNotificationBtn").off("click").on("click", function () {
		var p = $(this).parents(".sla-alarm-box").find(".rule-title-left p");
		var add = p.find("input").attr("type") == 'text';
		if (add) {
			$.simpleAlert("请先添加规则，再设置通知列表");
			return false;
		}
		setSlaNotification($(this));
	});
});

function initScopeSelect(jq) {
	if (jq.val() == "realtime") {
		jq.closest("table").find("tr").find('td:eq(3)').hide();
	} else {
		jq.closest("table").find("tr").find('td:eq(3)').show();
	}
}