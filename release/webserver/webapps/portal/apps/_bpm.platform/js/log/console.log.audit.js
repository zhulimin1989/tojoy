$(function() {
	//初始化日期
	$("#startTime").datepicker({dateFmt:"yyyy-MM-dd HH:mm:ss"});
	$("#endTime").datepicker({dateFmt:"yyyy-MM-dd HH:mm:ss"});
	var startTime = getBeforeDate(2);
	$("#startTime").val(startTime);
	initLayout();
	$("#q_area").removeClass("awsui-layout-head");
	initGrid();
	$(window).resize(function () {
		resizeHeader();
	});
	resizeHeader();
	
	$("#user").width($("#startTime").outerWidth());
	$("#ip").outerWidth($("#catalog").outerWidth());
    $("input[name='user']").address({
        filter: {
            "addressSetting": {
                "choiceType": "single",
                "delimiter": " ",
                "filterClass": "",
                "isDisplayMap": false,
                "isDisplayOtherMap": false,
				"layerFrom": "",
				"layerTo": "",
				"leafType": "user",
				"range": "department|position|role|team",
				"rootDetpId": ""
			},
			"addressType": "user",
			"isAdvMode": true,
			"sourceField": "UID",
			"targetField": "user"
		},
		maxRowNumber: 1 // div最大显示几行，大于0生效
	});
});

function resizeHeader() {
	var wid = window.innerWidth;
	if (wid <= 1024) {
		$("#q_area").css("height", '145px');
		$("#right").css("top", '145px');
	} else {
		$("#q_area").css("height", '125px');
		$("#right").css("top", '125px');
	}
}

//日期时间计算
function getBeforeDate(n) {
	var n = n;
	var d = new Date();
	var year = d.getFullYear();
	var mon = d.getMonth() + 1;
	var day = d.getDate();
	if (day <= n) {
		if (mon > 1) {
			mon = mon - 1;
		} else {
			year = year - 1;
			mon = 12;
		}
	}
	d.setDate(d.getDate() - n);
	year = d.getFullYear();
	mon = d.getMonth() + 1;
	day = d.getDate();
	s = year + "-" + (mon < 10 ? ('0' + mon) : mon) + "-" + (day < 10 ? ('0' + day) : day);
	return s + " 00:00:00";
}

function queryByTime() {
	initGrid();
}



function initLayout() {
	var options = {
		head : {
			target : "#q_area",
			height : "125px"
		},
		right : {
			target : "#right"
		}
	};
	$(window).layout(options);
}

function changeTypeV(obj){
	if(obj.value.indexOf('audit-')==0){
		$('#audittype').val(obj.value.substring(6));
	}else{
		$('#audittype').val('');
	}
	doQuery();
}
function doQuery() {
	$("#audit_grid").awsGrid("refreshDataAndView");
}

function readOnlyUI(ui){
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
	var dataCell = $.trim(data[rowIndx][colIndx]);
	if (colIndx == 'op') {
		$("<input id='id' readonly='readonly' class='aws-grid-editor-default' type='text'>").appendTo($cell).val(dataCell);
	} else {
		$("<textarea id='id' readonly='readonly' class='aws-grid-editor-default' type='text' style='height: 85%;width: 98%;'></textarea>").appendTo($cell).val(dataCell);
	}
}

