var DW_Encode_Column = {};
var scrollBarWidth = 0;
$(function () {
	backObj.initBackUrl();
});

// 初始化报表页面
function initReportPage() {
	$("#div_4").css("overflow", "auto");
	scrollBarWidth = getScrollBarWidth("div_4");
	if ($("#table_3 td").length == 0) { // 如果是空table，重置宽度
		$("#table_1").width(1);
		$("#div_1").parent().width(0);
		$("#table_3").width(1);
		$("#div_3").width(1);
	} else {
		if ($("#div_1").width() - $("#table_1").width() > scrollBarWidth) {
			$("#div_1").width($("#table_3").outerWidth());
		}
		if ($("#div_3").width() - $("#table_3").width() > scrollBarWidth) {
			$("#div_3").width($("#table_3").outerWidth());
		}
	}
	if ($("#div_2").outerWidth() - $("#table_2").width() > scrollBarWidth) {
		$("#div_2").outerWidth($("#table_2").width());
		$("#div_4").width($("#table_4").outerWidth() + scrollBarWidth);
	}
	if ($("#table_2").height() > $("#table_1").height()) {
		$("#table_1").height($("#table_2").height());
	} else {
		$("#table_2").height($("#table_1").height());
	}
	if ($("#table_4").height() == 0) { // 如果没有数据部分，确保标题可以滚动
		$("#div_2").css("overflow-x", "auto");
		$("#div_4").css("overflow", "auto");
	}
	if ($(".sum").length == 0) { // 没有合计，则给出底边
		$("#table_3 tr:last>td").css("border-bottom", "1px solid #DEDEDE");
		$("#table_4 tr:last>td").css("border-bottom", "1px solid #DEDEDE");
	}
	if (!isPrint) {
		if ($.browser.isFirefox || $.browser.isIE) {
			$("#div_2").height($("#table_2").outerHeight()); // 防止火狐浏览器下被滚动条撑高
		}
	}
	// 左右表格横向对齐，防止因为字体大小不一致引起的高度不一致
	for (k in reportData) {
		var trs = $("tr [rowId=" + k + "]");
		if (trs.length == 1) {
			break;
		}
		var lh = $(trs[0]).height();
		var rh = $(trs[1]).height();
		if (lh > rh) {
			$(trs[1]).height($(trs[0]).height());
			$(trs[0]).height($(trs[0]).height());
		} else if (rh > lh) {
			$(trs[0]).height($(trs[1]).height());
			$(trs[1]).height($(trs[1]).height());
		}
	}
	// 列锁
	$("#div_4").on("scroll", function () {
		$('#div_3').scrollTop($(this).scrollTop());
		$('#div_2').scrollLeft($(this).scrollLeft());
	});
	// 钻取
	$.each(columnAction, function (key, obj) {
		var tds = $("td[name='" + key + "']");
		tds.each(function (i, td) {
			if ($(td).hasClass("sum")) {
				return true;
			}
			var value = $(td).html();
			var title = columnAction[key].title ? columnAction[key].title : "";
			var span = $("<span title='" + title + "'>" + value + "</span>");
			span.off("click").on("click", function () {
				action(obj, $(this).parent().parent());
			});
			$(td).html(span);
		});
	});
	if (!isMobile) {
		//导出按钮的显示隐藏
		initExportNoButton();
	}
}

