/**
 * add by zhangmeng
 * 2013.11.22
 * 小组底部tab
 */
$(document).ready(function() {
	$(window).layout({
		right : {
			target : "#team_right"
		}
	});

	if (teamId.length > 0) {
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
				if(opType=='updateTeam'){
				   AWS_ORG_FORM.location = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_TEAM_OPENBASEFORM&team_id=' + teamId);
				}else{
				  AWS_ORG_FORM.location = encodeURI('./w?sid=' + sessionId + '&cmd=CLIENT_M_ORG_TEAM_ADDRESS_OPENBASEFORM&team_id=' + teamId);
				}
			} else {
				if(opType=='updateTeam'){
					AWS_ORG_EXT.location = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_TEAM_OPENEXTFORM&teamId=' + teamId);
				}else{
					AWS_ORG_EXT.location = encodeURI('./w?sid=' + sessionId + '&cmd=CLIENT_M_ORG_TEAM_ADDRESS_OPENEXTFORM&teamId=' + teamId);
				}
			}
		});
		$("#awsui-tabs div[index=baseInfo]").trigger("click");
		roleButtomTab.focusTab("baseInfo");
	} else {
		$("#AWS_ORG_EXT").remove();
		// $("#AWS_ORG_FORM").css({
			// height : "380px"
		// });
		if(opType=='addTeam'){
			AWS_ORG_FORM.location = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_TEAM_OPENBASEFORM&team_id=' + teamId);
		}else{
			AWS_ORG_FORM.location = encodeURI('./w?sid=' + sessionId + '&cmd=CLIENT_M_ORG_TEAM_ADDRESS_OPENBASEFORM&team_id=' + teamId);
		}
		
	}

});

