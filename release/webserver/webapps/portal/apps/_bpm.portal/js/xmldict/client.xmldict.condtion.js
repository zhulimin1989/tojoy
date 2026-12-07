var addIndex = 2;
var inp;
var dictEllipseCount = 1;
var dictShowItem = 6;
var myScroll;
var fieldArray = $.merge([], fieldList); // 出查询框的placeholder专用数组
var searcherPlaceholder = 模糊检索 + " : ";
var itemSearchFlag = false;
//计算宽度开始
var initItemWidth = "";
$(document).ready(function () {
	if ($("#dict_NoData").length > 0) {
		$("#searchContent").hide();
	}
	var isMobile = parent.$("#isMobile").val();
	if (isMobile == 'true') {
		dictEllipseCount = 0;
		dictShowItem = 0;
	}
	$("input[type=radio]").on("ifClicked", function () {
		$(this).parent().parent().parent().click();
		//return false;
	});
	options = {
		bottom: {
			target: "#bottom"
		},
		right: {
			target: "#center"
		}
	};
	try {
		if (isMobile == undefined || isMobile == false || isMobile == "false") {
			$(window).layout(options);
			//不分页的时候
			if (totalPage <= 0 || pager <= 0) {
				$("#bottom").hide();
			}
		}
	} catch (e) {
	}
	$("#center").width("100%");
	if (isMobile != 'true') {
		//var searcherPlaceholder = 模糊检索 + " : ";
		var array = [];
		var selectFields = frmMain.selectFields.value;
		if (fieldList.length > 0) {
			if (selectFields.length > 0) {
				var fieldsAndTitle = selectFields.split("|");
				for (var i = 0; i < fieldsAndTitle.length; i++) {
					var f = fieldsAndTitle[i].split(",");
					var field = f[1];
					if (isFileterFiled(field)) {
						var bool = true;
						for (var j = 0; j < array.length; j++) {
							var searchdata = array[j];
							if (field == searchdata.field && f[0] == searchdata.searchTit) {
								bool = false;
								break;
							}
						}
						if (bool) {
							searcherPlaceholder += f[0] + ", ";
						}
					}
				}
			}
			$("#searcher").show();
		}
		if (searcherPlaceholder.indexOf(", ") > -1) {
			searcherPlaceholder = searcherPlaceholder.substring(0, searcherPlaceholder.length - 2);
		}
		$("#searcher").attr("placeholder", searcherPlaceholder);
		$("#searcher").on("keyup", function (e) {
			if (runModel == "simulated") {
				$.simpleAlert(模拟使用下不支持高级查询请在运行环境下使用);
				return false;
			} else {
				var searcherValue = $("#searcher").val();
				if (e.keyCode == 13) {
					searchCon();
				}
				searchCon();
			}
		});
	} else {
		if ($("#data tr").length == 0) {
			$("#contentTable").css('height', 'unset');
			$(".noVariableContent").show();
			//清空按钮不展示
			//parent.$("#clearGridValue").hide();
		}
		var array = [];
		var selectFields = frmMain.selectFields.value;
		if (fieldList.length > 0) {
			if (selectFields.length > 0) {
				var fieldsAndTitle = selectFields.split("|");
				for (var i = 0; i < fieldsAndTitle.length; i++) {
					var f = fieldsAndTitle[i].split(",");
					var field = f[1];
					if (isFileterFiled(field)) {
						var bool = true;
						for (var j = 0; j < array.length; j++) {
							var searchdata = array[j];
							if (field == searchdata.field && f[0] == searchdata.searchTit) {
								bool = false;
								break;
							}
						}
						if (bool) {
							searcherPlaceholder += f[0] + ", ";
						}
					}
				}
			}
		}
		if (searcherPlaceholder.indexOf(", ") > -1) {
			searcherPlaceholder = searcherPlaceholder.substring(0, searcherPlaceholder.length - 2);
		}
		$("#searcher").attr("placeholder", searcherPlaceholder);
		$("#searcher").on("keyup", function (e) {
			if (runModel == "simulated") {
				$.simpleAlert(模拟使用下不支持高级查询请在运行环境下使用);
				return false;
			} else {
				var searcherValue = $("#searcher").val();
				if (e.keyCode == 13) {
					searchCon();
				}
				searchCon();
			}
		});
		//手机端加载侧滑
		$(".search_right").on("click", function () {
			$.openSidebar({
				url: "",
				closeText: "收起",
				width: "86%",
				isMode: true,
				//parent : parent,
				color: "#ffffff",
				duration: "slow",
				containerId: "searchDiv",
				complete: function () {
					$("#window-mask").css("height","100%");//避免键盘未收起就点开，造成遮罩一半
					$("#aws-sidebar-zone-searchDiv").find('.awsui-sidebar-top').hide();
					var conditionHeight = $("#searchTip").height() - $("#searchConditions").height();
					$(".condition_edit_mobile").trigger('click');
					$("#edit_cancel").trigger('click');
					$("#custom_private").height(conditionHeight - 50);
					$("#searchViews").height(conditionHeight);
					if ($("#search_name_val").html() == "" || $("#search_name_val").html().length == 0) {
						$(".name_del").hide();
					} else {
						$(".name_del").show();
					}
				}
			});
			//将手机端的方案组编辑删除显示
			if (shared) {
				$(".condition_group_mobile").find(".condition_edit_del").css("visibility", "visible");
			}
			$("#title_right").css('margin-right', '14px');
		});
		//共享是开关
		var defaultOn = $("#shareState").switchButton({
			showtextflag: false,
			color: '#3383da',//开背景色
			secondaryColor: '#b6b6b6',//关背景色
			offColor: '#fff',//关字体颜色
			swwidth: 50,//宽度
			swheight: 20,//高度,
			change: function () {
				if ($("#shareState").prop("checked")) {
					$("#share").check("option", "checked", true);
					defaultOn.changeStatus(true);
				} else {
					$("#share").check("uncheck");
					defaultOn.changeStatus(false);
				}
			}
		});
		defaultOn.changeStatus(true);
		//mobile点击方案进行搜索
		$("#custom_private").find(".condition_name_mobile").off("click").on("click", function () {
			itemSearchFlag = true;
			var id = $(this).parent().attr("id");
			var val = $(this).html();
			$(this).addClass("current");
			renderCondition(id, val);
			$("#queryName").val(val);
			$("#aws-sidebar-zone-searchDiv").hide();
			$.mask("close");
			$("#search_name_val").html(val);
		});
	}
	$("#cancell").click(function () {
		parent.$("#popbox_*").popbox("close");
	});
	$("#addContions").click(function () {// 添加查询条件
		addCondionItem(true);
		//触发条件的显示和隐藏
		//鼠标滑到查询条件上展示删除
		condelSH();
		return false;
	});
	$(".awsui-radio-inner").css("margin", "0");
	$("#heightSearcher").click(function () {
		if ($("#heightChild").is(":hidden")) {
			$("#hightFather").removeClass("custom-down").addClass("custom-right");
			$("#heightChild").show();
			$(".select_fields").show();
		} else {
			$("#hightFather").removeClass("custom-right").addClass("custom-down");
			$("#heightChild").hide();
			$(".select_fields").hide();
		}
	});
	$("#oe_searchview_custom").click(function () {
		if ($("#childView").is(":hidden")) {
			$("#saveCondition").removeClass("custom-down").addClass("custom-right");
			$("#childView").show();
		} else {
			$("#saveCondition").removeClass("custom-right").addClass("custom-down");
			$("#childView").hide();
		}
	});
	$("#applay").click(function () {
		searcher();
	});
	$("#custom_private").find(".condition_del").on("click", function () {
		var id = $(this).parent().parent().attr("id");
		removeGroup(id);
		$(this).parent().parent().parent().remove();
	});
	$("#custom_private").find(".condition_name").on("click", function () {
		itemSearchFlag = true;
		$(".select_fields").hide();
		$("#search_right").width(185);
		$("#search_right").css('right', '-200px');
		initWidth();
		initIsFilter();
		$(".uitype").css('width', initItemWidth);
		$(".address_searcher_init").parent().css('width', initItemWidth - 8);
		$(".select_searcher_init").next().css('width', initItemWidth);//下拉框处理
		$("#searcher").val("");
		//有搜索模式的时候，禁用其他搜索方式
		$("#search_left").find('input[type=text]').attr('disabled', 'disabled');
		$("#search_right").css('background-color', '#E1EEFD');
		var id = $(this).parent().attr("id");
		var val = $(this).html();
		$(this).addClass("current");
		$("#search_right_content").show();
		$("#search_name_val").html(val + "&nbsp;&nbsp;");
		renderCondition(id, val);
		$("#queryName").val(val);
	});
	$("#custom_private").find(".condition_edit").on("click", function () {
		$(".select_fields").hide();
		var maxHeight = $("#searchDiv").height() - ($("#searchConditions").height()) - 95;
		$("#custom_private").css('max-height', maxHeight + "px");
		$("#title_right_tag").html("&#xe623;");
		var id = $(this).attr('id');
		var val = $(this).parent().prev().html();
		xmlTool.editCondition(id, val, true);
		condelSH();
	});
	addIndex = $("div[name^='num']").size() + 1;
	$("#searchTitle").on("click", function () {
		if (runModel == "simulated") {
			$.simpleAlert(模拟使用下不支持搜索功能请在运行时刻使用);
			return false;
		}
		searchExactCon();
	});
	if (fieldList.length == 0 && searchList.length == 0) {
		$("#search_right").hide();
	}
	if (fieldList.length == 0) {//没有模糊搜索的时候不出现模糊搜索的提示
		$("#searcher").hide();
		$("#searchTitle").hide();
		$("#searcher").attr("placeholder", 没有可用的模糊搜索字段);
	} else {
		if (isMobile != true || isMobile != "true") {
			if (uiJsonArr) {
				$("#searchTitle").hide();
			} else {
				$("#searcherTr").show();
			}
		}
	}
	if (isMobile == true || isMobile == "true") {
		//$("#contentTable").height(($("#center").height() - $("#dataTable").height()) - 80);
		$("#contentTable").css("marginTop", 0);
		$("#contentTable").css("marginBottom", 0);
	} else {
		$("#contentTable").on("scroll", function () {
			$("#headContent").scrollLeft($(this).scrollLeft());
		});
		// $("#contentTable").on("mousewheel", function (e) { // 阻止事件冒泡无效，手动写了一个
		// 	if ($(this).scrollTop() == 0 && e.deltaY > 0) {
		// 		return false;
		// 	} else if ($(this).scrollTop() >= ($(this).find("#wrapper").height() - $(this).height()) && e.deltaY < 0) {
		// 		return false;
		// 	}
		// });
		//只有模糊搜索的时候处理样式
		if (uiJsonArr.length == 0 && fieldList.length > 0) {
			var search_left_width = $("#searchContent").width() - $("#search_right").width();
			$("#searcher").width(search_left_width - 38);
			$("#searcher").parent().width(search_left_width - 38);
			$("#search_left").width($("#searchContent").width());
		}
		var h = $("#center").height() - $("#headContent").height() - $("#searchContent").height();
		if (totalPage <= 0 || pager <= 0) {
			var browserHeight = 13;
			if (navigator.userAgent.indexOf("Chrome") > -1) {
				browserHeight = 8;
			}
			h = h + $("#bottom").innerHeight() - browserHeight;
		}
		if (fieldList.length > 0 || uiJsonArr.length > 0) {
			$("#contentTable").height(h - 8);
		} else {
			$("#contentTable").height(h + 10);
		}
		//$("#selectCondition").height($("#tableListItem").height() - 13);
		IEOrEdgeScroll($("#contentTable"));
	}
	var screenHeight = window.screen.height;
	if (screenHeight == 768) {
		$("#conditions").css("maxHeight", 168);
		$("#searchDiv").height(233);
		$(".select_field").css("maxHeight", 35);
	}
	if (isMobile == true || isMobile == "true") {
		var winHeight = $(window).height();
		var winWidth = $(window).width();
		var centerHeight = winHeight - 98;
		$("#center").width("100%");
		$("#selectCondition").hide();
		$("#tableListItem").width("100%");
		var headerH = parent.$("#userHeader").height();
		if (fieldList.length > 0) {
			$(".search_right").show();
			if (!parent.DWMobile) {
				$("body").css({
					"padding-top": headerH
				});
			}
			$("#contentTable").height(parent.window.innerHeight - headerH - 47);
		} else {
			$("#contentTable").height(parent.window.innerHeight - headerH);
		}
		$("#bottom").addClass("awsui-layout-bottom");
		//$("#contentTable").height(parent.window.innerHeight - 132);
		//$("#contentTable").height(parent.window.innerHeight);
	}
	//移动端分页
	if (isMobile == true || isMobile == "true") {
		var winWidth = $(window).width();
		$("#center").width(winWidth);
		$("#tableListItem").width("100%");
		$("#contentTable").hide();
		$("#contentTable").show();
		if ($("#contentTable").height() > $("#wrapper").height()) {
			$("#contentTable").height($("#wrapper").height() - 1);
		}
		var searchContentHeight = 0;
		if($("#searchContent").attr("display") !="none"){
			searchContentHeight = $("#searchContent").outerHeight();
		}
		initSearch(isMobile);
		//selectEvent();
		$("#contentTable").on("scroll", function () {
		    if(pager > 0){
                if ($("#contentTable").height() +  parseInt(new Number($("#contentTable").scrollTop()).toFixed()) == $("#wrapper").height()) {
                    getPage(Number.parseInt(frmMain.pageIndex.value) + 1, null);
                    if ($("#contentTable").height() < $("#wrapper").height()) {
                        if (fieldList.length > 0) {
                            $("#contentTable").height(parent.window.innerHeight - headerH -searchContentHeight - 47);
                        } else {
                            $("#contentTable").height(parent.window.innerHeight - headerH -searchContentHeight);
                        }
                    }
                }
            }
		});
		if ($("#data tr").length == 0) {
			$("#contentTable").css('height', 'unset');
			$(".noVariableContent").show();
			//清空按钮不展示
			//parent.$("#clearGridValue").hide();
		}
	} else {
		IEOrEdgeScroll($("#dataTable"));
	}
	//initSearch(isMobile);
	showValueInit();
	renderPage(); //没有数据时
	initGroupS_h();
	//不设置分页时
});

