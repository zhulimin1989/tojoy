var consolePropertiesListClickEvent = {
	init: function (idSelector) {
		$(idSelector).find(".console-item").each(function (index, element) {
			var item = $(element);
			var swBtnId = $(this).attr("checkBoxId");
			var objName = swBtnId + "SwBtn";
			var isCheck = $("#" + swBtnId).prop("checked");
			//开关状态为关闭时改变title和描述信息的字体颜色。title选中样式console-txt-open；描述信息为了不修改各页面，选中样式保持原来默认的class而设置非选中样式为console-desc-close
			if (isCheck) {
				$(this).find(".console-opt-title").addClass("console-txt-open");
				$(this).find(".console-type").removeClass("console-desc-close");
			} else {
				$(this).find(".console-opt-title").removeClass("console-txt-open");
				$(this).find(".console-type").addClass("console-desc-close");
			}
			item.off('click').on('click', function (e) {
				var $target = $(e.target);
				var isCheck = $("#" + swBtnId).prop("checked");
				var consoleOptTitle = $(this).find(".console-opt-title");
				var consoleOptDesc = $(this).find(".console-type");
				if ($target.hasClass("switchery") || e.target.tagName == "SMALL" || $target.parents().children(".console-menu-btn").length > 0) {
					if (isCheck) {
						consoleOptTitle.addClass("console-txt-open");
						consoleOptDesc.removeClass("console-desc-close");
					} else {
						consoleOptTitle.removeClass("console-txt-open");
						consoleOptDesc.addClass("console-desc-close");
					}
					return;
				}
				if (typeof (swBtnId) != "undefined" && typeof (name) != "undefined") {
					//改变item绑定的ischeck的值
					//改变开关状态
					eval("window." + objName + ".changeStatus(" + (!isCheck) + ")");
					//执行开关change事件
					var fn = eval("window." + objName + ".options.change");
					if (typeof fn != "undefined") {
						eval("window." + objName + ".options.change()");
					}
					//改变title字体颜色,选中样式console-txt-open
					if (isCheck) {
						consoleOptTitle.removeClass("console-txt-open");
						consoleOptDesc.addClass("console-desc-close");
					} else {
						consoleOptTitle.addClass("console-txt-open");
						consoleOptDesc.removeClass("console-desc-close");
					}
					//隐藏popbox弹出框
					$(this).find(".console-menu-btn").each(function (idx, ele) {
						var popboxId = $(ele).attr("id");
						$("div[data-id=" + popboxId + "]").hide();
					});
				}
				e.preventDefault();
				e.stopPropagation();
			});
		});
	}
}

function getConsolePropertiesListSWStyle(changeEvt) {
	return {
		showtextflag: false,
		color: '#82b1ec',//开背景色
		onBtnColor: '#1a73e8',
		onColor: '#1a73e8',
		secondaryColor: '#bdc1c6',//关背景色
		swwidth: 30,//宽度
		swheight: 12,//高度
		change: changeEvt
	}
}

