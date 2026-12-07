var cartoggramData;
var cartogramLvData;
var myChart2;
var myChart1;
$(document).ready(function () {
	//初始化日期
	// $(".chartcls").width(((window.innerWidth - 40) / 2));
	awsui.parse();
	var info = startTime + "-";
	$("#startTime").val(startTime);
	if (endTime != '') {
		$("#endTime").val(endTime);
		info += endTime;
	}
	var win = window.innerWidth-40;
	$("#ClassifyStatistics").css("min-width", win + "px");
	$("#logDate")[0].innerText = info;
	getLogDatas();
	initGrid();
	resizeHeader();
	$(window).resize(function () {
		resizeHeader();
	});
});

function _scrollTo(id) {
	var _id = document.getElementById(id);
	window.scrollTo(0, (_id.offsetTop - 73));
}
function resizeHeader() {
	var wid = window.innerWidth;
	if (wid <= 1200) {
		var css1 = {
			float: 'left',
			marginTop: '-1px',
			marginLeft: '19px',
			marginBottom: '3px'
		}
		$("#topLink").css(css1);
		$("#content").css("padding-top", '83px');
		// $("#ClassifyStatistics").height(1000);
	} else {
		var css1 = {
			float: 'right',
			marginTop: '4px',
			marginLeft: '0px',
			marginBottom: '0px'
		}
		$("#topLink").css(css1);
		$("#content").css("padding-top", '60px');
	}
}

//获取日志数据
function getLogDatas() {
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		data: {
			cmd: "CONSOLE_LOG_AUDIT_SHOW_CARTOGRAM_DATA",
			sid: sid,
			q: getQ()
		},
		dataType: "json",
		alert: false,
		success: function (ro) {
			cartoggramData = ro.data.cartoggramData;
			cartogramLvData = ro.data.cartogramLvData;
			$("#logDate")[0].innerText = ro.data.logtime;
			initPie();
		}
	});
}

function queryByTime() {
	getLogDatas();
	initGrid();
}

function getQ() {
	var s = {};
	s["startTime"] = $("#startTime").val();
	s["endTime"] = $("#endTime").val();
		s["audittype"] = '0';
	return awsui.encode(s);
}

function getlvQ(lv) {
	var s = {};
	s["startTime"] = $("#startTime").val();
	s["endTime"] = $("#endTime").val();
	s["audittype"] = '0';
	s["lv"] = lv;
	return awsui.encode(s);
}

function doQuery() {
	startTime = $("#startTime").val();
	endTime = $("#endTime").val();
	getLogDatas();
	initGrid();
}

function initPie() {
	var legendData = ["平台升级", "账户冻结", "越权访问", "用户会话", "组织服务", "业务建模", "调度服务", "连接服务", "运行管理", "应用管理", "导航服务", "工具附加", "日志审计", "附件上传", "工作台", "其他"];
	var radius = '40%';
	if (window.innerWidth <= 770) {
		radius = '20%';
	}
	
	var option = {
		title: {
			text: '日志分类统计图',
			subtext: '按日志类型分类统计',
			x: 'center'
		},
		tooltip: {
			trigger: 'item',
			formatter: "{a} <br>{b} : {c} ({d}%)"
		},
		legend: {
			orient: 'vertical',
			x: 'left',
			data: legendData
		},
		toolbox: {
			show: false,
			feature: {}
		},
		calculable: true,
		series: [
			{
				name: '访问来源',
				type: 'pie', //饼图
				radius: radius,
				center: ['50%', '60%'],
				data: cartoggramData
			}
		]
	};
	if (window.innerWidth <= 1200) {
		option.legend = null;
	}
	myChart1 = echarts.init(document.getElementById('main'));
	myChart1.setOption(option);
	var lvlegendData = ["错误日志", "警告日志", "普通日志"];
	var optionlv = {
		title: {
			text: '日志级别统计图',
			subtext: '按日志级别分类统计',
			x: 'center'
		},
		tooltip: {
			trigger: 'item',
			formatter: "{a} <br>{b} : {c} ({d}%)"
		},
		legend: {
			orient: 'vertical',
			x: 'left',
			data: lvlegendData
		},
		toolbox: {
			show: false,
			feature: {}
		},
		calculable: true,
		series: [
			{
				name: '访问来源',
				type: 'pie', //饼图
				radius: radius,
				center: ['60%', '60%'],
				data: cartogramLvData
			}
		]
	};
	if (window.innerWidth <= 1200) {
		optionlv.legend = null;
	}
	myChart2 = echarts.init(document.getElementById('maintwo'));
	myChart2.setOption(optionlv);
}