function initGrid(){
	var obj = { 
			width : "99%",
			editable : true,
			height : $("#right").height() - 4,
			numberCell : false,
			topVisible : false,
			bottomVisible : true,
			wrap : true, 
			selectionModel : {
				type : "none",
				mode : "single"
			},
			scrollModel : {
				horizontal : false
			},
			rowClick: function( event, ui ) {
			}
		};

	obj.colModel = [{
		title : "级别",
		width : 42,
		editable : false,
		align : "center",
		cellStyles:"vertical-align: middle;",
		dataType : "string",
		dataIndx : "level",
		render : function(ui) {
			var r = ui.rowData;
			var v = r[ui.dataIndx];
			if (v == 5) {
				return "<span class='awsui-iconfont info' >&#58933;</span>";
			} else if (v == 7) {
				return "<span class='awsui-iconfont  warn'>&#58941;</span>";
			} else if (v == 9) {
				return "<span class='awsui-iconfont  error'>&#58927;</span>";
			}
		}
	}, {
		title : "主体",
		width: 90,
		sortable : false,
		editable : false,
		cellStyles:"vertical-align: middle;",
		align : "center",
		render: function (ui) {
			var rowData = ui.rowData;
			return rowData["sourceTitle"] == null ? rowData["source"] : ("<span title='" + rowData["source"] + "'>" + rowData["sourceTitle"] + "</span>");
		},
		dataType : "string",
		dataIndx : "source"
	}, {
		title : "操作时间",
		sortable : false,
		width : 140,
		cellStyles:"vertical-align: middle;",
		editable : false,
		align : "center",
		dataType : "string",
		dataIndx : "date"
	}, {
		title : "地点",
		sortable : false,
		width : 100,
		cellStyles:"vertical-align: middle;",
		editable : false,
		dataType : "string",
		align : "center",
		dataIndx : "ip"
	}, {
		title : "分类",
		sortable : false,
		width : 100,
		cellStyles:"vertical-align: middle;",
		editable : false,
		dataType : "string",
		dataIndx : "catalog"
	}, {
		title : "客体",
		cellStyles:"vertical-align: middle;",
		width : 220,
		sortable : false,
		dataType : "string",
		dataIndx : "auditObject",
		editor : readOnlyUI
	},{
        title : "操作",
        sortable : false,
		cellStyles:"vertical-align: middle;",
        width : 105,
        dataType : "string",
        dataIndx : "op",
        editor : readOnlyUI
    }, {
		title : "信息",
		cellStyles:"vertical-align: middle;",
		sortable : false,
		width : 465,
		dataType : "string",
		dataIndx : "info",
		editor : readOnlyUI
	}, {
		title: "状态",
		sortable: false,
		cellStyles: "vertical-align: middle;",
		width: 45,
		dataType: "string",
		dataIndx: "status",
		editor: readOnlyUI
	} ];
	
	var setLen = 0;
	var infoModel;
	var opUsers;
	var opUserUnqids;
	$.each(obj.colModel,function(ind, col){
		if(col.dataIndx!="info"){
			setLen+=col.width;			
		}else{
			infoModel=col;
		}
	});
	infoModel.width = $("#audit_grid").width() - setLen - 47;

	obj.dataModel = {
		location : "remote",
		sorting : "remote",
		paging : "remote",
		dataType : "JSON",
		method : "GET",
		curPage : 1, // 当前页
		rPP : 30, // 条数
		sortDir : "up", // 排序规则
		filterIndx : "",
		filterValue : "",
		getUrl : function() {
			return {
				url : "./jd",
				data : 'sid=' + sid + '&cmd=CONSOLE_LOG_AUDIT_DATA&q=' + encodeURIComponent(getQ()) + '&start=' + this.curPage + '&limit=' + this.rPP
			};
		},
		getData : function(jsonArray) {
			opUsers = jsonArray.data.opUsers;
			opUserUnqids = jsonArray.data.opUserUnqids;
			return {
				data: jsonArray.data.data,
				totalRecords: jsonArray.data.totalRecords,
				curPage: jsonArray.data.curPage
			};
		}
	};
	boGrid = $("#audit_grid").awsGrid(obj);

	$("#audit_grid").awsGrid({
		load: function (event, ui) {
			var data = ui.data;
			var logInfo = "";
			var logInfoId = "";
			$.each(data, function (indx, obj) {
				if (obj.isDistrotLog != undefined && obj.isDistrotLog) {
					if (obj.warnMsg == undefined && logInfo.length == 0) {
						logInfo = "日志[主体:" + (obj.sourceTitle == undefined ? "" : obj.sourceTitle) + ",操作时间:" + obj.date + ",地点:" + obj.ip + ",分类:" + obj.catalog + ",客体:" + obj.auditObject + ",操作:" + obj.op + "]被篡改";
						logInfoId = obj.id;
					}
				}
			});
			var al = function () {
				if (logInfo.length > 0) {
					var logInfoCookie = getCookie('logInfoId');
					if (logInfoCookie == null || logInfoCookie == undefined) {
						setCookie("logInfoId", logInfoId);
						$.simpleAlert(logInfo, "warning");
					} else {
						if (logInfoCookie.indexOf(logInfoId) < 0) {//cookie值记录的id与当前一个不同，则更新cookie,添加新的
							setCookie("logInfoId", logInfoCookie + "," + logInfoId);
							$.simpleAlert(logInfo, "warning");
						}
					}
				}
			}
			if (opUsers != undefined && opUsers.length > 0) {
				var opUserUnqidsCookie = getCookie('opUserUnqids');
				if (opUserUnqidsCookie == null || opUserUnqidsCookie == undefined) {
					setCookie("opUserUnqids", opUserUnqids);
					var opUserArr = opUsers.split(",");
					var newUserInfo = "";
					for (var i = 0; i < opUserArr.length; i++) {
						if (newUserInfo.indexOf(opUserArr[i]) < 0) {//新增加的log
							newUserInfo += opUserArr[i] + ',';
						}
					}
					if (newUserInfo.length > 0) {
						newUserInfo = newUserInfo.substring(0, newUserInfo.length - 1);
						$.simpleAlert("账户:" + newUserInfo + "口令校验信息匹配错误，请检查口令是否被篡改", "warning", 3000, {callback: al});
					}
				} else {
					if (opUserUnqidsCookie != opUserUnqids) {
						setCookie("opUserUnqids", opUserUnqids);
						var opUserIdArr = opUserUnqids.split(',');//更新cookie
						var opUserArr = opUsers.split(",");
						var newUserInfo = "";
						for (var i = 0; i < opUserIdArr.length; i++) {
							if (opUserUnqidsCookie.indexOf(opUserIdArr[i]) < 0 && newUserInfo.indexOf(opUserArr[i]) < 0) {//新增加的log
								newUserInfo += opUserArr[i] + ',';
							}
						}
						if (newUserInfo.length > 0) {
							newUserInfo = newUserInfo.substring(0, newUserInfo.length - 1);
							$.simpleAlert("账户:" + newUserInfo + "口令校验信息匹配错误，请检查口令是否被篡改", "warning", 3000, {callback: al});
						}
					} else {
						al();
					}
				}
			} else {
				al();
			}
		}
	});
}

