var DWMobile = {
	init: function () {
		if (window.dwerror) {
			$("#viewMenuDiv button.DW_view.unselect").on("tap", function () {
				changeView(this);
			});
			this.focusViewMenu();
			return;
		}
		this.focusViewMenu();
		this.toolbar.init();
		this.searcher.init();
		if (dwType != 2) {
			this.dataModel = $.extend(true, DWdataList.dataModel, this.dataModel);
			this.dataModel.parentObj = this;
			this.dataModel.init({that: this});
		}
		DWmobileUIPlugIn.initAll();
		this.initUrlCondition();
		if (dsearch == 2) {
			setBtnState();
			this.searcher.checkPlug.ready = true;
			if (window.advancedSearchSubmitFunction != null) {
				advancedSearchSubmitFunction();
			} else if ($("#searchertoolbar").length == 1 || $("button[name=DW_toobar_searcher]").length > 0) {
				doSearch();
			}
		} else if (dsearch == 1) {
			this.searcher.checkPlug.ready = true;
			if (window.advancedSearchSubmitFunction != null) {
				advancedSearchSubmitFunction();
			} else {
				doSearch();
			}
		}
		$("li[name=DWorders]").on("click", function () {
			$(this).addClass("awsui-left-this");
			$(this).siblings().removeClass("awsui-left-this");
			setQueryOrder(this);
			doSearch(condition, true);
			popWin.close({target: $("#orderSelDiv")});
		});
		if (condition == null && !(dwType == 2 && dwReportType == 3)) { //如果没有执行doSearch
			this.searcher.checkPlug.ready = true;
			if (window.advancedSearchSubmitFunction != null) {
				advancedSearchSubmitFunction();
			} else {
				doSearch();
			}
		}
		this.bindEvent();
		if (window.DW_Calendar_Conf) {
			DW_Calendar_Conf.target = $(".dwcalendar");
			DW_Calendar_Conf.customSetPoints = function (obj) {
				DWCalendarHelper.getCalendarRangeData(obj);
			}
			DW_Calendar_Conf.dayClick = function (obj) {
				var advanceCondition = window.getAdvancedSearchSubmitFunction ? getAdvancedSearchSubmitFunction() : {};
				var qn = getFixedValAll();
				advanceCondition.qk = qn.qk;
				advanceCondition.xCond = qn.xCond;
				doSearch(advanceCondition, null, null, null, {isCalendar: true});
			}
			DW_Calendar_Conf.calendar = new DWCalendar(DW_Calendar_Conf);
		}
		this.resize();
	},
	focusViewMenu: function () {
		try {
			var viewMenuDiv = $("#viewMenuDiv");
			var menuWin = viewMenuDiv.length == 0 ? parent : window;
			menuWin.$("#viewMenuDiv").scrollLeft(menuWin.$(".button.DW_view.select").offset().left - menuWin.$(window).width() / 3);
		} catch (e) {
		}
	},
	initUrlCondition: function () {
		if (window.urlCondition) {
			for (var i = 0, size_i = urlCondition.length; i < size_i; i++) {
				var url = urlCondition[i];
				if (url.fd.length > 32) {
					$("#" + url.fd).val(url.cv);
				}
			}
		}
	},
	resize: function () {
		var centerGrid = $("#dw_centerGrid");
		var wh = typeof DWDesigner == "undefined" ? $(window).height() : $("#DW-design-frame").height();
		var headHeight = $("#simple-head").length > 0 ? $("#simple-head").height() : 0;
		var searcherHeight = $("#searchertoolbar").length > 0 && $("#searchertoolbar").is(":visible") ? $("#searchertoolbar").height() : 0;
		var calendarHeight = $(".dwcalendar").length > 0 ? $(".dwcalendar").outerHeight() : 0;
		var centerHeight = wh - headHeight - searcherHeight - calendarHeight;
		if (DWMobile.customResize) {
			centerHeight = DWMobile.customResize(centerHeight);
		}
		if (viewType == "com.actionsoft.bpms.dw.exec.layout.LayoutE" || viewType == "com.actionsoft.bpms.dw.exec.layout.LayoutD") {
			$("#DW_URL_Layout_Div").height(centerHeight);
			return;
		}
		centerGrid.height(centerHeight - (!$.browser.isFirefox ? 3 : 0));
		if (dwType != 2) {
			$("#dw_centerGrid .awsui-grid-list").css("min-height", centerHeight + "px");
			$("#refershDiv").css({
				top: centerGrid.offset().top + centerHeight / 2 - 60,
				left: centerGrid.width() / 2 - 40
			});
			try {
				this.dataModel.superResize(); //调用DataList的resize
			} catch (e) {
			}
		} else {
			resizeReport(centerHeight - 11);
		}
	},
	bindEvent: function () {
		var that = this;
		$("#viewMenuDiv button.DW_view.unselect").on("tap", function () {
			changeView(this);
		});
		$("#search_cancel").on("tap", function () {
			popWin.close({target: $("#popSearch")});
		});
		$("#submitBtn").on("tap", function () {
			that.searcher.mobileSearch();
		});
		$("#DW_srBtn").on("tap", function () {
			doSearchReset($(this));
		});
		$("#tabSearch button[name=DW_toobar_searcher]").on("tap", function () {
			doBtnQuery($(this));
		});
		$(window).resize(function () {
			//防止输入法resize
			that.resize();
		})
	},
	searcher: {
		init: function () {
			var ts = $("#tabSearch");
			if (ts.length > 0) {
				var tabdivwidth = $("#tabSearch").width();
				var btnwidth = 0;
				var btns = ts.find("button");
				var count = 0;
				btns.each(function () {
					btnwidth += $(this).outerWidth();
					count++;
				});
				if (tabdivwidth > btnwidth) {
					//填充
					btns.each(function () {
						$(this).outerWidth();
					});
				}
			}
			var isPopSearch = $("#popSearch").length > 0;
			var isOrderSearch = $("#orderSel").length > 0;
			if (isOrderSearch || isPopSearch) {
				var isTwo = isOrderSearch && isPopSearch;
				var orderBtn = "<div id='orderListBtn' class='awsui-dw-order'><div id='orderListBtnMenu'><i><i class=\"awsui-iconfont\" style='font-size: 20px;color: #3893f0;'>&#xe7aa;</i></i></div></div>";
				var searchBtn = "<div class='awsui-dw-filter'><i id='icon-filter' style='font-size: 20px;color: #3893f0;' class='awsui-iconfont'>&#xe794</i></div>";
				if (isOrderSearch) {
					var viewM = $("#viewMenuDiv");//2-17多删了。加回来
					viewM.width("calc(100% - " + (isTwo ? 96 : 48) + "px)");
					var $p = $("<div id='orderSelDiv' style='position:absolute;top:-60%;left:0px;z-index: 9999;display:none;'></div>");
					$("body").append($p);
					$("#orderSel").css({
						"width": $(window).width(),
						"top": "0px",
						"left": "0px"
					}).show();
					$("#orderSel").appendTo($("#orderSelDiv"));
					$(orderBtn).insertAfter(viewM);
					if (!isTwo) { //57671 DW 移动端查询 排序显示问题
						setTimeout(()=>{
							$('.awsui-dw-order').css('right', '10px');
						})
					}
				}
				//TODO 需要考虑以下 4*2 = 8 种情况得位置，及排序图标的样式
				if ($("#viewMenuDiv").length > 0) {//标签
					var viewM = $("#viewMenuDiv");
					viewM.width("calc(100% - " + (isTwo ? 96 : 48) + "px)");
					$("#simple-head").css("position", "relative");
					if (isPopSearch) {
						$(searchBtn).insertAfter(viewM);
					}
					if ($("#tabSearch").length == 0) {
						$("#searchertoolbar").hide();
					}
				} else if (dwType == 2 && $("#toolbar").length > 0) {//有toolbar
					setTimeout(function () {
						$("#toolbar").width("calc(100% - " + (isTwo ? 98 : 49) + "px)");
					}, 2);
					if (isPopSearch) {
						$(searchBtn).insertAfter($("#toolbar")).addClass("tabS").css("top", "14px");
					}
					if (isOrderSearch) {
						$(orderBtn).insertAfter($("#toolbar")).addClass("tabS").css("top", "14px");
					}
				} else if ($("#tabSearch").length > 0) {//有查询器
					var sfdiv = $("#searchertoolbar .sfdiv");
					sfdiv.css({
						"width": "calc(100% - " + (isTwo ? 77 : 47) + "px)",
						"position": "relative"
					});
					if (isPopSearch) {
						$(searchBtn).insertAfter(sfdiv).addClass("tabS");
					}
					if (isOrderSearch) {
						$(orderBtn).insertAfter(sfdiv).addClass("tabS").css("top", "17px");
					}
				} else {
					var sfdiv = $("#searchertoolbar .sfdiv");
					sfdiv.css({
						display: "block",
						width: "100%"
					});
					sfdiv.addClass("forFilter");
					if (isPopSearch || isOrderSearch) {
						sfdiv.append("<div class='filterTitle'>" + viewName + "</div>");
					}
					if (isPopSearch) {
						var $searchBtn = $(searchBtn);
						$searchBtn.css({top: 7});
						sfdiv.append($searchBtn);
					}
					if (isOrderSearch) { //sfdiv
						var $orderBtn = $(orderBtn);
						$orderBtn.css({top: 7});
						var $p = $("<div id='orderSelDiv' style='position:absolute;top:-60%;left:0px;z-index: 9999;display:none;'></div>");
						$("body").append($p);
						$("#orderSel").css({
							"width": $(window).width(),
							"top": "0px",
							"left": "0px"
						}).show();
						$("#orderSel").appendTo($("#orderSelDiv"));
						$(orderBtn).insertAfter(viewM);
						sfdiv.append($orderBtn);
					}
				}
			}
			this.bindEvent();
			this.checkPlug.init();
		},
		checkPlug: {
			//必填信息
			init: function () {
				this.requiredFields = window.DW_Searcher_Required;
				this.buildRequired();
			},
			buildRequired: function () {
				if (this.requiredFields) {
					for (var i = 0, size_i = this.requiredFields.length; i < size_i; i++) {
						var requiredField = this.requiredFields[i];
						if (requiredField.type == "级联") {
							$("[name='" + $.escapeSelector(requiredField.id).toLowerCase() + "']").eq(0).parent().parent().parent().prev().addClass("required");
						} else if (requiredField.type == "复选组") {
							$("[name='" + $.escapeSelector(requiredField.asField) + "']").eq(0).parent().parent().parent().parent().css("display", "inline-flex").prev().addClass("required");
						} else {
							$("#" + $.escapeSelector(requiredField.asField)).parent().prev().addClass("required");
						}
					}
				}
			},
			check: function (condition) {
				if (this.ready) {
					this.ready = false;
					return;
				}
				if (this.requiredFields) {
					// var rFields = JSON.parse(JSON.stringify(this.requiredFields));
					// var likeC = condition.likeC;
					// for (var i = 0, size_i = likeC.length; i < size_i; i++) {
					// 	var likeCElement = likeC[i];
					// 	if (rFields[likeCElement.Field] != null && likeCElement.ConditionValue != "") {
					// 		delete rFields[likeCElement.Field];
					// 	}
					// }
					var msgs = [];
					for (var i = 0, size_i = this.requiredFields.length; i < size_i; i++) {
						var requiredField = this.requiredFields[i];
						if (requiredField.type == "复选组") {
							if ($("[name='" + $.escapeSelector(requiredField.asField) + "']:checked").length == 0) {
								msgs.push("[", requiredField.title, "]" + 不允许为空 + "<br>");
							}
						} else {
							var valueObj = null;
							if (requiredField.type == "树形数据字典") {
								valueObj = $("#" + $.escapeSelector(requiredField.asField)).eq(0);
							} else if (requiredField.type == "级联") {
								valueObj = $("[name='" + $.escapeSelector(requiredField.id).toLowerCase() + "']").eq(0);
							} else {
								valueObj = $("[id^='" + $.escapeSelector(requiredField.asField) + "']").eq(0);
							}
							valueObj.each(function () {
								if ($(this).val() == "") {
									msgs.push("[", requiredField.title, "]" + 不允许为空 + "<br>");
									return false;
								}
							});
						}
					}
					if (msgs.length > 0) {
						$.simpleAlert(msgs.join(""), "info", 2000);
						return true;
					}
				}
				return false;
			}
		},
		bindEvent: function () {
			if (typeof DWDesigner == "undefined") {
				$(".awsui-dw-filter").on("tap", function () {
					DWMobile.searcher.popSearch();
				});
				$("#orderListBtnMenu").on("tap", function (e) {
					var delay = 300;
					popWin.extend.moveOpen({
						delay: delay,
						target: $("#orderSelDiv"),
						outcss: {
							"animation": "filtermoveout " + delay / 1000 + "s ease-out 1",
							"display": "inline-block",
							"top": "0px"
						},
						incss: {
							"animation": "filtermovein " + delay / 1000 + "s ease-in 1",
							"top": "-60%"
						}
					});
					e.preventDefault()
					e.stopPropagation();
					return false;
				});
			}
			/*//TODO 需要更换组件，渲染选中方式
			$("li[name=DWorders]").on("ifChecked", function () {
				setQueryOrder(this);
				doSearch(condition, true);
			});*/
		},
		mobileSearch: function () {
			if (advancedSearchSubmitFunction() !== false) {
				popWin.close({target: $("#popSearch")});
			}
		},
		popSearch: function () {
			var delay = 300;
			popWin.extend.moveOpen({
				delay: delay,
				target: $("#popSearch"),
				outcss: {
					"animation": "popSearchmoveout " + delay / 1000 + "s ease-out 1",
					"right": 0
				},
				incss: {
					"animation": "popSearchmovein " + delay / 1000 + "s ease-in 1",
					"right": "-76%"
				}
			});
			//计算级联的宽度
			doCasadeWidth();
		}
	},
	toolbar: {
		btnRender: [],
		selectRowIndx: -1,
		init: function () {
			if (dwType == 2) {
				if ($("#tabSearch").length > 0 && $("#toolbar").length > 0) {
					setTimeout(function () {
						$("#toolbar").css("border", "0")
						$("#toolbar").insertBefore($("#searchertoolbar"));
					}, 1);
				} else if ($("#toolbar").length > 0) {
					$("#toolbar").insertBefore($("#content_div"));
				}
			}
			this.bindEvent();
		},
		bindEvent: function () {
			var that = this;
			if (typeof DWDesigner != "undefined") {
				return;
			}
			$("#dw_m_toolbar button.mbtn").on("tap", function () {
				that.btnRender[$(this).attr("id")](that.selectRowIndx);
			});
			$("#dw_nBtn").on("tap", function () {
				that.btnRender[$(this).attr("id")](that.selectRowIndx);
			});
			$("#dw-toolbar-cancel").off("tap").on("tap", function () {
				popWin.close();
			});
		},
		showToolbar: function (obj, e) {
			if ($("#dw_m_toolbar").length == 0) {
				return;
			}
			var row = DWdataList.tool.findRowContent(obj);
			var rowIndx = -1;
			if (row != null) {
				rowIndx = row.attr("rowIndx");
			}
			var that = this;
			var svgObj = obj;
			var delay = 200;
			if ($.browser.isIPhone && getIOSVersion() < 12) {
				popWin.open({
					target: $("#dw_m_toolbar"),
					closeMinDelay: delay,
					css: {
						"display": "block",
						"bottom": -1,
						"z-index": 12
					},
					callback: function () {
						that.selectRowIndx = rowIndx;
						DWMobile.dataModel.selects.push({rowIndx: rowIndx, rowData: DWMobile.dataModel.getRowDatas()[rowIndx]});
						svgObj.css("fill", "#3091f4");
					},
					closecallback: function () {
						setTimeout(function () {
							$("#dw_m_toolbar").css({
								"display": "none"
							});
						}, 1);
						this.selectRowIndx = -1;
						var ss = DWMobile.dataModel.selects;
						for (var i = 0, size_i = ss.length; i < size_i; i++) {
							var s = ss[i];
							if (rowIndx == s.rowIndx) {
								ss.splice(i, 1);
								break;
							}
						}
						svgObj.css("fill", "#bebebe");
						return false;
					}
				});
			} else {
				popWin.extend.moveOpen({
					delay: delay,
					target: $("#dw_m_toolbar"),
					outcss: {
						"animation": "toolbarmoveout " + delay / 1000 + "s ease-out 1",
						"bottom": -1,
						"z-index": 12
					},
					incss: {
						"animation": "toolbarmovein " + delay / 1000 + "s ease-in 1",
						"bottom": "-76%"
					},
					callback: function () {
						that.selectRowIndx = rowIndx;
						DWMobile.dataModel.selects.push({rowIndx: rowIndx, rowData: DWMobile.dataModel.getRowDatas()[rowIndx]});
						svgObj.css("fill", "#3091f4");
					},
					closecallback: function () {
						this.selectRowIndx = -1;
						var ss = DWMobile.dataModel.selects;
						for (var i = 0, size_i = ss.length; i < size_i; i++) {
							var s = ss[i];
							if (rowIndx == s.rowIndx) {
								ss.splice(i, 1);
								break;
							}
						}
						svgObj.css("fill", "#bebebe");
					}
				});
			}
			e.stopPropagation();
			e.preventDefault();
		}
	},
	dataModel: {
		showLoading: function () {
			this.delayLoad = setTimeout(function () {
				$(".awsui-grid-list").html("");
				$("#refershDiv").css("z-index", 3);
			}, 200);//200ms内的加载不显示loading
			$("#refershDiv").show();
			this.loadingcount++;
		},
		hideLoading: function () {
			clearTimeout(this.delayLoad);
			$("#refershDiv").hide();
			$("#refershDiv").css("z-index", -1);
			this.loadingcount--;
		},
		initList: function (obj) {
			var that = this, cls = "";
			if (this.type == "timer") {
				cls = "timer";
			}
			//初始化容器
			$("#dw_centerGrid").html("<div id=\"upRefresh\" class=\"upRefresh\"></div><div class=\"awsui-grid-list " + cls + "\"></div><div id=\"downLoader\" class=\"downLoader\"></div>");
			var touchPlug = DWMobile.tool.touchPlug;
			touchPlug.init({
				targetParent: "#firstmainid",
				target: "#dw_centerGrid",
				targetContent: ".awsui-grid-list",
				pullRefresh: {
					endCallback: function () {
						that.refreshData({
							showLoad: false,
							callback: function () {
								touchPlug.eventCallback.endPullRefresh();
							}
						});
					},
					beforeUp: function (param, obj) {
						if (that.loadingcount > 0) {
							return false;
						}
					},
					readyRefresh: function (param, obj) {
						if (that.loadingcount > 0) {
							return false;
						}
					}
				},
				downLoader: {
					endCallback: function () {
						that.getDataList({
							callback: function (obj) {
								touchPlug.eventCallback.endDownLoader();
							}
						});
					},
					beforeDown: function (param, obj) {
						if (that.loadingcount > 0) {
							return false;
						}
						if (that.isLastPage()) {
							param.text = 已经到底部;
						}
					},
					readyLoader: function (param, obj) {
						if (that.isLastPage()) {
							param.text = 已经到底部;
							param.state = "loading";
						}
					}
				}
			});
		},
		setSubHtml: function () {
			this.resetTimer();
		},
		resetTimer: function () {
			if (this.type == "timer") {
				var timeIndx = this.timeIndx, datas = this.datas, timeSelects = [], scache;
				for (var i = 0, size_i = datas.length; i < size_i; i++) {
					var datum = datas[i];
					var val = formatColumnValue(datum, timeIndx, getGridFieldValue(datum, timeIndx));
					if (val != scache) {
						scache = val;
						timeSelects.push(i);
					}
				}
				$(".awsui-grid-data[rowindx]").removeClass("select");
				for (var i = 0, size_i = timeSelects.length; i < size_i; i++) {
					$(".awsui-grid-data[rowindx=" + timeSelects[i] + "] .awsui-grid-timeNode").addClass("select");
				}
			}
		},
		bindRowEvent: function () {
			$(".awsui-grid-list [rowBehavior=true]").off("tap");
			var that = this;
			if(typeof DWDesigner != "undefined"){
				return;
			}
			if (that.rowEvent) { //手机端仅支持rowEvent
				$(".awsui-grid-list [rowBehavior=true]").on("tap", function (e) {
					var rowIndx = $(this).parent().attr("rowIndx");
					var rowData = that.datas[rowIndx];
					if(typeof that.rowEvent == "string"){
						var func  = new Function( "rowData", "rowIndx", "e" ,that.rowEvent)
						func.call(that, rowData, rowIndx, e);
					}else{
						that.rowEvent.call(that, rowData, rowIndx, e);
					}
				});
			} else {
				var columns = that.columns;
				for (var dataIndx in columns) {
					if (typeof columns[dataIndx] == "function") {
						continue;
					}
					if (that.columnEvent[dataIndx + "ScriptFunction"]) {
						var nodecs = $("[dataindx=" + $.escapeSelector(dataIndx) + "]");
						nodecs.off("tap.dwevent").on("tap.dwevent", function (e) {
							var rowIndxObj = DWdataList.tool.findRowContent($(this));
							var d = $(this).attr("dataindx");
							that.columnEvent[d + "ScriptFunction"](rowIndxObj.attr("rowIndx"), d, -1, e);
						});
					}
				}
			}
			$(".awsui-grid-list [toolbar=true]").off("tap");
			$(".awsui-grid-list [toolbar=true]").on("tap", function (e) {
				DWMobile.toolbar.showToolbar($(this), e);
			});
		}
	},
	tool: {
		touchPlug: {
			option: {
				triggerPX: 5,
				pullRefresh: {
					height: 50
				},
				downLoader: {
					height: 50
				}
			},
			resizeTouch: function (delay) {
				delay = delay == null ? 1 : delay;
				var that = this;
				setTimeout(function () {
					var downObj = $("#downLoader");
					downObj.css("top", 0); //回归顶部
					var sh = $(that.option.target)[0].scrollHeight;
					downObj.css("top", sh - that.option.downLoader.height);
				}, delay); //delay 是收回底部css延迟加上js延迟，否则计算会出现错误
			},
			init: function (option) {
				this.option = $.extend(true, this.option, option);
				this.bindEvent();
			},
			eventCallback: {
				startCallback: function (obj) {
					var e = obj.event, option = obj.option;
					if (option.pullRefresh.startCallback) {
						option.pullRefresh.startCallback(obj);
					}
				},
				moveCallback: function (obj) {
					var e = obj.event, touchStart = obj.touchStart, touchMove = obj.touchMove, option = obj.option, dValue = touchStart - touchMove;
					var target = $(option.target), scrollTop = target.scrollTop(), targetHeight = obj.targetHeight, targetScollHeight = obj.targetScollHeight;
					//上拉刷新
					var upObj = obj.upObj, downObj = obj.downObj, gridList = obj.gridList;
					var upState = upObj.data("refresh") ? upObj.data("refresh") : "wait", downState = downObj.data("loader") ? downObj.data("loader") : "wait";
					//refresh 4种状态  null或wait：等待刷新，loading：下拉过程，start：释放即可刷新，refresh：正在刷新
					if (dValue < 0) {
						if (upState == "loading" || upState == "start") {
							//如果已经开始上拉刷新则需要判断是否拉指定高度
							var height = Math.abs(dValue + option.triggerPX) / 2; //2让速度慢些
							if (height > option.pullRefresh.height) {
								var param = { //用于扩展
									text: 释放立即刷新,
									state: "start"
								}
								if (option.pullRefresh.readyRefresh) {
									var con = option.pullRefresh.readyRefresh(param, obj);
									if (con === false) {
										return false;
									}
								}
								upObj.data("refresh", param.state);
								upObj.text(param.text);
								height = option.pullRefresh.height;
								gridList.css({
									"transform": "translate3d(0px, " + height + "px, 0px) translateZ(0px)"
								});
							} else {
								var param = { //用于扩展
									text: 下拉可以刷新,
									state: "loading"
								}
								if (option.pullRefresh.beforeUp) {
									var con = option.pullRefresh.beforeUp(param, obj);
									if (con === false) {
										return false;
									}
								}
								upObj.data("refresh", param.state);
								upObj.text(param.text);
								gridList.css({
									"transform": "translate3d(0px, " + height + "px, 0px) translateZ(0px)",
									"transition-duration": "0ms",
									"transition-timing-function": "cubic-bezier(0.075, 0.82, 0.165, 1)"
								});
							}
							// if (title === options.down.contentrefresh) {
							// 	console.log("正在刷新"+title);
							// 	loading.className = CLASS_LOADING;
							// 	loading.style.webkitAnimation = "spinner-spin 1s step-end infinite";
							// } else if (title === options.down.contentover) {
							// 	console.log("释放立即刷新"+title);
							// 	loading.className = CLASS_LOADING_UP;
							// 	loading.style.webkitTransition = "-webkit-transform 0.3s ease-in";
							// 	loading.style.webkitTransform = "rotate(180deg)";
							// } else if (title === options.down.contentdown) {
							// 	loading.className = CLASS_LOADING_DOWN;
							// 	console.log("下拉可以刷新"+title);
							// 	loading.style.webkitTransition = "-webkit-transform 0.3s ease-in";
							// 	loading.style.webkitTransform = "rotate(0deg)";
							// }
							e.stopPropagation();  //防止浏览器下拉
							e.preventDefault();
						} else if (upState == "wait") {
							if (scrollTop == 0) { //是顶部（重要）
								upObj.data("refresh", "loading");
								e.stopPropagation();//防止浏览器下拉
								e.preventDefault();
							}
						}
					}
					//下拉加载
					//loader 4种状态  null或wait：等待上拉，loading：上拉过程，start：释放即可加载，refresh：正在加载
					if (dValue > 0) {
						if (downState == "loading" || downState == "start") {
							//如果已经开始上拉刷新则需要判断是否拉指定高度
							var height = Math.abs(dValue + option.triggerPX) / 2; //2让速度慢些
							if (height > option.pullRefresh.height) {
								var param = { //用于扩展
									text: 释放立即加载,
									state: "start"
								}
								if (option.downLoader.readyLoader) {
									var con = option.downLoader.readyLoader(param, obj);
									if (con === false) {
										return false;
									}
								}
								downObj.data("loader", param.state);
								downObj.text(param.text);
								height = option.pullRefresh.height;
								gridList.css({
									"transform": "translate3d(0px, -" + height + "px, 0px) translateZ(0px)"
								});
							} else {
								var param = { //用于扩展
									text: 上拉可以加载,
									state: "loading"
								}
								if (option.downLoader.beforeDown) {
									var con = option.downLoader.beforeDown(param, obj);
									if (con === false) {
										return false;
									}
								}
								downObj.data("loader", param.state);
								downObj.text(param.text);
								gridList.css({
									"transform": "translate3d(0px, -" + height + "px, 0px) translateZ(0px)",
									"transition-duration": "0ms",
									"transition-timing-function": "cubic-bezier(0.075, 0.82, 0.165, 1)"
								});
							}
							e.stopPropagation();  //防止浏览器下拉
							e.preventDefault();
						} else if (downState == "wait") {
							if (targetHeight + scrollTop > targetScollHeight - 1) { //是底部（重要）
								downObj.data("loader", "loading");
								e.stopPropagation();//防止浏览器下拉
								e.preventDefault();
							}
						}
					}
					if (option.pullRefresh.moveCallback) {
						option.pullRefresh.moveCallback(obj);
					}
				},
				endCallback: function (obj) { //结束touch后动作
					var e = obj.event, option = obj.option;
					var that = this;
					var upObj = $("#upRefresh"), downObj = $("#downLoader"), upState = upObj.data("refresh"), downState = downObj.data("loader");
					//下拉刷新
					if (upState == "start") {
						upObj.text(正在刷新);
						popWin.createMask({
							css: {
								"background-color": "rgba(255,255,255,0)"
							}
						});
						upObj.data("refresh", "refresh");
						if (option.pullRefresh.endCallback) {
							option.pullRefresh.endCallback(obj);
						}
					} else if (upState != "wait") {
						upObj.data("refresh", "wait");
						$(".awsui-grid-list").css({
							"transform": "translate3d(0px, 0px, 0px) translateZ(0px)",
							"transition-duration": "300ms",
							"transition-timing-function": "cubic-bezier(0.075, 0.82, 0.165, 1)"
						});
					}
					//上拉加载
					if (downState == "start") {
						downObj.text(正在加载);
						popWin.createMask({
							css: {
								"background-color": "rgba(255,255,255,0)"
							}
						});
						downObj.data("loader", "refresh");
						if (option.downLoader.endCallback) {
							option.downLoader.endCallback(obj);
						}
					} else if (downState != "wait") {
						downObj.data("loader", "wait");
						$(".awsui-grid-list").css({
							"transform": "translate3d(0px, 0px, 0px) translateZ(0px)",
							"transition-duration": "300ms",
							"transition-timing-function": "cubic-bezier(0.075, 0.82, 0.165, 1)"
						});
					}
				},
				endPullRefresh: function () {
					var option = DWMobile.tool.touchPlug.option;
					var gridList = $(option.targetContent);
					var upObj = $("#upRefresh");
					upObj.data("refresh", "wait");
					popWin.closeMask();
					var delay1 = 500, delay2 = 100;
					setTimeout(function () {
						gridList.css({
							"transform": "translate3d(0px, 0px, 0px) translateZ(0px)",
							"transition-duration": delay1 + "ms",
							"transition-timing-function": "cubic-bezier(0.075, 0.82, 0.165, 1)"
						});
					}, delay2);//100为了能不闪现文字
					DWMobile.tool.touchPlug.resizeTouch(delay1 + delay2);
				},
				endDownLoader: function () {
					var option = DWMobile.tool.touchPlug.option;
					var gridList = $(option.targetContent);
					var downObj = $("#downLoader");
					downObj.data("loader", "wait");
					popWin.closeMask();
					var delay1 = 500, delay2 = 100;
					setTimeout(function () {
						gridList.css({
							"transform": "translate3d(0px, 0px, 0px) translateZ(0px)",
							"transition-duration": delay1 + "ms",
							"transition-timing-function": "cubic-bezier(0.075, 0.82, 0.165, 1)"
						});
					}, delay2);//100为了能不闪现文字
					DWMobile.tool.touchPlug.resizeTouch(delay1 + delay2);
				}
			},
			bindEvent: function () {
				var targetstr = this.option.target;
				var targetstrP = this.option.targetParent;
				var eventObj = $(targetstr);
				var that = this;
				eventObj.on("touchstart", function (touchstarte) {
					var touch = event.targetTouches[0]; // 把元素放在手指所在的位置
					var touchStart = touch.pageY; //获取到按下的页面的位置
					that.eventCallback.startCallback({
						option: that.option,
						event: touchstarte
					});
					var targetHeight = $("#dw_centerGrid").height(), targetScollHeight = $("#dw_centerGrid")[0].scrollHeight;
					var gridList = $(that.option.targetContent), upObj = $("#upRefresh"), downObj = $("#downLoader");
					eventObj.on("touchmove", function (touchmovee) {
						var touch = event.targetTouches[0];
						var touchMove = touch.pageY; //获取移动的页面位置
						if (Math.abs(touchStart - touchMove) > that.option.triggerPX) { //触发距离
							that.eventCallback.moveCallback({
								option: that.option,
								event: touchmovee,
								touchStart: touchStart,
								touchMove: touchMove,
								targetHeight: targetHeight,
								targetScollHeight: targetScollHeight,
								upObj: upObj,
								downObj: downObj,
								gridList: gridList
							});
							eventObj.off("touchend.pull");
							eventObj.on("touchend.pull", function (e) {
								that.eventCallback.endCallback({
									option: that.option,
									event: e
								});
								eventObj.off("touchmove");
								eventObj.off("touchend");
								e.preventDefault();
								e.stopPropagation();
							});
						}
					});
				});
			}
		}
	}
}

