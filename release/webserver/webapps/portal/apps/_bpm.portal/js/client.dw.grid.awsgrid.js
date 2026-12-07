document.write("<script type='text/javascript' src='../apps/_bpm.portal/js/client.dw.api.before.js'></script>");
function refreshGridData() {
	var fn = function() {
		$.simpleAlert(数据已刷新, "info", 2000);
	}
	if (!isSingleRecord) {
		refreshQueryBtn();
		$grid.awsGrid("refreshDataAndView", null, fn);
	} else {
		var pageNow = $("#pageNow").val();
		gotoRecordPage(pageNow == null || pageNow == "" ? 1 : pageNow, null, null, fn);
	}
}

function refreshQueryBtn() {
	var btns = $("button[name=DW_toobar_searcher]");
	var params = {
		cmd : "CLIENT_DW_QUERYBTDATA_JSON",
		sid : sessionId,
		dwViewId : dwViewId,
		appId : $("#appId").val(),
		processGroupId : processGroupId,
		condition : condition
	}
	if (btns.length > 0) {
		var p = {
			type : "POST",
			url : "./jd",
			data : params,
			dataType : "json",
			alert : false,
			success : function(r) {
				if (r.result == "ok") {
					btns.each(function(i) {
						$(this).find("span").text("(" + r.data.ls[i] + ")");
					});
				}
			}
		}
		awsui.ajax.request(p);
	}
}

// 不允许删除时显示复选框
function getGridSelectedDel() {
	var list = "";
	var selectedItems = getGridSelectedRowDatas();
	var rowindexs = getGridSelectedRowIndxs();
	var ps = $grid.awsGrid("option").dataModel.rPP;
	if (selectedItems.length) {
		for (var i = 0; i < selectedItems.length; i++) {
			var selectedItem = selectedItems[i];
			if (selectedItem !== null && getGridFieldValue(selectedItem, "AWS_DW_SELECTED_ID")) {
				var styleInfo = getGridFieldValue(selectedItem, "AWS_DW_FIXED_COLUMN_STYLE");
				var no = rowindexs[i] % ps + 1;
				list += " " + selectedItem.AWS_DW_SELECTED_ID + "|" + styleInfo.isCanDelete + "|" + no + "|" + styleInfo.dMsg + "|" + selectedItem._ID;
			} // end if
		}
	}// end if
	return list;
}
function getScrollBarWidth(id) {
	  var noScroll, scroll, oDiv = document.createElement("DIV");  
	  oDiv.style.cssText = "position:absolute; top:-1000px; width:100px; height:100px; overflow:hidden;";  
	  noScroll = document.body.appendChild(oDiv).clientWidth;  
	  oDiv.style.overflowY = "scroll";  
	  scroll = oDiv.clientWidth;  
	  document.body.removeChild(oDiv);  
	  return noScroll-scroll;  
}
var scrollBarWidth = 0;
// 初始化报表页面
function initReportPage(){
	var table = $("#table_3 td").length > 0 ? $("#table_3"): $("#table_4");
	table.find("tr").find(".subSum:first,.sum:first").each(function(i,td){
		if($(td).html() == ""){
			$(td).attr("name","");
			$(td).html($(td).hasClass("subSum")?"小计":"总计");
		}
	});
	scrollBarWidth = getScrollBarWidth("div_4");
	if($("#table_3 td").length == 0){ // 如果是空table，重置宽度
		$("#table_1").width(1);
		$("#div_1").parent().width(0);
		$("#table_3").width(1);
		$("#div_3").width(1);
		$("#table_4").css("border-left","1px solid #DEDEDE")
	} else {
		if($("#div_1").width() > $("#table_1").width()){
			var lw = $("#table_1").outerWidth();
			$("#div_1").width(lw);
			$("#div_1").parent().width(lw);
			$("#div_3").width(lw);
		}
	}
	if($("#div_2").outerWidth()-$("#table_2").width() > scrollBarWidth){
		$("#div_2").outerWidth($("#table_2").width());
		$("#div_4").width($("#table_4").outerWidth() + scrollBarWidth);
	}
	
	if($("#table_2").height() > $("#table_1").height()){
		$("#table_1").height($("#table_2").height());
	} else {
		$("#table_2").height($("#table_1").height());
	}
	if(!isPrint){
		if($.browser.isFirefox || $.browser.isIE){
			$("#div_2").height($("#table_2").outerHeight()); // 防止火狐浏览器下被滚动条撑高
		}
	}
	if($("#table_4").height() == 0){ // 如果没有数据部分，确保标题可以滚动
		var h = $("#div_2").height() + scrollBarWidth;
		$("#div_1").height(h);
		$("#div_2").height(h).css("overflow-x","auto");
		$("#div_4").css("overflow","hidden");
	}
	if($(".sum").length == 0){ // 如果没有合计， 补表格下边框
		$(".item_table td").css("border-bottom","1px solid #DEDEDE");
		$("#div_3").height($("#div_4").height() - scrollBarWidth + 1);
	}
	
	// 左右表格横向对齐，防止因为字体大小不一致引起的高度不一致
	for(k in reportData){
		var trs = $("tr [rowId="+k+"]");
		if(trs.length == 1){
			break;
		}
		var lh = $(trs[0]).height();
		var rh = $(trs[1]).height();
		if(lh > rh){
			$(trs[1]).height($(trs[0]).height());
			$(trs[0]).height($(trs[0]).height());
		} else if(rh > lh){
			$(trs[0]).height($(trs[1]).height());
			$(trs[1]).height($(trs[1]).height());
		}
	}
	
	// 列锁
	$("#div_4").on("scroll",function(){
		$('#div_3').scrollTop($(this).scrollTop()); 
		$('#div_2').scrollLeft($(this).scrollLeft()); 
	});
	
	// 钻取
	$.each(columnAction,function(key,obj){
		var tds =  $("td[name='"+key +"']");
		tds.each(function(i, td){
			var value = $(td).html();
			var title = columnAction[key].title?columnAction[key].title:"";
			var span = $("<span title='"+title+"'>" + value +"</span>");
			span.off("click").on("click",function(){
				action(obj,$(this).parent().parent());
			});
			$(td).html(span);
		});
	});
	//导出按钮的显示隐藏
	initExportNoButton();
}
// 重置高度
function resizeDwGrid() {
	scrollBarWidth = getScrollBarWidth("div_4");
	try {
		var bnds = $("button[name=DW_toobar_searcher]");
		if (bnds.length > 0) {
			$("#dw_stb_div").append(bnds);
			// 计算高度
			var toolbarDiv = $("div.aws-grid-toolbar.ui-grid-toolbar");
			if ($("#select_workflow:visible").length > 0 || toolbarDiv.find("> button").length > 0) {
				toolbarDiv.css({
					height : "58px",
					overflow : "visible",
					"background-color" : "#FFF"
				});
			} else {
				toolbarDiv.css({
					height : "28px",
					overflow : "visible"
				});
				$("#dw_stb_div").width(toolbarDiv.width() - toolbarDiv.find("img").length*24);//作用防止遮挡右侧按钮
			}
		}
		var searchHeight = $("#searchertoolbar").outerHeight();
		var backUrlDivHeight = $("#backUrlDiv").length > 0 ? $("#backUrlDiv").outerHeight() : 0;
		var tabHeight = $("#awsui-tabs").height();
		var headHeight = $('#simple-head').height();
		var printDivHeight = $("#DWprintDiv:visible").length > 0 ? $("#DWprintDiv").outerHeight() : 0;
		var gridHeight = $(window).height() - printDivHeight - (!searchHeight ? 0 : searchHeight) - tabHeight - 19 - (!headHeight ? 0 : headHeight) - backUrlDivHeight;
		if ($('#tree').length > 0) {
			window.setTimeout(function () {
				$('#tree').height($('#tree').parent().height() - 18);
			}, 1);
		}
		if (dwType == 2) {
			if(dwReportType == 1 || dwReportType == 2){
				var maxWidth = $("#firstmainid").width()-15; //总宽度
				$("#content_div").css("max-width",maxWidth);
				
				if($("#center_Table").width()<maxWidth && $("#table_4").width()<$("#div_4").width()){ 
					maxWidth = $("#center_Table").width() + 1;
				}
				var lw = $("#div_1").width();
				var rw = maxWidth - lw;
				$("#div_1").parent().width(lw);
				$("#div_4").css("max-width",rw+"px");
				$("#div_2").width($("#div_4").width() - scrollBarWidth);
				
				var left = $("#center_Table").offset().left - 5;
				var w = $("#div_1").width() + $("#div_2").width() - 2;
				$("#title").width(w).css("margin-left",left);
				$("#d_header").width(w).css("margin-left",left);
				$("#d_footer").width(w).css("margin-left",left);
				
				if(isPrint){
					$("body").css("overflow-x","hidden");
					$("#printPagDiv").width(width);
				} else {
					$("#dw_centerGrid").height(gridHeight  + 12);
					var maxHeight = $("#dw_centerGrid").height() - 30; // 总高度
					maxHeight -= $("#title").outerHeight();
					maxHeight -= $("#toolbar").outerHeight();
					maxHeight -= $("#pagDiv").outerHeight();
					$("#content_div").height(maxHeight);
					if($("#content_div").height()<maxHeight && $("#table_4").height()<$("#div_4").height()){ 
						maxHeight = $("#content_div").height() + 10;
					}
					maxHeight = maxHeight -$("#d_header").outerHeight() - $("#d_footer").outerHeight();
					var h = maxHeight - $("#div_2").height();
					$("#div_4").css("max-height",h+"px");
					$("#div_3").height($("#div_4").height() - scrollBarWidth).css("max-height",h+"px");
				}
			}
			if(dwReportType == 3 || dwReportType == 4){
				$("#dw_centerGrid").height(gridHeight  + 12);
				if(dwReportType == 4){
					$("#pageFrame").height($("#dw_centerGrid").height()-4);
				}
				$("#firstmainid").css("padding-top","0px");
				window.dwChartBuilder.refreshChart();
			}
			return;
		}
		var dw_centerGridPLeft = parseInt($("#dw_centerGrid").css("padding-left"), 10);
		var dw_centerGridPRight = parseInt($("#dw_centerGrid").css("padding-right"), 10);
		var gridWidth = $(window).width() - $('#simple-left').width() - $('#simple-layout-separater').width() - 18 - dw_centerGridPLeft - dw_centerGridPRight;
		if (isSingleRecord) {
			// 单记录布局ifram高度/宽度
			var gridth = $(".aws-grid-toolbar").height();
			$("#pageFrameDiv").css({
				height : gridHeight - (!gridth ? 0 : gridth) + 5,
				width : gridWidth + 18,
				"overflow" : "hidden"
			});
			$grid.width($('#singleDlg').width() - 11);
			$grid.height($('#singleDlg').height() - 21);
			$grid.awsGrid("refresh");
			return false;
		}
		$grid.width(gridWidth);
		if ($("#InnerPane").is(":visible")) {
			gridHeight -= $("#InnerPane").height();
		}
		if (gridHeight - $(".aws-grid-header-table").height() < 100) {
			$("#firstmainid").height($(window).height() - tabHeight - 10 - (!headHeight ? 0 : headHeight));
			$grid.height(gridobj.dataModel.rPP * 34 + 10 + $(".aws-grid-bottom").height() + $(".aws-grid-toolbar").height() + $(".aws-grid-header-table").height());
		} else {
			$("#firstmainid").css("height", "auto");
			$grid.height(gridHeight);
		}
		$grid.awsGrid("refresh");

	} catch (e) {
	}
}

