var orgExtendParams = {
	orgConstant: {
		i18n: {
			kzsx: 扩展属性,
			glsx: 管理扩展属性,
			qd: 确定,
			gb: 关闭,
			bccg: 保存成功
		},
		dictKeyIdMap: {
			extend1: "extend1",
			extend2: "extend2",
			extend3: "extend3",
			extend4: "extend4",
			extend5: "extend5"
		}
	},
	defaultText: {},
	grid: {
		keyMap: {
			ext1: "extend1",
			ext2: "extend2",
			ext3: "extend3",
			ext4: "extend4",
			ext5: "extend5"
		},
		keyMapName: {},
		initColModel: function (colModel) {
			var datas = orgExtendParamDatas;
			for (var i = 0, size_i = colModel.length; i < size_i; i++) {
				var col = colModel[i];
				this.buildColModel(col, datas[this.keyMap[col.dataIndx]]);
			}
		},
		buildColModel: function (col, config) {
			if (config == null) {
				return;
			}
			var showName = config.showName[orgExtendParamDatas.params_lang];
			if (showName != "") {
				col.title = showName;
			}
			this.keyMapName[col.dataIndx] = col.title;
			col.title += (config.required ? "(<span style='color:red'>*</span>)" : "");
			if (config.uiType == "list") {
				var that = this;
				col.render = function (ui) {
					var dataCell = ui.rowData[ui.dataIndx]
					var lists = orgExtendParamDatas[that.keyMap[ui.dataIndx]].uiConfig.list;
					for (var i = 0; i < lists.length; i++) {
						var data = lists[i];
						if (data.id == dataCell) {
							return data.text;
						}
					}
					return dataCell;
				};
				col.editor = function (ui) {
					var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
					var dataCell = $.trim(data[rowIndx][colIndx]);
					var lists = orgExtendParamDatas[that.keyMap[colIndx]].uiConfig.list;
					var str = "<option value='' >" + 请选择 + "</option>";
					for (var i = 0; i < lists.length; i++) {
						var data = lists[i];
						str += "<option value='" + data.id + "' " + (data.id == dataCell ? 'selected' : '') + ">" + data.text + "</option>";
					}
					var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' >" + str + "</select>")
					$sel.appendTo($cell);
				}
				col.getEditCellData = function (ui) {
					var $cell = ui.$cell;
					return $cell.find("select").val();
				}
			}
		},
		buildDefault: function (datas) {
			for (var i = 0, size_i = datas.length; i < size_i; i++) {
				var datum = datas[i];
				for (var key in this.keyMap) {
					var config = orgExtendParamDatas[this.keyMap[key]];
					if (config != null) {
						if (config.uiType == "list") {
							datum[key] = config.uiConfig.listDefaultVal == null ? "" : config.uiConfig.listDefaultVal;
						} else {
							datum[key] = config.defaultVal;
						}
					}
				}
			}
			return datas;
		},
		validate: function (f, v) {
			if (this.keyMap[f]) {
				var config = orgExtendParamDatas[this.keyMap[f]];
				if (config != null && config.required) {
					var showName = this.keyMapName[f];
					if ($.trim(v) == '') {
						$.simpleAlert("[" + showName + "]" + 不允许为空, "info", 2000, {
							model: true
						});
						return false;
					}
				}
			}
			return true;
		}
	},
	init: function (config) {
		var $target = config.target;
		config.params = JSON.parse(unescape(config.params));
		if (config.params.isConsole) {
			$target.parent().css({
				"position": "relative"
			});
			$target.css({
				"position": "absolute",
				"top": "0px",
				"right": "15px",
				"font-size": "14px",
				"cursor": "pointer",
				"color": "#2196F3"
			});
			this.orgType = config.params.params_orgType;
			this.sid = config.sid;
			$target.append(this.buildBtn());
			this.buildParams(config.params);
		}
	},
	buildBtn: function () {
		var html = "<div id='orgExtendParamsBtn' onclick='orgExtendParams.openManager()'>" + this.orgConstant.i18n.kzsx + "</div>"
		return html;
	},
	refreshParams: function (params) {
		this.isCreate = false;
		this.buildParams(params);
	},
	buildParams: function (params) {
		var dictMap = this.orgConstant.dictKeyIdMap;
		this.lang = this.lang == null ? params.params_lang : this.lang;
		this.isCreate = params.params_isCreate
		if (params !== undefined) {
			for (var key in dictMap) {
				var domId = dictMap[key];
				var param = params[key];
				if (param !== undefined) {
					param.domId = domId;
					var text = this.setShowName(param);
					if (param.uiType == "list") {
						this.renderList(param);
					} else {
						this.renderText(param);
					}
					this.renderRequire(param, text);
				}
			}
		}
	},
	findTextDom: function (param) {
		var $dom = $("#" + param.domId);
		return $dom.parent().prev();
	},
	renderRequire: function (param, text) {
		var $enterDom = $("#" + param.domId);
		if (param.required) {
			$enterDom.attr("param_extend_required", text);
			$enterDom.parent().addClass("required");
		} else {
			$enterDom.removeAttr("param_extend_required");
			$enterDom.parent().removeClass("required");
		}
	},
	setShowName: function (param) {
		var showText = $.trim(param.showName[this.lang]);
		var $textDom = this.findTextDom(param);
		if (!this.defaultText[param.domId]) {
			this.defaultText[param.domId] = $textDom.text();
		}
		if (showText != null && showText != "") {
			$textDom.text(showText);
		} else {
			$textDom.text(this.defaultText[param.domId]);
		}
		return $textDom.text();
	},
	renderText: function (param) {
		var $dom = $("#" + param.domId);
		if (this.isCreate) {
			$dom.val(param.defaultVal);
		} else if ($dom.is("select")) {
			$dom.next().remove();
			var $p = $dom.parent();
			var val = $dom.val();
			$dom.remove();
			var $input = $("<input id='" + param.domId + "' name='" + param.domId + "' type=\"text\" class=\"txt\" >");
			$input.val(val);
			$p.append($input);
		}
	},
	renderList: function (param) {
		var $dom = $("#" + param.domId);
		var val = $dom.val();
		var $p = $dom.parent();
		$dom.remove();
		var selHtml = "<select id='" + param.domId + "' name='" + param.domId + "' style='width:calc(100% + 10px) !important;'></select>";
		$p.append(selHtml);
		$("#" + param.domId).select2({
			data: [{text: 请选择, id: ""}].concat(param.uiConfig.list)
		});
		$("#" + param.domId).next().css("width", "calc(100% + 10px) ");
		var selVal = "";
		if (this.isCreate) {
			if (param.uiConfig.listDefaultVal != null) {
				selVal = param.uiConfig.listDefaultVal;
			}
		} else if (val != null && val != "") {
			selVal = val;
		}
		$("#" + param.domId).val(selVal).trigger("change.select2");
	},
	saveValidata: function () {
		var isOk = true;
		$("[param_extend_required]").each(function () {
			if ($.trim($(this).val()) == "") {
				$.simpleAlert("[" + $(this).attr("param_extend_required") + "]" + 不允许为空, "info", 2000);
				isOk = false;
				return false;
			}
		});
		return isOk;
	},
	openManager: function () {
		var that = this;
		var buttons = [];
		if (!window.formReadonly) {
			buttons.push(
				{
					text: this.orgConstant.i18n.qd,
					cls: "blue",
					handler: function () {
						var orgObj = that.customDialog.win().orgExtendManagerPage;
						if (!orgObj) {
							that.customDialog.close();
							return;
						}
						var datas = orgObj.getDatas();
						if (datas === false) {
							return;
						}
						that.saveConfig(datas);
					}
				}
			);
		}
		buttons.push({
			text: this.orgConstant.i18n.gb,
			handler: function () {
				that.customDialog.close();
			}
		});
		var time = new Date().getTime();
		if(!top.extendParamsReadOnly) {
			top.extendParamsReadOnly = {}
		}
		top.extendParamsReadOnly[time] = window.formReadonly != null || window.isReadonly;
		/*
		if ($("#roleType").length > 0 && $("#relateRole").length > 0) {
			this.orgType = "position";
		}
		*/
		var url = "./w?sid=" + this.getSid() + "&cmd=CONSOLE_M_ORG_EXTEND_PARAM_OPEN&config=" + encodeURI(JSON.stringify({time: time,orgType: this.orgType}));
		this.customDialog.open({
			title: this.orgConstant.i18n.glsx,
			buttons: buttons,
			url: url
		});
	},
	customDialog: {
		frame: parent.parent,
		frameId: "openParamManager_9182",
		open: function (datas) {
			var that = this;
			datas.width = this.frame.$(this.frame).width() * 0.75;
			datas.height = this.frame.$(this.frame).height() * 0.65;
			datas.id = this.frameId;
			datas.onClose = function () {
				that.frame.$("#window-mask").css("z-index", 150);
			}
			var dlg = this.frame.FrmDialog.open(datas);
			this.frame.$("#" + dlg.div).css("z-index", 310);
			this.frame.$("#window-mask").css("z-index", 305);
		},
		win: function () {
			return this.frame.FrmDialog.dlgs[this.frameId].win();
		},
		close: function () {
			this.frame.FrmDialog.close(this.frameId);
			this.frame.$("#window-mask").css("z-index", 150);
		}
	},
	saveConfig: function (datas) {
		var that = this;
		$.simpleAlert("close");
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			data: {
				cmd: "CONSOLE_M_ORG_EXTEND_PARAM_SAVE",
				sid: this.getSid(),
				config: JSON.stringify({
					datas: datas,
					orgType: this.orgType
				})
			},
			dataType: "json",
			alert: false,
			success: function (ro) {
				$.simpleAlert("close");
				if (ro.result == "ok") {
					that.customDialog.close();
					$.simpleAlert(that.orgConstant.i18n.bccg, "ok", 2000);
					var params = {};
					for (var i = 0, size_i = datas.length; i < size_i; i++) {
						params["extend" + (i + 1)] = datas[i];
					}
					that.refreshParams(params);
				} else {
					var msg = ro.msg;
					if (ro.data && ro.data.desc) {
						msg += "\n" + ro.data.desc;
					}
					$.simpleAlert(msg, "error", 2000);
				}
			}
		});
	},
	getSid: function () {
		if (this.sid != null) {
			return this.sid;
		}
		if ($('#sid').length > 0) {
			return $('#sid').val();
		}
		if (window.sid !== undefined) {
			return sid;
		}
		if (window.sessionId !== undefined && typeof window.sessionId == "string") {
			return sessionId;
		}
	}
}
