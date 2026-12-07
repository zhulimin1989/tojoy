/**
 * add by zhangmeng
 * 2013.11.22
 */
$(document).ready(function() {
			 $(window).layout({
				right : {
					target : "#conmany_right"
				}
			});
		
	if (companyId.length > 0) {
			companyButtomTab = awsui.tabs.init($("#awsui-tabs"), {
						contentPanel : $("#tabs-panel"),
						tabPosition : "bottom"
					});
			companyButtomTab.addTab({
				item : {
					index : "baseInfo",
					title : 基本信息
				},
				close : false
			});
			if(isShowExtendorg){
				companyButtomTab.addTab({
					item : {
						index : "extInfo",
						title : 扩展信息
					},
					close : false
				}); 
			}
		$("#awsui-tabs").find(".awsui-tabs-items").click(function(){
		 var index = $(this).attr("index");
		 if(index=='baseInfo'){
		 	AWS_ORG_FORM.location = encodeURI('./w?sid='+sessionId+'&cmd=CONSOLE_M_ORG_COMPANY_OPENBASEFORM&companyId='+companyId);
		 }else{
		 	AWS_ORG_EXT.location = encodeURI( './w?sid='+sessionId+'&cmd=CONSOLE_M_ORG_COMPANY_OPENEXTFORM&companyId='+companyId);
		 }
	});
	$("#awsui-tabs div[index=baseInfo]").trigger("click");
	companyButtomTab.focusTab("baseInfo");
	}else{
		$("#AWS_ORG_EXT").remove();
		AWS_ORG_FORM.location = encodeURI('./w?sid='+sessionId+'&cmd=CONSOLE_M_ORG_COMPANY_OPENBASEFORM&companyId='+companyId);
	}
	
});	