var addressAtFx = {
	/*  ！需要依赖地址簿扩展更改样式！ */
	init: function (opt) {
		var $target = $(opt.target);
		if ($target.data("config") && $target.data("config").init) {
			return;
		}
		var that = this;
		opt.init = true;
		$target.data("config", opt);
		var addressSet = opt.addressSet;
		addressSet.isLiveSearch = false;
		addressSet.clearCallback = addressSet.deleteItemCallback = function () {
			$("#" + opt.inputId).val($("#" + opt.inputId + "_addr").val());
		}
		addressSet.renderValue = function (obj) {
			if (!obj.hasValue) {
				$target.data("noSearch", true);
			}
		}
		addressSet.filter.sourceField += "," + (addressSet.filter.addressType == "dept" ? "DEPTID" : "UID");
		addressSet.filter.targetField = opt.inputId + ",sel_showName" + opt.inputId + "," + opt.inputId + "_addr";
		var separator = addressSet.separator ? addressSet.separator : " ";
		$target.append(this.buildDeptHtml(opt));
		//渲染
		var container = $target.find(".awsui-container.address_at");
		var isHide = container.css("display") == "none";
		//padding是important样式，只能这样更改
		container.css({"cssText": (isHide ? "display:none;" : "") + "box-sizing:border-box;padding:0px !important"});
		var randIdAddr = $target.find("#" + opt.inputId + "_addr");
		//赋值
		var formulaDefaultVal = "";
		if (opt.data && opt.data.value != null) {
			this.oldData(opt.data, separator);
			if (opt.data.type == "at") {
				this.oldData.at = opt.data.value;
				$target.find(".awsui-container-fxAt").val(opt.data.value);
				formulaDefaultVal = opt.data.value;
			} else {
				this.oldData.sel = opt.data.value;
				$target.find("#" + opt.inputId).val(opt.data.value);
				randIdAddr.val(opt.data.value);
			}
		}
		if (opt.sid) {
			var formulaObj = $target.find(".awsui-container-fxAt");
			var contextData = {};
			contextData.data = [];
			contextData.appId = ($("#appId").length == 0) ? parent.$("#appId").val() : $("#appId").val();
			contextData.processDefId = ($("#processDefId").length == 0) ? parent.$("#processDefId").val() : $("#processDefId").val();
			var option = {
				sid: $("#sid").val(),
				inDialog: true,
				defaultValue: formulaDefaultVal,
				contextData: contextData,
				targetWindow: parent,
				id: formulaObj.attr("id")
			}
			if(opt.targetWindow){
                option.targetWindow = opt.targetWindow;
            }
			formulaObj.awsFormula(option);
			if (formulaObj.attr("id") == 'createUser') {
				formulaObj.next().css("width", $target.width() - 2);
			} else {
				formulaObj.next().css("width", "100%");
			}
			if (formulaObj.attr("id") == 'stepTogetherUser' || formulaObj.attr("id") == 'createUser') {
				formulaObj.next().find(".rightDiv")[0].style.setProperty("top", "3px", "important");
			}
			formulaObj.next().find(".CodeMirror-scroll").css("width", "90%");
			formulaObj.next().hide();
			formulaObj.next().addClass("address");
			$target.find(".awsui-container-fxAt").css("background", "white");
		}
		randIdAddr.address(addressSet);
		//通过查询获取是否符合
		// if ($target.data("noSearch")) {
		// 	this.oldData.sel = "";
		// 	$target.find("input[selinputvalShow]").val("").trigger("change");
		// 	this.oldData.at = opt.data.value;
		// 	opt.data.type = "at";
		// 	$target.find(".awsui-container-fxAt").val(opt.data.value);
		// }
		//更改地址簿弹出按钮
		var abtn = randIdAddr.next();
		abtn.hide();
		//更改地址簿div
		var abtnp = abtn.parent();
		abtnp.css({
			"border": 0,
			"padding": "0px 3px !important",
			"width": "calc(100% - 45px)",
			"display": "inline-block",
			"box-sizing": "border-box"
		});
		//更改地址簿删除按钮
		abtnp.find(".awsui-iconfont.awsui-address-del").css("right", "0px");
		//不要placeholder
		abtnp.find("#awsui-placeholder-" + opt.inputId + "_addr").hide();
		//转移地址簿按钮功能
		var sbtn = $target.find(".awsui-container-menu i[val=sel]");
		abtnp.on("dblclick", function () {
			abtn.click();
		})
		sbtn.on("click", function () {
			abtnp.show();
			that.selectDepartment($(this));
			abtn.click();
		});
		var sbtn2 = $target.find(".awsui-container-menu i[val=at]");
		sbtn2.on("click", function () {
			abtnp.hide();
			that.selectDAtFx($(this));
		});
		//状态
		if (opt.data && opt.data.value != null) {
			if (opt.data.type == "sel") {
				abtnp.show();
				this.selectDepartment(sbtn, false);
			} else {
				abtnp.hide();
				that.selectDAtFx(sbtn2, false);
			}
		} else {
			abtnp.show();
			this.selectDepartment(sbtn, false);
		}
	},
	oldData: function (data, separator) {
		if (data == null) {
			return null;
		}
		if (data.type == null) {
			//兼容旧数据
			if (data.value != null) {
				if (data.value.indexOf("@") > -1) {
					data.type = "at";
				} else {
					data.type = "sel"
					// var vals = data.value.split(separator)
					// for (var i = 0, size_i = vals.length; i < size_i; i++) {
					// 	var val = vals[i];
					// 	if(data.value.length != 36){
					// 		data.type = "at"
					// 		break;
					// 	}
					// }
				}
			}
		}
	},
	buildDeptHtml: function (opt) {
		var id = opt.inputId;
		var addressSet = opt.addressSet;
		var filter = addressSet.filter;
		var multipleText = "";
		if (filter.addressSetting.choiceType == "multiple") {
			var separator = "空格";
			switch (addressSet.separator) {
				case "," :
					separator = "英文逗号";
					break;
				case "|":
					separator = "英文竖线";
					break;
			}
			multipleText = "，多个用" + separator + "隔开";
		}
		var text = "用户账号"
		if (filter) {
			if (filter.addressType == "dept") {
				text = "部门ID"
			}
		}
		var atPlaceholder = opt.atPlaceholder ? opt.atPlaceholder : "输入返回" + text + "的@公式" + multipleText;
		var html = [];
		html.push("	<div class=\"awsui-container address_at\" style='box-sizing: border-box;'>");
		html.push("		<input type='text' selinputvalShow id=\"", id + "_addr", "\">");
		html.push("		<input type=\"text\" style='display: none' selinputname id='sel_showName", id, "' />");
		html.push("		<input type='text' class='awsui-container-fxAt' selinputval id=\"", id, "\" name=\"", id, "\" placeholder=\"", atPlaceholder, "\">");
		html.push("		<div class=\"awsui-container-menu\" >");
		html.push("			<i class=\"awsui-iconfont awsui-container-menu-btn\" val=\"sel\" style='font-size: 16px;' title=\"", addressSet.filter.addressType == "dept" ? "选择部门" : "选择人员", "\" >&#59008;</i>");
		html.push("			<i class=\"awsui-iconfont awsui-container-menu-btn spe\" val=\"at\" title=\"输入公式\" >&#xe78f;</i>");
		html.push("		</div>");
		html.push("	</div>");
		return html.join("");
	},
	getOldValue: function (obj) {
		if (!$(obj).data("oldValue")) {
			$(obj).data("oldValue", {"sel": "", "at": ""});
		}
		return $(obj).data("oldValue");
	},
	setVal: function (target, data) {
		if (data == null) {
			return;
		}
		var $target = $(target);
		var divTarget = $target.find(".awsui-container");
		var oldValueCache = this.getOldValue(divTarget);
		var opt = $target.data("config");
		var deptOption = opt.addressSet;
		var separator = deptOption.separator ? deptOption.separator : " ";
		this.oldData(data, separator);
		if (data.type == "sel") {
			oldValueCache["at"] = "";
			oldValueCache["sel"] = data.value;
			$target.find("input[selinputval]").val(data.value);
			$target.find("input[selinputvalShow]").val(data.value).trigger("change");
			$target.find(".awsui-address").show();
			$target.find(".awsui-address-btn").hide();
			this.selectDepartment($target.find(".awsui-container-menu-btn[val=sel]"));
		} else {
			oldValueCache["sel"] = "";
			oldValueCache["at"] = data.value;
			$target.find(".awsui-container-fxAt").val(data.value);
			initFormulaEditor(data.value, window[$target.find(".awsui-container-fxAt").attr("id") + "_Codemirror"]);
			$target.find(".awsui-container-menu-btn[val=at]").click();
		}
	},
	getVal: function (target) {
		var value = "";
		var name = "";
		var type = "sel";
		if ($(target).find(".awsui-container-menu-btn.active").attr("val") == "sel") {
			value = $(target).find("input[selinputval]").val();
			name = $(target).find("input[selinputname]").val();
		} else {
			type = "at";
			value = $(target).find(".awsui-container-fxAt").val();
		}
		return {
			value: value,
			name: name,
			type: type
		}
	},
	selectDepartment: function (obj, changeValue) {
		var divTarget = this.tool.findParentObj(obj, ".awsui-container");
		divTarget.find(".awsui-container-fxAt").hide();
		divTarget.find(".awsui-container-fxAt").next().hide();
		divTarget.find("i[val=at]").css("color", "#aaa");
		//切换值
		if (changeValue !== false) {
			if (!obj.is(".active")) {
				var oldValueCache = this.getOldValue(divTarget);
				var oldValue = oldValueCache["sel"];
				oldValueCache["at"] = divTarget.find("input[selinputval]").val();
				divTarget.find("input[selinputval]").val(oldValue);
			}
		}
		this.setBtnSel(obj);
	},
	selectDAtFx: function (obj, changeValue) {
		var divTarget = this.tool.findParentObj(obj, ".awsui-container");
		// /divTarget.find(".awsui-container-fxAt").show().focus();
		divTarget.find(".awsui-container-fxAt").next().show();
		divTarget.find("i[val=at]").css("color", "#fff");
		//切换值
		if (changeValue !== false) {
			if (!obj.is(".active")) {
				var oldValueCache = this.getOldValue(divTarget);
				var oldValue = oldValueCache["at"];
				oldValueCache["sel"] = divTarget.find("input[selinputval]").val();
				divTarget.find("input[selinputval]").val(oldValue);
				initFormulaEditor(oldValue, window[divTarget.find("input[selinputval]").attr("id") + "_Codemirror"]);
			}
		}
		this.setBtnSel(obj);
	},
	setBtnSel: function (obj) {
		var menu = this.tool.findParentObj(obj, ".awsui-container-menu");
		var btns = menu.find(".awsui-container-menu-btn");
		btns.removeClass("active");
		if (btns.length > 1) {
			$(obj).addClass("active");
		}
	},
	tool: {
		findParentObj: function (thisObj, parentSelector) {
			return this._findParentObj($(thisObj), parentSelector, 0);
		},
		_findParentObj: function (thisObj, parentSelector, index) {
			index = index == null ? 0 : index;
			if (thisObj.is(parentSelector)) {
				return thisObj;
			} else {
				index++;
				if (index < 10) {
					return this._findParentObj(thisObj.parent(), parentSelector, index);
				} else {
					return null;
				}
			}
		}
	}
}
var initCompanySelect2Page = {
	valueToKey: function (value, type, callback) {
		if (typeof(value) =="undefined" || value == "" || value == null) {
			if (callback) {
				callback({});
			}
			return;
		}
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			data: {
				sid: $("#sid").val(),
				ids: value,
				type: type,
				cmd: "CONSOLE_M_ORG_COMPANY_SELECT_KEY_TO_VALUE"
			},
			ok: function (r) {
				if (callback) {
					callback(r.data.data);
				}
			}
		})
	},
	createData: function (options) {
		return {
			options: options,
			valueData: []
		}
	},
	resetValueData: function (target, value) {
		//用于setvalue时，提前ajax请求出所有name数据
		var domData = target.data("domData");
		var ids = value;
		if (ids instanceof Array) {
			ids = ids.join(",");
		}
		this.valueToKey(ids, domData.options.type, function (data) {
			$.extend(domData.valueData, data);
			//最后赋值
			target.val(value).trigger("change.select2");
		});
	},
	init: function (options) {
		var domData = new this.createData(options);
		options.target.data("domData", domData);
		if (typeof(options.value) !="undefined" && options.value.length > 0) {
			options.target.select2(); //预渲染；
		}
		this.valueToKey(options.value, options.type, function (data) {
			if (options.target.hasClass("select2-hidden-accessible")) {
				options.target.select2("destroy")
			}
			if (data != null) {
				$.extend(domData.valueData, data);
			}
			options.target.select2({
				ajax: {
					url: "./w",
					dataType: 'json',
					quietMillis: 250,
					delay: 250,
					data: function (params) { // page is the one-based page number tracked by Select2
						var page = params.page != null ? params.page : 1;
						return {
							cmd: "CONSOLE_M_ORG_COMPANY_SELECT_LIST",
							sid: $("#sid").val(),
							searchKey: params.term == null ? "" : params.term, //search term
							page: page, // page number,
							type: "entry" // all 所有未实现，entry 实体，virtual 虚拟
						};
					},
					processResults: function (ro, params) {
						var data = ro.data.data;
						var page = params.page || 1;
						return {
							//results: (new Function("return " + data.items))(),
							results: data.items,
							pagination: {
								more: (page * 20) < data.total_count //每页20条数据
							}
						}
					},
					results: function (ro, page) {
						var data = ro.data.data;
						var more = (page * 30) < data.total_count; // whether or not there are more results available
						// notice we return the value of more so Select2 knows if more results can be loaded
						return {results: data.items, more: more};
					}
				},
				templateSelection: function (params) {
					return domData.valueData[params.id] ? domData.valueData[params.id] : params.text;
				},
				editable: options.editable === true,
				tags: options.tags === true,
				multiple: options.multiple === true,
				seperator: options.seperator == null ? "," : options.seperator,
			//	minimumResultsForSearch: -1,
				placeholder : "请选择",
				selectListHeight: 150
			});
			if (typeof(options.value) !="undefined" && options.value != null && options.value != "") {
				options.target.append("<option value='" + options.value + "'>" + options.value + "</option>")
				options.target.val(options.value).trigger("change.select2");
			}
		});
	},
}

