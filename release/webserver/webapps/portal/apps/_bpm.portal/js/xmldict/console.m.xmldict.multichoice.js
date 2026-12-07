var addIndex = 2;
var dictEllipseCount = 1;
var dictShowItem = 6;
var myScroll;
var fieldArray = $.merge([], fieldList); // 出查询框的placeholder专用数组
var searcherPlaceholder = 模糊检索 + " : ";
var itemSearchFlag = false;
var initSearchDemo = false;
//计算宽度
var initItemWidth ="";
$(document).ready(function () {
	if ($("#dict_NoData").length > 0) {
		$("#searchContent").hide();
	}
	var isMobile = parent.$ ? parent.$("#isMobile").val() : false;
	options = {
		bottom: {
			target: "#bottom"
		},
		right: {
			target: "#center"
		}
	};

	if (isMobile != "true") {
		$(window).layout(options);
		//不分页的时候
		if(totalPage <= 0 || pager <= 0){
			$("#bottom").hide();
		}
		$(".awsui-checkbox").on("ifChanged", function () {
			getValue(this.value, $(this).attr("id"), $(this).prop("checked"));
		});
	} else {
		dictEllipseCount = 0;
		dictShowItem = 0;
		multiChoice();
		//selectEvent();
		//手机端加载侧滑
		$(".search_right").on("click", function(){
			$.openSidebar({
				url : "",
				closeText : "收起",
				width : "86%",
				isMode : true,
				//parent : parent,
				color : "#ffffff",
				duration : "slow",
				containerId : "searchDiv",
				complete : function() {
					$("#window-mask").css("height","100%");//避免键盘未收起就点开，造成遮罩一半
					$("#aws-sidebar-zone-searchDiv").find('.awsui-sidebar-top').hide();
					var conditionHeight = $("#searchTip").height() - $("#searchConditions").height();
					$(".condition_edit_mobile").trigger('click');
					$("#edit_cancel").trigger('click');
					$("#custom_private").height(conditionHeight - 50);
					$("#searchViews").height(conditionHeight);

					if($("#search_name_val").html() == "" ||$("#search_name_val").html().length ==0){
						$(".name_del").hide();
					}else {
						$(".name_del").show();
					}
				}
			});
			//将手机端的方案组编辑删除显示
			if(shared){
				$(".condition_group_mobile").find(".condition_edit_del").css("visibility","visible");
			}
			$("#title_right").css('margin-right','14px');

		});
		//共享是滑块
		var defaultOn = $("#shareState").switchButton({
			showtextflag : false,
			color : '#3383da',//开背景色
			secondaryColor : '#b6b6b6',//关背景色
			offColor : '#fff',//关字体颜色
			swwidth : 50,//宽度
			swheight : 20,//高度,
			change : function() {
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
	var ContentH = $(window).height() - $("#searchContent").height() - $("#headTable").height() - 60;
	if (isMobile == true || isMobile == "true") {
		if(fieldList.length  > 0){
			$(".search_right").show();
			if (!parent.DWMobile) {
				$("body").css({
					"padding-top": "47px"
				});
			}
		}
		$("#tableListItem").width("100%");
		initSearch(isMobile);
		$("#bottom").addClass("awsui-layout-bottom");
		$("#Pagination").css("marginLeft", 0);
	} else {
		$("#dataTable").css("height", ContentH + 20);
		IEOrEdgeScroll($("#contentTable"));
	}

	if (isMobile != "true") {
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
		// 下面的功能引起的歧义太多，改为上面的机制
		$("#searcher").on("keyup", function (e) {
			if (e.keyCode == 13) {
				serarchCon();
			}
			serarchCon();
		});
		//todo
		//点击案例编辑
		$(".condition_edit").on('click', function () {
			$(".select_fields").hide();
			var maxHeight = $("#searchDiv").height() - ($("#searchConditions").height()) - 95;
			$("#custom_private").css('max-height', maxHeight + "px");
			var id = $(this).attr('id');
			var val = $(this).attr('value');
			xmlTool.editCondition(id, val, true);
			condelSH();
		});
	}
	if (isMobile == "true") {
		$("#searcher").on("keyup", function (e) {
			if (e.keyCode == 13) {
				serarchCon();
			}
			serarchCon();
		});
	}
	$(document).mouseup(function (e) {
		var container = $("#searchDiv,.icon-down-arrow2,#window-mask,.awsui-dialog");//#searchDiv,$.mask("close");
		if (!container.is(e.target) && container.has(e.target).length === 0) {
			//$("#searchDiv").hide();
		}
	});
	$("#addContions").click(function () {// 添加查询条件
		addCondionItem(true);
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
		var isMobile = parent.$ ? parent.$("#isMobile").val() : false;
		if(isMobile == 'true'){
			$("#aws-sidebar-zone-searchDiv").hide();
			$.mask("close");
		}
	});
	$("#custom_private").find(".condition_name").on("click", function () {
		itemSearchFlag = true;
		$("#search_right").width(185);
		$("#search_right").css('right','-200px');
		initWidth();
		initIsFilter();
		$(".uitype").css('width',initItemWidth);
		$(".address_searcher_init").parent().css('width',initItemWidth-8);
		$(".select_searcher_init").next().css('width',initItemWidth);//下拉框处理
		$("#searcher").val("");
		//有搜索模式的时候，禁用其他搜索方式
		$("#search_left").find('input[type=text]').attr('disabled', 'disabled');
		$("#search_right").css('background-color','#E1EEFD');
		var id = $(this).parent().attr("id");
		var val = $(this).html();
		$(this).addClass("current");
		$("#search_right_content").show();
		$("#search_name_val").html(val +"&nbsp;&nbsp;");
		renderCondition(id, val);
		$("#queryName").val(val);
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
		var beforValue = uiConfig.boItemName ? parent.$("#" + uiConfig.boItemName).val() : null;
		getFormValue();
		if (uiConfig.boItemName) {
			parent.triggerChangeByBoItemName(uiConfig.boItemName, beforValue);
		}
		parent.$("#popbox_" + uiConfig.boItemName).popbox("close");
	});
	$("#searchTitle").on("click", function () {
		if (runModel == "simulated") {
			$.simpleAlert(模拟使用下不支持高级查询请在运行环境下使用);
			return false;
		}
		searchExactCon();
	});
	if (fieldList.length == 0 && searchList.length == 0){
		$("#search_right").hide();
	}
	if (fieldList.length == 0) {//没有模糊搜索的时候不出现模糊搜索的提示
		$("#searcher").hide();
		//$("#search_right").hide();
		$("#searchTitle").hide();
		$("#searcher").attr("placeholder", 没有可用的模糊搜索字段);
	} else {
		if(uiJsonArr){
			$("#searchTitle").hide();
		}else {
			$("#searcherTr").show();
		}
	}
	$("#dataTable").on("scroll", function () {
		$("#headContent").scrollLeft($(this).scrollLeft());
	});
	// $("#contentTable").on("mousewheel", function (e) { // 阻止事件冒泡无效，手动写了一个
	// 	if ($(this).scrollTop() == 0 && e.deltaY > 0) {
	// 		return false;
	// 	} else if ($(this).scrollTop() >= ($(this).find("#wrapper").height() - $(this).height()) && e.deltaY < 0) {
	// 		return false;
	// 	}
	// });
	var isMobile = parent.$ ? parent.$("#isMobile").val() : false;
	if (isMobile == true || isMobile == "true") {
		// $("#selectCondition").height($("#center").height() - 54);
		$("#contentTable").height(parent.window.innerHeight - 132);
		// myScroll = new IScroll("#contentTable", {});

		//处理placeHolder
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
		isClearGridValue();
	} else {
		//只有模糊搜索的时候处理样式
		if(uiJsonArr.length == 0 && fieldList.length > 0){
			var search_left_width =  $("#searchContent").width() - $("#search_right").width();
			$("#searcher").width(search_left_width - 38);
			$("#searcher").parent().width(search_left_width - 38);
			$("#search_left").width($("#searchContent").width());
		}
		var h = $("#center").height() - $("#headContent").height() -$("#searchContent").height();
		if (totalPage <= 0 || pager <= 0){
			var browserHeight = 14;
			if(navigator.userAgent.indexOf("Chrome") > -1){
				browserHeight = 8;
			}
			h= h + $("#bottom").innerHeight() - browserHeight;
		}
		//$("#contentTable").height(h-10);
		if(fieldList.length > 0 || uiJsonArr.length > 0){
			$("#contentTable").height(h - 8);
		}else {
			$("#contentTable").height(h);
		}
		$("#selectCondition").height($("#tableListItem").height() - 13);
	}
	var screenHeight = window.screen.height;
	if (screenHeight == 768) {
		$("#conditions").css("maxHeight", 168);
		$("#searchDiv").height(233);
		$(".select_field").css("maxHeight", 35);
	}
	showValueInit();
	if (isMobile == true || isMobile == "true") {
		var winWidth = $(window).width();
		$("#center").width(winWidth);
		$("#tableListItem").width("100%");
		var headerH = parent.$("#userHeader").height();
		if(fieldList.length >0){
			$("#contentTable").height(parent.window.innerHeight - headerH - 47);
		}else {
			$("#contentTable").height(parent.window.innerHeight - headerH);
		}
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
			if ($("#contentTable").height() + parseInt(new Number($("#contentTable").scrollTop()).toFixed()) == $("#wrapper").height()) {
				getPage(Number.parseInt(frmMain.pageIndex.value) + 1, null);
				if ($("#contentTable").height() < $("#wrapper").height()) {
					if(fieldList.length >0){
						$("#contentTable").height(parent.window.innerHeight - headerH -searchContentHeight - 47);
					}else {
						$("#contentTable").height(parent.window.innerHeight - headerH - searchContentHeight);
					}
				}
			}
		});
		if ($("#data tr").length == 0) {
			$("#contentTable").css('height','unset');
			$(".noVariableContent").show();
			//清空按钮不展示
			//parent.$("#clearGridValue").hide();
		}
	} else {
		IEOrEdgeScroll($("#dataTable"));
	}

	initGroupS_h();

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
});

function  isClearGridValue(selectedCount){
	selectedCount = selectedCount == null ? 0 : selectedCount;
	if(selectedCount == 0){
		var cols = frmMain.targetFields.value.split("|");
		var isHide = true;
		for (var i = 0, size_i = cols.length; i < size_i; i++) {
			var col = cols[i];
			if(parent.$("#"+col).val() != ""){
				isHide = false;
				break;
			}
		}
		if(isHide){
			parent.$("#clearGridValue").hide();
		}
	}else{
		parent.$("#clearGridValue").css("top","0").show();
	}
}
function multiChoice() {
	$("input[name='multiChoice']").off("ifChanged").on("ifChanged", function (e) {
		getValue(this.value, $(this).attr("id"), true,false);
		selectEvent();
	});
}
function initGroupS_h() {
	var isMobile = parent.$ ? parent.$("#isMobile").val() : false;
	if(isMobile != 'true'){
		if(shared){
			//鼠标滑到查询方案上时展示相应查询方案的编辑和删除
			$(".condition_group").mouseover(function(){
				$(this).find(".condition_edit_del").css("visibility","visible");
			});
			$(".condition_group").mouseout(function(){
				$(this).find(".condition_edit_del").css("visibility","hidden");
			});
		} else {
			$(".condition_group.share_item").mouseover(function () {
				$(this).find(".condition_edit_del").css("visibility", "visible");
			});
			$(".condition_group.share_item").mouseout(function () {
				$(this).find(".condition_edit_del").css("visibility", "hidden");
			});
		}
	}else {
		if(!shared){
			$(".condition_group_mobile").find(".condition_edit_del").css("visibility","hidden");
			$(".condition_group_mobile.share_item").find(".condition_edit_del").css("visibility", "visible");
		}
	}
}
//计算有模糊搜索的宽度
function initIsFilter() {
	if(uiJsonArr.length == 0 && fieldList.length > 0){
		var search_left_width =  $("#searchContent").width() - $("#search_right").width();
		$("#search_left").width($("#searchContent").width() -8);
		$("#searcher").width(search_left_width - 38);
		$("#searcher").attr("placeholder", searcherPlaceholder);
	}
}
//计算有精确搜索的宽度
function  initWidth() {
	var hasFilter = false;
	var hasSearch = false;
	if(fieldList.length > 0){
		hasFilter = true
	}
	if(searchList.length > 0){
		hasSearch = true
	}
	// 计算搜索框的宽度
	var searchItemWidth = $("#searchContent").width() - $("#search_right").width() - 38;
	var initItemCount = $("#search_left").find('.uitype').length;
	if(initItemCount != 0){
		if(hasFilter){
			initItemWidth = searchItemWidth/(initItemCount);
		}else {
			initItemWidth = searchItemWidth/(initItemCount-1);
		}
		$(".uitype").width(initItemWidth);
		$(".dict_xml_item").css('width',initItemWidth - 30);
		$(".dict_xml_item").parent().css('width',initItemWidth - 30);
	}else {
		$(".uitype").width(initItemWidth);
	}
}
function showValueInit() {
	var isMobile = parent.$ ? parent.$("#isMobile").val() : false;
	// 此处针对customField进行处理，待留
	var customField = $("input[name=customField]").val();
	var vals = $("input[name=customVal]").val();
	if (customField != null && customField != "" && vals != "") {
		var customVals = vals.split(uiConfig.separator);
		for (var i = 0; i < customVals.length; i++) {
			var value = customVals[i].replace("<", "&lt;").replace(">", "&gt;");
			$("#selectCondition").append("<option value=\"" + customVals[i] + "\">" + value + "</option>");
		}
		return;
	}
	// 此处针对customField进行处理，待留 END
	var targs = $("input[name=targetFields]").val().split("|");
	var xVals = [];
	var len;
	if (frmMain.isGrid.value == "true") {
		var boDefName = frmMain.boDefName.value;
		var rowIndx = parseInt(frmMain.rowIndx.value);
		var record = parent.$("#" + boDefName).awsGrid("getRowData", rowIndx);
		for (var i = 0; i < targs.length; i++) {
			var val = record[targs[i]].split(uiConfig.separator);
			if (val == "") {
				return;
			}
			/* 如果每组值的个数不对应不回显 */
			if (len == null) {
				len = val.length;
			}
			if (len != val.length) {
				return;
			}
			/* 如果每组值的个数不对应不回显 end */
			if (xVals.length > 0) {
				for (var j = 0; j < val.length; j++) {
					xVals[j] += uiConfig.separator + val[j];
				}
			} else {
				for (var j = 0; j < val.length; j++) {
					xVals.push(val[j]);
				}
			}
		}
	} else {
		for (var i = 0; i < targs.length; i++) {
			var val = parent.$("#" + targs[i]).val() || "";
			val = val.toString().split(uiConfig.separator);
		}
		for (var i = 0; i < targs.length; i++) {
			var val = parent.$("#" + targs[i]).val() || "";
			if (val == "") {
				return;
			}
			val = val.toString().split(uiConfig.separator);
			/* 如果每组值的个数不对应不回显 */
			if (len == null) {
				len = val.length;
			}
			if (len != val.length) {
				return;
			}
			/* 如果每组值的个数不对应不回显 end */
			if (xVals.length > 0) {
				for (var j = 0; j < val.length; j++) {
					xVals[j] += uiConfig.separator + val[j];
				}
			} else {
				for (var j = 0; j < val.length; j++) {
					xVals.push(val[j]);
				}
			}
		}
	}
	for (var j = 0; j < xVals.length; j++) {
		var value = xVals[j].replace("<", "&lt;").replace(">", "&gt;");
		var checkd = $("input[value='" + xVals[j] + "']");
		value = hiddenColShowValue(value);
		var span = $("<span class='awsui-supertext-items'><span class='awsui-supertext-item' boid='" + checkd.attr("boid") + "'>" + value + "</span><span class='forms-icon down close'></span></span>");
		span.attr("value", xVals[j]);
		if($("#selectCondition span[value='" + $.escapeSelector(value)  + "']").length == 0){
            $("#selectCondition").append(span);
        }
		checkd.check("option", "checked", true)
	}
	removeSpan();
}
function searchExactCon() {
	var conditionItem = [];
	for (var i = 0; i < searchList.length; i++) {
		var filedName = searchList[i].fieldName;
		var type = searchList[i].type;
		var json = {};
		var val = "";
		if(extictTag){
			val = parent.window.$("#searchContent").find("#dict_" + filedName).val();
		}else{
			val = $("#dict_"+filedName).val();
		}
		if(val =="-999999" || val == ""){
			continue;
		}
		json.field = filedName;
		json.op = '=';
		json.value = val;
		json.type = type;
		conditionItem.push(json);
	}
	refresh(conditionItem,false);
}
function serarchCon() {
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
	refresh(conditionItem,true);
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
			var isMobile = parent.$ ? parent.$("#isMobile").val() : false;
			if (isMobile == true || isMobile == "true") {
				setTimeout(function () {
					$(".awsui-supertext-items").each(function () {
						var parent = $(this).parent();
						if (parent.attr("id") == "search") {
							$(this).css("top", 2);
						}
					});
				}, 100);
			}
			addGroupConditon(id, val);
		}
	});
}

