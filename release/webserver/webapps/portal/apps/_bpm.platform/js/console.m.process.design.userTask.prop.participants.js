var routeParamConfig = {
	user: {
		DynamicUsers: {
			show: ["dynamicUsers"],
			init: function () {
				if (!$("#dynamicUsers-console-item").data("once")) {
					var defaultCheckeds = [];
					if ($("#addressOpt").prop("checked")) {
						defaultCheckeds.push({id: "addressOpt"});
					}
					$("#dynamicUsers-console-item").consolePropertiesList({
						defaultCheckeds: defaultCheckeds,
						callback: function (item) {
						}
					});
					$("#dynamicUsersSetMenuDiv .console-menu-btn").click(function () {
						var addressSetting;
						if ($("#participantsAddrSetting").val() != "" && $("#participantsAddrSetting").val() != "{}") {
							addressSetting = awsui.decode(BASE64.decoder($("#participantsAddrSetting").val()));
						} else if ($("#addressSetting").val() != "" && $("#addressSetting").val() != "{}") {
							addressSetting = awsui.decode(BASE64.decoder($("#addressSetting").val()));
						}
						initOptAddressData(addressSetting, 1);
						var h = $(window).height() - 40;
						var buttons = [];
						if (!isReadOnlyAppAuth) {
							buttons.push({
								text: '确定', cls: "blue", handler: function () {
                                    var addrOptVal = $('input:radio[name="addrOptRadio"]:checked').val();
                                    if((addrOptVal == '1') && !validateAddmoveUserAddressClassify()){
                                        $.simpleAlert("[分类方式]" + "至少选择一项", "info");
                                        return false;
                                    }
									$("#addressOptTr").dialog("close");
									$("#addrDataSourceClass").val(""); //清空数据源切换隐藏值
									saveParticipantsAddrSetting();
									parent.enableAll();
								}
							});
						}
						buttons.push({
							text: '取消', handler: function () {
								$("#addressOptTr").dialog("close");
								$("#addrDataSourceClass").val("");
								parent.enableAll();
							}
						});
						$("#addressOptTr").dialog({
							height: h > 567 ? 567 : h,
							title: "地址簿选项",
							buttons: buttons,
							onClose: function () {
								$("#addrDataSourceClass").val("");
							}
						});
						parent.disableAll();
					});
					setTimeout(function () {
						if ($("#addressOpt").prop("checked")) {
							$('#dynamicUsersSetMenuDiv').show();
						} else {
							$('#dynamicUsersSetMenuDiv').hide();
						}
					}, 1);
					$("#dynamicUsers-console-item").data("once", true);
				}
			}
		},
		FixUsers: {
			show: ["uids"],
			init: function (data) {
				addressAtFx.init({
					addressSet: {
						inDialog: true,
						filter: {
							isAdvMode: true,
							addressSetting: {
								choiceType: "multiple"
							},
							sourceField: "UID,UID"
						},
						isLiveSearch: false
					},
					target: $("#uids-user_div"),
					inputId: "uids-user",
					sid: $("#sid").val(),
					data: routeExt.uids != null ? {value: routeExt.uids} : null
				});
			},
			validateCall: function () {
				if ($("#uids-user").val() == "") {
					$.simpleAlert("[" + 固定参与者 + "]" + 不允许为空, "info", 2000);
					return true;
				}
			}
		},
		PreTaskTarget: {
			show: ["option|" + 上个任务的, "isUp", "isSupportMap-publicmenu"],
			init: function () {
				if (!$("#option-user").hasClass("select2-hidden-accessible")) {
					setTimeout(function () {
						//放到队列后执行
						$("#option-user").trigger("change");
					}, 1);
					$("#option-user").select2({
						minimumResultsForSearch: -1
					});
				}
			}
		},
		DynamicTaskTarget: {
			show: ["taskId-publicmenu", "option|" + 该任务的, "isUp", "isSupportMap-publicmenu"],
			init: function () {
				if (!$("#option-user").hasClass("select2-hidden-accessible")) {
					setTimeout(function () {
						$("#option-user").trigger("change");
					}, 1);
					$("#option-user").select2({
						minimumResultsForSearch: -1
					});
				}
			},
			validateCall: function () {
				if (window["taskId-public_Codemirror"].getValue() == "") {
					$.simpleAlert("[" + 任务 + "ID]" + 不允许为空, "info", 2000);
					return true;
				}
			}
		},
		DynamicActivityTarget: {
			show: ["activityId"],
			init: function () {
				if (!$("#activityId-user").hasClass("select2-hidden-accessible")) {
					if (routeExt["activityId"] != null) {
						$("#activityId-user").val(routeExt["activityId"]);
					}
					$("#activityId-user").select2({
						matcher: select2MatchCustom,
						selectListHeight: 150
					});
				}
			},
			validateCall: function () {
				if ($("#activityId-user").val() == "0") {
					$.simpleAlert("[" + 节点 + "ID]" + 不允许为空, "info", 2000);
					return true;
				}
			}
		},
		ProcessCreater: {
			show: ["option2|" + 该流程的 + "|option", "isUp", "isSupportMap-publicmenu"],
			init: function () {
				if (!$("#option2-user").hasClass("select2-hidden-accessible")) {
					setTimeout(function () {
						//放到队列后执行
						$("#option2-user").trigger("change");
					}, 1);
					$("#option2-user").select2({
						minimumResultsForSearch: -1
					});
				}
			}
		}
	},
	role: {
		FixRoles: {
			show: ["filterRangeIds", "roleIds", "isSupportMap-publicmenu"],
			init: function () {
				matchingRange.init({
					key: "filterRangeIds",
					target: $("#filterRangeIds-rolemenu .selectRange"),
					type: "role"
				});
				nodeHelper.refreshNode({
					divDom: $("#roleSelcontainer"),
					valueDom: $("#roleIds-role"),
					showDom: $("#roleIdsName"),
					type: routeExt["roleIds_type"],
					isMultipe: true,
					hideAt: true,
					separator: ","
				})
			},
			returnJson: function (p) {
				p["filterRangeIds"] = matchingRange.getVal($("#filterRangeIds-rolemenu .selectRange"));
				var val = nodeHelper.getVal($("#roleIds-role"));
				p["roleIds"] = val.value.split(",");
				p["roleIds_type"] = val.type;
				p["roleIdsName"] = $("#roleIdsName").val().split(",");
				p["isSupportMap"] = $("#isSupportMap-public").prop("checked");
				return p;
			},
			validateCall: function () {
				var isFail = false;
				if (nodeHelper.getVal($("#roleIds-role")) === false) {
					$.simpleAlert("[" + 角色岗位 + "]" + 不允许为空, "info", 2000);
					isFail = true;
				}
				if (isFail) {
					return isFail;
				}
				isFail = matchingRange.validateValue($("#filterRangeIds-rolemenu .selectRange"));
				return isFail;
			}
		},
		FromAtRoles: {
			//java中put机制
			show: ['fromatroletb', 'filterRangeIdsAt-publicmenu', "isSupportMap-publicmenu"],
			init: function (value) {
				var defvalue = getValueByName('fromAtRole');
				if (defvalue != "") {
					$('#fromAtRole').val(defvalue);
				}
				if (window["fromAtRole_Codemirror"]) {
					window["fromAtRole_Codemirror"].setValue($('#fromAtRole').val());
				}
				matchingRange.init({
					key: "filterRangeIdsAt",
					target: $("#filterRangeIdsAt-publicmenu .selectRange"),
					type: "role",
					uiType: "at"
				});
			},
			validateCall: function () {
				if ($('#fromAtRole').val() == null || $('#fromAtRole').val() == '') {
					$.simpleAlert('[' + 公式 + ']' + 不允许为空, 'info', 2000);
					return true;
				}
				return matchingRange.validateValue($("#filterRangeIdsAt-publicmenu .selectRange"));
			},
			returnJson: function (p) {
				p['fromAtRole'] = $('#fromAtRole').val();
				p["filterRangeIdsAt"] = matchingRange.getVal($("#filterRangeIdsAt-publicmenu .selectRange"));
				p["isSupportMap"] = $("#isSupportMap-public").prop("checked");
				return p;
			}
		},
		FromFormRoles: {
			//java中put机制
			show: ['formformroletb', 'filterRangeIdsForm-publicmenu', "isSupportMap-publicmenu"],
			init: function (value) {
				var defvalue = getValueByName('formFormSetRole');
				if (defvalue != "") {
					$('#formFormSetRole').val(defvalue).trigger('change.select2');
				}
				matchingRange.init({
					key: "filterRangeIdsForm",
					target: $("#filterRangeIdsForm-publicmenu .selectRange"),
					type: "role",
					uiType: "form"
				});
			},
			validateCall: function () {
				if ($('#formFormSetRole').val() == null || $('#formFormSetRole').val() == '') {
					$.simpleAlert('[' + 字段名称 + ']' + 不允许为空, 'info', 2000);
					return true;
				}
				return matchingRange.validateValue($("#filterRangeIdsForm-publicmenu .selectRange"));
			},
			returnJson: function (p) {
				p['formFormSetRole'] = $('#formFormSetRole').val();
				p["filterRangeIdsForm"] = matchingRange.getVal($("#filterRangeIdsForm-publicmenu .selectRange"));
				p["isSupportMap"] = $("#isSupportMap-public").prop("checked");
			}
		},
		FromVarRoles: {
			//java中put机制
			show: ['formprocessvarsroletb', 'filterRangeIdsVars-publicmenu', "isSupportMap-publicmenu"],
			init: function (value) {
				var defvalue = getValueByName('formProcessVarsRole');
				debugger;
				if (defvalue != "") {
					$('#formProcessVarsRole').val(defvalue).trigger('change.select2');
				}
				// $('#formProcessVarsRole').val(getValueByName('formProcessVarsRole')).trigger('change.select2');
				matchingRange.init({
					key: "filterRangeIdsVars",
					target: $("#filterRangeIdsVars-publicmenu .selectRange"),
					type: "role",
					uiType: "var"
				});
			},
			validateCall: function () {
				if ($('#formProcessVarsRole').val() == null || $('#formProcessVarsRole').val() == '') {
					$.simpleAlert('[' + 流程变量 + ']' + 不允许为空, 'info', 2000);
					return true;
				}
				return matchingRange.validateValue($("#filterRangeIdsVars-publicmenu .selectRange"));
			},
			returnJson: function (p) {
				p['formProcessVarsRole'] = $('#formProcessVarsRole').val();
				p["filterRangeIdsVars"] = matchingRange.getVal($("#filterRangeIdsVars-publicmenu .selectRange"));
				p["isSupportMap"] = $("#isSupportMap-public").prop("checked");
			}
		},
		DynamicRoles: {
			show: ["filterRangeType", "filterRangeIdsAt", "roleIdsAt", "isSupportMap-publicmenu"],
			init: function () {
				if (!$("#filterRangeType-role").hasClass("select2-hidden-accessible")) {
					var rangeOption = {
						filter: {
							addressType: "dept",//地址簿类型
							isAdvMode: true,//是否启用高级模式
							sourceField: "DEPTID,DEPTNAME",
							addressSetting: {
								choiceType: "single",
								range: "department",
								leafType: "dept"
							}
						},
						isLiveSearch: false,
						allowAnyValue: true
					};
					var filterRangeType = routeExt["filterRangeType"];
					addressAtFx.init({
						addressSet: rangeOption,
						sid: $("#sid").val(),
						target: $("#filterRangeIdsAt_selectRangeIds_div"),
						inputId: "filterRangeIdsAt-role",
						data: filterRangeType == "all" ? null : {value: routeExt["filterRangeIds"]}
					});
					$("#roleIdsAt-role-name").val(routeExt["roleIdsName"]);
					$("#roleIdsAt-role").val(routeExt["roleIds"]);
					nodeHelper.refreshNode({
						divDom: $("#roleSelcontainer2"),
						valueDom: $("#roleIdsAt-role"),
						showDom: $("#roleIdsAt-role-name"),
						type: routeExt["roleIds_type"],
						isMultipe: false,
						hideAt: true,
						separator: ","
					});
					$("#filterRangeType-role").select2({
						minimumResultsForSearch: -1
					});
					setTimeout(function () {
						if (routeExt["filterRangeType"] != null) {
							$("#filterRangeType-role").val(routeExt["filterRangeType"]).trigger("change");
						}
					}, 1);
				}
				changefilterRangeType();
			},
			returnJson: function (p) {
				p["filterRangeType"] = $("#filterRangeType-role").val();
				if (p["filterRangeType"] != "all") {
					p["filterRangeIds"] = $("#filterRangeIdsAt-role").val();
				}
				var val = nodeHelper.getVal($("#roleIdsAt-role"));
				p["roleIds"] = val.value;
				p["roleIds_type"] = val.type;
				p["isSupportMap"] = $("#isSupportMap-public").prop("checked");
				return p;
			},
			validateCall: function () {
				if ($("#filterRangeIdsAt-role:visible").val() == "") {
					$.simpleAlert("[" + 匹配范围 + "ID]" + 不允许为空, "info", 2000);
					return true;
				}
				if (nodeHelper.getVal($("#roleIdsAt-role")) === false) {
					$.simpleAlert("[" + 角色岗位 + "]" + 不允许为空, "info", 2000);
					return true;
				}
			}
		},
		PreTaskTarget: {
			show: ["roleId1", "roleId2", "roadType", "isSupportMap-publicmenu"],
			init: function () {
				if ($("#roleSelcontainerFirst").data("config") == null) {
					$("#roleId1-role").val(routeExt["roleId1"]);
					$("#roleId1Name").val(routeExt["roleId1Name"]);
					nodeHelper.refreshNode({
						divDom: $("#roleSelcontainerFirst"),
						valueDom: $("#roleId1-role"),
						showDom: $("#roleId1Name"),
						type: "sel",
						isMultipe: false,
						hideAt: true,
						separator: ","
					});
					$("#roleId2-role").val(routeExt["roleId2"]);
					$("#roleId2Name").val(routeExt["roleId2Name"]);
					nodeHelper.refreshNode({
						divDom: $("#roleSelcontainerCandidate"),
						valueDom: $("#roleId2-role"),
						showDom: $("#roleId2Name"),
						type: "sel",
						isMultipe: false,
						hideAt: true,
						separator: ","
					});
					$("#roadType-role").select2({
						minimumResultsForSearch: -1
					});
					setTimeout(function () {
						if (routeExt["roadType"] != null) {
							$("#roadType-role").val(routeExt["roadType"]).trigger("change");
						}
					}, 1);
				}
			},
			validateCall: function () {
				if (nodeHelper.getVal($("#roleId1-role")) === false) {
					$.simpleAlert("[" + 优先角色 + "]" + 不允许为空, "info", 2000);
					return true;
				}
			}
		},
		DynamicTaskTarget: {
			show: ["taskId-publicmenu", "roleId1", "roleId2", "roadType", "isSupportMap-publicmenu"],
			init: function () {
				routeParamConfig.role.PreTaskTarget.init();
			},
			validateCall: function () {
				if ($("#taskId-public").val() == "") {
					$.simpleAlert("[" + 任务 + "ID]" + 不允许为空, "info", 2000);
					return true;
				}
				if (nodeHelper.getVal($("#roleId1-role")) === false) {
					$.simpleAlert("[" + 优先角色 + "]" + 不允许为空, "info", 2000);
					return true;
				}
			}
		},
		ProcessCreater: {
			show: ["roleId1", "roleId2", "roadType", "isSupportMap-publicmenu"],
			init: function () {
				routeParamConfig.role.PreTaskTarget.init();
			},
			validateCall: function () {
				if (nodeHelper.getVal($("#roleId1-role")) === false) {
					$.simpleAlert("[" + 优先角色 + "]" + 不允许为空, "info", 2000);
					return true;
				}
			}
		}
	},
	department: {
		FixDepartments: {
			menuId: "departmentIds-departmentmenu",
			key: "departmentIds",
			show: ["departmentIds", "isSupportMap-publicmenu"],
			init: function () {
				matchingRange.init({
					key: this.key,
					target: $("#" + this.menuId + " .selectRange"),
					type: "department",
					uiType: this.uiType
				});
			},
			returnJson: function (p) {
				p[this.key] = matchingRange.getVal($("#" + this.menuId + " .selectRange"));
				p["isSupportMap"] = $("#isSupportMap-public").prop("checked");
				return p;
			},
			validateCall: function () {
				return matchingRange.validateValue($("#" + this.menuId + " .selectRange"));
			}
		},
		FromAtDepartments: {
			menuId: "departmentIdsAt-publicmenu",
			key: "departmentIdsAt",
			uiType: "at",
			show: ["isSupportMap-publicmenu", "departmentIdsAt-publicmenu"],
			init: function () {
				matchingRange.init({
					key: this.key,
					target: $("#" + this.menuId + " .selectRange"),
					type: "department",
					uiType: this.uiType
				});
			},
			returnJson: function (p) {
				p[this.key] = matchingRange.getVal($("#" + this.menuId + " .selectRange"));
				p["isSupportMap"] = $("#isSupportMap-public").prop("checked");
				return p;
			},
			validateCall: function () {
				return matchingRange.validateValue($("#" + this.menuId + " .selectRange"));
			}
		},
		FromFormDepartments: {
			menuId: "departmentIdsForm-publicmenu",
			key: "departmentIdsForm",
			uiType: "form",
			show: ["isSupportMap-publicmenu", "departmentIdsForm-publicmenu"],
			init: function () {
				matchingRange.init({
					key: this.key,
					target: $("#" + this.menuId + " .selectRange"),
					type: "department",
					uiType: this.uiType
				});
			},
			returnJson: function (p) {
				p[this.key] = matchingRange.getVal($("#" + this.menuId + " .selectRange"));
				p["isSupportMap"] = $("#isSupportMap-public").prop("checked");
				return p;
			},
			validateCall: function () {
				return matchingRange.validateValue($("#" + this.menuId + " .selectRange"));
			}
		},
		FromVarDepartments: {
			menuId: "departmentIdsVar-publicmenu",
			key: "departmentIdsVar",
			uiType: "var",
			show: ["isSupportMap-publicmenu", "departmentIdsVar-publicmenu"],
			init: function () {
				matchingRange.init({
					key: this.key,
					target: $("#" + this.menuId + " .selectRange"),
					type: "department",
					uiType: this.uiType
				});
			},
			returnJson: function (p) {
				p[this.key] = matchingRange.getVal($("#" + this.menuId + " .selectRange"));
				p["isSupportMap"] = $("#isSupportMap-public").prop("checked");
				return p;
			},
			validateCall: function () {
				return matchingRange.validateValue($("#" + this.menuId + " .selectRange"));
			}
		},
		DynamicDepartments: {
			show: ["departmentType", "departmentIdsAt", "isSupportMap-publicmenu"],
			init: function () {
				if (!$("#departmentType-department").hasClass("select2-hidden-accessible")) {
					var rangeOption = {
						filter: {
							addressType: "dept",//地址簿类型
							isAdvMode: true,//是否启用高级模式
							sourceField: "DEPTID,DEPTNAME",
							addressSetting: {
								choiceType: "single",
								range: "department",
								leafType: "dept"
							}
						},
						isLiveSearch: false,
						allowAnyValue: true
					};
					addressAtFx.init({
						addressSet: rangeOption,
						sid: $("#sid").val(),
						target: $("#departmentIdsAt-departmentDiv"),
						inputId: "departmentIdsAt-department",
						data: routeExt["departmentIds"] == null ? null : {value: routeExt["departmentIds"]}
					});
					$("#departmentType-department").select2({
						minimumResultsForSearch: -1
					});
					setTimeout(function () {
						if (routeExt["departmentType"] != null) {
							$("#departmentType-department").val(routeExt["departmentType"]).trigger("change");
						}
					}, 1);
				}
			},
			validateCall: function () {
				if ($("#departmentIdsAt-department").val() == "") {
					$.simpleAlert("[" + 部门 + "ID]" + 不允许为空, "info", 2000);
					return true;
				}
			}
		},
		PreTaskTarget: {
			show: ["isSupportSub", "isSupportMap-publicmenu"]
		},
		DynamicTaskTarget: {
			show: ["taskId-publicmenu", "isSupportSub", "isSupportMap-publicmenu"],
			validateCall: function () {
				if ($("#taskId-public").val() == "") {
					$.simpleAlert("[" + 任务 + "ID]" + 不允许为空, "info", 2000);
					return true;
				}
			}
		},
		ProcessCreater: {
			show: ["isSupportSub", "isSupportMap-publicmenu"]
		}
	},
	company: {
		FixCompanies: {
			show: ["companyIds", "isSupportMap-publicmenu"],
			init: function () {
				matchingRange.init({
					key: "companyIds",
					target: $("#companyIds-companymenu .selectRange"),
					type: "company"
				});
			},
			returnJson: function (p) {
				p["companyIds"] = matchingRange.getVal($("#companyIds-companymenu .selectRange"));
				p["isSupportMap"] = $("#isSupportMap-public").prop("checked");
				return p;
			},
			validateCall: function () {
				return matchingRange.validateValue($("#companyIds-companymenu .selectRange"));
			}
		},
		FromAtCompanies: {
			menuId: "companyIdsAt-publicmenu",
			key: "companyIdsAt",
			uiType: "at",
			show: ["isSupportMap-publicmenu", "companyIdsAt-publicmenu"],
			init: function () {
				matchingRange.init({
					key: this.key,
					target: $("#" + this.menuId + " .selectRange"),
					type: "company",
					uiType: this.uiType
				});
			},
			returnJson: function (p) {
				p[this.key] = matchingRange.getVal($("#" + this.menuId + " .selectRange"));
				p["isSupportMap"] = $("#isSupportMap-public").prop("checked");
				return p;
			},
			validateCall: function () {
				return matchingRange.validateValue($("#" + this.menuId + " .selectRange"));
			}
		},
		FromFormCompanies: {
			menuId: "companyIdsForm-publicmenu",
			key: "companyIdsForm",
			uiType: "form",
			show: ["isSupportMap-publicmenu", "companyIdsForm-publicmenu"],
			init: function () {
				matchingRange.init({
					key: this.key,
					target: $("#" + this.menuId + " .selectRange"),
					type: "company",
					uiType: this.uiType
				});
			},
			returnJson: function (p) {
				p[this.key] = matchingRange.getVal($("#" + this.menuId + " .selectRange"));
				p["isSupportMap"] = $("#isSupportMap-public").prop("checked");
				return p;
			},
			validateCall: function () {
				return matchingRange.validateValue($("#" + this.menuId + " .selectRange"));
			}
		},
		FromVarCompanies: {
			menuId: "companyIdsVar-publicmenu",
			key: "companyIdsVar",
			uiType: "var",
			show: ["isSupportMap-publicmenu", "companyIdsVar-publicmenu"],
			init: function () {
				matchingRange.init({
					key: this.key,
					target: $("#" + this.menuId + " .selectRange"),
					type: "company",
					uiType: this.uiType
				});
			},
			returnJson: function (p) {
				p[this.key] = matchingRange.getVal($("#" + this.menuId + " .selectRange"));
				p["isSupportMap"] = $("#isSupportMap-public").prop("checked");
				return p;
			},
			validateCall: function () {
				return matchingRange.validateValue($("#" + this.menuId + " .selectRange"));
			}
		},
		DynamicCompanies: {
			show: ["companyType", "companyIdsAt", "isSupportMap-publicmenu"],
			init: function () {
				if (!$("#companyType-company").hasClass("select2-hidden-accessible")) {
					$("#companyType-company").select2({
						minimumResultsForSearch: -1
					});
					setTimeout(function () {
						if (routeExt["companyType"] != null) {
							$("#companyType-company").val(routeExt["companyType"]).trigger("change");
						}
					}, 1);
				}
			},
			validateCall: function () {
				if ($("#companyIdsAt-company").val() == "") {
					$.simpleAlert("[" + 单位 + "ID]" + 不允许为空, "info", 2000);
					return true;
				}
			}
		}
	},
	team: {
		FixTeams: {
			show: ["teamIds"],
			init: function () {
				if (!$("#teamNames-team").hasClass("select2-hidden-accessible")) {
					var teamIds = getValueByName("teamIds");
					var opt = {
						multiple: true,
						separator: ",",
						data: teamId,
						placeholder: 可以选择多个
					};
					$("#teamNames-team").select2(opt);
					setSelect2Val($("#teamNames-team"), teamIds, true);
				}
			},
			returnJson: function (p) {
				p["teamIds"] = $("#teamNames-team").val() != null ? $("#teamNames-team").val() : [];
				return p;
			},
			validateCall: function () {
				if ($("#teamNames-team").val() == null || $("#teamNames-team").val() == "") {
					$.simpleAlert("[" + 群组 + "]" + 不允许为空, "info", 2000);
					return true;
				}
			}
		},
		DynamicTeams: {
			show: ["teamIdsAt"],
			validateCall: function () {
				if ($("#teamIdsAt-team").val() == "") {
					$.simpleAlert("[" + 群组 + "ID]" + 不允许为空, "info", 2000);
					return true;
				}
			}
		}
	},
	manager: {
		PreTaskTarget: {
			show: ["roadType", "layer", "abort", "isSupportMap-publicmenu"],
			init: function () {
				if (!$("#roadType-manager").hasClass("select2-hidden-accessible")) {
					if (routeExt.roadType != null) {
						setTimeout(function () {
							$("#roadType-manager").val(routeExt.roadType).trigger("change");
						}, 1);
					}
					$("#roadType-manager").select2({
						minimumResultsForSearch: -1
					});
					if (routeExt.layer != null) {
						setTimeout(function () {
							$("#layer-manager").val(routeExt.layer).trigger("change");
						}, 1);
					}
					$("#layer-manager").select2({
						minimumResultsForSearch: -1
					});
					if (routeExt.abort != null) {
						setTimeout(function () {
							$("#abort-manager").val(routeExt.abort).trigger("change");
						}, 1);
					}
					$("#abort-manager").select2({
						minimumResultsForSearch: -1
					});
				}
			}
		},
		DynamicTaskTarget: {
			show: ["taskId-publicmenu", "roadType", "layer", "abort", "isSupportMap-publicmenu"],
			init: function () {
				routeParamConfig.manager.PreTaskTarget.init();
			},
			validateCall: function () {
				if ($("#taskId-public").val() == "") {
					$.simpleAlert("[" + 任务 + "ID]" + 不允许为空, "info", 2000);
					return true;
				}
			}
		},
		ProcessCreater: {
			show: ["roadType", "layer", "abort", "isSupportMap-publicmenu"],
			init: function () {
				routeParamConfig.manager.PreTaskTarget.init();
			}
		}
	},
	service: {
		PerformerFromSOAP: {
			show: ["serviceId", "serviceParams"],
			init: function () {
				if (!$("#serviceId-service").hasClass("select2-hidden-accessible")) {
					$("#serviceId-service").select2({
						matcher: select2MatchCustom
					}).val(routeExt.serviceId).trigger("change");
				}
			},
			validateCall: function () {
				if ($("#serviceParams-service").val() == "") {
					$.simpleAlert("[" + 参数 + "]" + 不允许为空, "info", 2000);
					return true;
				}
			}
		},
		PerformerFromREST: {
			show: ["serviceIdAt", "serviceParams"],
			init: function () {
				if (!$("#serviceIdAt-service").hasClass("select2-hidden-accessible")) {
					$("#serviceIdAt-service").select2({
						matcher: select2MatchCustom
					}).val(routeExt.serviceId).trigger("change");
				}
			},
			returnJson: function (p) {
				p["serviceId"] = $("#serviceIdAt-service").val();
				p["serviceParams"] = $("#serviceParams-service").val();
				return p;
			},
			validateCall: function () {
				if ($("#serviceParams-service").val() == "") {
					$.simpleAlert("[" + 参数 + "]" + 不允许为空, "info", 2000);
					return true;
				}
			}
		}
	},
	other: {
		DynamicRoute: {
			show: ["clazzName"],
			validateCall: function () {
				if ($("#clazzName-other").val() == "") {
					$.simpleAlert("[" + 类名称 + "]" + 不允许为空, "info", 2000);
					return true;
				}
			}
		}
	}
}

