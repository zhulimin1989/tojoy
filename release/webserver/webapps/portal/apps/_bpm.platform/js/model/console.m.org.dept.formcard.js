$(document).ready(function() {
	$(window).layout({
		head : {
			show : false
		},
		bottom : {
			show : false
		},
		right : {
			target : "#role_right",
			closable : true
		},
		left : {
			show : false
		}
	});

	if (departmentId.length > 0) {
		roleButtomTab = awsui.tabs.init($("#awsui-tabs"), {
			contentPanel : $("#tabs-panel"),
			tabPosition : "bottom"
		});
		roleButtomTab.addTab({
			item : {
				index : "baseInfo",
				title : 基本信息
			},
			close : false
		});
		roleButtomTab.addTab({
			item: {
				index: "userMap",
				title: 兼任
			},
			close: false
		});
		if (isShowLOB) {
			roleButtomTab.addTab({
				item: {
					index: "mReporter",
					title: 汇报线
				},
				close: false
			});
		}
		if (isShowExtendorg) {
			roleButtomTab.addTab({
				item : {
					index : "extInfo",
					title : 扩展属性
				},
				close : false
			});
		}
		$("#awsui-tabs").find(".awsui-tabs-items").click(function() {
			var index = $(this).attr("index");
			if (index == 'baseInfo') {
				AWS_ORG_FORM.location = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_DEPT_OPENBASEFORM&companyId=' + companyId + '&parentId=' + parentDepartmentId + '&departmentId=' + departmentId);
			} else if (index == 'userMap') {
				AWS_ORG_USERMAP.location = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_DEPT_OPENUSERMAP&departmentId=' + departmentId);
			} else if (index == 'mReporter') {
				AWS_ORG_MReporter.location = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_DEPT_OPEN_MREPORTER&departmentId=' + departmentId);
			} else {
				var isReadOnly = window.isReadOnly;
				AWS_ORG_EXT.location = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_DEPT_OPENEXTFORM&departmentId=' + departmentId + '&isReadOnly=' + isReadOnly);
			}
		});
		$("#awsui-tabs div[index=baseInfo]").trigger("click");
		roleButtomTab.focusTab("baseInfo");
	} else {
		$("#AWS_ORG_EXT").remove();
		$("#AWS_ORG_MReporter").remove();
		// $("#AWS_ORG_FORM").css({
		// 	height : "312px"
		// });
		AWS_ORG_FORM.location = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_DEPT_OPENBASEFORM&companyId=' + companyId + '&parentId=' + parentDepartmentId + '&departmentId=' + departmentId);
	}
});