function selectAll() {
}

//检测当前字段是否在过滤字段中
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

// 清空数据
function clearGridValue(targetFields, isMultiple) {
	$("input[name='multiChoice']").check("option", "checked", false);
	$("#selectCondition .awsui-supertext-items").remove();//wangshibao 2019/03/30 猜测删除 bug50415
	if (isMultiple) {
		var fields = targetFields.split("|");
		var isGrid = frmMain.isGrid.value;
		for (var m = 0; m < fields.length; m++) {
			parent.$('#' + fields[m]).val('');
			try{
				if(parent.$('#' + fields[m]).parent().attr('class').indexOf("awsui-address") > -1){
					parent.$("#" + fields[m]).val("");
					parent.$("#" + fields[m]).parent().find('.awsui-item').remove();
					parent.$("#" + fields[m]).parent().find(".awsui-address-del").hide();
					try {
						parent.$("#" + fields[m]).trigger("blur.case" + fields[m]);
					} catch (e) {
					}
				}
			}catch (e) {

			}
			try {
				//列表的多选
				if(parent.$('#' +  fields[m]).length == 0 ){
					if(isGrid == "true" || isGrid == true){
						parent.$("input[name=" +  fields[m] + "][id*=Grid_]").check("option", "checked", false);
					}else {
						parent.$("input[name=" +  fields[m] + "][id*="+  fields[m]+"_]").check("option", "checked", false);
					}
				}
			}catch (e) {

			}
			try {
				//列表的多选
				if(parent.$("input[name=" +  fields[m] + "_mobileopen][id*="+  fields[m]+"_mobileopen]") != 0){
					parent.$("input[name='" + fields[m] + "_mobileopen']").val('');
				}
			}catch (e) {

			}
		}
	} else {
		parent.$('#' + targetFields).val('').trigger("change").trigger("blur");
	}
}