function refreshQueryBtn() {
	//TODO
	var btns = $("button[name=DW_toobar_searcher]");
	var params = {
		cmd: "CLIENT_DW_QUERYBTDATA_JSON",
		sid: sessionId,
		dwViewId: dwViewId,
		appId: $("#appId").val(),
		processGroupId: processGroupId,
		condition: condition
	}
	if (btns.length > 0) {
		var p = {
			type: "POST",
			url: "./jd",
			data: params,
			dataType: "json",
			alert: false,
			success: function (r) {
				if (r.result == "ok") {
					btns.each(function (i) {
						$(this).find("span").text("(" + r.data.ls[i] + ")");
					});
				}
			}
		}
		awsui.ajax.request(p);
	}
}

// 手动默认查询
function startSearch() {
	if (typeof (advancedSearchSubmitFunction) == "function") {
		advancedSearchSubmitFunction();
	} else {
		doSearch();
	}
}

var sType;

// 0 高级 ,1 快速
function doBtnQuery(obj) {
	if (setBtnState(obj)) {
		return;
	}
	if (isLike || sType == 0) {
		if (window.advancedSearchSubmitFunction != null) {
			advancedSearchSubmitFunction(true);
		} else {
			doSearch(getFixedValAll(true));
		}
	} else {
		doSearch(getFixedValAll(true));
	}
}

