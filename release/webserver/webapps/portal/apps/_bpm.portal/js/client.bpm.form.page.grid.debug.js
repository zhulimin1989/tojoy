/*!
 * =====================================================
 * AWS普通子表运行库文件
 * v1.0 (http://www.actionsoft.com.cn)
 * 发布后文件名：client.bpm.form.page.grid.js
 * =====================================================
 */
var dictName;
var boId;
var gItemId;
$(function () {
	// 用于在普通子表页面准备好后，将主表单对话框中的按钮启用
	enableAll();
	AWSCommonGrid.subObject.initLink($("#subLinkInfo").val());
	// 处理返回按钮，AWSCommonGrid.subObject.infoLink.length 少于2个并且不是DW情况 ，隐藏返回
	if ($("#isMainForm").val() == "false") {
		var linkLength = AWSCommonGrid.subObject.infoLink.length;
		if (linkLength < 2 || parent.isSingleRecord == true) {
			$("#FORM_S_BTN_BACK").hide();
			$("#AWSRowPageBackToolbar").hide();
		} else {
			$("#FORM_S_BTN_BACK").show();
		}
	}
	if ($("#AWSRowPageToolbar").is(":hidden")) {
		jQuery("#FormGridRowPage").height($(window).height());
	}
	$("button[type='button'][id$='Btn_ImportExcel'][position='commongrid']").each(function () {
		AWSGridUtil.initUploadBtnEvent(this);
	});
	$("button[id^=FORM_S_BTN_]").each(function () {
		$(this).removeClass("ui-btn").removeClass("ui-shadow").removeClass("ui-corner-all");
	});
	$("table[commongrid='commongrid']").each(function () {
		AWSCommonGrid.isShowGridTableToolbar($(this));
	});
	$(window).resize(function () {
		// 普通子表的自适应
		$("table[commongrid='commongrid']").each(function () {
			var grid = $(this);
			AWSCommonGrid.setGridTableWidth(grid.attr("formitemid"), false);
		});
		//IE8直接返回
		if ($.browser.isIE8) {
			return;
		}
		// Ajax子表的自适应，仅处理宽度为百分比的情况
		if (window.AWSGrid) {
			for (i = 0; i < AWSGrid.list.length; i++) {
				var gridName = AWSGrid.list[i];
				var grid = AWSGrid.getGrid(gridName);
				if (grid) {
					var option = grid.awsGrid("option");
					if (option.width && (option.width + "").indexOf("%") > -1) {
						var percent = parseInt(option.width);
						var newWitdh = $("#" + gridName).parent().width() * (percent / 100);
						grid.width(newWitdh);
						grid.awsGrid("refresh");
					}
				}
			}
		}
	});
});
/**
 * AWS普通子表在页面中的操作（打开的窗口中）
 */
