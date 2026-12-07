var tabs_sec;
$(document).ready(function() {
	//初始化tab
	$("#awsui-tabs-content").css("height",$(window).height()-45);
	tabs_sec = awsui.tabs.init($("#content-tabs"), {
		contentPanel : $("#awsui-tabs-content"),
		tabPosition : "bottom"
	});
	tabs_sec.addTab({
		item : {
			index : "AWS_Security_Group_Page_0",
			title : "基本信息"
		},
		close : false
	});
	tabs_sec.addTab({
		item : {
			index : "AWS_Security_Group_Page_1",
			title : "导航菜单"
		},
		close : false
	});
	tabs_sec.addTab({
		item : {
			index : "AWS_Security_Group_Page_5",
			title : "移动应用"
		},
		close : false
	});	
	tabs_sec.addTab({
		item : {
			index : "AWS_Security_Group_Page_3",
			title : "启动流程"
		},
		close : false
	});	
	tabs_sec.addTab({
		item : {
			index : "AWS_Security_Group_Page_4",
			title : "数据读写"
		},
		close : false
	});
	if(isBPA){
		tabs_sec.addTab({
			item : {
				index : "AWS_Security_Group_Page_6",
				title : "流程绩效"
			},
			close : false
		});
		tabs_sec.addTab({
			item : {
				index : "AWS_Security_Group_Page_7",
				title : "组织绩效"
			},
			close : false
		});
	}
	
	tabs_sec.addTab({
		item : {
			index : "AWS_Security_Group_Page_2",
			title : "保密级别"
		},
		close : false
	});
	tabs_sec.addTab({
		item : {
			index : "AWS_Security_Group_Page_8",
			title: "相关角色/岗位"
		},
		close : false
	});
	tabs_sec.addTab({
		item : {
			index : "AWS_Security_Group_Page_9",
			title : "相关组织"
		},
		close : false
	});
	$("#content-tabs").find(".awsui-tabs-items").click(function() {
		var index = $(this).attr("index");
		if (index == 'AWS_Security_Group_Page_0') {
			AWS_Security_Group_Page_0.location = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_SEC_GROUP_BASE_OPEN&groupId=" + groupId;
		} else if (index == 'AWS_Security_Group_Page_1') {
			AWS_Security_Group_Page_1.location = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_SEC_GROUP_APPMODEL_OPEN&groupId=" + groupId;

		}  else if (index == 'AWS_Security_Group_Page_2') {
			AWS_Security_Group_Page_2.location = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_SEC_GROUP_DOCUMENTLAYER_OPEN&groupId=" + groupId;

		} else if (index == 'AWS_Security_Group_Page_3') {
			AWS_Security_Group_Page_3.location = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_SEC_GROUP_WORKFLOWLIST&groupId=" + groupId;

		} else if (index == 'AWS_Security_Group_Page_4') {
			AWS_Security_Group_Page_4.location = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_SEC_GROUP_DATA_OPEN&groupId=" + groupId;

		} else if (index == 'AWS_Security_Group_Page_5') {
			AWS_Security_Group_Page_5.location = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_SEC_GROUP_MOBILEAPP_OPEN&groupId=" + groupId;

		} else if (index == 'AWS_Security_Group_Page_6') {
			AWS_Security_Group_Page_6.location = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_SEC_GROUP_PROCESS_OPEN&groupId=" + groupId;
			
		} else if (index == 'AWS_Security_Group_Page_7') {
			AWS_Security_Group_Page_7.location = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_SEC_GROUP_BPAORG_OPEN&groupId=" + groupId;

		}else if (index == 'AWS_Security_Group_Page_8') {
			AWS_Security_Group_Page_8.location = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_SEC_GROUP_ROLESECURITY_OPEN&groupId=" + groupId;

		} else if (index == 'AWS_Security_Group_Page_9') {
			AWS_Security_Group_Page_9.location = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_SEC_GROUP_USER_OPEN&groupId=" + groupId;

		} 
		
		
	});
	
	tabs_sec.focusTab("AWS_Security_Group_Page_1");
	
	$("#AWS_Security_Group_Page_1").css({
		height : "380px"
	});
	$("#awsui-tabs-content").css({
		height: $(window).height() - 35
	});
	//Bug #52529 权限组打开一直加载，无报错
	setTimeout(function () {
		$("#content-tabs div[index=AWS_Security_Group_Page_1]").trigger("click");
	},"100");
	
	
});