/**
 * 移动端勾选事件
 */
function selectEvent() {
	$("input[type=checkbox]").off("change").on("change", function () {
		var selectedCount = Number.parseInt(parent.$("#selectedCount").html());
		if ($(this).prop("checked")) {
			selectedCount++;
		} else {
			selectedCount--;
		}
		if (selectedCount < 0) {
			selectedCount = 0;
		}
		parent.$("#selectedCount").html(selectedCount);
	});
}

//计算有模糊搜索的宽度
function initIsFilter() {
	if (uiJsonArr.length == 0 && fieldList.length > 0) {
		var search_left_width = $("#searchContent").width() - $("#search_right").width();
		$("#search_left").width($("#searchContent").width() - 8);
		$("#searcher").width(search_left_width - 38);
		$("#searcher").attr("placeholder", searcherPlaceholder);
	}
}

function secAndEnc(config) {
	return BASE64.encoder(awsui.encode(config));
}

//计算有精确搜索的宽度
function initWidth() {
	var hasFilter = false;
	var hasSearch = false;
	if (fieldList.length > 0) {
		hasFilter = true
	}
	if (searchList.length > 0) {
		hasSearch = true
	}
	// 计算搜索框的宽度
	var searchItemWidth = $("#searchContent").width() - $("#search_right").width() - 38;
	var initItemCount = $("#search_left").find('.uitype').length;
	if (initItemCount != 0) {
		if (hasFilter) {
			initItemWidth = searchItemWidth / (initItemCount);
		} else {
			initItemWidth = searchItemWidth / (initItemCount - 1);
		}
		$(".uitype").width(initItemWidth);
	} else {
		$(".uitype").width(initItemWidth);
	}
}

function itemEditSearch(val) {
	$("#search_name_val").on("click", function () {
		$("#search_right_icon").trigger('click');
	});
	//更改长度
	$("#search_right").width(185);
	$("#search_right").css('right', '-200px');
	initWidth();
	initIsFilter();
	$(".uitype").css('width', initItemWidth);
	$(".address_searcher_init").parent().css('width', initItemWidth - 8);
	$(".select_searcher_init").next().css('width', initItemWidth);//下拉框处理
	$("#searcher").val("");
	//有搜索模式的时候，禁用其他搜索方式
	$("#search_left").find('input[type=text]').attr('disabled', 'disabled');
	$("#search_right").css('background-color', '#E1EEFD');
	$("#search_right_content").show();
	$("#search_name_val").html(val + "&nbsp;&nbsp;");
	$("#queryName").val(val);
}

function itemOnSearch(num, searcherName) {
	$("#search_name_val").on("click", function () {
		$("#search_right_icon").trigger('click');
	});
	//更改长度
	$("#search_right").width(185);
	$("#search_right").css('right', '-200px');
	initWidth();
	initIsFilter();
	$(".uitype").css('width', initItemWidth);
	$(".address_searcher_init").parent().css('width', initItemWidth - 8);
	$(".select_searcher_init").next().css('width', initItemWidth);//下拉框处理
	$("#searcher").val("");
	//有搜索模式的时候，禁用其他搜索方式
	if (num == 0) {
		$("#search_left").find('input[type=text]').removeAttr('disabled');
	} else {
		$("#search_left").find('input[type=text]').attr('disabled', 'disabled');
	}
	$("#search_right").css('background-color', '#E1EEFD');
	$("#search_right_content").show();
	$("#search_name_val").html("按" + searcherName + "搜索");
	item_del();
}

function showValueInit() {
	var isMobile = parent.$("#isMobile").val();
	// if (isMobile == true || isMobile == "true") {
	// return;
	// }
	// 此处针对customField进行处理，待留
	var customField = $("input[name=customField]").val();
	var vals = $("input[name=customVal]").val();
	if (customField != null && customField != "" && vals != "") {
		// 特殊字段
		$("#data").find("tr").each(function () {
			var tds = $(this).find("td");
			if (tds.eq(1).text() == vals) {
				tds.eq(0).find("input[type=radio]").check("option", "checked", true);
			}
		});
		return;
	}
	// 此处针对customField进行处理，待留 END
	var targs = $("input[name=targetFields]").val().split("|");
	var xVal;
	var len;
	for (var i = 0; i < targs.length; i++) {
		var val = parent.$("#" + targs[i]).val();
		if (val == "") {
			return;
		}
		if (xVal != null) {
			xVal += "|" + val;
		} else {
			xVal = val;
		}
	}
	$("input[value='" + xVal + "']").eq(0).check("option", "checked", true);
}

function renderPage() {
	if (totalPage > 0 && pager > 0) {
		$("#Pagination").pagination(totalPage, {// 分页
			pageLimit: pager,
			showItem: dictShowItem,
			ellipseCount: dictEllipseCount,
			showIfSinglePage: true,
			display:显示0到1条共2条,
			callback: function (pageNum, dom) {
				getPage(pageNum);
				return false;
			}
		});
	} else {
		if (totalPage <= 0 && $("#data tr").length == 0) {
			$(".noVariableContent").height($("#contentTable").height() - 10);
			$(".noVariableContent").show();
		}
	}
}

function searchExactCon() {
	var conditionItem = [];
	for (var i = 0; i < searchList.length; i++) {
		var filedName = searchList[i].fieldName;
		var type = searchList[i].type;
		var json = {};
		var val = "";
		if (extictTag) {
			val = parent.window.$("#searchContent").find("#dict_" + filedName).val();
		} else {
			val = $("#dict_" + filedName).val();
		}
		if (val == "-999999") {
			continue;
		}
		json.field = filedName;
		json.op = '=';
		json.value = val;
		json.type = type;
		conditionItem.push(json);
	}
	refresh(conditionItem, false);
}

function searchCon() {
	var conditionItem = [];
	var val = $("#searcher").val();
	for (var i = 0; i < fieldList.length; i++) {
		var filedName = fieldList[i].fieldName;
		var type = fieldList[i].type;
		var json = {};
		json.field = filedName;
		json.op = 'like';
		json.value = val;
		json.type = type;
		conditionItem.push(json);
	}
	refresh(conditionItem, true);
}

// 检测当前字段是否在过滤字段中
function isFileterFiled(f) {
	for (var i = 0; i < fieldArray.length; i++) {
		var filed = fieldArray[i].fieldName;
		if (filed == f) {
			fieldArray.splice(i, 1);
			return true;
		}
	}
	return false;
}

// 根据条件回显条件
function renderCondition(id, val) {
	awsui.ajax.request({
		url: './w',
		method: 'POST',
		dataType: 'json',
		data: {
			sid: frmMain.sid.value,
			cmd: 'CLIENT_UI_XMLDICT_GET_CONDITION',
			uuId: id,
			appId: frmMain.appId.value,
			dictName: frmMain.xmlFile.value,
			boId: frmMain.boId.value,
			isDict: true
		},
		success: function (r) {
			$(".select_field").html("").html(r.data);
			if (r.share) {
				$("#share").check("option", "checked", true);
			} else {
				$("#share").check("uncheck");
			}
			var isMobile = parent.$("#isMobile").val();
			if (isMobile == true || isMobile == "true") {
				setTimeout(function () {
					$(".awsui-supertext-items").each(function () {
						var parent = $(this).parent();
						if (parent.attr("id") == "search") {
							$(this).css("top", 17);
						}
					});
				}, 100);
			}
			addGroupConditon(id, val);
		}
	});
}

// 清空数据
function clearGridValue(boItemName, isMultiple) {
	try {
		uiConfig = JSON.parse(uiConfig);
	} catch (e) {
	}
	if (isMultiple) {
		$("input[name='multiChoice']").check("option", "checked", false);
	} else {
		$('input[type="radio"]').check("option", "checked", false);
	}
	if (uiConfig.clearData) {
		try {
			if (boItemName.indexOf("|") > -1) {
				var boItemNameArry = boItemName.split("|");
				var isGrid = frmMain.isGrid.value;
				for (var key in boItemNameArry) {
					//情况地址簿 ，附件
					try {
						if (parent.$('#' + boItemNameArry[key]).parent().attr('class').indexOf("awsui-address") > -1) {
							parent.$("#" + boItemNameArry[key]).val("");
							parent.$("#" + boItemNameArry[key]).parent().find('.awsui-item').remove();
							parent.$("#" + boItemNameArry[key]).parent().find(".awsui-address-del").hide();
							try {
								parent.$("#" + boItemNameArry[key]).trigger("blur.case" + boItemNameArry[key]);
							} catch (e) {
							}
						}
					} catch (e) {
					}
					try {
						//多选组
						if (parent.$('#' + boItemNameArry[key]).length == 0) {
							if (isGrid == "true" || isGrid == true) {
								parent.$("input[name=" + boItemNameArry[key] + "][id*=Grid_]").check("option", "checked", false);
							} else {
								parent.$("input[name=" + boItemNameArry[key] + "][id*=" + boItemNameArry[key] + "_]").check("option", "checked", false);
							}
						}
					} catch (e) {
					}
					try {
						//列表的多选
						if (parent.$("input[name=" + boItemNameArry[key] + "_mobileopen][id*=" + boItemNameArry[key] + "_mobileopen]") != 0) {
							parent.$("input[name='" + boItemNameArry[key] + "_mobileopen']").val('');
						}
					} catch (e) {
					}
					parent.$('#' + boItemNameArry[key]).val('').trigger("change").trigger("blur");
				}
			}
		} catch (e) {
		}
	}
	if (parent.dictCallBack) {
		parent.dictCallBack(boItemName);
	}
}

