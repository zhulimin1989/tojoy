/**
 * 该js文件增加控制台在使用F5刷新，或者关闭窗口时进行一个关闭前确认的接口
 * 可根据模块进行针对性实现
 */
function confirmFormWhenExit() {
	exitFormCallBack();
}

function exitFormCallBack(){
	try {
		if (mainFrame.bm_navigation) {//该段代码校验是否已经打开业务建模的首页
			var iframes = mainFrame.jQuery.find("iframe");
			for (var i=0; i<iframes.length; i++) {
				var iFrame = iframes[i];
				if (iFrame.name.indexOf("AWS_BM_Tab_Form") == 0) {
					var formDefId = iFrame.contentWindow.formDefId;
					var clientType = iFrame.contentWindow.clientTy;
					var win;
					if(clientType=="pc"){
						win=iFrame.contentWindow.$("#AWS_FormModel_Page_9").get(0).contentWindow;
					}else if(clientType=="mobile"){
						win=iFrame.contentWindow.$("#AWS_FormModel_Page_10").get(0).contentWindow;
					}else if(clientType=="tablet") {
						win=iFrame.contentWindow.$("#AWS_FormModel_Page_11").get(0).contentWindow;
					}
					if (formDefId) {
						if (win.checkoutstate == "CHECKOUT"&&win.user==win.checkoutuser) {//当前状态为checkout时改变checkout状态为空闲
							awsui.ajax.request({
						          method : 'POST',
						          url : './w',
						          data:{
						                sid : iFrame.contentWindow.sessionId,
										cmd : "CONSOLE_M_FORM_DESIGN_CHECKOUT_STATE_UPDATE",
										appId:"_bpm.platform",
										formDefId : formDefId,
										state : "IDLE"
						          },
						          success : function(msg) { 
						          }
						          
						   	});
						}
					}
				}
			}
		}
	} catch(e) {
	}
}