function getQ(){
	var s = {};
	var id = ["startTime", "endTime", "user", "auditobj", "ip", "catalog", "info", "audittype"];
	$.each(id, function(i, o) {
		var v = $("#" + o).val();
		if (v != "") {
			s[id[i]] = v;
		}
	});
	id = [ "lchk0", "lchk1", "lchk2" ];
	var c = [];
	$.each(id, function(i, o) {
		var ck = $("#" + o).prop("checked");
		if (ck) {
			c.push($("#" + o).attr("value"));
		}
	});
	if (c.length > 0) {
		s["lv"] = c.join(',');
	}
	return awsui.encode(s);
}

function exportData() {
	var params = {
		q: getQ(),
		cmd: "CONSOLE_LOG_AUDIT_DATA_EXPORT",
		sid: sid,
		start: 1,
		limit: 50000
	};
	$.simpleAlert("正在导出", "loading", 3000, {model: true});
	disableAll();
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		data: params,
		dataType: "json",
		alert: false,
		success: function (ro) {
			enableAll();
			$.simpleAlert("close");
			if (ro.result == "ok") {
				$("#downFileFrame").attr("src", ro.msg);
			} else {
				$.simpleAlert(ro.msg, ro.result);
			}
		}
	});
}

function showCartogram() {
	var index = "showCartogram";
	var startTime = $("#startTime").val();
	var endTime = $("#endTime").val();
	var url = "./w?cmd=CONSOLE_LOG_AUDIT_SHOW_CARTOGRAM&sid=" + sid + "&startTime=" + startTime + "&endTime=" + endTime;
	var setting = {
		item: {
			title: "日志分析报表",
			index: index
		},
		contextMenu: true,
		contextMenuTarget: "contextMenu1",
		close: true
	};
	createViewTab(setting, parent.awsTabs_, index, url, "tabf_" + index);
}

function createViewTab(setting, tabUI, index, url, frameName) {
	var contentContainer = tabUI.tabContentPanel;
	if (contentContainer.find(".awsui-layout-iframe[index=" + index + "]").length) {
		tabUI.focusTab(index);
		return;
	}
	var html = $(
		"<iframe allowfullscreen='true' webkitallowfullscreen='true' name='"
		+ frameName
		+ "' index="
		+ index
		+ " class='awsui-layout-iframe' frameborder='0' height='100%' width='100%' src='"
		+ url + "'></iframe>").appendTo(contentContainer);
	tabUI.addTab(setting);
}