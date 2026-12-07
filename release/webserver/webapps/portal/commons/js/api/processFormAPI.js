/**
 * 负责处理流程相关的表单js的api定义，使用方法请参考具体的函数说明 调用：AWSFormMainAPI.xxx（具体的函数名及相关参数）
 */

var AWSFormMainAPI = {
	/**
	 * 自定义任务办理完毕后的关闭函数
	 */
	customCloseFormPageFunction: undefined,
	customCloseFormPage: function (customFunction) {
		AWSFormMainAPI.customCloseFormPageFunction = customFunction;
	},
	newWorkListShowTaskPage: function (processInstId, taskInstId) {
		try {
			window.parent['newWorkListShowTaskPage'](processInstId, taskInstId, "1", "");
		} catch (e) {
		}
	},
	/**
	 * 关闭一个表单页面，用户一个流程任务办理后的回调， 同时可用在工作台，数据窗口模型，或者其他办理（及其他处理）完毕需要关闭页面或者页签的回调
	 *
	 * @param {Object}
	 *            processInstId 流程实例ID，该id可能用做窗口的名称或者页面的id
	 * @param {Object}
	 *            taskInstId 任务实例ID，该id可能用做窗口的名称或者页面的id，针对具体业务而定
	 */
	closeFormPage: function (processInstId, taskInstId) {
		// aws平台间的跨域问题解决
		//	$("#awscors").remove();
		//	var pxurl = "http://localhost:8080/portal/apps/com.actionsoft.apps.workbench/html/com.actionsoft.apps.workbench.proxy.htm";
		//	var ifcors = $("<iframe id='awscors' src='" + pxurl + "'></iframe>");
		//	ifcors.appendTo($("body"));
        try {
            var isCustomMobileClosed = parent.window.customMobileCloseModel();
            if(isCustomMobileClosed){
                return;
            }
        } catch (e) {
        }
		try {
			if (AWSFormMainAPI.customCloseFormPageFunction) {
				var retVal = AWSFormMainAPI.customCloseFormPageFunction();
				if (retVal === true) {
					return;
				}
			}
		} catch (e) {
			console.log(e)
		}
		//关闭自定义按钮相关打开的侧边栏
		try {
			parent.postMessage('close-custom-btn', '*');
		} catch (e) {
		}
		var ua = navigator.userAgent.toLowerCase();
		try {
			if (navigator.userAgent.indexOf("m-kdocs") > -1) {
				window.location = './w?sid=' + settingParam.sessionId + '&cmd=com.actionsoft.apps.workbench_mobile_h5_home_page';
				return;
			}
		} catch (e) {
			console.log(e)
		}
		//企业微信
		try {
			if (ua.indexOf('wxwork') > 0 && ua.indexOf("mobile") > -1) {
				window.location = './w?sid=' + settingParam.sessionId + '&cmd=com.actionsoft.apps.workbench_mobile_h5_home_page';
				return;
			}
		} catch (e) {
			console.log(e)
		}

        //蓝信消息卡片打开表单，直接关闭页面
        try {
            if (ua.indexOf('es360messenger') > 0 && ua.indexOf("mobile") > -1 && window.location.href.indexOf("lanxinMessage") > -1) {
                lx.ui.closeWindow();
                return;
            }
        } catch (e) {
        }

		//蓝信
		try {
			if (ua.indexOf('es360messenger') > 0 && ua.indexOf("mobile") > -1) {
				window.location = './w?sid=' + settingParam.sessionId + '&cmd=com.actionsoft.apps.workbench_mobile_h5_home_page';
				return;
			}
		} catch (e) {
			console.log(e)
		}
		//飞书审批
		try {
			if (window.faBridge && window.faBridge.isFA) {
				window.faBridge.drawer.closeSelf().then(() => {
				})
			}
		} catch (e) {
			//
		}
		//新版易鲸云页面流程dw 新建提交之后关闭易鲸云页面
		try {
			window.parent['dingdingYingjingPageClose']("");
		} catch (e) {
			console.log(e)
		}
		// 手机页面调用(需要处理)
		try {
            try {
                if (window.dd) {
                    //钉钉
                    dd.biz.navigation.close();
                }
            } catch (e) {
                console.log(e)
            }
			// 临时方案，新版使用
			try {
				awsWebview.closeCurrentWebview();
				return;
			} catch (e) {
				console.log(e)
			}
			if ($("#isMobile").val() == "true" || $("#isMobile").val() == true) {
				if (window.dd) {
					try {
						if ($("#qrCodeVisit").val() === "true") {
							if (dd.postMessage) {
								//钉钉小程序接口，小程序必须实现对此监听的对接！
								dd.postMessage({type: "back", message: ""});
							} else {
								dd.biz.navigation.close();
							}
						}
					} catch (e) {
						console.log(e)
					}
					try {
						if ($("#isYijingCloud").val() == "true") {
							//钉钉
							dd.biz.navigation.close();
						} else {
							//钉钉小程序
							if (dd.postMessage) {
								// window.location.href = document.referrer;
								dd.postMessage({type: "back", message: ""});
								return;
							}
							var ddWebviewStyle;//用来标识是打开新的webview还是在当前页面打开，以便处理完业务的时候判断关闭还是后退，请注意在使用此功能的地方引入public.js以便使用cookie的相关方法，否则会进入goBack分支
							try {
								ddWebviewStyle = getCookie('ddWebviewStyle')
							} catch (e) {
								console.log(e)
							}
							//钉钉
							if (ddWebviewStyle == 'open') {
								try {
									delCookie('ddWebviewStyle')
								} catch (e) {
									console.log(e)
								}
								//关闭页面
								dd.biz.navigation.close();
							} else {
								//55730 钉钉 发送、撤销任务后没有返回到列表中
								dd.biz.navigation.goBack();
							}
						}
					} catch (e) {
						console.log(e)
					}
				}
				// 方舟
				try {
					if (navigator.userAgent.indexOf("MinxingMessenger") > -1) {
						MXWebui.closeWindow();
						return;
					}
				} catch (e) {
					console.log(e)
				}
				//飞书
				try {
					if (navigator.userAgent.indexOf("Lark") > -1) {
						window.h5sdk.ready(function () {
							window.h5sdk.biz.navigation.close({
								//注意：不能省略onSuccess参数，哪怕内容是空的
								onSuccess: function (result) {
									// console.log(result);
								}
							});
						});
						return;
					}
				} catch (e) {
					console.log(e)
				}
				//welink
				if (navigator.userAgent.indexOf("welink") > -1) {
					try {
						//注册事件，接收跨域localStorage返回的值
						window.addEventListener("message", function (event) {
							var receiveDataJO = JSON.parse(event.data);
							var key = receiveDataJO.key;
							if (key === 'lastWelinkUrl') {
								var lastWelinkUrl = receiveDataJO.value;
								//跳转回welink
								window.location.href = lastWelinkUrl;
							}
						}, false);
						//创建iframe，请求和welink同源的页面
						var frame = document.createElement('iframe');
						frame.style.cssText = 'width:1px;height:1px;border:0;position:absolute;left:-9999px;top:-9999px;';
						frame.setAttribute('src', "https://welink.yijingcloud.com/welink/postMessagePage");
						frame.onload = function () {
							//跨域发送postMessage以请求welink最后打开的url
							var sendDataJO = {"key": "getLastWelinkUrl"};
							frame.contentWindow.postMessage(JSON.stringify(sendDataJO), "*");
						};
						document.body.appendChild(frame);
						return;
					} catch (e) {
						console.log(e)
					}
				}
				try {
					if ($.browser.isWxWork) {
						if ($("#qrCodeVisit").val() === "true") {
							wx.closeWindow();
						}
					}
				} catch (e) {
					console.log(e)
				}
				var deviceType = $("#deviceType").val();
				if (deviceType == 'weixin') {
					if (parent.dwViewId && parent.$("#dw_mobile_target").length > 0) {
						parent.DWMobileApi.colseOpenedPage();
						return;
					} else {
						window.location = './w?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.workbench_mobile_h5_home_page';
						return;
					}
				} else if (deviceType == 'mobileweb') {
					window.location.href = './w?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.workbench_mobile_h5_home_page';
					return;
				} else {
					//DW-mobile浏览器
					try {
						if (awsWebview.isMobileAWSApp()) {
							if ($("#qrCodeVisit").val() === "true") {
								awsWebview.closeCurrentWebview();
								return;
							}
							try {
								//vue版本
								awsWebview.executeJsInPreviousWebview("DWApi.data.refreshData()");
							} catch (e) {
							}
							awsWebview.executeJsInPreviousWebview("window.DWMobileApi && DWMobile.dataModel.refreshData()");
						} else {
							if (parent.DWApi) {
								//dw时关闭窗口
								parent.DWApi.behavior.closeCurrentOpenPage();
								return;
							}
							if (parent.dwViewId && parent.$("#dw_mobile_target").length > 0) {
								parent.DWMobileApi.colseOpenedPage();
								return;
							}
						}
					} catch (e) {
						console.log(e)
					}
					try {
						awsWebview.executeJsInPreviousWebview("pulldownRefresh()");
					} catch (e) {
						console.log(e)
					}
					try {
						awsWebview.backRefresh();
					} catch (e) {
						console.log(e)
					}
					try {
						awsWebview.closeCurrentWebview();
						return;
					} catch (e) {
						console.log(e)
					}
					try {
						if (window.dd.navigateBack) {
							window.dd.navigateBack(); //钉钉返回
							return;
						}
					} catch (e) {
						console.log(e)
					}
					try {
						document.location = "http://closeFormPage/";
					} catch (e) {
						console.log(e)
					}
					return;
				}
			}
		} catch (e) {
			console.log(e)
		}
		//移动端关闭页面判断
		try {
			if (ua.indexOf("mobile") > -1) {
				window.location.href = './w?sid=' + settingParam.sessionId + '&cmd=com.actionsoft.apps.workbench_mobile_h5_home_page';
				return;
			}
		} catch (e) {
			console.log(e)
		}
		// 侧边栏打开表单页面的办理情况
		try {
			if (parent.$("#side_c_m_page").is(':visible')) {
				window.location = "../commons/wait.htm";
				parent.$("#side_c_m_page").width("0");
				parent.$.mask("close");
				return;
			}
		} catch (e) {
			console.log(e)
		}
		// 工作台页面展示返回
		try {
			if (parent.parent.$("#nav").find("li.active").attr("boxtype") == "6") {
				// 委托流程申请办理后返回委托列表
				parent.parent.WorkbenchContentEvent.contentEvent.changeDelegationPage('list');
				return;
			} else if (parent.parent.$("#nav").find("li.active").attr("boxname") == "startUp") {
				//流程中心发起流程页面任务办理后关闭
				//parent.location.reload();
				parent.returnPage.returnStartupPage();
				return;
			} else if (parent.parent.WorkbenchContentEvent != undefined && parent.parent.dwViewId == null && parent.parent.viewType == null) { //DW也有WorkbenchContentEvent情况
				parent.parent.WorkbenchContentEvent.contentEvent.returnTaskListPage();
				return;
			}
		} catch (e) {
			console.log(e)
		}
		// 工作箱页面展示返回
		try {
			if (parent.parent.dwViewId == null && parent.parent.viewType == null) { //DW也有WorkbenchContentEvent情况
				parent.parent.WorklistContentEvent.contentEvent.returnTaskListPage();
				return;
			}
		} catch (e) {
			console.log(e)
		}
		//新版工作箱 提交之后关闭页面
		try {
			if (parent.newWorkListPageClose) {
				window.parent['newWorkListPageClose']("");
				return;
			}
		} catch (e) {
			console.log(e)
		}
		//新版工作箱 打开浏览器页签的时候 提交之后关闭页面
		try {
			if (window.opener.newWorkListPageClose) {
				// 需要调用window.opener.刷新方法
				window.close();
				return;
			}
		} catch (e) {
			console.log(e)
		}
		// 其余方法在以下进行处理，注意使用try catch，防止影响其他功能
		// add by zhangming used in teamwork
		// 如果存在window.opener，并且打开页面中存在refreshProcessList方法，执行refreshProcessList方法
		try {
			window.opener.refreshProcessList();
			return;
		} catch (e) {
			console.log(e)
		}
		// 数据视图关闭窗口
		try {
			var frame = parent;
			var refreshType = "loadData";// onload
			if (frame.isSingleRecord == undefined) { //判断是否是frame打开
				if (opener != null && (opener.$grid != undefined || opener.DWdataList)) {
					this.refreshParentList(refreshType);
					window.close();
					return;
				}
			} else {
				if (frame.navtab != undefined) {
					var cur = frame.navtab.getCurrentTab();
					var index = cur.attr("index");
					if (index != "firstmainid") {
						this.refreshParentList(refreshType);
						// tab
						frame.navtab.closeTab(index);
						return;
					} else if (parent.openInnerHeight != -1) {
						this.refreshParentList(refreshType);
						// ifram
						parent.iframeToClose(refreshType);
						return;
					} else if (parent.$("#side_dw_m_page:visible").length > 0) {
						this.refreshParentList(refreshType);
						parent.$("#side_dw_m_page").find(".aws-form-side-operate").click();
						return;
					} else if (opener == undefined) {
						this.refreshParentList(refreshType);
						parent.FrmDialog.close();
						return;
					}
				} else {
					if (parent.openInnerHeight != -1) {
						this.refreshParentList(refreshType);
						// ifram
						parent.iframeToClose();
						return;
					} else if (parent.$("#side_dw_m_page:visible").length > 0) {
						this.refreshParentList(refreshType);
						parent.$("#side_dw_m_page").find(".aws-form-side-operate").click();
						return;
					} else if (opener == undefined) {
						this.refreshParentList(refreshType);
						parent.FrmDialog.close();
						return;
					}
				}
			}
		} catch (e) {
			console.log(e)
		}
		// 数据视图关闭窗口(Vue)
		try {
			var frame = parent;
			if (frame.DWApi == null) { //判断是否是frame打开
				if (opener != null && (opener.DWApi != null)) {
					opener.DWApi.data.refreshData(undefined, true);
					window.close();
					return;
				}
			} else {
				frame.DWApi.data.refreshData(undefined, true);
				frame.DWApi.behavior.closeCurrentOpenPage(window.DW_IFRAME_NAME);
				return;
			}
		} catch (e) {
			console.log(e)
		}
		//从工作台打开的表单
		try {
			if (window.opener.parent.WorkbenchContentEvent != undefined) {
				if (window.opener.parent.WorkbenchContentEvent.contentEvent.returnTaskListPage() != undefined) {
					window.opener.parent.WorkbenchContentEvent.contentEvent.returnTaskListPage();
				}
				//会议室面板预定，新窗口关闭后刷新会议室面板
				if (window.opener.location.href.indexOf("cmd=com.actionsoft.apps.meetingmanager_roomdashboard") > -1) {
					window.opener.location = window.opener.location.href;
				}
				//	window.opener.location = window.opener.location.href;
				window.close();
				return;
			}
			if (window.opener.WorklistTaskEvent != undefined) {
				window.opener.location = window.opener.location.href;
				window.close();
				return;
			}
		} catch (e) {
			console.log(e)
		}
		// 企业微信客户端
		try {
			if (ua.indexOf("wxwork") > 0 && (ua.indexOf("windowswechat") > 0 || ua.indexOf("mac os x") > 0)) {
				window.location = './w?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.workbench_mobile_h5_home_page';
				return;
			}
			//钉钉PC端
			if (ua.indexOf("dingtalk-win") > 0) {
				window.location = './w?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.workbench_main_page';
				return;
			}
		} catch (e) {
			console.log(e)
		}
		//飞书pc端使用移动端首页（如果是移动端在mobile的判断处窗口就close掉了）
		//如果使用的是pc端首页，此处应改为pc端首页的cmd
		try {
			if (navigator.userAgent.indexOf("Lark") > -1) {//
				try {
					window.location = './w?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.workbench_mobile_h5_home_page#/approve';
				} catch (e) {
				}
			}
		} catch (e) {
			console.log(e)
		}
		// 普通窗口
		try {
			if (window == parent) {
				try {
					if (window.settingParam) {
						window.location = './w?sid=' + settingParam.sessionId + '&cmd=com.actionsoft.apps.workbench_main_page';
						return;
					} else {
						window.location = './w?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.workbench_main_page';
						return;
					}
				} catch (e) {
					window.close();
				}
			}
		} catch (e) {
			console.log(e)
		}
		//  由iframe发起的的流程   工作台  新建流程页面
		try {
			if (parent.workbenchCreateProcess != undefined) {
				parent.location.reload();
				return;
			}
		} catch (e) {
			console.log(e)
		}
		// 京东方的项目使用，解决流程办理的时候，跨域的问题，如果有其他项目需要处理在这里自行开发
		// 场景：在三方系统中，使用平台API的机制打开表单，AWS的表单在另一个域中
		try {
			var nowDomain = document.domain;
			if (document.domain.indexOf("boe.com.cn") != -1) {
				document.domain = "boe.com.cn";
			}
			if (top.opener != null) {
				top.opener.location.reload();
			}
			document.domain = nowDomain;
		} catch (e) {
			console.log(e)
		}
		//vue表单版本无任何关闭调用时，loading取消，按钮置灰
		try{
			formApi.context.processApi.dialog.close.value = false
			formApi.context.processApi.data.showLoading.value = false
			formApi.context.processApi.button.disabled.value = true
		}catch(e){
		}
		try{
			//最后尝试调用（飞书融合审批改浏览器打开时）
			window.close();
		}catch(e){
		}
	},
	/**
	 * 用于刷新父页面或者另一个容器中数据列表的方法 常用于打开表单进行操作，刷新工作箱或者DW中刷新grid列表等操作 开发者可根据具体场景在该函数中进行实现，每种实现增加try{}catch(){}处理，防止影响其他模块
	 *
	 */
	refreshParentList: function (type, processInstId, taskInstId, isCreate) {
		// 该段代码中不在提供刷新工作台工做箱的代码，仅保留DW中刷新列表的内容。modify by zhanghf 2017.06.19
		// 数据窗口刷新数据
		try {
			// 如果是webview
			if (window.awsWebview && window.awsWebview.isMobileAWSApp()) {
				try {
					//vue版本
					awsWebview.executeJsInPreviousWebview("DWApi.data.refreshData()");
				} catch (e) {
				}
				awsWebview.executeJsInPreviousWebview("DWMobile.dataModel.refreshData()");
				awsWebview.backRefresh();
			}
			// 如果是单记录布局
			var frame = parent;
			if (frame.isSingleRecord == null) {
				frame = window.isSingleRecord == null ? opener : window;
			}
			if (frame.isSingleRecord) {
				if (isCreate == "true" || isCreate == true) {
					frame.gotoRecordPage(1, false);
				}
			} else {
				// 刷新DW的数据列表
				if (frame.$grid != null) {
					if (type == "onload") {
						frame.$grid.awsGrid("refresh");
					} else {
						frame.$grid.awsGrid("refreshDataAndView");
					}
				}
				if (frame.DWdataList) {
					if (type == "onload") {
						frame.$(window).trigger("resize");
					} else {
						var DM = frame.DWPC ? frame.DWPC.dataModel : frame.DWMobile.dataModel;
						if (DM) {
							DM.refreshData();
						}
					}
				}
			}
		} catch (e) {
			console.log(e)
		}
		try {
			if (window.opener != undefined) {
				if (window.opener.WorkbenchContentEvent != undefined) {
					window.opener.WorkbenchContentEvent.contentEvent.refreshTask();
				}
			}
		} catch (e) {
			console.log(e)
		}
		// 其余方法在以下进行处理，注意使用try catch，防止影响其他功能
		// add by zhangming used in teamwork
		// 如果存在window.opener，并且打开页面中存在refreshProcessList方法，执行refreshProcessList方法
		try {
			if (window.opener != undefined) {
				if (window.opener.refreshProcessList != undefined) {
					window.opener.refreshProcessList();
				}
			}
		} catch (e) {
			console.log(e)
		}
		try {
			if (window.opener != undefined) {
				window.opener.newWorkListPageClose();
			}
		} catch (e) {
			console.log(e)
		}
		// 其余方法在以下进行处理，注意使用try catch，防止影响其他功能
		try {
		} catch (e) {
			console.log(e)
		}
	},
	/**
	 * 表单保存后的回调事件 表单保存后会执行该方法，开发者可根据实际需求处理 开发者可根据具体场景在该函数中进行实现，每种实现增加try{}catch(){}处理，防止影响其他模块
	 *
	 * @param {Object}
	 *            processInstId 流程实例ID
	 * @param {Object}
	 *            taskInstId 任务实例ID
	 * @param {Object}
	 *            formData 保存后的表单数据，一个Json结构
	 * @param {Object}
	 *            isCreate 是否是新增状态，true：新增，false：编辑
	 */
	formSaveAfterEvent: function (processInstId, taskInstId, formData, isCreate) {
		// 注意使用try catch，防止影响其他功能
		try {
			if (isCreate == "true") {
				var id = 'AWS_DataWindow_Tab_newMessage' + processInstId;
				var frame = parent;
				if (frame.isSingleRecord != null) {
					// 单机录布局时不执行
					if (frame.isSingleRecord == false) {
						var title = frame.formatTitle(processInstId, taskInstId, formData);
						var goSet = true;
						var pnt = frame.navtab;
						if (pnt != null) {
							// tab时
							var tab = pnt.getCurrentTab();
							if (tab.attr("index") != "firstmainid") {
								// 重新初始化当前tab
								title = unHtmlStr(title);
								pnt.setTitle(tab.attr("index"), title);// 设置title
								for (var i = 0; i < pnt.memory.length; i++) { // 更换缓存
									if (pnt.memory[i] == tab.attr("index")) {
										pnt.memory[i] = id;
									}
								}
								var f = parent.$("#" + tab.attr("index").replace("_Tab_", "_TabIframe_")); // 更换frameId
								f.attr("index", id);
								f.attr("id", id);
								tab.attr("index", id);// 更换tabId
								pnt.bindClick({ // 绑定
									index: id,
									title: title
								});
								var close = tab.find(".awsui-tabs-icon.close");
								close.off("click.tabclose").on("click.tabclose", function (event) {// 绑定关闭
									var b = pnt.onCloseTab(close.parent());
									if (b !== false) {
										pnt.closeTab(id);
									}
									// 阻止事件冒泡
									event.stopPropagation();
								});
								goSet = false;
							}
						}
						// 侧边栏时
						if (goSet) {
							var side = parent.$("#side_dw_m_page:visible");
							if (side.length > 0) {
								side.find(".aws-form-side-title").text(title);
								goSet = false;
							}
						}
						// dialog
						if (goSet) {
							var frmDialog = parent.FrmDialog;
							parent.$("#" + frmDialog.win().frameElement.id).parent().parent().find(".dlg-title").text(title);
						}
						if (frame.dwType != null && frame.tree != null) {
							delete frame.tree.setting.dataModel.data;
							frame.tree.refresh(frame.tree.setting.dataModel);// 刷新dw树结构
						}
					}
				} else {
					// 新窗口
					if (opener.isSingleRecord != true && opener.isSingleRecord != null) {
						var title = opener.formatTitle(processInstId, taskInstId, formData);
						document.title = title;
					}
					if (opener.treeSetting != null && opener.tree != null) {
						delete opener.tree.setting.dataModel.data;
						opener.tree.refresh(opener.tree.setting.dataModel);// 刷新dw树结构
					}
				}
			} else {
				var frame = parent;
				if (frame.dwType != null && frame.tree != null) {
					delete frame.tree.setting.dataModel.data;
					frame.tree.refresh(frame.tree.setting.dataModel);// 刷新dw树结构
				} else if (opener.treeSetting != null && opener.tree != null) {
					delete opener.tree.setting.dataModel.data;
					opener.tree.refresh(opener.tree.setting.dataModel);// 刷新dw树结构
				}
			}
		} catch (e) {
			console.log(e)
		}
		//数据窗口（Vue）
		try {
			var frame = parent;
			if (frame.DWApi == null) { //判断是否是frame打开
				if (opener != null && (opener.DWApi != null)) {
					frame = opener;
				}
			}
			frame.DWApi.data.refreshData(undefined, true);
			frame.DWApi.behavior.refreshTitleByData(formData, window.DW_IFRAME_NAME, {
				taskInstId: window.$ != null ? $("#taskInstId").val() : formApi.context.processApi.pageContext.processContext.taskInstId,
				processInstId: window.$ != null ? $("#processInstId").val() : formApi.context.processApi.pageContext.processContext.processInstId
			});
			if (frame.DWApi.tree && frame.DWApi.tree.refresh) {
				frame.DWApi.tree.refresh();
			}
		} catch (e) {
			console.log(e)
		}
		//！！暂时调用一下刷新机制
		AWSFormMainAPI.refreshParentList();
	},
	/**
	 * 打开子表的一条记录，该API运行环境需要在表单的环境中使用
	 *
	 * @param {Object}
	 *            formItemDefId 表单项定义ID（子表）
	 * @param {Object}
	 *            boId 子表记录ID
	 * @param {Object}
	 *            openMode 打开方式，dialog为对话框打开，side为侧边栏打开
	 * @param {Object}
	 *            dlgWidth 对话框宽度，支持数字或者百分数，dialog方式时，该参数必须
	 * @param {Object}
	 *            dlgHeight 对话框高度，支持数字或者百分数，dialog方式时，该参数必须
	 */
	openRowData: function (formItemDefId, boId, openMode, dlgWidth, dlgHeight) {
		if (openMode == "dialog") {
			if (dlgWidth == undefined) {
				dlgWidth = "90%";
			}
			if (dlgHeight == undefined) {
				dlgHeight = "90%";
			}
		}
		if (openMode == "side") {
			if (dlgWidth == undefined) {
				dlgWidth = "60%";
			}
			if (dlgHeight == undefined) {
				dlgHeight = false;
			}
		}
		AWSCommonGrid.openRowData(formItemDefId, boId, dlgWidth, dlgHeight, openMode, "", false, "");
		return false;
	}
};