function setBtnState(obj) {
	obj = obj == null ? $("button[name=DW_toobar_searcher]:first") : obj;
	if (obj.hasClass("dw-sbtn-select") || obj.length == 0) {
		return true;
	}
	if (!obj.hasClass("disable")) {
		$("button[name=DW_toobar_searcher].dw-sbtn-select").removeClass("dw-sbtn-select");
		obj.addClass("dw-sbtn-select");
	}
}

// 处理查询的动作
var condition;

// 如有统计修改将会用作统计 options统计加配置
function doSearch(cs, isOrder, isTree, isClickScope, options) {
	//UI东段
	var options = options ? options : {};
	if (window.tree) {
		cs = getTreeCondition(cs, isTree);
	}
	var contemp = {};
	if (!isOrder) {
		cs = cs != null ? cs : {};
		var flag = true;
		if (typeof (diyCheckCondition) == "function") {
			flag = diyCheckCondition(cs);
		}
		if (flag == false) {
			return false;
		}
		if (typeof DWDesigner == "undefined" && DWMobile.searcher.checkPlug.check(cs)) {
			return false;
		}
		var tabsearch = $("button.button.dw-sbtn-select");
		var tcond;
		if (tabsearch.length > 0) {
			tcond = getFixedVal(tabsearch);
		} else {
			tcond = "";
		}
		contemp.cond = {};
		if (cs.likeC) {
			contemp.cond.likeC = cs.likeC;
		}
		if (cs.qk && cs.qk.length > 0) {
			contemp.cond.qk = cs.qk;
		}
		if (cs.xCond && cs.xCond != "") {
			contemp.cond.xCond = cs.xCond;
		}
		contemp.tcond = {
			qk: tcond
		};
	} else {
		contemp = condition ? JSON.parse(condition) : {};
	}
	if (headOrder != null) {
		contemp.headOrder = headOrder; //表头排序
	}
	if (queryOrder != null) {
		contemp.queryOrder = queryOrder;
	} else {
		queryOrder = $("li[name=DWorders]:first").attr("value");
		if (queryOrder != null) {
			contemp.queryOrder = queryOrder;
		}
	}
	if (window.DW_Calendar_Conf) {
		DWCalendarHelper.buildCondition(contemp);
	}
	condition = JSON.stringify(contemp);
	if (dwType == 2 && window.$grid == null) {
		if (dwReportType == 3) {
			// 报表查询方式
			if (window.dwChartBuilder)
				window.dwChartBuilder.queryReportDatas(condition);
		} else if (dwReportType == 1) {// 普通
			window.tableBuilder.queryReportDatas(getReportCondition(), isClickScope);
		} else if (dwReportType == 2) { // 交叉
			window.crossBuilder.queryReportDatas(getReportCondition(), isClickScope);
		} else if (dwReportType == 4) {
			openUrlByFrame("pageFrame", {action: DWReportBaseUrl, needTarget: true, condition: condition});
		}
	} else {
		condition = getReportCondition();
		DWMobile.dataModel.refreshData();
	}
	if (window.DW_Calendar_Conf && !options.isCalendar) {
		if (DW_Calendar_Conf.calendar) {
			DW_Calendar_Conf.calendar.setPoints();
		}
	}
}