var AWSCommonGrid = {
	/**
	 * 子表页面中的新增按钮事件
	 */
	isSave: false,
	addData: function (formItemDefId) {
		AWSCommonGrid.isAddData = true;
		if (parent.$("#BTN_CHECKOUT").length > 0) {
			$.simpleAlert(并签任务未获取编辑权时不能新增数据, "info");
			return;
		}
		var openRow = function () {
			var lastlink = AWSCommonGrid.subObject.getLastLink();
			frmMain.cmd.value = "CLIENT_BPM_FORM_PAGE_S_COMMONGRID_OPEN_ROWDATA";
			frmMain.rowBoId.value = "";
			frmMain.isCreate.value = "true";
			frmMain.fieldTableBindId.value = lastlink.fieldTableBindId;
			frmMain.submit();
		};
		var modify = AWSFormUtil.checkModifyState();
		var saveRequired = true;
		if (window.gridAddFormSaveRequired != undefined) {
			saveRequired = window.gridAddFormSaveRequired;
		}
		if (modify == true && saveRequired == true) {
			this.saveRowData(openRow, false);
		} else {
			openRow();
		}
		return false;
	},
	/**
	 *
	 */
	openRowDataByNav: function (rowBoId) {
		if (rowBoId == "") {
			return;
		}
		var modify = AWSFormUtil.checkModifyState();
		if (modify == true) {
			$.simpleAlert(数据已经修改请先保存, "info");
			return false;
		}
		//让关联字段不错乱
		var fieldTableBindId = this.subObject.getLastLink().fieldTableBindId;
		this.formDataSubmit({
			boId: rowBoId,
			cmd: "CLIENT_BPM_FORM_PAGE_S_COMMONGRID_OPEN_ROWDATA",
			iframeTarget: "dialog_c_m_page_frame",
			doType: "self",
			nav: true,
			fieldTableBindId: fieldTableBindId
		});
		return false;
	},
	subObject: {
		infoLink: [],
		initLink: function (data) {
			if (data != "" && data != null) {
				this.infoLink = JSON.parse(BASE64.decoder(data));
			}
		},
		getLastLink: function () {
			if (this.infoLink.length > 0) {
				return this.infoLink[this.infoLink.length - 1];
			}
			return null;
		},
		getOpenSubInfoUrlParam: function (obj) {
			var sunInfo = this._getSubInfo();
			sunInfo.push(obj);
			return this._buildStr(sunInfo);
		},
		extractSubInfoUrlParam: function () {
			return this._buildStr(this._getSubInfo().splice(0, this.infoLink.length - 1));
		},
		getSubInfoUrlParam: function () {
			return this._buildStr(this._getSubInfo());
		},
		_buildStr: function (data) {
			return BASE64.encoder(JSON.stringify(data));
		},
		_getSubInfo: function () {
			return $.extend([], this.infoLink);
		}
	},
	changeToArgs: function (formItemDefId, boId, dlgWidth, dlgHeight, openMode, fieldTableBindId, isDetail, fieldTableBoItemName, bindId, isSaveMainWhenAdded) {
		if (typeof formItemDefId == "object") {
			return formItemDefId;
		} else {
			return {
				formItemDefId: formItemDefId,
				boId: boId,
				dlgWidth: dlgWidth,
				dlgHeight: dlgHeight,
				openMode: openMode,
				fieldTableBindId: fieldTableBindId,
				isDetail: isDetail,
				fieldTableBoItemName: fieldTableBoItemName,
				bindId: bindId,
				isSaveMainWhenAdded: isSaveMainWhenAdded
			}
		}
	},
	openRowData: function (formItemDefId, boId, dlgWidth, dlgHeight, openMode, fieldTableBindId, isDetail, fieldTableBoItemName, bindId, isSaveMainWhenAdded, gridBoDefName) {
		if ($.browser.isAWSMobilePortalApp || $.browser.isDingtalk) {
			var a = $("#ToolBarContent-" + formItemDefId).find(".form-grid-mobile-mc-add");
			var scrollTop = 0;
			try {
				// 防止IE出错
				scrollTop = getBodyScrollTop();
			} catch (e) {
			}
			$(document).off("visibilitychange.closeToGrid").on("visibilitychange.closeToGrid", function () {
				if (document.visibilityState == "visible") {
					setBodyScrollTop(scrollTop);
				}
			});
		}
		//新调用的请使用json格式，changeToArgs兼容旧格式但参数局限
		var args = this.changeToArgs(formItemDefId, boId, dlgWidth, dlgHeight, openMode, fieldTableBindId, isDetail, fieldTableBoItemName, bindId, isSaveMainWhenAdded);
		var formItemDefId = args.formItemDefId, boId = args.boId, dlgWidth = args.dlgWidth, dlgHeight = args.dlgHeight, openMode = args.openMode, fieldTableBindId = args.fieldTableBindId, isDetail = args.isDetail,
			fieldTableBoItemName = args.fieldTableBoItemName, bindId = args.bindId, isSaveMainWhenAdded = args.isSaveMainWhenAdded;
		var doType = args.doType == null ? "" : args.doType;//分为回退，刷新，直接打开（默认）
		var isCreate = boId == "";
		if (formItemDefId == "" || formItemDefId == null) {//formItemDefId只有在上一页下一页保存情况下取当前页的，返回情况跳转时会在sublinkinfo中取
			formItemDefId = $("#formItemDefId").val();
		}
		if ($("#isMainForm").val() == "true") {
			//主表时3种情况 （打开子表情况不用处理fieldTableBindId默认有值）
			if (fieldTableBoItemName == null || fieldTableBoItemName == "") {//fieldTableBoItemName不为空的时候是字段点击打开字段子表
				//新建和查看子表情况（要去掉fieldTableBindId）
				fieldTableBindId = ""; //fieldTableBindId字段子表时它才有值
			}
		} else {
			//子表页面3种情况
			if (isCreate) {
				//新增
				fieldTableBindId = $("#fieldTableBindId").val();
			}
		}
		var container = $("#isMainForm").val() == "true" ? window : parent;
		if ($(".awsui-select2.select2-hidden-accessible").length > 0) {
			$(".awsui-select2.select2-hidden-accessible").select2("close");
		}
		var that = this;
		if ($("#isMainForm").val() == "false" && $("#isCreate").val() == "true") {
			$.simpleAlert(请先保存子表数据, "info");
			return;
		}
		if ($("#BTN_CHECKOUT").length > 0) {
			$.simpleAlert(并签任务未获取编辑权时不能新增数据, "info");
			return;
		}
		if (($("#isCreate").val() == "true" || AWSFormUtil.checkModifyState()) && isSaveMainWhenAdded === true) {
			$.simpleAlert(请先保存表单数据, "info");
			return;
		}
		var openRow = function () {
			if (boId == "-") {// 通过编辑按钮打开
				var ids = AWSCommonGrid.getSelectedRows(formItemDefId);
				ids = ids.substring(0, ids.length - 1);
				if (ids.indexOf(",") > -1) {
					$.simpleAlert(请选择一条记录, "info");
					return;
				}
				boId = ids;
			}
			// 处理字段子表打开时的情况
			// if ($("#isMainForm").val() == "false") {
			// 	if (boId == '' && $("#rowBoId").val() != "") {
			// 		fieldTableBindId = $("#rowBoId").val();
			// 	}
			// }
			if (fieldTableBoItemName == undefined) {
				fieldTableBoItemName = '';
			}
			var submitFn = function () {
				// isDetail是字段子表的明细标志位,fieldTableBoItemName是字段名
				return that.formDataSubmit({
					formItemDefId: formItemDefId,
					boId: boId,
					cmd: "CLIENT_BPM_FORM_PAGE_S_COMMONGRID_OPEN_ROWDATA",
					iframeTarget: openMode == "dialog" ? "dialog_c_m_page_frame" : "side_c_m_page_frame",
					isDetail: isDetail,
					isCreate: isCreate,
					fieldTableBoItemName: fieldTableBoItemName,
					fieldTableBindId: fieldTableBindId,
					doType: doType
				});
			}
			// 防止字段子表行为时，多个子表的打开方式不一致的情况
			if (container.$("#side_c_m_page").is(":visible") && container.$("#dialog_c_m_page").is(":hidden")) {
				openMode = "side";
			}
			if (container.$("#side_c_m_page").is(":hidden") && container.$("#dialog_c_m_page").is(":visible")) {
				openMode = "dialog";
			}
			var isMobile = $("#isMobile").val() == "true";
			if (isMobile) {
				//处理返回时滚动条位置问题
				AWSCommonGrid.scrollTop = $("body").scrollTop() || $("html").scrollTop();
				if ($.browser.isIPhone) { //解决滚动下方后隐藏元素，渲染新界面高度不一致导致错乱问题
					$("body").scrollTop(0);
					$("html").scrollTop(0);
				}
				if (AWSCommonGrid.scrollTop == 0) {
					try {
						if (parent.$("#urlFormIframe").length == 1) {
							window.thisWindowFlag = true;
							if (parent.$("#urlFormIframe")[0].contentWindow.thisWindowFlag) {
								//ios移动端URL表单嵌套表单后只有URL表单有scrollTop
								AWSCommonGrid.scrollTop = parent.$("body").scrollTop();
								AWSCommonGrid.scrollTopP = true;
							}
						}
					} catch (e) {
					}
				}
				var params = that.buildSubParam({
					formItemDefId: formItemDefId,
					boId: boId,
					cmd: "CLIENT_BPM_FORM_PAGE_S_COMMONGRID_OPEN_ROWDATA",
					iframeTarget: openMode == "dialog" ? "dialog_c_m_page_frame" : "side_c_m_page_frame",
					isDetail: isDetail,
					isCreate: isCreate,
					fieldTableBoItemName: fieldTableBoItemName,
					fieldTableBindId: fieldTableBindId,
					doType: doType
				});
				params.mainFormData = JSON.stringify(AWSForm.getFormData());
				//保存主表单数据到cookie，子表单页面使用
				if (formItemDefId != null) {
					try {
						setCookie("mainFormDataId_" + formItemDefId, JSON.stringify(AWSForm.getFormData()));
					} catch (e) {
					}
				}
				if (bindId && bindId != "") {
					params.bindId = bindId;
				}
				var head = new String(document.location);
				if(head.indexOf("r/w") > -1) {
					head = head.substring(0, head.indexOf("r/w"));
				}else if(head.indexOf("r/or") > -1){
					head = head.substring(0, head.indexOf("r/or"));
				}
				if (awsWebview.openWebviewPost(head + "r/w", params) === false) {
					$(document).off("visibilitychange.closeToRefresh").on("visibilitychange.closeToRefresh", function () {
						if (document.visibilityState == "visible") {
							// 刷新主表中的子表
							var dynamicRuleExtends = {};
							dynamicRuleExtends.commonGridChange = dynamicRule.commonGridChange;
							dynamicRuleExtends.boDefName = gridBoDefName;
							dynamicRuleExtends.isCreate = isCreate;
							AWSCommonGrid.gotoPage(formItemDefId, 1, true, undefined, dynamicRuleExtends);
						}
					});
					if (window.dd || window.dingtalk) {
						$("table[formitemid]").each(function () {
							AWSCommonGrid.gotoPage($(this).attr("formitemid"), 1, true);
						});
						// 2020年2月15日 星期六 zhanghf
						// 钉钉客户端无法传递大数据，所以将该变量置空
						// 钉钉客户端无法支持级联主表的字段，无法支持计算规则
						delete params.mainFormData;
						if (dd.postMessage) {
							//钉钉小程序接口，小程序必须实现对此监听的对接！
							dd.postMessage({
								type: 'openRowData',
								url: head + "r/w",
								datas: params
							});
						} else {
							dd.biz.util.openLink({
								url: head + "r/w?" + awsWebview.jsonToUrlStr(params),//要打开链接的地址
								onSuccess: function (result) {
								},
								onFail: function (err) {
								}
							});
						}
						return;
					}
					if ($.browser.isFeishu) {
						delete params.mainFormData;
						window.h5sdk.ready(function () {
							window.h5sdk.biz.util.openLink({
								url: head + "r/w?" + awsWebview.jsonToUrlStr(params),
								title: ""
							});
						});
						return;
					}
					if (navigator.userAgent.toLowerCase().indexOf("minxingmessenger") > -1) {
						/*方舟*/
						delete params.mainFormData;
						var fzUrl = head + "r/w?" + awsWebview.jsonToUrlStr(params).replace(/\|/g, "%7C");//要打开链接的地址
						MXCommon.openUrlPage(fzUrl, function () {
						});
						return;
					}
					$("#mobile-header").hide();
					$("#form_nav").hide();
					$("#grid_data_open_div").show();
					$("#aws-form-container").hide();
					openUrlByFrame("grid_data_open_frame_mobile", params, true);
				}
				return false;
				//移动端结束
			}
			//pc开始------
			// 根据打开方式进行处理
			if (openMode == "dialog") {
				var finalWidth;
				if (dlgWidth.indexOf("%") > -1) {
					var str = dlgWidth.substring(0, dlgWidth.length - 1);
					finalWidth = $(window).width() * parseFloat(parseInt(str) / 100);
				} else {
					if (parseInt(dlgWidth) >= window.screen.width) {// 设置超过屏幕宽度
						dlgWidth = $(window).width();
					}
					finalWidth = dlgWidth;
				}
				finalWidth -= 60;
				var pageAreaHeight;
				if (dlgHeight.indexOf("%") > -1) {
					var str = dlgHeight.substring(0, dlgHeight.length - 1);
					pageAreaHeight = $(window).height() * parseFloat(parseInt(str) / 100);
				} else {
					if (parseInt(dlgHeight) >= window.screen.height) {// 设置超过屏幕高度
						dlgHeight = $(window).height();
					}
					pageAreaHeight = dlgHeight;
				}
				pageAreaHeight -= 140;
				if ($("#dialog_c_m_page").is(":hidden")) {
					AWSFormUI.openDialog("../commons/wait.htm", "", finalWidth, pageAreaHeight, true, function () {
						var confirmFn = function () {
							if (AWSCommonGrid.isSave) {
								// 刷新主表中的子表
								var dynamicRuleExtends = {};
								dynamicRuleExtends.commonGridChange = dynamicRule.commonGridChange;
								dynamicRuleExtends.boDefName = gridBoDefName;
								dynamicRuleExtends.isCreate = isCreate;
								AWSCommonGrid.gotoPage(formItemDefId, 1, true, undefined, dynamicRuleExtends);
								AWSCommonGrid.isSave = false;
							}
							dialog_c_m_page_frame.location = "../commons/wait.htm";
							if ($("#readonly").val() == "false" && window.isRefreshPage === true) {
								AWSFormUtil.refreshPage();
							}
						};
						if (document.getElementById('dialog_c_m_page_frame').contentWindow.AWSFormUtil == undefined) {
							return true;
						}
						var dialogFrameWindow = document.getElementById('dialog_c_m_page_frame').contentWindow;
						var modifyState = dialogFrameWindow.AWSFormUtil.checkModifyState();
						var readonly = dialogFrameWindow.$("#readonly").val();
						var isDetail = dialogFrameWindow.$("#isDetail").val();
						if (modifyState && readonly == "false" && isDetail == "false") {
							var flag = confirm(如果离开本页面所做的更改将会丢失);
							if (flag) {
								confirmFn();
								return true;
							} else {
								return false;
							}
						} else {
							confirmFn();
							return true;
						}
					});
				}
				submitFn();
			} else {
				var sideWidth = dlgWidth;
				if (sideWidth == "") {
					sideWidth = "80%";
				}
				var isMode = dlgHeight == "true" || dlgHeight == true;
				if ($("#side_c_m_page").is(":hidden")) {
					var duration = "slow";
					var closeCallback = function () {
						var pageFrameWindow = window;
						var sideFrameWindow = document.getElementById('side_c_m_page_frame').contentWindow;
						var confirmFn = function () {
							if (AWSCommonGrid.isSave) {
								// 刷新主表中的子表
								var dynamicRuleExtends = {};
								dynamicRuleExtends.commonGridChange = dynamicRule.commonGridChange;
								dynamicRuleExtends.boDefName = gridBoDefName;
								dynamicRuleExtends.isCreate = isCreate;
								AWSCommonGrid.gotoPage(formItemDefId, 1, true, undefined, dynamicRuleExtends);
								AWSCommonGrid.isSave = false;
							}
							if (isMode) {
								$.mask("close");
							}
							$("#side_c_m_page").animate({
								width: "0px"
							}, duration, function () {
								$("#side_c_m_page").hide();
								sideFrameWindow.location = "../commons/wait.htm";
							});
							if ($("#readonly").val() == "false" && window.isRefreshPage === true) {
								AWSFormUtil.refreshPage();
							}
						};
						var modifyState = sideFrameWindow.AWSFormUtil.checkModifyState();
						var readonly = sideFrameWindow.$("#readonly").val();
						var isDetail = sideFrameWindow.$("#isDetail").val();
						if (modifyState && readonly == "false" && isDetail == "false") {
							var flag = confirm(如果离开本页面所做的更改将会丢失);
							if (flag) {
								confirmFn();
								return true;
							} else {
								return false;
							}
						} else {
							confirmFn();
							return true;
						}
					};
					AWSFormUI.openSide("../commons/wait.htm", "", sideWidth, isMode, duration, submitFn, closeCallback);
				} else {
					submitFn();
				}
			}
		};
		var modify = AWSFormUtil.checkModifyState();
		var saveRequired = true;
		if (window.gridAddFormSaveRequired != undefined) {
			saveRequired = window.gridAddFormSaveRequired;
		}
		if (modify == true && saveRequired == true && $("AWS-MobileMultiColumnGrid-" + formItemDefId).length == 0) {//手机折列子表不判断该逻辑
			if ($("#isMainForm").val() == "true") {
				try {
					//子表新增的时候，将按钮ID重置一下，防止办理按钮校验数据
					FormToolBarAction.btn = "";
				} catch (e) {
				}
				AWSForm.saveFormData(false, openRow);
			} else {
				this.saveRowData(openRow);
			}
		} else {
			openRow();
		}
		return false;
	},
	/**
	 * 字段子表的返回操作
	 */
	back: function (notCheckModify) {
		var that = this;
		var backFunction = function () {
			// 返回的时候把表单路径处理一下，去掉上一个
			$("#currentPage").val('1');
			// 设置上一条下一条按钮隐藏
			if (!isMobile) {
				AWSCommonGrid.formDataSubmit({
					cmd: "CLIENT_BPM_FORM_PAGE_S_COMMONGRID_OPEN_ROWDATA",
					iframeTarget: "dialog_c_m_page_frame",
					doType: "back"
				});
			} else {
				//awsApp关闭
				if (awsWebview.isMobileAWSApp()) {
					awsWebview.closeCurrentWebview();
				} else if (window.dd || window.dingtalk) {
					dd.biz.navigation.close();
				} else if ($.browser.isFeishu) {
					if ($("#isMainForm").val() == "false") {
						parent.h5sdk.biz.navigation.close({
							onSuccess: function (result) {
							}
						});
					} else {
						window.h5sdk.biz.navigation.close({
							onSuccess: function (result) {
							}
						});
					}
				} else {
					if (that.subObject.infoLink.length > 1) {
						//如果还不是开始
						AWSCommonGrid.openRowData({
							cmd: "CLIENT_BPM_FORM_PAGE_S_COMMONGRID_OPEN_ROWDATA",
							doType: "back"
						});
					} else {
						parent.$("#form_nav").show();
						if (parent.$(".mobileMultiSel").size() != 0) {// 判断主表是否需要显示header
							parent.$("#mobile-header").show();
						}
						parent.$("#aws-form-container").show();
						if (parent.AWSCommonGrid.scrollTopP) {
							//url表单情况
							parent.parent.$("body").scrollTop(parent.AWSCommonGrid.scrollTop);
						} else {
							parent.$("body").scrollTop(parent.AWSCommonGrid.scrollTop);
							//兼容web情况样式问题
							parent.$("html").scrollTop(parent.AWSCommonGrid.scrollTop);
						}
						parent.AWSCommonGrid.scrollTop = 0;
						parent.$("#grid_data_open_div").hide();
						parent.$("#grid_data_open_frame_mobile").get(0).contentWindow.$("body").html("");
						parent.$("#grid_data_open_frame_mobile").attr("src", "");
					}
				}
			}
			return false;
		};
		if (!notCheckModify) {
			var modify = AWSFormUtil.checkModifyState();
			if (modify == true) {
				awsui.MessageBox.confirm('提示', 如果离开本页面所做的更改将会丢失, function () {
					backFunction();
				}, function () {
				});
			} else {
				backFunction();
			}
		} else {
			backFunction();
		}
	},
	triggerNext: function () {
		if ($("#mobileNextId").val() != '') {
			$("#mobileNextSpan").trigger("tap");
		} else {
			AWSCommonGrid.back();
		}
		return false;
	},
	buildSubParam: function (args) {
		//参数兼容结束
		var formItemDefId = args.formItemDefId || "", boId = args.boId || "", cmd = args.cmd, iframeTarget = args.iframeTarget || "", isDetail = args.isDetail || "", fieldTableBoItemName = args.fieldTableBoItemName || "", fieldTableBindId = args.fieldTableBindId || "";
		var type = args.doType == null ? "" : args.doType;//分为回退，刷新，直接打开（默认）
		if (isDetail == undefined) {
			isDetail = false;
		}
		if (fieldTableBoItemName == undefined) {
			fieldTableBoItemName = "";
		}
		if (formItemDefId == "") {
			formItemDefId = $("#formItemDefId").val();
		}
		var param = {
			sid: $("#sid").val(),
			cmd: cmd,
			processInstId: $("#processInstId").val(),
			isCreate: !!args.isCreate,
			openState: $("#openState").val(),
			currentPage: $("#currentPage").val(),
			taskInstId: $("#taskInstId").val()
		}
		if (type == "back") {
			//后退
			var subLinkInfo = this.subObject.infoLink[this.subObject.infoLink.length - 2];
			param = $.extend(param, subLinkInfo);
			param.subLinkInfo = this.subObject.extractSubInfoUrlParam(subLinkInfo);
		} else {
			var subLinkInfo = {
				boId: $("#boId").val(),
				rowBoId: boId,
				formItemDefId: formItemDefId,
				fieldTableBindId: fieldTableBindId,
				isDetail: isDetail,
				fieldTableBoItemName: fieldTableBoItemName
			}
			param = $.extend(param, subLinkInfo);
			if (type == "self") {
				//刷新
				//当上一条下一条时候让当前linkinfo设置为下一个路径，在下一条或上一条操作其他时候的返回会正常
				if (args.nav) {
					this.subObject.infoLink[this.subObject.infoLink.length - 1] = subLinkInfo;
				}
				param.subLinkInfo = this.subObject.getSubInfoUrlParam();
			} else {
				//前进
				param.subLinkInfo = this.subObject.getOpenSubInfoUrlParam(subLinkInfo);
			}
		}
		return param;
	},
	formDataSubmit: function (formItemDefId, boId, cmd, iframeTarget, isDetail, fieldTableBoItemName) {
		//新调用的请使用json格式，changeToArgs兼容旧格式但参数局限
		var formDataSubmitChangeToArgs = function (formItemDefId, boId, cmd, iframeTarget, isDetail, fieldTableBoItemName) {
			if (typeof formItemDefId == "object") {
				return formItemDefId;
			} else {
				return {
					formItemDefId: formItemDefId,
					boId: boId,
					cmd: cmd,
					iframeTarget: iframeTarget,
					isDetail: isDetail,
					fieldTableBoItemName: fieldTableBoItemName,
					fieldTableBindId: ""
				}
			}
		}
		var args = formDataSubmitChangeToArgs(formItemDefId, boId, cmd, iframeTarget, isDetail, fieldTableBoItemName);
		var param = this.buildSubParam(args);
		if ($("#isMobile").val() == 'true') {
			// // 如果是钉钉客户端暂时使用保存后返回主页的方案
			// if (window.dd || window.dingtalk) {
			// 	dd.biz.navigation.goBack();
			// 	return;
			// }
			// 钉钉客户端的逻辑调整到openUrlBySelf方法中特殊处理
			param.mainFormData = awsui.encode(AWSForm.getFormData())
			openUrlBySelf(param);
		} else {
			if ($("input#openByBOUrl").length > 0) {//bo链接表单打开子表单时，控制按钮展示
				param.openByBOUrl = true;
			}
			if (iframeTarget == "this" || $("#isMainForm").val() == "false") {
				try {
					var parentAWSForm = window.opener ? window.opener.AWSForm : parent.AWSForm;
					param.mainFormData = awsui.encode(parentAWSForm.getFormData());
				} catch (e) {
				}
				param.needTarget = true;
				openUrlByFrame("_self", param, false);
			} else {
				param.mainFormData = awsui.encode(AWSForm.getFormData());
				openUrlByFrame(args.iframeTarget, param, true);
			}
		}
		return false;
	},
	copyRowData: function () {
		awsui.MessageBox.prompt(提示, 请输入要复制记录的条数, function (val) {
			if (val == "") {
				return false;
			}
			if (isNaN(val)) {
				$.simpleAlert(请填写正确的数字, "info");
				return false;
			}
			var fieldTableBindId = "";
			if (AWSCommonGrid.subObject.infoLink.length > 0) {
				fieldTableBindId = AWSCommonGrid.subObject.infoLink[AWSCommonGrid.subObject.infoLink.length - 1].fieldTableBindId;
			}
			awsui.ajax.request({
				url: './jd',
				type: 'POST',
				dataType: 'json',
				alert: false,
				data: {
					sid: $("#sid").val(),
					cmd: 'CLIENT_BPM_FORM_PAGE_S_COMMONGRID_COPY_DATA',
					processInstId: $("#processInstId").val(),
					taskInstId: $("#taskInstId").val(),
					openState: $("#openState").val(),
					currentPage: $("#currentPage").val(),
					formItemDefId: $("#formItemDefId").val(),
					sourceRowBoId: $("#rowBoId").val(),
					cpCount: val
				},
				success: function (r) {
					$.simpleAlert(r.msg, r.result);
					if (r.result == "ok") {
					    if(AWSCommonGrid.subObject.getLastLink() != null){
                            AWSCommonGrid.subObject.getLastLink().rowBoId = $("#rowBoId").val();
                        }
						AWSCommonGrid.formDataSubmit({
							formItemDefId: $("#formItemDefId").val(),
							boId: $("#rowBoId").val(),
							cmd: "CLIENT_BPM_FORM_PAGE_S_COMMONGRID_OPEN_ROWDATA",
							iframeTarget: "this",
							fieldTableBindId: fieldTableBindId,
							doType: "self"
						});
					}
					return false;
				}
			});
		}, function () {
		});
	},
	/**
	 * 用于普通子表页面中保存
	 */
	saveRowData: function (callback, isShowMsg) {
        try {
            parent.AWSCommonGrid.isSave = true;
        } catch (e) {
            AWSCommonGrid.isSave = true;
        }
		$("#awsui_tooltip").remove();
		var isValidateForm = $("#isSaveRequired").val() == "true";
		AWSForm.validateMsg = "";//重置提示
		UIValidate.clearInfo();
		// 1.调用校验表单方法
		var validate = validateForm();
		// 过滤掉非BO表的字段
		var boItemList = $("#boItemList").val();
		// 2.调用表单保存的事件，可用来阻止表单继续处理
		// 表单自定义的事件处理，表单未验证需要返回false
		if (typeof (formSave) == "function") {
			var diy = formSave();
			if (diy == false) {
				$.mask("close");
				$.simpleAlert("close");
				return false;
			}
		}
		var formData = AWSForm.getFormData($('#frmMain'), boItemList);
		// 2.1有效性校验
		if (checkValidateAll({
			data: formData,
			boDefName: $("#boDefName").val()
		}) == "break") {
			return false;
		}
		$.simpleAlert(正在保存, "loading");

		function hideCloseButton() {
			try {
				if (parent.$("#dialog_c_m_page").is(":visible")) {
					parent.$("#dialog_c_m_page").children(".awsui-public-box-close").hide();
				}
				if (parent.$("#side_c_m_page").is(":visible")) {
					parent.$("#side_c_m_page").children(".aws-form-side-operate").hide();
				}
			} catch (e) {
			}
		}

		function showCloseButton() {
			try {
				if (parent.$("#dialog_c_m_page").is(":visible")) {
					parent.$("#dialog_c_m_page").children(".awsui-public-box-close").show();
				}
				if (parent.$("#side_c_m_page").is(":visible")) {
					parent.$("#side_c_m_page").children(".aws-form-side-operate").show();
				}
			} catch (e) {
			}
		}

		var saveOP = function () {
			// 先将保存操作封装一下，以便后续在保存子表之后整体调用
			hideCloseButton();
			var isCreate = $("#isCreate").val();
			var ajaxSaveRowData = function () {
				// 3.开始发送请求保存表单信息
				var fieldTableBindId = "";
				if (AWSCommonGrid.subObject.infoLink.length > 0) {
					fieldTableBindId = AWSCommonGrid.subObject.infoLink[AWSCommonGrid.subObject.infoLink.length - 1].fieldTableBindId
				}
				awsui.ajax.request({
					url: './jd',
					type: 'POST',
					dataType: 'json',
					alert: false,
					data: {
						sid: $("#sid").val(),
						cmd: 'CLIENT_BPM_FORM_PAGE_S_COMMONGRID_SAVE_DATA',
						processInstId: $("#processInstId").val(),
						taskInstId: $("#taskInstId").val(),
						openState: $("#openState").val(),
						currentPage: $("#currentPage").val(),
						formItemDefId: $("#formItemDefId").val(),
						formData: awsui.encode(formData),
						oldFormData: $("#oldFormData").val(),
						rowBoId: $("#rowBoId").val(),
						isCreate: $("#isCreate").val(),
						//subLinkInfo
						fieldTableBindId: fieldTableBindId
					},
					success: function (r) {
						$.simpleAlert("close");
						if (r.result == "ok") {
							// 判断表单是否存在Hwsignature的组件，进行保存
							if ($(".outerpanelcls").length > 0) {
								if (saveJsignature()) {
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
							if ("true" == $("#isMobile").val()) {
								// 手机表单动态回填主表显示，及触发保存后事件(暂时不写)
								var result = awsWebview.executeJsInPreviousWebview("AWSCommonGrid.gotoPage('" + $("#formItemDefId").val() + "',1,false)");
								if (result.error) {
									parent.AWSCommonGrid.gotoPage($("#formItemDefId").val(), 1, true);
								}
							}
							var evalParentCommGridSave = function (commonGridChange, boDefName, isCreate) {
								awsWebview.executeJsInPreviousWebview(";");
							}
							var okCallback = function () {
								showCloseButton();
								$("#isCreate").val(false);
								// 将最新的表单数据复制给旧数据
								$("#oldFormData").val(awsui.encode(formData));
								// 刷新子表的当前页面
								var isMobile = $("#isMobile").val();
								if (AWSCommonGrid.subObject.infoLink.length == 1) {  //第一级子表做处理
									if (isMobile == "true") {
										if ($.browser.isAndroid) {
											var changeFields = [];
											for (var i = 0; i < dynamicRule.calcRules.length; i++) {
												var fields = dynamicRule.calcRules[i].field;
												for (var j = 0; j < fields.length; j++) {
													if (fields[j].indexOf($("#boDefName").val()) > -1) {
														if (!dynamicRule.inArray(changeFields, fields[j])) {
															changeFields.push(fields[j]);
														}
													}
												}
											}
											dynamicRule.commonGridChange = changeFields;
										}
										var result = awsWebview.executeJsInPreviousWebview("AWSCommonGrid.gotoPage('" + $("#formItemDefId").val() + "','" + $("#currentPage").val() + "',true)");
										if (result.error) {
											//如果错误，说明不在移动门户中
											// 普通子表时或者折列子表时
											if (parent.$("table[id$='Grid-Zone-" + $("#formItemDefId").val() + "']").length > 0) {
												// 刷新主表中的子表
												parent.AWSCommonGrid.gotoPage($("#formItemDefId").val(), $("#currentPage").val(), true, function () {
													parent.dynamicRule.commGridSaveAfterEvent(dynamicRule.commonGridChange, $("#boDefName").val(), isCreate);
												});
											}
										} else {
											awsWebview.executeJsInPreviousWebview("dynamicRule.commGridSaveAfterEvent('" + awsui.encode(dynamicRule.commonGridChange) + "','" + $("#boDefName").val() + "','" + isCreate + "')");
										}
									} else {
										// 普通子表时或者折列子表时
										// if (parent.$("table[id$='Grid-Zone-" + $("#formItemDefId").val() + "']").length > 0) {
										// 	// 刷新主表中的子表
										// 	var dynamicRuleExtends = {};
										// 	dynamicRuleExtends.commonGridChange = dynamicRule.commonGridChange;
										// 	dynamicRuleExtends.boDefName = $("#boDefName").val();
										// 	dynamicRuleExtends.isCreate = isCreate;
										// 	parent.AWSCommonGrid.gotoPage($("#formItemDefId").val(), $("#currentPage").val(), true, undefined, dynamicRuleExtends);
										// }
										// 刷新Grid
										if (parent.$("div[id='" + $("#boName").val() + "']").length > 0) {
											parent.AWSGrid.refreshData("", $("#boName").val());
										}
									}
								}
								if (typeof (callback) == "function") {
									callback();
								}
								//更新linkInfo的rowBoID
								AWSCommonGrid.subObject.getLastLink().rowBoId = $("#rowBoId").val();
								if (!window.dd && !window.dingtalk) {//钉钉上保存子表返回会还在子表页，钉钉下一下方法可以不调用
									AWSCommonGrid.formDataSubmit({
										boId: $("#rowBoId").val(),
										cmd: "CLIENT_BPM_FORM_PAGE_S_COMMONGRID_OPEN_ROWDATA",
										iframeTarget: "this",
										fieldTableBindId: fieldTableBindId,
										doType: "self"
									});
								}
							};
							if (isShowMsg === false) {
								okCallback();
							} else {
								if (UIValidate.alertInfo("info", {
									callback: okCallback
								})) {
									return false;
								}
								$.simpleAlert(r.msg, r.result, {
									model: true,
									callback: okCallback
								});
							}
						} else {
							showCloseButton();
							if (r.data && r.data.saveState != undefined && r.data.saveState == "1") {
								$("#isCreate").val(false);
							}
							// 错误情况处理
							AWSFormUI.showErrorMsg(r);
						}
					}
				});
			};
			ajaxSaveRowData();
		};
		AWSForm.intervalSaveAction(saveOP, isValidateForm);
	},
	/**
	 * 用于普通子表页面中保存
	 */
	saveMultiRowData: function () {
		$("#awsui_tooltip").remove();
		$.simpleAlert(正在保存, "loading");
		// 先将保存操作封装一下，以便后续在保存子表之后整体调用
		var saveOP = function () {
			// 1.调用校验表单方法
			var validate = validateForm();
			if (validate == false) {
				setTimeout(function () {
					$.mask("close");
				}, 1501);
				return false;
			}
			// 2.调用表单保存的事件，可用来阻止表单继续处理
			// 表单自定义的事件处理，表单未验证需要返回false
			if (typeof (formSave) == "function") {
				var diy = formSave();
				if (diy == false) {
					$.simpleAlert("close");
					$.simpleAlert(自定义校验未通过, "info");
					return false;
				}
			}
			// 3.开始发送请求保存表单信息
			// 过滤掉非BO表的字段
			var boItemList = $("#boItemList").val();
			var formData = awsui.encode(AWSForm.getMultiFormData($('#frmMain'), boItemList));
			console.log(formData);
			awsui.ajax.request({
				url: './jd',
				type: 'POST',
				dataType: 'json',
				alert: false,
				data: {
					sid: $("#sid").val(),
					cmd: 'CLIENT_BPM_FORM_PAGE_S_COMMONGRID_SAVE_DATA',
					processInstId: $("#processInstId").val(),
					taskInstId: $("#taskInstId").val(),
					openState: $("#openState").val(),
					currentPage: $("#currentPage").val(),
					formItemDefId: $("#formItemDefId").val(),
					formData: formData,
					rowBoId: $("#rowBoId").val(),
					isCreate: $("#isCreate").val(),
					fieldTableBindId: $("#fieldTableBindId").val(),
					// prevFormItemDefId: $("#prevFormItemDefId").val(),
					// prevBoId: $("#prevBoId").val(),
					isMulti: true
				},
				success: function (r) {
					$.simpleAlert("close");
					if (r.result == "ok") {
						$("formData").val(formData);
						$.simpleAlert(r.msg, r.result, {
							model: true,
							callback: function () {
							}
						});
					} else {
						if (r.data && r.data.saveState != undefined && r.data.saveState == "1") {
							$("#isCreate").val(false);
						}
						// 错误情况处理
						AWSFormUI.showErrorMsg(r);
					}
				}
			});
		};
		saveOP();
	},
	removeRowData: function (formItemDefId, boId) {
		var isMobile = false;
		try {
			isMobile = parent.$("#isMobile").val();
		} catch (e) {
		}
		var ids = AWSCommonGrid.getSelectedRows(formItemDefId);
		if (boId) {
			ids = boId + ",";
		}
		if (ids.length == 0) {
			$.simpleAlert(请选择要删除的记录);
			return;
		}
		if (isMobile == "true" || isMobile == true) {
			var btnArray = [确定, 取消];
			mui.confirm(确定要删除吗, 提示, btnArray, function (e) {
				if (e.index == 0) {
					AWSCommonGrid.romoveRowDataFun(formItemDefId, ids);
				}
				return true;
			});
		} else {
			awsui.MessageBox.confirm(提示, 确定要删除吗, function () {
				AWSCommonGrid.romoveRowDataFun(formItemDefId, ids);
			});
		}
	},
	removeMobileRowData: function (formItemDefId, boId) {
		awsui.MessageBox.confirm(提示, 确定要删除吗, function () {
			AWSCommonGrid.romoveRowDataFun(formItemDefId, boId, true);
			return false;
		});
	},
	romoveRowDataFun: function (formItemDefId, ids, isMulti) {
		var isMobile = $("#isMobile").val() == "true";
		$.simpleAlert("", "loading");
		$("#window-mask").show();
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			dataType: 'json',
			alert: false,
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_BPM_FORM_PAGE_S_COMMONGRID_REMOVE_ROWDATA',
				processInstId: $("#processInstId").val(),
				taskInstId: $("#taskInstId").val(),
				openState: $("#openState").val(),
				currentPage: $("#currentPage").val(),
				formItemDefId: formItemDefId,
				ids: ids
			},
			success: function (r) {
				$.simpleAlert("close");
				$("#window-mask").hide();
				$.simpleAlert(r.msg, r.result);
				if (r.result == "ok") {
					// 判断手机表单的删除时的处理
					if (!isMobile) {
						var boDefName = $("table[id=AWS-CommonGrid-Zone-" + formItemDefId + "],table[id=AWS-MultiColumnGrid-Zone-" + formItemDefId + "]").attr("bodefname");
						$("input[class$='awsui-checkbox'][group='" + formItemDefId + "']").check("option", "checked", false);
						$("table[id$='Grid-Zone-" + formItemDefId + "']").find("button[id$='_Btn_Remove']").hide();
						$("table[id$='Grid-Zone-" + formItemDefId + "']").find("button[id$='_Btn_Edit']").hide();
						var dynamicRuleExtends = {};
						dynamicRuleExtends.boDefName = boDefName;
						dynamicRuleExtends.isDelete = true;
						AWSCommonGrid.gotoPage(formItemDefId, 1, true, undefined, dynamicRuleExtends);
					} else {
						var boDefName = r.data.boDefName;
						if (isMulti) {
							$("#" + ids).remove();
						}
						var isMultiColumnGrid = $("#AWS-MobileMultiColumnGrid-" + formItemDefId).length > 0;
						// 手机表单动态回填主表显示
						var result = awsWebview.executeJsInPreviousWebview("AWSCommonGrid.gotoPage(\"" + $("#formItemDefId").val() + "\",1,false)");
						if (result.error) {
							var dynamicRuleExtends = {};
							dynamicRuleExtends.boDefName = boDefName;
							dynamicRuleExtends.isDelete = true;
							parent.AWSCommonGrid.gotoPage(formItemDefId, 1, false, undefined, dynamicRuleExtends);
							parent.$.simpleAlert(r.msg, r.result);
						} else {
							var result = awsWebview.executeJsInPreviousWebview("$.simpleAlert('" + r.msg + "','" + r.result + "')");//顺序
							awsWebview.executeJsInPreviousWebview("dynamicRule.executeFormulaByGridDelete('" + $("#boDefName").val() + "')");
						}
						if (isMultiColumnGrid == true) {
							$("tr[rowId='" + ids.substring(0, ids.length - 1) + "']").remove();
						} else {
							AWSCommonGrid.back(true); //顺序
						}
						// 行删除后事件
						try {
							if (typeof (eval("parent." + boDefName + "_rowremoved")) == "function") {
								eval("parent." + boDefName + "_rowremoved(ids)");
							}
							if (dynamicRule) {//子表删除想记录后重新计算跟这个子表有关的聚合函数
								dynamicRule.executeFormulaByGridDelete(boDefName);
							}
						} catch (e) {
						}
						return false;
					}
				}
			}
		});
	},
	/**
	 * 参考录入折叠
	 */
	moreRef: function (btn) {
		$(btn).parent().parent().find(".ref-hidden").slideDown(200);
		$(btn).hide();
		$(btn).parent().parent().find("#hideRef").show();
	},
	hideRef: function (btn) {
		$(btn).parent().parent().find(".ref-hidden").slideUp(200);
		$(btn).hide();
		$(btn).parent().parent().find("#moreRef").show();
	},
	/**
	 * 普通子表参考录入
	 */
	insertRowData: function (boDefId, boDefName, dicName, dicTitle, formItemDefId, isSaveForm,sourceAppId) {
		// 参考录入不再处理保存主表的数据
		dictName = dicName;
		var bindVal = awsui.encode(AWSForm.getFormData()); //主要以参数传递形式获取，不再使用parent获取
		// var fieldTableBoItemNames = "";
		// if ($("#isMainForm").val() == "true") {
		// 	fieldTableBoItemNames = $("#fieldTableBoItemNames").val();
		// } else {
		// 	fieldTableBoItemNames = parent.$("#fieldTableBoItemNames").val();
		// }
		// if (fieldTableBoItemNames != '') {
		// 	var fieldTableArr = fieldTableBoItemNames.split("|");
		// 	if (fieldTableArr[fieldTableArr.length - 1] != ' ') {
		// 		bindVal = $("#formData").val();
		// 	}
		// }
		if (isSaveForm) {
			if ($("#isMainForm").val() != "true" && $("#isCreate").val() == 'true') {
				$.simpleAlert(请先保存数据);
				return false;
			}
			if ($("#isMainForm").val() == "true" && AWSFormUtil.checkModifyState()) {
				$.simpleAlert(请先保存数据);
				return false;
			}
		}
		//字段子表参考录入必须保存子表数据
		if ($("#isMainForm").val() != "true" && $("#isMainForm").val() == "false" && $("#isCreate").val() == "true") {
			$.simpleAlert("请先保存子表数据", "info");
			return;
		}
		var config = {
			multiple: false,
			fieldTableBindId: $("#fieldTableBindId").val(),
			dictionryName: dicName
		};
        if (typeof (sourceAppId) != "undefined") {
            config.sourceAppId = sourceAppId;
        }
		var isMobile = $("#isMobile").val();
		if (isMobile == true || isMobile == "true") {
			bindVal = encodeURIComponent(bindVal); //PIF20200206073
			var param = {
				sid: $("#sid").val(),
				cmd: "CLIENT_UI_XMLDICT_OPEN",
				config: awsui.encode(config),
				appId: $("#appId").val(),
				pageIndex: 1,
				bindValue: BASE64.encoder(bindVal),
				boId: boDefId,
				processInstId: $("#processInstId").val(),
				taskInstId: $("#taskInstId").val(),
				containerType: "copy2grid",
				formItemDefId: formItemDefId
			}
			mobileInsertRowData(param, formItemDefId);
		} else {
			var dialogWidth = $(window).width() - 200;
			if (dialogWidth < 800) {
				dialogWidth = 800;
			} else if (dialogWidth > 1200) {
				dialogWidth = 1200;
			}
			var dialogHeight = $(window).height() - 50;
			if (dialogHeight > 507) {
				dialogHeight = 507;
			}
			FrmDialog.open({
				title: dicTitle,
				width: dialogWidth,
				height: dialogHeight,
				draggable: false,
				url: "./w",
				data: {
					sid: $("#sid").val(),
					cmd: 'CLIENT_UI_XMLDICT_OPEN',
					config: awsui.encode(config),
					appId: $("#appId").val(),
					condition: '',
					pageIndex: 1,
					bindValue: BASE64.encoder(bindVal),
					boId: boDefId,
					processInstId: $("#processInstId").val(),
					taskInstId: $("#taskInstId").val(),
					formItemDefId: formItemDefId,
					containerId: "",
					containerType: "copy2grid"
				},
				buttons: [{
					text: 确定,
					cls: "blue",
					handler: function () {
						var r = $("#id-awsui-win-frm-2013-frm").get(0).contentWindow.jsBefore();
						if (r === false) {
							return;
						}
						var result = $("#id-awsui-win-frm-2013-frm").get(0).contentWindow.insertData();
						if (result.res == "1") {
							// js 插入后
							$("#id-awsui-win-frm-2013-frm").get(0).contentWindow.jsAfter();
							AWSCommonGrid.gotoPage(formItemDefId, 1, true,function(){
								//执行默认规则
								if (dynamicRule) {
									var boDefName = $("table[id$='Grid-Zone-" + formItemDefId + "']").attr("bodefname");
									dynamicRule.commGridAfterImportEvent(boDefName);
									dynamicRule.executeFormulaByGridAdd(boDefName);
								}
							});
							if (result.msg != '') {
								$.simpleAlert(result.msg, "warning", 5000);
							} else {
								FrmDialog.close();
							}
						} else if (result.res == "-1") {
							$.simpleAlert(请先选择一条数据);
						} else {
							// $.simpleAlert(操作失败, "info");
						}
					}
				}, {
					text: 取消,
					handler: function () {
						FrmDialog.close();
					}
				}]
			});
		}
	},
	getSelectedRows: function (formItemDefId) {
		var x = "";
		$("input[class=awsui-checkbox][group='" + formItemDefId + "']").each(function (i, v) {
			if (v.checked) {
				x += (v.value + ",");
			}
		});
		return x;
	},
	setSubHtml: function (formItemDefId, html, isBase64) {
		var ptd = $("#AWS-MobileGrid-Zone-" + formItemDefId).parent();
		if (ptd.length == 0) {
			ptd = $("#AWS-MobileMultiColumnGrid-Zone-" + formItemDefId).parent();
		}
		ptd.html(isBase64 ? unescape(html) : html);
	},
	gotoPage: function (formItemDefId, pageNum, isRefreshPage, callback, dynamicRuleExtends) {
		$("#currentPage").val(pageNum);
		var container = $("#isMainForm").val() == "true" ? window : parent;
		var isDetail = container.$("#isDetail").val();
		if (isDetail == undefined) {
			isDetail = false;
		}
		var fieldTableBindId = $("#fieldTableBindId").val();
		if (fieldTableBindId == 'undefined' && fieldTableBindId == undefined) {
			fieldTableBindId = '';
		}
		var advanceCondition = AWSCommonGrid.getGridCondition(formItemDefId);
		// 添加一个过渡效果
		var width = $("#GridContent-" + formItemDefId + "-Div").width();
		var len = $("#GridContent-" + formItemDefId + " thead").find("th").length;
		//loading时需要修改样式
		$("#GridContent-" + formItemDefId + "-Div").css("position", "relative").css("min-height", "76px");
		$("#GridContent-" + formItemDefId + " tbody").html("<tr><td colspan='" + len + "' style='height:100%;background-color: #fff;border: transparent;'><div style='text-align:center;top:50%;margin-top:2px;'><img src='../commons/img/waiting.gif' style='width:30px;height:30px;'/></div></td></tr>");
		//需要重新梳理，手机端时是否有必要ajax执行刷新子表 html片段
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			dataType: 'json',
			alert: false,
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_BPM_FORM_PAGE_S_COMMONGRID_PAGE_GET_DATA_HTML',
				processInstId: $("#processInstId").val(),
				taskInstId: $("#taskInstId").val(),
				openState: $("#openState").val(),
				currentPage: pageNum,
				condition: advanceCondition,
				formItemDefId: formItemDefId,
				fieldTableBindId: $("#isMainForm").val() == "true" ? "" : fieldTableBindId,
				isDetail: isDetail
			},
			success: function (r) {
				if (r.result == "ok") {
					if (r.data && r.data.MustCalcMasterData) {
						AWSFormMainUtil.mustCalcMasterData(r.data.MustCalcMasterData);
					}
					var html = r.data.gridHtml;
					$("#GridContent-" + formItemDefId + " tbody:first").html(html);
					if (r.data.pageHtml && $("#PaginationContent-" + formItemDefId + " td").html() == "") {
						$("#PaginationContent-" + formItemDefId + " td").html(r.data.pageHtml);
					}
					$("table[id$='Grid-Zone-" + formItemDefId + "']").find("button[id$='_Btn_Remove']").hide();
					$("table[id$='Grid-Zone-" + formItemDefId + "']").find("button[id$='_Btn_Edit']").hide();
					$("input[class$='awsui-checkbox'][group='" + formItemDefId + "']").check();
					$("input[class$='awsui-checkbox'][group='" + formItemDefId + "']").check("option", "checked", false);
					AWSCommonGrid.checkHideCheckAll(formItemDefId);
					// 检测检测一下是否需要隐藏checkall
					if (typeof (isRefreshPage) != "undefined" && isRefreshPage) {
						AWSCommonGrid.refreshPageInfo(formItemDefId);
					}
					AWSCommonGrid.resizeGridContentHeight(formItemDefId);
					if (dynamicRuleExtends) {
						if (dynamicRuleExtends.isDelete) {
							if (dynamicRule) {//子表删除想记录后重新计算跟这个子表有关的聚合函数
								dynamicRule.executeFormulaByGridDelete(dynamicRuleExtends.boDefName);
							}
						} else {
							dynamicRule.commGridSaveAfterEvent(dynamicRuleExtends.commonGridChange, dynamicRuleExtends.boDefName, dynamicRuleExtends.isCreate);
						}
					}
					if (typeof (callback) == "function") {
						callback(formItemDefId);
					}
				} else if (r.result == "error") {
					// 错误情况处理
					$.simpleAlert(r.msg, r.result);
				}
				return false;
			},
			complete: function () {
				//loading完成时删除样式
				$("#GridContent-" + formItemDefId + "-Div").css("position", "").css("min-height", "");
			}
		});
		return false;
	},
	mobileGridAjaxLoadData: function (formItemDefId, pageNum, isRefreshPage) {
		var gotoPageCallBack = typeof (window.gotoPageCallBack) == "function" ? window.gotoPageCallBack : null;
		AWSCommonGrid.gotoPage(formItemDefId, pageNum, isRefreshPage, gotoPageCallBack);
	},
	refreshPageInfo: function (formItemDefId) {
		// 如果存在分页信息，需要刷新
		var pageNum = 0;
		if (!isNaN(parseInt($("#currentPage").val()))) {
			pageNum = parseInt($("#currentPage").val()) - 1;
		}
		// 如果存在分页信息，需要刷新
		if ($("#PaginationContent-" + formItemDefId + " td").html().length > 0) {
			if ($("#PaginationContent-" + formItemDefId).is(":hidden")) {
				$("#PaginationContent-" + formItemDefId).show();
			}
			$("#Pagination" + formItemDefId).pagination($("#TotalCount-" + formItemDefId).val(), {
				pageLimit: $("#PageLimit-" + formItemDefId).val(),
				showItem: 10,
				currentPage: pageNum,
				callback: function (pageNum, start, dom) {
					AWSCommonGrid.gotoPage(formItemDefId, pageNum);
					return false;
				}
			});
		}
	},
	setNavBtnVisible: function (domId, isShow) {
		try {
			if (isShow) {
				parent.$("#" + domId).show();
			} else {
				parent.$("#" + domId).hide();
			}
		} catch (e) {
		}
	},
	checkCallback: function (checkboxObj, formItemDefId) {
		var grid = $("#AWS-CommonGrid-Zone-" + formItemDefId);
		var toolBarWidth = grid.find(".awsui-toolbar").width();
		var hasCheck = function () {
			var tmpCheck = false;
			$("input[class=awsui-checkbox][group='" + formItemDefId + "']").each(function (i, v) {
				if ($(v).prop("checked")) {
					tmpCheck = true;
					return true;
				}
			});
			return tmpCheck;
		};
		if ($(checkboxObj).prop("checked")) {
			if (hasCheck()) {
				$("table[id$='Grid-Zone-" + formItemDefId + "']").find("button[id$='_Btn_Remove']").attr("style", "display:inline-block !important");
			}
		} else {
			if (hasCheck() == false) {
				$("table[id$='Grid-Zone-" + formItemDefId + "']").find("button[id$='_Btn_Remove']").hide();
				$("table[id$='Grid-Zone-" + formItemDefId + "']").find("button[id$='_Btn_Edit']").hide();
			}
		}
		var cnt = 0;
		$("input[class=awsui-checkbox][group='" + formItemDefId + "']").each(function (i, v) {
			if ($(v).prop("checked")) {
				cnt++;
			}
		});
		if (cnt == 1) {
			$("table[id$='Grid-Zone-" + formItemDefId + "']").find("button[id$='_Btn_Edit']").attr("style", "display:inline-block !important");
		} else {
			$("table[id$='Grid-Zone-" + formItemDefId + "']").find("button[id$='_Btn_Edit']").hide();
		}
		grid.find(".awsui-toolbar").width(toolBarWidth);
		this.scrollToolBar(grid);
	},
	/**
	 * 检查子表是否需要隐藏表头的checkbox，当时子表记录都不允许删除时，隐藏
	 */
	checkHideCheckAll: function (formItemDefId) {
		var isCheckAllHide = false;
		var $gridContent = $("#GridContent-" + formItemDefId);
		if ($gridContent.find("input[rowcheckbox='true']").length == 0) {
			isCheckAllHide = true;
			$gridContent.find(".check-all").parent().hide();
			// 表头所在的checkbox
			$gridContent.find(".checkboxcolumn").hide();
		} else {
			isCheckAllHide = false;
			$gridContent.find(".check-all").parent().show();
			$gridContent.find(".checkboxcolumn").show();
		}
		// 同时检查一下工具栏中的按钮
		var btnAllHide = true;
		var toolbar = $("#FormCommonGridToolbar-" + formItemDefId);
		var hasAdd = false;
		var hasRemove = false;
		toolbar.find("button").each(function () {
			if ($(this).attr("name").indexOf("_Btn_Add") > -1) {
				hasAdd = true;
				btnAllHide = false;
				return;
			}
			if ($(this).attr("name").indexOf("_Btn_Remove") > -1) {
				hasRemove = true;
				btnAllHide = false;
				return;
			}
			if ($(this).is(":visible")) {
				btnAllHide = false;
				return;
			}
		});
		if ($("#FormCommonGridToolbarTitle-" + formItemDefId).length > 0) {
			btnAllHide = false;
		}
		if(btnAllHide&&!hasAdd&&hasRemove){
			btnAllHide = false;
		}
		if (btnAllHide == true && isCheckAllHide == true) {
			$("#ToolBarContent-" + formItemDefId).hide();
		} else {
			$("#ToolBarContent-" + formItemDefId).show();
		}
	},
	setGridTableWidth: function (formItemDefId, isInit) {
		var grid = $("#AWS-CommonGrid-Zone-" + formItemDefId);
		var p = grid.parent();
		if (p.is("div") && p.hasClass("aws-form-ux-grid")) {
			p = p.parent();
		}
		if (p.hasClass("tipcontent")) {
			// tips组件时让td展示合理的宽度
			p.parent().width("100px");
		}
		var container = p;
		if ($("#isMainForm").val() == "false") {
			container = grid.parent();
		}
		// 如果tips组件时，计算宽度
		var width = !p.hasClass("tipcontent") ? container.width() : p.parent().parent().width() - parseInt(p.css("margin-left"), 10) - parseInt(p.css("margin-right"), 10);
		if (container.hasClass("aws-form-ux-gridbg") == false) {
			container = grid.parent();
		}
		var tableWidth = $("#GridContent-" + formItemDefId).width();
		var widthType = $("#AWS-CommonGrid-" + formItemDefId).attr("widthType");
		var widthDiv = $("#GridContent-" + formItemDefId + "-Div");
		if (widthType == "fixed") {// 如果是固定宽度，表格内容大于容器宽度时，调整表格一级容器宽度
			if (tableWidth > width || widthDiv.width() < 50) {
				widthDiv.width(width - 10);
			}
		}
		if (widthType == "auto") {
			widthDiv.width(width - 10);
		}
		if (isInit) {
			var h = 10;
			if ($.browser.isIE || $.browser.isFirefox) {
				h = 20;
			}
			if ($("#GridContent-" + formItemDefId).width() > $("#GridContent-" + formItemDefId + "-Div").width()) {// 表格宽度比容器宽度宽时，增加一下滚动条的高度
				$("#GridContent-" + formItemDefId + "-Div").height($("#GridContent-" + formItemDefId + "-Div").height() + h);
				// 将高度加2px，防止IE下高度不足出竖向滚动条
			} else {
				if ($.browser.isIE) {
					$("#GridContent-" + formItemDefId + "-Div").height($("#GridContent-" + formItemDefId + "-Div").height() + 2);
					// 将高度加2px，防止IE下高度不足出竖向滚动条
				}
			}
		}
		$("#GridContent-" + formItemDefId + "-Div").css("overflow", "auto");
		var c = $("div[id='FormCommonGridToolbar-" + formItemDefId + "']");
		var btn = c.find("span.form-commongrid-toolbar-title");
		if (btn.length > 0) {
			var div = btn.parent();
			// var span = btn.parent();
			var title = $("<div class='form-commongrid-toolbar-title'>" + btn.text() + "</div>");
			div.append(title);
			// 拼一个标题
			var spanSumWidth = 0;
			// 计算按钮的总宽度
			div.children("span").each(function () {
				spanSumWidth += $(this).width();
			});
			var spaceWidth = div.width() - spanSumWidth;
			// 计算空白区域的宽度
			var left = (spaceWidth - title.width()) / 2 + spanSumWidth;
			// 计算出标题需要的left的值
			title.css({
				"left": left + "px"
			});
			btn.remove();
		}
		if (p.hasClass("tipcontent")) {
			// tips组件时让tips恢复正常的宽度
			p.parent().width("100%");
		}
		this.scrollToolBar(grid);
	},
	resizeGridContentHeight: function (formItemDefId) {
		var h = 10;
		if ($.browser.isIE || $.browser.isFirefox) {
			h = 20;
		}
		if ($("#AWS-CommonGrid-" + formItemDefId).attr("heightType") == "auto") {
			if ($("#GridContent-" + formItemDefId + "-Div").length > 0) {
				var height = height = $("#GridContent-" + formItemDefId + "-Div").children("table").height();
				if ($("#GridContent-" + formItemDefId).width() > $("#GridContent-" + formItemDefId + "-Div").width()) {// 表格宽度比容器宽度宽时，增加一下滚动条的高度
					height += h;
					// 将高度加2px，防止IE下高度不足出竖向滚动条
				} else {
					height += 2;
					// 将高度加2px，防止IE下高度不足出竖向滚动条
					if ($.browser.isIE) {
						height += 2;
						// 将高度加2px，防止IE下高度不足出竖向滚动条
					}
				}
				$("#GridContent-" + formItemDefId + "-Div").height(height);
			}
		}
	},
	initParentNavButton: function (flag, rowBoID, isDisplay) {
		var isDlg = false, isSide = false;
		var btnPrevId = "";
		var btnNextId = "";
		// 测边栏方式打开
		if (parent.$("#side_c_m_page").is(":visible") && parent.$("#dialog_c_m_page").is(":hidden")) {
			btnPrevId = "FORM_S_BTN_PrevBtn_Side";
			btnNextId = "FORM_S_BTN_NextBtn_Side";
		}
		// 对话框方式打开
		if (parent.$("#side_c_m_page").is(":hidden") && parent.$("#dialog_c_m_page").is(":visible")) {
			btnPrevId = "FORM_S_BTN_PrevBtn";
			btnNextId = "FORM_S_BTN_NextBtn";
		}
		if (flag == "prev") {
			AWSCommonGrid.setNavBtnVisible(btnPrevId, isDisplay);
			parent.$('#' + btnPrevId).attr('rowBoId', rowBoID);
		} else {
			AWSCommonGrid.setNavBtnVisible(btnNextId, isDisplay);
			parent.$('#' + btnNextId).attr('rowBoId', rowBoID);
		}
	},
	searchRowData: function (formItemDefId) {
		$("#currentPage").val(1);
		var container = $("#isMainForm").val() == "true" ? window : parent;
		var isDetail = container.$("#isDetail").val();
		if (isDetail == undefined) {
			isDetail = false;
		}
		var fieldTableBindId = $("#fieldTableBindId").val();
		if (fieldTableBindId == 'undefined' && fieldTableBindId == undefined) {
			fieldTableBindId = '';
		}
		var advanceCondition = AWSCommonGrid.getGridCondition(formItemDefId);
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			dataType: 'json',
			alert: false,
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_BPM_FORM_PAGE_S_COMMONGRID_PAGE_GET_DATA_HTML',
				processInstId: $("#processInstId").val(),
				taskInstId: $("#taskInstId").val(),
				openState: $("#openState").val(),
				currentPage: 1,
				condition: advanceCondition,
				formItemDefId: formItemDefId,
				fieldTableBindId: $("#isMainForm").val() == "true" ? "" : fieldTableBindId,
				isDetail: isDetail
			},
			success: function (r) {
				if (r.result == "ok") {
					if (r.data && r.data.MustCalcMasterData) {
						var mustCalcMasterData = r.data.MustCalcMasterData;
						for (var item in mustCalcMasterData) {
							//执行默认规则
							$("#" + item).val(mustCalcMasterData[item]);
							if ($("#" + item + "_Readonly").length > 0) {
								$("#" + item + "_Readonly").html(mustCalcMasterData[item]);
							}
						}
					}
					var html = r.data.gridHtml;
					if ($("#isMobile").val() != "true") {
						$("#GridContent-" + formItemDefId + " tbody:first").html(html);
						$("table[id$='Grid-Zone-" + formItemDefId + "']").find("button[id$='_Btn_Remove']").hide();
						$("table[id$='Grid-Zone-" + formItemDefId + "']").find("button[id$='_Btn_Edit']").hide();
					}
					$("input[class$='awsui-checkbox'][group='" + formItemDefId + "']").check();
					$("input[class$='awsui-checkbox'][group='" + formItemDefId + "']").check("option", "checked", false);
					AWSCommonGrid.checkHideCheckAll(formItemDefId);
					// 检测检测一下是否需要隐藏checkall
					AWSCommonGrid.refreshPageInfo(formItemDefId);
					AWSCommonGrid.resizeGridContentHeight(formItemDefId);
				} else if (r.result == "error") {
					// 错误情况处理
					$.simpleAlert(r.msg, r.result);
				}
				$("#popbox_" + formItemDefId).popbox("close");
				return false;
			}
		});
		return false;
	},
	firstPop: true,
	popSearcher: function (formItemId, obj) {
		$('#popbox_' + formItemId).appendTo("body");
		if (AWSCommonGrid.firstPop) {
			$('#popbox_' + formItemId).find("select").val("").trigger("change");
		}
		AWSCommonGrid.firstPop = false;
		$("#popbox_" + formItemId).popbox({
			target: obj,
			width: 'auto',
			height: 'auto'
		});
		$("#popbox_" + formItemId).show();
		$("#popbox_" + formItemId).css("z-index", 6);
		$("#popbox_" + formItemId).css("overflow", "visible");
		var setselect2Width = function (sel) {
			sel.next().width("208px");
		}
		if (typeof initMultipleComboBox === 'function') {
			if (!isInitMultipleComboBox) {
				initMultipleComboBox();
				isInitMultipleComboBox = true;
			}
		}
		$("#popbox_" + formItemId).find(".dict.awsui-buttonedit").each(function () {
			AWSFormUI.setComponentAutoWidth($(this).attr("id"));			// $(this).width("121px") ;
		});
		$("#popbox_" + formItemId).find("input.awsui-textbox").each(function () {
			AWSFormUI.setComponentAutoWidth($(this).attr("id"));			// $(this).width("121px") ;
		});
		$("#popbox_" + formItemId).find("select").each(function () {
			AWSFormUI.setComponentAutoWidth($(this).attr("id"));
		});
		$("#popbox_" + formItemId).find("select").each(function () {
			setselect2Width($(this));
		});
		$("#popbox_" + formItemId).find("div[id^='awsui-address-']").each(function () {
			$(this).width("200px");
		});
	},
	isShowGridTableToolbar: function (grid) {
		var btnsize = grid.find("#toolDiv button").size();
		var isHideDel = grid.find("#FormGridTB_" + grid.attr("formitemid") + "_Btn_Remove").hasClass("hide");
		var isHideEdit = grid.find("#FormGridTB_" + grid.attr("formitemid") + "_Btn_Edit").hasClass("hide");
		if (btnsize == 2 && isHideDel && isHideEdit) {
			grid.find("#ToolBarContent-" + grid.attr("formitemid")).hide();
		} else if (btnsize == 1) {
			if (isHideEdit) {
				grid.find("#ToolBarContent-" + grid.attr("formitemid")).hide();
			} else if (isHideDel) {
				grid.find("#ToolBarContent-" + grid.attr("formitemid")).hide();
			}
		}
	},
	getGridCondition: function (formItemId) {
		return AWSGridUtil.getGridCondition(formItemId);
	},
	advancedSearchRest: function (formItemId) {
		$("#popbox_" + formItemId + " input[id*='OBJ_']").each(function () {
			if ($(this).attr("type") != "radio" && $(this).attr("type") != "checkbox") { //不清除值，只去选中状态
				if ($(this).val() != '') {
					$(this).val("").trigger("change");
				}
			}
			if ($(this).attr("componentid") == "AWSUI.TreeDictionary") { //树形字典
				$(this).prev().find(".awsui-item").remove();
			}
		});
		$("#popbox_" + formItemId + " select").each(function () {
			if ($(this).val() != '') {
				$(this).customSelect("");
				$(this).val("").trigger("change");
			}
		});
		$("#popbox_" + formItemId + " input.dict").each(function () {
			if ($(this).val() != '') {
				$(this).val("");
			}
		});
		$("#popbox_" + formItemId + " input[type='radio']").each(function () {
			$(this).check("option", "checked", false);
		});
		$("#popbox_" + formItemId + " input[type='checkbox']").each(function () {
			$(this).check("option", "checked", false);
		});
	},
	scrollToolBar: function (grid) { // 滚动工具条
		var step = 0;
		var toolbar = grid.find(".awsui-toolbar");
		if (toolbar.find(".arrow").length == 0) {
			var item = toolbar.children("button,.button-group");
			toolbar.prepend($("<div class='arrow left awsui-iconfont disable'>&#xe715;</div><div id='toolDiv'><div id='scroll'></div></div><div class='arrow right awsui-iconfont'>&#xe717;</div></div>"));
			toolbar.find("#scroll").append(item);
		}
		var scroll = toolbar.find("#scroll");
		var maxW = toolbar.innerWidth() - 20;
		var toolDiv = toolbar.find("#toolDiv");
		toolDiv.outerWidth(maxW);
		var scrollWidth = 0;
		scroll.find("button,.button-group").each(function (i, item) {
			if ($(item).hasClass("button")) {
				if ($(item).is(":visible")) {
					scrollWidth += $(item).outerWidth() + parseInt($(item).css("margin-right")) + parseInt($(item).css("margin-left"));
				}
			} else if ($(item).hasClass("button-group")) {
				scrollWidth += parseInt($(item).css("margin-right")) + parseInt($(item).css("margin-left"));
			}
		});
		var btnsW = scrollWidth + 10;
		var leftBtn = toolbar.find(".left");
		var rightBtn = toolbar.find(".right");
		if (btnsW < toolDiv.width()) {
			toolbar.find(".arrow").hide();
			toolDiv.css("width", "");
			scroll.css("width", "").css("left", "0px");
		} else {
			toolbar.find(".arrow").show();
			leftBtn.addClass("disable");
			rightBtn.removeClass("disable");
			maxW -= 40;
			toolDiv.outerWidth(maxW);
			scroll.width(btnsW);
		}
		var getArr = function () {
			var arr = [];
			btnsW = 0;
			scroll.children("button,.button-group").each(function (i, item) {
				if ($(item).is(":visible")) {
					btnsW += $(item).outerWidth() + parseInt($(item).css("margin-right")) + parseInt($(item).css("margin-left"));
					if ($(item).next().hasClass("pq-separator")) {
						btnsW += 2;
					}
				}
			});
			var left = Math.abs(parseInt(scroll.css("left"))); // 偏移量
			var temp = 0; // 需要偏移量
			toolDiv.find("button").each(function (i, item) {
				if ($(item).is(":visible")) {
					if (btnsW - temp > maxW || left > temp) {
						var itemW = $(item).outerWidth() + parseInt($(item).css("margin-right")) + parseInt($(item).css("margin-left"));
						if ($(item).parent().hasClass("button-group")) {
							if ($(item).prev().length == 0) {
								itemW += parseInt($(item).parent().css("margin-left"));
							}
							if ($(item).next().length == 0) {
								itemW += parseInt($(item).parent().css("margin-right"));
							}
						}
						if ($(item).next().hasClass("pq-separator")) {
							itemW += 2;
						}
						arr.push(itemW);
						temp += itemW;
					}
				}
			});
			return arr;
		};
		leftBtn.off("click").on("click", function () {
			step--;
			var arr = getArr();
			if (step < 0 && parseInt(scroll.css("left")) <= 0) {
				step = 0;
				return;
			} else {
				scroll.animate({"left": (parseInt(scroll.css("left")) + arr[step] + "px")}, 100);
				rightBtn.hasClass("disable") && rightBtn.removeClass("disable");
				(step == 0) && leftBtn.addClass("disable");
			}
		});
		rightBtn.off("click").on("click", function () {
			step++;
			var arr = getArr();
			if (step > arr.length) {
				step = arr.length
				return;
			} else {
				scroll.animate({"left": (parseInt(scroll.css("left")) - arr[step - 1] + "px")}, 100);
				leftBtn.hasClass("disable") && leftBtn.removeClass("disable");
				(step == arr.length) && rightBtn.addClass("disable");
			}
		});
	}
};

