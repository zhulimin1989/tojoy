/*!
 * =====================================================
 * AWS表单公共运行库文件
 * v1.0 (http://www.actionsoft.com.cn)
 * 发布后文件名：client.bpm.form.page.common.js
 * =====================================================
 */
//在该js文件一加载的时候，就注册这个事件，防止表单未加载完，不生效，但不一定好用，有很大随机性
$(window).unload(function () {
	AWSFormMainUtil.onUnloadEvent();
});
var inFrame = self.frameElement && self.frameElement.tagName == "IFRAME";
if (!inFrame) {
	var NeedToConfirm = true;
	var ConfirmText = 如果离开本页面所做的更改将会丢失;
	// 浏览器标签页关闭的时候，提示，依赖于浏览器的原生界面，暂不开放
	// window.onbeforeunload = function () {
	// 	if (NeedToConfirm) {
	// 		var modifyState = AWSFormUtil.checkModifyState();
	// 		if (modifyState) {
	// 			return ConfirmText;
	// 		}
	// 	}
	// };
}
// 引入事件js文件
document.write('<script type="text/javascript" src="../commons/js/api/processFormAPI.js?v=' + aws_js_version + '"><\/script>');//版本号再awsui.js中定义
if (window.navigator.userAgent.indexOf('DingTalk') > -1) {
	if (window.navigator.userAgent.indexOf('NebulaSDK') > -1) {
		//钉钉小程序：UCBS/2.13.2.100_191118145047 ChannelId(154) NebulaSDK/1.8.100112 Nebula AliApp(DingTalk/5.0.15) com.alibaba.android.rimet/12953641 Channel/700219 language/zh-CN
		document.write('<script src="https://appx/web-view.min.js"' + '>' + '<' + '/' + 'script>');
	} else {
		//钉钉微应用：AliApp(DingTalk/5.0.15) com.alibaba.android.rimet/12953641 Channel/700219 language/zh-CN UT4Aplus/0.2.25
		document.write('<script src="https://g.alicdn.com/dingding/dingtalk-jsapi/2.7.13/dingtalk.open.js"><\/script>');
	}
}
//飞书
if (navigator.userAgent.indexOf("Lark") > -1) {
	document.write('<script type="text/javascript" src="https://s0.pstatp.com/ee/lark/js_sdk/h5-js-sdk-1.4.5.js"><\/script>');
	$(function () {
		try {
			//隐藏右上角按钮
			window.h5sdk.ready(function () {
				window.h5sdk.biz.navigation.setRight({
					show: false
				});
			})
		} catch (e) {
		}
	})
}
//华为云welink
if (navigator.userAgent.indexOf("HuaWei") > -1 || navigator.userAgent.indexOf("welink") > -1) {
	document.write('<script type="text/javascript" src="https://open-doc.welink.huaweicloud.com/docs/jsapi/2.0.4/hwh5-cloudonline.js"><\/script>');
}
document.write('<script type="text/javascript" src="../apps/_bpm.portal/js/client.bpm.form.page.comment.util.js?v=' + aws_js_version + '"></script>');//版本号再awsui.js中定义
var mobile_orientation = 0;
var scrollTop = 0;
var dontUnLoad = false;
var gridOldValue = {};
var currentHistory;
// 页面初始化
$(function () {
	if (window.isYijingWechat) {
		var userName = $(".form-head-icon-zone.name").html();
		userName = replaceWWOpenData(userName);
		$(".form-head-icon-zone.name").html(userName);
		var userinfo = $(".form-head-icon-zone.info").html();
		userinfo = replaceWWOpenData(userinfo);
		$(".form-head-icon-zone.info").html(userinfo);
		var toolbarText = $("#FormReturnZone .toolbarText").html();
		toolbarText = replaceWWOpenData(toolbarText);
		$("#FormReturnZone .toolbarText").html(toolbarText);
		bindAllWWOpenData();
	}
	AWSFormMainUtil.initSystemDateFormate();
	disableAll();
	if (window.initFormUI) {// 防止模拟运行时发生错误
		initFormUI();// 调用初始化UI
	}
	AWSFormUI.initUI();// 表单界面的一些操作
	AWSFormUI.hideFieldLabel();//处理隐藏UI的label
	if (window.dynamicRule) {
		dynamicRule.formAfterLoadExecuteRuleEvent();
	}
	// 执行自定义的表单加载后事件
	if (window.formOnload && typeof (window.formOnload) == "function") {
		try {
			formOnload();
		} catch (e) {
		}
	}
	AWSFormUI.initMobileUI();// 手机界面的UI控制
	AWSFormEvent.initEvent();// 初始化需要处理的事件
	window.focus();
	var html2pdf = $('#html2pdf').val() === "true";
	if (html2pdf === true) {
		handelHtmlUI(true);
	} else {
		setTimeout(function () {
			handelHtmlUI(false);
		}, 100);
	}
	// 流程密级事件注册
	if ($("#securityLayer").length > 0) {
		if ($("#securityLayer").is(":visible")) {
			var securityLayer = $("#securityLayer").val();
			AWSFormMainUtil.setSecurity(securityLayer);
		}
	}
	if ($.browser.isIE) {
		try {
			var topScrollKey = $("#boId").val() + "~" + $("#formDefId").val() + "~" + $("#taskInstId").val() + "~" + $("#processInstId").val();
			var scrollFlagFrame = window.opener ? window.opener : parent;
			var af = scrollFlagFrame.AWS_FORM_scrollTop;
			if (af == null) {
				af = scrollFlagFrame.AWS_FORM_scrollTop = {topScrollKey: 0};
			}
			if (af[topScrollKey]) {
				setTimeout(function () {
					$(window).scrollTop(af[topScrollKey]);
				}, 100)
			}
			$(window).off("scroll").on("scroll", function () {
				af[topScrollKey] = $(this).scrollTop();
			});
		} catch (e) {
		}
	}
	try {
		if (!window.highSecurityAllDataList) {
			awsui.ajax.request({
				url: './jd',
				type: 'POST',
				dataType: "json",
				data: {
					sid: $("#sid").val(),
					cmd: "CLIENT_BPM_FORM_GET_SECURITY_LEVEL_DATA",
				},
				success: function (r) {
					window.highSecurityAllDataList = r.data.secList;
				},
				error: function () {
				}
			});
		}
	} catch (e) {
	}
	//重新赋值oldformData，确保此时未手动修改过数据
	$("#oldFormData").val(JSON.stringify(AWSForm.getFormData()));
});
var AWSFormMainUI = {
	showMultiFormZone: function () {
		if ($("#multiFormZone").length > 0) {
			var html = $("#multiFormZone").html();
		}
	},
	disableButton: function () {
		$(".dlg-close").hide();
		disableAll("dialog_toolbar_action");
	},
	enableButton: function () {
		$(".dlg-close").show();
		enableAll("dialog_toolbar_action");
	}
};
var AWSFormMainUtil = {
	initSystemDateFormate: function () {
		var systemDateIds = ["CREATEDATE", "UPDATEDATE"];
		for (var s = 0; s < systemDateIds.length; s++) {
			var id = systemDateIds[s];
			var dateObj = $("#" + id + "_Readonly");
			if (dateObj.length > 0 && dateObj.parent().length > 0) {
				var dateFormate = dateObj.parent().attr("date-formate");
				var val = dateObj.parent().find("#" + id).val();
				if (dateFormate) {
					if (dateFormate == "yyyy-MM-dd") {
						val = val.substring(0, val.indexOf(" "));
					} else if (dateFormate == "yyyy-MM-dd HH") {
						val = val.substring(0, val.indexOf(":"));
					} else if (dateFormate == "yyyy-MM-dd HH:mm") {
						val = val.substring(0, val.lastIndexOf(":"));
					}
				}
				dateObj.html(val);
			}
		}
	},
	initHistoryData: function (obj, refresh) {
		currentHistory = obj;
		var start = obj.attr("start");
		if (refresh) {
			start = 0;
		} else {
			if (start == undefined) {
				start = 0;
			}
		}
		var limit = 30;
		limit = obj.attr('limit');
		obj.attr('start', parseInt(start + '') + parseInt(limit));
		var lastTime = "";
		var indx = 0;
		if (start == 0) {
			var ll = $("<div class=\"awsui-code-demo loading\" style='text-align: center;'><img width='50' height='50' src='../commons/img/waiting.gif'></div>");
			currentHistory.html(ll);
		} else {
			var img = $("<img width='20' height='20' src='../commons/img/waiting.gif'>");
			if (currentHistory.find('.historyLoadMore .historyBtn').length > 0) {
				currentHistory.find('.historyLoadMore').html(img);
			}
			lastTime = currentHistory.find(".headTime .time_val:last").html();
			var oo = currentHistory.find("aside:last .t_content[indx]:last");
			if (oo.length > 0) {
				indx = $(oo).attr("indx");
			}
		}
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			data: {
				cmd: "CLIENT_BPM_FORM_MAIN_PAGE_GET_HISTORYVALUE",
				sid: $("#sid").val(),
				processInstId: $("#processInstId").val(),
				taskInstId: $("#taskInstId").val(),
				formId: $("#formDefId").val(),
				boId: $("#boId").val(),
				lastTime: lastTime,
				userTaskDefId: $("#userTaskDefId").val(),
				processDefId: $("#processDefId").val(),
				indx: indx,
				size: limit,
				start: start,
				isMobile: $("#isMobile").val()
			},
			alert: false,
			success: function (r) {
				var html = r.data.content;
				currentHistory.attr('start', r.data.newStart);
				if (start == 0 && html == '') {
					var noContent = "<div class=\"content no_content\" style='text-align: center'>" +
						"<span class=\"icon\" message-type=\"no_content\" style=\"height: 100px; line-height: 100px;\"><img src=\"../commons/js/jquery/themes/default/ui/images/messagePage/no_content.png\" alt=\"\" style=\"height: 100px; width: 100px;\"></span>\n" +
						" <div class=\"title\" style=\"width:100%;padding-left:0px;\" id=\"titleDIV\">暂无修改历史</div>" +
						" </div>";
					currentHistory.html($(noContent));
					currentHistory.css("height", 'auto');
				} else {
					var others = r.data.others;
					if (others.length > 0) {
						currentHistory.find("section:last tr.t_content:last").after(r.data.others);
					}
					if (start == 0) {
						html += "<div class='historyLoadMore' ><span class='historyBtn' onclick='AWSFormMainUtil.initHistoryData($($(this).parent().parent()),false);'>加载更多</span></div>";
						currentHistory.html($(html));
					} else {
						currentHistory.find('.awsui-code-demo.loading').remove();
						currentHistory.find("section:last").append($(html));
					}
					if (html == '' && others == '') {
						var over = $("<span class='historyover'>已显示全部</span>");
						currentHistory.find(".historyLoadMore").html(over);
					} else {
						var more = $("<span class='historyBtn' onclick='AWSFormMainUtil.initHistoryData($($(this).parent().parent()),false);'>加载更多</span>");
						if (start == 0 && r.data.newStart == 1 && limit > 1) {
							more = $("<span class='historyBtn' onclick='AWSFormMainUtil.historyChangeText(this);'>加载更多</span>");
						}
						currentHistory.find('.historyLoadMore').html(more);
					}
				}
			}
		});
	},
	historyChangeText: function (obj) {
		var parent = $(obj).parent();
		parent.append($("<span class='historyover'>已显示全部</span>"));
		$(obj).remove();
	},
	initButtonAction: function () {
		enableAll();
		var isMobile = $("#isMobile").val();
		var clickEvent = "click";
		if (isMobile == 'true' && !($.browser.isIPhone && top.location.href != location.href)) {
			clickEvent = "tap";
		}
		if ($("#transcationButtonVisible").val() == "true") {
			// 办理
			if (isMobile == "true") {
				if ($("#BTN_TRANSACT").length > 0) {
					$("#BTN_TRANSACT").off(clickEvent).on(clickEvent, function (e) {
						if ($("#transactSingleTap").val() == 'true' && $("#mobileCommentOpenDialog").val() == '2' && $("#ActionsoftCommentZone").attr('msgStatus') && $("#ActionsoftCommentZone").attr('msgStatus') != 'hidden'
						) {
							//校验表单
							var flag1 = AWSForm.validateFormBeforeSave(true);
							var flag2 = !UIValidate.alertInfo();
							if (flag1 && flag2) {
								FormToolBarAction.BTN_COMMENT_OP($(e.target));
							}
						} else {
							FormToolBarAction.BTN_TRANSACT();
						}
						e.stopPropagation();
					});
				}
			} else {
				$("#BTN_TRANSACT").off("click").on("click", function (e) {
					if ($("#BTN_TRANSACT").hasClass("commentPositionTop")) {
						if ($("#cmt_msg_tr").css("display") == 'none' && $("#commentFilesBtn_tr").css("display") == 'none') {
							FormToolBarAction.BTN_TRANSACT();
						} else {
							FormToolBarAction.btn = "BTN_TRANSACT";
							if ($("#ActionsoftFormToolbarCommentZone").attr("isoldcomments") == 'true') {
								FormToolBarAction.BTN_TRANSACT();
							} else {
								//校验表单
								var flag1 = AWSForm.validateFormBeforeSave(true);
								var flag2 = !UIValidate.alertInfo(null, {isTransact: true});
								enableAll();
								if (flag1 && flag2) {
									//审批意见
									if ($("#dialog-comment").parents().hasClass("awsui-popbox")) {
										$("#dialog-comment").appendTo("body");
									}
									$("#dialog-comment").dialog({
										height: 330,
										buttons: [
											{
												text: 下一步, cls: "blue", handler: function () {
													$("#msg").val($("#cmt_msg").val());
													if (checkCommentInfo() == false) {
														enableAll();
														return false;
													}
													$("#dialog-comment").dialog("close");
													FormToolBarAction.BTN_TRANSACT();
												}
											}
										]
									});
								}
							}
						}
					} else {
						FormToolBarAction.BTN_TRANSACT();
					}
					if ($("#BTN_Default_Close").attr('onclick') == undefined) {
						$("#BTN_Default_Close").attr("onclick", "$('#dialog_toolbar_action').dialog('close');return false;");
						$("#BTN_Default_Close").off("click").on("click", function (e) {
							e.stopPropagation();
						});
					}
				});
			}
		} else {
			$("#BTN_TRANSACT").hide();
		}
		if ($("#saveButtonVisible").val() == "true") {
			// 保存
			if (isMobile == "true" || isMobile == true) {
				if ($("#BTN_SAVE").length > 0) {
					$("#BTN_SAVE").off(clickEvent).on(clickEvent, function (e) {
						FormToolBarAction.BTN_SAVE();
						clickFn(e);
					});
				}
			} else {
				$("#BTN_SAVE").off("click").on("click", function () {
					FormToolBarAction.BTN_SAVE();
					return false;
				});
			}
		} else {
			$("#BTN_SAVE").hide();
		}
		// 作废
		$("#BTN_DEL_TASK").off(clickEvent).on(clickEvent, function () {
			FormToolBarAction.BTN_DEL_TASK();
		});
		var eventName = "click";
		var clickFn = function (e) {
		};
		if (isMobile == "true" || isMobile == true) {
			eventName = "tap";
			clickFn = function (e) {
				$("#bottomPopover").css("display", "none");
				$.mask("close");
				e.stopPropagation();
			};
			$("#bottomPopover").find("span[event^='FormToolBarAction.extendButtonClick']").each(function () {
				var tap = $(this).attr("event");
				$(this).off(eventName).on(eventName, function (e) {
					tap = tap.replace("return false;");
					eval(tap);
					e.stopPropagation();
					setTimeout(function () {
						$("#bottomPopover").css("display", "none");
						$.mask("close");
					}, 200);
					return false;
				});
			});
			$("#saveButtons").find("button[event^='FormToolBarAction.extendButtonClick']").each(function () {
				var tap = $(this).attr("event");
				$(this).off(eventName).on(eventName, function (e) {
					$("#bottomPopover").css("display", "none");
					$.mask("close");
					tap = tap.replace("return false;");
					eval(tap);
					e.stopPropagation();
				});
			});
			var isMove = false;
			// 按钮区域很多的时候，需要监听滑动事件来处理左右滑动的问题
			$("#saveButtons").off("touchstart").on("touchstart", function (e) {
				isMove = false;
				e.stopPropagation();
			});
			$("#saveButtons").off("touchmove").on("touchmove", function (e) {
				isMove = true;
				e.stopPropagation();
			});
			$("#saveButtons").off("touchend").on("touchend", function (e) {
				if (isMove) {// 如果滑动过，设置变量为false
					isMove = false;
				} else {
					// 没有移动过，需要监听模拟一下点击事件
					var obj = $(e.target);
					if (obj.is("button")) {
						var name = obj.attr("name");
						if (name == "BTN_COMMENTOPTION") {
							obj.trigger("tab");
							var value = obj.attr("value");
							var id = obj.attr("id").replace("BTN_", "");
							$("#" + id).prop("checked", true);
							if ($("#transactSingleTap").val() == 'true' && $("#mobileCommentOpenDialog").val() == '2' && $("#ActionsoftCommentZone").attr('msgStatus') && $("#ActionsoftCommentZone").attr('msgStatus') != 'hidden'
							) {
								//校验表单
								var flag1 = AWSForm.validateFormBeforeSave(true);
								var flag2 = !UIValidate.alertInfo();
								if (flag1 && flag2) {
									FormToolBarAction.BTN_COMMENT_OP(obj);
									commentChangeEvent($("#" + id));
								}
							} else {
								FormToolBarAction.BTN_TRANSACT();
								commentChangeEvent($("#" + id));
							}
						} else {
							if (name.length == 36) {
								var event = obj.attr("event");
								event = event.replace("return false;");
								eval(event);
							} else {
								if(name == "BTN_TRANSACT") {
									if ($("#transactSingleTap").val() == 'true' && $("#mobileCommentOpenDialog").val() == '2' && $("#ActionsoftCommentZone").attr('msgStatus') && $("#ActionsoftCommentZone").attr('msgStatus') != 'hidden') {
										//校验表单
										var flag1 = AWSForm.validateFormBeforeSave(true);
										var flag2 = !UIValidate.alertInfo();
										if (flag1 && flag2) {
											FormToolBarAction.BTN_COMMENT_OP(obj);
										}
									}else{
										FormToolBarAction.BTN_TRANSACT();
									}
								}else {
									var event = "FormToolBarAction." + name + "()";
									eval(event);
								}
							}
							e.stopPropagation();
							return false; //防止冒泡
						}
					}
				}
			});

			//审查助手
			// 帮助说明：PAL管理要素审批助手或者BPM流程说明
			$("#processDoc").off("click").on("click", function () {
				AWSFormEvent.openProcessDocMobile();
			});
		}
		$("#BTN_CHECKOUT").off(eventName).on(eventName, function (e) {
			clickFn(e);
			FormToolBarAction.BTN_CHECKOUT();
		});
		$("#BTN_CLOSE_EDITPERMISSIONS").off(eventName).on(eventName, function (e) {
			clickFn(e);
			FormToolBarAction.BTN_CLOSE_EDITPERMISSIONS();
		});
		// 接收办理
		$("#BTN_RECEIVE_TRANSACT").off(eventName).on(eventName, function (e) {
			clickFn(e);
			disableAll();
			FormToolBarAction.BTN_RECEIVE_TRANSACT();
		});
		// 认领
		$("#BTN_CLAIMTASK").off(eventName).on(eventName, function (e) {
			clickFn(e);
			disableAll();
			FormToolBarAction.BTN_CLAIMTASK();
		});
		// 交回认领
		$("#BTN_UNCLAIMTASK").off(eventName).on(eventName, function (e) {
			clickFn(e);
			disableAll();
			FormToolBarAction.BTN_UNCLAIMTASK();
		});
		// 沟通
		$("#BTN_ADHOC_TASK").off(eventName).on(eventName, function (e) {
			clickFn(e);
			FormToolBarAction.BTN_ADHOC_TASK();
		});
		// 实例控制
		$("#BTN_NODE_COUNTERSIGN_TASK").off(eventName).on(eventName, function (e) {
			clickFn(e);
			FormToolBarAction.BTN_NODE_COUNTERSIGN_TASK();
		});
		// 沟通收回
		$("#BTN_ADHOC_TAKEBACK").off(eventName).on(eventName, function (e) {
			clickFn(e);
			disableAll();
			FormToolBarAction.BTN_ADHOC_TAKEBACK();
		});
		// 完毕
		$("#BTN_ADHOC_TASK_OK").off(eventName).on(eventName, function (e) {
			clickFn(e);
			disableAll();
			FormToolBarAction.BTN_ADHOC_TASK_OK();
		});
		// 收回
		$("#BTN_UNDO").off(eventName).on(eventName, function (e) {
			clickFn(e);
			FormToolBarAction.BTN_UNDO();
		});
		// 撤销
		$("#BTN_REVOCATION").off(eventName).on(eventName, function (e) {
			clickFn(e);
			FormToolBarAction.BTN_REVOCATION();
		});
		// 打印
		$("#BTN_PRINT").off(eventName).on(eventName, function (e) {
			clickFn(e);
			FormToolBarAction.BTN_PRINT();
		});
		// 传阅表单
		$("#BTN_CIRCULATED").off(eventName).on(eventName, function (e) {
			clickFn(e);
			FormToolBarAction.BTN_CIRCULATED();
		});
		//补签
		$("#BTN_JOIN_USER").off(eventName).on(eventName, function (e) {
			clickFn(e);
			FormToolBarAction.BTN_JOIN_USER();
		});
		// 表单导出PDF
		$("#BTN_EXPORT_PDF_MAIN").off(eventName).on(eventName, function (e) {
			clickFn(e);
			var nowFormId = $("#BTN_EXPORT_PDF_MAIN").attr("formid");
			FormToolBarAction.BTN_EXPORT_PDF_MAIN(nowFormId);
		});
		// 委托
		$("#BTN_DELEGATE_TASK").off(eventName).on(eventName, function (e) {
			clickFn(e);
			FormToolBarAction.BTN_DELEGATE_TASK();
		});
		// 特事特办
		$("#BTN_TRANSACTION_URGE").off(eventName).on(eventName, function (e) {
			clickFn(e);
			FormToolBarAction.BTN_TRANSACTION_URGE();
		});
		//模板复制
		$("#BTN_COPY_FORM").off(eventName).on(eventName, function (e) {
			clickFn(e);
			FormToolBarAction.BTN_COPY_FORM();
		});
		// 流程密级事件注册
		// if ($("#securityOptionZone").length > 0) {
		// 	$("input[name='securityLayer']").check("enable");
		// 	$("input[name='securityLayer']").on("ifChecked", function (e) {
		// 		if ($(this).prop("checked")) {
		// 			var securityLayer = $(this).val();
		// 			AWSFormMainUtil.setSecurity(securityLayer);
		// 			return false;
		// 		}
		// 	});
		// }
	},
	initCommentLibData: function (key) {
		if (window.isCommentsLibAval && !window.isMobile) {
			$(".commentLibOp").show();
			window.initCommentsData(key);
		}
	},
	// 审核菜单在工具栏点击事件
	commentBtnEvent: function (commentName) {
		var originRequired = $("#cmt_msg").parent().hasClass("required");
		$("#cmt_msg").data("originRequired",originRequired);
		var commentName = 'click';
		$(".COMMENTBTN").off(commentName).on(commentName, function (e) {
			var target = $(this);
			commentMsgRequiredToolbar(target);
			var text = target.attr("actionName");
			$("#commentOption").customSelect(text);
			$("#commentOption").trigger("change");
			//旧版本的审核意见
			if ($("#ActionsoftFormToolbarCommentZone").attr("isOldComments") == 'true') {
				FormToolBarAction.BTN_TRANSACT();
			} else {
				if ($("#openState").val() == "11") {
					FormToolBarAction.BTN_ADHOC_TASK_OK();
				} else {
					if ($("#cmt_msg_tr").css("display") == 'none' && $("#commentFilesBtn_tr").css("display") == 'none') {
						FormToolBarAction.BTN_TRANSACT();
					} else {
						FormToolBarAction.btn = "BTN_TRANSACT";
						//校验表单
						var flag1 = AWSForm.validateFormBeforeSave(true);
						var flag2 = !UIValidate.alertInfo(null, {isTransact: true});
						enableAll();
						if (flag1 && flag2) {
							AWSFormMainUtil.initCommentLibData(text);
							if (commentPosition == 2) { //工具栏模式
								//审批意见
								if ($("#dialog-comment").parents().hasClass("awsui-popbox")) {
									$("#dialog-comment").appendTo("body");
								}
								$("#dialog-comment").dialog({
									height: 330,
									buttons: [
										{
											text: 下一步, cls: "blue", handler: function () {
												$("#msg").val($("#cmt_msg").val());
												if (checkCommentInfo() == false) {
													enableAll();
													return false;
												}
												$("#dialog-comment").dialog("close");
												FormToolBarAction.BTN_TRANSACT();
											}
										}
									]
								});
							} else if (commentPosition == 3) { //工具栏和办理窗口
								FormToolBarAction.BTN_TRANSACT();
							}
						}
					}
				}
			}
		});
	},
	// 意见留言按钮点击事件
	initCommentMsgClickEvent: function () {
		$("#commentMsg").off("click").on("click", function (e) {
			var target = $(this);
			$("#popbox1").appendTo("body");
			$("#popbox1").popbox({
				target: target,
				width: 500,
				height: 300
			});
			$("#popbox1").css("z-index", "110");
			$("#msgCountsTips").text($("#cmt_msg").val().length);
			$("#cmt_msg").focus();
		});
		// 确定
		$("#cmsg_ok").off("click").on("click", function (e) {
			$("#msg").val($("#cmt_msg").val());
			$("#popbox1").popbox("close");
			e.stopPropagation();
		});
		// 取消
		$("#cmsg_cancle").off("click").on("click", function (e) {
			$("#cmt_msg").val("");
			$("#popbox1").popbox("close");
			e.stopPropagation();
		});
		$("#cmt_msg").keyup(function (event) {
			$("#msgCountsTips").text($("#cmt_msg").val().length);
		});
	},
	// 刷新父窗口
	onLoadEvent: function () {
		try {
			//在新窗口打开时，处理已读的标题加粗，如果是9类的任务，方法内会刷新列表
			window.opener.WorkbenchTaskEvent.readTask($("#processInstId").val(), $("#taskInstId").val(), $("#openState").val());
		} catch (e) {
		}
		// AWSFormMainAPI.refreshParentList("onload");
		// DW单记录布局需要处理一个新建的时候刷新
	},
	// 当关闭窗口时判断是否是一个无BO数据流程
	onUnloadEvent: function () {
		if (dontUnLoad) {
			return true;
		}
		//表单已经保存过，则不需要检查是否删除无数据实例了
		if ($("#isCreate").val() == "false") {
			return true;
		}
		var taskInstId = $("#taskInstId").val();
		var processInstId = $("#processInstId").val();
		var processDefId = $("#processDefId").val();
		var userTaskDefId = $("#userTaskDefId").val();
		var isParallelTask = $("#isParallelTask").val();
		var parentProcessInstId = $("#parentProcessInstId").val();
		var parentTaskInstId = $("#parentTaskInstId").val();
		// 此处处理清理数据的工作
		// 包括新建的没有业务数据的流程实例，清理BO附件表中的临时数据
		if ($("#sid").val() == undefined) {
			return;
		}
		if ($("#sid").val().length < 36) {
			return;
		}
		if ($("#isMainForm").val() == "false") {
			return;
		}
		var param = {
			cmd: "CLIENT_BPM_WORKLIST_TASK_NOBO_REMOVE",
			sid: $("#sid").val(),
			processInstId: processInstId,
			taskInstId: taskInstId,
			processDefId: processDefId,
			userTaskDefId: userTaskDefId,
			isParallelTask: isParallelTask,
			parentProcessInstId: parentProcessInstId,
			parentTaskInstId: parentTaskInstId
		};
		if ($.browser.isChrome) {
			// chrome80后不再支持ajax提交操作
			// 第一种方式，80版本未通过
			// var data = new FormData();
			// data.append('cmd', 'CLIENT_BPM_WORKLIST_TASK_NOBO_REMOVE');
			// data.append('sid', $("#sid").val());
			// data.append('processInstId', processInstId);
			// data.append('taskInstId', taskInstId);
			// data.append('processDefId', processDefId);
			// data.append('userTaskDefId', userTaskDefId);
			// data.append('isParallelTask', isParallelTask);
			// data.append('parentProcessInstId', parentProcessInstId);
			// data.append('parentTaskInstId', parentTaskInstId);
			// var a = navigator.sendBeacon("./jd", data);
			// 第二种方式，80版本未通过
			// fetch('./jd', {
			// 	method: 'POST',
			// 	body: data,
			// 	keepalive: true
			// });
		}
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			async: $.browser.isChrome,//chrome下true才可以发送出去，其余浏览器是false才可以
			dataType: "json",
			alert: false,
			data: param,
			success: function (data) {
				try {
					window.opener.WorkbenchContentEvent.contentEvent.refreshTask();
				} catch (e) {
				}
				AWSFormMainAPI.refreshParentList();
				try {
					// 如果是新窗口打开的，刷新父页面
					if (window.opener.parent.newProcessInstOpenStyle == 'newwindow') {
						window.opener.parent.WorklistContentEvent.contentEvent.refreshTask();
					}
				} catch (e) {
				}
			}
		});
	},
	/**
	 * 刷新页面
	 */
	refreshPage: function () {
		// 手机页面调用(需要处理)
		if ($("#isMobile").val() == "true" || $("#isMobile").val() == true) {
			try {
				awsWebview.backRefresh();// 告诉手机端，需要刷新列表了
			} catch (e) {
			}
		}
		dontUnLoad = true;
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN";
		url += "&processInstId=" + $("#processInstId").val();
		url += "&taskInstId=" + $("#taskInstId").val();
		url += "&openState=" + $("#openState").val();
		url += "&currentPage=" + $("#currentPage").val();
		url += "&formDefId=" + $("#formDefId").val();
		url += "&boId=" + $("#boId").val();
		url += "&lang=" + $("#lang").val();
		window.location.href = url;
	},
	/**
	 * 普通子表导航（上一条，下一条）按钮动作
	 *
	 * @param {Object}
	 *            rowId
	 */
	commonGridNavBtnAction: function (rowId) {
		var iframeTarget = "";
		// 测边栏方式打开
		if ($("#side_c_m_page").is(":visible") && $("#dialog_c_m_page").is(":hidden")) {
			iframeTarget = "side_c_m_page_frame";
		}
		// 对话框方式打开
		if ($("#side_c_m_page").is(":hidden") && $("#dialog_c_m_page").is(":visible")) {
			iframeTarget = "dialog_c_m_page_frame";
		}
		disableAll();
		window.frames[iframeTarget].AWSCommonGrid.openRowDataByNav(rowId);
		return false;
	},
	changeForm: function (formDefId) {
		if (AWSFormUtil.checkModifyState()) {
			if (typeof (WebOffice2015) == "function") {
				$.simpleAlert(数据未保存切换页面数据会丢失, "info", {
					model: true
				});
			} else {
				$.simpleAlert(数据未保存切换页面数据会丢失, "info");
			}
			if (isMobile) {
				try {
					$("#form-select").val($("#formDefId").val());
					return false;
				} catch (e) {
				}
			}
			return false;
		} else {
			disableAll();
			dontUnLoad = true;
			var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN&processInstId=" + $("#processInstId").val() + "&openState=" + $("#openState").val() + "&taskInstId=" + $("#taskInstId").val() + "&formDefId=" + formDefId;
			window.location.href = url;
		}
	},
	changeFormLanguage: function (lang) {
		if (AWSFormUtil.checkModifyState()) {
			if (typeof (WebOffice2015) == "function") {
				$.simpleAlert(数据未保存切换页面数据会丢失, "info", {
					model: true
				});
			} else {
				$.simpleAlert(数据未保存切换页面数据会丢失, "info");
			}
			return false;
		} else {
			disableAll();
			dontUnLoad = true;
			var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN&processInstId=" + $("#processInstId").val() + "&openState=" + $("#openState").val() + "&taskInstId=" + $("#taskInstId").val() + "&formDefId=" + formDefId + "&lang=" + lang;
			window.location.href = url;
		}
	},
	checkSaveAndTransactBtn: function (ignoreSaveRequiredOption) {
		if (ignoreSaveRequiredOption == undefined) {
			ignoreSaveRequiredOption = false;
		}
		var isSaveRequired = $("#isSaveRequired").val() == "true";// 保存按钮是否校验表单
		var check = true;
		if (ignoreSaveRequiredOption) {
			check = (FormToolBarAction.btn == "BTN_TRANSACT" || FormToolBarAction.btn == "BTN_SAVE");
		} else {
			if (isSaveRequired) {
				check = (FormToolBarAction.btn == "BTN_TRANSACT" || FormToolBarAction.btn == "BTN_SAVE");
			} else {
				check = (FormToolBarAction.btn == "BTN_TRANSACT");
			}
		}
		if ($("#engineType").val() == "1") {
			check = (FormToolBarAction.btn == "BTN_SAVE");
		}
		// 非保存，办理操作时不处理，返回空
		if (FormToolBarAction != null && check) {
			return true;
		}
		//DW单记录布局判断表单
		try {
			if (parent.isSingleRecord === true) {
				return true;
			}
		} catch (e) {
		}
		return false;
	},
	/**
	 * 检查是否扩展按钮的动作
	 */
	checkExtendBtn: function () {
		// 非保存，办理操作时不处理，返回空
		if (FormToolBarAction != null && FormToolBarAction.btn == "extendButton") {
			return true;
		}
		return false;
	},
	/**
	 * 扩展按钮的确定事件
	 */
	execExtendBtnOK: function () {
		var extendDlgFrame = window.frames['dialog_toolbar_extend_btn_action_page_frame'];
		if (typeof (extendDlgFrame.ok) == "function") {
			extendDlgFrame.ok();
		}
		return false;
	},
	/**
	 * 扩展按钮的取消事件
	 */
	execExtendBtnCancel: function () {
		var extendDlgFrame = window.frames['dialog_toolbar_extend_btn_action_page_frame'];
		if (typeof (extendDlgFrame.cancel) == "function") {
			extendDlgFrame.cancel();
		}
		return false;
	},
	closeBtnExtendDialog: function () {
		$("#dialog_toolbar_extend_btn_action").dialog("close");
		return false;
	},
	setSecurity: function (securityLayer) {
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "JSON",
			alert: false,
			data: {
				cmd: "CLIENT_BPM_FORM_MAIN_PAGE_SET_SECURITY_LAYER",
				sid: $("#sid").val(),
				processInstId: $("#processInstId").val(),
				securityLayer: securityLayer
			},
			success: function (r) {
				if (r.result == "warning") {
					$.simpleAlert("存在大于表单密级的附件，请检查密级设置", "info", 3000);
					var frame = window;
					try {
						if (frame.parent.isSingleRecord != null) {
							frame = frame.parent;
						}
					} catch (e) {
					}
					setTimeout(function () {
						if ($("#isMobile").val() == "true") {
							$("#securityLayer").val(r.data.smax);
						} else {
							frame.$("select[name=securityLayer]").val(r.data.smax).trigger("change");
						}
					}, 1);
				} else {//更改密级列表选项
					$("#securityLevelSelBo").show();
					$("select[name=securityLevelSelBo]").show();
					$("select[name=securityLevelSelBo]").parent().show();
					var secList = r.data.secList;
					var options = "";
					var text = "";
					if (secList.length > 0) {
						text = secList[0][1];
					}
					for (var i = 0; i < secList.length; i++) {
						var item = secList[i];
						options += "<option value='" + item[0] + "'>" + item[1] + "</option>";
					}
					$("select[name=securityLevelSelBo]").empty().append($(options));
					$("select[name=securityLevelSelBo]").each(function () {
						$(this).customSelect(0);
						$(this).prev().html(text);
						// if ($("#isMobile").val() == "true" || securityLayer < 1) {
						// 	$(this).prev().html(text);
						// }
					});
				}
			}
		});
	},
	changeLevel: function (obj, fid) {
		var params = {};
		params['sid'] = $("#sid").val();
		params['cmd'] = 'CLIENT_BPM_FORM_SET_FILE_SECURITY_LEVEL';
		params['id'] = fid;
		params['value'] = obj.value;
		params['processInstId'] = processInstId.value;
		var that = this;
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			dataType: 'json',
			data: params,
			success: function (res) {
				if (res.result == "ok") {
					that.casecadeFileLevel(obj);
				} else {
					$.simpleAlert(res.msg, "error", 2000, {
						model: true
					});
				}
			}
		});
	},
	changeSecurityLevelSel: function (obj) {
		var that = this;
		that.casecadeFileLevel(obj);
	},
	setFormLevel: function (level) {
		if ($("#securityLayer").val() < level) {
			$("#securityLayer").val(level);
		}
	},
	casecadeFileLevel: function (obj) {
		if ($("#isMobile").val() == "true") {
			var isApp = awsWebview.isMobileAWSApp();
			if (isApp && $("#isMainForm").val() != "true") {
				awsWebview.executeJsInPreviousWebview("AWSFormMainUI.setFormLevel('" + obj.value + "')");
			} else {
				var frame = $("#isMainForm").val() == "true" ? window : parent;
				if (frame.$("#securityLayer").val() < obj.value) {
					frame.$("#securityLayer").val(obj.value);
				}
			}
		} else {
			var frame = $("#isMainForm").val() == "true" ? window : parent;
			var topLevel = 0;
			try {
				if (frame.parent.isSingleRecord != null) {
					frame = frame.parent;
				}
			} catch (e) {
			}
			var soz = frame.$("#securityOptionZone");
			if (soz.find("input[name=securityLayer]").length == 0) {
				return true;
			}
			var topLevel = soz.find("input[name=securityLayer]:checked").val();
			if (topLevel < obj.value) {
				soz.find("input[name=securityLayer]").each(function () {
					if ($(this).val() == obj.value) {
						$(this).check("option", "checked", true);
					} else {
						$(this).check("option", "checked", false);
					}
				});
				soz.find("input[name=securityLayer]").check("update");
			}
		}
		return true;
	},
	mustCalcMasterData: function (data) {
		var mustCalcData = data;
		for (var item in mustCalcData) {
			if (item == "$dataExtend" || item == "$data") {
				continue;
			}
			if (item.indexOf("XCode_Html_") == 0) {
				var xcode = $(mustCalcData[item]);
				var xCodeDom = $("#XCode_" + item.replace("XCode_Html_", ""));
				if (xCodeDom.length == 0) {
					xCodeDom = $("#XCode_" + item.replace("XCode_Html_", "")+$("#processInstId").val());
				}
				var w = xCodeDom.width();
				xCodeDom.attr("class", xcode.attr("class"));
				xCodeDom.attr("style", "");
				xCodeDom.width(w);
				xCodeDom.html(xcode.html());
				var titleTip = xcode.attr("title");
				xCodeDom.attr("title", titleTip);
			}
			try {
				$("#" + item).val(mustCalcData[item]).trigger("change.render");
			} catch (e) {
				console.log(e)
			}
			if ($("#" + item + "_Readonly").length > 0) {
				var readonlyHtml = mustCalcData[item];
				if (mustCalcData[item + "_DISPLAY"]) {
					readonlyHtml = mustCalcData[item + "_DISPLAY"];
				}
				$("#" + item + "_Readonly").html(readonlyHtml);
			}
		}
	}
};
var FormToolBarAction = {
	btn: "",
	// 用户点击的扩展按钮时将被赋值，用于保存后执行扩展按钮的事件传递参数
	extendBtnParams: {},
	//弹出审核菜单
	BTN_COMMENT_OP: function (commentObj) {
		$.mask();
		if ($("#DlgCommentZone").length == 0) {
			var obj = $("#frmMain");
			var required1 = $("#ActionsoftCommentZone").attr('msgRequired') == 'required' ? "<span class='required'>" : "";
			var required2 = $("#ActionsoftCommentZone").attr('msgRequired') == 'required' ? "</span>" : "";
			var comment = "<div id='DlgCommentZone' style='z-index: 888;background:#fff;position: fixed;width: 100%;max-height: 200px;bottom:0px;padding:10px 20px;display: none;'>" +
				"<div id='top' style='margin-bottom: 20px;text-align: center'>" +
				"<span id='commentCancelBtn' style='display: inline-block;position: absolute;left: 23px;color:#bbb'>取消</span>" +
				"<span>审批意见</span>" +
				"<span id='commentOkBtn' style='display: inline-block;position: absolute;right: 25px;color:#007aff;'>确定</span>" +
				"</div>" + required1 +
				"<textarea class='awsui-textarea' id='msg' name='msg' style='background:#f7f7f7;height:135px;padding: 7px !important;border:0px;'></textarea>" + required2 +
				"</div>";
			obj.after($(comment));
			if ($("#commentFilesBtn").length > 0) {
				var obj = $("#commentFilesBtn").parent();
				if (obj.parent().hasClass("requiredMobile")) {
					obj = obj.parent();
				}
				$("#DlgCommentZone").append(obj).append($("#DOM_AWS_OPINION_MSG_FilesDiv"));
			}
			$("#DlgCommentZone").resize(function () {
				$("#window-mask").height($("#window-mask").height() - $("#DlgCommentZone").height());
			});
			var originRequired = $("#DlgCommentZone #msg").parent().hasClass("required");
			$("#DlgCommentZone #msg").data("originRequired",originRequired);
		}
		if ($("#commentFilesBtn").length > 0) {
			var tr = $("#DOM_AWS_OPINION_MSG_FilesDiv tr").length;
			var winH = window.innerHeight * 0.7;
			var hei = 56 + (tr / 2) * 27 + 220 + 46;
			if (hei > winH) {
				hei = winH;
			}
			$("#DlgCommentZone").css("max-height", hei + 'px');
		}
		$("#form_nav").hide();
		$("#aws-form-container").removeClass("mobile-main-form");
		$("#DlgCommentZone #msg").html("");
		$("#commentFilesBtn").parent().show();
		if ($("#commentFilesBtn").parent().parent().hasClass('requiredMobile')) {
			$("#commentFilesBtn").parent().parent().show();
		}
		$("#DOM_AWS_OPINION_MSG_FilesDiv").show();
		//调用初始化方法
		try {
			if (window.auditMenuChange && typeof (window.auditMenuChange) == "function") {
				window.auditMenuChange(commentObj);
			}
		} catch (e) {
		}
		$("#DlgCommentZone").animate({
			height: 'toggle'
		}, 200, function () {
			$("#commentCancelBtn").off("tap").on("tap", function () {
				$("#DlgCommentZone").hide();
				$("#form_nav").show();
				$("#aws-form-container").addClass("mobile-main-form");
				enableAll();
				$.mask("close");
			});
			$("#commentOkBtn").off("tap").on("tap", function () {
				if (checkCommentInfo('dlg') == false) {
					enableAll();
					$.mask();
					$("#window-mask").height($("#window-mask").height() - $("#DlgCommentZone").height());
					return false;
				}
				$("#DlgCommentZone").hide();
				$("#aws-form-container").addClass("mobile-main-form");
				$.mask("close");
				FormToolBarAction.BTN_TRANSACT();
			});
			$("#window-mask").height($("#window-mask").height() - $("#DlgCommentZone").height());
		});
	},
	// 办理
	BTN_TRANSACT: function () {
        try {
            wpsNpsEvent('submit_click','',wpsNpsFuncParam,'','',wpsNpsModuleParam,wpsNpsKey2Param);
        } catch (e) {
        }
		this.btn = "BTN_TRANSACT";
		AWSForm.saveFormData(true,function(){
            try {
                wpsNpsEvent('submit','',wpsNpsFuncParam,'','',wpsNpsModuleParam,wpsNpsKey2Param);
            } catch (e) {
            }
        });
	},
	// 保存
	BTN_SAVE: function (isTransact, callback) {
		this.btn = "BTN_SAVE";
		AWSForm.saveFormData(isTransact, callback);
	},
	// 移动表单的更多按钮
	BTN_MORE: function () {
		if ($("#bottomPopover").is(":hidden")) {
			$("#bottomPopover").animate({
				height: 'toggle'
			}, 200, function () {
				$.mask();
				$("#window-mask").off('tap').on('tap', function (e) {
					$("#bottomPopover").animate({
						height: 'toggle'
					}, 200, function () {
						$.mask("close");
					});
					e.stopPropagation();
					return false;
				});
			});
		} else {
			$("#bottomPopover").animate({
				height: 'toggle'
			}, 200, function () {
				$.mask("close");
			});
		}
	},
	// 手机端手动关闭编辑权
	BTN_CLOSE_EDITPERMISSIONS: function () {
		editPermissions.closeAndQuit();
	},
	// 获取编辑权
	BTN_CHECKOUT: function () {
		if (window.isMobile) {
			editPermissions.refreshHtml(); //手机端刷新
		} else {
			editPermissions.requestEditor();
		}
		// awsui.MessageBox.confirm(提示, 确定要获取编辑权吗, function() {
		// AWSFormEvent.getCheckoutRight();
		// });
	},
	// 接收办理
	BTN_RECEIVE_TRANSACT: function () {
		this.btn = "BTN_RECEIVE_TRANSACT";
		var taskInstId = $("#taskInstId").val();
		var processInstId = $("#processInstId").val();
		awsui.MessageBox.confirm(提示, 确定要接收办理吗, function () {
			awsui.ajax.request({
				url: './jd',
				method: 'POST',
				dataType: 'json',
				alert: false,
				data: {
					sid: $("#sid").val(),
					cmd: 'CLIENT_BPM_TASK_RECEIVE_TRANSACT',
					taskInstId: $("#taskInstId").val()
				},
				success: function (r) {
					if (r.result == "ok") {
						$.simpleAlert(r.msg, r.result, {
							model: true,
							callback: function () {
								if (r.data && r.data.history == true) {
									AWSFormMainAPI.closeFormPage(processInstId, taskInstId);
								} else {
									AWSFormMainUtil.refreshPage();
								}
							}
						});
					} else if (r.result == "error") {
						enableAll();
						AWSFormUI.showErrorMsg(r);
						// $.simpleAlert(r.msg, "error", {
						// model: true,
						// callback: function () {
						// AWSFormMainAPI.closeFormPage(processInstId, taskInstId);
						// }
						// });
					}
				}
			});
		}, function () {
			enableAll();
		}, function () {
			enableAll();
		});
	},
	// 认领
	BTN_CLAIMTASK: function () {
		this.btn = "BTN_CLAIMTASK";
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			dataType: 'json',
			alert: false,
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_BPM_TASK_CLAIMTASK',
				taskInstId: $("#taskInstId").val()
			},
			success: function (r) {
				if (r.result == "ok") {
					$.simpleAlert(r.msg, r.result, {
						model: true,
						callback: function () {
							enableAll();
							AWSFormMainUtil.refreshPage();
						}
					});
				} else if (r.result == "error") {
					enableAll();
					AWSFormUI.showErrorMsg(r);
				}
			}
		});
	},
	// 交回
	BTN_UNCLAIMTASK: function () {
		this.btn = "BTN_UNCLAIMTASK";
		awsui.MessageBox.confirm(提示, 确定要交回任务吗, function () {
			awsui.ajax.request({
				url: './jd',
				method: 'POST',
				dataType: 'json',
				alert: false,
				data: {
					sid: $("#sid").val(),
					cmd: 'CLIENT_BPM_TASK_UNCLAIMTASK',
					taskInstId: $("#taskInstId").val()
				},
				success: function (r) {
					if (r.result == "ok") {
						$.simpleAlert(r.msg, r.result, {
							model: true,
							callback: function () {
								enableAll();
								AWSFormMainAPI.closeFormPage($("#processInstId").val(), $("#taskInstId").val());
							}
						});
					} else if (r.result == "error") {
						enableAll();
						AWSFormUI.showErrorMsg(r);
					}
				}
			});
		}, function () {
			enableAll();
		}, function () {
			enableAll();
		});
	},
	// 沟通
	BTN_ADHOC_TASK: function (activeType) {
		var taskInstId = $("#taskInstId").val();
		var processInstId = $("#processInstId").val();
		var appId = $("#appId").val();
		this.btn = "BTN_ADHOC_TASK";
		if (activeType == undefined) {
			activeType = 0;
		}
		// $("#"+this.btn).attr("activeType",activeType);
		var callback = function () {
			var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_TASK_ADHOC_TASK_PAGE&processInstId=" + processInstId + "&appId=" + appId + "&taskInstId=" + taskInstId + "&activeType=" + activeType;
			FormToolBarAction.openDialog("", url);
		};
		if ($("#isMobile").val() == "true") {
			callback = function () {
				var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_TASK_ADHOC_TASK_PAGE&processInstId=" + processInstId + "&appId=" + appId + "&taskInstId=" + taskInstId + "&activeType=" + activeType;
				mobileDialog.openSp(url);
			};
		}
		var flag = AWSForm.saveFormData(undefined, callback);
		if (flag != false) {
			if ($("#isMobile").val() == "true") {
				return true;
			}
		} else {
			return false;
		}
	},
	//实例控制
	BTN_NODE_COUNTERSIGN_TASK: function (activeType) {
		var taskInstId = $("#taskInstId").val();
		var processInstId = $("#processInstId").val();
		this.btn = "BTN_NODE_COUNTERSIGN_TASK";
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_TASK_NODE_COUNTERSIGN_PAGE&processInstId=" + processInstId + "&taskInstId=" + taskInstId + "&readToType=" + encodeURI(实例控制);
		var callback = function () {
			FormToolBarAction.openDialog(增减人员, url, null, 550, 252);
		};
		if ($("#isMobile").val() == "true") {
			callback = function () {
				mobileDialog.openSp(url);
			};
		}
		var flag = false;
		if ($("#readonly").val() == "false") {
			flag = AWSForm.saveFormData(undefined, callback);
			if (flag != false) {
				if ($("#isMobile").val() == "true") {
					return true;
				}
			} else {
				return false;
			}
		} else {
			callback();
		}
	},
	// 完毕
	BTN_ADHOC_TASK_OK: function () {
		this.btn = "BTN_ADHOC_TASK_OK";
		var taskInstId = $("#taskInstId").val();
		var processInstId = $("#processInstId").val();
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_TASK_ADHOC_TASK_OK_PAGE&processInstId=" + processInstId + "&appId=" + $("#appId").val() + "&taskInstId=" + taskInstId;
		var callback = function () {
			FormToolBarAction.openDialog(完毕, url, null, undefined, 220);
		};
		if ($("#isMobile").val() == "true") {
			callback = function () {
				mobileDialog.openSp(url);
			};
		}
		var flag = AWSForm.saveFormData(undefined, callback);
		if (flag != false) {
			if ($("#isMobile").val() == "true") {
				return true;
			}
		} else {
			return false;
		}
	},
	// 沟通收回
	BTN_ADHOC_TAKEBACK: function () {
		this.btn = "BTN_ADHOC_TAKEBACK";
		awsui.MessageBox.confirm(提示, 确定要收回未处理的沟通任务吗, function () {
			awsui.ajax.request({
				url: './jd',
				method: 'POST',
				dataType: 'json',
				alert: false,
				data: {
					sid: $("#sid").val(),
					cmd: 'CLIENT_BPM_TASK_ADHOC_TASK_TAKEBACK',
					processInstId: $("#processInstId").val(),
					taskInstId: $("#taskInstId").val()
				},
				success: function (r) {
					$.simpleAlert(r.msg, r.result, {
						model: true,
						callback: function () {
							enableAll();
							$("#openState").val("1");
							AWSFormMainUtil.refreshPage();
						}
					});
				}
			});
		}, function () {
			enableAll();
		}, function () {
			enableAll();
		});
	},
	// 打印
	BTN_PRINT: function () {
        try {
            wpsNpsEvent('print_click','',wpsNpsFuncParam,'','',wpsNpsModuleParam,wpsNpsKey2Param);
        } catch (e) {
        }
		this.btn = "BTN_PRINT";
		var v = true;
		if ($("#isURLForm").val() == false) {
			if ($("#readonly").val() == false) {
				if ($("#isCreate").val() == "true") {
					$.simpleAlert(请先保存表单数据, "info");
					return false;
				}
				if (AWSFormUtil.checkModifyState()) {
					$.simpleAlert(请先保存表单数据, "info");
					return false;
				}
				v = validateForm();
			}
		}
		if (v == true) {
			var formDefId = $("#formDefId").val();
			if ($("#printTemplateFormDefId").length > 0 && $("#printTemplateFormDefId").val() != "") {
				formDefId = $("#printTemplateFormDefId").val();
			}
			var data = {
				sid: $("#sid").val(),
				cmd: 'CLIENT_BPM_FORM_PAGE_PRINT',
				appId: $("#appId").val(),
				processInstId: $("#processInstId").val(),
				taskInstId: $("#taskInstId").val(),
				formDefId: formDefId
			};
			var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_PAGE_PRINT&processInstId=" + $("#processInstId").val() + "&taskInstId=" + $("#taskInstId").val() + "&appId=" + $("#appId").val() + "&formDefId=" + formDefId;
			// 侧边栏打开
			var opt = {width: "90%"};
			$.AWSOpen(url, opt);
			// 浏览器选项卡打开
			// var win = window.open(url);
			// 表单提交的方式打开
			// var form = "";
			// form += "<form action='./w' method='post' id='FrmPrint'>";
			// for (var key in data) {
			// 	if (data[key] != null) {
			// 		form += "<input id='" + key + "' name='" + key + "' type='hidden' value='" + data[key] + "'/>";
			// 	}
			// }
			// form += "</form>";
			// if ($("form[id='FrmPrint']").length == 0) {
			// 	$(document.body).append(form);
			// }
			// var newWin = $("#formDefId").val().replace(/-/g, "");
			// var windowWidth = window.screen.availWidth;
			// var windowHeight = window.screen.availHeight;
			// // var win = window.open(url, newWin, 'location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=no,left=0,top=0,width=' + windowWidth + ' height=' + windowHeight);
			// var win = window.open(url);
			// win.moveTo(0, 0);
			// win.resizeTo(windowWidth, windowHeight);
			// FrmPrint.target = newWin;
			// FrmPrint.submit();
			// $("form[id='FrmPrint']").remove();
		} else {
			// alert(需要通过数据存储验证才能打印_表单内容没有完整提交到数据库中_暂时不能打印_);
		}
		return false;
	},
	// 传阅表单
	BTN_CIRCULATED: function () {
		this.btn = "BTN_CIRCULATED";
		var taskInstId = $("#taskInstId").val();
		var processInstId = $("#processInstId").val();
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_TASK_CC_TASK_PAGE&processInstId=" + processInstId + "&taskInstId=" + taskInstId + "&readToType=" + encodeURI(传阅);
		var callback = function () {
			FormToolBarAction.openDialog(传阅表单, url);
		};
		if ($("#isMobile").val() == "true") {
			callback = function () {
				mobileDialog.openSp(url);
			};
		}
		var flag = false;
		if ($("#readonly").val() == "false") {
			flag = AWSForm.saveFormData(undefined, callback);
			if (flag != false) {
				if ($("#isMobile").val() == "true") {
					return true;
				}
			} else {
				return false;
			}
		} else {
			callback();
		}
	},
	//补签
	BTN_JOIN_USER: function () {
		this.btn = "BTN_JOIN_USER";
		var taskInstId = $("#taskInstId").val();
		var processInstId = $("#processInstId").val();
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_TASK_REISSUE_TASK_PAGE&processInstId=" + processInstId + "&taskInstId=" + taskInstId;
		var callback = function () {
			FormToolBarAction.openDialog(补签表单, url, null, undefined, 320);
		};
		if ($("#isMobile").val() == "true") {
			callback = function () {
				mobileDialog.openSp(url);
			};
		}
		var flag = AWSForm.saveFormData(undefined, callback);
		if (flag != false) {
			if ($("#isMobile").val() == "true") {
				return true;
			}
		} else {
			return false;
		}
	},
	BTN_EXPORT_PDF_MAIN: function (formId) {
		this.btn = "BTN_EXPORT_PDF_MAIN";
		var sid = $("#sid").val();
		var taskInstId = $("#taskInstId").val();
		var processInstId = $("#processInstId").val();
		var openState = $("#openState").val();
		var currentPage = $("#currentPage").val();
		var params = {
			sid: sid,
			formId: formId,
			taskInstId: taskInstId,
			processInstId: processInstId,
			openState: openState,
			currentPage: currentPage
		};
		$.simpleAlert("正在生成,请稍候...", "loading");
		var url = './jd?sid=' + sid + '&cmd=CLIENT_BPM_TASK_FORM_EXPORT_PDF&t=' + Math.random();
		awsui.ajax.post(url, params, function (responseObject) {
			$.simpleAlert("close");
			if (responseObject['result'] == 'ok') {
				var result;
				var onlinedocPrevieUrl = responseObject["data"]['url'];
				var downlondUrl = responseObject["data"]['downloadUrl'];
				var previewUrl = "";
				if ($("#isMobile").val() == "true") {
					if (onlinedocPrevieUrl != undefined && onlinedocPrevieUrl.indexOf("com.actionsoft.apps.addons.onlinedoc") != -1) {
						var head = String(document.location);
						head = head.substring(0, head.indexOf("r/w"));
						onlinedocPrevieUrl = onlinedocPrevieUrl.replace("./w", head + "r/w");
						awsWebview.openWebview(onlinedocPrevieUrl, true);
						return false;
					} else {
						var head = String(document.location);
						head = head.substring(0, head.indexOf("r/w"));
						previewUrl = downlondUrl.replace("./df", head + "r/df");
						previewUrl += "&mobileAttachment=true";
						window.location.href = previewUrl;
					}
				} else {
					if (onlinedocPrevieUrl != undefined && onlinedocPrevieUrl.indexOf("com.actionsoft.apps.addons.onlinedoc") != -1) {
						window.open(onlinedocPrevieUrl);
					} else {
						window.open(downlondUrl);
					}
				}
			} else {
				$.simpleAlert(responseObject['msg'], responseObject['result']);
			}
		}, 'json');
	},
	// 作废
	BTN_DEL_TASK: function () {
		this.btn = "BTN_DEL_TASK";
		var taskInstId = $("#taskInstId").val();
		var processInstId = $("#processInstId").val();
		var extend = window.DEL_TASK_EXTEND != undefined ? window.DEL_TASK_EXTEND : "";
		if ($("#parentTaskInstId").val == "00000000-0000-0000-0000-000000000000") {
			extend = "";
		}
		// extend = "<br/><input type='checkbox' id='deletePortalData'/>将Portal数据一并删除";//提供一个传递参数的机制
		awsui.MessageBox.confirm(提示, 确定要作废吗 + extend, function () {
			awsui.ajax.request({
				url: './jd',
				method: 'POST',
				dataType: 'json',
				alert: false,
				data: {
					sid: $("#sid").val(),
					cmd: 'CLIENT_BPM_TASK_DEL_TASK',
					processInstId: $("#processInstId").val(),
					taskInstId: $("#taskInstId").val(),
					extend: ($("#deletePortalData").length > 0 ? $("#deletePortalData").prop("checked") : false) + "," + ($("#createNewData").length > 0 ? $("#createNewData").prop("checked") : false)/*京东方功能扩展 zhanghf 2021.10.20*/
				},
				success: function (r) {
					// 作废时，如果修改，又没有保存，关闭页面后会有“离开页面数据丢失”的提示
					var formData = $("#formData").val();
					$("#oldFormData").val(formData);// 处理一下两个值一样了，就不会提示
					$.simpleAlert(r.msg, r.result, {
						model: true,
						callback: function () {
							enableAll();
							AWSFormMainAPI.closeFormPage(processInstId, taskInstId);
						}
					});
				}
			});
		}, function () {
			enableAll();
		}, function () {
			enableAll();
		});
	},
	// lining 模板复制
	BTN_COPY_FORM: function () {
		this.btn = "BTN_COPY_FORM";
		var taskInstId = $("#taskInstId").val();
		var processInstId = $("#processInstId").val();
		var userTaskDefId = $("#userTaskDefId").val();
		var processDefId = $("#processDefId").val();
		var consoleType = "client";
		var condition = "";
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_COMMON_FORM_COPY_PAGE&condition=" + condition + "&consoleType=" + consoleType + "&userTaskModelVersionId=" + processDefId + "&userTaskProcessActivityId=" + userTaskDefId + "&processInstId=" + processInstId + "&pageIndex=0";
		if ($("#isMobile").val() == "true") {
			mobileDialog.openSp(url);
		} else {
			FormToolBarAction.openDialog(模板, url, undefined, 600, 700);
		}
	},
	// 委托
	BTN_DELEGATE_TASK: function () {
		this.btn = "BTN_DELEGATE_TASK";
		var taskInstId = $("#taskInstId").val();
		var processInstId = $("#processInstId").val();
		var callback = function () {
			var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_TASK_DELEGATE_TASK_PAGE&processInstId=" + processInstId + "&taskInstId=" + taskInstId + "&appId=" + $("#appId").val();
			FormToolBarAction.openDialog(委托, url);
		};
		if ($("#isMobile").val() == "true") {
			callback = function () {
				var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_TASK_DELEGATE_TASK_PAGE&processInstId=" + processInstId + "&taskInstId=" + taskInstId + "&appId=" + $("#appId").val();
				mobileDialog.openSp(url);
			};
		}
		var flag = AWSForm.saveFormData(undefined, callback);
		if (flag != false) {
			if ($("#isMobile").val() == "true") {
				return true;
			}
		} else {
			return false;
		}
	},
	// 特事特办
	BTN_TRANSACTION_URGE: function () {
		this.btn = "BTN_TRANSACTION_URGE";
		var taskInstId = $("#taskInstId").val();
		var callback = function () {
			var url = './w?sid=' + $('#sid').val() + '&cmd=CLIENT_BPM_TASK_URGE_TASK_PAGE&taskInstId=' + taskInstId;
			FormToolBarAction.openDialog(特事特办, url, function () {
				var commentInfo = getCommentInfo();
				awsui.ajax.request({
					type: "POST",
					url: "./jd?sid=" + $('#sid').val() + "&cmd=CLIENT_BPM_TASK_URGECANCEL_TASK_PAGE&taskInstId=" + taskInstId + "&commentInfo=" + awsui.encode(commentInfo),
					dataType: "json",
					alert: false,
					success: function (ro) {
					}
				});
			});
		};
		if ($("#isMobile").val() == "true") {
			callback = function () {
				var url = './w?sid=' + $('#sid').val() + '&cmd=CLIENT_BPM_TASK_URGE_TASK_PAGE&taskInstId=' + taskInstId;
				mobileDialog.openSp(url, {
					closeCallBack: function () {
						awsui.ajax.get("./jd", {
							sid: $('#sid').val(),
							boId: $("#commentId").val(),
							taskInstId: taskInstId,
							cmd: "CLIENT_BPM_TASK_CC_CANCEL",
							success: function () {
							}
						});
						return true;
					}
				});
			};
		}
		var flag = AWSForm.saveFormData(undefined, callback);
		if (flag != false) {
			if ($("#isMobile").val() == "true") {
				return true;
			}
		} else {
			return false;
		}
	},
	// 收回
	BTN_UNDO: function () {
		this.btn = "BTN_UNDO";
		var title = 收回;
		if ($("#isMobile").val() == "true") {
			var html = '<table id="table_BTN_UNDO" style="width: 100%;">';
			html += '	<tbody>';
			html += '		<tr>';
			html += '			<td style="padding: 15px;"><span class="required"><textarea id="undoReason" class="awsui-input awsui-textarea" style="width: 100%;" placeholder="' + 收回原因 + '"></textarea> </span></td>';
			html += '		</tr>';
			html += '	</tbody>';
			html += '</table>';
			mobileDialog.open({
				html: html,
				title: title,
				buttons: [{
					label: 关闭,
					click: function () {
						mobileDialog.close();
					},
					cls: ""
				}, {
					label: title,
					click: function () {
						$("#undoReason").blur();
						FormToolBarAction.BTN_UNDO_ACTION();
						return false;
					},
					cls: "mui-btn-primary mui-btn-execute"
				}]
			});
			$.mask("close");
			$("#undoReason").height($(".MD_Context").height() - $("nav[name='MD-Toolbar']").height());
		} else {
			$('#dialog_toolbar_action_undo').dialog({
				title: title
			});
		}
		$("#undoReason").val("");
		$("#undoReason").attr("placeholder", 收回原因);
		$("#BTN_UNDO_Action").text(title);
		$("#BTN_UNDO_Action").attr("onclick", "FormToolBarAction.BTN_UNDO_ACTION();return false;");
	},
	// 收回
	BTN_UNDO_ACTION: function () {
		var time = 2000;
		var undoReason = $("#undoReason").val();
		var processInstId = $("#processInstId").val();
		var taskInstId = $("#taskInstId").val();
		if (undoReason == "") {
			$.simpleAlert(收回原因不允许为空, "info", time);
			return;
		}
		disableAll();
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			data: {
				cmd: "CLIENT_BPM_WORKLIST_TASK_UNDO",
				sid: $("#sid").val(),
				taskInstId: taskInstId,
				undoReason: undoReason
			},
			alert: false,
			ok: function (r) {
				$('#dialog_toolbar_action_undo').dialog('close');
				var msg = r.msg;
				if ($.trim(msg) == '') {
					msg = "操作成功";
				}
				$.simpleAlert(msg, r.result, {
					callback: function () {
						AWSFormMainAPI.closeFormPage(processInstId, taskInstId);
					}
				});
			},
			err: function (r) {
				enableAll();
				var msg = r.msg;
				if (r.data) msg = r.data.desc;
				$.simpleAlert(msg, "info", {
					callback: function () {
						$('#dialog_toolbar_action_undo').dialog('close');
					}
				});
			}
		});
	},
	// 撤销
	BTN_REVOCATION: function () {
		this.btn = "BTN_REVOCATION";
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			data: {
				cmd: "CLIENT_BPM_TASK_CHECK_OPERATION",
				sid: $("#sid").val(),
				processInstId: $("#processInstId").val(),
				taskInstId: $("#taskInstId").val(),
				op: "REVOCATION"
			},
			ok: function (r) {
				var title = 撤销;
				if ($("#isMobile").val() == "true") {
					var html = '<table id="table_BTN_UNDO" style="width: 100%;">';
					html += '	<tbody>';
					html += '		<tr>';
					html += '			<td style="padding: 15px;"><span class="required"><textarea id="undoReason" class="awsui-input awsui-textarea" style="width: 100%;" placeholder="' + 收回原因 + '"></textarea> </span></td>';
					html += '		</tr>';
					html += '	</tbody>';
					html += '</table>';
					mobileDialog.open({
						html: html,
						title: title,
						buttons: [{
							label: 关闭,
							click: function () {
								mobileDialog.close();
							},
							cls: ""
						}, {
							label: title,
							click: function () {
								$("#undoReason").blur();
								FormToolBarAction.BTN_REVOCATION_ACTION();
								return false;
							},
							cls: "mui-btn-primary mui-btn-execute"
						}]
					});
					$.mask("close");
					$("#undoReason").height($(".MD_Context").height() - $("nav[name='MD-Toolbar']").height());
				} else {
					$('#dialog_toolbar_action_undo').dialog({
						title: title
					});
				}
				$("#undoReason").val("");
				$("#undoReason").attr("placeholder", 撤销原因);
				$("#BTN_UNDO_Action").text(title);
				$("#BTN_UNDO_Action").attr("onclick", "FormToolBarAction.BTN_REVOCATION_ACTION();return false;");
			}
		});
	},
	// 撤销动作
	BTN_REVOCATION_ACTION: function () {
		var time = 2000;
		var undoReason = $("#undoReason").val();
		var processInstId = $("#processInstId").val();
		var taskInstId = $("#taskInstId").val();
		if (undoReason == "") {
			$.simpleAlert(撤销原因不允许为空, "info", time);
			return;
		}
		disableAll();
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			data: {
				cmd: "CLIENT_BPM_WORKLIST_PROCESS_REVOCATION",
				sid: $("#sid").val(),
				processInstId: processInstId,
				revocationReason: undoReason
			},
			alert: false,
			ok: function (r) {
				$('#dialog_toolbar_action_undo').dialog('close');
				$.simpleAlert(r.msg, r.result, {
					callback: function () {
						AWSFormMainAPI.closeFormPage(processInstId, taskInstId);
					}
				});
			},
			err: function (r) {
				enableAll();
				var msg = r.msg;
				if (r.data) msg = r.data.desc;
				$.simpleAlert(msg, "info", {
					callback: function () {
						$('#dialog_toolbar_action_undo').dialog('close');
					}
				});
			}
		});
	},
	DW_BACK_BTN: function () {
		if (awsWebview.isMobileAWSApp()) {
			awsWebview.executeJsInPreviousWebview("window.DWMobileApi && DWMobile.dataModel.refreshData()");
		} else {
			parent.DWMobileApi.colseOpenedPage();
		}
	},
	openDialog: function (title, url, onCloseEvent, w, h) {
		var isMobile = $("#isMobile").val();
		if (w == undefined) {
			w = formRuntimeParam.opDlgWidth;
		}
		if ((w + 100) >= $(window).width()) {
			w = $(window).width() - 100;
		}
		if (h == undefined) {
			h = formRuntimeParam.opDlgHeight;
		}
		try {
			var specialW = eval("formRuntimeParam.opDlgWidth_" + this.btn);
			if (specialW) {
				w = specialW;
			}
			var specialH = eval("formRuntimeParam.opDlgHeight_" + this.btn);
			if (specialH) {
				h = specialH;
			}
		} catch (e) {
		}
		// 如果是加签按钮，判断是否有附件，动态控制对话框的高度 zhanghf 2020年02月06日 Thursday
		var getHeight = function (h, opinionFileHidden) {
			var dbType = $.trim($("#dynamicBehaviorType").val());
			// 如果存在多个选择
			if (dbType.indexOf(" ") > -1) {
				if (dbType.indexOf("0") == 0 || dbType.indexOf("1") == 0) {
					// 选项是阅办或者会签开头的
					// h=原始高度
				} else if (dbType.indexOf("2") == 0 || dbType.indexOf("3") == 0) {
					// 选项是加签或者协同开头的
					h = 290;
				} else {
					h = 270;
				}
			} else {
				if (dbType.indexOf("0") == 0 || dbType.indexOf("1") == 0) {
					// 选项是阅办或者会签开头的
					// h=原始高度
				} else {
					h = 270;
				}
			}
			return h - (opinionFileHidden ? 0 : 50);
		}
		if (this.btn == "BTN_ADHOC_TASK") {
			// if ($("#commentSize").val() == "0") {
			h = getHeight(h, $("#opinionFileHidden").val() == "false");
			// } else {
			// 	var opinionFileRequired;
			// 	if ($("#commentPositionType").val() == "0" || $("#commentPositionType").val() == "1") {//表单内
			// 		opinionFileRequired = $("#commentFilesBtn").parent().hasClass("required");
			// 	} else if ($("#commentPositionType").val() == "2") {//工具栏
			// 		opinionFileRequired = $("#dialog-comment").find("#commentFilesBtn").parent().hasClass("required");
			// 	}
			// 	// if (!opinionFileRequired) {
			// 	h = getHeight(h, opinionFileRequired);
			// 	// }
			// }
		}
		if ((h + 150) >= $(window).height()) {
			h = $(window).height() - 150;
		}
		$("#dialog_toolbar_action_area").css({
			height: h
		});
		if (isMobile == 'true') {
			w = $(window).width();
			h = 300;
		}
		if (url.indexOf("CLIENT_COMMON_FORM_COPY_PAGE") > 0) {
			$.simpleAlert("正在加载数据", "loading");
		}
		$("#dialog_toolbar_action").dialog({
			title: title,
			width: w,
			model: true,
			scrollDiv: $("#dialog_toolbar_action"),
			onClose: function () {
				enableAll();
				if (typeof (onCloseEvent) == "function") {
					onCloseEvent();
				}
				$("#dialog_toolbar_action_page_frame").attr("src", "../commons/wait.htm");
				if (window.WebOffice) {//解决点击办理时弹出框被iweboffice遮挡的问题 20180829 取消办理弹出框时还原iweboffice显示
					$("#iweboffice").css({
						"position": "",
						"top": "",
						"left": ""
					})
				}
			}
		});
		$("#dialog_toolbar_action_page_frame").attr("src", url);
		if (window.WebOffice) {//解决点击办理时弹出框被iweboffice遮挡的问题 20180829 点击办理弹出框时隐藏iweboffice
			$("#iweboffice").css({
				"position": "absolute",
				"top": "-1500",
				"left": "-1000"
			})
		}
	},
	extendButtonClick: function (btnId, btname, isSave, isAjax, target, features, refreshForm) {
		this.btn = "extendButton";
		if (isSave && $("#readonly").val() == "false") {
			var params = {};
			params.btnId = btnId;
			params.btname = btname;
			params.isSave = isSave;
			params.isAjax = isAjax;
			params.target = target;
			params.features = features;
			params.refreshForm = refreshForm;
			this.extendBtnParams = params;
			// 传入-1，在保存时判断，防止办理按钮和保存按钮也会触发扩展按钮的动作
			AWSForm.saveFormData(-1, function () {
				var r;
				if (window.btclickBefore != undefined && typeof (window.btclickBefore) == "function") {
					var r = window.btclickBefore(btname);
				}
			});// 保存后会调用后续方法（extendButtonAfterSave)，不需要手动调用
		} else {
            if (window.btclickBefore != undefined && typeof (window.btclickBefore) == "function") {
                var r = window.btclickBefore(btname);
            }
			this.extendButtonAfterSave(btnId, btname, isSave, isAjax, target, features, refreshForm);
		}
		// ------
		// if (!window.btclickBefore || window.btclickBefore(btname) !== false) {
		// 	if (isSave && $("#readonly").val() == "false") {
		// 		var params = {};
		// 		params.btnId = btnId;
		// 		params.btname = btname;
		// 		params.isSave = isSave;
		// 		params.isAjax = isAjax;
		// 		params.target = target;
		// 		params.features = features;
		// 		params.refreshForm = refreshForm;
		// 		this.extendBtnParams = params;
		// 		AWSForm.saveFormData(-1);// 传入-1，在保存时判断，防止办理按钮和保存按钮也会触发扩展按钮的动作
		// 	} else {
		// 		this.extendButtonAfterSave(btnId, btname, isSave, isAjax, target, features, refreshForm);
		// 	}
		// }
	},
	extendButtonClickJS: function (btnId, btname, js) {
		this.btn = "extendButton";
		try {
			if (js == "") {
				return;
			}
			eval(js);
		} catch (e) {
			$.simpleAlert(扩展按钮 + "[" + btname + "]" + 执行动作异常, "info", 2000);
			try {
				console.log(e);
			} catch (e) {
			}
		}
	},
	// 扩展按钮公共窗口
	extendButtonAfterSave: function (btnId, btname, isSave, isAjax, target, features, refreshForm) {
		var that = this;
		if (isAjax) {
			awsui.ajax.request({
				url: './jd',
				method: 'POST',
				dataType: 'json',
				alert: false,
				data: {
					sid: $("#sid").val(),
					cmd: 'CLIENT_BPM_FORM_EXTENDBUTTON_EXEC',
					processInstId: $("#processInstId").val(),
					taskInstId: $("#taskInstId").val(),
					openState: $("#openState").val(),
					currentPage: $("#currentPage").val(),
					btnId: btnId,
					btnName: btname
				},
				ok: function (r) {
					if (window.btclickSuccess && typeof (window.btclickSuccess) == "function") {
						window.btclickSuccess(btname, r);
					} else {
						$.simpleAlert(没有找到函数, "info", 2000);
					}
					return false;
				},
				err: function (r) {
					if (window.btclickFailure && typeof (window.btclickFailure) == "function") {
						try {
							window.btclickFailure(btname, r);
						} catch (e) {
						}
					} else {
						var msg = 按钮 + "[" + btname + "]" + 执行异常;
						if (r.data && r.data.desc && r.data.desc.length > 0) {
							msg = r.data.desc;
						}
						$.simpleAlert(msg, "warning", 2000);
					}
					return false;
				}
			});
		} else {
			if (window.$("#simulation").val()) {
				$.simpleAlert(当前模式处于模拟测试模式或者表单模式不支持扩展按钮的操作, "info", 2000);
				return;
			}
			try {
				var data = {
					sid: $("#sid").val(),
					cmd: 'CLIENT_BPM_FORM_EXTENDBUTTON_EXEC',
					appId: $("#appId").val(),
					openState: $("#openState").val(),
					processInstId: $("#processInstId").val(),
					taskInstId: $("#taskInstId").val(),
					btnId: btnId,
					btnName: btname
				};
				var form = "";
				form += "<form action='./w' method='post' target='" + target + "' id='extendBtnFrm'>";
				for (var key in data) {
					if (data[key] != null) {
						form += "<input id='" + key + "' name='" + key + "' type='hidden' value='" + data[key] + "'/>";
					}
				}
				form += "</form>";
				if ($("form[id='extendBtnFrm']").length == 0) {
					$(document.body).append(form);
				}
				if (target == '_blank') {
					var t = features && features.t && features.t != '' ? features.t : btname;
					var w = parseInt(features && features.w && features.w != '' ? features.w : opDlgWidth);
					var h = parseInt(features && features.h && features.h != '' ? features.h : opDlgHeight);
					if ($("#isMobile").val() == "true") {
						$.mask();
						var div = $("<div id='mobile_extend_btn_action_page'></div>");
						var w = $(window).width() * 0.9;
						var h = $(window).height() * 0.9;
						var top = 50;
						var left = 20;
						div.css({
							"position": "absolute",
							"z-index": "200",
							"padding": "20px 5px 5px",
							"top": ($(window).height() - h) / 2 + "px",
							"left": ($(window).width() - w) / 2 + "px",
							"width": w,
							"height": h,
							"background-color": "white"
						});
						if ($("#mobile_extend_btn_action_page").length == 0) {
							$("#frmMain").after(div);
							var dialogClose = $("<div class='dlg-close'></div>").appendTo(div);
							dialogClose.on("click", function () {
								$.mask("close");
								div.hide();
								$("#mobile_extend_btn_action_page_frame").attr("src", "");
							});
							div.append("<iframe id='mobile_extend_btn_action_page_frame' name='mobile_extend_btn_action_page_frame' style='width:100%;height:100%;' frameborder='0'></iframe>");
						} else {
							$("#mobile_extend_btn_action_page").show();
						}
						extendBtnFrm.target = "mobile_extend_btn_action_page_frame";
					} else {
						$("#dialog_toolbar_extend_btn_action_area").css({
							height: h
						});
						$("#dialog_toolbar_extend_btn_action").dialog({
							title: t,
							width: w,
							model: true,
							onClose: function () {
								if (typeof (window.btnWinClose) == "function") {
									var retVal = window.btnWinClose(btname);
									if (retVal != undefined && retVal == false) {
										return false;
									}
								}
								$("#dialog_toolbar_extend_btn_action_page_frame").attr("src", "../commons/wait.htm");
								$("#BTN_Extend_Action").hide();
								$("#BTN_Extend_Close").hide();
							}
						});
						extendBtnFrm.target = "dialog_toolbar_extend_btn_action_page_frame";
					}
				} else {
					extendBtnFrm.target = target;
				}
				extendBtnFrm.submit();
				$("form[id='extendBtnFrm']").remove();
			} catch (e) {
				try {
					console.log(e);
				} catch (e) {
				}
			}
		}
	}
};
var AWSTaskExec = {
	showTransactDlg: function (processInstId, taskInstId, openState, currentPage) {
		$.simpleAlert("close");// 关掉“正在办理”的提示
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_TASK_TRANSACT&processInstId=" + processInstId + "&taskInstId=" + taskInstId + "&openState=" + openState + "&currentPage=" + currentPage + "&v=" + new Date().getTime();
		FormToolBarAction.openDialog(办理, url);
		$("#dialog_toolbar_action").hide();
	},
	alertMessage: function (processInstId, taskInstId, msg, type, callback) {
		$.simpleAlert("close");// 关掉“正在办理”的提示
		// AWSFormMainUI.enableButton();//发送成功后不启用按钮，反正要关闭了，同时防止二次提交
		if (type == undefined) {
			type = "ok";
		}
		var callbackFn = function () {// 先关闭，IE会报错
			if ($("#isMobile").val() != 'true') {
				$("#dialog_toolbar_action").children(".awsui-public-box-close").show();
				$("#dialog_toolbar_action").dialog("close");
			}
			try {
				callback();
			} catch (e) {
			}
		};
		var delay = 2000;
		if (msg.length > 30) {
			delay = 3000;
		}
		// 这里判断一下是否需要控制显示，使用$("#processDefId").val()可获取流程定义ID
		var processDefId = $("#processDefId").val();
		var isFind = false;
		if (window.formRuntimeParam.notAlertProcessDefIdArray == undefined) {
			window.formRuntimeParam.notAlertProcessDefIdArray = [];
		}
		for (var i = 0, j = window.formRuntimeParam.notAlertProcessDefIdArray.length; i < j; i++) {
			var pdId = window.formRuntimeParam.notAlertProcessDefIdArray[i];
			if (pdId != null && pdId == processDefId) {
				isFind = true;
				break;
			}
		}
		if (isFind) {
			callbackFn();
		} else {
			$.simpleAlert(msg, type, delay, {
				model: true,
				forceClose: true,
				callback: callbackFn
			});
		}
	},
	alertMessageAndCloseWindow: function (processInstId, taskInstId, msg, type) {
		if ($("#dialog_toolbar_action").is(":visible") && $("#dialog_toolbar_action_page_frame")[0].contentWindow.frmMain == undefined) {
			$("#dialog_toolbar_action").hide();
		}
		if (type && type.indexOf("serviceTask") > -1) {
			var serviceTaskId = type.split("|")[1];
			var processDefId = type.split("|")[2];
			//后台轮询系统任务是否完成
			$.simpleAlert(msg, "loading");
			setTimeout(function () {
				var result = AWSTaskExec.checkServiceTaskProgress(processDefId, serviceTaskId, false);
				if (!result.isComplete) {
					setTimeout(function () {
						var result1 = AWSTaskExec.checkServiceTaskProgress(processDefId, serviceTaskId, false);
						if (!result1.isComplete) {
							setTimeout(function () {
								AWSTaskExec.checkServiceTaskProgress(processDefId, serviceTaskId, true, taskInstId);
							}, 5000);
						} else {
							AWSTaskExec.handleServiceTaskComplete(processInstId, result1.nextTaskInstanceId, taskInstId);
						}
					}, 5000);
				} else {
					AWSTaskExec.handleServiceTaskComplete(processInstId, result.nextTaskInstanceId, taskInstId);
				}
			}, 3000);
		} else if (type && (type.indexOf("AutoOpen") > -1 || type.indexOf("userTask") > -1)) {
			var nextTaskInstanceId = taskInstId;
			if (type.indexOf("userTask") > -1) {
				nextTaskInstanceId = type.split("|")[1];
			}
			AWSTaskExec.handleServiceTaskComplete(processInstId, nextTaskInstanceId, taskInstId);
		} else {
			if (msg == '发送成功' && type == 'ok') {
				window.sendOkFlag = true;
			}
			this.alertMessage(processInstId, taskInstId, msg, type, function () {
				AWSFormMainAPI.refreshParentList(); // 调用DW的列表刷新
				AWSFormMainAPI.closeFormPage(processInstId, taskInstId);
				if (window.sendOkFlag) {
					disableAll();
				}
			});
		}
	},
	handleServiceTaskComplete: function (processInstId, nextTaskInstanceId, taskInstId) {
		if (nextTaskInstanceId != '') {
			processInstId = $("#processInstId").val();
			AWSFormMainAPI.refreshParentList(); // 调用DW的列表刷新
			if ($("#isMobile").val() != "true") {
				AWSFormMainAPI.closeFormPage(processInstId, taskInstId);
			}
			try {
				//打开新版工作箱表单
				AWSFormMainAPI.newWorkListShowTaskPage(processInstId,nextTaskInstanceId);
				parent.WorklistTaskEvent.openTask.showTaskPage(processInstId, nextTaskInstanceId, '1', 2, '');
			} catch (e) {
				try {
					parent.WorkbenchTaskEvent.openTask.showTaskPage(processInstId, nextTaskInstanceId, '1', 'todo', '');
				} catch (e) {
					window.location = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN&processInstId=" + processInstId + "&taskInstId=" + nextTaskInstanceId + "&openState=1";
				}
			}

		} else {
			AWSFormMainAPI.refreshParentList(); // 调用DW的列表刷新
			AWSFormMainAPI.closeFormPage(processInstId, taskInstId);
		}
	},
	checkServiceTaskProgress: function (processDefId, serviceTaskId, isLoop, taskInstId) {
		if (isLoop) {
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				async: false,
				dataType: "json",
				alert: false,
				data: {
					cmd: "CLIENT_BPM_WORKLIST_TASK_SERVICE_PROGRESS",
					sid: $("#sid").val(),
					serviceTaskId: serviceTaskId,
					processDefId: processDefId
				},
				success: function (data) {
					isComplete = data.data.isComplete;
					if (!isComplete) {
						setTimeout(function () {
							AWSTaskExec.checkServiceTaskProgress(processDefId, serviceTaskId, true);
						}, 10000);
					} else {
						AWSTaskExec.handleServiceTaskComplete(processInstId, data.data.nextTaskInstanceId, taskInstId);
					}
				}
			});
		} else {
			var result = {};
			result.isComplete = false;
			result.nextTaskInstanceId = "";
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				async: false,
				dataType: "json",
				alert: false,
				data: {
					cmd: "CLIENT_BPM_WORKLIST_TASK_SERVICE_PROGRESS",
					sid: $("#sid").val(),
					serviceTaskId: serviceTaskId,
					processDefId: processDefId
				},
				success: function (data) {
					result.isComplete = data.data.isComplete;
					result.nextTaskInstanceId = data.data.nextTaskInstanceId;
				}
			});
			return result;
		}
	},
	alertMessageNotCloseWindow: function (processInstId, taskInstId, msg) {
		$.simpleAlert("close");// 关掉“正在办理”的提示
		var errorMsg = "";
		var isBPMNErr = false;
		var isException = false;
		var isForbiddenException = false;
		// 判断msg是否是一个对象
		if (typeof (msg) == "object") {
			if (msg.data && msg.data.BPMNError === true) {
				isBPMNErr = true;
				errorMsg = msg.data.exceptionMsg;
			} else if (msg.data && msg.data.exceptionMsg != undefined) {
				isException = true;
				errorMsg = msg.data.exceptionMsg;
			} else if (msg.data && msg.data.AWSForbiddenException === true) {
				isForbiddenException = true;
				errorMsg = msg.data.exceptionMsg;
			}
			// 如果有横幅信息
			AWSFormUI.initBannerMsg(msg);
		}
		AWSFormMainUI.enableButton();
		var flag = "";
		if (processInstId.length > 36) {
			flag = processInstId.substring(36);
		}
		processInstId = processInstId.substring(0, 36);
		if (isForbiddenException) {
			$("#FormToolbar").find("button").hide();
			$("#FormTabPanel").find("a").hide();
			$("#FormTabPanel").height(34);
		}
		if (isBPMNErr) {
			$("#dialog_toolbar_action").children(".awsui-public-box-close").show();
			try {
				$("#dialog_toolbar_action").dialog("close");
			} catch (e) {
			}
			if (msg.data.alert) {
				if (errorMsg.indexOf("(") > -1) {
					// 去掉errorCode，很多吐槽这个，zhanghf
					errorMsg = errorMsg.substring(0, errorMsg.lastIndexOf("("));
				}
				awsui.MessageBox.alert(提示, errorMsg);
			}
			return;
		}
		if (isException) {
			$("#dialog_toolbar_action").children(".awsui-public-box-close").show();
			try {
				$("#dialog_toolbar_action").dialog("close");
			} catch (e) {
			}
			$.simpleAlert(errorMsg, "error", {
				model: true
			});
			return;
		}
		$("#dialog_toolbar_action").children(".awsui-public-box-close").show();
		try {
			$("#dialog_toolbar_action").dialog("close");
		} catch (e) {
		}
		// 错误情况处理
		$.simpleAlert(msg, "error", {
			model: true
		});
	},
	/**
	 * 当在办理时，使用form提交过程时，如果遇到要处理一个返回结构是Ajax的结果时，需要调用该函数
	 *
	 * @param {Object}
	 *            r 一个使用Ajax请求后的结构，标准ResponseObject结构
	 */
	handleAjaxRequestResult: function (r) {
		if (r.result == "ok") {
			AWSTaskExec.alertMessageAndCloseWindow(r.data.processInstId, r.data.taskInstId, r.msg, r.data.type);
		} else {
			// 错误情况处理
			$.simpleAlert("close");
			if (isMobile == undefined || isMobile == 'false' || isMobile == '') {
				AWSFormMainUI.enableButton();
				AWSTaskExec.alertMessageNotCloseWindow(r.data.processInstId, r.data.taskInstId, r.msg);
			} else {
				$.simpleAlert(r.msg, r.result);
			}
		}
	}
};
var FormAdvanced = {
	// 网格数据字典(多选)
	gridDicOk: function () {
		saveGridDict();
	},
	// 树形数据字典保存
	saveTreeOuter: function () {
		saveTreeOuter();
	},
	// 保存任务列表
	saveTask: function () {
		saveTaskOuter();
	},
	// 保存手机
	mobileAddressSave: function () {
		mobileAddressSaveOuter();
	},
	// 手机参考录入插入数据
	mobileInsertRow: function () {
		insertRowOuter();
	},
	// 取消按钮动作
	cancelBtn: function () {
		cancelBtn();
	},
	// 取消按钮动作
	mobileCancelSubBtn: function () {
		cancelSub();
	},
	// 检测当前元素是否在二级页面上
	isSecond: function (boItemName) {
		var isSecond = false;
		$('#pageFrame').contents().find("div[id^='_div']").each(function () {
			var hide = $(this).is("hidden");
			if (!hide) {
				return true;
			}
		});
		return isSecond;
	}
};
/**
 * 表单界面相关的方法
 */
