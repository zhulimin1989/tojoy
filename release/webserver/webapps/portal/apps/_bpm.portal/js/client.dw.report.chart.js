var dwChartBuilder = {
	option: {},
	events: null,
	delay: 100,
	extendJSON: "",
	seriesExtendJSON: [],
	once: true,
	refreshChart: function () {
		if (this.once) {
			// 如果页面加载后默认刷新调用
			dwChartBuilder.runDWChart();
		} else {
			if (this.timeFlag) {
				clearTimeout(this.timeFlag);
			}
			var that = this;
			this.timeFlag = setTimeout(function () {
				that.chart.resize();
			}, this.delay);
		}
	},
	runDWChart: function () {
		if (this.chart) {
			echarts.dispose(this.chart);
		}
		this.chart = echarts.init(document.getElementById("DW_Report_Div"));
		if (this.buildChartBefore) {
			this.buildChartBefore();
		}
		if (this.once) {
			// 初始化时执行一次
			// 处理图表继承参数
			this.extendJSON = unescape(this.extendJSON);
			if (this.extendJSON != "") {
				try {
					var temp;
					eval("temp = " + this.extendJSON);
					this.extendJSON = temp;
				} catch (e) {
					console.log(扩展出现问题请联系管理员);
				}
			}
			// 处理数据继承参数
			for (var i = 0, size = this.seriesExtendJSON.length; i < size; i++) {
				var extend = this.seriesExtendJSON[i];
				if (extend.extendJSON != null && extend.extendJSON != "") {
					try {
						var temp;
						eval("temp = " + unescape(extend.extendJSON));
						extend.extendJSON = temp;
					} catch (e) {
						console.log("扩展JSON出现问题，请联系管理员");
					}
				}
			}
			this.buildExtendJSON();
			this.changeToOptionObj(this.option);
			this.once = false;
		}
		var that = this;
		this.chart.on('click', function (params) {
			that.doEvent(params);
		});
		// try {
		// 	console.log(JSON.stringify(this.option));
		// } catch (e) {
		// }
		if (this.option.isDemo) {
			var msg = 字段未配置或已配置字段已失效请配置数据信息;
			msg = this.option.msgInfo ? this.option.msgInfo : msg;
			$.simpleAlert(msg, "info", 3000);
			var showMsg = "<div style='text-align: center;padding-top: 50px;font-size: 15px;'>" + msg + "</div>"
			$("#DW_Report_Div").html(showMsg);
			return;
		}
		if (window.setChartOption) {
			window.setChartOption(this.option);
		}
		this.chart.setOption(this.option);
		if (window.isMobile) {
			popWin.close();
		}
		if (this.option.noData) {
			$.simpleAlert(无可显示的数据, "info", "no");
			return;
		}
	},
	doEvent: function (params) {
		if (this.events != null) {
			var ids = params.seriesId.split("\0");//["","数据1","0"];
			var keynum = 0;
			var dwNodeNum;
			for (var i = 0, size = this.option.series.length; i < size; i++) {
				var ser = this.option.series[i];
				if (ids[1] == ser.name) {
					if ((keynum + "") == ids[2]) {
						dwNodeNum = ser.DWReportNodeIndex;
						break;
					} else {
						keynum++;
					}
				}
			}
			var event = this.events["event" + dwNodeNum];
			if (event) {
				var clickEvent = event["click"];
				if (clickEvent != null) {
					eval("var func = function(params,drillParams){" + clickEvent.val + "}");
					if (func(params, event["drill"])) {
						// 执行钻取
						if (typeof(window.action) == "function") {
							action(event["drill"], null, params);
						} else {
							console.log(设计时不支持钻取方法);
						}
					}
					return;
				}
				// 执行钻取
				if (typeof(window.action) == "function") {
					action(event["drill"], null, params);
				} else {
					console.log("设计时不支持钻取方法");
				}
			}
		}
	},
	changeToOptionObj: function (opt) {
		// 初始化执行一次或调用ajax时执行
		if (opt == null) {
			opt = this.option;
		}
		for (var i in opt) {
			var o = opt[i];
			if (typeof o == "object" && o != null) {
				if (o["isFunc"]) {
					var val = o["val"];
					var temp;
					eval("temp = " + val);
					opt[i] = temp;
				} else {
					this.changeToOptionObj(o);
				}
			}
		}
	},
	buildExtendJSON: function () {
		$.extend(true, this.option, this.extendJSON);
		for (var i = 0, size = this.seriesExtendJSON.length; i < size; i++) {
			var extend = this.seriesExtendJSON[i];
			if (extend.extendJSON != null) {
				for (var j = 0, sizej = this.option.series.length; j < sizej; j++) {
					var se = this.option.series[j];
					if (se.DWReportNodeIndex == i) {
						$.extend(true, se, extend.extendJSON);
					}
				}
			}
		}
	},
	queryReportDatas: function (condition) {
		condition = condition ? condition : "";
		var param = {
			cmd: "CLIENT_DW_DATA_CHARTJSON",
			sid: $("#sid").val(),
			appId: $("#appId").val(),
			dwViewId: dwViewId,
			processGroupId: processGroupId,
			condition: condition
		}
		if (!this.chart) {
			this.chart = echarts.init(document.getElementById("DW_Report_Div"));
		}
		this.chart.showLoading();
		var that = this;
		var p = {
			url: './jd',
			dataType: "JSON",
			data: param,
			alert: false,
			success: function (ro) {
				that.chart.hideLoading();
				if (ro.result == "ok") {
					if (ro.data.noData) {
						$.simpleAlert(无可显示的数据, "info", "no");
						return;
					}
					that.option = ro.data;
					that.buildExtendJSON();
					that.changeToOptionObj();
					that.runDWChart();
				} else {
					var msg = ro.msg;
					if (ro.data && ro.data.desc) {
						msg += "\n" + ro.data.desc;
					}
					$.simpleAlert(msg, "error", 2000);
				}
			}
		}
		awsui.ajax.request(p);
	}
}
var showChartDataView = {
	open: function () {
		var dialogdv = function () {
			$("#dataViewDialog").dialog({
				height: $(window).height() - 150,
				width: $(window).width() - 150,
				buttons: [{
					text: 关闭,
					handler: function () {
						$("#dataViewDialog").dialog("close");
					}
				}]
			});
			$("#showChartDataView").height($("#showChartDataView").parent().height() - 37);
		}
		if ($.trim($("#showChartDataView").html()) == "") {
			this.getDatas(dialogdv);
		} else {
			dialogdv();
		}
	},
	getDatas: function (fn) {
		condition = condition ? condition : "";
		var param = {
			cmd: "CLIENT_DW_DATA_CHARTVIEWJSON",
			sid: $("#sid").val(),
			appId: $("#appId").val(),
			dwViewId: dwViewId,
			processGroupId: processGroupId,
			condition: condition
		}
		dwChartBuilder.chart.showLoading();
		var that = this;
		var p = {
			url: './jd',
			dataType: "JSON",
			data: param,
			alert: false,
			success: function (ro) {
				dwChartBuilder.chart.hideLoading();
				if (ro.result == "ok") {
					if (ro.data.noData) {
						$.simpleAlert("无可显示的数据", "info", "no");
						return;
					}
					$("#showChartDataView").append(that.buildHtml(ro.data));
					if (fn) {
						fn();
					}
				} else {
					var msg = ro.msg;
					if (ro.data && ro.data.desc) {
						msg += "\n" + ro.data.desc;
					}
					$.simpleAlert(msg, "error", 2000);
				}
			}
		}
		awsui.ajax.request(p);
	},
	buildHtml: function (datas) {
		var html = "";
		for (var i = 0, size = datas.length; i < size; i++) {
			var data = datas[i];
			var title = data["title"];
			html += "<div class=\"dataViewTitle\">" + title + "</div>"
			var data = data["data"];
			html += "<table><colgroup>";
			if (data[0] != null) {
				for (var j = 0, sizej = data[0].length; j < sizej; j++) {
					html += "<col width='10%'/>";
				}
			}
			html += "</colgroup>";
			for (var j = 0, sizej = data.length; j < sizej; j++) {
				var dat = data[j];
				html += "<tr>"
				for (var m = 0; m < dat.length; m++) {
					var da = dat[m];
					var item = null;
					var value = null;
					html += "<td"
					if (typeof da == "string") {
						value = da;
					} else if (da != null) {
						item = da;
						value = da["value"];
					}
					if (j == 0) {
						html += " class=\"title\"";
					} else {
						html += " class=\"dvtd\"";
					}
					if (item != null) {
						// 跨行跨列
						if (item["mergeRow"] && item["mergeRow"] != 1) {
							var mergeRow = item["mergeRow"];
							html += " rowspan=\"" + mergeRow + "\"";
						}
						if (item["mergeColumn"] && item["mergeColumn"] != 1) {
							var mergeColumn = item["mergeColumn"];
							html += " colspan=\"" + mergeColumn + "\"";
						}
					}
					html += ">" + (value != null ? value : "");
					html += "</td>"
				}
				html += "</tr>"
			}
			html += "</table>"
		}
		return html;
	}
}