/**
 * 子表手机展示
 */
function gridMobile(formItemDefId, boId, isDetail) {// sid,boItemName,cmd,config,okCallback
	var iframename = "mobile_dialog_c_m_page_frame";
	if (isDetail == undefined) {
		isDetail = false;
	}
	if (formItemDefId == "") {
		formItemDefId = $("#formItemDefId").val();
	}
}

// 手机下参考录入
function mobileInsertRowData(param, formItemDefId) {
	var name = "insertRow";
	fieldName = name;
	var h = $("#aws-form-container").height();
	var divName = fieldName + "_div";
	var iframename = fieldName + "_ifm";
	var width = $(window).width();
	var height = $(window).height();
	var html = "<header class='mui-bar mui-bar-nav' id='userHeader'>";
	html += "<a class='mui-icon mui-icon-left-nav mui-pull-left' onclick='mobileGridDictionary.close();' id='chooseDataBack'>";
	html += "<font size='4'>返回</font>";
	html += "</a>";
	html += "<div style='display:inline-block;font-size:16px;color:#707070;margin:12px 0 0 15px;'>已选：<span style='color:#FFC66D;font-size: 18px;'><span id='selectedCount'>0</span>项</span></div>";
	html += "<a id='setGridValue' class='mui-icon mui-pull-right'>";
	html += "<font size='4'>" + 确定 + "</font>";
	html += "<a id='selectAll' class='mui-icon mui-pull-right' style='margin-right: 20px;'>";
	html += "<font size='4'>全选</font>";
	html += "</a>";
	html += "</header>";
	html += "<iframe  id='" + iframename + "' frameborder=0 style='width:100%;height:100%'  ></iframe>";
	$("#boItemNameSearch_div").html(html);
	$("#boItemNameSearch_div").show();
	openUrlByFrame(iframename, param, true);
	mui("#setGridValue").on('tap', 'font', function (event) {
		var r =$("#" + iframename)[0].contentWindow.jsBefore();
		if (r === false) {
			return;
		}
		var result = $("#" + iframename)[0].contentWindow.insertData();
		if (result.res == "-1") {
			$.simpleAlert(请先选择一条数据);
		} else {
			$("#" + iframename)[0].contentWindow.jsAfter();
			mobileGridDictionary.close();
			AWSCommonGrid.gotoPage(formItemDefId, 1, true, function(){
				//执行默认规则
				if (dynamicRule) {
					var boDefName = $("table[id$='Grid-Zone-" + formItemDefId + "']").attr("bodefname");
					dynamicRule.commGridAfterImportEvent(boDefName);
					dynamicRule.executeFormulaByGridAdd(boDefName);
				}
			});
		}
	});
	mui("#selectAll").on('tap', 'font', function (event) {
		$("#" + iframename)[0].contentWindow.selectAll();
	});
	mobileGridDictionary.scrollTop = getBodyScrollTop();
	return;
}