// 添加分组到查询条件
function addGroupConditon(id, val) {
	$("#search").find(".awsui-supertext-items").remove();
	var html = "<div class='condition_group' id='" + id + "'>";
	html+="<div class='condition_name'>+ val +</div>";
	html+="<div class='condition_edit_del'>";
	html+="<div class='condition_edit' id='" +id+ "' val='" +val+ "'><i class='awsui-iconfont' style='cursor: pointer;'>&#58934;</i></div>";
	html+="<div class='condition_del'><i class='awsui-iconfont'>&#58918;</i></div>";
	html+="</div></div>";
	//var html = "<span class='awsui-supertext-items' id='" + id + "' style='top:-1px;position:absolute;;left:25px;'>" + "<span style='cursor: pointer;' class='awsui-supertext-item current'>" + val + "</span>" + "<span class='forms-icon down close closecondition'></span></span>";
	$("#search").append(html);
	searcher();
	$("#searchDiv").hide();
	$("#searcher").val("");
	$("#searcher").attr('disabled', 'disabled');
	$("#searchTitle").hide();
	$("#searcher").removeAttr("placeholder");
	item_del();
	//点击案例编辑
	$(".condition_edit").on('click',function () {
		$(".select_fields").hide();
		var maxHeight = $("#searchDiv").height() - ($("#searchConditions").height()) - 95;
		$("#custom_private").css('max-height',maxHeight+"px");
		var id = $(this).attr('id');
		var val = $(this).attr('value');
		xmlTool.editCondition(id,val,true);
	});
}
//查询方案点击删除
function item_del() {
	$(".name_del").on("click", function () {
		$("#search_right").width(25);
		initWidth();
		initIsFilter();
		$("#search_right").css('right','-45px');
		$(".uitype").css('width',initItemWidth);
		$(".address_searcher_init").parent().css('width',initItemWidth-8);
		$(".select_searcher_init").next().css('width',initItemWidth);//下拉框处理
		$("#search_right").css('background-color','unset');//background-color: #E1EEFD;
		$("#search_right_content").hide();
		frmMain.condition.value = '[]';
		refresh();
		$("#search_left").find('input[type=text]').removeAttr('disabled');
		$("#searcher").removeAttr('disabled');
		if (fieldList.length > 0) {
			if(uiJsonArr.length > 0){
				$("#searchTitle").hide();
			}else {
				$("#searcherTr").show();
			}
			$("#searcher").attr("placeholder", searcherPlaceholder);
		} else {
			$("#searcher").attr("placeholder", 没有可用的模糊搜索字段);
		}
	});
}
function itemEditSearch(val) {
	$("#search_name_val").on("click",function () {
		$("#search_right_icon").trigger('click');
	});
	//更改长度
	$("#search_right").width(185);
	$("#search_right").css('right','-200px');
	initWidth();
	initIsFilter();
	$(".uitype").css('width',initItemWidth);
	$(".address_searcher_init").parent().css('width',initItemWidth-8);
	$(".select_searcher_init").next().css('width',initItemWidth);//下拉框处理
	$("#searcher").val("");
	//有搜索模式的时候，禁用其他搜索方式
	$("#search_left").find('input[type=text]').attr('disabled', 'disabled');
	$("#search_right").css('background-color','#E1EEFD');
	$("#search_right_content").show();
	$("#search_name_val").html(val +"&nbsp;&nbsp;");
	$("#queryName").val(val);
}
function itemOnSearch(num,searcherName) {
	$("#search_name_val").on("click",function () {
		$("#search_right_icon").trigger('click');
	});
	//更改长度
	$("#search_right").width(185);
	$("#search_right").css('right','-200px');
	initWidth();
	initIsFilter();
	$(".uitype").css('width',initItemWidth);
	$(".address_searcher_init").parent().css('width',initItemWidth-8);
	$(".select_searcher_init").next().css('width',initItemWidth);//下拉框处理
	$("#searcher").val("");
	//有搜索模式的时候，禁用其他搜索方式
	if(num == 0){
		$("#search_left").find('input[type=text]').removeAttr('disabled');
	}else {
		$("#search_left").find('input[type=text]').attr('disabled', 'disabled');
	}
	$("#search_right").css('background-color','#E1EEFD');
	$("#search_right_content").show();
	$("#search_name_val").html("按"+searcherName+"搜索");
	item_del();
}
// 查询
function searcher() {
	var data = {};
	var conditionItem = [];
	var isMobile = parent.$ ? parent.$("#isMobile").val() : false;
	//查询的时候判断是用查询方案还是自定义查询
	if($(".select_fields").is(":hidden")) {
		if(itemSearchFlag){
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
		}else {
			var num = $(".editCurrent").find(".edit_select_field").find("div[name^='num']").size();
			var search_name = $(".editCurrent").find("#queryName").val();
			if(isMobile == 'true'){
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
			if(num > 0){
				itemEditSearch(search_name);
			}
		}

	}else {
		var num = $(".select_field").find("div[name^='num']").size();
		if(num <= 0){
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
			searcherName += $("#select2-resourceSet"+i+"-container").html();
		}
		itemOnSearch(num,searcherName);
	}
	frmMain.condition.value = awsui.encode(conditionItem);
	frmMain.isFuzzySearch.value = 'false';
	var bindVal = "";
	if (parent.AWSForm) {
		if (parent.AWSForm.getFormData()) {
			bindVal = awsui.encode(parent.AWSForm.getFormData());
		}
	}
	// var bindVal = awsui.encode(parent.AWSForm.getFormData());
	$("#searcher").val("");
	// 高级查询时清空模糊检索的值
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
			$(".noVariableContent").hide();
			$("#data").html(r.content);

			if (totalPage == 0) {
				if (parent.$("#isMobile").val() == 'true') {
					$("#data").html("<tr><td style='border:0px;'><div style='background: #E8E7E7;width:100%;height:1px;'></div><div class=' ' style='position: static;margin-top: 40px;'><div class='mui-toast-message' style='background-color: #E8E7E7;'>" + 没有符合条件的记录 + "</div></div></tr></td>");
				}
				else{
					$(".noVariableContent").height($("#contentTable").height() -10);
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
			var isMobile = parent.$ ? parent.$("#isMobile").val() : false;
			if (isMobile != 'true') {
				$(".awsui-checkbox").check();
			}
			$("#searchDiv").hide();
			$.mask("close");
			renderCheck();
			if (isMobile == 'true') {
				$("input[name='multiChoice']").check();
				multiChoice();
			} else {
				$(".awsui-checkbox").on("ifChanged", function () {
					getValue(this.value, $(this).attr("id"), $(this).prop("checked"));
				});
			}
		},
		complete: function () {
			$.simpleAlert("close");
		}
	});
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
		if($(".select_field").find("div[name^='num']").length <= 0){
			$.simpleAlert("添加[" + 查询条件 + "]", "info");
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
		queryName += $("#select2-resourceSet"+i+"-container").html();
	}
	// 拼接方案名称
	$("#queryName").val(queryName);
	var queryName = "按"+$("#queryName").val()+"搜索";
	if (queryName == "") {
		$.simpleAlert("[" + 查询方案名称 + "]" + 不允许为空, "info");
		return false;
	}
	if (checkSymbols(queryName)) {
		$.simpleAlert("[" + 查询方案名称 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, "info", 2000);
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
					if(id = 'undefined'){
						id = $(this).parent().parent().parent().attr("id");
					}
					removeGroup(id);
					$(this).parent().parent().parent().remove();
				});
				initGroupS_h();
				$(".condition_edit").on("click", function () {
					$(".select_fields").hide();
					var maxHeight = $("#searchDiv").height() - ($("#searchConditions").height()) - 95;
					$("#custom_private").css('max-height',maxHeight+"px");
					var id = $(this).attr('id');
					var val = $(this).attr('value');
					xmlTool.editCondition(id,val,true);
					condelSH();
				});
				$("#custom_private").find(".condition_name").off("click").on("click", function () {
					//更改长度
					itemSearchFlag = true;
					$("#search_right").width(185);
					initWidth();
					$(".uitype").css('width',initItemWidth);
					$(".address_searcher_init").parent().css('width',initItemWidth-8);//地址簿处理
					$(".select_searcher_init").next().css('width',initItemWidth);//下拉框处理
					$("#searcher").val("");
					$("#search_left").find('input[type=text]').attr('disabled', 'disabled');
					$("#search_right").css('background-color','#E1EEFD');//background-color: #E1EEFD;
					var id = $(this).parent().parent().attr("id");
					var val = $(this).html();
					$(this).addClass("current");
					$("#search_right_content").show();
					$("#search_name_val").html(val +"&nbsp;&nbsp;");
					renderCondition(id, val);
					$("#queryName").val(val);
				});
			}
			// $.simpleAlert(r.msg, r.result, 2000, {
			// model : true
			// });
		}
	});
	//将当前的自定义方案框关闭
	if(!target){
		closeConItem();
	}
}