var relateFormTarget;
var AWSFormUI = {
	/*
	* boDefId 源字段 bo模型id
	* formDefId 连接目标表单id
	* value  源字段值
	* boItemDefId 源字段id
	* url 自定义表单外链
	* */
	findTarget: function (num, targetTmp) {
		num++;
		if (num > 15) {
			relateFormTarget = window.parent;
			return false;
		}
		if (targetTmp.homePageId && targetTmp.firstPageId) {
			relateFormTarget = targetTmp;
			return false;
		} else if (targetTmp.forceChangePwd) {
			relateFormTarget = targetTmp;
			return false;
		} else {
			AWSFormUI.findTarget(num, targetTmp.parent);
		}
	},
	gotoRelateForm: function (boDefId, formDefId, value, boItemDefId, url, barTitle, barWidth, isMobile, isSplit) {
		if (value.indexOf("error_not_find_") > -1) {
			$.simpleAlert("未找到关联表单", "info");
			return false;
		}
		if (url != undefined && url != '') {
			url = unescape(url);
			if (isMobile) {
                var head = window.location.href.substring(0, window.location.href.indexOf("/w"));
                if (window.location.href.indexOf("/or") > -1) {
                    head = window.location.href.substring(0, window.location.href.indexOf("/or"));
                }
                url = url.replace("./", head + "/");
				if (navigator.userAgent.toLowerCase().indexOf("awsmobileportal") != -1) {
					awsWebview.openWebview(url, true);
				} else if (window.dd || window.dingtalk) {
					dd.biz.util.openLink({
						url: url,//要打开链接的地址
						onSuccess: function (result) {
							/**/
						},
						onFail: function (err) {
						}
					});
				} else if ($.browser.isFeishu) {
					if ($("#isMainForm").val() == "false") {
						parent.h5sdk.ready(function () {
							parent.h5sdk.biz.util.openLink({
								url: url,
								title: ""
							});
						});
					} else {
						window.h5sdk.ready(function () {
							window.h5sdk.biz.util.openLink({
								url: url,
								title: ""
							});
						});
					}
				} else {
					window.open(url);
				}
			} else {
				if (window.name == 'bo_url_form_side_iframe') {
					window.open(url);
				} else {
					var topZone = "hide";
					if (url.indexOf("http://") > -1 || url.indexOf("https://") > -1) {
						topZone = "show";
					}
					if ($("#aws-sidebar-zone", window.top.document).length > 0) {
						$("#aws-sidebar-zone", window.top.document).remove();
					}
					AWSFormUI.findTarget(0, window.parent);
					$.openSidebar({
						url: url,
						title: barTitle,
						width: barWidth,
						isMode: false,
						duration: "slow",
						color: "#fff",
						parent: relateFormTarget,
						iframeId: "bo_url_form_side_iframe",
						topZone: topZone,
						right: true,
						complete: function () {
							if (topZone == "hide") {
								$(".awsui-iconfont.awsui-sidebar-operate", window.top.document).css({
									"top": "9px"
								});
								try {
									var formToolbar = $("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('FormToolbar');
									var AWSRowPageToolbar = $("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('AWSRowPageToolbar');
									if (formToolbar == null && AWSRowPageToolbar == null) {
										setTimeout(function () {
											if ($("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('FormToolbar') != null) {
												$("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('FormToolbar').style.cssText = 'padding-right:20px !important';
											} else if ($("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('AWSRowPageToolbar') != null) {
												$("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('AWSRowPageToolbar').style.cssText = 'padding-right:20px !important';
											}
										}, 800);
									} else {
										if ($("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('FormToolbar') != null) {
											$("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('FormToolbar').style.cssText = 'padding-right:20px !important';
										} else if ($("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('AWSRowPageToolbar') != null) {
											$("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('AWSRowPageToolbar').style.cssText = 'padding-right:20px !important';
										}
									}
								} catch (e) {
								}
							}
						},
						closeCallback: function () {
							var sss = "";
						}
					});
				}
			}
		} else {
			awsui.ajax.request({
				url: './jd',
				type: 'POST',
				dataType: 'json',
				alert: true,
				data: {
					sid: $("#sid").val(),
					cmd: 'CLIENT_BPM_FORM_OPEN_RELATE_FORM',
					formDefId: formDefId,
					boItemDefId: boItemDefId,
					value: value,
					boDefId: boDefId,
					isSplit: isSplit
				},
				success: function (r) {
					if (r.data) {
						var url = r.data.url;
						if (url != undefined) {
							if (url == "noauthor") {
								$.simpleAlert("无权访问该表单", "info");
							} else {
								if (isMobile) {
                                    var head = window.location.href.substring(0, window.location.href.indexOf("/w"));
                                    if (window.location.href.indexOf("/or") > -1) {
                                        head = window.location.href.substring(0, window.location.href.indexOf("/or"));
                                    }
                                    url = url.replace("./", head + "/");
									if (navigator.userAgent.toLowerCase().indexOf("awsmobileportal") != -1) {
										awsWebview.openWebview(url, true);
									} else if (window.dd || window.dingtalk) {
										dd.biz.util.openLink({
											url: url,//要打开链接的地址
											onSuccess: function (result) {
												/**/
											},
											onFail: function (err) {
											}
										});
									} else if ($.browser.isFeishu) {
										if ($("#isMainForm").val() == "false") {
											parent.h5sdk.ready(function () {
												parent.h5sdk.biz.util.openLink({
													url: url,
													title: ""
												});
											});
										} else {
											window.h5sdk.ready(function () {
												window.h5sdk.biz.util.openLink({
													url: url,
													title: ""
												});
											});
										}
									} else {
										window.open(url);
									}
									// awsWebview.openWebview(url, true);
								} else {
									if ("sideBarWin" == r.data.winPosition && window.name != 'bo_url_form_side_iframe') {
										var topZone = "hide";
										if (url.indexOf("http://") > -1 || url.indexOf("https://") > -1) {
											topZone = "show";
										}
										if ($("#aws-sidebar-zone", window.top.document).length > 0) {
											$("#aws-sidebar-zone", window.top.document).remove();
										}
										AWSFormUI.findTarget(0, window.parent);
										$.openSidebar({
											url: url,
											title: r.data.barTitle,
											width: r.data.barWidth,
											isMode: false,
											duration: "slow",
											color: "#fff",
											parent: relateFormTarget,
											iframeId: "bo_url_form_side_iframe",
											topZone: topZone,
											right: true,
											complete: function () {
												if (topZone == "hide") {
													$(".awsui-iconfont.awsui-sidebar-operate", window.top.document).css({
														"top": "9px"
													});
													try {
														var formToolbar = $("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('FormToolbar');
														var AWSRowPageToolbar = $("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('AWSRowPageToolbar');
														if (formToolbar == null && AWSRowPageToolbar == null) {
															setTimeout(function () {
																if ($("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('FormToolbar') != null) {
																	$("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('FormToolbar').style.cssText = 'padding-right:20px !important';
																} else if ($("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('AWSRowPageToolbar') != null) {
																	$("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('AWSRowPageToolbar').style.cssText = 'padding-right:20px !important';
																}
															}, 800);
														} else {
															if ($("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('FormToolbar') != null) {
																$("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('FormToolbar').style.cssText = 'padding-right:20px !important';
															} else if ($("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('AWSRowPageToolbar') != null) {
																$("#bo_url_form_side_iframe", window.top.document)[0].contentWindow.document.getElementById('AWSRowPageToolbar').style.cssText = 'padding-right:20px !important';
															}
														}
													} catch (e) {
													}
												}
											},
											closeCallback: function () {
												var sss = "";
											}
										});
									} else {
										window.open(url);
									}
								}
							}
						} else {
							$.simpleAlert("未找到关联表单", "info");
						}
					}
				},
				error: function () {
				}
			});
		}
	},
	initUI: function () {
		// 如果是url表单，则计算表单的高度重新定义表单高度
		if ($("#isURLForm").val() == "true") {
			var styH = $("#table_container #urlFormIframe")[0].attributes.style.value;
			if (styH.indexOf("height: 100%") > -1 || styH.indexOf("height:100%") > -1) {
				if ($("#isMobile").val() != 'true') {
					$("#table_container #urlFormIframe").height(window.innerHeight - 145);
				} else {
					$("#table_container #urlFormIframe").height(window.innerHeight - 53);
				}
			}
		}
		// 如果父页面的返回方法可用，显示页面返回按钮
		var isDisplayReturn = false;
		try {
			// 工作台和工作箱的场景
			if ((parent.parent.WorkbenchContentEvent || parent.parent.WorklistContentEvent) && parent.parent.viewType == null) {
				isDisplayReturn = true;
				if (parent.isDelegationPage === true) {
					isDisplayReturn = false;
				}
			}
		} catch (e) {
		}
		//新版工作箱展示返回按钮以及标题
		try {
			if(parent.newWorkListPageClose){
				isDisplayReturn = true;
			}
		}catch (e) {
		}
		try {
			if (parent.$("div.awsui-sidebar").length > 0 && parent.$("div.awsui-sidebar-content-container").length > 0 && parent.$("#guess_sidebar_frameId").length == 0) {
				isDisplayReturn = false;
			}
		} catch (e) {
		}
		//二维码数据链处理
		AWSFormUI.qrCodeLinkRender();
		//金格插件不在tab页签时的初始化动作
		try {
			if ($("#iweboffice").length > 0 && ($(".aws-form-ux-tab-content").length == 0 || $(".aws-form-ux-tab-content").find("#iweboffice").length == 0)) {
				if (window.loadWebOffice) {
					window.loadWebOffice();
				}
			}
		} catch (e) {
			console.log(e);
		}
		try {
			if (isDisplayReturn) {
				$("#FormReturnZone").show();
				if (parent.parent.$("#nav").find("li.active").attr("boxname") == "startUp") {
					//流程中心发起流程页面任务办理后关闭
					//$("#returnButton").attr("onclick", "parent.location.reload();");
					$("#returnButton").attr("onclick", "parent.returnPage.returnStartupPage();");
				} else {
					var onclick = parent.parent.WorkbenchContentEvent ? "parent.parent.WorkbenchContentEvent.contentEvent.returnTaskListPage();" : "parent.parent.WorklistContentEvent.contentEvent.returnTaskListPage();";
					$("#returnButton").attr("onclick", onclick);
				}
			}
		} catch (e) {
		}
		//新版工作箱返回按钮
		try {
			if(isDisplayReturn){
				if(parent.newWorkListPageClose){
					var onclick = "parent.newWorkListPageClose();"
					$("#returnButton").attr("onclick", onclick);
				}
			}
		}catch (e) {
		}
		if ($("#commentFilesBtn").length == 0 && $("#commentsDatasBtn").length > 0) {
			$("#commentsDatasBtn").next().hide();
		}
		try {
			// 如果iframe是由报表钻取而来，显示返回按钮
			var iframe = parent.$("#report-to-form-frame");
			if (!isDisplayReturn && iframe.length == 1) {
				$("#FormReturnZone").show();
				var onclick = function () {
					parent.$(".metro-main-frame").show();
					parent.$("#report-to-form-frame").remove(); // 删除表单
				};
				$("#returnButton").off("click").on("click", onclick);
			}
		} catch (e) {
		}
		try {
			// 单独的iframe发起的的流程 显示返回按钮   工作台  新建流程页面
			var iframe = parent.$(".workbench-createproc-iframe");
			if (!isDisplayReturn && iframe.length == 1) {
				$("#FormReturnZone").show();
				var onclick = function () {
					parent.location.reload();
				};
				$("#returnButton").off("click").on("click", onclick);
			}
		} catch (e) {
		}
		try {
			// 如果是新窗口打开的，刷新父页面
			if (window.opener.parent.newProcessInstOpenStyle == 'newwindow') {
				window.opener.parent.WorklistContentEvent.contentEvent.refreshTask();
				if (!isDisplayReturn) {
					$("#FormReturnZone #returnButton").hide();
					$("#FormReturnZone").show();
				}
			} else if (inFrame == null && !isDisplayReturn) {
				$("#FormReturnZone #returnButton").hide();
				$("#FormReturnZone").show();
			}
		} catch (e) {
		}
		// 处理新工具栏
		if ($("#isMainForm").val() == "true") {
			var mainToolbar = $("#mainToolbar");
			if (mainToolbar.length == 0) {
				$("body").attr("style", "margin-top: 0 !important;");
			}
		} else {
            try {
                parent.enableAll();
            } catch (e) {
                enableAll();
            }
			// 普通子表页面中的逻辑处理
			// 如果侧边栏方式打开时，子表打开时，将标题显示到侧边栏上
			var gridTitle = $("#GridPageTitle");
			var side = "";
            try {
                side = parent.$("#side_c_m_page");
            } catch (e) {
                side = $("#side_c_m_page");
            }
			var sideOp = parent.$(".aws-form-side-operate");
			var sideTitle = parent.$(".aws-form-side-title");
			if (gridTitle.length == 0) {
				gridTitle = $("#aws-form-titlebg");
			}
			var dlg = parent.$("#dialog_c_m_page");
			if (gridTitle.length > 0 && side.is(":visible")) {
				gridTitle.hide();
				var gridToolbar;
				if ($("#AWSRowPageToolbar").length > 0) {
					gridToolbar = $("#AWSRowPageToolbar")
				}
				if ($(".awsui-toolbar").length > 0) {
					gridToolbar = $("div[class^='awsui-toolbar']").not("div[class*='aws-form-common-grid-toolbar']"); //优化选择器
				}
				if (gridToolbar) {
					gridToolbar.css("cssText", "padding-right : 20px !important;");
					gridToolbar.css({
						"width": $(window).width(),
						"float": "right",
						"background": "#ffffff"
					});
					gridToolbar.find("#FORM_S_BTN_BACK").removeClass("align-left");
					var td = gridTitle.find("td");
					if (td.text() != "") {
						var sideTitle = side.find(".aws-form-side-title");
						sideTitle.text(td.text());
						sideTitle.width(side.width() - 400);
						sideTitle.css("background", "");//Bug #54423 6.3.2.0828 子表侧边栏字段必填提示显示被遮挡
					}
				}
			} else if (gridTitle.length > 0 && dlg.is(":visible")) {
				gridTitle.hide();
				var td = gridTitle.find("td");
				if (td.text() != "") {
					dlg.find(".dlg-title").text(td.text());
				}
			}
			AWSFormUI.setFormCommonGridPageHeight();
			parent.$("#side_c_m_page .aws-form-side-content-container").preventScroll();
			parent.$("#dialog_c_m_page .dialog_c_m_page_frame").preventScroll();
			// IE下滑轮事件优化
			if (navigator.userAgent.toLowerCase().indexOf("edge") > -1 || !!window.ActiveXObject || "ActiveXObject" in window) {
				var $obj = $("body");
				$obj.on("mousewheel.ak DOMMouseScroll.ak", function (e) {
					if (e.deltaY > 0) {
						this.scrollTop -= 18;
						window.event.returnValue = false;
						return false;
					}
					if (e.deltaY < 0) {
						this.scrollTop += 18;
						window.event.returnValue = false;
						return false;
					}
				});
			}
		}
		//记录子表旧数据
		//初始化表单历史记录
		try {
			if ($(".formDataHistory").length > 0) {
				$(".formDataHistory").each(function () {
					if ($(this).is(':visible') && !($(this).parent().hasClass('.aws-form-ux-tab-item') && $(this).parent().hasClass('show')) && !($(this).parent().hasClass('.aws-form-ux-accordion-item') && $(this).parent().parent().prev().hasClass('current'))) {
						AWSFormMainUtil.initHistoryData($(this), false);
					}
				});
				$(".formDataHistory").off("scroll").on("scroll", function (e) {
					var sum = this.scrollHeight;
					if (sum <= $(this).scrollTop() + $(this).height() + 30 && $(this).find(".historyover").length == 0) {
						AWSFormMainUtil.initHistoryData($(this), false);
					}
				});
			}
		} catch (e) {
		}
		try {
			if (parent.$("#favoriteViewFavoriteId").hasClass("delete")) {
				$("#formFavorite").hide();
				$("#cancelFormFavorite").hide();
			}
		} catch (e) {
		}
		if ($("#securityLayer").length > 0) {
			$("#securityLayer").height(27);
			$("#securityLayer").parent().height(21);
		}
		//初始化表单中的dw视图窗口
		$('.urlFrameContainer').each(function () {
			var height = $(this).height();
			if (height < 400) {
				$(this).css({
					overflow: 'hidden',
					overflowY: 'auto'
				});
			}
			var url = $(this).attr('framesrc');
			if (url != undefined) {
				url = url.replace('@sid', $("#sid").val());
				$(this).find('iframe').attr('src', encodeURI(url));
				$(this).find('.dwTempContent').hide();
			} else {
				$(this).find('.dwTempContent').show();
			}
		});
		// 初始化工具条，包括对齐，上下位置
		AWSFormUI.initMainFormToolbar();
		if ($("#isURLForm").val() == "false") {// 非URL表单时，再处理保存按钮的显隐
			// 如果只读，隐藏保存按钮，此场景出现在多表单切换表单时会出现
			var readonly = $("#readonly").val();
			if (readonly == "true") {
				if ($("#isMobile").val() == "false") {
					if ($("#uiHasEditable").val() != "true") {
						$("#BTN_SAVE").hide();
					}
				} else {
					$("#BTN_SAVE").parent().remove();
				}
			}
		}
		// PC表单中，判断表格列的信息宽度
		var isPrint = window.printReport != undefined;
		if ($("#isMobile").val() == "false" && isPrint == false) {
			var columnCnt = 0;
			if ($("#table_container").length > 0) {
				columnCnt = $("#table_container").children("colgroup").children("col").length;
			}
			if (columnCnt == 6) {// 3列内容设置最小宽度
				$("#aws-form-maintable").css({
					"min-width": "900px"
				});
			} else if (columnCnt == 8) {// 4列内容设置最小宽度
				$("#aws-form-maintable").css({
					"min-width": "1200px"
				});
			}
		}
		// 处理表单上文本框的宽度
		AWSFormUI.initFormAllInput();
		// 处理表单的Logo元素
		AWSFormUI.initFormLogoImg();
		// 处理分组的只读的情况，让其左右没有空白边距
		AWSFormUI.initGroupTableStyle();
		// 检查隐藏的字段，以便隐藏该字段的标题，或者是整行隐藏
		AWSFormUI.checkHiddenUI();
		// 返回按钮的标题的宽度处理
		AWSFormUI.setToolbarTitleWidth();
		// 初始化横幅信息，如果存在
		if (window.bannerMsg) {
			AWSFormUI.initBannerMsg(bannerMsg);
		}
		// 检测Ajax子表的工具条是不是没有可见的按钮，没有话的隐藏工具条
		if (window.AWSGrid && $("#readonly").val() == "true") {
			setTimeout("AWSGrid.checkToolbar()", 100);// 防止项目上给工具条增加按钮，确保在最后执行，可适当调整时间
		}
	},
	initMobileUI: function () {
		if ($("#isMobile").val() == "false") {
			return;
		}
		try {
			//自定义审核菜单隐藏
			commentOptionCustom.customCommentHide();
		} catch (e) {
		}
		try {
			mui.init();
			mui.os.plus = false;
		} catch (e) {
		}
		try {
			// if (window.taskTitle) {
			// 	awsWebview.setTitle(window.taskTitle);
			// } else {
			// 	awsWebview.setTitle(document.title);
			// }
		} catch (e) {
		}
		//移动表单状态logo位置
		if ($("#FORM_STATE_LOGO").length > 0) {
			$('body').append($("#FORM_STATE_LOGO"));
			if (isMobile || isMobile == 'true') {
				$("#FORM_STATE_LOGO").css("margin-top", "0px");
			}
		}
		try {
			var win = window;
			if (!window.addressChangeRender) {
				win = parent;
			}
			if (win.addressChangeRender && typeof win.addressChangeRender == "function") {
				win.addressChangeRender("readonly", $("input[componentid='AWSUI.Address']"));
			}
		} catch (e) {
		}
		try {
			if ($.browser.isAndroid) {
				window.addEventListener('resize', function () {
					if (document.activeElement.tagName == 'INPUT' || document.activeElement.tagName == 'TEXTAREA') {
						var obj = $(document.activeElement);
						if (obj.attr("type") == 'search' && (obj.attr("id") == 'searcher' || obj.attr("id") == 'searchPerson')) {
							return false;
						}
						//hul Android关联流程任务UIsearch异常特殊处理
						if (obj.attr("type") == 'text' && (obj.attr("id") == 'searcher' || obj.attr("id") == 'searchPerson' || obj.attr("id") == 'filterSearcher')) {
							return false;
						}
						window.setTimeout(function () {
							document.activeElement.scrollIntoView(true);
						}, 10);
					}
					if ($("#window-mask").length > 0) {
						$("#window-mask").height($(window).height());
					}
				})
			}
		} catch (e) {
		}
		//只读地址不图标在ios中显示靠上了
		var addressu = window.navigator.userAgent;
		if (addressu.indexOf("iPhone") > -1 || addressu.indexOf("iOS") > -1) {
			$("input[componentid$=Address]").each(function () {
				var id = $(this).attr("id");
				var pnode = $(this).parent();
				if (pnode.parent().attr('id') == "Label_" + id + "_Readonly" && pnode.find(".awsui-item-icon").length > 0) {
					pnode.find(".awsui-item-icon").css({
						position: "relative",
						top: '3px'
					})
				}
			});
		}
		if ($("#isMainForm").val() == "false") {
			var mobilePrevId = $("#mobilePrevId").val();
			var mobileNextId = $("#mobileNextId").val();
			// if (mobilePrevId != '' || mobileNextId != '') {
			// 	$("#nextOrPrevDiv").show();
			// }
			//删除子表的工具条，已经挪到下方
			$("#AWSRowPageToolbar").remove();
			$("#FormGridRowPage").css({"margin-top": "0", "margin-bottom": "0"});
			//添加新建按钮
			if ($("#aws-form-grid-add").attr("display") == "visible") {
				var addSvg = "<svg t=\"1527398362376\" class=\"icon\" style=\"\" viewBox=\"0 0 1024 1024\" version=\"1.1\"  p-id=\"1034\"><path d=\"M512 0C229.248 0 0 229.248 0 512c0 282.688 229.248 512 512 512 282.752 0 512-229.312 512-512C1024 229.248 794.752 0 512 0zM768 535.296 535.232 535.296 535.232 768 488.768 768 488.768 535.296 256 535.296 256 488.704l232.768 0L488.768 256l46.528 0 0 232.704L768 488.704 768 535.296z\" p-id=\"1035\" fill=\"#1296db\"></path></svg>";
				$("#aws-form-grid-add").append(addSvg);
				$("#aws-form-grid-add").addClass("form-grid-mobile-add-btn");
				$("#aws-form-grid-add").show();
			}
			if ($.browser.isAWSMobilePortalApp) {
				if ($("#readonly").val() == "true") {
					$("#aws-form-container").css("padding-bottom", "50px");
				}
				$("#aws-form-container").css({"margin-bottom": "74px"});
			} else {
				var height = $(window).height() - 74;
				var selector = "#aws-form-container";
				$(selector).height(height);
				$(selector).css({
					"overflow": "auto",
					"-webkit-overflow-scrolling": "touch"
				});
			}
			//上一条下一条动作实现
			var goNextOrPrev = function (type, id) {
				if (AWSFormUtil.checkModifyState()) {
					$.simpleAlert(请先保存表单数据, "info");
					return;
				}
				var mainFormData = unescape($("#mainFormData").val() == null ? "" : $("#mainFormData").val());
				AWSCommonGrid.openRowDataByNav(id)
				// var params = {
				// 	sid: $("#sid").val(),
				// 	cmd: "CLIENT_BPM_FORM_PAGE_S_COMMONGRID_OPEN_ROWDATA",
				// 	processInstId: $("#processInstId").val(),
				// 	taskInstId: $("#taskInstId").val(),
				// 	openState: $("#openState").val(),
				// 	currentPage: $("#currentPage").val(),
				// 	formItemDefId: $("#formItemDefId").val(),
				// 	rowBoId: id,
				// 	boId: $("#boId").val(),
				// 	prevBoId: $("#prevBoId").val(),
				// 	isDetail: $("#isDetail").val(),
				// 	mainFormData: mainFormData
				// };
				// openUrlBySelf(params);
			};
			if (mobilePrevId != '') {
				$("#mobilePrevSpan").show();
				$("#mobilePrevSpan").off("tap").on("tap", function () {
					goNextOrPrev("prev", mobilePrevId);
				});
			}
			if (mobileNextId != '') {
				$("#mobileNextSpan").show();
				$("#mobileNextSpan").off("tap").on("tap", function () {
					goNextOrPrev("next", mobileNextId);
				});
			}
			if ($("#subFormSaveButtons").children(".mui-tab-item:visible").length == 0) {
				$("#subFormSaveButtons").parent().hide();
				$("#aws-form-container").css("padding-bottom", "0");
			}
		}//判断是否子表的代码结束
		if (typeof mobileSecurityHtml != 'undefined' && mobileSecurityHtml != '') {
			$("body").prepend(mobileSecurityHtml);
			$("#securityLayer").parent().find(".mui-icon-span").css("padding-top", "1px");
			$("select[name='securityLayer']").on("change", function () {
				var securityLayer = $(this).val();
				if (AWSFormMainUtil.checkMainLevel != undefined && !AWSFormMainUtil.checkMainLevel(securityLayer, e)) {
					$(this).val(AWSFormMainUtil.maxFileSecurityLevel);
					return false;
				}
				AWSFormMainUtil.setSecurity(securityLayer);
				return false;
			});
		}
		if ($("#simulation").val() == "true") {//如果是模拟页面，把最小宽度去掉
			$(".aws-form-ux-container").css("min-width", "initial");
		}
		var isShowGroupchat = $("#isShowGroupchat").val();
		var transactSingleTap = $("#transactSingleTap").val();
		if ($("#parentTaskInstId").val() != '00000000-0000-0000-0000-000000000000' && isShowGroupchat == 'true') {
			$("#mobile-weixin-message").show();
			$("#mobile-weixin-message").off("tap").on("tap", function () {
				var processInstId = $("#processInstId").val();
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					dataType: "json",
					alert: false,
					data: {
						cmd: "com.actionsoft.apps.wechat.groupchat",
						sid: $("#sid").val(),
						processInstId: $("#processInstId").val()
					},
					success: function (r) {
						if (r.result == "ok") {
							$.simpleAlert(r.msg, "info");
						} else {
							$.simpleAlert(r.msg, "error");
						}
					}
				});
			});
		}
		$("#returnMobileButton").off("tap").on('tap', function (e) {
			var taskInstId = $("#taskInstId").val();
			var processInstId = $("#processInstId").val();
			var processDefId = $("#processDefId").val();
			var userTaskDefId = $("#userTaskDefId").val();
			var isParallelTask = $("#isParallelTask").val();
			var parentProcessInstId = $("#parentProcessInstId").val();
			var parentTaskInstId = $("#parentTaskInstId").val();
			// 此处处理清理数据的工作
			// 包括新建的没有业务数据的流程实例，清理BO附件表中的临时数据
			if ($("#sid").val().length != 36) {
				return;
			}
			if ($("#isCreate").val() == "false") {
				return;
			}
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				async: false,
				dataType: "json",
				alert: false,
				data: {
					cmd: "CLIENT_BPM_WORKLIST_TASK_NOBO_REMOVE",
					sid: $("#sid").val(),
					processInstId: processInstId,
					taskInstId: taskInstId,
					processDefId: processDefId,
					userTaskDefId: userTaskDefId,
					isParallelTask: isParallelTask,
					parentProcessInstId: parentProcessInstId,
					parentTaskInstId: parentTaskInstId
				},
				success: function (data) {
					var listType = getCookie("mobile-weixin-list-mobile");
					if (listType == undefined) {
						listType = "todo";
					}
					var openState = $("#openState").val();
					var cmd = "com.actionsoft.apps.workbench_mobile_list_page";
					// if(listType=='history' && openState=='2'){
					// cmd="com.actionsoft.apps.workbench_mobile_havetodo_list_page";
					// }else if(listType=='draft'){
					// cmd="com.actionsoft.apps.workbench_mobile_draft_list_page";
					// }
					window.location.href = './w?sid=' + $("#sid").val() + '&cmd=' + cmd + "&listType=" + listType + "&displayNav=show";
				}
			});
		});
		// 新代码下面两行注释
		//$("#BTN_DEL_TASK").addClass("mui-btn-task-zuofei");
		//$("#BTN_SAVE").addClass("mui-btn-task-save");
		if ($("#BTN_SAVE").hasClass("hide")) {
			$("#BTN_SAVE").parent().hide();
		}
		//审批意见在工具栏是 隐藏
		if ($("#transactSingleTap").val() == 'true' && $("#mobileCommentOpenDialog").val() == '2') {
			var msgObj = $("#ActionsoftCommentZone #msg");
			if (msgObj.css('display') == 'none') {
				$("#ActionsoftCommentZone").attr('msgStatus', "hidden");
			} else {
				$("#ActionsoftCommentZone").attr('msgStatus', "show");
			}
			if (msgObj.parent().hasClass('requiredMobile')) {
				$("#ActionsoftCommentZone").attr('msgRequired', "required");
				msgObj.parent().remove();
			} else {
				msgObj.remove();
			}
			if ($("#commentFilesBtn").length > 0) {
				$("#commentFilesBtn").parent().css("border-top", "0px");
				$("#commentFilesBtn").parent().hide();
				if ($("#commentFilesBtn").parent().parent().hasClass("requiredMobile")) {
					$("#commentFilesBtn").parent().parent().hide();
					$("#commentFilesBtn").parent().parent().css("display", "inline-block");
					$("#commentFilesBtn").parent().parent().css("width", "100%");
				}
				$("#DOM_AWS_OPINION_MSG_FilesDiv").hide();
			}
			if ($("#auditMenuTable").css('display') == 'none') {
				$("#ActionsoftCommentZone").hide();
				$("#ActionsoftCommentZone").prev().hide();
			}
		}
		// 审批意见库代码
		if ($("#commentsDatasBtn").length > 0) {
			$('#commentsDatasBtn').off('tap').on('tap', function () {
				var html = "";
				html += '<html>';
				html += '<head>';
				html += '<title>loading...</title>';
				html += '<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">';
				html += '</head>';
				html += '<body>';
				html += '<p>&nbsp;</p>';
				html += '<p align="center"><img src="../commons/img/waiting.gif" style="width:40px;"></p>';
				html += '<p>&nbsp;</p>';
				html += "<form action='./w' method='post' target='_self' id='commentsLibForm'>";
				html += "<input id='sid' name='sid' type='hidden' value='" + $('#sid').val() + "'/>";
				html += "<input id='cmd' name='cmd' type='hidden' value='CLIENT_MOBILE_COMMENTSLIB_OPEN'/>";
				html += "<input id='taskInstId' name='taskInstId' type='hidden' value='" + $('#taskInstId').val() + "'/>";
				html += "<input id='keyWord' name='keyWord' type='hidden' value='" + $('input[name=commentOption]:checked').val() + "'/>";
				html += "</form>";
				html += '</body>';
				html += '</html>';
				var html2 = "<div id='commentsLibContentDiv' style='width:100%;height:100%;' style='background:blue;' ><iframe scrolling='no'  id='commentsLibIframe' frameborder=0  style='width:100%;height:100%;overflow:hidden;' ></iframe></div>";
				mobileChooseDivShow.openMobileDialog();
				parent.$("#boItemNameSearch_div").show();
				parent.$("#boItemNameSearch_div").html(html2);
				document.getElementById('commentsLibIframe').contentWindow.document.write(html);
				document.getElementById('commentsLibIframe').contentWindow.document.getElementById("commentsLibForm").submit();
			});
		}
		//兼容旧版本
		if ($("#commentsLibDiv").length > 0) {
			$('#commentsLibDiv').off('tap').on('tap', function () {
				var html = "";
				html += '<html>';
				html += '<head>';
				html += '<title>loading...</title>';
				html += '<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">';
				html += '</head>';
				html += '<body>';
				html += '<p>&nbsp;</p>';
				html += '<p align="center"><img src="../commons/img/waiting.gif" style="width:40px;"></p>';
				html += '<p>&nbsp;</p>';
				html += "<form action='./w' method='post' target='_self' id='commentsLibForm'>";
				html += "<input id='sid' name='sid' type='hidden' value='" + $('#sid').val() + "'/>";
				html += "<input id='cmd' name='cmd' type='hidden' value='CLIENT_OLD_MOBILE_COMMENTSLIB_OPEN'/>";
				html += "<input id='taskInstId' name='taskInstId' type='hidden' value='" + $('#taskInstId').val() + "'/>";
				html += "</form>";
				html += '</body>';
				html += '</html>';
				var html2 = "<div id='commentsLibContentDiv' style='width:100%;height:100%;' style='background:blue;' ><iframe scrolling='no'  id='commentsLibIframe' frameborder=0  style='width:100%;height:100%;overflow:hidden;' ></iframe></div>";
				mobileChooseDivShow.openMobileDialog();
				parent.$("#boItemNameSearch_div").show();
				parent.$("#boItemNameSearch_div").html(html2);
				document.getElementById('commentsLibIframe').contentWindow.document.write(html);
				document.getElementById('commentsLibIframe').contentWindow.document.getElementById("commentsLibForm").submit();
			});
		}
		if ($('input[name=commentOption]').length > 0 && $("#isMobile").val() == "true") {//pc端
			$("input[type=radio][name=commentOption]").off('click').on('click', function () {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					dataType: "json",
					data: {
						sid: $("#sid").val(),
						keyWord: $('input[name=commentOption]:checked').val(),
						taskInstId: $("#taskInstId").val(),
						cmd: "CLIENT_MOBILE_COMMENTSLIB_OPEN_AJAX",
					},
					success: function (data) {
						var keyWord = $('input[name=commentOption]:checked').val();
						var count = 0;
						if (data.length != undefined) {
							for (var m = 0; m < data.length; m++) {
								var lib = data[m]["lib"];
								var newLib = [];
								for (var j = 0; j < lib.length; j++) {
									var menus = lib[j]["menus"];
									var check = false;
									if (menus) {
										var menusArr = menus.split(",");
										for (var n = 0; n < menusArr.length; n++) {
											if (keyWord == menusArr[n]) {
												check = true;
												break;
											}
										}
									}
									if (check) {
										newLib.push(lib[j]);
									}
								}
								if (newLib.length > 0) {
									count++;
								}
							}
						}
						if (count == 0) {
							$("#ActionsoftCommentZone .mobileComment").hide();
						} else {
							$("#ActionsoftCommentZone .mobileComment").show();
						}
					}
				});
			});
		}
		// 新代码判断方式
		if ($("input[name='commentOption']").length > 0 && ($("#commentPositionType").val() == "2" || transactSingleTap == 'true')) {
		// 旧代码判断方式
		/*if ($("input[name='commentOption']").length > 0 && ($("#BTN_TRANSACT").length > 0 || $("#commentPositionType").val() == "2") && transactSingleTap == 'true') {*/
			$("#BTN_TRANSACT").parent().remove();
			if ($("input[name='commentOption']:checked").length == 0) {
				$($("input[name='commentOption']")[0]).attr("checked", "checked");
			}
			// 新代码这个遍历不需要
			/*$("input[name='commentOption']").each(function (index, element) {
				var obj = $(element);
				var btnStyle = 'mobile-button mui-btn-task-zuofei';
				var value = obj.val();
				var buttonText = obj.next().text();
				var id = obj.attr("id");
				var isDefault = obj.is(':checked');
				if (index % 2 == 0) {
					btnStyle = 'mui-btn-primary mui-btn-execute mobile-button';
				}
				if ($("#saveButtons #BTN_DEL_TASK").length > 0 && id == 'obj_f6f91ab5f5fe4b658278bba38a004a1c') {
				} else {
					var commentHtml = "<div class='mui-tab-item'><button type='button' isDefault='" + isDefault + "' value='" + value + "' class='" + btnStyle + "' id='BTN_" + id + "' name='BTN_COMMENTOPTION'>" + buttonText + "</button></div>";
					$("#saveButtons").append(commentHtml);
				}
			});*/
			clickFn = function (e) {
				if ($("#bottomPopover").is(":visible")) {
					$("#bottomPopover").css("display", "none");
					$.mask("close");
					e.stopPropagation();
				}
			};
			// 新代码这里加入选择器,span[name='BTN_COMMENTOPTION']
			$("button[name='BTN_COMMENTOPTION'],span[name='BTN_COMMENTOPTION']").each(function (index, element) {
				var obj = $(element);
				obj.off("tap").on("tap", function (e) {
					var value = obj.attr("value");
					var id = obj.attr("id").replace("BTN_", "");
					$("#" + id).prop("checked", true);
					clickFn(e);
					if ($("#transactSingleTap").val() == 'true' && $("#mobileCommentOpenDialog").val() == '2' && $("#ActionsoftCommentZone").attr('msgStatus') && $("#ActionsoftCommentZone").attr('msgStatus') != 'hidden') {
						//校验表单
						var flag1 = AWSForm.validateFormBeforeSave(true);
						var flag2 = !UIValidate.alertInfo();
						if (flag1 && flag2) {
							FormToolBarAction.BTN_COMMENT_OP(obj);
							commentChangeEvent($("#" + id));
						}
					} else {
						FormToolBarAction.BTN_TRANSACT();
						commentChangeEvent($("#" + id));
					}
					// 防止动作冒泡
					return false;
				});
			});
		}
		if ($("#saveButtons .mui-tab-item").length > 0) {
			if ($("#noForm").val() == 'true') {
				$("#aws-form-container").css("padding-bottom", "0px");
			}
		}
		if ($("#deviceType").val() == "weixin" || $("#deviceType").val() == "mobile" || $("#deviceType").val() == "tablet") {// 临时代码，手机app处理的时候，可能会去掉后面一项的判断
			$("#FormTabPanel").hide();
			$("#mainToolbar").show();
		}
		if ($("#deviceType").val() == "mobile" || $("#deviceType").val() == "tablet" || $("#deviceType").val() == "weixin") {
			$("#returnMobileButton").hide();
			$("#mobile-header").hide();
			$(document.body).attr("style", "margin-top: 0 !important;");
		}
		if (navigator.userAgent.toLowerCase().indexOf("minxingmessenger") > -1) {
			$("#returnMobileButton").hide();
		}
		if ($("#mobile-header").is(":visible")) { // 如果表单内工具条显示，那么防止工具条遮挡表单
			$("#mainToolbar").css("min-height", "44px");
		}
		try {
			var isShowDwBackBtn = true;
			if (parent.DWMobile == undefined) {
				isShowDwBackBtn = false;
			}
			if (awsWebview.isMobileAWSApp()) {
				isShowDwBackBtn = false;
			}
			if (window.dd || window.dingtalk) {
				isShowDwBackBtn = false;
			}
			if (isShowDwBackBtn) {
				$("#table_container").css("margin-bottom", 74);
				$("#saveButtons").prepend("<div class=\"mui-tab-item\"><button type=\"button\" class=\"mobile-button mui-btn-task-save\" id=\"DW_BACK_BTN\" name=\"DW_BACK_BTN\">返回</button></div></div>");
				$("#DW_BACK_BTN").on("click", function () {
					FormToolBarAction.DW_BACK_BTN();
				});
			}
		} catch (e) {
		}
		// 使用新代码这个部分就不需要了，到下面结束部分
		/*var moreButtons = $("#bottomPopover").children(".more-button-div");
		var moreButtonLen = moreButtons.length;
		var buttonLen = $("#saveButtons").children(".mui-tab-item:visible").length;
		if (moreButtonLen >= 0) {
			if (moreButtonLen <= (4 - buttonLen)) {//不加更多正好显示4个
				moreButtons.each(function () {
					var button = $(this).find(".mui-tab-label");
					var id = button.attr("id");
					var name = button.attr("name");
					var color = button.attr("style");
					var text = button.text();
					var event = button.attr("event");
					var commentHtml = "<div class='mui-tab-item'><button type='button' style='" + color + "' class='mobile-button' id='" + id + "' name='" + name + "'>" + text + "</button></div>";//
					button.parent().parent().remove();
					$("#saveButtons").append(commentHtml);
					if (event != undefined) {
						$("#" + id).attr("event", event);
					}
				});
			} else {//超过4个
				//计算显示到button里的extButton
				var extButtonLen = 3 - buttonLen;
				if (extButtonLen > 0) {
					for (var i = 0; i < extButtonLen; i++) {
						var button = $(moreButtons[i]).find(".mui-tab-label");
						var id = button.attr("id");
						var name = button.attr("name");
						var color = button.attr("style");
						var text = button.text();
						var event = button.attr("event");
						var commentHtml = "<div class='mui-tab-item'><button type='button' style='" + color + "' class='mobile-button' id='" + id + "' name='" + name + "'>" + text + "</button></div>";
						button.remove();
						$("#saveButtons").append(commentHtml);
						if (event != undefined) {
							$("#" + id).attr("event", event);
						}
						//将扩展按钮从更多中remove
						$(moreButtons[i]).remove();
					}
				}
				//增加更多
				var commentHtml = "<div class='mui-tab-item'><button type='button' class='mobile-button' id='BTN_MORE' name='BTN_MORE'>" + 更多 + "</button></div>";//
				if ($("#BTN_MORE").length == 0) {
					$("#saveButtons").append(commentHtml);
					$("#BTN_MORE").off("tap").on("tap", function () {
						FormToolBarAction.BTN_MORE();
					});
				}
			}
		}
		//如果按钮多于4个，就显示默认的审核菜单按钮和不多于4个的其他按钮，其余的进入"更多"
		var btnNumber = $("#saveButtons").children(".mui-tab-item:visible").length;
		if (btnNumber > 4) {
			var isNotDefaultBtns = $("#saveButtons").children(".mui-tab-item").find('button[name=BTN_COMMENTOPTION][isDefault=false]');
			var start = (4 - (btnNumber - isNotDefaultBtns.length))//保证展示4个
			if (start < 0) {//冗余设计，防止未考虑到的情况导致报错
				start = 0;
			}
			var removeFlag = [];
			for (var i = start; i < isNotDefaultBtns.length; i++) {
				var isNotDefaultBtn = $(isNotDefaultBtns[i]);
				var moreHtml = '';
				var isNotDefaultBtnId = isNotDefaultBtn.attr('id');
				moreHtml += '<div class="more-button-div"><a class="mui-tab-item mui-active" href="#" style="height:30px;top:0px;">';
				moreHtml += '	<span class="mui-tab-label" style="color:#007aff;" id="' + isNotDefaultBtnId + '" name="' + isNotDefaultBtn.attr('name') + '">' + isNotDefaultBtn.val() + '</span>';
				moreHtml += '	</a>';
				moreHtml += '</div>';
				$('#bottomPopover').append(moreHtml);
				removeFlag.push(i);
				//绑定原有按钮的事件
				$.each($._data($('button#' + isNotDefaultBtnId)[0], 'events'), function () {
					// iterate registered handler of original
					$.each(this, function () {
						$('span#' + isNotDefaultBtnId).bind(this.type, this.handler);
					});
				});
			}
			for (var i = 0, size_i = removeFlag.length; i < size_i; i++) {
				var index = removeFlag[i];
				isNotDefaultBtns.eq(index).parent().remove();
			}
		}*/
		// 旧代码结束，使用新代码这个部分不需要了
		if ($.trim($("#saveButtons").html()) == '') {
			$("#form_nav").remove();
			$("#send_nav").remove();
			//$("#aws-form-container").css("padding-bottom", "0px !important;");
		} else {
			$("#aws-form-container").css("padding-bottom", "0px !important;");
		}
		// 页面调整，暂不需要这段代码了，zhanghf 2020-03-05
		// 底部工具条的高度
		// var bottom = 0;
		// // if ($("#nextOrPrevDiv").is(":visible")) {
		// // 	// 存在上一条下一条时
		// // 	bottom += 30;
		// // }
		if ($("#deviceType").val() == "tablet") {
			var isShowTrack = $("#trackDisplay").val() == "";
			if (isShowTrack) {
				try {
					// 安卓调用显示跟踪按钮
					androidForm.showTrack();
				} catch (e) {
				}
			}
		}
		// 当表单被其他页面嵌套，会导致无法点击，使用该机制两种方法单独初始化一下事件
		if (self.frameElement && self.frameElement.tagName == "IFRAME") {
			$('#subFormSaveButtons .mobile-button').off('click').on('click', function (e) {
				var tapFunction = $(this).attr("event");
				if (tapFunction) {
					tapFunction = tapFunction.replace("return false;");
					eval(tapFunction);
				}
				e.stopPropagation();
			});
			//移动端子表，welink点击返回按钮时调用AWSCommonGrid.back()方法解决白屏问题，如果钉钉等场景也有问题，删除掉下面welink的环境判断就行
			if (navigator.userAgent.indexOf("welink") > -1) {
				window.addEventListener("popstate", function (e) {
					var pushStateGrid = parseInt(getCookie('pushStateGrid'));
					//清空pushState的cookie
					delCookie('pushStateGrid');
					//执行history.back()以抵消掉history.pushState产生的历史记录
					for (var i = 0; i < pushStateGrid * 2 - 1; i++) {//第一次仅仅pushState产生1条历史记录，第2-n次会pushState+浏览器跳转产生2条历史记录
						history.back();
					}
					//执行自定义的返回动作
					AWSCommonGrid.back();
				}, false);
				//用来标记pushState执行次数(点击下一条、上一条、保存会多次执行pushState)
				var pushStateGrid = getCookie('pushStateGrid');
				if (pushStateGrid) {//点击下一条、上一条、保存
					setCookie('pushStateGrid', parseInt(pushStateGrid) + 1);
				} else {//首次加载子表
					setCookie('pushStateGrid', 1);
				}
				//产生一条浏览器历史记录，以便点击welink自带返回按钮时能够执行popstate事件，pushStateGrid.html是无意义的名字
				history.pushState(null, '', 'pushStateGrid.html');
			}
		} else {
			mui('#subFormSaveButtons').on('tap', '.mobile-button', function () {
				var tapFunction = $(this).attr("event");
				if (tapFunction) {
					tapFunction = tapFunction.replace("return false;");
					eval(tapFunction);
				}
			});
			if (navigator.userAgent.indexOf("welink") > -1) {
				//主表加载后，清空pushState执行次数(防止未执行popstate事件就退出页面导致的cookie残留)
				delCookie('pushStateGrid');
			}
		}
		//兼容 旧的移动端 col个数为4导致页面布局出错
		// try {
		// 	if ($("#table_container colgroup>col").length >= 4) {
		// 		$("#table_container colgroup").remove();
		// 	} else if ($("#table_container colgroup>col").length == 2 && $("#table_container #urlFormIframe").length > 0) {
		// 		$("#table_container colgroup").remove();
		// 		$("#table_container #urlFormIframe").css("width", (window.innerWidth));
		// 	}
		// } catch (e) {
		// }
		// 尝试删除错误的colspan='3'的情况
		// var tds = $("td.aws-form-ux-content");
		// if (tds.length > 0) {
		// 	for (var i = 0; i < tds.length; i++) {
		// 		var td2 = tds[i];
		// 		var td1 = $(td2).prev();
		// 		if (td1 && td1.hasClass("awsui-ux-title") && $(td2).attr("colspan") == "3") {
		// 			$(td2).removeAttr("colspan");
		// 		}
		// 	}
		// }
		if (addressu.indexOf("iPhone") > -1 || addressu.indexOf("iOS") > -1) {
			// 输入框获得焦点记录滚动位置
			$("input[type='text'],input[type='number'],textarea").each(function () {
				var that = $(this);
				that.on('focusin', function () {
					var scrolltop = 0;
					var tmpTop = getBodyScrollTop();
					if (scrolltop == 0 && tmpTop != 0) {
						scrolltop = tmpTop;
					}
					that.data("scrolltop", scrolltop);
				}).off('focusout').on('focusout', function (e) {
					$("body").removeClass("mui-focusin");
				});
			});
		}
	},
	/**
	 * 初始化工具条，包括对齐，上下位置
	 */
	initMainFormToolbar: function () {
		if ($("#isMainForm").val() == "true") {
			if (window.formRuntimeParam && window.formRuntimeParam.buttonAlignRight == false) {
				$("#FormReturnZone").hide();
			}
			if (window.formRuntimeParam && window.formRuntimeParam.toolbarPosition === "bottom") {
				var tr = $("#aws-form-formcontent");
				var toolbar = $("#mainToolbar");
				var table = tr.children("td").children("table");
				if (table.length > 0) {
					$("form#frmMain").after(toolbar);
					toolbar.removeClass("aws-form-main-toolbar").addClass("aws-form-main-toolbar-bottom");
					if (window.formRuntimeParam.buttonAlign == 'center') {
						$("#FormToolbar").css("text-align", "center");
						toolbar.find(".align-right").removeClass("align-right").addClass("align-center");
					}
					$("#moreActionButton").css("float", "right");
					var bodyStyle = "margin-bottom:55px !important;";
					if ($("#FormReturnZone").is(":visible")) {
						bodyStyle += "margin-top: 55px !important;";
					}
					$("body").attr("style", bodyStyle);
				}
			}
			$("#mainToolbar").show();
			//初始化工具条的更多菜单
			if (window.formToolbarActionExtends) {
				if (formToolbarActionExtends.length == 0) {
					$("#moreActionButton").hide();
					try {
						if (window.name == 'bo_url_form_side_iframe') {
							$("#FormToolbar")[0].style.cssText = 'padding-right:20px !important';
						}
					} catch (e) {
					}
				} else {
					var isQrCode = false;
					for (var i in formToolbarActionExtends) {
						var item = formToolbarActionExtends[i];
						item.method = new Function("", item.method + ";$(\"#moreActionMenu\").menu(\"close\")");
						if (item.tit == "qrCode") {
							isQrCode = true;
						}
					}
					$("#moreActionButton").off("click").on("click", function () {
						if (isQrCode) {
							$("#moreActionMenu").css("width", 218);
						}
						var options = {
							target: $(this),
							position: "right",
							items: formToolbarActionExtends
						};
						$("#moreActionMenu").menu(options);
						if (isQrCode) {
							AWSFormEvent.getQRCode(this);
						}
					});
					// 帮助说明：PAL管理要素审批助手或者BPM流程说明
					$("#processDoc").off("click").on("click", function () {
						AWSFormEvent.openProcessDoc();
					});
				}
			}
		}
	},
	setToolbarTitleWidth: function () {
		// 返回按钮的标题的宽度处理
		var btnSumWidth = 0;
		$("#FormToolbar").children("span,button").each(function () {
			btnSumWidth += $(this).outerWidth();
		});
		var spaceWidth = $("#FormToolbar").outerWidth() - btnSumWidth;
		spaceWidth -= $("#returnButton").outerWidth() + 41;
		if (spaceWidth < 100) {
			$("#FormReturnZone").find(".toolbarText").hide();
		} else {
			$("#FormReturnZone").find(".toolbarText").css("max-width", spaceWidth);
		}
	},
	/**
	 * 设置普通子表页面的高度，实现工具栏固定，页面滚动
	 */
	setFormCommonGridPageHeight: function () {
		try {
			// 结构调整后，需要处理自定义的普通子表页面中的样式
			if ($("#FormGridRowPage").length > 0 && $("#isMobile").val() == "false") {
				$("body").attr("style", "margin-top: 55px;");
				$(document.body).css("overflow", "");
				$("#FormGridRowPage").css("overflow", "");
				var toolbar = $("#frmMain").children(".awsui-toolbar");// 获取form下的第一层级的toolbar，防止影响字段子表的工具栏
				// 处理新工具栏
				var div = $("<div class='aws-form-main-toolbar'></div>");
				div.append(toolbar);
				div.show();
				$("#frmMain").before(div);
			}
		} catch (e) {
		}
	},
	showErrorMsg: function (r) {
		if (window.WebOffice) {
			hideGold(true);
		}
		var msg = r.msg;
		if (r.data && r.data.desc && r.data.desc.length > 0) {
			msg = r.data.desc;
		}
		if (r.data && r.data.BPMNError) {
			var confirm = false;
			if (msg.indexOf("confirm") > -1) {
				confirm = true;
			}
			// 去掉errorCode，很多吐槽这个，zhanghf
			msg = msg.substring(0, msg.lastIndexOf("(errorCode"));
			if (r.data.alert) {
				if (confirm) {
					awsui.MessageBox.confirm(提示, msg, function () {
						if (window.awsFormEventBPMNErrConfirmFn != undefined && typeof window.awsFormEventBPMNErrConfirmFn == "function") {
							window.awsFormEventBPMNErrConfirmFn();
						}
					}, function () {
						if (window.awsFormEventBPMNErrCancelFn != undefined && typeof window.awsFormEventBPMNErrCancelFn == "function") {
							window.awsFormEventBPMNErrCancelFn();
						}
					});
				} else {
					awsui.MessageBox.alert(提示, msg);
				}
			}
		} else {
			var option = {};
			var type = r.result;
			if (r.data && r.data.close === true) {
				option = {
					mode: true,
					callback: function () {
						var processInstId = r.data.processInstId;
						var taskInstId = r.data.taskInstId;
						dontUnLoad = true;
						AWSFormMainAPI.closeFormPage(processInstId, taskInstId);
						if (window.WebOffice) {
							var isHideGold = false;
							var parentTable = $("#WebOffice2015").parents("#table_container");
							if (parentTable.length > 0) {
								var parentCon = $(parentTable[0]).parent();
								if (parentCon.hasClass('aws-form-ux-tab-item') && !parentCon.hasClass("show")) {
									isHideGold = true;
								}
							}
							if ($("#WebOffice2015").closest("div.aws-form-ux-tab-item").length > 0) {
								if (!$("#WebOffice2015").closest("div.aws-form-ux-tab-item").hasClass("show")) {
									isHideGold = true;
								}
							}
							hideGold(isHideGold);
						}
					}
				};
				type = "info";
			} else {
				option = {
					callback: function () {
						if (window.WebOffice) {
							var isHideGold = false;
							if ($("#WebOffice2015").closest("div.aws-form-ux-tab-item").length > 0) {
								if (!$("#WebOffice2015").closest("div.aws-form-ux-tab-item").hasClass("show")) {
									isHideGold = true;
								}
							}
							hideGold(isHideGold);
						}
					}
				}
			}
			$.simpleAlert(msg, type, option);
		}
	},
	showBannerMsg: function (bannerMsg) {
		var id = bannerMsg.id;
		if ($("#" + id).length > 0) {
			return;
		}
		var bgColor = bannerMsg.bgColor;
		var fontColor = bannerMsg.fontColor;
		var div = $("<div class='banner-msg'></div>");
		div.attr("id", id);
		var text = $("<div class='banner-msg-text'><div>");
		text.css("background-color", bgColor);
		text.css("box-shadow", "1px 1px 5px " + bgColor);
		text.css("color", fontColor);
		text.html(bannerMsg.msg);
		div.append(text);
		$("#frmMain").before(div);
	},
	removeBannerMsg: function (id) {
		$("#" + id).remove();
	},
	initBannerMsg: function (r) {
		// 先删除所有的
		$(".banner-msg").remove();
		var bannerMsgArray = "";
		if (r.data && r.data.bannerMsg && typeof (r.data.bannerMsg) == "object") {
			bannerMsgArray = r.data.bannerMsg;
		} else {
			bannerMsgArray = r;
		}
		// 判断是否存在横幅警告信息
		if (typeof (bannerMsgArray) == "object") {
			$(".banner-msg").remove();
			for (var i = 0; i < bannerMsgArray.length; i++) {
				var msg = bannerMsgArray[i];
				this.showBannerMsg(msg);
			}
		} else if (bannerMsgArray == "") {
			$(".banner-msg").remove();
		}
	},
	initFormAllInput: function () {
		setTimeout(function () {
			if ($("#isMobile").val() != "true") {
				$(".aws-form-ux-content, #FormGridRowPage").find(".txt,input[class*='awsui-combobox'],input[class=slider-input],.select2").each(function () {
					if ($(this).attr("nofit") != "true" && $(this).parent().html().indexOf("nofit") < 0) {
						AWSFormUI.setComponentAutoWidth($(this));
					}
				});
				$(".aws-form-ux-content").find("label[id$=Readonly]").each(function () {
					var w = $(this).parent().width();
					$(this).width(w - 12);
				});
				//获取页面中的组合字段，重新计算宽度
				$(".aws-form-ux-content, #FormGridRowPage").find('.groupTable #tr_ui').each(function () {
					var child = $(this).children('td');
					var len = child.length;
					var chiW = 0;
					var currentTdWidth = ($(this).parent().parent().parent().width() - 24) / len;//计算组合table所在td的宽度
					$(this).find('td[id*=_prefix],td[id*=_suffix]').each(function () {//前后缀为空
						if ($(this).html() == '&nbsp;') {
							$(this).html('');
						} else {
							if ($(this)[0].id.indexOf('prefix') < 0) {
								var htm = $(this).html();
								htm = htm.replace("&nbsp;", '');
								$(this).html(htm);
							}
						}
					});
					child.each(function (index, el) {
						if ($(this).find(".awsui-item.readonly").length > 0) {
							child.parent().parent().parent().css('width', 'auto');
							$(this).css('width', 'auto');
						} else {
							var obj = $(this).find(".txt,input[class*='awsui-combobox'],input[class=slider-input],.select2");
							chiW = chiW + $(this).width();
							if (obj.length > 0) {
								//修改前后缀空内容 方便宽度计算
								var fixWidth = 0;
								$(this).find('td[id*=_prefix],td[id*=_suffix]').each(function () {
									fixWidth = fixWidth + $(this).width() + 1;
								});
								//计算宽度
								var endWidth = $(this).width() - 20 - fixWidth;
								if (index == len - 1) {
									endWidth = $(this).width() - 12 - fixWidth;
								}
								if (obj.parent().hasClass('required')) {
									if (obj.hasClass('awsui-buttonedit')) {//网格字典
										obj.parent().parent().css('width', endWidth + 'px');
									} else if (obj.attr('componentid') == 'AWSUI.TreeDictionary') {
										obj.parent().prev().css('width', currentTdWidth + 'px');
										obj.css('width', currentTdWidth + 'px');
									} else {
										obj.css('width', endWidth + 'px');
									}
								} else {
									if (obj.hasClass('awsui-buttonedit')) {//网格字典
										obj.parent().css('width', endWidth + 'px');
									} else if (obj.attr('componentid') == 'AWSUI.TreeDictionary') {
										obj.prev().css('width', currentTdWidth + 'px');
										obj.css('width', currentTdWidth + 'px');
									} else {
										obj.css('width', endWidth + 'px');
									}
								}
							}
						}
					});
				});
			} else {
				$("button[id^=FormGridTB_]").each(function () {
					$(this).removeClass("ui-btn").removeClass("ui-shadow").removeClass("ui-corner-all");
				});
				$("div[id^=FormCommonGridToolbar]").each(function () {
					$(this).css("paddingLeft", 5);
					$(this).css("paddingRight", 5);
				});
			}
		}, 1);
	},
	initGroupTableStyle: function () {
		// 如果存在组合的字段，处理一下
		$(".groupTable").each(function () {
			var table = $(this);
			var allHidden = false;
			var inputList = table.find("input");
			var cnt = inputList.length;
			var hiddenCnt = 0;
			inputList.each(function () {
				if ($(this).attr("type") == "hidden") {
					hiddenCnt++;
				}
			});
			if (cnt > 0 && cnt == hiddenCnt) {
				allHidden = true;
			}
			// 判断组合的字段是否都是只读的，如果只读的情况，去除样式，去除宽度，让只读的文字紧凑在一起
			if (allHidden) {
				table.find("table").removeAttr("style");
				table.find("td").css("width", "");// 仅仅是把width属性去掉
				// table.find("td").removeAttr("style");//不能删除整个style的属性
				table.removeAttr("width");
			}
			// 处理一下前缀和后缀的文字，如果文字为空，隐藏该td，可防止空的单元格占宽度
			var trimTdHideFn = function ($td, nbspStr) {
				var html = $td.html();
				if (html.length == 0 || html == nbspStr) {
					$td.hide();
				} else {
					if (html == "&nbsp;") {
						return;
					}
					if (nbspStr == "&nbsp;") {
						var style = $td.attr("style");// 检测一下前缀是否有padding-right的样式
						if (style && style.indexOf("padding-right:3px !important;") == -1) {
							$td.attr("style", style + "padding-right:3px !important;");
						}
					}
					try {
						var label = $(html);
						if (label.html().length == 0 || label.html() == nbspStr) {
							$td.hide();
						}
					} catch (e) {
					}
				}
			};
			table.find("td[id$='_prefix']").each(function () {
				trimTdHideFn($(this), "&nbsp;");
			});
			table.find("td[id$='_suffix']").each(function () {
				trimTdHideFn($(this), "");
			});
			// 将组合的内容增加cellspacing和cellpadding，防止边距过大
			table.attr("cellspacing", 0);
			table.attr("cellpadding", 0);
			table.find("table").attr("cellspacing", 0);
			table.find("table").attr("cellpadding", 0);
		});
	},
	/**
	 * 检查隐藏的UI的单元格以及标题单元格，最终处理到TR整行 注意，有些UI组件本身需要一个隐藏的hidden，这些不算隐藏的字段
	 */
	checkHiddenUI: function () {
	},
	initFormLogoImg: function () {
		// 将已经存在的logo sid换为当前用户sid
		$("img[name=logoImg]").each(function (index) {
			var getSidUrl = function (url) {
				var sidURL = "";
				if (url.indexOf("sid=") > -1) {
					var start = url.substring(0, url.indexOf("sid=")) + "sid=";
					var end = url.substring(url.indexOf("repositoryName="), url.length);
					sidURL = start + $("#sid").val() + "&" + end;
				}
				return sidURL;
			};
			var url = $(this).attr("src");
			var newUrl = getSidUrl(url);
			if (newUrl) {
				if (newUrl != "") {
					$(this).attr("src", newUrl);
				}
			}
		});
	},
	setComponentAutoWidth: function (boItemName) {
		var $boItemName = null;
		if (boItemName instanceof jQuery) {// 如果是jQuery直接赋值
			$boItemName = boItemName;
		} else if ($("#streamBoItemName").val() == boItemName) {
			$boItemName = $("#streamBoItemName");
		} else if (typeof (boItemName) == "string") {// 如果是一个字符串，jQuery获取一下
			$boItemName = $("#" + boItemName);
		}
		if ($boItemName.attr("nofit") == "true") {
			return;
		}
		var p = $boItemName.parent();
		if (p.is("span") && (p.hasClass("required") || p.hasClass("norequired"))) {
			p = p.parent();
		}
		var containerWidth = p.width();
		if ($boItemName.hasClass("currency") && $boItemName.hasClass("NoneSymbol") == false) {
			containerWidth = containerWidth - 12;
		}
		if ($(p).parents('.aws-form-ux-tab-item.show').length > 0) {
			var tableTab = $(p).parents('.aws-form-ux-tab-item.show');
			if (tableTab.width() > tableTab.parent().width()) {
				var tabW = tableTab.parent().width() - p.prev().width() - 80;
				if (tabW < containerWidth) {
					containerWidth = tabW;
				}
			}
		}
		if (p.length > 0) {
			if ($boItemName.hasClass("awsui-select")) {
				if (p.hasClass("awsui-select-span")) {
					p = p.parent();
					if (p.is("span") && (p.hasClass("required") || p.hasClass("norequired"))) {
						p = p.parent();
					}
					containerWidth = ($boItemName.is(':hidden') ? $boItemName.actual('width') : p.width()) - 12;
				}
				var selectSpan = $boItemName.parent();
				selectSpan.css("width", containerWidth);
				selectSpan.children("select").css("width", containerWidth + 10);
				selectSpan.children("span").css("width", containerWidth - 11);
			} else if (p.attr('class') && p.attr('class').indexOf('awsui-buttonedit-wrap') >= 0) {
				p = p.parent();
				if (p.is("span") && (p.hasClass("required") || p.hasClass("norequired"))) {
					p = p.parent();
				}
				containerWidth = p.width();
				var isGrid = $("#AWSRowPageBackToolbar").length;
				if (isGrid == 0) {
					var isTablet = $("#isTablet").val();
					if (isTablet == "true") {
						if (parent.isVertical) {// 竖屏
							$boItemName.css("width", containerWidth + 1);
							$boItemName.next(".awsui-buttonedit-search").css("left", containerWidth + 4);
						} else {
							$boItemName.css("width", containerWidth - 33);
							$boItemName.next(".awsui-buttonedit-search").css("left", containerWidth - 30);
						}
					} else {
						$boItemName.css("width", containerWidth - 33);
						$boItemName.next(".awsui-buttonedit-search").css("left", containerWidth - 30);
					}
				} else {
					$boItemName.css("width", containerWidth - 33);
					if (!$boItemName.next().next().hasClass("removeAll")) {
						$boItemName.next().next().css("left", containerWidth - 30);
					}
					$boItemName.next().css("left", containerWidth - 28);
				}
				$boItemName.parent().css("width", $boItemName.width() + 4);
			} else if (p.attr('class') && p.attr('class').indexOf('awsui-input-wrapper') >= 0) {
				//该机制使用了平台最新的代码样式，不需要单独计算
			} else if ($boItemName.get(0).tagName == "IFRAME") {
				$boItemName.css("width", containerWidth - 3);
			} else if ($boItemName.hasClass("slider-input")) {
				$boItemName.parent().css("width", $boItemName.parent().parent().width() - 135);
				$boItemName.next().css("width", $boItemName.parent().width() - 17).css("top", 11).css("left", 7.5);
				$boItemName.parent().find(".handle").css("top", 7.5);
			} else if ($boItemName.hasClass("awsui-combobox")) {
				p = p.parent();
				if (p.is("span") && p.hasClass("required")) {
					p = p.parent();
				}
				containerWidth = p.width();
				$boItemName.parent().find("input:first").css("width", containerWidth - 31);
				$boItemName.parent().width(containerWidth - 0);
			} else if ($boItemName.attr("type") == "select2") {
				$boItemName.next().width(containerWidth + 0);
				// $boItemName.next().find(".select2-search__field").width(containerWidth - 8);
			} else if ($boItemName.hasClass("select2")) {
				if ($boItemName.prev().attr("name") != "securityLevelSelBo") {
					$boItemName.css("width", containerWidth + 0);
				}
				// $boItemName.find(".select2-search__field").width(containerWidth - 8);
			} else if ($boItemName.attr("componentid") == "AWSUI.TreeDictionary") {
				$boItemName.prev().width(containerWidth - 8);
			} else if ($boItemName.parent().hasClass("awsui-container") || $boItemName.parent().hasClass("awsui-address")) {
				var p = $boItemName.parent().parent();
				if (p.is("span") && (p.hasClass("required") || p.hasClass("norequired"))) {
					p = p.parent();
				}
				$boItemName.parent().width(p.width() - 8);
				$boItemName.parent().find("div[id^=awsui-placeholder]").width(p.width() - 36);
			} else if ($boItemName.parent().hasClass("milestoneDiv")) { // 里程碑
				var p = $boItemName.parent().parent();
				if (p.is("span") && (p.hasClass("required") || p.hasClass("norequired"))) {
					p = p.parent();
				}
				$boItemName.milestone("setWidth", p.width() + 0);
			} else if ($boItemName.attr("componentid") == "AWSUI.RelatedProcessTask") { //关联流程任务
				$boItemName.prev().css("width", containerWidth + 0);
			} else if ($("#streamBoItemName").val() == boItemName) {
				//信息流
				$("#streamContent").css("width", containerWidth + 0);
			} else if ($boItemName.hasClass("awsui-textarea") && window.printCommentControl != null) {
			} else if ($boItemName.hasClass("awsui-textarea") && $boItemName.attr('readonly') == 'readonly') {
				$boItemName.css("width", containerWidth + 0);
			} else if ($boItemName.hasClass("awsui-textarea")) {
				$boItemName.css("width", containerWidth - 3);
			} else {
				$boItemName.css("width", containerWidth - 10);
			}
		}
	},
	/**
	 * 表单中打开侧边栏并显示URL指定的内容，注意该方法仅限在表单中使用
	 *
	 * @param {String}
	 *            url 需要打开的URL
	 * @param {String}
	 *            title 标题
	 * @param {Object}
	 *            sideWidth 侧边栏宽度，支持百分比和数值
	 * @param {Boolean}
	 *            isMode 是否遮罩
	 * @param {Object}
	 *            duration 侧边栏展开速度，默认值: slow， 三种预定速度的字符串(slow, normal, 或 fast)或表示动画时长的毫秒数值(如：1000)
	 * @param {Function}
	 *            complete 在动画完成时执行的函数，如果该函数未定义，则会使用默认的函数用来展示URL
	 * @param {Function}
	 *            closeCallback 侧边栏收起时的回调函数
	 */
	openSide: function (url, title, sideWidth, isMode, duration, complete, closeCallback) {
		if (duration == undefined) {
			duration = "slow";
		}
		if (formRuntimeParam.isAnimate === false) {
			duration = 0;
		}
		var defaultComplete = function () {
			var sideFrameWindow = document.getElementById('side_c_m_page_frame').contentWindow;
			sideFrameWindow.location = url;
		};
		if (complete == undefined) {
			complete = defaultComplete;
		} else if (typeof (complete) == "function") {
			var comp = complete;
			complete = function () {
				defaultComplete();
				comp();
			};
		} else {
			complete = defaultComplete;
		}
		var op = $("#side_c_m_page").find(".aws-form-side-operate");// 操作按钮
		var opW = op.width();// 操作按钮的宽度
		var w = $(window).width();// 父级窗口的宽度
		if (sideWidth.indexOf("%") > -1) {
			var str = sideWidth.substring(0, sideWidth.length - 1);
			sideWidth = w * parseFloat(parseInt(str) / 100);
		}
		if (sideWidth >= (w - opW) || sideWidth == "100%") {
			sideWidth = w;
		}
		$("#side_c_m_page").find(".aws-form-side-content-container").css({
			width: sideWidth - 30 + 'px'
		});
		var defaultCloseCallback = function () {
			if (isMode) {
				$.mask("close");
			}
			$(document.body).css("overflow", "");
			$("#side_c_m_page").animate({
				right: "-" + sideWidth + "px"
			}, duration, function () {
				$("#side_c_m_page").hide();
				var sideFrameWindow = document.getElementById('side_c_m_page_frame').contentWindow;
				sideFrameWindow.location = "../commons/wait.htm";
			});
		};
		if (closeCallback == undefined) {
			closeCallback = defaultCloseCallback;
		} else if (typeof (closeCallback) == "function") {
			var tmp = closeCallback;
			closeCallback = function () {
				var closeDone = tmp();
				if (closeDone == false) { // 如果取消关闭页面，那就什么都不做
					return false;
				}
				defaultCloseCallback();
			};
		} else {
			closeCallback = defaultCloseCallback;
		}
		op.off("click").on("click", closeCallback);
		if (isMode) {
			$.mask();
		}
		setTimeout(function () {
			$(document.body).css("overflow", "hidden");
			$("#side_c_m_page").show();
			if (title != undefined && title != '') {
				$("#side_c_m_page .aws-form-side-title").html(title);
			}
			$("#side_c_m_page").width(sideWidth);
			$("#side_c_m_page").stop().animate({
				right: 0
			}, duration, complete);
		}, (formRuntimeParam.isAnimate === false) ? 0 : 100);
	},
	/**
	 * 表单中打开对话框并显示URL指定的内容，注意该方法仅限在表单中使用
	 *
	 * @param {String}
	 *            url 需要打开的URL
	 * @param {String}
	 *            title 标题
	 * @param {Object}
	 *            width 宽度，支持百分比和数值
	 * @param {Number}
	 *            height 对话框内页面的高度，不需要计算对话框整体的高度
	 * @param {Boolean}
	 *            isMode 是否遮罩
	 * @param {Function}
	 *            closeCallback 对话框关闭时的回调函数
	 */
	openDialog: function (url, title, width, height, isMode, closeCallback) {
		$("#dialog_c_m_page_area").css({
			height: height
		});
		$("#dialog_c_m_page").dialog({
			title: title,
			width: width,
			mode: isMode,
			scrollDiv: $("#dialog_c_m_page_area"),
			onClose: function () {
				if (typeof (closeCallback) == "function") {
					return closeCallback();
				} else {
					return true;
				}
			}
		});
	},
	hideFieldLabel: function () {
		var hiddenUIFields = $("#hiddenUIFields").val();
		if (hiddenUIFields && hiddenUIFields != '') {
			var hiddenUIFieldArr = hiddenUIFields.split(",");
			for (var i = 0; i < hiddenUIFieldArr.length; i++) {
				var hiddenField = hiddenUIFieldArr[i];
				$("Label[for='" + hiddenField + "']").hide();
				trVisibleByBoItem($("#" + hiddenField), hiddenField, false);
			}
		}
	},
	qrCodeLinkRender: function () {
		if ($(".qrCodeDataLink").length > 0) {
			AWSFormUI.loadXcodeJs("../commons/js/jquery/scripts/ui/aws.qrcode.js");
			$(".qrCodeDataLink").empty();
			var bindId = $("#processInstId").val();
			var formDefId = $("#formDefId").val();
			var portalUrl = $("#portalUrl").val();
			//var portalUrl = AWSFormUI.getRootPath();
			var url = portalUrl + "/form/" + formDefId + "/id/" + bindId;
			var width = $(".qrCodeDataLink").width();
			var height = $(".qrCodeDataLink").height();
			if (width == 0) {
				width = height;
			}
			$(".qrCodeDataLink").qrcode({
				render: "canvas",    //设置渲染方式
				text: url,    //扫描二维码后显示的内容,可以直接填一个网址，扫描二维码后自动跳向该链接
				width: width,               //二维码的宽度,string/number
				height: height              //二维码的高度，string/number
			});
			$(".qrCodeDataLink").attr("url", url);
		}
	},
	loadXcodeJs: function (src) {
		if ($("script[src='" + src + "']").length > 0) {
		} else {
			var body = $("body");
			var script = $("<script>");
			$(script).attr('type', 'text/javascript');
			$(script).attr('src', src);
			$(body).append(script);
		}
	},
	getRootPath: function () {
		// js获取项目根路径，如： http://localhost:8088/portal
		var curWwwPath = window.document.location.href;
		var pathName = window.document.location.pathname;
		var pos = curWwwPath.indexOf(pathName);
		var localhostPath = curWwwPath.substring(0, pos);
		var projectName = pathName.substring(0, pathName.substr(1).indexOf('/') + 1);
		return localhostPath + projectName;
	}
};
/**
 * 表单事件相关
 */
var AWSFormEvent = {
	firstTabContainerWidth: 0,// 第一个tab组件的容器宽度，用于子表的宽度计算
	initEvent: function () {
		try {
			// 子表单加载后将父页面的按钮初始化
			AWSFormMainUtil.initButtonAction();
			AWSFormMainUtil.commentBtnEvent();
			AWSFormMainUtil.initCommentMsgClickEvent();
		} catch (e) {
			if (window.console) {
				console.log(e);
			}
		}
		if (typeof window.event != 'undefined') {
			// 屏蔽f5 /ctrl+r
			document.onkeydown = function (event) {
				try {
					event.keyCode = 0;
					if ((event.keyCode == 116) || (event.ctrlKey && event.keyCode == 82)) {// ctrl+r
						event.returnvalue = false;
						return false;
					}
				} catch (e) {
				}
			};
		}
		/* IE8加载性能优化，start */
		var resizeEvt = function () {
			if ($(".aws-form-ux-tab").length == 1) { // 重置页签内容宽度
				$(".aws-form-ux-tab-item.show").outerWidth($("#aws-form-container").width() - 40);
			}
			AWSFormUI.initFormAllInput();
			if (window.AWSCommonGrid) {
				$("table[id^='AWS-CommonGrid-Zone-']").each(function () {
					var formItemId = $(this).attr("formItemId");
					AWSCommonGrid.setGridTableWidth(formItemId, false);
				});
			}
			if (window.AWSGrid) {
				for (var i = 0; i < AWSGrid.list.length; i++) {
					var gridName = AWSGrid.list[i];
					AWSGrid.setEditGridWidth(gridName);
				}
			}
			AWSFormUI.setToolbarTitleWidth();
		};
		if ($.browser.isIE8) {
			var resizeTimeout;
			var winWidth = $(window).width(), winHeight = $(window).height();
			$(window).resize(function () {
				var winNewWidth = $(window).width(), winNewHeight = $(window).height();
				if (winWidth != winNewWidth || winHeight != winNewHeight) {
					clearTimeout(resizeTimeout);
					resizeTimeout = setTimeout(resizeEvt, 10);
				}
				winWidth = winNewWidth;
				winHeight = winNewHeight;
			});
		} else {
			$(window).resize(resizeEvt);
		}
		var simulation = $("#simulation").length > 0;
		// 滚动条滚动时若有日期组件选择器显示则消失
		$(window).off("scroll.op").on("scroll.op", function () {
			AWSFormUtil.hideWdate();
			$("#moreActionMenu").hide();//隐藏更多按钮菜单
			$("#AWSFormURLQRCode").hide();//隐藏而且popbox
			$("#popbox1").popbox("close");
			$("#ActionsoftFormToolbarCommentFilesZone").popbox("close");
		});
		$("#FormGridRowPage").off("scroll").on("scroll", function () {
			AWSFormUtil.hideWdate();
		});
		// 判断是否存在加载前事件的错误信息
		if (typeof (beforeLoadEventErrorMsg) == "object") {
			AWSFormUI.showErrorMsg(beforeLoadEventErrorMsg);
		}
		if (typeof (afterLoadEventErrorMsg) == "object") {
			AWSFormUI.showErrorMsg(afterLoadEventErrorMsg);
		}
		// 给Tab组件绑定两个事件
		if ($(".aws-form-ux-tab").attr("onbeforechange") == undefined) {
			$(".aws-form-ux-tab").attr("onbeforechange", this.tabBeforeChangeEvent);
		}
		if ($(".aws-form-ux-tab").attr("onchange") == undefined) {
			$(".aws-form-ux-tab").attr("onchange", this.tabChangeEvent);
		}
		$(window).load(function () {
			AWSFormMainUtil.onLoadEvent();
		});
		// 横屏竖屏事件监听
		$(window).off('orientationchange').on('orientationchange', function (event) {
			try {
				var orientation = event.orientation;
				resizeEvt();
			} catch (e) {
			}
		});
	},
	tabBeforeChangeEvent: function (tab, currentTabId, newTabId) {
		if ((tab instanceof jQuery) == false) {
			return;
		}
		// 执行系统内置的事件
		// 再执行表单定义的事件
		if (typeof (window.customAWSFormTabBeforeChangeEvent) == "function") {
			window.customAWSFormTabBeforeChangeEvent(tab, currentTabId, newTabId);
		}
	},
	tabChangeEvent: function (tab, newTabId) {
		if ((tab instanceof jQuery) == false) {
			return;
		}
		// 先执行系统内置的事件
		var tabContainer = $("div#" + tab.attr("contentid") + "").find("div[tit='" + newTabId + "']");
		if (window.AWSGrid) {
			var gridList = window.AWSGrid.list;
			for (var i = 0; i < gridList.length; i++) {
				var gridName = gridList[i];
				if (tabContainer.find("div#" + gridName + "").length > 0 && !AWSGrid.getGrid(gridName)) {
					window.AWSGrid.initGrid(gridName);
				}
			}
		}
		AWSFormEvent.initContainerUI(tabContainer, true);
		// 再执行表单自定义的事件
		if (typeof (window.customAWSFormTabChangeEvent) == "function") {
			window.customAWSFormTabChangeEvent(tab, newTabId);
		}
		if (tabContainer.find(".formDataHistory").length > 0) {
			tabContainer.find(".formDataHistory").each(function () {
				if ($(this).find('span.init_history').length == 1) {
					AWSFormMainUtil.initHistoryData($(this), false);
				}
			});
		}
		if (tabContainer.find("div[id^=aws-form-ux-tab_]").length > 0) {
			tabContainer.find("div[id^=aws-form-ux-tab_]").each(function () {
				$(this).parent().find(".aws-form-ux-tab-item.show").width($(this).width() - 20);
				AWSFormEvent.initContainerUI($(this).parent(), true);
			});
		}
	},
	initContainerUI: function (container, isTab) {
		// 先记录一下第一个tab的宽度
		if (isTab) {
			//if (AWSFormEvent.firstTabContainerWidth == 0) {//该条件导致tab页计算的自适应宽度有问题Bug #36696
			var ct = container.parent().parent().parent();
			var outcontainerW = container.parent().width();
			if (container.width() > outcontainerW) {
				container.width(outcontainerW);
			} else if (ct[0].nodeName == 'TD' && ct.width() >= outcontainerW && container.width() < outcontainerW) {
				container.width(ct.width() - 40);
			} else if (ct[0].nodeName == 'TD' && ct.width() == container.width()) {
				container.width(ct.width() - 40);
			}
			AWSFormEvent.firstTabContainerWidth = container.width();
			//}
		}
		// 处理tab内部的UI组件
		container.find(".txt,.awsui-combobox,.slider-input,.select2,.readonly-html-div,.aws-form-ui-file-filename").each(function () {
			AWSFormUI.setComponentAutoWidth($(this));
		});
		container.find("div[id^=aws-form-ux-tab]").each(function () {
			$(this).next().find(".aws-form-ux-tab-item").width($(this).width());
			showOrHideArrow($(this).attr("contentid"));
		});
		// 处理tab中的grid子表
		var grid = null;// Ajax子表的情况
		if (window.AWSGrid && AWSGrid.list.length > 0) {
			for (var i = 0, j = AWSGrid.list.length; i < j; i++) {
				var gridName = AWSGrid.list[i];
				if (container.find("div[id='" + gridName + "']").length > 0) {
					grid = AWSGrid.getGrid(gridName);
					if (grid != null) {// Ajax子表的情况
						var gridW = container.width();
						if ($(container).parents('div[id^=tabcontent]').length > 0) {
							if (grid.parent().parent().hasClass("aws-form-ux-gridbg")) {
								gridW = grid.parent().parent().width();
								grid.awsGrid('option', 'width', gridW).awsGrid('refresh');
							} else {
								var gridw1 = grid.width();
								var gridPtd = grid.parent();
								if (gridPtd.hasClass('aws-form-ux-grid')) {
									gridPtd = gridPtd.parent();
								}
								if (gridPtd[0].nodeName == 'TD' && gridw1 != 0 && gridw1 <= gridPtd.width() && gridw1 <= container.width()) {
									grid.awsGrid('option', 'width', gridPtd.width() - 1).awsGrid('refresh');
								} else if (gridPtd[0].nodeName == 'TD' && (gridw1 == 0 || gridw1 > gridPtd.width())) {
									grid.awsGrid('option', 'width', gridPtd.width() - 1).awsGrid('refresh');
								} else {
									grid.awsGrid('option', 'width', container.width()).awsGrid('refresh');
								}
							}
						}
					}
				}
			}
		}
		if (isTab) {
			// 普通子表的情况
			var firstContainerWidth = AWSFormEvent.firstTabContainerWidth;
			var currentContainerWidth = container.width();
			if (currentContainerWidth > firstContainerWidth) {
				firstContainerWidth = currentContainerWidth;
			}
			var cp = container.parent().width();
			if (cp > 10 && cp < currentContainerWidth + 20) {
				firstContainerWidth = currentContainerWidth - 20;
			}
			container.width(firstContainerWidth);
		}
		$("table[commongrid='commongrid']").each(function () {
			var commonGrid = $(this);
			var formItemId = commonGrid.attr("formitemid");
			AWSCommonGrid.setGridTableWidth(formItemId);
			AWSCommonGrid.resizeGridContentHeight(formItemId);
		});
	},
	/**
	 * 手风琴展开时的事件
	 */
	accordionExpandEvent: function (accordionContainer) {
		AWSFormEvent.initContainerUI(accordionContainer, false);
		if (accordionContainer.find('.formDataHistory').length > 0) {
			accordionContainer.find('.formDataHistory').each(function () {
				if ($(this).find('span.init_history').length == 1) {
					AWSFormMainUtil.initHistoryData($(this), false);
				}
			});
		}
	},
	gotoTrackPage: function () {
		if (trackOpenStyle == 'inner') {// 窗口内切换页面e
			var isSupportCanvas = !!document.createElement('canvas').getContext;
			var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_TRACK_OPEN&processInstId=" + $("#processInstId").val() + "&formInfo=&supportCanvas=" + isSupportCanvas;
			var options= {
				url:url,
				width: "100%",
				isMode: true,
				duration: "slow",
				topZone:"show",
				iframeId: "trackForm",
				right: true,
				onClose : function() {
				}
			};
			$.openSidebar(options);
		} else {
			var formInfo = {};
			formInfo.taskInstId = $("#taskInstId").val();
			formInfo.openState = $("#openState").val();
			var isSupportCanvas = !!document.createElement('canvas').getContext;
			var windowhref = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_TRACK_OPEN&processInstId=" + $("#processInstId").val() + "&formInfo=&supportCanvas=" + isSupportCanvas;
			var taskInstId = $("#taskInstId").val();
			// ie8 使用taskInstId作为名称报错
			var windowName = !!taskInstId ? 'trackwindow' : 'trackwindow';
			var param = 'left=0,top=0,width=' + (screen.availWidth - 15) + ',height=' + (screen.availHeight - 60) + ',location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=no';
			if (trackOpenStyle == 'newwindow') {// 新窗口打开
				window.open(windowhref, windowName, param);
			} else if (trackOpenStyle == 'newTab') {
				if ($.browser.isIE8) {
					win = window.open(windowhref, windowName, param);
				} else {
					win = window.open(windowhref, windowName);
				}
			}
		}
	},
	genTestCase: function () {
		if ($("#readonly").val() === 'true') {//如果表单可编辑，就先保存在生成测试用例
			genTestCase1();
		} else {
			FormToolBarAction.btn = "BTN_GEN_TESTCASE";//生成测试用例
			AWSForm.saveFormData(false, genTestCase1);
		}
	},
	getCheckoutRight: function () {
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			alert: false,
			data: {
				cmd: "CLIENT_BPM_FORM_PAGE_GET_CHECKOUT_RIGHT",
				sid: $("#sid").val(),
				appId: jQuery("#appId").val(),
				processInstId: $("#processInstId").val(),
				userTaskDefId: $("#userTaskDefId").val(),
				formDefId: $("#formDefId").val()
			},
			success: function (r) {
				if (r.result == "ok") {
					AWSFormMainUtil.refreshPage();
				}
			}
		});
	},
	gotoFavorite: function (isCancel) {
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			dataType: 'json',
			alert: false,
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_BPM_FORM_MAIN_PAGE_FAVORITE',
				processInstId: $("#processInstId").val(),
				taskInstId: $("#taskInstId").val(),
				formDefId: $("#formDefId").val(),
				lang: $("#lang").val(),
				title: '',
				isCancel: isCancel
			},
			success: function (r) {
				if (r.result == "ok") {
					$.simpleAlert(r.msg, "ok");
					var favoriteItem;
					if (window.formToolbarActionExtends) {
						for (var i in formToolbarActionExtends) {
							var item = formToolbarActionExtends[i];
							if (item.tit == "formFavorite") {
								favoriteItem = item;
								break;
							}
						}
					}
					if (favoriteItem) {
						if (isCancel) {
							favoriteItem.text = 收藏;
							favoriteItem.icon = "../apps/_bpm.portal/img/form.toolbar.more.menu.favorite.png";
							favoriteItem.method = new Function("", "AWSFormEvent.gotoFavorite(false);$(\"#moreActionMenu\").menu(\"close\")");
						} else {
							favoriteItem.text = 取消收藏;
							favoriteItem.icon = "../apps/_bpm.portal/img/form.toolbar.more.menu.cancel.favorite.png";
							favoriteItem.method = new Function("", "AWSFormEvent.gotoFavorite(true);$(\"#moreActionMenu\").menu(\"close\")");
						}
					}
				} else {
					$.simpleAlert(r.msg, "error");
				}
			}
		});
	},
	openProcessDoc: function () {// PAL管理要素或BPM文档说明
		if (processDocType != 1 && processDocType != 2) {
			return;
		}
		var url = "";
		if (processDocType == 1) {
			url = "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.coe.pal.approvalhelper_run_main_page&processInstId=" + $("#processInstId").val() + "&taskInstId=" + $("#taskInstId").val();
		} else {
			url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_WORKLIST_TASK&boxType=10&processGroupId=" + $("#processGroupId").val() + "&start=1&pageLimit=50";
		}
		var opts = {
			url: url,
			title: processDocTitle,
			closeText: "收起",
			width: "400px",
			isMode: false,
			duration: "slow",
			color: "#fff",
			right: false,
			iframeId: "frameId",
			topZone: "show",
		};
		$.openSidebar(opts);
	},
	openProcessDocMobile: function () {
		if (processDocType != 1 && processDocType != 2) {
			return;
		}
		var url = "";
		if (processDocType == 1) {
			url = "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.coe.pal.approvalhelper_run_main_page&processInstId=" + $("#processInstId").val() + "&taskInstId=" + $("#taskInstId").val();
		} else {
			url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_WORKLIST_TASK&boxType=10&processGroupId=" + $("#processGroupId").val() + "&start=1&pageLimit=50";
		}
		var openType = "";
		if ($.browser.isDingtalk){
			openType = "window";
		} else if ($.browser.isWxWork){
			openType = "window";
		} else if ($.browser.isFeishu){
			openType = "window";
		} else if($.browser.isMobile){
			openType = "awsWebview";
		}
		parent.mobileOpenUrl(openType,url);
	},
	getQRCode: function (obj) {
		if ($("#moreActionMenu").is(":hidden")) {
			$("#AWSFormURLQRCode").show();
			$("#AWSFormURLQRCode").popbox({
				target: obj,
				width: 220,
				height: 220
			});
		}
		var tooltipFn = function (a) {
			if ($("#moreActionMenu").is(":hidden")) {
				a.tooltip({
					position: "bottom",
					text: "点击二维码打开移动表单",
					autoClose: true,
					color: "#fff",
					bgColor: "#333",
					borderColor: "#000",
					delay: 3000
				});
			}
		};
		var img = $("#AWSFormURLQRCode").find("img");
		if (img.length == 0) {
			awsui.ajax.request({
				url: './jd',
				type: 'POST',
				dataType: 'json',
				alert: false,
				data: {
					sid: $("#sid").val(),
					cmd: 'CLIENT_BPM_FORM_MAIN_PAGE_GET_QRCODE',
					appId: $("#appId").val(),
					processInstId: $("#processInstId").val(),
					taskInstId: $("#taskInstId").val(),
					openState: $("#openState").val(),
					currentPage: $("#currentPage").val(),
					formDefId: $("#formDefId").val(),
					boId: $("#boId").val(),
					lang: $("#lang").val(),
					displayToolbar: true
				},
				success: function (r) {
					if (r.result == "ok") {
						var a = $("<a target='_blank'></a>");
						a.attr("href", r.data.mobileUrl);
						a.css({
							"height": "220px",
							"display": "block"
						});
						var img = $(r.data.html);
						a.append(img);
						$("#AWSFormURLQRCode").find("#QRCodeContent").html(a);
						tooltipFn(a);
						//新版本二维码
						$("#moreActionMenu").find("li[tit='qrCode']").find("span").before(a);
					}
				}
			});
		} else {
			tooltipFn($("#AWSFormURLQRCode").find("a"));
		}
	},
	gotoProcessHeatMapPage: function () {
		var appId = $("#appId").val();
		var processDefId = $("#processDefId").val();
		if (trackOpenStyle == 'inner') {// 窗口内切换页面
			var isSupportCanvas = !!document.createElement('canvas').getContext;
			var url = '';
			if (isSupportCanvas) {
				url = "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.processheatmap_show&appId=" + appId + "&processDefId=" + processDefId;
			} else {
				url = "../commons/browser_need_googleFrame.htm";
			}
			var options= {
				url:url,
				width: "100%",
				isMode: true,
				duration: "slow",
				topZone:"show",
				iframeId: "trackForm",
				right: true,
				onClose : function() {
				}
			};
			$.openSidebar(options);
		} else {
			var windowhref = "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.processheatmap_show&appId=" + appId + "&processDefId=" + processDefId;
			var taskInstId = $("#taskInstId").val();
			// ie8 使用taskInstId作为名称报错
			var windowName = !!taskInstId ? 'trackwindow' : 'trackwindow';
			var param = 'left=0,top=0,width=' + (screen.availWidth - 15) + ',height=' + (screen.availHeight - 60) + ',location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=no';
			if (trackOpenStyle == 'newwindow') {// 新窗口打开
				window.open(windowhref, windowName, param);
			} else if (trackOpenStyle == 'newTab') {
				if ($.browser.isIE8) {
					win = window.open("../commons/browser_need_googleFrame.htm", windowName, param);
				} else {
					win = window.open(windowhref, windowName);
				}
			}
		}
	}
};
/**
 * 工具类
 */
var AWSFormUtil = {
	/**
	 * 检查表单数据是否有修改 返回true，有修改 返回false，无修改
	 */
	checkModifyState: function (isValidateGrid) {
		var simulation = $("#simulation").length > 0;
		if (simulation) {
			return false;
		}
		if (dontUnLoad) {
			return false;
		}
		if ($("#boItemList").length == 0) {
			return false;
		}
		var boItemList = $("#boItemList").val();
		var confirmIds = boItemList.split(";");
		if ($("#readonly").val() == "true") {
			return false;
		}
		//优化防止HTML排版组件导致子表无法关闭，但是会整体影响后续代码逻辑，再优化
		var oldFormData;
		try {
			oldFormData = awsui.decode($("#oldFormData").val());
		} catch (e) {
		}
		if (oldFormData == undefined) {
			return false;
		}
		// if ($("#isMobile").val() == 'true' && oldFormData == undefined) {
		// 	return false;
		// }
		var newFormData = AWSForm.getFormData($('#frmMain'), $("#boItemList").val());
		var win = $("#isMainForm").val() == "true" ? window : parent;
		if ($("#isMobile").val() == 'true') {
			win = window;
		}
		var fieldTableBoItemNames = win.$("#fieldTableBoItemNames").val();
		if (fieldTableBoItemNames != '' && fieldTableBoItemNames != null) {
			var fieldTableArr = fieldTableBoItemNames.split("|");
			if (fieldTableArr[fieldTableArr.length - 1] != ' ') {
				newFormData = awsui.decode($("#formData").val() || "{}");
			}
		}
		// 判断主表
		for (var i = 0; i < confirmIds.length; i++) {
			var fieldName = confirmIds[i];
			if (fieldName.length == 0 || fieldName == "FORM_EDITGRID_DATA_ATTR_COLUMN") {
				continue;
			}
			var $fieldName = $("#" + fieldName);
			var componentId = $fieldName.attr("componentId");
			if (componentId == "AWSUI.XCode") {//条形码不判断
				continue;
			}
			var $crFieldName = $("input[name='" + fieldName + "']");// 单选，复选的时候
			if ($fieldName.length == 0 && $crFieldName.length == 0) {
				continue;
			}
			var oldVal = oldFormData[fieldName] != undefined ? oldFormData[fieldName] : "";
			var newVal = newFormData[fieldName] != undefined ? newFormData[fieldName] : "";
			if (componentId == "AWSUI.File") {//条形码不判断
				if (newVal.indexOf("@@@@") == -1) {
					continue;
				}
			}
			if (componentId == "AWSUI.KnwlPortal" && oldVal.length > 0) {
				oldVal = awsui.decode(oldVal);
			}
			if (oldVal != newVal) {
				if (window.console) {// 别删除了
					console.log("fieldName:", fieldName, "old:", oldFormData[fieldName], "new:", newFormData[fieldName], "componentId:", $("#" + fieldName).attr("componentId"));
				}
				//针对0.00与0这类值的判断处理
				if (!isNaN(Number(oldVal)) && !isNaN(Number(newVal))) {
					if (Number(oldVal) != Number(newVal)) {
						return true;
					}
				} else {
					return true;
				}
			}
		}
		// 判断是否有Ajax子表数据修改未保存成功
        if (typeof (isValidateGrid) == "undefined" || isValidateGrid) {
            if (window.AWSGrid) {
                for (i = 0; i < AWSGrid.list.length; i++) {
                    var gridName = AWSGrid.list[i];
                    var grid = AWSGrid.getGrid(gridName);
                    var m = grid ? grid.awsGrid("getEditData") : null;
                    if (m != null && m.length > 0) {
                        // console.log(子表);
                        return true;
                        break;
                    }
                }
            }
        }
		return false;
	},
	/**
	 * 刷新表单页面，框架中，不包括工具栏部分
	 */
	refreshPage: function () {
		dontUnLoad = true;
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN";
		url += "&processInstId=" + $("#processInstId").val();
		url += "&taskInstId=" + $("#taskInstId").val();
		url += "&openState=" + $("#openState").val();
		url += "&currentPage=" + $("#currentPage").val();
		url += "&formDefId=" + $("#formDefId").val();
		url += "&boId=" + $("#boId").val();
		url += "&lang=" + $("#lang").val();
		window.location.href = url;
	},
	/**
	 * 隐藏表单上已经打开的日期组件
	 */
	hideWdate: function () {
		try {
			var wdate = window.top.$("div[lang]");
			if (wdate.is(":visible")) {
				wdate.hide();
			}
		} catch (e) {
		}
	}
};
/**
 * AWS表单操作相关
 */
var AWSForm = {
	validateMsg: "", // 记录无法定位的组件的校验信息
	/**
	 * 将输入控件集合序列化成对象<br>
	 * 名称或编号作为键，value属性作为值
	 *
	 * @param {Array}
	 *            inputs input/select/textarea的对象集合
	 * @return {object} json 对象 {key:value,...}
	 */
	_serializeInputs: function (inputs, filter, includes) {
		var json = {};
		if (!inputs) {
			return json;
		}
		for (var i = inputs.length - 1; i >= 0; i--) {
			var input = $(inputs[i]);
			var type = input.attr('type');
			if (type) {
				type = type.toLowerCase();
			}
			if (input.length == 0) {
				continue;
			}
			var tagName = input.get(0).tagName;
			var id = input.attr('id');
			var name = input.attr('name');
			if (name == undefined) {
				name = id;
			}
			var value = "";
			if (filter && (";" + filter + ";").indexOf(";" + name + ";") == -1) {
				continue;
			}
			if (includes != null && ("," + includes + ",").indexOf("," + name + ",") == -1) {
				continue;
			}
			// 判断输入框是否已经序列化过
			if (input.hasClass('_isSerialized')) {
				continue;
			}
			// input输入标签
			if (tagName == 'INPUT' && type) {
				switch (type) {
					case 'checkbox':
						jQuery("input[name='" + name + "']").each(function (index, element) {
							var separator = $(element).attr("separator");
							if (separator == undefined) {
								separator = ",";
							}
							if ($(element).attr("stype") != undefined && $(element).attr("stype") == "int") {
								if ($(element).prop("checked") == true) {
									value += "1";
								} else {
									value += "0";
								}
								value += separator;
							} else if ($(element).attr("stype") != undefined && $(element).attr("stype") == "boolean") {
								if ($(element).prop("checked") == true) {
									value += "true";
								} else {
									value += "false";
								}
								value += separator;
							} else if ($(element).attr("stype") != undefined && $(element).attr("stype") == "custom") {
								var customval = $(element).attr("customval");
								if (customval) {
									var temp = customval.split("|");
									if (temp.length == 2) {
										if ($(element).prop("checked") == true) {
											value += temp[0];
										} else {
											value += temp[1];
										}
										value += separator;
									}
								}
							} else {
								if ($(element).prop("checked") == true) {
									value += $(element).val() + separator;
								}
							}
						});
						if (value.length > 0) {
							value = value.substring(0, value.length - 1);
						}
						break;
					case 'radio':
						jQuery("input[name='" + name + "']").each(function (index, element) {
							if ($(element).prop("checked") == true) {
								value += $(element).val();
							}
						});
						break;
					case 'datetime-local':
						var dateTime = input.val();
						if (dateTime.indexOf("T") > -1) {
							dateTime = dateTime.replace("T", " ");
						}
						value += dateTime;
						break;
					default:
						if ($("#" + name).length > 0 && $("#" + name).hasClass("edui-default")) {// HTML排版
							value = UE.getEditor(name).getContent();
						} else if ($("#" + name + "_f_star").length > 0) {// 星标组件
							value = input.val() == "" ? 0 : input.val();
						} else if ($("#slider-" + name).length > 0 && $("#slider-" + name).hasClass("slider")) {// 滑杆
							value = input.val() == "" ? 0 : input.val();
						} else if ($("#" + name).length > 0 && $("#" + name).hasClass("currency")) {// 货币
							value = input.val().replace(/,/g, "");
						} else if ($("#_awsui_combobox_display_value_" + name).length > 0) {// 单行（支持键盘参考的单行）
							// value = $("#_awsui_combobox_display_value_" + name).val();
							value = input.val();
						} else {
							value = input.val();
						}
				}
			} else {
				// 非input输入标签，如：select,textarea
				if (type == "select2") {
					value = input.val() || "";
					if (value) {
						var valueStr = "";
						var separator = input.data("separator");
						if (value instanceof Array) {
							for (var m = 0; m < value.length; m++) {
								valueStr += value[m] + separator;
							}
							if (valueStr.length > 0) {
								valueStr = valueStr.substring(0, valueStr.length - 1);
								value = valueStr;
							} else {
								value = valueStr;
							}
						} else {
							value = value.toString();
						}
					}
				} else if ($("#" + name).length > 0 && $("#" + name).hasClass("edui-default")) {// HTML排版
					value = UE.getEditor(name).getContent();
				} else {
					value = input.val();
				}
			}
			if (value == "undefined") {
				value = "";
			}
			json[name || id] = value;
			// 清除序列化标记
			input.removeClass('_isSerialized');
		}
		// 防止html排版在手机端保存不上
		if ($('#isMobile').val() == 'true' || $("#deviceType").val() == 'weixin') {
			var arr = filter.split(';');
			for (var i = 0; i < arr.length; i++) {
				var key = arr[i];
				if (key && key.indexOf("(") == -1 && !json.hasOwnProperty(key)) { //key.indexOf("(") == 0防止键值字典等配置的$getform(A),$getgrid(A)等情况的报错
					if ($('#' + key).length > 0 && $('#' + key).hasClass('edui-default')) {// HTML排版
						value = UE.getEditor(key).getContent();
						json[key] = value;
					}
				}
			}
		}
		return json;
	},
	/**
	 * 序列化表单值,结果以key/value形式返回key为表单对象名称(name||id),value为其值.<br>
	 * HTML格式：<br>
	 * 1).表单容器：通常是一个form表单（如果不存在就以body为父容器），里面包含输入标签和子容器;<br>
	 * 2).子容器（也可以没有）：必须包括属性fieldset="XXX" div标签，里面包含输入标签和子容器。<br>
	 * 序列化后将生成以XXX为主键的json对象.如果子容器存在嵌套则以fieldset为主键生成不同分组的json对象.<br>
	 * 3).输入标签：输入标签为input类型标签（包括：'checkbox','color','date','datetime','datetime-local',<br>
	 * 'email','file','hidden','month','number','password','radio','range ','reset','search','submit',<br>
	 * 'tel','text','time ','url','week'）. 而'button','reset','submit','image'会被过虑掉.
	 *
	 * @param{$()} frm jQuery表单对象
	 * @returns {Object} json对象 最多包含两层结构
	 */
	getFormData: function (frm, filter, includes) {
		if (frm == undefined) {
			frm = $('#frmMain');
		}
		if (filter == undefined) {
			filter = $("#boItemList").val();
		}
		var json = {};
		frm = frm || $('body');
		if (!frm) {
			return json;
		}
		var groups = frm.find('div[fieldset]');
		var inputs = frm.find('input[type!=button][type!=reset][type!=submit][type!=image],select,textarea');
		var json = this._serializeInputs(inputs, filter, includes);
		return json;
	},
	getMultiFormData: function (frm, filter, includes) {
		var datas = [];
		if (frm == undefined) {
			frm = $('#frmMain');
		}
		if (filter == undefined) {
			filter = $("#boItemList").val();
		}
		var json = {};
		frm = frm || $('body');
		if (!frm) {
			return json;
		}
		var groups = $(".multi-row-child");
		var fields = filter.split(";");
		var formData = $("#formData").val();
		json = awsui.decode(formData);
		for (var i = 0; i < groups.length; i++) {
			var obj = groups[i];
			var id = obj.id;
			if ($("#" + id).is(":hidden")) {
			} else {
				var data = json[i];
				for (var j = 0; j < fields.length; j++) {
					var fieldName = fields[j];
					var fieldvalue = $("#" + id).find("input[name='" + fieldName + "']").val();
					data[fieldName] = fieldvalue;
				}
				data.ID = id;
				datas.push(data);
			}
		}
		return datas;
	},
	/**
	 * 仅作为组件数据的条件判断（排除超长的字段造成的编码或传输过慢问题暂时排除大文本类型）
	 */
	getFormParams: function () {
		var spe = ";", filters = $("#boItemList").val().split(spe), newFilter = []
		for (var i = 0, size_i = filters.length; i < size_i; i++) {
			var f = filters[i];
			if (this.includeFormParam && this.includeFormParam[f]) { //includeFormParam提供一个接口以便特殊需求
			} else {
				//判断可能不需要的字段，暂时仅大文本
				if (UIInit.componentSettings[f] && UIInit.componentSettings[f].componentId == "AWSUI.HTMLEditor") {
					continue;
				}
			}
			newFilter.push(f);
		}
		return this.getFormData(null, newFilter.join(spe));
	},
	validateFormBeforeSave: function (isTransact) {
		disableAll();
		// 移除下拉列表
		$("ul").remove("#awsui-combobox-list");
		// 移除提示
		$("#awsui_tooltip").remove();
		// 移除自定义的提示内容
		if (window.removeCustomUIToolTip != undefined && typeof (window.removeCustomUIToolTip) == "function") {
			window.removeCustomUIToolTip();
		}
		// 移除日期组件
		AWSFormUtil.hideWdate();
		var isMobile = $("#isMobile").val();
		if (isTransact == undefined) {
			isTransact = false;
		}
		var commentZoneId = "";
		if ($("#commentPositionType").val() == "0") {// 表单内
			commentZoneId = '#ActionsoftCommentZone';
		} else if ($("#commentPositionType").val() == "2") {// 工具栏
			commentZoneId = '#ActionsoftFormToolbarCommentZone';
		} else{
			commentZoneId = "#ActionsoftFormWindowCommentZone";
		}
		var isValidateForm = true;// 校验表单状态
		UIValidate.clearInfo();// 初始化 校验表单状态
		var formData = {};
		var isURLForm = $("#isURLForm").val() == "true";// 判断是否URL表单
		if (isURLForm == true) {
			isValidateForm = false;// URL表单，模拟不校验表单的功能实现不保存BO数据
		} else {// 常规表单
			if (!AWSFormMainUtil.checkSaveAndTransactBtn()) {// 只有保存或者办理按钮才校验表单
				isValidateForm = false;
			}
			// 如果已经选择审核菜单，并且有校验表单的选项，则调用校验表单
			var validateFormOption = getCommentInfo(commentZoneId);
			// 如果直接点击办理，并且选择的审核菜单又是不校验表单
			if (isTransact == true && validateFormOption.isSelected && validateFormOption.isValidateForm == false) {
				isValidateForm = false;
			}
			if(isTransact == true && commentZoneId == "#ActionsoftFormWindowCommentZone" && $("#isMobile").val() != 'true' && $("#isMobile").val() != true){
				isValidateForm = false;
			}
			if (FormToolBarAction != null && FormToolBarAction.extendBtnParams.btnId && FormToolBarAction.extendBtnParams.isSave === true && isTransact == -1) {// 扩展按钮校验表单
				isValidateForm = true;
			}
			if (isValidateForm && $("#readonly").val() == "false") {
				// 1.调用校验表单方法
				var validate = true;
				if (window.validateForm) {
					validate = validateForm();
					AWSFormUtil.hideWdate();
				}
				if (validate == "break") {
					enableAll();
					if (this.validateMsg && this.validateMsg != "") {
						// $.simpleAlert("close");
						$.simpleAlert(this.validateMsg, "info");
					} else if ($("#isMobile").val() != 'true') {
						// $.simpleAlert("close");
						if (typeof (WebOffice2015) == "function") {
							$.simpleAlert(校验未通过, "info", {
								model: true
							});
						} else {
							if (window.customUITooltip == undefined) {
								$.simpleAlert(校验未通过, "info");
							}
						}
					} else {
						// setTimeout(function(){
						// $.simpleAlert("close");
						// },1700);
					}
					return false;
				}
			}
			var isCreate = $("#isCreate").val();
		}
		// 1.调用表单保存的事件，可用来阻止表单继续处理，仅当办理和保存时才调用
		// 表单自定义的事件处理，表单未验证需要返回false
		// 注意：普通表单和URL表单都会调用
		if (typeof (formSave) == "function" && AWSFormMainUtil.checkSaveAndTransactBtn(true)) {
			var diy = true;
			try {
				diy = formSave(isTransact);
			} catch (e) {
				if (window.console) {
					console.log(e.name + ": " + e.message);
					console.log(e.stack);
				}
			}
			if (diy === false) {
				// setTimeout(function(){
				// $.simpleAlert("close");
				// },1700);
				enableAll();//防止diy之后btn置灰的问题
				return false;
			}
		}
		// 2.获得表单数据
		if (isURLForm == false) {
			formData = AWSForm.getFormData($('#frmMain'), $("#boItemList").val());
		}
		// 2.1有效性校验
		var validateValue = "";
		if (isURLForm == false && isValidateForm) {
			if (checkValidateAll({
				data: formData,
				boDefName: $("#boDefName").val()
			}) == "break") {
				return false;
			}
		}
		return true;
	},
	saveFormData: function (isTransact, callback) {
		disableAll();
		// 移除下拉列表
		$("ul").remove("#awsui-combobox-list");
		// 移除提示
		$("#awsui_tooltip").remove();
		if ($("#form_check_error_title_id").length > 0) {
			$("#form_check_error_title_id").parent().parent().parent().find(".awsui-public-box-close").trigger("click");
		}
		// 移除自定义的提示内容
		if (window.removeCustomUIToolTip != undefined && typeof (window.removeCustomUIToolTip) == "function") {
			window.removeCustomUIToolTip();
		}
		// 移除日期组件
		AWSFormUtil.hideWdate();
		var isMobile = $("#isMobile").val();
		if (isTransact == undefined) {
			isTransact = false;
		}
		var commentZoneId = "";
		if ($("#commentPositionType").val() == "0") {// 表单内
			commentZoneId = '#ActionsoftCommentZone';
		} else if ($("#commentPositionType").val() == "2") {// 工具栏
			commentZoneId = '#ActionsoftFormToolbarCommentZone';
		} else{
			commentZoneId = "#ActionsoftFormWindowCommentZone";
		}
		var isValidateForm = true;// 校验表单状态
		UIValidate.clearInfo();// 初始化 校验表单状态
		var formData = {};
		var isURLForm = $("#isURLForm").val() == "true";// 判断是否URL表单
		if (isURLForm == true) {
			isValidateForm = false;// URL表单，模拟不校验表单的功能实现不保存BO数据
		} else {// 常规表单
			if (!AWSFormMainUtil.checkSaveAndTransactBtn(true)) {// 只有保存或者办理按钮才校验表单
				isValidateForm = false;
			}
			// 如果已经选择审核菜单，并且有校验表单的选项，则调用校验表单
			var validateFormOption = getCommentInfo(commentZoneId);
			// 如果直接点击办理，并且选择的审核菜单又是不校验表单
			if (isTransact == true && validateFormOption.isSelected && validateFormOption.isValidateForm == false) {
				isValidateForm = false;
			}
			if(isTransact == true && commentZoneId == "#ActionsoftFormWindowCommentZone" && $("#isMobile").val() != 'true' && $("#isMobile").val() != true){
				isValidateForm = false;
			}
			if (FormToolBarAction != null && FormToolBarAction.extendBtnParams.btnId && FormToolBarAction.extendBtnParams.isSave === true && isTransact == -1) {// 扩展按钮校验表单
				isValidateForm = true;
			}
			if (isValidateForm && $("#readonly").val() == "false") {
				// 1.调用校验表单方法
				var validate = true;
				if (window.validateForm) {
					validate = validateForm();
					AWSFormUtil.hideWdate();
				}
				if (validate == "break") {
					enableAll();
					if (this.validateMsg && this.validateMsg != "") {
						// $.simpleAlert("close");
						$.simpleAlert(this.validateMsg, "info");
					} else if ($("#isMobile").val() != 'true') {
						// $.simpleAlert("close");
						if (typeof (WebOffice2015) == "function") {
							$.simpleAlert(校验未通过, "info", {
								model: true
							});
						} else {
							if (window.customUITooltip == undefined) {
								$.simpleAlert(校验未通过, "info");
							}
						}
					} else {
						// setTimeout(function(){
						// $.simpleAlert("close");
						// },1700);
					}
					return false;
				}
				//校验普通子表
				//UIValidate.transformationCommonGridInfo();
			}
			var isCreate = $("#isCreate").val();
		}
		//中断并警告
		if (UIValidate.alertInfo(null, {isTransact: isTransact})) {
			return false;
		}
		// 1.调用表单保存的事件，可用来阻止表单继续处理，仅当办理和保存时才调用
		// 表单自定义的事件处理，表单未验证需要返回false
		// 注意：普通表单和URL表单都会调用
		if (typeof (formSave) == "function" && AWSFormMainUtil.checkSaveAndTransactBtn(true)) {
			var diy = true;
			try {
				diy = formSave(isTransact);
			} catch (e) {
				if (window.console) {
					console.log(e.name + ": " + e.message);
					console.log(e.stack);
				}
			}
			if (diy === false) {
				// setTimeout(function(){
				// $.simpleAlert("close");
				// },1700);
				enableAll();//防止diy之后btn置灰的问题
				return false;
			}
		}
		// 2.获得表单数据
		if (isURLForm == false) {
			formData = AWSForm.getFormData($('#frmMain'), $("#boItemList").val());
		}
		// 2.1有效性校验
		var validateValue = "";
		if (isURLForm == false && isValidateForm) {
			if (checkValidateAll({
				data: formData,
				boDefName: $("#boDefName").val()
			}) == "break") {
				return false;
			}
		}
		// 3.检查审核菜单信息(如果表单校验通过)
		if (!UIValidate.hasBreakCheckInfo()) {
			if(isTransact) {
				if (checkCommentInfo() == false) {
					enableAll();
					return false;
				}
			}
		}
		// 4.通过后处理审核菜单信息
		var commentInfo = getCommentInfo(commentZoneId);
		//审批记录数字签名
		if (window.digitalSignature && typeof digitalSignature === "function") {
			commentInfo = digitalSignature(commentInfo);
		}
		// 4.1 iweboffice 文档非空校验
		//5.检查子表必填规则
		//if (typeof (callback) == "undefined") {
		if (!dynamicRule.girdSaveBeforeEvent(false, "", isValidateForm)) {
			enableAll();
			return false;
		}
		//}
		//5.1检查多表单的情况是否有必填的BO表未填数据
		if ($("#multiFormZone").length > 0) {
			if (formRuntimeParam.isCheckMultiForm === true && isTransact && isValidateForm) {
				var isNotNull = false;
				var formTitle = "";
				if (isMobile == "true") {
					$("#form-select").find("option").each(function () {
						var div = $(this);
						if (div.attr("record") == "icon-no-record" && div.attr("isnull") == "is-not-null") {
							formTitle = div.text();
							isNotNull = true;
							return false;
						}
					});
				} else {
					$("#multiFormZoneTab").find(".formTab").each(function () {
						var div = $(this);
						if (div.attr("formid") != undefined && div.hasClass("is-not-null") && div.hasClass("icon-no-record")) {
							formTitle = div.text().replace("*", "");
							isNotNull = true;
							return false;
						}
					});
				}
				if (isNotNull) {
					$.simpleAlert("请检查表单[" + formTitle + "]是否有必填数据", "info");
					enableAll();
					return false;
				}
			}
		}
		try {
			var fwzw = $("#iweboffice").parents().find("div[tit='tab2']");
			if (window.WebOffice && !fwzw.hasClass("hide")) {// 判断表单是否存在iWebOffice的组件 20180903$("#fwzw").hasClass("hidden-iweboffice")临时解决不点击正文直接点击办理IE浏览器崩溃的问题
				if ((WebOffice.FileType == ".doc") || (WebOffice.FileType == ".docx") || (WebOffice.FileType == ".wps")) {
					if (WebOffice.WebObject.ActiveDocument && WebOffice.WebObject.ActiveDocument.Content.Text.length < 2 && isNullable == 'false') {
						$.simpleAlert(文档内容不允许为空, "info", {
							model: true,
							callback: function () {
								enableAll();
								$.simpleAlert("close");
							}
						});
						return false;
					}
					if (charCount != -1) {
						if (WebOffice.WebObject.ActiveDocument.Content.Text.length > charCount) {
							$.simpleAlert(文档字数不允许大于 + charCount, "info", {
								model: true,
								callback: function () {
									enableAll();
									$.simpleAlert("close");
								}
							});
							return false;
						}
					}
				}
			}
		} catch (e) {
		}
		// 5.开始准备发送请求保存表单信息
		$.simpleAlert(isTransact ? 正在提交 : 正在保存, "loading");
		// 先将保存操作封装一下，以便后续在保存子表之后整体调用
		var saveOP = function () {
			awsui.ajax.request({
				url: './jd',
				type: 'POST',
				dataType: 'json',
				alert: false,
				data: {
					sid: $("#sid").val(),
					cmd: 'CLIENT_BPM_FORM_PAGE_P_SAVE_DATA',
					processInstId: $("#processInstId").val(),
					taskInstId: $("#taskInstId").val(),
					openState: $("#openState").val(),
					currentPage: $("#currentPage").val(),
					formDefId: $("#formDefId").val(),
					formData: awsui.encode(formData),
					boId: $("#boId").val(),
					boDefId: $("#boDefId").val(),
					oldFormData: $("#oldFormData").val(),
					isCreate: isCreate,
					commentInfo: awsui.encode(commentInfo),
					isTransact: isTransact,
					isValidateForm: isValidateForm
				},
				success: function (r) {
					// 判断表单是否存在iWebOffice的组件，进行保存
					if (window.clientOs && clientOs == "Linux") {
						SaveDocument();
					} else if (window.WebOffice && WebOffice.EditType != "0") {// 需要判断是否是可写的状态
						// 判断是否保存成功
						if (!window.notActiveInIE10) { // IE10里面没有激活过金格，调用保存会让浏览器崩溃
							if (WebOffice.WebSave()) {
							} else {
								$.simpleAlert(保存失败, "error", {
									model: true,
									callback: function () {
										enableAll();
										$.simpleAlert("close");
									}
								});
								return false;
							}
						}
					}
					try {
						//如果存在修改历史组件，刷新
						if ($(".formDataHistory").length > 0) {
							$(".formDataHistory").each(function () {
								if ($(this).is(':visible') && !($(this).parent().hasClass('.aws-form-ux-tab-item') && $(this).parent().hasClass('show')) && !($(this).parent().hasClass('.aws-form-ux-accordion-item') && $(this).parent().parent().prev().hasClass('current'))) {
									AWSFormMainUtil.initHistoryData($(this), true);
								}
							});
						}
					} catch (e) {
					}
					// 判断表单是否存在Hwsignature的组件，进行保存
					if ($(".outerpanelcls").length > 0) {
						var saveFlag = saveJsignature();
						if (!isValidateForm) {
							saveFlag = true;
						}
						if (saveFlag) {
						} else {
							if (isMobile == "true" || isMobile == true) {
								enableAll();
								$.mask("close");
								return false;
							}
							$.simpleAlert(保存失败, "error", {
								model: true,
								callback: function () {
									enableAll();
									$.simpleAlert("close");
								}
							});
							return false;
						}
					}
					$.simpleAlert("close");
					AWSFormUI.initBannerMsg(r);// 处理横幅警告信息
					if (r.result == "ok") {
						if (isTransact == false && AWSFormMainUtil.checkSaveAndTransactBtn()) {
							var serverMsg = r.msg;
							if (typeof (validateValue) == "string") {
								serverMsg += "\n" + validateValue;
							}
							if (typeof (WebOffice2015) == "function") {
								$.simpleAlert(serverMsg, r.result, {
									model: true
								});
							} else {
								$.simpleAlert(serverMsg, r.result);
							}
						} else {
							if (FormToolBarAction.btn == "BTN_SAVE") {
								var serverMsg = r.msg;
								if (typeof (validateValue) == "string") {
									serverMsg += "\n" + validateValue;
								}
								if (typeof (WebOffice2015) == "function") {
									$.simpleAlert(serverMsg, r.result, {
										model: true
									});
								} else {
									$.simpleAlert(serverMsg, r.result);
								}
							}
						}
						// 将新建标志设置为false
						$("#isCreate").val(false);
						// 如过使用!@表格公式
						if (r.data && r.data.MustCalcData) {
							var mustCalcData = r.data.MustCalcData;
							AWSFormMainUtil.mustCalcMasterData(r.data.MustCalcData);
						}
						formData = awsui.encode(AWSForm.getFormData($('#frmMain'), $("#boItemList").val()));
						// 将最新的表单数据复制给旧数据
						$("#oldFormData").val(formData);
						// 设置审核菜单是否创建的标志位
						if ($("#commentPositionType").val() == "0" && !AWSFormMainUtil.checkExtendBtn()) {// 表单内
							$("#isCommentCreate").val(false);
						} else if ($("#commentPositionType").val() == "2" && !AWSFormMainUtil.checkExtendBtn()) {// 工具栏
							$("#isCommentCreate").val(false);
						}
						// 6.成功后根据参数信息是否进行后续处理
						if (isTransact === true) {
							$.simpleAlert(正在办理, "loading");
							if ($("#isMobile").val() == "true" || $("#isMobile").val() == true) {
								var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_TASK_TRANSACT&processInstId=" + $("#processInstId").val() + "&taskInstId=" + $("#taskInstId").val() + "&openState=" + $("#openState").val() + "&currentPage=" + $("#currentPage").val();
								$("#dialog_toolbar_extend_btn_action_page_frame_mobile").attr("src", url);
							} else {
								AWSTaskExec.showTransactDlg($("#processInstId").val(), $("#taskInstId").val(), $("#openState").val(), $("#currentPage").val());
							}
						}
						enableAll();
						// 7.如果是扩展按钮触发保存，执行扩展按钮的事件
						var isAjaxExtendBtn = undefined;
						if (FormToolBarAction != null && FormToolBarAction.extendBtnParams.btnId && isTransact == -1) {// -1的值为扩展调用保存时的特殊传递
							var params = FormToolBarAction.extendBtnParams;
							var isAjaxExtendBtn = params.isAjax;
							FormToolBarAction.extendButtonAfterSave(params.btnId, params.btname, params.isSave, params.isAjax, params.target, params.features, params.refreshForm);
						}
						// 8.调用api的方法，执行刷新操作
						// 该刷新代码仅仅刷新DW的列表页面，不刷新工作台工做箱，工作台工做箱有自己的刷新机制。zhanghf 2017.05.08
						AWSFormMainAPI.refreshParentList($("#processInstId").val(), $("#taskInstId").val());
						// 保存后事件回调
						AWSFormMainAPI.formSaveAfterEvent($("#processInstId").val(), $("#taskInstId").val(), formData, isCreate);
						// 9.这些操作时，保存成功后再显示处理窗口
						// 沟通，传阅，特事特办
						if (typeof (callback) == "function") {
							callback();
						}
						// 10.如果有副表单，需要处理一下副表单的图标显示，把无数据的图标显示为有数据的
						if ($("#multiFormZone").length > 0) {
							if (isMobile == "true") {
								var dom = $("#form-select").find("option[value='" + $("#formDefId").val() + "']");
								if (dom.attr("record") == "icon-no-record") {
									dom.removeAttr("record");
								}
							} else {
								var dom = $("#multiFormZoneTab").find(".formTab[formId='" + $("#formDefId").val() + "']");
								if (dom.hasClass("icon-no-record")) {
									dom.removeClass("icon-no-record");
									if (dom.find(".awsui-iconfont").length > 0) {
										dom.find(".awsui-iconfont").html("&#xe639;");
										dom.find(".awsui-iconfont").css("color", "green");
									} else {
										var newHtml = '<span style="margin-right:2px;">' +
											'<i class="awsui-iconfont" style="font-size:13px;font-weight:bold;color:green">&#xe639;</i>' +
											'</span>';
										dom.html(newHtml + dom.html());
									}
									showOrHideArrow("multiFormTabsPanel");
								}
							}
						}
						// 如果表单定义了isRefreshPage或者isAfterSaveRefreshPage（保存后刷新）的变量，并且为true，则刷新表单
						if ($("#readonly").val() == "false") {
							if (isTransact === false && (window.isAfterSaveRefreshPage === true || window.isRefreshPage === true) && FormToolBarAction.btn == "BTN_SAVE" && (isAjaxExtendBtn === undefined || isAjaxExtendBtn === false)) {// 不是扩展按钮，或者不是ajax扩展按钮
								AWSFormUtil.refreshPage();
							}
						}
						//11.处理保存仅提示信息
						UIValidate.alertInfo("info");
					} else {
						enableAll();
						if (r.data && r.data.saveState != undefined && r.data.saveState == "1") {
							$("#isCreate").val(false);
						}
						// 错误情况处理
						AWSFormUI.showErrorMsg(r);
					}
				}
			});
		};
		return this.intervalSaveAction(saveOP, isValidateForm, isTransact);
	},
	AWS_INTEVAL_ID: "",
	intervalSaveAction: function (saveOP, isValidateForm, isTransact) {
		// 定时检查子表是否都保存完毕，等待异步通讯结束后保存主表单，由于子表使用同步机制所以这个不生效
		AWS_INTEVAL_ID = setInterval(function () {
			var isSheetSubmit = true;
			if (window.AWSGrid) {
				// 判断是否有Ajax子表数据修改未保存成功
				for (i = 0; i < AWSGrid.list.length; i++) {
					var gridName = AWSGrid.list[i];
					var grid = AWSGrid.getGrid(gridName);
					if (grid) {
						grid.awsGrid("quitEditMode");
						var m = grid.awsGrid("getEditData");
						if (m != null && m.length > 0) {
							// 仍然未提交完毕
							isSheetSubmit = false;
							break;
						}
					}
				}
			}
			if (isSheetSubmit) {// 可以安全保存主表信息了 :)
				clearInterval(AWS_INTEVAL_ID);
				//中断并警告
				if (UIValidate.alertInfo(null, {isTransact: isTransact})) {
					return false;
				}
				saveOP();
				return true;
			}
		}, 200);
		if (window.AWSGrid) {
			// 判断是否有未保存的子表，先保存
			var vflag;
			for (i = 0; i < AWSGrid.list.length; i++) {
				var gridName = AWSGrid.list[i];
				var grid = AWSGrid.getGrid(gridName);
				if (grid) {
					if (typeof (AWSGrid.saveData) == 'function') {
						vflag = AWSGrid.saveData(null, gridName, false, isValidateForm);// 自动保存时，不提示消息
						if (vflag === false) {// ajax子表有校验问题，退出后续操作
							clearInterval(AWS_INTEVAL_ID);
							enableAll();
							return false;
						}
					}
				}
			}
			clearInterval(AWS_INTEVAL_ID);
			//中断并警告
			if (UIValidate.alertInfo(null, {isTransact: isTransact})) {
				return false;
			}
			saveOP();
			return true;
		}
	},
	tmpCopy: function () {
	}
};
var AWSFormIAE = {
	intId: "",
	initIAEUI: function () {
		var that = this;
		var dlg = "";
		dlg += "<div id='fileIAEInfos' style='display:none;z-index:500;'>";
		dlg += "<div id='fileIAEInfosContent' class='dlg-content' style='height : 239px;overflow-y:auto;'>";
		dlg += "<table class='awsui-ux'>";
		dlg += "<tbody><tr>";
		dlg += "<td>";
		dlg += "<table class='table table-thin table-hover' id='fileAllInfos'>";
		dlg += "<thead>";
		dlg += "<tr>";
		dlg += "<th width='243px'>" + 文件名 + "</th>";
		dlg += "<th width='180px'>" + 执行时间 + "</th>";
		dlg += "<th width='170px'>" + 状态 + "</th>";
		dlg += "<th width='78px'>" + 操作 + "</th>";
		dlg += "</tr>";
		dlg += "</thead>";
		dlg += "<tbody>";
		dlg += "</tbody>";
		dlg += "</table>";
		dlg += "</td>";
		dlg += "</tr>";
		dlg += "</tbody></table>";
		dlg += "</div>";
		dlg += "</div>";
		if ($("#fileIAEInfos").length == 0) {
			$('body').append($(dlg));
		}
		$('#fileIAEInfos').dialog({
			width: 800,
			title: 任务状态,
			onClose: function () {
				window.clearInterval(that.intId);
			},
			scrollDiv: $("#fileIAEInfosContent"),
			buttons: [{
				text: 隐藏,
				cls: 'blue',
				handler: function () {
					$('#fileIAEInfos').dialog('close');
				}
			}]
		});
	},
	// 导入
	importGridData: function (formItemDefId, fileName, originalFileName) {
		var bindId = $("#fieldTableBindId").length > 0 ? $("#fieldTableBindId").val() : "";
		var params = {
			cmd: "CLIENT_BPM_FORM_PAGE_GRID_IMPDATA",
			processInstId: $("#processInstId").val(),
			taskInstId: $("#taskInstId").val(),
			formItemDefId: formItemDefId,
			fieldTableBindId: bindId,
			groupValue: $("#taskInstId").val() == "" ? $("#boId").val() : $("#taskInstId").val(),
			fileName: fileName,
			originalFileName: originalFileName,
			BPMHostName: $("#BPMHostName").val()
		};
		var callbackFn = function () {
			if ($("table[id$='Grid-Zone-" + formItemDefId + "']").length > 0) {
				AWSCommonGrid.gotoPage(formItemDefId, 1, true, function () {
					//执行默认规则
					if (dynamicRule) {
						var boDefName = $("table[id$='Grid-Zone-" + formItemDefId + "']").attr("bodefname");
						dynamicRule.commGridAfterImportEvent(boDefName);
						dynamicRule.executeFormulaByGridAdd(boDefName);
					}
				});
			}
			if ($("#AWSGridBoDefName-" + formItemDefId).length > 0) {
				var boDefName = $("#AWSGridBoDefName-" + formItemDefId).val();
				var boDefId = $("#AWSGridBoDefID-" + boDefName).val();
				AWSGrid.refreshData(boDefId, boDefName, false);
				//执行默认规则
				if (dynamicRule) {
					dynamicRule.executeFormulaByFirstCreate(boDefName);
					dynamicRule.executeFormulaByGridAdd(boDefName);
				}
				AWSGrid.getGrid(boDefName).awsGrid("refresh");
			}
			//手动关闭dialog
			$('#fileIAEInfos').fadeOut(300, function () {
				var title = $("#fileIAEInfos").find(".dlg-title").text();
				$('#fileIAEInfos').attr("title", title).removeClass("awsui-dialog");
				$("#fileIAEInfos").remove();
			});
			$("#window-mask").fadeOut(300, function () {
				$("#window-mask").remove();
			});
			//手动关闭dialog结束
		};
		this.doExportAjax(params, callbackFn);
	},
	// 导出
	exportGridData: function (formItemDefId, isTpl) {
		if (isTpl == undefined) {
			isTpl = false;
		}
		this.initIAEUI();
		var config = {
			isTpl: isTpl
		};
		var bindId = $("#fieldTableBindId").length > 0 ? $("#fieldTableBindId").val() : $("#processInstId").val();
		var params = {
			cmd: "CLIENT_BPM_FORM_PAGE_GRID_EXPDATA",
			processInstId: $("#processInstId").val(),
			taskInstId: $("#taskInstId").val(),
			formItemDefId: formItemDefId,
			bindId: bindId,
			config: awsui.encode(config),
			BPMHostName: $("#BPMHostName").val()
		};
		this.doExportAjax(params);
	},
	// ajax调用类
	doExportAjax: function (params, callbakcFn) {
		var that = this;
		disableAll();
		params = params ? params : {};
		params['sid'] = $("#sid").val();
		params['BPMHostName'] = $("#BPMHostName").val();
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			dataType: 'json',
			data: params,
			timeout: 600000,
			alert: false,
			success: function (r) {
				enableAll();
				if (r.result == "ok") {
					if (r.msg != null && r.msg != "") {
						$.simpleAlert(r.msg, "info", 1000);
					}
					window.clearInterval(that.intId);
					if ($('#fileIAEInfos').length > 0) {
						$('#fileAllInfos tbody').html("");
					}
					$('#fileAllInfos tbody').append(r.data.html);
					if (r.data.cacheId == null) {
						return;
					}
					params["cacheId"] = r.data.cacheId;
					params["cmd"] = "CLIENT_BPM_FORM_PAGE_GRID_IAECHECK";
					that.intId = setInterval(function () {
						that.doExportAjaxCheckShow(params, that.intId, callbakcFn);
					}, 1000);
				} else if (r.result == "error") {
					$.simpleAlert(导出失败 + r.msg, r.result);
				} else {
				}
			}
		});
	},
	// 导出检测(界面化)
	doExportAjaxCheckShow: function (params, intId, callbackFn) {
		var that = this;
		params = params ? params : {};
		params["type"] = "interface";
		var cacheId = params["cacheId"];
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			dataType: 'json',
			data: params,
			timeout: 600000,
			alert: false,
			success: function (r) {
				if (r.result == "error") {
					window.clearInterval(that.intId);
					$.simpleAlert(操作失败 + "\n" + r.msg, "error");
				} else if (r.result == "warning") {
					window.clearInterval(that.intId);
					$.simpleAlert(操作失败 + "\n" + r.msg, "error");
				} else {
					var tds = $("#" + cacheId).find("td");
					var action = $("#" + cacheId).find("#IAEAction").val();
					var msg = "";
					if (r.data.complete == true) {
						window.clearInterval(that.intId);
						var urljson = r.data.urljson;
						if (urljson.result == "error") {
							$.simpleAlert(urljson.msg, "error");
							tds.eq(2).html("<font color='red' style='cursor:help;' >" + 操作失败 + "</font>");
							onclick = '$.simpleAlert(\"" + urljson.msg + "\",\"error\");return false;';
							tds.eq(2).find("font").on("click", function () {
								$.simpleAlert(urljson.msg, "error");
							});
							tds.eq(3).html("<a href='#' title=\"" + 删除 + "\" onclick=\"removeExport('" + cacheId + "');return false;\"><img src=\"../commons/img/instance/task/delete16.png\"/></a>");
						} else if (urljson.result == "warning") {
							$.confirm({
								title: 提示,
								content: urljson.msg,
								model: false,
								type: "alert"
							});
							tds.eq(2).html("<font color='red' style='cursor:help;'>" + 操作失败 + "</font>");
							tds.eq(2).find("font").on("click", function () {
								$.confirm({
									title: 提示,
									content: urljson.msg,
									model: false,
									type: "alert"
								});
							});
							tds.eq(3).html("<a href='#' title=\"" + 删除 + "\" onclick=\"removeExport('" + cacheId + "');return false;\"><img src=\"../commons/img/instance/task/delete16.png\"/></a>");
						} else {
							msg = 完成;
							tds.eq(2).html(msg);
							var buttons = "";
							if (action == "export") {
								buttons += "<a href='#' title=\"" + 下载 + "\" onclick=\"downLoadExport('" + cacheId + "','" + urljson.msg + "');return false;\"><img src=\"../commons/js/jquery/themes/default/ui/images/download.png\"/></a>&nbsp;&nbsp;";
							} else {
							}
							buttons += "<a href='#' title=\"" + 删除 + "\" onclick=\"removeExport('" + cacheId + "');return false;\"><img src=\"../commons/img/instance/task/delete16.png\"/></a>";
							tds.eq(3).html(buttons);
							// 如果有回调函数则调用
							if (callbackFn) {
								callbackFn();
							}
						}
					} else {
						if (r.data.state == "loading") {
							tds.eq(2).html(正在准备数据);
							tds.eq(3).html("<a href='#' title=\"" + 删除任务 + "\" onclick=\"removeExport('" + cacheId + "');return false;\"><img src='../commons/img/instance/process/terminate16.png'/></a>");
						} else if (r.data.state == "writing") {
							msg = action == "export" ? 正在写入文件 : 正在提交数据;
							tds.eq(2).html(msg);
							tds.eq(3).html("");
						} else {
							var proBarHtml = getProBarHtml(tds.eq(2), r.data.nownum, r.data.total);
							if (proBarHtml != null) {
								tds.eq(2).html(proBarHtml);
							}
						}
					}
				}// result OK end
			}
		});
	},
	showIAEHistory: function () {
		var params = {
			cmd: "CLIENT_BPM_FORM_PAGE_GRID_IAEHISTORY",
			appId: $("#appId").val(),
			processGroupId: processGroupId
		};
		this.doExportAjax(params);
	}
};
var AWSGridUtil = {
	/** ---------以下部分是子表的公共方法---------* */
	/**
	 * 导出数据
	 */
	exportData: function (formItemDefId) {
		AWSFormIAE.exportGridData(formItemDefId);
	},
	/**
	 * 下载模板
	 */
	downloadTpl: function (formItemDefId) {
		AWSFormIAE.exportGridData(formItemDefId, true);
	},
	/**
	 * 初始化导入按钮，进行上传操作，上传成功后执行导入数据
	 */
	initUploadBtnEvent: function (btnObj) {
		var btn = $(btnObj);
		var id = btn.attr("id");
		var span = $("<span id='span_" + id + "' class='button form_import_btn' >" + 导入 + "</span>");
		btn.before(span);
		btn.hide();
		var formItemId = id.replace("FormGridTB_", "").replace("_Btn_ImportExcel", "");
		var formatSize = function (size) {
			if (size == '0') {
				return "-";
			}
			size = parseFloat(size);
			var units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB', 'BB'];
			var step = 1024;
			var unitIndex = 0;
			while (true) {
				if (size > 1024) {
					size = parseFloat(size / step).toFixed(2);
					unitIndex++;
				} else {
					break;
				}
			}
			return size + units[unitIndex];
		};
		$("#span_" + id).upfile({
			sid: $("#sid").val(),
			appId: $("#appId").val(),
			groupValue: $("#taskInstId").val() == "" ? $("#boId").val() : $("#taskInstId").val(),
			fileValue: formItemId,
			numLimit: 1,
			sizeLimit: 10 * 1024 * 1024,
			repositoryName: "!form-grid-upload",
			filesToFilter: [["Document (*.xls;*.xlsx;)", "*.xls;*.xlsx;"]],
			isShowProgress: false,
			add: function (e, data) {
				$.simpleAlert("close");
				var returnflag = true;
				// if ($("#isCreate").val() == "true") {
				// $.simpleAlert(请先保存表单数据, "info");
				// returnflag = false;
				// }
				if (returnflag) {
					// 在状态对话框中增加文件内容的进度
					$.each(data.files, function (index, file) {
						var dotIndex = file.name.lastIndexOf(".");
						if (dotIndex == -1) {
							returnflag = false;
							$.simpleAlert(导入文件必须是文件, "info", 2000);
							return false;
						}
						var fileType = file.name.substring(dotIndex, file.name.length);
						fileType = fileType.toLowerCase();
						// 忽略文件类型大小写
						if (fileType != ".xls" && fileType != ".xlsx") {
							returnflag = false;
							$.simpleAlert(导入文件必须是文件, "info", 2000);
							return false;
						}
						var trId = "tr" + index;
						var trobj = $('<tr id="' + trId + '"></tr>');
						$("#fileAllInfos tbody").append(trobj);
						trobj.append("<td>" + file.name + "</td>");
						trobj.append("<td align='center'>&nbsp;</td>");
						trobj.append("<td align='center'>" + 开始上传大小 + formatSize(file.size) + "</td>");
						trobj.append("<td align='center'>&nbsp;</td>");
					});
				}
				return returnflag;
			},
			progress: function (e, data) {
				// 处理进度
				$.each(data.files, function (index, file) {
					var tds = $("#fileAllInfos tbody tr[id='tr" + index + "']").find("td");
					var percent = Math.floor((data.loaded / data.total) * 100);
					tds.eq(2).html(上传 + percent + "%，" + 大小 + formatSize(data.total));
				});
			},
			done: function (e, data) {
				// 上传完成后，开始调用导入代码
				if (awsui.ajax.ok(data.result.data)) {
					var fileName = data['result']['data']['data']['attrs']['fileName'];
					var originalFileName = data['result']['data']['data']['attrs']['originalFileName'];
					AWSFormIAE.initIAEUI();
					AWSFormIAE.importGridData(formItemId, fileName, originalFileName);
				} else {
					awsui.ajax.alert(data.result.data);
				}
			}
		});
	},
	/**
	 * 返回一个子表的过滤条件
	 */
	getGridCondition: function (formItemDefId) {
		var advanceCondition = [];
		$("#popbox_" + formItemDefId + " input[id*='OBJ_']").each(function () {
			if ($(this).val() != '' && $(this).val() != null && $(this).attr("id").indexOf("_awsui_combobox_display_value_") < 0 && $(this).attr("type") != "radio" && $(this).attr("type") != "checkbox") {
				if (typeof ($(this).attr("componentId")) != "undefined") {
					//判断是不是时间类型
					if ($(this).attr("componentId") == "AWSUI.Date") {
						advanceCondition.push({
							'T': 'date',
							'C': $(this).attr("compare"),
							'F': $(this).attr("id").split("OBJ_")[0],
							'V': $(this).val()
						});
					}
				} else {
					advanceCondition.push({
						'T': '',
						'C': $(this).attr("compare"),
						'F': $(this).attr("id").split("OBJ_")[0],
						'V': $(this).val()
					});
				}
			}
		});
		$("#popbox_" + formItemDefId + " select[id*='OBJ_']").each(function () {
			if ($(this).val() != '') {
				var v = $(this).val();
				if (v != null) {
					if (v instanceof Array) {
						v = v.join(",");
					}
					advanceCondition.push({'T': '', 'C': $(this).attr("compare"), 'F': $(this).attr("id").split("OBJ_")[0], 'V': v});
				}
			}
		});
		$("#popbox_" + formItemDefId + " input[type='radio']:checked").each(function () {
			if ($(this).val() != "") {
				advanceCondition.push({
					'T': '',
					'C': 'like',
					'F': $(this).attr("name").split("OBJ_")[0],
					'V': $(this).val()
				});
			}
		});
		if ($("#popbox_" + formItemDefId + " input[type='checkbox']:checked").length > 0) {
			var value = "";
			var name = ""
			$("#popbox_" + formItemDefId + " input[type='checkbox']:checked").each(function () {
				if ($(this).parent().next().html() != "") {
					value += $(this).val() + ",";
					name = $(this).attr("name").split("OBJ_")[0];
				}
			});
			if (value.length > 0) {
				value = value.substring(0, value.length - 1);
			}
			advanceCondition.push({'T': '', 'C': 'like', 'F': name, 'V': value});
		}
		if (advanceCondition.length > 0) {
			return JSON.stringify(advanceCondition);
		} else {
			return "";
		}
	}
};

// 下载导出任务
function downLoadExport(id, urljsonstr) {
	var frame = $("#isMainForm").val() == "true" ? $("#downfileFrame") : parent.$("#downfileFrame");
	if (urljsonstr.indexOf("./df") == 0) {
		frame.attr("src", urljsonstr);
	} else {
		urljsonstr = unescape(urljsonstr);
		var urljson = JSON.parse(urljsonstr);
		if (urljson.result == "error") {
			$.simpleAlert(下载错误执行导出时失败 + urljson.msg, "error");
		} else {
			frame.attr("src", urljson.msg);
		}
	}
	return false;
}

// 终止（删除）导出任务
function removeExport(id) {
	var that = window.AWSFormIAE;
	window.clearInterval(that.intId);
	var params = {
		cmd: "CLIENT_BPM_FORM_PAGE_GRID_IAECHECK",
		sid: $("#sid").val(),
		cacheId: id,
		order: "stop",
		BPMHostName: $("#BPMHostName").val()
	};
	var p = {
		type: "POST",
		url: "./jd",
		data: params,
		timeout: 600000,
		dataType: "json",
		alert: false,
		success: function (r) {
			if (r.result == "error") {
				$.simpleAlert(删除失败 + r.msg, "error");
			} else {
				$.simpleAlert(任务已删除, "ok", 2000);
				$("#" + id).remove();
				if ($("#fileAllInfos tr").length <= 1) {
					$('#fileIAEInfos').dialog('close');
				}
			}
		},
		error: function (data, ioArgs) {
			$.simpleAlert(数据加载失败 + data, "error", 2000, {
				model: true
			});
		}
	};
	awsui.ajax.request(p);
	return false;
}

function getProBarHtml(td, nownum, total) {
	var showValue = nownum != null && nownum != "" ? parseInt(nownum, 10) : 0;
	var max = parseInt(total, 10);
	var per = parseFloat(showValue / max * 100, 2).toFixed(2);
	var borderRadius = per != 100 ? "3px 0px 0px 3px" : "3px;";
	// 如果存在进度条
	var divObj = td.find("div.iae-progressBar");
	if (divObj.length > 0) {
		var spanObj = divObj.eq(0).find("span");
		spanObj.attr("awsui-qtip", per + "%");
		spanObj.text(nownum + "/" + total);
		var childrenDiv = divObj.eq(0).find("div");
		childrenDiv.animate({
			width: per + "%"
		}, 300);
		return;
	}
	var html = "<div class=\"iae-progressBar\">";
	html += "<div style=\"width: " + per + "%;border-radius:" + borderRadius + "\">";
	html += "<span awsui-qtip=\"" + per + "%\">" + nownum + "/" + total + "</span></div></div>";
	return html;
}

/**
 * 当页面有html排版时重新给oldFormData赋值
 */
function setNewEditorValueToOldFormData(uEditor, fieldName) {
	try {
		var oldFormData = $("#oldFormData").val();
		if (oldFormData == undefined) {
			return false;
		}
		var formDataJson = awsui.decode(oldFormData);
		if (uEditor != undefined) {// HTML排版
			var value = uEditor.getContent();
			formDataJson[fieldName] = value;
		}
		$("#oldFormData").val(awsui.encode(formDataJson));
	} catch (e) {
	}
}

function commentChangeEvent($commentObj) {
	if (window.auditMenuChange && typeof (window.auditMenuChange) == "function") {
		try {
			auditMenuChange($commentObj);
		} catch (e) {
		}
	}else{
		commentMsgRequiredMobile($commentObj);
	}
}

/**
 * 生成测试用例的dialog（选择@公式策略）
 */
function genTestCase1() {
	if ($('#genTestCaseDialog').length === 0) {
		var html = '';
		html += '<div id="genTestCaseDialog" style="width:300px;height: 140px;display:none;">';
		html += '     <table class="awsui-ux" width="100%" cellspacing="3" cellpadding="0">';
		html += '        <tbody>';
		html += '             <tr>';
		html += '                     <td style="width: 100px">@公式策略</td>';
		html += '                     <td><select  id="atStrategy"  style="width: 160px;">';
		html += '                             <option value="1">解析!@公式</option>';
		html += '                             <option value="2">解析所有@公式</option>';
		html += '                             <option value="3">不解析@公式</option>';
		html += '                         </select></td>';
		html += '             </tr>';
		html += '         </tbody>';
		html += '    </table>';
		html += '</div>';
		$(document.body).append(html);
		$('#atStrategy').select2({minimumResultsForSearch: "Infinity"});
	}
	$("#genTestCaseDialog").dialog({
		title: '生成测试用例',
		buttons: [
			{
				text: '确定', cls: "blue", handler: function () {
					genTestCase2();
				}
			},
			{
				text: '取消', handler: function () {
					$("#genTestCaseDialog").dialog('close');
				}
			}
		]
	});
}

/**
 * 生成测试用例
 */
function genTestCase2() {
	$("#genTestCaseDialog").dialog('close');
	$.simpleAlert('正在生成测试用例...', 'loading', 'no');
	awsui.ajax.request({
		url: "./jd",
		method: "POST",
		loading: false,
		alert: false,
		async: false,
		data: {
			cmd: "com.actionsoft.apps.addons.pat.form_gen_test_case",
			sid: $("#sid").val(),
			taskInstId: $("#taskInstId").val(),
			atStrategy: $('#atStrategy').val()
		},
		success: function (ro) {
			$.simpleAlert('close');
			if (ro.result === 'ok') {
				var button = '';
				if (parent.parent.parent.bmtabs) {//如果是在工作箱环境
					button = '<button id="locateTestCase" type="button" class="button blue" style="margin-left:20px;margin-top: 5px;" onclick="locateTestCase(\'' + ro.data.testCaseId + '\')">定位到该测试用例</button>';
				}
				$.simpleAlert('测试用例已经生成，名称：' + ro.data.testCaseName + button, ro.result, 'no');
			} else {
				$.simpleAlert(ro.msg, ro.result);
			}
		}
	});
}

/**
 * 定位到测试用例
 * @param testCaseId
 */
function locateTestCase(testCaseId) {
	var processDefId = $('#processDefId').val();
	//检查流程tab是否打开
	if (parent.parent.parent.bmtabs.tabContentPanel.find(".awsui-layout-iframe[index=" + processDefId + "]").length) {
		parent.parent.parent.bmtabs.focusTab(processDefId);
		var designerWindow = $(parent.parent.parent.document).find('iframe[name=AWS_BM_Tab_WF' + processDefId + ']')[0].contentWindow;
		var patIframe = $(designerWindow.document).find('#designerPatIframe');
		var patWindow = patIframe[0].contentWindow;
		if (patWindow.testCaseMod) {//流程自动化window已经初始化
			if (designerWindow.$('#testCaseContainer').is(':hidden')) { //自动打开流程自动化测试窗口
				designerWindow.$('#toolbar-testCaseMgr').trigger('click');
			}
			patWindow.testCaseMod.loadTestCaseList(testCaseId);
		} else {
			patIframe.off('load.pat').on('load.pat', function () {
				patWindow.testCaseMod.loadTestCaseList(testCaseId);
				patIframe.off('load.pat');
			});
			designerWindow.$('#toolbar-testCaseMgr').trigger('click');
		}
	} else {
		//simpleAlert中再次使用会关闭已有的，所以使用浏览器原生alert
		alert('流程设计器未打开', 'warning');
	}
}

/**
 * 处理html组件
 * @param html2pdf 是否是html2pdf场景
 */
function handelHtmlUI(html2pdf) {
	$(".readonly-html-div").children().hide();
	$(".readonly-html-div").show();
	$(".readonly-html-div").each(function (i, htmlDiv) {
		if (html2pdf === true) {
		} else {
			$(htmlDiv).width($(htmlDiv).width());
		}
		$(htmlDiv).children().show();
	});
	$(".readonly-html-div").each(function (i, htmlDiv) {
		$(htmlDiv).find("img").each(function (i, img) {
			$(img).hide();
		});
		$(htmlDiv).find("table").each(function (i, item) {
			$(item).hide();
		});
		$(htmlDiv).find("img").each(function (j, img) {
			var w = $(htmlDiv).width();
			if (w < $(img).width()) {
				var h = $(img).attr("h");
				if (html2pdf === true) {
					var div = $("<div style='overflow:auto;'></div>");
				} else {
					var div = $("<div style='width:" + w + "px;overflow:auto;'></div>");
				}
				$(img).before(div);
				if ($("#deviceType").val() == "mobile" || $("#deviceType").val() == "weixin") {
					//需要处理一个url打开，另外其他附件中也需要
					var src = $(img).attr("src")
					src = src.replace("attachment=true", "attachment=false");
					var url = src.substring(0, src.indexOf("df"));
					url += "w?sid=" + $("#sid").val() + "&cmd=CLIENT_MOBILE_VIEW_IMG&url=" + encodeURIComponent(src);
					var a;
					if ($("#deviceType").val() == "mobile") {
						a = $("<a onclick='awsWebview.openWebview(\"" + url + "\",true)'></a>");
					} else if ($("#deviceType").val() == "weixin") {
						a = $("<a href='" + url + "'></a>");
					}
					div.append(a);
					$(img).appendTo(a);
				} else {
					div.append($(img));
				}
			}
			$(img).show();
			if (html2pdf === true) {
				$(img).css({'max-width': '100%', 'max-height': '100%'});
			}
		});
		$(htmlDiv).find("table").each(function (j, item) {
			var width = $(htmlDiv).width();
			var div = $("<div style='width:" + width + "px;overflow:auto;'></div>");
			$(item).before(div);
			div.append($(item));
			$(item).show();
		});
		$(htmlDiv).find("ul").each(function (j, ul) {
			$(ul).css("width", "");
		});
	});
}

/*!
 * =====================================================
 * AWS表单有效性校验
 * =====================================================
 */

/*
 *  data是 所有数据
 */
/**
 *
 * @param data 数据
 * @param field
 * @param value
 * @param isGrid
 * @param record
 * @returns true 时会中断校验
 */
function checkValidateAll(obj) {
	var boName = obj.boDefName, field = obj.boItemModel, isGrid = obj.isGrid, value = obj.value, data = obj.data;
	if (typeof (formValidateRule) == null || data == null || data == "") {
		return true;
	}
	var isBreak = false;
	if (isGrid) {
		if (window.formValidateRule && formValidateRule[boName] != null && formValidateRule[boName][field] != null) {
			var rules = formValidateRule[boName][field];
			obj.boName = obj.boName ? obj.boName : obj.boDefName;
			obj.field = obj.field ? obj.field : obj.boItemModel;
			isBreak = awsRuleCheck(rules, obj);
		}
	} else {
		var fields = $("#boItemList").val().split(";");
		for (var i = 0; i < fields.length; i++) {
			var key = fields[i];
			//当字段设置只读时不做有效性校验
			if ($("#" + key + "_Readonly").length > 0) {
				continue;
			}
			if (window.formValidateRule && formValidateRule.formMain != null && formValidateRule.formMain[key] != null) {
				var rules = formValidateRule.formMain[key];
				isBreak = awsRuleCheck(rules, {
					value: data[key],
					data: data,
					field: key,
					boName: boName
				});
				if (isBreak == "break") {
					return isBreak;
				}
			}
		}
	}
	return isBreak;
}

/*
 * 返回字符串break时会中断校验（仅为兼容customUITooltip），返回其他则不中断
 */
function awsRuleCheck(rules, obj) {
	var v = obj.value, isGrid = obj.isGrid, data = obj.data, type = rules.type, rule = rules.rule, tip = rules.tip, data = obj.data, vErr = rules.vErr, field = obj.field, boName = obj.boName;
	if (v == undefined) {
		return true;
	}
	if (v === "") {//值为空不校验
		return true;
	}
	//逻辑暂留
	if (v === "" && (rule === "" || rule.indexOf('$[' + field + ']') != -1 || type == 're_rule')) {//包含当前值的规则如果值为空，则不校验
		return true;
	}
	tip = tip || "";
	var gridCheck = isGrid;
	var validate = true;
	if (type == "email") {
		validate = /^\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/g.test(v);
	} else if (type == "url") {
		if (v.indexOf(".") > -1) {
			if (v.indexOf("./w?") == 0 && v.indexOf("sid=") > 0 && v.indexOf("cmd=") > 0) { // 平台URL
				validate = true;
			} else {
				var strRegex = "^((https|http|ftp|rtsp|mms)?://)" + "?(([0-9a-z_!~*'().&amp;=+$%-]+: )?[0-9a-z_!~*'().&amp;=+$%-]+@)?"// ftp的user@
					+ "(([0-9]{1,3}\.){3}[0-9]{1,3}"// IP形式的URL- 199.194.52.184
					+ "|"// 允许IP和DOMAIN（域名）
					+ "([0-9a-z_!~*'()-]+\.)*"// 域名- www.
					+ "([0-9a-z][0-9a-z-]{0,61})?[0-9a-z]\."// 二级域名
					+ "[a-z]{2,6})"// first level domain- .com or .museum
					+ "(:[0-9]{1,4})?"// 端口- :80
					+ "((/?)|"// a slash isn't required if there is no file name
					+ "(/[0-9a-z_!~*'().;?:@&amp;=+$,%#-]+)+/?)$";
				validate = new RegExp(strRegex).test(v.split("?")[0]);
			}
		} else {
			validate = false;
		}
	} else if (type == "cardno") {
		validate = checkIdcard(v);
	} else if (type == "postcode") {
		validate = /^\d{6}$/.test(v);
	} else if (type == "length_range") {
		var s = rule.split(";");
		validate = v.length >= parseInt(s[0]) && v.length <= parseInt(s[1]);
	} else if (type == "length_min") {
		validate = v.length >= parseInt(rule);
	} else if (type == "length_max") {
		validate = v.length <= parseInt(rule);
	} else if (type == "num_range") {
		var s = rule.split(";");
		try {
			validate = eval(v + ">=" + s[0] + "&&" + v + "<=" + s[1]);
		} catch (e) {
			validate = false;
			tip = 数值范围校验出错请确认值 + "[" + v + "]" + 的有效性;
		}
	} else if (type == "num_max") {
		try {
			validate = eval(v + "<=" + rule);
		} catch (e) {
			validate = false;
			tip = 最大值校验出错请确认值 + "[" + v + "]" + 的有效性;
		}
	} else if (type == "num_min") {
		try {
			validate = eval(v + ">=" + rule);
		} catch (e) {
			validate = false;
			tip = 最小值校验出错请确认值 + "[" + v + "]" + 的有效性;
		}
	} else if (type == "text_rule") {
		var result = rule.match(/\$\[.+?\]/g);
		if (result != null) {
			for (var i = 0; i < result.length; i++) {
				var s = result[i];
				var ruleField = s.replace(/(^\$\[)|(\]$)/g, "");
				var fieldValue = gridCheck ? data[ruleField] : ui(ruleField);
				if (!gridCheck && typeof ($("#" + ruleField)) != "undefined") {
					//货币类型过滤一下逗号在比较
					if ("AWSUI.Currency" == $("#" + ruleField).attr("componentid")) {
						fieldValue = fieldValue.replace(",", "");
					}
				}
				rule = rule.replace(s, fieldValue != null ? fieldValue : "");
			}
		}
		try {
			validate = eval(rule);
		} catch (e) {
			validate = false;
			tip = 表达式 + "[" + rule + "]" + 执行出错请确认语句值为布尔值;
		}
	} else if (type == "re_rule") {
		try {
			var reg = eval(rule);
			validate = reg.test(v);
		} catch (e) {
			validate = false;
			tip = 正则表达式 + "[" + rule + "]" + 执行出错请确认语法正确;
		}
	} else if (type == "js") {
		try {
			validate = eval("(function (value, tip, record){" + rule + "})(v,tip,data)");
		} catch (e) {
			validate = false;
			tip = 脚本 + "[" + rule + "]" + 执行出错请确认脚本返回布尔值;
		}
	}
	if (!validate) {
		tip = tip.replace("{value}", v);
		if (type == "date_range" || type == "num_range" || type == "length_range") {
			var s = rule.split(";");
			tip = tip.replace("{1}", s[0]);
			tip = tip.replace("{2}", s[1]);
			tip = tip.replace("3-5", s[0] + "-" + s[1]);
		} else {
			tip = tip.replace("{1}", rule);
		}
		if (tip != null && tip != "") {
			if (isGrid) {
				tip = 第 + (data.rowIndx + 1) + 行 + tip;
			}
			UIValidate.pushInfo({
				itemName: field,
				tableName: boName,
				isBreak: vErr == 0,
				msg: tip
			});
		}
	}
}

function checkIdcard(num) {
	num = num.toUpperCase();
	// 身份证号码为15位或者18位，15位时全为数字，18位前17位为数字，最后一位是校验位，可能为数字或字符X。
	if (!(/(^\d{15}$)|(^\d{17}([0-9]|X)$)/.test(num))) {
		// alert('输入的身份证号长度不对，或者号码不符合规定！\n15位号码应全为数字，18位号码末位可以为数字或X。');
		return false;
	}
	// 校验位按照ISO 7064:1983.MOD 11-2的规定生成，X可以认为是数字10。
	// 下面分别分析出生日期和校验位
	var len, re;
	len = num.length;
	if (len == 15) {
		re = new RegExp(/^(\d{6})(\d{2})(\d{2})(\d{2})(\d{3})$/);
		var arrSplit = num.match(re);
		// 检查生日日期是否正确
		var dtmBirth = new Date('19' + arrSplit[2] + '/' + arrSplit[3] + '/' + arrSplit[4]);
		var bGoodDay;
		bGoodDay = (dtmBirth.getYear() == Number(arrSplit[2])) && ((dtmBirth.getMonth() + 1) == Number(arrSplit[3])) && (dtmBirth.getDate() == Number(arrSplit[4]));
		if (!bGoodDay) {
			// alert('输入的身份证号里出生日期不对！');
			return false;
		} else {
			// 将15位身份证转成18位
			// 校验位按照ISO 7064:1983.MOD 11-2的规定生成，X可以认为是数字10。
			var arrInt = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
			var arrCh = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2'];
			var nTemp = 0, i;
			num = num.substr(0, 6) + '19' + num.substr(6, num.length - 6);
			for (i = 0; i < 17; i++) {
				nTemp += num.substr(i, 1) * arrInt[i];
			}
			num += arrCh[nTemp % 11];
			return true;
		}
	}
	if (len == 18) {
		re = new RegExp(/^(\d{6})(\d{4})(\d{2})(\d{2})(\d{3})([0-9]|X)$/);
		var arrSplit = num.match(re);
		// 检查生日日期是否正确
		var dtmBirth = new Date(arrSplit[2] + "/" + arrSplit[3] + "/" + arrSplit[4]);
		var bGoodDay;
		bGoodDay = (dtmBirth.getFullYear() == Number(arrSplit[2])) && ((dtmBirth.getMonth() + 1) == Number(arrSplit[3])) && (dtmBirth.getDate() == Number(arrSplit[4]));
		if (!bGoodDay) {
			// alert(dtmBirth.getYear());
			// alert(arrSplit[2]);
			// alert('输入的身份证号里出生日期不对！');
			return false;
		} else {
			// 检验18位身份证的校验码是否正确。
			// 校验位按照ISO 7064:1983.MOD 11-2的规定生成，X可以认为是数字10。
			var valnum;
			var arrInt = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
			var arrCh = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2'];
			var nTemp = 0, i;
			for (i = 0; i < 17; i++) {
				nTemp += num.substr(i, 1) * arrInt[i];
			}
			valnum = arrCh[nTemp % 11];
			if (valnum != num.substr(17, 1)) {
				// alert('18位身份证的校验码不正确！应该为：' + valnum);
				return false;
			}
			return true;
		}
	}
	return false;
}
