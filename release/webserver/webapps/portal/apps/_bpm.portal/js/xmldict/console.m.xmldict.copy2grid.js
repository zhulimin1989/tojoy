var addIndex = 2;
var pageNum = 1;
var isMobile = false;
var searcherPlaceholder = 模糊检索 + " : ";
var itemSearchFlag = false;
var initSearchDemo = false;
//计算宽度
var initItemWidth = "";
$(document).ready(function () {
	isMobile = parent.$("#isMobile").val();
	isMobile = (isMobile == "true" || isMobile == true);
	options = {
		bottom: {
			target: "#bottom"
		},
		right: {
			target: "#center"
		}
	};
	if (!isMobile) {
		$(window).layout(options);
	}
	var ContentH = $(window).height() - $("#searchContent").height() - $("#headTable").height() - 60;
	$("#dataTable").css("height", ContentH + 10);
	if (!isMobile) {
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
		}
		if (searcherPlaceholder.indexOf(", ") > -1) {
			searcherPlaceholder = searcherPlaceholder.substring(0, searcherPlaceholder.length - 2);
		}
		$("#searcher").attr("placeholder", searcherPlaceholder);
		$("#searcher").on("keyup", function (e) {
			var searcherValue = $("#searcher").val();
			if (e.keyCode == 13) {
				searchCon();
			}
			searchCon();
		});
	}
	$("#addContions").click(function () {// 添加查询条件
		addCondionItem(true);
		condelSH();
		return false;
	});
	if (!isMobile) {
		$(".awsui-checkbox").on("ifClicked", function () {
			getVal(this.value, $(this).attr("id"), false, true);
		});
		if (totalPage > 0 && pager > 0) {
			$("#Pagination").pagination(totalPage, {// 分页
				pageLimit: pager,
				showItem: 6,
				ellipseCount: 1,
				showIfSinglePage: true,
				display:显示0到1条共2条,
				callback: function (pageNum, dom) {
					frmMain.pageIndex.value = pageNum;
					getPage(pageNum);
					return false;
				}
			});
		} else {
			if (totalPage <= 0) {
				$(".noVariableContent").height($("#contentTable").height() - 10);
				$(".noVariableContent").show();
			}
		}
	}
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
	$("#custom_private").find(".condition_name").on("click", function () {
		itemSearchFlag = true;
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
		var id = $(this).attr('id');
		var val = $(this).attr('value');
		xmlTool.editCondition(id, val, false);
	});
	addIndex = $("div[name^='num']").size() + 1;
	$(".awsui-checkbox-inner").css("margin", "0");
	$("select[name=selectCondition]").dblclick(function () {
		for (var x = frmMain.selectCondition.length - 1; x >= 0; x--) {
			var opt = frmMain.selectCondition.options[x];
			if (opt.selected) {
				for (var i = 0; i < frmMain.elements.length; i++) {
					if (frmMain.elements[i].type == "checkbox" && frmMain.elements[i].value == opt.value) {
						try {
							$(frmMain.elements[i]).check("option", "checked", false);
						} catch (e) {
						}
						break;
					}
				}
				frmMain.selectCondition.options[x] = null;
			}
		}
	});
	$("#confirm").on("click", function () {
		getFormValue();
	});
	$("#searchTitle").on("click", function () {
		if (runModel == "simulated") {
			$.simpleAlert(模拟使用下不支持搜索功能请在运行时刻使用);
			return false;
		}
		searchExactCon();
	});
	if (isMobile) {
		$("#searcher").on("keydown", function (e) {
			if (e.keyCode == 13) {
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
		//共享是滑块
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
			var id = $(this).parent().attr("id");
			var val = $(this).html();
			$(this).addClass("current");
			renderCondition(id, val);
			$("#queryName").val(val);
			$("#aws-sidebar-zone-searchDiv").hide();
			$.mask("close");
			$("#search_name_val").html(val);
		});
		if (fieldList.length == 0) {
			$("#searchContent").hide();
		}
	}
	if (isMobile) {
		$("#search_right").hide();
	}
	if (fieldList.length == 0) {//没有模糊搜索的时候不出现模糊搜索的提示
		$("#searcher").hide();
		//$("#search_right").hide();
		$("#searchTitle").hide();
		$("#searcher").attr("placeholder", 没有可用的模糊搜索字段);
	} else {
		if (uiJsonArr) {
			$("#searchTitle").hide();
		} else {
			$("#searcherTr").show();
		}
	}
	$("#dataTable").on("scroll", function () {
		$("#headContent").scrollLeft($(this).scrollLeft());
	});
	$("#dataTable").height(($("#center").height() - $("#headContent").height() - $("#searchContent").height()) + 8);
	var screenHeight = window.screen.height;
	if (screenHeight == 768) {
		$("#conditions").css("maxHeight", 168);
		$("#searchDiv").height(233);
		$(".select_field").css("maxHeight", 35);
	}
	if (isMobile) {
		var winWidth = $(window).width();
		$("#center").width(winWidth);
		$("#tableListItem").width("100%");
		$("#contentTable").hide();
		$("#contentTable").show();
		//暂时注释 移动端出多余滚动条
		 if ($("#contentTable").height() > $("#wrapper").height()) {
		 	$("#contentTable").height($("#wrapper").height() - 1);
		 }
		initSearch(isMobile);
		selectEvent();
		if (pager > 0) {
			$("#contentTable").on("scroll", function () {
				if ($("#contentTable").height() + parseInt(new Number($("#contentTable").scrollTop()).toFixed()) == $("#wrapper").height()) {
					getPage(Number.parseInt(frmMain.pageIndex.value) + 1, null);
					// if ($("#contentTable").height() < $("#wrapper").height()) {
					// 	$("#contentTable").height(parent.window.innerHeight - $("#searchContent").height() - 2);
					// }
				}
			});
		}
		if ($("#data tr").length == 0) {
			$("#noItem").show();
			$("#noData").show();
		}
	} else {
		IEOrEdgeScroll($("#dataTable"));
	}
	//只有模糊搜索的时候处理样式
	if (uiJsonArr.length == 0 && fieldList.length > 0) {
		var search_left_width = $("#searchContent").width() - $("#search_right").width();
		$("#searcher").width(search_left_width - 38);
		$("#searcher").parent().width(search_left_width - 38);
		$("#search_left").width($("#searchContent").width());
	}
	initGroupS_h();
});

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
		if (!shared) {
			$(".condition_group_mobile").find(".condition_edit_del").css("visibility", "hidden");
			$(".condition_group_mobile.share_item").find(".condition_edit_del").css("visibility", "visible");
		}
	}
}

