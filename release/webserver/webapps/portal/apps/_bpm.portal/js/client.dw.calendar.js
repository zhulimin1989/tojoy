;(function ($) {
	//所有内存月都是-1的
	this.DWCalendar = function (option) {
		this.monIsFirst = false;
		this.notCurToMonth = true; //不是本月天点击后跳转【上/下】个月
		if (option) {
			this.monIsFirst = option.monIsFirst != null ? option.monIsFirst : this.monIsFirst;
			this.target = option.target;
			this.customSetPoints = option.customSetPoints;
			this.dayClick = option.dayClick;
		}
		var that = this;
		//this.opts = $.extend({}, this.option, option);
		var finalConst = this.finalConst;
		this.clickEvent = window.isMobile ? "tap" : "click";
		//默认执行
		if (this.monIsFirst) {
			var f = null;
			for (var i = 0, size_i = finalConst.weekStr.length; i < size_i; i++) {
				if (i == 0) {
					f = finalConst.weekStr[i];
				}
				if (i == size_i - 1) {
					finalConst.weekStr[i] = f;
					break;
				}
				finalConst.weekStr[i] = finalConst.weekStr[i + 1];
			}
		}
		var date = new Date();
		var year = date.getFullYear();
		var month = date.getMonth();
		var day = date.getDate();
		this.today = this.curDay = [year, month, day];
		this.buildCalendar({
			y: year,
			m: month,
			d: day
		});
	};
	this.DWCalendar.prototype = {
		finalConst: {
			monthDay: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
			weekStr: ["日", "一", "二", "三", "四", "五", "六"],
			M_LINES: 6,
			W_COLUMNS: 7
		},
		resize: function (opt) {
			this.target.css({
				width: opt.width,
				height: opt.height
			})
		},
		goToMonth: function (num, obj) {
			var m = this.curDay[1] + num, y = this.curDay[0];
			this.refreshDays({
				y: m < 0 ? (y - 1) : (m > 11 ? y + 1 : y),
				m: m < 0 ? 11 : (m > 11 ? 0 : m),
				d: this.curDay[2]
			});
		},
		selYear: function (y) {
			this.refreshDays({
				y: y,
				m: this.curDay[1],
				d: this.curDay[2]
			})
		},
		selMonth: function (m) {
			this.refreshDays({
				y: this.curDay[0],
				m: m,
				d: this.curDay[2]
			})
		},
		buildCalendar: function (obj) {
			if (isMobile) {
				typeof DWDesigner == "undefined"
				this.resize({
					width: typeof DWDesigner == "undefined" ? ($(window).width() - 20) : "auto"
				});
			} else {
				this.resize({
					width: 380
				});
			}
			var html = this.buildTool(obj);
			html += this.buildBody(obj);
			this.target.html(html);
			this.bindCalendarEvent();
			this.setPoints();
		},
		bindCalendarEvent: function () {
			var target = this.target, that = this;
			target.find(".arrow-next").on(this.clickEvent, function (e) {
				that.goToMonth(1, $(this));
				e.stopPropagation();
				e.preventDefault();
				return false;
			});
			target.find(".arrow-prev").on(this.clickEvent, function (e) {
				that.goToMonth(-1, $(this));
				e.stopPropagation();
				e.preventDefault();
				return false;
			});
			target.find(".today").on(this.clickEvent, function (e) {
				if (that.curDay[1] == that.today[1] && that.curDay[0] == that.today[0]) {
					return;
				}
				that.refreshDays({
					y: that.today[0],
					m: that.today[1],
					d: that.today[2]
				})
				e.stopPropagation();
				e.preventDefault();
				return false;
			});
			target.find(".selYear").on(this.clickEvent, function (e) {
				that.popSelect("year");
				e.stopPropagation();
				e.preventDefault();
				return false;
			});
			target.find(".selMonth").on(this.clickEvent, function (e) {
				that.popSelect("month");
				e.stopPropagation();
				e.preventDefault();
				return false;
			});
			this.bindDaysEvent();
		},
		bindDaysEvent: function () {
			var tds = this.target.find("td[date]");
			var that = this;
			tds.on(this.clickEvent, function (e) {
				that.selDay = $(this).attr("date").split("-");
				var difference = that.selDay[1] - that.curDay[1];
				if (difference == 0 || !that.notCurToMonth) {
					tds.removeClass("select");
					$(this).addClass("select");
				} else {
					that.refreshDays({
						y: parseInt(that.selDay[0], 10),
						m: parseInt(that.selDay[1], 10),
						d: parseInt(that.selDay[2], 10)
					});
				}
				if (that.dayClick) {
					that.dayClick(that.selDay);
				}
				e.stopPropagation();
				e.preventDefault();
				return false;
			})
		},
		buildTool: function (obj) {
			//生成工具条
			var html = ["<div class='tool'>"];
			html.push("<table>");
			html.push("<tr>");
			html.push("<td><div class='first'><span class='selYear'>" + obj.y + "年</span><span class='selMonth'>" + (obj.m + 1) + "月</span></div></td>");
			html.push("<td><div class='second'>");
			html.push("<div class=\"arrowr\"><span class=\"awsui-iconfont arrow-prev\">&#xe715;</span><span class=\"awsui-iconfont arrow-next\">&#xe717;</span></div><div class='today'>今</div>");
			html.push("</div></td>");
			html.push("</tr>");
			html.push("</table>");
			html.push("<div class='selectItems'></div>");
			html.push("</div>");
			return html.join("");
		},
		buildBody: function (obj) {
			var html = this.buildDays(obj);
			//生成body
			return "<table class='cbody'>" + html + "</table>"
		},
		buildTitle: function (obj) {
			var html = ["<tr>"];
			for (var i = 0, size_i = this.finalConst.weekStr.length; i < size_i; i++) {
				var weekStrElement = this.finalConst.weekStr[i];
				html.push("<th class='ct'>");
				html.push(weekStrElement);
				html.push("</th>");
			}
			html.push("</tr>");
			return html.join("");
		},
		buildDays: function (obj) {
			this.curDay = [obj.y, obj.m, obj.d];
			var dates = this.dates = this.buildMonthData(obj);
			var html = [this.buildTitle()];
			for (var i = 0, size_i = dates.length; i < size_i; i++) {
				var date = dates[i];
				html.push("<tr>");
				for (var j = 0, size_j = date.length; j < size_j; j++) {
					html.push(this.buildDayNum(date[j], obj));
				}
				html.push("</tr>");
			}
			return html.join("");
		},
		buildDayNum: function (obj, cur) {
			var y = obj.y, m = obj.m, d = obj.d, html = [];
			var selday = this.selDay != null && this.selDay[0] == y && this.selDay[1] == m && this.selDay[2] == d; //已选中天
			var today = this.today; //今日
			html.push("<td width='14.2857%' class='" + (selday ? " select" : "") + (cur.m != m ? " dark" : "") + ((today[0] == y && today[1] == m && today[2] == d) ? " cur" : "") + "' date='" + y + "-" + m + "-" + d + "'>");
			html.push("<div class='cdaynum'>");
			html.push("<div class='cdayt'><div class='cdayn'>" + d + "</div>");
			html.push("<div class='cdayc'>" + this.tool.getLunarCalendar(obj) + "</div>");
			//if (this.points[y + "-" + (m + 1) + "-" + d]) {
			var zeroFilling = function (num) {
				return num < 10 ? ("0" + num) : num + ""
			}
			var buildDay = function (y, m, d) {
				return y + "-" + zeroFilling(m + 1) + "-" + zeroFilling(d)
			}
			if (isMobile) {
				//html.push("<div class='point'><svg  ><use xlink:href=\"#icon-point\"/></svg></div>");
				html.push("<div class='point' id='point_" + buildDay(y, m, d) + "' style='display:none;'>●</div>");
			} else {
				html.push("<div class='point'id='point_" + buildDay(y, m, d) + "' style='display:none;'>●</div>");
			}
			//}
			html.push("</div>");
			html.push("</div>");
			html.push("</td>");
			return html.join("")
		},
		setPoints: function () {
			if (this.customSetPoints) {
				this.customSetPoints(this);
				for (d in this.points) {
					this.target.find("#point_" + d).show();
				}
			}
		},
		refreshDays: function (obj) {
			var firstObj = this.target.find(".first");
			firstObj.find(".selYear").text(obj.y + "年");
			firstObj.find(".selMonth").text(obj.m + 1 + "月");
			this.target.find("table.cbody").html(this.buildDays(obj));
			this.bindDaysEvent();
			this.setPoints();
		},
		buildMonthData: function (obj) {
			var y = obj.y, m = obj.m, d = obj.d;
			this.finalConst.monthDay[1] = this.isLeapYear(y) ? 29 : 28;
			var date = new Date(y, m, 1);
			var week = date.getDay();
			if (this.monIsFirst) {
				week = week > 0 ? (week - 1) : this.finalConst.M_LINES
			}
			var day = date.getDate();
			var prevmDays = this.finalConst.monthDay[m - 1]; //上个月总天数
			if (m - 1 < 0) {
				prevmDays = this.finalConst.monthDay[11]
			}
			var curmDays = this.finalConst.monthDay[m];//当前月总天数
			var days = [];
			var nextMonthFlag = {i: -1, j: -1}; //用于标记最后2行或一行情况
			for (var i = 0; i < this.finalConst.M_LINES; i++) {
				var weeks = [];
				var prevLineDay = i > 0 ? days[i - 1][this.finalConst.W_COLUMNS - 1].d : -1; //上一行的最后日期
				for (var j = 0; j < this.finalConst.W_COLUMNS; j++) {
					if (i == 0) {
						//第一行
						if (j < week) {
							weeks[j] = {
								y: m - 1 < 0 ? y - 1 : y,
								m: m - 1 < 0 ? 11 : m - 1,
								d: prevmDays + j - week + 1
							};
						} else {
							weeks[j] = {
								y: y,
								m: m,
								d: j - week + 1
							}
						}
					} else {
						var nday = prevLineDay + j + 1;
						if (nday <= curmDays && nextMonthFlag.i == -1) {
							//中间行
							weeks[j] = {
								y: y,
								m: m,
								d: nday
							}
							if (weeks[j] == d) {
								weeks[j].sel = true;
							}
						} else {
							//最后一行或二行
							if (nextMonthFlag.i == -1) {
								nextMonthFlag.i = i;
								nextMonthFlag.j = j;
							}
							weeks[j] = {
								y: m + 1 > 11 ? y + 1 : y,
								m: m + 1 > 11 ? 0 : m + 1,
								d: nextMonthFlag.i == i ? (j - nextMonthFlag.j + 1) : nday
							}
						}
					}
				}
				days[i] = weeks;
			}
			return days;
		},
		isLeapYear: function (year) {
			if (((year % 4) == 0) && ((year % 100) != 0) || ((year % 400) == 0)) {
				return true;
			}
			return false;
		},
		buildSelect: function (ps, type) {
			var t = 1, textLable = "月", curT = this.curDay[1] + 1, isY = false;
			if (type == "year") {
				t = this.today[0] - 6;
				textLable = "年";
				isY = true;
				curT = this.curDay[0];
			}
			var html = [];
			html.push("<div class='itemtitle'><span class='sel2Y" + (isY ? " select" : "") + "'>" + this.curDay[0] + "年</span><span class='sel2M" + (isY ? "" : " select") + "'>" + (this.curDay[1] + 1) + "月</span>" + "<div class='bline'/></div>");
			html.push("<table name='selMtd'>");
			for (var i = 0; i < 12; i++, t++) {
				var x = [i];
				if (i % 3 == 0) {
					html.push("<tr>");
				}
				html.push("<td  class='" + (curT == t ? "select" : "") + "'>" + t + textLable + "</td>");
				if (i % 3 == 2) {
					html.push("</tr>");
				}
			}
			html.push("</table>");
			ps.html(html.join(""));
			var that = this;
			ps.find(".sel2Y").on(this.clickEvent, function (e) {
				if ($(this).hasClass("select")) {
					return;
				}
				that.buildSelect(ps, "year");
				e.stopPropagation();
				e.preventDefault();
				return false;
			});
			ps.find(".sel2M").on(this.clickEvent, function (e) {
				if ($(this).hasClass("select")) {
					return;
				}
				that.buildSelect(ps, "month");
				e.stopPropagation();
				e.preventDefault();
				return false;
			});
			ps.find("table[name=selMtd] td").on(this.clickEvent, function (e) {
				if ($(this).hasClass("select")) {
					return;
				}
				var num = parseInt($(this).text(), 10);
				if (isY) {
					that.selYear(num);
				} else {
					that.selMonth(num - 1);
				}
				popWin.close({
					target: ps
				});
				e.stopPropagation();
				e.preventDefault();
				return false;
			});
		},
		popSelect: function (type) {
			var ps = this.target.find(".selectItems");
			this.buildSelect(ps, type);
			if (ps.is("div:hidden")) {
				popWin.open({
					target: ps,
					callback: function () {
						//svgObj.css("fill", "#3091f4");
					},
					closecallback: function () {
					}
				});
			} else {
				popWin.close({
					target: ps
				});
			}
		},
		tool: {
			getLunarCalendar: function (obj) {
				var date = new Date();
				date.setFullYear(obj.y);
				date.setMonth(obj.m);
				date.setDate(obj.d);
				var s = this.SolarTerm(date), k = this.solar2lunar(obj.y, obj.m, obj.d, date), c = k.IDayCn == "初一" ? k.IMonthCn : k.IDayCn;
				return s != "" && s != null ? s : c;
			},
			solar2lunar: function (y, m, d, objDate) {
				if (y < 1900 || y > 2100) {
					return "";
				}//年份限定、上限
				if (y == 1900 && m == 1 && d < 31) {
					return "";
				}//下限
				if (!y) { //未传参  获得当天
					objDate = new Date();
				}
				var i, leap = 0, temp = 0;
				//修正ymd参数
				var y = objDate.getFullYear(), m = objDate.getMonth() + 1, d = objDate.getDate();
				var offset = (Date.UTC(objDate.getFullYear(), objDate.getMonth(),
					objDate.getDate()) - Date.UTC(1900, 0, 31)) / 86400000;
				for (i = 1900; i < 2101 && offset > 0; i++) {
					temp = this.lYearDays(i);
					offset -= temp;
				}
				if (offset < 0) {
					offset += temp;
					i--;
				}
				//农历年
				var year = i;
				var leap = this.leapMonth(i); //闰哪个月
				var isLeap = false;
				//效验闰月
				for (i = 1; i < 13 && offset > 0; i++) {
					//闰月
					if (leap > 0 && i == (leap + 1) && isLeap == false) {
						--i;
						isLeap = true;
						temp = this.leapDays(year); //计算农历闰月天数
					} else {
						temp = this.monthDays(year, i);//计算农历普通月天数
					}
					//解除闰月
					if (isLeap == true && i == (leap + 1)) {
						isLeap = false;
					}
					offset -= temp;
				}
				if (offset == 0 && leap > 0 && i == leap + 1)
					if (isLeap) {
						isLeap = false;
					} else {
						isLeap = true;
						--i;
					}
				if (offset < 0) {
					offset += temp;
					--i;
				}
				//农历月
				var month = i;
				//农历日
				var day = offset + 1;
				return {
					'IMonthCn': (isLeap ? "\u95f0" : '') + this.toChinaMonth(month),
					'IDayCn': this.toChinaDay(day)
				};
			},
			lunarInfo: [0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2,//1900-1909
				0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977,//1910-1919
				0x04970, 0x0a4b0, 0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970,//1920-1929
				0x06566, 0x0d4a0, 0x0ea50, 0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950,//1930-1939
				0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557,//1940-1949
				0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5b0, 0x14573, 0x052b0, 0x0a9a8, 0x0e950, 0x06aa0,//1950-1959
				0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0,//1960-1969
				0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b6a0, 0x195a6,//1970-1979
				0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46, 0x0ab60, 0x09570,//1980-1989
				0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x055c0, 0x0ab60, 0x096d5, 0x092e0,//1990-1999
				0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5,//2000-2009
				0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930,//2010-2019
				0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260, 0x0ea65, 0x0d530,//2020-2029
				0x05aa0, 0x076a3, 0x096d0, 0x04bd7, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45,//2030-2039
				0x0b5a0, 0x056d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0,//2040-2049
				0x14b63, 0x09370, 0x049f8, 0x04970, 0x064b0, 0x168a6, 0x0ea50, 0x06b20, 0x1a6c4, 0x0aae0,//2050-2059
				0x0a2e0, 0x0d2e3, 0x0c960, 0x0d557, 0x0d4a0, 0x0da50, 0x05d55, 0x056a0, 0x0a6d0, 0x055d4,//2060-2069
				0x052d0, 0x0a9b8, 0x0a950, 0x0b4a0, 0x0b6a6, 0x0ad50, 0x055a0, 0x0aba4, 0x0a5b0, 0x052b0,//2070-2079
				0x0b273, 0x06930, 0x07337, 0x06aa0, 0x0ad50, 0x14b55, 0x04b60, 0x0a570, 0x054e4, 0x0d160,//2080-2089
				0x0e968, 0x0d520, 0x0daa0, 0x16aa6, 0x056d0, 0x04ae0, 0x0a9d4, 0x0a2d0, 0x0d150, 0x0f252,//2090-2099
				0x0d520],//2100
			nStr1: ["\u65e5", "\u4e00", "\u4e8c", "\u4e09", "\u56db", "\u4e94", "\u516d", "\u4e03", "\u516b", "\u4e5d", "\u5341"],
			nStr2: ["\u521d", "\u5341", "\u5eff", "\u5345"],
			nStr3: ["\u6b63", "\u4e8c", "\u4e09", "\u56db", "\u4e94", "\u516d", "\u4e03", "\u516b", "\u4e5d", "\u5341", "\u51ac", "\u814a"],
			lYearDays: function (y) {
				var i, sum = 348;
				for (i = 0x8000; i > 0x8; i >>= 1) {
					sum += (this.lunarInfo[y - 1900] & i) ? 1 : 0;
				}
				return (sum + this.leapDays(y));
			},
			leapMonth: function (y) { //闰字编码 \u95f0
				return (this.lunarInfo[y - 1900] & 0xf);
			},
			leapDays: function (y) {
				if (this.leapMonth(y)) {
					return ((this.lunarInfo[y - 1900] & 0x10000) ? 30
						: 29);
				}
				return (0);
			},
			monthDays: function (y, m) {
				if (m > 12 || m < 1) {
					return -1
				}//月份参数从1至12，参数错误返回-1
				return ((this.lunarInfo[y - 1900] & (0x10000 >> m)) ? 30
					: 29);
			},
			toChinaMonth: function (m) { // 月 => \u6708
				if (m > 12 || m < 1) {
					return -1
				} //若参数错误 返回-1
				var s = this.nStr3[m - 1];
				s += "\u6708";//加上月字
				return s;
			},
			toChinaDay: function (d) { //日 => \u65e5
				var s;
				switch (d) {
					case 10:
						s = '\u521d\u5341';
						break;
					case 20:
						s = '\u4e8c\u5341';
						break;
					case 30:
						s = '\u4e09\u5341';
						break;
					default:
						s = this.nStr2[Math.floor(d / 10)];
						s += this.nStr1[d % 10];
				}
				return (s);
			},
			SolarTerm: function (DateGL) {
				var SolarTermStr = ["小寒", "大寒", "立春", "雨水", "惊蛰", "春分",
					"清明", "谷雨", "立夏", "小满", "芒种", "夏至",
					"小暑", "大暑", "立秋", "处暑", "白露", "秋分",
					"寒露", "霜降", "立冬", "小雪", "大雪", "冬至"];
				var DifferenceInMonth = [1272060, 1275495, 1281180, 1289445, 1299225, 1310355,
					1321560, 1333035, 1342770, 1350855, 1356420, 1359045,
					1358580, 1355055, 1348695, 1340040, 1329630, 1318455,
					1306935, 1297380, 1286865, 1277730, 1274550, 1271556];
				var DifferenceInYear = 31556926;
				var BeginTime = new Date(1901 / 1 / 1);
				BeginTime.setTime(947120460000);
				for (; DateGL.getFullYear() < BeginTime.getFullYear();) {
					BeginTime.setTime(BeginTime.getTime() - DifferenceInYear * 1000);
				}
				for (; DateGL.getFullYear() > BeginTime.getFullYear();) {
					BeginTime.setTime(BeginTime.getTime() + DifferenceInYear * 1000);
				}
				for (var M = 0; DateGL.getMonth() > BeginTime.getMonth(); M++) {
					BeginTime.setTime(BeginTime.getTime() + DifferenceInMonth[M] * 1000);
				}
				if (DateGL.getDate() > BeginTime.getDate()) {
					BeginTime.setTime(BeginTime.getTime() + DifferenceInMonth[M] * 1000);
					M++;
				}
				if (DateGL.getDate() > BeginTime.getDate()) {
					BeginTime.setTime(BeginTime.getTime() + DifferenceInMonth[M] * 1000);
					M == 23 ? M = 0 : M++;
				}
				var JQ = "";
				if (DateGL.getDate() == BeginTime.getDate()) {
					JQ += SolarTermStr[M];
				}
				return JQ;
			}
		}
	}
})(jQuery);
var DWCalendarHelper = {
	buildCondition: function (condtemp) {
		var date;
		if (DW_Calendar_Conf.calendar && DW_Calendar_Conf.calendar.selDay) {
			var selDay = DW_Calendar_Conf.calendar.selDay;
			date = selDay[0] + "-" + (parseInt(selDay[1], 10) + 1) + "-" + selDay[2];
		} else {
			//查询当天数据
			var d = new Date();
			date = d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
		}
		condtemp.calDay = {
			cv: date,
			f: DW_Calendar_Conf.field,
		}
	},
	getCalendarRangeData: function (obj) {
		var range = obj.dates;
		var that = this;
		var params = {
			cmd: "CLIENT_DW_CALENDAR_RANGE_DATA",
			sid: sessionId,
			appId: $("#appId").val(),
			dwViewId: dwViewId,
			processGroupId: processGroupId,
			condition: condition,
			rangeParam: JSON.stringify(range)
		}
		if (window.disableAll)
			disableAll();
		var p = {
			url: './jd',
			dataType: "json",
			data: params,
			async: false,
			success: function (json) {
				that.allowSearch = true;
				if (window.enableAll)
					enableAll();
				if (json.result == "ok") {
					obj.points = json.data.rangeData;
				} else {
					try {
						console.log(json.msg);
					} catch (e) {
					}
					obj.points = {}
				}
			}
		}
		awsui.ajax.request(p);
	}
}