function AutoSelect(form) {
	var v = $("#multiChoice").prop("checked");
	for (var i = 0; i < form.elements.length; i++) {
		if ($(form.elements[i]).hasClass("awsui-checkbox") && $(form.elements[i]).attr("id") != "multiChoice" && $(form.elements[i]).attr("id") != "share") {
			try {
				var val = $(form.elements[i]).prop("checked");
			} catch (e) {
				console.log(e);
			}
		}
	}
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
	if (boItemConfig) {
		//特殊处理UI
		if (boItemConfig.columnType == "DATE") {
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
		}
		return value;
	}
	return backValue;
}

function hiddenColShowValue(valueInit){
	if(parent.$("#isMobile").val() != "true"){
		//不显示隐藏的
		if(uiConfig.multiple && !$.isEmptyObject(hiddenIndex)){
			var valArr = valueInit.split(uiConfig.separator);
			var newValueInitArr = [];
			for (var i = 0, size_i = valArr.length; i < size_i; i++) {
				if(!hiddenIndex[i]){
					newValueInitArr.push(valArr[i])
				}
			}
			valueInit = newValueInitArr.join(uiConfig.separator);
		}
	}
	return valueInit;
}

function getMultipleVal() {
	return 123;
}


// 赋值
function getValue(value, lineNum, selected, clickTr, event) {
	if (event && $(event.target).is("a")) { // 点击html详细信息
		return;
	}
	if (lineNum == "multiChoice") {
		return;
	}
	if (selected == true) {
		if ($("#selectCondition span[value='" + $.escapeSelector(value)  + "']").length == 0) {
			var valueInit = value.replace(/</g, "&lt;").replace(/>/g, "&gt;");
			valueInit = valueInit.replace('@@@@'," "); //替换@@@@
			//不显示隐藏的
			valueInit = hiddenColShowValue(valueInit);
			var span = $("<span class='awsui-supertext-items'><span class='awsui-supertext-item' boId='" + $("#" + lineNum).attr("boId") + "'>" + valueInit + "</span><span class='forms-icon down close'></span></span>");
			span.attr("value", value);
			$("#selectCondition").append(span);
			removeSpan();
		}
	} else {
		$("#selectCondition span[value='" +  $.escapeSelector(value) + "']").remove();
	}
	if (clickTr) {// 点击的是tr
		if ($("#" + lineNum).prop("checked")) {
			$("#" + lineNum).check("option", "checked", false);
			return false;
		} else {
			$("#" + lineNum).check("option", "checked", true);
			return false;
		}
	}
}

// 删除选中节点
function removeSpan() {
	$("#selectCondition .close").off("click").on("click", function () {
		var value = $(this).parent().attr("value");
		$(".awsui-checkbox[value='" + value + "']").check("option", "checked", false);
		$(this).parent().remove();
	});
}

/**
 * 在主表单单上直接为字段赋值 在子表单中则可以调用返回的json
 */