// 添加分组到查询条件
function addGroupConditon(id, val) {
	$("#search").find(".awsui-supertext-items").remove();
	var html = "<div class='condition_group' id='" + id + "'>";
	html += "<div class='condition_name'>+ val +</div>";
	html += "<div class='condition_edit_del'>";
	html += "<div class='condition_edit' id='" + id + "' val='" + val + "'><i class='awsui-iconfont' style='cursor: pointer;'>&#58934;</i></div>";
	html += "<div class='condition_del'><i class='awsui-iconfont'>&#58918;</i></div>";
	html += "</div></div>";
	$("#search").append(html);
	searcher();
	$("#searchDiv").hide();
	$("#searcher").val("");
	$("#searcher").attr('disabled', 'disabled');
	$("#searchTitle").hide();
	$("#searcher").removeAttr("placeholder");
	item_del();
	//点击案例编辑
	$(".condition_edit").on('click', function () {
		$(".select_fields").hide();
		var maxHeight = $("#searchDiv").height() - ($("#searchConditions").height()) - 95;
		$("#custom_private").css('max-height', maxHeight + "px");
		$("#title_right_tag").html("&#xe716;");
		var id = $(this).attr('id');
		var val = $(this).attr('value');
		xmlTool.editCondition(id, val, true);
		condelSH();
	});
	initGroupS_h();
}

//查询方案点击删除
function item_del() {
	$(".name_del").on("click", function () {
		initSearchDemo = false;
		$("#search_right").width(25);
		initWidth();
		initIsFilter();
		$("#search_right").css('right', '-45px');
		$(".uitype").css('width', initItemWidth);
		$(".address_searcher_init").parent().css('width', initItemWidth - 8);
		$(".select_searcher_init").next().css('width', initItemWidth);//下拉框处理
		$("#search_right").css('background-color', 'unset');//background-color: #E1EEFD;
		$("#search_right_content").hide();
		frmMain.condition.value = '[]';
		refresh();
		$("#search_left").find('input[type=text]').removeAttr('disabled');
		$("#searcher").removeAttr('disabled');
		if (fieldList.length > 0) {
			if (uiJsonArr.length > 0) {
				$("#searchTitle").hide();
			} else {
				$("#searcherTr").show();
			}
			$("#searcher").attr("placeholder", searcherPlaceholder);
		} else {
			$("#searcher").attr("placeholder", 没有可用的模糊搜索字段);
		}
	});
}

// 查询
function searcher() {
	var data = {};
	var isMobile = parent.$("#isMobile").val();
	var conditionItem = [];
	initSearchDemo = false;
	//查询的时候判断是用查询方案还是自定义查询
	if ($(".select_fields").is(":hidden")) {
		if (itemSearchFlag) {
			itemSearchFlag = false;
			var num = $('.select_field').find("div[name^='num']").size();
			for (var i = 0; i < num; i++) {
				var json = {};
				var v1 = jQuery("#resourceSet" + i).val();
				var v2 = jQuery("#compareType" + i).val();
				var v3 = jQuery("#compareValue" + i).val();
				if (v1 == "" || v1 == "0") {
					$.simpleAlert("[" + 查询条件 + "]" + 不允许为空, "info");
					return false;
				}
				if (v3 == "") {
					$.simpleAlert("[" + 值 + "]" + 不允许为空, "info");
					return false;
				}
				if (checkSymbols(v3, false, false, false, true)) {
					// $.simpleAlert("[" + 值 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&;~`#<>$" + 等字符, "info", 2000);
					// return;
				}
				json.field = v1;
				json.op = v2;
				json.value = v3;
				json.type = $("#compareValue" + i).attr("sqlType") || 'text';
				if (v1 != undefined) {
					conditionItem.push(json);
				}
			}
			itemEditSearch($("#queryName").val());
		} else {
			var num = $(".editCurrent").find(".edit_select_field").find("div[name^='num']").size();
			var search_name = $(".editCurrent").find("#queryName").val();
			if (isMobile == 'true') {
				search_name = $("#search_name_val").html();
			}
			for (var i = 0; i < num; i++) {
				var json = {};
				var v1 = $(".edit_select_field").find("#resourceSet" + i).val();
				var v2 = $(".edit_select_field").find("#compareType" + i).val();
				var v3 = $(".edit_select_field").find("#compareValue" + i).val();
				if (v1 == "" || v1 == "0") {
					$.simpleAlert("[" + 查询条件 + "]" + 不允许为空, "info");
					return false;
				}
				if (v3 == "") {
					$.simpleAlert("[" + 值 + "]" + 不允许为空, "info");
					return false;
				}
				if (checkSymbols(v3, false, false, false, true)) {
					// $.simpleAlert("[" + 值 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&;~`#<>$" + 等字符, "info", 2000);
					// return;
				}
				json.field = v1;
				json.op = v2;
				json.value = v3;
				json.type = $("#compareValue" + i).attr("sqlType") || 'text';
				if (v1 != undefined) {
					conditionItem.push(json);
				}
			}
			if (num > 0) {
				itemEditSearch(search_name);
			}
		}
	} else {
		var num = $(".select_field").find("div[name^='num']").size();
		if (num <= 0) {
			$("#searchDiv").hide();
			$.mask("close");
			return false;
		}
		var searcherName = "";
		//保留自定义查询标识
		initSearchDemo = true;
		for (var i = 0; i < num; i++) {
			var json = {};
			var v1 = jQuery("#resourceSet" + i).val();
			var v2 = jQuery("#compareType" + i).val();
			var v3 = jQuery("#compareValue" + i).val();
			if (v1 == "" || v1 == "0") {
				$.simpleAlert("[" + 查询条件 + "]" + 不允许为空, "info");
				return false;
			}
			if (v3 == "") {
				$.simpleAlert("[" + 值 + "]" + 不允许为空, "info");
				return false;
			}
			if (checkSymbols(v3, false, false, false, true)) {
				// $.simpleAlert("[" + 值 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&;~`#<>$" + 等字符, "info", 2000);
				// return;
			}
			json.field = v1;
			json.op = v2;
			json.value = v3;
			json.type = $("#compareValue" + i).attr("sqlType") || 'text';
			if (v1 != undefined) {
				conditionItem.push(json);
			}
			searcherName += $("#select2-resourceSet" + i + "-container").html();
		}
		itemOnSearch(num, searcherName);
	}
	frmMain.condition.value = awsui.encode(conditionItem);
	frmMain.isFuzzySearch.value = "false";
	var bindVal = "";
	if (parent.AWSForm) {
		if (parent.AWSForm.getFormData()) {
			bindVal = awsui.encode(parent.AWSForm.getFormData());
		}
	}
	//如果是移动端
	if (parent.$("#isMobile").val() == 'true') {
		$("#aws-sidebar-zone-searchDiv").hide();
		$.mask("close");
	}
	$("#searcher").val("");
	// 高级查询时清空模糊检索的值
	// var bindVal = awsui.encode(parent.AWSForm.getFormData());
	$.simpleAlert("", "loading");
	awsui.ajax.request({
		url: './w',
		method: 'POST',
		data: {
			sid: frmMain.sid.value,
			cmd: 'CLIENT_UI_XMLDICT_OPEN',
			config: awsui.encode(uiConfig),
			appId: frmMain.appId.value,
			condition: frmMain.condition.value,
			pageIndex: 1,
			bindValue: BASE64.encoder(frmMain.bindValue.value),
			boId: frmMain.boId.value,
			processInstId: frmMain.processId.value,
			taskInstId: frmMain.taskId.value,
			containerId: frmMain.containerType.value,
			containerType: frmMain.containerId.value,
			isFuzzySearch: frmMain.isFuzzySearch.value,
			isGrid: frmMain.isGrid.value,
			rowIndx: frmMain.rowIndx.value,
			boDefName: frmMain.boDefName.value,
			customField: frmMain.customField.value,
			customVal: frmMain.customVal.value
		},
		success: function (r) {
			if (r.indexOf("~~~~") >= 0) {
				// 可能没有用 20190620
				var totalPage = 1;
				$(".noVariableContent").hide();
				if (r.indexOf("~~~~") == 0) {
					// totalPage = r.substring(1, r.length);
					totalPage = r.substring(r.indexOf("~~~~") + 4, r.length);
					if (totalPage.indexOf("|")) {
						totalPage = totalPage.split("|")[0];
					}
					$("#data").html("");
				} else if (r.indexOf("~~~~")) {
					var data = r.split("~~~~");
					$("#data").html("").html(data[0]);
					totalPage = parseInt(data[1]);
				}
				if (totalPage > 0 && pager > 0) {
					$("#Pagination").pagination(totalPage, {// 分页
						pageLimit: pager,
						showItem: dictShowItem,
						ellipseCount: dictEllipseCount,
						showIfSinglePage: true,
						display:显示0到1条共2条,
						callback: function (pageNum, dom) {
							getPage(pageNum);
							return false;
						}
					});
					$("#Pagination").show();
				} else {
					$(".noVariableContent").height($("#contentTable").height() - 10);
					$(".noVariableContent").show();
					$("#Pagination").hide();
				}
			} else {
				$(".noVariableContent").hide();
				try {
					var ro = JSON.parse(r);
					var totalPage = ro.totalPage;
					$("#data").html("").html(ro.content);
					if (totalPage > 0 && pager > 0) {
						$("#Pagination").pagination(totalPage, {// 分页
							pageLimit: pager,
							showItem: dictShowItem,
							ellipseCount: dictEllipseCount,
							showIfSinglePage: true,
							display:显示0到1条共2条,
							callback: function (pageNum, dom) {
								getPage(pageNum);
								return false;
							}
						});
						$("#Pagination").show();
					} else if (totalPage <= 0) {
						$(".noVariableContent").height($("#contentTable").height() - 10);
						$(".noVariableContent").show();
						$("#Pagination").hide();
					}
				} catch (e) {
					$("#data").html("").html(r);
				}
			}
			$("input[type=radio]").on("ifClicked", function () {
				$(this).parent().parent().click();
			});
			$(".awsui-radio").check();
			$(".awsui-radio-inner").css("margin", "0");
			$("#searchDiv").hide();
			$.mask("close");
			if (parent.$("#isMobile").val() == 'true') {
				// myScroll.refresh();
				// myScroll.scrollTo(0, 0);
			}
		},
		complete: function () {
			$.simpleAlert("close");
		}
	});
	item_del();
}