/**
 * 外部调用插入数据
 */
function insertRowOuter() {
	var resultId = $("#" + fieldName + "_ifm").get(0).contentWindow.insertData(function (returnValue) {
		if (returnValue == "1") {
			cancelBtn();
			AWSCommonGrid.gotoPage(gItemId, $("#currentPage").val());
		} else {
			$.simpleAlert(操作失败, "info");
		}
	});
}

//  大概作废了
// function openMobileRowData(formItemDefId, boId, dlgWidth, dlgHeight, openMode, fieldTableBindId, isDetail, fieldTableBoItemName) {
// 	if ($("#BTN_CHECKOUT").length > 0) {
// 		$.simpleAlert(并签任务未获取编辑权时不能新增数据, "info");
// 		return;
// 	}
// 	if (boId == '') {
// 		fieldTableBindId = $("#rowBoId").val() == undefined ? '' : $("#rowBoId").val();
// 	}
// 	if (boId == "-") {// 通过编辑按钮打开
// 		var ids = AWSCommonGrid.getSelectedRows(formItemDefId);
// 		ids = ids.substring(0, ids.length - 1);
// 		if (ids.indexOf(",") > -1) {
// 			$.simpleAlert(请选择一条记录, "info");
// 			return;
// 		}
// 		boId = ids;
// 		fieldTableBindId = ids;
// 	}
// 	// 处理字段子表打开时的情况
// 	parent.$("#fieldTableBindId").val(fieldTableBindId);
// 	var tmp = "";
// 	// 将表单ID拼接，形成一个路径，以便返回使用
// 	if ($("#formItemDefId").val() != undefined && $("#formItemDefId").val() != '') {
// 		if (parent.$("#prevFormItemDefId").val().indexOf($("#formItemDefId").val()) == -1) {
// 			tmp = parent.$("#prevFormItemDefId").val() + "|" + $("#formItemDefId").val();
// 		}
// 	} else {
// 		tmp = "|";
// 	}
// 	parent.$("#prevFormItemDefId").val(tmp);
// 	var rowBoIdstr = $("#rowBoId").val() == undefined ? '' : $("#rowBoId").val();
// 	if (rowBoIdstr != '') {
// 		tmp = parent.$("#prevBoId").val() + "|" + rowBoIdstr;
// 	} else {
// 		tmp = "|";
// 	}
// 	parent.$("#prevBoId").val(tmp);
// 	if (isDetail == undefined) {
// 		isDetail = false;
// 	}
// 	if ($("#isDetail").val() == 'true') {
// 		// 如果当前页面有该信息，将父页面的isDetail使用当前的，以便后面返回时根据当前判断是返回编辑状态，还是明细状态
// 		parent.$("#isDetail").val($("#isDetail").val());
// 	} else {
// 		// 是否字段子表的明细连接
// 		parent.$("#isDetail").val(isDetail);
// 	}
// 	if (fieldTableBoItemName == undefined) {
// 		fieldTableBoItemName = '';
// 	}
// 	// if(parent.$("#isDetail").val()=='true'){
// 	var fieldTableBoItemNames = parent.$("#fieldTableBoItemNames").val();
// 	var detailIDs = parent.$("#detailIDs").val();
// 	if (fieldTableBoItemNames != '') {
// 		fieldTableBoItemNames = fieldTableBoItemNames + "|" + (fieldTableBoItemName == '' ? " " : fieldTableBoItemName);
// 		parent.$("#detailIDs").val(parent.$("#detailIDs").val() + "|" + isDetail);
// 	} else {
// 		fieldTableBoItemNames = fieldTableBoItemName;
// 		parent.$("#detailIDs").val(isDetail);
// 	}
// 	parent.$("#fieldTableBoItemNames").val(fieldTableBoItemNames);
// 	// }
// 	var isMobile = $("#isMobile").val();
// 	if (isMobile == true || isMobile == "true") {
// 		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_PAGE_S_COMMONGRID_OPEN_ROWDATA&processInstId=" + $("#processInstId").val() + "&taskInstId=" + $("#taskInstId").val();
// 		url += "&openState=" + $("#openState").val() + "&currentPage=" + $("#currentPage").val() + "&formItemDefId=" + formItemDefId + "&rowBoId=" + boId;
// 		url += "&boId=" + $("#boId").val() + "&fieldTableBindId=" + parent.$("#fieldTableBindId").val() + "&prevFormItemDefId=" + parent.$("#prevFormItemDefId").val() + "&prevBoId=" + parent.$("#prevBoId").val() + "&isDetail=" + isDetail;
// 		url += "&fieldTableBoItemName=" + fieldTableBoItemName;
// 		parent.$("#mobile-header").remove();
// 		parent.$("#form_nav").remove();
// 		$("#aws-form-container").hide();
// 		parent.$("#content").css("padding-bottom", "0px");
// 		$("#grid_data_open_div").show();
// 		$("#grid_data_open_frame_mobile").attr("src", url);
// 		$("#grid_data_open_frame_mobile").height($("#grid_data_open_div").height());
// 	}
// 	return false;
// }
function cancelSub() {
	parent.$('#mobilePage').hide();
	parent.$('#mainFormPage').show();
	parent.$("#prevFormItemDefId").val("");
	parent.$("#prevBoId").val("");
}

/**
 * 设置Cookie-过期时间十分钟
 */
function setCookie(cookieName, cookieValue) {
    var Days = 10;
    var exp = new Date();
    exp.setTime(exp.getTime() + Days * 60 * 1000);
    document.cookie = cookieName + "=" + escape(cookieValue) + ";expires=" + exp.toGMTString();
}

/**
 * 获取Cookie
 */
function getCookie(cookieName) {
    if (document.cookie != '') {
        var cookieNames = document.cookie.split(';');
        for (i = 0; i < cookieNames.length; i++) {
            if (cookieNames[i].indexOf(cookieName) > -1) {
                return unescape(cookieNames[i].split('=')[1]);
            }
        }
    }
}