function changeSchemeGroup(obj, isClick) {
	if(window.isDingDingDaRuntime) {
		$("#clazzName-other").off("focus").on("focus", function () {
			openUpgradeService("Java事件");
			$(this).blur();
		});
	}
	if ($(obj).hasClass("sel")) {
		return;
	}
	var routeP = routeParamConfig.routeTypeSelect[$(obj).attr("name")];
	$("#routeGroups button").removeClass("sel");
	if ($("#routeTypetemp").hasClass("select2-hidden-accessible")) {
		$("#routeTypetemp").empty();
	}


	if(window.isDingDingDaRuntime) {
		for (var i = 0; i < routeP.length; i++) {
			if (routeP[i].id == "com.actionsoft.bpms.commons.performer.impl.role.ClaimRole") {
				routeP[i].disabled = true;
			}
		}
	}
	$("#routeTypetemp").select2({
		data: routeP,
		matcher: select2MatchCustom
	});
	$(obj).addClass("sel");
	if (isClick) {
		// let backValue = saveJson();
		// if(backValue){
		// 	routeExtOld[$(obj).attr("name")] = backValue;
		// }
		var selectVal = $("#routeTypetemp option:first").attr("value");
		if (routeExtOld[$(obj).attr("name")]) {
			selectVal = routeExtOld[$(obj).attr("name")];
		}
		$("#routeTypetemp").val(selectVal).trigger("change");
		routeExtOld[$(obj).attr("name")] = $("#routeTypetemp").val();
	}
	if (isReadOnlyAppAuth) {
		$('.console-item,.awsui-iconfont').unbind('click');
		$("select,input[type!=hidden]").attr("disabled", "disabled");
		$("select").next().find('.select2-selection').unbind("keydown");
		$(".address_at .awsui-container-menu i").remove();
		if ($('.selectRange_add').length > 0) {
			$('.selectRange_add').remove();
		}
		$("input.select2-hidden-accessible").next().find(".select2-selection").off("keydown");
		$(".awsui-address").unbind("click").css("background", "#f6f6f6");
		$(".awsui-container").css("background", "#f6f6f6");
		$(".awsui-address,#address_atSeldepartmentIds0").unbind("dblclick");
	}
}