// 保存方案
function saveCondition() {
	var data = {};
	var conditionItem = [];
	var target = false;
	var queryName = "";
	for (var i = 0; i < addIndex - 1; i++) {
		var json = {};
		var isContinue = true;
		if ($(".select_field").find("div[name^='num']").length <= 0) {
			$.simpleAlert("添加[" + 查询条件 + "]", "info");
			target = true;
			return false;
		}
		if (jQuery(".select_field").find("div[name='num" + i + "']").is(":hidden") || jQuery(".select_field").find("div[name='num" + i + "']").length == 0) {
			continue;
		}
		var v1 = jQuery("#resourceSet" + i).val();
		var v2 = jQuery("#compareType" + i).val();
		var v3 = jQuery("#compareValue" + i).val();
		if (v1 == "0") {
			$.simpleAlert("[" + 查询条件 + "]" + 不允许为空, "info");
			target = true;
			return false;
		}
		if (v3 == "") {
			$.simpleAlert("[" + 值 + "]" + 不允许为空, "info");
			target = true;
			return false;
		}
		if (checkSymbols(v3, false, false, false, true)) {
			$.simpleAlert("[" + 值 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&;~`#<>$" + 等字符, "info", 2000);
			return;
		}
		json.field = v1;
		json.op = v2;
		json.value = v3;
		json.type = 'text';
		if (v1 != undefined) {
			conditionItem.push(json);
		}
		queryName += $("#select2-resourceSet" + i + "-container").html();
	}
	// 拼接方案名称
	$("#queryName").val(queryName);
	var queryName = "按" + $("#queryName").val() + "搜索";
	if (queryName == "") {
		$.simpleAlert("[" + 查询方案名称 + "]" + 不允许为空, "info");
		target = true;
		return false;
	}
	if (checkSymbols(queryName)) {
		$.simpleAlert("[" + 查询方案名称 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&;~`#<>$" + 等字符, "info", 2000);
		target = true;
		return;
	}
	data.conditions = awsui.encode(conditionItem);
	data.share = $("#share").prop("checked");
	data.queryName = queryName;
	var uuId = $(".current").parent().attr("id");
	var currentName = $(".current").html();
	if (uuId == undefined) {
		uuId = "";
	}
	if (queryName != currentName) {
		uuId = "";
	}
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "JSON",
		data: {
			sid: frmMain.sid.value,
			cmd: 'CLIENT_UI_XMLDICT_SAVE_CONDITION',
			condition: awsui.encode(data),
			appId: frmMain.appId.value,
			uuId: uuId,
			dictName: frmMain.xmlFile.value,
			isDic: true
		},
		success: function (r) {
			if (r.result == "ok" && r.data.name != "") {
				$("#custom_private").append(r.data.name);
				$(".condition_del").on("click", function () {
					var id = $(this).prev().attr("id");
					if (id = 'undefined') {
						id = $(this).parent().parent().parent().attr("id");
					}
					removeGroup(id);
					$(this).parent().parent().parent().remove();
				});
				//
				initGroupS_h();
				$(".condition_edit").on("click", function () {
					$(".select_fields").hide();
					var maxHeight = $("#searchDiv").height() - ($("#searchConditions").height()) - 95;
					$("#custom_private").css('max-height', maxHeight + "px");
					var id = $(this).attr('id');
					var val = $(this).attr('value');
					xmlTool.editCondition(id, val, true);
					condelSH();//条件的隐藏和显示
				});
				$("#custom_private").find(".condition_name").on("click", function () {
					$(".select_fields").hide();
					itemSearchFlag = true;
					//更改长度
					$("#search_right").width(185);
					$("#search_right").css('right', '-200');
					initWidth();
					initIsFilter();
					$(".uitype").css('width', initItemWidth);
					$(".address_searcher_init").parent().css('width', initItemWidth - 8);//地址簿处理
					$(".select_searcher_init").next().css('width', initItemWidth);//下拉框处理
					$("#searcher").val("");
					$("#search_left").find('input[type=text]').attr('disabled', 'disabled');
					$("#search_right").css('background-color', '#E1EEFD');//background-color: #E1EEFD;
					var id = $(this).parent().parent().attr("id");
					var val = $(this).html();
					$(this).addClass("current");
					$("#search_right_content").show();
					$("#search_name_val").html(val + "&nbsp;&nbsp;");
					renderCondition(id, val);
					$("#queryName").val(val);
				});
			}
		}
	});
	//将当前的自定义方案框关闭
	if (!target) {
		closeConItem();
	}
}

function initGroupS_h() {
	var isMobile = parent.$("#isMobile").val();
	if (isMobile != 'true') {
		if (shared) {
			//鼠标滑到查询方案上时展示相应查询方案的编辑和删除
			$(".condition_group").mouseover(function () {
				$(this).find(".condition_edit_del").css("visibility", "visible");
			});
			$(".condition_group").mouseout(function () {
				$(this).find(".condition_edit_del").css("visibility", "hidden");
			});
		} else {
			$(".condition_group.share_item").mouseover(function () {
				$(this).find(".condition_edit_del").css("visibility", "visible");
			});
			$(".condition_group.share_item").mouseout(function () {
				$(this).find(".condition_edit_del").css("visibility", "hidden");
			});
		}
	} else {
		if (!shared || typeof isSave == undefined) {
			$(".condition_group_mobile").find(".condition_edit_del").css("visibility", "hidden");
			$(".condition_group_mobile.share_item").find(".condition_edit_del").css("visibility", "visible");
		} else {
			$(".condition_group_mobile").find(".condition_edit_del").css("visibility", "visible");
			window.initConditionOp();
		}
	}
}

function removeGroup(id) {
	awsui.ajax.request({
		url: './w',
		method: 'POST',
		data: {
			sid: frmMain.sid.value,
			cmd: 'CLIENT_UI_XMLDICT_REMOVE_CONDITION',
			uuId: id,
			appId: frmMain.appId.value,
			dictName: frmMain.xmlFile.value,
			isDict: true
		}
	});
}

Date.prototype.format = function (format) {
	var base = {
		"M+": this.getMonth() + 1, // month
		"d+": this.getDate(), // day
		"H+": this.getHours(), // hour
		"m+": this.getMinutes(), // minute
		"s+": this.getSeconds(), // second
		"q+": Math.floor((this.getMonth() + 3) / 3), // quarter
		"S": this.getMilliseconds() // millisecond
	}
	if (/(y+)/.test(format))
		format = format.replace(RegExp.$1, (this.getFullYear() + "").substr(4 - RegExp.$1.length));
	for (var s in base)
		if (new RegExp("(" + s + ")").test(format))
			format = format.replace(RegExp.$1, RegExp.$1.length == 1 ? base[s] : ("00" + base[s]).substr(("" + base[s]).length));
	return format;
}

function setFormatUiVal(obj) {
	var targetObj = obj.targetObj;
	var targetField = obj.targetField;
	var value = obj.value;
	var isGrid = obj.isGrid;
	var boName = frmMain.boDefName.value;
	var backValue;
	var isSet = false;
	var boItemConfig;
	if (isGrid) {
		boItemConfig = parent[boName].getColumnConfig(targetField);
	} else {
		boItemConfig = parent["config" + boName + targetField];
	}
	if (parent.isMobile && obj.targetObj.attr("data-options")) {
		try {
			var options = eval("(" + obj.targetObj.attr("data-options") + ")");
			if (options.type == 'date') {
				boItemConfig = {
					columnType: "DATE"
				}
			}
		} catch (e) {
		}
	}
	if (boItemConfig) {
		//特殊处理UI
		if (boItemConfig.columnType == "DATE") {
			value = value.replace(new RegExp(/-/gm), "/"); 　　//将所有的'-'转为'/'，解决IE11兼容性问题。bug50284
			var time = new Date(value);
			if (!isNaN(time.getTime())) {
				boItemConfig.dateFmt = boItemConfig.dateFmt ? boItemConfig.dateFmt : "yyyy-MM-dd";
				backValue = time.format(boItemConfig.dateFmt);
				isSet = true;
			}
		}
	}
	if (!isSet) {
		if (!isGrid) {
			targetObj.focus();
		}
		return value;
	}
	return backValue;
}

function commonSetCombobox(field, tempV, readonly) {
	try {
		var config = parent.$("#CONFIG_" + frmMain.boDefName.value + field).val();
		config = JSON.parse(config);
		var type = config.dataType;
		if (type == "sampleText") {
			var dataSource = config.data;
			if(typeof(dataSource) == "string"){
				dataSource = config.data.split("|");
			}
			var v = tempV;
			var k = "";
			var val = "";
			for (var j in dataSource) {
				var item = dataSource[j];
				if (typeof(item) == "object") {
					val = item.id || item.value;
					k = item.text || item.label;
					k = val;
				} else if (item.indexOf(":") > -1) {
					k = item.split(":")[0];
					val = item.split(":")[1];
				} else {
					k = val = item;
				}
				if (k == v) {
					tempV = val;
					if (readonly) {
						var fieldObj = $(parent.$(":input[name='" + field + "']")[0]);
						fieldObj.val(v).trigger("cahnge");
						fieldObj.next().html(tempV);
					} else {
						parent.$("#" + field + "_mobileopen").val(tempV);
					}
					break;
				}
			}
		} else {

			//根据key请求val
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				async: false,
				dataType: "json",
				data: {
					sid: $("#sid").val(),
					cmd: "CLIENT_UI_SELECT2_SOURCE",
					boEntityName: frmMain.boDefName.value,
					boItemName: field,
					config: secAndEnc(config),
					bindValue: ""
				},
				success: function (r) {
					var dataSource = r;
					var v = tempV;
					for (var j in dataSource) {
						var item = dataSource[j];
						var id = item.id || item.value;
						var text = item.text || item.label;
						if (id == v) {
							tempV = text;
							if (readonly) {
								var fieldObj = $(parent.$(":input[name='" + field + "']")[0]);
								fieldObj.val(v).trigger("cahnge");
								fieldObj.next().html(tempV);
							} else {
								parent.$("#" + field + "_mobileopen").val(tempV);
							}
							break;
						}
					}
				}
			});
		}
	} catch (e) {
	}
}