function getFormVal(customField, customVal) {
	// customField="B|A";
	// customVal="BBBB|AAAA";
	var isMobile = parent.$ ? parent.$("#isMobile").val() : false;
	isMobile = (isMobile == true || isMobile == "true");
	var selectFieldsInfo = frmMain.selectFields.value.split("|"); // 获取字段得配置信息
	var json = {};
	var isGridFilter = false;
	var inGridIndex =0;
	var gridId = "";
	var targetFields = frmMain.targetFields.value;
	var separated = uiConfig.separator ? uiConfig.separator : " ";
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
	var DWIDs = "|";
	if (frmMain.DWIDs) {
		DWIDs = frmMain.DWIDs.value;
	}
	/*if (customField) {
		targetFields = customField;
	}*/
	var fields = targetFields.split("|");
	var dwIds = DWIDs.split("|");

	var newValue = "";
	var beforeValue = "{";
	var selectlist ="";
	if(isMobile){
		selectlist = $("#data").find("input[type=checkbox]:checked");
	}else {
		selectlist = $("#selectCondition .awsui-supertext-item");
	}

	var isGrid = frmMain.isGrid.value;
	for (var m = 0; m < fields.length; m++) {
		var fieldVal = parent.$("#" + fields[m]).val() || "";
		$(frmMain).find("input[name='multiChoice']:checked").each(function () {
			if (fieldVal.indexOf($(this).val()) < 0) {
				fieldVal += "@@@@" + $(this).val();
			}
		});
		beforeValue += '"' + fields[m] + '":"' + fieldVal + '",';
		if(isGrid.length > 0){
			if (!isGrid) {
				var dwId = dwIds[m];
				var backF = parent.$("#" + fields[m]);
				if (backF.length == 0) {
					if (dwId != null && dwId != "") {
						backF = parent.$("#" + fields[m] + dwId);
					}
				}
				backF.val("");
			}
		}
	}
	if (beforeValue.length > 1) {
		beforeValue = beforeValue.substring(0, beforeValue.length - 1) + "}";
	}
	var comboVal = {};
	var copyFileParams = null;
	//附件的校验
	for (var y = 0; y < selectlist.length; y++) {
		var optValue = "";
		if(isMobile){
			optValue = selectlist[y].value;
		}else {
			optValue = $(selectlist[y]).text();
		}
		newValue = optValue.split(separated);
		for (var i = 0; i < newValue.length; i++) {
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
						boId: $(selectlist[y]).attr("boid"),
						fieldName: finfo[1],
						targetFieldName: fields[i],
						repositoryName: "!form-ui-file-",
						isReadOnly: isReadOnly
					};
					copyFileParams.push(p);
				}
			}
		}
	}
	//附件的校验和copy
	if (null != copyFileParams && parent.dictBackfillFile) {
		$.simpleAlert("正在复制文件", "loading");
		var r = parent.dictBackfillFile({
			toBoDefName: $("input[name=boDefName]").val(),
			source: {
				fileParams: copyFileParams
			},
			beforeValue: beforeValue
		}, isGrid, frmMain.rowIndx.value);
		$.simpleAlert("close");
		if (r != null) {
			$.simpleAlert(r.msg, "info", 2000);
			return false;
		}
	}
	//回填
	for (var y = 0; y < selectlist.length; y++) {
		var optValue = "";
		if(isMobile){
			optValue = selectlist[y].value;
		}else {
			optValue = $(selectlist[y]).parent().attr("value");
		}
		newValue = optValue.split(separated);
		for (var i = 0; i < newValue.length; i++) {
			var newFormatValue = setFormatUiVal({
				targetField: fields[i],
				value: newValue[i],
				isGrid: isGrid
			});
			if (!isGrid) {
				var backF ="";
				if(isGridFilter){
					backF = parent.window.$(".gridfilter").find("#" + fields[i]+gridId);
				}else if(extictTag) { //字典套用字典的情况
					//下拉框模式和弹出模式
					if(uiConfig.openType == "none"){ //对话框模式
						if(field == dictOtherName ){
							backF = $("#id-awsui-win-frm-2013-frm"+uiConfig.parentBoItemName,parent.document).contents().find("#searchContent").find("#" + fields[i]+"_tict_other_name");
						}else {
							backF = $("#id-awsui-win-frm-2013-frm"+uiConfig.parentBoItemName,parent.document).contents().find("#searchContent").find("#dict_" + fields[i]);
						}
					}else {
						if(field == dictOtherName ){
							backF = $("#popbox_"+uiConfig.parentBoItemName+"_grid_frm",parent.document).contents().find("#searchContent").find("#" + fields[i]+"_tict_other_name");
						}else {
							backF = $("#popbox_"+uiConfig.parentBoItemName+"_grid_frm",parent.document).contents().find("#searchContent").find("#dict_" + fields[i]);
						}
					}
				}else {
					if(!parent.$("#" + fields[i]).parent().hasClass("aws-grid-cell")){
						backF = parent.$("#" + fields[i]);
					}else {
						backF = parent.$("#" + fields[i] + "_0");
					}
				}

				var dwId = dwIds[i];
				if (backF.length == 0) {
					if (dwId != null && dwId != "") {
						backF = parent.$("#" + fields[i] + dwId);
					}
				}
				if(y==0){
					 backF.val("");
				}
				var fieldValue = backF.val();
				if (fieldValue == '') {
					try{
						if(isGridFilter){
							newFormatValue = newValue[i];
							backF.val(fieldValue + newFormatValue).trigger("change");
						}else{
							if(backF.attr('type') == 'hidden' && backF.attr("componentid") == "AWSUI.Address"){ //只读地址簿
								try{
									if(y != 0){
										backF.val(backF.val() +" " +newFormatValue).trigger("change");
										backF.parent().html(backF.prop('outerHTML')+backF.val());
									}else{
										backF.val(newFormatValue).trigger("change");
										backF.parent().html(backF.prop('outerHTML')+newFormatValue);
									}

								}catch (e) {

								}
							}else {
								if(backF.attr("componentid") == "AWSUI.Currency" || backF.attr("componentid") == "AWSUI.Number"){ //处理数值类型的，当默认是零的时候，将零去掉
									if(fieldValue == '0'){
										fieldValue = "";
										backF.val(newFormatValue);
										backF.trigger("change");
										backF.trigger("blur"); //58076 网格字典 货币多选回填
									}else {
										backF.val(fieldValue + separated + newFormatValue);
										backF.trigger("change");
										backF.trigger("blur"); //58076 网格字典 货币多选回填
									}
								}

								//树形数据字典
								else if(backF.hasClass("dict") && backF.attr("componentid") == "AWSUI.TreeDictionary"){
									if (fieldValue == '') {
										parent.$("#" + fields[i] + "VAL").val(newFormatValue);
										backF.val(newFormatValue);
									} else {
										parent.$("#" + fields[i] + "VAL").val(fieldValue + separated + newFormatValue);
										backF.val(fieldValue + separated + newFormatValue);
									}
									parent.UIInit.treeDictionaryHelper.refreshNode(fields[i]);
								}
								if (backF.attr("type") == "select2" || backF.attr('componentid') == "AWSUI.ComboBox") {
									if(backF.attr('type') == 'hidden' && backF.attr('componentid') == "AWSUI.ComboBox"){
										//根据key请求val
										try {
											var config=parent.$("#CONFIG_"+frmMain.boDefName.value+fields[i]).val();
											config = JSON.parse(config);
											var type = config.dataType;
											if(type == "sampleText"){
												var  dataSource  = config.data.split("|");
												var v = newFormatValue;
												var k = "";
												var val ="";
												for (var j in dataSource) {
													var item = dataSource[j];
													if (item.indexOf(":") > -1) {
														k = item.split(":")[0];
														val = item.split(":")[1];
													} else {
														k = val = item;
													}
													if(k == v) {
														newFormatValue =val;
														if(y != 0){
															parent.$("#"+fields[i]+"_Readonly").append(separated+newFormatValue );
															parent.$("#"+fields[i]).val(parent.$("#"+fields[i]).val());
														}else{
															parent.$("#"+fields[i]+"_Readonly").append(newFormatValue );
															parent.$("#"+fields[i]).val(k);
														}
														break;
													}
												}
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
														var  dataSource  = r;
														var v = newFormatValue;
														for (var j in dataSource) {
															var item = dataSource[j];
															var id = item.id || item.value;
															var text = item.text || item.label;
															if (id == v) {
																newFormatValue =text;
																if(y != 0){
																	parent.$("#"+fields[i]+"_Readonly").append(separated+newFormatValue );
																	parent.$("#"+fields[i]).val(parent.$("#"+fields[i]).val());
																}else{
																	parent.$("#"+fields[i]+"_Readonly").append(newFormatValue );
																	parent.$("#"+fields[i]).val(id);
																}
																break;
															}
														}
													}
												});
											}

										}catch (e) {

										}

									}else {
										if (comboVal[fields[i]]) {
											comboVal[fields[i]] = comboVal[fields[i]] + "," + newValue[i];
										} else {
											comboVal[fields[i]] = newValue[i];
										}
										// comboVal += newValue[i] + ",";
									}
								}else if(backF.attr('componentid') == "AWSUI.RadioGroups"){
									if(backF.next().hasClass("mile-scroll")){ //里程碑的展示方式
										var array = [];
										var len = backF.next().find(".mile-item").length;
										for(var m = 0 ;m < len ;m++){
											var mileItem = $(backF.next().find(".mile-item")[m]);
											array.push(mileItem.attr('value'));
										}
										for(var k in array){
											if(newFormatValue == array[k]){
												backF.val(newFormatValue)
												backF.trigger("change");
												break;
											}
										}
									}else {
										$("input[name='" + fields[i] + "'][value='" + newValue[i].replace(/ /g, "\\ ") + "']").check("option", "checked", true);
										var ck = $("#" + fields[i] + "_0");
										if (ck.length == 1 && (ck.hasClass("awsui-checkbox") || ck.attr('type') == 'checkbox')) {
											var sep = ck.attr("separator");
											var arr = newValue[i].split(sep);
											$.each(arr, function (k, v) {
												if(v){
													$("input[name=" + fields[i] + "][value=" + v + "]").check("option", "checked", true);
												}
											});
										}
									}
								}else {
									if(!parent.$("#" + fields[i]).parent().hasClass("aws-grid-cell")){
										backF.val(fieldValue + newFormatValue).trigger("change");
									}
								}
							}

						}
					}catch (e) {

					}

				} else {

					//树形数据字典
					if(backF.attr("componentid") == "AWSUI.TreeDictionary"){
						if (fieldValue.indexOf(separated) == 0 && fieldValue.length > 1) {
							fieldValue = fieldValue.substring(1, fieldValue.length);
						}
						parent.$("#" + fields[i] + "VAL").val(fieldValue + separated + newFormatValue);
						backF.val(fieldValue + separated + newFormatValue);
						if(!isMobile){
							parent.UIInit.treeDictionaryHelper.refreshNode(fields[i]);
						}
					}
					//地址簿
					if(backF.parent().attr("class") == "awsui-address"){
						var addr_delimiter = backF.parent().attr("delimiter");
						backF.val(fieldValue + addr_delimiter + newFormatValue).trigger("change");
					}else{
						if(backF.attr('type') == 'hidden' && backF.attr("componentid") == "AWSUI.Address"){ //只读地址簿
							try{
								if(y != 0){
									backF.val(backF.val() +separated+newFormatValue).trigger("change");
									backF.parent().html(backF.prop('outerHTML')+backF.val());
								}else{
									backF.val(newFormatValue).trigger("change");
									backF.parent().html(backF.prop('outerHTML')+newFormatValue);
								}

							}catch (e) {

							}
						}else {
							if(backF.attr("componentid") == "AWSUI.Currency" || backF.attr("componentid") == "AWSUI.Number"){ //处理数值类型的，当默认是零的时候，将零去掉
								if(fieldValue == '0'){
									fieldValue = "";
									backF.val(newFormatValue);
									backF.trigger("change");
									backF.trigger("blur"); //58076 网格字典 货币多选回填
								}else {
									backF.val(fieldValue + separated + newFormatValue);
									backF.trigger("change");
									backF.trigger("blur"); //58076 网格字典 货币多选回填
								}
							}else {
								if(!parent.$("#" + fields[i]).parent().hasClass("aws-grid-cell")){
									try{
										if(isMobile){
											if (backF.attr("separator") || separated) {
												var separatorTmp = backF.attr("separator") ? backF.attr("separator") : separated;
												backF.val(fieldValue + separatorTmp + newFormatValue).trigger("change");
												backF.trigger("change");
											}
										}else {
											backF.val(fieldValue + separated + newFormatValue).trigger("change");
											backF.trigger("change");
										}
									}catch (e) {

									}
								}
							}
						}
					}
				}
				if (backF.attr("type") == "select2" || backF.attr('componentid') == "AWSUI.ComboBox") {
					if(backF.attr('type') == 'hidden' && backF.attr('componentid') == "AWSUI.ComboBox"){
						//根据key请求val
						try {
							var config=parent.$("#CONFIG_"+frmMain.boDefName.value+fields[i]).val();
							config = JSON.parse(config);
							var type = config.dataType;
							if(type == "sampleText"){
								var  dataSource  = config.data.split("|");
								var v = newFormatValue;
								var k = "";
								var val ="";
								for (var j in dataSource) {
									var item = dataSource[j];
									if (item.indexOf(":") > -1) {
										k = item.split(":")[0];
										val = item.split(":")[1];
									} else {
										k = val = item;
									}
									if(k == v) {
										newFormatValue =val;
										if(y != 0){
											parent.$("#"+fields[i]+"_Readonly").append(separated+newFormatValue );
											parent.$("#"+fields[i]).val(parent.$("#"+fields[i]).val());
										}else{
											parent.$("#"+fields[i]+"_Readonly").append(newFormatValue );
											parent.$("#"+fields[i]).val(k);
										}
										break;
									}
								}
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
										var  dataSource  = r;
										var v = newFormatValue;
										for (var j in dataSource) {
											var item = dataSource[j];
											var id = item.id || item.value;
											var text = item.text || item.label;
											if (id == v) {
												newFormatValue =text;
												if(y != 0){
													parent.$("#"+fields[i]+"_Readonly").append(separated+newFormatValue );
													parent.$("#"+fields[i]).val(parent.$("#"+fields[i]).val());
												}else{
													parent.$("#"+fields[i]+"_Readonly").append(newFormatValue );
													parent.$("#"+fields[i]).val(id);
												}
												break;
											}
										}
									}
								});
							}

						}catch (e) {

						}

					}else {
						if (comboVal[fields[i]]) {
							comboVal[fields[i]] = comboVal[fields[i]] + "," + newValue[i];
						} else {
							comboVal[fields[i]] = newValue[i];
						}
					}
				} else if (backF.parent().hasClass("awsui-select-span")) {
					backF.customSelect(newValue[i]);
				} else if (backF.hasClass("awsui-combobox")) {
					if (comboVal[fields[i]]) {
						comboVal[fields[i]] = comboVal[fields[i]] + "," + newValue[i];
					} else {
						comboVal[fields[i]] = newValue[i];
					}
				} else if (parent.$("#" + fields[i] + "_mobileopen").length > 0) {
					if (comboVal[fields[i]]) {
						comboVal[fields[i]] = comboVal[fields[i]] + "," + newValue[i];
					} else {
						comboVal[fields[i]] = newValue[i];
					}
				} else if (backF.length == 0 || backF.hasClass("awsui-checkbox") || backF.attr('type') == 'checkbox') { // 单选、复选
					if(isGridFilter){
						//backF = parent.window.$(".gridfilter").find("#" + fields[i]+gridId);
						parent.window.$(".gridfilter").find("input[name='" + fields[i] +gridId+ "'][value='" + newValue[i].replace(/ /g, "\\ ") + "']").check("option", "checked", true);
						var ck = parent.window.$(".gridfilter").find("#" + fields[i] +gridId+ "_0");
						if (ck.length == 1 && (ck.hasClass("awsui-checkbox") || ck.attr('type') == 'checkbox')) {
							var sep = ck.attr("separator");
							var arr = newValue[i].split(sep);
							$.each(arr, function (k, v) {
								if(v){
									parent.window.$(".gridfilter").find("input[name='" + fields[i] +gridId+ "'][value='" + v + "']").check("option", "checked", true);
								}
							});
						}
					}else {
						parent.$("input[name='" + fields[i] + "'][value='" + newValue[i].replace(/ /g, "\\ ") + "']").check("option", "checked", true);
						var ck = parent.$("#" + fields[i] + "_0");
						if (ck.length == 1 && (ck.hasClass("awsui-checkbox") || ck.attr('type') == 'checkbox')) {
							var sep = ck.attr("separator");
							var arr = newValue[i].split(sep);
							$.each(arr, function (k, v) {
								if(v){
									if(isGrid == "true" || isGrid == true){
										parent.$("input[name='" + fields[i] + "'][id*=Grid_][value='" + v + "']").check("option", "checked", true);
									}else {
										parent.$("input[name='" + fields[i] + "'][id*='"+ fields[i]+"_'][value='" + v + "']").check("option", "checked", true);
									}

								}
							});
						}
					}
				} else if (backF.hasClass("js-switch")) {
					var tempVal = backF.prop("checked");
					if (backF.attr("stype") == "int" && "01".indexOf(newValue[i]) >= 0) {
						if ((tempVal && newValue[i] == "0") || (!tempVal && newValue[i] == "1")) {
							backF.click();
						}
					} else if (backF.attr("stype") == "boolean" && "truefalse".indexOf(newValue[i]) >= 0) {
						if (tempVal + "" != value[i]) {
							backF.click();
						}
					} else if (backF.attr("stype") == "custom") {
						var customval = backF.attr("customval");
						if (customval && customval.indexOf(newValue[i]) >= 0) {
							var temp = customval.split("|");
							if (temp.length == 2) {
								var v;
								if (tempVal == true) {
									v = temp[0];
								} else {
									v = temp[1];
								}
								if (v != newValue[i]) {
									backF.click();
								}
							}
						}
					}
				} else if (!isNaN(parseFloat(newFormatValue)) && (backF.parent().find('.dynamic-slider-control-text').length > 0 || backF.parent().find('#slider-' + backF.attr("id") + '-value').length > 0)) {//滑竿
					var field = backF.attr('id');
					backF.val(parseFloat(newFormatValue)).trigger("change");
					if (parent.executeDynamicRule) {
						parent.executeDynamicRule(field, parseFloat(newFormatValue));
					}
					if (parent.$("#isMobile").val() == "true") {
						parent.$("#slider-" + field + "-value-html").html(parseFloat(newFormatValue));
						backF.blur();
					}
				} else if (backF.hasClass("edui-default")) {
					parent.UE.getEditor(fields[i]).setContent(newValue[i]);
				}
			}
			if (json[fields[i]] == undefined) {
				json[fields[i]] = newFormatValue + separated;
			} else {
				json[fields[i]] = json[fields[i]] + newFormatValue + separated;
			}
		}
	}
	for (var m = 0; m < fields.length; m++) {
		var backF = "";
		var boItemName = fields[m];
		if(isGridFilter){
			backF = parent.window.$(".gridfilter").find("#" + fields[m]+gridId);
		}else {
			backF = parent.$("#" + fields[m]);
		}
		var dwId = dwIds[m];
		if (backF.length == 0) {
			if (dwId != null && dwId != "") {
				backF = parent.$("#" + fields[m] + dwId);
			}
		}
		var tmpcomboVal = comboVal[boItemName];
		if (!tmpcomboVal) {
			tmpcomboVal = "";
		} else if (tmpcomboVal.endWith(",")) {
			tmpcomboVal = tmpcomboVal.substring(0, tmpcomboVal.length - 1);
		}
		if (backF.attr("type") == "select2" || backF.attr('componentid') == "AWSUI.ComboBox") {
			if(backF.attr('type') != 'hidden' && backF.attr('componentid') != "AWSUI.ComboBox"){
				var comboSep = uiConfig.separator ? uiConfig.separator : " ";
				if (comboSep != ",") {
					tmpcomboVal = tmpcomboVal.replace(/,/g, comboSep);
				}
				backF.val(tmpcomboVal.split(comboSep)).trigger("change");
			}
		} else if (backF.hasClass("awsui-combobox")) {
			backF.setComboboxVal(tmpcomboVal);
		} else if (parent.$("#" + fields[m] + "_mobileopen").length > 0) {
			//实现回填手机 列表
			if (parent.mobileRadioOrCheckboxUI) {
				var ismultichose = parent.$("#" + fields[m] + "_mobileopen").attr("ismultichose");
				if(ismultichose == "false" || ismultichose == false){
					try {
						var tempV  = newValue[m];
						var config=parent.$("#CONFIG_"+frmMain.boDefName.value+fields[m]).val();
						config = JSON.parse(config);
						var type = config.dataType;
						if(type == "sampleText"){
							var  dataSource  = config.data;
							var v = tempV;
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
									tempV =val;
									parent.$("#" + fields[m] + "_mobileopen").val(tempV);
									break;
								}
							}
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
									boItemName: fields[m],
									config: secAndEnc(config),
									bindValue: ""
								},
								success: function (r) {
									var  dataSource  = r;
									var v = tempV;
									for (var j in dataSource) {
										var item = dataSource[j];
										var id = item.id || item.value;
										var text = item.text || item.label;
										if (id == v) {
											tempV =text;
											parent.$("#" + fields[m] + "_mobileopen").val(tempV);
											break;
										}
									}
								}
							});
						}

					}catch (e) {

					}
				}
				else{
					var separatorTemp = parent.$("#" + fields[m] + "_mobileopen").attr("separator");
					var brforval = parent.$("#" + fields[m]).val();
					var tempArr = "";
					if(brforval == ""){
						tempArr =newValue[m].split(separatorTemp);
					}else {
						tempArr =brforval.split(separatorTemp);
					}
					try {
						var config=parent.$("#CONFIG_"+frmMain.boDefName.value+fields[m]).val();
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
							parent.$("#" + fields[m] + "_mobileopen").val(mobileShow.join(separatorTemp));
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
									boItemName: fields[m],
									config: secAndEnc(config),
									bindValue: ""
								},
								success: function (r) {
									var  dataSource  = r;
									for(var key in tempArr){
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
									parent.$("#" + fields[m] + "_mobileopen").val(mobileShow.join(separatorTemp));
								}
							});
						}

					}catch (e) {

					}
				}
			}
		}
		try {
			var realValue = parent.ui(fields[m]);
			if (realValue != undefined && realValue != null) {
				if (realValue.endWith(separated)) {
					realValue = realValue.substring(0, realValue.length - 1);
					backF.focus();
					backF.val(realValue);
					backF.blur();
				}
			}
			if (backF.attr("displayrule") == "true") {
				parent.UIInit.getDisplayRuleValue(parent.$("#appId").val(), backF.attr("boName"), fields[m], realValue, separated);
			}
		} catch (e) {
		}
	}
	json.separated = separated;
	// if (!isGrid) {
	// //触发onchange事件
	// for (var m = 0; m < fields.length; m++) {
	// var pobj = parent.$("#" + fields
	// [m]);
	// var inp = pobj.get(0);
	// if (inp.onchange && beforeValue[fields[m]] != pobj.val()) {
	// if (inp.fireEvent) {
	// inp.fireEvent("onchange");
	// } else {
	// var evt = document.createEvent('HTMLEvents');
	// evt.initEvent('change', true, true);
	// inp.dispatchEvent(evt);
	// }
	// }
	// }
	// }
	return awsui.encode(json);
}