var selectcom;

// 页面初始化
function initMenu(value) {
	// 回显参数
	for (var key in routeParamConfig.routeTypeSelect) {
		var opts = routeParamConfig.routeTypeSelect[key];
		for (var i = 0, size_i = opts.length; i < size_i; i++) {
			var opt = opts[i];
			if (opt.id == value) {
                key = key.replace('/','\\/');
				$("#routeGroups button[name=" + key + "]").click();
				$("#routeTypetemp").val(value).trigger("change");
			}
		}
	}
	//描述
	showDescription(value);
	var temparray = getPandCbyValue(value);
	menuNameP = "-" + temparray[0] + "menu";
	menuNameValueP = "-" + temparray[0];
	menuNameC = temparray[1];
	$("#mainTable div[id$='menu']").hide();
	var ruleObj = null;
	try {
		ruleObj = routeParamConfig[temparray[0]][temparray[1]];
	} catch (e) {
	}
	if (ruleObj == null) {
		$("#routeErrorMsg span").text(value)
		$("#routeErrorMsg").show();
		$("#routeTypetemp").hide();
		return;
	}
	var ruleShow = ruleObj.show;
	if (ruleShow == null)
		return;
	for (var i = 0; i < ruleShow.length; i++) {
		var tempshow = ruleShow[i];
		//如果存在特殊标题
		if (tempshow.indexOf("|") > 0) {
			var temp = tempshow.split("\|");
			$("#" + temp[0] + "-label").text(temp[1]);
			$("#" + temp[0] + menuNameP).show();
			if (temp.length == 2) {
				$("#" + temp[0] + menuNameValueP).val(getValueByName(temp[0]));
			} else {
				$("#" + temp[0] + menuNameValueP).val(getValueByName(temp[2]));
			}
			//如果是公共菜单
		} else if (tempshow.endWith("-publicmenu")) {
			$("#" + tempshow).show();
			var valueObj = $("#" + tempshow.replace(/menu$/, ""));
			var value = getValueByName(tempshow.replace(/-publicmenu$/, ""));
			if (valueObj.attr("type") == "checkbox") {
				valueObj.check("option", "checked", value);
			} else {
				valueObj.val(value);
			}
		} else if (tempshow.endWith("At")) {
			$("#" + tempshow + menuNameP).show();
			$("#" + tempshow + menuNameValueP).val(getValueByName(tempshow.replace(/At$/g, "")));
			$("#" + tempshow + menuNameValueP + '-name').val(getValueByName(tempshow.replace(/At$/g, "") + "Name"));
			//角色时存入名称
		} else if (tempshow == "roleId2" || tempshow == "roleId1" || tempshow == "roleIds") {
			$("#" + tempshow + menuNameP).show();
			$("#" + tempshow + menuNameValueP).val(getValueByName(tempshow));
			$("#" + tempshow + "Name").val(getValueByName(tempshow + "Name"));
		} else {
			$("#" + tempshow + menuNameP).show();
			var valueObj = $("#" + tempshow + menuNameValueP);
			var value = getValueByName(tempshow);
			if (valueObj.attr("type") == "checkbox") {
				valueObj.check("option", "checked", value);
			} else {
				valueObj.val(value);
			}
		}
		//初始化元素
		if (ruleObj["init"] != null) {
			ruleObj["init"](value);
		}
	}
	changefilterRangeType();
}