// 赋值
function getVal(val, isGrid, customField, customVal, obj) {
	if(parent.DataDictionaryOnce){
		parent.DataDictionaryOnce.setValue(val);
		return;
	}
	var beforVal = parent.$("#" + uiConfig.boItemName).val();
	var targetFields =frmMain.targetFields.value;
	//var extictTag =frmMain.extictTag.value;
	var isMobile = parent.$("#isMobile").val();
	var isBackDict = false;
	var isGridFilter = false;
	var inGridIndex =0;
	var gridId = "";
	var selectFieldsInfo = frmMain.selectFields.value.split("|"); // 获取字段得配置信息
	try{
		if(customField.indexOf("OBJ") > -1){
			isGridFilter = true;
			gridId = customField.substring(customField.indexOf("OBJ_"),customField.length);
			for(var key in selectFieldsInfo){
				if(customField.indexOf(selectFieldsInfo[key].split(separated)[1]) > -1){
					inGridIndex = key;
				}
			}
		}
	}catch (e) {

	}
	isMobile = (isMobile == true || isMobile == "true");
	var json = {};
	if(targetFields.toString().indexOf("_tict_other_name") > -1){
		//targetFields = val[0];
		isBackDict = true;
	}
	var DWIDs = "|";
	if (frmMain.DWIDs) {
		DWIDs = frmMain.DWIDs.value;
	}
	/*if (customField) {
		targetFields = customField;
	}*/
	if (customVal) {
		// val=customVal;
	}
	var value = (typeof val == "string") ? val.split("|") : val;
	var fields = targetFields.split("|");
	var dwIds = DWIDs.split("|");
	var error = "";
	var findFlag = false;
	var copyFileParams = null;
	for (var i = 0; i < fields.length; i++) {
		var field = fields[i];
		var dwId = dwIds[i];
		if (field == "") {
			continue;
		}
		// 附件注入
		if (selectFieldsInfo[i] != null) {
			var finfo = selectFieldsInfo[i].split(",");
			if (finfo[2] == "AWSUI.File") {
				if (copyFileParams == null) {
					copyFileParams = [];
				}
				var isReadOnly = true;
				if ($("#up_" + fields[i] + "_File", parent.document).is(":visible")) {
					isReadOnly = false;
				}
				var p = {
					boId: $(obj).attr("boid"),
					fieldName: finfo[1],
					targetFieldName: fields[i],
					repositoryName: "!form-ui-file-",
					isReadOnly: isReadOnly
				};
				copyFileParams.push(p);
			}
		}
	}
	// 附件注入
	if (null != copyFileParams && parent.dictBackfillFile) {
		$.simpleAlert("正在复制文件", "loading");
		var r = parent.dictBackfillFile({
			toBoDefName: $("input[name=boDefName]").val(),
			source: {
				fileParams: copyFileParams
			},
			beforeValue: ""
		}, isGrid, frmMain.rowIndx.value);
		$.simpleAlert("close");
		if (r != null) {
			$.simpleAlert(r.msg, "info", 2000);
			return false;
		}
	}
	for (var i = 0; i < fields.length; i++) {
		var field = fields[i];
		var dwId = dwIds[i];
		if (field == "") {
			continue;
		}
		if (!isGrid) {
			var fieldObj = "";
			var fieldLbl = "";
			var fieldLblMobile = ""; //移动端
			if (isGridFilter) {
				fieldObj = parent.window.$(".gridfilter").find("#" + fields[i] + gridId);
				fieldLbl = parent.window.$(".gridfilter").find("#" + field[i] + gridId + "_Readonly");
			} else if (extictTag) { //字典套用字典的情况
				//下拉框模式和弹出模式
				if (uiConfig.openType == "dialog") { //对话框模式
					if (field == dictOtherName) {
						fieldObj = $("#id-awsui-win-frm-2013-frm" + uiConfig.parentBoItemName, parent.document).contents().find("#searchContent").find("#" + field + "_tict_other_name");
						fieldLbl = $("#id-awsui-win-frm-2013-frm" + uiConfig.parentBoItemName, parent.document).contents().find("#searchContent").find("#" + field + "_tict_other_name_Readonly");
					} else {
						fieldObj = $("#id-awsui-win-frm-2013-frm" + uiConfig.parentBoItemName, parent.document).contents().find("#searchContent").find("#dict_" + field);
						fieldLbl = $("#id-awsui-win-frm-2013-frm" + uiConfig.parentBoItemName, parent.document).contents().find("#searchContent").find("#dict_" + field + "_Readonly");
					}
				} else {
					if (field == dictOtherName) {
						fieldObj = $("#popbox_" + uiConfig.parentBoItemName + "_grid_frm", parent.document).contents().find("#searchContent").find("#" + field + "_tict_other_name");
						fieldLbl = $("#popbox_" + uiConfig.parentBoItemName + "_grid_frm", parent.document).contents().find("#searchContent").find("#" + field + "_tict_other_name_Readonly");
					} else {
						fieldObj = $("#popbox_" + uiConfig.parentBoItemName + "_grid_frm", parent.document).contents().find("#searchContent").find("#dict_" + field);
						fieldLbl = $("#popbox_" + uiConfig.parentBoItemName + "_grid_frm", parent.document).contents().find("#searchContent").find("#dict_" + field + "_Readonly");
					}
				}
			} else {
				if (!parent.$("#" + fields[i]).parent().hasClass("aws-grid-cell")) {
					fieldObj = parent.$("#" + field);
					// 可编辑状态下fieldLbl仍不为空 添加时间2016年11月17日15:13:05
					fieldLbl = parent.$("#" + field + "_Readonly");
					fieldLblMobile = parent.$("#" + field + "_mobileopen");
				} else {
					fieldObj = parent.$("#" + fields[i] + "_0");
					// 可编辑状态下fieldLbl仍不为空 添加时间2016年11月17日15:13:05
					fieldLbl = parent.$("#" + field + "_Readonly");
					fieldLblMobile = parent.$("#" + field + "_mobileopen");
				}
			}
			if (dwId != null && dwId != "") {
				if (fieldObj.length == 0) {
					fieldObj = parent.$("#" + field + dwId);
				}
				// 视图时获取标签对象相应代码 添加时间2016年11月17日15:13:45
				if (fieldLbl.length == 0) {
					fieldLbl = parent.$("#" + field + "_Readonly" + dwId);
				}
			}
			// 获取标签对象不为空时进行赋值 2016年11月17日15:14:09
			if (fieldLbl.length > 0) {
				if (fieldObj.attr("componentid") == "AWSUI.Date") {//是日期类型的将00去掉
					fieldLbl.html(value[i].substring(0, 10));
				} else if (fieldLbl.attr("componentid") == "AWSUI.CheckboxGroups") {
					findFlag = true;
					parent.ui(field, value[i]);
				} else {
					fieldLbl.html(value[i]);
				}
				if (fieldObj.attr("displayrule") == "true") {
					parent.UIInit.getDisplayRuleValue(parent.$("#appId").val(), fieldObj.attr("boName"), field, value[i]);
				}
			}
			var excuteDynamicRule = false;
			if (fieldObj.length > 0) {
				findFlag = true;
				var newValue = setFormatUiVal({
					targetObj: fieldObj,
					targetField: field,
					value: value[i],
					isGrid: isGrid
				});
				if(!parent.$("#" + fields[i]).parent().hasClass("aws-grid-cell")  || isGridFilter){
					fieldObj.val(newValue);
					if (fieldObj.attr("componentid") == "AWSUI.AddressSelector") {
						parent.ui(fields[i], newValue);
					}
				}
				if (field != uiConfig.boItemName) {
					if(fieldObj.attr('type') == 'hidden' && fieldObj.attr("componentid") == "AWSUI.Address"){
						try{
							newValue = "<span class='awsui-item'>"+newValue+"</span>";
							fieldObj.parent().html(fieldObj.prop('outerHTML')+newValue);
							if (fieldObj.attr("displayrule") == "true") {
								parent.UIInit.getDisplayRuleValue(parent.$("#appId").val(), fieldObj.attr("boName"), field, value[i]);
							}
						}catch (e) {

						}

					}else {
						fieldObj.trigger("change");
					}
				}
				if(fieldObj.attr("componentid") == "AWSUI.Currency" || fieldObj.attr("componentid") == "AWSUI.Number"){ //处理数值类型的，当默认是零的时候，将零去掉
					excuteDynamicRule = true;
					if(fieldObj.val() == '0'){
						fieldObj.val(newValue);
						fieldObj.trigger("change");
					}else {
						fieldObj.val(newValue);
						fieldObj.trigger("change");
					}
				}
				if (!excuteDynamicRule&&parent.executeDynamicRule) {
					parent.executeDynamicRule(field, newValue);
				}
				var table = fieldObj.prev();
				if (table.attr("id") && table.attr("id").indexOf("awsuiFile") == 0) { //上个节点必须是id以awsuiFile开头才是附件组件
					var vals = value[i].split("@@@@");
					if (vals.length == 1) {//回填附件在client.ui.js
						// $(table).find('span[title!="' + value[i] + ' "]').each(function (i) {
						// 	if ($(this)[0].parentNode.tagName == 'A') {
						// 		$(this).parent().parent().parent().parent().remove();
						// 	} else {
						// 		$(this).parent().parent().parent().remove();
						// 	}
						// });
					} else {
						// $(table).find('span').each(function (i) {  不知道干什么的，多个附件会导致清空结构
						// 	var titleVal = $(this).html();
						// 	var flag = false;
						// 	for (var m = 0; m < vals.length; m++) {
						// 		if ($.trim(vals[m]) == $.trim(titleVal)) {
						// 			flag = true;
						// 			break;
						// 		}
						// 	}
						// 	if (!flag) {
						// 		if ($(this)[0].parentNode.tagName == 'A') {
						// 			$(this).parent().parent().parent().parent().remove();
						// 		} else {
						// 			$(this).parent().parent().parent().remove();
						// 		}
						// 	}
						// });
					}
				}
				if (isMobile && parent.mobileRadioOrCheckboxUI) {
					if (parent.$("#" + field + "_mobileopen").length > 0) {
						var ismultichose = parent.$("#" + field + "_mobileopen").attr("ismultichose");
						var tempV = value[i];
						if (ismultichose == "false" || ismultichose == false) {
							commonSetCombobox(field, tempV, false);
						}
						else {
							var separatorTemp = parent.$("#" + field + "_mobileopen").attr("separator");
							var tempArr = value[i].split(separatorTemp);
							try {
								var config = parent.$("#CONFIG_" + frmMain.boDefName.value + fields[i]).val();
								config = JSON.parse(config);
								var type = config.dataType;
								var mobileShow =[];
								if(type == "sampleText"){
									var  dataSource  = config.data;
									for(var key in tempArr){
										var v = tempArr[key];
										var k = "";
										var val ="";
										for (var j in dataSource) {
											var item = dataSource[j];
											if(typeof(item) == "object") {
												val = item.id || item.value;
												k = item.text || item.label;
												k = val;
											}else if (item.indexOf(":") > -1) {
												k = item.split(":")[0];
												val = item.split(":")[1];
											}else{
												k = val = item;
											}
											if(k == v) {
												mobileShow.push(val);
											}
										}
									}
									parent.$("#" + field + "_mobileopen").val(mobileShow.join(separatorTemp));
								}else{
									//根据key请求val
									awsui.ajax.request({
										type: "POST",
										url: "./jd",
										async: false,
										dataType: "json",
										data: {
											sid: $("#sid").val(),
											cmd: "CLIENT_UI_SELECT2_SOURCE",
											boEntityName: frmMain.boDefName.value,
											boItemName: fields[i],
											config: secAndEnc(config),
											bindValue: ""
										},
										success: function (r) {
											var dataSource = r;
											for (var key in tempArr) {
												var v = tempArr[key];
												for (var j in dataSource) {
													var item = dataSource[j];
													var id = item.id || item.value;
													var text = item.text || item.label;
													if (id == v) {
														mobileShow.push(text);
													}
												}
											}
											parent.$("#" + field + "_mobileopen").val(mobileShow.join(separatorTemp));
										}
									});
								}
							} catch (e) {
							}
						}
					} else {
						if (parent.$(":input[name='" + field + "']").length > 0) {
							var obj = $(parent.$(":input[name='" + field + "']")[0]);
							if (obj.parent().hasClass('moveSliderDiv')) {
								var mObj = $(parent.$("#" + field));
								var val = value[i];
								obj.val(val);
								mObj.find('.slider').removeClass("noborder").removeClass("select");
								try {
									if (val.length > 0) {
										var targetObj = mObj.find('.slider[value=' + val + ']'); //58020 网格字典 移动端 选择数据报错
										if (targetObj.length > 0) {
											targetObj.addClass("select").addClass("noborder");
											targetObj.next().addClass("noborder");
										}
									}
								} catch (e) {
								}
							} else if (fieldObj.attr('componentid') == "AWSUI.ComboBox") {
								commonSetCombobox(field, value[i], true);
							}
						}
					}
				} else {
					if (fieldObj.attr("type") == "select2" || fieldObj.attr('componentid') == "AWSUI.ComboBox") {
						var tempV = value[i];
						if (fieldObj.attr('type') == 'hidden' && fieldObj.attr('componentid') == "AWSUI.ComboBox") {
							var name = fieldObj.attr('name');
							try {
								var config = parent.$("#CONFIG_" + frmMain.boDefName.value + fields[i]).val();
								if (typeof(config) != "undefined") {
									fieldObj.val(tempV);
									fieldObj.trigger("change");
								}
								config = JSON.parse(config);
								var type = config.dataType;
								if (type == "sampleText") {
									var dataSource = config.data.split("|");
									var v = tempV;
									var k = "";
									var val = "";
									for (var j in dataSource) {
										var item = dataSource[j];
										if (item.indexOf(":") > -1) {
											k = item.split(":")[0];
											val = item.split(":")[1];
										} else {
											k = val = item;
										}
										if (k == v) {
											tempV = val;
											parent.$("#" + name + "_Readonly").html(tempV);
											break;
										}
									}
								} else {

									//根据key请求val
									awsui.ajax.request({
										type: "POST",
										url: "./jd",
										async: false,
										dataType: "json",
										data: {
											sid: $("#sid").val(),
											cmd: "CLIENT_UI_SELECT2_SOURCE",
											boEntityName: frmMain.boDefName.value,
											boItemName: fields[i],
											config: secAndEnc(config),
											bindValue: ""
										},
										success: function (r) {
											var dataSource = r;
											var v = tempV;
											for (var j in dataSource) {
												var item = dataSource[j];
												var id = item.id || item.value;
												var text = item.text || item.label;
												if (id == v) {
													tempV = text;
													parent.$("#" + name + "_Readonly").html(tempV);
													break;
												}
											}
										}
									});
								}
							} catch (e) {
							}
						} else {
							var sep = fieldObj.data("separator");
							if (sep) {
								tempV = tempV.split(sep);
							}
							fieldObj.val(tempV).trigger("change", {fromChange: false});
						}
					}
				}
				if (fieldObj.hasClass("js-switch")) {
					var tempVal = fieldObj.prop("checked");
					if (fieldObj.attr("stype") == "int" && "01".indexOf(value[i]) >= 0) {
						if ((tempVal && value[i] == "0") || (!tempVal && value[i] == "1")) {
							fieldObj.click();
						}
					} else if (fieldObj.attr("stype") == "boolean" && "truefalse".indexOf(value[i]) >= 0) {
						if (tempVal + "" != value[i]) {
							fieldObj.click();
						}
					} else if (fieldObj.attr("stype") == "custom") {
						var customval = fieldObj.attr("customval");
						if (customval && customval.indexOf(value[i]) >= 0) {
							var temp = customval.split("|");
							if (temp.length == 2) {
								var v;
								if (tempVal == true) {
									v = temp[0];
								} else {
									v = temp[1];
								}
								if (v != value[i]) {
									fieldObj.click();
								}
							}
						}
					}
				} else if (fieldObj.hasClass("edui-default")) {
					parent.UE.getEditor(field).setContent(value[i]);
				}//树形数据字典
				else if (fieldObj.attr("componentid") == "AWSUI.TreeDictionary") {
					parent.$("#" + field + "VAL").val(value[i]);
					if (isMobile) {
						//todo
					} else {
						parent.$("#" + field).trigger("setValue");
					}
				}
				else if (fieldObj.attr('componentid') == "AWSUI.RadioGroups") {
					if (fieldObj.next().hasClass("mile-scroll")) { //里程碑的展示方式
						fieldObj.val("");
						var array = [];
						var len = fieldObj.next().find(".mile-item").length;
						for (var m = 0; m < len; m++) {
							var mileItem = $(fieldObj.next().find(".mile-item")[m]);
							array.push(mileItem.attr('value'));
						}
						for (var k in array) {
							if (newValue == array[k]) {
								fieldObj.val(newValue);
								fieldObj.trigger("change.milestone");
								break;
							}
						}
					}
				}
				if (fieldObj.parent().find('#slider-' + field + '-value').length > 0) {
					parent.$("#slider-" + field + "-value-html").html(newValue);
				}
				if (isMobile) {//回填移动端复选组
					var obj = $(parent.$(":input[name='" + field + "']")[0]);
					if (obj.attr("type") == 'checkbox' || obj.hasClass("awsui-checkbox")) {
						//var val = value[i];
						var separator = obj.attr('separator');
						var arr = value[i].split(separator);
						$.each(arr, function (k, v) {
							if (v) {
								parent.$(":input[name='" + field + "'][value=" + v + "]").check("option", "checked", true);
							}
						});
					}
				} else if (isBackDict) {
					if (parent.$(":input[id$='" + field + "']").length > 0) {
						var obj = parent.$(":input[id$='" + field + "']")[0];
						if ($(obj).hasClass("awsui-radio")) {
							parent.$(":radio[name='" + field + "'][value='" + value[i] + "']").check("option", "checked", true);
						} else if ($(obj).hasClass("awsui-checkbox")) {
							var separator = $(obj).attr('separator') || ",";
							var arr = value[i].split(separator);
							parent.$(":checkbox[name='" + field + "']").check("option", "checked", false);
							for (var j = 0; j < arr.length; j++) {
								parent.$(":checkbox[name='" + field + "'][value='" + arr[j] + "']").check("option", "checked", true);
							}
						} else {
							$(obj).val(value.toString());
							$("#exact_search").val($(obj).val());
							$("#searchTitle").trigger("click");
						}
					}
				} else if (parent.$(":input[name='" + field + "']").length > 0) {
					if (isGridFilter) {
						//backF = parent.window.$(".gridfilter").find("#" + fields[i]+gridId);
						var ck = parent.window.$(".gridfilter").find("#" + fields[i] + gridId + "_0");
						if (ck.length == 1 && (ck.hasClass("awsui-checkbox") || ck.attr('type') == 'checkbox')) {
							var sep = ck.attr("separator");
							var arr = value[i].split(sep);
							$.each(arr, function (k, v) {
								if (v) {
									parent.window.$(".gridfilter").find("input[name='" + fields[i] + gridId + "'][value='" + v + "']").check("option", "checked", true);
								}
							});
						}
						else if (ck.length == 1 && (ck.hasClass("awsui-radio") || ck.attr('type') == 'radio')) {
							parent.window.$(".gridfilter").find("input[name='" + fields[i] + gridId + "'][value='" + value[i].replace(/ /g, "\\ ") + "']").check("option", "checked", true);
						}
					} else {
						var obj = parent.$(":input[name='" + field + "']")[0];
						if ($(obj).hasClass("awsui-radio")) {
							parent.$(":radio[name='" + field + "'][value='" + value[i] + "']").check("option", "checked", true);
						} else if ($(obj).hasClass("awsui-checkbox")) {
							var separator = $(obj).attr('separator') || ",";
							var arr = value[i].split(separator);
							parent.$(":checkbox[name='" + field + "']").check("option", "checked", false);
							for (var j = 0; j < arr.length; j++) {
								if (isGrid == "true" || isGrid == true) {
									parent.$(":checkbox[name='" + field + "'][id*=Grid_][value='" + arr[j] + "']").check("option", "checked", true);
								} else {
									parent.$(":checkbox[name='" + field + "'][id*='" + field + "_'][value='" + arr[j] + "']").check("option", "checked", true);
								}
							}
						}
					}
				}
				fieldObj.data("dontCheck",true);
				fieldObj.blur();
			} else {
				if (isMobile) {//回填移动端复选组
					var obj = $(parent.$(":input[name='" + field + "']")[0]);
					if (obj.attr("type") == 'checkbox' || obj.hasClass("awsui-checkbox")) {
						//var val = value[i];
						var separator = obj.attr('separator');
						var arr = value[i].split(separator);
						$.each(arr, function (k, v) {
							if (v) {
								parent.$(":input[name='" + field + "'][value='" + v + "']").check("option", "checked", true);
							}
						});
					}
				} else if (isBackDict) {
					if (parent.$(":input[id$='" + field + "']").length > 0) {
						var obj = parent.$(":input[id$='" + field + "']")[0];
						if ($(obj).hasClass("awsui-radio")) {
							parent.$(":radio[name='" + field + "'][value='" + value[i] + "']").check("option", "checked", true);
						} else if ($(obj).hasClass("awsui-checkbox")) {
							var separator = $(obj).attr('separator') || ",";
							var arr = value[i].split(separator);
							parent.$(":checkbox[name='" + field + "']").check("option", "checked", false);
							for (var j = 0; j < arr.length; j++) {
								parent.$(":checkbox[name='" + field + "'][value='" + arr[j] + "']").check("option", "checked", true);
							}
						} else {
							$(obj).val(value.toString());
							$("#exact_search").val($(obj).val());
							$("#searchTitle").trigger("click");
						}
					}
				} else if (parent.$(":input[name='" + field + "']").length > 0) {
					if (isGridFilter) {
						//backF = parent.window.$(".gridfilter").find("#" + fields[i]+gridId);
						var ck = parent.window.$(".gridfilter").find("#" + fields[i] + gridId + "_0");
						if (ck.length == 1 && (ck.hasClass("awsui-checkbox") || ck.attr('type') == 'checkbox')) {
							var sep = ck.attr("separator");
							var arr = value[i].split(sep);
							$.each(arr, function (k, v) {
								if (v) {
									parent.window.$(".gridfilter").find("input[name='" + fields[i] + gridId + "'][value='" + v + "']").check("option", "checked", true);
								}
							});
						}
						else if (ck.length == 1 && (ck.hasClass("awsui-radio") || ck.attr('type') == 'radio')) {
							parent.window.$(".gridfilter").find("input[name='" + fields[i] + gridId + "'][value='" + value[i].replace(/ /g, "\\ ") + "']").check("option", "checked", true);
						}
					} else {
						var obj = parent.$(":input[name='" + field + "']")[0];
						if ($(obj).hasClass("awsui-radio")) {
							parent.ui(field, value[i]);
						} else if ($(obj).hasClass("awsui-checkbox")) {
							var separator = $(obj).attr('separator') || ",";
							var arr = value[i].split(separator);
							parent.$(":checkbox[name='" + field + "']").check("option", "checked", false);
							for (var j = 0; j < arr.length; j++) {
								if (isGrid == "true" || isGrid == true) {
									parent.$(":checkbox[name='" + field + "'][id*=Grid_][value='" + arr[j] + "']").check("option", "checked", true);
								} else {
									parent.$(":checkbox[name='" + field + "'][id*='" + field + "_'][value='" + arr[j] + "']").check("option", "checked", true);
								}
							}
						}
					}
				}
			}
		} else {
			json[field] = setFormatUiVal({
				targetField: field,
				value: value[i],
				isGrid: isGrid
			});
		}
	}
	var rowIndx = frmMain.rowIndx.value;
	$(".awsui-radio").each(function (index, dom) {
		if ($(dom).val() == val) {
			$(dom).check("option", "checked", true);
		}
	});
	if (!isGrid) {
		if (runModel == "simulated") {
			return false;
		}
		if (findFlag == false) {
			parent.$.simpleAlert(没有字段进行正确回填请检查关系映射配置, "info", 3000);
		}
		var inpj = parent.$("#" + uiConfig.boItemName);
		var inp = inpj.get(0);
		if (inp && inp.onchange && beforVal != parent.$("#" + uiConfig.boItemName).val()) {
			inpj.data("unCheck", true); // 不触发数据字典的校验
			if (inp.fireEvent) {
				inp.fireEvent("onchange");
			} else {
				var evt = document.createEvent('HTMLEvents');
				evt.initEvent('change', true, true);
				inp.dispatchEvent(evt);
			}
			inpj.data("unCheck", false);
		}
		// 跳转到表单页面
		if (isMobile == true || isMobile == "true") {
			jsAfter({
				value: val,
				selectElement: obj
			});
			if (!parent.DWMobile) {
				parent.triggerChangeByBoItemName(uiConfig.boItemName, beforValue);
				parent.mobileGridDictionary.close();
			} else {
				parent.popWin.close();
			}
		} else {
			// 执行后调用
			jsAfter({
				value: val,
				selectElement: obj
			});
			var beforValue = uiConfig.boItemName ? parent.$("#" + uiConfig.boItemName).val() : null;
			if (uiConfig.boItemName) {
				parent.triggerChangeByBoItemName(uiConfig.boItemName, beforValue);
			}
			if (uiConfig.mode == "list") {
				parent.$("#popbox_" + uiConfig.boItemName).popbox("close");
			} else {
				if (extictTag) {
					clientUIInit.parentSearch(uiConfig);
					parent.FrmDialog.close(uiConfig.exticBoItemName);
				} else {
					parent.FrmDialog.close();
				}
			}
		}
	} else {
		var boDefName = frmMain.boDefName.value;
		var rowIndx = parseInt(frmMain.rowIndx.value);
		parent.AWSGrid.getGrid(boDefName).awsGrid("quitEditMode");
		var record = parent.AWSGrid.getGrid(boDefName).awsGrid("getRowData", rowIndx);
		beforVal = record[uiConfig.boItemName];
		var grid = parent.AWSGrid.getGrid(boDefName);
		var data = json;
		var dataIndex = [];
		for (var id in data) {
			record[id] = data[id];
			if (id + "_DISPLAYVALUE" in record) {
				record[id + "_FINDTEXT"] = true; // 下拉列表增加标识符
			}
			dataIndex.push(id);
		}
		if (parent.AWSGrid && parent.AWSGrid.version) {
			grid.awsGrid("setEditData", {rowData: record, refresh: false, rowIndx: rowIndx});
		} else {
			grid.awsGrid("setEditData", record);
		}
		for (var i in dataIndex) {
			grid.awsGrid("refreshCell", {
				rowIndxPage: rowIndx,
				dataIndx: dataIndex[i]
			});
			if (parent.dynamicRule) {
				parent.dynamicRule.gridEditorEndEvent(boDefName + "." + dataIndex[i], rowIndx, record, boDefName);
			}
		}
		jsAfter(record);
		var inp = parent.AWSGridEditor.changeSupport[boDefName][uiConfig.boItemName];
		if (inp.onchange && beforVal != record[uiConfig.boItemName]) {
			parent.$(inp).data("unCheck", true); // 不触发数据字典的校验
			if (inp.fireEvent) {
				inp.fireEvent("onchange");
			} else {
				var evt = document.createEvent('HTMLEvents');
				evt.initEvent('change', true, true);
				inp.dispatchEvent(evt);
			}
			parent.$(inp).data("unCheck", false); // 不触发数据字典的校验
		}
		var jsonStr = awsui.encode(json);
		if (extictTag) {
			clientUIInit.parentSearch(uiConfig);
			parent.FrmDialog.close(uiConfig.exticBoItemName);
		} else {
			parent.FrmDialog.close();
		}
		return jsonStr;
	}
}

