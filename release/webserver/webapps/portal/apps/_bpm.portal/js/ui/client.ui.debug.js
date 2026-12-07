/*!
 * =====================================================
 * AWS表单UI组件运行时文件，包括基本的API
 * v1.0 (http://www.actionsoft.com.cn)
 * 发布后文件名：client.ui.js
 * =====================================================
 */

/*!
 * API，获取或设置UI组件的值
 *
 * @param {String} boItemName 字段名称
 * @param {String} value 将要设置的值
 */
function ui(boItemName, value, excuteDynamicRule) {
	if (value == undefined) {
		var val = "";
		var name = boItemName;
		if ($("#" + boItemName).length == 0) {
			if ($("#" + boItemName + "_0").attr("type") == "radio") { // 单选组
				$("input[name='" + name + "']").each(function (index, element) {
					if ($(element).prop("checked")) {
						val += $(element).val();
					}
				});
			} else if ($("#" + boItemName + "_0").attr("type") == "checkbox") { // 复选框
				jQuery("input[name='" + name + "']").each(function (index, element) {
					var separator = $(element).attr("separator");
					if (separator == undefined) {
						separator = ",";
					}
					if ($(element).attr("stype") != undefined && $(element).attr("stype") == "int") {
						if ($(element).prop("checked") == true) {
							val += "1";
						} else {
							val += "0";
						}
						val += separator;
					} else if ($(element).attr("stype") != undefined && $(element).attr("stype") == "boolean") {
						if ($(element).prop("checked") == true) {
							val += "true";
						} else {
							val += "false";
						}
						val += separator;
					} else if ($(element).attr("stype") != undefined && $(element).attr("stype") == "custom") {
						var customval = $(element).attr("customval");
						if (customval) {
							var temp = customval.split("|");
							if (temp.length == 2) {
								if ($(element).prop("checked") == true) {
									val += temp[0];
								} else {
									val += temp[1];
								}
								val += separator;
							}
						}
					} else {
						if ($(element).prop("checked") == true) {
							val += $(element).val() + separator;
						}
					}
				});
				if (val.length > 0) {
					val = val.substring(0, val.length - 1);
				}
			}
			return val;
		} else {
			var input = $("#" + boItemName);
			var type = input.attr('type');
			if (type) {
				type = type.toLowerCase();
			}
			if (type == 'datetime-local') {
				var dateTime = input.val();
				if (dateTime.indexOf("T") > -1) {
					dateTime = dateTime.replace("T", " ");
				}
				if (dateTime.indexOf(".") > -1) {
					dateTime = dateTime.substring(0, dateTime.indexOf("."));
				}
				if (dateTime.length === 16) {
					dateTime = dateTime + ":00";
				}
				val += dateTime;
			} else {
				if ($("#" + name).length > 0 && $("#" + name).hasClass("edui-default")) {// HTML排版
					value = UE.getEditor(name).getContent();
				} else if ($("#" + name + "_f_star").length > 0) {// 星标组件
					value = input.val() == "" ? 0 : input.val();
				} else if ($("#slider-" + name).length > 0 && $("#slider-" + name).hasClass("slider")) {// 滑杆
					value = input.val() == "" ? 0 : input.val();
				} else if ($("#" + name).length > 0 && $("#" + name).hasClass("currency")) {// 货币
					value = input.val().replace(/,/g, "");
				} else if ($("#_awsui_combobox_display_value_" + name).length > 0) {// 单行（支持键盘参考的单行）
					value = input.val();
				} else if ($("#" + name).length > 0 && $("#" + name).hasClass("moveSliderDiv")) {//手机ui单选组
					value = $("input[name=" + name + "]").val();
				} else {
					if (input.is("select")) {
						var config = UIInit.componentSettings[name];
						var sp = " ";
						if (config.setting && config.setting.separator) {
							sp = config.setting.separator
						}
						var selectVal = input.val();
						if (selectVal && $.isArray(selectVal)) {
							value = selectVal.join(sp);
						} else {
							value = selectVal;
						}
					} else {
						value = input.val();
					}
				}
				val = value;
			}
		}
		return val == undefined || val == null ? "" : val;
	} else {
		if ($("#" + boItemName).length == 0) {
			if ($("#" + boItemName + "_Readonly").attr("componentid") == "AWSUI.CheckboxGroups") {
				try {
					var isMobile = $("#isMobile").val() == 'true' ? true : false;
					var config = $("#CONFIG_" + frmMain.boDefName.value + boItemName).val();
					config = JSON.parse(config);
					var type = config.dataType;
					if (type == "sampleText") {
						var dataSource = config.data;
						if (typeof (dataSource) == "string") {
							dataSource = dataSource.split("|");
						}
						var v = value;
						var k = "";
						var val = "";
						var valueText = value;
						if (config.multiple || $("#" + boItemName + "_Readonly").attr("componentid") == "AWSUI.CheckboxGroups") {
							var newValue = "";
							var separator = config.separator != null ? config.separator : ",";
							var oldValue = v.split(separator);
							for (var i = 0; i < oldValue.length; i++) {
								for (var j in dataSource) {
									var item = dataSource[j];
									var id = item.indexOf(":") > -1 ? item.split(":")[0] : item;
									var text = item.indexOf(":") > -1 ? item.split(":")[1] : item;
									if (id == oldValue[i]) {
										newValue += text + config.separator;
										break;
									}
								}
							}
							newValue = newValue.substr(0, newValue.length - 1);
							var bodyHtml = "";
							var valueArr = value.split(separator);
							var textArr = newValue.split(separator);
							if (!isMobile) {
								bodyHtml = "<tbody><tr>";
								for (var m = 0; m < valueArr.length; m++) {
									bodyHtml += "<td style=\"width:20%;vertical-align:top;\" id=\"" + boItemName + "_Tip\"><img checked=\"checked\" src=\"../apps/_bpm.portal/img/icheck_checkbox_check.png\"><input style=\"display:none;\" type=\"checkbox\" disabled name=\"" + boItemName + "\" checked=\"checked\" id=\"" + boItemName + "_" + m + "\" separator=',' value=\"" + valueArr[m] + "\"><label class=\"awsui-checkbox-label\" for=\"" + boItemName + "_" + m + "\">" + textArr[m] + "</label></td>";
								}
								bodyHtml += "<\tbody><\tr>"
							} else {
								for (var m = 0; m < valueArr.length; m++) {
									bodyHtml += "<div class=\"mui-input-row mui-checkbox mui-left\"";
									bodyHtml += "style=\"display:inline-block;width:50%;vertical-align:top;\">";
									bodyHtml += "<label>" + textArr[m] + "</label>";
									bodyHtml += "<input style=\"width:0px;height:0px\" type=\"checkbox\" checked=\"checked\" name=\"" + boItemName + "\"";
									bodyHtml += "	id=\"" + boItemName + "_" + m + "\" separator=\",\" value=\"" + valueArr[m] + "\" disabled></div>";
								}
							}
							$("#" + boItemName + "_Readonly").html(bodyHtml);
						} else {
							for (var j in dataSource) {
								var item = dataSource[j];
								if (typeof (item) == "object") {
									k = item.id || item.value;
									val = item.text || item.label;
									// k = val;
								} else if (item.indexOf(":") > -1) {
									k = item.split(":")[0];
									val = item.split(":")[1];
								} else {
									k = val = item;
								}
								if (k == v) {
									valueText = val;
									$("#" + boItemName + "_Readonly").html(valueText);
									break;
								}
							}
						}
					} else {
						//根据key请求val
						config.dataSource = []; //避免dataSource值过大，base64转码过慢
						var bindValue = {};
						if (config.cascade) {
							for (var k in config.cascade) {
								var key = k.replace("$", "");
								var separator = config.separator != null ? config.separator : ",";
								bindValue[key] = ui(key).split(separator);
							}
						}
						awsui.ajax.request({
							type: "POST",
							url: "./jd",
							async: false,
							dataType: "json",
							data: {
								sid: $("#sid").val(),
								cmd: "CLIENT_UI_SELECT2_SOURCE",
								boEntityName: frmMain.boDefName.value,
								boItemName: boItemName,
								config: BASE64.encoder(awsui.encode(config)),
								bindValue: JSON.stringify(bindValue)
							},
							success: function (r) {
								var dataSource = r;
								var v = value;
								var newValue = "";
								if (config.multiple || $("#" + boItemName + "_Readonly").attr("componentid") == "AWSUI.CheckboxGroups") {
									var separator = config.separator != null ? config.separator : ",";
									var oldValue = v.split(separator);
									for (var i = 0; i < oldValue.length; i++) {
										for (var j in dataSource) {
											var item = dataSource[j];
											var id = item.id || item.value;
											var text = item.text || item.label;
											if (id == oldValue[i]) {
												newValue += text + config.separator;
												break;
											}
										}
									}
									newValue = newValue.substr(0, newValue.length - 1);
								} else {
									for (var j in dataSource) {
										var item = dataSource[j];
										var id = item.id || item.value;
										var text = item.text || item.label;
										if (id == v) {
											newValue = text;
											break;
										}
									}
								}
								var bodyHtml = "";
								var valueArr = value.split(config.separator);
								var textArr = newValue.split(config.separator);
								if (!isMobile) {
									bodyHtml = "<tbody><tr>";
									for (var m = 0; m < valueArr.length; m++) {
										bodyHtml += "<td style=\"width:20%;vertical-align:top;\" id=\"" + boItemName + "_Tip\"><img checked=\"checked\" src=\"../apps/_bpm.portal/img/icheck_checkbox_check.png\"><input style=\"display:none;\" type=\"checkbox\" disabled name=\"" + boItemName + "\" checked=\"checked\" id=\"" + boItemName + "_" + m + "\" separator=',' value=\"" + valueArr[m] + "\"><label class=\"awsui-checkbox-label\" for=\"" + boItemName + "_" + m + "\">" + textArr[m] + "</label></td>";
									}
									bodyHtml += "<\tbody><\tr>";
								} else {
									for (var m = 0; m < valueArr.length; m++) {
										bodyHtml += "<div class=\"mui-input-row mui-checkbox mui-left\"";
										bodyHtml += "style=\"display:inline-block;width:50%;vertical-align:top;\">";
										bodyHtml += "<label>" + textArr[m] + "</label>";
										bodyHtml += "<input style=\"width:0px;height:0px\" type=\"checkbox\" checked=\"checked\" name=\"" + boItemName + "\"";
										bodyHtml += "	id=\"" + boItemName + "_" + m + "\" separator=\",\" value=\"" + valueArr[m] + "\" disabled></div>";
									}
								}
								$("#" + boItemName + "_Readonly").html(bodyHtml);
							}
						});
					}
				} catch (e) {
					$("#" + boItemName + "_Readonly").html(value);
					executeDynamicRule(boItemName, value);
				}

			} else {
				var inputs = $("input[name=" + boItemName + "]");
				var checkType = $("#" + boItemName + "_0").attr("type");
				if (typeof (checkType) != "undefined") {
					var inputValDom = $("input[name=" + boItemName + "][value='" + value + "']");
					if (checkType == "radio") { // 单选组
						if (inputs.prev().length > 0) { // 只读
							inputs.prop("checked", false);
							inputs.prev().removeAttr("checked");
							inputs.prev().attr("src", "../apps/_bpm.portal/img/icheck_radio_uncheck.png");
							inputValDom.prop("checked", true);
							inputValDom.prev().attr("checked", "checked");
							inputValDom.prev().attr("src", "../apps/_bpm.portal/img/icheck_radio_check.png");
							inputValDom.trigger("ifClicked"); // 触发点击事件
						} else {
							inputs.check("option", "checked", false);
							inputValDom.check("option", "checked", true);
						}
					} else if (checkType == "checkbox") { // 复选框
						var values = value.split(",");
						if (inputs.prev().length > 0) { // 只读
							inputs.prop("checked", false);
							inputs.prev().removeAttr("checked");
							inputs.prev().attr("src", "../apps/_bpm.portal/img/icheck_checkbox_uncheck.png");
							$.each(values, function (index, val) {
								$("input[name=" + boItemName + "][value='" + val + "']").prop("checked", true);
								$("input[name=" + boItemName + "][value='" + val + "']").prev().attr("checked", "checked");
								$("input[name=" + boItemName + "][value='" + val + "']").prev().attr("src", "../apps/_bpm.portal/img/icheck_checkbox_check.png");
								inputValDom.trigger("ifClicked"); // 触发点击事件
							});
						} else {
							inputs.check("option", "checked", false);
							$.each(values, function (index, val) {
								$("input[name=" + boItemName + "][value='" + val + "']").check("option", "checked", true);
							});
						}
					}
				}
			}
		} else if ($("#" + boItemName).parent().hasClass("awsui-address")) { //  地址簿
			$("#" + boItemName).val(value).trigger("change");
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Address" && $("#Label_" + boItemName + "_Readonly").length > 0) {//地址薄不可编辑时
			$("#Label_" + boItemName + "_Readonly").find(".awsui-item").remove();
			if (value != '') {
				var sep = ",";
				if (value.indexOf(" ") > 0) {
					sep = " ";
				} else if (value.indexOf("|") > 0) {
					sep = "|";
				}
				var values = value.split(sep);
				for (var i = 0; i < values.length; i++) {
					$("#Label_" + boItemName + "_Readonly>div").append('<div class="awsui-item readonly" value="' + values[i] + '" sourceid="' + values[i] + '"><div class="awsui-item-t">' + values[i] + '</div></div>');
				}
			} else {
				var inputHtml = $("#" + boItemName + "").prop("outerHTML");
				$("#Label_" + boItemName + "_Readonly").children().html(inputHtml);
			}
			$("#" + boItemName).val(value);
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Currency") {// 货币
			var s = value;
			if (s == '') {
				s = 0;
			}
			s = (s + "").replace(/[^\d\.-]/g, "");
			var l = s.split(".")[0].split("").reverse(),
				r = s.split(".")[1];
			var t = ""; // 整数部分
			for (i = 0; i < l.length; i++) {
				t += l[i] + ((i + 1) % 3 == 0 && (i + 1) != l.length ? "," : "");
			}
			s = t.split("").reverse().join("");
			if (r) {
				s += ".";
				s += r;
			}
			$("#" + boItemName).val(s);
			$("#" + boItemName + "_Readonly").html(s);
		} else if ($("#slider-" + boItemName).length > 0) {
			//滑杆
			var slider = eval("slider_" + boItemName);
			slider.setValue(value);
		} else {
			if ($("#" + boItemName).attr("type") == "select2") {
				if (value.indexOf(",") > -1 || value.indexOf("|") || value.indexOf(" ") > -1) {
					var sep = " ";
					if (value.indexOf("|") > -1) {
						sep = "|";
					} else if (value.indexOf(",") > -1) {
						sep = ","
					}
					var values = value.split(sep);
					$("#" + boItemName).val(values).trigger("change");
				} else {
					$("#" + boItemName).val(value).trigger("change");
				}
			} else {
				var oldValue = $("#" + boItemName).val();
				if (oldValue != value) {
					$("#" + boItemName).val(value).trigger("change")
				}
			}
			if ($("#" + boItemName + "_mobileopen").length > 0) {
				if ($("#" + boItemName + "_mobileopen").attr("uitype") == "AWSUI.ComboBox") {
					try {
						var config = $("#CONFIG_" + frmMain.boDefName.value + boItemName).val();
						config = JSON.parse(config);
						var type = config.dataType;
						if (type == "sampleText") {
							var dataSource = config.data;
							var v = value;
							var k = "";
							var val = "";
							var valueText = value;
							if (config.multiple) {
								var newValue = "";
								var separator = config.separator != null ? config.separator : ",";
								var oldValue = v.split(separator);
								for (var i = 0; i < oldValue.length; i++) {
									for (var j in dataSource) {
										var item = dataSource[j];
										var id = item.id || item.value;
										var text = item.text || item.label;
										if (id == oldValue[i]) {
											newValue += text + config.separator;
											break;
										}
									}
								}
								newValue = newValue.substr(0, newValue.length - 1);
								$("#" + boItemName + "_mobileopen").val(newValue).trigger("change");
								if (excuteDynamicRule == undefined || excuteDynamicRule == true){
									executeDynamicRule(boItemName, value);
							    }
							} else {
								for (var j in dataSource) {
									var item = dataSource[j];
									if (typeof (item) == "object") {
										k = item.id || item.value;
										val = item.text || item.label;
										// k = val;
									} else if (item.indexOf(":") > -1) {
										k = item.split(":")[0];
										val = item.split(":")[1];
									} else {
										k = val = item;
									}
									if (k == v) {
										valueText = val;
										$("#" + boItemName + "_mobileopen").val(valueText);
										if (excuteDynamicRule == undefined || excuteDynamicRule == true) {
											executeDynamicRule(boItemName, value);
										}
										break;
									}
								}
							}
						} else {
							//根据key请求val
							config.dataSource = []; //避免dataSource值过大，base64转码过慢
							var bindValue = {};
							if (config.cascade) {
								for (var k in config.cascade) {
									var key = k.replace("$", "");
									var separator = config.separator != null ? config.separator : ",";
									bindValue[key] = ui(key).split(separator);
								}
							}
							awsui.ajax.request({
								type: "POST",
								url: "./jd",
								async: false,
								dataType: "json",
								data: {
									sid: $("#sid").val(),
									cmd: "CLIENT_UI_SELECT2_SOURCE",
									boEntityName: frmMain.boDefName.value,
									boItemName: boItemName,
									config: BASE64.encoder(awsui.encode(config)),
									bindValue: JSON.stringify(bindValue)
								},
								success: function (r) {
									var dataSource = r;
									var v = value;
									var newValue = "";
									if (config.multiple) {
										var separator = config.separator != null ? config.separator : ",";
										var oldValue = v.split(separator);
										for (var i = 0; i < oldValue.length; i++) {
											for (var j in dataSource) {
												var item = dataSource[j];
												var id = item.id || item.value;
												var text = item.text || item.label;
												if (id == oldValue[i]) {
													newValue += text + config.separator;
													break;
												}
											}
										}
										newValue = newValue.substr(0, newValue.length - 1);
									} else {
										for (var j in dataSource) {
											var item = dataSource[j];
											var id = item.id || item.value;
											var text = item.text || item.label;
											if (id == v) {
												newValue = text;
												break;
											}
										}
									}
									$("#" + boItemName + "_mobileopen").val(newValue).trigger("change");
									var isMobile = $("#isMobile").val() == 'true' ? true : false;
									if (isMobile) {
										//移动端 级联配置设置option时机，保证点击时有值
                                        if(typeof(mobileComboBoxUI.configs[boItemName]) == "undefined"){
                                            mobileComboBoxUI.configs[boItemName] = {};
                                        }
										mobileComboBoxUI.configs[boItemName].data = dataSource;
										$('#' + boItemName).data("dataSource", dataSource);
									}
									if (excuteDynamicRule == undefined || excuteDynamicRule == true) {
										executeDynamicRule(boItemName, value);
									}
								}
							});
						}
					} catch (e) {
						$("#" + boItemName + "_mobileopen").val(value).trigger("change");
						if (excuteDynamicRule == undefined || excuteDynamicRule == true) {
							executeDynamicRule(boItemName, value);
						}
					}
				} else if ($("#" + boItemName + "_mobileopen").attr("uitype") == "AWSUI.RadioGroups" || $("#" + boItemName + "_mobileopen").attr("uitype") == "AWSUI.CheckboxGroups") {
					try {
						var config = $("#CONFIG_" + frmMain.boDefName.value + boItemName).val();
						config = JSON.parse(config);
						var type = config.dataType;
						if (type == "sampleText") {
							var dataSource = config.data.split("|");
							var v = value;
							var k = "";
							var val = "";
							var valueText = value;
							if (config.multiple) {
								var newValue = "";
								var separator = config.separator != null ? config.separator : ",";
								var oldValue = v.split(separator);
								for (var i = 0; i < oldValue.length; i++) {
									for (var j in dataSource) {
										var item = dataSource[j];
										var id = item.id || item.value;
										var text = item.text || item.label;
										if (id == oldValue[i]) {
											newValue += text + config.separator;
											break;
										}
									}
								}
								newValue = newValue.substr(0, newValue.length - 1);
								$("#" + boItemName + "_mobileopen").val(newValue).trigger("change");
								if (excuteDynamicRule == undefined || excuteDynamicRule == true) {
									executeDynamicRule(boItemName, value);
								}
							} else {
								for (var j in dataSource) {
									var item = dataSource[j];
									if (typeof (item) == "object") {
										k = item.id || item.value;
										val = item.text || item.label;
										// k = val;
									} else if (item.indexOf(":") > -1) {
										k = item.split(":")[0];
										val = item.split(":")[1];
									} else {
										k = val = item;
									}
									if (k == v) {
										valueText = val;
										$("#" + boItemName + "_mobileopen").val(valueText);
										if (excuteDynamicRule == undefined || excuteDynamicRule == true) {
											executeDynamicRule(boItemName, value);
										}
										break;
									}
								}
							}
						} else {
							//根据key请求val
							config.dataSource = []; //避免dataSource值过大，base64转码过慢
							var bindValue = {};
							if (config.cascade) {
								for (var k in config.cascade) {
									var key = k.replace("$", "");
									var separator = config.separator != null ? config.separator : ",";
									bindValue[key] = ui(key).split(separator);
								}
							}
							awsui.ajax.request({
								type: "POST",
								url: "./jd",
								async: false,
								dataType: "json",
								data: {
									sid: $("#sid").val(),
									cmd: "CLIENT_UI_SELECT2_SOURCE",
									boEntityName: frmMain.boDefName.value,
									boItemName: boItemName,
									config: BASE64.encoder(awsui.encode(config)),
									bindValue: JSON.stringify(bindValue)
								},
								success: function (r) {
									var dataSource = r;
									var v = value;
									var newValue = "";
									if (config.multiple) {
										var separator = config.separator != null ? config.separator : ",";
										var oldValue = v.split(separator);
										for (var i = 0; i < oldValue.length; i++) {
											for (var j in dataSource) {
												var item = dataSource[j];
												var id = item.id || item.value;
												var text = item.text || item.label;
												if (id == oldValue[i]) {
													newValue += text + config.separator;
													break;
												}
											}
										}
										newValue = newValue.substr(0, newValue.length - 1);
									} else {
										for (var j in dataSource) {
											var item = dataSource[j];
											var id = item.id || item.value;
											var text = item.text || item.label;
											if (id == v) {
												newValue = text;
												break;
											}
										}
									}
									$("#" + boItemName + "_mobileopen").val(newValue).trigger("change");
									if (excuteDynamicRule == undefined || excuteDynamicRule == true) {
										executeDynamicRule(boItemName, value);
									}
								}
							});
						}
					} catch (e) {
						$("#" + boItemName + "_mobileopen").val(value).trigger("change");
						if (excuteDynamicRule == undefined || excuteDynamicRule == true) {
							executeDynamicRule(boItemName, value);
						}
					}
				} else {
					$("#" + boItemName + "_mobileopen").val(value).trigger("change");
					if (excuteDynamicRule == undefined || excuteDynamicRule == true) {
						executeDynamicRule(boItemName, value);
					}
				}
			}
			if ($("#" + boItemName + "_Readonly").length > 0) {
				if ($("#" + boItemName).attr("componentid") == "AWSUI.ComboBox") {
					try {
						var config = $("#CONFIG_" + frmMain.boDefName.value + boItemName).val();
						config = JSON.parse(config);
						var type = config.dataType;
						if (type == "sampleText") {
							var dataSource = config.data;
							if (typeof (dataSource) == "string") {
								dataSource = dataSource.split("|");
							}
							var v = value;
							var k = "";
							var val = "";
							var valueText = value;
							if (config.multiple) {
								var newValue = "";
								var separator = config.separator != null ? config.separator : ",";
								var oldValue = v.split(separator);
								for (var i = 0; i < oldValue.length; i++) {
									for (var j in dataSource) {
										var item = dataSource[j];
										var id = item.id || item.value;
										var text = item.text || item.label;
										if (id == oldValue[i]) {
											newValue += text + config.separator;
											break;
										}
									}
								}
								newValue = newValue.substr(0, newValue.length - 1);
								$("#" + boItemName + "_Readonly").html(newValue);
							} else {
								for (var j in dataSource) {
									var item = dataSource[j];
									if (typeof (item) == "object") {
										k = item.id || item.value;
										val = item.text || item.label;
										// k = val;
									} else if (item.indexOf(":") > -1) {
										k = item.split(":")[0];
										val = item.split(":")[1];
									} else {
										k = val = item;
									}
									if (k == v) {
										valueText = val;
										$("#" + boItemName + "_Readonly").html(valueText);
										break;
									}
								}
							}
						} else {
							//根据key请求val
							config.dataSource = []; //避免dataSource值过大，base64转码过慢
							var bindValue = {};
							if (config.cascade) {
								for (var k in config.cascade) {
									var key = k.replace("$", "");
									var separator = config.separator != null ? config.separator : ",";
									bindValue[key] = ui(key).split(separator);
								}
							}
							awsui.ajax.request({
								type: "POST",
								url: "./jd",
								async: false,
								dataType: "json",
								data: {
									sid: $("#sid").val(),
									cmd: "CLIENT_UI_SELECT2_SOURCE",
									boEntityName: frmMain.boDefName.value,
									boItemName: boItemName,
									config: BASE64.encoder(awsui.encode(config)),
									bindValue: JSON.stringify(bindValue)
								},
								success: function (r) {
									var dataSource = r;
									var v = value;
									var newValue = "";
									if (config.multiple) {
										var separator = config.separator != null ? config.separator : ",";
										var oldValue = v.split(separator);
										for (var i = 0; i < oldValue.length; i++) {
											for (var j in dataSource) {
												var item = dataSource[j];
												var id = item.id || item.value;
												var text = item.text || item.label;
												if (id == oldValue[i]) {
													newValue += text + config.separator;
													break;
												}
											}
										}
										newValue = newValue.substr(0, newValue.length - 1);
									} else {
										for (var j in dataSource) {
											var item = dataSource[j];
											var id = item.id || item.value;
											var text = item.text || item.label;
											if (id == v) {
												newValue = text;
												break;
											}
										}
									}
									$("#" + boItemName + "_Readonly").html(newValue);
								}
							});
						}
					} catch (e) {
						$("#" + boItemName + "_Readonly").html(value);
						executeDynamicRule(boItemName, value);
					}
				} else {
					$("#" + boItemName + "_Readonly").html(value);
				}
				if (excuteDynamicRule == undefined || excuteDynamicRule == true) {
					executeDynamicRule(boItemName, value);
				}
			}
		}
	}
}

/*!
 * API，设置UI组件是否可编辑
 *
 * @param {String} boItemName 字段名称
 * @param {Boolean} isEditable true：显示，false：隐藏
 */
function uiEditable(boItemName, isEditable) {
	// 查找组件
	var isMobile = $("#isMobile").val() == 'true' ? true : false;
	if (isMobile) {
		if ($("#" + boItemName).attr("componentid") == "AWSUI.ComboBox") {
			if (isEditable) {
				$('#' + boItemName).removeAttr('disabled');
				$('#' + boItemName + '_mobileopen').removeAttr("disabled");
				$('#' + boItemName + '_mobileopen').siblings('.mui-icon-span').show();
			} else {
				$('#' + boItemName).attr("disabled", "disabled");
				$('#' + boItemName + '_mobileopen').attr("disabled", "disabled");
				$('#' + boItemName + '_mobileopen').siblings('.mui-icon-span').hide();
			}
		} else if ($('#' + boItemName + '_mobileopen').length > 0) {
			if (isEditable) {
				$('#' + boItemName + '_mobileopen').removeAttr("disabled");
			} else {
				$('#' + boItemName + '_mobileopen').attr("disabled", "disabled");
			}
		} else if ($("#milestone" + boItemName).length > 0) {//里程碑
			item = $("#milestone" + boItemName);
			if (isEditable) {
				$("#" + boItemName).milestone("readonly", false);
			} else {
				$("#" + boItemName).milestone("readonly", true);
			}
		} else if ($("#" + boItemName).hasClass("js-switch")) {
			//开关
			var switchButton = eval("switchButton_" + boItemName);
			if (isEditable) {
				switchButton.enable();
			} else {
				switchButton.disable();
			}
		} else if ($("[name=" + boItemName + "]").attr("type") == "checkbox") {
			//多选组
			if (isEditable) {
				$("[name=" + boItemName + "]").check("enable");
			} else {
				$("[name=" + boItemName + "]").check("disable");
			}
		} else if ($("#slider-" + boItemName + "-value").length > 0) {
			//滑杆
			if (isEditable) {
				$("#slider-" + boItemName + "-value").removeAttr("disabled");
			} else {
				$("#slider-" + boItemName + "-value").attr("disabled", "disabled");
			}
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.TreeDictionary") {
			//树形字典
			if (isEditable) {
				$("#" + boItemName + "VAL").removeAttr("disabled");
			} else {
				$("#" + boItemName + "VAL").attr("disabled", "disabled");
			}
		} else if ($("#" + boItemName).hasClass("edui-default")) {
			var um = UE.getEditor(boItemName);
			um.addListener('ready', function () {
				if (isEditable) {
					um.setEnabled();
				} else {
					um.setDisabled();
				}
			});
			try {
				if (isEditable) {
					um.setEnabled();
				} else {
					um.setDisabled();
				}
			} catch (e) {
			}
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Button") {
			//按钮
			if (isEditable) {
				$("#BTN_" + boItemName).removeAttr("disabled");
			} else {
				$("#BTN_" + boItemName).attr("disabled", "disabled");
			}
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Team") {
			//群组
			if (isEditable) {
				$("#" + boItemName + "VAL").removeAttr("disabled");
			} else {
				$("#" + boItemName + "VAL").attr("disabled", "disabled");
			}
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.TreeDictionary") {
			//树形字典
			if (isEditable) {
				$("#" + boItemName + "VAL").removeAttr("disabled");
			} else {
				$("#" + boItemName + "VAL").attr("disabled", "disabled");
			}
		} else if ($("#" + boItemName).attr("type") == "text/plain") {//html没加载完特殊处理下)
			var um = UE.getEditor(boItemName);
			um.addListener('ready', function () {
				if (isEditable) {
					um.setEnabled();
				} else {
					um.setDisabled();
				}
			});
		} else if ($("#awsui-address-" + boItemName).length > 0) {//地址簿
			if (isEditable) {
				$("#" + boItemName).removeAttr("disabled");
				$("#awsui-address-" + boItemName).find(".awsui-address-btn").removeClass("disable");
			} else {
				$("#" + boItemName).attr("disabled", "disabled");
				$("#awsui-address-" + boItemName).find(".awsui-address-btn").addClass("disable");
			}
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.MobileLocation") { //定位组件
			if (isEditable) {
				$("#" + boItemName).removeAttr('disabled');
				$('#btn-map-' + boItemName).removeAttr('disabled');
			} else {
				$("#" + boItemName).attr('disabled', 'disabled');
				$('#btn-map-' + boItemName).attr('disabled', 'disabled');
			}
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.AddressSelector") { //省市县组件
			if (isEditable) {
				$("#" + boItemName).removeAttr('disabled');
				$('#' + boItemName + '_addressSelector').css('background-color', '');
				$('#' + boItemName + '_addressSelector').next('.mui-icon-span').show();
				$('#' + boItemName + '_addressSelectorLocation').show();
				$("#" + boItemName + '_addressSelectorDetail').removeAttr('disabled');
			} else {
				$("#" + boItemName).attr('disabled', 'disabled');
				$('#' + boItemName + '_addressSelector').css('background-color', '#f2f2f2');
				$('#' + boItemName + '_addressSelector').next('.mui-icon-span').hide();
				$('#' + boItemName + '_addressSelectorLocation').hide();
				$("#" + boItemName + '_addressSelectorDetail').attr('disabled', 'disabled');
			}
		} else {
			if (isEditable) {
				$("#" + boItemName).removeAttr("disabled");
				$("#" + boItemName).removeClass("disable");
			} else {
				$("#" + boItemName).attr("disabled", "disabled");
				$("#" + boItemName).addClass("disable");
			}
		}
	} else {
		if ($("#" + boItemName).prev().hasClass("awsui-select-text") && $("#" + boItemName).parent().hasClass("awsui-select-span")) {
			//customSelect列表
			if (isEditable) {
				$("#" + boItemName).removeAttr("readOnly");
			} else {
				$("#" + boItemName).attr("readOnly", "readOnly");
			}
		} else if ($("#milestone" + boItemName).length > 0) {//里程碑
			item = $("#milestone" + boItemName);
			if (isEditable) {
				$("#" + boItemName).milestone("readonly", false);
			} else {
				$("#" + boItemName).milestone("readonly", true);
			}
		} else if ($("#" + boItemName).hasClass("awsui-buttonedit")) {
			//字典类
			if (isEditable) {
				$("#" + boItemName).removeAttr("disabled");
				$("#" + boItemName).removeClass("disable");
			} else {
				$("#" + boItemName).attr("disabled", "disabled");
				$("#" + boItemName).addClass("disable");
			}
		} else if ($("[name=" + boItemName + "]").hasClass("awsui-checkbox")) {
			//多选组
			if (isEditable) {
				$("[name=" + boItemName + "]").check("enable");
			} else {
				$("[name=" + boItemName + "]").check("disable");
			}
		} else if ($("[name=" + boItemName + "]").hasClass("awsui-radio")) {
			//单选组
			if (isEditable) {
				$("[name=" + boItemName + "]").check("enable");
			} else {
				$("[name=" + boItemName + "]").check("disable");
			}
		} else if ($("#" + boItemName).attr("type") == "select2") {
			//select2列表
			if (isEditable) {
				$("#" + boItemName).prop("disabled", false);
				$("#" + boItemName).next().removeClass("select2-container--disabled");
			} else {
				$("#" + boItemName).prop("disabled", true);
				$("#" + boItemName).next().addClass("select2-container--disabled");
			}
		} else if ($("#" + boItemName).hasClass("js-switch")) {
			//开关
			var switchButton = eval("switchButton_" + boItemName);
			if (isEditable) {
				switchButton.enable();
			} else {
				switchButton.disable();
			}
		} else if ($("#slider-" + boItemName).length > 0) {
			//滑杆
			var slider = eval("slider_" + boItemName);
			if (isEditable) {
				slider.enable();
			} else {
				slider.disable();
			}
		} else if ($("#upfile_up_" + boItemName + "_File").length > 0) {
			//附件
			if (isEditable) {
			} else {
			}
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Button") {
			//按钮
			if (isEditable) {
				$("#BTN_" + boItemName).removeAttr("disabled");
				if ($("#BTN_" + boItemName).attr("clickFun")) {
					$("#BTN_" + boItemName).attr("onclick", $("#BTN_" + boItemName).attr("clickFun"));
				}
			} else {
				$("#BTN_" + boItemName).attr("disabled", "disabled");
				if ($("#BTN_" + boItemName).attr("onclick")) {
					$("#BTN_" + boItemName).attr("clickFun", $("#BTN_" + boItemName).attr("onclick"));
					$("#BTN_" + boItemName).removeAttr("onclick");
				}
			}
		} else if ($("#" + boItemName).hasClass("edui-default")) {
			//HTML
			var um = UE.getEditor(boItemName);
			if (isEditable) {
				um.setEnabled();
			} else {
				um.setDisabled();
			}
		} else if ($("#" + boItemName).attr("type") == "text/plain") {//HTML没加载完特殊处理下)
			var um = UE.getEditor(boItemName);
			um.addListener('ready', function () {
				if (isEditable) {
					um.setEnabled();
				} else {
					um.setDisabled();
				}
			});
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.TreeDictionary") {
			//树形字典
			if (isEditable) {
				$("#" + boItemName + "VAL").removeAttr("disabled");
			} else {
				$("#" + boItemName + "VAL").attr("disabled", "disabled");
			}
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.FlatDictionary") {
			//平板字典
			if (isEditable) {
				$("#" + boItemName + "_DISPLAY").removeAttr("disabled");
			} else {
				$("#" + boItemName + "_DISPLAY").attr("disabled", "disabled");
			}
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Team") {
			//群组
			if (isEditable) {
				$("#" + boItemName + "VAL").removeAttr("disabled");
			} else {
				$("#" + boItemName + "VAL").attr("disabled", "disabled");
			}
		} else if ($("#" + boItemName).parent().hasClass("awsui-address")) { // 地址簿
			var inp = $("#" + boItemName);
			var addressDiv = inp.parent();
			var addressBtn = addressDiv.find(".awsui-address-btn");
			if (isEditable) {
				inp.removeAttr("disabled");
				addressBtn.removeClass("disable");
				addressDiv.find(".awsui-item").css("padding-right", "0px");
				addressDiv.find(".awsui-item-del").show();
			} else {
				inp.attr("disabled", "disabled");
				addressBtn.addClass("disable");
				addressDiv.find(".awsui-item-del").hide();
				addressDiv.find(".awsui-item").css("padding-right", "8px");
			}
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.RelatedProcessTask") { // 关联流程任务
			var inp = $("#" + boItemName);
			var frm = inp.prev();
			var btn = frm.contents().find("button:button");
			if (isEditable) {
				inp.removeAttr("disabled");
				btn.removeClass("disable");
			} else {
				inp.attr("disabled", "disabled");
				btn.addClass("disable");
			}
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.AddressSelector") { //省市县组件
			if (isEditable) {
				$("#" + boItemName).removeAttr('disabled');
				$("#" + boItemName + '_addressSelectorDetail').removeAttr('disabled');
				$('#' + boItemName + '_addressSelector').css('background-color', '#ffffff');
				$('#' + boItemName + '_addressSelector').css('cursor', 'pointer');
			} else {
				$("#" + boItemName).attr('disabled', 'disabled');
				$("#" + boItemName + '_addressSelectorDetail').attr('disabled', 'disabled');
				$('#' + boItemName + '_addressSelector').css('background-color', '#f2f2f2');
				$('#' + boItemName + '_addressSelector').css('cursor', 'not-allowed');
			}
		} else {
			//普通组件
			if (isEditable) {
				$("#" + boItemName).removeAttr("disabled");
				$("#" + boItemName).css("background-color", "");
			} else {
				$("#" + boItemName).attr("disabled", "disabled");
				$("#" + boItemName).css("background-color", "#eee");
			}
		}
	}
}

/*!
 * API，设置组件的显示/隐藏，同时通过boItemName尝试查找该组件的lable（即boItemTitle，lableId的实施原则XXXLable,XXX为boItemName），找到也显示/隐藏
 * 如果找不到该组件，则只尝试查找标题处理ß
 *
 * @param {String} boItemName 字段名称
 * @param {Boolean} isVisible true：显示，false：隐藏
 */
function uiVisible(boItemName, isVisible) {
	// 查找组件
	var item;
	var isMobile = $("#isMobile").val() == 'true' ? true : false;
	if (isMobile) {
		item = $("#" + boItemName);
		if (item.length > 0) {
			item = item.closest("tr");
		} else {
			item = $("[name ='" + boItemName + "']").closest("tr");
		}
	} else {
		if ($("#" + boItemName + "_Readonly").length > 0) {
			item = $("#" + boItemName + "_Readonly");
			if ($("#" + boItemName).attr("componentid") == "AWSUI.Currency") {
				item = $("#" + boItemName).parent();
			}
		} else if ($("#milestone" + boItemName).length > 0) {//里程碑
			item = $("#milestone" + boItemName);
			if (isVisible) {
				item.prev().show();
				item.next().show();
			} else {
				item.prev().hide();
				item.next().hide();
			}
		} else if ($("#" + boItemName).prev().hasClass("awsui-select-text") && $("#" + boItemName).parent().hasClass("awsui-select-span")) {
			//customSelect列表
			item = $("#" + boItemName).parent();
		} else if ($("#" + boItemName).parent().hasClass("awsui-combobox")) {
			//combobox下拉列表
			item = $("#" + boItemName).parent();
		} else if ($("#" + boItemName).hasClass("awsui-buttonedit")) {
			//字典类
			item = $("#" + boItemName).parent();
		} else if ($("#" + boItemName).hasClass("js-switch")) {
			//开关
			item = $("#" + boItemName).next();
		} else if ($("input[id^='" + boItemName + "']").attr("type") == "radio" || $("input[id^='" + boItemName + "']").attr("type") == "checkbox") {
			item = $("input[id='" + boItemName + "_0']").closest("table");
		} else if ($("#" + boItemName).attr("type") == "select2") {
			//select2列表
			item = $("#" + boItemName);
			if (isVisible) {
				item.next().show();
			} else {
				item.next().hide();
			}
		} else if ($("#upfile_up_" + boItemName + "_File").length > 0) {
			//附件
			item = $("#up_" + boItemName + "_File");
            var securityItem = $("select[uid=securityLevelSelBo_" + boItemName + "]");
			if (isVisible) {
                try {
                    securityItem.next().show();
                } catch (e) {
                }
				$("#awsuiFile_" + boItemName).show();
				$("#download_" + boItemName).show();
				var fileTable = $("#awsuiFile_" + boItemName);
				if (fileTable.find(".file_item").length > 1) {
					$("#download_btn_" + boItemName).show();
				} else {
					$("#download_btn_" + boItemName).hide();
				}
				if ($("#groupname_" + boItemName + "_File").length > 0) {
					$("#groupname_" + boItemName + "_File").parent().show();
				}
			} else {
                try {
                    securityItem.next().hide();
                } catch (e) {
                }
				$("#awsuiFile_" + boItemName).hide();
				$("#download_" + boItemName).hide();
				$("#download_btn_" + boItemName).hide();
				if ($("#groupname_" + boItemName + "_File").length > 0) {
					$("#groupname_" + boItemName + "_File").parent().hide();
				}
			}
		} else if ($("#awsuiFile_" + boItemName).length > 0) {
			//只读附件
			item = $("#awsuiFile_" + boItemName);
			if (isVisible) {
				$("#awsuiFile_" + boItemName).show();
				var fileTable = $("#awsuiFile_" + boItemName);
				if (fileTable.find(".file_item").length > 1) {
					$("#download_btn_" + boItemName).show();
				} else {
					$("#download_btn_" + boItemName).hide();
				}
				if ($("#groupname_" + boItemName + "_File").length > 0) {
					$("#groupname_" + boItemName + "_File").parent().show();
				}
			} else {
				$("#awsuiFile_" + boItemName).hide();
				$("#download_btn_" + boItemName).hide();
				if ($("#groupname_" + boItemName + "_File").length > 0) {
					$("#groupname_" + boItemName + "_File").parent().hide();
				}
			}
		} else if ($("#slider-" + boItemName).length > 0) {
			//滑杆
			item = $("#slider-" + boItemName);
			if (isVisible) {
				item.next().show();
			} else {
				item.next().hide();
			}
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Button") {
			//按钮
			item = $("#BTN_" + boItemName);
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.TreeDictionary") {
			//树形字典
			item = $("#" + boItemName + "dicttree");
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.FlatDictionary") {
			//平板字典
			item = $("#" + boItemName + "_DISPLAY").parent();
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Team") {
			//群组
			item = $("#" + boItemName).prev();
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.LogoPhoto") {
			//图片标识
			item = $("#" + boItemName + "_URL");
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Rating") {
			//星级打分
			item = $("#" + boItemName + "_m_star");
			if (isVisible) {
				$("#score_" + boItemName).show();
			} else {
				$("#score_" + boItemName).hide();
			}
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.BOAC") {
			//自定义权限
			item = $("#BOAC_" + boItemName);
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.XCode") {
			//二维码
			item = $("#" + boItemName).prev();
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.RelatedProcessTask") {
			//流程关联任务
			item = $("#" + boItemName).prev();
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.ProcessDefScope") {
			//流程范围
			item = $("#" + boItemName).prev();
			if (isVisible) {
				$("#" + boItemName + "UserSuper").show();
			} else {
				$("#" + boItemName + "UserSuper").hide();
			}
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.KnwlPortal") {
			//知识门户
			item = $("#" + boItemName).next();
			if (isVisible) {
				$("#" + boItemName).show();
			} else {
				$("#" + boItemName).hide();
			}
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.FieldTable") {
			//字段子表
			item = $("#" + boItemName).next().next();
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Currency" && $("#" + boItemName).attr("type") == "hidden") {
			//货币
			item = $("#" + boItemName).next();
		} else if ($("#" + boItemName).attr("type") == "text/plain") {//html没加载完特殊处理下)
			var um = UE.getEditor(boItemName);
			um.addListener('ready', function () {
				item = $("#" + boItemName);
				if (isVisible) {
					item.show();
					$("label[for='" + boItemName + "']").show();
					trVisibleByBoItem(item, boItemName, isVisible);
				} else {
					item.hide();
					$("label[for='" + boItemName + "']").hide();
					trVisibleByBoItem(item, boItemName, isVisible);
				}
			});
		} else if ($("#awsui-address-" + boItemName).length > 0) {
			item = $("#awsui-address-" + boItemName);
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Address") {
			item = $("#" + boItemName).parent();
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.hwsignature") {
			//手写签批
			item = $("#" + boItemName).parent();
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.iweboffice") {
			//金格
			item = $("#" + boItemName).prev();
			if (isVisible) {
				$("#activex").show();
				hideGold(false, "a");
			} else {
				hideGold(true, "a");
				$("#activex").hide();
			}
		} else if ($("#Cachet_" + boItemName).length > 0) {
			//电子印章
			item = $("#" + boItemName).prev();
			if (isVisible) {
				$("#cachetItem_" + boItemName).show();
			} else {
				$("#cachetItem_" + boItemName).hide();
			}
		} else if ($("#streamBoItemName").val() == boItemName) {
			//信息流
			item = $("#dynamicStreamForm");
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.AddressSelector") {
			//省市县
			item = $("#" + boItemName).parent('div').parent().children();
			if (isVisible) {
				$("#" + boItemName).parent('div').parent().children().show();
			} else {
				$("#" + boItemName).parent('div').parent().children().hide();
			}
		} else {
			//普通组件
			item = $("#" + boItemName);
			if (item.attr("extendtype") != undefined && item.attr("extendtype") != "text") {
				item = item.parent();
			}
		}
	}
	if (item) {
		if (!isMobile) {
			// 查找lebal即标题
			// 1.直接查找<label for="XXX"></label>，XXX为boItemName
			if (isVisible) {
				item.show();
				if (item.hasClass("outerpanelcls")) {
					item.parent().find(".outerpanelshowcls").show();
				}
				//隐藏的字段同时是必填时
				if (item.parent().is("span") && (item.parent().hasClass("required") || item.parent().hasClass("norequired"))) {
					item.parent().show();
				}
				$("label[for='" + boItemName + "']").show();
				trVisibleByBoItem(item, boItemName, isVisible);
			} else {
				item.hide();
				if (item.hasClass("outerpanelcls")) {
					item.parent().find(".outerpanelshowcls").hide();
				}
				if (item.parent().is("span") && (item.parent().hasClass("required") || item.parent().hasClass("norequired"))) {
					item.parent().hide();
				}
				$("label[for='" + boItemName + "']").hide();
				trVisibleByBoItem(item, boItemName, isVisible);
			}
		} else {
			if (isVisible) {
				item.show();
				if (item.parent().is("span") && (item.parent().hasClass("required") || item.parent().hasClass("norequired"))) {
					item.parent().show();
				}
				if (item.prev().has("td.aws-form-ux-content").length == 0 && item.prev().has("td.awsui-ux-title-fieldbg").length > 0) {
					item.prev().show();
				}
			} else {
				item.hide();
				if (item.parent().is("span") && (item.parent().hasClass("required") || item.parent().hasClass("norequired"))) {
					item.parent().hide();
				}
				if (item.prev().has("td.aws-form-ux-content").length == 0 && item.prev().has("td.awsui-ux-title-fieldbg").length > 0) {
					item.prev().hide();
				}
			}
		}
	}
	//针对京东方表单中 通过uiVisible 设置该字段必填，源于6.2.1版本有该功能（实际是bug）
	if (window.UI_VISIBLE_BOE_FLAG) {
		uiRequiredClass(boItemName, isVisible);
	}
	if (isVisible) {
		setTimeout(function () {
			AWSFormUI.setComponentAutoWidth(boItemName);
		}, 20)
	} else {
		$('#awsui_tooltip').remove();
		if (window.hideToolTip != undefined && typeof (window.hideToolTip) == 'function') {
			window.hideToolTip();
		}
	}
	// 2.或者查找boItemName的parent的prev()的children()，尝试判断一下，再做处理
}

function trVisibleByBoItem($item, boItemName, isVisible) {
	if (isVisible) {//显示
		var td = $item.closest("td");//离组件最近的td
		td.removeClass("hidetd");
		var labelTd = $("label[for='" + boItemName + "']").closest("td");
		labelTd.removeClass("hidetd");
		var tr = $item.closest("tr");//离组件最近的tr
		tr.show();
		var table = $item.closest("table");//离组件最近的table
		table.show();
	} else {
		var td = $item.closest("td");//离组件最近的td
		//判断td的直接子类是否都隐藏或者是notrequired、hiderequired
		var allitemhidden = true;
		td.children().each(function () {
			if ($(this).css('display') != 'none' && !$(this).hasClass("hiderequired")) {
				allitemhidden = false;
			}
		});
		if (allitemhidden) {
			td.addClass("hidetd");
			var labelTd = $("label[for='" + boItemName + "']").closest("td");
			labelTd.addClass("hidetd");
		}
		var tr = $item.closest("tr");
		var alltdhidden = true;
		tr.children().each(function () {
			if (!$(this).hasClass("hidetd")) {
				alltdhidden = false;
			}
		});
		if (alltdhidden && !tr.hasClass("aws-form-bottom")) {
			tr.hide();
		}
		var table = $item.closest("table");
		var alltablehidden = true;
		table.find("tr").each(function () {
			if ($(this).css('display') != 'none') {
				alltablehidden = false;
			}
		});
		if (alltablehidden) {
			table.hide();
		}
	}
}

/*!
 * API，添加/删除必填样式
 *
 * @param {String} boItemName 字段名称
 * @param {Boolean} isShow true：显示，false：隐藏
 */
function uiRequiredClass(boItemName, isShow) {
	var item = $("#" + boItemName);
	if ($("#readonly").val() == "true") {
		return;
	}
	var isMobile = $("#isMobile").val() == 'true' ? true : false;
	if (isMobile) {
		if ($("input[id^=" + boItemName + "_0]").attr("type") == "radio" || $("input[id^=" + boItemName + "_0]").attr("type") == "checkbox") {
			item = $("input[id =" + boItemName + "_0]").parent();
		} else if ($("#" + boItemName + "_mobileopen").length > 0) {
			item = $("#" + boItemName + "_mobileopen").parent();
		} else if ($("#milestone" + boItemName).length > 0) {
			item = $("#milestone" + boItemName);
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.MobileLocation") { //定位组件
			item = $('.location-placeholder-' + boItemName);
		} else if ($("#" + boItemName).attr("componentid") === "AWSUI.AddressSelector") {
			item = $("#" + boItemName + "_addressSelector");
		} else if (item.parent().hasClass("mui-icon-div")) {
			item = item.parent();
		} else if ($("#awsui-address-" + boItemName).length > 0) {
			item = $("#awsui-address-" + boItemName);
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Address") {
			item = $("#" + boItemName).parent();
		}
		if (item.parent().is("span")) {
			if (isShow) {
				if (!item.parent().hasClass("required")) {
					item.parent().removeClass("norequired").addClass("required")
				}
				if (window.removeCustomUIToolTip != undefined && typeof (window.removeCustomUIToolTip) == "function") {
					window.addUIRequired(item, true);
				}
			} else {
				if (item.parent().hasClass("required")) {
					item.parent().removeClass("required").addClass("norequired");
					if (window.removeCustomUIToolTip != undefined && typeof (window.removeCustomUIToolTip) == "function") {
						window.addUIRequired(item, false);
					}
				}
			}
		} else {
			if (isShow) {
				span = $("<span class='required'></span>");
				if ($("#milestone" + boItemName).length > 0) {
					span.css("display", "flex");
				}
				var p = item.parent();
				if (p.hasClass("awsui-address")) {
					p = p.parent();
				}
				var brs = p.children();
				span.append(brs);
				p.append(span);
				if (window.removeCustomUIToolTip != undefined && typeof (window.removeCustomUIToolTip) == "function") {
					window.addUIRequired(item, true);
				}
			}
		}
	} else {
		if ($("#" + boItemName).prev().hasClass("awsui-select-text") && $("#" + boItemName).parent().hasClass("awsui-select-span")) {
			item = $("#" + boItemName).parent();
		} else if ($("#milestone" + boItemName).length > 0) {//里程碑
			item = $("#milestone" + boItemName).parent().children();
		} else if ($("#" + boItemName).parent().hasClass("awsui-combobox")) {
			item = $("#" + boItemName).parent();
		} else if ($("#" + boItemName).hasClass("awsui-buttonedit")) {
			item = $("#" + boItemName).parent();
		} else if ($("input[id^=" + boItemName + "_0]").attr("type") == "radio" || $("input[id^=" + boItemName + "_0]").attr("type") == "checkbox") {
			item = $("input[id=" + boItemName + "_0]").closest("table");
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Team") {
			if (!$("#" + boItemName).parent().is("span")) {
				item = $("#" + boItemName).parent().children();
			}
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.File") {
			item = $("#up_" + boItemName + "_File");
		} else if ($("#awsui-address-" + boItemName).length > 0) {
			item = $("#awsui-address-" + boItemName);
		} else if ($("#" + boItemName).parent().hasClass("awsui-address")) {
			item = $("#" + boItemName).parent();
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Address") {
			item = $("#" + boItemName).parent();
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.TreeDictionary") {
			//树形字典
			item = $("#" + boItemName + "dicttree");
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.FlatDictionary") {
			//平板字典
			item = $("#" + boItemName + "_DISPLAY").parent();
		} else if ($("#" + boItemName).attr("type") == "select2") {
			item = $("#" + boItemName).parent().children();
		} else if ($("#" + boItemName).attr("extendtype") != undefined && $("#" + boItemName).attr("extendtype") != "text") {
			item = $("#" + boItemName).parent();
		} else if ($("#" + boItemName).attr("componentid") === "AWSUI.AddressSelector") {
			item = $("#" + boItemName + "_addressSelector").parent();
		}
		if (isShow) {//添加必填星号
			//普通文本框
			var span = $("<span class='required'></span>");
			if ($.browser.isFirefox) { //
				span.css("display", "block");
			}
			if ($("#milestone" + boItemName).length > 0) {
				span.css("display", "flex");
			}
			if (item.parent().hasClass("norequired")) {
				item.parent().removeClass("norequired").addClass("required");
			} else {
				if (!item.parent().is("span")) {
					if (item.length > 1) {
						$(item[0]).after(span);
					} else {
						item.after(span);
					}
					span.append(item);
				} else {//父标签是span
					item.parent().addClass("required");
				}
			}
			if (window.removeCustomUIToolTip != undefined && typeof (window.removeCustomUIToolTip) == "function") {
				window.addUIRequired(item, true);
			}
		} else {//需要隐藏必填星号
			//普通文本框
			if (item.parent().hasClass("required")) {
				item.parent().removeClass("required").addClass("norequired");
				if (window.removeCustomUIToolTip != undefined && typeof (window.removeCustomUIToolTip) == "function") {
					window.addUIRequired(item, false);
				}
			}
		}
	}
}

/*!
 * 私有变量及函数
 */
var fieldName;
var sp;
var formDictValueValidate = '';
var datelang = {
	en: "en",
	cn: "zh-cn",
	big5: "zh-tw"
};
/**
 * UI组件的初始化
 */
var UIInit = {
	addFunction: function (fnName, fnBody) {
		if (this[fnName]) {
			throw "Duplicate function name!";
		} else {
			this[fnName] = fnBody;
		}
	},
	getDisplayRuleValue: function (appId, boDefName, boItemName, value, separated) {
		//根据key请求val
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			async: false,
			dataType: "json",
			data: {
				sid: $("#sid").val(),
				cmd: "CLIENT_UI_COMMON_DISPALY_RULE_GETVAL",
				appId: appId,
				boDefName: boDefName,
				boItemName: boItemName,
				separated: separated,
				value: value
			},
			success: function (r) {
				if ($("#" + boItemName + "_Readonly").length == 0) {
					$("#" + boItemName).parent().html($("#" + boItemName).prop('outerHTML') + r.data.displayValue);
				} else {
					$("#" + boItemName + "_Readonly").html(r.data.displayValue);
				}
			}
		});
	},
	initMobileWidth: function (boItemName, otherObj) {
		if ($.browser.isMobile || window.location.search.indexOf("&client=mobile") > -1) {
			$("#" + boItemName).css("width", "");
			if (otherObj != null) {
				otherObj.css("width", "");
			}
		}
	},
	initUIComponentText: function (boItemName, config) { // 单行
		if (config && config.search == "1" && $("#" + boItemName).attr("type") != 'hidden') {
			var opt = {};
			var url = "./jd?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_TEXT_LIVESEARCH&config=" + encodeURIComponent(awsui.encode(config)) + "&opt=";
			new LiveSearch(boItemName, $("#sid").val(), opt, url);
			$("#" + boItemName + "_menu").width($("#" + boItemName).width() - 4);
		}
		if ($("#isMobile").val() == "true" && config.barCode) { // 扫码录入
			if (!$("#" + boItemName).prop("disabled") && !$("#" + boItemName).prop("readonly")) {
				setTimeout(function () {
					$("#" + boItemName).parent().find(".mui-icon-clear").css("right", "20px");
				}, 100);
				// if (barCodeType == 'WXBarCode') {//微信
				// 	$("#" + boItemName).parent().find(".mui-icon-scanbarcode-img").off("click").on("click", function () {
				// 		wx.scanQRCode({
				// 			desc: 'scanQRCode desc',
				// 			needResult: 1, // 默认为0，扫描结果由企业微信处理，1则直接返回扫描结果，
				// 			scanType: ["qrCode", "barCode"], // 可以指定扫二维码还是一维码，默认二者都有
				// 			success: function (res) {
				// 				var url = res.resultStr; // 商品条形码，取","后面的
				// 				if (url.indexOf(",") >= 0) {
				// 					var tempArray = url.split(',');
				// 					var tempNum = tempArray[1];
				// 					$("#" + boItemName).val(tempNum);
				// 				} else {
				// 					$("#" + boItemName).val(url);
				// 				}
				// 			}
				// 		});
				// 	});
				// } else {
				// 	$("#" + boItemName).parent().find(".mui-icon-scanbarcode-img").off("click").on("click", function () {
				// 		try {
				// 			cordova.plugins.barcodeScanner.scan(function (result) {
				// 				$("#" + boItemName).val(result.text);
				// 			}, function (error) {
				// 				$.simpleAlert(扫码失败 + ": " + error, 'error');
				// 			});
				// 		} catch (e) {
				// 		}
				// 	});
				// }
				var setFormData = function (val) {
					if (config.scanCodeAutoSubmit === true && val != "") {
						FormToolBarAction.btn = "";
						$("#" + boItemName).blur();
						AWSForm.saveFormData(false);
					}
				};
				if (barCodeType == 'WXBarCode') {//微信
					var wxApi = wx;
					if ($("#isMainForm").val() == "false") {
						wxApi = parent.wx;
					}
					if (self.frameElement && self.frameElement.tagName == "IFRAME") {
						wxApi = top.window.wx
					}
					var wxFn = function (event) {
						wxApi.scanQRCode({
							desc: 'scanQRCode desc',
							needResult: 1, // 默认为0，扫描结果由企业微信处理，1则直接返回扫描结果，
							scanType: ["qrCode", "barCode"], // 可以指定扫二维码还是一维码，默认二者都有
							success: function (res) {
								var url = res.resultStr; // 商品条形码，取","后面的
								var v = url;
								if (url.indexOf(",") >= 0) {
									var tempArray = url.split(',');
									var tempNum = tempArray[1];
									v = tempNum;
								}
								$("#" + boItemName).val(v);
								$("#" + boItemName).trigger("change");
								if (window.onGetBarCodeEvent) {
									window.onGetBarCodeEvent(boItemName, v);
								}
								setFormData($("#" + boItemName).val());
							},
							error: function (res) {
								if (res.errMsg.indexOf('function_not_exist') > 0) {
									alert('版本过低请升级')
								}
							}
						});
						event.stopPropagation();
					};
					$("#" + boItemName).next().find("span.mui-icon-scanbarcode-img").off("click").on("click", function (event) {
						wxFn(event);
					});
				} else if (barCodeType == 'DDBarCode') {
					var ddFn = function (event) {
						try {
							dd.biz.util.scan({
								type: 'all', // type 为 all、qrCode、barCode，默认是all。
								onSuccess: function (data) {
									//onSuccess将在扫码成功之后回调
									/* data结构
									  { 'text': String}
									*/
									var url = data.text; // 商品条形码，取","后面的
									$("#" + boItemName).val(url);
									$("#" + boItemName).trigger("change");
									if (window.onGetBarCodeEvent) {
										window.onGetBarCodeEvent(boItemName, url);
									}
									setFormData($("#" + boItemName).val());
								},
								onFail: function (err) {
								}
							});
						} catch (e) {
						}
						event.stopPropagation();
					};
					$("#" + boItemName).next().find("span.mui-icon-scanbarcode-img").off("click").on("click", function (event) {
						ddFn(event);
					});
				} else if (barCodeType == 'FeishuBarCode') {
					var feishuFn = function (event) {
						try {
							window.h5sdk.biz.util.scan({
								type: "qrCode",
								onSuccess: function (r) {
									var result = r.text;
									$("#" + boItemName).val(result);
									$("#" + boItemName).trigger("change");
									if (window.onGetBarCodeEvent) {
										window.onGetBarCodeEvent(boItemName, result);
									}
									setFormData($("#" + boItemName).val());
								}
							});
						} catch (e) {
						}
						event.stopPropagation();
					};
					$("#" + boItemName).next().find("span.mui-icon-scanbarcode-img").off("click").on("click", function (event) {
						feishuFn(event);
					});
				} else if (barCodeType == 'WeLinkBarCode') {
					var weLinkFn = function (event) {
						HWH5.scanCode({needResult: 1}).then(function (data) {
							var result = data.content;
							$("#" + boItemName).val(result);
							$("#" + boItemName).trigger("change");
							if (window.onGetBarCodeEvent) {
								window.onGetBarCodeEvent(boItemName, result);
							}
							setFormData($("#" + boItemName).val());
						});/*.catch(function (error) { // 会导致压缩失败，暂时注释
							$.simpleAlert("扫码失败: " + error, 'error');
						});*/
						event.stopPropagation();
					};
					$("#" + boItemName).next().find("span.mui-icon-scanbarcode-img").off("click").on("click", function (event) {
						weLinkFn(event);
					});
				} else {
					var commonFn = function (event) {
						try {
							cordova.plugins.barcodeScanner.scan(function (result) {
								// 如果结果不是取消的状态，再进行save操作
								if (result.cancelled == false) {
									$("#" + boItemName).val(result.text);
									$("#" + boItemName).trigger("change");
									if (window.onGetBarCodeEvent) {
										window.onGetBarCodeEvent(boItemName, result.text);
									}
									setFormData($("#" + boItemName).val());
								}
							}, function (error) {
								$.simpleAlert(扫码失败 + ": " + error, 'error');
							});
						} catch (e) {
						}
						event.stopPropagation();
					};
					$("#" + boItemName).next().find("span.mui-icon-scanbarcode-img").off("click").on("click", function (event) {
						commonFn(event);
					});
				}
			} else {
				$("#" + boItemName).parent().find(".mui-icon-scanbarcode-img").css('left', '-29px');
				$("#" + boItemName).parent().find(".mui-icon-clear").remove();
			}
		}
		$("#" + boItemName).change(function () {
			var val = $("#" + boItemName).val();
			executeDynamicRule(boItemName, val);
		});
		UIInit.initMobileWidth(boItemName);
	},
	initUIComponentTextarea: function (boItemName, config) {// 多行
		UIInit.initMobileWidth(boItemName);
		if ($("#" + boItemName).attr("type") == 'hidden' || $("#" + boItemName).length == 0) {
			return;
		}
		if (config && config.search == "1" && $("#" + boItemName).attr("type") != 'hidden') {
			var opt = {};
			var url = "./jd?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_TEXT_LIVESEARCH&config=" + encodeURIComponent(awsui.encode(config)) + "&opt=";
			new LiveSearch(boItemName, $("#sid").val(), opt, url);
			$("#" + boItemName + "_menu").width($("#" + boItemName).width() - 4);
		}
		var isMobile = $("#isMobile").val() == 'true' ? true : false;
		if (config) {
			var checkLength = function () {
				var maxlength = $("#" + boItemName).attr("maxlength");
				var curlength = $("#" + boItemName).val().length;
				if (maxlength < curlength) {
					$("#" + boItemName + "_invalidtip").html(curlength - maxlength);
					$("#" + boItemName + "_validdiv").hide();
					$("#" + boItemName + "_invaliddiv").show();
				} else {
					$("#" + boItemName + "_lengthtip").html(maxlength - curlength);
					$("#" + boItemName + "_validdiv").show();
					$("#" + boItemName + "_invaliddiv").hide();
				}
				// 暂时关闭该功能
				$("#" + boItemName + "_validdiv").hide();
				$("#" + boItemName + "_invaliddiv").hide();
			}
			if ($("#" + boItemName).next().attr("readonly") == "readonly") {//只读
				var readonlyHeight = $("#" + boItemName).next()[0].scrollHeight;
				// $("#" + boItemName).next().css("height", readonlyHeight <= 0 ? "auto" : readonlyHeight);
				// 优化打印问题
				$("#" + boItemName).next().css("height", "auto");
			} else {
				checkLength();
				var height = config.listHeight == "" ? '100' : config.listHeight;
				var autoHeight = config.autoHeight == "true" ? true : false;
				if (autoHeight) {
					if ($.browser.isIE) {
						$("#" + boItemName).css("overflow", "hidden");
					}
					$("#" + boItemName).css("height", "auto");
					var realHeight = $("#" + boItemName)[0].scrollHeight;
					var lineHeight = Number($("#" + boItemName).css("line-height").replace("px", ""));
					var defHeight = lineHeight * 2;
					if (isMobile) {
						var defHeight = lineHeight * 4;
						if (realHeight < defHeight) {
							realHeight = defHeight;
						}
						$("#" + boItemName).css("height", realHeight);
					} else {
						if ($("#" + boItemName).val().trim() == "") {
							realHeight = 40;
							realHeight = realHeight < 40 ? 40 : realHeight;
							$("#" + boItemName).css("height", realHeight);
						} else {
							if (realHeight <= 0) {
								if ($("#" + boItemName).val().length > 0) {
									var rowCount = $("#" + boItemName).val().split("\n").length;
									$("#" + boItemName).attr('rows', rowCount);
									//没有高度的话用rows代替
								}
							} else {
								realHeight += 2;
								realHeight = realHeight < 40 ? 40 : realHeight;
								$("#" + boItemName).css("height", realHeight);
							}
						}
					}
					$("#" + boItemName).data("enterCount", parseInt(realHeight / lineHeight));

					function innerFunction() {
						var cloneNode = $("#" + boItemName).clone();
						cloneNode.attr("id", boItemName + "_copy");
						cloneNode.html($("<div>").text($("#" + boItemName).val()).html());
						cloneNode.css("height", defHeight);
						$("#" + boItemName).parent().append(cloneNode);
						var spanHeight = $.browser.isIE ? $("#" + boItemName)[0].scrollHeight : $("#" + boItemName + "_copy")[0].scrollHeight;
						if ($("#" + boItemName).val().trim() == "") {
							spanHeight = 40;
						}
						var currentEnterCount = parseInt(spanHeight / lineHeight);
						$("#" + boItemName + "_copy").remove(); //
						var enterCount = $("#" + boItemName).data("enterCount");
						if (!isMobile) {
							if (currentEnterCount < enterCount && enterCount > 2) {
								var currentHeight = $.browser.isIE ? (spanHeight + 25) : $("#" + boItemName).height();
								var temp = currentHeight - (enterCount - currentEnterCount) * lineHeight;
								$("#" + boItemName).height(temp < defHeight ? defHeight : temp);
							} else if (currentEnterCount > enterCount && currentEnterCount > 2) {
								//每行加入固定行高
								var textHeight = currentEnterCount * lineHeight;
								var addHeight = textHeight > defHeight ? textHeight : defHeight;
								$("#" + boItemName).height(addHeight);
							}
						} else {
							if (currentEnterCount < enterCount && enterCount > 4) {
								var temp = $("#" + boItemName).height() - (enterCount - currentEnterCount) * lineHeight;
								$("#" + boItemName).height(temp < defHeight ? defHeight : temp);
							} else if (currentEnterCount > enterCount && currentEnterCount > 4) {
								//每行加入固定行高
								var addHeight = $("#" + boItemName)[0].scrollHeight > defHeight ? $("#" + boItemName)[0].scrollHeight + 15 : defHeight;
								$("#" + boItemName).height(addHeight);
							}
						}
						//记录当前行高
						$("#" + boItemName).data("enterCount", currentEnterCount);
						$("#" + boItemName + "_copy").remove();
					}

					try {
						var ev = ($.browser.isIE && !$.browser.isIE11) ? "propertychange" : "input";
						$("#" + boItemName).on(ev, function (e) {//html5
							innerFunction();
							checkLength();
						});
					} catch (e) {
					}
				} else {
					$("#" + boItemName).css("height", height);
					try {
						var ev = ($.browser.isIE && !$.browser.isIE11) ? "propertychange" : "input";
						$("#" + boItemName).on(ev, function (e) {//html5
							checkLength();
						});
					} catch (e) {
					}
				}
			}
			$(document).on("keydown." + boItemName, function (e) {
				var shortCut = "";
				var key = config.key;
				// 快捷键A-Z
				if (config.fnKey1 == "true") {
					shortCut = shortCut + 'e.ctrlKey&&';
				} else if (config.fnKey2 == "true") {
					shortCut = shortCut + 'e.altKey&&';
				} else if (config.fnKey3 == "true") {
					shortCut = shortCut + 'e.shiftKey&&';
				}
				if (shortCut.length > 0) {
					shortCut = shortCut.substring(0, shortCut.length - 2);
					e = e || window.event;
					shortCut = eval("(" + shortCut + ")");
					if (key != "") {
						if (shortCut && String.fromCharCode(e.keyCode) == key) {
							$("#" + boItemName).focus();
							return false;
						}
					} else if (shortCut) {
						$("#" + boItemName).focus();
					}
				}
			});
		}
	},
	initUIComponentNumber: function (length, boItemName, config) {// 数字
		UIInit.initMobileWidth(boItemName);

		function num2e(num) {
			if (num === 0) {
				return 0;
			}
			var isNegative = num < 0;
			num = isNegative ? -num : num;
			var p = Math.floor(Math.log(num) / Math.LN10);
			var n = num * Math.pow(10, -p);
			var cent = config.keepDecimal != null && config.keepDecimal != "" ? parseInt(config.keepDecimal) : 1;
			return (isNegative ? "-" : "") + numberFormatUtilFunction(n, cent) + 'e' + (p < 0 ? p : ("+" + p));
		}

		if (config.scientificCounting) {
			var scientificVal = num2e(parseFloat($("#" + boItemName).val()));
			if ($("#" + boItemName + "_Readonly").length > 0) {
				$("#" + boItemName + "_Readonly").text(scientificVal);
			}
			$("#" + boItemName + "_scientificCounting").val(scientificVal).on("click focus", function () {
				$(this).hide();
				var tempVal = $("#" + boItemName).val();
				$("#" + boItemName).val("").show().focus().val(tempVal);
			});
			$("#" + boItemName).hide();
			UIInit.initMobileWidth($("#" + boItemName + "_scientificCounting"));
		}
		$("#" + boItemName).blur(function () {
			var value = $("#" + boItemName).val();
			var decimal = 0;
			if (value != '') {
				if (value.indexOf(".") > -1) {
					if (length.indexOf(',') > -1 && !isNaN(value)) {
						decimal = parseInt(length.substring(length.indexOf(",") + 1));
						value = Math.round(parseFloat(value) * Math.pow(10, decimal)) / Math.pow(10, decimal);
					}
				} else {
					if (length.indexOf(',') > -1 && !isNaN(value)) {
						decimal = parseInt(length.substring(length.indexOf(",") + 1));
						value = Math.round(parseFloat(value) * Math.pow(10, decimal)) / Math.pow(10, decimal);
					}
				}
				$("#" + boItemName).val(value);
				executeDynamicRule(boItemName, value);
			}
			if (config.scientificCounting) {
				var fNum = $(this).val();
				if (!/^\-?\d+(\.?\d+)?(e\-?\d+)?$/.test(fNum)) {
					var boItemLable = $("label[for=NUM]").text();
					boItemLable = boItemLable == null ? "" : ("[" + boItemLable + "]")
					$.simpleAlert(boItemLable + "请输入一个有效数字", "info", 2000);
					//var tempVal = fNum;
					//$(this).val("").show().focus().val(tempVal);
					return;
				}
				var scientificVal = num2e(parseFloat(fNum));
				$(this).hide();
				$("#" + boItemName + "_scientificCounting").val(scientificVal).show()
			}
		});
		// iOS下面，type=number的时候，输入符号无法获取到值，关闭这个事件
		// $("#" + boItemName).off('input propertychange').on('input propertychange', function () {
		// 	var val = $("#" + boItemName).val();
		// 	$("#" + boItemName).val(AWSFilterNumber(val));
		// 	executeDynamicRule(boItemName, val);
		// });
		$("#" + boItemName).off("keyup.filterNum").on("keyup.filterNum", function (event) {
			if (event.keyCode != 39 && event.keyCode != 37) {//排除左右方向键
				// iOS下面，type=number的时候，输入符号无法获取到值，处理不等于空的情况再做处理，缺点：输入符号不能直接控制
				if ($(this).val() != "") {
					$(this).val(AWSFilterNumber($(this).val()));
				}
			}
			executeDynamicRule(boItemName, $(this).val());
		});
	},
	initUIComponentCurrency: function (boItemName, config) {// 货币
		UIInit.initMobileWidth(boItemName);
		$("#" + boItemName).change(function () {
			var val = $("#" + boItemName).val();
			val = val.replace(/,/g, "");
			executeDynamicRule(boItemName, val);
		});
		var fixNumber = function (number, fractionDigits) {
			with (Math) {
				return round(number * pow(10, fractionDigits)) / pow(10, fractionDigits);
			}
		};
		var fmoney = function (s, leng) {
			var dotNum = 0;
			if (leng.indexOf(",") > 0) {
				dotNum = parseInt(leng.substr(leng.indexOf(",") + 1));
			}
			if (config.columnType != 'TEXT') {
				s = fixNumber(parseFloat((s + "").replace(/[^\d\.-]/g, "")), dotNum);
			} else {
				s = s.replace(/,/g, "");
			}
			s = s + "";
			var l = s.split(".")[0].split("").reverse(),
				r = s.split(".")[1];
			var t = ""; // 整数部分
			for (i = 0; i < l.length; i++) {
				t += l[i] + ((i + 1) % 3 == 0 && (i + 1) != l.length ? "," : "");
			}
			s = t.split("").reverse().join("");
			if (config.columnType != 'TEXT') {
				if (leng.indexOf(",") > 0) {
					s += ".";
					var arr = r ? r.split("") : [];
					var rl = parseInt(leng.substr(leng.indexOf(",") + 1));
					for (i = 0; i < rl; i++) {
						s += r ? (arr[i] ? arr[i] : "0") : "0";
					}
				}
			} else {
				if (r != undefined) {
					s += "." + r;
				}
			}
			return s;
		}
		$("#" + boItemName).on("blur", function () {
			var val = $(this).val();
			if (val == "") {
				return;
			}
			if (isNaN(val.replace(/\,/g, ""))) {
				return UIValidate.uiTooltip($(this), "[" + boItemName + "]必须为数字");
			}
			$("#awsui_tooltip").remove();
			$(this).val(fmoney(val, config.length));
		});
	},
	initUIComponentSelect2: function (boItemName, config, boEntityName, value) {// 高级列表
		var isMilestone = config.isMilestone;
		var mode = config.mode;
		config.currentFormDefId = $("#formItemDefId").val();
		if (isMilestone && config.milestoneDatas) {
			// 调用勾选里程UI组件方法
			UIInit.initUIMilestone(boItemName, config, config.readonly);
			var isMobile = $("#isMobile").val() == "true";
			var ev = isMobile ? "tap" : "click";
			$("#milestone" + boItemName).find(".mile-item").each(function (i, li) {
				$(li).on(ev + ".combox", function () {
					if (window.onComboboxChangeEvent) {
						window.onComboboxChangeEvent(boItemName, $(li), $(li).attr("value"));
					}
				});
			});
			return;
		}
		// 高级列表
		var select = $("#" + boItemName);
		if (select.length == 0 || select.attr("type") == 'hidden') {
			return;
		}
		var dataType = config.dataType; // 数据类型
		config.processInstId = $("#processInstId").val();
		config.taskInstId = $("#taskInstId").val();
		var initSelect2 = function (boItemName, config, beCascade) { //渲染方法
			var editable = config.editable == true;
			if (select.attr("readOnly") == 'readonly') {
				editable = false;
			}
			var multiple = config.multiple == true;
			var selectLang = {
				en: "en",
				cn: "zh-CN",
				big5: "zh-TW"
			};
			var language = selectLang[$("#lang").val()];
			var opt = {
				language: language,
				width: select.attr("nofit") ? select.width() : "100%",
				multiple: multiple,
				closeOnSelect: !multiple,
				placeholder: config.placeholder || 请选择,
				allowClear: true,
				tags: editable
			};
			if (config.resultsSearch === false) {
				opt.minimumResultsForSearch = -1;
			}
			var bindValue = {};
			try {
				if (config.dataType == "localJDBC" || config.dataType == "ccJDBC") {
					for (var k in config.cascade) {
						if (k.indexOf("$GETFORM") == 0) {
							//获取主表数据
							var name = k.replace(/\$GETFORM\((.*)\)/, "$1");
							var parentAWSForm = window.opener ? window.opener.AWSForm : parent.AWSForm;
							bindValue[k.replace("$", "")] = parentAWSForm.getFormData()[name].split(",");
						}
					}
				} else if (config.dataType == "dictKey") {
					if (config.dkFieldValue != null && config.dkFieldValue.indexOf("$") == 0) {
						var dkField = config.dkFieldValue.toUpperCase();
						if (dkField.indexOf("$GETFORM") == 0) {
							var name = config.dkFieldValue.toUpperCase().replace(/\$GETFORM\((.*)\)/, "$1");
							bindValue = AWSForm.getFormData($('#frmMain'), name);
						}
					}
				}
			} catch (e) {
			}
			if (beCascade) {
				opt.data = config.dataSource;
			} else {
				var isIE8 = $.browser.isIE8;
				config.dataSource = []; //避免dataSource值过大，base64转码过慢
				if (config["data"] instanceof Array && config.dataType != "dictKey") {
					opt.data = config.data;
					select.find("option").remove();
				} else {
					opt.ajax = {
						type: 'POST',
						url: "./jd",
						dataType: 'json',
						async: false,
						cache: true,
						data: function (params) {
							return {
								sid: $("#sid").val(),
								cmd: "CLIENT_UI_SELECT2_SOURCE",
								boEntityName: boEntityName,
								boItemName: boItemName,
								config: BASE64.encoder(awsui.encode(config)),
								bindValue: JSON.stringify(bindValue)
							};
						},
						processResults: function (data, params) {
							var val = select.val();
							select.html("");
							if (!multiple) { //单选添加空的option add by zhangxl 2020-08-19
								select.append(new Option("", "", true, true));
							}
							for (var i = 0, size_i = data.length; i < size_i; i++) {
								var datum = data[i];
								if (datum.id == null && datum.value != null) {
									datum.id = datum.value;
									delete datum.value;
								}
								if (datum.text == null && datum.label != null) {
									datum.text = datum.label;
									delete datum.value;
								}
								var option = new Option(datum.text, datum.id, false, false);
								if (datum.title) {
									option.title = datum.title;
								}
								if (isIE8) {
									var $option = $(option).text(datum.text);
									select.append($option);
								} else {
									select.append(option);
								}
							}
							if ("queryNotOpen" != params && val != null && val != "") { //由此事件触发的获取数据不赋值
								select.val(val).trigger("change.select2");
							}
							return {
								results: data
							};
						}
					}
				}
			}
			if (beCascade) {
				select.html(""); // 多选如果有空值选项，会渲染异常
			}
			if (multiple) {
				//多选
				$.valHooks.select.set(select[0], arr);
			}
			select.select2(opt);
			select.css("cssText", "min-height:26px !important;"); // 给出高度，防止tooltip位置不佳
			var separator = config.separator ? config.separator : ",";
			select.data("separator", separator); // 标记分隔符
			select.data("order", false); //取消多选排序效果
			var hideGold = function (isHide) { // 隐藏、显示金格插件
				if ($("#WebOffice2015").length == 0) {
					return;
				}
				if (window.isNeedShowGold) {
					if (!window.isNeedShowGold()) {
						//金格如果处于不必要显示状态，则不做处理isShowGold需自行实现
						return;
					}
				}
				try {
					var webOffice = document.getElementById("WebOffice2015");
					if (isHide) {
						if (window.browser) {
							if (browser == "chrome") {
								webOffice.obj.HidePlugin(0);
							} else {
								webOffice.Hide(0);
							}
						}
					} else {
						if (window.browser) {
							if (browser == "chrome") {
								webOffice.obj.HidePlugin(1);
							} else {
								webOffice.Hide(1);
							}
						}
					}
				} catch (e) {
				}
			};
			select.off("select2:open").on("select2:open", function () {
				$("#awsui_quicktip").hide();
				try {
					$("div[id^=tooltip_]").remove();
				} catch (e) {
				}
				hideGold(true);
			}).off("select2:close").on("select2:close", function () {
				$("#awsui_quicktip").hide();
				var parentTable = $("#WebOffice2015").parents("#table_container");
				var isHideGold = false;
				if (parentTable.length > 0) {
					var parentCon = $(parentTable[0]).parent();
					if (parentCon.hasClass('aws-form-ux-tab-item') && !parentCon.hasClass("show")) {
						isHideGold = true;
					}
				}
				if ($("#WebOffice2015").closest("div.aws-form-ux-tab-item").length > 0) {
					if (!$("#WebOffice2015").closest("div.aws-form-ux-tab-item").hasClass("show")) {
						isHideGold = true;
					}
				}
				hideGold(isHideGold);
			});
			var value = config.selectVal || select.attr("value") || ""; // 没有默认值的时候，确保默认为空
			var arr = value.split(separator);
			if (multiple) {
				//多选
				$.valHooks.select.set(select[0], arr);
			} else {
				select[0].value = value;
			}
			select.trigger("change.select2"); //赋值
			if (beCascade) {
				var obj = {};
				obj.fromChange = true;
				select.trigger("casecadeAll", obj); // 触发级联
			} else {
				select.trigger("casecadeAll"); // 触发级联
			}
			var style = select.attr("style");
			if (style) { // 补充扩展样式
				select.next().find(".select2-selection").attr("style", style).css("width", "");
			}
			if (select.attr("nofit") != "true") {
				AWSFormUI.setComponentAutoWidth(boItemName);
			}
			if (beCascade) {
				//	$("#" + boItemName).trigger("cascade"); 隐藏多余的触发
			}
			select.off("change.event").on("change.event", function (e, obj) { // change事件
				obj = obj ? obj : {};
				if (obj.fromChange == null) {
					obj.fromChange = true;
				}
				$("#" + boItemName).trigger("cascade", obj);
				var val = $(this).val();
				if (val == null || val == undefined) {
					val = "";
				}
				executeDynamicRule(boItemName, val);
				var changeEvent = window.onComboboxChangeEvent;
				if (changeEvent) {
					window.onComboboxChangeEvent(boItemName, $(this), val);
				}
			});
		};

		function loadDataSourceForSelect2(extendObj) { // 加载数据源然后渲染
			var bindValue = {};
			if (config.cascade) {
				var cascadeId = "";
				config.bindValSeparator = {};
				for (var o in config.cascade) {
					cascadeId += o + ";";
					var cascadeSetting = UIInit.componentSettings[config.cascade[o]];
					if (cascadeSetting && cascadeSetting.setting) {
						config.bindValSeparator[config.cascade[o]] = cascadeSetting.setting.separator
					}
				}
				bindValue = AWSForm.getFormData($('#frmMain'), cascadeId.replace(/\$/g, "")); // 获取级联值
				if (config.cascadeParams) {
					//替换级联字段名变为值
					var params = {};
					for (var key in config.cascadeParams) {
						var val = bindValue[config.cascadeParams[key]];
						params[key] = val == null ? config.cascadeParams[key] : val;
					}
					//覆盖URLParams
					config.URLParams = config.URLParams ? $.extend(config.URLParams, params, true) : params;
				} else {
					if (config.dataType != "dictKey") {
						for (var id in bindValue) { // 把要级联的数据分别转数组
							var temp = bindValue[id];
							var separator = $("#" + id).data("separator") || ",";
							bindValue[id] = temp.split(separator);
						}
					}
				}
			}
			//fromChange false时能确保多级联加载页面能正确回填，true时能确保用户手动选则时数据正常（否则可能会保留一个不存在列表中的原值）
			var fromChange = extendObj ? extendObj.fromChange : false;
			config.dataSource = []; //避免dataSource值过大，base64转码过慢
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				async: false,
				dataType: "json",
				data: {
					sid: $("#sid").val(),
					cmd: "CLIENT_UI_SELECT2_SOURCE",
					boEntityName: boEntityName,
					boItemName: boItemName,
					config: BASE64.encoder(awsui.encode(config)),
					bindValue: JSON.stringify(bindValue)
				},
				success: function (r) {
					config.dataSource = r; // 使用dataSource装载数据源是因为，data（sql）要在下次查询数据的时候使用
					var caseCadeSel = $("#" + boItemName);
					var oldVal = $("#" + boItemName).val();
					var val = (fromChange ? null : caseCadeSel.val()) || caseCadeSel.attr("value") || "";
					if (config.setunival && r.length == 1) { // 如果是默认值的话，要遵循回填策略
						// 被动级联回填唯一值
						$("#" + boItemName).attr("value", r[0].id);
						val = r[0].id;
					} else {
						//保留原值
						if (config.multiple) {
							var separator = config.separator || ",";
							if (val != null && Array.isArray(val)) {
								val = val.join(separator);
							}
						}
						caseCadeSel.attr("value", val);
					}
					initSelect2(boItemName, config, true);
					caseCadeSel.attr("value", null);
					if ((oldVal != null && oldVal != val) || (oldVal == null && val != '')) {
						caseCadeSel.trigger("change");
					}
					if (extendObj && extendObj.callback) {
						//级联赋值回调，避免级联赋值无效问题
						extendObj.callback(boItemName, config);
					}
				}
			});
		}

		// 	if (Object.prototype.toString.call(config.data) == '[object Array]') {判断数据源是数组
		var newData = [];
		if (config.data) {
			for (var i = 0; i < config.data.length; i++) {
				var temp = config.data[i];
				if (temp.id) {
					newData = config.data;
					break;
				}
				if (temp.value) {
					var item = {
						id: temp.value,
						text: temp.label
					};
					newData.push(item);
				}
			}
		}
		config.dataSource = newData;
		initSelect2(boItemName, config);
		// 	} else { // 加载数据源
		// 	loadDataSourceForSelect2();
		// }
		/**
		 * customSelect、combobox转select2阶段兼容赋值语句
		 */
		$.fn.customSelect = function (val) {
			if (val) {
				var arr = val.split(",");
				$(this).val(arr).trigger("change");
			}
		}
		$.fn.setComboboxVal = function (val) {
			if (val) {
				var arr = val.split(",");
				$(this).val(arr).trigger("change");
			}
		}
		if (config.cascade) { //处理级联
			function reInitSelect2(config, obj) { // 重新查询数据源，再次渲染列表
				loadDataSourceForSelect2(obj);
			}

			if (config.dataType == "localJDBC" || config.dataType == "ccJDBC") {
				for (var o in config.cascade) {
					if (/^\$GETFORM\(/.test(o)) {
						//sql数据源子表关联主表数据不处理
						return;
					}
				}
			}
			//重新初始化该列表数据 防止初始化时默认级联数据为空
			reInitSelect2(config);
			var cascade = config.cascade;
			for (var o in cascade) { // 绑定级联事件
				var fieldName = cascade[o];
				if ($("input[name=" + fieldName + "]").attr("type") == "radio") {
					$("input[name=" + fieldName + "]").off("casecadeAll ifChanged.casecade_" + boItemName).on("casecadeAll ifChanged.casecade_" + boItemName, function (e, obj) {
						reInitSelect2(config, obj);
					});
				} else if ($("input[name=" + fieldName + "]").attr("type") == "checkbox") {
					$("input[name=" + fieldName + "]").off("casecadeAll ifChanged.casecade_" + boItemName).on("casecadeAll ifChanged.casecade_" + boItemName, function (e, obj) {
						reInitSelect2(config, obj);
					});
				} else if ($("#" + fieldName).attr("type") == "select2") {
					$("#" + fieldName).off("casecadeAll cascade." + boItemName).on("casecadeAll cascade." + boItemName, function (e, obj) {
						reInitSelect2(config, obj);
					});
				} else if ($("#" + fieldName).attr("componentid") == "AWSUI.TreeDictionary") {
					$("#" + fieldName).off("casecadeAll change." + boItemName).on("casecadeAll change." + boItemName, function (e, obj) {
						reInitSelect2(config, obj);
					});
				} else {
					$("#" + fieldName).off('casecadeAll blur.casecade_' + boItemName).on('casecadeAll blur.casecade_' + boItemName, function (e, obj) {
						reInitSelect2(config, obj);
					});
				}
			}
		}
	},
	initUIComponentComboBox: function (boItemName, config, boEntityName, value) {// 列表
		if ($("#" + boItemName).attr("type") == 'hidden' && !config.isRM) {
			return;
		}
		$("#" + boItemName).change(function () {
			var val = $("#" + boItemName).val();
			executeDynamicRule(boItemName, val);
		});
		if (config.isRM && $("#isMobile").val() == "true") {
			var multiple = config.multiple;
			var separator = ",";
			if (multiple == 'multiple') {
				var model = config.model;
				if ("adv" == mode) {
					separator = config.separator;
				}
			}
			var param = {
				mObj: $("#" + boItemName + "_slider_div"),
				boItemName: boItemName,
				multiple: multiple,
				separator: separator,
				uiType: 'AWS_COMBOBOX'
			};
			if (config.Rwidth && config.Rwidth != "") {
				param.width = config.Rwidth;
			}
			if (config.Rheight && config.Rheight != "") {
				param.height = config.Rheight;
			}
			if (config.lrFontSize && config.lrFontSize != "") {
				param.lrFontSize = config.lrFontSize;
			}
			if (config.fontSize && config.fontSize != "") {
				param.fontSize = config.fontSize;
			}
			if (value != null && value != "") {
				param.value = value;
			}
			scrollRadio.init(param);
			return false;
		}
		var isMobile = $("#isMobile").val();
		var eventStr = $("#" + boItemName).attr("event");
		var disable = eventStr ? eventStr.indexOf("disabled") > -1 : false;
		var disabled = false;
		if (disable) {
			disabled = true;
		}
		if (config) {
			var height = 25;
			var listWidth = parseInt(config.listWidth);
			if (isMobile == "true" || isMobile == true) {
				height = 40;
				listWidth = "100%";
			}
			var url = "";
			var params = {};
			//是否为高级模式
			var isAdvance = config.isAdvance;
			var dataType = config.dataType;
			var selectVal = config.selectVal ? config.selectVal : "";
			// 0表示常量，1表示sql数据
			var isMultiple = false;
			// 默认值为单选
			var separator = ",";
			//默认值为分隔符逗号
			var editable = false;
			// var optCascade =config.cascade;
			// 默认值为不可编辑
			var initCombobox = function (width) {
				if (!width)
					width = '100%';
				$("#" + boItemName).combobox({
					async: {
						url: url,
						params: params
					},
					width: width,
					height: height,
					seperator: separator,
					listHeight: parseInt(config.maxHeight),
					listWidth: listWidth,
					multiple: isMultiple,
					editable: editable,
					disable: disabled,
					autoFocus: false,
					cascade: true,
					selectVal: selectVal,
					select: function (item, data) {
						var value = data.value;
						var changeEvent = window.onComboboxChangeEvent;
						if (changeEvent) {
							window.onComboboxChangeEvent(boItemName, $(this), value);
						}
					}
				});
				//如果是被级联的列表，且值只有一个，则默认选中
				if (config.cascade && config.setunival != false) {
					if ($("#" + boItemName).data("comboboxObj")) {
						$("#" + boItemName).data("comboboxObj").createMenu();
						var dataSource = $("#" + boItemName).data("comboboxObj").dataSource;
						if (dataSource.length == 1) {
							$("#" + boItemName).setComboboxVal(dataSource[0].value);
						}
						$("#" + boItemName).data("comboboxObj").removeMenu();
					}
				}
			};
			if (isAdvance) {
				isMultiple = config.multiple;
				// false表示单选，true表示多选
				separator = config.separator;
				// 分隔符
				editable = config.editable;
				if (eventStr && eventStr.indexOf("readonly") >= 0) {
					editable = false;
				}
				// 是否只读 表示可修改true 表示只读 false
			}
			if (dataType == "sampleText") {//常量
				if (isAdvance) {
					var tags = config.data;
					$("#" + boItemName).combobox({
						source: tags,
						width: '100%',
						height: height,
						seperator: separator,
						editable: editable,
						listHeight: parseInt(config.maxHeight),
						listWidth: listWidth,
						multiple: isMultiple,
						autoFocus: false,
						disable: disabled,
						cascade: true,
						select: function (item, data) {
							var value = data.value;
							var changeEvent = window.onComboboxChangeEvent;
							if (changeEvent) {
								window.onComboboxChangeEvent(boItemName, $(this), value);
							}
						}
					});
				}
			} else if (dataType == "dictKey" || dataType == "json") {
				if (isAdvance || dataType == "json") {
					// 异步加载
					var tempConf = config;
					tempConf.data = "";
					tempConf.dataSource = "";
					params.bindValue;
					if ($("#isMainForm").val() == "true") {
						params.bindValue = awsui.encode(AWSForm.getFormData());
					} else {
						params.bindValue = awsui.encode(parent.AWSForm.getFormData());
					}
					url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_COMBOBOX_SOURCE&boEntityName=" + boEntityName + "&boItemName=" + boItemName + "&config=" + encodeURIComponent(awsui.encode(tempConf)) + "&query=" + dataType + "&cascadeValue=";
					if ($("#" + boItemName).parents(".gridfilter").length > 0) {
						url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_COMBOBOX_SOURCE&boEntityName=" + boEntityName + "&boItemName=" + boItemName.split("OBJ_")[0] + "&config=" + encodeURIComponent(awsui.encode(tempConf)) + "&query=" + dataType + "&cascadeValue=";
					}
					var initDictCombobox = function () {
						$("#" + boItemName).combobox({
							async: {
								url: url,
								params: params
							},
							width: '100%',
							height: height,
							seperator: separator,
							editable: editable,
							listHeight: parseInt(config.maxHeight),
							listWidth: listWidth,
							multiple: isMultiple,
							autoFocus: false,
							disable: disabled,
							cascade: true,
							select: function (item, data) {
								var value = data.value;
								var changeEvent = window.onComboboxChangeEvent;
								if (changeEvent) {
									window.onComboboxChangeEvent(boItemName, $(this), value);
								}
							}
						});
						//如果是被级联的列表，且值只有一个，则默认选中
						if (config.dkFieldValue && config.setunival != false) {
							if ($("#" + boItemName).data("comboboxObj")) {
								$("#" + boItemName).data("comboboxObj").createMenu();
								var dataSource = $("#" + boItemName).data("comboboxObj").dataSource;
								if (dataSource.length == 1) {
									$("#" + boItemName).setComboboxVal(dataSource[0].value);
								}
								$("#" + boItemName).data("comboboxObj").removeMenu();
							}
						}
					};
					initDictCombobox();
					if (config.dkFieldValue) {
						var cascadeField = config.dkFieldValue;
						cascadeField = cascadeField.replace("$", "");
						$("#" + cascadeField).off('change blur.' + boItemName).on('change blur.' + boItemName, function (e) {
							initDictCombobox();
							e.stopPropagation();
						});
					}
				}
			} else {
//				var formData;
//				if ($("#isMainForm").val() == "true") {
//					formData = awsui.encode(AWSForm.getFormData());
//				} else {
//					formData = awsui.encode(parent.AWSForm.getFormData());
//				}
				var display = config.display;
				var ccId = "";
				if (dataType == "ccJDBC") {// CC数据源
					ccId = config.data.id;
					// CC数据源id
				}
				var sql = config.data.sql;
				// sql
				if (config.cascade && config.cascade != "") {
					var cascade = config.cascade;
					var cascadeId = "";
					for (var o in cascade) {
						cascadeId += o + ";";
					}
					var allCascade = AWSForm.getFormData($('#frmMain'), cascadeId.replace(/\$/g, ""));
					for (var o in allCascade) { // 把要级联的数据分别转数组
						var temp = allCascade[o];
						allCascade[o] = [];
						allCascade[o].push(temp);
					}
					for (var o in cascade) {
						var cascadeValue = [];
						var cascadeComboboxReset = function () {
							url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_COMBOBOX_SOURCE&bindValue=&boEntityName=" + boEntityName + "&boItemName=" + boItemName + "&config=" + encodeURIComponent(awsui.encode(config)) + "&query=" + query + "&cascadeValue=" + encodeURIComponent(JSON.stringify(allCascade));
							if ($("#" + boItemName).parents(".gridfilter").length > 0) {
								url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_COMBOBOX_SOURCE&bindValue=&boEntityName=" + boEntityName + "&boItemName=" + boItemName.split("OBJ_")[0] + "&config=" + encodeURIComponent(awsui.encode(config)) + "&query=" + query + "&cascadeValue=" + encodeURIComponent(JSON.stringify(allCascade));
							}
							initCombobox('99.1%');
						};
						var query = $("#" + boItemName).val();
						if (isMultiple) {
							query = "multiple";
						}
						if ($("input[name=" + cascade[o] + "]").attr("type") == "radio") {
							//单选组级联事件绑定
							$("input[name=" + cascade[o] + "]").on("ifClicked", function () {
								var name = $(this).attr("name");
								cascadeValue = [];
								cascadeValue.push($(this).val());
								sql = config.data.sql;
								allCascade[name] = cascadeValue;
								cascadeComboboxReset();
							});
						} else if ($("input[name=" + cascade[o] + "]").attr("type") == "checkbox") {
							// 复选组级联事件绑定
							$("input[name=" + cascade[o] + "]").on("ifChanged", function () {
								cascadeValue = [];
								var name = $(this).attr("name");
								$("input[name=" + name + "]").each(function (i, ck) {
									if ($(ck).prop("checked")) {
										cascadeValue.push($(ck).val());
									}
								});
								sql = config.data.sql;
								allCascade[name] = cascadeValue;
								cascadeComboboxReset();
							});
						} else if ($("#" + cascade[o]).hasClass("awsui-combobox") || $($("#" + cascade[o]).parent()).hasClass("awsui-combobox")) {//列表
							$("#" + cascade[o]).off('blur.' + boItemName).on('blur.' + boItemName, function () {
								var name = $(this).attr("name");
								cascadeValue = [];
								sql = config.data.sql;
								var arry = $(this).val().split(separator);
								for (var i = 0; i < arry.length; i++) {
									cascadeValue.push(arry[i]);
								}
								allCascade[name] = cascadeValue;
								cascadeComboboxReset();
							});
						} else if ($("#" + cascade[o]).hasClass("awsui-buttonedit") || $("#" + cascade[o]).hasClass("dict")) {//地址簿、网格数据字典
							$("#" + cascade[o]).off('blur.' + boItemName).on('blur.' + boItemName, function () {
								$(this).customSelect($(this).val());
								var name = $(this).attr("name");
								cascadeValue = [];
								sql = config.data.sql;
								var separator = $(this).attr("separator") ? $(this).attr("separator") : ",";
								var arry = $(this).val().split(separator);
								for (var i = 0; i < arry.length; i++) {
									cascadeValue.push(arry[i]);
								}
								allCascade[name] = cascadeValue;
								cascadeComboboxReset();
							});
						} else {//数值、货币、日期
							$("#" + cascade[o]).off('change blur.' + boItemName).on('change blur.' + boItemName, function (e) {
								$(this).customSelect($(this).val());
								var name = $(this).attr("name");
								cascadeValue = [];
								sql = config.data.sql;
								cascadeValue.push($(this).val());
								allCascade[name] = cascadeValue;
								cascadeComboboxReset();
								e.stopPropagation();
							});
						}
					}
				}
				var pageSize = config.pageSize;
				// 每页显示行数
				var source = config.mapping.source;
				// 为取值字段名
				var boItemId = config.boItemId;
				// 初始级联值
				var initCascadeValue = config.cascadeField ? encodeURIComponent(JSON.stringify(config.cascadeField)) : "";
				if (isMultiple) {// 多选
					query = "multiple";
					url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_COMBOBOX_SOURCE&bindValue=&boEntityName=" + boEntityName + "&boItemName=" + boItemName + "&config=" + encodeURIComponent(awsui.encode(config)) + "&query=" + query + "&cascadeValue=" + initCascadeValue;
					if ($("#" + boItemName).parents(".gridfilter").length > 0) {
						url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_COMBOBOX_SOURCE&bindValue=&boEntityName=" + boEntityName + "&boItemName=" + boItemName.split("OBJ_")[0] + "&config=" + encodeURIComponent(awsui.encode(config)) + "&query=" + query + "&cascadeValue=" + initCascadeValue;
					}
					initCombobox();
				} else {// 不是多选 则支持检索
					$("#" + boItemName).val() == "";
					var query = $("#" + boItemName).val();
					url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_COMBOBOX_SOURCE&bindValue=&boEntityName=" + boEntityName + "&boItemName=" + boItemName + "&config=" + encodeURIComponent(awsui.encode(config)) + "&query=" + query + "&cascadeValue=" + initCascadeValue;
					if ($("#" + boItemName).parents(".gridfilter").length > 0) {
						url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_COMBOBOX_SOURCE&bindValue=&boEntityName=" + boEntityName + "&boItemName=" + boItemName.split("OBJ_")[0] + "&config=" + encodeURIComponent(awsui.encode(config)) + "&query=" + query + "&cascadeValue=" + initCascadeValue;
					}
					initCombobox();
					$("#" + boItemName).bind("keyup", function (event) {
						if (event.keyCode == 13) {
							return false;
						}
						$("#" + boItemName).val() == "";
						var query = $("#" + boItemName).val();
						url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_COMBOBOX_SOURCE&bindValue=&boEntityName=" + boEntityName + "&boItemName=" + boItemName + "&config=" + encodeURIComponent(awsui.encode(config)) + "&query=" + query + "&cascadeValue=" + initCascadeValue;
						if ($("#" + boItemName).parents(".gridfilter").length > 0) {
							url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_COMBOBOX_SOURCE&bindValue=&boEntityName=" + boEntityName + "&boItemName=" + boItemName.split("OBJ_")[0] + "&config=" + encodeURIComponent(awsui.encode(config)) + "&query=" + query + "&cascadeValue=" + initCascadeValue;
						}
						initCombobox();
					});
				}
			}
			if (isAdvance) {//combobox的自定义change事件支持
				$("input[name='" + boItemName + "']").on("ifChanged", function () {
					var val = $(this).val();
					var changeEvent = window.onComboboxChangeEvent;
					if (changeEvent) {
						window.onComboboxChangeEvent(boItemName, $(this), val);
					}
				});
			}
		}
	},
	initUIComponentCheckbox: function (boItemName, config) {// 复选框
		UIInit.initMobileWidth(boItemName);
		var isMobile = $("#isMobile").val();
		if (isMobile != 'true') {
			$("input[name='" + boItemName + "']").on("ifClicked", function () {
				var val = $(this).val();
				var clickEvent = window.onCheckboxClickEvent;
				if (clickEvent) {
					window.onCheckboxClickEvent(boItemName, $(this), val);
				}
			});
			$("input[name='" + boItemName + "']").on("ifChecked", function () {
				var val = $(this).val();
				var checked = $(this).prop("checked");
				var checkVal = [];
				$("input[name='" + boItemName + "']:checked").each(function () {
					checkVal.push($(this).val());
				});
				executeDynamicRule(boItemName, checkVal.join(","));
				var cleckedEvent = window.onCheckboxCheckedEvent;
				if (cleckedEvent) {
					window.onCheckboxCheckedEvent(boItemName, $(this), val, checked);
				}
			});
			$("input[name='" + boItemName + "']").on("ifUnchecked", function () {
				var checkVal = [];
				$("input[name='" + boItemName + "']:checked").each(function () {
					checkVal.push($(this).val());
				});
				executeDynamicRule(boItemName, checkVal.join(","));
			});
		} else {
			var isMainForm = $("#isMainForm").val();
			var win = window;
			if (isMainForm != 'true') {
				win = parent;
			}
			if ($("input[name='" + boItemName + "']").prop("disabled")) {
				$("input[name='" + boItemName + "']").css({
					"height": "0px",
					"width": "0px"
				});
			}
			$("input[name='" + boItemName + "']").on("click", function () {
				var val = $(this).val();
				var clickEvent = win.onCheckboxClickEvent;
				var checked = $(this).prop("checked");
				var checkVal = [];
				$("input[name='" + boItemName + "']:checked").each(function () {
					checkVal.push($(this).val());
				});
				executeDynamicRule(boItemName, checkVal.join(","));
				if (clickEvent) {
					win.onCheckboxClickEvent(boItemName, $(this), val);
				}
				var cleckedEvent = win.onCheckboxCheckedEvent;
				if (cleckedEvent) {
					win.onCheckboxCheckedEvent(boItemName, $(this), val, checked);
				}
			});
			$("input[name='" + boItemName + "']").on("ifClicked", function () {
				var val = $(this).val();
				var clickEvent = window.onCheckboxClickEvent;
				if (clickEvent) {
					window.onCheckboxClickEvent(boItemName, $(this), val);
				}
				var checkVal = [];
				$("input[name='" + boItemName + "']:checked").each(function () {
					checkVal.push($(this).val());
				});
				executeDynamicRule(boItemName, checkVal.join(","));
			});
		}
		if ($.browser.isFirefox) {
			var sp = $("input[name='" + boItemName + "']").parent().parent().parent().parent().parent().parent();
			if (sp.is("span") && sp.hasClass("required")) {
				sp.css("display", "block");
			}
		}
		//触发级联
		$("input[name='" + boItemName + "']").trigger("ifChanged.casecade_" + boItemName);
	},
	initUIComponentRadio: function (boItemName, config, value, readonly) {// 单选按钮
		// 如果勾选里程UI展示,则重新装载js数据
		if (config.isMilestone) {
			UIInit.initUIMilestone(boItemName, config, readonly);
			var isMobile = $("#isMobile").val() == "true";
			var ev = isMobile ? "tap" : "click";
			if (window.onRadioClickEvent) {
				$("#milestone" + boItemName).find(".mile-item").each(function (i, li) {
					$(li).on(ev + ".radioClick", function () {
						window.onRadioClickEvent(boItemName, $(li), $(li).attr("value"));
					});
				});
			}
			if (window.onRadioCheckedEvent) {
				$("#milestone" + boItemName).find(".mile-item").each(function (i, li) {
					$(li).on(ev + ".radioCheck", function () {
						window.onRadioCheckedEvent(boItemName, $(li), $(li).attr("value"), true);
					});
				});
			}
			return;
		}
		if (config.isRM && $("#isMobile").val() == "true") {
			var param = {
				mObj: $("#" + boItemName),
				boItemName: boItemName,
				uiType: 'AWS_RADIO',
				readonly: readonly
			};
			if (config.Rwidth && config.Rwidth != "") {
				param.width = config.Rwidth;
			}
			if (config.Rheight && config.Rheight != "") {
				param.height = config.Rheight;
			}
			if (config.lrFontSize && config.lrFontSize != "") {
				param.lrFontSize = config.lrFontSize;
			}
			if (config.fontSize && config.fontSize != "") {
				param.fontSize = config.fontSize;
			}
			if (value != null && value != "") {
				param.value = value;
			}
			scrollRadio.init(param);
			return;
		}
		$("input[name='" + boItemName + "']").on("ifClicked", function () {
			var val = $(this).val();
			//
			var clickEvent = window.onRadioClickEvent;
			if (clickEvent) {
				window.onRadioClickEvent(boItemName, $(this), val);
			}
		});
		$("input[name='" + boItemName + "']").on("ifChecked", function () {
			var val = $(this).val();
			var checked = $(this).prop("checked");
			executeDynamicRule(boItemName, val);
			var checkedEvent = window.onRadioCheckedEvent;
			if (checkedEvent) {
				window.onRadioCheckedEvent(boItemName, $(this), val, checked);
			}
		});
		var sp = $("input[name='" + boItemName + "']").parent().parent().parent().parent().parent().parent();
		if ($.browser.isFirefox && sp.is("span") && sp.hasClass("required")) {
			sp.css("display", "block");
		}
		//触发级联
		$("input[name='" + boItemName + "']").trigger("ifChanged.casecade_" + boItemName);
	},
	initUIMilestone: function (boItemName, config, readonly) {
		if ($("#" + boItemName).length == 0) {
			return;
		}
		var milestoneConfig = config.milestoneConfig;
		var p = $("#" + boItemName).parent();
		var componentid = $("#" + boItemName).attr("componentid");
		var allowClear = componentid && componentid.indexOf("ComboBox") > 0; // 列表支持清空
		if (p.is("span")) {
			p = p.parent();
		}
		var width = p.width() - 2;
		var options = {
			width: width,
			height: 25, //
			showMaxNum: milestoneConfig.showMaxNum || config.num || 4,
			defaultColor: {
				1: '#' + milestoneConfig.overCol,
				2: '#' + milestoneConfig.curCol,
				3: '#' + milestoneConfig.notStartCol,
				4: '#' + milestoneConfig.overFontCol,
				5: '#' + milestoneConfig.curFontCol,
				6: '#' + milestoneConfig.notStartFontCol
			},
			data: config.milestoneDatas,
			readonly: readonly,
			allowClear: allowClear
		}
		$("#" + boItemName).milestone(options);
		$("#" + boItemName).on("change.milestone", function () { // 赋值事件
			var val = $(this).val();
			$(this).parent().find("div[value='" + val + "']").trigger("click.base", true);
		});
	},
	initUIComponentSwitchButton: function (boItemName, config) {//开关组件
		var readonly = $("#" + boItemName).attr("readonly");
		var disabled = false;
		if (readonly) {
			disabled = true;
		}
		var opts = {
			showtextflag: config.dataType == "yesflag",
			color: "#" + config.Color,
			secondaryColor: "#" + config.secondColor,
			jackColor: "#" + config.jackColor,
			onColor: "#" + config.onColor,
			offColor: "#" + config.offColor,
			disabled: disabled,
			ontext: config.onText,
			offtext: config.offText,
			swwidth: config.switchWidth,
			swheight: config.switchHeight,
			fontSize: config.fontSize,
			change: function () {
				var win = window;
				var isMobile = $("#isMobile").val();
				if (isMobile == 'true') {
					var isMainForm = $("#isMainForm").val();
					if (isMainForm != 'true') {
						win = parent;
					}
				}
				var element = "#" + boItemName, value = "";
				if ($(element).attr("stype") != undefined && $(element).attr("stype") == "int") {
					if ($(element).prop("checked") == true) {
						value = "1";
					} else {
						value = "0";
					}
				} else if ($(element).attr("stype") != undefined && $(element).attr("stype") == "boolean") {
					if ($(element).prop("checked") == true) {
						value = true;
					} else {
						value = false;
					}
				} else if ($(element).attr("stype") != undefined && $(element).attr("stype") == "custom") {
					var customval = $(element).attr("customval");
					if (customval) {
						var temp = customval.split("|");
						if (temp.length == 2) {
							if ($(element).prop("checked") == true) {
								value += temp[0];
							} else {
								value += temp[1];
							}
						}
					}
				}
				$(element).val(value);
				executeDynamicRule(boItemName, value);
				//
				if (win.onSwitchBtChangeEvent) {
					var swValue = $("#" + boItemName).prop("checked");
					win.onSwitchBtChangeEvent(boItemName, swValue);
				}
			}
		};
		eval("switchButton_" + boItemName + "=$('#" + boItemName + "').switchButton(opts)");
	},
	initUIComponentStream: function (boItemName, config) {//信息流组件
		initFun(config);//初始化方法
	},
	initUIComponentDate: function (boItemName, configObj) {// 日期
		UIInit.initMobileWidth(boItemName);
		var config = {};
		config = $.extend(true, {}, configObj);
		if ($("#" + boItemName).attr("type") == 'hidden') {
			return;
		}
		config.errDealMode = 1;
		var set = config.advSetting;
		//高级配置
		if (set) {
			set = awsui.decode(set);
			delete config.advSetting;
			config = $.extend(config, set);
		}
		config.doubleCalendar = config.showtype == "singleCalendar" ? false : true;
		var lang = $("#lang").val() || parent.$("#lang").val();
		lang = lang ? lang : "cn";
		lang = datelang[lang];
		config.lang = lang;
		var onpicked = config.onpicked;
		config.onpicked = function () {
			if (onpicked) {
				onpicked();
			}
			change();
		};
		config.oncleared = function () {
			change();
		};
		//级联
		if (config.minDate && config.minDate.indexOf("$") >= 0) {
			var minTargetId = config.minDate.substring(config.minDate.indexOf("$") + 1);
			config.minDate = $("#" + minTargetId).val();
			$("#" + minTargetId).off("blur.min_" + boItemName).on("blur.min_" + boItemName, function () {
				config.minDate = $("#" + minTargetId).val();
				$("#" + boItemName).datepicker(config);
			});
		}
		if (config.maxDate && config.maxDate.indexOf("$") >= 0) {
			var maxTargetId = config.maxDate.substring(config.maxDate.indexOf("$") + 1);
			config.maxDate = $("#" + maxTargetId).val();
			$("#" + maxTargetId).off("blur.max_" + boItemName).on("blur.max_" + boItemName, function () {
				config.maxDate = $("#" + maxTargetId).val();
				$("#" + boItemName).datepicker(config);
			});
		}
		if (!config.dateFmt) {
			config.dateFmt = "yyyy-MM-dd";
		}
		var isMobile = $("#isMobile").val() == 'true';
		if (!isMobile) {
			$("#" + boItemName).datepicker(config);
			$("#" + boItemName).attr("dateFmt", config.dateFmt);
		} else {
			UIInit.initUiComponentMobileMuiAllDate(boItemName, config);
		}
		$("#" + boItemName).change(function () {
			change();
		});
		$("#" + boItemName).on("blur", function () {
			change();
		});
		var change = function () {
			var val = $("#" + boItemName).val();
			executeDynamicRule(boItemName, val);
		}
	},
	initUIComponentTime: function (boItemName, config) {// 时间
		UIInit.initMobileWidth(boItemName);
		if ($("#" + boItemName).attr("type") == 'hidden') {
			return;
		}
		config = config == "" ? {} : config;
		if (!config.dateFmt) {
			config.dateFmt = "HH:mm:ss";
		}
		var lang = $("#lang").val() || parent.$("#lang").val();
		lang = lang ? lang : "cn";
		lang = datelang[lang];
		config.lang = lang;
		var onpicked = config.onpicked;
		config.onpicked = function () {
			if (onpicked) {
				onpicked();
			}
			change();
		};
		var isMobile = $("#isMobile").val() == 'true';
		if (!isMobile) {
			$("#" + boItemName).datepicker(config);
		} else {
			UIInit.initUiComponentMobileMuiAllDate(boItemName, config);
		}
		$("#" + boItemName).on("change", function () {
			change();
		});
		$("#" + boItemName).on("blur", function () {
			change();
		});
		var change = function () {
			var val = $("#" + boItemName).val();
			executeDynamicRule(boItemName, val);
		}
	},
	initUIComponentDateTime: function (boItemName, configObj) {// 日期时间
		UIInit.initMobileWidth(boItemName);
		var config = {};
		config = $.extend(true, {}, configObj);
		if ($("#" + boItemName).attr("type") == 'hidden') {
			return;
		}
		config = config == "" ? {} : config;
		var set = config.advSetting;
		if (set) {
			set = awsui.decode(set);
			delete config.advSetting;
			config = $.extend(config, set);
		}
		config.doubleCalendar = config.showtype == "singleCalendar" ? false : true;
		var lang = $("#lang").val() || parent.$("#lang").val();
		lang = lang ? lang : "cn";
		lang = datelang[lang];
		config.lang = lang;
		var onpicked = config.onpicked;
		config.onpicked = function () {
			if (onpicked) {
				onpicked();
			}
			change();
		};
		var isMobile = $("#isMobile").val() == "true";
		//级联
		if (config.minDate && config.minDate.indexOf("$") >= 0) {
			var minTargetId = config.minDate.substring(config.minDate.indexOf("$") + 1);
			config.minDate = $("#" + minTargetId).val();
			$("#" + minTargetId).off("blur.min_" + boItemName).on("blur.min_" + boItemName, function () {
				config.minDate = $("#" + minTargetId).val();
				if (!isMobile) {
					$("#" + boItemName).datepicker(config);
				}
			});
		}
		if (config.maxDate && config.maxDate.indexOf("$") >= 0) {
			var maxTargetId = config.maxDate.substring(config.maxDate.indexOf("$") + 1);
			config.maxDate = $("#" + maxTargetId).val();
			$("#" + maxTargetId).off("blur.max_" + boItemName).on("blur.max_" + boItemName, function () {
				config.maxDate = $("#" + maxTargetId).val();
				if (!isMobile) {
					$("#" + boItemName).datepicker(config);
				}
			});
		}
		if (!config.dateFmt) {
			config.dateFmt = "yyyy-MM-dd HH:mm:ss";
		}
		if (!isMobile) {
			$("#" + boItemName).datepicker(config);
			$("#" + boItemName).attr("dateFmt", config.dateFmt);
		} else {
			UIInit.initUiComponentMobileMuiAllDate(boItemName, config);
		}
		$("#" + boItemName).change(function () {
			change();
		});
		$("#" + boItemName).on("blur", function () {
			change();
		});
		var change = function () {
			var val = $("#" + boItemName).val();
			executeDynamicRule(boItemName, val);
		}
	},
	initUiComponentMobileMuiAllDate: function (boItemName, config) {
		var btns = $("#" + boItemName);
		var pickers = {};
		if ($.browser.isIPhone) {
			return;
		}
		$("#" + boItemName).off("tap." + boItemName).on("tap." + boItemName, function () {
			var readonly = $(this).attr("mobilereadonly");
			if (typeof readonly != typeof undefined && readonly != false) {
				return;
			}
			var optionsJson = this.getAttribute('data-options') || '{}';
			var options = JSON.parse(optionsJson);
			var type = options.type;
			var d = new Date();
			options.beginYear = d.getFullYear() - 200;
			options.endYear = d.getFullYear() + 200;
			options.value = $(this).val();
			var id = this.getAttribute('id');
			if (!pickers[id]) {
				pickers[id] = new mui.DtPicker(options);
			} else {
				pickers[id].setSelectedValue(options.value);
			}
			pickers[id].show(function (rs) {
				var value = '';
				if (rs != '') {
					value = rs.text;
					if (type == 'time') {
						if (config.dateFmt == "HH") {
							value = value.substring(0, value.indexOf(":"));
						} else if (config.dateFmt == "HH:mm:ss") {
							value = value + ":00";
						}
					} else if (type == "datetime") {
						if (config.dateFmt == "yyyy-MM-dd HH") {
							value = value.substring(0, value.indexOf(":"));
						} else if (config.dateFmt == "yyyy-MM-dd HH:mm:ss") {
							value = value + ":00";
						}
					}
				}
				$("#" + boItemName).val(value);
				$("#" + boItemName).trigger("change");
				executeDynamicRule(boItemName, value);
				$("#" + boItemName).trigger("blur");
			});
			// var dt = $("div.mui-dtpicker");
			// if ($("#isMainForm").val() == "false") {
			// dt.css("bottom", $(window).height()-$("#aws-form-wrapper").height()-130);
			// }
		});
	},
	initMobileUIComponentDate: function (boItemName, config, boId) {//子表折叠时明细页面的初始化
		if ($.browser.isIPhone) {
			$("#" + boItemName).change(function () {
				change();
			});
			$("#" + boItemName).on("blur", function () {
				change();
			});
			var change = function () {
				var val = $("#" + boItemName).val();
				executeDynamicRule(boItemName, val);
			}
			return;
		}
		var btns = $("#" + boItemName);
		if (boId) {
			btns = $("#" + boId).find("input[name='" + boItemName + "']");
		}
		var pickers = {};
		btns.off("click").on('click', function () {
			var readonly = $(this).attr("mobilereadonly");
			if (typeof readonly != typeof undefined && readonly != false) {
				return;
			}
			var optionsJson = this.getAttribute('data-options') || '{}';
			var options = JSON.parse(optionsJson);
			var type = options.type;
			options.value = $(this).val();
			var d = new Date();
			options.beginYear = d.getFullYear() - 200;
			options.endYear = d.getFullYear() + 200;
			var id = this.getAttribute('id');
			//pickers[id] = pickers[id] || new mui.DtPicker(options);
			if (!pickers[id]) {
				pickers[id] = new mui.DtPicker(options);
			} else {
				pickers[id].setSelectedValue(options.value);
			}
			pickers[id].show(function (rs) {
				var value = '';
				if (rs != '') {
					value = rs.text;
					if (type != 'date') {
						value = value + ":00";
					}
				}
				if (boId) {
					$("#" + boId).find("input[name='" + boItemName + "']").val(value);
				} else {
					$("#" + boItemName).val(value);
				}
				//安卓日期onchange事件  zhangwx
				$("#" + boItemName).trigger("change");
				executeDynamicRule(boItemName, value);
				//$(".mui-dtpicker").remove();
			});
		});
	},
	initUIComponentHtmlEditor: function (boItemName, config) {// html排版
		// UIInit.initMobileWidth(boItemName);
		if ($("#" + boItemName).attr("type") == 'hidden') {
			return;
		}
		var boDefId = config.boDefId;
		var isPasteplain = config.isPasteplain;
		var isMobile = $("#isMobile").val() == "true";
		//window.UEDITOR_HOME_URL = "/portal/commons/plug-in/ueditor/";
		var toolbar;
		if (isMobile) {
			toolbar = window.mobileToolbar;
		} else {
			if (!config.isAdvance) {
				toolbar = window.baseToolbar;
			} else {// 高级排版
				toolbar = window.advancedToolbar;
			}
		}
		if (config.isSupportUpFile === false) {
			toolbar.isSupportUpFile = false;
		}
		if (config.isSupportUpImg === false) {
			toolbar.isSupportUpImg = false;
		}
		try {
			if (toolbar != undefined) {
				if (config.htmlHeight) {
					toolbar.autoHeightEnabled = false;
				}
				var um = UE.getEditor(boItemName, toolbar);
				if (isPasteplain) {
					um.commands.pasteplain.execCommand();//开启纯文本粘贴
				}
				AddBtnFunc(um, boItemName, boDefId, false, config.isWaterMark, config.isCompress);
				um.addListener('ready', function () {
					var h = config.htmlHeight || 100;
					var value = UE.getEditor(boItemName).getContent();
					if (!value) { // 有值不重置高度
						$("#" + boItemName).find(".edui-editor-iframeholder").height(h);
					}
					var htmlWidth = config.htmlWidth;
					if ($("#" + boItemName + "_htmlRead").length > 0) {
						if (htmlWidth && htmlWidth != "") {
							$("#" + boItemName + "_htmlRead").css("width", htmlWidth);
						} else if (!htmlWidth || htmlWidth == "") {
							$("#" + boItemName + "_htmlRead").css("width", "100%");//打印表单是固定长度会导致打印不全
						}
					}
					setNewEditorValueToOldFormData(um, boItemName);
				});
			}
		} catch (e) {
		}
		var htmlRead = $("#" + boItemName + "_htmlRead");
		if (htmlRead.length == 1) { // 只读
			$(window).on("resize", function () {
				var htmlWidth = config.htmlWidth;
				if ($("#" + boItemName + "_htmlRead").length > 0 && htmlWidth && htmlWidth != "") {
					$("#" + boItemName + "_htmlRead").css("width", htmlWidth);
				} else {
					htmlRead.css("width", "100%");//打印表单是固定长度会导致打印不全
				}
			});
		}
	},
	initUIComponentFlatDictionary: function (boItemName, config) {// 平板数据字典
		if ($("#" + boItemName + "_DISPLAY").attr("type") == 'hidden') {
			return;
		}
		var isMobile = $("#isMobile").val();
		var iframeName = boItemName + "_ifm";
		if (config) {
			$("#" + boItemName + "_DISPLAY").attr("readonly", true);
			config.isGrid = false;
			config.boItemDefName = boItemName;
			var mode = config.mode;
			if (isMobile == true || isMobile == "true") {
				$("#" + boItemName + "_DISPLAY").buttonedit({
					onClick: function () {
						if ($("#" + boItemName + "_DISPLAY").attr("disabled") == 'disabled') {
							return;
						}
						flatDictionaryMoboile($("#sid").val(), config, boItemName, iframeName);
					}
				});
			} else {
				// 模式：1对话框模式，
				if (mode == 'dialog') {
					$("#" + boItemName + "_DISPLAY").buttonedit({
						onClick: function () {
							if ($("#" + boItemName + "_DISPLAY").attr("disabled")) {
								return;
							}
							var height = window.screen.availHeight / 2;
							FrmDialog.open({
								type: "POST",
								title: 分类选择,
								width: 650,
								height: height,
								draggable: false,
								url: "./w",
								data: {
									sid: $("#sid").val(),
									cmd: 'CLIENT_UI_FLATDICTIONARY_OPEN',
									config: escape(awsui.encode(config)),
									boItemName: boItemName,
									grid: '',
									group1Value: '',
									boItemValue: $("#" + boItemName).val()
								},
								buttons: [{
									text: 取消,
									handler: function () {
										FrmDialog.close();
									}
								}]
							});
						}
					});
				} else {// 2下拉模式
					$("#" + boItemName + "_DISPLAY").attr("autocomplete", "off");
					$("body").append($("#popbox_" + boItemName + "_DISPLAY"));
					$("#" + boItemName + "_DISPLAY").off("click").on("click", function () {
						var html = "";
						html += '<html>';
						html += '<head>';
						html += '<title>loading...</title>';
						html += '<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">';
						html += '<body>';
						html += '<p>&nbsp;</p>';
						html += '<p align="center"><img src="../commons/img/waiting.gif" style="width:40px;"></p>';
						html += '<p>&nbsp;</p>';
						html += "<form action='./w' method='post' target='_self' id='postData_form'>";
						html += "<input id='sid' name='sid' type='hidden' value='" + $("#sid").val() + "'/>";
						html += "<input id='cmd' name='cmd' type='hidden' value='CLIENT_UI_FLATDICTIONARY_OPEN'/>";
						html += "<input id='config' name='config' type='hidden' value='" + escape(awsui.encode(config)) + "'/>";
						html += "<input id='boItemName' name='boItemName' type='hidden' value='" + boItemName + "'/>";
						html += "<input id='grid' name='grid' type='hidden' value=''/>";
						html += "<input id='boItemValue' name='boItemValue' type='hidden' value='" + $("#" + boItemName).val() + "'/>";
						html += "<input id='group1Value' name='group1Value' type='hidden' value=''/>";
						html += "</form>";
						html += '</body>';
						html += '</html>';
						setTimeout(function () {
							$("#popbox_" + boItemName + "_frm").get(0).contentWindow.document.write(html);
						}, 50);
						setTimeout(function () {
							$("#popbox_" + boItemName + "_frm").get(0).contentWindow.document.getElementById("postData_form").submit();
							return false;
						}, 100);
						if (!$("#popbox_" + boItemName + "_DISPLAY").parent().is("body")) {
							$("#popbox_" + boItemName + "_DISPLAY").appendTo($("body"));
						}
						$("#popbox_" + boItemName + "_DISPLAY").popbox({
							target: $("#popbox_" + boItemName + "_DISPLAY"),
							width: $("#" + boItemName + "_DISPLAY").width(),
							height: 300,
							hideArrow: true
						});
					});
					$("#" + boItemName + "_DISPLAY").buttonedit({
						iconCls: "icon-dropdown-buttonedit",
						hideSearch: true,
						onClick: function () {
							var html = "";
							html += '<html>';
							html += '<head>';
							html += '<title>loading...</title>';
							html += '<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">';
							html += '<body>';
							html += '<p>&nbsp;</p>';
							html += '<p align="center"><img src="../commons/img/waiting.gif" style="width:40px;"></p>';
							html += '<p>&nbsp;</p>';
							html += "<form action='./w' method='post' target='_self' id='postData_form'>";
							html += "<input id='sid' name='sid' type='hidden' value='" + $("#sid").val() + "'/>";
							html += "<input id='cmd' name='cmd' type='hidden' value='CLIENT_UI_FLATDICTIONARY_OPEN'/>";
							html += "<input id='config' name='config' type='hidden' value='" + escape(awsui.encode(config)) + "'/>";
							html += "<input id='boItemName' name='boItemName' type='hidden' value='" + boItemName + "'/>";
							html += "<input id='grid' name='grid' type='hidden' value=''/>";
							html += "<input id='boItemValue' name='boItemValue' type='hidden' value='" + $("#" + boItemName).val() + "'/>";
							html += "<input id='group1Value' name='group1Value' type='hidden' value=''/>";
							html += "</form>";
							html += '</body>';
							html += '</html>';
							setTimeout(function () {
								$("#popbox_" + boItemName + "_frm").get(0).contentWindow.document.write(html);
							}, 50);
							setTimeout(function () {
								$("#popbox_" + boItemName + "_frm").get(0).contentWindow.document.getElementById("postData_form").submit();
								return false;
							}, 100);
                            if (!$("#popbox_" + boItemName + "_DISPLAY").parent().is("body")) {
                                $("#popbox_" + boItemName + "_DISPLAY").appendTo($("body"));
                            }
							$("#popbox_" + boItemName + "_DISPLAY").popbox({
								target: $("#" + boItemName + "_DISPLAY"),
								width: $("#" + boItemName + "_DISPLAY").outerWidth(),
								height: 300,
								hideArrow: true
							});
						}
					});
				}
			}
		}
	},
	initUIComponentGridDictionary: function (boItemName, config) {//数据字典(网格)
		if ($("#" + boItemName).attr("type") == 'hidden') {
			return;
		}
		$("#" + boItemName).change(function () {
			var val = $("#" + boItemName).val();
			executeDynamicRule(boItemName, val);
		});
		config.boItemName = boItemName;
		/***允许清空**/
		var isMobile = $("#isMobile").val();
		var css = "";
		if (isMobile == "true" || isMobile == true) {
			// $("#" + boItemName).attr("readonly", "readonly");
			// $("#" + boItemName).on("focus", function () {
			// 	//防止ios出现下方栏
			// 	$(this).blur();
			// });
			var getDataPage = function () {
				if ($("#" + boItemName).attr("disabled") == "disabled") {
					return;
				}
				var gridData = AWSForm.getFormData();
				try {
					if ($("#mainFormData").length > 0 && $("#mainFormData").val() != "") {
						var mainData = JSON.parse(unescape($("#mainFormData").val()));
						mainData["rowData"] = gridData;
						gridData = mainData;
					}
					//从cookie中取主表数据
					var formItemDefId = $("#formItemDefId").val();
					if (typeof (formItemDefId) != "undefined" && formItemDefId != "") {
						var mainFormData = getCookie("mainFormDataId_" + formItemDefId);
						if (typeof (mainFormData) != "undefined" && mainFormData != null) {
							var cookieMainData = JSON.parse(mainFormData);
							for (var mainData in cookieMainData) {
								if (typeof (gridData[mainData]) == "undefined") {
									gridData[mainData] = cookieMainData[mainData];
								}
							}
						}
					}
					for (var boItemName in gridData) {
						if ($("#" + boItemName).hasClass("edui-default")) {
							delete gridData[boItemName];
						}
					}
				} catch (e) {
					try { //为了IE8
						console.log("主表数据未获取成功");
					} catch (e) {
					}
				}
				var bindVal = awsui.encode(gridData);
				var configVal = awsui.encode(config);
				var containerType = !config.multiple ? "common" : "multichoice";
				var param = {
					cmd: "CLIENT_UI_XMLDICT_OPEN",
					sid: $("#sid").val(),
					config: configVal,
					appId: $("#appId").val(),
					pageIndex: "1",
					bindValue: encodeURIComponent(BASE64.encoder(bindVal)),
					boId: config.boId,
					processInstId: $("#processInstId").val(),
					taskInstId: $("#taskInstId").val(),
					containerType: containerType
				};
				mobileGridDictionary.openMobileGridDictionary(boItemName, "../commons/wait.htm", config.multiple, param);
			};
			$("#" + boItemName).parent().off("tap").on("tap", function () {
				if ($("#" + boItemName).attr("disabled") == "disabled") {
					return;
				}
				if ($("#" + boItemName).attr("readonly")) {
					getDataPage();
				}
			});
			$("#" + boItemName).next().off("tap").on("tap", function () {
				getDataPage();
			});
			return false;
		}
		//var top = $("#" + boItemName).offset().top;
		//var left = $("#" + boItemName).width();
		//offset().left;
		var dialogHeight = $(window).height() - 50;
		if (dialogHeight > 400 || dialogHeight < 30) {
			dialogHeight = 465;
		}
		var isClearData = config.clearData;
		if ($("#" + boItemName).attr("disabled")) {
			isClearData = false;
		}
		var validate = config.validate;
		var clearField = config.clearField;
		if (config) {
			var mode = config.mode;
			var isMultiple = config.multiple;
			var containerType = !isMultiple ? "common" : "multichoice";
			config.placeholder = "";
			// 模式：1对话框模式，
			if (mode == 'dialog') {
				$("#" + boItemName).buttonedit({
					isClearData: isClearData,
					clearField: clearField,
					validate: validate,
					config: awsui.encode(config),
					multiple: config.multiple,
					callback: function () {
						if (window.dictCallBack) {
							window.dictCallBack(boItemName);
						}
					},
					onClick: function () {
						if ($("#" + boItemName).attr("disabled")) {
							return;
						}
						var bindVal = null;
						if ($("#isMainForm").val() == "true") {
							bindVal = awsui.encode(AWSForm.getFormData());
						} else {
							bindVal = parent.AWSForm.getFormData();
							bindVal.rowData = AWSForm.getFormData();
							bindVal.rowData.fieldTableBindId = $("#fieldTableBindId").val();
							bindVal = awsui.encode(bindVal);
						}
						var customField = "";
						if ($("#" + boItemName).parents(".gridfilter").length > 0) {
							customField = boItemName;
						}
						var setting = {
							id: boItemName,
							title: config.dicTitle, // "字典-" +
							width: !isMultiple ? 800 : 800,
							height: dialogHeight,
							draggable: false,
							url: "./w",
							data: {
								sid: $("#sid").val(),
								cmd: 'CLIENT_UI_XMLDICT_OPEN',
								config: awsui.encode(config),
								appId: $("#appId").val(),
								condition: formDictValueValidate,
								pageIndex: 1,
								bindValue: BASE64.encoder(bindVal),
								boId: config.boId,
								processInstId: $("#processInstId").val(),
								taskInstId: $("#taskInstId").val(),
								containerId: "",
								containerType: containerType,
								customField: customField
							}
						};
						if (config.multiple) {
							setting.buttons = [{
								text: 确定,
								cls: "blue",
								handler: function () {
									var beforVal = $("#" + boItemName).val();
									var isOk = $("#id-awsui-win-frm-2013-frm" + boItemName)[0].contentWindow.getFormValue();
									if (isOk === false) {
										return false;
									}
									triggerChangeByBoItemName(boItemName, beforVal);
									FrmDialog.close();
								}
							}, {
								text: 取消,
								handler: function () {
									FrmDialog.close();
								}
							}];
						}
						FrmDialog.open(setting);
					}
				});
			} else {// 2下拉模式
				var containerType = !isMultiple ? "common" : "multichoice";
				$("#" + boItemName).attr("autocomplete", "off");
				$("#" + boItemName).off("click").on("click", function () {
					var bindVal = awsui.encode(AWSForm.getFormData());
					var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_XMLDICT_OPEN&config=" + awsui.encode(config) + "&appId=" + $("#appId").val() + "&condition=" + formDictValueValidate + "&pageIndex=1&bindValue=" + BASE64.encoder(bindVal) + "&boId=" + config.boId + "&processInstId=" + $("#processInstId").val() + "&taskInstId=" + $("#taskInstId").val() + "&containerId=" + "&containerType=" + containerType;
					if (isMobile == true || isMobile == "true") {
						openMobileDialog("gridDict", boItemName, config);
					} else {
						//$("#popbox_" + boItemName + "_grid_frm").attr("src", url);
						var customField = "";
						if ($("#" + boItemName).parents(".gridfilter").length > 0) {
							customField = boItemName;
						}
						var data = {
							sid: $("#sid").val(),
							cmd: 'CLIENT_UI_XMLDICT_OPEN',
							config: awsui.encode(config),
							appId: $("#appId").val(),
							condition: formDictValueValidate,
							pageIndex: 1,
							bindValue: BASE64.encoder(bindVal),
							boId: config.boId,
							processInstId: $("#processInstId").val(),
							taskInstId: $("#taskInstId").val(),
							containerId: "",
							containerType: containerType,
							customField: customField
						};
						var html = "";
						html += '<html>';
						html += '<head>';
						html += '<title>loading...</title>';
						html += '<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">';
						html += '<body>';
						html += '<p>&nbsp;</p>';
						html += '<p align="center"><img src="../commons/img/waiting.gif" style="width:40px;"></p>';
						html += '<p>&nbsp;</p>';
						html += "<form action='./w' method='post' target='_self' id='postData_form'>";
						for (var key in data) {
							if (data[key] != null) {
								html += "<input id='" + key + "' name='" + key + "' type='hidden' value='" + data[key] + "'/>";
							}
						}
						html += "</form>";
						html += '</body>';
						html += '</html>';
						setTimeout(function () {
							$("#popbox_" + boItemName + "_grid_frm").get(0).contentWindow.document.write(html);
						}, 50);
						setTimeout(function () {
							$("#popbox_" + boItemName + "_grid_frm").get(0).contentWindow.document.getElementById("postData_form").submit();
							return false;
						}, 100);
						if (!$("#popbox_" + boItemName).parent().is("body")) {
							$("#popbox_" + boItemName).appendTo($("body"));
						}
						$("#popbox_" + boItemName).popbox({
							target: $("#" + boItemName),
							width: !isMultiple ? 800 : 800,
							height: dialogHeight,
							hideArrow: true
						});
						$("#popbox_" + boItemName).css("z-index", "20");
					}
				});
				$("#" + boItemName).buttonedit({
					isClearData: isClearData,
					clearField: clearField,
					validate: validate,
					config: awsui.encode(config),
					multiple: config.multiple,
					iconCls: "icon-dropdown-buttonedit",
					hideSearch: true,
					callback: function () {
						if (window.dictCallBack) {
							window.dictCallBack(boItemName);
						}
					},
					onClick: function () {
						var bindVal = awsui.encode(AWSForm.getFormData());
						var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_XMLDICT_OPEN&config=" + awsui.encode(config) + "&appId=" + $("#appId").val() + "&condition=" + formDictValueValidate + "&pageIndex=1&bindValue=" + BASE64.encoder(bindVal) + "&boId=" + config.boId + "&processInstId=" + $("#processInstId").val() + "&taskInstId=" + $("#taskInstId").val() + "&containerId=" + "&containerType=" + containerType;
						if (isMobile == true || isMobile == "true") {
							openMobileDialog("gridDict", boItemName, config);
						} else {
							var customField = "";
							if ($("#" + boItemName).parents(".gridfilter").length > 0) {
								customField = boItemName;
							}
							//$("#popbox_" + boItemName + "_grid_frm").attr("src", url);
							var data = {
								sid: $("#sid").val(),
								cmd: 'CLIENT_UI_XMLDICT_OPEN',
								config: awsui.encode(config),
								appId: $("#appId").val(),
								condition: formDictValueValidate,
								pageIndex: 1,
								bindValue: BASE64.encoder(bindVal),
								boId: config.boId,
								processInstId: $("#processInstId").val(),
								taskInstId: $("#taskInstId").val(),
								containerId: "",
								containerType: containerType,
								customField: customField
							};
							var html = "";
							html += '<html>';
							html += '<head>';
							html += '<title>loading...</title>';
							html += '<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">';
							html += '<body>';
							html += '<p>&nbsp;</p>';
							html += '<p align="center"><img src="../commons/img/waiting.gif" style="width:40px;"></p>';
							html += '<p>&nbsp;</p>';
							html += "<form action='./w' method='post' target='_self' id='postData_form'>";
							for (var key in data) {
								if (data[key] != null) {
									html += "<input id='" + key + "' name='" + key + "' type='hidden' value='" + data[key] + "'/>";
								}
							}
							html += "</form>";
							html += '</body>';
							html += '</html>';
							setTimeout(function () {
								$("#popbox_" + boItemName + "_grid_frm").get(0).contentWindow.document.write(html);
							}, 50);
							setTimeout(function () {
								$("#popbox_" + boItemName + "_grid_frm").get(0).contentWindow.document.getElementById("postData_form").submit();
								return false;
							}, 100);
							$("#popbox_" + boItemName).popbox({
								target: $("#" + boItemName),
								width: !isMultiple ? 800 : 800,
								height: dialogHeight,
								hideArrow: true
							});
							$("#popbox_" + boItemName).css("z-index", "20");
						}
					}
				});
			}
		}
	},
	treeDictionaryHelper: {
		bindClose: function (treeDom, columnId, config) {
			treeDom.data("config", config);
			var that = this;
			treeDom.find(".awsui-item-del").click(function (e) {
				that.removeVal(columnId, config, $(this).attr("val"), this);
				e.stopPropagation();
				return false;
			});
		},
		clearAllVal: function (columnId, config) {
			this.removeVal(columnId, config, null, null, true);
		},
		removeVal: function (columnId, config, delVal, itemDom, clear) {
			var val = $("#" + columnId).val();
			var newVal = "", newDval = "";
			if (!clear) {
				var displayVal = $("#" + columnId + "VAL").val();
				var valarray = val.split(config.separator);
				var displayValarray = displayVal.split(config.separator);
				for (var i = 0, size_i = valarray.length; i < size_i; i++) { //查找delval
					var x = valarray[i];
					if (x == delVal) {
						valarray.splice(i, 1);
						displayValarray.splice(i, 1);
						break;
					}
				}
				newVal = valarray.length > 0 ? valarray.join(config.separator) : "";
				newDval = displayValarray.length > 0 ? displayValarray.join(config.separator) : "";
			}
			$("#" + columnId).val(newVal);
			$("#" + columnId + "VAL").val(newDval);
			if (newVal == '') {
				$("#" + columnId).parent().find(".placeholder").show();
			}
			if (config.isGrid) {
				var rowData = AWSGrid.getGrid(config.boDefName).awsGrid("getRowData", {rowIndxPage: config.rowIndxPage});
				rowData[config.boItemDefName + "_DISPLAYVALUE"] = newDval;
				AWSGrid.getGrid(config.boDefName).awsGrid("setEditData", {rowData: rowData, rowIndx: config.rowIndxPage});
			}
			triggerChangeByBoItemName(columnId, val);
			if (clear) {
				$("#" + columnId + "dicttree").find(".awsui-item").remove();
			} else {
				$(itemDom).parent().remove();
			}
		},
		refreshNode: function (boItemName) {
			var treeDom = $("#" + boItemName + "dicttree");
			var config = treeDom.data("config");
			if (!config) {
				return;
			}
			var values = $("#" + boItemName).val();
			if (values == "") {
				return "";
			}
			var dvalues = $("#" + boItemName + "VAL").val();
			var valarr = "";
			var dvalarr = "";
			var spe = config.separator;
			if (config.allPath && config.multiselect === false) {
				valarr = [values];
				dvalarr = [dvalues];
			} else {
				valarr = values.split(config.separator);
				dvalarr = dvalues.split(config.separator);
			}
			var html = [];
			for (var i = 0, size_i = valarr.length; i < size_i; i++) {
				var val = valarr[i], dval = dvalarr[i];
				html.push("<div class='awsui-item' val='" + val + "'>");
				html.push("<div class='awsui-item-t'>" + dval + "</div>");
				html.push("<div val='" + val + "' class='awsui-item-del  awsui-iconfont'>&#59134;</div></div>");
			}
			treeDom.find(".awsui-item").remove();
			treeDom.find(".placeholder").hide(); // 隐藏空值提示
			treeDom.append($(html.join("")));
			this.bindClose(treeDom, boItemName, config);
		},
		setVal: function (obj) {
			var val = obj.val, showVal = obj.showVal ? obj.showVal : val, boItemName = obj.boItemName;
			$("#" + boItemName + "VAL").val(showVal);
			$("#" + boItemName).val(val);
			this.treeDictionaryHelper.refreshNode(boItemName);
		}
	},
	initUIComponentTreeDictionary: function (boItemName, config) {// 树形数据字典
		if ($("#" + boItemName + "VAL").attr("type") == 'hidden') {
			return;
		}
		if (isMobile && $("#" + boItemName + "VAL").length == 0) {
			return;
		}
		$("#" + boItemName).change(function () {
			var val = $("#" + boItemName).val();
			executeDynamicRule(boItemName, val);
		});
		$("#" + boItemName).off("setValue").on("setValue", function () {
			var value = $("#" + boItemName).val();
			var displayValue = value;
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				dataType: "json",
				data: {
					sid: $("#sid").val(),
					cmd: "CLIENT_UI_TREEDICTIONARY_FILLBACK_GET_DISPLAY_VALUE",
					uiSetting: BASE64.encoder(escape(JSON.stringify(config))),
					boItemDefName: boItemName,
					value: value
				},
				success: function (r) {
					displayValue = r.data.displayValue;
					$("#" + boItemName + "VAL").val(displayValue);
					UIInit.treeDictionaryHelper.refreshNode(boItemName);
				},
				error: function (r) {
				}
			});
		});
		if (config) {
			if ($("#" + boItemName + "VAL").attr("disabled")) {
				return;
			}
			if (isMobile == "true" || isMobile == true) {
				$("#" + boItemName + "dicttree").hide();
				mui($("#" + boItemName).parent().parent()).off("tap", ".mui-icon-div").on("tap", ".mui-icon-div", function () {
					if ($("#" + boItemName + "VAL").attr("disabled")) {
						return;
					}
					$("#" + boItemName).blur();
					treeDictMobile.init(boItemName, config);
				});
			} else {
				var sp = $("#" + boItemName).parent();
				if ($.browser.isFirefox && sp.is("span") && sp.hasClass("required")) {
					sp.css("display", "block");
				}
				$("#" + boItemName + "VAL").attr("autocomplete", "off");
				var input = $("#" + boItemName);
				var treeDom = $("#" + boItemName + "dicttree");
				var p = input.attr("placeholder") ? input.attr("placeholder") : "";
				var inputPlaceholder = $("<div id='awsui-placeholder-" + input.attr("id") + "' class='placeholder' style='overflow:hidden;padding-right:10px;color: #ccc;font-size: 13px;height:24px;line-height:25px;'>" + p + "</div>");
				if (input.val() != '') {
					inputPlaceholder.hide();
				}
				treeDom.append(inputPlaceholder);
				var arrow = $("<b class='awsui-arrow'></b>"); //
				treeDom.append(arrow);
				this.treeDictionaryHelper.bindClose(treeDom, boItemName, config);
				var hideWeboffice = function () {
					var isHideGold = false;
					if ($('#iweboffice').length > 0) {
						if ($("#WebOffice2015").closest("div.aws-form-ux-tab-item").length > 0) {
							if (!$("#WebOffice2015").closest("div.aws-form-ux-tab-item").hasClass("show")) {
								isHideGold = true;
							}
						}
						if (!isHideGold) {
							if (window.iweboffice) {
								$(iweboffice).css('visibility', '');
							}
						}
					}
				}
				treeDom.off("click").on("click", function () {
					if ($("#popbox_tree_" + boItemName).is(":visible")) {
						return;
					}
					if ($("#" + boItemName + "VAL").attr("disabled")) {
						return;
					}
					try {
						$("div[id^=tooltip_]").remove();
					} catch (e) {
					}
					arrow.addClass("up");
					var formDataParams = AWSForm.getFormParams();
					if ($("#isMainForm").val() == "false") {
						formDataParams["otherData"] = parent.AWSForm.getFormParams();
					}
					var popboxObj = $("#popbox_tree_" + boItemName);
					//$("#popbox_" + boItemName + "_grid_frm").attr("src", url);
					config.isGrid = false;
					var beforVal = $("#" + boItemName).val();
					config.beforVal = beforVal;
					var data = {
						sid: $("#sid").val(),
						cmd: 'CLIENT_UI_TREEDICTIONARY_FILLBACK_GETDATA',
						boItemName: boItemName,
						config: BASE64.encoder(escape(JSON.stringify(config))),
						needTarget: true,
						formData: BASE64.encoder(JSON.stringify(formDataParams))//先放到这里以备后面用，cmd暂时没改
					};
					if (!$("#popbox_tree_" + boItemName).parent().is("body")) {
						$("#popbox_tree_" + boItemName).appendTo($("body"));
					}
					openUrlByFrame("popbox_tree_" + boItemName + "_frm", data);
					var height = 400;
					if ($(window).height() - $(this).offset().top < 400) {
						if ($(this).offset().top < $(window).height() / 2) {
							height = $(window).height() - $(this).offset().top - $(this).height();
						} else if ($(this).offset().top > $(window).height() / 2) {
							height = $(this).offset().top - 35;
						}
					}
					height = height > 400 ? 400 : height - 15;
					var width = 400 > $("#" + boItemName + "dicttree").width() ? 400 : $("#" + boItemName + "dicttree").width() + 8;
					$("#popbox_tree_" + boItemName).popbox({
						target: $("#" + boItemName + "dicttree"),
						width: width,
						height: height,
						hideArrow: true
					});
					$("#popbox_tree_" + boItemName).css("z-index", "20");
					var loadingDiv = "<div class='loadingDiv' style='position:absolute;top:120px;bottom:0;left:0;right:0;'>";
					loadingDiv += "<p align=\"center\"><img src=\"../commons/img/waiting.gif\" style=\"width:40px;\"></p></div>";
					$("#popbox_tree_" + boItemName).append(loadingDiv);
					$("#popbox_tree_" + boItemName + "_frm").height($("#popbox_tree_" + boItemName).height() - 45);
					if (config.multiselect === true) {
						if ($('#tree_ok' + boItemName).length == 0) {
							var button = $('<button type="button" id="tree_ok' + boItemName + '" name="tree_ok' + boItemName + '" class="button blue" style="float:right;">' + 确定 + '</button>');
							$("#popbox_tree_" + boItemName).append(button);
							button.off("click").on("click", function () {
								$("#popbox_tree_" + boItemName + "_frm").get(0).contentWindow.getValue();
								$("#popbox_tree_" + boItemName).popbox("close");
								hideWeboffice();
								triggerChangeByBoItemName(boItemName, beforVal);
							});
						}
					}
					if ($('#tree_cancel' + boItemName).length == 0) {
						var button2 = $('<button type="button" id="tree_cancel' + boItemName + '" name="tree_cancel' + boItemName + '" class="button" style="float:right;">' + 清空 + '</button>');
						$("#popbox_tree_" + boItemName).append(button2);
						button2.off("click").on("click", function () {
							UIInit.treeDictionaryHelper.clearAllVal(boItemName, config);
							$("#popbox_tree_" + boItemName).popbox("close");
							hideWeboffice();
						});
					}
				});
			}
			if ($("#" + boItemName).attr("disabled")) {
				$("#" + boItemName + "dicttree").attr("disabled", "disabled");
			}
		}
	},
	checkUITreeIsCasecade: function (config) {
		var cascadeData = [];
		var cascadeFieldList = config.cascade;
		for (var item in cascadeFieldList) {
			var fieldName = cascadeFieldList[item];
			var cascadeFieldVal = "";
			if ($("#" + cascadeFieldList[item]).length > 0) {
				cascadeFieldVal = $("#" + cascadeFieldList[item]).val();
			} else if ($("#" + cascadeFieldList[item], parent.document).length > 0) {//移动端
				cascadeFieldVal = $("#" + cascadeFieldList[item], parent.document).val();
			}
			var obj = {
				cascadeField: cascadeFieldList[item],
				cascadeFieldVal: cascadeFieldVal
			}
			cascadeData.push(obj);
		}
		return cascadeData;
	},
	initUIComponentButton: function (boItemName, config) {// 按钮
	},
	initUIComponentSlider: function (boItemName, config) {
		//var slider=document.getElementById("slider-" + boItemName);
		//var sliderInput=document.getElementById("slider-input-" + boItemName);
		var isMobile = $("#isMobile").val();
		if (isMobile == "false" || isMobile == undefined || isMobile == false) {
			if (config) {
				var slider;
				var direction = config.direction;
				// 方向
				if (direction == "v") {// 竖向
					slider = new Slider(document.getElementById("slider-" + boItemName), document.getElementById("slider-input-" + boItemName), "vertical");
					$("#slider-input-" + boItemName).attr("nofit", "true");
				} else {// 横向
					var parentWidth = $('#slider-' + boItemName).parents("td:first").width();
					$('#slider-' + boItemName).width(parentWidth - 135);
					slider = new Slider(document.getElementById("slider-" + boItemName), document.getElementById("slider-input-" + boItemName));
				}
				if (!document.getElementById("slider-" + boItemName)) {//控件不可见
					return;
				}
				slider.setMaximum(parseInt(config.max));
				slider.setMinimum(parseInt(config.min));
				slider.setValue($("#" + boItemName).val());
				slider.setBlockIncrement(parseInt(config.minIncrement == "" ? 1 : config.minIncrement));
				//只读 start//
				if ($('#slider-input-' + boItemName).attr("status") != undefined && $('#slider-input-' + boItemName).attr("status") == 'true') {
					return;
				}
				//只读 end//
				var tip = window.onSliderChangeEvent;
				slider.onchange = function () {
					slider.setBlockIncrement(parseInt(config.minIncrement == "" ? 1 : config.minIncrement));
					$("#slider-" + boItemName + "-value").html(slider.getValue());
					$("#" + boItemName).val(slider.getValue());
					executeDynamicRule(boItemName, slider.getValue());
					if (tip && config.isEvent) {
						window.onSliderChangeEvent(boItemName, slider.getValue());
						return false;
					}
				};
				$("#" + boItemName).on("change", function () { //赋值
					slider.setValue($(this).val());
				});
				eval("slider_" + boItemName + "= slider");
			}
		} else {
			if (config) {
				mui.init({
					swipeBack: true //启用右滑关闭功能
				});
				//监听input事件，获取range的value值，也可以直接element.value获取该range的值
				var rangeList = $("#slider-" + boItemName + "-value");
				var isMainForm = $("#isMainForm").val();
				var win = window;
				if (isMainForm != 'true') {
					win = parent;
				}
				var tip = win.onSliderChangeEvent;
				for (var i = 0, len = rangeList.length; i < len; i++) {
					rangeList[i].addEventListener('input', function () {
						$("#slider-" + boItemName + "-value").val(this.value);
						$("#" + boItemName).val(this.value);
						$("#slider-" + boItemName + "-value-html").html(this.value);
						executeDynamicRule(boItemName, this.value);
						if (tip && config.isEvent) {
							win.onSliderChangeEvent(boItemName, this.value);
							return false;
						}
					});
					$("#" + boItemName).on("blur", function () {
						var value = this.value;
						if (value != '') {
							if (parseInt(value) > parseInt(this.max)) {
								value = this.max;
							}
							if (parseInt(value) < parseInt(this.min)) {
								value = this.min;
							}
							$("#" + boItemName).val(value);
						} else {
							value = 0;
						}
						$("#slider-" + boItemName + "-value").val(value);
					});
				}
			}
		}
	},
	initUIComponentBOAC: function (boItemName, config) {// 按钮
		if ($("#processInstId").val() == "") {
			return;
		}
		if (config) {
			var boId = $("#rowBoId").length > 0 ? $("#rowBoId").val() : $("#boId").val();
			$("#BOAC_" + boItemName).on("click", function () {
				var dlg = FrmDialog.open({
					title: 自定义权限,
					width: 700,
					height: 380,
					url: "./w",
					data: {
						sid: $("input[name=sid]").val(),
						cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
						resourceId: boId,
						resourceType: "platform.process"
					},
					buttons: [{
						text: "添加",
						cls: "blue",
						handler: function () {
							dlg.win().saveAC();
						}
					}, {
						text: 关闭,
						handler: function () {
							dlg.close();
						}
					}]
				});
			});
		}
	},
	initUIComponentXCode: function (boItemName, config) {// 按钮
		if (config) {
			var div = $("#XCode_" + boItemName);
			var w = div.parent().width();
			if (w != 0) {
				div.width(div.parent().width());
			}
			var img = $("#Img_XCode_" + boItemName)[0];
			$(img).show();
			//移动端导出pdf时图片显示不全问题
			var isMobile = $("#isMobile").val();
			if (isMobile == "true" || isMobile == true) {
				if ($(img).width() > div.parent().width()) {
					div.width($(img).width());
					//如果图片大小大于外部容器大小 则将图片的宽度进行缩小处理
					$(img).width(w - 5);
				}
			}
		}
	},
	initUIComponentAddress: function (boItemName, config) {// 地址簿
		UIInit.initMobileWidth(boItemName, $("#awsui-address-" + boItemName));
		if ($("#" + boItemName).attr("type") == 'hidden') {
			return;
		}
		$("#" + boItemName).change(function () {
			var val = $("#" + boItemName).val();
			executeDynamicRule(boItemName, val);
		});
		if (typeof (window.onAddressSelectedEvent) == "function") {
			var temp = window.onAddressSelectedEvent;
			var newOnAddressSelectedEvent = function (boItemName, val, jsonVal, valueUids) {
				executeDynamicRule(boItemName, $("#" + boItemName).val());
				temp(boItemName, val, jsonVal, valueUids);
			}
			onAddressSelectedEvent = newOnAddressSelectedEvent;
		} else {
			onAddressSelectedEvent = function (boItemName, val, valueUids) {
				executeDynamicRule(boItemName, val, valueUids);
			}
		}
		if (config) {
			var addressType = config.addressType;
			var isAdvMode = config.isAdvMode;
			var isLiveSearch = config.isLiveSearch;
			if (addressType == "user" && !isAdvMode) {// 普通地址簿
				var addressSettingV = config.addressSetting;
				if (addressSettingV == undefined) {//兼容旧数据 未配置默认多选
					addressSettingV = {
						choiceType: "multiple",
						delimiter: " ",
						leafType: "user"
					};
				}
				$("#" + boItemName).address({isLiveSearch: isLiveSearch, filter: {isAdvMode: false, isAddTeam: true, addressSetting: addressSettingV}});
				$('#' + boItemName).siblings(".removeAll").on("click", function () {
					executeDynamicRule(boItemName, $("#" + boItemName).val());
				});
				$("#" + boItemName + "_menu").width($("#" + boItemName).width() + 18);
			} else if ((addressType == "user" && isAdvMode) || addressType == "dept") {// 高级地址簿和部门地址簿
				config.processInstId = $("#processInstId").val();
				config.taskInstId = $("#taskInstId").val();
				config.isAddTeam = true;
				$("#" + boItemName).address({
					clearCallback: function () {
						executeDynamicRule(boItemName, $("#" + boItemName).val());
						if (window.addressClearCallBackFun && typeof window.addressClearCallBackFun == 'function') {
							window.addressClearCallBackFun();
						}
					},
					filter: config,
					isLiveSearch: isLiveSearch
				});
			}
			if (config.addressSetting && config.addressSetting.delimiter) { // 增加分隔符，被级联使用
				$("#" + boItemName).data("separator", config.addressSetting.delimiter);
			} else {
				$("#" + boItemName).data("separator", " ");
			}
		}
		try {
			if ($("#" + boItemName).attr('disabled')) {
				$("#" + boItemName).parent().attr('disabled', 'disabled');
			}
			if (($("#isMobile").val() == "true" || $("#isMobile").val() == true) && navigator.userAgent.toLowerCase().indexOf("iphone") > -1) {
				$(".awsui-item-t,.awsui-item-del,.awsui-item-icon").css("top", "0px");
			}
		} catch (e) {
		}
	},
	initUIComponentTeam: function (readonly, boItemName, config) {
		var isMobile = $("#isMobile").val();
		/*-------------移动端代码-------------*/
		if (isMobile == "true" || isMobile == true) {
			$("#" + boItemName + "VAL").attr("readonly", "readonly");

			function sclick() {
				if ($("#" + boItemName + "VAL").attr("disabled")) {
					return;
				}
				var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_TEAM_OPEN&config=" + escape(awsui.encode(config)) + "&boItemValue=" + $("#" + boItemName + "VAL").val() + "&boItemName=" + boItemName + "&showval=" + $("#" + boItemName + "VAL").val() + "&hidval=" + $("#" + boItemName).val() + "&isMobile=" + isMobile + "";
				mobileTeamUi.openMobileTeamUi(boItemName, url, config);
			}

			$("#" + boItemName + "VAL").buttonedit({
				iconCls: "team",
				onClick: sclick,
				isClearData: 'true',
				clearField: boItemName + "VAL" + "|" + boItemName
			});
		} else {
			/*--------------PC端代码-------------*/
			if (readonly == 'false') {
				$("#" + boItemName + "VAL").buttonedit({
					iconCls: "team",
					onClick: click,
					isClearData: 'true',
					clearField: boItemName + "VAL" + "|" + boItemName
				});

				function click() {
					if ($("#" + boItemName + "VAL").attr("disabled")) {
						return;
					}
					var height = window.screen.availHeight / 2;
					var bb = [{
						text: 刷新,
						cls: "",
						handler: function () {
							FrmDialog.close();
							option.data.showval = $("#" + boItemName + "VAL").val();
							option.data.hidval = $("#" + boItemName).val();
							FrmDialog.open(option);
						}
					}];
					if (config.teamSetting.choiceType == 'multiple') {
						bb = [{
							text: 确定,
							cls: "blue",
							handler: function () {
								var fram = window.frames["id-awsui-win-frm-2013-frmfrmteamdia"].getTeamValue(boItemName, config);
								FrmDialog.close();
							}
						}, {
							text: 刷新,
							cls: "",
							handler: function () {
								FrmDialog.close();
								option.data.showval = $("#" + boItemName + "VAL").val();
								option.data.hidval = $("#" + boItemName).val();
								FrmDialog.open(option);
							}
						}
						];
					}
					var showval = $("#" + boItemName + "VAL").val();
					var hidval = $("#" + boItemName).val();
					var option = {
						name: "frmteamdia",
						id: "frmteamdia",
						type: "POST",
						title: 选择群组,
						width: 650,
						height: height,
						url: "./w",
						data: {
							sid: $("#sid").val(),
							cmd: 'CLIENT_UI_TEAM_OPEN',
							config: escape(awsui.encode(config)),
							boItemName: boItemName,
							boItemValue: $("#" + boItemName + "VAL").val(),
							showval: showval,
							hidval: hidval,
							isMobile: isMobile
						},
						buttons: bb,
						onClose: function () {
							$.mask("close");
						},
						getValue: function () {
						}
					};
					FrmDialog.open(option);
				}
			}
		}
	},
	initUIComponentMobileGetBarCode: function (boItemName, config) {// 手机扫码
		var isMobile = $("#isMobile").val() == "true";
		if (isMobile) {
			var ph = $("#" + boItemName).attr("placeholder");
			if (ph == undefined || ph == null || ph == "") {
				$("#" + boItemName).attr("placeholder", 点击扫码);
			}
			var setFormData = function () {
				var data = {};
				AWSFormMainUtil.mustCalcMasterData(data);
			};
			if (barCodeType == 'WXBarCode') {//微信
				var wxApi = wx;
				if ($("#isMainForm").val() == "false") {
					wxApi = parent.wx;
				}
				if (self.frameElement && self.frameElement.tagName == "IFRAME") {//视图时
					wxApi = top.window.wx
				}
				var wxFn = function (event) {
					wxApi.scanQRCode({
						desc: 'scanQRCode desc',
						needResult: 1, // 默认为0，扫描结果由企业微信处理，1则直接返回扫描结果，
						scanType: ["qrCode", "barCode"], // 可以指定扫二维码还是一维码，默认二者都有
						success: function (res) {
							var url = res.resultStr; // 商品条形码，取","后面的
							if (url.indexOf(",") >= 0) {
								var tempArray = url.split(',');
								var tempNum = tempArray[1];
								$("#" + boItemName).val(tempNum);
								setFormData();
								if (window.onGetBarCodeEvent) {
									window.onGetBarCodeEvent(boItemName, tempNum);
								}
							} else {
								$("#" + boItemName).val(url);
								setFormData();
								if (window.onGetBarCodeEvent) {
									window.onGetBarCodeEvent(boItemName, url);
								}
							}
						},
						error: function (res) {
							if (res.errMsg.indexOf('function_not_exist') > 0) {
								alert('版本过低请升级')
							}
						}
					});
					event.stopPropagation();
				};
				$("#" + boItemName).next().find("span.mui-icon-scanbarcode-img").off("click").on("click", function (event) {
					wxFn(event);
				});
				$("#" + boItemName).off("click").on("click", function (event) {
					wxFn(event);
				});
			} else if (barCodeType == 'DDBarCode') {
				var ddFn = function (event) {
					try {
						dd.biz.util.scan({
							type: 'all', // type 为 all、qrCode、barCode，默认是all。
							onSuccess: function (data) {
								//onSuccess将在扫码成功之后回调
								/* data结构
								  { 'text': String}
								*/
								var url = data.text; // 商品条形码，取","后面的
								$("#" + boItemName).val(url);
								setFormData();
								if (window.onGetBarCodeEvent) {
									window.onGetBarCodeEvent(boItemName, url);
								}
							},
							onFail: function (err) {
							}
						});
					} catch (e) {
					}
					event.stopPropagation();
				};
				$("#" + boItemName).next().find("span.mui-icon-scanbarcode-img").off("click").on("click", function (event) {
					ddFn(event);
				});
				$("#" + boItemName).off("tap").on("tap", function (event) {
					//ddFn(event);
				});
			} else {
				var commonFn = function (event) {
					try {
						cordova.plugins.barcodeScanner.scan(function (result) {
							$("#" + boItemName).val(result.text);
							setFormData();
							if (window.onGetBarCodeEvent) {
								window.onGetBarCodeEvent(boItemName, result.text);
							}
						}, function (error) {
							$.simpleAlert(扫码失败 + ": " + error, 'error');
						});
					} catch (e) {
					}
					event.stopPropagation();
				};
				$("#" + boItemName).next().find("span.mui-icon-scanbarcode-img").off("tap").on("tap", function (event) {
					commonFn(event);
				});
				$("#" + boItemName).off("tap").on("tap", function (event) {
					commonFn(event);
				});
			}
		}
	},
	mobileLocationInitStatus: 'init',//地图组件是否初始化过 init -> initing -> inited，选择地址组件的定位也使用此状态
	aMapLoaded: function () {//地图加载完后的回调，地图组件和选择地址组件共用
		if (UIInit.mobileLocationInitStatus === 'initing') {
			//修改高德自带分页的样式
			var style = document.createElement('style');
			style.innerHTML = ".amap_lib_placeSearch_page {padding-left: 5px;}";
			//自定义搜索样式，当搜索结果为空的时候展示
			style.innerHTML += ".amap_lib_placeSearch-empty {border: 0;padding-top: 100px;text-align: center;background: url(../commons/js/jquery/themes/default/ui/images/messagePage/no_search.png) no-repeat;background-size: 60px;background-position: 50% 20px;padding-bottom: 20px;}";
			style.innerHTML += ".poibox{height:77px;}";
			style.innerHTML += ".amap_lib_placeSearch .poibox .poi-title{height:18px;line-height:18px;}";
			document.head.appendChild(style);
		}
		//标记高德已经加载过
		UIInit.mobileLocationInitStatus = 'inited';
	},
	initUIComponentMobileLocation: function (boItemName, config, aMapKey) {// 手机定位
		//修改最后一项的样式（去除圆角）
		var style = document.createElement('style');
		style.innerHTML += "#addressSelectorActionSheet.mui-popover .mui-table-view .mui-table-view-cell:last-child, .mui-popover .mui-table-view .mui-table-view-cell:last-child>a:not(.mui-btn){border-bottom-right-radius: 0;border-bottom-left-radius: 0;}";
		style.innerHTML += "#addressSelectorActionSheetContent > li.data-li > a{color:#666 !important;}";
		style.innerHTML += ".data-li{text-align:left;}";
		style.innerHTML += ".amap_lib_placeSearch_page{display:none;}";//不翻页
		document.head.appendChild(style);
		//点击获取定位
		$('#btn-map-' + boItemName).on('tap', function () {
			//用uiEditable禁用过
			if ($('#' + boItemName).prop('disabled')) {
				return false;
			}
			if (!map) {
				$.simpleAlert('正在加载地图资源，请稍后重试...');
				return;
			}
			if (config.lnglan) {
				$('#lonlatDiv-' + boItemName).show();
			}
			$('#address-' + boItemName).show();
			if (config.showMap) {
				$('#map-' + boItemName).show();
			}
			//获取经纬度
			getLanlat();
		});
		var geocoder;
		var map;
		//加载高德后的回调
		window.aMapLoaded = UIInit.aMapLoaded;
		// if (UIInit.mobileLocationInitStatus !== 'inited') { // 这个状态判断好像多余，无论如何都要在inited状态后执行一次aMapLoadedCommon
		var times = 0;

		function checkMobileLocationInitStatus() {
			times++;
			if (times <= 20) {
				if (UIInit.mobileLocationInitStatus === 'inited') {//高德资源加载后初始化资源
					aMapLoadedCommon();
				} else {
					setTimeout(function () {
						checkMobileLocationInitStatus();
					}, 500);
				}
			}
		}

		setTimeout(function () {
			checkMobileLocationInitStatus();
		}, 500);
		/*var mapInterval = setInterval(function () {
			times++;
			if (times > 20) {
				clearInterval(mapInterval);
			}
			if (UIInit.mobileLocationInitStatus === 'inited') {//高德资源加载后初始化资源
				clearInterval(mapInterval);
				aMapLoadedCommon();
			}
		}, 500);//500毫秒检测一下状态，检测20次失败后退出（地图加载失败）*/
		// }
		//高德加载后的公共方法（多个组件时，js只加载一次，方法调用多次）
		function aMapLoadedCommon() {
			//创建高德解析经纬度的对象
			geocoder = new AMap.Geocoder({
				// city: "010", //城市设为北京，默认：“全国”
				// city: "010", //城市设为北京，默认：“全国”
				// radius: 1000 //范围，默认：500
			});
			var mapVal = $('#' + boItemName).val();
			//数据库已经有值
			if (mapVal) {
				var mapObj = JSON.parse(mapVal);
				var lnglat = mapObj.lnglat;
				var address = mapObj.address;
				$("#longitude-" + boItemName).text(经度 + ': ' + lnglat[0]);
				$("#latitude-" + boItemName).text(纬度 + ': ' + lnglat[1]);
				if (config.lnglan) {
					$('#lonlatDiv-' + boItemName).show();
				}
				$('#address-' + boItemName).show();
				if (config.showMap) {
					$('#map-' + boItemName).show();
					//创建高德地图对象（先把div显示再创建地图，否则有概率显示不全bug：60386）
					map = new AMap.Map("map-" + boItemName, {
						resizeEnable: true,
						zoom: 13
					});
				} else {
					//创建高德地图对象
					map = new AMap.Map("map-" + boItemName, {
						resizeEnable: true,
						zoom: 13
					});
				}
				autoLocationLanlat = lnglat;
				parseLnglat(lnglat, address)
			} else {
				//创建高德地图对象
				map = new AMap.Map("map-" + boItemName, {
					resizeEnable: true,
					zoom: 13
				});
			}
		}

		//加载高德js
		if (UIInit.mobileLocationInitStatus === 'init') {
			UIInit.mobileLocationInitStatus = 'initing';
			var aMapScript = document.createElement('script');
			aMapScript.charset = 'utf-8';
			aMapScript.src = 'https://webapi.amap.com/maps?v=2.0&key=' + aMapKey + '&callback=aMapLoaded&plugin=AMap.PlaceSearch,AMap.Scale,AMap.ToolBar,AMap.Geocoder';
			document.head.appendChild(aMapScript);
		}
		//定位地址（不随重新选择地址而改变）
		var autoLocationLanlat;

		/**
		 * 1、利用高德js api根据经纬度查询地址
		 * 2、设置地图中心点
		 * @param lnglat 经纬度数组
		 * @param address 获取位置时address为空，微调时不为空
		 */
		function parseLnglat(lnglat, address) {
			if (!address) {
				geocoder.getAddress(lnglat, function (status, result) {
					if (status === 'complete' && result.regeocode) {
						var address = result.regeocode.formattedAddress;
						$('#address-' + boItemName).html(address);
						$("#" + boItemName).val(JSON.stringify({'lnglat': lnglat, 'address': address}));
					} else {
						$('#address-' + boItemName).html('根据经纬度查询地址失败')
					}
				});
				autoLocationLanlat = JSON.parse(JSON.stringify(lnglat))
			} else {
				$('#address-' + boItemName).html(address);
				$("#" + boItemName).val(JSON.stringify({'lnglat': lnglat, 'address': address}));
				autoLocationLanlat = JSON.parse(JSON.stringify(lnglat))
			}
			//设置地图中心点
			map.setCenter(lnglat);
			//清除标记（多次选择会有历史标记，先清除掉）
			map.remove(map.getAllOverlays('marker'));
			//设置点标记
			var marker = new AMap.Marker({
				position: lnglat
			});
			marker.setMap(map);
			var readonly = $('#readonly').val();
			//如果可以修改
			if (readonly != 'true') {
				//允许微调
				if (config.fineTuning) {
					//绑定点击地图div的事件，打开dialog
					$("#map-" + boItemName).off('tap').on('tap', function () {
						//用uiEditable禁用过
						if ($('#' + boItemName).prop('disabled')) {
							return false;
						}
						if ($('#dialog-map-' + boItemName).length <= 0) {
							var html = '';
							html += '<div id="dialog-' + boItemName + '" style="position:fixed;top:0;bottom:0;left:0;right:0;z-index:100;background-color:#ffffff;">';
							html += '	<div style="margin: 5px 0 8px 0;"><button id="dialog-map-cancel-' + boItemName + '" type="button" class="mui-btn mui-btn-blue mui-btn-link " style="top: 2px;">返回</button><div class="mui-input-row mui-search" style="display: inline-block;position: absolute;right: 15px;left: 52px;"><input id="dialog-map-input-' + boItemName + '" type="search" autocomplete="off" class="mui-input-clear" placeholder="请输入关键字搜索" style="border:1px solid #ebebeb;height: 34px;margin-bottom: 15px;font-size: 13px;"/></div></div>';
							html += '	<div style="height:calc(100% - 41px);display: flex;flex-direction: column;">';
							html += '   	<div id="dialog-map-' + boItemName + '" style="min-height:50%;width: 100%;flex-grow: 1;"></div>';
							html += '   	<div id="dialog-map-place-' + boItemName + '" style="max-height:50%;width: 100%;overflow-y:auto;"></div>';
							html += '	</div>';
							html += '</div>';
							$(document.body).append(html);
							mui('.mui-input-row input').input();
							$('#dialog-map-input-' + boItemName).siblings('.mui-placeholder').css('font-size', '13px');
						}
						var dialogMap = new AMap.Map("dialog-map-" + boItemName, {
							resizeEnable: true,
							zoom: 10,
							viewMode: '3D',
							pitch: 40
						});
						var markers = [];//搜索产生标记的数组
						var clickedMarkers = [];//任意点击标记的数组
						var infoWindow = new AMap.InfoWindow({offset: new AMap.Pixel(0, -30)});
						var scale = new AMap.Scale();
						var toolBar = new AMap.ToolBar({
							position: {
								top: '5px',
								right: '5px'
							}
						});
						dialogMap.addControl(scale);
						dialogMap.addControl(toolBar);
						//构造地点查询类
						var placeSearch = new AMap.PlaceSearch({
							city: '',
							map: dialogMap, // 展现结果的地图实例
							panel: "dialog-map-place-" + boItemName, // 结果列表将在此容器中进行展示。
							autoFitView: true, // 是否自动调整地图视野使绘制的 Marker点都处于视口的可见范围
							pageSize: 10, // 单页显示结果条数
							children: 0, //不展示子节点数据
							pageIndex: 1, //页码
							// citylimit: true,
							// showCover: true
						});
						//打开panel自动搜索一次
						placeSearch.searchNearBy('', autoLocationLanlat, parseInt(config.range), function (status, result) {
							searchCallback(result)
						});
						//绑定input的搜索事件
						$('#dialog-map-input-' + boItemName).on('input', function (e) {
							var keycode = e.keyCode;
							// if (keycode == '13') {
							var searchContent = $(this).val();
							e.preventDefault();
							//请求搜索接口
							if (searchContent == '') {
							} else {
								//搜索
								placeSearch.searchNearBy(searchContent, autoLocationLanlat, parseInt(config.range), function (status, result) {
									searchCallback(result)
								});
								//关闭手机端的搜索框
								// $('#dialog-map-input-' + boItemName).blur();
							}
							// }
						});

						//搜索回调
						function searchCallback(result) {
							dialogMap.remove(clickedMarkers);
							//清除placeSearch自带的marker
							dialogMap.remove(dialogMap.getAllOverlays('marker'));
							markers = [];
							clickedMarkers = [];
							infoWindow.close();
							//重新搜索后重置地址和经纬度
							dataAddress = '';
							dataLanlat = [];
							var poiList = result.poiList;
							if (poiList) {
								var pois = poiList.pois;
								if (pois) {
									for (var i = 0; i < pois.length; i++) {//高德返回的结果，最多10个（可以分页继续获取，但是没必要）
										var poi = pois[i];
										//绘制marker
										var marker = new AMap.Marker({
											map: dialogMap,
											position: poi.location
										});
										marker.content = createMarkerContent(poi, poi.id);
										marker.poiId = poi.id;
										marker.address = poi.cityname + poi.adname + poi.address;
										marker.adcode = poi.adcode;
										marker.name = poi.name;
										//放入数组，以便清除时使用
										markers.push(marker);
										marker.on('click', function (e) {
											var curItem = markers.filter(function (item) {
												if (item.poiId == e.target.poiId) {
													return item;
												}
											})[0];
											dialogMap.setCenter(curItem.getPosition());
											infoWindow.setContent(e.target.content);
											infoWindow.open(dialogMap, e.target.getPosition());
											dataAddress = curItem.address + curItem.name;
											dataLanlat = [e.target.getPosition().lng, e.target.getPosition().lat];
											//绑定确定按钮的事件
											$('#markerConfirmBth').off('click').on('click', markerConfirm);
										});
									}
								}
							}
							//列表点击事件（记录地址和经纬度）
							$('#dialog-map-place-' + boItemName).off('click').on('click', function (e, params) {
								var dataIdx = $(e.target).closest('.poibox').attr('data-idx');
								markers[dataIdx].emit('click', {target: markers[dataIdx]});
							});
							// if (poiList && poiList.count == 1) {//如果只有一个结果，则自动选中
							// 	$('#dialog-map-place-' + boItemName + ' li.poibox').click();
							// }
							if (!poiList || poiList.count <= 0) {//搜索结果为0
								$('.amap_lib_placeSearch').addClass("amap_lib_placeSearch-empty");
								$('.amap_lib_placeSearch').text("周边范围内无搜索结果");
								dialogMap.setCenter(autoLocationLanlat);
								dialogMap.setZoom(17);
							} else {
								$('.amap_lib_placeSearch').removeClass("amap_lib_placeSearch-empty");
							}
						}

						function createMarkerContent(poi) {  //信息窗体内容
							var s = [];
							s.push("<div style=\"text-align: center;font-weight: bold;font-size: 13px;\">" + poi.name + "</div>");
							// s.push("地址：" + district + poi.address);
							s.push("<span style='font-size:12px;display: inline-block;max-width:250px;'>地址：" + poi.address + "</span>");
							s.push("<div style=\"text-align: center;\"><button style='margin-top: 4px;' id='markerConfirmBth' type=\"button\" class=\"awsui-btn awsui-btn-warm\">确认</button></div>");
							return s.join("");
						}

						var dataAddress = '';
						var dataLanlat = [];
						//marker的确认按钮点击事件
						var markerConfirm = function () {
							if (dataAddress == '') {
								$.simpleAlert('请选择地址')
							} else {
								$("#longitude-" + boItemName).text(经度 + ': ' + dataLanlat[0]);
								$("#latitude-" + boItemName).text(纬度 + ': ' + dataLanlat[1]);
								parseLnglat(dataLanlat, dataAddress);
								cancelMap();
							}
						};
						var geocoder = new AMap.Geocoder({
							// city: "010", //城市设为北京，默认：“全国”
							radius: parseInt(config.range),
							extensions: 'all'
						});
						dialogMap.on('click', function (e) {
							//如果在范围内则随意点击
							var distance = AMap.GeometryUtil.distance(autoLocationLanlat, e.lnglat);
							if (distance > parseInt(config.range)) {
								return false;
							}
							geocoder.getAddress(e.lnglat, function (status, result) {
								if (status === 'complete' && result.regeocode) {
									var address = result.regeocode.formattedAddress;
									//绘制marker
									var marker = new AMap.Marker({
										map: dialogMap,
										position: e.lnglat
									});
									//放入数组，以便清除时使用
									dialogMap.remove(clickedMarkers);
									clickedMarkers = [];
									clickedMarkers.push(marker);
									dialogMap.setCenter(marker.getPosition());
									infoWindow.setContent(createMarkerContent({name: '', address: address}));
									infoWindow.open(dialogMap, e.lnglat);
									dataAddress = address;
									dataLanlat = [marker.getPosition().lng, marker.getPosition().lat];
									//绑定确定按钮的事件
									$('#markerConfirmBth').off('click').on('click', markerConfirm);
								} else {
									console.error('根据经纬度查询地址失败');
								}
							});
						});
						//绑定取消按钮的事件
						$('#dialog-map-cancel-' + boItemName).on('tap', function () {
							//加个setTimeout解决关闭后会继续触发底层的tap事件，导致input获取焦点
							setTimeout(cancelMap, 100);
						});

						//点击取消按钮
						function cancelMap() {
							$('#dialog-' + boItemName).remove();
							try {
								dialogMap && dialogMap.destroy();
							} catch (e) {
							}
						}
					});
				}
			}
		}

		/**
		 * 获取经纬度
		 */
		function getLanlat() {
			var watchGeoID = null;
			var isMobile = $("#isMobile").val() == "true";
			if (isMobile) {
				//清空当前值
				$("#" + boItemName).val('');
				$("#longitude-" + boItemName).text(正在获取定位信息);
				$("#latitude-" + boItemName).text('');
				$("#address-" + boItemName).text('正在获取位置信息...');
				if (locationType == 'WXLocation') {
					wx.ready(function () {
						// config信息验证后会执行ready方法，所有接口调用都必须在config接口获得结果之后，config是一个客户端的异步操作，所以如果需要在页面加载时就调用相关接口，则须把相关接口放在ready函数中调用来确保正确执行。对于用户触发时才调用的接口，则可以直接调用，不需要放在ready函数中。
						wx.getLocation({
							type: 'gcj02', // 默认为wgs84的gps坐标，如果要返回直接给openLocation用的火星坐标，可传入'gcj02'
							success: function (res) {
								// $("#" + boItemName).attr("placeholder", '');
								var latitude = res.latitude; // 纬度，浮点数，范围为90 ~ -90
								var longitude = res.longitude; // 经度，浮点数，范围为180 ~ -180。
								// $("#" + boItemName).val(经度 + ': ' + longitude + ';' + 纬度 + ': ' + latitude);
								if (longitude) {
									$("#longitude-" + boItemName).text(经度 + ': ' + longitude);
									$("#latitude-" + boItemName).text(纬度 + ': ' + latitude);
									//解析经纬度为地址
									parseLnglat([longitude, latitude]);
									if (window.onLocationEvent) {
										window.onLocationEvent(boItemName, longitude, latitude);
									}
								} else {
									$.simpleAlert('未获取到位置信息，请检查定位功能是否开启以及应用是否授权定位权限。', 'warning');
									$("#longitude-" + boItemName).text('获取定位信息失败');
									$("#address-" + boItemName).text('获取位置信息失败');
								}
							}
						});
					});
				} else if (locationType == 'DDLocation') {
					ddDoConfig('MobileLocation', function () {
						dd.device.geolocation.get({
							targetAccuracy: 200,
							coordinate: 1,
							withReGeocode: false,
							useCache: true, //默认是true，如果需要频繁获取地理位置，请设置false
							onSuccess: function (res) {
								var latitude = res.latitude; // 纬度，浮点数，范围为90 ~ -90
								var longitude = res.longitude; // 经度，浮点数，范围为180 ~ -180。
								// $("#" + boItemName).val(经度 + ': ' + longitude + ';' + 纬度 + ': ' + latitude);
								if (longitude) {
									$("#longitude-" + boItemName).text(经度 + ': ' + longitude);
									$("#latitude-" + boItemName).text(纬度 + ': ' + latitude);
									//解析经纬度为地址
									parseLnglat([longitude, latitude], res.address);
									if (window.onLocationEvent) {
										window.onLocationEvent(boItemName, longitude, latitude, res.address);
									}
								} else {
									$.simpleAlert('未获取到位置信息，请检查定位功能是否开启以及应用是否授权定位权限。', 'warning');
									$("#longitude-" + boItemName).text('获取定位信息失败');
									$("#address-" + boItemName).text('获取位置信息失败');
								}
							},
							onFail: function (err) {
								// alert('定位 err: ' + JSON.stringify(err));
								$.simpleAlert('未获取到位置信息，请检查定位功能是否开启以及应用是否授权定位权限。', 'warning');
								$("#longitude-" + boItemName).text('获取定位信息失败');
								$("#address-" + boItemName).text('获取位置信息失败');
							}
						});
					}); // 钉钉鉴权
				} else if (locationType == 'FeishuLocation') {
					try {
						window.h5sdk.device.geolocation.get({
							useCache: true,
							onSuccess: function (locationData) {
								console.log(locationData);
								alert(JSON.stringify(locationData))
								var latitude = locationData.latitude; // 纬度，浮点数，范围为90 ~ -90
								var longitude = locationData.longitude; // 经度，浮点数，范围为180 ~ -180。
								// $("#" + boItemName).val(经度 + ': ' + longitude + ';' + 纬度 + ': ' + latitude);
								if (longitude) {
									$("#longitude-" + boItemName).text(经度 + ': ' + longitude);
									$("#latitude-" + boItemName).text(纬度 + ': ' + latitude);
									//解析经纬度为地址
									parseLnglat([longitude, latitude], locationData.address);
									if (window.onLocationEvent) {
										window.onLocationEvent(boItemName, longitude, latitude, locationData.address);
									}
								} else {
									$.simpleAlert('未获取到位置信息，请检查定位功能是否开启以及应用是否授权定位权限。', 'warning');
									$("#longitude-" + boItemName).text('获取定位信息失败');
									$("#address-" + boItemName).text('获取位置信息失败');
								}
							},
							onFail: function (errorMsg) {
								$("#longitude-" + boItemName).text(errorMsg && errorMsg.message);
								$("#address-" + boItemName).text(errorMsg && errorMsg.message);
								// console.log(errorMsg && errorMsg.message || "error");
							}
						});
					} catch (e) {
					}
				} else if (locationType == 'WeLinkLocation') {
					weLinkDoConfig('MobileLocation', function () {
						HWH5.getLocation({type: 1}).then(function (data) {
							var latitude = data.latitude; // 纬度，浮点数，范围为90 ~ -90
							var longitude = data.longitude; // 经度，浮点数，范围为180 ~ -180。
							console.log(latitude + "ff" + longitude)
							if (longitude) {
								$("#longitude-" + boItemName).text(经度 + ': ' + longitude);
								$("#latitude-" + boItemName).text(纬度 + ': ' + latitude);
								//解析经纬度为地址
								parseLnglat([longitude, latitude], data.address);
								if (window.onLocationEvent) {
									window.onLocationEvent(boItemName, longitude, latitude, data.address);
								}
							} else {
								$.simpleAlert('未获取到位置信息，请检查定位功能是否开启以及应用是否授权定位权限。', 'warning');
								$("#longitude-" + boItemName).text('获取定位信息失败');
								$("#address-" + boItemName).text('获取位置信息失败');
							}
						});/*.catch(function (error) { // 会导致压缩失败，暂时注释
							$.simpleAlert('未获取到位置信息，请检查定位功能是否开启以及应用是否授权定位权限。', 'warning');
							$("#longitude-" + boItemName).text('获取定位信息失败');
							$("#address-" + boItemName).text('获取位置信息失败');
						});*/
					});
				} else if(locationType == 'isUseBrowserLocation'){
                    AMap.plugin('AMap.Geolocation', function() {
                        var geolocation = new AMap.Geolocation({
                            enableHighAccuracy: true,//是否使用高精度定位，默认:true
                            timeout: 10000,          //超过10秒后停止定位，默认：5s
                            position:'RB',    //定位按钮的停靠位置
                            offset: [10, 20], //定位按钮与设置的停靠位置的偏移量，默认：[10, 20]
                            zoomToAccuracy: true,   //定位成功后是否自动调整地图视野到定位点

                        });
                        map.addControl(geolocation);
                        geolocation.getCurrentPosition(function(status,result){
                            if(status=='complete'){
                                onPositionSuccess(result)
                            }else{
                                onPositionError(result)
                            }
                        });
                    });
                    function onPositionSuccess(data) {
                        var latitude = data.position.getLat();
                        var longitude = data.position.getLng();
                        if (longitude) {
                            $("#longitude-" + boItemName).text(经度 + ': ' + longitude);
                            $("#latitude-" + boItemName).text(纬度 + ': ' + latitude);
                            //解析经纬度为地址
                            parseLnglat([longitude, latitude]);
                            if (window.onLocationEvent) {
                                window.onLocationEvent(boItemName, longitude, latitude);
                            }
                        } else {
                            $.simpleAlert('未获取到位置信息，请检查定位功能是否开启以及应用是否授权定位权限。', 'warning');
                            $("#longitude-" + boItemName).text('获取定位信息失败');
                            $("#address-" + boItemName).text('获取位置信息失败');
                        }
                    }
                    function onPositionError(data) {
                        $.simpleAlert('未获取到位置信息，请检查定位功能是否开启以及应用是否授权定位权限。', 'warning');
                        $("#longitude-" + boItemName).text('获取定位信息失败');
                        $("#address-" + boItemName).text('获取位置信息失败');
                    }
                } else {
					if ($.browser.isIPhone) {
						try {
							document.addEventListener("deviceready", onDeviceReady, false);

							function onDeviceReady() {
								getCurrentPosition();
								//startGeolocationg()
							}

							function getCurrentPosition() {
								navigator.geolocation.getCurrentPosition(onPositionSuccess, onPositionError);
							}

							function onPositionSuccess(position) {
								// $("#" + boItemName).attr("placeholder", '');
								var latitude = position.coords.latitude;
								var longitude = position.coords.longitude;
								// $("#" + boItemName).val(经度 + ': ' + longitude + ';' + 纬度 + ': ' + latitude);
								if (longitude) {
									$("#longitude-" + boItemName).text(经度 + ': ' + longitude);
									$("#latitude-" + boItemName).text(纬度 + ': ' + latitude);
									//解析经纬度为地址
									parseLnglat([longitude, latitude], position.coords.address);
									if (window.onLocationEvent) {
										window.onLocationEvent(boItemName, longitude, latitude, position.coords.address);
									}
								} else {
									$.simpleAlert('未获取到位置信息，请检查定位功能是否开启以及应用是否授权定位权限。', 'warning');
									$("#longitude-" + boItemName).text('获取定位信息失败');
									$("#address-" + boItemName).text('获取位置信息失败');
								}
							}

							function onPositionError(error) {
								// $("#longitude-" + boItemName).attr("placeholder", 获取定位信息失败);
								$.simpleAlert('未获取到位置信息，请检查定位功能是否开启以及应用是否授权定位权限。', 'warning');
								$("#longitude-" + boItemName).text('获取定位信息失败');
								$("#address-" + boItemName).text('获取位置信息失败');
							}
						} catch (e) {
						}
					} else if ($.browser.isAndroid) {
						try {
							document.addEventListener("deviceready", onDeviceReadyAndroid, false);

							function onDeviceReadyAndroid() {
								getCurrentPositionAndroid();
							}

							function getCurrentPositionAndroid() {
								GaoDeLocation.getCurrentPosition(onPositionSuccessAndroid, onPositionErrorAndroid);
							}

							function onPositionSuccessAndroid(position) {
								// $("#" + boItemName).attr("placeholder", '');
								var latitude = position.latitude;
								var longitude = position.longitude;
								console.log(JSON.stringify(position))
								// $("#" + boItemName).val(经度 + ': ' + longitude + ';' + 纬度 + ': ' + latitude);
								if (longitude) {
									$("#longitude-" + boItemName).text(经度 + ': ' + longitude);
									$("#latitude-" + boItemName).text(纬度 + ': ' + latitude);
									//解析经纬度为地址
									parseLnglat([longitude, latitude], position.address);
									if (window.onLocationEvent) {
										window.onLocationEvent(boItemName, longitude, latitude, position.address);
									}
								} else {
									$.simpleAlert('未获取到位置信息，请检查定位功能是否开启以及应用是否授权定位权限。', 'warning');
									$("#longitude-" + boItemName).text('获取定位信息失败');
									$("#address-" + boItemName).text('获取位置信息失败');
								}
							}

							function onPositionErrorAndroid(error) {
								// $("#longitude-" + boItemName).attr("placeholder", 获取定位信息失败);
								$.simpleAlert('未获取到位置信息，请检查定位功能是否开启以及应用是否授权定位权限。', 'warning');
								$("#longitude-" + boItemName).text('获取定位信息失败');
								$("#address-" + boItemName).text('获取位置信息失败');
							}
						} catch (e) {
						}
					}
				}
			}
		}
	},
	initUIComponentAddressSelectorMobile: function (boItemName, config, ja, aMapKey) {//选择地址 移动
		//修改最后一项的样式（去除圆角）
		var style = document.createElement('style');
		style.innerHTML += "#addressSelectorActionSheet.mui-popover .mui-table-view .mui-table-view-cell:last-child, .mui-popover .mui-table-view .mui-table-view-cell:last-child>a:not(.mui-btn){border-bottom-right-radius: 0;border-bottom-left-radius: 0;}";
		style.innerHTML += "#addressSelectorActionSheetContent > li.data-li > a{color:#666 !important;}";
		style.innerHTML += ".data-li{text-align:left;}";
		style.innerHTML += ".amap_lib_placeSearch_page{display:none;}";//不翻页
		document.head.appendChild(style);
		//绑定right按钮的事件
		$('#' + boItemName + '_addressSelector').closest('div').off('tap').on('tap', function (e) {
			openActionSheet(boItemName, config, ja);
			e.stopPropagation();
		});
		if (config.type === '1') {
		} else if (config.type === '2') {
			if (config.provinceBackField) {
				uiVisible(config.provinceBackField, false);
			}
		} else if (config.type === '3') {
			if (config.provinceBackField) {
				uiVisible(config.provinceBackField, false);
			}
			if (config.cityBackField) {
				uiVisible(config.cityBackField, false);
			}
		}
		if (config.detailAddress === '1') {
			//隐藏回填字段
			uiVisible(config.detailAddressBackField, false);
			//初始化值
			$('#' + boItemName + '_addressSelectorDetail').val($('#' + config.detailAddressBackField).val());
			$('#' + boItemName + '_addressSelectorDetail').off('input').on('input', function () {
				var detailAddress = $('#' + boItemName + '_addressSelectorDetail').val();
				$('#' + config.detailAddressBackField).val(detailAddress);
				if (detailAddress == '') {
					//清空经纬度
					$('#' + config.longLatBackField).val('');
				}
			});
			//clear图标的位置调整
			if (config.map === '1') {
				$('#' + boItemName + '_addressSelectorDetail').off('focus').on('focus', function () {
					$(this).siblings('.mui-icon-clear').css('right', '10px');
					mui('#' + boItemName + '_addressSelectorDetail + .mui-icon-clear')[0].addEventListener('tap', function () {
						//清空经纬度
						$('#' + config.longLatBackField).val('');
						//清空回填字段
						$('#' + config.detailAddressBackField).val('');
					});
				});
			} else {
				$('#' + boItemName + '_addressSelectorDetail').off('focus').on('focus', function () {
					$(this).siblings('.mui-icon-clear').css('right', '-6px');
					mui('#' + boItemName + '_addressSelectorDetail + .mui-icon-clear')[0].addEventListener('tap', function () {
						//清空经纬度
						$('#' + config.longLatBackField).val('');
						//清空回填字段
						$('#' + config.detailAddressBackField).val('');
					});
				});
			}
		}
		if (config.map === '1') {
			//隐藏回填字段
			uiVisible(config.longLatBackField, false);
			//加载高德后的回调
			window.aMapLoaded = UIInit.aMapLoaded;
			var times = 0;
			var mapInterval = setInterval(function () {
				times++;
				if (times > 20) {
					clearInterval(mapInterval);
				}
				if (UIInit.mobileLocationInitStatus === 'inited') {//高德资源加载后初始化资源
					clearInterval(mapInterval);
					aMapLoadedCommon();
				}
			}, 500);//500毫秒检测一下状态，检测20次失败后退出（地图加载失败）
			//高德加载后的公共方法（多个组件时，js只加载一次，方法调用多次）
			function aMapLoadedCommon() {
			}

			//加载高德js
			if (UIInit.mobileLocationInitStatus === 'init') {
				UIInit.mobileLocationInitStatus = 'initing';
				var aMapScript = document.createElement('script');
				aMapScript.charset = 'utf-8';
				aMapScript.src = 'https://webapi.amap.com/maps?v=2.0&key=' + aMapKey + '&callback=aMapLoaded&plugin=AMap.AutoComplete,AMap.PlaceSearch,AMap.Scale,AMap.ToolBar,AMap.Geocoder';
				document.head.appendChild(aMapScript);
			}
			//地图选点
			$('#' + boItemName + '_addressSelectorLocation').parent().css('position', 'relative');
			$('#' + boItemName + '_addressSelectorLocation').off('tap').click('tap', function (e) {
				//用uiEditable禁用过
				if ($('#' + boItemName).prop('disabled')) {
					return false;
				}
				e.stopPropagation();
				if (UIInit.mobileLocationInitStatus !== 'inited') {
					$.simpleAlert('正在加载地图资源，请稍后重试...');
					return;
				}
				if ($('#addressSelector-dialog-map-' + boItemName).length <= 0) {
					var html = '';
					html += '<div id="addressSelector-dialog-' + boItemName + '" style="position:fixed;top:0;bottom:0;left:0;right:0;z-index:100;background-color:#ffffff;">';
					html += '	<div style="margin: 5px 0 8px 0;"><form action=""><button id="addressSelector-dialog-map-cancel-' + boItemName + '" type="button" class="mui-btn mui-btn-blue mui-btn-link " style="top: 2px;">返回</button><div class="mui-input-row mui-search" style="display: inline-block;position: absolute;right: 15px;left: 52px;"><input type="search" id="addressSelector-dialog-map-input-' + boItemName + '" autocomplete="off" class="mui-input-clear" placeholder="请输入关键字搜索" style="border:1px solid #ebebeb;height: 34px;margin-bottom: 15px;font-size: 13px;"></div></form></div>';
					html += '	<div style="height:calc(100% - 41px);display: flex;flex-direction: column;">';
					html += '   	<div id="addressSelector-dialog-map-' + boItemName + '" style="min-height:50%;width: 100%;flex-grow: 1;"></div>';
					html += '   	<div id="addressSelector-dialog-map-place-' + boItemName + '" style="max-height:50%;width: 100%;overflow-y:auto;"></div>';
					html += '	</div>';
					html += '</div>';
					$(document.body).append(html);
					mui('.mui-input-row input').input();
					$('#addressSelector-dialog-map-input-' + boItemName).siblings('.mui-placeholder').css('font-size', '13px');
				}
				var dialogMap = new AMap.Map("addressSelector-dialog-map-" + boItemName, {
					resizeEnable: true,
					zoom: 13,
					viewMode: '3D',
					pitch: 40
				});
				var scale = new AMap.Scale();
				var toolBar = new AMap.ToolBar({
					position: {
						top: '5px',
						right: '5px'
					}
				});
				dialogMap.addControl(scale);
				dialogMap.addControl(toolBar);
				//输入框的值改变时，清空搜索结果（该动作意味着要重新autocomplete）
				$('#addressSelector-dialog-map-input-' + boItemName).on('input', function (e) {
					$('#addressSelector-dialog-map-place-' + boItemName).empty();
				});
				$('#addressSelector-dialog-map-input-' + boItemName).on('click', function (e) {//否则切换光标会冒泡到地图导致autocomplete隐藏
					e.stopPropagation();
				});
				//如果回车则忽略autocomplete直接poi搜索
				var isCheckedAutoItem = false;
				$('#addressSelector-dialog-map-input-' + boItemName).on('keypress', function (e) {
					if (!isCheckedAutoItem) {//如果不是在选中autocomplete列表情况的下回车
						if (e.which === 13) {
							//阻止表单提交
							e.preventDefault();
							$('.amap-sug-result').hide();//隐藏autocomplete面板
							placeSearch.setCity('全国');
							searchPlace($(this).val());
							//隐藏键盘
							$(this).blur();
						}
					}
				});
				var geocoder = new AMap.Geocoder({
					// city: "010", //城市设为北京，默认：“全国”
					// radius: 1000 //范围，默认：500
					extensions: 'all'
				});
				dialogMap.on('click', function (e) {
					geocoder.getAddress(e.lnglat, function (status, result) {
						if (status === 'complete' && result.regeocode) {
							var address = result.regeocode.formattedAddress;
							//绘制marker
							var marker = new AMap.Marker({
								map: dialogMap,
								position: e.lnglat
							});
							// marker.content = createMarkerContent({name: '', address: address});
							//放入数组，以便清除时使用
							dialogMap.remove(clickedMarkers);
							clickedMarkers = [];
							clickedMarkers.push(marker);
							dialogMap.setCenter(marker.getPosition());
							infoWindow.setContent(createMarkerContent({name: '', address: address}));
							infoWindow.open(dialogMap, e.lnglat);
							dataAddress = address;
							longLat = marker.getPosition().lng + ',' + marker.getPosition().lat;
							//parse掉多余的省市县信息
							if (config.type === '1') {
								var province = result.regeocode.addressComponent.province;
								if (dataAddress.startWith(province)) {
									dataAddress = dataAddress.substring(province.length);
								}
							} else if (config.type === '2') {
								var province = result.regeocode.addressComponent.province;
								var city = result.regeocode.addressComponent.city;
								if (dataAddress.startWith(province)) {
									dataAddress = dataAddress.substring(province.length);
								}
								if (dataAddress.startWith(city)) {
									dataAddress = dataAddress.substring(city.length);
								}
							} else if (config.type === '3') {
								var province = result.regeocode.addressComponent.province;
								var city = result.regeocode.addressComponent.city;
								var district = result.regeocode.addressComponent.district;
								if (dataAddress.startWith(province)) {
									dataAddress = dataAddress.substring(province.length);
								}
								if (dataAddress.startWith(city)) {
									dataAddress = dataAddress.substring(city.length);
								}
								if (dataAddress.startWith(district)) {
									dataAddress = dataAddress.substring(district.length);
								}
							}
							adcode = result.regeocode.addressComponent.adcode;
							//绑定确定按钮的事件
							$('#markerConfirmBth').off('click').on('click', markerConfirm);
						} else {
							console.error('根据经纬度查询地址失败');
						}
					});
				});
				//中心城市
				var currentCity = $('#' + boItemName).val();
				if (currentCity.length > 4) {//如果是省市县模式则只匹配到市即可
					currentCity = currentCity.substr(0, 4);
				}
				if (currentCity) {
					if (currentCity.startWith('11') || currentCity.startWith('12') || currentCity.startWith('31') || currentCity.startWith('50')) {//直辖市
						currentCity = currentCity.substr(0, 2) + '0000';//如果是省市县模式则只匹配到市即可
					} else {
						if (currentCity.length >= 4) {//如果是省市县模式则只匹配到市即可
							currentCity = currentCity.substr(0, 4) + '00';
						} else {
							currentCity = currentCity + '0000';//仅有省
						}
					}
					if (currentCity.startsWith('81')) {//高德设置香港只能识别810000
						currentCity = '810000'
					}
					if (currentCity.startsWith('82')) {//高德设置澳门只能识别820000
						currentCity = '820000'
					}
					if (currentCity.startsWith('71')) {//高德设置台湾只能识别820000
						currentCity = '710000'
					}
					dialogMap.setCity(currentCity);
				}
				//是否值为空，且启用了默认位置（如果定位成功则设置中心点，否则不设置）
				if (config.defaultLocation === "1" && !currentCity) {
					if (locationType == 'WXLocation') {
						wx.ready(function () {
							// config信息验证后会执行ready方法，所有接口调用都必须在config接口获得结果之后，config是一个客户端的异步操作，所以如果需要在页面加载时就调用相关接口，则须把相关接口放在ready函数中调用来确保正确执行。对于用户触发时才调用的接口，则可以直接调用，不需要放在ready函数中。
							wx.getLocation({
								type: 'wgs84', // 默认为wgs84的gps坐标，如果要返回直接给openLocation用的火星坐标，可传入'gcj02'
								success: function (res) {
									var latitude = res.latitude; // 纬度，浮点数，范围为90 ~ -90
									var longitude = res.longitude; // 经度，浮点数，范围为180 ~ -180。
									if (longitude) {
										autoLocate(latitude, longitude, '我的位置');
									}
								}
							});
						});
					} else if (locationType == 'DDLocation') {
						ddDoConfig('MobileLocation', function () {
							dd.device.geolocation.get({
								targetAccuracy: 200,
								coordinate: 1,
								withReGeocode: false,
								useCache: true, //默认是true，如果需要频繁获取地理位置，请设置false
								onSuccess: function (res) {
									var latitude = res.latitude; // 纬度，浮点数，范围为90 ~ -90
									var longitude = res.longitude; // 经度，浮点数，范围为180 ~ -180。
									if (longitude) {
										autoLocate(latitude, longitude, '我的位置');
									}
								}
							});
						}); // 钉钉鉴权
					} else {
						if ($.browser.isIPhone) {
							try {
								document.addEventListener("deviceready", onDeviceReady, false);

								function onDeviceReady() {
									getCurrentPosition();
								}

								function getCurrentPosition() {
									navigator.geolocation.getCurrentPosition(onPositionSuccess, onPositionError);
								}

								function onPositionSuccess(position) {
									var latitude = position.coords.latitude;
									var longitude = position.coords.longitude;
									if (longitude) {
										autoLocate(latitude, longitude, '我的位置');
									}
								}

								function onPositionError(error) {
								}
							} catch (e) {
							}
						} else if ($.browser.isAndroid) {
							try {
								document.addEventListener("deviceready", onDeviceReadyAndroid, false);

								function onDeviceReadyAndroid() {
									getCurrentPositionAndroid();
								}

								function getCurrentPositionAndroid() {
									GaoDeLocation.getCurrentPosition(onPositionSuccessAndroid, onPositionErrorAndroid);
								}

								function onPositionSuccessAndroid(position) {
									var latitude = position.latitude;
									var longitude = position.longitude;
									if (longitude) {
										autoLocate(latitude, longitude, '我的位置');
									}
								}

								function onPositionErrorAndroid(error) {
								}
							} catch (e) {
							}
						}
					}
				}

				//自动定位后的动作
				function autoLocate(latitude, longitude, markerName) {
					//清除标记（多次选择会有历史标记，先清除掉）
					dialogMap.remove(dialogMap.getAllOverlays('marker'));
					//设置点标记
					dialogMap.setZoom(13);
					geocoder.getAddress([longitude, latitude], function (status, result) {
						if (status === 'complete' && result.regeocode) {
							var address = result.regeocode.formattedAddress;
							//绘制marker
							var marker = new AMap.Marker({
								map: dialogMap,
								position: [longitude, latitude]
							});
							//放入数组，以便清除时使用
							dialogMap.remove(clickedMarkers);
							clickedMarkers = [];
							clickedMarkers.push(marker);
							dialogMap.setCenter(marker.getPosition());
							infoWindow.setContent(createMarkerContent({name: markerName, address: address}));
							infoWindow.open(dialogMap, [longitude, latitude]);
							dataAddress = address;
							longLat = marker.getPosition().lng + ',' + marker.getPosition().lat;
							//parse掉多余的省市县信息
							if (config.type === '1') {
								var province = result.regeocode.addressComponent.province;
								if (dataAddress.startWith(province)) {
									dataAddress = dataAddress.substring(province.length);
								}
							} else if (config.type === '2') {
								var province = result.regeocode.addressComponent.province;
								var city = result.regeocode.addressComponent.city;
								if (dataAddress.startWith(province)) {
									dataAddress = dataAddress.substring(province.length);
								}
								if (dataAddress.startWith(city)) {
									dataAddress = dataAddress.substring(city.length);
								}
							} else if (config.type === '3') {
								var province = result.regeocode.addressComponent.province;
								var city = result.regeocode.addressComponent.city;
								var district = result.regeocode.addressComponent.district;
								if (dataAddress.startWith(province)) {
									dataAddress = dataAddress.substring(province.length);
								}
								if (dataAddress.startWith(city)) {
									dataAddress = dataAddress.substring(city.length);
								}
								if (dataAddress.startWith(district)) {
									dataAddress = dataAddress.substring(district.length);
								}
							}
							adcode = result.regeocode.addressComponent.adcode;
							//绑定确定按钮的事件
							$('#markerConfirmBth').off('click').on('click', markerConfirm);
						} else {
							console.error('根据经纬度查询地址失败')
						}
					});
				}

				var markers = [];//搜索产生标记的数组
				var clickedMarkers = [];//点击地图的位置产生的marker
				var infoWindow = new AMap.InfoWindow({offset: new AMap.Pixel(0, -30)});
				var autoOptions = {
					// 城市，默认全国
					city: "",
					// 使用联想输入的input的id
					input: "addressSelector-dialog-map-input-" + boItemName,
					noshowDistrict: false//禁止显示区域，此属性是翻高德源码找到的，文档没有，天坑！！！
				};
				var autoComplete = new AMap.AutoComplete(autoOptions);
				//构造地点查询类
				var placeSearch = new AMap.PlaceSearch({
					city: '',
					map: dialogMap, // 展现结果的地图实例
					panel: "addressSelector-dialog-map-place-" + boItemName, // 结果列表将在此容器中进行展示。
					autoFitView: true, // 是否自动调整地图视野使绘制的 Marker点都处于视口的可见范围
					pageSize: 10, // 单页显示结果条数
					children: 0, //不展示子节点数据
					pageIndex: 1, //页码
					citylimit: true,
				});
				//搜索的结果选择
				autoComplete.on('select', function (e) {
					//移除所有其他点标记
					dialogMap.remove(markers);
					markers = [];
					dialogMap.remove(clickedMarkers);
					clickedMarkers = [];
					placeSearch.setCity(e.poi.adcode);
					//选择autoComplete以后即确定了区域(例：北京市丰台区)
					var district = e.poi.district;
					adcode = e.poi.adcode;
					searchPlace(e.poi.name);
				});
				//搜索完成
				autoComplete.on('complete', function (e) {
					//禁用滚轮事件（否则会隐藏autocomplete）
					$('.amap-sug-result').bind('mousewheel', function (event, delta) {
						return false;
					});
					isCheckedAutoItem = false;
				});
				//鼠标上下切换
				autoComplete.on('choose', function (e) {
					isCheckedAutoItem = true;
				});

				function searchPlace(placeName) {
					dialogMap.remove(markers);
					markers = [];
					dialogMap.remove(clickedMarkers);
					clickedMarkers = [];
					placeSearch.search(placeName, function (status, result) {
						// if (status === 'complete' && result.info === 'OK') {//搜"是北山"的result.info是TIP_KEYWORDS
						if (status === 'complete') {
							dialogMap.remove(dialogMap.getAllOverlays('marker'));//清除placeSearch自带的marker
							infoWindow.close();
							dataAddress = '';
							var poiList = result.poiList;
							if (poiList) {
								var pois = poiList.pois;
								if (pois) {
									for (var i = 0; i < pois.length; i++) {//高德返回的结果，最多10个（可以分页继续获取，但是没必要）
										var poi = pois[i];
										//绘制marker
										var marker = new AMap.Marker({
											map: dialogMap,
											position: poi.location
										});
										marker.content = createMarkerContent(poi, poi.id);
										marker.poiId = poi.id;
										marker.address = poi.address;
										marker.adcode = poi.adcode;
										marker.name = poi.name;
										//放入数组，以便清除时使用
										markers.push(marker);
										marker.on('click', function (e) {
											var curItem = markers.filter(function (item) {
												if (item.poiId == e.target.poiId) {
													return item;
												}
											})[0];
											dialogMap.setCenter(curItem.getPosition());
											infoWindow.setContent(e.target.content);
											infoWindow.open(dialogMap, e.target.getPosition());
											adcode = curItem.adcode;
											dataAddress = curItem.address + curItem.name;
											longLat = e.target.getPosition().lng + ',' + e.target.getPosition().lat;
											//绑定确定按钮的事件
											$('#markerConfirmBth').off('click').on('click', markerConfirm);
										});
									}
									//使地图自适应显示到合适的范围
									// 第一个参数为空，表明用图上所有覆盖物 setFitview
									// 第二个参数为false, 非立即执行
									// 第三个参数设置上左下右的空白
									// dialogMap.setFitView(null, false, [150, 60, 100, 60]);
									//覆盖全部标记
									// dialogMap.setFitView();
								}
							}
							//列表点击事件（记录地址和经纬度）
							$('#addressSelector-dialog-map-place-' + boItemName).off('click').on('click', function (e, params) {
								var dataIdx = $(e.target).closest('.poibox').attr('data-idx');
								markers[dataIdx].emit('click', {target: markers[dataIdx]});
							});
						}
					});
				}

				function createMarkerContent(poi) {  //信息窗体内容
					var s = [];
					s.push("<div style=\"text-align: center;font-weight: bold;font-size: 13px;\">" + poi.name + "</div>");
					// s.push("地址：" + district + poi.address);
					s.push("<span style='font-size:12px;display: inline-block;max-width:250px;'>地址：" + poi.address + "</span>");
					s.push("<div style=\"text-align: center;\"><button style='margin-top: 4px;' id='markerConfirmBth' type=\"button\" class=\"awsui-btn awsui-btn-warm\">确认</button></div>");
					return s.join("");
				}

				//如果有经纬度，则默认定位
				var defaultLongLat = $('#' + config.longLatBackField).val();
				if (defaultLongLat) {
					var defaultLongLatArr = defaultLongLat.split(',');
					autoLocate(defaultLongLatArr[1], defaultLongLatArr[0], '上次位置');
				}
				var dataAddress = '';
				var adcode = '';
				var longLat = '';
				//marker的确认按钮点击事件
				var markerConfirm = function () {
					if (dataAddress == '') {
						$.simpleAlert('请选择地址')
					} else {
						$('#' + boItemName + '_addressSelectorDetail').val(dataAddress);
						$('#' + config.detailAddressBackField).val(dataAddress);
						$('#' + config.longLatBackField).val(longLat);
						//如果adcode是6位数，且以00结尾，则把00替换成01，以匹配高德的adcode和平台的adcode关于"市辖区"的处理。bug#61283
						if (adcode.length === 6 && adcode.endsWith('00')) {
							adcode = adcode.substr(0, 4) + '01';
						}
						var addressByAdCode = getAddressByAdCode(adcode);
						//回填attr的其他值
						if (config.type === '1') {
							var $boItemName = $('#' + boItemName);
							$boItemName.attr('provinceValue', adcode.substr(0, 2));
							var provinceAddressByAdCode = getSingleAddressByAdCode(adcode.substr(0, 2));
							$boItemName.attr('provinceSingleText', provinceAddressByAdCode);
							$boItemName.attr('provinceText', getAddressByAdCode(adcode.substr(0, 2)));
							//回填值
							$('#' + boItemName).val(adcode.substr(0, 2));
							//回填中文
							$('#' + boItemName + '_addressSelector').val(provinceAddressByAdCode);
							//触发blur事件(列表组件可能会在此事件内取值)
							$('#' + boItemName).trigger('blur');
						} else if (config.type === '2') {
							var $boItemName = $('#' + boItemName);
							$boItemName.attr('provinceValue', adcode.substr(0, 2));
							$boItemName.attr('cityValue', adcode.substr(0, 4));
							var provinceAddressByAdCode = getSingleAddressByAdCode(adcode.substr(0, 2));
							$boItemName.attr('provinceSingleText', provinceAddressByAdCode);
							var cityAddressByAdCode = getSingleAddressByAdCode(adcode.substr(0, 4));
							$boItemName.attr('citySingleText', cityAddressByAdCode);
							$boItemName.attr('provinceText', getAddressByAdCode(adcode.substr(0, 2)));
							$boItemName.attr('cityText', getAddressByAdCode(adcode.substr(0, 4)));
							//回填值
							$('#' + boItemName).val(adcode.substr(0, 4));
							//回填中文
							$('#' + boItemName + '_addressSelector').val(provinceAddressByAdCode + "/" + cityAddressByAdCode);
							//省回填字段
							if (config.provinceBackField) {
								$('#' + boItemName + '_addressSelectorProvince').val(adcode.substr(0, 2));
								$('#' + config.provinceBackField).val(adcode.substr(0, 2));
							}
							//触发blur事件(列表组件可能会在此事件内取值)
							$('#' + boItemName).trigger('blur');
						} else if (config.type === '3') {
							var $boItemName = $('#' + boItemName);
							$boItemName.attr('provinceValue', adcode.substr(0, 2));
							$boItemName.attr('cityValue', adcode.substr(0, 4));
							$boItemName.attr('countyValue', adcode);
							var provinceAddressByAdCode = getSingleAddressByAdCode(adcode.substr(0, 2));
							$boItemName.attr('provinceSingleText', provinceAddressByAdCode);
							var cityAddressByAdCode = getSingleAddressByAdCode(adcode.substr(0, 4));
							$boItemName.attr('citySingleText', cityAddressByAdCode);
							$boItemName.attr('countySingleText', getSingleAddressByAdCode(adcode));
							$boItemName.attr('provinceText', getAddressByAdCode(adcode.substr(0, 2)));
							$boItemName.attr('cityText', getAddressByAdCode(adcode.substr(0, 4)));
							$boItemName.attr('countyText', addressByAdCode);
							//回填值
							$('#' + boItemName).val(adcode);
							//回填中文
							$('#' + boItemName + '_addressSelector').val(provinceAddressByAdCode + "/" + cityAddressByAdCode + "/" + getSingleAddressByAdCode(adcode));
							//省回填字段
							if (config.provinceBackField) {
								$('#' + boItemName + '_addressSelectorProvince').val(adcode.substr(0, 2));
								$('#' + config.provinceBackField).val(adcode.substr(0, 2));
							}
							//市回填字段
							if (config.cityBackField) {
								$('#' + boItemName + '_addressSelectorCity').val(adcode.substr(0, 4));
								$('#' + config.cityBackField).val(adcode.substr(0, 4));
							}
							//触发blur事件(列表组件可能会在此事件内取值)
							$('#' + boItemName).trigger('blur');
						}
						cancelMap();
					}
				};
				//绑定取消按钮的事件
				$('#addressSelector-dialog-map-cancel-' + boItemName).off('tap').on('tap', function (e) {
					//加个setTimeout解决关闭后会继续触发底层的tap事件，导致input获取焦点
					setTimeout(function () {
						cancelMap();
					}, 100);
				});

				//点击取消按钮
				function cancelMap() {
					$('#addressSelector-dialog-' + boItemName).remove();
					try {
						dialogMap && dialogMap.destroy();
					} catch (e) {
					}
				}
			});
		}

		//根据区号获取地址，比如：110101 => 北京市市辖区东城区
		function getAddressByAdCode(adCode) {
			for (var i = 0; i < ja.length; i++) {
				var jo = ja[i];
				if (jo.ITEMNO === adCode) {
					return jo.CNNAME;
				}
			}
			return '';
		}

		//根据区号获取地址，比如：11 => 北京市
		function getSingleAddressByAdCode(adCode) {
			for (var i = 0; i < ja.length; i++) {
				var jo = ja[i];
				if (jo.ITEMNO === adCode) {
					if (adCode.length === 2) {
						return jo.EXTTEXT1;
					} else if (adCode.length === 4) {
						return jo.EXTTEXT2;
					} else if (adCode.length === 6) {
						return jo.EXTTEXT3;
					}
				}
			}
			return '';
		}

		//按拼音排序
		function compare(a, b) {
			if (a.EXTTEXT5 < b.EXTTEXT5) {
				return -1;
			}
			if (a.EXTTEXT5 > b.EXTTEXT5) {
				return 1;
			}
			return 0;
		}

		var scrollTop;

		//打开actionSheet
		function openActionSheet(boItemName, config, ja) {
			//用uiEditable禁用过
			if ($('#' + boItemName).prop('disabled')) {
				return false;
			}
			if (!ja || ja.length === 0) {
				$.simpleAlert('未查询到省市县基础数据，请确认当前应用可以正常访问基础字典的[省市县国标字典]数据', 'warning');
				return false;
			}
			var html = '';
			html += '<div id="addressSelectorActionSheet" class="mui-popover mui-popover-bottom mui-popover-action mui-picture" style="height: 50%;background:#ffffff;">';
			// html += '	<div id="addressSelectorSearchDiv" style="padding:2px 12px;border-bottom: 1px solid #eaeaea;background: #f7f7f7;border-radius: 4px;"><span class="mui-input-row"><input type="search" placeholder="" id="addressSelectorSearcher"><span class="mui-icon-span" style="background: #f7f7f7;"><span class="mui-icon mui-icon-search" style="position: relative;"></span></span></span></div>';
			html += '	<div id="addressSelectorSelected" class="mui-table-view-cell" style="height:43px;"><span style="color:red" id="selectedPlease">请选择</span></div>';
			// html += '	<div id="addressSelectorSelected" class="mui-table-view-cell" style="height:43px;display: inline-block;width: calc(100% - 42px);"><span style="color:red" id="selectedPlease">请选择</span></div><span id="addressSelectorSearchIcon" class="mui-icon mui-icon-search" style="position: relative;top: -14px;height: 43px;display: inline-block;width: 42px;padding-left: 10px;padding-top: 10px;"></span>';
			html += '	<div id="addressSelector-mui-scroll-wrapper" class="mui-scroll-wrapper" style="height: calc(100% - 86px);background: #f7f7f7;margin:0;border-radius:0;">';
			html += '		<div class="mui-scroll">';
			html += '			<ul id="addressSelectorActionSheetContent" class="mui-table-view" style="margin:0;background-color: #ffffff;">';
			html += '				<li id="addressSelectorNoCondItem" class="mui-table-view-cell" style="display: none;"><a href="#">没有符合条件的记录</a></li>';
			//按拼音排序后的数组
			var sortedJA = [];
			for (var i = 0; i < ja.length; i++) {
				var jo = ja[i];
				if (jo.PNO === "") {//省一级
					sortedJA[sortedJA.length] = jo;
				}
			}
			sortedJA.sort(compare);
			var lastLetter = '';
			for (var i = 0; i < sortedJA.length; i++) {
				var jo = sortedJA[i];
				var currentLetter = jo.EXTTEXT5.substr(0, 1).toUpperCase();
				var letter = ' ';
				if (lastLetter !== currentLetter) {
					letter = currentLetter;
				}
				lastLetter = currentLetter;
				//.data-li是方便选择而添加的无确切样式的选择器
				html += '			<li class="mui-table-view-cell data-li"' + ' type="province" value="' + jo.ITEMNO + '" text="' + jo.CNNAME + '"><span><span style="display: inline-block; width: 25px;">' + letter + '</span><span class="addr-title">' + jo.EXTTEXT1 + '</span></span></li>';
			}
			html += '			</ul>';
			html += '		</div>';
			html += '	</div>';
			<!-- 取消菜单 -->
			html += '	<ul class="mui-table-view" style="margin-left:0;margin-right:0;position: fixed;left:0;bottom:0;width:100%;margin-bottom: 0; margin-top: 0;z-index:100;">';
			html += '		<li class="mui-table-view-cell" style="display: flex;z-index:100;padding: 0;">';
			html += '			<span id="addressSelectorClear" style="display: inline-block;flex: 1;z-index:100;    padding: 11px 0 11px 12px;"><b>清空</b></span>';
			html += '			<div style="width: 2px; background-color: #ebebeb; margin-left: 50%; height: 43px; position: absolute; top: 0;"></div>';
			html += '			<span id="addressSelectorClose" style="display: inline-block;flex: 1;    padding: 11px 12px 11px 0;"><b>关闭</b></span>';
			html += '		</li>';
			html += '	</ul>';
			html += '</div>';
			//如果已经存在则删除
			var $addressSelectorActionSheet = $('#addressSelectorActionSheet');
			if ($addressSelectorActionSheet.length > 0) {
				$addressSelectorActionSheet.remove()
			}
			//追加到document
			$(document.body).append(html);
			//绑定search图标的点击事件
			$('#addressSelectorSearchIcon').off('tap').on('tap', function () {
				$('#addressSelectorSearchDiv').show();
			});
			//初始化值
			var $boItem = $('#' + boItemName);
			var value = $boItem.val();
			if (value) {
				var selectedHtml = '';
				if (config.type === "3") {//省市县
					if (value.length === 6) {//数据库中上一次存的值是 省市县（未切换过模式）
						$('#selectedPlease').hide();
						selectedHtml += '<span style="color:" id="selectedProvince" value="' + $boItem.attr('provinceValue') + '" text="' + $boItem.attr('provinceText') + '">' + $boItem.attr('provinceSingleText') + '</span>';
						selectedHtml += '<span> / </span>';
						selectedHtml += '<span style="color:" id="selectedCity" value="' + $boItem.attr('cityValue') + '" text="' + $boItem.attr('cityText') + '">' + $boItem.attr('citySingleText') + '</span>';
						selectedHtml += '<span> / </span>';
						selectedHtml += '<span style="color:#007aff" id="selectedCounty" value="' + $boItem.attr('countyValue') + '" text="' + $boItem.attr('countyText') + '">' + $boItem.attr('countySingleText') + '</span>';
						$(selectedHtml).insertBefore($('#selectedPlease'));
					} else if (value.length === 4) {//数据库中上一次存的值是 省市（切换过模式）
						$('#selectedPlease').show();
						selectedHtml += '<span style="color:" id="selectedProvince" value="' + $boItem.attr('provinceValue') + '" text="' + $boItem.attr('provinceText') + '">' + $boItem.attr('provinceSingleText') + '</span>';
						selectedHtml += '<span> / </span>';
						selectedHtml += '<span style="color:#007aff" id="selectedCity" value="' + $boItem.attr('cityValue') + '" text="' + $boItem.attr('cityText') + '">' + $boItem.attr('citySingleText') + '</span>';
						selectedHtml += '<span> / </span>';
						$(selectedHtml).insertBefore($('#selectedPlease'));
					} else if (value.length === 2) {//数据库中上一次存的值是 省（切换过模式）
						$('#selectedPlease').show();
						selectedHtml += '<span style="color:#007aff" id="selectedProvince" value="' + $boItem.attr('provinceValue') + '" text="' + $boItem.attr('provinceText') + '">' + $boItem.attr('provinceSingleText') + '</span>';
						selectedHtml += '<span> / </span>';
						$(selectedHtml).insertBefore($('#selectedPlease'));
					}
				} else if (config.type === "2") {//省市
					if (value.length === 6 || value.length === 4) {//数据库中上一次存的值是 省市县（切换过模式）或者 省市（未切换过模式），高位兼容低位，不需要特殊处理
						$('#selectedPlease').hide();
						selectedHtml += '<span style="color:" id="selectedProvince" value="' + $boItem.attr('provinceValue') + '" text="' + $boItem.attr('provinceText') + '">' + $boItem.attr('provinceSingleText') + '</span>';
						selectedHtml += '<span> / </span>';
						selectedHtml += '<span style="color:#007aff" id="selectedCity" value="' + $boItem.attr('cityValue') + '" text="' + $boItem.attr('cityText') + '">' + $boItem.attr('citySingleText') + '</span>';
						$(selectedHtml).insertBefore($('#selectedPlease'));
					} else if (value.length === 2) {//数据库中上一次存的值是 省（切换过模式）
						$('#selectedPlease').show();
						selectedHtml += '<span style="color:#007aff" id="selectedProvince" value="' + $boItem.attr('provinceValue') + '" text="' + $boItem.attr('provinceText') + '">' + $boItem.attr('provinceSingleText') + '</span>';
						selectedHtml += '<span> / </span>';
						$(selectedHtml).insertBefore($('#selectedPlease'));
					}
				} else if (config.type === "1") {//省
					// 数据库中的值不需要考虑，高位兼容低位，不需要特殊处理
					$('#selectedPlease').hide();
					selectedHtml += '<span style="color:#007aff" id="selectedProvince" value="' + $boItem.attr('provinceValue') + '" text="' + $boItem.attr('provinceText') + '">' + $boItem.attr('provinceSingleText') + '</span>';
					$(selectedHtml).insertBefore($('#selectedPlease'));
				}
				bindSelectedEvent();
			}
			//绑定item的click事件
			$("#addressSelectorActionSheet li.data-li").off("tap").on("tap", function () {
				checkItem($(this), boItemName, config, ja);
			});
			//显示actionSheet
			mui('#addressSelectorActionSheet').popover('show');
			//滚动
			var muiScroll = mui('#addressSelector-mui-scroll-wrapper').scroll();
			//actionSheet显示之后触发tap（否则获取不到positon.top）
			$('#addressSelectorClear').off("tap").on("tap", function (e) {
				e.stopPropagation();
				e.preventDefault();
				mui('#addressSelectorActionSheet').popover('hide');
				$('#' + boItemName + '_addressSelector').val('');
				var $boItemName = $('#' + boItemName);
				$boItemName.val('');
				$boItemName.attr('provinceValue', '');
				$boItemName.attr('cityValue', '');
				$boItemName.attr('countyValue', '');
				$boItemName.attr('provinceSingleText', '');
				$boItemName.attr('citySingleText', '');
				$boItemName.attr('countySingleText', '');
				$boItemName.attr('provinceText', '');
				$boItemName.attr('cityText', '');
				$boItemName.attr('countyText', '');
				//清空经纬度
				$('#' + config.longLatBackField).val('');
			});
			$('#addressSelectorClose').off("tap").on("tap", function (e) {
				mui('#addressSelectorActionSheet').popover('hide');
			});
			//如果数据库有值
			if (value) {
				// 考虑切换模式后的兼容
				if (config.type === "3") {
					if (value.length === 6) {//省市县
						$('#selectedCounty').trigger('tap');
					} else if (value.length === 4 || value.length === 2) {//省市 或者 省
						$('#selectedPlease').trigger('tap');
					}
				} else if (config.type === "2") {
					if (value.length === 6 || value.length === 4) {//省市县 或者 省市
						$('#selectedCity').trigger('tap');
					} else if (value.length === 2) {//省
						$('#selectedPlease').trigger('tap');
					}
				} else if (config.type === "1") {
					$('#selectedProvince').trigger('tap');
				}
			}
			//记录打开时的位置
			scrollTop = getBodyScrollTop();
		}

		//click事件 $selected:点击的已经选中的dom
		function checkItem($this, boItemName, config, ja, $selected) {
			//config.type 1:省 2:省/市 3:省/市/县
			var itemNO = $this.attr('value');
			var type = $this.attr('type');
			var text = $this.attr('text');
			var singleText = $this.children('span').children('span.addr-title').text();
			//是否继续展示下级（与立即回填相对）
			var showNextLevel = false;
			if (config.type === '1') {//省
				if (type === 'country') {
					showNextLevel = true;
				}
			} else if (config.type === '2') {//省/市
				if (type === 'country' || type === 'province') {
					showNextLevel = true;
				}
			} else if (config.type === '3') {//省/市/县
				if (type === 'country' || type === 'province' || type === 'city') {
					showNextLevel = true;
				}
			}
			if (showNextLevel) {
				//点击国家（实质上是点击已选中行的省份）或者点击省或者市
				$("#addressSelectorActionSheetContent li.data-li").remove();
				var html = '';
				//按拼音排序后的数组
				var sortedJA = [];
				for (var i = 0; i < ja.length; i++) {
					var jo = ja[i];
					if (type === 'country') {//点击国家（实质上是点击已选中行的省份）
						if (jo.PNO === "") {
							sortedJA[sortedJA.length] = jo;
						}
					} else {
						if (jo.PNO === itemNO) {
							sortedJA[sortedJA.length] = jo;
						}
					}
				}
				sortedJA.sort(compare);
				var lastLetter = '';
				for (var i = 0; i < sortedJA.length; i++) {
					var jo = sortedJA[i];
					var style = '';
					var textStyle = '';
					var checkedAttr = "";
					var currentLetter = jo.EXTTEXT5.substr(0, 1).toUpperCase();
					var letter = ' ';
					if (lastLetter !== currentLetter) {
						letter = currentLetter;
					}
					lastLetter = currentLetter;
					if ($selected) {//设置选中色
						if ($selected.attr('value') === jo.ITEMNO) {
							style += 'background-color:#eef6ff;'
							checkedAttr = "checked='true'";
							textStyle = 'color:#007aff';
						}
					}
					if (type === 'country') {//点击国家（实质上是点击已选中行的省份）
						if (jo.PNO === "") {
							var nextType = 'province';
							var title = jo.EXTTEXT1;
							html += '			<li class="mui-table-view-cell data-li"' + ' type="' + nextType + '" value="' + jo.ITEMNO + '" text="' + jo.CNNAME + '" ' + checkedAttr + ' style="' + style + '"><span><span style="display: inline-block; width: 25px;">' + letter + '</span><span class="addr-title" style="' + textStyle + '">' + title + '</span></span></li>';
						}
					} else {
						if (jo.PNO === itemNO) {
							//.data-li是方便选择而添加的无确切样式的选择器
							var title = '';
							var nextType = '';
							if (type === 'province') {//点击省
								title = jo.EXTTEXT2;
								nextType = 'city';//市
							} else if (type === 'city') {//点击市
								title = jo.EXTTEXT3;
								nextType = 'county';//区
							}
							html += '			<li class="mui-table-view-cell data-li"' + ' type="' + nextType + '" value="' + jo.ITEMNO + '" text="' + jo.CNNAME + '" ' + checkedAttr + ' style="' + style + '"><span><span style="display: inline-block; width: 25px;">' + letter + '</span><span class="addr-title" style="' + textStyle + '">' + title + '</span></span></li>';
						}
					}
				}
				$("#addressSelectorActionSheetContent").append(html);
				//选中行的内容变化
				var selectedHtml = '';
				if (type === 'country') {
					$('#selectedProvince').css('color', '#007aff');
					$('#selectedCity').css('color', '');
					$('#selectedCounty').css('color', '');
				} else if (type === 'province') {
					var $selectedProvince = $('#selectedProvince');
					selectedHtml += '<span style="color:#007aff" id="selectedProvince" value="' + itemNO + '" text="' + text + '">' + singleText + '</span>';
					if ($selectedProvince.length === 0) {//未选中过省份
						selectedHtml += '<span> / </span>';
						$(selectedHtml).insertBefore('#selectedPlease');
					} else {//已选中过省份
						//如果点击的不是选中的省删除选中的市
						if ($selected) {
						} else {
							$('#selectedCity').next('span').remove();
							$('#selectedCity').remove();
							$('#selectedCounty').remove();
							$('#selectedPlease').show();
						}
						$selectedProvince.replaceWith(selectedHtml);
					}
					$('#selectedProvince').css('color', '');
					$('#selectedCity').css('color', '#007aff');
					$('#selectedCounty').css('color', '');
				} else if (type === 'city') {
					var $selectedCity = $('#selectedCity');
					selectedHtml += '<span style="color:#007aff" id="selectedCity" value="' + itemNO + '" text="' + text + '">' + singleText + '</span>';
					if ($selectedCity.length === 0) {//未选中过市
						selectedHtml += '<span> / </span>';
						$(selectedHtml).insertBefore('#selectedPlease');
					} else {//已选中过市
						//如果点击的不是选中的省删除选中的市
						if ($selected) {
						} else {
							$('#selectedCounty').remove();
							$('#selectedPlease').show();
						}
						$selectedCity.replaceWith(selectedHtml);
					}
					$('#selectedProvince').css('color', '');
					$('#selectedCity').css('color', '');
					$('#selectedCounty').css('color', '#007aff');
				}
				bindSelectedEvent();
				//绑定item的click事件
				$("#addressSelectorActionSheet li.data-li").off("tap").on("tap", function () {
					checkItem($(this), boItemName, config, ja);
				});
				//滚动
				var muiScroll = mui('#addressSelector-mui-scroll-wrapper').scroll();
				if ($selected) {//点击的是选中行，自动滚动
					var $checked = $('#addressSelectorActionSheetContent .mui-table-view-cell[checked=true]');
					muiScroll.scrollTo(0, -($checked.position().top - 43 * 2), 10);
				} else {
					muiScroll.scrollTo(0, 0, 0);
				}
			} else {//回填
				//存数据的值
				var $boItemName = $('#' + boItemName);
				$boItemName.val(itemNO);
				mui('#addressSelectorActionSheet').popover('hide');
				if (config.type === '1') {//省
					$boItemName.attr('provinceValue', itemNO);
					$boItemName.attr('provinceSingleText', singleText);
					$boItemName.attr('provinceText', text);
					//显示的中文字
					$('#' + boItemName + '_addressSelector').val(singleText);
				} else if (config.type === '2') {//省/市
					$boItemName.attr('provinceValue', itemNO.substr(0, 2));
					$boItemName.attr('cityValue', itemNO);
					var provinceAddressByAdCode = getSingleAddressByAdCode(itemNO.substr(0, 2));
					$boItemName.attr('provinceSingleText', provinceAddressByAdCode);
					$boItemName.attr('citySingleText', singleText);
					$boItemName.attr('provinceText', getAddressByAdCode(itemNO.substr(0, 2)));
					$boItemName.attr('cityText', text);
					//显示的中文字
					$('#' + boItemName + '_addressSelector').val(provinceAddressByAdCode + "/" + singleText);
					//省回填字段
					if (config.provinceBackField) {
						$('#' + boItemName + '_addressSelectorProvince').val(itemNO.substr(0, 2));
						$('#' + config.provinceBackField).val(itemNO.substr(0, 2));
					}
				} else if (config.type === '3') {//省/市/县
					$boItemName.attr('provinceValue', itemNO.substr(0, 2));
					$boItemName.attr('cityValue', itemNO.substr(0, 4));
					$boItemName.attr('countyValue', itemNO);
					var provinceAddressByAdCode = getSingleAddressByAdCode(itemNO.substr(0, 2));
					$boItemName.attr('provinceSingleText', provinceAddressByAdCode);
					var cityAddressByAdCode = getSingleAddressByAdCode(itemNO.substr(0, 4));
					$boItemName.attr('citySingleText', cityAddressByAdCode);
					$boItemName.attr('countySingleText', singleText);
					$boItemName.attr('provinceText', getAddressByAdCode(itemNO.substr(0, 2)));
					$boItemName.attr('cityText', getAddressByAdCode(itemNO.substr(0, 4)));
					$boItemName.attr('countyText', text);
					//显示的中文字
					$('#' + boItemName + '_addressSelector').val(provinceAddressByAdCode + "/" + cityAddressByAdCode + "/" + singleText);
					//省回填字段
					if (config.provinceBackField) {
						$('#' + boItemName + '_addressSelectorProvince').val(itemNO.substr(0, 2));
						$('#' + config.provinceBackField).val(itemNO.substr(0, 2));
					}
					//市回填字段
					if (config.cityBackField) {
						$('#' + boItemName + '_addressSelectorCity').val(itemNO.substr(0, 4));
						$('#' + config.cityBackField).val(itemNO.substr(0, 4));
					}
				}
				//触发blur事件(列表组件可能会在此事件内取值)
				$('#' + boItemName).trigger('blur');
				executeDynamicRule(boItemName, itemNO);
			}
			//滚动到位置
			setTimeout(function () {
				setBodyScrollTop(scrollTop);
			}, 30);
		}

		$('#' + boItemName).data("config", config);
		$('#' + boItemName).data("ja", ja);
		$('#' + boItemName).off("change.render").on("change.render", function () {
			var newConfig = $('#' + boItemName).data("config");
			var newJa = $('#' + boItemName).data("ja");
			var $boItem = $(this);
			var newVal = $boItem.val();
			var type = "";
			var $boItem = $(this);
			var newVal = $boItem.val();
			if (newConfig.type === '1') {//省
				type = 'province';
				newVal = newVal.substr(0, 2);
			} else if (newConfig.type === '2') {//省/市
				type = 'city';
				newVal = newVal.substr(0, 4);
			} else if (newConfig.type === '3') {//省/市/县
				type = 'county';
			}
			var newText = getAddressByAdCode(newVal);
			var newSingleText = getSingleAddressByAdCode(newVal);
			checkItem($('<li type="county" value="' + newVal + '" text="' + newText + '"><span><span class="addr-title">' + newSingleText + '</span></span></li>'), boItemName, newConfig, newJa);
			executeDynamicRule(boItemName, newVal);
		});

		//绑定已选中的事件
		function bindSelectedEvent() {
			//选中的省点击事件
			$('#selectedProvince').off('tap').on('tap', function () {
				checkItem($('<li type="country"></li>'), boItemName, config, ja, $(this));
			});
			//选中的市点击事件
			$('#selectedCity').off('tap').on('tap', function () {
				var itemNO = $('#selectedProvince').attr('value');
				var text = $('#selectedProvince').attr('text');
				var singleText = $('#selectedProvince').text();
				//构造一个可被checkItem识别的jquery dom
				checkItem($('<li type="province" value="' + itemNO + '" text="' + text + '"><span><span class="addr-title">' + singleText + '</span></span></li>'), boItemName, config, ja, $(this));
			});
			//选中的县点击事件
			$('#selectedCounty').off('tap').on('tap', function () {
				var itemNO = $('#selectedCity').attr('value');
				var text = $('#selectedCity').attr('text');
				var singleText = $('#selectedCity').text();
				//构造一个可被checkItem识别的jquery dom
				checkItem($('<li type="city" value="' + itemNO + '" text="' + text + '"><span><span class="addr-title">' + singleText + '</span></span></li>'), boItemName, config, ja, $(this));
			});
			//请选择的点击事件
			$('#selectedPlease').off('tap').on('tap', function () {
				var $selectedCity = $('#selectedCity');
				var $selectedProvince = $('#selectedProvince');
				if ($selectedCity.length > 0) {//如果请选择是县的位置
					var itemNO = $selectedCity.attr('value');
					var text = $selectedCity.attr('text');
					var singleText = $selectedCity.text();
					//构造一个可被checkItem识别的jquery dom
					checkItem($('<li type="city" value="' + itemNO + '" text="' + text + '"><span><span class="addr-title">' + singleText + '</span></span></li>'), boItemName, config, ja);
				} else if ($selectedProvince.length > 0) {//如果请选择是市的位置
					var itemNO = $('#selectedProvince').attr('value');
					var text = $('#selectedProvince').attr('text');
					var singleText = $('#selectedProvince').text();
					//构造一个可被checkItem识别的jquery dom
					checkItem($('<li type="province" value="' + itemNO + '" text="' + text + '"><span><span class="addr-title">' + singleText + '</span></span></li>'), boItemName, config, ja);
				}
			});
		}
	},
	initUIComponentAddressSelectorPC: function (boItemName, config, ja, aMapKey) {//选择地址 PC
		if ($.browser.isIE8) {//ie8隐藏地图选点
			$('#' + boItemName + '_addressSelectorLocation').hide();
		}
		if (!$.browser.isIE8) {
			//添加样式
			var style = document.createElement('style');
			style.innerHTML += ".data-li{cursor:pointer;height: 30px; line-height: 30px; padding-left: 20px; padding-right: 20px;}";
			style.innerHTML += ".data-li:hover{background-color:#e9e9e9;}";
			style.innerHTML += "#addressSelectorSelected{cursor:pointer;border-bottom: 1px solid #e9e9e9;}";
			style.innerHTML += ".amap_lib_placeSearch-empty{    padding-top: 40px !important;width: 270px !important; height: 298px !important;}";
			style.innerHTML += ".poibox{height:52px !important;}";
			style.innerHTML += ".amap_lib_placeSearch{border:0;}";
			style.innerHTML += ".amap_lib_placeSearch_page{display:none;}";//不翻页
			document.head.appendChild(style);
		}
		//绑定right按钮的事件
		$('#' + boItemName + '_addressSelector').parent('.awsui-input-wrapper').off('click').on('click', function (e) {
			openPopbox(boItemName, config, ja);
			e.stopPropagation();
		});
		//如果有值，显示clear图标，如果没值隐藏
		if ($('#' + boItemName).val()) {
			$('#' + boItemName + '_addressSelector').siblings('.clear').show();
		} else {
			$('#' + boItemName + '_addressSelector').siblings('.clear').hide();
		}
		//绑定clear的事件
		$('#' + boItemName + '_addressSelector').siblings('.clear').off('click').on('click', function (e) {
			//用uiEditable禁用过
			if ($('#' + boItemName).prop('disabled')) {
				return false;
			}
			$('#' + boItemName + '_addressSelector').val('');
			var $boItemName = $('#' + boItemName);
			$boItemName.val('');
			$boItemName.attr('provinceValue', '');
			$boItemName.attr('cityValue', '');
			$boItemName.attr('countyValue', '');
			$boItemName.attr('provinceSingleText', '');
			$boItemName.attr('citySingleText', '');
			$boItemName.attr('countySingleText', '');
			$boItemName.attr('provinceText', '');
			$boItemName.attr('cityText', '');
			$boItemName.attr('countyText', '');
			//清空经纬度
			$('#' + config.longLatBackField).val('');
			//隐藏clear
			$('#' + boItemName + '_addressSelector').siblings('.clear').hide();
			e.stopPropagation();
		});
		if (config.type === '1') {
		} else if (config.type === '2') {
			if (config.provinceBackField) {
				uiVisible(config.provinceBackField, false);
			}
		} else if (config.type === '3') {
			if (config.provinceBackField) {
				uiVisible(config.provinceBackField, false);
			}
			if (config.cityBackField) {
				uiVisible(config.cityBackField, false);
			}
		}
		if (config.detailAddress === '1') {
			//隐藏回填字段
			uiVisible(config.detailAddressBackField, false);
			//初始化值
			$('#' + boItemName + '_addressSelectorDetail').val($('#' + config.detailAddressBackField).val());
			$('#' + boItemName + '_addressSelectorDetail').off('input').on('input', function () {
				var detailAddress = $('#' + boItemName + '_addressSelectorDetail').val();
				$('#' + config.detailAddressBackField).val(detailAddress);
				if (detailAddress == '') {
					//清空经纬度
					$('#' + config.longLatBackField).val('');
				}
			});
		}
		if (config.map === '1') {
			//隐藏回填字段
			uiVisible(config.longLatBackField, false);
			//加载高德后的回调
			window.aMapLoaded = UIInit.aMapLoaded;
			var times = 0;
			var mapInterval = setInterval(function () {
				times++;
				if (times > 20) {
					clearInterval(mapInterval);
				}
				if (UIInit.mobileLocationInitStatus === 'inited') {//高德资源加载后初始化资源
					clearInterval(mapInterval);
					aMapLoadedCommon();
				}
			}, 500);//500毫秒检测一下状态，检测20次失败后退出（地图加载失败）
			//高德加载后的公共方法（多个组件时，js只加载一次，方法调用多次）
			function aMapLoadedCommon() {
			}

			//加载高德js
			if (UIInit.mobileLocationInitStatus === 'init') {
				UIInit.mobileLocationInitStatus = 'initing';
				var aMapScript = document.createElement('script');
				aMapScript.charset = 'utf-8';
				aMapScript.src = 'https://webapi.amap.com/maps?v=2.0&key=' + aMapKey + '&callback=aMapLoaded&plugin=AMap.AutoComplete,AMap.PlaceSearch,AMap.Scale,AMap.ToolBar,AMap.ControlBar,AMap.Geocoder';
				document.head.appendChild(aMapScript);
			}
			//地图选点
			$('#' + boItemName + '_addressSelectorLocation').off('click').click('click', function () {
				//用uiEditable禁用过
				if ($('#' + boItemName).prop('disabled')) {
					return false;
				}
				if (UIInit.mobileLocationInitStatus !== 'inited') {
					$.simpleAlert('正在加载地图资源，请稍后重试...');
					return;
				}
				if ($('#addressSelector-dialog-map-' + boItemName).length <= 0) {
					var html = '';
					html += '<div id="addressSelector-dialog-' + boItemName + '" style="display:none;position:relative;">';
					html += '   <div id="addressSelector-dialog-map-' + boItemName + '" style="height:100%;width: 100%;"></div>';
					html += '	<div style="position: absolute; top: 31px; right: 22px; width: 300px;background-color: #fff;padding:5px;">';
					html += '		<span class="awsui-input-wrapper"> <span class="awsui-input-prefix"> <i class="awsui-iconfont">&#xe6e9;</i> </span>';
					html += '			<input id="addressSelector-dialog-map-input-' + boItemName + '" type="search" placeholder="请输入关键字搜索" autocomplete="off" class="awsui-input"/>';
					html += '		</span>';
					html += '	</div>';
					html += '   <div id="addressSelector-dialog-map-place-' + boItemName + '" style="z-index:10;overflow-y:auto;position: absolute; top: 69px; right: 22px; width: 310px;max-height:' + ($(window).height() - 100) + 'px;background-color: #ffffff;"></div>';
					html += '</div>';
					$(document.body).append(html);
				} else {
				}
				$("#addressSelector-dialog-" + boItemName).dialog({
					height: $(window).height() - 40,
					width: $(window).width() - 40,
					onClose: function () {
						$('#addressSelector-dialog-' + boItemName).remove();
						try {
							dialogMap && dialogMap.destroy();
						} catch (e) {
						}
					}
				});
				var dialogMap = new AMap.Map("addressSelector-dialog-map-" + boItemName, {
					resizeEnable: true,
					zoom: 13,
					keyboardEnable: false,
					viewMode: '3D',
					pitch: 40
				});
				var scale = new AMap.Scale();
				var toolBar = new AMap.ToolBar({
					position: {
						top: '142px',
						right: '40px'
					}
				});
				var controlBar = new AMap.ControlBar({
					position: {
						top: '42px',
						right: '10px',
					}
				});
				dialogMap.addControl(scale);
				dialogMap.addControl(toolBar);
				dialogMap.addControl(controlBar);
				//输入框的值改变时，清空搜索结果（该动作意味着要重新autocomplete）
				$('#addressSelector-dialog-map-input-' + boItemName).on('input', function (e) {
					$('#addressSelector-dialog-map-place-' + boItemName).empty();
				});
				$('#addressSelector-dialog-map-input-' + boItemName).on('click', function (e) {//否则切换光标会冒泡到地图导致autocomplete隐藏
					e.stopPropagation();
				});
				//禁用滚轮事件（否则会隐藏autocomplete）
				$('#addressSelector-dialog-map-input-' + boItemName).bind('mousewheel', function (event, delta) {
					return false;
				});
				//禁用滚轮事件（否则会隐藏autocomplete）
				$('.amap-sug-result').bind('mousewheel', function (event, delta) {
					return false;
				});
				//如果回车则忽略autocomplete直接poi搜索
				var isCheckedAutoItem = false;
				$('#addressSelector-dialog-map-input-' + boItemName).on('keypress', function (e) {
					if (!isCheckedAutoItem) {//如果不是在选中autocomplete列表情况的下回车
						if (e.which === 13) {
							$('.amap-sug-result').hide();//隐藏autocomplete面板
							placeSearch.setCity('全国');
							searchPlace($(this).val());
						}
					}
				});
				var geocoder = new AMap.Geocoder({
					// city: "010", //城市设为北京，默认：“全国”
					// radius: 1000 //范围，默认：500
					extensions: 'all'
				});
				dialogMap.on('click', function (e) {
					geocoder.getAddress(e.lnglat, function (status, result) {
						if (status === 'complete' && result.regeocode) {
							var address = result.regeocode.formattedAddress;
							//绘制marker
							var marker = new AMap.Marker({
								map: dialogMap,
								position: e.lnglat
							});
							//放入数组，以便清除时使用
							dialogMap.remove(clickedMarkers);
							clickedMarkers = [];
							clickedMarkers.push(marker);
							dialogMap.setCenter(marker.getPosition());
							infoWindow.setContent(createMarkerContent({name: '', address: address}));
							infoWindow.open(dialogMap, e.lnglat);
							dataAddress = address;
							longLat = marker.getPosition().lng + ',' + marker.getPosition().lat;
							//parse掉多余的省市县信息
							if (config.type === '1') {
								var province = result.regeocode.addressComponent.province;
								if (dataAddress.startWith(province)) {
									dataAddress = dataAddress.substring(province.length);
								}
							} else if (config.type === '2') {
								var province = result.regeocode.addressComponent.province;
								var city = result.regeocode.addressComponent.city;
								if (dataAddress.startWith(province)) {
									dataAddress = dataAddress.substring(province.length);
								}
								if (dataAddress.startWith(city)) {
									dataAddress = dataAddress.substring(city.length);
								}
							} else if (config.type === '3') {
								var province = result.regeocode.addressComponent.province;
								var city = result.regeocode.addressComponent.city;
								var district = result.regeocode.addressComponent.district;
								if (dataAddress.startWith(province)) {
									dataAddress = dataAddress.substring(province.length);
								}
								if (dataAddress.startWith(city)) {
									dataAddress = dataAddress.substring(city.length);
								}
								if (dataAddress.startWith(district)) {
									dataAddress = dataAddress.substring(district.length);
								}
							}
							adcode = result.regeocode.addressComponent.adcode;
							//绑定确定按钮的事件
							$('#markerConfirmBth').off('click').on('click', markerConfirm);
						} else {
							console.error('根据经纬度查询地址失败')
						}
					});
				});
				//中心城市
				var currentCity = $('#' + boItemName).val();
				if (currentCity) {
					if (currentCity.startWith('11') || currentCity.startWith('12') || currentCity.startWith('31') || currentCity.startWith('50')) {//直辖市
						currentCity = currentCity.substr(0, 2) + '0000';//如果是省市县模式则只匹配到市即可
					} else {
						if (currentCity.length >= 4) {//如果是省市县模式则只匹配到市即可
							currentCity = currentCity.substr(0, 4) + '00';
						} else {
							currentCity = currentCity + '0000';//仅有省
						}
					}
					if (currentCity.startsWith('81')) {//高德设置香港只能识别810000
						currentCity = '810000'
					}
					if (currentCity.startsWith('82')) {//高德设置澳门只能识别820000
						currentCity = '820000'
					}
					if (currentCity.startsWith('71')) {//高德设置台湾只能识别820000
						currentCity = '710000'
					}
					dialogMap.setCity(currentCity);
				}
				var dataAddress = '';
				var adcode = '';
				var longLat = '';
				//marker的确认按钮点击事件
				var markerConfirm = function () {
					if (dataAddress == '') {
						$.simpleAlert('请选择地址')
					} else {
						$('#' + boItemName + '_addressSelectorDetail').val(dataAddress);
						$('#' + config.detailAddressBackField).val(dataAddress);
						$('#' + config.longLatBackField).val(longLat);
						//如果adcode是6位数，且以00结尾，则把00替换成01，以匹配高德的adcode和平台的adcode关于"市辖区"的处理。bug#61283
						if (adcode.length === 6 && adcode.endsWith('00')) {
							adcode = adcode.substr(0, 4) + '01';
						}
						var addressByAdCode = getAddressByAdCode(adcode);
						//回填attr的其他值
						if (config.type === '1') {
							var $boItemName = $('#' + boItemName);
							$boItemName.attr('provinceValue', adcode.substr(0, 2));
							var provinceAddressByAdCode = getSingleAddressByAdCode(adcode.substr(0, 2));
							$boItemName.attr('provinceSingleText', provinceAddressByAdCode);
							$boItemName.attr('provinceText', getAddressByAdCode(adcode.substr(0, 2)));
							//回填值
							$('#' + boItemName).val(adcode.substr(0, 2));
							//回填中文
							$('#' + boItemName + '_addressSelector').val(provinceAddressByAdCode);
							//触发blur事件(列表组件可能会在此事件内取值)
							$('#' + boItemName).trigger('blur');
						} else if (config.type === '2') {
							var $boItemName = $('#' + boItemName);
							$boItemName.attr('provinceValue', adcode.substr(0, 2));
							$boItemName.attr('cityValue', adcode.substr(0, 4));
							var provinceAddressByAdCode = getSingleAddressByAdCode(adcode.substr(0, 2));
							$boItemName.attr('provinceSingleText', provinceAddressByAdCode);
							var cityAddressByAdCode = getSingleAddressByAdCode(adcode.substr(0, 4));
							$boItemName.attr('citySingleText', cityAddressByAdCode);
							$boItemName.attr('provinceText', getAddressByAdCode(adcode.substr(0, 2)));
							$boItemName.attr('cityText', getAddressByAdCode(adcode.substr(0, 4)));
							//回填值
							$('#' + boItemName).val(adcode.substr(0, 4));
							//回填中文
							$('#' + boItemName + '_addressSelector').val(provinceAddressByAdCode + "/" + cityAddressByAdCode);
							//省回填字段
							if (config.provinceBackField) {
								$('#' + boItemName + '_addressSelectorProvince').val(adcode.substr(0, 2));
								$('#' + config.provinceBackField).val(adcode.substr(0, 2));
							}
							//触发blur事件(列表组件可能会在此事件内取值)
							$('#' + boItemName).trigger('blur');
						} else if (config.type === '3') {
							var $boItemName = $('#' + boItemName);
							$boItemName.attr('provinceValue', adcode.substr(0, 2));
							$boItemName.attr('cityValue', adcode.substr(0, 4));
							$boItemName.attr('countyValue', adcode);
							var provinceAddressByAdCode = getSingleAddressByAdCode(adcode.substr(0, 2));
							$boItemName.attr('provinceSingleText', provinceAddressByAdCode);
							var cityAddressByAdCode = getSingleAddressByAdCode(adcode.substr(0, 4));
							$boItemName.attr('citySingleText', cityAddressByAdCode);
							$boItemName.attr('countySingleText', getSingleAddressByAdCode(adcode));
							$boItemName.attr('provinceText', getAddressByAdCode(adcode.substr(0, 2)));
							$boItemName.attr('cityText', getAddressByAdCode(adcode.substr(0, 4)));
							$boItemName.attr('countyText', addressByAdCode);
							//回填值
							$('#' + boItemName).val(adcode);
							//回填中文
							$('#' + boItemName + '_addressSelector').val(provinceAddressByAdCode + "/" + cityAddressByAdCode + "/" + getSingleAddressByAdCode(adcode));
							//省回填字段
							if (config.provinceBackField) {
								$('#' + boItemName + '_addressSelectorProvince').val(adcode.substr(0, 2));
								$('#' + config.provinceBackField).val(adcode.substr(0, 2));
							}
							//市回填字段
							if (config.cityBackField) {
								$('#' + boItemName + '_addressSelectorCity').val(adcode.substr(0, 4));
								$('#' + config.cityBackField).val(adcode.substr(0, 4));
							}
							//触发blur事件(列表组件可能会在此事件内取值)
							$('#' + boItemName).trigger('blur');
						}
						//显示clear图标
						$('#' + boItemName + '_addressSelector').siblings('.clear').show();
						$("#addressSelector-dialog-" + boItemName).dialog('close');
					}
				};
				var markers = [];//搜索产生标记的数组
				var clickedMarkers = [];//点击地图的位置产生的marker
				var infoWindow = new AMap.InfoWindow({offset: new AMap.Pixel(0, -30)});
				var autoOptions = {
					// 城市，默认全国
					city: "",
					// 使用联想输入的input的id
					input: "addressSelector-dialog-map-input-" + boItemName,
					noshowDistrict: false//禁止显示区域，此属性是翻高德源码找到的，文档没有，天坑！！！
				};
				var autoComplete = new AMap.AutoComplete(autoOptions);
				var placeSearch = new AMap.PlaceSearch({
					city: '',
					map: dialogMap,
					panel: "addressSelector-dialog-map-place-" + boItemName, // 结果列表将在此容器中进行展示。
					autoFitView: true, // 是否自动调整地图视野使绘制的 Marker点都处于视口的可见范围
					pageSize: 10, // 单页显示结果条数
					children: 0, //不展示子节点数据
					pageIndex: 1, //页码
					citylimit: true,
				});
				//搜索的结果选择
				autoComplete.on('select', function (e) {
					//移除所有其他点标记
					dialogMap.remove(markers);
					markers = [];
					dialogMap.remove(clickedMarkers);
					clickedMarkers = [];
					placeSearch.setCity(e.poi.adcode);
					//选择autoComplete以后即确定了区域(例：北京市丰台区)
					var district = e.poi.district;
					adcode = e.poi.adcode;
					searchPlace(e.poi.name);
				});
				//搜索完成
				autoComplete.on('complete', function (e) {
					//禁用滚轮事件（否则会隐藏autocomplete）
					$('.amap-sug-result').bind('mousewheel', function (event, delta) {
						return false;
					});
					isCheckedAutoItem = false;
				});
				//鼠标上下切换
				autoComplete.on('choose', function (e) {
					isCheckedAutoItem = true;
				});

				function searchPlace(placeName) {
					dialogMap.remove(markers);
					markers = [];
					dialogMap.remove(clickedMarkers);
					clickedMarkers = [];
					placeSearch.search(placeName, function (status, result) {
						// if (status === 'complete' && result.info === 'OK') {//搜"是北山"的result.info是TIP_KEYWORDS
						if (status === 'complete') {
							dialogMap.remove(dialogMap.getAllOverlays('marker'));//清除placeSearch自带的marker
							infoWindow.close();
							dataAddress = '';
							var poiList = result.poiList;
							if (poiList) {
								var pois = poiList.pois;
								if (pois) {
									for (var i = 0; i < pois.length; i++) {//高德返回的结果，最多10个（可以分页继续获取，但是没必要）
										var poi = pois[i];
										//绘制marker
										var marker = new AMap.Marker({
											map: dialogMap,
											position: poi.location
										});
										marker.content = createMarkerContent(poi, poi.id);
										marker.poiId = poi.id;
										marker.adcode = poi.adcode;
										marker.address = poi.address;
										marker.name = poi.name;
										//放入数组，以便清除时使用
										markers.push(marker);
										marker.on('click', function (e) {
											var curItem = markers.filter(function (item) {
												if (item.poiId == e.target.poiId) {
													return item;
												}
											})[0];
											dialogMap.setCenter(curItem.getPosition());
											infoWindow.setContent(e.target.content);
											infoWindow.open(dialogMap, e.target.getPosition());
											adcode = curItem.adcode;
											dataAddress = curItem.address + curItem.name;
											longLat = e.target.getPosition().lng + ',' + e.target.getPosition().lat;
											//绑定确定按钮的事件
											$('#markerConfirmBth').off('click').on('click', markerConfirm);
										});
									}
									//使地图自适应显示到合适的范围
									// 第一个参数为空，表明用图上所有覆盖物 setFitview
									// 第二个参数为false, 非立即执行
									// 第三个参数设置上左下右的空白
									// dialogMap.setFitView(null, false, [150, 60, 100, 60]);
									//覆盖全部标记
									// dialogMap.setFitView();
								}
							}
							//列表点击事件（记录地址和经纬度）
							$('#addressSelector-dialog-map-place-' + boItemName).off('click').on('click', function (e, params) {
								var dataIdx = $(e.target).closest('.poibox').attr('data-idx');
								markers[dataIdx].emit('click', {target: markers[dataIdx]});
							});
						}
					});
				}

				function createMarkerContent(poi) {  //信息窗体内容
					var s = [];
					s.push("<div style=\"text-align: center;font-weight: bold;font-size: 14px;margin-bottom: 2px;\">" + poi.name + "</div>");
					// s.push("地址：" + district + poi.address);
					s.push("<span style='display: inline-block;max-width:300px;'>地址：" + poi.address + "</span>");
					s.push("<div style=\"text-align: center;\"><button style='margin-top: 4px;' id='markerConfirmBth' type=\"button\" class=\"awsui-btn awsui-btn-warm\">确认</button></div>");
					return s.join("");
				}

				//如果有经纬度，则默认定位
				var defaultLongLat = $('#' + config.longLatBackField).val();
				if (defaultLongLat) {
					var defaultLongLatArr = defaultLongLat.split(',');
					autoLocate(defaultLongLatArr[1], defaultLongLatArr[0], '上次位置');
				}

				//自动定位后的动作
				function autoLocate(latitude, longitude, markerName) {
					//清除标记（多次选择会有历史标记，先清除掉）
					dialogMap.remove(dialogMap.getAllOverlays('marker'));
					//设置点标记
					geocoder.getAddress([longitude, latitude], function (status, result) {
						if (status === 'complete' && result.regeocode) {
							var address = result.regeocode.formattedAddress;
							//绘制marker
							var marker = new AMap.Marker({
								map: dialogMap,
								position: [longitude, latitude]
							});
							//放入数组，以便清除时使用
							dialogMap.remove(clickedMarkers);
							clickedMarkers = [];
							clickedMarkers.push(marker);
							dialogMap.setCenter(marker.getPosition());
							dialogMap.setZoom(13);
							infoWindow.setContent(createMarkerContent({name: markerName, address: address}));
							infoWindow.open(dialogMap, [longitude, latitude]);
							dataAddress = address;
							longLat = marker.getPosition().lng + ',' + marker.getPosition().lat;
							//parse掉多余的省市县信息
							if (config.type === '1') {
								var province = result.regeocode.addressComponent.province;
								if (dataAddress.startWith(province)) {
									dataAddress = dataAddress.substring(province.length);
								}
							} else if (config.type === '2') {
								var province = result.regeocode.addressComponent.province;
								var city = result.regeocode.addressComponent.city;
								if (dataAddress.startWith(province)) {
									dataAddress = dataAddress.substring(province.length);
								}
								if (dataAddress.startWith(city)) {
									dataAddress = dataAddress.substring(city.length);
								}
							} else if (config.type === '3') {
								var province = result.regeocode.addressComponent.province;
								var city = result.regeocode.addressComponent.city;
								var district = result.regeocode.addressComponent.district;
								if (dataAddress.startWith(province)) {
									dataAddress = dataAddress.substring(province.length);
								}
								if (dataAddress.startWith(city)) {
									dataAddress = dataAddress.substring(city.length);
								}
								if (dataAddress.startWith(district)) {
									dataAddress = dataAddress.substring(district.length);
								}
							}
							adcode = result.regeocode.addressComponent.adcode;
							//绑定确定按钮的事件
							$('#markerConfirmBth').off('click').on('click', markerConfirm);
						} else {
							console.error('根据经纬度查询地址失败')
						}
					});
				}
			});
		}

		//根据区号获取地址，比如：110101 => 北京市市辖区东城区
		function getAddressByAdCode(adCode) {
			for (var i = 0; i < ja.length; i++) {
				var jo = ja[i];
				if (jo.ITEMNO === adCode) {
					return jo.CNNAME;
				}
			}
			return '';
		}

		//根据区号获取地址，比如：11 => 北京市
		function getSingleAddressByAdCode(adCode) {
			for (var i = 0; i < ja.length; i++) {
				var jo = ja[i];
				if (jo.ITEMNO === adCode) {
					if (adCode.length === 2) {
						return jo.EXTTEXT1;
					} else if (adCode.length === 4) {
						return jo.EXTTEXT2;
					} else if (adCode.length === 6) {
						return jo.EXTTEXT3;
					}
				}
			}
			return '';
		}

		//按拼音排序
		function compare(a, b) {
			if (a.EXTTEXT5 < b.EXTTEXT5) {
				return -1;
			}
			if (a.EXTTEXT5 > b.EXTTEXT5) {
				return 1;
			}
			return 0;
		}

		//打开popbox
		function openPopbox(boItemName, config, ja) {
			//用uiEditable禁用过
			if ($('#' + boItemName).prop('disabled')) {
				return false;
			}
			if (!ja || ja.length === 0) {
				$.simpleAlert('未查询到省市县基础数据，请确认当前应用可以正常访问基础字典的[省市县国标字典]数据', 'warning');
				return false;
			}
			var html = '';
			html += '<div id="addressSelectorActionSheet" style="height: 100%;background:#ffffff;">';
			// html += '	<div id="addressSelectorSearchDiv" style="padding:2px 12px;border-bottom: 1px solid #eaeaea;background: #f7f7f7;border-radius: 4px;"><span class="mui-input-row"><input type="search" placeholder="" id="addressSelectorSearcher"><span class="mui-icon-span" style="background: #f7f7f7;"><span class="mui-icon mui-icon-search" style="position: relative;"></span></span></span></div>';
			html += '	<div id="addressSelectorSelected" style="height:30px;line-height:30px;padding-left:20px;padding-right:20px;white-space: nowrap;"><span style="color:red" id="selectedPlease">请选择</span></div>';
			// html += '	<div id="addressSelectorSelected" class="mui-table-view-cell" style="height:43px;display: inline-block;width: calc(100% - 42px);"><span style="color:red" id="selectedPlease">请选择</span></div><span id="addressSelectorSearchIcon" class="mui-icon mui-icon-search" style="position: relative;top: -14px;height: 43px;display: inline-block;width: 42px;padding-left: 10px;padding-top: 10px;"></span>';
			html += '	<div id="addressSelector-mui-scroll-wrapper" class="mui-scroll-wrapper" style="height: calc(100% - 31px);margin:0;border-radius:0;overflow-y:auto;">';
			html += '		<div>';
			html += '			<ul id="addressSelectorActionSheetContent" style="margin:0;background-color: #ffffff;">';
			html += '				<li id="addressSelectorNoCondItem" style="display: none;"><a href="#">没有符合条件的记录</a></li>';
			//按拼音排序后的数组
			var sortedJA = [];
			for (var i = 0; i < ja.length; i++) {
				var jo = ja[i];
				if (jo.PNO === "") {//省一级
					sortedJA[sortedJA.length] = jo;
				}
			}
			sortedJA.sort(compare);
			var lastLetter = '';
			for (var i = 0; i < sortedJA.length; i++) {
				var jo = sortedJA[i];
				var currentLetter = jo.EXTTEXT5.substr(0, 1).toUpperCase();
				var letter = ' ';
				if (lastLetter !== currentLetter) {
					letter = currentLetter;
				}
				lastLetter = currentLetter;
				//.data-li是方便选择而添加的无确切样式的选择器
				html += '			<li class="data-li"' + ' type="province" value="' + jo.ITEMNO + '" text="' + jo.CNNAME + '"><span style="display: inline-block; width: 25px;">' + letter + '</span><span class="addr-title">' + jo.EXTTEXT1 + '</span></li>';
			}
			html += '			</ul>';
			html += '		</div>';
			html += '	</div>';
			//如果已经存在则删除
			var $addressSelectorActionSheet = $('#addressSelectorActionSheet');
			if ($addressSelectorActionSheet.length > 0) {
				$addressSelectorActionSheet.remove()
			}
			//追加到document
			$("#" + boItemName + '_addressSelector' + "-popbox").append(html);
			//绑定search图标的点击事件
			$('#addressSelectorSearchIcon').off('click').on('click', function () {
				$('#addressSelectorSearchDiv').show();
			});
			//初始化值
			var $boItem = $('#' + boItemName);
			var value = $boItem.val();
			if (value) {
				var selectedHtml = '';
				if (config.type === "3") {//省市县
					if (value.length === 6) {//数据库中上一次存的值是 省市县（未切换过模式）
						$('#selectedPlease').hide();
						selectedHtml += '<span style="color:" id="selectedProvince" value="' + $boItem.attr('provinceValue') + '" text="' + $boItem.attr('provinceText') + '">' + $boItem.attr('provinceSingleText') + '</span>';
						selectedHtml += '<span> / </span>';
						selectedHtml += '<span style="color:" id="selectedCity" value="' + $boItem.attr('cityValue') + '" text="' + $boItem.attr('cityText') + '">' + $boItem.attr('citySingleText') + '</span>';
						selectedHtml += '<span> / </span>';
						selectedHtml += '<span style="color:#007aff" id="selectedCounty" value="' + $boItem.attr('countyValue') + '" text="' + $boItem.attr('countyText') + '">' + $boItem.attr('countySingleText') + '</span>';
						$(selectedHtml).insertBefore($('#selectedPlease'));
					} else if (value.length === 4) {//数据库中上一次存的值是 省市（切换过模式）
						$('#selectedPlease').show();
						selectedHtml += '<span style="color:" id="selectedProvince" value="' + $boItem.attr('provinceValue') + '" text="' + $boItem.attr('provinceText') + '">' + $boItem.attr('provinceSingleText') + '</span>';
						selectedHtml += '<span> / </span>';
						selectedHtml += '<span style="color:#007aff" id="selectedCity" value="' + $boItem.attr('cityValue') + '" text="' + $boItem.attr('cityText') + '">' + $boItem.attr('citySingleText') + '</span>';
						selectedHtml += '<span> / </span>';
						$(selectedHtml).insertBefore($('#selectedPlease'));
					} else if (value.length === 2) {//数据库中上一次存的值是 省（切换过模式）
						$('#selectedPlease').show();
						selectedHtml += '<span style="color:#007aff" id="selectedProvince" value="' + $boItem.attr('provinceValue') + '" text="' + $boItem.attr('provinceText') + '">' + $boItem.attr('provinceSingleText') + '</span>';
						selectedHtml += '<span> / </span>';
						$(selectedHtml).insertBefore($('#selectedPlease'));
					}
				} else if (config.type === "2") {//省市
					if (value.length === 6 || value.length === 4) {//数据库中上一次存的值是 省市县（切换过模式）或者 省市（未切换过模式），高位兼容低位，不需要特殊处理
						$('#selectedPlease').hide();
						selectedHtml += '<span style="color:" id="selectedProvince" value="' + $boItem.attr('provinceValue') + '" text="' + $boItem.attr('provinceText') + '">' + $boItem.attr('provinceSingleText') + '</span>';
						selectedHtml += '<span> / </span>';
						selectedHtml += '<span style="color:#007aff" id="selectedCity" value="' + $boItem.attr('cityValue') + '" text="' + $boItem.attr('cityText') + '">' + $boItem.attr('citySingleText') + '</span>';
						$(selectedHtml).insertBefore($('#selectedPlease'));
					} else if (value.length === 2) {//数据库中上一次存的值是 省（切换过模式）
						$('#selectedPlease').show();
						selectedHtml += '<span style="color:#007aff" id="selectedProvince" value="' + $boItem.attr('provinceValue') + '" text="' + $boItem.attr('provinceText') + '">' + $boItem.attr('provinceSingleText') + '</span>';
						selectedHtml += '<span> / </span>';
						$(selectedHtml).insertBefore($('#selectedPlease'));
					}
				} else if (config.type === "1") {//省
					// 数据库中的值不需要考虑，高位兼容低位，不需要特殊处理
					$('#selectedPlease').hide();
					selectedHtml += '<span style="color:#007aff" id="selectedProvince" value="' + $boItem.attr('provinceValue') + '" text="' + $boItem.attr('provinceText') + '">' + $boItem.attr('provinceSingleText') + '</span>';
					$(selectedHtml).insertBefore($('#selectedPlease'));
				}
				bindSelectedEvent();
			}
			//绑定item的click事件
			$("#addressSelectorActionSheet li.data-li").off("click").on("click", function () {
				checkItem($(this), boItemName, config, ja);
			});
			$("#" + boItemName + '_addressSelector' + "-popbox").appendTo($("body"));
			//显示popbox
			$("#" + boItemName + '_addressSelector' + "-popbox").popbox({
				target: $("#" + boItemName + '_addressSelector'),
				width: $("#" + boItemName + '_addressSelector').parent('.awsui-input-wrapper').width(),
				height: 240,
				hideArrow: true
			});
			//ie8无法使用calc计算高度，改用js计算
			if ($.browser.isIE8) {
				$('#addressSelector-mui-scroll-wrapper').height($('#addressSelectorActionSheet').height() - 30);
			}
			//如果数据库有值
			if (value) {
				// 考虑切换模式后的兼容
				if (config.type === "3") {
					if (value.length === 6) {//省市县
						$('#selectedCounty').trigger('click');
					} else if (value.length === 4 || value.length === 2) {//省市 或者 省
						$('#selectedPlease').trigger('click');
					}
				} else if (config.type === "2") {
					if (value.length === 6 || value.length === 4) {//省市县 或者 省市
						$('#selectedCity').trigger('click');
					} else if (value.length === 2) {//省
						$('#selectedPlease').trigger('click');
					}
				} else if (config.type === "1") {
					$('#selectedProvince').trigger('click');
				}
			}
		}

		//click事件 $selected:点击的已经选中的dom
		function checkItem($this, boItemName, config, ja, $selected) {
			//config.type 1:省 2:省/市 3:省/市/县
			var itemNO = $this.attr('value');
			var type = $this.attr('type');
			var text = $this.attr('text');
			var singleText = $this.children('span.addr-title').text();
			//是否继续展示下级（与立即回填相对）
			var showNextLevel = false;
			if (config.type === '1') {//省
				if (type === 'country') {
					showNextLevel = true;
				}
			} else if (config.type === '2') {//省/市
				if (type === 'country' || type === 'province') {
					showNextLevel = true;
				}
			} else if (config.type === '3') {//省/市/县
				if (type === 'country' || type === 'province' || type === 'city') {
					showNextLevel = true;
				}
			}
			if (showNextLevel) {
				//点击国家（实质上是点击已选中行的省份）或者点击省或者市
				//按拼音排序后的数组
				var sortedJA = [];
				for (var i = 0; i < ja.length; i++) {
					var jo = ja[i];
					if (type === 'country') {//点击国家（实质上是点击已选中行的省份）
						if (jo.PNO === "") {
							sortedJA[sortedJA.length] = jo;
						}
					} else {
						if (jo.PNO === itemNO) {
							sortedJA[sortedJA.length] = jo;
						}
					}
				}
				sortedJA.sort(compare);
				var lastLetter = '';
				$("#addressSelectorActionSheetContent li.data-li").remove();
				var html = '';
				for (var i = 0; i < sortedJA.length; i++) {
					var jo = sortedJA[i];
					var currentLetter = jo.EXTTEXT5.substr(0, 1).toUpperCase();
					var letter = ' ';
					if (lastLetter !== currentLetter) {
						letter = currentLetter;
					}
					lastLetter = currentLetter;
					var style = '';
					var textStyle = '';
					var checkedAttr = "";
					if ($selected) {//设置选中色
						if ($selected.attr('value') === jo.ITEMNO) {
							style += 'background-color:#eef6ff;'
							checkedAttr = "checked='true'";
							textStyle = 'color:#007aff';
						}
					}
					if (type === 'country') {//点击国家（实质上是点击已选中行的省份）
						if (jo.PNO === "") {
							var nextType = 'province';
							var title = jo.EXTTEXT1;
							html += '			<li class="data-li"' + ' type="' + nextType + '" value="' + jo.ITEMNO + '" text="' + jo.CNNAME + '" ' + checkedAttr + ' style="' + style + '"><span style="display: inline-block; width: 25px;">' + letter + '</span><span class="addr-title" style="' + textStyle + '">' + title + '</span></li>';
						}
					} else {
						if (jo.PNO === itemNO) {
							//.data-li是方便选择而添加的无确切样式的选择器
							var title = '';
							var nextType = '';
							if (type === 'province') {//点击省
								title = jo.EXTTEXT2;
								nextType = 'city';//市
							} else if (type === 'city') {//点击市
								title = jo.EXTTEXT3;
								nextType = 'county';//区
							}
							html += '			<li class="data-li"' + ' type="' + nextType + '" value="' + jo.ITEMNO + '" text="' + jo.CNNAME + '" ' + checkedAttr + ' style="' + style + '"><span style="display: inline-block; width: 25px;">' + letter + '</span><span class="addr-title" style="' + textStyle + '">' + title + '</span></li>';
						}
					}
				}
				$("#addressSelectorActionSheetContent").append(html);
				//选中行的内容变化
				var selectedHtml = '';
				if (type === 'country') {
					$('#selectedProvince').css('color', '#007aff');
					$('#selectedCity').css('color', '');
					$('#selectedCounty').css('color', '');
				} else if (type === 'province') {
					var $selectedProvince = $('#selectedProvince');
					selectedHtml += '<span style="color:#007aff" id="selectedProvince" value="' + itemNO + '" text="' + text + '">' + singleText + '</span>';
					if ($selectedProvince.length === 0) {//未选中过省份
						selectedHtml += '<span> / </span>';
						$(selectedHtml).insertBefore('#selectedPlease');
					} else {//已选中过省份
						//如果点击的不是选中的省删除选中的市
						if ($selected) {
						} else {
							$('#selectedCity').next('span').remove();
							$('#selectedCity').remove();
							$('#selectedCounty').remove();
							$('#selectedPlease').show();
						}
						$selectedProvince.replaceWith(selectedHtml);
					}
					$('#selectedProvince').css('color', '');
					$('#selectedCity').css('color', '#007aff');
					$('#selectedCounty').css('color', '');
				} else if (type === 'city') {
					var $selectedCity = $('#selectedCity');
					selectedHtml += '<span style="color:#007aff" id="selectedCity" value="' + itemNO + '" text="' + text + '">' + singleText + '</span>';
					if ($selectedCity.length === 0) {//未选中过市
						selectedHtml += '<span> / </span>';
						$(selectedHtml).insertBefore('#selectedPlease');
					} else {//已选中过市
						//如果点击的不是选中的省删除选中的市
						if ($selected) {
						} else {
							$('#selectedCounty').remove();
							$('#selectedPlease').show();
						}
						$selectedCity.replaceWith(selectedHtml);
					}
					$('#selectedProvince').css('color', '');
					$('#selectedCity').css('color', '');
					$('#selectedCounty').css('color', '#007aff');
				}
				bindSelectedEvent();
				//绑定item的click事件
				$("#addressSelectorActionSheet li.data-li").off("click").on("click", function () {
					checkItem($(this), boItemName, config, ja);
				});
				//滚动
				if ($selected) {//点击的是选中行，自动滚动
					var $checked = $('#addressSelectorActionSheetContent li[checked=true]');
					$("#addressSelector-mui-scroll-wrapper").animate({scrollTop: ($checked.position().top - 30 * 5)}, 200);
				} else {
					$("#addressSelector-mui-scroll-wrapper").animate({scrollTop: 0}, 200);
				}
			} else {//回填
				//存数据的值
				var $boItemName = $('#' + boItemName);
				$boItemName.val(itemNO);
				$("#" + boItemName + '_addressSelector' + "-popbox").popbox('close');
				if (config.type === '1') {//省
					$boItemName.attr('provinceValue', itemNO);
					$boItemName.attr('provinceSingleText', singleText);
					$boItemName.attr('provinceText', text);
					//显示的中文字
					$('#' + boItemName + '_addressSelector').val(singleText);
				} else if (config.type === '2') {//省/市
					$boItemName.attr('provinceValue', itemNO.substr(0, 2));
					$boItemName.attr('cityValue', itemNO);
					var provinceAddressByAdCode = getSingleAddressByAdCode(itemNO.substr(0, 2));
					$boItemName.attr('provinceSingleText', provinceAddressByAdCode);
					$boItemName.attr('citySingleText', singleText);
					$boItemName.attr('provinceText', getAddressByAdCode(itemNO.substr(0, 2)));
					$boItemName.attr('cityText', text);
					//显示的中文字
					$('#' + boItemName + '_addressSelector').val(provinceAddressByAdCode + "/" + singleText);
					//省回填字段
					if (config.provinceBackField) {
						$('#' + boItemName + '_addressSelectorProvince').val(itemNO.substr(0, 2));
						$('#' + config.provinceBackField).val(itemNO.substr(0, 2));
					}
				} else if (config.type === '3') {//省/市/县
					$boItemName.attr('provinceValue', itemNO.substr(0, 2));
					$boItemName.attr('cityValue', itemNO.substr(0, 4));
					$boItemName.attr('countyValue', itemNO);
					var provinceAddressByAdCode = getSingleAddressByAdCode(itemNO.substr(0, 2));
					$boItemName.attr('provinceSingleText', provinceAddressByAdCode);
					var cityAddressByAdCode = getSingleAddressByAdCode(itemNO.substr(0, 4));
					$boItemName.attr('citySingleText', cityAddressByAdCode);
					$boItemName.attr('countySingleText', singleText);
					$boItemName.attr('provinceText', getAddressByAdCode(itemNO.substr(0, 2)));
					$boItemName.attr('cityText', getAddressByAdCode(itemNO.substr(0, 4)));
					$boItemName.attr('countyText', text);
					//显示的中文字
					$('#' + boItemName + '_addressSelector').val(provinceAddressByAdCode + "/" + cityAddressByAdCode + "/" + singleText);
					//省回填字段
					if (config.provinceBackField) {
						$('#' + boItemName + '_addressSelectorProvince').val(itemNO.substr(0, 2));
						$('#' + config.provinceBackField).val(itemNO.substr(0, 2));
					}
					//市回填字段
					if (config.cityBackField) {
						$('#' + boItemName + '_addressSelectorCity').val(itemNO.substr(0, 4));
						$('#' + config.cityBackField).val(itemNO.substr(0, 4));
					}
				}
				//显示clear图标
				$('#' + boItemName + '_addressSelector').siblings('.clear').show();
				//触发blur事件(列表组件可能会在此事件内取值)
				$('#' + boItemName).trigger('blur');
				executeDynamicRule(boItemName, itemNO);
			}
		}

		$('#' + boItemName).data("config", config);
		$('#' + boItemName).data("ja", ja);
		$('#' + boItemName).off("change.render").on("change.render", function () {
			var newConfig = $('#' + boItemName).data("config");
			var newJa = $('#' + boItemName).data("ja");
			var type = "";
			var $boItem = $(this);
			var newVal = $boItem.val();
			if (newConfig.type === '1') {//省
				type = 'province';
				newVal = newVal.substr(0, 2);
			} else if (newConfig.type === '2') {//省/市
				type = 'city';
				newVal = newVal.substr(0, 4);
			} else if (newConfig.type === '3') {//省/市/县
				type = 'county';
			}
			var newText = getAddressByAdCode(newVal);
			var newSingleText = getSingleAddressByAdCode(newVal);
			checkItem($('<li type="' + type + '" value="' + newVal + '" text="' + newText + '"><span class="addr-title">' + newSingleText + '</span></li>'), boItemName, newConfig, newJa);
			executeDynamicRule(boItemName, newVal);
		});

		//绑定已选中的事件
		function bindSelectedEvent() {
			//选中的省点击事件
			$('#selectedProvince').off('click').on('click', function () {
				checkItem($('<li type="country"></li>'), boItemName, config, ja, $(this));
			});
			//选中的市点击事件
			$('#selectedCity').off('click').on('click', function () {
				var itemNO = $('#selectedProvince').attr('value');
				var text = $('#selectedProvince').attr('text');
				var singleText = $('#selectedProvince').text();
				//构造一个可被checkItem识别的jquery dom
				checkItem($('<li type="province" value="' + itemNO + '" text="' + text + '"><span class="addr-title">' + singleText + '</span></li>'), boItemName, config, ja, $(this));
			});
			//选中的县点击事件
			$('#selectedCounty').off('click').on('click', function () {
				var itemNO = $('#selectedCity').attr('value');
				var text = $('#selectedCity').attr('text');
				var singleText = $('#selectedCity').text();
				//构造一个可被checkItem识别的jquery dom
				checkItem($('<li type="city" value="' + itemNO + '" text="' + text + '"><span class="addr-title">' + singleText + '</span></li>'), boItemName, config, ja, $(this));
			});
			//请选择的点击事件
			$('#selectedPlease').off('click').on('click', function () {
				var $selectedCity = $('#selectedCity');
				var $selectedProvince = $('#selectedProvince');
				if ($selectedCity.length > 0) {//如果请选择是县的位置
					var itemNO = $selectedCity.attr('value');
					var text = $selectedCity.attr('text');
					var singleText = $selectedCity.text();
					//构造一个可被checkItem识别的jquery dom
					checkItem($('<li type="city" value="' + itemNO + '" text="' + text + '"><span class="addr-title">' + singleText + '</span></li>'), boItemName, config, ja);
				} else if ($selectedProvince.length > 0) {//如果请选择是市的位置
					var itemNO = $('#selectedProvince').attr('value');
					var text = $('#selectedProvince').attr('text');
					var singleText = $('#selectedProvince').text();
					//构造一个可被checkItem识别的jquery dom
					checkItem($('<li type="province" value="' + itemNO + '" text="' + text + '"><span class="addr-title">' + singleText + '</span></li>'), boItemName, config, ja);
				}
			});
		}
	},
	initUIFileCommonOp: function (boItemName) {
		//初始化
		if ($("#awsuiFile_" + boItemName + " .file_item .editor_panel").length > 0) {
			$("#awsuiFile_" + boItemName + " .file_item").hover(function (e) {
				$(this).find('.info_panel').css("display", "none");
				$(this).find('.editor_panel').css("display", "inline-block");
			}, function () {
				var addcommdId = $(this).find('.aws-form-ui-file-addComment').attr('id');
				var hideEditorFlag = false;
				if (addcommdId) {
					if ($("#" + (addcommdId.replace("img_", ''))).css('display') == 'none') {
						hideEditorFlag = true;
					}
				} else {
					hideEditorFlag = true;
				}
				if (hideEditorFlag) {
					$(this).find('.info_panel').css("display", "inline-block");
					$(this).find('.editor_panel').css("display", "none");
				}
				var historyPanel = $("div[data-id=history_pop" + boItemName + "_" + addcommdId + "]");
				if (historyPanel.length > 0) {
					historyPanel.remove();
				}
			});
		}
		var finda = $("#awsuiFile_" + boItemName + " .file_item .fancyboxgrouppreview").next().find('a');
		if (finda.length > 0) {
			finda.popBox({
				trigger: 'hover',
				position: 'right',
				content: function () {
					return UIInit.pictureFilePreviewElement($(this));
				}
			});
		}
		if ($("#isMobile").val() == "true") {
			$(".aws-form-ui-file-mobile-remove-btn a").off("tap").on('tap', function (e) {
				e.stopPropagation();
			});
			mui($('.mobileFileOperate_' + boItemName).parent().parent().parent()).off('tap', '.each-mobile-file-row').on('tap', '.each-mobile-file-row', function (e) {
				$(this).blur();
				mobileFileUI.openActionSheet(boItemName, $(this).find('.mobileFileOperate_' + boItemName));
				e.stopPropagation();
			});
		} else {
			var id = "awsuiFile_" + boItemName;
			initUploadFileNameCommentWidth(id);
		}
	},
	pictureFilePreviewElement: function (obj) {
		var picUrl = $(obj).parents(".file_item").find(".fancyboxgrouppreview").html();
		var html = "";
		html += '<img width="150" src="' + picUrl + '">';
		if (picUrl.indexOf("picturelogo_thum.jpg") != -1) {
			html += '<br/><a href="' + picUrl + '"  style="display:inline-block;padding:10px 0px 0px 0px;">下载图片</a>'
		}
		return html;
	},
	initUIComponentFile: function (boItemName, config) {// 附件上传
		if ($("#processInstId").val() == "") {
			return;
		}
		if ($.trim($("#" + boItemName).val()) && $("#" + boItemName).val().split('@@@@').length > 1 != '') {
			$("#download_btn_" + boItemName).show();
		} else {
			$("#download_btn_" + boItemName).hide();
		}
		if ($("#isMobile").val() != "true") {
			if ($("#labelauty_" + boItemName).length > 0) {
				$("#labelauty_" + boItemName).hide();
			}
			if ($("#groupname_" + boItemName + "_File").length > 0) {
				var opt = {width: 200};
				$("#groupname_" + boItemName + "_File").select2(opt);
				$("#groupname_" + boItemName + "_File").parent().width(200);
			}
			if ($("select[uid=securityLevelSelBo_" + boItemName + "]").length > 0) {
				var opt1 = {width: 108}
				$("select[uid=securityLevelSelBo_" + boItemName + "]").select2(opt1);
				$("select[uid=securityLevelSelBo_" + boItemName + "]").parent().width(108);
				setTimeout(function () {
					$("select[uid=securityLevelSelBo_" + boItemName + "]").next().css({
						width: '108px',
						marginRight: '15px'
					});
				}, 100);
			}
		}
		UIInit.initUIFileCommonOp(boItemName);
		$("#download_btn_" + boItemName).off('click').on('click', function () {
			var formFileIds = "";
			$("#awsuiFile_" + boItemName + " .file_item").each(function () {
				var name = $(this).attr('id');
				if (name != undefined) {
					formFileIds += name + ',';
				}
			});
			if (formFileIds.length > 0) {
				formFileIds = formFileIds.substring(0, formFileIds.length - 1);
			} else {
				$.simpleAlert(请选择要下载的文件);
				return false;
			}
			var params = {
				sid: $("#sid").val(),
				formFileIds: formFileIds
			};
			var url = './jd?cmd=CLIENT_UI_FILE_DOWNLOAD_BATCH_FILES';
			awsui.ajax.post(url, params, function (r) {
				if (r['result'] == 'ok') {
					var url = r.msg;
					if ($.browser.isIE8) {
						var targetUrlA = $("#targetUrlA-allDown");
						if ($("#targetUrlA-allDown").length == 0) {
							$("body").append("<iframe style='display:none;' id='targetUrlA-allDown'   ></iframe>")
							targetUrlA = $("#targetUrlA-allDown");
						}
						targetUrlA.attr('src', url);
					} else {
						window.open(url);
					}
					// $("#download_" + boItemName).attr('href', url);
					// $("#download_" + boItemName).trigger("click");
				}
			});
		});
		if (config) {
			var $ptd = $("#awsuiFile_" + boItemName).parent();
			$ptd = $ptd.is("span") ? $ptd.parent() : $ptd;
			$ptd.css({
				"overflow": "hidden",
				"overflow-x": "hidden",
				"overflow-y": "hidden"
			});
			var boDefId = config.boDefId;
			var filterFile;
			var accept;
			var waterMarkFontSize = 30;
			var waterMarkFontColor = 'white';
			var waterMarkPosition = 'rightbottom';
			var ifWaterOriginalDc = false;
			var first = [];
			var suf = "";
			var boId = $("#rowBoId").length > 0 ? $("#rowBoId").val() : $("#boId").val();
			var pre = "";
			var fileMaxSize = config.fileMaxSize;
			var fileCount = config.fileCount;
			var isMobile = $("#isMobile").val() == "true";
			$("#labelauty_" + boItemName).hide();//默认隐藏压缩和水印功能
			eval(boItemName + "_config_back = JSON.parse(JSON.stringify(config))");
			// 公共方法
			window.saveFile = function (fileName, fileSize, boItemName, boId, groupValue, fileValue, repositoryName, copyConfig) {
				if (eval(boItemName + "_config_back.albumExtList") && $.browser.isAWSMobilePortalApp) {
					var value = $("#" + boItemName).val();
					if (value) {
						value += ("@@@@" + fileName);
					} else {
						value = fileName;
					}
					$("#" + boItemName).val(value);
				}
				var cnt = $("textarea[id^=remark]").length + 1;
				//初始化保密级别默认值
				var securityLevelSel = 0;
				//不是三元的秘级
				var formFileSecurityCheck = true;
				try {
					if ($("#formFileSecurityCheck").length > 0) {
						formFileSecurityCheck = $("#formFileSecurityCheck").val() === "true";
					} else {
						formFileSecurityCheck = parent.$("#formFileSecurityCheck").val() === "true";
					}
				} catch (e) {
				}
				var isHighSecurity = false;
				if ($("#isHighSecurity").length > 0) {
					isHighSecurity = $("#isHighSecurity").val() === "true";
				} else {
					isHighSecurity = parent.$("#isHighSecurity").val() === "true";
				}
				//表单运行时刻
				if (!isHighSecurity && formRuntimeParam.isUIFileSecurityLevel) {
					securityLevelSel = autoDistinguishFileSecurityLevel(fileName, boItemName);
				} else {
					if ($("select[uid=securityLevelSelBo_" + boItemName + "]").length > 0) {
						securityLevelSel = $("select[uid=securityLevelSelBo_" + boItemName + "]").val();
						if (!$("select[uid=securityLevelSelBo_" + boItemName + "]").is(":visible")) {
							securityLevelSel = '0';
						}
					}
				}
				var groupName = "";
				if ($("#groupname_" + boItemName + "_File").length > 0) {
					groupName = $("#groupname_" + boItemName + "_File").val();//分类名
				}
				var extendsParams = "{'securityLevel':" + securityLevelSel + ",'groupName':'" + groupName + "'}";
				awsui.ajax.get("./w", {
					sid: $("#sid").val(),
					appId: $("#appId").val(),
					fileName: fileName,
					fileSize: fileSize,
					boItemName: boItemName,
					boId: boId,
					repositoryName: "!form-ui-file-",
					boDefId: boDefId,
					cnt: cnt,
					processInstId: $("#processInstId").val(),
					taskInstId: $("#taskInstId").val(),
					cmd: "CLIENT_UI_FILE_SAVE",
					extendsParam: extendsParams
				}, function (data, rs) {
					var fileId = $(data).attr("id");
					$.simpleAlert("close");
					var table;
					if ($("#isMobile").val() == 'true') {
						table = $("#awsuiFile_" + boItemName);
					} else {
						table = $("#awsuiFile_" + boItemName);
					}
					//先查一下表格里有没有重名的文件
					var isFind = false;
					var duplicateTr;
					//如果有分组 ，分组名不同也不用被覆盖
					if ($("#isMobile").val() == 'true') {
						if ($("#groupname_" + boItemName + "_File").length > 0) {
							table.find(".each-mobile-file-row").each(function () {
								var td = $(this);
								var name = td.find(".aws-form-file-mobile-url a span").text();
								var groupNameTmp = td.attr("groupname");
								if (name == fileName && groupNameTmp == groupName) {
									isFind = true;
									duplicateTr = td;
								}
							});
						} else {
							table.find(".each-mobile-file-row").each(function () {
								var td = $(this);
								var name = td.find(".aws-form-file-mobile-url a span").text();
								if (name == fileName) {
									isFind = true;
									duplicateTr = td;
								}
							});
						}
					} else {
						if ($("#groupname_" + boItemName + "_File").length > 0) {
							table.find(".filename_panel").each(function () {
								var td = $(this);
								var name = td.find("span.aws-form-ui-file-label").text();
								var groupNameTmp = td.parent().find('.info_panel span[groupname]').text();
								if (name == fileName && groupNameTmp == groupName) {
									isFind = true;
									duplicateTr = td.parent();
								}
							});
						} else {
							table.find(".filename_panel").each(function () {
								var td = $(this);
								var name = td.find("span.aws-form-ui-file-label").text();
								if (name == fileName) {
									isFind = true;
									duplicateTr = td.parent();
								}
							});
						}
					}
					if (duplicateTr) {
						duplicateTr.remove();
					}
					if (isFind) {
						$.simpleAlert(上传成功同名文件被覆盖, "ok");
					}
					if (table.find("#up_" + boItemName + "_File").length == 1) { // 移动端相册上传按钮在div里面
						$("#up_" + boItemName + "_File").before(data);
						if ($("#groupname_" + boItemName + "_File").length > 0) {
							//判断是否配置了文件分组
							AWSFile.sortFileByGroupName(boItemName);//上传成功后 对上传的文件进行下分组
						}
					} else {
						table.append(data);
						if ($("#up_" + boItemName + "_File").attr("manualSort") == "true") {
							//判断是否是手动排序 如果是手动排序进行处理
							var resultCount = table.find(".eachfiletr").length;
							table.find(".eachfiletr").each(function (i, ele) {
								$(ele).find("." + boItemName + "td").attr("rownumber", i + 1);
							});
							table.find("script").remove();
							var scrpitStr = "<script>AWSFile.renderFileSort('" + boItemName + "','" + resultCount + "');</script>";
							table.append(scrpitStr);
							//orderIndex重置
							AWSFile.renderFileOrderIndex(boItemName, resultCount);
							//排序箭头重置
							AWSFile.renderFileSort(boItemName, resultCount);
						}
					}
					UIInit.initUIFileCommonOp(boItemName);
					var fileval = $("#" + boItemName).val();
					if ($("#awsuiFile_" + boItemName).find(".file_item.eachfiletr").length > 1) {
						$("#download_btn_" + boItemName).show();
					} else {
						$("#download_btn_" + boItemName).hide();
					}
					if ($("#isMobile").val() != 'true') {
						var id = "awsuiFile_" + boItemName;
						initUploadFileNameCommentWidth(id);
					}
					if (rs == 'success' && !isFind) {
						$.simpleAlert(上传成功, "ok");
					}
					/**************************添加压缩水印功能*********************************/
					if (copyConfig.isCompressMark) {
						if (isMobile && copyConfig.uiType == "camera") {//手机拍照只水印
							AWSFile.addWaterMark(fileId, $("#appId").val(), boDefId, boItemName, fileName, copyConfig.waterMarkFontColor, copyConfig.waterMarkPosition, copyConfig.waterMarkFontSize, false, copyConfig.ifWaterOriginalDc);
						} else {
							var mark = $("#watermark_" + boItemName).prop("checked");
							var compress = $("#compress_" + boItemName).prop("checked");
							//先压缩再进行添加水印
							if (compress && mark) {
								var compressWidth = $("#compresswidth_" + fileId).val();
								var params = {
									sid: $("#sid").val(),
									uuId: fileId,
									appId: $("#appId").val(),
									fileName: fileName,
									boDefId: boDefId,
									boItemName: boItemName,
									compressWidth: copyConfig.compressWidth,
									waterMarkFontColor: copyConfig.waterMarkFontColor,
									waterMarkPosition: copyConfig.waterMarkPosition,
									waterMarkFontSize: copyConfig.waterMarkFontSize,
									ifWaterOriginalDc: copyConfig.ifWaterOriginalDc
								};
								var url = './jd?cmd=CLIENT_UI_FILE_COMPRESS_FILE';
								awsui.ajax.post(url, params, function (responseObject) {
									if (responseObject['result'] == 'ok') {
										if (!responseObject["data"]["isCloud"]) {
											var pictureLogoThumDownLoadUrl = responseObject["data"]["pictureLogoThumDownLoadUrl"];
											$("#img_" + fileId).attr("src", pictureLogoThumDownLoadUrl + "&v=" + new Date().getTime());
											$("#preview_a_" + fileId).attr("href", pictureLogoThumDownLoadUrl);
											$("#preview_a_" + fileId).html(pictureLogoThumDownLoadUrl);
											$("#preview_a_" + fileId).next().find("a").attr("href", pictureLogoThumDownLoadUrl);
											$($($("#" + fileId).children()[0]).children().children()[1]).attr('href', pictureLogoThumDownLoadUrl);
											if (isMobile != 'true') {
												$('a[rel=fancyboxgrouppreview]').fancybox({
													'transitionIn': 'none',
													'transitionOut': 'none',
													'titlePosition': 'over',
													'showNavArrows': 'true'
												});
												$.simpleAlert(图片压缩成功, "ok");
											}
											$(".is_compress" + fileId).text("已压缩");
										} else {
											$.simpleAlert(responseObject["data"]["msg"], "info");
										}
										//延迟执行
										setTimeout(function () {
											var url = './jd?cmd=CLIENT_UI_FILE_ADD_WATERMARK';
											awsui.ajax.post(url, params, function (responseObject) {
												if (responseObject['result'] == 'ok') {
													if (!responseObject["data"]["isCloud"]) {
														var pictureLogoThumDownLoadUrl = responseObject["data"]["pictureLogoThumDownLoadUrl"];
														$("#img_" + fileId).attr("src", pictureLogoThumDownLoadUrl + "&v=" + new Date().getTime());
														$("#preview_a_" + fileId).attr("href", pictureLogoThumDownLoadUrl);
														$("#preview_a_" + fileId).html(pictureLogoThumDownLoadUrl);
														$("#preview_a_" + fileId).next().find("a").attr("href", pictureLogoThumDownLoadUrl);
														$("#img_" + fileId).parent().parent().parent().find("a[rel=fancyboxgroup]").attr("href", pictureLogoThumDownLoadUrl);
														$($($("#" + fileId).children()[0]).children().children()[1]).attr('href', pictureLogoThumDownLoadUrl);
														if (isMobile != 'true') {
															$('a[rel=fancyboxgrouppreview]').fancybox({
																'transitionIn': 'none',
																'transitionOut': 'none',
																'titlePosition': 'over',
																'showNavArrows': 'true'
															});
															$.simpleAlert(水印添加成功, "ok");
														}
														var oldTitleTxt = $("#" + fileId).find("a[rel=fancyboxgroup]").find("span").attr("title");
														if (oldTitleTxt == undefined) {
															oldTitleTxt = $("#" + fileId).find("a[rel=fancyboxgroup]").find("span").attr("awsui-qtip");
														}
														var newTxt = fileName + "&nbsp;&nbsp;有水印&nbsp;&nbsp;已压缩";
														$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").removeAttr("title");
														$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").removeAttr("awsui-qtip");
														$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").attr("awsui-qtip", newTxt);
														$(".is_mark" + fileId).text(有水印);
													} else {
														$.simpleAlert(responseObject["data"]["msg"], "info");
													}
												} else {
													$.simpleAlert(responseObject['msg'], responseObject['result']);
												}
											}, 'json');
										}, 1);
									} else {
										$.simpleAlert(responseObject['msg'], responseObject['result']);
									}
								}, 'json');
							} else if (compress) {//压缩
								$(".is_compress" + fileId).text(已压缩);
								var oldTitleTxt = $("#" + fileId).find("a[rel=fancyboxgroup]").find("span").attr("title");
								if (oldTitleTxt == undefined) {
									oldTitleTxt = $("#" + fileId).find("a[rel=fancyboxgroup]").find("span").attr("awsui-qtip");
								}
								var newTxt = fileName + "&nbsp;&nbsp;已压缩";
								$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").removeAttr("title");
								$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").removeAttr("awsui-qtip");
								$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").attr("awsui-qtip", newTxt);
								AWSFile.compressFile(fileId, $("#appId").val(), boDefId, boItemName, fileName, false);//添加压缩
							} else if (mark) {
								//水印
								$(".is_mark" + fileId).text(有水印);
								var oldTitleTxt = $("#" + fileId).find("a[rel=fancyboxgroup]").find("span").attr("title");
								if (oldTitleTxt == undefined) {
									oldTitleTxt = $("#" + fileId).find("a[rel=fancyboxgroup]").find("span").attr("awsui-qtip");
								}
								var newTxt = fileName + "&nbsp;&nbsp;有水印";
								$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").removeAttr("title");
								$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").removeAttr("awsui-qtip");
								$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").attr("awsui-qtip", newTxt);
								AWSFile.addWaterMark(fileId, $("#appId").val(), boDefId, boItemName, fileName, copyConfig.waterMarkFontColor, copyConfig.waterMarkPosition, copyConfig.waterMarkFontSize, false, copyConfig.ifWaterOriginalDc);//添加水印
							}
						}
					}
				});
			}
			if (config.uiType == "list") {
				var second = [];
				var ext = config.uiSetting.officeExtList;
				var exts = ext.split(",");
				var realValue = "";
				// 文本类附件
				for (var i = 0; i < exts.length; i++) {
					pre = "(*." + exts[i] + ")," + pre;
					suf = "*." + exts[i] + ";" + suf;
				}
				if (suf.endWith(";")) {
					suf = suf.substring(0, suf.length - 1);
				}
				if (pre.endWith(",")) {
					pre = pre.substring(0, pre.length - 1);
				}
				second.push("Documents " + pre);
				second.push(suf);
				first.push(second);
				filterFile = first;
			} else if (config.albumExtList) {// 图片类附件
				var second = [];
				var ext = config.albumExtList;
				var exts = ext.split(",");
				var realValue = "";
				for (var i = 0; i < exts.length; i++) {
					pre = "*." + exts[i] + ";" + pre;
					accept = "image/" + exts[i] + "," + accept;
				}
				if (accept) {
					accept = accept.replace('undefined', '');
				}
				var ua = navigator.userAgent.toLowerCase();
				// 微信端使用具体类型导致无法识别，改为image/*
				if (ua.indexOf('android') > 0 && ua.indexOf('wechat') > 0 && ua.indexOf('wxwork') == -1) {
					accept = "image/*";
				}
				if (pre.endWith(",")) {
					pre = pre.substring(0, pre.length - 1);
				}
				second.push("Images (" + pre + ")");
				second.push(pre);
				first.push(second);
				filterFile = first;
				if (config.waterMarkFontColor) {
					waterMarkFontSize = config.waterMarkFontSize;
					waterMarkFontColor = config.waterMarkFontColor;
					waterMarkPosition = config.waterMarkPosition;
				}
				if (config.ifWaterOriginalDc) {
					ifWaterOriginalDc = config.ifWaterOriginalDc;
				}
				// if (config.isCompressMark && !isMobile) $("#labelauty_" + boItemName).show();//显示压缩和水印功能
			} else if (config.anyFile) {
				var second = [];
				var ext = config.uiSetting.anyFileExtList;
				if (ext) {
					var exts = ext.split(",");
					var realValue = "";
					// 文本类附件
					for (var i = 0; i < exts.length; i++) {
						pre = "(*." + exts[i] + ")," + pre;
						suf = "*." + exts[i] + ";" + suf;
					}
					if (suf.endWith(";")) {
						suf = suf.substring(0, suf.length - 1);
					}
					if (pre.endWith(",")) {
						pre = pre.substring(0, pre.length - 1);
					}
					second.push("Documents " + pre);
					second.push(suf);
					first.push(second);
					filterFile = first;
				} else {
					filterFile = [[]];
				}
			} else if (isMobile && config.uiType == "camera") {
				if (config.waterMarkFontColor) {
					waterMarkFontSize = config.waterMarkFontSize;
					waterMarkFontColor = config.waterMarkFontColor;
					waterMarkPosition = config.waterMarkPosition;
				}
				if (config.ifWaterOriginalDc) {
					ifWaterOriginalDc = config.ifWaterOriginalDc;
				}
				/** 微信拍照开始 **/
				if (cameraType == "WX") {
					$("#up_" + boItemName + "_File").off("tap").on("tap", function () {
						var value = $("#" + boItemName).val();
						if (config.fileCount && config.fileCount != "0" && value && value.split("@@@@").length >= config.fileCount) {
							$.simpleAlert(上传文件总数不允许超过 + config.fileCount, "info");
							return;
						}
						var wxApi = wx;
						if ($("#isMainForm").val() == "false") {
							wxApi = parent.wx;
						}
						//异步上传图片到微信服务器
						var syncUpload = function (localIds) {
							var localId = localIds.shift();
							wxApi.uploadImage({
								localId: localId,
								isShowProgressTips: 1,
								success: function (res) {
									var serverId = res.serverId; // 返回图片的服务器端ID
									var fileName = localId.substr(localId.lastIndexOf('/') + 1);
									if (fileName.indexOf(".") == -1) {//没有后缀
										fileName = fileName + ".jpg";
									}
									var groupValue = {
										boItemName: boItemName,
										processInstId: $("#processInstId").val(),
										taskInstId: $("#taskInstId").val(),
										boId: boId,
										boDefId: boDefId
									};
									awsui.ajax.request({
										type: "POST",
										url: "./jd",
										dataType: "json",
										data: {
											sid: $("#sid").val(),
											appId: $("#appId").val(),
											cmd: "CLIENT_UI_FILE_UPLOAD_WX",
											fileName: fileName,
											groupValue: awsui.encode(groupValue),
											fileValue: boItemName,
											timeWaterFlag: config.timeWaterFlag,//是否添加时间水印
											serverId: serverId,
											corpId: corpId,
											agentId: agentId
										},
										success: function (r) {
											var fileSize = 0;
											window.saveFile(fileName, fileSize, boItemName, boId, null, null, null, config);
											var value = $("#" + boItemName).val();
											if (value) {
												value += ("@@@@" + fileName);
											} else {
												value = fileName;
											}
											$("#" + boItemName).val(value);
										},
										error: function (r) {
											alert("上传图片失败");
										}
									});
								},
								error: function () {
									alert("上传图片失败");
								}
							});
						};
						wxApi.chooseImage({
							count: 1, // 默认9
							sizeType: ['original'], // 可以指定是原图还是压缩图，默认二者都有
							sourceType: ['camera'], // 可以指定来源是相册还是相机，默认二者都有
							success: function (res) {
								syncUpload(res.localIds);
							}
						});
					});
					return;
				} else if (cameraType == "DD") {
					/** 钉钉拍照开始 **/
					ddDoConfig('FILE uploadImage'); // 钉钉鉴权
					$("#up_" + boItemName + "_File").off("tap").on("tap", function () {
						var value = $("#" + boItemName).val();
						if (config.fileCount && config.fileCount != "0" && value && value.split("@@@@").length >= config.fileCount) {
							$.simpleAlert(上传文件总数不允许超过 + config.fileCount, "info");
							return;
						}
						dd.ready(function () {
							dd.biz.util.uploadImageFromCamera({
								compression: true,
								quality: 50,
								resize: 50,
								onSuccess: function (r) {
									$.simpleAlert("正在上传,请稍后", "loading");//
									var imgUrl = r[0];
									var boDefId = config.boDefId;
									var boId = $("#rowBoId").length > 0 ? $("#rowBoId").val() : $("#boId").val();
									var fileName = imgUrl.substr(imgUrl.lastIndexOf('/') + 1);
									var groupValue = {
										boItemName: boItemName,
										processInstId: $("#processInstId").val(),
										taskInstId: $("#taskInstId").val(),
										boId: boId,
										boDefId: boDefId
									};
									awsui.ajax.request({
										type: "POST",
										url: "./jd",
										dataType: "json",
										data: {
											sid: $("#sid").val(),
											appId: $("#appId").val(),
											cmd: "CLIENT_UI_FILE_UPLOAD_DD",
											fileName: fileName,
											groupValue: awsui.encode(groupValue),
											fileValue: boItemName,
											timeWaterFlag: config.timeWaterFlag,//是否添加时间水印
											serverId: imgUrl
										},
										success: function (r) {
											var fileSize = 0;
											window.saveFile(fileName, fileSize, boItemName, boId, null, null, null, config);
											var value = $("#" + boItemName).val();
											if (value) {
												value += ("@@@@" + fileName);
											} else {
												value = fileName;
											}
											$("#" + boItemName).val(value);
										},
										error: function (r) {
											alert("上传图片失败");
										}
									});
								},
								onFail: function (err) {
									//alert(JSON.stringify(err));
								}
							});
						});
					});
					return;
				} else if (cameraType == "WELINK") {
					$("#up_" + boItemName + "_File").off("tap").on("tap", function () {
						var value = $("#" + boItemName).val();
						if (config.fileCount && config.fileCount != "0" && value && value.split("@@@@").length >= config.fileCount) {
							$.simpleAlert(上传文件总数不允许超过 + config.fileCount, "info");
							return;
						}
						var newGroupValue = {
							boItemName: boItemName,
							processInstId: $("#processInstId").val(),
							taskInstId: $("#taskInstId").val(),
							boId: boId,
							boDefId: boDefId
						};
						var isShowProgress = true;
						$("#up_" + boItemName + "_File").upfile({
							sid: $("#sid").val(),
							appId: $("#appId").val(),
							groupValue: awsui.encode(newGroupValue), //boId, // $("#"+name).val(),boId
							fileValue: boItemName, //boItemId
							numLimit: fileCount,
							sizeLimit: parseInt(fileMaxSize) * 1024 * 1024,
							repositoryName: "!form-ui-file-",
							filesToFilter: filterFile,
							accept: accept,
							fileDomId: boItemName,
							boId: boId,
							capture: "camera",
							isShowProgress: isShowProgress,
							saveFile: window.saveFile,
							config: config,
							complete: function (rs) {
								//$.simpleAlert("正在上传,请稍等", "loading");
							}
						});
					});
					return;
				}
				/** 钉钉拍照结束 **/
				if ($.browser.isAWSMobilePortalApp) {
					/** cordova拍照开始 **/
					//准备硬件
					document.addEventListener('deviceready', onDeviceReady, false);

					function onDeviceReady() {
						pictureSource = navigator.camera.PictureSourceType;
						destinationType = navigator.camera.DestinationType;
						$("#up_" + boItemName + "_File").off("click").on("click", capturePhoto);

						function capturePhoto() {
							var value = $("#" + boItemName).val();
							if (config.fileCount && config.fileCount != "0" && value && value.split("@@@@").length >= config.fileCount) {
								$.simpleAlert(上传文件总数不允许超过 + config.fileCount, "info");
								return;
							}
							if (!navigator.camera) {
								alert("Camera API not supported", "Error");
								return;
							}
							navigator.camera.getPicture(onPhotoDataSuccess, onFail, {
								quality: 50,
								destinationType: Camera.DestinationType.FILE_URI,
								timeWaterFlag: config.timeWaterFlag
							});
						}

						function onFail(message) {
							if (message.indexOf("Camera cancelled") > -1) {
								return;
							}
							if (message.indexOf("no image selected") > -1) {
								return;
							}
							alert('Response: ' + message);
						}

						// 返回拍照数据
						function onPhotoDataSuccess(imageURI) {
							var boDefId = config.boDefId;
							var boId = $("#rowBoId").length > 0 ? $("#rowBoId").val() : $("#boId").val();
							var newGroupValue = {
								boItemName: boItemName,
								processInstId: $("#processInstId").val(),
								taskInstId: $("#taskInstId").val(),
								boId: boId,
								boDefId: boDefId
							};
							var options = new FileUploadOptions();
							options.fileKey = "file";
							options.fileName = imageURI.substr(imageURI.lastIndexOf('/') + 1);
							//上传参数
							var params = {};
							params.appId = $("#appId").val();
							params.sid = $("#sid").val();
							params.groupValue = awsui.encode(newGroupValue);
							params.fileValue = boItemName;
							params.repositoryName = "!form-ui-file-";
							params.timeWaterFlag = config.timeWaterFlag;//是否添加时间水印
							options.params = params;
							var ft = new FileTransfer();
							//上传地址
							var SERVER = getUploadDestination() + "appId=" + params.appId + "&sid=" + params.sid + "&groupValue=" + params.groupValue + "&fileValue=" + params.fileValue + "&repositoryName=" + params.repositoryName;
							ft.upload(imageURI, encodeURI(SERVER), success, fail, options);
						}
					}

					//上传成功
					var success = function (r) {
						var response = jQuery.parseJSON(r.response);
						var files = response.files;
						var fileName = files.name;
						var fileSize = files.size;
						saveFile(fileName, fileSize, boItemName, boId, null, null, null, config);
						var value = $("#" + boItemName).val();
						if (value) {
							value += ("@@@@" + fileName);
						} else {
							value = fileName;
						}
						$("#" + boItemName).val(value);
						// console.log("上传成功! Code = " + r.responseCode);
					};
					//上传失败
					var fail = function (error) {
						alert("上传失败! Code = " + error.code);
					};
					var getUploadDestination = function () {
						var url = document.URL;
						var ret = "uf";
						if (url && url.indexOf("/r/") != -1) {
							ret = url.substring(0, url.indexOf("/r/")) + "/r/uf";
						}
						var finalUrl = ret + "?";
						return finalUrl;
					};
					return;
				} else {
					// 手机浏览器中处理
					$("#up_" + boItemName + "_File").off("tap").on("tap", function () {
						var value = $("#" + boItemName).val();
						if (config.fileCount && config.fileCount != "0" && value && value.split("@@@@").length >= config.fileCount) {
							$.simpleAlert(上传文件总数不允许超过 + config.fileCount, "info");
							return;
						}
						var newGroupValue = {
							boItemName: boItemName,
							processInstId: $("#processInstId").val(),
							taskInstId: $("#taskInstId").val(),
							boId: boId,
							boDefId: boDefId
						};
						var isShowProgress = true;
						$("#up_" + boItemName + "_File").upfile({
							sid: $("#sid").val(),
							appId: $("#appId").val(),
							groupValue: awsui.encode(newGroupValue), //boId, // $("#"+name).val(),boId
							fileValue: boItemName, //boItemId
							numLimit: fileCount,
							sizeLimit: parseInt(fileMaxSize) * 1024 * 1024,
							repositoryName: "!form-ui-file-",
							filesToFilter: filterFile,
							accept: accept,
							fileDomId: boItemName,
							boId: boId,
							capture: "camera",
							isShowProgress: isShowProgress,
							config: config,
							saveFile: window.saveFile,
							complete: function (rs) {
								//$.simpleAlert("正在上传,请稍等", "loading");
							}
						});
					});
					return;
				}
			}
			/**手机拍照结束**/
			var newGroupValue = {
				boItemName: boItemName,
				processInstId: $("#processInstId").val(),
				taskInstId: $("#taskInstId").val(),
				boId: boId,
				boDefId: boDefId
			};
			var isShowProgress = true;
			var isMobile = $("#isMobile").val();
			if (isMobile == "true" || isMobile == true) {
				isShowProgress = false;
			}
			var counter = 0;
			if (config.albumExtList && $.browser.isAWSMobilePortalApp) {
				var value = $("#" + boItemName).val();
				var hasFiles = 0;
				if (config.fileCount && config.fileCount != "0") {
					if (value) {
						hasFiles = value.split("@@@@").length;
					}
					$("#" + boItemName).attr('fileCount', config.fileCount);
					hasFiles = config.fileCount - hasFiles;
				}
				var getUploadDestination = function () {
					var url = document.URL;
					var ret = "uf";
					if (url && url.indexOf("/r/") != -1) {
						ret = url.substring(0, url.indexOf("/r/")) + "/r/uf";
					}
					var finalUrl = ret + "?";
					return finalUrl;
				};
				//上传参数
				var params = {};
				params.appId = $("#appId").val();
				params.sid = $("#sid").val();
				params.groupValue = awsui.encode(newGroupValue);
				params.fileValue = boItemName;
				params.repositoryName = "!form-ui-file-";
				var SERVER = getUploadDestination() + "appId=" + params.appId + "&sid=" + params.sid + "&groupValue=" + params.groupValue + "&fileValue=" + params.fileValue + "&repositoryName=" + params.repositoryName;
				var datas = {
					appId: $("#appId").val(),
					SERVER: encodeURI(SERVER),
					numLimit: hasFiles,//文件个数  0 不限制
					sizeLimit: parseInt(fileMaxSize) * 1024 * 1024,//文件大小
					timeLimit: config.timeLimit,//时间限制
					timeWaterFlag: config.timeWaterFlag,//是否添加时间水印
					boItemName: boItemName,
					boId: boId,
					groupValue: awsui.encode(newGroupValue),
					fileValue: boItemName,
					repositoryName: "!form-ui-file-"
				};
				$("#up_" + boItemName + "_File").off("tap").on("tap", function () {
					awsWebview.uploadPhoto(datas);
				});
			} else if (window.dd && (isMobile == "true" || isMobile == true)) {
				/** 钉钉拍照开始 **/
				ddDoConfig('FILE upfile'); // 钉钉鉴权
				$("#up_" + boItemName + "_File").off("tap click").on("tap click", function () {
					var value = $("#" + boItemName).val();
					if (config.fileCount && config.fileCount != "0" && value && value.split("@@@@").length >= config.fileCount) {
						$.simpleAlert(上传文件总数不允许超过 + config.fileCount, "info");
						return;
					}
					dd.ready(function () {
						dd.biz.util.uploadImage({
							compression: true,
							quality: 50,
							resize: 50,
							onSuccess: function (r) {
								$.simpleAlert("正在上传,请稍后", "loading");//
								var imgUrl = r[0];
								var boDefId = config.boDefId;
								var boId = $("#rowBoId").length > 0 ? $("#rowBoId").val() : $("#boId").val();
								var fileName = imgUrl.substr(imgUrl.lastIndexOf('/') + 1);
								var groupValue = {
									boItemName: boItemName,
									processInstId: $("#processInstId").val(),
									taskInstId: $("#taskInstId").val(),
									boId: boId,
									boDefId: boDefId
								};
								awsui.ajax.request({
									type: "POST",
									url: "./jd",
									dataType: "json",
									data: {
										sid: $("#sid").val(),
										appId: $("#appId").val(),
										cmd: "CLIENT_UI_FILE_UPLOAD_DD",
										fileName: fileName,
										groupValue: awsui.encode(groupValue),
										fileValue: boItemName,
										timeWaterFlag: config.timeWaterFlag,//是否添加时间水印
										serverId: imgUrl
									},
									success: function (r) {
										var fileSize = 0;
										window.saveFile(fileName, fileSize, boItemName, boId, null, null, null, config);
										var value = $("#" + boItemName).val();
										if (value) {
											value += ("@@@@" + fileName);
										} else {
											value = fileName;
										}
										$("#" + boItemName).val(value);
									},
									error: function (r) {
										alert("上传图片失败");
									}
								});
							},
							onFail: function (err) {
								//alert(JSON.stringify(err));
							}
						});
					});
				});
				return;
			} else {
				$("#up_" + boItemName + "_File").upfile({
					sid: $("#sid").val(),
					appId: $("#appId").val(),
					groupValue: awsui.encode(newGroupValue), //boId, // $("#"+name).val(),boId
					fileValue: boItemName, //boItemId
					numLimit: fileCount,
					sizeLimit: parseInt(fileMaxSize) * 1024 * 1024,
					repositoryName: "!form-ui-file-",
					filesToFilter: filterFile,
					accept: accept,
					fileDomId: boItemName,
					boId: boId,
					cloudDCEnabled: true,
					cloudDCBut: '<a id="up_FUJIAN_File" class="button blue" title="" style="margin-bottom:6px;">' + 云文档 + '</a>',
					isShowProgress: isShowProgress,
					saveFile: window.saveFile,
					config: config,
					complete: function (rs) {
						//$.simpleAlert("正在上传,请稍等", "loading");
					}
				});
			}
			//PC表单时再进行处理
			if (isMobile == false || isMobile == "false") {
				if ($('a[rel=fancyboxgroup]').length == 0) {
					return;
				}
				$('a[rel=fancyboxgroup]').fancybox({
					'transitionIn': 'none',
					'transitionOut': 'none',
					'titlePosition': 'over',
					'showNavArrows': 'true'
				});
				if ($('a[rel=fancyboxgrouppreview]').length == 0) {
					return;
				}
				$('a[rel=fancyboxgrouppreview]').fancybox({
					'transitionIn': 'none',
					'transitionOut': 'none',
					'titlePosition': 'over',
					'showNavArrows': 'true'
				});
				$('.compressFlag').check();
				$('.waterMarkFlag').check();
				$('.compressFlag').on('ifChanged', function () {
					var checked = $(this).prop('checked');
					if (checked) {
						$(this).parent().next().show();
					} else {
						$(this).parent().next().hide();
					}
				});
				$('.waterMarkFlag').on('ifChanged', function () {
					var checked = $(this).prop('checked');
					if (checked) {
						$(this).parent().next().show();
					} else {
						$(this).parent().next().hide();
					}
				});
			}
		}
	}
};

function ddDoConfig(uiType, readyFn) {
	var ddUrl = window.location.href;
	ddUrl = ddUrl.replace(/prevFormItemDefId=%7C/, 'prevFormItemDefId=|').replace(/prevBoId=%7C/, 'prevBoId=|');
	$.ajax({
		type: 'POST',
		dataType: 'json',
		url: "./jd",
		async: false,
		data: {
			cmd: $("#isYijingCloud").val() == "true" ? "com.actionsoft.apps.dingding.yijing_getconfig" : "com.actionsoft.apps.dingding_getconfig",
			url: ddUrl,
			corpId: (typeof ddCorpId == "undefined") ? "" : ddCorpId,
			agentId: ddAgentId
		},
		success: function (r, status, xhr) {
			if (r.result == "ok") {
				var config = r.data;
				if (typeof corpId != "undefined") {
					corpId = config.corpId;
				}
				dd.config({
					agentId: config.agentId,
					corpId: config.corpId,
					timeStamp: config.timeStamp,
					nonceStr: config.nonceStr,
					signature: config.signature,
					jsApiList: [
						'device.geolocation.get',
						'biz.util.uploadImage',
						'biz.util.uploadImageFromCamera'
					]//鉴权不能多次重复调用，统一添加
				});
				dd.error(function (err) {
					alert('[' + uiType + ']ddDoConfig-error: ' + JSON.stringify(err));
				});
				if (readyFn) {
					dd.ready(readyFn);
				}
			} else {
				alert('[' + uiType + ']ddDoConfig-getsign no token: ' + JSON.stringify(r));
			}
		},
		error: function (xhr, errorType, error) {
			alert('[' + uiType + ']ddDoConfig-getsign err: ' + JSON.stringify(xhr));
		}
	});
}

//华为云welink鉴权
function weLinkDoConfig(uiType, readyFn) {
	$.ajax({
		type: 'GET',
		url: "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.welink.yijing_getconfig",
		async: false,
		success: function (r, status, xhr) {
			if (r.result == "ok") {
				var config = r.data;
				HWH5.config({
					appId: config.appId,
					timestamp: config.timeStamp,
					noncestr: config.nonceStr,
					signature: config.signature,
					jsApiList: [
						'getLocation',
						'uploadImage',
						'chooseImage'
					]//鉴权不能多次重复调用，统一添加
				});
				HWH5.error(function (err) {
					alert('1[' + uiType + ']weLinkDoConfig-error: ' + JSON.stringify(err));
				});
				if (readyFn) {
					HWH5.ready(readyFn);
				}
			} else {
				alert('[' + uiType + ']weLinkDoConfig-getsign no token: ' + JSON.stringify(r));
			}
		},
		error: function (xhr, errorType, error) {
			alert('[' + uiType + ']weLinkDoConfig-getsign err: ' + JSON.stringify(xhr));
		}
	});
}

/**
 * UI组件的级联相关
 */
var UICascate = {
	init: function () {
	},
	ComboBox: function (sourceName, targetName, config) {
		var lastTargetName = targetName[targetName.length - 1].replace("$", "");
		$("#" + lastTargetName).bind("change", function () {
			var fieldValue = {};
			for (var i = 0; i < targetName.length; i++) {
				var fieldName = targetName[i].replace("$", "");
				fieldValue[fieldName] = $("#" + fieldName).val();
			}
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				dataType: "json",
				data: {
					sid: $("#sid").val(),
					cmd: "CLIENT_UI_COMBOBOX_CASCATE",
					config: awsui.encode(config),
					fieldValue: awsui.encode(fieldValue)
				},
				success: function (json) {
					$("#" + sourceName).html("");
					for (var i = 0; i < json.length; i++) {
						$("#" + sourceName).append("<option value='" + json[i].value + "'>" + json[i].label + "</option>");
					}
					if (json.length > 0) {
						$("#" + sourceName).next().remove();
						$("#" + sourceName).removeData("awsui.customSelect");
						$("#" + sourceName).customSelect();
					}
				}
			});
		});
	}
};
/**
 * UI组件的校验相关
 */
var UIValidate = {
	validateInfo: {},
	transformationCommonGridInfo: function () {
		var that = this;
		var keyMap = {};
		$(".CheckIsNullable").each(function () {
			var boName = $(this).attr("boname");
			var rowIndx = $(this).attr("rowindx");
			if (that.boKeyLable == null) {
				that.boKeyLable = {};
			}
			if (!that.boKeyLable[boName]) {
				that.boKeyLable[boName] = $(this).attr("bolabel");
			}
			var domId = keyMap[boName];
			if (!domId) {
				domId = "GridContent-" + $(this).attr("formitemdefid") + "-Div";
				domId = keyMap[boName] = $("#" + domId).length > 0 ? domId : ("GridContent-" + $(this).attr("formitemdefid"));
			}
			var array = JSON.parse($(this).text());
			for (var i = 0, size_i = array.length; i < size_i; i++) {
				var arrayElement = array[i];
				that.pushInfo({
					itemName: arrayElement.name,
					tableName: boName,
					domId: domId,
					isBreak: true,
					msg: "第" + parseInt(rowIndx) + "行[" + arrayElement.title + "]字段" + 不允许为空
				});
			}
		});
	},
	pushInfo: function (obj) {
		var tbName = obj.tableName == null || obj.tableName == "" ? "main" : obj.tableName;
		var arrs = this.validateInfo[tbName];
		if (!arrs) {
			arrs = this.validateInfo[tbName] = [];
		}
		var msg = obj.msg;
		var boItemName = obj.itemName;
		if (boItemName && dynamicRule) {
			var boName = $("#boDefName").length > 0 ? $("#boDefName").val() : "";
			if (dynamicRule.requiredTooltip[tbName + "." + boItemName] && $("#" + boItemName + "_Readonly").length > 0) {
				msg = dynamicRule.requiredTooltip[tbName + "." + boItemName];
			}
		}
		obj.msg = msg;
		arrs.push(obj);
	},
	hasBreakCheckInfo: function (boDefName) {
		for (var k in this.validateInfo) {
			if (this.isBreakByTableName(k)) {
				return true;
			}
		}
		return false;
	},
	isBreakByTableName: function (boDefName) {
		var infos = this.validateInfo[boDefName];
		if (infos) {
			var isSaveRequired = $("#isSaveRequired").val() == "true";
			for (var i = 0, size_i = infos.length; i < size_i; i++) {
				var info = infos[i];
				if (info.isBreak) {
					if (!isSaveRequired && info.checkNull) {
						//如果保存不校验空则不中断
						continue;
					}
					return true;
				}
			}
		}
		return false;
	},
	clearInfo: function () {
		$(".aws-error-msg").removeClass("keepLive");
		this.validateInfo = {};
	},
	alertInfo: function (type, obj) {
		obj = obj ? obj : {};
		this.tooltipQueues = [];
		//var isSaveRequired = $("#isSaveRequired").val() == "true";
		var isSaveRequired = $("#isMainForm").val() == "false" ? true : $("#isSaveRequired").val() == "true";
		var notification = $("#isMobile").val() == "true"; // 中断提示类型
		var that = this;
		if (this.boKeyLable == null) {
			this.boKeyLable = {}
			this.boKeyLable[$("#boDefName").val()] = $("#boDefTitle").length > 0 ? $("#boDefTitle").val() : $("#boDefName").val();
			var that = this;
			$("input[id^='AWSGridBoDefName-']").each(function () {
				that.boKeyLable[$(this).val()] = $("#AWSGridBoDefTitle-" + $(this).attr("id").replace("AWSGridBoDefName-", "")).val()
			});
		}
		var isBreak = type != "info";
		var tooltip = $('body').tooltip();
		tooltip.closeAll();
		var buildMsg = function (infos, isMain) {
			var msgs = [];
			var subMsgsTypeInfo = [];
			var subMsgsTypeInfoMap = {};
			for (var i = 0, size_i = infos.length; i < size_i; i++) {
				var info = infos[i];
				if (isBreak == info.isBreak) {
					if (isMain) {
						var target = that.getMainFormBoItem(info.itemName);
						if (target != null && target.length == 0) {
							continue;
						}
						//主表隐藏的不校验
						if (target.parents().find(".aws-form-ux-accordion-content").length == 0 && $("#" + info.itemName + "_slider_div").length == 0 && target.parents().find(".aws-form-ux-tab-content").length == 0 && (target.css("display") == 'none' || target.is(":hidden"))) {
							if (info.type == "length") { //校验长度
								info.hidden = true;
							} else {
								continue;
							}
						}
					} else {
						var $table = $("#" + info.tableName);
						if ($table.length > 0) {
							if (!UIValidate.isOriginShow($table)) {
								//判断子表 是否隐藏
								continue;
							} else if ($table.is(":hidden")) {
								//如果被tab页签或手风琴隐藏的情况
							}
						}
					}
					if (!isSaveRequired && !obj.isTransact && info.checkNull) {
						//保存不校验为空
						continue;
					}
					//自定义的提示方式(仅主表)
					if (isMain) {
						if (window.customUITooltip != undefined && typeof (window.customUITooltip) == "function") {
							window.customUITooltip(target, info.msg, info.itemName);
						} else {
							if (!notification) {
								that.tooltipQueues.push({
									info: info,
									msg: info.msg
								})
							}
						}
						msgs.push(info.msg);
					} else {
						//提示归类
						var boItemName = "";
						var key = info.msg.replace(/\[(.*?)\]/, function () {
							boItemName = arguments[1];
							return "[:validate-boItemName]"
						});
						if (subMsgsTypeInfoMap[key]) {
							subMsgsTypeInfoMap[key].push(boItemName);
						} else {
							subMsgsTypeInfo.push(key);
							subMsgsTypeInfoMap[key] = [boItemName];
						}
					}
				}
			}
			//子表归类
			for (var i = 0, size_i = subMsgsTypeInfo.length; i < size_i; i++) {
				var key = subMsgsTypeInfo[i], objs = subMsgsTypeInfoMap[key];
				var itemName = "";
				for (var j = 0, size_j = objs.length; j < size_j; j++) {
					var objk = objs[j];
					if (j > 0) {
						itemName += "、";
					}
					itemName += objk;
				}
				msgs.push(key.replace("[:validate-boItemName]", "[" + itemName + "]"));
			}
			return msgs;
		}
		var msgAll = [], msgGrid = [];
		var mainTableName = $("#boDefName").val();
		var mainName = $("#boDefName").val();
		var isRemove = true;
		for (var k in this.validateInfo) {
			var tableLable = this.boKeyLable[k];
			var isMain = mainTableName == k || k == "main";
			var tableMsg = buildMsg(this.validateInfo[k], isMain);
			if (tableMsg === false) {
				//单个提示
				return false;
			}
			if (tableMsg.length > 0) {
				if (!isMain) {
					msgAll.push("<b>" + tableLable + "</b>");
					if (!notification) {
						this.tooltipQueues.push({
							info: {grid: true, table: k, domId: this.validateInfo[k][0].domId},
							msg: tableMsg.join("<br/>")
						})
					}
				} else {
					isRemove = false;
				}
				msgAll.push(tableMsg.join("<br/>"));
			}
		}
		if (isRemove) {
			$(".aws-error-msg").remove();
		}
		if (msgAll.length > 0 && window.customUITooltip != undefined && typeof (window.customUITooltip) == "function") {
			for (var i = 0, size_i = this.tooltipQueues.length; i < size_i; i++) {
				var tooltipQueue = this.tooltipQueues[i];
				if (tooltipQueue.info && tooltipQueue.info.grid) {
					window.customUITooltip($("#" + tooltipQueue.info.table), tooltipQueue.msg, tooltipQueue.info.table);
				}
			}
			enableAll();
			$.simpleAlert("close");
			return true;
		}
		if (msgAll.length > 0) {
			$.simpleAlert("close");
			if (isBreak) {
				if (notification) {
					var msgStr = this.bulidMsgDiv(isBreak, msgAll);
					$.simpleAlert(msgStr, "infoClose", 1, {mode: true, callback: obj.callback});
				} else {
					if (this.tooltipQueues.length > 0) {
						//提示方法
						var execUitooltip = function () {
							for (var i = 0, size_i = that.tooltipQueues.length; i < size_i; i++) {
								var tooltipQueue = that.tooltipQueues[i];
								that.uiTooltip(tooltipQueue.info, tooltipQueue.msg);
							}
							$(".aws-error-msg").each(function () {
								if (!$(this).hasClass("keepLive")) {
									$(this).remove()
								}
							});
						}
						//第一个先定位
						var info = this.tooltipQueues[0].info;
						var selector = this.getSelectorByInfo(info);
						if (!selector.is(":visible")) {
							for (var s = 0; s < this.tooltipQueues.length; s++) {
								info = this.tooltipQueues[s].info;
								selector = this.getSelectorByInfo(info);
								if (selector.is(":visible")) {
									break;
								}
							}
						}
						if (!selector.is(":visible") && selector.parents(".aws-form-ux-accordion-content").length > 0) {//手风琴
							selector.parents(".aws-form-ux-accordion-content").prev().click();
						}
						//if (selector.hasClass("aws-grid-center") || selector.is("div,a")) {
						try {
							var srollDiv = $("html"); //项目上定制的面可能是div，需要特殊处理更改此选择器
							var p = selector.offset().top, s = srollDiv.scrollTop(), h = srollDiv.height();
							var sc = p + (srollDiv.is("div") ? s : 0) - h / 2; // srollDiv.is("div") 是考虑项目定制时div情况
							if ($(".awsui-dialog").is(":visible") && 'dialog_toolbar_action' == $(".awsui-dialog").attr("id")) {
								$(document).off('scroll').on('scroll', function (e) {
								});
							}
							srollDiv.scrollTop(sc);
                            if($(".awsui-dialog").is(":visible") && 'dialog_toolbar_action' == $(".awsui-dialog").attr("id")){
                                setTimeout(function () {
                                    var top =$(document).scrollTop();
                                    if($(".awsui-dialog").is(":visible")){
                                        $(document).scrollTop(top);
                                    }
                                },2000)
                            }
							execUitooltip();
							// srollDiv.animate({
							// 	scrollTop: sc
							// }, 800, function () {
							// 	execUitooltip();
							// });
						} catch (e) {
							$(selector).focus();
						}
						// } else {
						// 	$(selector).focus();
						// 	execUitooltip();
						// }
					}
					//$.simpleAlert(校验未通过, "info", 2000, {mode: false, callback: obj.callback});
				}
			} else {
				var msgStr = this.bulidMsgDiv(isBreak, msgAll);
				$.simpleAlert(msgStr, "infoClose", 1, {mode: true, callback: obj.callback});
			}
			enableAll();
			return true;
		}
		return false;
	},
	getSelectorByInfo: function (info) {
		var selector = null;
		if (info.grid) {
			selector = info.domId ? $("#" + info.domId) : $("#" + info.table + " .aws-grid-center");
		} else {
			selector = this.getMainFormBoItem(info.itemName);
		}
		return selector;
	},
	msgSpecialEffects: {
		shakeMsg: function (opt) {
			this.doShakeMsg(opt, opt.time * 2);
		},
		doShakeMsg: function (opt, index) {
			var that = this;
			opt.$obj.animate({"paddingLeft": opt.range + "px"}, opt.speed, "swing", function () {
				if (index > 0) {
					opt.range = 0;
					index--;
					that.doShakeMsg(opt, index);
				}
			})
		}
	},
	bulidMsgDiv: function (isBreak, msgAll) {
		var html = [];
		var fontSize = "";
		if (isBreak) {
			fontSize = "font-size:14px;";
		} else {
			html.push("<div style='float: none;'>" + 保存成功 + "</div>");
		}
		html.push("<div style='overflow:auto;max-height:350px;" + fontSize + "'>" + msgAll.join("<br/>") + "</div>");
		return html.join("");
	},
	addFunction: function (fnName, fnBody) {
		if (this[fnName]) {
			throw "Duplicate function name!";
		} else {
			this[fnName] = fnBody;
		}
	},
	validateUIComponentText: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {// 单行
		return UIValidate.validataCommom(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validateUIComponentTextarea: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {// 多行
		return UIValidate.validataCommom(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validateUIComponentNumber: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {// 数字
		var that = this;
		if (configJson) {
			boItemTitle = UIValidate.getBOItemTitle(boItemTitle, boItemName, boDefName);
			var $boItemName = $("#" + boItemName);
			var msg = "[" + boItemTitle + "]";
			var boItemNameValue = $boItemName.val();
			var ajaxRowIndex;
			var ajaxColumnIndex;
			var isGrid = false;
			if (record != "") {
				var colModel = AWSGrid.getGrid(boDefName).awsGrid("option", "colModel");
				for (var c in colModel) {
					if (colModel[c].dataIndx == boItemName) {
						boItemTitle = $('<span>' + colModel[c].title + '</span>').text();
					}
				}
				boItemNameValue = cellvalue;
				ajaxRowIndex = record.rowIndx;
				ajaxColumnIndex = AWSGrid.getObject(boDefName).getColumnIndex(boItemName) + 1;
				$boItemName = $("#" + boDefName + " table:last tr:eq(" + ajaxRowIndex + ") td:eq(" + ajaxColumnIndex + ")");
				isGrid = true;
				msg = "第" + (parseInt(ajaxRowIndex) + 1) + "行[" + boItemTitle + "]字段";
			}
			var showTip = function (tip) {
				UIValidate.pushInfo({
					itemName: boItemName,
					tableName: boDefName,
					isBreak: true,
					msg: tip
				});
			};
			if (boItemNameValue != undefined) {
				if (!UIValidate.isNullable(boDefName, boItemName, configJson) && $.trim(boItemNameValue).length == 0) {
					if (record != "") {
						return UIValidate.selectValidateFalse(boDefName, record, boItemName, boItemTitle);
					} else {
						return UIValidate.showNotNullMsg(boItemName, boItemTitle, boDefName);
					}
				} else if ($.trim(boItemNameValue).length > 0) {
					boItemNameValue = String(boItemNameValue).replace(/,/g, "");//去掉可能存在的千分位
					var patternA = /^(-?\d*(,\d*)*$)|(^-?\d*$)/;
					//整数
					var patternB = /^(-?\d*(,\d*)*.\d*$)|(^-?\d*.\d*$)/;
					//小数
					var lengthStr = configJson.lengthStr ? configJson.lengthStr : configJson.length;
					if (isNaN(boItemNameValue)) {
						return showTip(msg + 必须为数字);
					} else if (!patternA.test(boItemNameValue) && lengthStr.indexOf(",") < 0) {//为整数
						if (configJson.columnType != 'TEXT') {
							return showTip(msg + 必须为整数);
						}
					} else if (patternA.test(boItemNameValue) && lengthStr.indexOf(",") < 0) {//为整数
						if (boItemNameValue.length > configJson.length) {
							return showTip(msg + 长度不允许超过 + configJson.length + 位);
						}
					} else if (!patternB.test($.trim(boItemNameValue)) && lengthStr.indexOf(",") > -1) {//为小数
						return showTip(msg + 必须为小数);
					} else if (patternB.test(boItemNameValue) && lengthStr.indexOf(",") > -1) {//为小数
						var pointIndex = $.trim(boItemNameValue).indexOf(".");
						var integerNumber = "", decimalNumber = "";
						if (pointIndex < 0) {
							integerNumber = $.trim(boItemNameValue);
						} else {
							integerNumber = $.trim(boItemNameValue).substring(0, $.trim(boItemNameValue).indexOf("."));
							//整数部分
							decimalNumber = $.trim(boItemNameValue).substring($.trim(boItemNameValue).indexOf(".") + 1);
							//小数部分
						}
						var decimalLength = configJson.decimalDigits;
						var integerLength = configJson.length;
						if (integerNumber.replace(/\,|-/g, "").length > integerLength) {
							return showTip(msg + 整数部分长度不允许超过 + integerLength + 位);
						} else if (decimalNumber.replace(/\,|-/g, "").length > decimalLength) {
							return showTip(msg + 小数部分长度不允许超过 + decimalLength + 位);
						}
					}
				}
			}
		}
	},
	validateUIComponentCurrency: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {// 货币
		return UIValidate.validateUIComponentNumber(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validateUIComponentTime: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {// 时间
		return UIValidate.validateUIComponentDateOrTime(boDefName, boItemName, boItemTitle, configJson, cellvalue, record, "time");
	},
	validateUIComponentDate: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {// 日期
		return UIValidate.validateUIComponentDateOrTime(boDefName, boItemName, boItemTitle, configJson, cellvalue, record, "date");
	},
	validateUIComponentDateTime: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {// 日期时间
		return UIValidate.validateUIComponentDateOrTime(boDefName, boItemName, boItemTitle, configJson, cellvalue, record, "datetime");
	},
	validateUIGridDictionary: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {// 网格字典
		return UIValidate.validataCommom(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validateUIFlatDictionary: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {// 平板字典
		return UIValidate.validataCommom(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validateUITreeDictionary: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {// 树形字典
		return UIValidate.validataCommom(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validateUIAddress: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {// 树形字典
		return UIValidate.validataCommom(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validateUIProcessDefScope: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {//委托流程
		return UIValidate.validataCommom(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validateUITeamUi: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {// 树形字典
		return UIValidate.validataCommom(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validateUIRadioGroup: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {
		return UIValidate.validateCheckAndRadio(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validateUISwitchButton: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {
		return UIValidate.validateSwitchButton(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validateUIStream: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {
		return UIValidate.validateStream(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validateUICheckBox: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {
		return UIValidate.validateCheckAndRadio(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validateUISelect2: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {
		return UIValidate.validateSelect2(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	}
	, validateUIComboBox: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {
		return UIValidate.validateComboBox(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validateUIComponentFile: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {
		return UIValidate.validataCommom(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validateUIComponentHtmlEditor: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {
		configJson.length = 100000000;
		//Html排版不校验长度
		return UIValidate.validataCommom(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validateUIComponentRelatedProcessTask: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {// 关联流程任务
		return UIValidate.validataCommom(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validateUIComponentMobileGetBarCode: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {// 扫码组件
		return UIValidate.validataCommom(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validateMobileUIComponentCommon: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record, isValidatelength, boId) {// 手机字段验证
		if (configJson) {// 验证长度和字段不能为空
			boItemTitle = UIValidate.getBOItemTitle(boItemTitle, boItemName, boDefName);
			var length = configJson.length;
			var decimalDigits = configJson.decimalDigits;
			//小数位数，不是undefined时需要校验
			var boItemNameValue = $("#" + boItemName).val();
			if (boId) {
				boItemNameValue = $("#" + boId).find("input[name='" + boItemName + "']").val();
			}
			if (boItemNameValue != undefined) {
				var checkNull = true;
				if ($("#hiddenArea").length > 0) {
					if ($("#hiddenArea").find("#" + boItemName).length > 0) {
						checkNull = false;
					}
				}
				if (checkNull) {
					if (!UIValidate.isNullable(boDefName, boItemName, configJson) && $.trim(boItemNameValue).length == 0) {
						UIValidate.showNotNullMsg(boItemName, boItemTitle, boDefName);
						return false;
					}
				}
				if (isValidatelength && boItemNameValue.length > parseInt(length)) {
					if (this.ignoreHandle({value: boItemNameValue})) {
						return true;
					}
					UIValidate.showMobileValidateLengthMsg(boDefName, boItemName, boItemTitle, length, decimalDigits, boId, boItemNameValue);
					return false;
				}
			}
			return true;
		}
		return false;
	},
	validateUICachet: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {
		if (configJson) {// 验证长度和字段不能为空
			//得到显示的字段Label
			boItemTitle = UIValidate.getBOItemTitle(boItemTitle, boItemName, boDefName);
			//如果存在uiConfig.validateErr说明定义了有效性校验，3个属性：validateErr，validateRule，validateTip
			var length = configJson.length;
			var decimalDigits = configJson.decimalDigits;
			//小数位数，不是undefined时需要校验
			var boItemNameValue = $("#cachetItem_" + boItemName).html();
			if (record != "") {
				boItemNameValue = cellvalue;
			}
			if (boItemNameValue != undefined) {
				if (!UIValidate.isNullable(boDefName, boItemName, configJson) && $.trim(boItemNameValue).length == 0) {
					if (record != "") {
						UIValidate.selectValidateFalse(boDefName, record, boItemName, boItemTitle);
					} else {
						UIValidate.showNotNullMsg("Cachet_" + boItemName, boItemTitle, boDefName, boItemName);
					}
					return false;
				}
			}
			return true;
		}
		return false;
	},
	validateUIRating: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {
		var validate = UIValidate.validataCommom(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
		if (validate && $("#" + boItemName).prev().hasClass("required")) {
			var value = $("#" + boItemName).val();
			if (value == 0) {
				validate = false;
			}
			if ($("#hiddenArea").length > 0) {
				if ($("#hiddenArea").find("#" + boItemName).length > 0) {
					return true;
				}
			}
			if (validate) {
				return validate;
			}
			if ($("#isMobile").val() == "true") {
				UIValidate.showNotNullMsg(boItemName, boItemTitle, boDefName);
			} else {
				var msg = "[" + boItemTitle + "]" + 不允许为空;
				this.pushInfo({
					checkNull: true,
					itemName: boItemName,
					tableName: boDefName,
					isBreak: true,
					msg: msg
				});
			}
		}
		return validate;
	},
	validateUISilder: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {
		return UIValidate.validataCommom(boDefName, boItemName, boItemTitle, configJson, cellvalue, record);
	},
	validataCommom: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {
		if (window.removeCustomUIToolTip != undefined && typeof (window.removeCustomUIToolTip) == "function") {
			window.removeCustomUIToolTip();
		}
		if (configJson) {// 验证长度和字段不能为空
			//如果存在uiConfig.validateErr说明定义了有效性校验，3个属性：validateErr，validateRule，validateTip
			//得到显示的字段Label
			boItemTitle = UIValidate.getBOItemTitle(boItemTitle, boItemName, boDefName);
			var length = configJson.length;
			var decimalDigits = configJson.decimalDigits;
			//小数位数，不是undefined时需要校验
			var boItemNameValue = $("#" + boItemName).val();
			//处理一下如果是Html排版的时候的取值
			if ($("#" + boItemName).length > 0 && $("#" + boItemName).hasClass("edui-default")) {//HTML排版
				boItemNameValue = UE.getEditor(boItemName).getContent();
			}
			if (record != "") {
				boItemNameValue = cellvalue;
			}
			if (boItemNameValue != undefined) {
				var checkNull = true;
				if ($("#hiddenArea").length > 0) {
					if ($("#hiddenArea").find("#" + boItemName).length > 0) {
						checkNull = false;
					}
				}
				if (checkNull) {
					if (!UIValidate.isNullable(boDefName, boItemName, configJson) && $.trim(boItemNameValue).length == 0) {
						if (record != "") {
							return UIValidate.selectValidateFalse(boDefName, record, boItemName, boItemTitle);
						} else {
							if (configJson.teamSetting) {//群组 组件的input为hidden状态，避免校验时未定位到该字段，特殊处理
								return UIValidate.showNotNullMsg(boItemName + "VAL", boItemTitle, boDefName, boItemName);
							} else {
								return UIValidate.showNotNullMsg(boItemName, boItemTitle, boDefName);
							}
						}
						return false;
					}
					if (!UIValidate.isNullable(boDefName, boItemName, configJson)) {
						if ($("#isSaveRequired").val() == "true") {
							if (configJson.extendType == "phone") {
								if (!UIValidate.isMobilePhone({
									boDefName: boDefName,
									boItemName: boItemName,
									isBreak: true,
									rowData: record,
									value: boItemNameValue,
									label: boItemTitle
								})) {
									return false;
								}
							} else if (configJson.extendType == "mail") {
								if (!UIValidate.isEmail({
									boDefName: boDefName,
									boItemName: boItemName,
									rowData: record,
									isBreak: true,
									value: boItemNameValue,
									label: boItemTitle
								})) {
									return false;
								}
							}
						}
					}
				}
				if (boItemNameValue.length > parseInt(length)) {
					if (record != "") {
						UIValidate.selectValidateLengthFalse(boDefName, record, boItemName, boItemTitle, length);
					} else {
						if (configJson.teamSetting) {//群组 组件的input为hidden状态，避免校验时未定位到该字段，特殊处理
							return UIValidate.showValidateLengthMsg(boItemName + "VAL", boItemTitle, length, decimalDigits, boDefName, boItemNameValue);
						} else {
							return UIValidate.showValidateLengthMsg(boItemName, boItemTitle, length, decimalDigits, boDefName, boItemNameValue);
						}
					}
					return false;
				}
			}
			return true;
		}
		return false;
	},
	validateSelect2: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {
		if (configJson) {
			//得到显示的字段Label
			boItemTitle = UIValidate.getBOItemTitle(boItemTitle, boItemName, boDefName);
			var isAdvance = configJson.isAdvance;
			var length = configJson.length;
			var boItemNameValue = "";
			boItemNameValue = $("#" + boItemName).val();
			if (boItemNameValue == null) {
				boItemNameValue = "";
			}
			if (record != "") {
				boItemNameValue = cellvalue;
				if (typeof (boItemNameValue) == "object" && boItemNameValue != null) {
					boItemNameValue = boItemNameValue.join(",");
				}
			}
			if (boItemNameValue != undefined) {
				if (!UIValidate.isNullable(boDefName, boItemName, configJson) && $.trim(boItemNameValue).length == 0) {
					if (record != "") {
						UIValidate.selectValidateFalse(boDefName, record, boItemName, boItemTitle);
					} else {
						if ($("#hiddenArea").length > 0) {
							if ($("#hiddenArea").find("#" + boItemName).length > 0) {
								return true;
							}
						}
						UIValidate.showNotNullMsg(boItemName, boItemTitle, boDefName);
					}
					return false;
				}
				var tmpboItemNameValue = boItemNameValue;
				if (Array.isArray(boItemNameValue)) {
					tmpboItemNameValue = tmpboItemNameValue.join();
				}
				if (tmpboItemNameValue.length > parseInt(length)) {
					if (record != "") {
						UIValidate.selectValidateLengthFalse(boDefName, record, boItemName, boItemTitle, length);
					} else {
						UIValidate.showValidateLengthMsg(boItemName, boItemTitle, length);
					}
					return false;
				}
			}
			if (boItemNameValue != null && boItemNameValue != "") {
				if (configJson.uiType == "phone") {
					var tmpboItemNameValue1 = boItemNameValue;
					if (Array.isArray(boItemNameValue)) {
						tmpboItemNameValue1 = tmpboItemNameValue1.join();
					}
					if (!validateMobilePhone(tmpboItemNameValue1)) {
						var msg = "[" + boItemTitle + "]" + 不能超过长度 + ":" + length + 个字符;
						UIValidate.pushInfo({
							itemName: boItemName,
							tableName: boDefName,
							isBreak: true,
							msg: msg
						});
						return false;
					}
				} else if (configJson.uiType == "phone") {
					if (!validateEmail(boItemNameValue)) {
						return false;
					}
				} else if (configJson.uiType == "phone") {
					if (!validateEmail(boItemNameValue)) {
						return false;
					}
				}
			}
			return true;
		}
		return false;
	},
	validateComboBox: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {
		if (configJson) {
			//得到显示的字段Label
			boItemTitle = UIValidate.getBOItemTitle(boItemTitle, boItemName, boDefName);
			var isAdvance = configJson.isAdvance;
			var length = configJson.length;
			var boItemNameValue = "";
			boItemNameValue = $("#" + boItemName).val();
			if (record != "") {
				boItemNameValue = cellvalue;
				if (typeof (boItemNameValue) == "object" && boItemNameValue != null) {
					boItemNameValue = boItemNameValue.join(",");
				}
			}
			if (boItemNameValue != undefined) {
				if (!UIValidate.isNullable(boDefName, boItemName, configJson) && $.trim(boItemNameValue).length == 0) {
					if (record != "") {
						UIValidate.selectValidateFalse(boDefName, record, boItemName, boItemTitle);
					} else {
						UIValidate.showNotNullMsg(boItemName, boItemTitle, boDefName);
					}
					return false;
				}
				if (boItemNameValue.length > parseInt(length)) {
					if (record != "") {
						UIValidate.selectValidateLengthFalse(boDefName, record, boItemName, boItemTitle, length);
					} else {
						UIValidate.showValidateLengthMsg(boItemName, boItemTitle, length);
					}
					return false;
				}
			}
			return true;
		}
		return false;
	},
	validateUIComponentDateOrTime: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record, datetype) {
		var checkAjaxGrid;
		if (window.AWSGrid) {
			checkAjaxGrid = AWSGrid.getGrid(boDefName) != null;
		}
		var formMainReadOnlyState = false;
		if (!checkAjaxGrid) {
			var mainDom = UIValidate.getMainFormBoItem(boItemName);
			formMainReadOnlyState = !mainDom.is("input"); //不是子表时，这个字段如果只读，那么字段标签是label
		}
		if (configJson && !formMainReadOnlyState) {// 验证时间日期组件
			//得到显示的字段Label
			boItemTitle = UIValidate.getBOItemTitle(boItemTitle, boItemName, boDefName);
			var columnType = configJson.columnType;
			var length = configJson.length;
			var boItemNameValue = $("#" + boItemName).val();
			if (record != "") {
				boItemNameValue = cellvalue;
			}
			if ($("#" + boItemName).attr("type") == "datetime-local") {
				//ios 时间格式处理
				boItemNameValue = boItemNameValue.replace("T", " ").replace(/\.[0-9]{3}$/, "");
			}
			if (!UIValidate.isNullable(boDefName, boItemName, configJson) && boItemNameValue == "") {
				if (record != "") {
					UIValidate.selectValidateFalse(boDefName, record, boItemName, boItemTitle);
				} else {
					UIValidate.showNotNullMsg(boItemName, boItemTitle, boDefName);
				}
				return false;
			}
			if (boItemNameValue != "" && boItemNameValue != undefined) {
				if ((columnType == "NUMBER" || columnType == "TEXT") && boItemNameValue.length > parseInt(length)) {
					if (record != "") {
						UIValidate.selectValidateLengthFalse(boDefName, record, boItemName, boItemTitle, length);
					} else {
						UIValidate.showValidateLengthMsg(boItemName, boItemTitle, length);
					}
					return false;
				}
				var dateFmt = configJson.dateFmt;
				if (configJson.advSetting) {
					var set = awsui.decode(configJson.advSetting);
					if (set.dateFmt) {
						dateFmt = set.dateFmt;
					}
				}
				if ($.browser.isIPhone) {
					var type = $("#" + boItemName).attr("type");
					if (type == "datetime-local") {
						if (!dateFmt) {
							dateFmt = "yyyy-MM-dd HH:mm:ss";
						}
						if (dateFmt.indexOf(":ss") == -1) {
							boItemNameValue = boItemNameValue.substring(0, 16);
						}
						if (dateFmt.indexOf(":mm") == -1) {
							boItemNameValue = boItemNameValue.substring(0, 13);
						}
						if (dateFmt.indexOf(":ss") > 0 && boItemNameValue.length == 16) {
							boItemNameValue += ":00";
							$("#" + boItemName).val(boItemNameValue.replace(" ", "T"));
						}
					} else if (type == "time") {
						if (!dateFmt) {
							dateFmt = "HH:mm:ss";
						}
						if (dateFmt.length != boItemNameValue.length) {
							if (dateFmt.indexOf("mm") == -1) {
								boItemNameValue = boItemNameValue.substring(0, 2);
							} else if (dateFmt.indexOf("ss") == -1) {
								boItemNameValue = boItemNameValue.substring(0, 5);
								$("#" + boItemName).val(boItemNameValue);
							} else if (dateFmt.indexOf(":ss") > 0 && boItemNameValue.length == 5) {
								boItemNameValue += ":00";
								$("#" + boItemName).val(boItemNameValue);
							}
						}
					}
				}
				if (!UIValidate.isDateTime(boItemNameValue, datetype, record, boDefName, boItemName, boItemTitle, dateFmt)) {
					return false;
				}
			}
			return true;
		}
		return false;
	},
	isDateTime: function (str, dateType, record, boDefName, boItemName, boItemTitle, format) {
		var right = true;
		if (!format) {
			if (dateType == "datetime") {
				format = "yyyy-MM-dd HH:mm:ss";
			} else if (dateType == "time") {
				format = "HH:mm:ss";
			} else if (dateType == "date") {
				format = "yyyy-MM-dd";
			}
		}
		if (format.indexOf("MMM") >= 0) { // 特殊处理月份的本土化显示
			var localMonth = ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];
			var monthOK = false;
			for (var i in localMonth) {
				var mmm = localMonth[i];
				if (str.indexOf(mmm) >= 0) {
					str = str.replace(mmm, "");
					monthOK = true;
					break;
				}
			}
			right = monthOK;
			format = format.replace(/M/g, "");
		}
		var yi = format.indexOf("y");
		var Mi = format.indexOf("M");
		var di = format.indexOf("d");
		var Hi = format.indexOf("H");
		var mi = format.indexOf("m");
		var si = format.indexOf("s");
		var json = {};
		json[yi] = "y";
		json[Mi] = "M";
		json[di] = "d";
		json[Hi] = "H";
		json[mi] = "m";
		json[si] = "s";
		var checkNum = function (v, type) {
			switch (type) {
				case "y":
					return v >= 0;
				case "M":
					return v > 0 && v <= 12;
				case "d":
					return v > 0 && v <= 31;
				case "H":
					return v >= 0 && v <= 24;
				case "m":
					return v >= 0 && v <= 60;
				case "s":
					return v >= 0 && v <= 60;
				default:
					return false;
			}
		};
		var reg = format.replace(/d{1,2}/g, '(\\d{1,2})')
			.replace(/M{1,2}/g, '(\\d{1,2})')
			.replace(/y{1,4}/g, '(\\d{1,4})')
			.replace(/H{1,2}/g, '(\\d{1,2})')
			.replace(/m{1,2}/g, '(\\d{1,2})')
			.replace(/s{1,2}/g, '(\\d{1,2})');
		if (reg == "(\\d{1,4})/(\\d{1,2})/(\\d{1,2})") {
			reg = /^(\d{1,4})\/(\d{1,2})\/(\d{1,2})$/;
		} else {
			reg = eval("/^" + reg + "$/");
		}
		var r = str.match(reg);
		if (r == null) {
			right = false;
		}
		if (right) {
			var ind = 0;
			for (var k in json) {
				if (k >= 0) {
					if (!r[++ind]) {
						right = false;
						break;
					}
					right = checkNum(r[ind], json[k]);
					if (!right) {
						break;
					}
				}
			}
		}
		if (right == false) {
			if (record != "") {
				var ajaxRowIndex = record.rowIndx;
				var ajaxColumnIndex = AWSGrid.getObject(boDefName).getColumnIndex(boItemName);
				$boItemName = AWSGrid.getGrid(boDefName).awsGrid("getCell", {
					rowIndx: ajaxRowIndex,
					colIndx: ajaxColumnIndex
				});
				var colModel = AWSGrid.getGrid(boDefName).awsGrid("option", "colModel");
				for (var c in colModel) {
					if (colModel[c].dataIndx == boItemName) {
						boItemTitle = $('<span>' + colModel[c].title + '</span>').text();
					}
				}
				var msg = "[" + boItemTitle + "]" + 格式不正确;
				this.pushInfo({
					itemName: boItemName,
					tableName: boDefName,
					isBreak: true,
					msg: msg
				});
			} else {
				var msg = "[" + boItemTitle + "]" + 格式不正确
				this.pushInfo({
					itemName: boItemName,
					tableName: boDefName,
					isBreak: true,
					msg: msg
				});
			}
		}
		return right;
	},
	validateCheckAndRadio: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {
		if (configJson) {
			//得到显示的字段Label
			var inp = $("input[name='" + boItemName + "']");
			if (inp.length == 1 && !UIValidate.isOriginShow(inp) && inp.val() && configJson.columnType != "NUMBER") {
				return true;
			}
			boItemTitle = UIValidate.getBOItemTitle(boItemTitle, boItemName, boDefName);
			var length = configJson.length;
			var boItemNameValue = "";
			jQuery("input[name='" + boItemName + "']").each(function (index, element) {
				if ($(element).prop("checked") == true) {
					boItemNameValue += $(element).val() + "|";
				}
			});
			boItemNameValue = boItemNameValue.substring(0, boItemNameValue.length - 1);
//			if (isMobile && $("#" + boItemName).val() != undefined) { //单选组
//				boItemNameValue = $("#" + boItemName).val();
//			}
			if (isMobile && $("input[name='" + boItemName + "']").val() != undefined && $("input[name='" + boItemName + "']").attr('type') == 'hidden') { //单选组
				boItemNameValue = $("input[name='" + boItemName + "']").val();
			}
			if (record != "") {
				boItemNameValue = cellvalue;
			}
			if (boItemNameValue != undefined && boItemNameValue != "|") {
				if (!UIValidate.isNullable(boDefName, boItemName, configJson) && ($.trim(boItemNameValue).length == 0 || (isMobile && configJson.columnType == "NUMBER" && inp.length == 1 && inp.is(":hidden")))) {
					if (record != "") {
						UIValidate.selectValidateFalse(boDefName, record, boItemName, boItemTitle);
					} else {
						if (isMobile && configJson.columnType == "NUMBER" && inp.length == 1 && inp.is(":hidden")) {
							if ($("#" + boItemName + "_mobileopen").val() == '') {
								UIValidate.showNotNullMsg(boItemName, boItemTitle, boDefName);
							} else {
								return true;
							}
						} else {
							UIValidate.showNotNullMsg(boItemName, boItemTitle, boDefName);
						}
					}
					return false;
				}
			}
			boItemNameValue = boItemNameValue == null ? "" : boItemNameValue;
			if (boItemNameValue.length > parseInt(length)) {
				if (record != "") {
					UIValidate.selectValidateLengthFalse(boDefName, record, boItemName, boItemTitle, length);
				} else {
					UIValidate.showValidateLengthMsg(boItemName, boItemTitle, length);
				}
				return false;
			}
			return true;
		}
		return false;
	},
	validateSwitchButton: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {
		if (configJson) {
			//得到显示的字段Label
			boItemTitle = UIValidate.getBOItemTitle(boItemTitle, boItemName, boDefName);
			var length = configJson.length;
			var boItemNameValue = "";
			var element = $("#" + boItemName).get(0);
			var separator = ",";
			if ($(element).attr("stype") != undefined && $(element).attr("stype") == "int") {
				if ($(element).prop("checked") == true) {
					boItemNameValue += "1";
				} else {
					boItemNameValue += "0";
				}
				boItemNameValue += separator;
			} else if ($(element).attr("stype") != undefined && $(element).attr("stype") == "boolean") {
				if ($(element).prop("checked") == true) {
					boItemNameValue += "true";
				} else {
					boItemNameValue += "false";
				}
				boItemNameValue += separator;
			}
			if (boItemNameValue.length > 0) {
				boItemNameValue = boItemNameValue.substring(0, boItemNameValue.length - 1);
			}
			if (record != "") {
				boItemNameValue = cellvalue;
			}
			if (boItemNameValue != undefined && boItemNameValue != "|") {
				if (!UIValidate.isNullable(boDefName, boItemName, configJson) && $.trim(boItemNameValue).length == 0) {
					if (record != "") {
						UIValidate.selectValidateFalse(boDefName, record, boItemName, boItemTitle);
					} else {
						UIValidate.showNotNullMsg(boItemName, boItemTitle, boDefName);
					}
					return false;
				}
			}
			if (boItemNameValue.length > parseInt(length)) {
				if (record != "") {
					UIValidate.selectValidateLengthFalse(boDefName, record, boItemName, boItemTitle, length);
				} else {
					UIValidate.showValidateLengthMsg(boItemName, boItemTitle, length);
				}
				return false;
			}
			return true;
		}
		return false;
	},
	validateStream: function (boDefName, boItemName, boItemTitle, configJson, cellvalue, record) {
		if (configJson) {
			//得到显示的字段Label
			boItemTitle = UIValidate.getBOItemTitle(boItemTitle, boItemName, boDefName);
			var length = configJson.length;
			var boItemNameValue = "";
			var element = $("#" + boItemName).get(0);
			var separator = ",";
			if ($(element).attr("stype") != undefined && $(element).attr("stype") == "int") {
				if ($(element).prop("checked") == true) {
					boItemNameValue += "1";
				} else {
					boItemNameValue += "0";
				}
				boItemNameValue += separator;
			} else if ($(element).attr("stype") != undefined && $(element).attr("stype") == "boolean") {
				if ($(element).prop("checked") == true) {
					boItemNameValue += "true";
				} else {
					boItemNameValue += "false";
				}
				boItemNameValue += separator;
			}
			if (boItemNameValue.length > 0) {
				boItemNameValue = boItemNameValue.substring(0, boItemNameValue.length - 1);
			}
			if (record != "") {
				boItemNameValue = cellvalue;
			}
			if (boItemNameValue != undefined && boItemNameValue != "|") {
				if (!UIValidate.isNullable(boDefName, boItemName, configJson) && $.trim(boItemNameValue).length == 0) {
					if (record != "") {
						UIValidate.selectValidateFalse(boDefName, record, boItemName, boItemTitle);
					} else {
						UIValidate.showNotNullMsg(boItemName, boItemTitle, boDefName);
					}
					return false;
				}
			}
			if (boItemNameValue.length > parseInt(length)) {
				if (record != "") {
					UIValidate.selectValidateLengthFalse(boDefName, record, boItemName, boItemTitle, length);
				} else {
					UIValidate.showValidateLengthMsg(boItemName, boItemTitle, length);
				}
				return false;
			}
			return true;
		}
		return false;
	},
	validateUIMobileLocation: function (boName, boItemName, boItemTitle, config) {
		var val = $('#' + boItemName).val();
		if (!config.isNullable) {//不允许空
			if (!val) {
				UIValidate.showNotNullMsg(boItemName, boItemTitle, boName);
				return false;
			}
		}
		if (!UIValidate.isNullable(boName, boItemName, config)) {//判断是否加了require class
			if (!val) {
				UIValidate.showNotNullMsg(boItemName, boItemTitle, boName);
				return false;
			}
		}
		if (config.limitRange) {//限制范围
			var locationCenter = config.locationCenter;
			var val = $('#' + boItemName).val();
			if (val) {
				var valObj;
				try {
					valObj = JSON.parse(val);
				} catch (e) {
					console.log('位置格式错误')
				}
				if (valObj) {
					var result = false;
					for (var i = 0; i < locationCenter.length; i++) {
						var lanlat = locationCenter[i].lanlat;
						var range = locationCenter[i].range;
						var m1 = new AMap.Marker({
							position: new AMap.LngLat(valObj.lnglat[0], valObj.lnglat[1])
						});
						var m2 = new AMap.Marker({
							position: new AMap.LngLat(lanlat[0], lanlat[1])
						});
						var p1 = m1.getPosition();
						var p2 = m2.getPosition();
						var distance = Math.round(p1.distance(p2));
						if (distance < range) {//有一个坐标满足就可以
							result = true;
							break;
						}
					}
					if (!result) {
						this.pushInfo({
							itemName: boItemName,
							tableName: boName,
							isBreak: true,
							msg: '[' + boItemTitle + ']超出限制范围'
						});
						return false;
					}
				}
			}
		}
		//判断长度
		var length = parseInt(config.length);
		if (val.length > length) {
			return UIValidate.showValidateLengthMsg(boItemName, boItemTitle, length, null, boName);
		}
	},
	validateUIAddressSelector: function (boName, boItemName, boItemTitle, config) {
		var val = $('#' + boItemName).val();
		//判断空
		// if (!config.isNullable) {//判断ui组件是否配置不允许空
		// 	if (!val) {
		// 		UIValidate.showNotNullMsg(boItemName, boItemTitle, boName);
		// 		return false;
		// 	}
		// } else {
		if (!UIValidate.isNullable(boName, boItemName, config)) {//判断是否加了require class
			if (!val) {
				UIValidate.showNotNullMsg(boItemName, boItemTitle, boName);
				return false;
			}
		}
		// }
		//判断长度
		var length = parseInt(config.length);
		if (val.length > length) {
			return UIValidate.showValidateLengthMsg(boItemName, boItemTitle, length, null, boName);
		}
	},
	selectValidateFalse: function (boDefName, record, boItemName, boItemTitle) {
		var $boItemName = $("#" + boItemName);
		var ajaxRowIndex = record.rowIndx == -1 ? 0 : record.rowIndx;
		var ajaxColumnIndex = AWSGrid.getObject(boDefName).getColumnIndex(boItemName) + 1;
		$boItemName = $("#" + boDefName + " table:last tr:eq(" + ajaxRowIndex + ") td:eq(" + ajaxColumnIndex + ")");
		AWSGrid.getGrid(boDefName).awsGrid("setSelection", null);
		//当主表与子表有相同字段名称时，避免获取主表显示的Label标题
		var colModel = AWSGrid.getGrid(boDefName).awsGrid("option", "colModel");
		for (var c in colModel) {
			if (colModel[c].dataIndx == boItemName) {
				boItemTitle = $('<span>' + colModel[c].title + '</span>').text();
			}
		}
		var msg = 第 + (parseInt(ajaxRowIndex) + 1) + 行 + "[" + boItemTitle + "]" + 字段不允许为空;
		AWSForm.validateMsg = msg;
		this.pushInfo({
			checkNull: true,
			itemName: boItemName,
			tableName: boDefName,
			isBreak: true,
			msg: msg
		});
		//$.simpleAlert(msg, 'info', 5000);
	},
	selectValidateLengthFalse: function (boDefName, record, boItemName, boItemTitle, length) {
		var $boItemName = $("#" + boItemName);
		var ajaxRowIndex = record.rowIndx == -1 ? 0 : record.rowIndx;
		var ajaxColumnIndex = AWSGrid.getObject(boDefName).getColumnIndex(boItemName) + 1;
		$boItemName = $("#" + boDefName + " table:last tr:eq(" + ajaxRowIndex + ") td:eq(" + ajaxColumnIndex + ")");
		AWSGrid.getGrid(boDefName).awsGrid("setSelection", null);
		var colModel = AWSGrid.getGrid(boDefName).awsGrid("option", "colModel");
		for (var c in colModel) {
			if (colModel[c].dataIndx == boItemName) {
				boItemTitle = $('<span>' + colModel[c].title + '</span>').text();
			}
		}
		var msg = 第 + (parseInt(ajaxRowIndex) + 1) + 行 + "[" + boItemTitle + "]" + 字段长度不能超过 + " <b>" + length + "</b> " + 个字符;
		AWSForm.validateMsg = msg;
		this.pushInfo({
			itemName: boItemName,
			tableName: boDefName,
			isBreak: true,
			msg: msg
		});
		//$.simpleAlert(msg, 'info', 5000);
	},
	isNullable: function (boDefName, boItemName, configJson) {
		var isMobile = $("#isMobile").val() == "true";
		var isNullable = configJson.isNullable;
		var $grid;
		if (window.AWSGrid) {
			$grid = AWSGrid.getGrid(boDefName);
		}
		if ($grid != undefined) {
			return isNullable;
		}
		var dom = $("#" + boItemName);
		var isCR = false;
		if (dom.length == 0) {//可能是radio或者checkbox
			dom = $("#" + boItemName + "_0");
			//肯定存在一个
			isCR = dom.length > 0 ? true : false;
		}
		if (dom.length == 0) {//可能元素就不在表单上
			return true;
		}
		if ((dom.parent().hasClass("awsui-buttonedit-wrap") || dom.parent().hasClass("mui-icon-div") || dom.parent().hasClass("awsui-input-wrapper")) && UIInit.componentSettings[boItemName].componentId !== "AWSUI.AddressSelector") {//如果父级是buttonEdit类型的，向上跳一层，20200709 by wangshibao 排除省市县组件
			dom = dom.parent();
			if (isMobile == true) {
				//dom = dom.parent();
			}
		} else if (dom.parent().hasClass("awsui-select-span")) {//普通下拉列表，向上跳一层
			dom = dom.parent();
			if (isMobile == true) {
				dom = dom.parent();
			}
		} else if (dom.parent().hasClass("awsui-combobox")) {//Combobox下拉列表，向上跳一层
			dom = dom.parent();
			if (isMobile == true) {
				dom = dom.parent();
			}
		} else if (isCR) {//radio或者checkbox
			if (isMobile == true) {
				dom = dom.parent();
			} else {
				dom = dom.parent().parent().parent().parent().parent();
			}
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.File") {
			if (isMobile) {
				dom = $("#awsuiFile_" + boItemName);
			} else {
				dom = $("#up_" + boItemName + "_File");
			}
		} else if ($("#" + boItemName).parent().hasClass("awsui-container")) {
			dom = dom.parent();
		} else if ($("#awsui-address-" + boItemName).length > 0) {
			dom = dom.parent();
		} else if ($("#" + boItemName).parent().hasClass("milestoneDiv")) {//
			dom = dom.parent();
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.TreeDictionary") {
			//树形字典
			dom = $("#" + boItemName + "dicttree");
		} else if ($("#" + boItemName).attr("componentid") == "AWSUI.FlatDictionary") {
			//平板字典
			dom = $("#" + boItemName + "_DISPLAY").parent();
		} else if (isMobile && $("#" + boItemName + "_mobileopen").attr("uiType") == "AWSUI.ComboBox") {
			dom = $("#" + boItemName + "_mobileopen").parent();
		} else if (isMobile && $("#" + boItemName + "_mobileopen").attr("uiType") == "AWSUI.RadioGroups") {
			dom = $("#" + boItemName + "_mobileopen").parent();
		} else if (UIInit.componentSettings[boItemName].componentId == "AWSUI.MobileLocation") {//定位组件
			dom = $(".location-placeholder-" + boItemName);
		} else if (UIInit.componentSettings[boItemName].componentId == "AWSUI.AddressSelector") {//省市县组件
			if (isMobile) {
				dom = $("#" + boItemName + "_addressSelector");
			} else {
				dom = $("#" + boItemName + "_addressSelector").parent();
			}
		}
		var isOriginShow = -1;
		if (isNullable) {
			isOriginShow = this.isOriginShow(dom);
			if (!isOriginShow) {
				return true;
			}
			//普通单行组件
			if (dom.parent().is("span") && dom.parent().hasClass("required") && !dom.parent().hasClass("hiderequired")) {//允许空时，但存在必填星号并且必填不隐藏时，则不允许空
				return false;
			} else if (dom.parent().is("span") && dom.parent().hasClass("required") && dom.parent().hasClass("hiderequired")) {//有必填星号但隐藏时，允许空 （动态规则配置只读或隐藏了）
				return true;
			}
		} else {//不允许空时
			if (dom.parent().is("span") && dom.parent().hasClass("norequired")) {//但存在了norequired样式，则允许空
				return true;
			}
			if (!dom.parent().is("span") || (dom.parent().is("span") && !dom.parent().hasClass("required"))) {//没有必填样式时
				return true;
			}
			if ($("#" + boItemName).attr("componentid") == "AWSUI.ProcessDefScope") {//委托流程
				return false;
			}
			if ($("#" + boItemName).attr("componentid") == "AWSUI.RelatedProcessTask") {//关联流程任务
				return false;
			}
			if ($("#" + boItemName).attr("componentid") == "AWSUI.Team") {//群组
				return false;
			}
			if ($("#" + boItemName).attr("componentid") == "AWSUI.AWSCachet") {//电子签章cachet
				return false;
			}
			if ($("#" + boItemName).attr("type") == "hidden" && $("#" + boItemName + "_slider_div").length > 0) {
				return false;
			}
			// 在隐藏区域内，也变成可为空
			if (dom.parent("span.required").length > 0 && $("div#hiddenArea").length > 0 && $("div#hiddenArea").find('#' + boItemName).length > 0) {
				return true;
			}
			if (dom.parent("span.required").length > 0) {
				isOriginShow = isOriginShow == -1 ? this.isOriginShow(dom) : isOriginShow;
				//旧机制应该都是属于判断父元素被隐藏可以为空，如果有歧义，请查看git，2020-7-16
				return !isOriginShow;
			}
		}
		return isNullable;
	},
	isOriginShow: function (dom) {
		//是否原生显示： 如果不是因tab组件隐藏或手风琴的隐藏或其他原因（如果有需求）情况下，属于显示状态
		if (this.isCheckTab == null) {
			this.isCheckTab = $(".aws-form-ux-tab-item").length > 0;
			this.isCheckAccordion = $(".aws-form-ux-accordion-content").length > 0;
		}
		if (this.isCheckTab || this.isCheckAccordion) {
			var parentSelectorIsHide = function (thisObj, index) {
				index = index == null ? 0 : index;
				if (thisObj.is("body")) {
					//此处为终止
					return null;
				} else if (thisObj.is(".aws-form-ux-tab-item.hide")) {
					var re = parentSelectorIsHide(thisObj.parent(), index); //需要再向上追溯是否还有父容器设置了隐藏
					if (re == null) {
						//如果追溯不到则返回true
						return true;
					} else {
						//如果追溯到
						return re;
					}
				} else {
					//如果是手风琴样式节点
					if (thisObj.is(".aws-form-ux-accordion-content")) {
						if (thisObj.css("display") == "none") {
							var re = parentSelectorIsHide(thisObj.parent(), index); //需要再向上追溯是否还有父容器设置了隐藏
							if (re == null) {
								//如果追溯不到则返回true
								return true;
							} else {
								//如果追溯到
								return re;
							}
						}
					} else {
						if (thisObj.css("display") == "none") {
							//视为隐藏的
							return false;
						}
					}
					index++;
					if (index < 25) {
						return parentSelectorIsHide(thisObj.parent(), index);
					} else {
						//25层递归则终止
						return null;
					}
				}
			}
			//手风琴和tab一起校验了，如果因为这2种组件的隐藏就返回true
			var result = parentSelectorIsHide(dom);
			if (result != null) {
				return result;
			}
		}
		//附件
		if (dom.attr("componentid") == 'AWSUI.File') {
			return $("#awsuiFile_" + dom.attr("id")).is(":visible");
		}
		//如果其他的场景，判断显示即可
		return dom.is(":visible");
	},
	showNotNullMsg: function (boItemName, boItemTitle, boDefName, boItemNameOrigin) {//验证不为空
		if (boItemTitle.indexOf('*') == 0) {
			boItemTitle = boItemTitle.substring(1, boItemTitle.length);
		}
		var msg = "[" + boItemTitle + "]" + 不允许为空;
		AWSForm.validateMsg = '';
		var realItemName = boItemNameOrigin == null ? boItemName : boItemNameOrigin;
		this.pushInfo({
			checkNull: true,
			itemName: realItemName,
			tableName: boDefName,
			isBreak: true,
			msg: dynamicRule.requiredTooltip[boDefName + "." + realItemName] != null ? dynamicRule.requiredTooltip[boDefName + "." + realItemName] : msg
		});
	},
	showValidateLengthMsg: function (boItemName, boItemTitle, length, decimalDigits, boDefName, boItemNameValue) {//验证长度
		if (this.ignoreHandle({value: boItemNameValue})) {
			return;
		}
		var msg = "[" + boItemTitle + "]" + 不能超过长度 + ":" + length + 个字符;
		this.pushInfo({
			itemName: boItemName,
			tableName: boDefName,
			type: "length",
			isBreak: true,
			msg: msg
		});
	},
	showMobileValidateLengthMsg: function (boDefName, boItemName, boItemTitle, length, decimalDigits, boId, boItemNameValue) {//手机验证长度
		if (this.ignoreHandle({value: boItemNameValue})) {
			return;
		}
		var msg = "[" + boItemTitle + "]" + 不能超过长度 + ":" + length + 个字符;
		this.pushInfo({
			itemName: boItemName,
			tableName: boDefName,
			isBreak: true,
			msg: msg
		});
	},
	getMainFormBoItem: function (boItemName) {
		//通用组件
		var selector = $("#" + boItemName);
		var isMobile = $("#isMobile").val() == 'true' ? true : false;
		if (isMobile) {
			if ($("#" + boItemName + "_Readonly").length > 0) {//文字只读的时候
				selector = $("#" + boItemName + "_Readonly");
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Rating") {//打分
				selector = $("#" + boItemName + "_m_star");
			} else if ($("#" + boItemName + "_mobileopen").length > 0) {
				selector = $("#" + boItemName + "_mobileopen");
			} else if ($("#slider-" + boItemName + "-value").length > 0) {//滑块
				selector = $("#slider-" + boItemName + "-value");
			} else if ($("input[id^=" + boItemName + "]").attr("type") == "radio" || $("input[id^=" + boItemName + "]").attr("type") == "checkbox") {//但选组多选组
				selector = $($("input[id^=" + boItemName + "]")[0]);
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.RelatedProcessTask") {//关联流程任务
				selector = $("#" + boItemName).prev();
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.TreeDictionary") {//树形字典
				selector = $("#" + boItemName + "VAL");
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.File") {//附件
				selector = $("#awsuiFile_" + boItemName);
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.ProcessDefScope") { //委托流程
				selector = $("#" + boItemName).parent();
			} else if (UIInit.componentSettings[boItemName] && UIInit.componentSettings[boItemName].componentId == "AWSUI.MobileLocation") {//定位组件
				selector = $("#btn-map-" + boItemName);
			} else if (UIInit.componentSettings[boItemName] && UIInit.componentSettings[boItemName].componentId == "AWSUI.AddressSelector") {//省市县
				selector = $("#" + boItemName + "_addressSelector");
			} else if ($("#awsui-address-" + boItemName).length > 0) {
				selector = $("#awsui-address-" + boItemName);
			} else if ($("#milestone" + boItemName).length > 0) {
				selector = $("#milestone" + boItemName);
			} else if ($("#address-" + boItemName).length > 0) {
				selector = $("#address-" + boItemName);
			}
		} else {
			//特殊组件需要处理
			if ($("#up_" + boItemName + "_File").length > 0) {//附件的情况
				selector = $("#up_" + boItemName + "_File");
			} else if ($("#" + boItemName + "_Tip").length > 0) {//单选，复选，或者其他特殊UI组件
				selector = $("#" + boItemName + "_Tip");
			} else if ($("#" + boItemName + "_Tip").length > 0) {//单选，复选，或者其他特殊UI组件
				selector = $("#" + boItemName + "_Tip");
			} else if ($("#slider-" + boItemName).length > 0) {//滑块
				selector = $("#slider-" + boItemName);
			} else if ($("#" + boItemName + "_Readonly").length > 0) {//文字只读的时候
				selector = $("#" + boItemName + "_Readonly");
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.TreeDictionary") {//树形字典
				selector = $("#" + boItemName).prev();
			} else if ($("#" + boItemName).attr('type') == 'hidden' && $("#" + boItemName + "_DISPLAY").length > 0) {//平板字典
				selector = $("#" + boItemName + "_DISPLAY");
			} else if (UIInit.componentSettings[boItemName] && UIInit.componentSettings[boItemName].componentId == "AWSUI.AddressSelector") {//省市县
				selector = $("#" + boItemName + "_addressSelector").parent();
			} else if ($("#awsui-address-" + boItemName).length > 0) {
				selector = $("#awsui-address-" + boItemName);
			} else if ($("#milestone" + boItemName).length > 0) {
				selector = $("#milestone" + boItemName);
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.RelatedProcessTask") { //关联流程任务
				selector = $("#" + boItemName).parent();
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.ProcessDefScope") { //委托流程
				selector = $("#" + boItemName).parent();
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Team") { //群组
				selector = $("#" + boItemName + "VAL");
			} else if (UIInit.componentSettings[boItemName] && UIInit.componentSettings[boItemName].componentId == "AWSUI.AWSCachet") { //电子印章
				selector = $("#cachetItem_" + boItemName);
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.hwsignature") {
				//手写签批
				var taskInstId = $("#taskInstId").val();
				selector = $(".outerpanel" + taskInstId + boItemName);
			} else if ($("#" + boItemName).attr("componentid") == "AWSUI.Rating") {//打星
				selector = $("#" + boItemName + "_m_star");
			}
		}
		return selector;
	},
	getMobileMainFormBoItem: function (boItemName, boId) {
		//通用组件
		var selector = $("#" + boId).find("input[name='" + boItemName + "']");
		return selector;
	},
	getBOItemTitle: function (boItemTitle, boItemName, boDefName) {
		//获取提示信息中需要的显示的label
		var uiType = UIInit.componentSettings[boItemName] ? UIInit.componentSettings[boItemName]["componentId"] : "";
		if (uiType == "AWSUI.CheckboxGroups" || uiType == "AWSUI.RadioGroups") {
			//选择框以下逻辑不适用
			return boItemTitle;
		}
		var boItemLabel = $("label[for='" + boItemName + "']:first").text().trim();
		if (boItemLabel != "" && boItemLabel != undefined && boItemTitle != boItemLabel) {
			boItemTitle = boItemLabel;
		} else if (boItemLabel == undefined && window.AWSGrid != undefined && AWSGrid.getObject(boDefName) != null) {
			boItemTitle = AWSGrid.getObject(boDefName).getColumnConfig(boItemName).title;
		}
		return boItemTitle;
	},
	uiTooltip: function (info, msg) {
		var selector = this.getSelectorByInfo(info);
		var tooltip = function () {
			//如果校验项不在当前页签,则跳转到对应页签 by wangb
			UIValidate.changeTab(selector);
			if (selector.length > 0) {
				var bordercolor = window.formRuntimeParam.validateTooltipBorderColor;
				var color = window.formRuntimeParam.validateTooltipColor;
				var bgColor = window.formRuntimeParam.validateTooltipBgColor;
				var autoHide = window.formRuntimeParam.validateTooltipAutoHide;
				var delay = 0;
				if (autoHide === true) {
					delay = 2000;
				} else if (typeof autoHide == "number") {
					delay = autoHide
				}
				if (info.hidden) {
					//直接alert
					$.simpleAlert(info.msg + "<br>由于字段被隐藏，请联系运维人员", "error", 2000);
					return;
				}
				//底部显示
				var $input = $("#" + info.itemName);
				var tmpItemName = info.itemName;
				if ($input.attr("teamui") == 'teamui') {
					tmpItemName = info.itemName.substring(0, info.itemName.lastIndexOf("VAL"));
				}
				var uiType = info.grid ? null : UIInit.componentSettings[tmpItemName].componentId;
				if (!info.grid && ($input.is("input") || uiType == "AWSUI.KnwlPortal" || uiType == "AWSUI.hwsignature" || uiType == "AWSUI.Textarea" || uiType == "AWSUI.ComboBox" || uiType == "AWSUI.HTMLEditor" || uiType == "AWSUI.CheckboxGroups" || uiType == "AWSUI.RadioGroups")) {
					var validateId = "validateMsgInfo" + tmpItemName;
					var $msgDiv = $("#" + validateId);
					var boitemConfig = UIInit.componentSettings[tmpItemName];
					if ($msgDiv.length > 0) {
						$msgDiv.addClass("keepLive");
						$msgDiv.text(msg);
						UIValidate.msgSpecialEffects.shakeMsg({
							$obj: $msgDiv,
							speed: 24,
							range: 4,
							time: 1
						});
						return;
					}
					var errorMsg = $("<div id='" + validateId + "' class='aws-error-msg keepLive'>" + msg + "</div>");
					if (uiType == "AWSUI.Address" || uiType == "AWSUI.hwsignature" || uiType == "AWSUI.KnwlPortal") {
						$input = $input.parent();
					}
					if (uiType == "AWSUI.File") {
						var $inputp = $input.parent();
						if ($inputp.is("span.required")) {
							$input = $inputp;
						} else if ($inputp.is("td")) {
							errorMsg.css("margin-top", "10px");
						}
					}
					if (uiType == "AWSUI.ComboBox") {
						if (boitemConfig.setting.isMilestone) {
							$input = $("#" + info.itemName + "_Tip");
						} else {
							$input = $input.next();
						}
					}
					if (uiType == "AWSUI.CheckboxGroups" || uiType == "AWSUI.RadioGroups") {
						if (boitemConfig.setting.isMilestone) {
							$input = $("#" + info.itemName + "_Tip");
						} else {
							$input = $("#" + info.itemName + "_Tip").parent().parent().parent();
						}
					}
					if (uiType == "AWSUI.FlatDictionary") {
						$input = $input.next();
					}
					if (uiType == "AWSUI.AddressSelector") {
						$input = $input.parent();
					}
					errorMsg.insertAfter($input);
				} else {
					selector.tooltip({
						id: "tooltip_" + info.itemName==undefined?info.table:info.itemName,
						bordercolor: bordercolor == "" || bordercolor == null ? "#ff0000" : bordercolor,
						color: color == "" || color == null ? "#ff0000" : color,
						bgcolor: bgColor == "" || bgColor == null ? "white" : bgColor,
						text: msg,
						relativeLeft: 4,
						close: delay == 0,
						delay: delay,
						position: "top"
					});
				}
			}
		};
		tooltip();
		return selector;
	},
	changeTab: function (selector) {
		//如果校验项不在当前页签,则跳转到对应页签 by wangb
		var formTab = selector.parents().find(".aws-form-ux-tab:first")[0];
		if (formTab) {
			var tabName = $(formTab).find("a.active").attr("tit");
			var item = selector.parents(".aws-form-ux-tab-item")[0];
			var selectorTit = $(item).attr("tit");
			if (tabName != selectorTit) {
				$(formTab).find("a[tit=" + selectorTit + "]").click();
			}
		}
		var cross = selector.parents('.aws-form-ux-accordion-content')[0];
		if (cross && ($(cross).css('display') == 'none' || $(cross).is(":visible"))) {
			$(cross).prev().click();
		}
	},
	isMobilePhone: function (obj) {
		if (obj.value != null && obj.value != "") {
			var result = validateMobilePhone(obj.label, obj.value, false);
			if (result !== true) {
				if (typeof obj.rowData == "object") {
					result = 第 + (obj.rowData.rowIndx + 1) + 行 + result;
				}
				UIValidate.pushInfo({
					itemName: obj.boItemName,
					tableName: obj.boDefName,
					isBreak: obj.isBreak,
					msg: result
				});
				return false;
			}
		}
	},
	isEmail: function (obj) {
		if (obj.value != null && obj.value != "") {
			var result = validateEmail(obj.label, obj.value, false);
			if (result !== true) {
				if (typeof obj.rowData == "object") {
					result = 第 + (obj.rowData.rowIndx + 1) + 行 + result;
				}
				UIValidate.pushInfo({
					itemName: obj.boItemName,
					tableName: obj.boDefName,
					isBreak: obj.isBreak,
					msg: result
				});
				return false;
			}
		}
	},
	ignoreHandle: function (obj) {
		var val = obj.value;
		if (val == "" || val == null) {
			return false;
		}
		//sequence 的@公式类
		if ($("#isCreate").val() == "true" && val == "Auto Sequence") {
			return true;
		}
		return false;
	}
};

/** ***********************************************图片标识上传  start*************************************************************** */
function openLogoPhotoDialog(name, appId, groupValue, fileValue, boName, picWidth, picHeight, picTitle, rowIndx) {
	if ($("#processInstId").val() == "") {
		return;
	}
	if (!picTitle) {
		picTitle = "图片设置";
	}
	var isMobile = $("#isMobile").val();
	boName = boName == undefined ? "" : boName;
	if (isMobile == true || isMobile == 'true') {
		//$("#boItemNameSearch_div").html("<iframe id='logoPhotoDiv' style='width:100%;border=0px;'></iframe>");
		//$("#boItemNameSearch_div").show();
		//$('#aws-form-container').hide();
		//var url = './w?sid='+$("#sid").val()+"&cmd=CLIENT_UI_LOGOPHOTO_OPEN&name="+name+"&appId="+appId+"&groupValue="+groupValue+"&fileValue="+fileValue+"&boName="+boName;
		//$('#logoPhotoDiv').attr("src",url);
		//$('#logoPhotoDiv').css("height",$("#boItemNameSearch_div").height());
		return false;
	} else {
		var dlg = FrmDialog.open({
			id: "ui_piclabeler",
			title: picTitle,
			width: 750,
			height: 450,
			url: "./w",
			data: {
				sid: $("#sid").val(),
				cmd: "CLIENT_UI_LOGOPHOTO_OPEN",
				name: name,
				appId: appId,
				groupValue: groupValue,
				fileValue: fileValue,
				boName: boName,
				picWidth: picWidth,
				picHeight: picHeight,
				picTitle: picTitle,
				rowIndx: rowIndx
			}
		});
		//UI组件图片样式
		$("#id-awsui-win-frm-2013ui_piclabeler").css({
			"background": "RGB(1,161,88)",
			"min-height": "300px",
			"border": "1px solid #DDDDDD",
			"padding-bottom": "30px"
		});
		$("#id-awsui-win-frm-2013ui_piclabeler").find(".dlg-title").css({
			"color": "#ffffff"
		});
		$("#id-awsui-win-frm-2013ui_piclabeler").find(".dlg-content").css({
			"border": "0px"
		});
		$("#id-awsui-win-frm-2013-frmui_piclabeler").css({
			"width": "105.5%",
			"height": "105%",
			"margin-top": "10px",
			"margin-left": "-20px"
		});
		$("#id-awsui-win-frm-2013ui_piclabeler").find(".dlg-close").css({
			"background": "transparent url(../apps/_bpm.platform/img/ui/AWSUI.LogoPicDlgClose.png) -5px -5px no-repeat"
		});
	}
}

/** ***********************************************图片标识上传  end*************************************************************** */
/*
 // 图片组件 保存
 function savePhoto(name, appId) {
 $("#doCut-" + name).awsui("disable");
 var xy = $("#photo_clipper-" + name).clipper("get");
 awsui.ajax.get("./w", {
 sid : $("#sid").val(),
 x : xy.x,
 y : xy.y,
 w : xy.w,
 h : xy.h,
 realName : $("#r_" + name).val(),
 appId : appId,
 fileName : $("#" + name).val(),
 cmd : "CLIENT_UI_LOGOPHOTO_SAVE"
 }, function(url) {
 imgChange(url, name);
 $("#doCut-" + name).awsui("enable");
 $.simpleAlert("保存成功", 'ok', '2000', {
 model : true
 });
 });
 }

 // 图片组件 附件上传回调
 function upfileCallBack(val, name, appId) {
 awsui.ajax.get("./w", {
 sid : $("#sid").val(),
 appId : appId,
 fileName : val,
 realName : $("#r_" + name).val(),
 cmd : "CLIENT_UI_LOGOPHOTO_LOAD"
 }, function(url) {
 imgChange(url, name);
 });
 }

 function imgChange(src, name) {
 src = src + "&v=" + new Date().getTime();
 $("#photo_clipper-" + name).clipper({
 src : src
 });
 $("#" + name + "_URL img").attr("src", src);
 }*/

//打开关联流程任务列表
function addTaskList(boItemName, boId, processInstanceId, versionId, ccTask) {
	if ($("#" + boItemName).prop("disabled")) {
		return;
	}
	var dialogHeight = $(window).height() - 50;
	if (dialogHeight > 520) {
		dialogHeight = 520;
	}
	var isMobile = $("#isMobile").val();
	if (isMobile == "true" || isMobile == true) {
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_RELATEDPROCESSTASK_OPEN&boId=" + boId + "&boItemName=" + boItemName + "&processInstanceId=" + processInstanceId + "&condition=&pager=1";
		taskMobile(boItemName, boId, processInstanceId, versionId, ccTask);
	} else {
		var wid = $(window).width() * 0.6 > 600 ? $(window).width() * 0.6 : 600;
		FrmDialog.open({
			title: 已办任务列表,
			width: wid,
			height: dialogHeight,
			url: "./w",
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_UI_RELATEDPROCESSTASK_OPEN',
				boId: boId,
				boItemName: boItemName,
				processInstanceId: processInstanceId,
				versionId: versionId,
				ccTask: ccTask,
				condition: '',
				pager: 1
			},
			buttons: [{
				text: 确定,
				cls: "blue",
				handler: function () {
					$("#id-awsui-win-frm-2013-frm")[0].contentWindow.getValue();
				}
			}, {
				text: 取消,
				handler: function () {
					FrmDialog.close();
				}
			}]
		});
	}
	// } else {
	// 	$.simpleAlert(请先暂存表单信息后再点击此链接, 'info', 2000, {
	// 		model: true
	// 	});
	// }
}

//搜索数据
function doSearch(boItemName, boId, processInstanceId, versionId, ccTask, condition, fn, pag) {
	var pager = pag ? pag : 1;
	var pageSize = 10;
	var start = (pager - 1) * pageSize;
	awsui.ajax.request({
		url: "./jd",
		method: "POST",
		data: {
			sid: $("#sid").val(),
			cmd: 'CLIENT_UI_RELATEDPROCESSTASK_DATA',
			boId: boId,
			boItemName: boItemName,
			processInstanceId: processInstanceId,
			versionId: versionId,
			ccTask: ccTask,
			condition: condition,
			start: start,
			limit: pageSize
		},
		ok: function (r) {
			var tasks = r.data.tasks;
			var groups = r.data.groups;
			var list = "";
			for (var i = 0; i < tasks.length; i++) {
				var task = tasks[i];
				list += "<li class='mui-table-view-cell mui-checkbox'>";
				list += "<input type='checkbox' name='checkbox' value='" + task.processId + "'>";
				list += "<p class='mui-ellipsis' style='margin-right:50px;'><span>" + task.processName + "</span>";
				list += "<span style='float:right;'>" + task.time + "</span></p>";
				list += "<div class='mui-media-body mui-ellipsis' style='margin-right:50px;'>";
				list += task.title;
				list += "</div></li>";
			}
			if (fn) {
				fn(list, groups);
			}
			if (list.length == 0) {//没有查询结果注销滚动事件
				$("#task-div").off("scroll");
			} else {
				$("#task-div").find(".content").remove();
				$("#task-div").html("<ul id='taskList' class='mui-table-view'></ul>");
			}
			if (!pag) {//显示新数据
				$("#taskList").html(list);
				$("#task-div").off("scroll").on("scroll", function () {
					if ($("#task-div").height() + $("#task-div").scrollTop() == $("#taskList").height()) {
						doSearch(boItemName, boId, processInstanceId, versionId, ccTask, condition, null, ++pager);
					}
				});
			} else {
				$("#taskList").append(list);
			}
			if (pager == 1 && condition == null) { //初次加载定义高度
				$("#task-div").height($(parent.window).height() - $("#mobile-header").height() - $("#tool-div").height() - 5);
			}
			if (tasks.length <= 0 && list.length == 0 && pager == 1) {
				var noDataHtml = '<div id="' + boItemName + 'nocontent" class="content" style="padding-top:30px;width: 100%;text-align: center">';
				noDataHtml += '<span class="icon" message-type="no_content" style="width: 100%"><img style="width: 100px;height: 100px;"  src="../commons/js/jquery/themes/default/ui/images/messagePage/no_content.png"></span>';
				noDataHtml += '<span class="title" style="display: inline-block;width: 100%">暂无数据</span>';
				noDataHtml += '</div>';
				$("#task-div").html(noDataHtml);
			}
		}
	});
}

/**
 * 关联任务手机
 */
function taskMobile(boItemName, boId, processInstanceId, versionId, ccTask) {
	var startX, startY, endX, endY;
	$('body').on('touchstart', function (e) {
		//获取接触屏幕时的X和Y
		startX = e.originalEvent.changedTouches[0].pageX,
			startY = e.originalEvent.changedTouches[0].pageY;
	});
	$('body').on('touchmove', function (e) {
		//获取滑动屏幕时的X,Y
		endX = e.originalEvent.changedTouches[0].pageX,
			endY = e.originalEvent.changedTouches[0].pageY;
		//获取滑动距离
		distanceX = endX - startX;
		distanceY = endY - startY;
		// 列表在顶端的时候，下拉body，阻止事件，防止ios机body出现滚动条
		if (Math.abs(distanceX) < Math.abs(distanceY) && distanceY > 0 && $("#task-div").scrollTop() == 0) {
			return false;
		}
	});
	var html = "<div id='tasks'><header id='mobile-header' class='mui-bar mui-bar-nav'>";
	html += "<button type='button' id='main-from-to-back' class='mui-action-back mui-btn mui-btn-blue mui-btn-link mui-btn-nav mui-pull-left'><span class='mui-icon' style='padding-right:25px;'></span>" + 取消 + "</button>";
	html += "<button type='button' id='main-from-choose-ok' class='mui-btn mui-btn-blue mui-btn-link mui-pull-right'>" + 确定 + "</button>";
	html += "<button type='button' id='main-from-clear' class='mui-btn mui-btn-blue mui-btn-link mui-pull-right'>" + 清空 + "</button>";
	html += "</header>";
	html += "<div style='width:100%;height:100%;margin-top:50px;overflow:hidden;' id='open-mobile-ui-div'>";
	html += "<ul id='tool-div' class='mui-table-view' style='box-shadow:1px 1px 3px #999999;margin-bottom:5px;'>";
	if (!versionId) {
		html += "<li class='mui-table-view-cell'>";
		html += "<input type='text' style='position:relative;' name='group_mobileopen' readonly class='mui-input-right' value='' id='group' placeholder='" + 关联流程分类 + "'><span class='mui-icon-span'><span class='mui-icon mui-input-right'></span></span>";
		html += "</li>";
	}
	html += "<li class='mui-table-view-cell' id='searchLi'>";
	html += "<input type='text' class='mui-input-right' style='width:100%;' placeholder='" + 搜索任务标题 + "' id='filterSearcher'>";
	html += "</li></ul><div id='task-div' style='overflow-y:scroll;'><ul id='taskList' class='mui-table-view'></ul></div>";
	parent.$("#boItemNameSearch_div").html(html);
	parent.$("#boItemNameSearch_div").show();
	var fn = function (list, groups) {
		//绑定按钮事件
		parent.$("#main-from-to-back").off("tap").on("tap", function (e) {
			parent.$("#boItemNameSearch_div").hide();
			$("body").off("touchstart").off("touchmove");
			e.stopPropagation();
		});
		parent.$("#main-from-choose-ok").off("click").on("click", function () {
			mobileTaskChooseOk(boItemName, processInstanceId, boId);
		});
		parent.$("#main-from-clear").off("click").on("click", function () {
			parent.$("#boItemNameSearch_div").hide();
			$("body").off("touchstart").off("touchmove");
			var frm = parent.$("#AWS_RELEATE_TASK_" + boItemName);
			frm.contents().find("form li").remove();
			frm.css('height', frm.contents().find('form').height());
			$("#" + boItemName).val("");
		});
		var groupHtml = "<div style='display:none;' id='groups'><header id='mobile-header' class='mui-bar mui-bar-nav'>";
		groupHtml += "<a class='mui-icon mui-pull-left' id='task-to-back'><font size='4'>" + 取消 + "</font></a>";
		groupHtml += "<a class='mui-icon mui-pull-right' id='task-choose-ok' style='margin-left: 0px !important;'><font size='4'>" + 确定 + "</font></a>";
		groupHtml += "<a class='mui-icon mui-pull-right' id='task-radio-all-clear' style='margin-right: 0px !important;'><font size='4'>" + 清空 + "</font></a>";
		groupHtml += "</header>";
		groupHtml += "<div style='width:100%;margin-top:50px;overflow:auto;' id='open-mobile-ui-div'>";
		for (var i = 0; i < groups.length; i++) {
			var obj = groups[i];
			var key = obj.key;
			var value = obj.value;
			groupHtml += "<div class='mui-input-row mui-radio mui-open-ui'>";
			groupHtml += "<label>" + value + "</label>";
			groupHtml += "<input name='group_check' value='" + key + "' type='radio' style='top:10px;' >";
			groupHtml += "</div>";
		}
		parent.$("#tasks").after(groupHtml);
		parent.$("#group").parent().on("click", function () {
			$("#groups #open-mobile-ui-div").height($(parent.window).height() - $("#mobile-header").height());
			parent.$("#tasks").hide();
			parent.$("#groups").show();
			parent.$("#task-to-back").off("click").on("click", function () {
				parent.$("#groups").hide();
				parent.$("#tasks").show();
			});
			parent.$("#task-radio-all-clear").off("click").on("click", function () {
				parent.$("input[type=radio]").check("uncheck");
				parent.$("#group").val("");
				parent.$("#group").attr("tit", "");
			});
			parent.$("#task-choose-ok").off("click").on("click", function () {
				var value = parent.$("#groups input[type=radio]:checked").val();
				var key = parent.$("#groups input[type=radio]:checked").prev().html();
				parent.$("#group").val(key);
				parent.$("#group").attr("tit", value);
				parent.$("#groups").hide();
				parent.$("#tasks").show();
				if (value != undefined) {
					value = "~~~" + value;
				} else {
					value = "";
				}
				doSearch(boItemName, boId, processInstanceId, versionId, ccTask, value, null, null);
			});
		});
		parent.$("#filterSearcher").buttonedit({
			onClick: function (e) {
				var searcherProcessId = parent.$("#group").attr("tit") ? parent.$("#group").attr("tit") : "";
				var searcherTitle = parent.$("#filterSearcher").val().trim();
				var condition = "^^^";
				if (searcherTitle.trim() != "") {
					condition += searcherTitle;
				}
				if (searcherProcessId != "") {
					condition += "~~~" + parent.$("#group").attr("tit");
				}
				doSearch(boItemName, boId, processInstanceId, versionId, ccTask, condition, null);
			}
		});
	};
	doSearch(boItemName, boId, processInstanceId, versionId, ccTask, null, fn);
}

/**
 * 关联流程任务数据回填
 */
function mobileTaskChooseOk(boItemName, processInstanceId, boId) {
	var value = "";
	var checkboxes = parent.$("#boItemNameSearch_div").find("input[type=\"checkbox\"]");
	for (var i = 0; i < checkboxes.length; i++) {
		if ($(checkboxes[i]).prop("checked") == true) {
			value += $(checkboxes[i]).val() + " ";
		}
	}
	if (value.length > 0) {
		value = value.substring(0, value.length - 1);
	}
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		data: {
			sid: frmMain.sid.value,
			cmd: 'CLIENT_UI_RELATEDPROCESSTASK_LIST_DATA',
			value: value
		},
		success: function (r) {
			var iframe = parent.$("#relateframe_" + boItemName);
			$("#" + boItemName).val(value);//
			iframe.contents().find("#mobileList ul").html(r.data.data);
			iframe.height(iframe.contents().find("form").height());
			parent.$("#boItemNameSearch_div").hide();
			if (window.onTaskSelectedEvent) { //选择事件
				window.onTaskSelectedEvent(iframe.contents().find("#boName").val(), boItemName, r.data.jsonArrayVal);
			}
		}
	});
}

function winOpen(boItemName, url) {
	var srcURL = encodeURI(url);
	if ($("#isMobile").val() == "true") {
		try {
			if (navigator.userAgent.toLowerCase().indexOf("awsmobileportal") != -1) {
				awsWebview.openWebview(srcURL);
			} else {
				window.open(srcURL);
			}
		} catch (e) {
			window.location = srcURL;
		}
	} else {
		if ($.browser.isIE8) {
			window.open(srcURL, "_newWin" + boItemName, 'width=' + (screen.availWidth - 15) + ',height=' + (screen.availHeight - 60) + ',location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes');
		} else {
			window.open(srcURL, "_newWin" + boItemName);
		}
	}
}

/**
 * 手机预览文件
 */
function mobileOpenUrl(openType, url, fileName, fileSize) {
	if (url.indexOf("_w_sid=ck") > -1) {
		url = url.replace("_w_sid=ck", "_w_sid=" + getCookie("AWSSESSIONID"));
	}
	var head = window.location.href.substring(0, window.location.href.indexOf("/w"));
	if (window.location.href.indexOf("/or") > -1) {
		head = window.location.href.substring(0, window.location.href.indexOf("/or"));
	}
	url = url.replace("./", head + "/");
	if (openType == "awsWebview") {
		awsWebview.openWebview(url);
	} else if (openType == "window") {
		// 小程序测试代码
		// var ua = navigator.userAgent.toLowerCase();
		// if (ua.indexOf("mini")) {
		// 	try {
		// 		var wxApi = wx;
		// 		if ($("#isMainForm").val() == "false") {
		// 			wxApi = parent.wx;
		// 		}
		// 		// 判断如果页面在iframe中，可能是被DW引用，仅微信场景，尝试调用父页面的微信api，如果调用不到，也不会出错
		// 		if (self.frameElement && self.frameElement.tagName == "IFRAME") {
		// 			try {
		// 				if (parent.wx) {
		// 					wxApi = parent.wx;
		// 				}
		// 			} catch (e) {
		// 			}
		// 		}
		// 		if (fileSize == 0) {
		// 			fileSize = 1;
		// 		}
		// 		fileName = fileName.replace(/\*|\||%/g, "");
		// 		try {
		// 			wxApi.previewFile({urls: [url], showmenu: false});
		// 		} catch (e) {
		// 		}
		// 	} catch (e) {
		// 	}
		// 	return false;
		// }
		if (window.cameraType == "DD" || window.dd || window.dingtalk) {
			dd.biz.util.openLink({
				url: url,//要打开链接的地址
				onSuccess: function (result) {
					/**/
				},
				onFail: function (err) {
				}
			});
		} else {
			// 如果处于子表中，跳到上一级打开文件
			if (self.frameElement && self.frameElement.tagName == "IFRAME") {
				parent.window.location.href = url;
			} else {
				window.location.href = url;
			}
		}
	} else if (openType == "wxwork") {
		try {
			var wxApi = wx;
			if ($("#isMainForm").val() == "false") {
				wxApi = parent.wx;
			}
			// 判断如果页面在iframe中，可能是被DW引用，仅微信场景，尝试调用父页面的微信api，如果调用不到，也不会出错
			if (self.frameElement && self.frameElement.tagName == "IFRAME") {
				try {
					if (parent.wx) {
						wxApi = parent.wx;
					}
				} catch (e) {
				}
			}
			if (fileSize == 0) {
				fileSize = 1;
			}
			fileName = fileName.replace(/\*|\||%/g, "");
			try {
				wxApi.previewFile({url: url, name: fileName, size: fileSize});
			} catch (e) {
			}
		} catch (e) {
		}
		return false;
	} else if (openType == "welink") {
		try {
			HWH5.previewImage({index: '0', imageArray: [url], watermark: true});
		} catch (e) {
		}
		return false;
	}
	return false;
}

function mobileFileDownload(downloadUrl, fileName) {
	var head = window.location.href.substring(0, window.location.href.indexOf("/w"));
	if (window.location.href.indexOf("/or") > -1) {
		head = window.location.href.substring(0, window.location.href.indexOf("/or"));
	}
	downloadUrl = downloadUrl.replace("./", head + "/");
	if ($.browser.isAWSMobilePortalApp) {
		// if ($.browser.isAndroid) {
		if (downloadUrl.indexOf("./df") == 0 || downloadUrl.indexOf("r/df") > -1) {
			$("#downfileFrame")[0].contentWindow.location.href = downloadUrl;
		}
		// } else {
		// 	awsWebview.openWebview(downloadUrl);
		// }
	} else if (window.cameraType == "DD" || window.dd || window.dingtalk) {
		if ($.browser.isAndroid) {
			mobileOpenUrl("window", downloadUrl);
			//window.location.href = downloadUrl;
		} else {
			downloadUrl = downloadUrl.replace("./", head + "/");
			downloadUrl = "dingtalk://dingtalkclient/action/jump?url=" + encodeURIComponent(downloadUrl);
			var a = document.createElement('a');
			a.setAttribute("href", downloadUrl);
			document.body.appendChild(a);
			a.click();
			setTimeout(function () {
				document.body.removeChild(a);
			}, 1000);
		}
	} else if ($.browser.isFeishu) {
		if ($.browser.isAndroid) {
			window.location.href = downloadUrl;
		} else {
			downloadUrl = downloadUrl.replace("./", head + "/");
			if ($("#isMainForm").val() == "false") {
				parent.h5sdk.ready(function () {
					parent.h5sdk.biz.util.openLink({
						url: downloadUrl,
						title: ""
					});
				});
			} else {
				window.h5sdk.ready(function () {
					window.h5sdk.biz.util.openLink({
						url: downloadUrl,
						title: ""
					});
					/*tt.downloadFile({
						url: downloadUrl,
						success(res) {
							if (res.statusCode === 200) {
								console.log('${res.tempFilePath}');
							}
						},
						fail(res) {
							console.log(`downloadFile 调用失败`);
						}
					});*/
				});
			}
		}
	} else {
		// URL直接跳转，不做判断了
		// if (downloadUrl.indexOf("./df") == 0) {
		$("#downfileFrame")[0].contentWindow.location.replace(downloadUrl);
		// }
	}
	return false;
}

/**
 * 手机打开
 */
function mobileDiv(url) {
	$.mask();
	var frame = $("<iframe id='newIfram' style='width:100%;height:100%;border:0;' src='" + url + "'></iframe>");
	var div = $("<div style='overflow: hidden;top:40px;left:40px;display: flex;position: absolute;z-index:160;' id='newWin'></div>");
	$("body").append(div);
	div.append(frame);
	frame.on("load", function () {
		frame.contents().find("body").css("margin", "0").css("overflow", "hidden");
		var bodyW = $(window).width();
		var maxW = bodyW - 40;
		var bodyH = $(window).height();
		try {
			var imgW = frame.contents().find("img").width();
			var imgH = frame.contents().find("img").height() + 30;
			var w = imgW < maxW ? imgW : maxW;
			div.width(w);
			div.css("left", (bodyW - w) / 2 + "px").css("top", $(window).scrollTop() + 40 + "px"); //
		} catch (e) {
		}
	});
	$("#window-mask").on("click", function () {
		div.remove();
		$.mask("close");
	});
}

/**
 * 手机团队小组ui
 */
var mobileTeamUi = {
	openMobileTeamUi: function (boItemName, url, config, form, formConfig) {
		fieldName = boItemName;
		var h = $("#aws-form-container").height();
		var divName = boItemName + "_div";
		var iframename = boItemName + "_ifm";
		var width = $(window).width();
		var height = $(window).height();
		var html = "<header class='mui-bar mui-bar-nav' id='userHeader'>";
		html += "<a class='mui-icon mui-pull-left'  id='chooseUserBack'>";
		html += "<font size='4'>" + 取消 + "</font>";
		html += "</a>";
		html += "<a id='clearTeamValue' style='right:86px;' class='mui-icon mui-pull-right' onclick=''>";
		html += "<font size='4'>" + 清空 + "</font>";
		html += "</a>";
		html += "<a id='setTeamValue' class='mui-icon mui-pull-right' onclick=''>";
		html += "<font size='4'>" + 确定 + "</font>";
		html += "</a>";
		html += "</header>";
		html += "<iframe  id='" + iframename + "' frameborder=0 style='width:100%;height:100%;position:relative;top:44px;' src='" + url + "'></iframe>";
		$("#boItemNameSearch_div").html(html);
		$("#setTeamValue").off("click").on("click", function (e) {
			if (form == "address") {
				setTimeout(function () {
					mobileDialogOpen.chooseDone();
				}, 12);
				e.preventDefault();
				e.stopPropagation();
			} else {
				if (config.teamSetting.choiceType == 'multiple') {
					$("#" + iframename)[0].contentWindow.getTeamValue(boItemName, config);
				} else {
					$("#" + iframename)[0].contentWindow.setRadio();
				}
			}
			mobileTeamUi.close();
		});
		$("#clearTeamValue").off("click").on("click", function () {
			if (form == "address") {
				mobileDialogOpen.emptyAddress();
			} else {
				$("#" + iframename)[0].contentWindow.clearTeamVal(boItemName, config.teamSetting.choiceType);
			}
		});
		$("#chooseUserBack").off("click").on("click", function () {
			if (form == "address") {
				mobileDialogOpen.openMobileAddress("", "", boItemName, "", formConfig, false);
			} else {
				mobileTeamUi.close();
			}
		});
		mobileTeamUi.openMobileDialog();
	},
	openMobileDialog: function () {
		mobileTeamUi.scrollTop = getBodyScrollTop();
		$("#frmMain").hide();
		$("#boItemNameSearch_div").show();
	},
	close: function (isSelf) {
		$("#boItemNameSearch_div").hide();
		$("#boItemNameSearch_div").html("");
		$("#frmMain").show();
		setTimeout(function () {
			setBodyScrollTop(mobileTeamUi.scrollTop);
			mobileTeamUi.scrollTop = 0;
		}, 30);
	}
};
var mobileGridDictionary = {
	openMobileGridDictionary: function (boItemName, url, isMultiple, param) {
		fieldName = boItemName;
		var h = $("#aws-form-container").height();
		var divName = boItemName + "_div";
		var iframename = boItemName + "_ifm";
		var width = $(window).width();
		var height = $(window).height();
		var html = "<header class='mui-bar mui-bar-nav' id='userHeader'>";
		html += "<a class='mui-icon' style='left: 19px;position: absolute;' onclick='mobileGridDictionary.close();' id='chooseUserBack'>";
		html += "<font size='4'>" + 取消 + "</font>";
		html += "</a>";
		var styleRight = "";
		if (isMultiple) {
			html += "<div style='display:inline-block;font-size:16px;color:#707070;margin:12px 0 0 65px;'>" + 已选 + '：' + "<span style='color:#FFC66D;font-size: 18px;'><span id='selectedCount'>0</span>" + 项 + "</span></div>";
			html += "<a id='setTreeValue' class='mui-icon' style='right: 15px;position: absolute;' onclick=''>";
			html += "<font size='4'>" + 确定 + "</font>";
			html += "</a>";
			styleRight = "style='right:33px;'";
		}
		/*if ($("#" + boItemName).val() != "") {

		}*/
		//字典的清空需要根据后边配置来展示
		html += "<a id='clearGridValue' class='mui-icon' style='right: " + (isMultiple ? 60 : 15) + "px;position: absolute;' onclick=''>";
		html += "<font size='4'>" + 清空 + "</font>";
		html += "</a>";
		html += "</header>";
		if (param != null) {
			url = "";
		}
		html += "<iframe  id='" + iframename + "' frameborder=0 style='width:100%;height:100%' src='" + url + "'></iframe>";
		$("#boItemNameSearch_div").html(html);
		if (param != null) {
			// 手机数据字典的form提交，会导致钉钉鉴权失败，修改为get方式访问字典
			url = "./w?";
			$.each(param, function (key, val) {
				var val = param[key];
				if (key == "action" || key == "needTarget") {
					return true;
				}
				if (typeof val == "object") {
					val = JSON.stringify(param[key]);
				}
				url += key + "=" + encodeURIComponent(val) + "&";
			});
			$("#" + iframename)[0].contentWindow.location.replace(url);
			// openUrlByFrame(iframename, param, true);
		}
		$("#setTreeValue").off("click").on("click", function () {
			var isOk = $("#" + iframename)[0].contentWindow.getFormValue();
			if (isOk === false) {
				return false;
			}
			executeDynamicRule(boItemName, $("#" + boItemName).val());
			$("#" + fieldName).trigger("change");
			mobileGridDictionary.close();
		});
		$("#clearGridValue").off("click").on("click", function () {
			// $("#" + iframename)[0].contentWindow.clearGridValue(boItemName, isMultiple);
			$("#" + iframename)[0].contentWindow.clearGridValue($("#" + iframename)[0].contentWindow.document.frmMain.targetFields.value, isMultiple);
			executeDynamicRule(boItemName, '');
			mobileGridDictionary.close();
		});
		mobileGridDictionary.openMobileDialog();
	},
	openMobileDialog: function () {
		mobileGridDictionary.scrollTop = getBodyScrollTop();
		$("#frmMain").hide();
		$("#boItemNameSearch_div").show();
	},
	close: function (isSelf) {
		$("#boItemNameSearch_div").hide();
		$("#boItemNameSearch_div").html("");
		$("#frmMain").show();
		setTimeout(function () {
			setBodyScrollTop(mobileGridDictionary.scrollTop);
			mobileGridDictionary.scrollTop = 0;
		}, 30);
	}
};

/**
 * 网格手机数据字典
 */
function gridDictionaryMobile(boItemName, url, isMultiple) {
	fieldName = boItemName;
	var h = $("#aws-form-container").height();
	var divName = boItemName + "_div";
	var iframename = boItemName + "_ifm";
	var width = $(window).width();
	var height = $(window).height();
	var listH = $("#boItemNameSearch_div").height() - 75;
	var html = "<header class='mui-bar mui-bar-nav' id='userHeader'>";
	html += "<a class='mui-icon mui-pull-left' onclick='mobileChooseDivShow.close();' id='chooseUserBack'>";
	html += "<font size='4'>" + 取消 + "</font>";
	html += "</a>";
	if (isMultiple) {
		html += "<a id='setTreeValue' class='mui-icon mui-pull-right' onclick=''>";
		html += "<font size='4'>" + 确定 + "</font>";
		html += "</a>";
	}
	html += "</header>";
	html += "<iframe  id='" + iframename + "' frameborder=0 style='width:100%;height:100%' src='" + url + "'></iframe>";
	$("#boItemNameSearch_div").html(html);
	$("#setTreeValue").off("click").on("click", function () {
		$("#" + iframename)[0].contentWindow.getFormValue();
		mobileChooseDivShow.close();
	});
	mobileChooseDivShow.openMobileDialog();
}

/**
 * 树形手机数据字典
 */

var treeDictMobile = {
	config: null,
	data: null, //key 值 映射
	multiselect: false,
	separator: null,
	multData: null, //多选选中值
	isGetLeaf: false,
	isGetParent: false,
	openWindow: parent,
	fillBackFieldsConfig: null,
	scrollTop: 0,
	init: function (boItemName, config) {
		this.openWindow = $("#grid_data_open_frame_mobile").length > 0 ? window : parent;
		this.scrollTop = getBodyScrollTop();
		this.config = config;
		this.data = {};
		this.multiselect = this.config.multiselect ? true : false;
		this.isGetLeaf = this.config.mappingRule.indexOf("leaf") > -1 ? true : false;
		this.isGetParent = this.config.mappingRule.indexOf("parent") > -1 ? true : false;
		this.fillBackFieldsConfig = this.config.fillBackFields.split("|");
		this.multData = [];
		if (this.multiselect) {
			this.separator = this.config.separator;
			this.initHtmlData();
		}
		var isMobile = $("#isMobile").val();
		if (isMobile || isMobile == 'true') {
			var that = this;
			var fn = function (r, listHtml) {
				var listH = $(window).height() - 78;
				var html = "<header class='mui-bar mui-bar-nav' id='userHeader'>";
				html += "<a class='mui-icon mui-pull-left' onclick='' id='chooseUserBack'>";
				html += "<font size='4'>" + 取消 + "</font>";
				html += "</a>";
				if (that.multiselect) {
					html += "<a id='setTreeValue' class='mui-icon mui-pull-right' style='margin-left:0px;' onclick=''>";
					html += "<font size='4'>" + 确定 + "</font>";
					html += "</a>";
				}
				html += "<a id='clearTreeValue' class='mui-icon mui-pull-right' style='margin-left:0px;margin-right:0px;' onclick=''>";
				html += "<font size='4'>清空</font>";
				html += "</a>";
				if (that.multiselect) {
					html += "<a id='editTreeDatas' class='mui-icon mui-pull-right' style='margin-left:0px;margin-right: 0px;display:none;' onclick=''>";
					html += "<font size='4'>" + 编辑选中数据 + "</font>";
					html += "</a>";
				}
				html += "</header>";
				html += "<div class='treeDictDiv'>";
				html += "<div class='path'></div>";
				html += "<div class='ulList' style='height:" + listH + "px'>";
				html += "<ul class='mui-table-view'>";
				html += listHtml;
				html += "</ul></div></div>";
				var win = parent;
				if ($("#grid_data_open_frame_mobile").length > 0) {
					win = window;
				}
				win.$("#boItemNameSearch_div").html(html);
				mobileChooseDivShow.openMobileDialog();
				that.setPath(-1);
				win.$("#chooseUserBack").off("click").on("click", function () {
					var spans = win.$("#boItemNameSearch_div .treeDictDiv span[pathId]");
					if (spans.length == 1) {
						that.close();
					} else {
						spans.eq(spans.length - 2).click();
					}
				});
				win.$("#editTreeDatas").off("click").on("click", function () {
					that.editTreeDatas();
				});
				win.$("#setTreeValue").off("click").on("click", function () {
					that.getValue();
				});
				win.$("#clearTreeValue").off("click").on("click", function () {
					$("#" + boItemName).val("").trigger("change");
					$("#" + boItemName + "VAL").val("");
					that.close();
				});
				that.isShowEditBtn();
			};
			this.getTreeDictHtml(-1, "/", fn);
		}
	},
	buildNoIDKey: function (data) {
		var key = "";
		for (var s = 0; s < this.fillBackFieldsConfig.length; s++) {
			if (s != 0) {
				key += "|";
			}
			key += data[this.fillBackFieldsConfig[s]];
		}
		return key;
	},
	initHtmlData: function () {
		var fBFs = this.fillBackFieldsConfig;
		var datay = [];
		var length = 0;
		for (var i = 0; i < fBFs.length; i++) {
			var filed = fBFs[i];
			var fval = $("#" + filed).val();
			var fdval = fval;
			if ($("#" + filed + "VAL").length > 0) {
				fdval = $("#" + filed + "VAL").val();
			}
			if (fval == "") {
				return;
			}
			var fv = fval.split(this.separator);
			var fd = fdval.split(this.separator);
			if (length == 0) {
				length = fv.length;
			} else if (length != fv.length) {
				//如果各个字段值的数量不对应，则不提供回显功能
				return;
			}
			for (var j = 0; j < fv.length; j++) {
				var val = fv[j];
				if (!datay[j]) {
					datay[j] = {};
				}
				datay[j][filed] = val;
			}
		}
		for (var i = 0; i < datay.length; i++) {
			var key = this.buildNoIDKey(datay[i]);
			this.data[key] = {
				fillBackFields: datay[i],
				displayFieldValue: fd[i] ? fd[i] : datay[i]
			};
			this.multData.push({
				value: key,
				displayVal: fd[i] ? fd[i] : key
			});
		}
	},
	getTreeDictHtml: function (pid, name, fn) {
		var that = this;
		// var currentFormdata = awsui.encode(AWSForm.getFormData());
		// if ($("#mainFormData").length > 0) {
		// 	currentFormdata = $("#mainFormData").val();
		// }
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			alert: false,
			data: {
				sid: $("#sid").val(),
				config: BASE64.encoder(escape(JSON.stringify(that.config))),
				pid: pid,
				cmd: 'CLIENT_UI_TREEDICTIONARY_FILLBACK_LOADDATA',
				formData: awsui.encode(AWSForm.getFormData()),
				rowData: awsui.encode(AWSForm.getFormData())
			},
			ok: function (r) {
				var isAllPath = that.config.allPath;
				var displayField = that.config.displayField;
				var html = "";
				if (r.result == "ok" && r.data.data != null) {
					for (var i = 0; i < r.data.data.length; i++) {
						var tdata = that.data[r.data.data[i]["pid"]];
						if (isAllPath) {
							var cfillbackFields = r.data.data[i].fillBackFields;
							var childNode = r.data.data[i];
							$.each(cfillbackFields, function (k, v) {
								cfillbackFields[k] = tdata != null ? (tdata.fillBackFields[k] + that.config.allPathSeparator + v.split("^")[1]) : v;
							});
							// 添加节点绝对路径展示值  用于回填展示
							var newDisplayFieldVal = "";//
							if (displayField != undefined && displayField != "" && tdata != null) {
								newDisplayFieldVal = tdata['displayFieldValue'] + that.config.allPathSeparator + childNode.displayFieldValue;
								childNode.displayFieldValue = newDisplayFieldVal;
							}
						}
						var d = r.data.data[i];
						if (that.multiselect) {
							var mcls = "mui-table-view-cell mui-indexed-list-item mui-checkbox mui-left mui-address-li";
							var inputextend = " style='top:13px;left:13px;' ";
							var checkVal = d.id;
							if (d.getFieldValue && d.getFieldValue != '') {
								checkVal = d.getFieldValue;
							}
							var check = that.isCheck(checkVal, name, d.fillBackFields);
							if (d.isLeaf) {
								if (that.isGetLeaf) {
									html += "<li class='" + mcls + " leaf ' checkVal='" + checkVal + "' value='" + d.id + "' pid='" + (d.pid != null ? d.pid : -1) + "'><div class='mui-address-div'><input name='listCheck' type='checkbox' " + check + inputextend + "><span style='margin-left:30px;'>" + d.name + "</span><div></li>";
								} else {
									html += "<li class='mui-table-view-cell  leaf simple' checkVal='" + checkVal + "' value='" + d.id + "' pid='" + (d.pid != null ? d.pid : -1) + "'>" + d.name + "</li>";
								}
							} else {
								//是否可选非叶子节点
								if (that.isGetParent) {
									var sh = "<div class='mui-address-div'><input name='listCheck' type='checkbox'" + check + inputextend + "><a class='mui-navigate-right' style='margin-left: 30px;'>" + d.name + "</a></div>";
									html += "<li class='" + mcls + "  branches' checkVal='" + checkVal + "'  value='" + d.id + "' pid='" + (d.pid != null ? d.pid : -1) + "'>" + sh + "</li>";
								} else {
									html += "<li class='mui-table-view-cell  branches ' checkVal='" + checkVal + "'  value='" + d.id + "' pid='" + (d.pid != null ? d.pid : -1) + "'><a class='mui-navigate-right simple'>" + d.name + "</a></li>";
								}
							}
							check = "<div class='mui-address-div'><input name='listCheck' type='checkbox' checked></div>";
						} else {
							if (d.isLeaf) {
								html += "<li class='mui-table-view-cell  leaf simple' checkVal='" + checkVal + "' value='" + d.id + "' pid='" + (d.pid != null ? d.pid : -1) + "'>" + d.name + "</li>";
							} else if (that.isGetParent) {
								html += "<li class='mui-table-view-cell  branches' checkVal='" + checkVal + "'  value='" + d.id + "' pid='" + (d.pid != null ? d.pid : -1) + "'><a class='mui-navigate-right fdict'>" + d.name + "</a><div class='parentGetValDiv'></div></li>";
							} else {
								html += "<li class='mui-table-view-cell  branches' checkVal='" + checkVal + "' value='" + d.id + "' pid='" + (d.pid != null ? d.pid : -1) + "'><a class='mui-navigate-right fdict'>" + d.name + "</a></li>";
							}
						}
						that.data[d.id] = d;
					}
					if (fn) {
						fn(r.data, html);
					}
					that.treeDictMobileBind();
				}
			},
			err: function (r) {
				$.simpleAlert(r.msg, r.result);
			}
		});
	},
	isCheck: function (val, name, data) {
		var key = this.buildNoIDKey(data);
		for (var i = 0; i < this.multData.length; i++) {
			if (this.multData[i].value == val) {
				return "checked";
			}
			if (!this.multData[i].path && this.multData[i].value == key) {
				//删除原来的id
				//data[val] = this.data[key];
				delete this.data[key];
				var path = this.openWindow.$("#boItemNameSearch_div .treeDictDiv .path").text();
				this.multData[i].value = val;
				this.multData[i].path = path + name;
				return "checked";
			}
		}
		return "";
	},
	treeDictMobileBind: function () {
		var that = this;
		var win = this.openWindow;
		if (this.isGetLeaf) {
			if (!this.multiselect) {
				win.$("#boItemNameSearch_div .treeDictDiv .leaf").off("click").on("click", function (e) {
					// if (that.multiselect) {
					// 	if ($(e.target).is("input")) {
					// 		return true;
					// 	}
					// 	var inp = $(this).find("input");
					// 	inp.prop("checked", inp.prop("checked"));
					// 	that.checkToDo(inp);
					// } else {
					that.getValue($(this).attr("value"));
					// }
				});
			}
		} else {
			win.$("#boItemNameSearch_div .treeDictDiv .leaf").off("click").on("click", function (e) {
				$.simpleAlert("叶子节点不允许回填");
			});
		}
		win.$("#boItemNameSearch_div .treeDictDiv .branches").off("click").on("click", function (e) {
			if (that.multiselect && $(e.target).is("input")) {
				return true;
			}
			var id = $(this).attr("value");
			var name = $(this).find("a").text();
			that.getTreeDictHtml(id, name, function (data, html) {
				win.$("#boItemNameSearch_div .treeDictDiv .mui-table-view").html(html);
				that.setPath(id, name);
			});
		});
		if (that.multiselect) {
			win.$("#boItemNameSearch_div .treeDictDiv input").off("change").on("change", function (e) {
				var isMuiCome = "mui" == (e.originalEvent && e.originalEvent.detail ? e.originalEvent.detail[0] : null);
				if (isMuiCome && that.isGetParent && !$(this).parent().parent().hasClass("leaf")) {
					//变相防止父节点冒泡（点击进入下一层级时会点中checkbox）
					$(this).prop("checked", !$(this).prop("checked"));
					return true;
				}
				that.checkToDo($(this));
			});
		} else if (that.isGetParent) {
			win.$("#boItemNameSearch_div .treeDictDiv .parentGetValDiv").off("click").on("click", function (e) {
				that.getValue($(this).parent().attr("value"));
				that.close();
				return false;
			});
		}
	},
	checkToDo: function (obj) {
		var lio = obj.parent().parent();
		var val = lio.attr("value");
		var checkVal = lio.attr("checkVal");
		if (!checkVal) {
			checkVal = val;
		}
		if (obj.prop("checked")) {
			var path = this.openWindow.$("#boItemNameSearch_div .treeDictDiv .path").text();
			this.multData.push({
				value: val,
				path: path
			});
		} else {
			for (var i = 0; i < this.multData.length; i++) {
				if (this.multData[i].value == val || this.multData[i].value == checkVal) {
					this.multData.splice(i, 1);
					break;
				}
			}
		}
		this.isShowEditBtn();
	},
	setPath: function (id, name) {
		var html = "", win = this.openWindow;
		var obj = win.$("#boItemNameSearch_div .treeDictDiv span[pathId='" + id + "']");
		if (obj.length == 0) {
			var that = this;
			if (id == -1) {
				html += "<span pathId=" + id + ">/</span>";
			} else {
				html += win.$("#boItemNameSearch_div .treeDictDiv .path").html() + "<span pathId=" + id + ">" + name + "/</span>";
			}
			win.$("#boItemNameSearch_div .treeDictDiv .path").html(html);
			var tspans = win.$("#boItemNameSearch_div .treeDictDiv .path span");
			tspans.off("click").on("click", function () {
				if ($(this).is(tspans.eq(tspans.length - 1))) {
					return;
				}
				var id = $(this).attr("pathId");
				var name = $(this).text().replace(/\/$/g, "");
				that.getTreeDictHtml(id, name, function (data, html) {
					win.$("#boItemNameSearch_div .treeDictDiv .mui-table-view").html(html);
					that.setPath(id, name);
				});
			});
		} else {
			obj.nextAll().remove();
		}
	},
	close: function () {
//		mobileDialogOpen.chooseUserBack();
		mobileChooseDivShow.close();
		setTimeout(function () {
			setBodyScrollTop(treeDictMobile.scrollTop);
		}, 30);
	},
	isShowEditBtn: function () {
		if (this.multData.length > 0) {
			this.openWindow.$("#editTreeDatas").show();
		} else {
			this.openWindow.$("#editTreeDatas").hide();
		}
	},
	editTreeDatas: function () {
		if (this.multData.length == 0) {
			return;
		}
		var listHtml = "", win = this.openWindow;
		var mcls = "mui-table-view-cell mui-indexed-list-item mui-checkbox mui-left mui-address-li";
		var inputextend = " style='top:13px;left:13px;' ";
		for (var i = 0; i < this.multData.length; i++) {
			var d = this.multData[i];
			var name = "";
			if (d.path) {
				name = this.data[d.value].name;
			} else {
				name = d.displayVal;
			}
			listHtml += "<li class='" + mcls + "' value='" + d.value + "'><div class='mui-address-div'><input name='listCheck' type='checkbox' " + inputextend + "><span style='margin-left:30px;'>" + name + "</span><div></li>";
		}
		if (win.$("#editTreeDatas_div").length > 0) {
			win.$("#editTreeDatas_div .treeDictDiv .mui-table-view").html(listHtml);
		} else {
			var html = "<div id='editTreeDatas_div' class='mui-search-div' style='display: none;'><header class='mui-bar mui-bar-nav' id='userHeader'>";
			html += "<a class='mui-icon mui-pull-left' id='treeEditBack'>";
			html += "<font size='4'>" + 取消 + "</font>";
			html += "</a>";
			html += "<a id='deleteTreeData' class='mui-icon mui-pull-right'>";
			html += "<font size='4'>" + 删除 + "</font>";
			html += "</a>";
			html += "</header>";
			html += "<div class='treeDictDiv'>";
			html += "<div class='path'>" + 编辑选中数据 + "</div>";
			html += "<div class='ulList' style='height:auto'>";
			html += "<ul class='mui-table-view'>";
			html += listHtml;
			html += "</ul></div></div></div>";
			win.$("#boItemNameSearch_div").parent().append(html);
		}
		var that = this;
		win.$("#treeEditBack").off("click").on("click", function () {
			that.editTreeDatasBack();
		});
		win.$("#deleteTreeData").off("click").on("click", function () {
			win.$("#editTreeDatas_div .treeDictDiv input:checked").each(function () {
				var lio = $(this).parent().parent();
				for (var i = 0; i < that.multData.length; i++) {
					if (that.multData[i].value == lio.attr("value") || that.multData[i].value == lio.attr("checkval")) {
						that.multData.splice(i, 1);
						break;
					}
				}
				lio.remove();
			});
			if (that.multData.length == 0) {
				that.editTreeDatasBack();
			}
		});
		win.$("#boItemNameSearch_div").hide();
		win.$("#editTreeDatas_div").show();
	},
	editTreeDatasBack: function () {
		var that = this, win = this.openWindow;
		win.$("#editTreeDatas_div").hide();
		//如果页面有选中的节点但被删除，取消选中
		win.$("#boItemNameSearch_div .treeDictDiv input:checked").each(function () {
			var val = $(this).parent().parent().attr("value");
			var checkVal = $(this).parent().parent().attr("checkval");
			if (!checkVal) {//避免回填值是其他字段，比较的字段固定为id
				checkVal = val;
			}
			var uncheck = true;
			for (var i = 0; i < that.multData.length; i++) {
				if (that.multData[i].value == val || that.multData[i].value == checkVal) {
					uncheck = false;
					break;
				}
			}
			if (uncheck) {
				$(this).prop("checked", false);
			}
		});
		this.isShowEditBtn();
		win.$("#boItemNameSearch_div").show();
	},
	getValue: function (val, isGrid) {
		var win = this.openWindow;
		if (isMobile) { // 手机表单先关闭当前页面，防止simpleAlert位置不对
			this.close();
		}
		var selectNodeArray = [];
		if (this.multiselect) {
			for (var i = 0; i < this.multData.length; i++) {
				selectNodeArray.push(this.data[this.multData[i].value]);
			}
		} else {
			selectNodeArray[0] = this.data[val];
		}
		isGrid = isGrid ? true : false;
		var valueData = {};
		var displayValueData = {};
		var separator = this.separator;

		function buildValueData(x, value) {
			if (valueData[x]) {
				valueData[x] += separator + value;
			} else {
				valueData[x] = value;
			}
		}

		function buildDisplayValueData(x, value) {
			if (displayValueData[x]) {
				displayValueData[x] += separator + value;
			} else {
				displayValueData[x] = value;
			}
		}

		if (selectNodeArray.length == 0) {
			for (var s = 0; s < this.fillBackFieldsConfig.length; s++) {
				buildValueData(this.fillBackFieldsConfig[s], "");
			}
		}
		for (var m = 0; m < selectNodeArray.length; m++) {
			var selectNode = selectNodeArray[m];
			var fillBackValue = selectNode.fillBackFields;
			var config = this.config;
			for (var x in fillBackValue) {
				var temp = false;  // 当前判断结果
				var value = fillBackValue[x].indexOf("^") > -1 ? fillBackValue[x].split("^")[1] : fillBackValue[x]; // 要回填的值
				var fillBackDisplayValue = value;
				var sourveField = fillBackValue[x].split("^")[0];  // 要回填的源字段名
				if ($("#" + x).attr("componentid") == "AWSUI.TreeDictionary") {
					fillBackDisplayValue = selectNode.displayFieldValue;
					if (fillBackDisplayValue == "" || fillBackDisplayValue == undefined) {
						fillBackDisplayValue = value;
					}
				}
				if (!isGrid) {
					if (config.mappingRule == "") {
						buildValueData(x, value);
						buildDisplayValueData(x + "VAL", fillBackDisplayValue);
						executeDynamicRule(x, value);
					} else {
						var mapping = config.mappingRule;
						var rules = mapping.split(";");
						var msg = "";
						if (mapping.indexOf("parent") > -1) {
							if (!selectNode.isLeaf) {
								temp = true;
							} else {
								if (config.multiselect == true) {
								} else {
									msg = "叶子节点";
								}
							}
						}
						if (temp == false && mapping.indexOf("leaf") > -1) {
							if (selectNode.isLeaf) {
								temp = true;
							} else {
								if (config.multiselect == true) {
								} else {
									msg = "非叶子节点";
								}
							}
						}
						if (temp == false && config.multiselect != true) {
							win.$.simpleAlert(msg + "不允许被回填", "info", 1000, {
								model: true
							});
						}
						if (temp == true && mapping.indexOf(":") > 0) {
							for (var j = 0; j < rules.length; j++) {
								if (rules[j].indexOf(":") > 0) {
									var filterNode = rules[j];
									var filterFile = filterNode.split(":")[0];
									var filterValue = filterNode.split(":")[1];
									if (sourveField == filterFile && filterValue == value) {
										temp = true;
									} else {
										temp = false;
										if (config.multiselect) {
											break;
										}
										win.$.simpleAlert("当前节点不允许被回填", "info", 1000, {
											model: true
										});
									}
								}
							}
						}
						if (temp == true) {
							buildValueData(x, value);
							buildDisplayValueData(x + "VAL", fillBackDisplayValue);
							executeDynamicRule(x, value);
							hasTrueValue = true;
						}
					}
				}
			}
		}
		if (!isGrid) {
			$.each(valueData, function (key, value) {
				$("#" + key).val(value).trigger("change");
				$("#" + key + "VAL").val(displayValueData[key + "VAL"]);
				executeDynamicRule(key, value);
			});
			this.close();
		} else {
			//return awsui.encode(json);
		}
	}
};

/**
 * 数据字典附件回填
 */
function dictBackfillFile(params, isGrid, rowIndx) {
	if (params == null || params == "") {
		return;
	}
	var boId;
	if (isGrid == "true" || isGrid === true) {
		AWSGrid.getGrid(params.toBoDefName).awsGrid("quitEditMode");
		var record = AWSGrid.getGrid(params.toBoDefName).awsGrid("getRowData", rowIndx);
		boId = record["ID"];
	} else {
		boId = $("#boId").val();
		if ($("#isMainForm").val() == "false") {
			boId = $("#rowBoId").val();
		}
	}
	params.target = {
		boId: boId,
		repositoryName: "!form-ui-file-",
		processInstId: $("#processInstId").val(),
		taskInstId: $("#taskInstId").val()
	};
	params.appId = $("#appId").val();
	params.openState = $("#openState").val();
	var ps = {
		cmd: "CLIENT_UI_XMLDICT_FILEBACKFILL",
		sid: $("#sid").val(),
		copyInfo: awsui.encode(params)
	};
	disableAll();
	var result = null;
	var p = {
		type: "POST",
		url: "./jd",
		data: ps,
		dataType: "json",
		alert: false,
		async: false,
		success: function (r) {
			enableAll();
			if (r.result == "ok") {
				if (r.data != null) {
					var backHtml = r.data.backHtml;
					for (var i = 0, size = backHtml.length; i < size; i++) {
						var fieldInfo = backHtml[i];
						if (isGrid != "true" && isGrid != true) {
							$("#" + fieldInfo.field).val(fieldInfo.value);
						}
						var table = $("#awsuiFile_" + fieldInfo.field);
						if (window.isMobile) {
							table.children("div").each(function () {
								if ($(this).attr('id') != "up_" + fieldInfo.field + "_File") {
									$(this).remove();
								}
							});
							table.children("div:last").before(fieldInfo.html);
							UIInit.initUIFileCommonOp(fieldInfo.field);
						} else {
							table.find(".file_item").each(function (i) {
								$("#pop" + fieldInfo.field + "_" + $(this).attr("id")).remove();
								$(this).remove();
							});
							if (isGrid != "true" && isGrid != true) { //56721 ajax子表中的，网格数据字典附件回填到主表字段中了
								table.append(fieldInfo.html);
							}
							if (table.find(".file_item").length > 1) {
								$("#download_btn_" + fieldInfo.field).show();
							} else {
								$("#download_btn_" + fieldInfo.field).hide();
							}
							UIInit.initUIFileCommonOp(fieldInfo.field);
						}
					}
				}
			} else if (r.result == "warning") {
				result = r;
				return r;
			} else {
				$.simpleAlert("附件复制时出现错误：" + r.msg, r.result, 2000);
			}
		}
	};
	awsui.ajax.request(p);
	return result;
}

/**
 *平板字典手机适配
 * @param {Object} sid
 * @param {Object} config
 * @param {Object} boItemName
 * @param {Object} iframeName
 */
function flatDictionaryMoboile(sid, config, boItemName, iframeName) {
	fieldName = boItemName;
	var html = "";
	html += '<html>';
	html += '<head>';
	html += '<title>loading...</title>';
	html += '<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">';
	html += '</head>';
	html += '<body>';
	html += '<p>&nbsp;</p>';
	html += '<p align="center"><img src="../commons/img/waiting.gif" style="width:40px;"></p>';
	html += '<p>&nbsp;</p>';
	html += "<form action='./w' method='post' target='_self' id='postData_form'>";
	html += "<input id='sid' name='sid' type='hidden' value='" + sid + "'/>";
	html += "<input id='cmd' name='cmd' type='hidden' value='CLIENT_UI_FLATDICTIONARY_OPEN'/>";
	html += "<input id='config' name='config' type='hidden' value='" + escape(awsui.encode(config)) + "'/>";
	html += "<input id='boItemName' name='boItemName' type='hidden' value='" + boItemName + "'/>";
	html += "<input id='grid' name='grid' type='hidden' value=''/>";
	html += "<input id='boItemValue' name='boItemValue' type='hidden' value='" + $("#" + boItemName).val() + "'/>";
	html += "<input id='group1Value' name='group1Value' type='hidden' value=''/>";
	html += "</form>";
	html += '</body>';
	html += '</html>';
	var divName = boItemName + "_div";
	var iframename = boItemName + "_ifm";
	var html2 = "<div id='" + divName + "' style='width:100%;height:100%;' style='background:blue;' ><iframe scrolling='no'  id='" + iframename + "' frameborder=0  style='width:100%;height:100%;overflow:hidden;' ></iframe></div>";
	mobileChooseDivShow.openMobileDialog();
	parent.$("#boItemNameSearch_div").show();
	parent.$("#boItemNameSearch_div").html(html2);
	//document.getElementById(iframename).contentWindow.document.write(html);
	parent.$("#boItemNameSearch_div").find('#' + iframename)[0].contentWindow.document.write(html);
	//$('#' + iframename).contents().find("#postData_form").submit();
	parent.$("#boItemNameSearch_div").find('#' + iframename).contents().find("#postData_form").submit();
}

/**
 *grid数据字典多选保存
 * @param {Object} id
 * @param {Object} boItemName
 */
function saveMuti(id, boItemName) {
	$("#" + id)[0].contentWindow.getFormValue();
	$('#' + boItemName + '_div').hide();
	$('#aws-form-container').show();
}

/**
 *grid数据字典多选保存(外部)
 * @param {Object} id
 * @param {Object} boItemName
 */
function saveGridDict() {
	$("#" + fieldName + "_ifm")[0].contentWindow.getFormValue();
	$('#' + fieldName + '_div').hide();
	$('#aws-form-container').show();
}

/**
 * grid数据字典多选取消
 * @param {Object} boItemName
 */
function canelMuti(boItemName) {
	$('#' + boItemName + '_div').hide();
	$('#aws-form-container').show();
}

/**
 * grid数据字典多选取消 (外部)
 * @param {Object} boItemName
 */
function canelGridDictOuter() {
	$('#' + fieldName + '_div').hide();
	$('#aws-form-container').show();
}

/**init
 * 地址簿手机适配
 */
function addressMobile(boItemName, url, separator) {//sid,boItemName,cmd,config,okCallback
	fieldName = boItemName;
	sp = separator;
	var h = $("#aws-form-container").height();
	var divName = boItemName + "_div";
	var iframename = boItemName + "_ifm";
	url = decodeURI(url);
	var html = "<div id='" + boItemName + "_div' style='display:none;' style='background:blue;' ><iframe  id='" + iframename + "' frameborder=0  style='width:100%;' src='" + url + "'></iframe></div>";
	if ($("#" + boItemName + "_div").length == 0) {
		$("#aws-form-container").after(html);
		// $("#"+iframename).after('<div class="dlg-button" style="margin-top:-10px;margin-left:100px;"><button type="button" id="'+boItemName+'_ok"  class="button blue">确定</button><button type="button" id="'+boItemName+'_cancel" class="button  last">取消</button></div>');
		// $("#"+boItemName+"_ok").off("click").on("click",function(){
		// //if(separator){
		// //okCallback();
		//
		// /*var iframename=boItemName+"_ifm";
		// var win=$("#"+iframename).get(0).contentWindow;
		// if (win.targetField == "" && win.addressType == "user") {
		// $("#"+boItemName).val(win.getSelectList(separator));
		// }
		// $('#'+boItemName+'_div').hide();
		// $('#aws-form-container').show();
		// */
		// //mobileAddressSave(boItemName);
		// parent.FormAdvanced.mobileAddressSave();
		// //}
		// });
		// $("#"+boItemName+"_cancel").off("click").on("click",function(){
		// cancelBtn();
		// });
	}
	var divH = parent.$("#pageFrame").height();
	$("#" + divName).css("minHeight", '100%');
	$("#" + divName).css("height", '100%');
	$("#" + iframename).css("minHeight", 410);
	$("#" + iframename).css("height", 410);
	setTimeout(function () {
		$($('#' + boItemName + '_div')[0]).show();
		$('#aws-form-container').hide();
	}, 100);
	//document.location = "objc://cancel=FormAdvanced.cancelBtn()&ok=FormAdvanced.mobileAddressSave()";
}

/**
 * 根据字段名触发change事件
 * @param {Object} boItemName
 */
function triggerChangeByBoItemName(boItemName, beforVal) {
	executeDynamicRule(boItemName, $("#" + boItemName).val());
	var inp = $("#" + boItemName).get(0); //onchange 触发
	if (inp.onchange && beforVal != $("#" + boItemName).val()) {
		if (inp.fireEvent) {
			inp.fireEvent("onchange");
		} else {
			var evt = document.createEvent('HTMLEvents');
			evt.initEvent('change', true, true);
			inp.dispatchEvent(evt);
		}
	}
}

/**
 *树形数据字典保存
 * @param {Object} id
 * @param {Object} boItemName
 */
function saveTree(id, boItemName) {
	$("#" + id)[0].contentWindow.getValue();
	$('#' + boItemName + '_div').hide();
	$('#aws-form-container').show();
}

/**
 *树形数据字典保存(外部)
 * @param {Object} id
 * @param {Object} boItemName
 */
function saveTreeOuter() {
	$("#" + fieldName + "_ifm")[0].contentWindow.getValue();
	$('#' + fieldName + '_div').hide();
	$('#aws-form-container').show();
}

/**
 * 树形数据字典多选取消
 * @param {Object} boItemName
 */
function canelTree(boItemName) {
	$('#' + boItemName + '_div').hide();
	$('#aws-form-container').show();
}

/**
 * 保存任务列表
 * @param {Object} boItemName
 */
function saveTask(iframename, boItemName) {
	$("#" + iframename)[0].contentWindow.getValue();
	hiddenTask(boItemName);
}

/**
 * 保存任务列表(外部)
 * @param {Object} boItemName
 */
function saveTaskOuter() {
	$("#" + boItemName + "_ifm")[0].contentWindow.getValue();
	hiddenTask(fieldName);
}

/**
 * 隐藏任务列表
 * @param {Object} boItemName
 */
function hiddenTask(boItemName) {
	$('#' + boItemName + '_div').hide();
	$('#aws-form-container').show();
}

/**
 * 隐藏任务列表(外部)
 */
function cancelBtn() {
	$('#' + fieldName + '_div').hide();
	$('#aws-form-container').show();
}

/**
 * 保存地址本
 */
function mobileAddressSave(boItemName) {
	var iframename = boItemName + "_ifm";
	var win = $("#" + iframename).get(0).contentWindow;
	if (win.targetField == "" && win.addressType == "user") {
		$("#" + boItemName).val(win.getSelectList(sp));
	}
	$('#' + boItemName + '_div').hide();
	$('#aws-form-container').show();
}

/**
 * 保存地址本(外部)
 */
function mobileAddressSaveOuter() {
	var iframename = fieldName + "_ifm";
	var win = $("#" + iframename).get(0).contentWindow;
	if (win.targetField == "" && win.addressType == "user") {
		$("#" + fieldName).val(win.getSelectList(sp));
	}
	cancelBtn();
}

/**
 *数据字典数据校验
 */
function checkDictValidate(obj, config, record, rowIndx, boDefName) {
	if ($(obj).data("unCheck")) { //防止数据字典在选择后触发此校验
		return;
	}
	if (obj.value == null || obj.value == '') {
		return false;
	}
	var inputName = obj.id;
	var bindVal = awsui.encode(AWSForm.getFormData());
	if (record != 'undefined') {
		record = record.replace('"isCreate"', "\'isCreate\'");//防止转化json格式时出错
		record = awsui.decode(record);
		bindVal = AWSForm.getFormData($('#frmMain'), $("#boItemList").val());
		bindVal.rowData = record;
		inputName = obj.id.replace('Grid_', '');
	}
	try {
		config = JSON.parse(config);
	} catch (e) {
	}
	if (typeof config == "object") {
		config.inputName = inputName;
		config = JSON.stringify(config);
	}
	var clearData = function (fields) {
		var targetFieldArr = fields.split("|");
		for (var i = 0; i < targetFieldArr.length; i++) {
			var targetField = targetFieldArr[i];
			var obj = $("#" + targetField);
			if (obj.length > 0) {
				obj.val("");
				if (obj.hasClass("awsui-combobox")) {
					obj.setComboboxVal("");
				} else if (obj.hasClass("awsui-select")) {
					obj.customSelect("");
				}
			} else {
				if ($(":input[name='" + targetField + "']").length > 0) {
					var obj = $(":input[name='" + targetField + "']")[0];
					if ($(obj).hasClass("awsui-radio")) {
						$(":radio[name='" + targetField + "']").check("uncheck");
					} else if ($(obj).hasClass("awsui-checkbox")) {
						$(":checkbox[name='" + targetField + "']").check("uncheck");
					}
				}
			}
		}
	};
    if(typeof(bindVal) === 'object'){//判断是否为对象
        bindVal = awsui.encode(bindVal);
    }
	var inp = obj;
	awsui.ajax.request({
		type: "POST",
		url: "../r/jd",
		dataType: "json",
		alert: false,
		data: {
			sid: $("#sid").val(),
			cmd: 'CLIENT_UI_XMLDICT_AJAXDATA',
			config: config,
			appId: $("#appId").val(),
			inputVal: obj.value,
			bindValue: bindVal,
			processInstId: $("#processInstId").val(),
			taskInstId: $("#taskInstId").val()
		},
		ok: function (json) {
			$("#popbox" + $(inp).attr("id")).popbox("close");//
			var targetFields = json.data.targetFields;
			if (json.data.undo) {
				//$.simpleAlert("没有设置模糊过滤", "info");
			} else if (json.data.size == 0) {
				//$.simpleAlert("没有发现匹配的字典记录", "info");required
				//clearData(targetFields); //没有匹配到记录就不要清除，与回填冲突
				if (record != 'undefined') {
					var colIndx = AWSGrid.getGrid(boDefName).awsGrid("getColIndxFromDataIndx", inputName.replace(boDefName, ''));
					AWSGrid.getGrid(boDefName).awsGrid("editCell", {
						rowIndx: rowIndx,
						colIndx: colIndx
					});
					$("#Grid_" + inputName).val('');
					$("#Grid_" + inputName).blur();
				}
				/* else {
									$("#" + inp.name).val('');
								}*/ //没有匹配到记录就不要清除，与回填冲突
				return false;
			} else if (json.data.size > 1) {
				if (false == confirm(输入的条件发现多于条记录需要打开字典进行选择)) {
					clearData(targetFields);
					return false;
				} else {
					formDictValueValidate = inp.value;
					var opconfig = JSON.parse(config);
					var mode = opconfig.mode;
					if (record != 'undefined') {
						var colIndx = AWSGrid.getGrid(boDefName).awsGrid("getColIndxFromDataIndx", inputName.replace(boDefName, ''));
						AWSGrid.getGrid(boDefName).awsGrid("editCell", {
							rowIndx: rowIndx,
							colIndx: colIndx
						});
						if (mode == 'dialog') {
							$("#Grid_" + inputName).parent().find(".awsui-iconfont-buttonedit-search").click();
						} else {
							$("#Grid_" + inputName).click();
						}
					} else {
						if (mode == 'dialog') {
							$(inp).parent().find(".awsui-iconfont-buttonedit-search").click();
						} else {
							$(inp).click();
							//$(inp).parent().find(".awsui-iconfont-buttonedit-search").click();
						}
					}
					formDictValueValidate = '';
					return false;
				}
			} else if (json.data.size == 1) {
				var selectFieldsInfo = json.data.selectFields.split("|"); // 数据源字段
				var targetFields = json.data.targetFields; // 回填字段
				var targetArr = targetFields.split("|");
				var backJson = json.data.backJson; // 回填值
				if (record != 'undefined') {
					for (var i = 0; i < targetArr.length; i++) {
						var field = targetArr[i].trim();
						record[field] = backJson[field];
						AWSGrid.getGrid(boDefName).awsGrid("setEditData", record);
						AWSGrid.getGrid(boDefName).awsGrid("refreshCell", {
							rowIndx: rowIndx,
							dataIndx: field
						});
					}
				} else {
					var copyFileParams = []; // 附件集合
					var beforeValue = "{";
					for (var i = 0; i < targetArr.length; i++) {
						var field = targetArr[i].trim();
						var value = backJson[field];
						var fieldObj = $("#" + field);
						// 附件整理
						if (selectFieldsInfo[i] != null) {
							var finfo = selectFieldsInfo[i].split(",");
							if (finfo[2] == "AWSUI.File") {
								beforeValue += '"' + field + '":"' + ui(field) + '",';
								var p = {
									boId: backJson.boId,
									fieldName: finfo[1],
									targetFieldName: field,
									repositoryName: "!form-ui-file-"
								};
								copyFileParams.push(p);
							}
						}
						if (fieldObj.length == 1) {
							var dateFmt = fieldObj.attr("dateFmt");
							if (dateFmt) {
								var val = value;
								if (val.length != dateFmt.length) {
									if (val.length > dateFmt.length) {
										val = val.substring(0, dateFmt.length);
									} else if (val.length > dateFmt.length) {
									}
								}
								value = val;
							} else if (fieldObj.attr("componentid") == "AWSUI.Date") {
								value = value.substring(0, 10);　　//将所有的'-'转为'/'，
							}
							fieldObj.val(value);
							if (field != inputName) { // 排除自身，防止无限触发该方法
								fieldObj.trigger("change");
							}
							if (fieldObj.attr("type") == "select2") {
								var tempV = value;
								var sep = fieldObj.data("separator");
								if (sep) {
									tempV = tempV.split(sep);
								}
								fieldObj.val(tempV).trigger("change");
							} else if (fieldObj.hasClass("js-switch")) {
								var tempVal = fieldObj.prop("checked");
								if (fieldObj.attr("stype") == "int" && "01".indexOf(value) >= 0) {
									if ((tempVal && value == "0") || (!tempVal && value == "1")) {
										fieldObj.click();
									}
								} else if (fieldObj.attr("stype") == "boolean" && "truefalse".indexOf(value) >= 0) {
									if (tempVal + "" != value) {
										fieldObj.click();
									}
								} else if (fieldObj.attr("stype") == "custom") {
									var customval = fieldObj.attr("customval");
									if (customval && customval.indexOf(value) >= 0) {
										var temp = customval.split("|");
										if (temp.length == 2) {
											var v;
											if (tempVal == true) {
												v = temp[0];
											} else {
												v = temp[1];
											}
											if (v != value) {
												fieldObj.click();
											}
										}
									}
								}
							}
						} else {
							if ($(":input[name='" + field + "']").length > 0) {
								fieldObj = $(":input[name='" + field + "']")[0];
								if ($(fieldObj).hasClass("awsui-radio")) {
									$(":radio[name='" + field + "'][value='" + value + "']").check("option", "checked", true);
								} else if ($(fieldObj).hasClass("awsui-checkbox")) {
									var sep = $(fieldObj).attr("separator");
									values = value.split(sep);
									for (var j = 0; j < values.length; j++) {//
										$(":checkbox[name='" + field + "'][value='" + values[j] + "']").check("option", "checked", true);
									}
								}
							}
						}
					}
					//附件回填
					if (copyFileParams.length > 0) {
						$.simpleAlert("正在复制文件", "loading");
						if (beforeValue.length > 1) {
							beforeValue = beforeValue.substring(0, beforeValue.length - 1) + "}";
						}
						var r = dictBackfillFile({
							toBoDefName: $("input[name=boDefName]").val(),
							source: {
								fileParams: copyFileParams
							},
							beforeValue: beforeValue
						}, false, null);
						$.simpleAlert("close");
						if (r != null) {
							$.simpleAlert(r.msg, "info", 2000);
							return false;
						}
					}
				}
			}
		},
		err: function (r) {
			$.simpleAlert(r.msg, r.result);
			if (record != 'undefined') {
				var colIndx = AWSGrid.getGrid(boDefName).awsGrid("getColIndxFromDataIndx", inputName);
				AWSGrid.getGrid(boDefName).awsGrid("editCell", {
					rowIndx: rowIndx,
					colIndx: colIndx
				});
				$("#Grid_" + inputName).val('');
			} else {
				$("#" + obj.name).val('');
			}
		}
	});
}

function getBodyScrollTop() {
	return (document.scrollingElement.scrollTop || document.documentElement.scrollTop || document.body.scrollTop);
}

function setBodyScrollTop(position) {
	$("html").scrollTop(position);
	$("body").scrollTop(position);
}

var mobileChooseDivShow = {
	openMobileDialog: function () {
		mobileChooseDivShow.scrollTop = getBodyScrollTop();
		var win = parent;
		if ($("#grid_data_open_frame_mobile").length > 0) {
			win = window;
		}
		var src = win.$("#grid_data_open_frame_mobile").attr('src');
		if (src == '') {
			if ($.browser.isIPhone) { //解决滚动下方后隐藏元素，渲染新界面高度不一致导致错乱问题
				$("body").scrollTop(0);
				$("html").scrollTop(0);
			}
			$("#frmMain").hide();
		} else {
			win.$("#grid_data_open_div").hide();
		}
		win.$("#boItemNameSearch_div").show();
	},
	close: function (isSelf) {
		var win = $("#isMainForm").val() == "true" || isSelf ? window : parent;
		win.$("#boItemNameSearch_div").hide();
		win.$("#boItemNameSearch_div").html("");
		var src = win.$("#grid_data_open_frame_mobile").attr('src');
		if (src == '') {
			$("#frmMain").show();
		} else {
			parent.$("#grid_data_open_div").show();
		}
		setTimeout(function () {
			setBodyScrollTop(mobileChooseDivShow.scrollTop);
			mobileChooseDivShow.scrollTop = 0;
		}, 30);
	}
};
var mobileRadioOrCheckboxUI = {
	configs: {},//存储数据，能够js赋值
	init: function (boItemName, config) {
		if (!this.configs[boItemName]) {
			this.configs[boItemName] = config;
		}
		// 当表单被其他页面嵌套，会导致无法点击，使用该机制两种方法单独初始化一下事件
		if (self.frameElement && self.frameElement.tagName == "IFRAME") {
			$('#' + boItemName + '_mobileopen').parent().off('tap click').on('tap click', function (e) {
				$(this).blur();
				setTimeout(function () {
					mobileRadioOrCheckboxUI.openDialog(boItemName, config, null, {isBlur: false});
				}, 380);
				e.stopPropagation();
			});
		} else {
			mui($('#' + boItemName + '_mobileopen').parent().parent()).off('tap', '.mui-icon-div').on('tap', '.mui-icon-div', function (e) {
				$(this).blur();
				mobileRadioOrCheckboxUI.openDialog(boItemName, config, null, {isBlur: false});
				e.stopPropagation();
			});
		}
	},
	openDialog: function (boItemName, config, boId, params) { //再增加参数统一放到params中
		var isBlur = true;
		if (params) {
			isBlur = params.isBlur;
		}
		if ($('#' + boItemName + '_mobileopen').length > 0) {
			if ($('#' + boItemName + '_mobileopen').attr("disabled") == "disabled") {
				return;
			}
		}
		var placeholder = config.uiType == "AWSUI.ComboBox" ? ($('#' + boItemName).attr("readonly") == 'readonly' ? 搜索 : 搜索或输入新值) : 请输入关键词;
		if (config.uiType == "AWSUI.ComboBox" && config.editable == "false") {
			placeholder = 搜索;
		}
		var values = "";
		if (boId) {
			values = $("#" + boId).find("input[name='" + boItemName + "']").val();
		} else {
			values = $("#" + boItemName).val();
		}
		mobileChooseDivShow.openMobileDialog();
		var html = "<header id='mobile-header' class='mui-bar'>";
		html += "<a class='mui-icon' style='left: 15px;position: absolute;' id='main-from-to-back'><font size='4'>" + 取消 + "</font></a>";
		if (config.multiple) {
			if (values.length > 0) {
				html += "<a class='mui-icon' id='main-from-clear-all' style='right: 60px;position: absolute;'><font size='4'>" + 清空 + "</font></a>";
			}
			html += "<a class='mui-icon' id='main-from-choose-ok' style='right: 15px;position: absolute;'><font size='4'>" + 确定 + "</font></a>";
		} else {
			if (values.length > 0) {
				html += "<a class='mui-icon' id='main-from-clear-all' style='right: 15px;position: absolute;'><font size='4'>" + 清空 + "</font></a>";
			}
		}
		html += "</header>";
		html += "<div style='width:100%;height:" + ($(window).height() - 50) + "px;margin-top:50px;overflow:auto;' id='open-mobile-ui-div'>";
		html += "<div id='searchContent' class='' style='padding:0px 15px;border-bottom: 1px solid #eaeaea;'>";
		html += "<span class='mui-input-row'>";
		html += "<input type='search' placeholder='" + placeholder + "' id='searcher'/>";
		html += "<span class='mui-icon-span'><span class='mui-icon mui-icon-search' style='position: relative;'></span></span>";
		html += "</span>";
		html += "</div>";
		var data = config.data;
		var separator, keys;
		if (config.multiple) {
			separator = config.separator;
			keys = values.split(separator);
		}
		for (var i = 0; i < data.length; i++) {
			var obj = data[i];
			var key = obj.key;
			var value = obj.value;
			var checked = "";
			if (config.multiple) {
				for (var j = 0; j < keys.length; j++) {
					if (keys[j] == key) {
						checked = "checked";
						break;
					}
				}
				html += "<div class='mui-input-row mui-checkbox mui-open-ui'>";
				html += "<label>" + value + "</label>";
				html += "<input name='" + boItemName + "_check' value='" + key + "' type='checkbox' " + checked + " style='top:10px;right:12px;'>";
				html += "</div>";
			} else {
				if (key == values) {
					checked = "checked";
				}
				html += "<div class='mui-input-row mui-radio mui-open-ui'>";
				html += "<label>" + value + "</label>";
				html += "<input name='" + boItemName + "_check' value='" + key + "' type='radio' style='top:10px;right:12px;' " + checked + ">";
				html += "</div>";
			}
		}
		html += "<div id='noCondItem' style='display:none;margin: 40px 10px;'>";
		html += "<div class='mui-toast-message' style='background-color: #E8E7E7;'>没有符合条件的记录</div>";
		html += "</div>";
		html += "</div>";
		var win = window;
		try {
			if (parent.DWcustomSet == null && parent.$("#boItemNameSearch_div").length > 0) {
				win = parent;
			}
		} catch (e) {
		}
		var singleEvent = function () {
			win.$("#boItemNameSearch_div .mui-radio").off("click").on("click", function () {
				$(this).find("input[type='radio']").prop("checked", true);
				mobileRadioOrCheckboxUI.mobileUiChooseOk(boItemName, config, boId);
			});
		}
		win.$("#boItemNameSearch_div").html(html);
		win.$("#boItemNameSearch_div").show();
		singleEvent();
		win.$("#main-from-to-back").off("click").on("click", function () {
			mobileChooseDivShow.close();
		});
		win.$("#main-from-choose-ok").off("click").on("click", function () {
			mobileRadioOrCheckboxUI.mobileUiChooseOk(boItemName, config, boId);
		});
		win.$("#main-from-clear-all").off("click").on("click", function () {
			mobileRadioOrCheckboxUI.mobileUiClearAll(boItemName, config, boId);
		});
		win.$("#searcher").next().off("tap").on("tap", function () {
			mobileRadioOrCheckboxUI.doSearch(boItemName, config, boId, win.$("#searcher").val().trim());
			singleEvent();
		});
		win.$("#searcher").on("keyup", function (e) {
			if (e.keyCode == 13) {
				mobileRadioOrCheckboxUI.doSearch(boItemName, config, boId, win.$("#searcher").val().trim());
				singleEvent();
			}
		});
		if (isBlur !== false) {
			//防止列表2次触发级联（在调用方法前已经blur）
			$("#" + boItemName).blur();
		}
	},
	doSearch: function (boItemName, config, boId, keyWord) {
		var win = window;
		try {
			if (parent.DWcustomSet == null && parent.$("#boItemNameSearch_div").length > 0) {
				win = parent;
			}
		} catch (e) {
		}
		var data = config.data;
		var isSelect = config.uiType == "AWSUI.ComboBox";
		var multiple = config.multiple;
		var editable = config.editable;
		if (win.$('#' + boItemName).attr('readonly') == 'readonly') {
			editable = 'false';
		}
		win.$("#noCondItem").hide();
		win.$(".searchItem:visible").each(function () {
			var inp = $(this).find("input[type=checkbox]");
			if (inp.length == 1) {
				if (inp.is(":checked")) {
					return;
				}
				if (inp.attr("value").indexOf(keyWord) < 0) {
					$(this).remove();
				}
			}
		});
		if (!keyWord) {
			win.$("#open-mobile-ui-div .mui-radio").show();
			win.$("#open-mobile-ui-div .mui-checkbox").show();
		}
		var findItem = false;
		win.$("#open-mobile-ui-div .mui-open-ui").each(function () {
			var label = $(this).find("label").html();
			var value = $(this).find("input").attr("value");
			if (label.indexOf(keyWord) >= 0 || value.indexOf(keyWord) >= 0) {
				$(this).show();
				if (!$(this).hasClass("searchItem")) {
					findItem = true;
				}
			} else if (!$(this).hasClass("searchItem")) {
				$(this).hide();
			}
		});
		if (!findItem && isSelect) { // 下拉列表补充可编辑项
			if (editable == "false") {
				win.$("#noCondItem").show();
			} else {
				if (win.$(".searchItem").find("input[value='" + keyWord + "']").length == 0) {
					var newDiv = win.$("input[name='" + boItemName + "_check']:first").parent().clone();
					newDiv.addClass("searchItem");
					newDiv.find("input").attr("value", keyWord);
					newDiv.find("label").html(keyWord);
					win.$("#noCondItem").before(newDiv);
					newDiv.show();
				}
			}
		}
		if (!isSelect) {
			if (win.$(".mui-radio:visible").length == 0 && win.$(".mui-checkbox:visible").length == 0 && win.$("#noCondItem").is(":hidden")) {
				win.$("#noCondItem").show();
			} else if ((win.$(".mui-radio:visible").length > 0 || win.$(".mui-checkbox:visible").length > 0) && win.$("#noCondItem").is(":visible")) {
				win.$("#noCondItem").hide();
			}
		}
	},
	mobileUiClearAll: function (boItemName, config, boId, keyWord) {
		var frame = $("#isMainForm").val() == "true" ? window : parent;
		frame.$("input[name='" + boItemName + "_check']").check("option", "checked", false);
		var itemObj = null;
		var itemShow;
		if (boId) {
			var div = $("div[id='" + boId + "']");
			itemShow = div.find("input[name='" + boItemName + "_mobileopen']");
			itemObj = div.find("input[name='" + boItemName + "']");
		} else {
			itemShow = $("input[name='" + boItemName + "_mobileopen']");
			itemObj = $("input[name='" + boItemName + "']");
		}
		itemShow.val('');
		itemObj.val('');
		executeDynamicRule(boItemName, '');
		mobileChooseDivShow.close();
	},
	mobileSetValue: function (boItemName, val, boId) {
		var config = this.configs[boItemName];
		if (config == null) {
			return;
		}
		boId = boId != null ? boId : config.boId;
		var data = config.data;
		var findLabel = function (val) {
			for (var i = 0, size_i = data.length; i < size_i; i++) {
				var obj = data[i];
				if (obj.key == val) {
					return obj.value;
				}
			}
		};
		var texts, values = val;
		if (config.multiple) {
			var separator = config.separator;
			var valuesArr = values.split(",");
			var isFirst = false;
			for (var i = 0, size_i = valuesArr.length; i < size_i; i++) {
				var obj = valuesArr[i];
				var text = findLabel(obj);
				if (text != null) { //找不到不回填
					texts = isFirst ? (texts + separator + text) : text;
					isFirst = true;
				}
			}
		} else {
			texts = findLabel(values);
			if (texts == null) { //找不到不回填
				values = null;
			}
		}
		var itemObj, itemShow;
		if (boId) {
			var div = $("div[id='" + boId + "']");
			itemShow = div.find("input[name='" + boItemName + "_mobileopen']");
			itemObj = div.find("input[name='" + boItemName + "']");
		} else {
			itemShow = $("input[name='" + boItemName + "_mobileopen']");
			itemObj = $("input[name='" + boItemName + "']");
		}
		if (texts != null) {
			itemShow.val(texts);
			itemObj.val(values);
		}
		var oldValue = itemObj.val();
		if (oldValue != values) {
			itemShow.trigger("change");
		}
		var uitype = itemShow.attr("uitype");
		try {
			//itemObj.focus();
			//itemShow.focus();
			//作用于手机级联，如有问题需协商
			itemObj.trigger("casecadeAll");
			//itemShow.trigger("blur.case" + boItemName);
		} catch (e) {
			if (window.console) {
				console.log(e);
			}
		}
		executeDynamicRule(boItemName, values);
		if (uitype == "AWSUI.RadioGroups") {
			if (window.onRadioClickEvent) {
				window.onRadioClickEvent(boItemName, itemObj, values);
			} else if (parent.onRadioClickEvent) {
				parent.onRadioClickEvent(boItemName, itemObj, values);
			}
			if (window.onRadioCheckedEvent) {
				var checked = $(this).prop("checked");
				window.onRadioCheckedEvent(boItemName, itemObj, values, checked);
			} else if (parent.onRadioCheckedEvent) {
				parent.onRadioCheckedEvent(boItemName, itemObj, values, checked);
			}
		} else if (uitype == "AWSUI.ComboBox") {
			if (window.onComboboxChangeEvent) {
				window.onComboboxChangeEvent(boItemName, itemObj, values);
			} else if (parent.onComboboxChangeEvent) {
				parent.onComboboxChangeEvent(boItemName, itemObj, values);
			}
			$("#" + boItemName).trigger("change");
		}
		return true;
	},
	mobileUiChooseOk: function (boItemName, config, boId) {
		var separator;
		var values = "";
		var texts = "";
		var frame = $("#isMainForm").val() == "true" ? window : parent;
		if (config.multiple) {
			separator = config.separator;
			var sel = frame.$("input[name='" + boItemName + "_check']:checked");
			if (sel.length > 0) {
				for (var i = 0; i < sel.length; i++) {
					var key = sel[i].value;
					var text = $(sel[i]).parent().find("label").text();
					if (values == '') {
						values = key;
						texts = text;
					} else {
						values += separator + key;
						texts += separator + text;
					}
				}
			}
		} else {
			values = frame.$("input[name='" + boItemName + "_check']:checked").val();
			texts = frame.$("input[name='" + boItemName + "_check']:checked").parent().find("label").text();
		}
		//var frame = parent.document.getElementById("grid_data_open_frame_mobile").contentWindow.document;
		var itemObj = null;
		var itemShow;
		if (boId) {
			var div = $("div[id='" + boId + "']");
			itemShow = div.find("input[name='" + boItemName + "_mobileopen']");
			itemObj = div.find("input[name='" + boItemName + "']");
		} else {
			itemShow = $("input[name='" + boItemName + "_mobileopen']");
			itemObj = $("input[name='" + boItemName + "']");
		}
		itemShow.val(texts);
		itemObj.val(values);
		var oldValue = itemObj.val();
		if (oldValue != values) {
			itemShow.trigger("change");
		}
		var uitype = itemShow.attr("uitype");
		try {
			//itemObj.focus();
			//itemShow.focus();
			//作用于手机级联，如有问题需协商
			itemObj.trigger("casecadeAll");
			//itemShow.trigger("blur.case" + boItemName);
		} catch (e) {
			if (window.console) {
				console.log(e);
			}
		}
		mobileChooseDivShow.close();
		executeDynamicRule(boItemName, values);
		if (uitype == "AWSUI.RadioGroups") {
			if (window.onRadioClickEvent) {
				window.onRadioClickEvent(boItemName, itemObj, values);
			} else if (parent.onRadioClickEvent) {
				parent.onRadioClickEvent(boItemName, itemObj, values);
			}
			if (window.onRadioCheckedEvent) {
				var checked = $(this).prop("checked");
				window.onRadioCheckedEvent(boItemName, itemObj, values, checked);
			} else if (parent.onRadioCheckedEvent) {
				parent.onRadioCheckedEvent(boItemName, itemObj, values, checked);
			}
		} else if (uitype == "AWSUI.ComboBox") {
			if (window.onComboboxChangeEvent) {
				window.onComboboxChangeEvent(boItemName, itemObj, values);
			} else if (parent.onComboboxChangeEvent) {
				parent.onComboboxChangeEvent(boItemName, itemObj, values);
			}
			$("#" + boItemName).trigger("change").trigger("blur");
		}
	},
	casecadeInit: function (config) {
		var display = config.display;
		var ccId = "";
		var dataType = config.dataType;
		var boItemName = config.boItemName;
		var isMultiple = config.multiple;
		var separator = config.separator || ",";
		var boEntityName = config.boEntityName;
		if (dataType == "ccJDBC") {// CC数据源
			// CC数据源id
			ccId = config.data.id;
		}
		config.processInstId = $("#processInstId").val();
		config.taskInstId = $("#taskInstId").val();
		if (config.cascade && config.cascade != "") {
			var cascade = config.cascade;
			var cascadeId = "";
			for (var o in cascade) {
				cascadeId += o + ";";
			}
			var currentFormData = AWSForm.getFormData($('#frmMain'), cascadeId.replace(/\$/g, ""));
			var allCascade = currentFormData;
			for (var o in cascade) {
				var cascadeValue = [];
				var cascadeMobileReset = function (boItemName, setunival, multiple) {
					allCascade = $.extend(currentFormData, allCascade); //allCascade 是级联处理后的值（一般是级联相关主表）主表的值用于当前页数据级联
					query = config.dataType;
					var bindValue = {};
					for (var k in allCascade) {
						bindValue[k] = allCascade[k].toString();
					}
					if (config.cascadeParams) {
						//替换级联字段名变为值
						var params = {};
						for (var key in config.cascadeParams) {
							var fkey = config.cascadeParams[key];
							var val = bindValue[config.cascadeParams[key]];
							if (fkey.toUpperCase().indexOf("$GETFORM") > -1) {
								fkey = fkey.toUpperCase().replace(/\$GETFORM\((.*)\)/, "$1");
								val = allCascade[fkey + "_baseValue"];
							}
							params[key] = val == null ? config.cascadeParams[key] : val;
						}
						//覆盖URLParams
						config.URLParams = config.URLParams ? $.extend(config.URLParams, params, true) : params;
					}
					for (var tempCaseKey in allCascade) {
						//修复值可能不是数组形式的问题
						if (!/.*_baseValue$/.test(tempCaseKey) && typeof allCascade[tempCaseKey] == "string") {
							allCascade[tempCaseKey] = [allCascade[tempCaseKey]];
						}
					}
					var params = {
						cmd: "CLIENT_UI_COMBOBOX_SOURCE",
						sid: $("#sid").val(),
						bindValue: awsui.encode(bindValue),
						boEntityName: boEntityName,
						boItemName: $("#" + boItemName).parents(".gridfilter").length > 0 ? boItemName.split("OBJ_")[0] : boItemName,
						config: awsui.encode(config),
						query: query,
						cascadeValue: JSON.stringify(allCascade)
					}
					var p = {
						type: "POST",
						url: "./jd",
						async: false,
						data: params,
						dataType: "json",
						alert: false,
						success: function (r) {
							var data = [];
							var oldVal = $('#' + boItemName).val();
							var newVal = "", newValShow = "";
							var separator = $('#' + boItemName).attr("separator");
							var oldVals = oldVal.split(separator);
							for (var j = 0; j < oldVals.length; j++) {
								for (var i = 0; i < r.length; i++) {
									if (r[i].value == oldVals[j]) {
										newVal += oldVals[j] + separator;
										newValShow += r[i].label + separator;
										break;
									}
								}
							}
							newVal = newVal.substr(0, newVal.length - 1);
							newValShow = newValShow.substr(0, newValShow.length - 1);
							for (var i = 0; i < r.length; i++) {
								data.push({
									key: r[i].value,
									value: r[i].label
								});
							}
							if (setunival != false) {
								if (r.length == 1) {
									$('#' + boItemName).val(r[0].value);
									$('#' + boItemName + '_mobileopen').val(r[0].label);
									$('#' + boItemName).trigger("blur");
									executeDynamicRule(boItemName, r[0].value);
								} else {
									//直接清空(如果有原值不清空)
									$('#' + boItemName).val(newVal);
									$('#' + boItemName + '_mobileopen').val(newValShow);
									executeDynamicRule(boItemName, "");
								}
							}
							$('#' + boItemName).data("dataSource", data);
							setTimeout(function () {
								//移动端 级联配置设置option时机，保证点击时有值，为什么用dom里的，另一个方法会在此之前进行获取值，此时为了获取最新的
								if(typeof(mobileComboBoxUI.configs[boItemName]) == "undefined"){
                                    mobileComboBoxUI.configs[boItemName] = {};
                                }
                                mobileComboBoxUI.configs[boItemName].data = $('#' + boItemName).data("dataSource");
								$('#' + boItemName + '_mobileopen').parent().off('tap click');//删除默认的事件
								mui($('#' + boItemName + '_mobileopen').parent().parent()).off('tap', '.mui-icon-div').on('tap', '.mui-icon-div', function (e) {
									$(this).blur();
									if (config.multiple) {
										mobileRadioOrCheckboxUI.openDialog(boItemName, {
											"separator": config.separator,
											"multiple": multiple,
											"data": data
										});
									} else {//单选列表改为了actionSheet
										$('#' + boItemName + '_mobileopen').focus();
										$('#' + boItemName + '_mobileopen').blur();
										mobileComboBoxUI.openActionSheet(boItemName); //移动端 级联配置设置option时机，保证点击时有值, 更改目的，级联时加载数据在另一个方法，此方法不该通过函数传参，否则闭包无法获取另一个方法的数据
									}
									e.stopPropagation();
								});
							}, 50); // 因为java注册的事件会后执行，防止被覆盖，所以延时执行
						}
					};
					awsui.ajax.request(p);
				};
				var query = $("#" + boItemName).val();
				if (isMultiple) {
					query = "multiple";
				}
				var cascadeField = cascade[o];
				var isBind = true;
				//getform和getgrid级联方法
				//键值字典
				if (config.dataType == "dictKey") {
					if (config.dkFieldValue.toUpperCase().indexOf("$GETFORM") > -1) {
						cascadeField = config.dkFieldValue.toUpperCase().replace(/\$GETFORM\((.*)\)/, "$1");
						isBind = false;
					}
					if (config.dkFieldValue.toUpperCase().indexOf("$GETGRID") > -1) {
						cascadeField = config.dkFieldValue.toUpperCase().replace(/\$GETGRID\((.*)\)/, "$1");
					}
				} else if (config.dataType == "json") {
					//http
					for (var s in config.cascadeParams) {
						var value = config.cascadeParams[s];
						if (value.toUpperCase().indexOf("$GETFORM") > -1) {
							cascadeField = value.toUpperCase().replace(/\$GETFORM\((.*)\)/, "$1");
							isBind = false;
						}
						if (value.toUpperCase().indexOf("$GETGRID") > -1) {
							cascadeField = value.toUpperCase().replace(/\$GETGRID\((.*)\)/, "$1");
						}
					}
				} else if (config.dataType == "localJDBC" || config.dataType == "ccJDBC") {
					for (var k in config.cascade) {
						if (k.toUpperCase().indexOf("$GETFORM") == 0) {
							isBind = false;
							break;
						}
					}
				}
				if (isBind) {
					$("#" + cascadeField).attr("caseF", true);
					if ($("input[name=" + cascadeField + "_mobileopen]").length > 0) {
						$("#" + cascadeField).off('casecadeAll blur.case' + boItemName).on('casecadeAll blur.case' + boItemName, function () {
							var name = $(this).attr("name");
							cascadeValue = [];
							var arry = $(this).val().split(separator);
							for (var i = 0; i < arry.length; i++) {
								cascadeValue.push(arry[i]);
							}
							allCascade[name] = cascadeValue;
							allCascade[name + "_baseValue"] = value;
							cascadeMobileReset(boItemName, config.setunival, config.multiple);
						});
					} else if ($("input[name=" + cascadeField + "][type='checkbox']").length > 0) { // 复选组
						$("input[name=" + cascadeField + "][type='checkbox']").off("casecadeAll change.case").on("casecadeAll change.case", function () {
							var name = $(this).attr("name");
							cascadeValue = [];
							$("input[name=" + cascadeField + "][type='checkbox']:checked").each(function (i, ck) {
								cascadeValue.push($(ck).attr("value"));
							});
							allCascade[name] = cascadeValue;
							allCascade[name + "_baseValue"] = value;
							cascadeMobileReset(boItemName, config.setunival, config.multiple);
						});
					} else {
						$("#" + cascadeField).off('casecadeAll change blur.case' + boItemName).on('casecadeAll change blur.case' + boItemName, function () {
							var name = $(this).attr("name");
							cascadeValue = [];
							var separator = $(this).data("separator") || ",";
							var arry = $(this).val().split(separator);
							for (var i = 0; i < arry.length; i++) {
								cascadeValue.push(arry[i]);
							}
							allCascade[name] = cascadeValue;
							allCascade[name + "_baseValue"] = value;
							cascadeMobileReset(boItemName, config.setunival, config.multiple);
						});
					}
					//初始级联
					var uiComConfig = UIInit.componentSettings[cascadeField];
					var separator = $("#" + cascadeField).data("separator") || ",";
					if (uiComConfig) {
						if (uiComConfig.componentId == "AWSUI.CheckboxGroups") {
							separator = uiComConfig.setting.separator;
						}
					}
					var value = currentFormData[cascadeField] == null ? $("#" + cascadeField).val() : currentFormData[cascadeField], cascadeValue = [];
					value = value == null ? "" : value;
					var arry = value.split(separator);
					for (var i = 0; i < arry.length; i++) {
						cascadeValue.push(arry[i]);
					}
					allCascade[$("#" + cascadeField).attr("name")] = cascadeValue;
					allCascade[cascadeField + "_baseValue"] = value;
					cascadeMobileReset(boItemName, config.setunival, config.multiple);
				} else {
					//取主表数据进行级联   TODO 移动门户
					var isJDBCgetForm = false;
					if (config.dataType == "localJDBC" || config.dataType == "ccJDBC") {
						//sql数据源兼容主表关联，仅支持逗号分隔符
						try {
							for (var k in config.cascade) {
								if (k.toUpperCase().indexOf("$GETFORM") == 0) {
									//获取主表数据
									var name = k.toUpperCase().replace(/\$GETFORM\((.*)\)/, "$1");
									var parentAWSForm = JSON.parse(unescape($("#mainFormData").val()));
									allCascade[k.replace("$", "")] = parentAWSForm[name].split(",");
									isJDBCgetForm = true;
								}
							}
						} catch (e) {
						}
					}
					if (!isJDBCgetForm) {
						var win = parent.isSingleRecord == null ? parent : window; //判断DW时
						var mainFormDatas = win.AWSForm.getFormData(win.$('#frmMain'));
						var value = mainFormDatas[cascadeField];
						value = value != null ? value : "";
						cascadeValue = [];
						var separator = win.$("#" + cascadeField).data("separator") || ",";
						var arry = value.split(separator);
						for (var i = 0; i < arry.length; i++) {
							cascadeValue.push(arry[i]);
						}
						allCascade[cascadeField] = cascadeValue;
						allCascade[cascadeField + "_baseValue"] = value;
					}
					cascadeMobileReset(boItemName, config.setunival, config.multiple);
				}
			}
		}
	},
	dictInit: function (config) { // 键值字典数据过滤相关
		var boItemName = config.boItemName;
		var boEntityName = config.boEntityName;
		var dictMobileReset = function (bindValue) {
			if (config.cascadeParams) {
				//替换级联字段名变为值
				var params = {};
				for (var key in config.cascadeParams) {
					var val = bindValue[config.cascadeParams[key]];
					params[key] = val == null ? config.cascadeParams[key] : val;
				}
				//覆盖URLParams
				config.URLParams = config.URLParams ? $.extend(config.URLParams, params, true) : params;
			}
			var params = {
				cmd: "CLIENT_UI_COMBOBOX_SOURCE",
				sid: $("#sid").val(),
				bindValue: awsui.encode(bindValue),
				boEntityName: boEntityName,
				boItemName: $("#" + boItemName).parents(".gridfilter").length > 0 ? boItemName.split("OBJ_")[0] : boItemName,
				config: awsui.encode(config),
				query: config.dataType,
				cascadeValue: ""
			}
			var p = {
				type: "POST",
				url: "./jd",
				async: false,
				data: params,
				dataType: "json",
				success: function (r) {
					var data = [];
					if (config.setunival && config.setunival != false) {
						if (r.length == 1) {
							$('#' + boItemName).val(r[0].value);
							$('#' + boItemName + '_mobileopen').val(r[0].label);
							$('#' + boItemName).trigger("blur");
						} else if (r.length == 0) {
							$('#' + boItemName).val("");
							$('#' + boItemName + '_mobileopen').val("");
						}
					}
					for (var i = 0; i < r.length; i++) {
						data.push({
							key: r[i].value,
							value: r[i].label
						});
					}
					setTimeout(function () {
						mui($('#' + boItemName + '_mobileopen').parent().parent()).off('tap', '.mui-icon-div').on('tap', '.mui-icon-div', function (e) {
							$(this).blur();
							if (config.multiple) {
								mobileRadioOrCheckboxUI.openDialog(boItemName, {
									"separator": ",",
									"multiple": config.multiple,
									"data": data
								});
							} else {//单选列表改为了actionSheet
								$('#' + boItemName + '_mobileopen').focus();
								$('#' + boItemName + '_mobileopen').blur();
								mobileComboBoxUI.openActionSheet(boItemName, config, null, data);
							}
						});
					}, 50); // 因为java注册的事件会后执行，防止被覆盖，所以延时执行
				}
			};
			awsui.ajax.request(p);
		};
		var cascadeField = config.dkFieldValue;
		cascadeField = cascadeField.replace("$", "");
		if (cascadeField.indexOf("(") > -1) {
			try {
				cascadeField = cascadeField.substring(cascadeField.indexOf("(") + 1, cascadeField.length - 1)
			} catch (e) {
			}
		}
		$("#" + cascadeField).off('change blur.case' + cascadeField).on('change blur.case' + cascadeField, function () {
			var bindValue = {};
			bindValue[cascadeField] = $("#" + cascadeField).val();
			dictMobileReset(bindValue);
		});
	}
};
var mobileFileUI = {//附件组件由原来的覆盖整页的样式改为actionsheet样式
	configs: {},//存储数据，能够js赋值
	init: function (boItemName, config) {
		if (!this.configs[boItemName]) {
			this.configs[boItemName] = config;
		}
		mui($('.mobileFileOperate_' + boItemName).parent()).off('tap', '.mobileFileOperate_' + boItemName).on('tap', '.mobileFileOperate_' + boItemName, function (e) {
			$(this).focus();
			$(this).blur();
			mobileFileUI.openActionSheet(boItemName, $(this));
			e.stopPropagation();
		});
	},
	/**
	 *
	 * @param boItemName
	 * @param config
	 * @param boId
	 * @param filterData filterData基础字典过滤的data
	 */
	openActionSheet: function (boItemName, currentObj) {
		if ($("#" + boItemName).prop('disabled')) {//通过uiEditable禁用
			return false;
		}
		var tmpimg = currentObj.parent().find('.aws-form-ui-file-mobile-info .awsui-iconfont');
		var imgObj = null;
		if (tmpimg.length == 0) {
			tmpimg = currentObj.parent().parent().find('.aws-form-file-mobile-url .awsui-iconfont');
		}
		if (tmpimg.length > 0) {
			imgObj = tmpimg.clone(true);
		}
		var comboBoxActionSheetHeight = 300;
		var filename = currentObj.attr('filename');
		var createuser = currentObj.attr('createuser');
		var createdate = currentObj.attr('createdate');
		var filesize = currentObj.attr('filesize');
		var infoH = "";
		var imgH = '';
		var html = '';
		html += '<div id="fileActionSheet" class="mui-popover mui-popover-bottom mui-popover-action mui-picture" style="height: ' + comboBoxActionSheetHeight + 'px;">';
		html += '<div id="comboBox-mui-scroll-wrapper" class="mui-scroll-wrapper" style="height: calc(100% - 68px);background: #f7f7f7;padding:5px;">';
		html += '<div class="mui-scroll">';
		html += "<div id='file-mui-title'>";
		if (createuser && createuser != '') {
			infoH += createuser;
		}
		if (createdate && createdate != '') {
			if (infoH != '') {
				infoH += "(" + createdate + ")";
			} else {
				infoH += createdate;
			}
		}
		if (filesize && filesize != '') {
			imgH += "<span class='icon_font' style='font-size: 13px'></span>&nbsp;" + filesize + "&nbsp;&nbsp;";
		}
		if (infoH != '' && imgH != '') {
			html += "<div id='file-mui-file-name'>" + filename + "</div>";
			html += "<div id='file-mui-file-info'>";
			html += imgH + infoH;
			html += "</div>";
		} else {
			html += "<div id='file-mui-file-name'>" + "<span class='icon_font' style='font-size: 13px'></span>&nbsp;" + filename + "</div>"
		}
		html += "</div>";
		html += "<div id='file-mui-operate'>";
		html += "<div id='file-mui-download-panel'><div id='file-mui-download' downloadurl='" + currentObj.attr('downloadurl') + "'><a href='#'>" +
			"<span class='awsui-iconfont'>&#xe653;</span></a></div><span>下载</span></div>";
		if (currentObj.attr('mobilecanpreview') == 'true' && !($.browser.isFeishu || $.browser.isDingtalk)) {// 临时方案,钉钉和飞书暂不支持预览，没提预览接口
			html += "<div id='file-mui-preview-panel'><div id='file-mui-preview'><span class='awsui-iconfont'>&#xe722;</span></a></div><span>预览</span></div>";
		}
		html += '</div>';
		html += '</div>';
		<!-- 取消菜单 -->
		html += '<ul class="mui-table-view" style="margin-left:0;margin-right:0;position: fixed;left:0;bottom:0;width:100%">';
		html += '	<li class="mui-table-view-cell">';
		html += '		<a href="#fileActionSheet"><b>' + 取消 + '</b></a>';
		html += '	</li>';
		html += '</ul>';
		html += '</div>';
		//如果已经存在则删除
		var $fileActionSheet = $('#fileActionSheet');
		if ($fileActionSheet.length > 0) {
			$fileActionSheet.remove()
		}
		$(document.body).append(html);
		if (imgObj != null) {
			imgObj.appendTo($("#fileActionSheet .icon_font"));
		}
		$("#file-mui-download").off("tap").on('tap', function (e) {
			if ($.browser.isWxWork && $.browser.isIPhone) {
				currentObj.parent().parent().find('.aws-form-file-mobile-url a').click();
				mui('#fileActionSheet').popover('hide');
				e.stopPropagation();
				return;
			}
			mobileFileDownload($(this).attr("downloadurl"));
			mui('#fileActionSheet').popover('hide');
			e.stopPropagation();
		});
		$("#file-mui-preview").off('tap').on('tap', function () {
			currentObj.parent().parent().find('.aws-form-file-mobile-url a').click();
			// eval(currentObj.parent().parent().find('.aws-form-file-mobile-url a').attr("onclick").replaceAll("return false;", ""));
			mui('#fileActionSheet').popover('hide');
		});
		mui('#fileActionSheet').popover('show');
	}
};
var mobileComboBoxUI = {//列表组件由原来的覆盖整页的样式改为actionsheet样式
	configs: {},//存储数据，能够js赋值
	init: function (boItemName, config) {
		if (!this.configs[boItemName]) {
			this.configs[boItemName] = config;
		}
		mui($('#' + boItemName + '_mobileopen').parent().parent()).off('tap', '.mui-icon-div').on('tap', '.mui-icon-div', function (e) {
			$(this).find("input").focus();
			$(this).find("input").blur();
			// mobileComboBoxUI.openActionSheet(boItemName, config, null, {isBlur: false});
			mobileComboBoxUI.openActionSheet(boItemName, config, null);
			e.stopPropagation();
		});
	},
	/**
	 *
	 * @param boItemName
	 * @param config
	 * @param boId
	 * @param filterData filterData基础字典过滤的data
	 */
	openActionSheet: function (boItemName, config, boId, filterData) {
		config = config ? config : this.configs[boItemName];
		if ($("#" + boItemName).prop('disabled')) {//通过uiEditable禁用
			return false;
		}
		var values = "";
		if (boId) {
			values = $("#" + boId).find("input[name='" + boItemName + "']").val();
		} else {
			values = $("#" + boItemName).val();
		}
		if (filterData) {
			var data = filterData;
		} else {
			var data = config.data;
		}
		var comboBoxActionSheetHeight = 415;
		var resultsSearch = true;
		if (config.editable == 'false' && config.resultsSearch == 'false') {//不允许搜索
			resultsSearch = false;
			comboBoxActionSheetHeight -= 46;
		}
		var placeholder = ($('#' + boItemName).attr("readonly") == 'readonly' || config.isAdvance == 'false' || config.isAdvance == false) ? 搜索 : 搜索或输入新值;
		if (config.editable == "false") {
			placeholder = 搜索;
		}
		var html = '';
		if (data.length < 7) {//最多展示7个
			comboBoxActionSheetHeight = comboBoxActionSheetHeight - (7 - data.length) * 43;//每个item的高度是43
		}
		html += '<div id="comboBoxActionSheet" class="mui-popover mui-popover-bottom mui-popover-action mui-picture" style="height: ' + comboBoxActionSheetHeight + 'px;">';
		html += '<div id="comboBox-mui-scroll-wrapper" class="mui-scroll-wrapper" style="height: calc(100% - 68px);background: #f7f7f7;">';
		html += '<div class="mui-scroll">';
		// html += '	<div class="mui-input-row mui-input-search">';
		// html += '		<input type="search" class="mui-input-clear" placeholder="">';
		// html += '	</div>';
		if (resultsSearch) {
			html += '<div style="padding:2px 12px;border-bottom: 1px solid #eaeaea;background: #f7f7f7;border-radius: 4px;"><span class="mui-input-row"><input type="search" autocomplete="off"  placeholder="' + placeholder + '" id="comboBoxSearcher"><span class="mui-icon-span" style="background: #f7f7f7;"><span class="mui-icon mui-icon-search" style="position: relative;"></span></span></span></div>'
		}
		html += '	<ul id="comboBoxActionSheetContent" class="mui-table-view" style="margin-left:0;margin-right:0;margin-top: 0;">';
		html += '		<li id="noCondItem" class="mui-table-view-cell" style="display: none;"><a href="#">' + 没有符合条件的记录 + '</a></li>';
		for (var i = 0; i < data.length; i++) {
			var obj = data[i];
			var key = obj.key || obj.id;
			var value = obj.value || obj.text;
			var checked = "";
			var checkedAttr = "";
			if (key == values) {
				checked = "background-color: #e9e9e9;";
				checkedAttr = "checked='true'";
			}
			//用list属性标记是来自列表还是来自输入
			html += '		<li list="true" class="mui-table-view-cell"' + checkedAttr + ' style="' + checked + '" value="' + key + '"><span>' + value + '</span></li>';
		}
		html += '	</ul>';
		html += '</div>';
		html += '</div>';
		<!-- 取消菜单 -->
		html += '<ul class="mui-table-view" style="margin-left:0;margin-right:0;position: fixed;left:0;bottom:0;width:100%">';
		html += '	<li class="mui-table-view-cell">';
		html += '		<a href="#comboBoxActionSheet"><b>' + 取消 + '</b></a>';
		html += '	</li>';
		html += '</ul>';
		html += '</div>';
		//如果已经存在则删除
		var $comboBoxActionSheet = $('#comboBoxActionSheet');
		if ($comboBoxActionSheet.length > 0) {
			$comboBoxActionSheet.remove()
		}
		$(document.body).append(html);
		//绑定item的click事件
		$("#comboBoxActionSheetContent li.mui-table-view-cell[id!=noCondItem]").off("click").on("click", function () {
			mobileComboBoxUI.checkItem($(this), boItemName, config, boId);
		});
		mui('#comboBoxActionSheet').popover('show');
		var muiScroll = mui('#comboBox-mui-scroll-wrapper').scroll();
		var win = window;
		try {
			//会造成子表窗口代码失效
			// if (parent.DWcustomSet == null && parent.$("#boItemNameSearch_div").length > 0) {
			// 	win = parent;
			// }
		} catch (e) {
		}

		function search() {
			$("#comboBoxActionSheet li.mui-table-view-cell[list=false]").remove();
			var keyWord = win.$("#comboBoxSearcher").val().trim().toLowerCase();
			$('#comboBoxActionSheetContent li[id!=noCondItem]').each(function () {
				var key = $(this).attr('value').toLowerCase();
				var value = $(this).children('span').text().toLowerCase();
				if (key.indexOf(keyWord) >= 0 || value.indexOf(keyWord) >= 0) {
					$(this).show();
				} else {
					$(this).hide();
				}
			});
			if ($('#comboBoxActionSheetContent li[id!=noCondItem]:visible').length == 0) {//没搜索到
				if (config.editable == "false" || config.isAdvance == 'false' || config.isAdvance == false) {
					$('#noCondItem').show();
				} else {//把当前搜索的值拼成item
					var html = '<li list="false" class="mui-table-view-cell" value="' + keyWord + '"><span>' + keyWord + '</span></li>';
					$('#comboBoxActionSheetContent').append(html);
					$("#comboBoxActionSheet li.mui-table-view-cell[list=false]").off("click").on("click", function () {
						mobileComboBoxUI.checkItem($(this), boItemName, config, boId);
					});
				}
			} else {
				$('#noCondItem').hide();
			}
		}

		win.$("#comboBoxSearcher").next().off("tap").on("tap", function () {
			search()
		});
		win.$("#comboBoxSearcher").on("keyup", function (e) {
			if (e.keyCode == 13) {
				search()
			}
		});
		//滚动到选中位置
		var $checked = $('.mui-table-view-cell[checked=true]');
		if ($checked.length > 0) {
			//改用mui的scroll后该滚动方法失效
			// $('#comboBoxActionSheet ul').animate({
			// 	scrollTop: $checked.position().top - 43 * 3 //最多展示7个，减去3个高度居中
			// }, 500);
			muiScroll.scrollTo(0, -($checked.position().top - 43 * 3), 10);
		}
		mobileComboBoxUI.scrollTop = getBodyScrollTop();
	},
	checkItem: function ($this, boItemName, config, boId) {
		var values = $this.attr('value');
		var texts = $this.children('span').text();
		var itemObj = null;
		var itemShow;
		if (boId) {
			var div = $("div[id='" + boId + "']");
			itemShow = div.find("input[name='" + boItemName + "_mobileopen']");
			itemObj = div.find("input[name='" + boItemName + "']");
		} else {
			itemShow = $("input[name='" + boItemName + "_mobileopen']");
			itemObj = $("input[name='" + boItemName + "']");
		}
		itemShow.val(texts);
		itemObj.val(values);
		var oldValue = itemObj.val();
		if (oldValue != values) {
			itemShow.trigger("change");
		}
		var uitype = itemShow.attr("uitype");
		try {
			//itemObj.focus();
			//itemShow.focus();
			//作用于手机级联，如有问题需协商
			itemObj.trigger("casecadeAll");
			//itemShow.trigger("blur.case" + boItemName);
		} catch (e) {
			if (window.console) {
				console.log(e);
			}
		}
		mui('#comboBoxActionSheet').popover('hide');
		executeDynamicRule(boItemName, values);
		if (window.onComboboxChangeEvent) {
			window.onComboboxChangeEvent(boItemName, itemObj, values);
		} else if (parent.onComboboxChangeEvent) {
			parent.onComboboxChangeEvent(boItemName, itemObj, values);
		}
		$("#" + boItemName).trigger("change").trigger("blur");
		setTimeout(function () {
			setBodyScrollTop(mobileComboBoxUI.scrollTop)
		}, 30)
	}
};
var mobileRadioUI = {//单选按钮由原来的覆盖整页的样式改为actionsheet样式
	configs: {},//存储数据，能够js赋值
	init: function (boItemName, config) {
		if (!this.configs[boItemName]) {
			this.configs[boItemName] = config;
		}
		mui($('#' + boItemName + '_mobileopen').parent().parent()).off('tap', '.mui-icon-div').on('tap', '.mui-icon-div', function (e) {
			$(this).find("input").focus();
			$(this).find("input").blur();
			mobileRadioUI.openActionSheet(boItemName, config, null, {isBlur: false});
			e.stopPropagation();
		});
	},
	openActionSheet: function (boItemName, config, boId, params) {
		var values = "";
		if (boId) {
			values = $("#" + boId).find("input[name='" + boItemName + "']").val();
		} else {
			values = $("#" + boItemName).val();
		}
		var data = config.data;
		var html = '';
		var radioActionSheetHeight = 415;
		if (data.length < 7) {//最多展示7个
			radioActionSheetHeight = radioActionSheetHeight - (7 - data.length) * 43;//每个item的高度是43
		}
		html += '<div id="radioActionSheet" class="mui-popover mui-popover-bottom mui-popover-action mui-picture" style="height: ' + radioActionSheetHeight + 'px;">';
		html += '<div id="radio-mui-scroll-wrapper" class="mui-scroll-wrapper" style="height: calc(100% - 68px);background: #f7f7f7;">';
		html += '<div class="mui-scroll">';
		// html += '	<div class="mui-input-row mui-input-search">';
		// html += '		<input type="search" class="mui-input-clear" placeholder="">';
		// html += '	</div>';
		html += '<div style="padding:2px 12px;border-bottom: 1px solid #eaeaea;background: #f7f7f7;border-radius: 4px;"><span class="mui-input-row"><input type="search" placeholder=' + 搜索 + ' id="radioSearcher" autocomplete="off"><span class="mui-icon-span" style="background: #f7f7f7;"><span class="mui-icon mui-icon-search" style="position: relative;"></span></span></span></div>'
		html += '	<ul id="radioActionSheetContent" class="mui-table-view" style="margin-left:0;margin-right:0;margin-top: 0;">';
		html += '		<li id="noCondItem" class="mui-table-view-cell" style="display: none;"><a href="#">' + 没有符合条件的记录 + '</a></li>';
		for (var i = 0; i < data.length; i++) {
			var obj = data[i];
			var key = obj.key;
			var value = obj.value;
			var checked = "";
			var checkedAttr = "";
			if (key == values) {
				checked = "background-color: #e9e9e9;";
				checkedAttr = "checked='true'";
			}
			html += '		<li class="mui-table-view-cell"' + checkedAttr + ' style="' + checked + '" value="' + key + '"><span>' + value + '</span></li>';
		}
		html += '	</ul>';
		html += '</div>';
		html += '</div>';
		<!-- 取消菜单 -->
		html += '<ul class="mui-table-view" style="margin-left:0;margin-right:0;position: fixed;left:0;bottom:0;width:100%">';
		html += '	<li class="mui-table-view-cell">';
		html += '		<a href="#radioActionSheet"><b>' + 取消 + '</b></a>';
		html += '	</li>';
		html += '</ul>';
		html += '</div>';
		//如果已经存在则删除
		var $radioActionSheet = $('#radioActionSheet');
		if ($radioActionSheet.length > 0) {
			$radioActionSheet.remove()
		}
		$(document.body).append(html);
		//绑定item的click事件
		$("#radioActionSheetContent li.mui-table-view-cell[id!=noCondItem]").off("click").on("click", function () {
			mobileRadioUI.checkItem($(this), boItemName, config, boId);
		});
		mui('#radioActionSheet').popover('show');
		var muiScroll = mui('#radio-mui-scroll-wrapper').scroll();
		var win = window;
		try {
			//会造成子表窗口代码失效
			// if (parent.DWcustomSet == null && parent.$("#boItemNameSearch_div").length > 0) {
			// 	win = parent;
			// }
		} catch (e) {
		}

		function search() {
			var keyWord = win.$("#radioSearcher").val().trim().toLowerCase();
			$('#radioActionSheetContent li[id!=noCondItem]').each(function () {
				var key = $(this).attr('value').toLowerCase();
				var value = $(this).children('span').text().toLowerCase();
				if (key.indexOf(keyWord) >= 0 || value.indexOf(keyWord) >= 0) {
					$(this).show();
				} else {
					$(this).hide();
				}
			});
			if ($('#radioActionSheetContent li[id!=noCondItem]:visible').length == 0) {
				$('#noCondItem').show();
			} else {
				$('#noCondItem').hide();
			}
		}

		win.$("#radioSearcher").next().off("tap").on("tap", function () {
			search()
		});
		win.$("#radioSearcher").on("keyup", function (e) {
			if (e.keyCode == 13) {
				search()
			}
		});
		//滚动到选中位置
		var $checked = $('.mui-table-view-cell[checked=true]');
		if ($checked.length > 0) {
			//改用mui的scroll后该滚动方法失效
			// $('#radioActionSheet ul').animate({
			// 	scrollTop: $checked.position().top - 43 * 3 //最多展示7个，减去3个高度居中
			muiScroll.scrollTo(0, -($checked.position().top - 43 * 3), 10);
		}
		mobileRadioUI.scrollTop = getBodyScrollTop();
	},
	checkItem: function ($this, boItemName, config, boId) {
		var values = $this.attr('value');
		var texts = $this.children('span').text();
		var itemObj = null;
		var itemShow;
		if (boId) {
			var div = $("div[id='" + boId + "']");
			itemShow = div.find("input[name='" + boItemName + "_mobileopen']");
			itemObj = div.find("input[name='" + boItemName + "']");
		} else {
			itemShow = $("input[name='" + boItemName + "_mobileopen']");
			itemObj = $("input[name='" + boItemName + "']");
		}
		itemShow.val(texts);
		itemObj.val(values);
		var oldValue = itemObj.val();
		if (oldValue != values) {
			itemShow.trigger("change");
		}
		var uitype = itemShow.attr("uitype");
		try {
			//itemObj.focus();
			//itemShow.focus();
			//作用于手机级联，如有问题需协商
			itemObj.trigger("casecadeAll");
			//itemShow.trigger("blur.case" + boItemName);
		} catch (e) {
			if (window.console) {
				console.log(e);
			}
		}
		mui('#radioActionSheet').popover('hide');
		executeDynamicRule(boItemName, values);
		if (window.onRadioCheckedEvent) {
			window.onRadioCheckedEvent(boItemName, itemObj, values);
		} else if (parent.onRadioCheckedEvent) {
			parent.onRadioCheckedEvent(boItemName, itemObj, values);
		}
		$("#" + boItemName).trigger("change").trigger("blur");
		setTimeout(function () {
			setBodyScrollTop(mobileRadioUI.scrollTop)
		}, 30)
	}
};

function mobileChildrenPageToBack() {
	$('#aws-form-container').show();
	parent.$("#form_nav").show();
	parent.$("#mobile-header").show();
	$("#history_opinions_div").hide();
}

//滑块组件
var scrollRadio = {
	mObj: null,
	init: function (p) {
		if (p == null || p.mObj == null) {
			return;
		}
		this.boItemName = p.boItemName;
		this.mObj = p.mObj;
		var objWid = this.mObj.parent().width();
		if (objWid == 0) {
			objWid = this.mObj.parent().parent().width();
		}
		var paddingTopBottom = 4 * 2;
		this.mObj.width(objWid);
		var lrWidth = this.mObj.find(".lr.left").width() - 4;
		var sliderWidth = Math.floor(((objWid - lrWidth * 2)) / 7);
		var lrWidthAdd = Math.ceil((objWid - lrWidth * 2) % 5 / 2);
		lrWidth = lrWidth + lrWidthAdd;
		this.mObj.find(".lr").css("width", lrWidth);
		this.mObj.find(".sliders").css({
			"margin-left": lrWidth,
			"margin-right": lrWidth
		});
		if (p.width == null) {
			this.mObj.find(".slider").css("min-width", sliderWidth);
		} else {
			this.mObj.find(".slider").css("min-width", p.width);
		}
		var nowHei = 40;
		if (p.height != null) {
			nowHei = p.height;
		}
		this.mObj.find(".slider").css({
			height: nowHei - paddingTopBottom,
			"line-height": nowHei - paddingTopBottom + "px"
		});
		this.mObj.find(".moveSlider").children().css({
			height: nowHei,
			"line-height": nowHei + "px"
		});
		this.mObj.find(".lr").css({
			"line-height": nowHei - 8 + "px"
		});
		//最外围的边距
		this.mObj.css({
			height: nowHei,
			"line-height": nowHei + "px",
		});
		if (p.fontSize != null) {
			this.mObj.find(".sliders").css("font-size", p.fontSize + "px");
		} else {
			this.mObj.find(".sliders").css("font-size", "15px");
		}
		this.mObj.find(".sliders").width(objWid - this.mObj.find(".lr.left").width() * 2);
		var obj = this.mObj.find(".sliders");
		this.isDisable(this.mObj.find("div[name=form_ui_sliders_" + p.boItemName + "]").eq(0));
		//为滑块绑定点击事件
		var readonly = p.readonly;
		this.bind(p, readonly);
		if (!readonly) {
			var value = p.value;
			if (value) {
				this.setValue(value, p);
			}
		}
	},
	setValue: function (val, p) {
		$("input[name='" + this.boItemName + "']").val(val);
		if (p.multiple && val.indexOf(p.separator) > 0) {
			val = val.split(p.separator)[0];
		}
		this.highlightValue(this.mObj.find(".slider[value=" + val + "]"), this.mObj.find(".slider"));
		var indx = this.mObj.find(".slider[value=" + val + "]").attr("indx");
		var sliders = $("div[name=form_ui_sliders_" + p.boItemName + "]").eq(0);
		var clickWidth = sliders.find(".slider").eq(0).width();
		this.moveSlider(sliders, "right", clickWidth * (parseInt(indx)), sliders.scrollLeft());
		//可能需要定位
	},
	highlightValue: function (obj, siders, p) {
		var flag = obj.hasClass('select');
		if (p) {
			if (p.uiType == 'AWS_RADIO') {  //单选按钮
				//变色,去2个元素的边框
				if (!flag) {
					siders.each(function (i) {
						if (i != 0) {
							$(this).removeClass("noborder");
						}
						$(this).removeClass("select");
					});
					obj.addClass("select").addClass("noborder");
					obj.next().addClass("noborder");
					$("input[name='" + p.boItemName + "']").val($.trim($(obj)[0].attributes.value.value));
				} else {
					obj.removeClass("select").removeClass("noborder");
					obj.next().removeClass("noborder");
					$("input[name='" + p.boItemName + "']").val('');
				}
			} else { //列表
				var multiple = p.multiple;
				if (!multiple) {
					siders.each(function (i) {
						if (i != 0) {
							$(this).removeClass("noborder");
						}
						$(this).removeClass("select");
					});
				}
				//变色,去2个元素的边框
				if (!flag) {
					obj.addClass("select").addClass("noborder");
					obj.next().addClass("noborder");
				} else {
					obj.removeClass("select").removeClass("noborder");
					obj.next().removeClass("noborder");
				}
			}
		}
	},
	bind: function (p, readonly) {
		var obj = this.mObj;
		var that = this;
		var siders = obj.find(".slider");
		//绑定块点击事件
		if (!readonly) {
			obj.find(".sliders").off("scroll.siders").on("scroll.siders", function () {
				var sliders = $("div[name=form_ui_sliders_" + p.boItemName + "]").eq(0);
				that.isDisable(sliders);
			});
			siders.off("tap.siders").on("tap.siders", function () {
				if ($("#" + p.boItemName).attr("disabled") == "disabled") {
					return;
				}
				var val = $(this).attr("value");
				var uitype = p.uiType;
				if (uitype == 'AWS_RADIO') {
					$("input[name='" + p.boItemName + "']").val(val);
					//执行动态规则
					executeDynamicRule(p.boItemName, val);
					var checked = !$(this).hasClass("select");
					var checkedEvent = window.onRadioCheckedEvent;
					if (checkedEvent) {
						window.onRadioCheckedEvent(p.boItemName, $(this), val, checked);
					}
				} else {
					var separator = p.separator;
					var multiple = p.multiple;
					var select = !$(this).hasClass("select");
					var value = $("input[name='" + p.boItemName + "']").val();
					if (!multiple) {
						value = select ? val : "";
					} else {
						var arr = value.split(separator);
						if (select) {
							if ($.inArray(val, arr) < 0) {
								value += (value.length > 0 ? separator : "") + val;
							}
						} else {
							if ($.inArray(val, arr) > -1) {
								arr.shift(val);
								value = arr.toString();
							}
						}
					}
					$("input[name='" + p.boItemName + "']").val(value);
					//执行动态规则
					executeDynamicRule(p.boItemName, value);
					if (window.onComboboxChangeEvent) {
						window.onComboboxChangeEvent(p.boItemName, $(this), value);
					}
				}
				that.highlightValue($(this), siders, p);
				if (p.boItemName == 'LEAVETYPE' && leaveType != $(this).attr("value")) {
					countApplyLeaveDays();
				}
			});
		}
		//绑定翻页点击事件
		var sliders = $("div[name=form_ui_sliders_" + p.boItemName + "]").eq(0);
		var clickWidth = sliders.find(".slider").eq(0).width();
		//leftright按钮滚动宽度
		$(".lr.left").off("tap").on("tap", function () {
			boItemName = $(this).attr('boitemname');
			sliders = $("div[name=form_ui_sliders_" + boItemName + "]").eq(0);
			//因为所以是right
			that.moveSlider(sliders, "right", sliders.scrollLeft(), clickWidth);
		});
		$(".lr.right").off("tap").on("tap", function () {
			boItemName = $(this).attr('boitemname');
			sliders = $("div[name=form_ui_sliders_" + boItemName + "]").eq(0);
			//因为所以是left
			that.moveSlider(sliders, "left", sliders.scrollLeft(), clickWidth);
		});
	},
	moveSlider: function (obj, type, base, width) {
		if (type == "right") {
			var sL = base - width;
			if (sL < 0) {
				obj.scrollLeft(0);
			} else {
				obj.scrollLeft(sL);
			}
		} else if (type = "left") {
			var sR = base + width;
			var sWidth = obj.get(0).scrollWidth - obj.width();
			if (sR > sWidth) {
				obj.scrollLeft(sWidth);
			} else {
				obj.scrollLeft(sR);
			}
		}
		this.isDisable(obj);
	},
	isDisable: function (obj) {
		if (obj && obj.get(0)) {
			var os = obj.scrollLeft();
			var sWidth = obj.get(0).scrollWidth - obj.width();
			var boItemName = $(obj)[0].attributes.name.value;
			boItemName = boItemName.replace('form_ui_sliders_', '');
			if (os < 1) {
				$(".lr.left[boitemname='" + boItemName + "']").addClass("mdisable");
			} else {
				$(".lr.left[boitemname='" + boItemName + "']").removeClass("mdisable");
			}
			if (os < sWidth) {
				$(".lr.right[boitemname='" + boItemName + "']").removeClass("mdisable");
			} else {
				$(".lr.right[boitemname='" + boItemName + "']").addClass("mdisable");
			}
			if (os < 1 && os >= sWidth) {
				$(".lr.right[boitemname='" + boItemName + "']").hide();
				$(".lr.left[boitemname='" + boItemName + "']").hide();
				var selWid = 0;
				$('.sliders[name="form_ui_sliders_' + boItemName + '"]').find('.slider').each(function () {
					selWid += this.clientWidth;
				});
				if ($('#' + boItemName + '_slider_div').length > 0) {
					$('#' + boItemName + '_slider_div').css('width', selWid + 68);
				} else {
					$('#' + boItemName).css('width', selWid + 68);
				}
			}
		}
	},
	getVal: function () {
		return $(".slider.select").attr("value");
	}
};
//自定义时间组件
var leaveTime = {
	mObj: null,
	dialog: null,
	okFunction: null,
	win: parent,
	init: function (p) {
		this.boItemName = p.boItemName;
		this.beginName = p.beginName;
		this.endName = p.endName;
		this.sumName = p.sumName;
		this.bTypeName = p.bTypeName;
		this.eTypeName = p.eTypeName;
		this.mObj = p.mObj;
		this.value = p.value;
		this.okFunction = p.okFunction;
		//把回显的值,放到缓存中
		this.bind();
		//如果弹出页面不属于本页
		if (this.win.leaveTime == null) {
			$("#dialog_" + this.boItemName).appendTo(this.win.$("body"));
		}
	},
	bind: function () {
		var that = this;
		var dal = this.dialog = $("#dialog_" + this.boItemName);
		//parent.$("#dialog_" + this.boItemName);
		//弹出dialog
		this.mObj.off("tap").on("tap", function () {
			setTimeout(function () {
				that.openDialog();
			}, 201);
		});
		dal.find(".close").off("tap").on("tap", function () {
			that.close();
		});
		dal.find(".ok").off("tap").on("tap", function () {
			that.save();
		});
		//全天上下午按钮
		dal.find(".day").off("tap").on("tap", function () {
			that.setDaySelectBtn(dal.data("curSelObj"), $(this).attr("value"));
		});
		//上月
		dal.find(".lr.left").off("tap").on("tap", function () {
			//需要计算ｙｅａｒ和ｍｏｎｔｈ
			if ($(this).hasClass("disabled")) {
				return false;
			}
			var year = parseInt(dal.find(".top-year").text());
			var month = parseInt(dal.find(".top-month").text());
			var month = month - 1;
			if (month == 0) {
				month = 12;
				year = year - 1;
			}
			dal.find(".top-year").text(year);
			dal.find(".top-month").text(month);
			that.ajaxMonthDay(year, month);
		});
		//下月
		dal.find(".lr.right").off("tap").on("tap", function () {
			if ($(this).hasClass("disabled")) {
				return false;
			}
			//需要计算ｙｅａｒ和ｍｏｎｔｈ
			var year = parseInt(dal.find(".top-year").text());
			var month = parseInt(dal.find(".top-month").text());
			var month = month + 1;
			if (month == 13) {
				month = 1;
				year = year + 1;
			}
			dal.find(".top-year").text(year);
			dal.find(".top-month").text(month);
			that.ajaxMonthDay(year, month);
		});
	},
	ajaxMonthDay: function (year, month) {
		//传年月，返回一个月的天数
		var that = this;
		that.dialog.find(".lr.left").addClass("disabled");
		that.dialog.find(".lr.right").addClass("disabled");
		//$(".dateList").html('');
		var p = {
			type: "POST",
			url: "./jd",
			data: {
				cmd: "com.actionsoft.apps.hr.attendance_getmonthdatatable",
				sid: $("#sid").val(),
				year: year,
				month: month
			},
			dataType: "json",
			alert: false,
			success: function (r) {
				if (r.result == "ok") {
					//把ｈｔｍｌ片段放到页面
					that.dialog.find(".dateList").html(r.data.html);
					//that.dialog.find(".daySelect").hide();
					//that.dialog.find(".dateBottomLine").show();
					// 此时需要根据缓存的值进行回显一下
					that.showValue();
					//点击日期
					var dal = that.dialog;
					dal.find("div.out").each(function (i, btn) {
						btn.addEventListener('tap', function () {
							if ($(this).find(".weekend").length > 0) {
								return false;
							}
							var chooseDays = that.win.$(".out.select");
							var beginTime = that.value.bTime;
							var endTime = that.value.eTime;
							var clickday = parseInt($(this).text());
							var clickTime = $(this).attr("value");
							if (chooseDays.length > 0) {
								if (chooseDays.length > 1) {
									var firsttext = parseInt($(chooseDays[0]).text());
									var lasttext = parseInt($(chooseDays[chooseDays.length - 1]).text());
									var firstvalue = $(chooseDays[0]).attr("value");
									var lastvalue = $(chooseDays[chooseDays.length - 1]).attr("value");
									if (clickday < firsttext) {
										if (compareStringDate(beginTime, clickTime)) {
											that.value.bTime = clickTime;
											that.chooseBetweenDays(clickTime, beginTime);
											that.win.$("div[value='" + beginTime + "']").removeClass("pm").removeClass("am");
										}
									} else if (clickday > lasttext) {
										if (compareStringDate(clickTime, endTime)) {
											that.value.eTime = clickTime;
											that.chooseBetweenDays(endTime, clickTime);
											that.win.$("div[value='" + endTime + "']").removeClass("pm").removeClass("am");
										}
									} else if (clickday == firsttext) {
										if (clickTime == beginTime) {
											that.win.$(".bottom-day").html('&nbsp;');
											that.value.bTime = endTime;
											that.value.bType = that.value.eType;
											that.cancelChooseNotStr(endTime);
											that.dialog.find("div[value='" + beginTime + "']").removeClass("select").removeClass("pm").removeClass("am");
											return false;
										} else if (compareStringDate(clickTime, beginTime)) {
											that.win.$(".bottom-day").html('&nbsp;');
											return false;
										}
									} else if (clickday == lasttext) {
										if (clickTime == endTime) {
											that.win.$(".bottom-day").html('&nbsp;');
											that.value.eTime = beginTime;
											that.value.eType = that.value.bType;
											that.cancelChooseNotStr(beginTime);
											that.dialog.find("div[value='" + endTime + "']").removeClass("select").removeClass("pm").removeClass("am");
											return false;
										} else if (compareStringDate(endTime, clickTime)) {
											that.win.$(".bottom-day").html('&nbsp;');
											return false;
										}
									} else {
										return false;
									}
								} else {
									var firsttext = parseInt($(chooseDays[0]).text());
									var firstvalue = $(chooseDays[0]).attr("value");
									if (clickday < firsttext) {
										if (compareStringDate(beginTime, clickTime)) {
											if (beginTime == endTime && that.value.bType == 'pm') {
												that.win.$.simpleAlert(请假结束时间不能为下午, "info");
												return false;
											}
											that.value.bTime = clickTime;
											that.chooseBetweenDays(clickTime, beginTime);
										}
									} else if (clickday > firsttext) {
										if (compareStringDate(clickTime, endTime)) {
											if (beginTime == endTime && that.value.bType == 'am') {
												that.win.$.simpleAlert(请假开始时间不能为上午, "info");
												return false;
											}
											that.value.eTime = clickTime;
											that.chooseBetweenDays(endTime, clickTime);
										}
									} else if (clickday == firsttext) {
										that.win.$(".bottom-day").html('&nbsp;');
										if (beginTime == endTime) {
											if (clickTime == beginTime) {
												that.value.bTime = "";
												that.value.bType = "";
												that.value.eTime = "";
												that.value.eType = "";
												that.dialog.find("div[value='" + beginTime + "']").removeClass("select").removeClass("pm").removeClass("am");
												return false;
											}
										} else {
											if (clickTime == beginTime) {
												that.value.bTime = endTime;
												that.value.bType = that.value.eType;
												that.cancelChooseNotStr(endTime);
												that.dialog.find("div[value='" + beginTime + "']").removeClass("select").removeClass("pm").removeClass("am");
												return false;
											} else if (clickTime == endTime) {
												that.value.bTime = endTime;
												that.value.bType = that.value.eType;
												that.cancelChooseNotStr(endTime);
												that.dialog.find("div[value='" + beginTime + "']").removeClass("select").removeClass("pm").removeClass("am");
												return false;
											} else if (compareStringDate(clickTime, beginTime)) {
												return false;
											}
										}
									}
								}
							} else {
								if (beginTime == '' && endTime == '') {
									that.value.bTime = clickTime;
									that.value.eTime = clickTime;
									$(this).addClass("select");
								} else {
									if (compareStringDate(clickTime, endTime)) {
										if (beginTime == endTime && that.value.bType == 'am') {
											that.win.$.simpleAlert(请假开始时间不能为上午, "info");
											return false;
										}
										that.value.eTime = clickTime;
										that.chooseBetweenDays(endTime, clickTime);
									} else if (compareStringDate(beginTime, clickTime)) {
										if (beginTime == endTime && that.value.bType == 'pm') {
											that.win.$.simpleAlert(请假结束时间不能为下午, "info");
											return false;
										}
										that.value.bTime = clickTime;
										that.chooseBetweenDays(clickTime, beginTime);
									}
								}
							}
							var curSelObj = dal.data("curSelObj");
							//if ($(this).hasClass("select") && curSelObj != null && curSelObj.is($(this))) {
							if (!$(this).hasClass("select")) {
								//如果是同个元素，则取消选择，考虑缓存的值进行删除
								//$(this).removeClass("select").removeClass("am").removeClass("pm");
								//dal.find(".daySelect").hide();
								//dal.find(".dateBottomLine").show();
								//that.changeDialogStyle();
							} else {
								var type = "day";
								if ($(this).hasClass("am")) {
									type = "am";
								} else if ($(this).hasClass("pm")) {
									type = "pm";
								}
								//设置此天选中
								dal.data("curSelObj", $(this));
								that.setDaySelectBtn($(this), type);
							}
							//设置值到缓存中
							//var newVal = "";
							//that.setValue(newVal);
							that.win.$(".bottom-day").text($(this).text());
						});
					});
					that.dialog.find(".lr.left").removeClass("disabled");
					that.dialog.find(".lr.right").removeClass("disabled");
					that.dialog.show();
					var value = that.value;
					var beginTime = value.bTime;
					var endTime = value.eTime;
					var bType = value.bType;
					var eType = value.eType;
					that.chooseBetweenDays(beginTime, endTime, bType, eType);
					that.changeDialogStyle();
					that.win.$(".bottom-day").html('&nbsp;');
				}
			}
		};
		awsui.ajax.request(p);
	},
	chooseBetweenDays: function (beginStr, endStr, bType, eType) {
		if (beginStr == '') {
			return false;
		}
		var days = this.win.$(".out");
		var beginTime = this.value.bTime;
		var endTime = this.value.eTime;
		for (var i = 0; i < days.length; i++) {
			var day = $(days[i]);
			var dayValue = day.attr("value");
			if (!day.hasClass("extra")) {
				if (beginStr == dayValue || endStr == dayValue) {
					day.addClass("select");
				}
				if (day.find(".weekend").length == 0 && compareStringDate(dayValue, beginStr) && compareStringDate(endStr, dayValue)) {
					day.addClass("select");
				}
				if (bType != undefined) {
					if (beginStr == dayValue) {
						day.addClass("select").addClass(bType);
					}
					if (endStr == dayValue) {
						day.addClass("select").addClass(eType);
					}
				}
			}
		}
	},
	cancelChooseNotStr: function (str) {
		var days = this.win.$(".out.select");
		for (var i = 0; i < days.length; i++) {
			var day = $(days[i]);
			var dayValue = day.attr("value");
			if (dayValue != str) {
				day.removeClass("select").removeClass("am").removeClass("pm");
			}
		}
		//this.dialog.find(".daySelect").hide();
		//this.dialog.find(".dateBottomLine").show();
		//this.changeDialogStyle();
	},
	changeDialogStyle: function () {
		var dateDialog = this.win.$("#dialog_" + this.boItemName);
		var w = $(window).width();
		var h = this.win.$("#window-mask").height();
		//能够正确获得全屏高度
		//var divW = w * 0.9;
		//var divH = h-4;
		//var divH = $(".dateDialog").height();
		var dateDivH = this.win.$(".dateDiv").outerHeight();
		var daySelectH = this.win.$(".daySelect").outerHeight();
		if (this.win.$(".daySelect").is(":hidden")) {
			daySelectH = 0;
		}
		var buttonDivH = this.win.$(".buttonDiv").outerHeight();
		var dataObjHeight = dateDivH + daySelectH + buttonDivH;
		var divH = h < dataObjHeight ? h - 8 : dataObjHeight + 1;
		var top = (h - divH) / 2;
		//var h = this.win.$(window).height() + 118;
		//	top : (h - dateDialog.height() - ( this.win.$(".daySelect").is(":hidden") ? 0 : this.win.$(".daySelect").height()))/2,
		//var left = (w - divW) / 2;
		dateDialog.css({
			height: divH,
			//width : divW,
			//bottom : 5
			top: top
			//left : left
		});
	},
	showValue: function () {
		var value = this.value;
		if (value != null && value != "") {
			var spans = this.mObj.find(".time span");
			spans.eq(0).text(value);
			spans.show();
		} else {
			this.mObj.find(".time span").hide();
		}
	},
	setValue: function () {
		//需要做到能够根据缓存值,设置页面上的值
		//var value = this.value;
	},
	setDaySelectBtn: function (obj, type) {
		//设置obj这天是全天,上午,下午
		//此处处理按钮
		this.dialog.find(".day").removeClass("select");
		this.dialog.find(".daySelect div[value=" + type + "]").addClass("select");
		//this.dialog.find(".daySelect").show();
		//this.dialog.find(".dateBottomLine").hide();
		//this.changeDialogStyle();
		//此处处理小圆圈
		this.setDaySelect(obj, type);
	},
	setDaySelect: function (obj, type) {
		var value = obj.attr("value");
		var beginTime = this.value.bTime;
		var endTime = this.value.eTime;
		if (type == 'am' && value == beginTime && beginTime != endTime) {
			this.win.$.simpleAlert(请假开始时间不能选择上午, "info");
			return false;
		}
		if (type == 'pm' && value == endTime && beginTime != endTime) {
			this.win.$.simpleAlert(请假结束时间不能选择下午, "info");
			return false;
		}
		if (type == "am") {
			obj.addClass("select").removeClass("pm").addClass("am");
			this.value.eType = 'am';
		} else if (type == "pm") {
			obj.addClass("select").removeClass("am").addClass("pm");
			this.value.bType = 'pm';
		} else {
			obj.addClass("select").removeClass("am").removeClass("pm");
			if (value == beginTime) {
				this.value.bType = '';
			} else if (value == endTime) {
				this.value.eType = '';
			}
		}
		if (beginTime == endTime) {
			var types = type == 'day' ? "" : type;
			this.value.eType = types;
			this.value.bType = types;
		}
	},
	close: function () {
		//关闭dialog
		//parent.
		this.win.$("#dialog_" + this.boItemName).hide();
		this.win.$.mask("close");
		parent.$("#mobile-header").show();
		parent.document.body.style.backgroundColor = '';
		this.win.$(".dateList").html('');
		this.win.$(".bottom-day").html('&nbsp;');
	},
	save: function () {
		var choosedays = this.dialog.find(".out.select");
		var value = this.value;
		for (var i = 0; i < choosedays.length; i++) {
			var day = choosedays[i];
		}
		var leaveDayvar = value.leaveDays;
		if ($.trim(leaveDayvar) != '') {
			if (leaveDayvar == 0) {
				leaveDayvar = '';
			} else {
				leaveDayvar = leaveDayvar + 天;
			}
		}
		$("#" + this.boItemName).text(leaveDayvar);
		$("#" + this.sumName).val(value.leaveDays);
		$("#" + this.beginName).val(value.bTime);
		$("#" + this.endName).val(value.eTime);
		var btypeText = 上午;
		var etypeText = 下午;
		if (value.bType == 'pm') {
			btypeText = 下午;
		} else {
			btypeText = 上午;
		}
		if (value.eType == 'am') {
			etypeText = 上午;
		} else {
			etypeText = 下午;
		}
		$("#" + this.bTypeName).val(btypeText);
		$("#" + this.eTypeName).val(etypeText);
		if (typeof (this.okFunction) == "function") {
			this.okFunction();
		}
		//确定按钮事件
		this.close();
	},
	openDialog: function () {
		var data = {};
		data.bTime = $("#" + this.beginName).val();
		data.eTime = $("#" + this.endName).val();
		data.leaveDays = $("#" + this.sumName).val();
		var btypeText = '';
		var etypeText = '';
		if ($("#" + this.bTypeName).val() == 下午) {
			btypeText = 'pm';
		}
		if ($("#" + this.eTypeName).val() == 上午) {
			etypeText = 'am';
		}
		data.bType = btypeText;
		data.eType = etypeText;
		this.value = data;
		var dateDialog = this.win.$("#dialog_" + this.boItemName);
		//parent.$("#dialog_" + this.boItemName);
		//var top = (h - divH) / 2;
		//var left = (w - divW) / 2;
		//dateDialog.css({
		//	//height : divH,
		//	width : divW,
		//top : top,
		//	left : left
		//});
		//parent.$("#mobile-header").hide();
		var mydate = new Date();
		var year = mydate.getFullYear();
		//获取完整的年份(4位,1970-????)
		var month = mydate.getMonth() + 1;
		//获取当前月份(0-11,0代表1月)
		if (data.bTime != '') {
			var dateArr = data.bTime.split("-");
			if (dateArr.length == 3) {
				year = dateArr[0];
				month = dateArr[1];
			}
		}
		dateDialog.find(".top-year").text(year);
		dateDialog.find(".top-month").text(parseInt(month));
		this.ajaxMonthDay(year, month);
		this.win.$.mask();
		//dateDialog.find(".daySelect").hide();
		//dateDialog.find(".dateBottomLine").show();
		//this.changeDialogStyle();
		//dateDialog.show();
		var w = this.win.$(window).width();
		var divW = w * 0.9;
		var left = (w - divW) / 2;
		dateDialog.css({
			left: left,
			top: 40, //初始
			width: divW
		});
		parent.document.body.style.backgroundColor = '#656565';
	}
};
//手机弹出窗口
var winScroTop = 0;
var mobileDialog = {
	options: {
		url: "",
		isMask: false,
		title: null,
		buttons: [{
			label: 关闭,
			click: function () {
				this.close();
			},
			style: "",
			cls: ""
		}],
		event: {
			onClose: function () {
			}
		}
	},
	iframeWin: {
		//记录本身window对象，及父（若父级有openDialog），子win对象
		self: null,
		parent: null,
		child: null
	},
	open: function (p) {
		winScroTop = $(window).scrollTop();
		this.initialization();
		$.extend(this.options, p);
		if (parent.mobileDialog != null && parent.mobileDialog.self != null) {
			this.iframeWin.parent = parent;
		}
		this.iframeWin.self = window;
		var titleDiv = "";
		if (this.options.title) {
			titleDiv = "<div class='MD_Title'>" + this.options.title + "</div>";
		}
		var content = "";
		if (this.options.url) {
			content = "<iframe style='width:100%;height:100%;border:0px;' src = ''> </iframe>";
		}
		if (this.options.html) {
			content = this.options.html;
		}
		var html = "<div id='MD_Div' class='MD_Div'>" + titleDiv + "<div class='MD_Context'>" + content + "</div><nav name='MD-Toolbar'  class='mui-bar mui-bar-tab'><div name='toolbar' style='padding:12px 0px 12px 12px;'></div></nav></div>";
		$("body").append(html);
		if (this.options.url) {
			this.loadPage();
		}
		this.loadButtons();
		if (this.options.isMask) {
			$.mask();
		}
		var h = $(window).height();
		var w = $(window).width();
		$("#MD_Div").css({
			width: w,
			height: h
		});
		$("#MD_Div .MD_Context").css({
			height: h - 32 - 40 - 2,
			width: w
		});
		$(window).off("resize.mobileDialog").on("resize.mobileDialog", function () {
			var h = $(window).height();
			var w = $(window).width();
			$("#MD_Div").css({
				width: w,
				height: h
			});
			$("#MD_Div .MD_Context").css({
				height: h - 32 - 40 - 2,
				width: w
			});
		});
		$("#MD_Div").show();
		$("#aws-form-container").hide();
		if (this.options.url) {
			this.iframeWin.child = $("#MD_Div iframe").get(0).contentWindow;
		}
	},
	loadPage: function () {
		$("#MD_Div iframe").attr("src", this.options.url);
	},
	loadButtons: function () {
		for (var i = 0; i < this.options.buttons.length; i++) {
			var that = this;
			var btn = this.options.buttons[i];
			var bh = "<div class='mui-tab-item'><button type='button' id='btn" + i + "'  class='mobile-button " + (btn.cls ? btn.cls : "") + "' " + (btn.style != null && btn.style != "" ? "style='" + btn.style + "'" : "") + ">" + btn.label + "</button></div>";
			$("#MD_Div").find("div[name=toolbar]").append(bh);
			$("#btn" + i).off("tap").on("tap", btn.click);
		}
	},
	initialization: function () {
		if ($("#MD_Div").length > 0) {
			$("#MD_Div").remove();
		}
	},
	close: function () {
		if (this.options.event.onClose) {
			if (this.options.event.onClose() == false) {
				return;
			}
		}
		if (this.options.isMask) {
			$.mask("close");
		}
		this.iframeWin.self = null;
		this.iframeWin.child = null;
		this.iframeWin.parent = null;
		this.options = {
			url: "",
			isMask: false,
			title: null,
			buttons: [],
			event: {}
		};
		$("#aws-form-container").show();
		$(window).scrollTop(winScroTop);
		$("#MD_Div").remove();
	},
	btnControl: function (type, btn) {
		var btns = btn ? btn : $("#MD_Div nav[name=MD-Toolbar] button");
		if (type == "disable") {
			btns.addClass("disable");
			btns.attr("disabled", "disabled");
		}
		if (type == "enable") {
			btns.removeClass("disable");
			btns.removeAttr("disabled");
		}
	},
	openSp: function (url, param) {
		var that = this;
		this.open({
			url: url,
			buttons: [{
				label: 关闭,
				click: function () {
					$(this).parent().parent().find('button').attr('disabled', 'disabled');
					if (param && param.closeCallBack) {
						if (param.closeCallBack()) {
							that.close();
						}
					} else {
						that.close();
					}
				},
				cls: ""
			}, {
				label: 发送,
				click: function () {
					$(this).parent().parent().find('button').attr('disabled', 'disabled');
					that.iframeWin.child.$("input").blur();
					that.iframeWin.child.send();
					return false;
				},
				cls: "mui-btn-primary mui-btn-execute"
			}]
		});
	}
};
//0 用户刚进时监听是否有其他人请求编辑权 1 请求编辑权 2 用户请求他人获取编辑权时监听对方是否放开  3 告知服务器在正常活动中 4 释放编辑权 5 取消排队
//请求的人数大于2时加入用户队列
//如果请求编辑的时间 大于 编辑权时（listenOther）更新的时间 就视为放弃编辑权
var editPermissions = {
	intId: null,
	listenTime: 1000,
	requestTime: 1000,
	id: null,
	hasEditor: false,
	init: function (p) {
		this.hasEditor = p.hasEditor;
		this.id = p.id;
		if (window.isMobile) {
			if (window.dd) {
				return;
			}
			if (this.hasEditor) {
				//手机端每30秒发送状态，用于标识活动状态
				var params = {
					type: 3
				};
				//var that = this;
				this.sendCMD(params, 30 * 1000, function (data) {
				});
			} else {
				$.confirm({
					title: "表单被锁定",
					content: "<div id='s_edcmsg'>有其他人正在编辑此表单，请点击<br> [刷新] 按钮查看状态。</div>",
					model: true,
					closable: false,
					type: "alert",
					cls: " ",
					bOkText: 确定,
					onConfirm: function () {
						$("#msg").attr("readOnly", "readOnly");//变相让留言只读
					}
				});
			}
			return false;
		}
		var that = this;
		if (this.hasEditor) {
			this.listenOther();
		}
		$(window).off("unload.editPermissions").on("unload.editPermissions", function () {
			that.closeWindowEvent(null, 41);
		});
	},
	//用户刚进时监听是否有其他人请求编辑权
	listenOther: function (time) {
		var time = time == null ? this.listenTime : time;
		var params = {
			type: 0
		};
		var that = this;
		this.sendCMD(params, time, function (data) {
			if (data.isOther) { //是否有其他人请求
				that.clearEditInerval();
				$.confirm({
					title: 请求您的编辑权,
					content: "有其他用户请求您的编辑权，并在<span id='s_edcmsg1'>60</span>秒后会自动释放编辑权。<br/>但您可以这样操作",
					model: true,
					closable: false,
					bOkText: 允许获取编辑权并刷新您的页面,
					bCancelText: 让等一会稍后再提示,
					onConfirm: function () {
						that.refreshHtml();
					},
					onCancel: function () {
						that.clearEditInerval();
						//对服务器反馈，此用户还在继续操作
						params.type = 3;
						that.doAjax(params, function (data) {
							if (data != null && data.emsg != null) {
								//如果意外原因别他人占用 //可能未实现
								$.simpleAlert("info", data.emsg, 3000, function () {
									that.refreshHtml();
								});
								return;
							}
							setTimeout(function () {
								that.listenOther(that.listenTime);
							}, that.listenTime * 50);//50秒的编辑时间，50秒后继续提示其他人占用
						});
					}
				});
				$("#window-mask").css({
					"z-index": 555
				});
				//倒计时
				that.intId = self.setInterval(function () {
					if ($("#s_edcmsg1").length == 0) {
						return;
					}
					var t = parseInt($("#s_edcmsg1").html(), 10);
					if (t == 1) {
						that.refreshHtml();
					} else {
						$("#s_edcmsg1").html(--t);
					}
				}, 1000);
			}
		});
	},
	requestEditor: function () {
		var params = {
			type: 1
		};
		var that = this;
		this.doAjax(params, function (datam) {
			if (datam.isEditOk) {
				window.location.href = window.location.href;
			}
			if (datam.isEditor) {//如果仍然被占用
				that.showWaitMsg(datam.people);
				params.type = 2;
				that.sendCMD(params, that.requestTime, function (data) {
					if (data.isEditOk) {
						that.refreshHtml();
					} else {
						that.showWaitMsg(data.people);
					}
				});
			}
		});
	},
	//如果用户无编辑权则请求编辑权
	doAjax: function (params, callback) {
		var that = this;
		if (params == null) return;
		params.sid = $("#sid").val();
		params.id = this.id;
		params.cmd = "CLIENT_BPM_FORM_EDITOR_PERMISSIONS";
		var p = {
			type: "POST",
			url: "./jd",
			data: params,
			dataType: "json",
			alert: false,
			success: function (r) {
				if (r.result == "ok") {
					if (callback) {
						callback(r.data);
					}
				} else {
					that.clearEditInerval();
				}
			},
			error: function (r) {
				//关闭定时调度
				that.clearEditInerval();
			}
		};
		awsui.ajax.request(p);
	},
	sendCMD: function (params, time, callback) {
		var that = this;
		this.intId = self.setInterval(function () {
			that.doAjax(params, callback);
		}, time);
	},
	refreshHtml: function () {
		var that = this;
		this.closeWindowEvent(function () {
			$.simpleAlert(请稍等, "loading");
			//先释放编辑权然后再延迟requestTime秒刷新，防止缓存不能及时更新（主要对显示的用户名和ip造成影响）
			setTimeout(function () {
				window.location.href = window.location.href;
			}, that.requestTime);
		});
	},
	clearEditInerval: function () {
		window.clearInterval(this.intId);
	},
	closeAndQuit: function () {
		this.closeWindowEvent(function () {
			if (awsWebview.isMobileAWSApp) {
				awsWebview.closeCurrentWebview();
			} else {
				window.close();
			}
		});
	},
	closeWindowEvent: function (fn, type) {
		//如果有编辑权并退出，则释放编辑权;
		var params = {
			type: type ? type : 4
		};
		if (!this.hasEditor) {
			params.type = 5; //没有编辑权退出后让排队顺序减1
		}
		this.doAjax(params, fn);
	},
	showWaitMsg: function (num) {
		var tip = "";
		if (num > 0) {
			tip = 前边共有 + " <font color=red>" + num + "</font> " + 人在等待编辑权;
		} else {
			tip = 请等待对方释放编辑权;
		}
		var that = this;
		if ($("#s_edcmsg:visible").length > 0) {
			$("#s_edcmsg").html(tip);
		} else {
			$.confirm({
				title: 获取编辑权,
				content: "<div id='s_edcmsg'>" + tip + "</div>",
				model: true,
				closable: false,
				type: "alert",
				cls: " ",
				bOkText: 取消,
				onConfirm: function () {
					that.clearEditInerval();
					that.closeWindowEvent();
				}
			});
		}
	}
};

function 您访问的模板不存在或者未授权openUrlBySelf(param) {
	param.needTarget = true;
	// 如果是钉钉客户端，使用window.location.replace进行跳转，防止退回历史
	if (window.dd || window.dingtalk) {
		var head = window.location.href.substring(0, window.location.href.indexOf("/w") + 2);
		head += "?";
		var urlParam = []
		for (var key in param) {
			if (key == "mainFormData" || key == "needTarget") {
				continue;
			}
			urlParam.push(key + "=" + param[key]);
		}
		head += urlParam.join("&");
		window.location.replace(head);
		return;
	}
	openUrlByFrame("_self", param, false);
}

//post方式打开frame
function openUrlByFrame(iframeZoneId, param, isFrame) {
	if (isFrame == null) {
		isFrame = true;
	}
	var frame;
	var $obj;
	var formId = (iframeZoneId ? iframeZoneId : "openUrlByFrame_Form") + "_" + new Date().getTime();
	if (isFrame) {
		var pf = $("#" + iframeZoneId);
		try {
			if (parent.$("#" + iframeZoneId).length > 0 && parent.isSingleRecord == null) { //parent.isSingleRecord，非dw单记录场景
				pf = parent.$("#" + iframeZoneId);
			}
			//多级嵌套字段子表打开iframe判断错误出不来问题
			if (iframeZoneId != "dialog_c_m_page_frame" && parent.$("#" + iframeZoneId).length > 0
				&& (
					//jquery版dw判断
					(parent.dwType != null && parent.isSingleRecord == false)
					//vue版dw判断
					|| (parent.DWApi && parent.DWApi.view.model.layout.classname == "com.actionsoft.bpms.dw.exec.layout.LayoutA")
				)
			) { //parent.isSingleRecord，非dw单记录场景
				pf = parent.$("#" + iframeZoneId);
			}
		} catch (e) {
		}
		if (pf.length == 0) {
			$.simpleAlert("打不开此链接，原因：不存在此iframe，请联系管理员", "info", 2000);
			return false;
		}
		frame = pf[0].contentWindow;
	} else {
		frame = iframeZoneId;
	}
	//设置高度
	var height = $(window).height();
	var ua = navigator.userAgent.toLowerCase();
	if ($.browser.isIPhoneX && ua.indexOf("micromessenger") == -1) {
		height -= 34;
	}
	if (ua.indexOf("micromessenger") > -1 && ua.indexOf("wxwork") == -1) {
		height -= 38;
	}
	$("#grid_data_open_frame_mobile").height(height);
	var acurl = param.action ? param.action : "./w";
	var method = window.dd ? "get" : "post";  //钉钉下
	var iframeHtml = "<form action='" + acurl + "' method='" + method + "' target='_self' id= '" + formId + "'>";
	var html = "<form action='" + acurl + "' method='" + method + "' target='_self' id= '" + formId + "'>";
	var inputHtml = "";
	$.each(param, function (key) {
		if (key == "action" || key == "needTarget") {
			return true;
		}
		inputHtml += "<input  name='" + key + "' type='hidden'/>";
		html += "<input  name='" + key + "' type='hidden'/>";
	});
	html += "</form>";
	iframeHtml += "</form>";
	var setValuesAndSubmit = function (form) {
		var i = 0;
		var inputs = form.getElementsByTagName("input");
		$.each(param, function (key, val) {
			var val = param[key];
			if (key == "action" || key == "needTarget") {
				return true;
			}
			if (typeof val == "object") {
				val = JSON.stringify(param[key]);
			}
			inputs[i].value = val;
			i++;
		});
		form.submit();
	};
	if (param.needTarget) {
		$("#" + formId).remove();
		$("body").append(html);
		setValuesAndSubmit($("#" + formId).attr("target", iframeZoneId).get(0));
	} else {
		if (isFrame) {
			frame.document.write(html);
		} else {
			var nodep = document.createElement('div');
			nodep.innerHTML = html;
			frame.document.body.appendChild(nodep);
		}
		if (isIE()) {
			setValuesAndSubmit(frame.document.getElementById(formId));
		} else {
			setTimeout(function () {
				setValuesAndSubmit(frame.document.getElementById(formId));
			}, 1);
		}
	}
}

function executeDynamicRule(boItemName, val) {
	if (window.dynamicRule) {
		var boName = $("#boDefName").length > 0 ? $("#boDefName").val() : "";
		if (dynamicRule.inArray(dynamicRule.collectionFields, boName + "." + boItemName)) {
			dynamicRule.fieldOnChangeEvent(boName + "." + boItemName, val);
		}
		dynamicRule.fieldOnChangeCalcEvent(boName + "." + boItemName, val);
	}
}

function autoDistinguishFileSecurityLevel(fileName, boItemName) {
	var securityLevelSel = 0;
	if (fileName.indexOf(普通) > -1) {
		securityLevelSel = 0;
	} else if (fileName.indexOf(秘密) > -1) {
		securityLevelSel = 1;
	} else if (fileName.indexOf(机密) > -1) {
		securityLevelSel = 2;
	} else if (fileName.indexOf(绝密) > -1) {
		securityLevelSel = 3;
	}
	return securityLevelSel;
}

/**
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
function renderXcodeUI(id, configInfo, codeType, showType, positionType, copyType, width, height) {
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

function replaceWWOpenData(title) {
	if (window.isYijingWechat && title) {
		title = title.replace(/&lt;&lt;/g, "<<");
		title = title.replace(/&gt;&gt;/g, ">>");
		title = title.replace(/&#38;lt;&#38;lt;/g, "<<");
		title = title.replace(/&#62;&#62;/g, ">>");
		var userNameArr = [];
		var result = title.match(/<<([^>]*)>>/g);
		if (result) {
			for (var i = 0; i < result.length; i++) {
				userNameArr.push(result[i].substring(2, result[i].length - 2));
			}
		}
		for (var i = 0; i < userNameArr.length; i++) {
			var reg = "/<<" + userNameArr[i] + ">>/g";
			title = title.replace(eval(reg), "<ww-open-data type=\"userName\" style=\"display:inline-block;\" openid=\"" + userNameArr[i] + "\"></ww-open-data>")
		}
		var deptNameArr = [];
		var result = title.match(/\[\[([^\]]*)\]\]/g);
		if (result) {
			for (var i = 0; i < result.length; i++) {
				deptNameArr.push(result[i].substring(2, result[i].length - 2));
			}
		}
		for (var i = 0; i < deptNameArr.length; i++) {
			var reg = "/\\[\\[" + deptNameArr[i] + "\\]\\]/g";
			title = title.replace(eval(reg), "<ww-open-data type=\"departmentName\" style=\"display:inline-block;\" openid=\"" + deptNameArr[i] + "\"></ww-open-data>")
		}
		;
		console.log(title);
	}
	return title;
}

function bindAllWWOpenData() {
	if (window.isYijingWechat) {
		var querySelector = document.querySelectorAll('ww-open-data');
		try {
			if (self.frameElement && self.frameElement.tagName == "IFRAME") {
				top.window.WWOpenData.bindAll(querySelector);
			} else {
				window.WWOpenData.bindAll(querySelector);
			}
		} catch (e) {
			console.log("WWOpenData.bind不存在");
		}
	}
}