var queryOrder;
var headOrder;

function setQueryOrder(obj) {
	queryOrder = $(obj).attr("value");
}

function orderSel() {
	$("#orderSel").menu({
		target: $(".sfdiv").find("#orderListBtnMenu"),
		position: "right"
	});
}

// 重置查询
function doSearchReset(obj) {
	let isR = obj != null && $(obj).attr("isrequired") == "true";
	resetVal();
	if (window.advancedSearchRestFunction) {
		advancedSearchRestFunction();
	}
	if (!isR) {
		// $("#searchertoolbar input").val("");
		// advancedSearchRestFunction();
		doSearch();
		if (window.isMobile) {
			popWin.close();
		}
	}
}

function resetVal() {
	$("#popSearch select[name=qkcond]").each(function (i) {
		$(this).customSelect($(this).find("option").first().val());
	});
	$("#popSearch .awsui-checkbox").check("option", "checked", false);
	$("input[name=xcond]").val("");
	$(".awsui-address-del").hide();
}

// 固定值查询
function getFixedValue(id, isSBT) {
	sType = 1;
	doSearch(getFixedValAll(isSBT));
}

function getFixedValAll(isSBT) {
	// 是否显示过滤器按钮
	if (!isSBT) {
		isAbleRest();
	}
	var ja = [];
	$("select[name=qkcond]").each(function () {
		var jsa = getFixedVal($(this));
		if (jsa != null) {
			if (jsa.length == 1) {
				ja.push(jsa[0]);
			} else {
				ja.push({
					"scope": jsa
				});
			}
		}
	});
	return {
		qk: ja,
		xCond: $("input[name=xcond]").val()
	};
}