function getFiled() {
	var id = parent.$("iframe[id$='_ifm']").attr("id");
	if (id.indexOf("_ifm") > -1) {
		id = id.substring(0, id.indexOf("_ifm"));
	}
	return id;
}

// 分页
function getPage(pageNum) {
	var bindVal = "";
	if (parent.AWSForm) {
		if (parent.AWSForm.getFormData()) {
			bindVal = awsui.encode(parent.AWSForm.getFormData());
		}
	}
	// var bindVal = awsui.encode(parent.AWSForm.getFormData());
	frmMain.pageIndex.value = pageNum;
	if (parent.$("#isMobile").val() != 'true') {
		$.simpleAlert("", "loading");
	}
	awsui.ajax.request({
		url: './w',
		method: 'POST',
		data: {
			sid: frmMain.sid.value,
			cmd: 'CLIENT_UI_XMLDICT_OPEN',
			config: awsui.encode(uiConfig),
			appId: frmMain.appId.value,
			condition: frmMain.condition.value,
			pageIndex: pageNum,
			bindValue: BASE64.encoder(frmMain.bindValue.value),
			boId: frmMain.boId.value,
			processInstId: frmMain.processId.value,
			taskInstId: frmMain.taskId.value,
			containerId: frmMain.containerType.value,
			containerType: frmMain.containerId.value,
			isFuzzySearch: frmMain.isFuzzySearch.value,
			isGrid: frmMain.isGrid.value,
			rowIndx: frmMain.rowIndx.value,
			boDefName: frmMain.boDefName.value,
			customField: frmMain.customField.value,
			customVal: frmMain.customVal.value
		},
		success: function (r) {
			r = JSON.parse(r);
			var totalPage = r.totalPage;
			if (parent.$("#isMobile").val() == 'true') {
				if (totalPage == 0) {
					$("#data").html("<tr><td style='border:0px;'><div style='background: #E8E7E7;width:100%;height:1px;'></div><div class=' ' style='position: static;margin-top: 40px;'><div class='mui-toast-message' style='background-color: #E8E7E7;'>" + 没有符合条件的记录 + "</div></div></tr></td>");
				} else {
					$("#data").append(r.content);
					//selectEvent();
				}
			} else {
				$("#data").html(r.content);
				$(".awsui-radio").check();
				$(".awsui-radio-inner").css("margin", "0");
				$("input[type=radio]").on("ifClicked", function () {
					$(this).parent().parent().click();
				});
				showValueInit();
				$("#contentTable").scrollTop(0);
			}
		},
		complete: function () {
			$.simpleAlert("close");
		}
	});
}

