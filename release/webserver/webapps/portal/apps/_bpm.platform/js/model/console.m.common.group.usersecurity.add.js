var $secGridAdd;
$(document).ready(function () {
	//初始化Grid
	initGrid();
	initSelect();
	changePermission();
	var height = $(window).height() - $(".awsui-toolbar").outerHeight() - 12;
	$("#selectCondition").css("height", height);
	$("#selectCondition").css("overflow", "auto");
});

function initSelect() {
	changeCategroy();
	searchPermission();
	var selectListHeight = 200;
	if (window.innerHeight - 70 <= 200) {
		selectListHeight = window.innerHeight - 68;
	}
	$("#categoryName").select2({
		selectListHeight: selectListHeight
	});
}

function saveSec() {
	//获取选中的行数据
	var data = $secGridAdd.awsGrid("getRows");
	var datas = [];
	/*if (data.length < 1) {
		$.simpleAlert("close");
		$.simpleAlert(请选择要授权的记录, "info", 2000);
		parent.enableAll();
		return false;
	} else {
		for (var i = 0; i < data.length; i++) {
			datas.push(data[i].id);
		}
	}*/
	$("#selectCondition .awsui-supertext-items").each(function () {
		datas.push($(this).attr("value"));
	});
	if (datas.length == 0) {
		$.simpleAlert("close");
		$.simpleAlert(请选择要授权的记录, "info", 2000);
		parent.enableAll();
		return false;
	}
	datas = datas.join(" ");
	var pid = {};
	try {
		if (parent.$ != null && parent.parent.$("#id-awsui-win-frm-2013-frmdeploy").length > 0) {
			//快速部署，增加部署 目录 暂时兼容DW一个场景
			var obj = parent.parent.$("#id-awsui-win-frm-2013-frmdeploy").get(0).contentWindow.$("#menuname");
			var obj2 = parent.parent.$("#id-awsui-win-frm-2013-frmdeploy").get(0).contentWindow.$("#sysname");
			pid.sysId = obj2.val();
			pid.dirId = obj.val();
		}
	} catch (e) {
		if (parent.$("#sysname") != undefined && parent.$("#menuname") != undefined) {
			pid.sysId = parent.$("#sysname").val();
			pid.dirId = parent.$("#menuname").val();
		}
	}
	//保存权限
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		loading: true,
		data: {
			sid: frmMain.sid.value,
			cmd: "CLIENT_M_COMMON_SECURITYGROUP_SAVE",
			id: frmMain.id.value,
			pid: JSON.stringify(pid),//菜单授权时的上层结构id
			permissionType: frmMain.permissionType.value,
			securityList: datas
		},
		dataType: "json",
		success: function (r) {
			if (awsui.ajax.ok(r)) {
				$.simpleAlert(授权成功, "ok", 500, {
					callback: function () {
						if (frmMain.permissionType.value == "nav") {//导航菜单
							if (parent.FrmDialog.get("deploy")) {//部署
								//刷新授权首页面
								try {
									parent.FrmDialog.get("deploy").win()["security"].refresh();
								} catch (e) {
									parent.FrmDialog.get("deploy").win()["security"].contentWindow.refresh();
								}
							} else {
								parent.$("#security").get(0).contentWindow.refresh();
							}
							parent.enableAll();
							//关闭添加页面
							parent.FrmDialog.get("security").close();
						} else if (frmMain.permissionType.value == "process") {//流程启动权限
							//刷新授权首页面
							//	setTimeout(function () {
							if (parent.document.getElementById("startupFrame") != null) {
								parent.document.getElementById("startupFrame").contentWindow.location.reload();
								parent.enableAll();
							} else {
								parent.location.reload();
							}
							//}, 500)
							try {
								parent.parent.$("#not_start_permission_tip").hide();
								parent.parent.isDeploy = true;
							} catch (e) {
							}
							//关闭添加页面
							parent.FrmDialog.close();
						} else {
							parent.enableAll();
							//刷新父页面
							parent.location.reload();
							//关闭添加页面
							parent.FrmDialog.get("security").close();
						}
					}
				});
			} else {
				parent.enableAll();
			}
		}
	});
}