function isAbleRest() {
	// var isFilter = false;
	// $(".dwQseacherSel select").each(function (i) {
	// 	if ($(this).val() != "0|0") {
	// 		isFilter = true;
	// 		return false;
	// 	}
	// 	;
	// });
	// if ($("input[name=xcond]").length > 0) {
	// 	if ($("input[name=xcond]").val() != "") {
	// 		isFilter = true;
	// 	}
	// }
	// if (isFilter) {
	// 	$("#DW_srBtn").removeAttr("disabled");
	// 	$("#DW_srBtn").removeClass("disable");
	// } else {
	// 	$("#DW_srBtn").attr("disabled", "true");
	// 	$("#DW_srBtn").addClass("disable");
	// }
}

function getFixedVal(dobj) {
	var val = dobj.val();
	var l = val.indexOf("|");
	if (l == -1 || val == "0|0") {
		return;
	}
	var s0 = val.substring(0, l);
	var s1 = unescape(val.substring(l + 1, val.length));
	var a = '';
	if (s0 == 'sql') {
		var jo = JSON.parse(dobj.find("option:selected").parent().children().eq(0).attr("info"));
		jo.ConditionValue = s1;
		return [jo];
	} else {
		a = s1;
	}
	return JSON.parse(a);
}

function formatColumnValue(rowData, dataIndxStr, value) {
	var returnVal = value == null ? "" : value;
	var val = getGridFieldValue(rowData, dataIndxStr.replace(/^_/, "") + "_SHOW_RULE_SUFFIX");
	returnVal = val == null ? returnVal : val;
	return returnVal;
}

/**
 * 刷新按钮调用
 */
function refreshData() {
	refreshGridData();
}

function refreshGridData() {
	var fn = function () {
		$.simpleAlert(数据已刷新, "info", 2000);
		popWin.close();
	}
	DWMobile.dataModel.refreshData({callback: fn});
}