function resizeReport(gridHeight) {
	if (dwType == 2) {
		if (dwReportType == 1 || dwReportType == 2) {
			var maxWidth = $("#firstmainid").width() - 15; //总宽度
			$("#content_div").css("max-width", maxWidth);
			if ($("#center_Table").width() < maxWidth && $("#table_4").width() < $("#div_4").width()) {
				maxWidth = $("#center_Table").width() + 1;
			}
			if ($("#div_1").width() > 0) {
				if ($("#table_div").width() > $("#div_1").width()) {
					var div2MAXw = $("#table_div").width() - $("#div_1").width();
					if ($("#table_4").outerWidth() + scrollBarWidth > div2MAXw) {
						$("#div_4").outerWidth($("#table_4").outerWidth() + scrollBarWidth);
					}
				}
			}
			var lw = $("#div_1").width();
			var rw = maxWidth - lw;
			$("#div_1").parent().width(lw);
			$("#div_4").css("max-width", rw + "px");
			if ($("#table_4").outerWidth() + scrollBarWidth < rw) {
				$("#div_4").outerWidth($("#table_4").outerWidth() + scrollBarWidth);
			}
			var tempW = $("#div_4").width() - scrollBarWidth;
			if ($("#table_4").height() == 0) {
				$("#div_2").height($("#div_2").height() + scrollBarWidth);
				$("#div_1").height($("#div_2").height());
				tempW += scrollBarWidth;
			}
			if ($("#div_1").width() > 0) {
				var contentW = $("#table_div").width();
				if (contentW < $("#div_1").width()) {
					tempW = 60;
					$("#table_div").css("overflow-x", "auto");
					$("#center_Table").width($("#div_1").width() + 60);
					$("#table_4").width(20);
					$("#div_4").width(60);
					$("#div_4").css("max-width", "60px");
				}
			}
			$("#div_2").width(tempW);
			var left = $("#center_Table").offset().left - 5;
			var w = $("#div_1").width() + $("#div_2").width() - 2;
			$("#title").width(w).css("margin-left", left);
			$("#d_header").width(w).css("margin-left", left);
			$("#d_footer").width(w).css("margin-left", left);
			if (isPrint) {
				$("body").css("overflow-x", "hidden");
				$("#printPagDiv").width(width);
			} else {
				$("#dw_centerGrid").height(gridHeight + 12);
				var maxHeight = $("#dw_centerGrid").height() - 16; // 总高度
				maxHeight -= $("#title").outerHeight();
				maxHeight -= $("#toolbar").outerHeight();
				maxHeight -= $("#pagDiv").outerHeight();
				$("#content_div").height(maxHeight);
				if ($("#content_div").height() < maxHeight && $("#table_4").height() < $("#div_4").height()) {
					maxHeight = $("#content_div").height() + 10;
				}
				maxHeight = maxHeight - $("#d_header").outerHeight() - $("#d_footer").outerHeight();
				var h = maxHeight - $("#div_2").height();
				$("#div_4").outerHeight(h);
				// 不使用max-height，防止ie8进入兼容模式
				// if ($("#div_4").outerHeight() > h || ($("#div_4").outerHeight() < h && h < $("#table_4").outerHeight())) {
				// 	$("#div_4").outerHeight(h);
				// } else if (h > $("#table_4").outerHeight()) {
				// 	$("#div_4").css("height", "");
				// }
				$("#div_3").height($("#div_4").height() - scrollBarWidth).css("max-height", h + "px");
			}
			//设置序号字体大小（列锁时，如果序号字体大于td字体ie等浏览器会出现对不齐情况）
			var showNums = $("#table_3 .tac.index");
			if (showNums.length > 0) {
				var tdFirst = $("#table_3 tr:first td.tal:first");
				if (tdFirst.length > 0) {
					var numFontSize = showNums.eq(0).css("font-size");
					var tdFontSize = tdFirst.css("font-size");
					if (numFontSize.indexOf("px") > -1 && tdFontSize.indexOf("px") > -1) {
						if (numFontSize > tdFontSize) {
							showNums.css("font-size", tdFontSize);
						}
					}
				}
			}
		}
		if (dwReportType == 3 || dwReportType == 4) {
			$("#dw_centerGrid").height(gridHeight + 12);
			$("#firstmainid").css("padding-top", "0px");
			if (dwReportType == 4) {
				$("#pageFrame").height($("#dw_centerGrid").height() - 4);
			} else {
				window.dwChartBuilder.refreshChart();
			}
		}
		$("#viewMenuDiv .DW_view_select").focus();//定位菜单
		return;
	}
}