var deptOption = {//部门类型-部门ID
	filter: {
		addressType: "dept",//地址簿类型
		isAdvMode: true,//是否启用高级模式
		addressSetting: {
			range: "department",
			leafType: "dept",//叶子节点类型,user:用户; dept:部门
		},
		deptSourceField: "DEPTNAME,DEPTID", //部门数据源字段
		deptTargetField: "departmentIdsAt-department-name,departmentIdsAt-department"
	}
};

//显示分类
function showByValue(value) {
	// 回显参数
	if (value == "") {
		return false;
	}
	var rname = $("#routeGroups .sel").attr("name")
	routeExtOld[rname] = value;
	//描述
	showDescription(value);
	var temparray = getPandCbyValue(value);
	menuNameP = "-" + temparray[0] + "menu";
	menuNameC = temparray[1];
	$("[id$='menu']").hide();
	var ruleObj = null;
	try {
		ruleObj = routeParamConfig[temparray[0]][temparray[1]];
		$("#routeErrorMsg").hide();
		$("#routeTypetemp").show();
	} catch (e) {
	}
	if (ruleObj == null) {
		return;
	}
	var ruleShow = ruleObj.show;
	for (var i = 0; i < ruleShow.length; i++) {
		var tempshow = ruleShow[i];
		//如果存在特殊标题（第一个是页面标识，第二个是页面文字，第三个如果存在则是属性名称，如果不存在默认使用第一个参数作为属性名称）
		if (tempshow.indexOf("|") > 0) {
			var temp = tempshow.split("\|");
			$("#" + temp[0] + "-label").text(temp[1]);
			$("#" + temp[0] + menuNameP).show();
			if (temp.length == 2) {
				$("#" + temp[0] + menuNameP).val(routeExt[temp[0]]);
			} else {
				$("#" + temp[0] + menuNameP).val(routeExt[temp[2]]);
			}
			tempshow = temp[0];
			//如果是公共菜单
		} else if (tempshow.endWith("publicmenu")) {
			$("#" + tempshow).show();
		} else {
			//设置只有主管相关的选项时才显示
			if (temp) {
				if ($("#" + temp[0] + "-user").val() != "target") {
					$("#" + tempshow + menuNameP).show();
				}
			} else {
				$("#" + tempshow + menuNameP).show();
			}
		}
		//初始化值
		var id = tempshow + "-" + temparray[0];
		if (tempshow.endWith("publicmenu")) {
			id = tempshow.replace(/menu$/, "");
		}
		var options = $("#" + id + " option");
		if (options.length > 0) {
			$("#" + id).val(options.first().val()).trigger("change"); //select2
		} else {
			//$("#" + id).val("");
		}
	}
	//初始化元素
	if (ruleObj["init"] != null) {
		ruleObj["init"](false);
	}
	isSupportMapAll();
}

//生成json
function saveJson() {
	var value = $("#routeTypetemp").val();
	if (value == null) {
		return JSON.stringify(routeExt);
	}
	var json = {
		routeType: value
	};
	var temparray = getPandCbyValue(value);
	menuNameP = "-" + temparray[0];
	menuNameC = temparray[1];
	if (routeParamConfig[temparray[0]] == null || routeParamConfig[temparray[0]][temparray[1]] == null) {
		$.simpleAlert("[" + 自定义路由方案未实现方法, "error");
		return false;
	}
	var ruleObj = routeParamConfig[temparray[0]][temparray[1]];
	var ruleShow = ruleObj.show;
	if (ruleObj.validateCall != null) {
		if (ruleObj.validateCall()) {
			return false;
		}
	}
	if (ruleObj.returnJson != null) {
		ruleObj.returnJson(json);
	} else {
		for (var i = 0; i < ruleShow.length; i++) {
			var tempkey = ruleShow[i];
			var tempshowid = tempkey + menuNameP;
			if (tempkey.indexOf("|") > 0) {
				var temp = tempkey.split("\|");
				if (temp.length == 2) {
					json[temp[0]] = $("#" + temp[0] + menuNameP).val();
				} else {
					json[temp[2]] = $("#" + temp[0] + menuNameP).val();
				}
				//如果存在特殊id
			} else if (tempkey.endWith("At")) {
				json[tempkey.replace(/At$/g, "")] = $("#" + tempshowid).val();
				//如果是公共菜单
			} else if (tempkey.endWith("publicmenu")) {
				json[tempkey.replace("-publicmenu", "")] = getCheckorTextValue($("#" + tempkey.replace("menu", "")));
				//角色时存入名称
			} else if (tempkey == "roleId2" || tempkey == "roleId1" || tempkey == "roleIds") {
				var valueObj = $("#" + tempshowid);
				json[tempkey] = getCheckorTextValue(valueObj);
				json[tempkey + "Name"] = $("#" + tempkey + "Name").val();
			} else {
				var valueObj = $("#" + tempshowid);
				json[tempkey] = getCheckorTextValue(valueObj);
			}
		}
	}
	getFixedValues(json);
	var addressSetting = {}; // 办理人地址簿相关
	if (value == "com.actionsoft.bpms.commons.performer.impl.user.DynamicUsers" && $("#addressOpt").prop("checked")) {
		if ($("#participantsAddrSetting").val() != "" && $("#participantsAddrSetting").val() != "{}") {
			addressSetting = awsui.decode(BASE64.decoder($("#participantsAddrSetting").val()));
		} else {
			if ($("#addressSetting").val() != "" && $("#addressSetting").val() != "{}") {
				addressSetting = awsui.decode(BASE64.decoder($("#addressSetting").val()));
			} else {
				setDefaultAddrSetting(addressSetting, 1);
			}
		}
	}
	json.addressSetting = addressSetting;
	if ($("#sequentialsCheck").prop("checked")) { //串并签按钮开启
		if ($("#addmoveAddrSetting").val() != "") {
			var addmoveAdrSetting = awsui.decode(BASE64.decoder($("#addmoveAddrSetting").val()));
			if (typeof (addmoveAdrSetting) != "undefined" && addmoveAdrSetting != "") {
				json.addressSetting.addmoveAdrSetting = addmoveAdrSetting;
			}
		} else {
			json.addressSetting.addmoveAdrSetting = {};
			setDefaultAddrSetting(json.addressSetting.addmoveAdrSetting, 2);
		}
	}
	json.sameParticipant = $("#sameParticipant").prop("checked");
	json.sameRouteParticipant = $("#sameRouteParticipant").prop("checked");
	return JSON.stringify(json);
}

//获得固定的json值
function getFixedValues(json) {
	json["isHistoryRoute"] = $("#isHistoryRoute").prop("checked");
	json["includeSelf"] = $("#includeSelf").prop("checked");
	json["multiSelect"] = $("#multiSelect").prop("checked");
	json["userOrderPolicy"] = $("#userOrderPolicy").val();
	json["multiSelectDisabledCheckBox"] = $("#multiSelectDisabledCheckBox").prop("checked");
	//路过选项
	var ignoreOptions = [];
	if ($("#skip_ifCheck").prop("checked")) {
		$("#if_skinContent input[params]:checked").each(function () {
			ignoreOptions.push($(this).val());
		});
	}
	json["ignoreOptions"] = ignoreOptions.join(",");
	json["ignoreOptionVal"] = $("#ignoreOptionVal").val(); //当前固定一个值
	json["customRuleVal"] = $("#if_customRule").prop("checked") ? $("#if_customRuleText").val() : "";
	if (!$("#transferRestrictionTypeCheck").prop("checked")) {
		$("#transferRestrictionType").val(0);
		//请求清空
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			data: {
				cmd: "CONSOLE_M_PROCESS_USERTASK_SETTINGROUTEREF_SAVE",
				OPT: -1,
				sid: $("#sid").val(),
				elementId: $("#elementId").val(),
				processDefId: $("#processDefId").val(),
				selectRouteType: 0
			},
			dataType: "json",
			alert: false,
			success: function (ro) {
			}
		});
	}
	if ($("#sequential").val() == "-1") {
		$("#loopCardinality").val(1);
	}
	if (!$("#userOrderPolicyCheck").prop("checked")) {
		json["userOrderPolicy"] = "none";
	}
}

//显示描述信息
function showDescription(v) {
	$("#description").text(descriptionObject[v]);
}

function isSupportMapAll() {
	var selectRoleRule = $("#routeTypetemp").val();
	var isSupportMap = true;
	var objId = false;
	if (selectRoleRule == "com.actionsoft.bpms.commons.performer.impl.role.FixRoles") {
		objId = "filterRangeIds-rolemenu";
	} else if (selectRoleRule == "com.actionsoft.bpms.commons.performer.impl.department.FixDepartments") {
		objId = "departmentIds-departmentmenu";
	} else if (selectRoleRule == "com.actionsoft.bpms.commons.performer.impl.company.FixCompanies") {
		objId = "companyIds-companymenu";
	}
	if (objId) {
		$("#" + objId + " select[name=rangeType]").each(function () {
			if (this.value == "company" || this.value == "department") {
				isSupportMap = true;
				return false;
			} else {
				isSupportMap = false;
			}
		});
	}
	var val = false;
	if (selectRoleRule == "com.actionsoft.bpms.commons.performer.impl.role.DynamicRoles") {
		val = $("#filterRangeType-role").val();
	} else if (selectRoleRule == "com.actionsoft.bpms.commons.performer.impl.department.DynamicDepartments") {
		val = $("#departmentType-department").val();
	} else if (selectRoleRule == "com.actionsoft.bpms.commons.performer.impl.company.DynamicCompanies") {
		val = $("#companyType-company").val();
	}
	if (val) {
		if (val == "company" || val == "department" || val == "all") {
			isSupportMap = true;
		} else {
			isSupportMap = false;
		}
	}
	//TODO 优化兼任
	if (isSupportMap) {
		$("#isSupportMap-public").check("enable");
	} else {
		$("#isSupportMap-public").check("disable");
	}
	if (val == "department") {
		$('#departmentIdsAt-department').closest('span').find('span:first').show();
	} else {
		$('#departmentIdsAt-department').closest('span').find('span:first').hide();
	}
}

