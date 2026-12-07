/** 该js中存放与业务相关的方法*/
var DMNBiz = {
	getDmnVersionList: function (sid, appId, dmnDefId) {
		awsui.ajax.request({
			type: "POST",
			url: "./jd?sid=" + sid + "&cmd=CONSOLE_M_DMN_VERSION_MANAGER_DATA_JSON",
			data: "dmnDefId=" + dmnDefId + "&appId=" + appId,
			dataType: "json",
			alert: false,
			success: function (r) {
			    var modelIsManaged = false;
				var contentHtml = "<table style='width: 100%'>";
				$.each(r.data, function (index, item) {
					var dmnData = item;
					var versionTitle = DMNBiz.getVersionTitie(dmnData.versionStatus);
					if (dmnData.id == $("#dmnDefId").val()) {
						contentHtml += "<tr><td style='padding: 0px'><div class='dmn_version_item dmn_version_current_item'>";
					} else {
						contentHtml += "<tr><td style='padding: 0px'><div class='dmn_version_item'>";
					}
					contentHtml += "<div class='dmn_version_item_no'>V" + dmnData.versionNo + ".0</div><div class='dmn_version_item_title'>" + versionTitle + "</div>" +
						"<div class='dmn_version_item_opts'>";
					if(!dmnData.isManaged){
                        contentHtml += "<div onclick='DMNBiz.createNewVersion(\"" + dmnData.id + "\",\"" + appId + "\");return false;' title='创建新版本' class='dmn_version_item_add'><i class='awsui-iconfont' style=\"font-size: 13px;padding-right: 2px;\">&#58915;</i></div>";
                    }
					if (!dmnData.isManaged && dmnData.isShowPublic) {//发布版本不显示发布按钮
						contentHtml += "<div onclick='DMNBiz.publicDmnVersion(\"" + dmnData.id + "\",\"" + appId + "\");return false;' title='发布' class='dmn_version_item_pub'><i class='awsui-iconfont' style=\"font-size: 13px;padding-right: 2px;\">&#xe639;</i></div>";
					}
					if (!dmnData.isManaged && dmnData.isShowDelete) {//第一个版本不显示删除按钮
						contentHtml += "<div onclick='DMNBiz.deleteDmnVersion(\"" + dmnData.id + "\",\"" + appId + "\");return false;' title='删除' class='dmn_version_item_del'><i class='awsui-iconfont' style=\"font-size: 13px;padding-right: 2px;\">&#xe626;</i></div>";
					}
					contentHtml += "</div><div class='dmn_version_item_date'><div style='width: 134px;display: inline-block;'>" + dmnData.createTime + "</div><div class='dmn_version_item_info'>由" + dmnData.createUserName + "创建</div></div>";
					contentHtml += "<div class='dmn_version_item_id'>ID:<input  type='text' class='IDInput dmn_version_closed_id' onclick='$(this).select();' readonly='readonly' value='"+dmnData.id+"'></div>";
					contentHtml += "</div></td></tr>";
                    modelIsManaged = dmnData.isManaged;
				});
				contentHtml += "</table>"
				$("#dmnVersionListContent").html(contentHtml);
                DMNBiz.versionListHover(modelIsManaged);
			}
		});
	},
	createNewVersion: function (dmnDefId, appId, afterSaveCallback) {
	    if(DMNDesigner.getIsDesignerSave()){
            confirmCreateNewVersion(dmnDefId, appId, afterSaveCallback);
        }else {
            var options = {
                title : "提示",
                content: "决策设计器修改尚未保存，确定要创建新版本吗？",
                onConfirm: function(){
                    confirmCreateNewVersion(dmnDefId, appId, afterSaveCallback);
                },
                onClose : function(){}
            };
            $.confirm(options);
        }
		function confirmCreateNewVersion(dmnDefId, appId, afterSaveCallback) {
            awsui.ajax.request({
                type: "POST",
                url: "./jd?sid=" + $("#sid").val() + "&cmd=CONSOLE_M_DMN_DESIGNER_DEFINE_DATA_JSON",
                data: "dmnDefId=" + dmnDefId + "&appId=" + appId,
                dataType: "json",
                loadingText: "正在加载",
                alert: false,
                success: function (r) {
                    if (r.result == "error") {
                        $.simpleAlert(r.msg, r.result, 2000);
                    } else if (r.data != "") {
                        $.mask();
                        DMNDesigner.openDiagram(r.data.xml);
                        $("#dmnDefId").val(r.data.id);
                        setTimeout(function () {
                            DMNDesigner.saveDiagram(false, true, function () {
                                $.simpleAlert("close");
                                $.simpleAlert("新版本创建成功将在设计器中打开", "ok", 2000, {
                                    model: true, callback: function () {
                                        DMNBiz.refreshNavAndList();
                                        var name = "";
                                        var info = "";
                                        if (typeof (extendInfo) != "") {
                                            info = awsui.decode(extendInfo);
                                            name = info.name;
                                        }
                                        DMNBiz.modifyCurrentTabName();
                                        setTimeout(function () {
                                            var newsrc = "./w?sid=" + $("#sid").val() + "&cmd=CONSOLE_M_DMN_DESIGNER_HOME";
                                            newsrc += "&dmnDefId=" + r.data.id;
                                            newsrc += "&categoryName=" + encodeURI(info.categoryName);
                                            newsrc += "&appId=" + appId;
                                            newsrc += "&dmnName=" + encodeURI(info.name);
                                            newsrc += "&groupName=" + encodeURI(info.groupName);
                                            newsrc += "&showRunTestDlg=" + false;
                                            newsrc += "&dmnCreate=" + true;
                                            window.location.href = newsrc;
                                        }, 200);
                                    }
                                });
                            });
                        }, 2000);
                    }
                }
            });
        }
	},
	deleteDmnVersion: function (dmnDefId, appId) {
		var sid = $("#sid").val();
		var currentDefId = $("#dmnDefId").val();
		awsui.ajax.request({
			type: "POST",
			url: "./jd?sid=" + sid + "&cmd=CONSOLE_M_DMN_VERSION_MANAGER_REMOVE",
			data: "dmnDefId=" + dmnDefId + "&appId=" + appId + "&currentDmnDefId=" + currentDefId,
			dataType: "json",
			loadingText: "正在加载",
			alert: false,
			ok: function (r) {
				$.mask();
				if (r.result == "error") {
					$.simpleAlert(r.msg, r.result, 2000);
				} else {
					if (dmnDefId == currentDefId) {
						$.simpleAlert("删除成功页面将被关闭", "ok", 2000, {
							callback: function () {
								DMNBiz.refreshNavAndList();
                                try {
                                    if (parent.yijingPortal || top.window.yijingPortal) {
                                        top.window.leaveModelDesign();
                                    } else {
                                        parent.closeCurrentTab();
                                    }
                                } catch (e) {
                                }
							}
						});
					} else {
						$.simpleAlert("删除成功", "ok", 2000, {
							callback: function () {
								try {
									parent.closeModelTab(dmnDefId);
								} catch (e) {
								}
								DMNBiz.refreshNavAndList();
								if (typeof (r.data) != "undefined" && r.data != "") {
									if (currentDefId == r.data.id) {
										extendInfo = JSON.stringify(r.data);
										DMNBiz.modifyCurrentTabName();
										DMNDesigner.initVersionInfo();
									}
								}
								DMNBiz.getDmnVersionList(sid, appId, currentDefId);
								$.mask("close");
							}
						});
					}
				}
			},
			err: function (r) {
				$.simpleAlert(r.msg, r.result, 2000);
				$.mask("close");
			}
		});
	},
	publicDmnVersion: function (dmnDefId, appId) {
		var sid = $("#sid").val();
		var currentDefId = $("#dmnDefId").val();
		awsui.ajax.request({
			type: "POST",
			url: "./jd?sid=" + sid + "&cmd=CONSOLE_M_DMN_VERSION_MANAGER_PUBLISH",
			data: "dmnDefId=" + dmnDefId + "&appId=" + appId + "&currentDmnDefId=" + currentDefId,
			dataType: "json",
			loadingText: "正在加载",
			alert: false,
			ok: function (r) {
				$.mask();
				if (r.result == "error") {
					$.simpleAlert(r.msg, r.result, 2000);
				} else {
					var readOnly = false;
					$.simpleAlert("决策模型发布成功", "ok", 2000, {
						callback: function () {
							if (typeof (r.data) != "undefined" && r.data != "") {
								DMNBiz.refreshNavAndList();
								if (dmnDefId != currentDefId) {
									try {
										parent.closeModelTab(dmnDefId);
									} catch (e) {
									}
								}
								extendInfo = JSON.stringify(r.data);
								var extensionElements = dmnModeler._definitions.extensionElements;
								if (typeof extensionElements != 'undefined' && extensionElements.values.length > 0) {
									extensionElements.values[0].versionStatus = r.data.versionStatus + '';
								}
								var currentView = dmnModeler._activeView;
								if (currentView.type == "literalExpression") {
									$(".literal-expression-properties").find(".dms-input").each(function () {
										$(this).attr("disabled", "disabled");
									});
								}
								if (currentView.type == "decisionTable") {
									$(".tjs-table").find(".add-input").remove();
									$(".tjs-table").find(".add-output").remove();
								}
								if (currentView.type == "drd") {
									$(".dmn-drd-container").find(".djs-palette-entries").find("div[data-action='create.decision']").attr("title", "发布版本不能添加决策");
									$(".dmn-drd-container").find(".djs-palette-entries").find("div[data-action='create.input-data']").attr("title", "发布版本不能添加输入数据");
									$(".dmn-drd-container").find(".djs-palette-entries").find("div[data-action='create.knowledge-source']").attr("title", "发布版本不能添加知识源");
									$(".dmn-drd-container").find(".djs-palette-entries").find("div[data-action='create.business-knowledge-model']").attr("title", "发布版本不能添加知识模型");
								}
								DMNBiz.modifyCurrentTabName();
								DMNDesigner.initVersionInfo();
								if (r.data.versionStatus == 2) {
									setDesignerReadonly(true);
									$("#toolbar-version-history").popBox('destroy');
									readOnly = true;
								}else if(r.data.versionStatus == 0){
									DMNDesigner.updateBusinessRuleTaskWarningMsg(r.data.id, r.data.appId);
								}
							}
							if (!readOnly) {
								DMNBiz.getDmnVersionList(sid, appId, currentDefId);
							}
							$.mask("close");
						}
					});
					setTimeout(function () {
						if (readOnly) {
							$.mask();
							$("#window-mask").css("opacity", "0");
						}
					}, 2800);
				}
			},
			err: function (r) {
				$.mask("close");
			}
		});
	},
	refreshNavAndList: function () {
		try {
			parent.refreshNavAndList();
		} catch (e) {
		}
	},
	getVersionTitie: function (versionStatus) {
		var versionTitle = "设计版";
		if (typeof (versionStatus) != "undefined") {
			if (versionStatus == '1') {
				versionTitle = "设计版";
			} else if (versionStatus == '2') {
				versionTitle = "停用版";
			} else if (versionStatus == '0') {
				versionTitle = "发布版";
			}
		}
		return versionTitle;
	},
	getCurrentVersionMark: function (id) {
		var versionMark = "";
		if (typeof (id) != "undefined") {
			if (id == $("#dmnDefId").val()) {
				versionMark = ".";
			}
		}
		return versionMark;
	},
	saveDmnProperties: function () {
		var dmnDefName = $("#dmn_properties_page_frame").contents().find("#dmnName").val();
		if (dmnDefName == '') {
			$.simpleAlert("[规则名称]不允许为空", "info", 2000);
			return false;
		}
		if (checkSymbols(dmnDefName)) {
			$.simpleAlert("[规则名称]不允许包含|'\"。、，+*/%^=\\!&:;~`#<>$等字符", "info", 2000);
			return false;
		}
		var categoryName = $("#dmn_properties_page_frame").contents().find("#categoryName").val();
		var isCacheResult = $("#dmn_properties_page_frame").contents().find("#isCacheResult").prop("checked");
		var isRecordLog = $("#dmn_properties_page_frame").contents().find("#isRecordLog").prop("checked");
		var isManaged = $("#dmn_properties_page_frame").contents().find("#managed").prop("checked");
		var params = {};
		params.dmnDefName = dmnDefName;
		params.categoryName = categoryName;
		params.isCacheResult = isCacheResult;
		params.isRecordLog = isRecordLog;
		params.isManaged = isManaged;
		awsui.ajax.request({
			type: "POST",
			url: "./jd?sid=" + $("#sid").val() + "&cmd=CONSOLE_M_DMN_PROPERIES_SAVE",
			data: "dmnDefId=" + $("#dmnDefId").val() + "&appId=" + $("#appId").val() + "&params=" + JSON.stringify(params),
			dataType: "json",
			loadingText: "正在加载",
			alert: false,
			success: function (r) {
				if (r.result == "error") {
					$.simpleAlert(r.msg, r.result, 2000);
				} else {
					if (typeof (r.data.dmnDefName) != "") {
						$("#dmnDefName").val(r.data.dmnDefName);
						$("#toolbar-drd-title").text(r.data.dmnDefName);
						$(".dmn-definitions .dmn-definitions-name").text(r.data.dmnDefName);
						var currentDefinitions = dmnModeler.getDefinitions();
						currentDefinitions.name = r.data.dmnDefName;
						dmnModeler._setDefinitions(currentDefinitions);
						dmnModeler._updateViews();
						$("#designer_bottom_tab div").each(function (index, item) {
							if (item.id == $("#dmnDefId").val()) {
								item.innerText = r.data.dmnDefName;
							}
						});
					}
					if (typeof (r.data.extendInfo) != "") {
						extendInfo = JSON.stringify(r.data.extendInfo);
						DMNBiz.modifyCurrentTabName();
					}
					$("#globalPropertiesDlg").dialog("close");
					DMNBiz.refreshNavAndList();
				}
			}
		});
	},
	versionListHover: function (modelIsManaged) {
	    if(modelIsManaged){
            $(".dmn_version_item").hover(function () {
                $(this).find(".dmn_version_item_id").show();
            }, function () {
                $(this).find(".dmn_version_item_id").hide();
            });
        }else{
            $(".dmn_version_item").hover(function () {
                $(this).find(".dmn_version_item_opts").show();
                $(this).find(".dmn_version_item_info").addClass('open');
                $(this).find(".dmn_version_item_id").show();
            }, function () {
                $(this).find(".dmn_version_item_opts").hide();
                $(this).find(".dmn_version_item_info").removeClass('open');
                $(this).find(".dmn_version_item_id").hide();
            });
        }
	},
	getDmnMoreMenuList: function () {
		var contentHtml = "<table style='width: 100%;border-spacing: 0px;'>";
		contentHtml += "<tr><td style='padding: 0px'><div class='moreDiv'><div class='tableIconfont'><i class=\"awsui-iconfont\" style='font-size: 19px'>&#xe8b8;</i></div><div class='tableTitle' style='width: 200px;color: #3380E6;'>决策表模式</div><div style='width: 14px;display: inline-block;color: #3380E6;'><i class=\"awsui-iconfont\" style='font-size: 14px'>&#xe639;</i></div></div></td></tr>";
		/*contentHtml += "<tr><td style='padding: 0px'><div class='moreDiv'><div class='tableIconfont'><i class=\"awsui-iconfont\" style='font-size: 21px'>&#xe903;</i></div><div class='tableTitle'>交叉表模式(暂不可用)</div></div></td></tr>";*/
		contentHtml += "<tr><td style='padding: 0px'><div class='moreHitPolic'><div class='tableIconfont'><i class=\"awsui-iconfont\" style='font-size: 19px'>&#xe8d4;</i></div><div id='hitPolicyTitle' class='tableTitle' style='width: 100px'>命中策略</div><div style='display: inline-block;width: 100px;margin-left:15px;'><select id=\"tableHitPolicy\"></select></div></div></td></tr>";
		/*contentHtml += "<tr><td style='padding: 0px'><div class='moreDiv' onclick='DMNBiz.testLog();'><div class='tableIconfont'><i class=\"awsui-iconfont\" style='font-size: 19px'>&#xe902;</i></div><div class='tableTitle' style='cursor: pointer;'>查找...</div></div></td></tr>";*/
		contentHtml += "<tr><td style='padding: 0px'><div class='moreDiv' onclick='DMNBiz.openSearchReplaceDialog();'><div class='tableIconfont'><i class=\"awsui-iconfont\" style='font-size: 19px'>&#xe8bc;</i></div><div class='tableTitle' style='cursor: pointer;'>查找替换</div></div></td></tr>";
		contentHtml += "<tr><td style='padding: 0px'><div class='moreDiv' onclick='DMNBiz.exportDecisionTable();'><div class='tableIconfont'><i class=\"awsui-iconfont\" style='font-size: 19px'>&#xe6d4;</i></div><div class='tableTitle' style='cursor: pointer;'>导出Excel</div></div></td></tr>";
		contentHtml += "<tr><td style='padding: 0px'><div class='moreDiv'><div class='tableIconfont'><i class=\"awsui-iconfont\" style='font-size: 19px'>&#xe653;</i></div><div class='tableTitle' style='cursor: pointer;'><span id=\"upDecisionTableFile\" onclick=\"return false;\">导入Excel</span><input type=\"file\" style=\"display:none;\" id=\"upfile_upDmnFile\" accept=\".xlsx,\"></div></div></td></tr>";
		contentHtml += "<tr><td style='padding: 0px'><div class='moreIdDiv'>ID:<input id=\"decisionTableId\" type=\"text\" class=\"IDInput\" onclick=\"$(this).select();\" readonly=\"readonly\"></div></td></tr>";
		contentHtml += "</table>";
		$("#decisionTableMenuContent").html(contentHtml);
		DMNBiz.initUpDecisionTable();
		DMNBiz.initTableHitPolicy();
		if(typeof(dmnModeler._activeView) != 'undefined' && dmnModeler._activeView.type == 'decisionTable'){
			$("#decisionTableId").val(dmnModeler._activeView.id);
		}
	},
	initUpDecisionTable: function () {
		var activeView = dmnModeler.getActiveView();
		//上传文件
		var importfileValue = (new Date()).getTime();
		$("#upDecisionTableFile").upfile({
			sid: $("#sid").val(),
			appId: "_bpm.platform",
			groupValue: "importedDmnTable",
			fileValue: importfileValue,
			filesToFilter: [["Document (*.xlsx;)", "*.xlsx;"]],
			repositoryName: "tmp",
			numLimit: 1,
			complete: function (e, data) {
				$.mask();
				awsui.ajax.request({
					url: "./jd",
					method: "POST",
					loadingText: "正在加载",
					data: {
						cmd: 'CONSOLE_M_DMN_IMPORT_DECISION_TABLE',
						sid: $("#sid").val(),
						fileValue: importfileValue,
						fileName: e.responseJSON.files.name,
						dmnDefId: $("#dmnDefId").val(),
						dmnDefName: $("#dmnDefName").val(),
						decisionId: activeView.id,
						decisionTableId: activeView.element.decisionLogic.id,
					},
					ok: function (r) {
						if (r.result == "error") {
							$.simpleAlert(r.msg, r.result, 2000);
						} else {
							dmnModeler._moddle.fromXML(r.data.xml, 'dmn:Definitions', function (err, definitions, context) {
								var importDecisionLogic = definitions.drgElement[0].decisionLogic;
								if (typeof (definitions) != 'undefined') {
									var drgElementArray = dmnModeler.getDefinitions().drgElement;
									$.each(drgElementArray, function (index, item) {
										if (item.id == r.data.decisionId) {
											importDecisionLogic.$parent = dmnModeler.getDefinitions().drgElement[index].decisionLogic.$parent;
											dmnModeler.getDefinitions().drgElement[index].decisionLogic = importDecisionLogic;
										}
									});
									DMNDesigner.changeDesignerView(r.data.decisionId);
								}
							});
							isSave = false;
							$("div[data-id='toolbar-moremenu']").popbox("close");
							$.simpleAlert("导入成功", "ok", 2000);
						}
						$.mask("close");
					},
					err: function (r) {
						//alert("server exception!");
						$.mask("close");
					}
				});
			}
		});
	},
	initTableHitPolicy: function () {
		var opt = {
			width: 100,
			data: [
				{id: "UNIQUE", text: "唯一匹配", titleContext: "规则不可以有重叠，并且所有规则都是互斥的。只能匹配唯一一个规则"},
				{id: "FIRST", text: "第一匹配", titleContext: "规则可以重叠，将选择第一个匹配规则"},
				/*{id:"PRIORITY",text:"Priority",titleContext:"规则可能会重叠，将选择优先级最高的一个"},*/
				{id: "ANY", text: "任意匹配", titleContext: "规则可以重叠，所有的匹配规则都显示相同的输出，所以任何匹配规则都可以使用"},
				{id: "COLLECT", text: "收集匹配", titleContext: "收集所有匹配规则的值"},
				{id: "COLLECTSUM", text: "收集(总计)", aggregation: "SUM", titleContext: "收集所有匹配规则的值并累加为一个值"},
				{id: "COLLECTMIN", text: "收集(最小)", aggregation: "MIN", titleContext: "收集所有匹配规则的值并使用最小值"},
				{id: "COLLECTMAX", text: "收集(最大)", aggregation: "MAX", titleContext: "收集所有匹配规则的值并使用最大值"},
				{id: "COLLECTCOUNT", text: "收集(计数)", aggregation: "COUNT", titleContext: "收集所有匹配规则的值并计算它们的数量"},
				{id: "RULE ORDER", text: "顺序匹配", titleContext: "按规则顺序收集所有匹配规则的值"},
				/*{id:"OUTPUT ORDER",text:"Output order",titleContext:"以输出优先级降序收集所有匹配规则的值"},*/
			]
		};
		$("#tableHitPolicy").select2($.extend({}, opt, {minimumResultsForSearch: -1}));
		$("#tableHitPolicy").on("change", function (e) {
			var data = $(this).select2("data")[0];
			if (!data) {
				return;
			}
			if (typeof (data.aggregation) != 'undefined') {
				dmnModeler.getActiveView().element.decisionLogic.aggregation = data.aggregation;
				var hitPolicy = data.id.replace(data.aggregation, "");
				dmnModeler.getActiveView().element.decisionLogic.hitPolicy = hitPolicy;
				$("#hitPolicyTitle").attr("title", data.titleContext);
			} else {
				dmnModeler.getActiveView().element.decisionLogic.hitPolicy = data.id;
				dmnModeler.getActiveView().element.decisionLogic.aggregation = undefined;
				$("#hitPolicyTitle").attr("title", data.titleContext);
			}
		});
		//初始化select
		var selectId = dmnModeler.getActiveView().element.decisionLogic.hitPolicy;
		if (typeof (dmnModeler.getActiveView().element.decisionLogic.aggregation) != "undefined") {
			selectId += dmnModeler.getActiveView().element.decisionLogic.aggregation;
		}
		$("#tableHitPolicy").val([selectId]).trigger("change");
	},
	getDecisionTableHitPolicy: function () {
		var selectId = dmnModeler.getActiveView().element.decisionLogic.hitPolicy;
		if (typeof (dmnModeler.getActiveView().element.decisionLogic.aggregation) != "undefined") {
			selectId += dmnModeler.getActiveView().element.decisionLogic.aggregation;
		}
		return selectId;
	},
	setDecisionTableHitPolicy: function (data) {
		//这个地方到时候看参数怎么传
		if (typeof (data.aggregation) != 'undefined') {
			dmnModeler.getActiveView().element.decisionLogic.aggregation = data.aggregation;
			var hitPolicy = data.id.replace(data.aggregation, "");
			dmnModeler.getActiveView().element.decisionLogic.hitPolicy = hitPolicy;
			$("#hitPolicyTitle").attr("title", data.titleContext);
		} else {
			dmnModeler.getActiveView().element.decisionLogic.hitPolicy = data.id;
			dmnModeler.getActiveView().element.decisionLogic.aggregation = undefined;
			$("#hitPolicyTitle").attr("title", data.titleContext);
		}
	},
	exportDecisionTable: function () {
		var dmnXml = "";
		dmnModeler.saveXML({ format: true }, function(err, xml) {
			dmnXml = xml;
		});
		DMNDesigner.validateDiagram(dmnXml,exportTable);
	},
	openSearchReplaceDialog: function () {
		$("#dmn_search_replace").dialog({
			model: false,
			width: 400,
			height: 200
		});
		searchTr = 0;
		searchTd = 1;
		$("#decisionTableReplace").val("");
		$("#decisionTableSearch").val("");
		$("#decisionTableSearch").focus();
		$("div[data-id='toolbar-moremenu']").popbox("close");
	},
	modifyCurrentTabName: function () {
		var info = awsui.decode(extendInfo);
		var tabTitle = info.name + " ";
		if (typeof (info.versionNo) != "undefined" && info.versionNo != "") {
			tabTitle += "v" + info.versionNo + ".0";
		}
		var versionStatus = info.versionStatus;
		if (typeof (versionStatus) != "undefined") {
			if (versionStatus == '1') {
				versionStatus = "设计";
			} else if (versionStatus == '2') {
				versionStatus = "停用";
			} else if (versionStatus == '0') {
				versionStatus = "发布";
			} else {
				versionStatus = "设计";
			}
		}
		tabTitle += "(" + versionStatus + ")";
		//设置当前标题
		try {
			parent.setCurrentTabName(tabTitle);
		} catch (e) {
		}
	},
	testLog: function () {
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			data: {
				cmd: 'CONSOLE_M_DMN_LOG_ALL_LOGJSON',
				sid: $("#sid").val(),
				dmnDefId: $("#dmnDefId").val(),
				decisionId: "guestCount",
				decisionName: "guestCount",
				start: "0",
				size: "30",
				dateFlag: "4",
				opType: "0",
			},
			ok: function (r) {
				if (r.result == "error") {
					$.simpleAlert(r.msg, r.result, 2000);
				} else {
					console.log(r.data);
				}
			},
			err: function (r) {
				//alert("server exception!");
			}
		});
		/*awsui.ajax.request({
			url: "./jd",
			method: "POST",
			data: {
				cmd: 'CONSOLE_M_DMN_LOG_DECISION_LIST',
				sid: $("#sid").val(),
				dmnDefId: $("#dmnDefId").val(),
			},
			ok: function (r) {
				if (r.result == "error") {
					$.simpleAlert(r.msg, r.result, 2000);
				} else {
					console.log(r.data);
				}
			},
			err: function (r) {
				//alert("server exception!");
			}
		});*/
	}
};

function exportTable() {
	$.mask();
	var activeView = dmnModeler.getActiveView();
	var dmnXml = "";
	dmnModeler.saveXML({format: true}, function (err, xml) {
		dmnXml = xml;
	});
	awsui.ajax.request({
		url: "./jd",
		method: "POST",
		data: {
			cmd: 'CONSOLE_M_DMN_EXPORT_DECISION_TABLE',
			sid: $("#sid").val(),
			dmnDefId: $("#dmnDefId").val(),
			decisionTableId: activeView.id,
			decisionTableName: encodeURI(activeView.name),
			xml: dmnXml
		},
		ok: function (r) {
			if (r.result == "error") {
				$.simpleAlert(r.msg, r.result, 2000);
			} else {
				var iframe = $("#downloadDecisionTable");
				iframe.attr("src", r.data);
				$.simpleAlert("下载成功", "ok", 2000);
			}
			$.mask("close");
		},
		err: function (r) {
			$.mask("close");
		}
	});
}