/**
 * 删除 条件
 */
function deleteCon(num) {
	if ($(".select_fields").is(":hidden")) {
		$(".edit_select_field").find("div[name='num" + num + "']").remove();
	} else {
		$(".select_field").find("div[name='num" + num + "']").remove();
	}
}

// 添加条件
function addCondionItem(isCreate) {
	var isMobile = parent.$("#isMobile").val();
	var html = "";
	if (isCreate) {
		addIndex = $(".select_field").find("div[name^='num']").size() + 1;
		if (isMobile == "true") {
			html = createMobileCon(addIndex);
		} else {
			html = createCon(addIndex);
		}
		$(".select_field").append(html);
		addIndex++;
		if (isMobile == "true") {
			var opt = {
				width: 145
			};
			$(".select_field").find("select").select2(opt);
		} else {
			$(".select_field").find("select").select2();
			$(".select_field").find("select").on("select2:open", function (e) {
				$(".select2-container--default .select2-results > .select2-results__options").addClass("dict_select_item");
			});
		}
	} else {
		var editAddIndex = $(".edit_select_field").find("div[name^='num']").length + 1;
		if (isMobile == "true") {
			html = createMobileCon(editAddIndex);
		} else {
			html = createCon(editAddIndex);
		}
		/*var html = createCon(editAddIndex);*/
		$(".edit_select_field").append(html);
		if (isMobile == "true") {
			var opt = {
				width: 145
			};
			$(".edit_select_field").find("select").select2(opt);
		} else {
			$(".edit_select_field").find("select").select2();
			$(".select_field").find("select").on("select2:open", function (e) {
				$(".select2-container--default .select2-results > .select2-results__options").addClass("dict_select_item");
			});
		}
	}
}

// 渲染UI
function renderUI(ui, num) {
	// 每次删除dom对象重新初始化UI组件
	var html = "";
	var isMobile = parent.$("#isMobile").val();
	if (isMobile == 'true') {
		html = "<span class='required'><input type='text' class='mui-input-clear con_content_mobile_input' id='compareValue" + num + "' name='compareValue" + num + "' ></span>";
		//html+="<div class='mobile_remove' onclick='deleteCon("+ num + ");'><div class='mobile_remove_text'>删除</div></div>";
	} else {
		html = "<span class='required'><input class='txt awsui-input' id='compareValue" + num + "' name='compareValue" + num + "' style='width:175px;'></span>";
	}
	var value = ui.value;
	var type = "";
	if ($(".select_fields").is(":hidden")) {
		$(".edit_select_field").find("#comvaldiv_" + num).html("");
		$(".edit_select_field").find("#compareValue" + num).remove();
		$(".edit_select_field").find("#comvaldiv_" + num).html(html);
	} else {
		$(".select_field").find("#comvaldiv_" + num).html("");
		$(".select_field").find("#compareValue" + num).remove();
		$(".select_field").find("#comvaldiv_" + num).html(html);
	}
	var boItemName = "";
	var fmt;
	var selectFields = frmMain.selectFields.value;
	if (selectFields != "") {
		var fieldsAndTitle = selectFields.split("|");
		for (var i = 0; i < fieldsAndTitle.length; i++) {
			var f = fieldsAndTitle[i].split(",");
			if (f[1] == value) {
				type = f[2];
				boItemName = f[3];
				fmt = f[4];
			}
		}
	}
	$("#compareValue" + num).val("");
	/*if(isMobile != 'true'){
		if (type == "AWSUI.DateTime") {
			$("#compareValue" + num).datepicker({
				dateFmt: fmt ? fmt : "yyyy-MM-dd HH:mm:ss"
			});
			$("#compareValue" + num).attr("sqlType", "date");
		} else if (type == "AWSUI.Date") {
			$("#compareValue" + num).datepicker({
				dateFmt: fmt ? fmt : "yyyy-MM-dd"
			});
			$("#compareValue" + num).attr("sqlType", "date");
		} else if (type == "AWSUI.Time") {
			$("#compareValue" + num).datepicker({
				dateFmt: fmt ? fmt : "HH:mm:ss"
			});
			$("#compareValue" + num).attr("sqlType", "date");
		} else if (type == "AWSUI.CheckboxGroups") {
			if (frmMain.sourceTableId.value != "") {
				var data = getSelectData(boItemName);
				$("#compareValue" + num).combobox({
					target: $("#compareValue" + num),
					multiple: true,
					seperator: " ",
					editable: true,
					width: 183,
					listWidth: 183,
					listHeight: 180,
					data: data
				});
				// $("#compareValue" + num).css("width", "175px");
			}
		} else if (type == "AWSUI.RadioGroups") {
			if (frmMain.sourceTableId.value != "") {
				var data = getSelectData(boItemName);
				$("#compareValue" + num).combobox({
					target: $("#compareValue" + num),
					multiple: false,
					seperator: " ",
					editable: true,
					width: 183,
					listWidth: 183,
					listHeight: 180,
					data: data
				});
			}
		}
	}*/
}

function getSelectData(boItemName) {
	var data = null;
	awsui.ajax.request({
		url: './jd',
		async: false,
		data: {
			sid: frmMain.sid.value,
			cmd: 'CLIENT_UI_XMLDICT_EDIT_SELECTDATA',
			boId: frmMain.sourceTableId.value,
			boItemName: boItemName
		},
		success: function (datas) {
			data = datas.data.data;
		}
	});
	return eval("(" + data + ")");
}

//mobile
function createMobileCon(addIndex) {
	var sb = "";
	var expval_html = "";
	var compareType = "";
	expval_html += "<span class='required'><select class='awsui-selects' style='width:140px;'  onchange=\"renderUI(this,'" + (addIndex - 1) + "');return false;\" id='resourceSet" + (addIndex - 1) + "' name='resourceSet" + (addIndex - 1) + "' >";
	expval_html += "<option value='0' >" + 请选择 + "</option>";
	var selectFields = frmMain.selectFields.value;
	if (selectFields != "") {
		var fieldsAndTitle = selectFields.split("|");
		for (var i = 0; i < fieldsAndTitle.length; i++) {
			var f = fieldsAndTitle[i].split(",");
			expval_html += "<option value=" + f[1] + " type='" + f[2] + "'>" + f[0] + "</option>";
			type = f[2];
		}
	}
	expval_html += "</select></span>";
	compareType += "<select class='awsui-selects'  name='compareType" + (addIndex - 1) + "' id='compareType" + (addIndex - 1) + "' '>";
	compareType += "<option value='='>" + 等于 + "</option>";
	compareType += "<option value='>'>" + 大于 + "</option>";
	compareType += "<option value='<'>" + 小于 + "</option>";
	compareType += "<option value='>='>" + 大于等于 + "</option>";
	compareType += "<option value='<='>" + 小于等于 + "</option>";
	compareType += "<option value='!='>" + 不等于 + "</option>";
	compareType += "<option value='like'>" + 包含 + "</option>";
	compareType += "<option value='not like'>" + 不包含 + "</option>";
	compareType += "</select>";
	sb += "<div name='num" + (addIndex - 1) + "' class='select_field_con_mobile'>";
	sb += "<div class='searchview_extended_prop_and mobile_and'>" + 且 + "</div>";
	sb += "<div class='mobile_select_con'>";
	sb += "<table width=\"100%\">";
	sb += "<tr>";
	sb += "<td>";
	sb += "<div class='mobile_select' id='expval_" + (addIndex - 1) + "'>" + expval_html + "</div>";
	sb += "</td>";
	sb += "<td>";
	sb += "<div id='comdiv_" + (addIndex - 1) + "'>" + compareType + "</div>";
	sb += "</td>";
	sb += "</tr>";
	sb += "</table>";
	sb += "</div>";
	sb += "<div class='mui-input-row con_content_mobile con_content_mobile_val' id='comvaldiv_" + (addIndex - 1) + "'>";
	sb += "<span class='required'><input type='text' class='mui-input-clear con_content_mobile_input' id='compareValue" + (addIndex - 1) + "' name='compareValue" + (addIndex - 1) + "' value='' placeholder='请输入内容'></span>";
	sb += "<div class='mobile_remove'><div class='mobile_remove_text'><span onclick='deleteCon(" + (addIndex - 1) + ");'>删除</span></div></div>";
	sb += "</div>";
	return sb;
}

