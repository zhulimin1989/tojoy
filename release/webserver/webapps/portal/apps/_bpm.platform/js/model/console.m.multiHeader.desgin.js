var multiHeader = {
	selectColumn: [], //{iconFontColor:'',iconFontCode:'&#xe871;',columnType:'TEXT',text:'a',id:'A',label:'A(a)',value:'A'}
	rootId: "root",
	errorcolor: "rgb(255, 218, 218)",
	init: function (id) {
		this.selectColumn = this.setSelectColumn();
		this.MRule = MRule;
		this.id = id;
		this.initUIByJson();
		this.initUI();
		$("body").append("<div id=\"mustmask\"  class=\"mustmask\"/>")
		var that = this;
		$(document).on("click", function (e) {
			if (e.target.nodeName == "HTML" || e.target.nodeName == "BODY") {
				$("div[class=editDiv]:visible").each(function () {
					that.quitEdit(this);
				});
			}
		});
		$("body").attr("unselectable", "on").attr("onselectstart", "return false;").css({
			"-moz-user-select": "none",
			"-webkit-user-select": "none"
		});
	},
	initUI: function () {
		// $("#" + this.id).find("select").customSelect();
		var opt = {
			showBOFieldName: true,
			width: 200,
			allowClear: false
			// data: this.selectColumn,
			// placeholder: "选择字段"
		}
		$("#" + this.id).find("select.title-select").select2({
			minimumResultsForSearch: -1,
			allowClear: false
		})
		;
		$("#" + this.id).find("select.field-select").boMetadataSelect(opt);
		$("select[name=type],select[name=align]").parent().find(".-text").css("width", "34px");
		this.multSort.bindEvent();
	},
	findTbodyByObj: function (obj) {
		//获得当前组件的tbody块
		return this.findTrByObj(obj).parent();
	},
	findTrByObj: function (obj) {
		//获得当前组件的tr块
		return this.findTdByObj(obj).parent();
	},
	findTdByObj: function (obj, num) {
		num = num != null ? num : 0;
		if (num > 6) {
			//多次后找不到
			return;
		}
		//获得当前组件的TD
		if (obj.is("td")) {
			return obj
		} else if (obj.parent().is("td")) {
			return obj.parent();
		} else {
			return this.findTdByObj(obj.parent(), ++num);
		}
	},
	addRow: function (obj) {
		$("#" + this.id).find("tbody").append(this.createTr($(obj)));
		this.refreshHtml();
	},
	addCol: function (obj) {
		var pid = obj != null ? this.findTdByObj($(obj)).attr("pid") : "0";
		var tdpids = $("td[pid=" + pid + "]");
		var id = pid + "-" + tdpids.length;
		if (pid == "0") {
			id = this.rootId + "-" + tdpids.length;
		}
		$(obj).after(this.createTd(id, pid));
		this.refreshHtml();
	},
	createTr: function (obj, rowIndx, type, title, align, field) {
		if (!rowIndx) {
			rowIndx = $("#" + this.id).find("tr").length;
		}
		var html = "<tr rowIndx = \"" + rowIndx + "\" style=\"padding:0px;display:none;\">";
		var pid = obj != null ? this.findTdByObj($(obj)).attr("id") : "0";
		var id = pid + "-" + $("td[pid=" + pid + "]").length;
		html += this.createTd(id, pid, type, title, align, field);
		html += "</tr>";
		return html;
	},
	createTd: function (id, pid, type, title, align, field, rowspan, colspan) {
		id = id ? id : (this.rootId + "-" + "0");
		pid = pid ? pid : this.rootId;
		type = type ? type : "0";
		title = title ? title : "";
		align = align ? align : "center";
		field = field ? field : "";
		rowspan = rowspan != null ? rowspan > 1 ? " rowspan=\"" + rowspan + "\"" : "" : "";
		colspan = colspan != null ? colspan > 1 ? " colspan=\"" + colspan + "\"" : "" : "";
		var isShowText = (title != null && title != "") || (field != null && field != "0" && field != "");
		var fieldshow = "";
		var html = "<td    id=\"" + id + "\" pid=\"" + pid + "\"  " + colspan + rowspan + " class=\"" + (type == "0" ? "columntd" : "titletd") + "\" style=\"padding:0px;\" align=\"center\" onmouseover=\"multiHeader.mover(this)\" onmouseout=\"multiHeader.mout(this)\">";
		html += "<div class=\"editDiv\" style=\"" + (isShowText ? "display:none;" : "") + "\" > "
		html += "<select name=\"type\" class=\"  title-select\"  onchange=\"multiHeader.changeType(this)\"  style=\"min-width: 53px;width:53px;padding:2px 4px;\"><option value=\"0\" " + (type == 0 ? "selected" : "") + ">" + 字段 + "</option><option value=\"1\" " + (type == 1 ? "selected" : "") + ">" + 表头 + "</option></select>";
		html += "<span name = \"bt\" style=\"" + (type == 0 ? "display:none;" : "") + "\">";
		html += "&nbsp;<input type=\"text\"  class=\"awsui-textbox \"  placeholder=\"" + 标题 + "\" onkeydown = \"multiHeader.backcolor(this)\" name=\"title\" style=\"width: 200px;\" value=\"" + title + "\"/>&nbsp;";
		//html += "<select name=\"align\"  class=\" \" style=\"min-width: 48px;width:48px;padding:2px 4px;\" ><option value=\"center\" " + (align == "center" ? "selected" : "") + ">" + 居中 + "</option><option value=\"left\" " + (align == "left" ? "selected" : "") + ">" + 居左 + "</option><option value=\"right\" " + (align == "left" ? "selected" : "") + ">" + 居右 + "</option></select>";
		html += "</span>";
		html += "<span name=\"zd\" style=\"" + (type == 1 ? "display:none;" : "") + "\">";
		html += "&nbsp;<select name=\"columns\" class=\" field-select  \"style=\"padding:2px 4px;width: 80px;\"  onchange = \"multiHeader.backcolor(this)\" >"
			+ "<option value=''>" + 选择字段 + "</option>";
		for (var i = 0; i < this.selectColumn.length; i++) {
			if (field == this.selectColumn[i]["value"]) {
				fieldshow = this.selectColumn[i]["text"];
			}
			var iconFontColor = this.selectColumn[i]["iconFontColor"];
			if (iconFontColor && iconFontColor != '') {
				iconFontColor = "iconFontColor='" + iconFontColor + "'";
			}
			html += "<option " + iconFontColor + "  iconFontCode='" + this.selectColumn[i]["iconFontCode"].replace("&#", "icon&#-") + "' columntype='" + this.selectColumn[i]["columnType"] + "' value=\"" + this.selectColumn[i]["value"] + "\" " + (field == this.selectColumn[i]["value"] ? "selected" : "") + ">" + this.selectColumn[i]["text"] + "</option>";
		}
		html += "</select></span>";
		html += "&nbsp;<span class='muladd' style=\"cursor:pointer;position: relative;top: 2px;\" onclick=\"multiHeader.addCol(this)\" ><span class=\"awsui-iconfont\" style='color:#90cef3;font-size: 13px;'>&#xe623;</span></span>";
		if ($("td[pid=" + pid + "]").length > 1 && type == "0") {
			//表头不显示删除按钮，字段有一个以上时显示按钮
			html += "&nbsp;<span class='muldel' style=\"cursor:pointer;position: relative;top: 2px;\" name=\"del5453\"  onclick=\"multiHeader.deleteObj(this)\"><span class='awsui-iconfont' style='color:red;font-size: 13px;'>&#xe6fe;</span></span>";
		}
		html += "</div>";
		html += "<div onclick = \"multiHeader.edit(this)\"    class=\"showText " + (type == "0" ? "column" : "title") + "\" style=\"" + (isShowText ? "" : "display:none;") + "\">"
		html += (type == "0" ? fieldshow : title) + "</div>"
		html += "</td>";
		return html;
	},
	quitEdit: function (obj) {
		var type = $(obj).find("select[name=type]").val();
		if (type == "0") {
			var f = $(obj).find("select[name=columns]").val();
			if (f == "0" || f == "") {
				return;
			}
			$(obj).next().removeClass("title");
			$(obj).next().addClass("column");
			var field = $(obj).find("select[name=columns] option:selected").text();
			$(obj).next().text(field);
		} else {
			var title = $(obj).find("input[name=title]").val();
			if (title == "") {
				return;
			}
			$(obj).next().removeClass("column");
			$(obj).next().addClass("title");
			$(obj).next().text(title);
		}
		$(obj).hide();
		$(obj).next().show();
	},
	edit: function (obj) {
		if (this.multSort.notClick) {
			return;
		}
		$(obj).hide();
		var prev = $(obj).prev();
		var pid = this.findTdByObj($(obj)).attr("pid");
		var delspan = prev.find("span[name=del5453]");
		if ($("td[pid=" + pid + "]").length > 1 && prev.find("select[name=type]").val() == "0") {
			//表头不显示删除按钮，字段有一个以上时显示按钮
			if ((typeof parent.isReadOnlyAppAuth != 'undefined' && parent.isReadOnlyAppAuth)) {
			} else {
				if (delspan.length == 0) {
					var html = "&nbsp;<span style=\"cursor:pointer;position: relative;top: 2px;\" name=\"del5453\" onclick=\"multiHeader.deleteObj(this)\" title=\"" + 删除节点 + "\"><span class='awsui-iconfont' style='font-size: 13px;color: red;'>&#xe6fe;</span></span>";
					prev.append(html);
				}
			}
		} else {
			if (delspan.length > 0) {
				delspan.remove();
			}
		}
		prev.show();
	},
	initUIByJson: function () {
		var html = ""
		if (this.MRule == null || this.MRule.length == 0) {
			html += "<tr rowIndx = \"0\" style=\"padding:0px;\">";
			html += this.createTd();
			html += "</tr>";
		} else {
			var deepJson = {};
			var max = [0, 0];
			this.calculateRegion(deepJson, this.MRule, 0, -1, 0, max, -1);
			var deep = max[1] + 1;
			for (var i = 0; i < deep; i++) {
				html += "<tr>";
				var ja = deepJson[i];
				for (var j = 0, sizej = ja.length; j < sizej; j++) {
					var jo = ja[j];
					var field = jo["field"];
					var type = jo["title"] != null ? 1 : 0;
					var endRow = field != null ? deep : jo["y"];
					var rowspan = endRow - jo["y"];
					var colspan = jo["c"];
					html += this.createTd(jo["id"], jo["pid"], type, jo["title"], jo["align"], field, rowspan, colspan);
				}
				html += "</tr>";
			}
		}
		$("#" + this.id).html(html);
		if ((typeof parent.isReadOnlyAppAuth != 'undefined' && parent.isReadOnlyAppAuth)) {
			$(".muladd,.muldel").remove();
			$("select,input").addClass("disable").attr("disabled", "disabled");
		}
	},
	calculateRegion: function (deepJson, ja, x, y, c, max, pid) {
		y++;
		c = 0;
		for (var i = 0, size = ja.length; i < size; i++) {
			var jo = ja[i];
			if (typeof (jo) == "string") {
				jo = {
					"field": jo.replace(/<#(.*)>/g, "$1")
				}
			}
			var join = {};
			if (pid == -1) {
				join["id"] = this.rootId + "-" + i;
				join["pid"] = this.rootId;
			} else {
				join["id"] = pid + "-" + i;
				join["pid"] = pid;
			}
			jo["x"] = x + c;
			if (jo["field"] != null) {
				c++;
			} else {
				var coordinateb = this.calculateRegion(deepJson, jo["colModel"], x + c, y, c, max, join["id"]);
				c += coordinateb[1];
				jo["c"] = coordinateb[1];
			}
			if (max[0] < jo["x"]) {
				max[0] = jo["x"];
			}
			if (max[1] < y) {
				max[1] = y;
			}
			jo["y"] = y;
			join["y"] = jo["y"];
			join["x"] = jo["x"];
			if (jo["field"] != null) {
				join["field"] = jo["field"];
			} else {
				join["c"] = jo["c"];
				join["title"] = jo["title"];
				join["align"] = jo["align"];
			}
			if (deepJson[y + ""] != null) {
				deepJson[y + ""].push(join);
			} else {
				var jma = [];
				jma.push(join);
				deepJson[y + ""] = jma;
			}
		}
		return [y, c];
	},
	checkParam: function () {
		var isOk = true;
		var that = this;
		var checkSame = {};
		var p$ = parent.jQuery ? parent.$ : $;
		var alertMsg = null;
		if (parent.$doExec) {
			alertMsg = function (msg) {
				parent.$doExec("getInstance").$message({
					message: msg
				})
			}
		} else {
			alertMsg = p$.simpleAlert;
		}
		$("select[name=type] option[value=0]:selected").each(function () {
			var td = that.findTdByObj($(this));
			var val = td.find("select[name=columns]").val();
			if (val == "0" || val == "") {
				isOk = false;
				alertMsg("[" + 字段 + "]" + 不允许为空, "info", 2000);
				that.mustmask(this);
				return false;
			} else {
				if (checkSame[val]) {
					isOk = false;
					var valshow = td.find("option[value=" + val + "]").text();
					alertMsg("[" + 字段 + "] " + valshow + " " + 出现了相同的值, "info", 2000);
					that.mustmask(this);
					return false;
				} else {
					checkSame[val] = 1;
				}
			}
		});
		if (isOk) {
			$("input[name=title]:visible").each(function () {
				if ($(this).val() == "") {
					isOk = false;
					alertMsg("[" + 标题 + "]" + 不允许为空, "info", 2000);
					that.mustmask(this);
					return false;
				}
				var pid = that.findTdByObj($(this)).attr("id");
				var tdpids = $("td[pid=" + pid + "]");
				if (tdpids.length == 0) {
					isOk = false;
					alertMsg("[" + 标题 + "] " + $(this).val() + " " + 至少添加一个子节点, "info", 2000);
					that.mustmask(this);
					return false;
				}
			});
		}
		return isOk;
	},
	mustmask: function (obj) {
		var td = this.findTdByObj($(obj));
		var css = {
			"background-color": this.errorcolor
		}
		td.css(css);
	},
	backcolor: function (obj) {
		var val = $(obj).val();
		if (val != "" || ($(obj).is("select") && val != "0")) {
			var td = this.findTdByObj($(obj));
			var css = {
				"background-color": ""
			}
			td.css(css);
		}
	},
	getJson: function () {
		if (this.checkParam()) {
			return this.buildJson();
		}
		return false;
	},
	buildJson: function () {
		return this.findSubParamsByPid(this.rootId);
	},
	findSubParamsByPid: function (pid) {
		var ja = [];
		var that = this;
		$("td[pid=" + pid + "]").each(function () {
			var type = $(this).find("select[name=type]").val();
			if (type != "1") {
				var val = $(this).find("select[name=columns]").val();
				ja.push("<#" + val + ">");
			} else {
				var jo = {};
				var val = $(this).find("input[name=title]").val();
				jo.title = val;
				jo.align = "center";
				//$(this).find("input[select=align]").val();
				jo.colModel = that.findSubParamsByPid($(this).attr("id"));
				ja.push(jo);
			}
		});
		return ja;
	},
	refreshHtml: function () {
		this.MRule = MRule = this.buildJson();
		this.initUIByJson();
		this.initUI();
	},
	deleteObj: function (obj) {
		this.findTdByObj($(obj)).remove();
		this.refreshHtml();
	},
	changeType: function (obj) {
		if ($(obj).val() == "0") {
			var pid = obj != null ? this.findTdByObj($(obj)).attr("id") : "0";
			var tdpids = $("td[pid=" + pid + "]");
			if (tdpids.length > 0) {
				var that = this;
				//删除所有下级节点
				awsui.MessageBox.confirm(提示, 此操作会删除所有子节点 + "，" + 是否继续 + "？", function () {
					tdpids.remove();
					that.refreshHtml();
				}, function () {
					$(obj).customSelect("1");
				}, function () {
					$(obj).customSelect("1");
				});
				return;
			}
			$(obj).parent().parent().find("span[name=zd]").show();
			$(obj).parent().parent().find("span[name=bt]").hide();
		} else {
			$(obj).parent().parent().find("span[name=bt]").show();
			$(obj).parent().parent().find("span[name=zd]").hide();
			this.addRow($(obj));
		}
	},
	mover: function (obj) {
		var type = $(obj).find("select[name=type]").val();
		if (type == "1") {
			var css = {
				"background-color": "#eff6ff"
			};
			this.subChangeCss(obj, css);
		}
	},
	mout: function (obj) {
		var type = $(obj).find("select[name=type]").val();
		if (type == "1") {
			var css = {
				"background-color": ""
			};
			this.subChangeCss(obj, css);
		}
	},
	subChangeCss: function (obj, css) {
		if ($(obj).css("background-color") != this.errorcolor) {
			$(obj).css(css);
		}
		var id = $(obj).attr("id");
		var that = this;
		$("td[pid=" + id + "]").each(function () {
			that.subChangeCss(this, css);
		});
	},
	//拖动排序
	multSort: {
		bindEvent: function () {
			this.mult = multiHeader;
			if ($("#mousetip").length == 0)
				$("body").append("<div id=\"mousetip\" class=\"mousetip\" style=\"display:none;\"></div>");
			this.dragBind();
		},
		dragBind: function () {
			if ($("td").length < 2) {
				return;
			}
			var CYHEI = 20;
			var that = this;
			$("td").off("mousedown.drag").on("mousedown.drag", function (event) {
				that.notClick = false;
				if (event.buttons == 2) {//屏蔽右键
					return;
				}
				var tdo = $(this);
				var baseType = tdo.find("select[name=type]").val();
				var baseText = baseType == "0" ? tdo.find("select[name=columns] option:selected").text() : tdo.find("input[name=title]").val();
				var tdoP = $(this).parent();
				var tdoW = tdo.width();
				var tdoH = tdo.height();
				//记录开始的坐标
				var scrollT = $("#" + that.mult.id).scrollTop();
				var scrollL = $("#" + that.mult.id).scrollLeft();
				var beginY = tdo.offset().top + scrollT;
				var beginX = tdo.offset().left + scrollL;
				var jhzt = {};
				$(document).off("mousemove.drag").on("mousemove.drag", function (movee) {
					var moveO = that.mult.findTdByObj($(movee.target));
					if (moveO == null) {
						jhzt.change = false;
						return;
					}
					var isSameTr = moveO.parent().is(tdoP);
					$("body").css("cursor", "move");
					var msX = movee.pageX + $("#" + that.mult.id).scrollLeft();
					//当前鼠标X坐标
					var msY = movee.pageY + $("#" + that.mult.id).scrollTop();
					//当前鼠标Y坐标
					jhzt.change = false;
					//考虑水平位置，考虑垂直位置,同级情况
					if ((beginX - CYHEI <= msX && msX <= (beginX + CYHEI + tdoW) && isSameTr) && moveO.is(tdo) && isSameTr) {
						//移动到本身时
						if ($("#mousetip:visible").length > 0) {
							$("#mousetip").html(不交换位置);
							$("#mousetip").css({
								"display": "block",
								top: movee.pageY + 5,
								left: movee.pageX + 15
							});
						}
					} else {
						jhzt.change = true;
						//边框为2
						var curtdW = moveO.width() + 2;
						var curtdL = moveO.offset().left + $("#" + that.mult.id).scrollLeft();
						that.setCursor($("body"), false);
						//表头还是字段
						jhzt.type = moveO.find("select[name=type]").val();
						//上级向下级
						jhzt.isParentToChild = that.isParentToChild(tdo, moveO);
						//下级向上级
						jhzt.isChildToParent = that.isChildToParent(tdo, moveO);
						var text = jhzt.type == "0" ? moveO.find("select[name=columns] option:selected").text() : moveO.find("input[name=title]").val();
						jhzt.obj = moveO;
						jhzt.text = text;
						if (curtdL <= msX && msX <= curtdL + CYHEI) {
							//前方
							if (jhzt.isParentToChild) {
								//父节点向子节点移动不做处理
								jhzt.change = false;
								that.showtip(不交换位置, movee.pageY, movee.pageX);
							} else {
								that.showtip(让 + "[" + baseText + "] " + 移动到 + " [" + text + "]" + 的前方, movee.pageY, movee.pageX);
								jhzt.position = "before";
							}
						} else if (curtdL + curtdW - CYHEI <= msX && msX <= curtdL + curtdW) {
							//后方
							if (jhzt.isParentToChild) {
								//父节点向子节点移动不做处理
								jhzt.change = false;
								that.showtip(不交换位置, movee.pageY, movee.pageX);
							} else {
								that.showtip(让 + "[" + baseText + "] " + 移动到 + " [" + text + "]" + 的后方, movee.pageY, movee.pageX);
								jhzt.position = "after";
							}
						} else {
							//互换
							if (baseType == "0" && jhzt.type == "0") {
								//字段互换名称
								that.showtip("[" + baseText + "]" + 与 + text + 互换名称, movee.pageY, movee.pageX);
							} else if (jhzt.isParentToChild || jhzt.isChildToParent) {
								if (baseType == "0" || jhzt.type == "0") {
									//一个字段，一个表头
									jhzt.change = false;
									that.showtip(不交换位置, movee.pageY, movee.pageX);
								} else if (baseType == "1" && jhzt.type == "1") {
									//父节点表头向子节点表头交换，只是名称交换
									that.showtip("[" + baseText + "]" + 与 + text + 互换名称, movee.pageY, movee.pageX);
								}
							} else if (jhzt.isParentToChild || jhzt.isChildToParent) {
								//父节点向子节点移动不做处理
								jhzt.change = false;
								that.showtip(不交换位置, movee.pageY, movee.pageX);
							} else {
								that.showtip(与 + text + 互换位置, movee.pageY, movee.pageX);
							}
							jhzt.position = "center";
						}
					}
				});
				$(document).off("mouseup.drag").on("mouseup.drag", function (event) {
					if ($("#mousetip").is(":visible") && !jhzt.change) {
						that.notClick = true;
					}
					$("#mousetip").hide();
					$(document).off("mousemove.drag");
					$(document).off("mouseup.drag");
					that.changeNodeByNode(jhzt, tdo, baseType);
					that.setCursor($("body"), true);
					return false;
				});
			});
		},
		changePidAndIdToChildren: function (obj, newid, newpid) {
			var id = obj.attr("id");
			//现在的id
			$("td[pid^=" + id + "]").each(function () {
				//替换所有子节点的pid和id
				$(this).attr("pid", $(this).attr("pid").replace(id, newid));
				$(this).attr("id", $(this).attr("id").replace(id, newid));
			});
			obj.attr("id", newid);
			obj.attr("pid", newpid);
		},
		changeNodeByNode: function (jhzt, tdbase, baseType) {
			if (jhzt.change) {
				var obj = jhzt.obj;
				var objpid = obj.attr("pid");
				var objpidlength = $("td[pid=" + objpid + "]").length;
				var newid = objpid + "-" + objpidlength;
				// $(obj).after(this.createTd(id, pid));
				if (jhzt.position == "before") {
					if (jhzt.isParentToChild) {
						return;
					}
					var ypid = tdbase.attr("pid");
					this.changePidAndIdToChildren(tdbase, newid, objpid);
					tdbase.insertBefore(obj);
					if ($("td[pid=" + ypid + "]").length == 0) {
						$("#" + this.mult.id).find("tbody").append(this.mult.createTr($("td[id=" + ypid + "]")));
					}
				} else if (jhzt.position == "after") {
					if (jhzt.isParentToChild) {
						return;
					}
					var ypid = tdbase.attr("pid");
					this.changePidAndIdToChildren(tdbase, newid, objpid);
					tdbase.insertAfter(obj);
					if ($("td[pid=" + ypid + "]").length == 0) {
						$("#" + this.mult.id).find("tbody").append(this.mult.createTr($("td[id=" + ypid + "]")));
					}
				} else {
					if (baseType == "0" && jhzt.type == "0") {
						//字段互换名称
						var objval = obj.find("select[name=columns]").val();
						obj.find("select[name=columns]").val(tdbase.find("select[name=columns]").val());
						tdbase.find("select[name=columns]").val(objval)
					} else if ((jhzt.isParentToChild || jhzt.isChildToParent) && baseType == "1" && jhzt.type == "1") {
						//父节点表头向子节点表头交换，只是名称交换
						var objval = obj.find("input[name=title]").val();
						obj.find("input[name=title]").val(tdbase.find("input[name=title]").val());
						tdbase.find("input[name=title]").val(objval)
					} else if (jhzt.isParentToChild || jhzt.isChildToParent) {
						return;
					} else {
						//TODO if(baseType == "1" && jhzt.type == "1") {}可以弹出选项替换名称或互换整体
						//互换整体
						newid = obj.attr("id");
						var tdbasepid = tdbase.attr("pid");
						var tdbasenewid = tdbase.attr("id");
						this.changePidAndIdToChildren(tdbase, "temp_c_2324", "temp_c_2324");
						this.changePidAndIdToChildren(obj, tdbasenewid, tdbasepid);
						this.changePidAndIdToChildren(tdbase, newid, objpid);
						tdbase.after("<td id=\"tempReplace\"></td>");
						tdbase.insertAfter(obj);
						obj.insertAfter($("#tempReplace"));
					}
				}
				this.mult.refreshHtml();
			}
		},
		isParentToChild: function (obj, obj2) {
			var id = $(obj).attr("id");
			var pid = $(obj2).attr("pid");
			if (pid.indexOf(id) > -1) {
				return true;
			}
			return false;
		},
		isChildToParent: function (obj, obj2) {
			var id = $(obj2).attr("id");
			var pid = $(obj).attr("pid");
			if (pid.indexOf(id) > -1) {
				return true;
			}
			return false;
		},
		setCursor: function (obj, isSel) {
			if (isSel) {
				obj.css({
					"cursor": "default"
				});
			} else {
				obj.css({
					"cursor": "move"
				});
			}
		},
		showtip: function (text, y, x) {
			$("#mousetip").html(text);
			var left = -100;
			var top = -100;
			$("#mousetip").css({
				"display": "block",
				top: top,
				left: left
			});
			var width = $("#mousetip").outerWidth(true);
			var height = $("#mousetip").outerHeight(true);
			var winWidth = $(window).width();
			var scrollLeft = $("body").scrollLeft();
			if (winWidth + scrollLeft - width < x + 15) {
				left = winWidth + scrollLeft - width + 1;
			} else {
				left = x + 15;
			}
			top = y + 5;
			$("#mousetip").css({
				top: top,
				left: left
			});
		}
	}
}

