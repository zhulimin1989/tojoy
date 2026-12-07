/**
 * 该js文件增加控制台在使用F5刷新，或者关闭窗口时进行一个关闭前确认的接口
 * 可根据模块进行针对性实现
 * 每个代码块放到try{}catch(e){}中，防止互相影响
 */
function confirmWhenExit(closeTab, callback) {
	//流程设计器未保存的提示信息
	try {
		var iframes = $("iframe[tit='bmportal']").contents().find("iframe");
		var index = closeTab.attr("index");
		for (var i = 0; i < iframes.length; i++) {
			var iFrame = iframes[i];
			var name = "AWS_BM_Tab_WF" + index;
			if (iFrame.name == name) {
				if (!(iFrame.contentWindow.BpmnUI.getIsDesignerSave())) {
					return 流程设计器修改尚未保存是否确定关闭页面;
				}
				break;
			}
		}
	} catch (e) {
	}
	//决策设计器未保存的提示信息
	try {
		var iframes = $("iframe[tit='bmportal']").contents().find("iframe");
		var index = closeTab.attr("index");
		for (var i = 0; i < iframes.length; i++) {
			var iFrame = iframes[i];
			var name = "AWS_BM_TabDMN_" + index;
			if (iFrame.name == name) {
				if (!(iFrame.contentWindow.DMNDesigner.getIsDesignerSave())) {
					return 决策设计器修改尚未保存是否确定关闭页面;
				}
				break;
			}
		}
	} catch (e) {
	}
	//表单设计器未保存的提示信息
	try {
		var iframes = $("iframe[tit='bmportal']").contents().find("iframe");
		var index = closeTab.attr("index");
		for (var i = 0; i < iframes.length; i++) {
			var iFrame = iframes[i];
			var name = "AWS_BM_Tab_Form_" + index;
			var isReadOnlyAppAuth = false;
			try {
				isReadOnlyAppAuth = $(iFrame.contentWindow.$("#AWS_FormModel_Page_9"))[0].contentWindow.isReadOnlyAppAuth;
			} catch (e) {
			}
			if (isReadOnlyAppAuth != undefined && !isReadOnlyAppAuth) {
				if (iFrame.name == name) {
					//vue表单设计器
					if (iFrame.contentWindow.isUnSave) {
						if (iFrame.contentWindow.isUnSave()) {
							return 表单设计器修改尚未保存是否确定关闭页面;
						}
					} else {
						var index = $(iFrame.contentWindow.document).find("#tabContent").find(".current").attr("index");
						if (!$(iFrame.contentWindow.$("#AWS_FormModel_Page_9"))[0].contentWindow.isSave) {
							return 表单设计器修改尚未保存是否确定关闭页面;
						} else if (index.indexOf("formprint") != -1) {
							var iframescw = $(iFrame.contentWindow.$("#" + index))[0].contentWindow;
							if (iframescw) {
								try {
									if (iframescw.oldTplContent != JSON.stringify(iframescw.xss.getData())) {
										return "打印模板修改尚未保存，是否确定离开？";
									}
								} catch (e) {
								}
							}
						}
					}
					break;
				}
			}
		}
	} catch (e) {
	}
	exitCallBack(closeTab, callback);
}

/**
 * 当console需要调用F5刷新的时候，需要在这里实现方法处理一些关闭操作和状态操作，
 * 每个代码块放到try{}catch(e){}中，防止互相影响
 */
function exitCallBack(closeTab, callback) {
	//流程设计器相关处理检出锁定的内容
	try {
		var bmNav = $("iframe[tit='bmportal']").contents().find("#bm_navigation");
		var iframes = $("iframe[tit='bmportal']").contents().find("iframe");
		if (bmNav.length > 0) {//该段代码校验是否已经打开业务建模的首页
			if (iframes) {
				iframes.each(function () {
					var iFrame = $(this);
					if (iFrame.attr("name")) {//如果关闭的标签是流程标签，且是自己的时候，则发送释放请求
						if (iFrame.attr("name").indexOf("AWS_BM_Tab_WF") == 0 && iFrame.attr("index") == closeTab.attr("index")) {
							var processContentWindow = iFrame[0].contentWindow;
							var defId = processContentWindow.process.processDefId;
							if (defId) {
								if (processContentWindow.checkoutstate == "CHECKOUT") {//当前状态为checkout时改变checkout状态为空闲
									awsui.ajax.request({
										type: "post",
										url: './w',
										data: {
											sid: processContentWindow.sessionId,
											cmd: "CONSOLE_M_PROCESS_DESIGNER_CHECKOUT_STATE_UPDATE",
											appId: processContentWindow.$("#appId").val(),
											processDefId: defId,
											state: "IDLE"
										},
										success: function (msg) {
											if (callback) {
												callback();
											}
										}
									});
								}
							}
						} else if (iFrame.attr("name").indexOf("WorkFlowRunFrame") == 0) {
							try {
								iFrame.contents().find("#dataFrame").contents().find("#formFrame").contents().find("#iweboffice").parent().remove();
							} catch (e) {
							}
						}
					}
				});
			}
		}
	} catch (e) {
	}
	//表单相关的处理检出锁定的内容
	try {
		var bmNav = $("iframe[tit='bmportal']").contents().find("#bm_navigation");
		var iframes = $("iframe[tit='bmportal']").contents().find("iframe");
		if (bmNav.length > 0) {//该段代码校验是否已经打开业务建模的首页
			//var iframes = mainFrame.jQuery.find("iframe");
			if (iframes) {
				iframes.each(function () {
					var iFrame = $(this);
					if (iFrame.attr("name")) {//如果关闭的标签是流程标签，且是自己的时候，则发送释放请求
						if (iFrame.attr("name").indexOf("AWS_BM_Tab_Form") == 0 && iFrame.attr("index") == closeTab.attr("index")) {
							var formDefId = iFrame.get(0).contentWindow.formDefId;
							var clientType = iFrame.get(0).contentWindow.clientTy;
							var win;
							if (clientType == "pc") {
								win = iFrame.get(0).contentWindow.$("#AWS_FormModel_Page_9").get(0).contentWindow;
							} else if (clientType == "mobile") {
								win = iFrame.get(0).contentWindow.$("#AWS_FormModel_Page_10").get(0).contentWindow;
							} else if (clientType == "tablet") {
								win = iFrame.get(0).contentWindow.$("#AWS_FormModel_Page_11").get(0).contentWindow;
							}
							if (formDefId) {
								if (win.checkoutstate == "CHECKOUT" && win.user == win.checkoutuser) {//当前状态为checkout时改变checkout状态为空闲
									awsui.ajax.request({
										method: 'POST',
										url: './jd',
										data: {
											sid: iFrame.get(0).contentWindow.sessionId,
											cmd: "CONSOLE_M_FORM_DESIGN_CHECKOUT_STATE_UPDATE",
											appId: "_bpm.platform",
											formDefId: formDefId,
											state: "IDLE"
										},
										success: function (msg) {
										}
									});
								}
							}
						}
					}
				});
			}
		}
	} catch (e) {
	}
}