function check() {
	var xhr = new XMLHttpRequest();
	xhr.open('POST', './jd', true);
	// POST请求需要设置此参数
	xhr.setRequestHeader('Content-type', 'application/x-www-form-urlencoded')
	// var aws_user_sid = "";
	// try {
	// 	if (window.settingParam) {
	// 		aws_user_sid = settingParam.sessionId;
	// 	} else {
	// 		aws_user_sid = aws_user_session_id;
	// 	}
	// } catch (e) {
	// }
	console.log("@@@@@@@@@@@@@@@@@@");
	// if (dontUnLoad) {
	// 	return true;
	// }
	//表单已经保存过，则不需要检查是否删除无数据实例了
	if (settingParam.isCreate == false) {
		return;
	}
	var taskInstId = settingParam.taskInstId;
	var processInstId = settingParam.processInstId;
	var processDefId = settingParam.processDefId;
	var userTaskDefId = settingParam.userTaskDefId;
	var isParallelTask = settingParam.isParallelTask;
	var parentProcessInstId = settingParam.parentProcessInstId;
	var parentTaskInstId = settingParam.parentTaskInstId;
	// 此处处理清理数据的工作
	// 包括新建的没有业务数据的流程实例，清理BO附件表中的临时数据
	var data = new FormData();
	data.append('cmd', 'CLIENT_BPM_WORKLIST_TASK_NOBO_REMOVE');
	data.append('sid', settingParam.sessionId);
	data.append('processInstId', processInstId);
	data.append('taskInstId', taskInstId);
	data.append('processDefId', processDefId);
	data.append('userTaskDefId', userTaskDefId);
	data.append('isParallelTask', isParallelTask);
	data.append('parentProcessInstId', parentProcessInstId);
	data.append('parentTaskInstId', parentTaskInstId);
	var a = navigator.sendBeacon("./jd", data);
	debugger
	console.log(a);
	// // 第二种方式，80版本未通过
	// fetch('./jd', {
	// 	method: 'POST',
	// 	body: data,
	// 	keepalive: true
	// });
	var bodyStr = "cmd=CLIENT_BPM_WORKLIST_TASK_NOBO_REMOVE";
	bodyStr += "&sid=" + settingParam.sessionId;
	bodyStr += "&processInstId=" + settingParam.processInstId;
	bodyStr += "&taskInstId=" + settingParam.taskInstId;
	bodyStr += "&processDefId=" + settingParam.processDefId;
	bodyStr += "&userTaskDefId=" + settingParam.userTaskDefId;
	bodyStr += "&isParallelTask=" + settingParam.isParallelTask;
	bodyStr += "&parentProcessInstId=" + settingParam.parentProcessInstId;
	bodyStr += "&parentTaskInstId=" + settingParam.parentTaskInstId;
	// xhr.send(bodyStr);
	// xhr.onreadystatechange = function (e) {
	// 	console.log(1)
	// 	if (xhr.readyState == 4 && xhr.status == 200) {
	// 		console.log(2)
	// 		console.log(111,xhr.responseText);
	// 		let r = JSON.parse(xhr.responseText);
	// 		if (r.result == "ok") {
	//
	// 		}
	// 	}
	// };
}

// check();
// window.addEventListener('unload', function(event) {
// check();
// });
function unHtmlStr(str, reg) {
	return str ? str.replace(reg
		|| /[&<">'](?:(amp|lt|quot|gt|#39|nbsp|#\d+);)?/g,
		function (a, b) {
			if (b) {
				return a;
			} else {
				return {
					'<': '&lt;',
					'&': '&amp;',
					'"': '&quot;',
					'>': '&gt;',
					"'": '&#39;'
				}[a]
			}
		}) : '';
}