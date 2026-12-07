var $secGrid;
$(document).ready(function () {
	try {
		if (parent.isReadOnlyAppAuth) {
			$(".awsui-btn-group").remove();
		}
	} catch (e) {
	}
	try {
		if (parent.isReadOnlyAppAuth != undefined && parent.isReadOnlyAppAuth) {
			$(".awsui-btn-group").remove();
		}
		if (parent.document.title == 流程模型 || parent.document.title == 快速部署到导航菜单 || parent.document.title == 移动应用列表 || parent.window.resourceType == 'platform.navAdmin' || parent.document.title == 数据报表设计) {
			$('#btnEmpowerOrg').show();
		}
	} catch (e) {
	}
	$("#btnAdd").click(function () {
		if (window.isDingDingDaRuntime) {
			var layer;
			if (parent.document.title == 快速部署到导航菜单) {
				layer = 2;
			}
			// 调用vue版本的组件
			try {
				parent.parent.$doExec("openUpgrade", "sec");
				return;
			} catch (e) {
			}
			try {
				parent.$doExec("openUpgrade", "sec");
				return;
			} catch (e) {
			}
			try {
				parent.parent.openUpgradeService("sec");
				return;
			} catch (e) {
			}
			try {
				parent.openUpgradeService("sec");
				return;
			} catch (e) {
			}
			try {
				openUpgradeService("权限组", true, layer);
			} catch (e) {
			}
			return;
		}
		if (parent.FrmDialog != null) {
			var dlg = parent.FrmDialog.get("security");
			if (dlg != null) {
				return;
			}
		}
		if (frmMain.permissionType.value == "nav") {
			var findSec = function (p, num) {
				num = num == null ? 0 : num;
				if (num > 5) {
					return;
				}
				if (p.addSec) {
					if (parent.parent.openDeploy9521) {
						parent.parent.openDeploy9521.exec("toDisableBtn", true);
					}
					p.addSec(frmMain.id.value, frmMain.permissionType.value);
				} else {
					findSec(p.parent, ++num);
				}
			}
			findSec(parent);
			// if (!parent.$("#deployFunction")[0]) {//导航菜单
			// 	parent.addSec(frmMain.id.value, frmMain.permissionType.value);
			// } else {//部署向导
			// 	parent.parent.addSec(frmMain.id.value, frmMain.permissionType.value);
			// }
		} else if (frmMain.permissionType.value == "process") {
			if (parent.addSec != null) {
				parent.addSec(frmMain.id.value, frmMain.permissionType.value);
			} else {
				addSec(frmMain.id.value, frmMain.permissionType.value);
			}
		} else {
			addSec(frmMain.id.value, frmMain.permissionType.value);
		}
	});
	$("#btnRemove").click(function () {
		removeSec();
	});
	$("#btnResfresh").click(function () {
		refresh();
		$.simpleAlert(已刷新, "info", 2000);
	});
	$('#btnEmpowerOrg').click(function () {
		if(parent.parent.parent.guide) {
			$(this).removeClass('animate-pulse');
			$(".introjs-tooltipReferenceLayer").hide();
			$(".introjs-overlay").hide();
		}
		
		var dlg = parent.FrmDialog;
		var resourceType = 'platform.processStart';
		var permissionType = '';
		var title = parent.$(".dlg-title").text();
		var resourceId = parent.parent.processDefVersionId;
		if (resourceId == "") {
			resourceId = parent.parent.process.processDefId;
		}
		if (parent.document.title == 快速部署到导航菜单) {
			resourceType = 'platform.navFunction';
			resourceId = $("#functionId", parent.window.document).val();
		}
		if (parent.document.title == 数据报表设计 && title == 增删权限) {
			resourceType = 'platform.processStart';
			resourceId = $("input[name='id']").val();
			permissionType = 'dw';
		}
		if (parent.document.title == 数据报表设计 && title == 启动权限) {
			resourceType = 'platform.processStart';
			resourceId = $("input[name='id']").val();
			permissionType = 'dw';
		}
		if (parent.document.title == 移动应用列表) {
			resourceType = 'platform.mobileApp';
			resourceId = $("input[name='id']").val();
		}
		if (parent.window.resourceType == 'platform.navAdmin') {
			resourceType = 'platform.navFunction';
			resourceId = $("input[name='id']").val();
		}
		if (parent.parent.openDeploy9521) {
			parent.parent.openDeploy9521.exec("toDisableBtn", true);
		}
		dlg.open({
			title: 组织范围,
			width: 650,
			height: 410,
			onClose: function () {
				if (parent.parent.openDeploy9521) {
					parent.parent.openDeploy9521.exec("toDisableBtn", false);
				}
			},
			url: "./w",
			id: "btnEmpowerOrg",
			data: {
				sid: frmMain.sid.value,
				cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
				resourceId: resourceId,
				resourceType: resourceType,
				permissionType : permissionType
			},
			buttons: [{
				text: 添加,
				cls: "blue",
				handler: function () {
					dlg.win().saveAC();
				}
			}, {
				text: 关闭,
				handler: function () {
					dlg.close();
					refresh();
					if (parent.parent.openDeploy9521===undefined) {
						$('.introjs-tooltip').css('display', 'none');
						if (parent.parent.parent.guide) {
							setTimeout(() => {
								introJs().exit();
								introJs().refresh().setOptions({
									hidePrev: true,
									exitOnEsc: false,/* 是否使用键盘Esc退出 */
									exitOnOverlayClick: false,/* 是否允许点击空白处退出 */
									showStepNumbers: false,/* 是否显示说明的数据步骤*/
									keyboardNavigation: false,/* 是否允许键盘来操作 */
									showBullets: false,
									showProgress: false,
									steps: [
										{
											title: '点击确定',
											element: '#' + $(parent.parent.document).find("#dialog_properties").find("#setproperties_submit_intro").attr('id'),
											intro: '<div class="introjs-stepnumber" style="margin-top:-10px;">第24步（共37步）</div>',
											tooltipClass: 'intro-default-tooltip intro-no-tooltext intro-step24-tooltip',
											highlightClass: 'intro-dialog-default-highlight',
											position: 'top'
										}
									]
								}).onbeforechange((targetElement) => {
									$('.introjs-tooltipReferenceLayer').show();
									$(parent.document).find('#id-awsui-win-frm-2013btnEmpowerOrg').find('.dlg-button').removeClass('animate-pulse animate-pulse23');
									$("#btnEmpowerOrg").removeClass('animate-pulse');
									$(parent.parent.document).find("#dialog_properties").find("#setproperties_submit_intro").addClass('animate-pulse animate-pulse24');
								}).onbeforeexit(() => {
									$(parent.document).find('#id-awsui-win-frm-2013btnEmpowerOrg').find('.dlg-button').removeClass('animate-pulse animate-pulse23');
									$(parent.parent.document).find("#dialog_properties").find("#setproperties_submit_intro").removeClass('animate-pulse animate-pulse24');
									$("#btnEmpowerOrg").removeClass('animate-pulse');
									let toolTip = document.querySelector(".introjs-tooltip");
									let defaultHighlight = document.querySelector(".intro-dialog-default-highlight");
									if (toolTip) {
										toolTip.style.display = 'none';
									}
									if (defaultHighlight) {
										defaultHighlight.style.display = 'none';
									}
									if (window.parent.parent.parent['closeIntro']) {
										window.parent.parent.parent['closeIntro'](function () {
											$(parent.document).find('#id-awsui-win-frm-2013btnEmpowerOrg').find('.dlg-button').removeClass('animate-pulse animate-pulse23');
											$(parent.parent.document).find("#dialog_properties").find("#setproperties_submit_intro").addClass('animate-pulse animate-pulse24');
											toolTip.style.display = 'block';
											defaultHighlight.style.display = 'block';
										}, function () {
											$('.introjs-overlay').css('display', 'none');
											$(parent.document).find('#id-awsui-win-frm-2013btnEmpowerOrg').find('.dlg-button').removeClass('animate-pulse animate-pulse23');
											$(parent.parent.document).find("#dialog_properties").find("#setproperties_submit_intro").removeClass('animate-pulse animate-pulse24');
										});
									}
									return false;
								}).start();
							}, 100);
						}
					}
				}
			}]
		});
	});
	//初始化Grid
	initGrid();
	if (parent.isReadOnly) {
		$(".awsui-toolbar").hide();
		$(".awsui-toolbar").next().hide();
	}
});