// 分页
function getPage(pageNum) {
	var isMobile = parent.$ ? parent.$("#isMobile").val() : false;
	if(isMobile == 'true'){
	showValueInit();
	}
	var bindVal = "";
	$("#multiChoice").check("uncheck");
	if (parent.AWSForm) {
		if (parent.AWSForm.getFormData()) {
			bindVal = awsui.encode(parent.AWSForm.getFormData());
		}
	}
	// var bindVal = awsui.encode(parent.AWSForm.getFormData());
	frmMain.pageIndex.value = pageNum;
	if(isMobile != 'true' || !isMobile){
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
			//$("#data").html(r.content);
			var isMobile = parent.$ ? parent.$("#isMobile").val() : false;
			if(isMobile == 'true'){
				if (totalPage == 0) {
					if (isMobile == 'true') {
						$("#data").html("<tr><td style='border:0px;'><div style='background: #E8E7E7;width:100%;height:1px;'></div><div class=' ' style='position: static;margin-top: 40px;'><div class='mui-toast-message' style='background-color: #E8E7E7;'>" + 没有符合条件的记录 + "</div></div></tr></td>");
					}
				}else {
					$("#data").append(r.content);
					//selectEvent();
				}
			}else {
				$("#data").html(r.content);
				renderCheck();
			}
			if (isMobile == 'true') {
				$("input[name='multiChoice']").check();
				multiChoice();
			} else {
				$(".awsui-checkbox").on("ifChanged", function () {
					getValue(this.value, $(this).attr("id"), $(this).prop("checked"));
				});
			}
		},
		complete: function () {
			$.simpleAlert("close");
		}
	});
}

