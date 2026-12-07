/**
 * add by zhangmeng
 * 2013.11.22
 */
$(document).ready(function() {
			 $(window).layout({
				right : {
					target : "#role_right"
				}
			});
	//底部tab 当新建角色时不显示底部tab	
	if (roleId.length > 0) {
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
					item : {
						index : "security",
						title : 权限
					},
					close : false
			});
		roleButtomTab.addTab({
					item : {
						index : "member",
						title : 人员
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
		if(!window.isDesign) {
			roleButtomTab.addTab({
				item: {
					index: "vrole",
					title: 虚拟组织
				},
				close: false
			});
		}
		if (isShowExtendorg) {
			roleButtomTab.addTab({
						item : {
							index : "extInfo",
							title : 扩展信息
						},
						close : false
			});
		}
		$("#awsui-tabs").find(".awsui-tabs-items").click(function() {
			var index = $(this).attr("index");
			if (index == 'baseInfo') {
				AWS_ORG_FORM.location = encodeURI('./w?sid=' + sessionId
						+ '&cmd=CONSOLE_M_ORG_ROLE_OPENBASEFORM&role_id='
						+ roleId + '&groupName=' + groupName);
			}  else if(index == 'security'){
				AWS_ORG_SECURITY.location= "./w?cmd=CONSOLE_M_COMMON_SECURITYGROUP_OPEN&sid=" + sessionId + "&permissionType=role&id=" + roleId;
			}else if(index == 'member'){
				AWS_ORG_MEMBER.location= "./w?cmd=CONSOLE_M_ORG_ROLE_MEMBER_LIST&sid=" + sessionId + "&roleId=" + roleId;
			}else if(index == 'vrole'){
				AWS_ORG_V_ROLE.location= "./w?cmd=CONSOLE_M_ORG_V_ROLE_MEMBER_LIST&sid=" + sessionId + "&roleId=" + roleId;
			} else if (index == 'userMap') {
				AWS_ORG_USERMAP.location = "./w?cmd=CONSOLE_M_ORG_ROLE_OPENUSERMAP&sid=" + sessionId + "&roleId=" + roleId;
			}else {
				AWS_ORG_EXT.location = encodeURI('./w?sid=' + sessionId
					+ '&cmd=CONSOLE_M_ORG_ROLE_OPENEXTFORM&roleId='
					+ roleId + '&groupName=' + groupName);
			}
		});
		$("#awsui-tabs div[index=security]").trigger("click");
		roleButtomTab.focusTab("security");
	}else{
		$("#AWS_ORG_EXT").remove();
		$("#AWS_ORG_SECURITY").remove();
		$("#AWS_ORG_MEMBER").remove();
		$("#AWS_ORG_V_ROLE").remove();
		$("#AWS_ORG_FORM").css({height: window.innerHeight + "px"});
		AWS_ORG_FORM.location = encodeURI('./w?sid=' + sessionId
						+ '&cmd=CONSOLE_M_ORG_ROLE_OPENBASEFORM&role_id='
						+ roleId + '&groupName=' + groupName);
	}
	
});
		