function setSelect2Val(obj, values, force) {
	if (values == null) {
		return;
	}
	var opt = obj.data("select2").options.options;
	var multiple = opt.multiple;
	var separator = opt.separator == null || opt.separator == "" ? "," : opt.separator;
	var valArray = values;
	if (typeof values == "string") {
		valArray = values.split(separator);
		if (obj.attr('id') == 'claimTeamId' && opt.separator == undefined && values.toUpperCase().indexOf("@FORM") > -1) {
			valArray = [];
			valArray.push(values);
		}
	}
	var isTags = opt.tags;
	if (force || isTags == "true" || isTags === true) {
		var html = "";
		for (var i = 0, size = valArray.length; i < size; i++) {
			var val = valArray[i];
			if (val == null || val == "") {
				continue;
			}
			if (obj.find("option[value=\"" + val + "\"]").length == 0) {
				html += "<option  data-select2-tag=\"true\" value=\"" + val + "\">" + val + "</option>";
			}
		}
		obj.append(html);
	}
	var selVal = valArray;
	if (!multiple) {
		if (typeof valArray != "string" && valArray.length > 0) {
			selVal = valArray[0]
		} else {
			selVal = values;
		}
	}
	if (obj.data("domData") != null) {
		initCompanySelect2Page.resetValueData(obj, selVal);
	} else {
		obj.val(selVal).trigger("change");
	}
}