function getScrollBarWidth(id) {
	var noScroll, scroll, oDiv = document.createElement("DIV");
	oDiv.style.cssText = "position:absolute; top:-1000px; width:100px; height:100px; overflow:hidden;";
	noScroll = document.body.appendChild(oDiv).clientWidth;
	oDiv.style.overflowY = "scroll";
	scroll = oDiv.clientWidth;
	document.body.removeChild(oDiv);
	return noScroll - scroll;
}

//计算宽度高度
function autoWinSize() {
	var clientHeight = document.documentElement.clientHeight - 100;
	var clientWidth = document.documentElement.clientWidth * 0.85;
	var ex = getExplorer();
	var exheight = 24;
	if ("Firefox" == ex) {
		exheight += 10;
	}
	if ("IE" == ex) {
		exheight += 15;
	}
	if (clientWidth < 800) {
		clientWidth = 800;
	}
	if (clientWidth > 1000) {
		clientWidth = 1000;
	}
	if (clientHeight < 200) {
		clientHeight = 200;
	}
	if (clientHeight > 496) {
		clientHeight = 496 + exheight;
	}
	return {
		height: clientHeight,
		width: clientWidth
	};
}

function getExplorer() {
	var explorer = window.navigator.userAgent;
	if (isIE()) {
		return "IE";
	}
	//firefox
	else if (explorer.indexOf("Firefox") >= 0) {
		return "Firefox";
	}
	//Chrome
	else if (explorer.indexOf("Chrome") >= 0) {
		return "Chrome";
	}
	//Opera
	else if (explorer.indexOf("Opera") >= 0) {
		return "Opera";
	}
	//Safari
	else if (explorer.indexOf("Safari") >= 0) {
		return "Safari";
	}
}

function isIE() {
	if (!!window.ActiveXObject || "ActiveXObject" in window)
		return true;
	else
		return false;
}

function accDiv(arg1, arg2) {
	var t1 = 0, t2 = 0, r1, r2, n;
	try {
		t1 = arg1.toString().split(".")[1].length;
	} catch (e) {
		t1 = 0;
	}
	try {
		t2 = arg2.toString().split(".")[1].length;
	} catch (e) {
		t2 = 0;
	}
	with (Math) {
		r1 = Number(arg1.toString().replace(".", ""));
		r2 = Number(arg2.toString().replace(".", ""));
		n = Math.max(t1, t2);
		return (r1 / r2) * pow(10, t2 - t1);
	}
}

function accMul(arg1, arg2) {
	var t1 = 0, t2 = 0, r1, r2;
	try {
		t1 = arg1.toString().split(".")[1].length;
	} catch (e) {
		t1 = 0;
	}
	try {
		t2 = arg2.toString().split(".")[1].length;
	} catch (e) {
		t2 = 0;
	}
	with (Math) {
		r1 = Number(arg1.toString().replace(".", ""));
		r2 = Number(arg2.toString().replace(".", ""));
		return (r1 * r2) / pow(10, t2 + t1);
	}
}

function accAdd(arg1, arg2) {
	var t1 = 0, t2 = 0, m;
	try {
		t1 = arg1.toString().split(".")[1].length;
	} catch (e) {
		t1 = 0;
	}
	try {
		t2 = arg2.toString().split(".")[1].length;
	} catch (e) {
		t2 = 0;
	}
	with (Math) {
		m = Math.pow(10, Math.max(t1, t2));
		return (arg1 * m + arg2 * m) / m;
	}
}

function accSubtr(arg1, arg2) {
	var t1 = 0, t2 = 0, m, n;
	try {
		t1 = arg1.toString().split(".")[1].length;
	} catch (e) {
		t1 = 0;
	}
	try {
		t2 = arg2.toString().split(".")[1].length;
	} catch (e) {
		t2 = 0;
	}
	with (Math) {
		n = Math.max(t1, t2);
		m = Math.pow(10, n);
		return ((arg1 * m - arg2 * m) / m).toFixed(n);
	}
}