// 检查checkbox 勾选已勾选的
function renderCheck() {
	var selectlist = $("#selectCondition .awsui-supertext-items");
	var isMobile = parent.$ ? parent.$("#isMobile").val() : false;
	for (var y = 0; y < selectlist.length; y++) {
		var myopt = selectlist[y];
		if (isMobile == 'true') {
			$("input[value='" + $(myopt).attr("value") + "']").attr("checked", "checked");
		} else {
			$(".awsui-checkbox[value='" + $(myopt).attr("value") + "']").check("option", "checked", true);
		}
	}
	$(".awsui-checkbox").check();
}

/**
 * 删除 条件
 */
function deleteCon(num) {
	if($(".select_fields").is(":hidden")){
		$(".edit_select_field").find("div[name='num" + num + "']").remove();
	}else{
		$(".select_field").find("div[name='num" + num + "']").remove();
	}
}
function secAndEnc(config){
	return BASE64.encoder(awsui.encode(config));
}
// 添加条件
function addCondionItem(isCreate) {
	var isMobile = parent.$ ? parent.$("#isMobile").val() : false;
	var html = "";
	if(isCreate){
		addIndex =  $(".select_field").find("div[name^='num']").size() + 1;
		if(isMobile == "true"){
			html = createMobileCon(addIndex);
		}else {
			html = createCon(addIndex);
		}

		$(".select_field").append(html);
		addIndex++;
		if(isMobile == "true"){
			var opt = {
				width : 145
			};
			$(".select_field").find("#resourceSet"+(addIndex - 2)).select2(opt);
			$(".select_field").find("#compareType"+(addIndex - 2)).select2(opt);
		}else {
			$(".select_field").find("select").select2();
			$(".select_field").find("select").on("select2:open",function(e){
				$(".select2-container--default .select2-results > .select2-results__options").addClass("dict_select_item");
			});
		}
	}else {
		var editAddIndex = $(".edit_select_field").find("div[name^='num']").length + 1;
		if(isMobile == "true"){
			html = createMobileCon(editAddIndex);
		}else {
			html = createCon(editAddIndex);
		}
		/*var html = createCon(editAddIndex);*/
		$(".edit_select_field").append(html);
		if(isMobile == "true"){
			var opt = {
				width : 145
			};
			$(".edit_select_field").find("select").select2(opt);
		}else {
			$(".edit_select_field").find("select").select2();
			$(".select_field").find("select").on("select2:open",function(e){
				$(".select2-container--default .select2-results > .select2-results__options").addClass("dict_select_item");
			});
		}
	}

}