//针对打印的初始化
function initPrint(){
	$("#dw_centerGrid").css("height","");
	$("#table_div").height($("#table_div").height());
	$("body").css("overflow","auto");
	$("#center_Table ").css("table-layout","");
	$("#printPagDiv").width($("#d_header").width()).css("text-align","center");
}

function gotoPage(pageNow) {
	var params = {};
	params['cmd'] = 'CLIENT_DW_DATA_GRIDJSON';
	params['processGroupName'] = processGroupName;
	params['processGroupId'] = processGroupId;
	params['appId'] = $("#appId").val();
	params['dwViewId'] = dwViewId;
	params['pageNow'] = pageNow;
	params['condition'] = condition;
	doAjax(params);
}

function formatColumnStyle(value, rowData, styleInfo, thisColModel, colIndx, isAlink) {
	var extendStyle = getGridFieldValue(rowData, colIndx + '_STYLE');
	// 获得源字体样式 开始
	var cellStyles = gridobj.columnModel[colIndx].cellStyles.replace(/background-color:.*?;/, "").replace(/text-align:.*?;/, "");
	cellStyles = isAlink ? cellStyles.replace(/color:black?;/, "color:#004177;") : cellStyles;
	var color = styleInfo.fontColor;
	var isReadedStyle = styleInfo.isReaded == 0 ? 'font-weight:bold;' : '';
	cellStyles = color != null && color != '' ? cellStyles.replace(/color:.*?;/, "color:" + color + ";") : cellStyles;
	var inStyle = isReadedStyle + cellStyles;
	var finalStyle = extendStyle != null && extendStyle != '' ? extendStyle : inStyle;
	return finalStyle == null ? '' : finalStyle;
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
function doBtnQuery(id) {
	if (setBtnState(id)) {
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

function setBtnState(id) {
	var obj = id != null ? $("#" + id) : $("button[name=DW_toobar_searcher]:first");
	if (obj.hasClass("dw-sbtn-select") || obj.length == 0) {
		return true;
	}
	if(!obj.hasClass("disable")){
		$("button[name=DW_toobar_searcher].dw-sbtn-select").removeClass("dw-sbtn-select").addClass("dw-sbtn-unselect");
		obj.removeClass("dw-sbtn-unselect").addClass("dw-sbtn-select");
	}
}

// 处理查询的动作
var condition;
// 如有统计修改将会用作统计
function doSearch(cs, isOrder, isTree, isClickScope) {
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
			return;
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

		if (dwType == 2) {
			//TODO 条件重新规整
		} else {
			if ($grid != null &&　$grid.urlcont) {
				contemp.cond.likeC = contemp.cond.likeC != null ? contemp.cond.likeC : [];
				var isDel = false;
				for (var i = 0; i < $grid.urlcont.length; i++) {
					contemp.cond.likeC.push($grid.urlcont[i]);
					var fd = $grid.urlcont[i].fd;
					if (fd != null && fd.indexOf("OBJ_") && fd.length > 36) {
						isDel = true;
					}
				}
				if (isDel) {
					$grid.urlcont = null;
				}
			}
		}
		if (cs.qk && cs.qk.length > 0) {
			contemp.cond.qk = cs.qk;
		}
		if (cs.xCond && cs.xCond != "") {
			contemp.cond.xCond = cs.xCond;
		}
		contemp.tcond = {
			qk : tcond
		};
	} else {
		contemp = condition ? JSON.parse(condition) : {};
	}
	if (queryOrder != null) {
		contemp.queryOrder = queryOrder;
	} else {
		queryOrder = $("li[name=DWorders]:first").attr("value");
		if (queryOrder != null) {
			contemp.queryOrder = queryOrder;
		}
	}
	condition = JSON.stringify(contemp);
	if (dwType == 2 && window.$grid == null) {
		if(dwReportType == 3){
			// 报表查询方式
			if(window.dwChartBuilder)
			window.dwChartBuilder.queryReportDatas(condition);
		}else if(dwReportType == 1)	{// 普通
			window.tableBuilder.queryReportDatas(getReportCondition(), isClickScope);
		}else if (dwReportType == 2){ // 交叉
			window.crossBuilder.queryReportDatas(getReportCondition(), isClickScope);
		}else if(dwReportType == 4){
			openUrlByFrame("pageFrame", {action:DWReportBaseUrl,needTarget:true,condition: condition }); 
		}
	} else {
		DM = $grid.awsGrid("option", "dataModel");
		DM.curPage = 0;
		DM.getUrl = function() {
			return {
				url : './jd',
				data : {
					cmd : "CLIENT_DW_DATA_GRIDJSON",
					sid : $("#sid").val(),
					isDesign :  typeof DWDesigner != "undefined",
					appId : $("#appId").val(),
					pageNow : this.curPage == 0 ? 1 : this.curPage,
					dwViewId : dwViewId,
					processGroupId : processGroupId,
					processGroupName : processGroupName,
					limit : this.rPP,
					condition : condition
				}
			};
		};
		if (isSingleRecord && $('#singleDlg').is(":hidden")) {
			$('#singleDlg').dialog();
			$grid.width($('#singleDlg').width() - 11);
			$grid.height($('#singleDlg').height() - 21);
			$grid.awsGrid("refresh");
		}
		$grid.awsGrid("refreshDataAndView");
	}
}

function getTreeCondition(cs, isTree) {
	if (isTree) {
		// 树条件缓存
		tree.treeCondition = cs;
	} else {
		// 主条件缓存
		tree.condition = cs;
	}
	if (tree.condition == null && tree.treeCondition == null) {
		return;
	}
	if (tree.treeCondition == null) {
		return tree.condition;
	}
	if (tree.condition == null) {
		return tree.treeCondition;
	}
	cs = tree.condition ? JSON.parse(JSON.stringify(tree.condition)) : {};
	if (cs.qk) {
		if (tree.treeCondition) {
			// 如果存在qk则把树的条件加入主条件中
			for (var i = 0; i < tree.treeCondition.qk.length; i++) {
				cs.qk.push(tree.treeCondition.qk[i]);
			}
		}
	} else {
		cs.qk = tree.treeCondition.qk;
	}
	return cs;
}

var queryOrder;
function setQueryOrder(obj) {
	queryOrder = $(obj).attr("value");
}

function orderSel() {
	$("#orderSel").menu({
		target : $("#orderListBtn"),
		position : "right"
	});
}

// 重置查询
function doSearchReset(obj) {
	if (obj != null && $(obj).hasClass("qSearchFilterd")) {
		return;
	}
	resetVal();
	if(window.advancedSearchRestFunction){
		advancedSearchRestFunction();
	}
	// $("#searchertoolbar input").val("");
	// advancedSearchRestFunction();
	doSearch();
}

function resetVal() {
	$("#searchertoolbar select[name=qkcond]").each(function(i) {
		$(this).customSelect($(this).find("option").first().val());
	});
	$("input[name=xcond]").val("");
	$("#DW_srBtn").attr("disabled", "true");
	$("#DW_srBtn").addClass("disable");
}

// 导出弹出配置
function AWSDWExportDataPop(obj,event) {
	if(event != null && $("#reportDownLoadPoint").length == 0){
		var tl = $("#DW_Report_Div").offset()
		var top = tl.top;
		var left = tl.left;
		$("body").append("<div id='reportDownLoadPoint' style='position: absolute;width:16px;height:16px;z-index:-1;'>&nbsp;</div>");
		$("#reportDownLoadPoint").css({
			top:top+event.target.transform[5]-8,
			left:left+event.target.transform[4]-8
		});
		obj = $("#reportDownLoadPoint").get(0);
	}
	$("#DW_content_export").popbox({
		target : obj,
		width : 412
	});
	if(dwType==2 && (dwReportType==1 || dwReportType==2)){
		$("#maxNum").attr("title","填写0为导出模板，不填为不限制条数");
	}
	$("#DW_content_export").css({
		height : "auto"
	});
	var eh = $("#econtentdiv").height();
	if (eh > 480) {
		$("#econtentdiv").height(480);
	}
}

// 导出
function AWSDWExportData() {
	$("#DW_content_export").popbox("close");
	var showName = [];
	var type = $("#DW_content_export input[name='dwexportradio']:checked").val();
	var objReg = /^\d+$/;
	var maxNum = $("#maxNum").val();
	if (maxNum != "" && !objReg.test(maxNum)) {
		$.simpleAlert("[限制条数]需要填写正整数", "info", 2000);
		return;
	}
	if (parseInt(maxNum, 10) > 100000) {
		awsui.MessageBox.confirm("信息提示", "如果实际数据大于100000条数据需要更多的等待时间，是否继续？", goOnEx);
	} else {
		goOnEx();
	}
	function goOnEx() {
		var paperSize = $("#paperSize").val();
		var paperLayout = $("#paperLayout").val();
		/*
		 * var begin = $("#beginNum").val(); var end = $("#endNum").val(); if (begin != "" && !objReg.test(begin)) {
		 * $.simpleAlert("[开始数据条数]不是正整数", "info", 2000); return; } if (end != "" && !objReg.test(end)) {
		 * $.simpleAlert("[结束数据条数]不是正整数", "info", 2000); return; } if(end != "" && begin != "" && parseInt(end,10) <
		 * parseInt(begin,10)){ $.simpleAlert("[开始数据条数]不能大于[结束数据条数]", "info", 2000); return; }
		 */
		var dwExportshowNames = $("#dwExportHideNames").find("input[name='dwExportHideName']");
		dwExportshowNames.each(function() {
			if (this.checked) {
				showName.push(this.value);
			}
		});
		if (showName.length == 0 && !(dwType == 2 && dwReportType == 3)) {
			$.simpleAlert("[显示导出列]至少选择一列", "info", 2000);
			return;
		}
		var pageSize = 0;
		var pageNow = 0;
		var isCp = $("#exportPScp").prop("checked");
		if (isCp) {
			if (dwType == 1 || dwType == 0) {
				var dataModel = $grid.awsGrid("option").dataModel;
				pageSize = dataModel.rPP;
				pageNow = dataModel.curPage;
			} else if (dwType == 2 && dwReportType == 1) {
				pageSize = dwPageInfo.pageSize;
				pageNow = dwPageInfo.pageNow;
			}
		}
		var config = {
			// begin: begin,
			// end: end,
			maxNum : maxNum,
			pageNow: pageNow,
			pageSize: pageSize,
			isCp: isCp,
			useShowRule : $("#useShowRule").prop("checked"),
			paperSize : paperSize,
			paperLayout : paperLayout,
			hideName : showName + ""
		}
		var params = {
			cmd : "CLIENT_DW_DATA_EXPORT",
			appId : $("#appId").val(),
			processGroupId : processGroupId,
			dwViewId : dwViewId,
			type : type,
			config : JSON.stringify(config),
			condition : getReportCondition()
		}
		doExportAjax(params);
	}

}

// 导出按钮check
function changeExportType() {
	if ($("#eepdf").is(":checked")) {
		$("#pdfconfig").show();
	} else {
		$("#pdfconfig").hide();
	}
}

var intId = "";
// ajax调用类
function doExportAjax(params) {
	disableAll();
	params = params ? params : {};
	params['sid'] = sessionId;
	var p = {
		type : "POST",
		url : "./jd",
		data : params,
		dataType : "json",
		alert : false,
		success : function(r) {
			enableAll();
			if (r.result == "ok") {
				if (r.msg != null && r.msg != "") {
					$.simpleAlert(r.msg, "info", r.msg.length < 8 ? 1000 : 2000);
				}
				window.clearInterval(intId);
				if ($('#fileExportInfos').length > 0) {
					$('#fileExportInfos').remove();
				}
				if (r.data.html == "") {
					$.simpleAlert("暂无任务", "info", 2000);
					return;
				}
				$('body').append(r.data.html);
				$('#fileExportInfos').dialog({
					width : 800,
					title : '数据导出任务列表',
					onClose : function() {
						window.clearInterval(intId);
					},
					buttons : [ {
						text: '关闭',
						cls : 'blue',
						handler : function() {
							$('#fileExportInfos').dialog('close');
						}
					} ]
				});
				if (r.data.cacheId == null) {
					return;
				}
				params["cacheId"] = r.data.cacheId;
				params["cmd"] = "CLIENT_DW_DATA_EXPORT_CHECK";
				intId = self.setInterval(function() {
					doExportAjaxCheckShow(params, intId);
				}, 1000);
			} else if (r.result == "error") {
				$.simpleAlert("导出失败：" + r.msg, r.result);
			} else {
			}
		},
		error : function(data, ioArgs) {
			$.simpleAlert("数据加载失败" + data, "error", 2000, {
				model : true
			});
		}
	}
	awsui.ajax.request(p);
}

// 导出检测(无界面)
function doExportAjaxCheck(params, intId) {
	params = params ? params : {};
	var p = {
		type : "POST",
		url : "./jd",
		data : params,
		timeout : 600000,
		dataType : "json",
		success : function(r) {
			if (r.result == "error") {
				window.clearInterval(intId);
				$.simpleAlert("导出失败：" + r.msg, "error");
			} else {
				if (r.data.complete == true) {
					window.clearInterval(intId);
					var urljson = r.data.urljson;
					if (urljson.result == "error") {
						$.simpleAlert("导出失败：" + urljson.msg, "error");
					} else {
						$("#DWdownFileFrame").attr("src", urljson.msg);
					}
				} else {
					// $.simpleAlert("当前数据：" + r.data.nownum, "info", 500);
				}
			}
		},
		error : function(data, ioArgs) {
			window.clearInterval(intId);
			$.simpleAlert("数据加载失败" + data, "error", 2000, {
				model : true
			});
		}
	}
	awsui.ajax.request(p);
}

// 导出检测(界面化)
function doExportAjaxCheckShow(params, intId) {
	params = params ? params : {};
	params["type"] = "interface";
	var cacheId = params["cacheId"];
	var p = {
		type : "POST",
		url : "./jd",
		data : params,
		timeout : 600000,
		dataType : "json",
		success : function(r) {
			if (r.result == "error") {
				window.clearInterval(intId);
				$.simpleAlert("导出失败：" + r.msg, "error");
			} else {
				var tds = $("#" + cacheId).find("td");
				if (r.data.complete == true) {
					window.clearInterval(intId);
					var urljson = r.data.urljson;
					if (urljson.result == "error") {
						$.simpleAlert("导出失败：" + urljson.msg, "error");
						// tds.eq(0).html(r.data.fileName);
						tds.eq(2).html("导出失败");
						tds.eq(3).html("<a title=\"删除\" onclick=\"removeExport('" + cacheId + "')\"><img src=\"../commons/img/instance/task/delete16.png\"/></a>");
					} else if (urljson.result == "warning") {
						$.simpleAlert(urljson.msg, "warning", 2000);
						tds.eq(2).html("<font color='red' style='cursor:help;' onclick='$.simpleAlert(\"" + urljson.msg + "\",\"error\")'>导出失败</font>");
						tds.eq(3).html("<a title=\"删除\" onclick=\"removeExport('" + cacheId + "')\"><img src=\"../commons/img/instance/task/delete16.png\"/></a>");
					} else {
						// tds.eq(0).html(r.data.fileName);
						tds.eq(2).html("完成");
						var buttons = "<a title=\"下载\" onclick=\"downLoadExport('" + cacheId + "','" + urljson.msg + "')\"><img src=\"../commons/js/jquery/themes/default/ui/images/download.png\"/></a>" + "&nbsp;&nbsp;<a title=\"删除\" onclick=\"removeExport('" + cacheId + "')\"><img src=\"../commons/img/instance/task/delete16.png\"/></a>"
						tds.eq(3).html(buttons);
					}
				} else {
					if (r.data.state == "loading") {
						tds.eq(2).html("正在准备数据");
						tds.eq(3).html("<a title=\"删除任务\" onclick=\"removeExport('" + cacheId + "')\"><img src='../commons/img/instance/process/terminate16.png'/></a>");
					} else if (r.data.state == "writing") {
						// tds.eq(2).tooltip({text:"文件正在写入服务器（" + r.data.total + "）"});
						tds.eq(2).html("正在写入文件");
						tds.eq(3).html("");
					} else {
						var proBarHtml = getProBarHtml(tds.eq(2), r.data.nownum, r.data.total);
						if (proBarHtml != null) {
							tds.eq(2).html(proBarHtml);
						}
					}
				}
			}
		},
		error : function(data, ioArgs) {
			window.clearInterval(intId);
			$.simpleAlert("数据加载失败" + data, "error", 2000, {
				model : true
			});
		}
	}
	awsui.ajax.request(p);
}

function getProBarHtml(td, nownum, total) {
	var showValue = nownum != null ? parseInt(nownum, 10) : 0;
	var max = parseInt(total, 10);
	var per = parseFloat(showValue / max * 100, 2).toFixed(2);
	var borderRadius = per != 100 ? "3px 0px 0px 3px" : "3px;";
	// 如果存在进度条
	var divObj = td.find("div.iae-progressBar");
	if (divObj.length > 0) {
		var spanObj = divObj.eq(0).find("span");
		spanObj.title = per + "%";
		spanObj.text(nownum + "/" + total);
		var childrenDiv = divObj.eq(0).find("div");
		childrenDiv.animate({
			width : per + "%"
		}, 300);
		return;
	}
	var html = "<div class=\"iae-progressBar\" >";
	html += "<div style=\"width: " + per + "%;border-radius:" + borderRadius + "\">";
	html += "<span  title=\"" + per + "%\">" + nownum + "/" + total + "</span></div></div>";
	return html;
}

function showExportDataHistory() {
	var params = {
		cmd : "CLIENT_DW_DATA_EXPORT_HISTORY",
		appId : $("#appId").val(),
		dwViewId : dwViewId,
		processGroupId : processGroupId
	}
	doExportAjax(params);
}

// 下载导出任务
function downLoadExport(id, urljsonstr) {
	if (urljsonstr.indexOf("./df") == 0) {
		$("#DWdownFileFrame").attr("src", urljsonstr + "&isInline=false");
	}
	try {
		urljsonstr = unescape(urljsonstr);
		urljsonstr = JSON.parse(urljsonstr);
	} catch (e) {
		urljsonstr = null;
	}
	if (urljsonstr != null && urljsonstr.result == "error") {
		$.simpleAlert("下载错误：执行导出时失败，" + urljson.msg, "error");
	} else {
		var tds = $("#" + id).find("td").eq(2).html("完成");
		// removeExport(id);
	}
}

// 终止（删除）导出任务
function removeExport(id) {
	$.confirm({
		title : "提示",
		content : "确定要删除此下载记录吗？",
		model : true,
		onConfirm : function() {
			window.clearInterval(intId);
			var params = {
				cmd : "CLIENT_DW_DATA_EXPORT_CHECK",
				sid : sessionId,
				appId : $("#appId").val(),
				processGroupId : processGroupId,
				cacheId : id,
				order : "stop"
			}
			var p = {
				type : "POST",
				url : "./jd",
				data : params,
				timeout : 600000,
				dataType : "json",
				success : function(r) {
					if (r.result == "error") {
						$.simpleAlert("删除失败：" + r.msg, "error");
					} else {
						$("#" + id).remove();
						if ($("#fileAllInfos tr").length <= 1) {
							$('#fileExportInfos').dialog('close');
						}
						setTimeout(function() {
							$.simpleAlert("任务已删除", "ok", 2000);
						}, 1);
					}
				},
				error : function(data, ioArgs) {
					$.simpleAlert("数据加载失败" + data, "error", 2000, {
						model : true
					});
				}
			}
			awsui.ajax.request(p);
		},
		onClose : function() {
			$.mask();
			$("#window-mask").css("z-index", 180);
			return true;
		}
	});
	$("#window-mask").css("z-index", 500);
}

// 左侧树
function getTreeValue(item) {
	var advanceCondition = {};
	var sqltype = item.sqltype;
	if (sqltype == 'scope') {// 范围值
		advanceCondition.qk = item.value;
	} else if (sqltype == "treesql") {// 树形sql
		var conditioncolumn = item.conditioncolumn;
		// 影响字段
		var datafiledata = item.value;
		var file = "";
		// 影响字段
		var filedata = "";
		var array = [];
		if (String(conditioncolumn).indexOf("|") > -1) {
			file = String(conditioncolumn).split("|");
			filedata = String(datafiledata).split("|");
			for (var i = 0; i < file.length; i++) {
				var f = file[i];
				var d = filedata[i];
				if (i == 0) {
					array.push({
						'Relationship' : '',
						'Field' : f,
						'Type' : '文本',
						'Compare' : '=',
						'ConditionValue' : d,
						'orderIndex' : i
					});
				} else {
					array.push({
						'Relationship' : '',
						'Field' : f,
						'Type' : '文本',
						'Compare' : '=',
						'ConditionValue' : d,
						'orderIndex' : i
					});
				}
			}
		} else {
			file = String(conditioncolumn);
			filedata = String(datafiledata);
			array.push({
				'Relationship' : '',
				'Field' : file,
				'Type' : '文本',
				'Compare' : '=',
				'ConditionValue' : filedata,
				'orderIndex' : 1
			});
		}
		advanceCondition.qk = array;
	} else {
		advanceCondition.qk = [ {
			Relationship : "",
			Field : item.filename,
			Type : item.Type,
			Compare : item.Compare,
			ConditionValue : item.value
		} ];
		if( item.value == "DW_TREE_NULLORNONE"){
			//如果为空，则查询 null or “”
			advanceCondition.qk[0].ConditionValue = "";
			advanceCondition.qk.push( {
				Relationship : "OR",
				Field : item.filename,
				Type : item.Type,
				Compare : item.Compare
			});
		}
	}
	doSearch(advanceCondition, null, true);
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
	$("select[name=qkcond]").each(function() {
		var jsa = getFixedVal($(this));
		if (jsa != null) {
			if (jsa.length == 1) {
				ja.push(jsa[0]);
			} else {
				ja.push({
					"scope" : jsa
				});
			}
		}
	});
	return {
		qk : ja,
		xCond : $("input[name=xcond]").val()
	};
}

function isAbleRest() {
	var isFilter = false;
	$(".dwQseacherSel select").each(function(i) {
		if ($(this).val() != "0|0") {
			isFilter = true;
			return false;
		}
		
	});
	if ($("input[name=xcond]").length > 0) {
		if ($("input[name=xcond]").val() != "") {
			isFilter = true;
		}
	}
	if (isFilter) {
		$("#DW_srBtn").removeAttr("disabled");
		$("#DW_srBtn").removeClass("disable");
	} else {
		$("#DW_srBtn").attr("disabled", "true");
		$("#DW_srBtn").addClass("disable");
	}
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
		return [ jo ];
	} else {
		a = s1;
	}
	return JSON.parse(a);
}

function formatColumnValue(rowData, dataIndxStr, value) {
	if (value == null) {
		return "";// 防止数据表格展示这个数据，modify by zhanghf 2016.06.14
		// return "列可能不存在";
	}
	var val = getGridFieldValue(rowData, dataIndxStr.replace(/^_/, "") + "_SHOW_RULE_SUFFIX");
	if (val != null) {
		return val;
	}
	return value;
}

function updateRuleSave($td, inValue, fieldName, rowIndx, rowData, countJson) {
	if (!dataIsOk) {
		// 增加修改后的样式
		$td.children().append("<span class='aws-grid-after-edit'></span>");
		return false;
	}
	var updateDatas = [];
	var beforeUpdateDatas = [];
	var params = {
		isCount : false,
		countName : ""
	};
	// 数据
	var identifierValue = getGridFieldValue(rowData, identifier);
	var updateData = {};
	updateData["IDName"] = identifier;
	updateData["IDValue"] = identifierValue;
	updateData["fieldName"] = fieldName;
	updateData["fieldValue"] = inValue;
	updateData["rowIndx"] = rowIndx;
	updateDatas[0] = updateData;
	beforeUpdateDatas[0] = gridobj.defaultData[rowIndx];
	// 修改规则事件
	var result = $grid.triggerHandler("DWEditRule", updateData);
	if (result == false) {
		return false;
	}
	if (result != null) {
		if (result.length != null && result.length > 0) {
			updateDatas = result;
		} else {
			updateDatas[0] = result;
		}
		// 获得修改前值
		for (var i = 0; i < updateDatas.length; i++) {
			var updateData = updateDatas[i];
			updateData["IDName"] = identifier;
			updateData["IDValue"] = getDefaultValue(updateData["rowIndx"], identifier);
			// 是否需要统计数据
			var fieldNames = updateData["fieldName"].split(",");
			for ( var i in fieldNames) {
				var cellnumber = countJson[fieldNames[i]];
				if (cellnumber != null && cellnumber != "") {
					params['isCount'] = true;
					params['countName'] += fieldNames[i] + ",";
					params["condition"] = condition;
				}
			}
			beforeUpdateDatas[i] = gridobj.defaultData[rowIndx];
		}
	} else if (countJson != null ){
		// 是否需要统计数据
		var cellnumber = countJson[fieldName];
		if (cellnumber != null && cellnumber != "") {
			params['isCount'] = true;
			params['countName'] = fieldName;
			params["condition"] = condition;
		}
	}
	params['countName'] = params['countName'].replace(/,$/, "");
	if (identifier == null || identifier == "") {
		$.simpleAlert("数据缺少唯一标识字段，请检查配置", "error", 2000, {
			model : true
		});
		return false;
	}
	params['cmd'] = 'CLIENT_DW_DESIGN_DATAGRID_RULE_SAVE';
	params['dwViewId'] = dwViewId;
	params['limit'] = gridobj.dataModel.rPP;
	params['page'] = gridobj.dataModel.curPage;
	params['appId'] = $("#appId").val();
	params['processGroupId'] = processGroupId;
	params['processGroupName'] = processGroupName;
	params['updateDatas'] = JSON.stringify(updateDatas);
	params['beforeUpdateDatas'] = JSON.stringify(beforeUpdateDatas);
	// 需要判断原来的是否等同于修改后的
	if (inValue != beforeValues[fieldName + rowIndx]) {
		doEditDataAjax(params, function(r) {
			var rdata = r.data;
			var griddata = $grid.awsGrid("option").dataModel.data;
			for (var i = 0; i < updateDatas.length; i++) {
				var updateData = updateDatas[i];
				var fieldNames = updateData["fieldName"].split(",");
				var fieldValues = updateData["fieldValue"].split(",");
				var rowIndx = updateData["rowIndx"];
				var rowData = griddata[rowIndx];
				for (var j = 0; j < fieldNames.length; j++) {
					var fieldName = fieldNames[j];
					var fieldValue = fieldValues[j]
					var rdfs = rdata[fieldName + "showValue"];
					// 数据回显
					rowData[fieldName + "_SHOW_RULE_SUFFIX"] = rdfs;
					rowData[fieldName] = fieldValue;
					if (rowData[fieldName + "_SHOW_CONFIG"] != null) {
						rowData[fieldName + "_SHOW_CONFIG"].value = rdfs;
					}
					$grid.awsGrid("setEditData", rowData);
					gridobj.defaultData[rowIndx][fieldName] = fieldValue;
					// $grid.awsGrid("refreshCell", { rowIndxPage : rowIndx, dataIndx : fieldName });
					var colIndx = $grid.awsGrid("getColIndxFromDataIndx", fieldName);
					var $td = $grid.awsGrid("getCell", {
						rowIndxPage : rowIndx,
						colIndx : colIndx
					});
					$td.find("span.aws-grid-after-edit").remove();
					var spano = $td.find("span");
					if ((typeof rdfs == "object" && rdfs.typeS == "AWS_OBJ_ORG_USER") || rowData["COLUMNTYPE_" + fieldName] == "currency") {
						var ui = {
							colIndx : colIndx,
							dataIndx : fieldName,
							dataModel : {},
							rowData : rowData,
							rowIndx : rowIndx,
							rowIndxPage : rowIndx
						}
						spano.parent().html(formatShow(ui));
					} else if (rowData[fieldName + "_SHOW_CONFIG"] == null) {
						spano.html(rdfs);
					}
					spano.attr("style", beforeStyles[fieldName + rowIndx]);
					// 如果此列有统计则刷新统计部分
					var cellnumber = countJson[fieldName];
					if (cellnumber != null && cellnumber != "") {
						var totalnum = rdata.totalnum == null ? null : JSON.parse(rdata.totalnum[fieldName]);
						var totalobj = $("#totalid");
						var totaltable = totalobj.find("table").eq(0);
						// 合计
						cellnumber = cellnumber > gridobj.freezeCols ? (cellnumber - initH) : cellnumber;
						var tr1 = totaltable.find("tr").eq(1).find("td").eq(cellnumber);
						tr1.find("span").last().text(totalnum.sum);
						// 总计
						var tr2 = totaltable.find("tr").eq(2).find("td").eq(cellnumber);
						tr2.find("span").last().text(totalnum.total);
					}
				}
				// 待原数据准备好
				for (var j = 0; j < fieldNames.length; j++) {
					var fieldName = fieldNames[j];
					// 显示规则事件
					$grid.trigger("editAfterShowRule", {
						dataIndx : fieldName,
						rowIndx : rowIndx,
						countJson : countJson
					});
				}
			}
		}, "text");
	}
}

// 特殊字段修改
function updateRuleSpecialSave(inValue, beforeValue, fieldName, rowIndx, isShowOkMsg) {
	var rowData = $grid.awsGrid("getRowData", rowIndx);
	// 校验判断
	if (checkSpecialData(inValue, fieldName, rowData["COLUMNTYPE_" + fieldName] == "file")) {
		return false;
	}
	if (identifier == null || identifier == "") {
		$.simpleAlert("保存失败:缺少唯一标识字段", "error", 2000, {
			model : true
		});
		return false;
	}
	var updateDatas = [];
	var beforeUpdateDatas = [];
	var params = {
		isCount : false,
		countName : ""
	};
	// 数据
	var identifierValue = getGridFieldValue(rowData, identifier);
	var updateData = {};
	updateData["IDName"] = identifier;
	updateData["IDValue"] = identifierValue;
	updateData["fieldName"] = fieldName;
	updateData["fieldValue"] = inValue;
	updateData["rowIndx"] = rowIndx;
	updateDatas[0] = updateData;
	beforeUpdateDatas[0] = gridobj.defaultData[rowIndx];
	var params = {};
	params['cmd'] = 'CLIENT_DW_DESIGN_DATAGRID_RULE_SAVE';
	params['dwViewId'] = dwViewId;
	params['appId'] = $("#appId").val();
	params['processGroupId'] = processGroupId;
	params['processGroupName'] = processGroupName;
	params['updateDatas'] = JSON.stringify(updateDatas);
	params['beforeUpdateDatas'] = JSON.stringify(beforeUpdateDatas);
	params['isCount'] = false;
	doEditDataAjax(params, function(r) {
		var rdata = r.data;
		var griddata = $grid.awsGrid("option").dataModel.data;
		for (var i = 0; i < updateDatas.length; i++) {
			var updateData = updateDatas[i];
			var fieldNames = updateData["fieldName"].split(",");
			var fieldValues = updateData["fieldValue"].split(",");
			var rowIndx = updateData["rowIndx"];
			var rowData = griddata[rowIndx];
			for (var j = 0; j < fieldNames.length; j++) {
				var fieldName = fieldNames[j];
				var fieldValue = fieldValues[j]
				// 数据回显
				var rdfs = rdata[fieldName + "showValue"];
				if (rdfs != null) {
					if (typeof rdfs != "object") {
						if (rdfs.length > 200) {
							rdfs = rdfs.substring(0, 200) + "...";
						}
						rowData[fieldName] = rdfs;
					} else {
						rowData[fieldName] = rdfs;
					}
				} else {
					if (fieldValue.length > 200) {
						fieldValue = fieldValue.substring(0, 200) + "...";
					}
					rowData[fieldName] = fieldValue;
				}
				$grid.awsGrid("setEditData", rowData);
				gridobj.defaultData[rowIndx][fieldName] = fieldValue;
				var colIndx = $grid.awsGrid("getColIndxFromDataIndx", fieldName);
				var $td = $grid.awsGrid("getCell", {
					rowIndxPage : rowIndx,
					colIndx : colIndx
				});
				beforeStyles[fieldName + rowIndx] = $td.find('a').attr('style');
				$grid.awsGrid("refreshCell", {
					rowIndxPage : rowIndx,
					dataIndx : fieldName
				});
				var spana = $td.find("a");
				spana.attr("style", beforeStyles[fieldName + rowIndx]);
				spana.find("span").attr("style", beforeStyles[fieldName + rowIndx]);
				// 显示规则事件
				$grid.trigger("editAfterShowRule", {
					dataIndx : fieldName,
					rowIndx : rowIndx
				});
				if (isShowOkMsg && r.result == "ok") {
					$.simpleAlert("保存成功", "ok", 2000);
					FrmDialog.close();
				}
			}
		}
	}, "text");
}

// ajax调用类
function doEditDataAjax(params, callback, handleAs) {
	if (handleAs == "undefined") {
		handleAs = "text"
	}
	params = params ? params : {};
	params['sid'] = sessionId;
	var p = {
		type : "POST",
		url : "./jd",
		data : params,
		async : false,
		alert : false,
		dataType : "json",
		success : function(r) {
			if (r.result == "ok") {
				callback(r);
			} else if (r.result == "warning") {
				$.simpleAlert(r.msg, "info", 2000, {
					model : true
				});
			} else {
				var msg = r.msg;
				if (r.data && r.data.desc) {
					msg += "\n" + r.data.desc;
				}
				$.simpleAlert(msg, "error", 2000);
			}
		},
		error : function(data, ioArgs) {
			$.simpleAlert("数据加载失败", "error", 2000, {
				model : true
			});
		}
	}
	awsui.ajax.request(p);
}

function onStyleRow(inRow) {
	hj(inRow);
}

// 初始化select
function initSelect(ui, arrValue, arrText, fieldname, req, length, dataType) {
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx, colIndxNum = ui.colIndxNum;
	var dataCell = $.trim(data[rowIndx][colIndx]);
	var str = "";
	for (var i = 0; i < arrValue.length; i++) {
		if (dataCell == arrValue[i])
			str += "<option selected value='" + arrValue[i] + "'>" + arrText[i] + "</option>";
		else
			str += "<option value='" + arrValue[i] + "'>" + arrText[i] + "</option>";
	}
	var json = {};
	json["fieldname"] = fieldname;
	json["req"] = req;
	json["length"] = length;
	json["colIndxNum"] = colIndxNum;
	json["rowIndx"] = rowIndx;
	json["dataType"] = dataType;
	var jsonstr = escape(awsui.encode(json));
	var $sel = $("<select  onblur=\"checkData(this,'" + jsonstr + "')\"  style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px'>" + str + "</select>").appendTo($cell);
}

// 初始化文本
function initText(ui, fieldname, req, length, dataType, fmtnum, ty) {
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx, $td = ui.$td, colIndxNum = ui.colIndxNum;
	var dataCell = getGridFieldValue(data[rowIndx], colIndx);
	if (typeof dataCell == "object") {
		dataCell = dataCell.value.replace(/,/g, "");
	}
	var json = {};
	json["fieldname"] = fieldname;
	json["req"] = req;
	json["length"] = length;
	json["colIndxNum"] = colIndxNum;
	json["rowIndx"] = rowIndx;
	json["dataType"] = dataType;
	json["fmtnum"] = fmtnum;
	json["type"] = ty;
	var jsonstr = escape(awsui.encode(json));
	$cell.append("<input type='text' onblur=\"checkData(this,'" + jsonstr + "')\" value='" + dataCell + "' style='border:0;vertical-align:bottom;width:90%;outline:none;'/>");
	$td.tooltip("close");
}

// 初始化Date
var initDateEditor = function(ui, formatP, fieldname, req, length, dataType) {
	if (null == formatP || "" == formatP) {
		formatP = 'yyyy-MM-dd';
	}
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx, $td = ui.$td, colIndxNum = ui.colIndxNum;
	var dataCell = $.trim(getGridFieldValue(data[rowIndx], colIndx));
	$cell.css('padding', '0');
	var json = {};
	json["fieldname"] = fieldname;
	json["req"] = req;
	json["length"] = length;
	json["colIndxNum"] = colIndxNum;
	json["rowIndx"] = rowIndx;
	json["dataType"] = dataType;
	var jsonstr = escape(awsui.encode(json));
	var $inp = $("<input type='text'  onblur=\"checkData(this,'" + jsonstr + "')\"   style='width:100%;padding:2px;border:0;vertical-align:bottom;width:90%;outline:none;'/>").appendTo($cell).val(dataCell).datepicker({
		changeMonth : true,
		changeYear : true,
		dateFmt : formatP,
		onClose : function() {
			$inp.focus();
		}
	});
	$td.tooltip("close");
}
// 初始化文本域
function initTextarea(ui, fieldname, req, length, dataType) {
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx, colIndxNum = ui.colIndxNum;
	var dataCell = $.trim(data[rowIndx][colIndx]);
	var json = {};
	json["fieldname"] = fieldname;
	json["req"] = req;
	json["length"] = length;
	json["colIndxNum"] = colIndxNum;
	json["rowIndx"] = rowIndx;
	json["dataType"] = dataType;
	var jsonstr = escape(awsui.encode(json));
	$cell.append("<textarea  onblur=\"checkData(this,'" + jsonstr + "')\"  style='width:100%;margin-top:-1px;margin-left:-1px;outline:none;height:50px;border:1px solid #63abf7;'>" + dataCell + "</textarea>");
}

// 校验fieldname, req, length, val
var dataIsOk = false;
var checkData = function(obj, jsonStr) {
	dataIsOk = false;
	json = awsui.decode(unescape(jsonStr));

	var fieldname = json["fieldname"];
	var req = json["req"];
	var length = json["length"];
	var dataType = json["dataType"];
	var fmtnum = json["fmtnum"];
	var ty = json["type"];
	var val = obj.value;
	if (ty == "num" || dataType == "NUMBER") {
		val = val.replace(/,/g, "");
	}
	var error = false;
	var title = "[" + fieldname + "]";
	if (req == 1 && val == "") {
		title = title + "不允许为空";
		error = true;
	}
	if (length != "0" && length != "" && !error) {
		if (val != null && val.length > parseInt(length, 10)) {
			title = title + "长度不能大于" + length + "个字符";
			error = true;
		}
	}
	if ((ty == "num" || dataType == "NUMBER") && !error) {
		if (val == "") {
			title = title + "为数值类型，不允许为空";
			error = true;
		} else if (val != null && isNaN(val)) {
			title = title + "必须为数字";
			error = true;
		} else {
			if (null != fmtnum) {
				var temp = val.split(".");
				if (temp[1] == null || temp[1].length > parseInt(fmtnum, 10)) {
					title = title + "必须保留" + fmtnum + "位小数";
					error = true;
				}
			}
		}
	}
	if (error) {
		obj.focus();
		var colIndxNum = json["colIndxNum"];
		var rowIndx = json["rowIndx"];
		var td = $grid.awsGrid("getCell", {
			rowIndx : rowIndx,
			colIndx : colIndxNum
		});
		td.tooltip({
			autoClose : true,
			bordercolor : "#ff0000",
			color : "#ff0000",
			text : title,
			position : "right"
		});
	} else {
		dataIsOk = true;
	}
}
var checkSpecialData = function(val, fieldname, isFile) {
	if (isFile) {
		return;
	}
	var req, length, dataType, fmtnum, ty, showname, cols = $grid.awsGrid("option").colModel;
	for ( var i in cols) {
		var col = cols[i];
		if (col.dataIndx == fieldname) {
			if (col.checkData) {
				req = col.checkData.required;
				length = col.checkData.length;
				dataType = col.dataType;
				showname = col.title;
				fmtnum = col.checkData.fmtnum;
			} else {
				return true;
			}
		}
	}
	var error = false;
	var title = "[" + showname + "]";
	if (!req && val == "") {
		var title = title + "不允许为空";
		error = true;
	}
	if (length != "0" && length != "" && !error) {
		if (val != null && val.length > parseInt(length, 10)) {
			var title = title + "长度不能大于" + length + "个字符";
			error = true;
		}
	}
	if ((ty == "num" || dataType == "NUMBER") && !error) {
		if (val == "") {
			var title = title + "为数值类型，不允许为空";
			error = true;
		} else if (val != null && isNaN(val)) {
			var title = title + "必须为数字";
			error = true;
		} else {
			if (null != fmtnum) {
				var temp = val.split(".");
				if (temp[1] == null || temp[1].length != parseInt(fmtnum, 10)) {
					var title = title + "必须保留" + fmtnum + "位小数";
					error = true;
				}
			}
		}
	}
	if (error) {
		$.simpleAlert(title, "info", 2000);
		return true;
	} else {
		return false;
	}
}
// 初始化Checkbox todo
function initCheck(ui) {
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
	var dataCell = $.trim(data[rowIndx][colIndx]);
	var html = $("<div style='padding:0px 5px;'>" + "<input style='vertical-align:middle;' type='checkbox' " + " id='ck_true_" + ui.colIndx + "' value='true'/> <label for='ck_true_" + ui.colIndx + "' style='vertical-align:middle;margin-right:8px;margin-left:3px;'>true</label>" + "<input style='vertical-align:middle;' id='ck_false_" + ui.colIndx + "' type='checkbox' value='false'  />" + "<label for='ck_false_" + ui.colIndx + "' style='margin-left:3px;vertical-align:middle;'>false</label>" + "</div>");
	$cell.append(html);
	var values = [ dataCell ];
	if (dataCell.indexOf(',') >= 0) {
		values = dataCell.split(",");
	}
	$.each(values, function(i, v) {
		console.log(v);
		html.find("input[type=checkbox][value=" + v + "]").prop("checked", "checked");
	});
}

// 初始化自定义弹出窗体 todo
function initPopMenu(ui) {
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
	var dataCell = $.trim(data[rowIndx][colIndx]);

	$cell.append("<input style='width:85%;height:20px;border:0px;outline:none;' type='text' id='grid-tags'>");
	$("#grid-tags").val(dataCell);
	$("#grid-tags").combobox({
		width : 320,
		select : function() {
			$("#grid-tags").focus();
		}
	});
}

// 保存自定义窗体中的内容
var saveMenuCell = function(ui) {
	var $cell = ui.$cell;
	return $cell.children().find("input[type=text]").val();
}
// 保存
var saveCell = function(ui) {
	var $cell = ui.$cell;
	if ($cell == null)
		return "";
	return $cell.children().val();
}
// 保存数值，支持货币
var saveCellNum = function (ui) {
	var $cell = ui.$cell;
	if ($cell == null)
		return "";
	return $cell.children().val().replace(/,/g, "");
};
// 保存checkbox
var saveCheckCell = function(ui) {
	var $cell = ui.$cell;
	var children = $cell.children();
	children = children.find("input[type=checkbox]:checked");
	var val = "";
	children.each(function() {
		if (val != "") {
			val += ", "
		}
		val += $(this).val();
	})
	return val;
}
// 取值并转换为数字（统计）
function getSumVal(row, fieldname) {
	var num = getGridFieldValue(row, fieldname);
	if (typeof num == "string") {
		var valstr = num.replace(/,/g, "");
		if (valstr != "" && valstr != null && /^[0-9]*\.{0,1}[0-9]*$/.test(valstr)) {
			return parseFloat(valstr);
		} else {
			return "no";
		}
	} else if (typeof num == "number") {
		return num;
	} else {
		return "no";
	}
}

// 返回当前页的数据索引
function getThisPageIndex(ui) {
	var rpp = ui.dataModel.rPP;
	var rowIndx = ui.rowIndx;
	return rowIndx % rpp;
}

function doIsShowButton(isUnSelect) {
	var rowindexs = $grid.awsGrid("getSelectRowIndx");
	var selectCount = 0;
	for (var i = 0, size_i = rowindexs.length; i < size_i; i++) {
		var obj = getRowIndxPage(rowindexs[i]); //考虑没有复选框的时候
		if ($("tr[pq-row-indx=" + obj + "] td.checkboxColumn input").length > 0) {
			selectCount++;
		} else {
			if (!isUnSelect) {
			 //	$grid.awsGrid("selection", {method: "remove", rowIndx: obj, type: "row"});
			}
		}
	}

	var divt = $(".aws-grid-toolbar.ui-grid-toolbar");
	if (selectCount > (isUnSelect ? 1 : 0)) {
		divt.find("button[id^='sel_']").show();
	} else {
		divt.find("button[id^='sel_']").hide();
	}
	mergeSeparator(divt);
}

function mergeSeparator(divt) {
	var dfs = divt.find(".separator");
	function findPreVisible(obj) {
		var op = obj.prev(":visible");
		if (op.length > 0) {
			return op;
		} else {
			return findPreVisible(obj.prev());
		}
	}

	if (dfs.length > 1) {
		dfs.each(function(i) {
			if (findPreVisible($(this)).is(".separator") && !$(this).prev().is(".separator")) {
				$(this).hide();
			} else {
				$(this).show();
			}
		});
	}
}

function selectBackgroudAll() {
	var selects = $grid.awsGrid("getSelectRowIndx");
	for (var i = 0; i < selects.length; i++) {
		var selectindex = selects[i];
		var $tr = $grid.awsGrid("getRow", {
			rowIndxPage : selectindex
		});
		selectBackgroud(false, $tr);
	}
}

function selectBackgroud(isRemove, $tr) {
	$tr = $($tr);
	if (isRemove) {
		var classname = $tr.attr("class");
		if (classname == null)
			return;
		if (classname.indexOf("ui-state-highlight") == -1 && classname.indexOf("ui-state-hover") == -1) {
			$tr.find("td").each(function() {
				var styleh = $(this).attr("style");
				if (styleh != null && $(this).attr("tempcolor") != null) {
					var bcolor = $(this).attr("tempcolor");
					this.style.backgroundColor = bcolor;
					$(this).removeAttr("tempcolor")
				}
			});
		}
	} else {
		$tr.find("td").each(function() {
			var styleh = $(this).attr("style");
			if (styleh != null && (styleh.indexOf("background-color") > -1 || styleh.indexOf("BACKGROUND-COLOR") > -1)) {
				var bcolor = $(this).css("background-color");
				$(this).attr("tempcolor", bcolor);
				this.style.backgroundColor = ""
			}
		});
	}
}

function changeColor(obj, isback) {
	if (isback) {
		$(obj).stop(true, false).animate({
			backgroundColor : "#fff"
		}, 300);
	} else {
		$(obj).stop(true, false).animate({
			backgroundColor : "rgba(149, 237, 149, 0.87)"
		}, 300);
	}
}

var viewMenuHeight;
function initSelectView() {
	var viewMenuDivObj = $("#viewMenuDiv");
	try{
		if (viewMenuDivObj.length < 1 || (parent != this && parent.viewType && parent.dwViewId && parent.viewType.indexOf("LayoutE") > -1)) {
			return;
		}
	}catch(e){
		
	}
	// 细节修复
	viewMenuDivObj.css({
		"max-width" : $("#simple-head").width() - $("#DWTitleIcon").parent().width() - 8,
		height :39 + ($.browser.isChrome ? 8 : 17)
	});
	var viewmenuObj = $("#viewmenu");
	var viewMenuDivWidth = viewMenuDivObj.width();
	var clientWidth = document.documentElement.clientWidth;
	if (viewmenuObj.length < 1) {
		viewMenuDivObj.css({
			right : 5,
			"height" : "39px",
			"background-color" : "#fff",
			display : ""
		});
		return;
	} else {
		viewMenuDivObj.css({
			left : clientWidth - viewMenuDivWidth - 2 - (viewmenuObj.length < 1 ? 0 : 3),
			height : 36,
			display : ""
		});
	}
	var viewMenuDivHeight = viewMenuDivObj.height();
	var offsettl = viewMenuDivObj.offset();
	var top = offsettl.top;
	var left = offsettl.left;
	var viewMenuWidth = viewmenuObj.width();
	viewMenuHeight = viewMenuHeight == null ? viewmenuObj.height() : viewMenuHeight;
	var maxHeight = $(window).height()-40;
	viewmenuObj.css({
		top : top + viewMenuDivHeight - 1,
		left : left,
		height : 0,
		overflow: "hidden",
		width : viewMenuDivWidth - 2
	});
	if(viewMenuHeight > maxHeight){
		viewmenuObj.css("overflow","auto");
	}
	$("#viewMenuDiv,#viewmenu").off("mouseover").mouseover(function() {
		viewmenuObj.show();
		viewmenuObj.stop(true, false).animate({
			height : viewMenuHeight > maxHeight ? maxHeight : viewMenuHeight
		}, 100);
	});
	$("#viewMenuDiv,#viewmenu").off("mouseout").mouseout(function() {
		viewmenuObj.stop(true, false).animate({
			height : 0
		}, 100, function() {
			viewmenuObj.hide();
		});
	});
}

function getSumData(totalsum) {
	var jas = {
		AWS_DW_FIXED_COLUMN_STYLE : {
			isT : true,
			color : "black"
		}
	};
	var jat = {
		AWS_DW_FIXED_COLUMN_STYLE : {
			isT : true,
			color : "black"
		}
	};
	var cs = gridobj.columnModel;
	for (var i = 0; i < cs.length; i++) {
		if (totalsum[cs[i].dataIndx] != null) {
			jas[cs[i].dataIndx] = totalsum[cs[i].dataIndx].sum;
			jat[cs[i].dataIndx] = totalsum[cs[i].dataIndx].total;
		}
	}
	return [ jas, jat ];
}
function getAllcolumnModel() {
	if (window.gridobj == null || window.gridobj.colModel == null) {
		return;
	}
	function findColumn(column) {
		for (var i = 0, size = column.length; i < size; i++) {
			var c = column[i];
			if (c.colModel) {
				findColumn(c.colModel)
			} else {
				gridobj.columnModel.push(c);
			}
		}
	}
	findColumn(gridobj.colModel);
}

function getReportCondition(){ // 返回报表查询条件
	var contemp = {};
	if(condition){
		contemp = JSON.parse(condition,true);
	} else {
		condition = "";//赋值空串，防null
		contemp.cond = {};
		contemp.cond.likeC = [];
		contemp.cond.likeC = contemp.cond.likeC != null ? contemp.cond.likeC : [];
	}
	urlCond = window.urlCondition;
	if(urlCond.length > 0){
		for (var i = 0; i < urlCond.length; i++) {
			var jo = urlCond[i];
			var jo1 = {
					Type : (jo.tp ? jo.tp : "text"),
					Compare : (jo.cp ? jo.cp : "="),
					Field : jo.fd,
					ConditionValue : (jo.cv ? jo.cv:""),
					url : true
			};
			contemp.cond.likeC.push(jo1);
		}
		return JSON.stringify(contemp);
	}
	return condition;
}