function changefilterRangeType() {
	if ($("#filterRangeType-role").val() != "all") {
		if ($("#filterRangeType-role").val() == "department") {
			$('#filterRangeIdsAt-role').closest('span').find('span:first').show();
		} else {
			$('#filterRangeIdsAt-role').closest('span').find('span:first').hide();
		}
		$("#filterRangeIdsAt-rolemenu").show();
	} else {
		$("#filterRangeIdsAt-rolemenu").hide();
	}
	isSupportMapAll();
}

//打开某个路由方案的参考参数设置页面
function openSettingRouteRef1() {
	var routeType = -1;
	var frmMain = $("#frmMain2").get(0);
	frmMain.cmd.value = "CONSOLE_M_PROCESS_USERTASK_SETTINGROUTEREF_PAGE";
	frmMain.routeType.value = routeType;
	frmMain.index.value = "";
	var h = 540;
	if ($(window).height() < 900) {
		h = $(window).height() - 150;
	} else {
		h = $(window).height();
		h = h > height ? height : h;
	}
	h = h < 155 ? 155 : h;
	openDialog('SettingRouteRef', 'SettingRouteRefDialog', 550, h, 角色范围, "../commons/wait.htm", true);
	frmMain.target = "SettingRouteRef";
	setTimeout(function () {
		frmMain.submit();
	}, 10);
}

//获取可能是checkbox的值
function getCheckorTextValue(valueObj) {
	return valueObj.attr("type") == "checkbox" ? valueObj.prop("checked") : valueObj.val();
}

var routeExtOld = {};

//获取json值
function getValueByName(name) {
	if (routeExtOld[name] != null) {
		return routeExtOld[name];
	}
	return routeExt[name] == null ? "" : routeExt[name];
}

//获取大类和值
function getPandCbyValue(value) {
	//如果自定义
	if ($.inArray(value, routeParamConfig.customClassArray) > -1) {
		var temp = value.split(".");
		return ["custom", temp[temp.length - 1]];
	}
	var implclassstr = "com.actionsoft.bpms.commons.performer.impl.";
	value = value.replace(implclassstr, "");
	return value.split(".");
}

function readyFunction() {
	var value = routeExt.routeType;
	if (null == value || "" == value) {
		value = "com.actionsoft.bpms.commons.performer.impl.user.DynamicUsers";
	}
	initMenu(value);
}

function putCustomParams(name, p) {
	if (routeParamConfig.custom == null) {
		routeParamConfig.custom = {};
		routeParamConfig.customClassArray = [];
	}
	routeParamConfig.customClassArray.push(name);
	var temp = name.split(".");
	routeParamConfig.custom[temp[temp.length - 1]] = p;
}