function refresh() {
	$secGrid.awsGrid("refreshDataAndView", null, function () {
		try {
			var rows = $("#secGrid .aws-grid-table").find("tr.aws-grid-row");
			if (rows.length > 0) {
				parent.parent.$("#not_start_permission_tip").hide();
				parent.parent.isDeploy = true;
			}
		} catch (e) {
		}
	});
}

function removeSec() {
	var data = $secGrid.awsGrid("getRows");
	var datas = [];
	var acDatas = [];
	if (data.length < 1) {
		$.simpleAlert(请选择要删除的记录, "info", 2000);
		return false;
	} else {
		var options = {
			title: 提示,
			content: 确定要删除吗,
			onConfirm: function () {
				//获取选中的数据
				for (var i = 0; i < data.length; i++) {
					if (data[i].dataType == AC授权组织) {
						acDatas.push(data[i].id);
					} else {
						datas.push(data[i].id);
					}
				}
				datas = datas.join(" ");
				if (datas.length > 0) {
					//删除权限
					awsui.ajax.request({
						type: "POST",
						url: "./jd",
						data: {
							sid: frmMain.sid.value,
							cmd: "CLIENT_M_COMMON_SECURITYGROUP_REMOVE",
							id: frmMain.id.value,
							permissionType: frmMain.permissionType.value,
							securityList: datas,
						},
						dataType: "json",
						success: function (r) {
							if (r.result == "ok") {
								if (acDatas.length > 0) {
									refresh();
								} else {
									$secGrid.awsGrid("refreshDataAndView");
								}
							} else {
								$.simpleAlert(r.msg, r.resut, 2000);
							}
						}
					});
				}
				//删除AC权限
				if (acDatas.length > 0) {
					for (var i = 0; i < acDatas.length; i++) {
						awsui.ajax.request({
							type: "POST",
							url: "./jd",
							data: {
								sid: frmMain.sid.value,
								cmd: "CONSOLE_COMMON_ACCESSCONTROL_AC_REMOVE",
								resourceId: parent.parent.processDefVersionId,
								resourceType: "platform.processStart",
								id: acDatas[i],
								invoke: 'ajaxDeleteOrgAC' //作为ac 授权组织 外部删除操作标示，提示该请求为ajax请求
							},
							dataType: "json",
							success: function (r) {
								if (r.result == "ok") {
									if (datas.length <= 0) {
										refresh();
									}
								} else {
									$.simpleAlert(r.msg, r.resut, 2000);
								}
							}
						});
					}
				}
			},
			onCancel: function () {
				return 1;
			}
		};
		$.confirm(options);
	}
}