function createCon(addIndex) {
	var sb = "";
	sb += "<div name='num" + (addIndex - 1) + "' class='select_field_con'>";
	sb += "<span class='searchview_extended_prop_and'>" + 且 + "</span>";
	sb += "<div class='tddiv' id='expval_" + (addIndex - 1) + "'  >";
	sb += "<span class='required'><select class='awsui-selects' style='width:150px;'  onchange=\"renderUI(this,'" + (addIndex - 1) + "');return false;\" id='resourceSet" + (addIndex - 1) + "' name='resourceSet" + (addIndex - 1) + "' >";
	sb += "<option value='0' >" + 请选择 + "</option>";
	var selectFields = frmMain.selectFields.value;
	if (selectFields != "") {
		var fieldsAndTitle = selectFields.split("|");
		for (var i = 0; i < fieldsAndTitle.length; i++) {
			var f = fieldsAndTitle[i].split(",");
			sb += "<option value=" + f[1] + " type='" + f[2] + "'>" + f[0] + "</option>";
			type = f[2];
		}
	}
	sb += "</select></span>";
	sb += "</div>";
	sb += "<div class='tddiv' id='comdiv_" + (addIndex - 1) + "'  >";
	sb += "<select class='awsui-selects'  style='width:85px;' name='compareType" + (addIndex - 1) + "' id='compareType" + (addIndex - 1) + "' '>";
	sb += "<option value='='>" + 等于 + "</option>";
	sb += "<option value='>'>" + 大于 + "</option>";
	sb += "<option value='<'>" + 小于 + "</option>";
	sb += "<option value='>='>" + 大于等于 + "</option>";
	sb += "<option value='<='>" + 小于等于 + "</option>";
	sb += "<option value='!='>" + 不等于 + "</option>";
	sb += "<option value='like'>" + 包含 + "</option>";
	sb += "<option value='not like'>" + 不包含 + "</option>";
	sb += "</select>";
	sb += "</div>";
	sb += "<div class='tddiv' id='comvaldiv_" + (addIndex - 1) + "'  ><span class='required'><input class='txt'  style='width:165px;height:19px;'id='compareValue" + (addIndex - 1) + "' name='compareValue" + (addIndex - 1) + "' value=''/></span></div>";
	sb += "<a id='span_" + (addIndex - 1) + "' class='select_field_con_del'  onclick='deleteCon(" + (addIndex - 1) + ");'><i class='awsui-iconfont'>&#58918;</i></a></div>";
	return sb;
}

function closeMenu() {
	$("#contextMenu1").menu("close");
}

function doSearcher(field, val) {
	if (field == "false") {
		return false;
	}
	var json = {};
	json.field = field;
	json.op = "like";
	json.value = val;
	json.type = 'text';
	var conditionItem = [];
	conditionItem.push(json);
	frmMain.condition.value = awsui.encode(conditionItem);
	var bindVal = "";
	if (parent.AWSForm) {
		if (parent.AWSForm.getFormData()) {
			bindVal = awsui.encode(parent.AWSForm.getFormData());
		}
	}
	$.simpleAlert("", "loading");
	awsui.ajax.request({
		url: './w',
		method: 'POST',
		data: {
			sid: frmMain.sid.value,
			cmd: 'CLIENT_UI_XMLDICT_OPEN',
			config: awsui.encode(uiConfig),
			appId: frmMain.appId.value,
			condition: frmMain.condition.value,
			pageIndex: 1,
			bindValue: BASE64.encoder(frmMain.bindValue.value),
			boId: frmMain.boId.value,
			processInstId: frmMain.processId.value,
			taskInstId: frmMain.taskId.value,
			containerId: frmMain.containerType.value,
			containerType: frmMain.containerId.value,
			isFuzzySearch: frmMain.isFuzzySearch.value,
			isGrid: frmMain.isGrid.value,
			rowIndx: frmMain.rowIndx.value,
			boDefName: frmMain.boDefName.value,
			customField: frmMain.customField.value,
			customVal: frmMain.customVal.value
		},
		success: function (r) {
			r = JSON.parse(r);
			var totalPage = r.totalPage;
			$("#data").html(r.content);
			if (totalPage == 0) {
				if (parent.$("#isMobile").val() == 'true') {
					$("#data").html("<tr><td style='border:0px;'><div style='background: #E8E7E7;width:100%;height:1px;'></div><div class=' ' style='position: static;margin-top: 40px;'><div class='mui-toast-message' style='background-color: #E8E7E7;'>" + 没有符合条件的记录 + "</div></div></tr></td>");
				}
			}
			if (pager > 0) {
				totalPage > 0 ? $("#bottom").show() : $("#bottom").hide();
				$("#Pagination").pagination(totalPage, {// 分页
					pageLimit: pager,
					showItem: dictShowItem,
					ellipseCount: dictEllipseCount,
					showIfSinglePage: true,
					display:显示0到1条共2条,
					callback: function (pageNum, dom) {
						getPage(pageNum);
						return false;
					}
				});
			}
			$("input[type=radio]").on("ifClicked", function () {
				$(this).parent().parent().click();
			});
			$(".awsui-radio").check();
		},
		complete: function () {
			$.simpleAlert("close");
		}
	});
}

/**
 * 初始化搜索框的位置 及条件区域
 */
function initSearch(isMobile) {
	if (isMobile == true || isMobile == "true") {
	} else {
		$("#searchTitle").css({
			top: 4
		});
	}
}

function refresh(conditions, tag) {
	if (conditions) {
		conditions = awsui.encode(conditions);
		frmMain.condition.value = conditions;
		if (tag) {
			frmMain.isFuzzySearch.value = "true";
		} else {
			frmMain.isFuzzySearch.value = "false";
		}
	} else {
		conditions = "";
	}
	var bindVal = "";
	if (parent.AWSForm) {
		if (parent.AWSForm.getFormData()) {
			bindVal = awsui.encode(parent.AWSForm.getFormData());
		}
	}
	$.simpleAlert("", "loading");
	awsui.ajax.request({
		url: './w',
		method: 'POST',
		data: {
			sid: frmMain.sid.value,
			cmd: 'CLIENT_UI_XMLDICT_OPEN',
			config: awsui.encode(uiConfig),
			appId: frmMain.appId.value,
			condition: conditions,
			pageIndex: 1,
			bindValue: BASE64.encoder(frmMain.bindValue.value),
			boId: frmMain.boId.value,
			processInstId: frmMain.processId.value,
			taskInstId: frmMain.taskId.value,
			containerId: frmMain.containerType.value,
			containerType: frmMain.containerId.value,
			isFuzzySearch: frmMain.isFuzzySearch.value,
			isGrid: frmMain.isGrid.value,
			rowIndx: frmMain.rowIndx.value,
			boDefName: frmMain.boDefName.value,
			customField: frmMain.customField.value,
			customVal: frmMain.customVal.value
		},
		success: function (r) {
			r = JSON.parse(r);
			var totalPage = r.totalPage;
			$("#data").html(r.content);
			$(".noVariableContent").hide();
			if (totalPage == 0) {
				if (parent.$("#isMobile").val() == 'true') {
					$("#data").html("<tr><td style='border:0px;'><div style='background: #E8E7E7;width:100%;height:1px;'></div><div class=' ' style='position: static;margin-top: 40px;'><div class='mui-toast-message' style='background-color: #E8E7E7;'>" + 没有符合条件的记录 + "</div></div></tr></td>");
				} else {
					$(".noVariableContent").height($("#contentTable").height() - 10);
					$(".noVariableContent").show();
				}
			}
			if (pager > 0) {
				totalPage > 0 ? $("#bottom").show() : $("#bottom").hide();
				$("#Pagination").pagination(totalPage, {// 分页
					pageLimit: pager,
					showItem: dictShowItem,
					ellipseCount: dictEllipseCount,
					showIfSinglePage: true,
					display:显示0到1条共2条,
					callback: function (pageNum, dom) {
						getPage(pageNum);
						return false;
					}
				});
			}
			$("input[type=radio]").on("ifClicked", function () {
				$(this).parent().parent().click();
			});
			$(".awsui-radio").check();
			$(".awsui-radio-inner").css("margin", "0");
		},
		complete: function () {
			$.simpleAlert("close");
		}
	});
}

function IEOrEdgeScroll($obj) {
	//return;
	var agent = navigator.userAgent.toLowerCase();
	if (agent.indexOf("msie 8") > -1 || agent.indexOf("msie 9") > -1) {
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
		$("body").off("mousewheel.ak DOMMouseScroll.ak").on("mousewheel.ak DOMMouseScroll.ak", function (e) {
			return false;
		});
		// 查询时body会有滚动条
		var obj = $("body").get(0);
		$("#searchDiv").off("mousewheel.ak DOMMouseScroll.ak").on("mousewheel.ak DOMMouseScroll.ak", function (e) {
			if (e.deltaY > 0) {
				obj.scrollTop -= 18;
				window.event.returnValue = false;
				return false;
			}
			if (e.deltaY < 0) {
				obj.scrollTop += 18;
				window.event.returnValue = false;
				return false;
			}
		});
	} else if (agent.indexOf("edge") > -1 || !!window.ActiveXObject || "ActiveXObject" in window) {
		$obj.on("mousewheel.ak DOMMouseScroll.ak", function (e) {
			var height = $obj.outerHeight();
			window.isTopToIf = true;
			if (this.scrollTop == 0 && e.deltaY > 0) {
				window.isTopToIf = false;
				return false;
			}
			if (this.scrollTop == this.scrollHeight - height && e.deltaY < 0) {
				window.isTopToIf = false;
				return false;
			}
		});
		$("body").off("mousewheel.ak DOMMouseScroll.ak").on("mousewheel.ak DOMMouseScroll.ak", function (e) {
			if (!window.isTopToIf) {
				return false;
			}
			window.isTopToIf = false;
		});
		// 查询时body会有滚动条
		var obj = $("body").get(0);
		$("#searchDiv").off("mousewheel.ak DOMMouseScroll.ak").on("mousewheel.ak DOMMouseScroll.ak", function (e) {
			if (e.deltaY > 0) {
				obj.scrollTop -= 28;
				window.event.returnValue = false;
				return false;
			}
			if (e.deltaY < 0) {
				obj.scrollTop += 28;
				window.event.returnValue = false;
				return false;
			}
		});
	}
}

/**
 * 打开html排版只读内容
 * @param boDefName
 * @param boId
 * @param boItemName
 */
function openHTML(boDefName, boId, boItemName) {
	var url = "./w?";
	url += "sid=" + $("input[name=sid]").val();
	url += "&cmd=" + "CLIENT_BPM_FORM_PAGE_S_EDITGRID_GET_GRID_HTML";
	url += "&boDefName=" + boDefName;
	url += "&boId=" + boId;
	url += "&rowIndx=";
	url += "&boItemName=" + boItemName;
	url += "&readonly=true";
	$("#html_dialog").find("iframe").attr("src", url);
	$("#html_dialog").show();
	return false;
}

function ss() {
	try {
		var config = parent.$("#CONFIG_" + frmMain.boDefName.value + fields[i]).val();
		config = JSON.parse(config);
		var type = config.dataType;
		if (type == "sampleText") {
			var dataSource = config.data.split("|");
			var v = tempV;
			var k = "";
			var val = "";
			for (var j in dataSource) {
				var item = dataSource[j];
				if (item.indexOf(":") > -1) {
					k = item.split(":")[0];
					val = item.split(":")[1];
				} else {
					k = val = item;
				}
				if (k == v) {
					tempV = val;
					parent.$("#" + name + "_Readonly").html(tempV);
					break;
				}
			}
		} else {

			//根据key请求val
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				async: false,
				dataType: "json",
				data: {
					sid: $("#sid").val(),
					cmd: "CLIENT_UI_SELECT2_SOURCE",
					boEntityName: frmMain.boDefName.value,
					boItemName: fields[i],
					config: secAndEnc(config),
					bindValue: ""
				},
				success: function (r) {
					var dataSource = r;
					var v = tempV;
					for (var j in dataSource) {
						var item = dataSource[j];
						var id = item.id || item.value;
						var text = item.text || item.label;
						if (id == v) {
							tempV = text;
							parent.$("#" + name + "_Readonly").html(tempV);
							break;
						}
					}
				}
			});
		}
	} catch (e) {
	}
}