/**
 * 移动端勾选事件
 */
function selectEvent() {
	$("#data input[type=checkbox]").off("change").on("change", function () {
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

//右侧添加
function addItem(id) {
	var value = $("#" + id).attr("value").replace(/\</g, "&lt;").replace(/\>/g, "&gt;"); //57916 参考录入 解析js文本
	var html = "<span class='awsui-supertext-items' value='" + id + "'><span class='awsui-supertext-item'>" + value + "</span></span>";
	$("#selected").append(html);
}

function removeItem(id) {
	$("span[value='" + id + "']").remove();
}

function searchExactCon() {
	var conditionItem = [];
	for (var i = 0; i < searchList.length; i++) {
		var filedName = searchList[i].fieldName;
		var type = searchList[i].type;
		var json = {};
		var val = $("#dict_" + filedName).val();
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
			isDict: false
		},
		success: function (r) {
			$(".select_field").html("").html(r.data);
			if (r.share) {
				$("#share").check("option", "checked", true);
			} else {
				$("#share").check("uncheck");
			}
			addGroupConditon(id, val);
		}
	});
}

//添加分组到查询条件
function addGroupConditon(id, val) {
	$("#search").find(".awsui-supertext-items").remove();
	//var html = "<span class='awsui-supertext-items' id='" + id + "' style='top:-1px;position:absolute;;left:25px;'>" + "<span style='cursor: pointer;' class='awsui-supertext-item current'>" + val + "</span>" + "<span class='forms-icon down close closecondition'></span></span>";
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
	/*$(".closecondition").on("click", function () {
		$(this).parent().fadeOut(function () {
			$(this).remove();
			refresh();
			$("#searcher").removeAttr('disabled');
			if (fieldList.length > 0) {
				$("#searchTitle").show();
				$("#searcher").attr("placeholder", 模糊检索);
			} else {
				$("#searcher").attr("placeholder", 没有可用的模糊搜索字段);
			}
		});
	});*/
	$(".name_del").on("click", function () {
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
	//点击案例编辑
	$("#custom_private").find(".condition_edit").on("click", function () {
		$(".select_fields").hide();
		var maxHeight = $("#searchDiv").height() - ($("#searchConditions").height()) - 95;
		$("#custom_private").css('max-height', maxHeight + "px");
		var id = $(this).attr('id');
		var val = $(this).attr('value');
		xmlTool.editCondition(id, val, false);
	});
}

//检测当前字段是否在过滤字段中
function isFileterFiled(f) {
	for (var i = 0; i < fieldList.length; i++) {
		var filed = fieldList[i].fieldName;
		if (filed == f) {
			return true;
		}
	}
	return false;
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
		$(".dict_xml_item").css('width', initItemWidth - 30);
		$(".dict_xml_item").parent().css('width', initItemWidth - 30);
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

// 查询
function searcher() {
	var data = {};
	var conditionItem = [];
	var isMobile = parent.$("#isMobile").val();
	initSearchDemo = false;
	//查询的时候判断是用查询方案还是自定义查询
	if ($(".select_fields").is(":hidden")) {
		if (itemSearchFlag) {
			itemSearchFlag = false;
			itemEditSearch($("#queryName").val());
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
					$.simpleAlert("[" + 值 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&;~`#<>$" + 等字符, "info", 2000);
					return;
				}
				json.field = v1;
				json.op = v2;
				json.value = v3;
				json.type = $("#compareValue" + i).attr("sqlType") || 'text';
				if (v1 != undefined) {
					conditionItem.push(json);
				}
			}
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
					$.simpleAlert("[" + 值 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&;~`#<>$" + 等字符, "info", 2000);
					return;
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
			if (isMobile == 'true') {
				$("#aws-sidebar-zone-searchDiv").hide();
				$.mask("close");
			}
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
				$.simpleAlert("[" + 值 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&;~`#<>$" + 等字符, "info", 2000);
				return;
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
	//var bindVal = awsui.encode(parent.AWSForm.getFormData());
	$("#searcher").val("");
	//初始化页数为1
	frmMain.pageIndex.value = 1;
	//高级查询时清空模糊检索的值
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
			bindValue: BASE64.encoder(bindVal),
			boId: frmMain.boId.value,
			processInstId: frmMain.processId.value,
			taskInstId: frmMain.taskId.value,
			containerId: frmMain.containerType.value,
			containerType: frmMain.containerId.value
		},
		success: function (r) {
			r = JSON.parse(r);
			var totalPage = r.totalPage;
			$(".noVariableContent").hide();
			$("#data").html(r.content);
			if (isMobile == 'true') {
				if (totalPage == 0) {
					$("#data").html("<tr><td style='border:0px;'><div style='background: #E8E7E7;width:100%;height:1px;'></div><div class=' ' style='position: static;margin-top: 40px;'><div class='mui-toast-message' style='background-color: #E8E7E7;'>" + 没有符合条件的记录 + "</div></div></tr></td>");
				} else {
					$("#data").html(r.content);
					selectEvent();
				}
			} else {
				if (totalPage == 0) {
					$(".noVariableContent").height($("#dataTable").height() - 10);
					$(".noVariableContent").show();
				} else {
					$("#data").html(r.content);
					$(".awsui-checkbox").check();
					$(".awsui-radio").check();
					$(".awsui-checkbox").on("ifClicked", function () {
						getValue(this.value, $(this).attr("id"), false, true);
					});
					$("#Pagination").show();
				}
				if (pager > 0) {
					$("#Pagination").pagination(totalPage, {// 分页
						pageLimit: pager,
						showItem: 6,
						ellipseCount: 1,
						showIfSinglePage: true,
						display:显示0到1条共2条,
						callback: function (pageNum, dom) {
							frmMain.pageIndex.value = pageNum;
							getPage(pageNum);
							return false;
						}
					});
				}
			}
			$("#searchDiv").hide();
			$.mask("close");
			if (isMobile == 'true') {
				$("#aws-sidebar-zone-searchDiv").hide();
				$.mask("close");
			}
		}
	});
}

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

// 保存方案
function saveCondition() {
	try {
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
			$.simpleAlert("[" + 查询方案名称 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, "info", 2000);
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
	} catch (e) {
		alert(e.message);
		alert(e.stack);
		throw(e);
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
			isDic: false
		},
		success: function (r) {
			try {
				if (r.result == "ok" && r.data.name != "") {
					$("#custom_private").append(r.data.name);
					$(".condition_del").on("click", function () {
						$(this).parent().fadeOut(function () {
							var id = $(this).parent().parent().attr("id");
							removeGroup(id);
							$(this).parent().parent().remove();
						});
					});
					initGroupS_h();
					$("#custom_private").find(".condition_edit").on("click", function () {
						$(".select_fields").hide();
						var maxHeight = $("#searchDiv").height() - ($("#searchConditions").height()) - 95;
						$("#custom_private").css('max-height', maxHeight + "px");
						var id = $(this).attr('id');
						var val = $(this).attr('value');
						xmlTool.editCondition(id, val, false);
					});
					$("#custom_private").find(".condition_name").off("click").on("click", function () {
						//更改长度
						itemSearchFlag = true;
						$("#search_right").width(185);
						initWidth();
						$(".uitype").css('width', initItemWidth);
						$(".address_searcher_init").parent().css('width', initItemWidth - 8);//地址簿处理
						$(".select_searcher_init").next().css('width', initItemWidth);//下拉框处理
						$("#searcher").val("");
						$("#search_left").find('input[type=text]').attr('disabled', 'disabled');
						$("#search_right").css('background-color', '#E1EEFD');//background-color: #E1EEFD;
						var id = $(this).parent().parent().attr("id"); //58091 参考录入 新添加的查询方案保存后， 选中了进行搜索不启作用
						var val = $(this).html();
						$(this).addClass("current");
						$("#search_right_content").show();
						$("#search_name_val").html(val + "&nbsp;&nbsp;");
						renderCondition(id, val);
						$("#queryName").val(val);
					});
				}
			} catch (e) {
				alert(e.message);
				alert(e.stack);
				throw(e);
			}
		}
	});
	//将当前的自定义方案框关闭
	if (!target) {
		closeConItem();
	}
}

function AutoSelect(form) {
	var v = $("#copy2grid").prop("checked");
	var ids = frmMain.ids.value;
	var oldIds = ids ? ids.split("|") : [];
	for (var i = 0; i < form.elements.length; i++) {
		if ($(form.elements[i]).hasClass("awsui-checkbox") && $(form.elements[i]).attr("id") != "copy2grid" && $(form.elements[i]).attr("id") != "share") {
			try {
				var checked = $(form.elements[i]).prop("checked");
				var v = $(form.elements[i]).val();
				var index = $.inArray(v, oldIds);
				if (checked) {
					if (index == -1) {
						oldIds.push(v);
					}
				} else {
					if (index > -1) {
						oldIds.splice(index, 1);
					}
				}
			} catch (e) {
				console.log(e);
			}
		}
	}
	$("#ids").val(oldIds.join("|"));
	return false;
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
			isDict: false
		}
	});
}

// 赋值
function getVal(value, lineNum) {
	if (value == 'on') {
		return;
	}
	var ids = $("#ids").val();
	if ((ids + "|").indexOf(value + "|") > -1) {
		$("#" + lineNum).check("option", "checked", false);
		removeItem(value);
		if (ids.endWith(value)) {
			ids = ids.replace(value, "");
		} else {
			ids = ids.replace(value + "|", "");
		}
	} else {
		if ($.trim(ids).length == 0) {
			ids = value;
		} else {
			ids = ids + "|" + value;
		}
		$("#" + lineNum).check("option", "checked", true);
		addItem(value);
	}
	$("#ids").val(ids);
}

// 分页
function getPage(pageNum, callback) {
	var bindVal = "";
	$("#copy2grid").check("uncheck");
	if (parent.AWSForm) {
		if (parent.AWSForm.getFormData()) {
			bindVal = awsui.encode(parent.AWSForm.getFormData());
		}
	}
	frmMain.pageIndex.value = pageNum;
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
			bindValue: BASE64.encoder(bindVal),
			boId: frmMain.boId.value,
			processInstId: frmMain.processId.value,
			taskInstId: frmMain.taskId.value,
			containerId: frmMain.containerType.value,
			containerType: frmMain.containerId.value,
			isFuzzySearch: frmMain.isFuzzySearch.value
		},
		success: function (r) {
			r = JSON.parse(r);
			var totalPage = r.totalPage;
			if (isMobile) {
				if (totalPage == 0) {
					$("#data").html("<tr><td style='border:0px;'><div style='background: #E8E7E7;width:100%;height:1px;'></div><div class=' ' style='position: static;margin-top: 40px;'><div class='mui-toast-message' style='background-color: #E8E7E7;'>" + 没有符合条件的记录 + "</div></div></tr></td>");
				} else {
					$("#data").append(r.content);
					selectEvent();
				}
			} else {
				$("#data").html(r.content);
				$(".awsui-checkbox").check();
				$(".awsui-radio").check();
				$(".awsui-checkbox").on("ifClicked", function () {
					getValue(this.value, $(this).attr("id"), false, true);
				});
				var ids = frmMain.ids.value;
				var arr = ids ? ids.split("|") : [];
				for (var i = 0, size_i = arr.length; i < size_i; i++) {
					var id = arr[i];
					$("#"+id).check("option","checked", true);
				}
			}
		}
	});
}

/**
 * 回填被选中的记录
 */
function renderCheck(form) {
	var ids = $("#ids").val();
	for (var i = 0; i < form.elements.length; i++) {
		if ($(form.elements[i]).hasClass("awsui-checkbox") && $(form.elements[i]).attr("id") != "copy2grid" && $(form.elements[i]).attr("id") != "share") {
			var temp = $(form.elements[i]);
			if ((ids + "|").indexOf(temp.val() + "|") > -1) {
				temp.check("option", "checked", true);
			}
		}
	}
}

/**
 * 为子表插入数据
 */
function insertData(callback) {
	var returnValue = "0";
	var ids = frmMain.ids.value;
	var arr = ids ? ids.split("|") : [];
	if (isMobile) {
		$("#data").find("input:checked").each(function () {
			var chooseVal = $(this).attr("value");
			if (ids.indexOf(chooseVal) == -1) {
				arr.push(chooseVal);
			}
		});
		$("#ids").val(arr.join("|"));
	} else {
		var chooseIds = $("#selected").find(".awsui-supertext-items");
		if (chooseIds.length > 0) {
			for (var i = 0; i < chooseIds.length; i++) {
				var chooseId = chooseIds[i];
				var chooseVal = $(chooseId).attr("value");
				if (ids.indexOf(chooseVal) == -1) {
					ids = ids + "|" + chooseVal;
				}
			}
			$("#ids").val(ids);
		}
	}
	if (frmMain.ids.value == '') {
		var chooseResult = {};
		chooseResult.res = "-1";
		return chooseResult;
	}
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		async: false,
		data: {
			sid: frmMain.sid.value,
			cmd: 'CLIENT_UI_XMLDICT_COPY2GRID_INSERTDATA',
			config: awsui.encode(uiConfig),
			appId: frmMain.appId.value,
			ids: frmMain.ids.value,
			condition: frmMain.condition.value,
			pageIndex: frmMain.pageIndex.value,
			bindValue: BASE64.encoder(frmMain.bindValue.value),
			boId: frmMain.boId.value,
			processInstId: frmMain.processId.value,
			taskInstId: frmMain.taskId.value,
			formItemDefId: frmMain.formItemDefId.value,
			containerId: frmMain.containerType.value,
			containerType: frmMain.containerId.value,
			isFuzzySearch: frmMain.isFuzzySearch.value,
			fieldTableBindId: fieldTableBindId
		},
		success: function (r) {
			returnValue = r;
			if (callback) {
				callback(returnValue);
			}
		}
	});
	return returnValue;
}

/**
 * 移动端全选
 */
function selectAll() {
	var inputs = $("#data input:checkbox:not(:checked)");
	if (inputs.length > 0) {
		inputs.check("option", "checked", true).trigger("change");
	} else {
		$("#data input[type=checkbox]:checked").check("option", "checked", false).trigger("change");
	}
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
	var value = ui.value;
	var html = "";
	var isMobile = parent.$("#isMobile").val();
	if (isMobile == 'true') {
		html = "<span class='required'><input type='text' class='mui-input-clear con_content_mobile_input' id='compareValue" + num + "' name='compareValue" + num + "' ></span>";
		/*
		html ="<span class='required'><input class='txt awsui-input mui-input-clear con_content_mobile_input' id='compareValue" + num + "' name='compareValue" + num + "'  autocomplete='off'></span>";
		html+="<div class='mobile_remove' onclick='deleteCon("+ num + ");'><div class='mobile_remove_text'>删除</div></div>";*/
	} else {
		html = "<span class='required'><input class='awsui-input' id='compareValue" + num + "' name='compareValue" + num + "' style='width:175px;' autocomplete='off'></span>";
	}
	if ($(".select_fields").is(":hidden")) {
		$(".edit_select_field").find("#comvaldiv_" + num).html("");
		$(".edit_select_field").find("#compareValue" + num).remove();
		$(".edit_select_field").find("#comvaldiv_" + num).html(html);
	} else {
		$(".select_field").find("#comvaldiv_" + num).html("");
		$(".select_field").find("#compareValue" + num).remove();
		$(".select_field").find("#comvaldiv_" + num).html(html);
	}
	/*for(var index in uiList){
		var name = uiList[index].fieldName;
		var uitype = uiList[index].type;
		var config = uiList[index].config;
		var title = uiList[index].title;
		if(value == name){
			clientUIInit.isUIComponentSettingUI(uitype,num,config,title);
			break;
		}
	}*/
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
	/*if(){
		if (type == "AWSUI.DateTime") {
			$("#compareValue" + num).datepicker({
				dateFmt: fmt ? fmt : "yyyy-MM-dd HH:mm:ss"
			});
			$("#compareValue" + num);
		} else if (type == "AWSUI.Date") {
			$("#compareValue" + num).datepicker({
				dateFmt: fmt ? fmt : "yyyy-MM-dd"
			});
			$("#compareValue" + num);
		} else if (type == "AWSUI.Time") {
			$("#compareValue" + num).datepicker({
				dateFmt: fmt ? fmt : "HH:mm:ss"
			});
			$("#compareValue" + num);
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
				//$("#compareValue" + num).css("width", "175px");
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
				//$("#compareValue" + num).css("width", "175px");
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

function createMobileCon(addIndex) {
	var sb = "";
	var expval_html = "";
	var compareType = "";
	expval_html += "<span class='required'><select class='awsui-selects' style='width:140px;'  onchange=\"renderUI(this,'" + (addIndex - 1) + "');return false;\" id='resourceSet" + (addIndex - 1) + "' name='resourceSet" + (addIndex - 1) + "' >";
	expval_html += "<option value='0' >" + 请选择 + "...</option>";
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
	sb += "<span class='required'><input type='text' class='mui-input-clear con_content_mobile_input' id='compareValue" + (addIndex - 1) + "' name='compareValue" + (addIndex - 1) + "' value='' placeholder='请输入内容'></span></div>";
	sb += "<div class='mobile_remove' ><div class='mobile_remove_text'><span onclick='deleteCon(" + (addIndex - 1) + ");'>删除</span></div></div>";
	sb += "</div>";
	return sb;
}

function createCon(addIndex) {
	var sb = "";
	sb += "<div name='num" + (addIndex - 1) + "' class='select_field_con'>";
	sb += "<span class='searchview_extended_prop_and'>" + 且 + "</span>";
	sb += "<div class='tddiv' id='expval_" + (addIndex - 1) + "'  >";
	sb += "<span class='required'><select class='awsui-selects' style='width:150px;'  onchange=\"renderUI(this,'" + (addIndex - 1) + "');return false;\" id='resourceSet" + (addIndex - 1) + "' name='resourceSet" + (addIndex - 1) + "' >";
	sb += "<option value='0' >" + 请选择 + "...</option>";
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
	sb += "<select class='awsui-selects' style='width:85px;' name='compareType" + (addIndex - 1) + "' id='compareType" + (addIndex - 1) + "'>";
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
	sb += "<div class='tddiv' id='comvaldiv_" + (addIndex - 1) + "'  ><span class='required'><input class='txt awsui-input'  style='width:175px;'id='compareValue" + (addIndex - 1) + "' name='compareValue" + (addIndex - 1) + "' value=''/></span></div>";
	sb += "<a id='span_" + (addIndex - 1) + "' class='select_field_con_del'  onclick='deleteCon(" + (addIndex - 1) + ");'><i class='awsui-iconfont'>&#58918;</i></a></div>";
	return sb;
}

function closeMenu() {
	$("#contextMenu1").menu("close");
}

function doSearcher(field, val) {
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
			bindValue: BASE64.encoder(bindVal),
			boId: frmMain.boId.value,
			processInstId: frmMain.processId.value,
			taskInstId: frmMain.taskId.value,
			containerId: frmMain.containerType.value,
			containerType: frmMain.containerId.value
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
				$("#Pagination").pagination(totalPage, {// 分页
					pageLimit: pager,
					showItem: 6,
					ellipseCount: 1,
					showIfSinglePage: true,
					display:显示0到1条共2条,
					callback: function (pageNum, dom) {
						getPage(pageNum);
						return false;
					}
				});
			}
			if (isMobile) {
				selectEvent();
			} else {
				$(".awsui-checkbox").check();
				$(".awsui-radio").check();
				$(".awsui-checkbox").on("ifClicked", function () {
					getValue(this.value, $(this).attr("id"), false, true);
				});
			}
		}
	});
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
			bindValue: BASE64.encoder(bindVal),
			boId: frmMain.boId.value,
			processInstId: frmMain.processId.value,
			taskInstId: frmMain.taskId.value,
			containerId: frmMain.containerType.value,
			containerType: frmMain.containerId.value,
			isFuzzySearch: frmMain.isFuzzySearch.value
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
					$(".noVariableContent").height($("#dataTable").height() - 10);
					$(".noVariableContent").show();
				}
			}
			if (parent.$("#isMobile").val() == 'true') {
				parent.$("#selectedCount").html(0);
				selectEvent();
			} else {
				if (pager > 0) {
					$("#Pagination").pagination(totalPage, {// 分页
						pageLimit: pager,
						showItem: 6,
						ellipseCount: 1,
						showIfSinglePage: true,
						display:显示0到1条共2条,
						callback: function (pageNum, dom) {
							getPage(pageNum);
							return false;
						}
					});
				}
				$(".awsui-radio").check();
				$(".awsui-checkbox").check();
			}
			$(".awsui-checkbox").on("ifClicked", function () {
				getValue(this.value, $(this).attr("id"), false, true);
			});
		}
	});
}

/**
 *初始化搜索框的位置 及条件区域
 */
function initSearch(isMobile) {
	if (isMobile) {
	} else {
		$("#searchTitle").css({
			top: 4,
			right: 8
		});
	}
}

function IEOrEdgeScroll($obj) {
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
		//查询时body会有滚动条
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
		//查询时body会有滚动条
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
}