// 渲染UI
function renderUI(ui, num) {
	// 每次删除dom对象重新初始化UI组件
	var isMobile = parent.$ ? parent.$("#isMobile").val() : false;
	var html = "";
	if(isMobile == 'true'){
		html ="<span class='required'><input type='text' class='mui-input-clear con_content_mobile_input' id='compareValue" + num + "' name='compareValue" + num + "'></span>";
		//html+="<div class='mobile_remove' onclick='deleteCon("+ num + ");'><div class='mobile_remove_text'>删除</div></div>";
	}else {
		html = "<span class='required'><input class='txt awsui-input' id='compareValue" + num + "' name='compareValue" + num + "' style='width:175px;'></span>";
	}
	if($(".select_fields").is(":hidden")){
		$(".edit_select_field").find("#comvaldiv_" + num).html("");
		$(".edit_select_field").find("#compareValue" + num).remove();
		$(".edit_select_field").find("#comvaldiv_" + num).html(html);
	}else {
		$(".select_field").find("#comvaldiv_" + num).html("");
		$(".select_field").find("#compareValue" + num).remove();
		$(".select_field").find("#comvaldiv_" + num).html(html);
	}
	var value = ui.value;
	var type = "";
	var boItemName = "";
	var dateFmt = "";
	var selectFields = frmMain.selectFields.value;
	if (selectFields != "") {
		var fieldsAndTitle = selectFields.split("|");
		for (var i = 0; i < fieldsAndTitle.length; i++) {
			var f = fieldsAndTitle[i].split(",");
			if (f[1] == value) {
				type = f[2];
				boItemName = f[3];
				dateFmt = f[4];
			}
		}
	}
	$("#compareValue" + num).val("");
	/*if(isMobile != 'true'){
		if (type == "AWSUI.DateTime") {
			$("#compareValue" + num).datepicker({
				dateFmt: dateFmt ? dateFmt : "yyyy-MM-dd HH:mm:ss"
			});
			$("#compareValue" + num).attr("sqlType", "date");
		} else if (type == "AWSUI.Date") {
			$("#compareValue" + num).datepicker({
				dateFmt: "yyyy-MM-dd"
			});
			$("#compareValue" + num).attr("sqlType", "date");
		} else if (type == "AWSUI.Time") {
			$("#compareValue" + num).datepicker({
				dateFmt: dateFmt ? dateFmt : "HH:mm:ss"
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
function createMobileCon(addIndex) {
	var sb = "";
	var expval_html="";
	var compareType="";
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

    sb+="<div name='num" + (addIndex - 1) + "' class='select_field_con_mobile'>";
    //sb +="<div class='mobile_condition_left'>"
	sb += "<div class='searchview_extended_prop_and mobile_and'>" + 且 + "</div>";
	sb +="<div class='mobile_select_con'>";
	sb +="<table width=\"100%\">";
	sb +="<tr>";
	sb +="<td>";
	sb +="<div class='mobile_select' id='expval_" + (addIndex - 1) + "'>"+expval_html+"</div>";
	sb +="</td>";
	sb +="<td>";
	sb +="<div id='comdiv_" + (addIndex - 1) + "'>"+compareType+"</div>";
	sb +="</td>";
	sb +="</tr>";
	sb +="</table>";
	sb +="</div>";
	sb +="<div class='mui-input-row con_content_mobile con_content_mobile_val' id='comvaldiv_" + (addIndex - 1) + "'>";
	sb +="<span class='required'><input type='text' class='mui-input-clear con_content_mobile_input' id='compareValue" + (addIndex - 1) + "' name='compareValue" + (addIndex - 1) + "' value='' placeholder='请输入内容'></span></div>";

	//remove
	sb +="<div class='mobile_remove'><div class='mobile_remove_text'><span onclick='deleteCon(" + (addIndex - 1) + ");'>删除</span></div></div>";
	sb +="</div>";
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
	sb += "<select class='awsui-selects' style='width:85px;' name='compareType" + (addIndex - 1) + "' id='compareType" + (addIndex - 1) + "' '>";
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
			var isMobile = parent.$ ? parent.$("#isMobile").val() : false;
			if (totalPage == 0) {
				if (isMobile == 'true') {
					$("#data").html("<tr><td style='border:0px;'><div style='background: #E8E7E7;width:100%;height:1px;'></div><div class=' ' style='position: static;margin-top: 40px;'><div class='mui-toast-message' style='background-color: #E8E7E7;'>" + 没有符合条件的记录 + "</div></div></tr></td>");
				}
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
			} else {
			}
			if (isMobile == true || isMobile == "true"){
				$("input[name='multiChoice']").check();
				multiChoice();
			}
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
			top: 4,
			right: 8
		});
	}
}

/**
 * 移动端勾选事件
 */
function selectEvent() {
	var selectedCount = $("input[name='multiChoice']:checked").length;
	if (selectedCount < 0) {
		selectedCount = 0;
	}
	parent.$("#selectedCount").html(selectedCount);
	isClearGridValue(selectedCount);
}
function refresh(conditions,tag) {
	if (conditions) {
		conditions = awsui.encode(conditions);
		frmMain.condition.value = conditions;
		if(tag){
			frmMain.isFuzzySearch.value = "true";
		}else {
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
			var isMobile = parent.$ ? parent.$("#isMobile").val() : false;
			r = JSON.parse(r);
			var totalPage = r.totalPage;
			$("#data").html(r.content);
			$(".noVariableContent").hide();
			if (totalPage == 0) {
				if (isMobile == 'true') {
					$("#data").html("<tr><td style='border:0px;'><div style='background: #E8E7E7;width:100%;height:1px;'></div><div class=' ' style='position: static;margin-top: 40px;'><div class='mui-toast-message' style='background-color: #E8E7E7;'>" + 没有符合条件的记录 + "</div></div></tr></td>");
				}else{
					$(".noVariableContent").height($("#contentTable").height() -10);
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
			if (isMobile != 'true') {
				$(".awsui-checkbox").check();
				renderCheck();
				$(".awsui-checkbox").on("ifChanged", function () {
					getValue(this.value, $(this).attr("id"), $(this).prop("checked"));
				});
			} else {
				$("input[name='multiChoice']").check();
				multiChoice();
			}
		},
		complete: function () {
			$.simpleAlert("close");
		}
	})
}

function IEOrEdgeScroll($obj) {
	//return; //废弃此方法，200512  ，1年后删除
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