function initGrid() {
	var Dwidth = $(document).width();
	var obj = {
		width: "99%",
		numberCellWidth: 30,
		roundCorners: false,
		height: $(document).height() - $(".awsui-toolbar").height() - 21,
		topVisible: false,
		bottomVisible: false,
		wrap: false, // 单元格内容超出后内容隐藏显示
		scrollModel: {
			vertical: true,
			horizontal: false
		}
	};
	//用户的权限来自多种情况，如果是"用户"类型时，展示"分配类型"，否则隐藏
	var assignmentTypeColumnHidden = ($("#permissionType").val() !== "user");
	var hiddenFlag = false;
	try {
		if (parent.isReadOnlyAppAuth || parent.isReadOnly) {
			hiddenFlag = true;
		}
	} catch (e) {
	}
	//列名设置
	obj.colModel = [{
		title: "",
		dataIndx: 1,
		checkbox: true,
		id: "ck_parent1",
		editable: false,
		resizable: false,
		align: "center",
		sortable: false,
		hidden: hiddenFlag,
		width: 30,
		render: function (ui) {
			var rowData = ui.rowData;
			if (frmMain.permissionType.value == "user") {//用户类型，判断是否是用户权限，如果不是则不允许删除
				if (rowData.assignmentType == "user") {
					var isCheck = (rowData.selectedRow != null && rowData.selectedRow == true) ? true : false;
					var str = "<input type='checkbox' " + (isCheck ? "checked=checked" : "") + " />";
					return str;
				} else {
					return "";
				}
			} else {
				var isCheck = (rowData.selectedRow != null && rowData.selectedRow == true) ? true : false;
				var str = "<input type='checkbox' " + (isCheck ? "checked=checked" : "") + " />";
				return str;
			}
		}
	}, {
			title: 权限类型,
			width: Dwidth / 11,
			dataType: "string",
			align: 'center',
			hidden: assignmentTypeColumnHidden,
			dataIndx: "assignmentType",
			render: function (ui) {
				var rowData = ui.rowData;
				if (rowData.assignmentType == "user") {
					return 用户;
				} else if (rowData.assignmentType == "dept") {
					return 部门;
				} else if (rowData.assignmentType == "role") {
					if (rowData.roleType == "1") {
						return 岗位;
					} else {
						if (rowData.roleFrom != undefined && rowData.roleFrom != null && rowData.roleFrom != "") {
							return 岗位角色;
						} else {
							return 角色;
						}
					}
					
				} else if (rowData.assignmentType == "orgrole") {
					if (rowData.roleType == "1") {
						return 组织岗位;
					} else {
						return 组织角色;
					}
				}
			}
		}, {
			title: 分类,
			width: Dwidth / 11,
			align: 'center',
			dataType: "string",
			dataIndx: "secGroup"
		}, {
			title: 对象,
			width: assignmentTypeColumnHidden ? Dwidth / 3 : Dwidth / 4,
			dataType: "string",
			dataIndx: "secCategory",
			render: function (ui) {
				var rowData = ui.rowData;
				if (rowData.secGroup == 部门) {
					var name = rowData.secCategory;
					if (name.length > 20) {
						return "<div title='" + name + "'>" + name + "</div>";
					}
				}
				return rowData.secCategory;
			}
		}, {
			title: 说明,
			width: Dwidth / 2,
			dataType: "string",
			dataIndx: "explanation"
		}, {
			title: "id",
			hidden: true,
			dataType: "string",
			dataIndx: "id"
		}];
	obj.dataModel = {
		location: "remote",
		dataType: "JSON",
		method: "GET",
		getUrl: function () {
			return {
				url: "./jd",
				data: "sid=" + frmMain.sid.value + "&cmd=CLIENT_M_COMMON_SECURITYGROUP_JSON_DATA&id=" + frmMain.id.value + "&permissionType=" + frmMain.permissionType.value + "&type="
			};
		},
		getData: function (jsonData) {
			return {
				data: jsonData.data.data
			};
		}
	};
	$secGrid = $("#secGrid").awsGrid(obj);
	$secGrid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			data = ui.dataModel.data;
		data[rowIndx][1] = true;
		$secGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
		var selectionArray = $secGrid.awsGrid("getSelectedRow");
		if (selectionArray.length >= 1) {
			$("#btnRemove").show();
		}
	});
	$secGrid.on("awsgridload", function (evt, ui) {
		if(parent.refreshStartSecurityAfter){
			parent.refreshStartSecurityAfter(ui.data);
		}
		bindWWOpenData();
	});
	$secGrid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			data = ui.dataModel.data;
		data[rowIndx][1] = false;
		$secGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
		var selectionArray = $secGrid.awsGrid("getSelectedRow");
		if (selectionArray.length <= 1) {
			$("#btnRemove").hide();
		}
	});
	$secGrid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			colIndx = ui.colIndx,
			column = ui.column,
			dataModel = ui.dataModel,
			data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				$secGrid.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				$secGrid.awsGrid("selection", {
					type: 'row',
					method: 'add',
					rowIndx: rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
	$secGrid.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 || evt.keyCode != 9) {
			// 保存当前正在编辑的单元格
			$secGrid.awsGrid("saveEditCell");
		}
	});
}
function bindWWOpenData() {
	if(window.isYijingWechat) {
		// if (window.WWOpenData && window.WWOpenData.bind) {
		// 	console.log("WWOpenData.bind存在");
		// 	window.WWOpenData.bind(document.querySelector('ww-open-data'));
		// } else {
		// 	console.log("WWOpenData.bind不存在");
		// }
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