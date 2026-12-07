$(document).ready(function () {
	initTeamMemberGrid();
	new LiveSearch('ext_member_user', document.getElementsByName('sid')[0].value);
	openAddr();
	$(".ui-grid-toolbar div .awsui-buttonedit-wrap").css("vertical-align", "middle");
});
var teamMemberGrid;

function initTeamMemberGrid() {
	var Dwith = $("#center").width();
	var obj = {
		width: "99.8%",
		draggable: false,
		sortable: false,
		numberCellWidth: 30,
		roundCorners: false,
		height: $(document).height() - $("#grid").height() - 120,
		topVisible: true,
		bottomVisible: true,
		wrap: false, // 单元格内容超出后内容隐藏显示
		scrollModel: {
			horizontal: false
		}
	};
	obj.toolbar = {
		cls: "ui-grid-toolbar",
		items: [{
			type: "<div style=''><input placeholder='" + 请选择或填写成员 + "' style='width:90%;' name='ext_member_user' id='ext_member_user' type='text' class='txt'/><button style='border-radius:0px;padding:0px 20px !important;position: absolute;' class='awsui-btn awsui-btn-danger' onclick=\"delTeamUser(frmMain,'CLIENT_M_ORG_TEAM_MEMBER_REMOVE');return false;\">" + 删除 + "</button></div>"
		}]
	};
	obj.colModel = [{
		title: "",
		dataIndx: 1,
		checkbox: true,
		cls: 'awsui-checkbox',
		id: "ck_parent",
		resizable: false,
		align: "center",
		editable: false,
		sortable: false,
		width: 30
	}, {
		title: 成员,
		width: Dwith / 4,
		dataType: "string",
		dataIndx: "name"
	}, {
		title: 部门名称,
		width: Dwith / 4,
		dataIndx: "departmentName"
	}, {
		title: 单位名称,
		width: Dwith / 4,
		dataIndx: "companyName"
	}, {
		title: 排序,
		width: Dwith / 8,
		align: "center",
		dataIndx: "orderby"
	}, {
		title: "",
		hidden: true,
		dataType: "string",
		dataIndx: "id"
	}];
	obj.dataModel = {
		location: "remote",
		sorting: "remote",
		paging: "remote",
		dataType: "JSON",
		method: "POST",
		curPage: 1, // 当前页
		rPP: 50, // 页数
		getUrl: function () {
			return {
				url: "./jd",
				data: 'sid=' + frmMain.sid.value + '&cmd=CLIENT_M_ORG_TEAMMEMBER_DATA_JSON&start=' + this.curPage + "&limit=" + this.rPP + "&teamId=" + frmMain.team_id.value
			};
		},
		getData: function (jsonArray) {
			return {
				data: jsonArray.data.data.data,
				totalRecords: jsonArray.data.data.totalRecords,
				curPage: jsonArray.data.data.curPage
			};
		}
	};
	if(typeof(isReadOnlyAppAuth) != 'undefined' && isReadOnlyAppAuth){
		obj.toolbar = undefined;
		obj.colModel.splice(0,1);
		obj.colModel.splice(4,1);
	}
	teamMemberGrid = $("#center").awsGrid(obj);
	// 选中行的事件
	teamMemberGrid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data, page = ui.dataModel.curPage;
		if (page > 1) {
			rowIndx = rowIndx - (page - 1) * 50;
		}
		data[rowIndx][1] = true;
		teamMemberGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	// 关闭选中行事件
	teamMemberGrid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data, page = ui.dataModel.curPage;
		if (page > 1) {
			rowIndx = rowIndx - (page - 1) * 50;
		}
		data[rowIndx][1] = false;
		teamMemberGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	// 单击单元格事件
	teamMemberGrid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				teamMemberGrid.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				teamMemberGrid.awsGrid("selection", {
					type: 'row',
					method: 'add',
					rowIndx: rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
};

/**
 * 添加小组人员
 * @return {Boolean}
 */
function addTeamUser() {
	frmMain.member_user.value = $('#ext_member_user').val();
	if (frmMain.member_user.value == '') {
		$.simpleAlert(成员帐户不允许为空, "info", 2000, {
			model: true
		});
		return false;
	}
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		data: {
			sid: frmMain.sid.value,
			cmd: 'CLIENT_M_ORG_TEAM_MANAGER_MEMBER_ADD',
			team_id: frmMain.team_id.value,
			member_user: frmMain.member_user.value
		},
		success: function (r) {
			teamMemberGrid.awsGrid("refreshDataAndView");
			parent.window.location = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_TEAM_OPEN&team_id=" + frmMain.team_id.value);
		}
	});
}

/**
 * 删除小组人员
 * @param {} form
 * @param {} mycmd
 * @return {Boolean}
 */
function delTeamUser(form, mycmd) {
	var selectionArray = teamMemberGrid.awsGrid("getSelectedRow");
	if (selectionArray.length > 0) {
		awsui.MessageBox.confirm(提示, 确定要删除吗, function () {
			var flag = true;
			var selectList = "";
			$(selectionArray).each(function (index, dom) {
				selectList += " " + dom.id;
			});
			if (selectList != '') {
				var arr = selectList.split(' ');
				arr.shift();
				// 去除第一个空格
				selectList = arr.join(' ');
			}
			awsui.ajax.request({
				url: './jd',
				method: 'POST',
				data: {
					sid: form.sid.value,
					cmd: mycmd,
					team_id: form.team_id.value,
					user_id: selectList
				},
				ok: function (r) {
					teamMemberGrid.awsGrid("refreshDataAndView");
					//parent.window.location = encodeURI("./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_ORG_TEAM_OPEN&team_id=" + form.team_id.value);
				}
			});
		});
	} else {
		$.simpleAlert(请选择要删除的记录, "info", 1000, {
			model: true
		});
	}
}

/**
 * 返回
 * @param {} form
 * @param {} mycmd
 * @return {Boolean}
 */
function back(form, mycmd) {
	form.cmd.value = mycmd;
	form.target = "_self";
	disableAll(form);
	form.submit();
	return false;
}

function execMyCommand2(form, teamMember_id, mycmd) {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: 'json',
		data: {
			sid: form.sid.value,
			cmd: mycmd,
			team_id: form.team_id.value,
			teamMemberId: teamMember_id
		},
		success: function (r) {
			$.simpleAlert(r.msg, r.result, 2000, {
				model: true
			});
			if (mycmd != 'CLIENT_M_ORG_TEAM_MEMBER_ARRORUP' && mycmd != 'CLIENT_M_ORG_TEAM_MEMBER_ARRORDOWN') {
				parent.window.location = encodeURI("./w?sid=" + form.sid.value + "&cmd=CLIENT_M_ORG_TEAM_OPEN&team_id=" + form.team_id.value);
			}
			teamMemberGrid.awsGrid("refreshDataAndView");
		}
	});
	return false;
}

function openAddr() {
	$("#ext_member_user").address({
		separator: " ",
		filter: {
			addressType:"user",
			isAdvMode:false,
			addressSetting: {
				isDisplayMap:false,
				choiceType:"multiple",
				isMapFormat: false
			}
		}
	});
}

