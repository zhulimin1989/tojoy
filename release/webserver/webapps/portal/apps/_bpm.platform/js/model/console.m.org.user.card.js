/**
 * add by zhangmeng
 * 2013-12-18
 * 打开user form
 */
$(document).ready(function () {
	$(window).layout({
		head: {
			show: false
		},
		bottom: {
			show: false
		},
		right: {
			target: "#role_right",
			closable: true
		},
		left: {
			show: false
		}
	});
	if (userId.length > 0) {
		roleButtomTab = awsui.tabs.init($("#awsui-tabs"), {
			contentPanel: $("#tabs-panel"),
			tabPosition: "bottom"
		});
		roleButtomTab.addTab({
			item: {
				index: "baseInfo",
				title: 基本信息
			},
			close: false
		});
		var securityUserType = $("#securityUserType").val();
		if (securityUserType != "sys") {
			if (!isClosed || !ifHiddenWhenUserClosed) {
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
				roleButtomTab.addTab({
					item: {
						index: "authorize",
						title: 权限
					},
					close: false
				});
				roleButtomTab.addTab({
					item: {
						index: "permissions",
						title: 导航菜单
					},
					close: false
				});
			}
		}
		if(!window.isDesign) {
			if (securityUserType != "sec" && !isClosed) {
				roleButtomTab.addTab({
					item: {
						index: "vorg",
						title: 虚拟组织
					},
					close: false
				});
			}
			if (securityUserType != "sec" && isClosed && !ifHiddenWhenUserClosed) {
				roleButtomTab.addTab({
					item: {
						index: "vorg",
						title: 虚拟组织
					},
					close: false
				});
			}
		}
		if (isShowExtendorg) {
			if (isClosed) {
				if (!ifHiddenWhenUserClosed) {
					roleButtomTab.addTab({
						item: {
							index: "extInfo",
							title: 扩展信息
						},
						close: false
					});
				}
			} else {
				roleButtomTab.addTab({
					item: {
						index: "extInfo",
						title: 扩展信息
					},
					close: false
				});
			}
		}
		$("#awsui-tabs").find(".awsui-tabs-items").click(function () {
			var index = $(this).attr("index");
			if (index == 'baseInfo') {
				AWS_ORG_FORM.location = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_USER_OPENBASEFORM&select_company=' + companyId + '&select_dept=' + departmentId + '&user_id=' + userId);
			} else if (index == 'authorize') {
				AWS_ORG_Authorize.location = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_COMMON_SECURITYGROUP_OPEN&permissionType=user&id=" + encodeURI(uid);
			} else if (index == 'mReporter') {
				AWS_ORG_MReporter.location = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_ORG_USER_MREPORTER_OPEN&userId=" + encodeURI(uid);
			} else if (index == 'permissions') {
				AWS_ORG_Permissions.location = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_ORG_USERSECURITY_SECURITYLIST_OPEN&userId=" + encodeURI(uid);
			} else if (index == 'vorg') {
				AWS_ORG_V.location = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_ORG_V_USER_MAP_LIST&user_id=" + encodeURI(userId);
			} else if (index == 'userMap') {
				AWS_ORG_USERMAP.location = "./w?cmd=CONSOLE_M_ORG_USER_MAP_LIST&sid=" + sessionId + "&user_id=" + encodeURI(uid) + "&companyId=" + companyId;
			} else {
				var isReadOnly = window.isReadOnly;
				AWS_ORG_EXT.location = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_USER_OPENEXTFORM&userId=' + encodeURI(userId)) + '&isReadOnly=' + isReadOnly;
			}
		});
		$("#awsui-tabs div[index=baseInfo]").trigger("click");
		roleButtomTab.focusTab("baseInfo");
	} else {
		$("#AWS_ORG_EXT").remove();
		$("#AWS_ORG_V").remove();
		$("#AWS_ORG_USERMAP").remove();
		$("#AWS_ORG_Authorize").remove();
		$("#AWS_ORG_Permissions").remove();
		$("#AWS_ORG_MReporter").remove();
		AWS_ORG_FORM.location = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_USER_OPENBASEFORM&select_company=' + companyId + '&select_dept=' + departmentId + '&user_id=' + userId + "&roleId=" + defaultRoleId)
	}
});