var initProcessVarUI = {
	init: function (obj, val) {
		try {
			var processVars = parent.Model.define.processProperties.processVars || JSON.parse(parent.definition.processProperties).processVars;
			var options = ["<option value='' " + (val == null || val == "" ? "selected" : "") + ">" + 请选择 + "</option>"];
			for (var i = 0, size_i = processVars.length; i < size_i; i++) {
				var processVar = processVars[i];
				options.push("<option value='" + processVar.variableName + "' " + (val == processVar.variableName ? "selected" : "") + ">" + processVar.variableName + "</option>");
			}
			obj.html(options.join(""));
			obj.select2({
				matcher: select2MatchCustom,
				selectListHeight: 150
			});
		} catch (e) {
		}
	}
}
//hul统一表单字段UI
var initFormUI = {
	init: function (dom, data) {
		var defaultValues = "";
		var boDefIds = "";
		if (dom.val() != "" && dom.val() != null) {
			defaultValues = dom.val();
		} else if (data != "" && data != null) {
			defaultValues = data;
		}
		var formData = $("#formSets").val();
		if (formData != "" && formData != null) {
			var jsonFormData = JSON.parse(formData);
			for (var j = 0; j < jsonFormData.length; j++) {
				var datas = jsonFormData[j].boPropertys;
				for (var k = 0; k < datas.length; k++) {
					if (boDefIds.indexOf(datas[k].boDefId) == -1) {
						boDefIds += datas[k].boDefId + ",";
						break; //仅支持主表
					}
				}
			}
		}
		if (boDefIds != null && boDefIds != "") {
			var opt = {
				multiple: false,
				placeholder: 请选择表单字段 + "...",
				sid: parent.$("#sid").val(),
				typeFilter: "TEXT",
				showAfterIcon: false,
				boDefId: boDefIds,
				defaultValue: defaultValues,
				renderData: function (data) {
					if (data.length <= 0 || data.length == undefined) {
						data.id = data.boName + "." + data.fieldName;
						return data;
					}
					for (var dataIndex = 0; dataIndex < data.length; dataIndex++) {
						if (data[dataIndex].boName != "" && data[dataIndex].boName != undefined) {
							data[dataIndex].id = data[dataIndex].boName + "." + data[dataIndex].fieldName;
						}
						var childrenData = data[dataIndex].children;
						if (childrenData != undefined) {
							if (childrenData.length <= 0) {
								data.splice(dataIndex, 1);
								continue;
							}
							for (var dataList = 0; dataList < childrenData.length; dataList++) {
								if (childrenData[dataList].boName != "" && childrenData[dataList].boName != undefined) {
									childrenData[dataList].id = childrenData[dataList].boName + "." + childrenData[dataList].fieldName;
								}
							}
						}
					}
					return data;
				}
			}
			dom.boMetadataSelect(opt);
		} else {
			var opt1 = {
				placeholder: "请先选择表单...",
				data: []
			}
			dom.boMetadataSelect(opt1);
		}
	},
	resetSelected: function (data) {
		this.init($("#formFormSet"), data)
		this.init($("#formFormSetRole"), data)
		this.init($("#fromFormSetTeam"), data)
	}
}
var matchingRange = {
	init: function (opt) {
		var target = opt.target;
		if (target.data("config") != null) {
			//不重复渲染
			return;
		}
		var datas = getValueByName(opt.key);
		if (datas == null || datas == "") {
			datas = [this.getDefaultData(opt)];
		}
		opt.datas = datas;
		opt.uiType = opt.uiType ? opt.uiType : "";
		if (opt.type == "role") {
			//特殊需求
			opt.uiType = "";
		}
		target.addClass("selectRange");
		target.data("config", opt);
		target.append(this.buildTableHead(opt));
		var tbodyDom = target.find("tbody[name=selectRange_tbody]");
		if (datas.length > 1) {
			tbodyDom.addClass("showDel");
		}
		if(typeof datas == 'string'){
            datas = [datas];
        }
        for (var i = 0, size_i = datas.length; i < size_i; i++) {
            var datum = datas[i];
            this.generateTrObj(opt, tbodyDom, datum, i);
        }
	},
	buildTableHead: function (opt) {
		var widths = ["23%", "43%", "31%", "30px"];
		if (opt.type == "company") {
			widths = ["35%", "60%", "", "24px"];
		}
		var show = 添加范围;
		switch (opt.uiType) {
			case "company":
				show = 单位;
				break;
			case "department":
				show = 部门;
				break;
		}
		var uiType = opt.uiType;
		var showTitle = 组织
		switch (uiType) {
			case "at":
				showTitle = 公式;
				break;
			case "form":
				showTitle = 字段名称;
				break;
			case "var":
				showTitle = 流程变量;
				break;
		}
		var s
		var html = [];
		html.push("    <div class=\"selectRange_add\"  onclick=\"matchingRange.add(this)\">");
		html.push("        <i class=\"awsui-iconfont\" >&#58915;</i>" + show);
		html.push("    </div>");
		html.push("    <div class=\"selectRange_table\">");
		html.push("        <table width='100%' border='0' cellpadding=\"0\" cellspacing=\"0\">");
		html.push("            <tr>");
		html.push("                <td class='rangeTitle' style=\"padding-left:10px;width: ", widths[0], "\">组织类型</td>");
		html.push("                <td class='rangeTitle' style=\"width: ", widths[1], "\">", showTitle, "</td>");
		if (opt.type != "company") {
			html.push("                <td class='rangeTitle' style=\"width: ", widths[2], "\">匹配规则</td>");
		}
		html.push("                <td class='rangeTitle' style=\"padding-right:10px;width: ", widths[3], "\"></td>");
		html.push("            </tr>");
		html.push("            <tbody name=\"selectRange_tbody\"></tbody>");
		html.push("        </table>");
		html.push("    </div>");
		return html.join("");
	},
	generateTrObj: function (opt, tbodyDom, datum, index) {
		var appendTr = $(this.buildTrHtml(opt, datum, index));
		tbodyDom.append(appendTr);
		this.bindTrHtml(opt, appendTr, datum, index);
	},
	bindTrHtml: function (opt, dom, datum, index) {
		var rangeId = datum.rangeId, rangeType = datum.rangeType;
		var target = opt.target, uiType = opt.uiType, type = opt.type;
		var that = this;
		dom.find("select[name=rangeType]").on("change.rag", function () {
			that.changeRoadType(this, opt, datum);
		}).select2({
			minimumResultsForSearch: -1,
			selectListHeight: 150
		});
		dom.find("select[name=roadType]").val(datum.roadType == null ? 0 : datum.roadType).select2({
			minimumResultsForSearch: -1,
			selectListHeight: 155 //54840
		});
		var $tr = dom;
		if (uiType == "form") {
			var sel = $tr.find("select[name=rangeId]")
			initFormUI.init(sel, rangeId);
		} else if (uiType == "var") {
			var sel = $tr.find("select[name=rangeId]")
			initProcessVarUI.init(sel, rangeId);
		} else if (uiType == "at") {
			var dt = new Date();
			var tmpId = "rangeId_" + dt.getTime();
			$tr.find(".awsui-at").attr("id", tmpId);
			$tr.find(".awsui-at").val(rangeId);
			var contextData = {};
			contextData.data = [];
			contextData.appId = parent.$("#appId").val();
			contextData.processDefId = parent.$("#processDefId").val();
			var option = {
				sid: $("#sid").val(),
				inDialog: true,
				defaultValue: $("#" + tmpId).val(),
				contextData: contextData,
				targetWindow: parent,
				id: tmpId
			}
			$("#" + tmpId).awsFormula(option);
			$("#" + tmpId).next().addClass("formula_css3");
		} else {
			var companyui = $tr.find("select[name='rangeId_company']");
			var hasValue = false;
			if (companyui.length > 0) {
				// var opts = [];
				// opts.push("<option value='' selected>" + 请选择 + "</option>")
				// for (var i = 0, size_i = companyInfos.length; i < size_i; i++) {
				// 	var companyInfo = companyInfos[i];
				// 	if (!companyInfo.v) {
				// 		hasValue = hasValue ? hasValue : (rangeId == companyInfo.id);
				// 		opts.push("<option value='" + companyInfo.id + "'>" + companyInfo.text + "</option>")
				// 	}
				// }
				// companyui.html(opts.join(""));
				initCompanySelect2Page.init({
					target: companyui,
					type: "entry",
					value: rangeId
				})
				var domData = companyui.data("domData");
				hasValue = domData.valueData[rangeId] != rangeId;
				// companyui.select2({
				// 	minimumResultsForSearch: -1,
				// 	selectListHeight: 150
				// });
				var cominput = $tr.find("div[name=rangeId_company]").next();
				//渲染at公式
				if (!window[cominput.attr("id") + "_Codemirror"]) {
					var contextData = {};
					contextData.data = [];
					contextData.appId = parent.$("#appId").val();
					contextData.processDefId = parent.$("#processDefId").val();
					var option = {
						sid: $("#sid").val(),
						inDialog: true,
						defaultValue: cominput.val(),
						contextData: contextData,
						targetWindow: parent,
						id: cominput.attr("id")
					}
					cominput.awsFormula(option);
					cominput.next().hide();
					cominput.next().find(".rightDiv")[0].style.setProperty("right", "1px", "important");
					cominput.next().find(".CodeMirror-scroll").css("width", "95%");
					cominput.next().addClass("address");
				}
				cominput.css("background-image", "none");
			}
			if (type != "company") {
				datum.value = datum.rangeId;
				var deptOption = {
					filter: {
						addressType: "dept",//地址簿类型
						isAdvMode: true,//是否启用高级模式
						sourceField: "DEPTID,DEPTNAME",
						addressSetting: {
							choiceType: "single",
							range: "department",
							leafType: "dept"//叶子节点类型,user:用户; dept:部门
						}
					},
					isLiveSearch: false,
					allowAnyValue: true
				};
				addressAtFx.init({
					addressSet: deptOption,
					sid: $("#sid").val(),
					target: $tr.find("div[name=dept]"),
					inputId: "address_atSel" + opt.key + index,
					data: rangeType == "department" ? datum : null
				});
			}
			//赋值
			var $input = $tr.find("input[name=rangeId]");
			var showFlag = false;
			if (rangeType == "company") {
				var cdiv = $tr.find("div[name=company]");
				if (hasValue || rangeId == "" || rangeId == null) {
					//不考虑兼容旧数据,直接删掉fx
					cdiv.find(".awsui-container-menu").remove();
					cdiv.find(".awsui-container-fxAt").remove();
					cdiv.find(".awsui-container").removeClass("awsui-container");
					cdiv.find(".awsui-container-select").removeClass("awsui-container-select").css("width", "100%");
				//	initCompanySelect2Page.resetValueData(companyui, rangeId);
					//companyui.val(rangeId).trigger("change");
				} else {
					cdiv.find(".awsui-container-fxAt").val(rangeId);
					initFormulaEditor(rangeId, window[cdiv.find(".awsui-container-fxAt").attr("id") + "_Codemirror"]);
					this.selectCAtFx(cdiv.find("[val=at]"));
				}
			} else if (rangeType == "department") {
			} else {
				$input.val(rangeId);
				showFlag = true;
			}
			var contextData = {};
			contextData.data = [];
			contextData.appId = parent.$("#appId").val();
			contextData.processDefId = parent.$("#processDefId").val();
			var option = {
				sid: $("#sid").val(),
				inDialog: true,
				defaultValue: $input.val(),
				contextData: contextData,
				targetWindow: parent,
				id: $input.attr("id")
			}
			$input.awsFormula(option);
			$input.next().css("width", "100%");
			if (!showFlag) {
				$input.next().hide();
			}
			$input.next().addClass("address_range");
		}
	},
	changeRoadType: function (obj, opt, datum) {
		var targetTr = this.tool.findParentObj($(obj), "tr"), uiType = opt.uiType, type = opt.type;
		if (uiType != "at" && uiType != "form" && uiType != "var") {
			if (obj.value == "company") {
				targetTr.find("input[name=rangeId]").next().hide();
				targetTr.find("div[name=dept]").hide();
				targetTr.find("div[name=company]").show();
			} else if (obj.value == "department") {
				targetTr.find("div[name=company]").hide();
				targetTr.find("input[name=rangeId]").hide();
				targetTr.find("input[name=rangeId]").next().hide();
				targetTr.find("div[name=dept]").show();
			} else if (obj.value == "vcompany" || obj.value == "vdepartment") {
				targetTr.find("div[name=company]").hide();
				targetTr.find("div[name=dept]").hide();
				targetTr.find("input[name=rangeId]").next().show();
			}
		}
		if (type != "company") {
			var roadType = targetTr.find("select[name=roadType]");
			if (obj.value == "department" || obj.value == "vdepartment") {
				roadType.removeAttr("disabled");
			} else {
				roadType.attr("disabled", "disabled");
			}
		}
		isSupportMapAll();
	},
	buildRangeType: function (opt, data, index) {
		var rangeType = data.rangeType, uiType = opt.uiType, type = opt.type;
		var ct = uiType == null ? "" : uiType;
		var html = [];
		html.push("<select name=\"rangeType\" style=\"width:100%\">");
		if (type == "role") {
			rangeType = rangeType ? rangeType : "company";
			html.push('<option value="company" ' + (rangeType == 'company' ? ' selected' : '') + '>' + 实体单位 + '</option>');
			html.push('<option value="department"' + (rangeType == 'department' ? ' selected' : '') + '>' + 实体部门 + '</option>');
			html.push('<option value="vcompany"' + (rangeType == 'vcompany' ? ' selected' : '') + '>' + 虚拟单位 + '</option>');
			html.push('<option value="vdepartment"' + (rangeType == 'vdepartment' ? ' selected' : '') + '>' + 虚拟部门 + '</option>');
		}
		if (type == "department") {
			rangeType = rangeType ? rangeType : "department";
			html.push('<option value="department"' + (rangeType == 'department' ? ' selected' : '') + '>' + 实体部门 + '</option>');
			html.push('<option value="vdepartment"' + (rangeType == 'vdepartment' ? ' selected' : '') + '>' + 虚拟部门 + '</option>');
		}
		if (type == "company") {
			rangeType = rangeType ? rangeType : "company";
			html.push('<option value="company"' + (rangeType == 'company' ? ' selected' : '') + '>' + 实体单位 + '</option>');
			html.push('<option value="vcompany"' + (rangeType == 'vcompany' ? ' selected' : '') + '>' + 虚拟单位 + '</option>');
		}
		html.push("</select>");
		return html.join("");
	},
	buildValueHtml: function (opt, data, index) {
		var dateObj = new Date();
		var id = "address_" + index + "_" + dateObj.getTime();
		var rangeType = data.rangeType, uiType = opt.uiType, type = opt.type, rangeId = data.rangeId;
		var html = [];
		if (uiType == "at") {
			html.push('<input type="text"   class="txt awsui-at" style="width:100%;box-sizing: border-box;" name="rangeId" value="' + rangeId + '"/>');
		} else if (uiType == "form") {
			html.push('<select  style="width:100%;" name="rangeId" ></select>');
		} else if (uiType == "var") {
			html.push('<select   style="width:100%;" name="rangeId" ></select>');
		} else {
			//基本混合
			if (type != "department") {
				html.push(this.buildCompanyHtml(opt, data));
			}
			if (type != "company") {
				html.push(this.buildDeptHtml(opt, data));
			}
			html.push("<input type=\"text\" id='" + id + "' class=\"txt awsui-at\"  name=\"rangeId\" style=\"width:100%;box-sizing: border-box;", rangeType == "vcompany" || rangeType == "vdepartment" ? "" : "display:none;", "\"/>");
		}
		return html.join("");
	},
	buildDeptHtml: function (opt, data) {
		var rangeType = data.rangeType, uiType = opt.uiType, type = opt.type, rangeId = data.rangeId;
		var html = [];
		html.push("<div name=\"dept\"  style=\"width: 100%;", rangeType == "department" ? '' : 'display:none;', "\"></div>");
		return html.join("");
	},
	buildCompanyHtml: function (opt, data) {
		var rangeType = data.rangeType, uiType = opt.uiType, type = opt.type, rangeId = data.rangeId;
		var html = [];
		var tmpDate = new Date();
		//兼容旧数据
		html.push("<div name=\"company\"  style=\"width: 100%;", rangeType == "company" ? '' : 'display:none;', "\">");
		html.push("	<div class=\"awsui-container\" style='box-sizing: border-box;'>");
		html.push("		<div class=\"awsui-container-select\" name=\"rangeId_company\"><select  name=\"rangeId_company\" style='width:100%'></select></div>");
		html.push("		<input type='text' class='awsui-container-fxAt' id='company_" + tmpDate.getTime() + "' placeholder=\"请输入返回单位ID的@公式\">");
		html.push("		<div class=\"awsui-container-menu\" style='top: 0px;'>");
		html.push("			<i class=\"awsui-iconfont awsui-container-menu-btn\" val=\"sel\" title=\"选择单位\" onclick=\"matchingRange.selectCompany(this)\">&#59129;</i>");
		html.push("			<i class=\"awsui-iconfont awsui-container-menu-btn spe\" val=\"at\" title=\"输入公式\" onclick=\"matchingRange.selectCAtFx(this)\">&#xe78f;</i>");
		html.push("		</div>");
		html.push("	</div>");
		html.push("</div>");
		return html.join("");
	},
	buildRoadType: function (opt, data, index) {
		var html = [];
		var rangeType = data.rangeType, uiType = opt.uiType, type = opt.type, roadType = opt.roadType == null ? 0 : opt.roadType;
		html.push("<select name=\"roadType\" style=\"width:100%\"");
		if (type == "role") {
			if ((index == 0 && rangeType == '') || rangeType == 'company' || rangeType == 'vcompany' || rangeType == '') {
				html.push(' disabled="disabled"');
			}
		}
		html.push(">");
		html.push('<option value="0"' + (roadType == '0' ? ' selected' : '') + '>' + 本部门 + '</option>');
		html.push('<option value="1"' + (roadType == '1' ? ' selected' : '') + '>' + 本部门及以上 + '</option>');
		html.push('<option value="3"' + (roadType == '3' ? ' selected' : '') + '>' + 本部门及以上找到即退出 + '</option>');
		html.push('<option value="2"' + (roadType == '2' ? ' selected' : '') + '>' + 本部门及以下 + '</option>');
		html.push('<option value="4"' + (roadType == '4' ? ' selected' : '') + '>' + 本部门及以下找到即退出 + '</option>');
		html.push("</select>");
		return html.join("");
	},
	buildRemoveBtn: function (opt, datum, index) {
		var html = [];
		html.push("<i class=\"awsui-iconfont rangeDel\"  onclick='matchingRange.remove(this);'>&#58918;</i>");
		return html.join("");
	},
	remove: function (obj) {
		var target = this.tool.findParentObj(obj, "div.selectRange_table");
		this.tool.findParentObj(obj, "tr").remove();
		this.refreshDelBtn(target);
	},
	refreshDelBtn: function (obj) {
		var $tbody = obj.is("tbody[name=selectRange_tbody]") ? obj : obj.find("tbody[name=selectRange_tbody]");
		if ($tbody.find("tr").length > 1) {
			$tbody.addClass("showDel");
		} else {
			$tbody.removeClass("showDel");
		}
	},
	buildTrHtml: function (opt, datum, index) {
		var type = opt.type, values = datum, uiType = opt.uiType;
		var html = [];
		html.push("<tr name=\"uitrs\" i='", index, "'>");
		html.push("<td style='padding-right:25px;padding-left:10px'>");
		html.push(this.buildRangeType(opt, datum, index));
		html.push("</td>");
		html.push("<td class='required' style='padding-right:", type != "company" ? 25 : 8, "px;'>");
		html.push(this.buildValueHtml(opt, datum, index));
		html.push("</td>");
		if (type != "company") {
			html.push("<td style='padding-right:8px;'>");
			html.push(this.buildRoadType(opt, datum, index));
			html.push("</td>");
		}
		html.push("<td style='padding-right:10px'>");
		html.push(this.buildRemoveBtn(opt, datum, index));
		html.push("</td>");
		html.push("</tr>");
		return html.join("");
	},
	getDefaultData: function (opt) {
		var uiType = opt.uiType, type = opt.type;
		var defaultData = {};
		if (type == "department") {
			defaultData.rangeType = "department";
		} else {
			defaultData.rangeType = "company";
		}
		defaultData.rangeId = "";
		if (type != "company") {
			defaultData.roadType = "0";
		}
		return defaultData;
	},
	add: function (obj) {
		var target = this.tool.findParentObj($(obj), ".selectRange");
		var $tbody = target.find("tbody[name=selectRange_tbody]");
		var opt = target.data("config");
		this.generateTrObj(opt, $tbody, this.getDefaultData(opt), parseInt($tbody.find("tr:last").attr("i"), 10) + 1);
		this.refreshDelBtn($tbody);
	},
	validateValue: function (dom) {
		var opt = dom.data("config");
		var uiType = opt.uiType;
		var show = 组织
		switch (uiType) {
			case "at":
				show = 公式;
				break;
			case "form":
				show = 字段名称;
				break;
			case "var":
				show = 流程变量;
				break;
		}
		var show2 = 匹配范围中;
		switch (opt.uiType) {
			case "company":
				show2 = 单位中;
				break;
			case "department":
				show2 = 部门中;
				break;
		}
		//有错误返回true
		var result = this._doVal(dom);
		if (result.isOk) {
			return false;
		} else {
			var errors = result.errors;
			var msg = [];
			for (var i = 0, size_i = errors.length; i < size_i; i++) {
				var error = errors[i];
				//	$.simpleAlert(匹配范围中 + 第 + (i + 1) + 行 + "[" + 组织 + "ID]" + 不允许包含英文双引号, "info", 2500);
				msg.push(show2, 第, error.i + 1, 行, "[", show, "]", 不允许为空, "<br>");
			}
			$.simpleAlert(msg.join(""), "info", 2000);
			return true;
		}
	},
	getVal: function (dom) {
		return this._doVal(dom).datas;
	},
	_doVal: function (dom) {
		var opt = dom.data("config");
		var uiType = opt.uiType;
		var trs = dom.find("tbody[name=selectRange_tbody] tr");
		var datas = [];
		var errors = [];
		trs.each(function (i) {
			var data = {};
			var rangeType = $(this).find("select[name=rangeType]").val();
			var rangeId = "";
			if (uiType == "at") {
				rangeId = $(this).find("input[name=rangeId]").val();
			} else if (uiType == "form") {
				rangeId = $(this).find("select[name=rangeId]").val();
			} else if (uiType == "var") {
				rangeId = $(this).find("select[name=rangeId]").val();
			} else {
				if (rangeType == "company") {
					var cdiv = $(this).find("div[name=company]");
					if (cdiv.find(".awsui-container-menu").length > 0) {
						var ct = cdiv.find(".awsui-container-menu-btn.active").attr("val");
						if (ct == "at") {
							rangeId = cdiv.find(".awsui-container-fxAt").val();
						} else {
							rangeId = cdiv.find("select[name=rangeId_company]").val();
						}
					} else {
						rangeId = cdiv.find("select[name=rangeId_company]").val();
					}
				} else if (rangeType == "department") {
					var deptData = addressAtFx.getVal($(this).find("div[name=dept]"));
					data.name = deptData.name;
					rangeId = deptData.value;
					data.type = deptData.type;
				} else {
					rangeId = $(this).find("input[name=rangeId]").val();
				}
			}
			if (rangeId == null || rangeId == "") {
				errors.push({
					i: i,
					field: "rangeId"
				})
			}
			data.rangeId = rangeId;
			if (rangeType == "department" || rangeType == "vdepartment") {
				data.roadType = $(this).find("select[name=roadType]").val();
			}
			data.rangeType = rangeType;
			datas.push(data);
		});
		if (errors.length > 0) {
			return {
				isOk: false,
				errors: errors
			}
		}
		return {
			isOk: true,
			datas: datas
		};
	},
	compatibleOld: function (val, showVal, type) {
		if (type == null) {
			if (val.indexOf("@") > -1) {
				return "at";
			}
			return "sel";
		}
		return type;
	},
	selectCAtFx: function (obj) {
		this.setBtnSel(obj);
		var divTarget = this.tool.findParentObj(obj, ".awsui-container");
		divTarget.find(".awsui-container-select").hide();
		divTarget.find(".awsui-container-fxAt").next().show();
		divTarget.find("i.spe").css("color", "#fff");
	},
	selectCompany: function (obj, isOpen) {
		this.setBtnSel(obj);
		var divTarget = this.tool.findParentObj(obj, ".awsui-container");
		divTarget.find(".awsui-container-select").show();
		divTarget.find(".awsui-container-fxAt").next().hide();
		divTarget.find("i.spe").css("color", "#aaa");
		if (isOpen == null) {
			divTarget.find("select[name=rangeId_company]").select2("open");
		}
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
// config : {
// 	divDom : null,
// 		valueDom : null,
// 		showDom : null
// },
var nodeHelper = {
	bindClose: function (config) {
		var that = this;
		config.divDom.find(".awsui-item-del").click(function (e) {
			that.removeVal(config, $(this).attr("val"), this, false);
			e.stopPropagation();
			return false;
		});
	},
	clearAllVal: function (config) {
		this.removeVal(config, null, null, true);
	},
	removeVal: function (config, delVal, itemDom, clear) {
		var val = config.valueDom.val();
		var newVal = "", newDval = "";
		if (!clear) {
			var displayVal = config.showDom.val();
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
		config.valueDom.val(newVal);
		config.showDom.val(newDval == null || newDval == "" ? newVal : newDval);
		if (newVal == '') {
			//("#" + columnId).parent().find(".placeholder").show();
		}
		if (clear) {
			config.divDom.find(".awsui-item").remove();
		} else {
			$(itemDom).parent().remove();
		}
	},
	refreshNode: function (config) {
		if (typeof config == "object") {
			config.divDom = config.divDom == null ? this.tool.findParentObj(config.valueDom, ".awsui-container") : config.divDom;
			config.divDom.data("config", config);
		} else {
			var selId = config;
			config = $("#" + selId).data("config");
			if (config == null) {
				config = this.tool.findParentObj($("#" + selId), ".awsui-container").data("config");
			}
		}
		var divDom = config.divDom;
		var values = config.valueDom.val();
		var dvalues = config.showDom.val();
		if (values == "") {
			if (config.hideAt) {
				divDom.find("[val=at]").hide();
			}
			divDom.find(".awsui-item").remove();
			this.setBtnSel(divDom.find(".awsui-container-menu-btn[val=sel]"))
			return "";
		}
		//兼容旧数据方案
		config.type = this.compatibleOld(values, dvalues, config.type);
		if (config.type == "at") {
			this.selectAtFx(divDom.find("[val=at]"));
			divDom.find(".awsui-container-fxAt").val(values);
		} else {
			var valarr = values.split(config.separator);
			var dvalarr = dvalues.split(config.separator);
			var html = [];
			for (var i = 0, size_i = valarr.length; i < size_i; i++) {
				var val = valarr[i], dval = dvalarr[i];
				html.push("<div class='awsui-item' val='" + val + "'>");
				html.push("<div class='awsui-item-t'>" + dval + "</div>");
				html.push("<div val='" + val + "' class='awsui-item-del  awsui-iconfont'>&#59134;</div></div>");
			}
			divDom.find(".awsui-item").remove();
			divDom.find(".placeholder").hide(); // 隐藏空值提示
			divDom.append($(html.join("")));
			this.bindClose(config);
			if (config.hideAt) {
				divDom.find("[val=at]").hide();
			}
			this.selectRole(divDom.find("[val=sel]").removeClass("active"), false);
		}
		if (!divDom.find(".awsui-container-fxAt").hasClass("awsui-at")) {
			divDom.find(".awsui-container-fxAt").atFormula({
				sid: $("#sid").val()
			})
			divDom.find(".awsui-container-fxAt").css("background-image", "none");
		}
	},
	compatibleOld: function (val, showVal, type) {
		if (type == null) {
			if (val.indexOf("@") > -1) {
				return "at";
			}
			return "sel";
		}
		return type;
	},
	getVal: function (obj) {
		var divTarget = this.tool.findParentObj(obj, ".awsui-container");
		var type = divTarget.find(".awsui-container-menu-btn.active").attr("val");
		var value = "";
		if (type == "at") {
			value = divTarget.find(".awsui-container-fxAt").val();
		} else {
			value = obj.val();
		}
		if (value == "") {
			return false;
		}
		return {
			value: value,
			type: type
		};
	},
	selectAtFx: function (obj) {
		this.setBtnSel(obj);
		var divTarget = this.tool.findParentObj(obj, ".awsui-container");
		divTarget.find(".awsui-item").hide();
		var currentId = divTarget.find(".awsui-container-fxAt").attr("id");
		if (window[currentId + "_Codemirror"]) {
			divTarget.find(".awsui-container-fxAt").next().show();
			divTarget.find("i.spe").css("color", "#fff");
		} else {
			divTarget.find(".awsui-container-fxAt").show().focus();
		}
	},
	selectRole: function (obj, isOpen) {
		this.setBtnSel(obj);
		if (isOpen == null) {
			var config = this.tool.findParentObj(obj, ".awsui-container").data("config");
			openRoles(config.showDom.attr("id"), config.valueDom.attr("id"), config.isMultipe);
		}
		var divTarget = this.tool.findParentObj(obj, ".awsui-container");
		divTarget.find(".awsui-item").show();
		var currentId = divTarget.find(".awsui-container-fxAt").attr("id");
		if (window[currentId + "_Codemirror"]) {
			divTarget.find(".awsui-container-fxAt").next().hide();
			divTarget.find("i.spe").css("color", "#aaa");
		} else {
			divTarget.find(".awsui-container-fxAt").hide();
		}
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

function setMgrZone(obj) {
	if ($(obj).val() == "target") {
		$("#isUp-usermenu").hide();
	} else {
		$("#isUp-usermenu").show();
	}
}

function showOptDefaultAddressDiv() {
	$("#addrOptDefaultRdo").check("option", "checked", true);
	$("#addrOptDefaultSetting").show();
	$("#optDataSourceSetting").hide();
}

function showOptDataSourceDiv() {
	$("#addrOptDataSourceRdo").check("option", "checked", true);
	$("#addrOptDefaultSetting").hide();
	$("#optDataSourceSetting").show();
}

function initOptAddressData(addressSetting, type) {
	if(window.isDingDingDaRuntime){
		$("#performerfilterClass,#optSourceDataClass").on("focus",function(){
			openUpgradeService("Java事件",true,2);
			$(this).blur();
			return false;
		});
	}
	if (typeof (addressSetting) == "undefined" || addressSetting == "" || JSON.stringify(addressSetting) == '{}') {
		if (type == 1) {//参与者地址簿选项
			performerdepartment.changeStatus(true);
			$("div[checkboxid=performerdepartment] .console-opt-title").addClass('console-txt-open');
			performerrole.changeStatus(false);
			$("div[checkboxid=performerrole] .console-opt-title").removeClass('console-txt-open');
			performerposition.changeStatus(false);
			$("div[checkboxid=performerposition] .console-opt-title").removeClass('console-txt-open');
			performerteam.changeStatus(false);
			$("div[checkboxid=performerteam] .console-opt-title").removeClass('console-txt-open');
			performerreadonly.changeStatus(true);
			$("div[checkboxid=performerreadonly] .console-opt-title").addClass('console-txt-open');
			performerisDisplayMap.changeStatus(false);
			$("div[checkboxid=performerisDisplayMap] .console-opt-title").removeClass('console-txt-open');
			$("#performerCompanyDiv").show();
		} else if (type == 2) {//增减人员地址簿选项
			performerdepartment.changeStatus(true);
			$("div[checkboxid=performerdepartment] .console-opt-title").addClass('console-txt-open');
			performerrole.changeStatus(true);
			$("div[checkboxid=performerrole] .console-opt-title").addClass('console-txt-open');
			performerposition.changeStatus(true);
			$("div[checkboxid=performerposition] .console-opt-title").addClass('console-txt-open');
			performerteam.changeStatus(true);
			$("div[checkboxid=performerteam] .console-opt-title").addClass('console-txt-open');
			performerreadonly.changeStatus(true);
			$("div[checkboxid=performerreadonly] .console-opt-title").addClass('console-txt-open');
			performerisDisplayMap.changeStatus(false);
			$("div[checkboxid=performerisDisplayMap] .console-opt-title").removeClass('console-txt-open');
			$("#performerCompanyDiv").hide();
		}
		$("#performerrootDetpId").val("");
		$("#performerlayerFrom").val("");
		$("#performerlayerTo").val("");
		$("#performerfilterClass").val("");
		$("#optSourceDataClass").val("");
		setSelect2Val($("#performercompanyList"), "");
		showOptDefaultAddressDiv();
	} else {
		var range = addressSetting.range;
		range = range == null ? "" : range;
		if (range.indexOf("department") > -1) {
			performerdepartment.changeStatus(true);
			$("div[checkboxid=performerdepartment] .console-opt-title").addClass('console-txt-open');
		} else {
			performerdepartment.changeStatus(false);
			$("div[checkboxid=performerdepartment] .console-opt-title").removeClass('console-txt-open');
		}
		if (range.indexOf("role") > -1) {
			performerrole.changeStatus(true);
			$("div[checkboxid=performerrole] .console-opt-title").addClass('console-txt-open');
		} else {
			performerrole.changeStatus(false);
			$("div[checkboxid=performerrole] .console-opt-title").removeClass('console-txt-open');
		}
		if (range.indexOf("position") > -1) {
			performerposition.changeStatus(true);
			$("div[checkboxid=performerposition] .console-opt-title").addClass('console-txt-open');
		} else {
			performerposition.changeStatus(false);
			$("div[checkboxid=performerposition] .console-opt-title").removeClass('console-txt-open');
		}
		if (range.indexOf("team") > -1) {
			performerteam.changeStatus(true);
			$("div[checkboxid=performerteam] .console-opt-title").addClass('console-txt-open');
		} else {
			performerteam.changeStatus(false);
			$("div[checkboxid=performerteam] .console-opt-title").removeClass('console-txt-open');
		}
		if (!addressSetting.readonly) {
			performerreadonly.changeStatus(true);
			$("div[checkboxid=performerreadonly] .console-opt-title").addClass('console-txt-open');
		} else {
			performerreadonly.changeStatus(false);
			$("div[checkboxid=performerreadonly] .console-opt-title").removeClass('console-txt-open');
		}
		if (addressSetting.isDisplayMap) {
			performerisDisplayMap.changeStatus(true);
			$("div[checkboxid=performerisDisplayMap] .console-opt-title").addClass('console-txt-open');
		} else {
			performerisDisplayMap.changeStatus(false);
			$("div[checkboxid=performerisDisplayMap] .console-opt-title").removeClass('console-txt-open');
		}
		$("#performerrootDetpId").val(addressSetting.rootDetpId);
		$("#performerlayerFrom").val(addressSetting.layerFrom);
		$("#performerlayerTo").val(addressSetting.layerTo);
		$("#performerfilterClass").val(addressSetting.filterClass);
		$("#optSourceDataClass").val(addressSetting.sourceDataClass);
		if (type == 1) {
			$("#performerCompanyDiv").show();
			setSelect2Val($("#performercompanyList"), addressSetting.companyList);
		} else if (type == 2) {
			$("#performerCompanyDiv").hide();
			setSelect2Val($("#performercompanyList"), "");
		}
		if (typeof (addressSetting.sourceDataClass) != 'undefined' && addressSetting.sourceDataClass != "") {
			showOptDataSourceDiv();
		} else {
			showOptDefaultAddressDiv();
		}
	}
}

//保存参与者地址簿配置
function saveParticipantsAddrSetting() {
	var addressSetting = {}; // 办理人地址簿相关
	var json = "";
	var value = $("#routeTypetemp").val();
	if (value == "com.actionsoft.bpms.commons.performer.impl.user.DynamicUsers" && $("#addressOpt").prop("checked")) {
		var department = $("input[name='performerdepartment']:checked").val();
		var role = $("input[name='performerrole']:checked").val();
		var position = $("input[name='performerposition']:checked").val();
		var team = $("input[name='performerteam']:checked").val();
		var range = "";
		if (department != undefined) {
			range = department + "|";
		}
		if (position != undefined) {
			range = range + position + "|";
		}
		if (role != undefined) {
			range = range + role + "|";
		}
		if (team != undefined) {
			range = range + team + "|";
		}
		if (range.endWith("|")) {
			range = range.substring(0, range.length - 1);
		}
		addressSetting.range = range;
		addressSetting.rootDetpId = $("#performerrootDetpId").val();
		// 根部门ID
		addressSetting.isDisplayMap = $("input[name='performerisDisplayMap']").prop("checked");
		// 是否显示本公司兼任
		addressSetting.isDisplayOtherMap = $("input[name='performerisDisplayOtherMap']").prop("checked");
		// 是否显示兼任其他公司
		addressSetting.layerFrom = $("#performerlayerFrom").val();
		// 部门层级 开始ID
		addressSetting.layerTo = $("#performerlayerTo").val();
		// 过滤事件
		addressSetting.filterClass = $("#performerfilterClass").val();
		// 单位列表
		addressSetting.companyList = $("#performercompanyList").val() == "" ? null : $("#performercompanyList").val();
		//数据源过滤
		addressSetting.sourceDataClass = $("#optSourceDataClass").val();
		addressSetting.readonly = !$("#performerreadonly").prop("checked");
	}
	json = BASE64.encoder(awsui.encode(addressSetting));
	$("#participantsAddrSetting").val(json);
}

//保存增减人员地址簿配置
function saveAddmoveAddrSetting() {
	var addressSetting = {}; // 增减人员地址簿相关
	var json = "";
	var department = $("input[name='performerdepartment']:checked").val();
	var role = $("input[name='performerrole']:checked").val();
	var position = $("input[name='performerposition']:checked").val();
	var team = $("input[name='performerteam']:checked").val();
	var range = "";
	if (department != undefined) {
		range = department + "|";
	}
	if (position != undefined) {
		range = range + position + "|";
	}
	if (role != undefined) {
		range = range + role + "|";
	}
	if (team != undefined) {
		range = range + team + "|";
	}
	if (range.endWith("|")) {
		range = range.substring(0, range.length - 1);
	}
	addressSetting.range = range;
	addressSetting.rootDetpId = $("#performerrootDetpId").val();
	// 根部门ID
	addressSetting.isDisplayMap = $("input[name='performerisDisplayMap']").prop("checked");
	// 是否显示本公司兼任
	addressSetting.isDisplayOtherMap = $("input[name='performerisDisplayOtherMap']").prop("checked");
	// 是否显示兼任其他公司
	addressSetting.layerFrom = $("#performerlayerFrom").val();
	// 部门层级 开始ID
	addressSetting.layerTo = $("#performerlayerTo").val();
	// 过滤事件
	addressSetting.filterClass = $("#performerfilterClass").val();
	// 单位列表
	addressSetting.companyList = $("#performercompanyList").val() == "" ? null : $("#performercompanyList").val();
	//数据源过滤
	addressSetting.sourceDataClass = $("#optSourceDataClass").val();
	addressSetting.readonly = !$("#performerreadonly").prop("checked");
	json = BASE64.encoder(awsui.encode(addressSetting));
	$("#addmoveAddrSetting").val(json);
}

//增减人员地址簿和参与者选项地址簿保存，校验分类方式，必须包含一个
function validateAddmoveUserAddressClassify() {
    var result = true;
    var department = $("input[name='performerdepartment']:checked").val();
    var role = $("input[name='performerrole']:checked").val();
    var position = $("input[name='performerposition']:checked").val();
    var team = $("input[name='performerteam']:checked").val();
    if ((department == undefined) && (role == undefined) && (position == undefined) && (team == undefined)) {
        result = false;
    }
    return result;
}

//沟通地址簿保存，校验分类方式，必须包含一个
function validateAddressClassify() {
    var result = true;
    var department = $("input[name='department']:checked").val();
    var role = $("input[name='role']:checked").val();
    var position = $("input[name='position']:checked").val();
    var team = $("input[name='team']:checked").val();
    if ((department == undefined) && (role == undefined) && (position == undefined) && (team == undefined)) {
        result = false;
    }
    return result;
}

function setDefaultAddrSetting(addressSetting, type) {
	if (type == 1) { //参与者地址簿默认配置
		addressSetting.range = "department";
	} else if (type == 2) {
		addressSetting.range = "department|position|role|team";
	}
	addressSetting.rootDetpId = "";
	addressSetting.isDisplayMap = false;
	addressSetting.isDisplayOtherMap = undefined;
	addressSetting.layerFrom = "";
	addressSetting.layerTo = "";
	addressSetting.filterClass = "";
	addressSetting.companyList = null;
	addressSetting.sourceDataClass = "";
	addressSetting.readonly = false;
}