function initGrid() {
	var obj = {
		width: "100%",
		editable: true,
		height: 300,
		numberCell: false,
		topVisible: false,
		bottomVisible: true,
		wrap: true,
		selectionModel: {
			type: "none",
			mode: "single"
		},
		scrollModel: {
			horizontal: true
		}
	};
	obj.colModel = [{
		title: "序号",
		width: 40,
		editable: false,
		align: "center",
		dataType: "string",
		dataIndx: "order",
		render: function (ui) {
			var r = ui.rowData;
			var v = r[ui.dataIndx];
			return ui.rowIndx + 1;
		}
	}, {
		title: "主体",
		width: 120,
		sortable: false,
		editable: false,
		align: "center",
		render: function (ui) {
			var rowData = ui.rowData;
			return rowData["sourceTitle"] == null ? rowData["source"] : ("<span title='" + rowData["source"] + "'>" + rowData["sourceTitle"] + "</span>");
		},
		dataType: "string",
		dataIndx: "source"
	}, {
		title: "操作时间",
		sortable: false,
		width: 130,
		editable: false,
		align: "center",
		dataType: "string",
		dataIndx: "date"
	}, {
		title: "地点",
		sortable: false,
		width: 90,
		editable: false,
		dataType: "string",
		align: "center",
		dataIndx: "ip"
	}, {
		title: "分类",
		sortable: false,
		width: 150,
		editable: false,
		dataType: "string",
		align: "center",
		dataIndx: "catalog"
	}, {
		title: "客体",
		width: 150,
		sortable: false,
		dataType: "string",
		align: "center",
		dataIndx: "auditObject"
	}, {
		title: "操作",
		sortable: false,
		width: 75,
		dataType: "string",
		align: "center",
		dataIndx: "op"
	}, {
		title: "信息",
		sortable: false,
		width: 450,
		dataType: "string",
		align: "left",
		dataIndx: "info"
	}];
	obj.dataModel = {
		location: "remote",
		sorting: "remote",
		paging: "remote",
		dataType: "JSON",
		method: "GET",
		curPage: 1, // 当前页
		rPP: 10, // 条数
		sortDir: "up", // 排序规则
		filterIndx: "",
		filterValue: "",
		getUrl: function () {
			return {
				url: "./jd",
				data: 'sid=' + sid + '&cmd=CONSOLE_LOG_AUDIT_DATA&q=' + encodeURIComponent(getlvQ(5)) + '&start=' + this.curPage + '&limit=' + this.rPP
			};
		},
		getData: function (jsonArray) {
			$("#commnNum")[0].innerText = "（" + jsonArray.data.totalRecords + "个）";
			return {
				data: jsonArray.data.data,
				totalRecords: jsonArray.data.totalRecords,
				curPage: jsonArray.data.curPage
			};
		}
	};
	boGrid = $("#lv5Grid").awsGrid(obj);

	obj.dataModel = {
		location: "remote",
		sorting: "remote",
		paging: "remote",
		dataType: "JSON",
		method: "GET",
		curPage: 1, // 当前页
		rPP: 10, // 条数
		sortDir: "up", // 排序规则
		filterIndx: "",
		filterValue: "",
		getUrl: function () {
			return {
				url: "./jd",
				data: 'sid=' + sid + '&cmd=CONSOLE_LOG_AUDIT_DATA&q=' + encodeURIComponent(getlvQ(7)) + '&start=' + this.curPage + '&limit=' + this.rPP
			};
		},
		getData: function (jsonArray) {
			$("#warnNum")[0].innerText = "（" + jsonArray.data.totalRecords + "个）";
			return {
				data: jsonArray.data.data,
				totalRecords: jsonArray.data.totalRecords,
				curPage: jsonArray.data.curPage
			};
		}
	};
	boGrid = $("#lv7Grid").awsGrid(obj);
	obj.dataModel = {
		location: "remote",
		sorting: "remote",
		paging: "remote",
		dataType: "JSON",
		method: "GET",
		curPage: 1, // 当前页
		rPP: 10, // 条数
		sortDir: "up", // 排序规则
		filterIndx: "",
		filterValue: "",
		getUrl: function () {
			return {
				url: "./jd",
				data: 'sid=' + sid + '&cmd=CONSOLE_LOG_AUDIT_DATA&q=' + encodeURIComponent(getlvQ(9)) + '&start=' + this.curPage + '&limit=' + this.rPP
			};
		},
		getData: function (jsonArray) {
			$("#errNum")[0].innerText = "（" + jsonArray.data.totalRecords + "个）";
			return {
				data: jsonArray.data.data,
				totalRecords: jsonArray.data.totalRecords,
				curPage: jsonArray.data.curPage
			};
		}
	};
	boGrid = $("#lv9Grid").awsGrid(obj);
}