var backObj = {
	initBackUrl: function () {
		if (window.backUrl) {
			if ($("#backUrlDiv").is(":hidden")) {
				$("#backUrlDiv").show();
			}
			// 生成下钻路径
			var html = "";
			$.each(backUrl, function (i, obj) {
				html += "<span class='backUrl' onclick='backObj.goBack(this);'";
				html += " processGroupName='" + obj.processGroupName;
				html += "' processGroupId='" + obj.processGroupId;
				html += "' dwViewId='" + obj.dwViewId;
				html += "' index='" + obj.index;
				html += "'>" + obj.processGroupName;
				html += "</span>";
				if (i != backUrl.length - 1) {
					html += "<span class='arrow'>&raquo;</span>";
				}
			});
			$("#backUrlDiv").html(html);
		}
	},
	goBack: function (obj) { // 返回某一个下钻节点
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_DW_PORTAL&processGroupName=";
		url += "&processGroupId=" + $(obj).attr("processGroupId");
		url += "&dwViewId=" + $(obj).attr("dwViewId");
		//合并参数
		try {
			var params = backUrl[$(obj).attr("index")];
			var excludeKey = {
				sid: true,
				cmd: true,
				processGroupName: true,
				processGroupId: true,
				dwViewId: true,
				searchCond: true,
				condition: true,
			}
			var mapStr = [];
			for (var k in params) {
				if (!excludeKey[k]) {
					mapStr.push(k + "=" + params[k]);
				}
			}
			url += "&" + mapStr.join("&");
		} catch (e) {
			console.error(e)
		}
		var backcond = backUrl[$(obj).attr("index")].searchCond;
		backcond = backUrl[$(obj).attr("index")].condition;
		var backValue = function (ele, skey, tokey) {
			if (ele[skey] != null) {
				ele[tokey] = ele[skey];
			}
		}
		if (backcond != null) {
			try {
				var backSearch = JSON.parse(backcond);
				var likeC = backSearch.constructor === Array ? backSearch : backSearch.cond.likeC;
				for (var i = 0, size_i = likeC.length; i < size_i; i++) {
					var likeCElement = likeC[i];
					backValue(likeCElement, "ConditionValue", "cv");
					backValue(likeCElement, "Field", "fd");
					backValue(likeCElement, "Compare", "cp");
					backValue(likeCElement, "Type", "tp");
					delete likeCElement.ConditionValue;
					delete likeCElement.Field;
					delete likeCElement.Compare;
					delete likeCElement.Type;
					likeCElement.ignore = true;
				}
				url += "&condition=" + JSON.stringify(likeC);
			} catch (e) {
			}
		}
		url += "&backUrl=" + awsui.encode(backUrl.slice(0, $(obj).attr("index")));
		url = encodeURI(url);
		window.location = url;
	}
};