function searchPermission() {
	$secGridAdd.awsGrid("refreshDataAndView");
}

function changePermission() {
	$("#permissionName").keyup(function (event) {
		searchPermission();
	});
}

function changeCategroy() {
	$('#categoryName').on("change", function () {
		searchPermission();
	});
}

function initGrid() {
	var Dwidth = $(document).width() * 0.8;
	var memoWidth = Dwidth * 0.6 - 30 - 30;
	var obj = {
		width: Dwidth, //宽度设为100%
		sortable: false, //禁止排序
		height: $(window).height() - $(".awsui-toolbar").outerHeight() - 5,
		wrap: false, //单元格内容超出后内容隐藏显示
		scrollModel: {
			horizontal: false
		}, //是否开启水平滚动
		numberCellWidth: 30,
		bottomVisible: false,
		topVisible: false
		//		groupRow:true,
		// 		groupFileId:"secCategory"
	};
	//	obj.groupFormatter = function(groupName){
	//		return groupName;
	//	}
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
		width: 30
	}, {
		title: 权限组,
		width: Dwidth * 0.25,
		dataType: "string",
		dataIndx: "secGroup"
	}, {
		title: 分类,
		width: Dwidth * 0.15,
		dataType: "string",
		dataIndx: "secCategory"
	}, {
		title: 说明,
		width: memoWidth,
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
				data: 'sid=' + frmMain.sid.value + '&cmd=CLIENT_M_COMMON_SECURITYGROUP_JSON_DATA&id=' + frmMain.id.value + '&permissionType=' + frmMain.permissionType.value + '&type=SECURITY_ADD&permissionName=' + encodeURIComponent($("#permissionName").val()) + '&categoryName=' + encodeURIComponent($("#categoryName").val())
			};
		},
		getData: function (jsonData) {
			if (jsonData.msg != "")
				$.simpleAlert(jsonData.msg + 请选择权限组分类, "info", 2000);
			return {
				data: jsonData.data.data
			};
		}
	};
	$secGridAdd = $("#secGridAdd").awsGrid(obj);
	$secGridAdd.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		$secGridAdd.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
		var maxwidth = $(window).width() * 0.175 - 25;
		if ($("#selectCondition span[value='" + data[rowIndx].id + "']").length == 0) {
			var span = $("<span class='awsui-supertext-items' style='background-color:#ffffca;border:1px solid #dad55e;color:#333;padding-right: 20px;height:17px;line-height:17px'><span class='awsui-supertext-item' style='font-size:12px;display:inline-block;max-width:" + maxwidth + "px;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;'>" + data[rowIndx].secGroup + "</span><span class=\"awsui-iconfont close\" style='position:absolute;right:5px;font-size:10px;color:#333;'>&#59134;</span></span>");
			span.attr("value", data[rowIndx].id);
			$("#selectCondition").append(span);
			removeSpan();
		}
	});
	$secGridAdd.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		$secGridAdd.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
		$("#selectCondition span[value='" + data[rowIndx].id + "']").remove();
	});
	$secGridAdd.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (data[rowIndx].isSec) {
			check.attr("checked", null);
			evt.stopPropagation();
			return;
		}
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				$secGridAdd.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				$secGridAdd.awsGrid("selection", {
					type: 'row',
					method: 'add',
					rowIndx: rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
	$secGridAdd.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 || evt.keyCode != 9) {
			// 保存当前正在编辑的单元格
			$secGridAdd.awsGrid("saveEditCell");
		}
	});
	
	// 删除选中节点
	function removeSpan() {
		$("#selectCondition .close").off("click").on("click", function () {
			var value = $(this).parent().attr("value");
			$(".awsui-checkbox[value='" + value + "']").check("option", "checked", false);
			$(this).parent().remove();
			var rowIndx;
			var data = $secGridAdd.awsGrid("getData");
			for (var i = 0; i < data.length; i++) {
				if (data[i].id == value) {
					rowIndx = i;
					break;
				}
			}
			if (rowIndx != undefined) {
				$secGridAdd.awsGrid("selection", {type: 'row', method: 'remove', rowIndx: rowIndx});
			}
		});
	}
}