//列行为——报表
function action(columnAction, tr, reportParams) { // obj 为td或者a
	if (window.isMobile == null) {
		return; //后端预览时不支持点击
	}
	if (columnAction == null || isMobile) { //手机端暂时不支持钻取
		return;
	}
	//var tr = td ? td.parent() : null;
	var type = columnAction.type;
	if (type == "report") {
		var item = {
			processGroupId: processGroupId,
			dwViewId: dwViewId,
			processGroupName: window.viewName,
			condition: awsui.encode(urlCondition),
			index: backUrl.length
		};
		var newBackUrl = $.merge([], backUrl);
		var dataView = columnAction.dataView; // 报表
		var temp = dataView.split("|");
		var newProcessGroupId = temp[0];
		var newDwViewId = temp[1];
		var mapping = columnAction.mapping;
		var toCondition = [];
		$.each(mapping, function (i, item) {
			var source = item.source;
			var val;
			try {
				if (source.startWith("#")) { // 条件查询
					source = source.match(/#\[(\S*)\]/)[1];
					source = source.replace(".", "\\.").toUpperCase();
					if ($("#" + source).length == 0) {
						return true;
					}
					val = $("#" + source).val();
				} else if (source.startWith("$")) { // 父报表字段
					if (!tr) {
						//图表暂时只是值
						val = reportParams.value;
					} else {
						source = source.match(/\$\[(\S*)\]/)[1];
						var rowId = tr.attr("rowId");
						val = reportData[rowId][source];
					}
				} else if (source.startWith("%")) { // 常量包括@公式
					val = source.match(/%\[(.*)\]/)[1];
				} else {
					return true;
				}
			} catch (e) {
				return true;
			}
			var target = item.target;
			toCondition.push({
				fd: target,
				cv: val
			});
		});
		if (condition) {
			item.searchCond = condition
		}
		//合并页面的参数
		try {
			var params = decodeURIComponent(window.location.href).split("?")[1].split("&")
			var extendUrlParams = {};
			for (var i = 0, size_i = params.length; i < size_i; i++) {
				var numbers = params[i].split("=");
				extendUrlParams[numbers[0]] = numbers[1];
			}
			item = $.extend(extendUrlParams, item)
		} catch (e) {
			console.error(e)
		}
		newBackUrl.push(item);
		var backUrlStr = awsui.encode(newBackUrl);
		toCondition = awsui.encode(toCondition);
		if (columnAction.targetWindow == "new") {
			var url = encodeURI("./w?sid=" + $("#sid").val() + "&cmd=CLIENT_DW_PORTAL&processGroupName=&processGroupId=" + newProcessGroupId + "&dwViewId=" + newDwViewId + "&condition=" + toCondition + "&backUrl=" + backUrlStr);
			window.open(url);
		} else {
			var FrmAction = document.FrmAction;
			FrmAction.sid.value = $("#sid").val();
			FrmAction.processGroupId.value = newProcessGroupId;
			FrmAction.dwViewId.value = newDwViewId;
			FrmAction.condition.value = toCondition;
			FrmAction.backUrl.value = backUrlStr;
			FrmAction.submit();
		}
	} else if (type == "form") {
		var sid = $("#sid").val();
		var bindId = "";
		var boId = "";
		var rowId = tr.attr("rowId");
		if (columnAction.bindId) {
			bindId = reportData[rowId][columnAction.bindId];
			if (!bindId) {
				$.simpleAlert("无法找到流程实例ID", "warning", 2000);
				return;
			}
		} else if (columnAction.boId) {
			boId = reportData[rowId][columnAction.boId];
			if (!boId) {
				$.simpleAlert("无法找到BOID，请检查配置", "warning", 2000);
				return;
			}
		}
		var taskInstId;
		if (columnAction.taskInstId) {
			taskInstId = reportData[rowId][columnAction.taskInstId];
		}
		if (!taskInstId) {
			taskInstId = "";
		}
		var cmd = "CLIENT_REPORT_FORM_OPENPAGE";
		var url = "./w?sid=" + sid;
		url += "&cmd=" + cmd;
		url += "&bindId=" + bindId;
		url += "&dwId=" + dwId;
		url += "&dwViewId=" + dwViewId;
		url += "&boName=" + columnAction.boName;
		url += "&boId=" + boId;
		url += "&taskInstId=" + taskInstId;
		if (columnAction.formDefId) {
			url += "&formDefId=" + columnAction.formDefId;
		}
		url += "&action=" + columnAction.action;
		if (columnAction.targetWindow == "new") {
			window.open(url);
		} else {
			if (parent.$(".metro-main-frame").length == 0) {
				location.href = url;
			} else {
				parent.$("iframe[id=report-to-form-frame]").remove();
				var frm = parent.$(".metro-mainframe-panel:visible").find("iframe");
				var formFrm = frm.clone();
				formFrm.attr("id", "report-to-form-frame").attr("src", url);
				frm.after(formFrm);
				frm.hide();
			}
		}
	} else if (type == "url") {
		var url = columnAction.urlValue;
		if(tr){
			var rowId = tr.attr("rowId");
			if (url.indexOf("$[bindid]")) {
				var bindid = reportData[rowId]._BINDID || "";
				url = url.replace("$[bindid]", bindid);
			}
			if (url.indexOf("$[boid]")) {
				var boId = reportData[rowId].boId || "";
				url = url.replace("$[boid]", boId);
			}
			if (url.indexOf("$[") > 0) {
				url = url.replace(/\$\[(.*?)\]/g, function (a, b) {
					return reportData[rowId][$.trim(b)] || ""
				});
			}
		}
		if (columnAction.targetWindow == "new") {
			window.open(url);
		} else {
			location.href = url;
		}
	} else if (type == "event") {
		var eventValue = columnAction.eventValue;
		eval(eventValue);
	}
}

function getReportCondition() { // 返回报表查询条件
	var contemp = {};
	if (condition) {
		contemp = JSON.parse(condition, true);
	} else {
		condition = "";//赋值空串，防null
		contemp.cond = {};
		contemp.cond.likeC = [];
		contemp.cond.likeC = contemp.cond.likeC != null ? contemp.cond.likeC : [];
	}
	if (headOrder != null) {
		if (!condition) {
			condition = JSON.stringify({
				headOrder: headOrder
			})
		} else {
			var cond = JSON.parse(condition);
			cond.headOrder = headOrder
			condition = JSON.stringify(cond);
		}
		contemp.headOrder = headOrder; //表头排序
	}
	urlCond = window.urlCondition;
	if (urlCond.length > 0) {
		for (var i = 0; i < urlCond.length; i++) {
			var jo = urlCond[i];
			if (this.urlForIgnoreOnce) {
				if (jo.ignore) {
					continue; //钻取返回后的条件仅一次生效
				}
			}
			var fd = jo.fd || jo.Field;
			if (fd != null && fd.indexOf("OBJ_") > -1 && fd.length > 36) {
				continue;
			}
			var jo1 = {
				Type: (jo.tp ? jo.tp : "text"),
				Compare: (jo.cp ? jo.cp : "="),
				Field: jo.fd,
				ConditionValue: (jo.cv ? jo.cv : ""),
				url: true
			};
			if (contemp.cond.likeC) {
				contemp.cond.likeC.push(jo1);
			} else {
				contemp.cond.likeC = [jo1];
			}
		}
		this.urlForIgnoreOnce = true;
		return JSON.stringify(contemp);
	}
	return condition;
}

var HtmlUtil = {
	convertSpecialChar: function (value) {
		if (value != null && typeof value == "string") {
			return value.replace(/\n/g, "<br\>");
		}
	},
	encodeValue: function (dataIndx, value) {
		var encodeObj = window.DW_Encode_Column[dataIndx];
		if (encodeObj) {
			if (typeof encodeObj == "object") {
				if (encodeObj["default"] !== false) {
					value = this.htmlEncode(value);
				}
				if (encodeObj.func) {
					value = encodeObj.func(value);
				} else if (encodeObj.reg != null) {
					value = value.replace(encodeObj.reg, encodeObj.rep);
				}
			} else {
				value = this.htmlEncode(value);
			}
		}
		return value;
	},
	/*1.用浏览器内部转换器实现html转码*/
	htmlEncode: function (html) {
		//1.首先动态创建一个容器标签元素，如DIV
		var temp = document.createElement("div");
		//2.然后将要转换的字符串设置为这个元素的innerText(ie支持)或者textContent(火狐，google支持)
		(temp.textContent != undefined) ? (temp.textContent = html) : (temp.innerText = html);
		//3.最后返回这个元素的innerHTML，即得到经过HTML编码转换的字符串了
		var output = temp.innerHTML;
		temp = null;
		return output;
	},
	/*2.用浏览器内部转换器实现html解码*/
	htmlDecode: function (text) {
		//1.首先动态创建一个容器标签元素，如DIV
		var temp = document.createElement("div");
		//2.然后将要转换的字符串设置为这个元素的innerHTML(ie，火狐，google都支持)
		temp.innerHTML = text;
		//3.最后返回这个元素的innerText(ie支持)或者textContent(火狐，google支持)，即得到经过HTML解码的字符串了。
		var output = temp.innerText || temp.textContent;
		temp = null;
		return output;
	},
	/*3.用正则表达式实现html转码*/
	htmlEncodeByRegExp: function (str) {
		var s = "";
		if (str.length == 0) return "";
		s = str.replace(/&/g, "&");
		s = s.replace(/</g, "<");
		s = s.replace(/>/g, ">");
		s = s.replace(/ /g, " ");
		s = s.replace(/\'/g, "'");
		s = s.replace(/\"/g, "\"");
		return s;
	},
	/*4.用正则表达式实现html解码*/
	htmlDecodeByRegExp: function (str) {
		var s = "";
		if (str.length == 0) return "";
		s = str.replace(/&/g, "&");
		s = s.replace(/</g, "<");
		s = s.replace(/>/g, ">");
		s = s.replace(/ /g, " ");
		s = s.replace(/'/g, "\'");
		s = s.replace(/"/g, "\"");
		return s;
	}
}

function optimizeConfirm(option) {
	// var mask = $("#window-mask:visible");
	var isMode = true;
	// if ($("#window-mask:visible").length > 0) {
	// 	var newMask = mask.clone();
	//	isMode = false;
	// 	newMask.attr("id","dwCustom9587");
	// 	newMask.attr("name", "optimizeConfirm");
	// 	newMask.removeClass("window-mask");
	// 	newMask.addClass("dw-window-mask");
	// 	newMask.css("z-index", 555);
	// 	$("body").append(newMask);
	// }
	var newOption = $.extend({}, option, true);
	newOption.model = isMode;
	newOption.onConfirm = function () {
		option.onConfirm();
		$("#window-mask").css("z-index", 133);
	}
	newOption.onCancel = function () {
		if (option.onCancel) {
			option.onCancel();
		}
		$("#window-mask").css("z-index", 133);
	}
	newOption.onClose = function () {
		if (option.onClose) {
			option.onClose();
		}
		$("#window-mask").css("z-index", 133);
	}
	$.confirm(newOption);
	$("#window-mask").css({
		"z-index": 553
	});
}

var showRuleUtil = {
	formatMoney: function (s, leng) {
		s = parseFloat((s + "").replace(/[^\d\.-]/g, "")) + "";
		var l = s.split(".")[0].split("").reverse(),
			r = s.split(".")[1];
		var t = ""; // 整数部分
		for (i = 0; i < l.length; i++) {
			t += l[i] + ((i + 1) % 3 == 0 && (i + 1) != l.length ? "," : "");
		}
		s = t.split("").reverse().join("");
		if (leng != null) {
			s += ".";
			var arr = r ? r.split("") : [];
			var rl = leng;
			for (i = 0; i < rl; i++) {
				s += r ? (arr[i] ? arr[i] : "0") : "0";
			}
		}
		return s;
	}
}

function officeFilePreview(obj) {
	if (obj != null) {
		AWSFile.officeFilePreview(obj.url, obj.name, obj.groupValue, obj.repositoryName, obj.appId, obj.fileValue, 0, obj.copy, obj.print, obj.local);
	}
}

function getCurrentTitle(rowData, dataIndx) {
	if (window.customTitle) {
		return window.customTitle(rowData, dataIndx);
	}
	var value = getGridFieldValue(rowData, dataIndx);
	if (typeof value == "object") {
		if (value["codeInfo"] != null) {
			// 条形码
			return value["codeInfo"];
		}
		return value["value"] == null ? "" : value["value"];
	}
	return value;
}

/**  移动端dw列表和移动端报表视图使用
 *
 *
 * 渲染条形码或者二维码
 * @param id
 * @param configInfo 码信息
 * @param codeType  码类型  bCode 条形码 qrCode 二维码
 * @param showType  条形码显示类型 0显示码和文字  1显示码 2显示文字
 * @param positionType 条形码 文字显示位置 0 码上方  1码下方
 * @param copyType 条形码 文字是否允许复制  0允许 1不允许
 * @param width 码宽度
 * @param height 码高度
 */
var renderXcodeUI = function (id, configInfo, codeType, showType, positionType, copyType, width, height) {
	loadXcodeJs("../commons/js/jquery/scripts/ui/aws.qrcode.js");
	loadXcodeJs("../commons/js/jquery/scripts/ui/awsui.barcode.js");
	if (codeType == "qrCode") {
		//渲染二维码
		$("#" + id).qrcode({
			render: "canvas",
			text: configInfo,
			width: width,
			height: height
		});
	} else if (codeType == "bCode") {
		//渲染条形码
		var copyTxtFlag = false;
		if (copyType == "0") {
			copyTxtFlag = true;
		}
		if (showType == "0" || showType == "1") {
			var showHRIFlag = false;
			var barHeight = 50;
			if (showType == "0") {
				showHRIFlag = true;
			}
			var showPosition = "bottom";
			if (positionType == "0") {
				showPosition = "top";
			}
			var defaultOpt = {
				output: 'canvas',
				value: configInfo,
				type: "code128",
				barHeight: barHeight
			};
			var options = defaultOpt;
			if (showType == "0") {
				//只有当 显示码和文字时，加上文字相关设置
				options = $.extend(defaultOpt, {showHRI: showHRIFlag, copyTxt: copyTxtFlag, showPosition: showPosition});
			} else if (showType == "1") {
				options = $.extend(defaultOpt, {showHRI: showHRIFlag});
			}
			if (width != "auto" && width != "") {
				options = $.extend(defaultOpt, {width: width});
			}
			$("#" + id).barcode(options);
			//如果不设置用父容器宽度
			var pwidth = $("#" + id).parent().width();
			if ($("#" + id).find("canvas").width() > pwidth) {
				$("#" + id).find("canvas").remove();
				$("#" + id).find("div").remove();
				options = $.extend(defaultOpt, {width: pwidth});
				$("#" + id).barcode(options);
			}
		} else {
			$("#" + id).html(configInfo);
		}
	}
}
var loadXcodeJs = function (src) {
	if ($("script[src='" + src + "']").length > 0) {
		return;
	} else {
		var body = $("body");
		var script = $("<script>");
		$(script).attr('type', 'text/javascript');
		$(script).attr('src', src);
		$(body).append(script);
	}
}

function isNotNum(val, title) {
	var finalmax = "9223372036854775807";
	if (val != "" && val != null) {
		if (isNaN(val)) {
			title = title + " " + 必须为数字;
			$.simpleAlert(title, "info", 2000);
			return true;
		}
		var tempVal = val, tempArr = tempVal.split("."), tempLong = tempArr[0];
		if (tempLong.length > finalmax.length || (tempLong.length == finalmax.length && tempLong > finalmax)) {
			title = title + " " + 数值过大;
			$.simpleAlert(title, "info", 2000);
			return true;
		}
	}
}

//获取版本
function getIOSVersion() {
	var ver = (navigator.appVersion).match(/OS (\d+)_(\d+)_?(\d+)?/);
	if (ver == null) {
		return 9182; //让外部始终为false
	}
	ver = parseInt(ver[1], 10);
	return ver;
}