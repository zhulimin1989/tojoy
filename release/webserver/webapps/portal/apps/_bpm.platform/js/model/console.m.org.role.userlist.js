function execMyCommand(form, mycmd) {
	form.cmd.value = mycmd;
	form.target = "_self";
	form.submit();
	return false;
}

$(window).ready(function () {
	initRoleUserGrid();
});
var roleUserGrid;

function initRoleUserGrid() {
	var Dwith = $("#center").width();
	var title = 当前角色的人员;
	if (roleType == "1") {
		title = 当前岗位的人员;
	}
	var obj = {
		width: "99.7%",
		numberCellWidth: 30,
		roundCorners: false,
		height: $(document).height() - ($.browser.isFirefox ? 15 : 2),
		topVisible: true,
		title: title,
		bottomVisible: true,
		wrap: false, // 单元格内容超出后内容隐藏显示
		scrollModel: {
			horizontal: true
		}
	};
	obj.colModel = [{
		title: 人员,
		width: Dwith / 6,
		dataType: "string",
		dataIndx: "userName"
	}, {
		title: 部门名称,
		width: Dwith / 2,
		dataType: "string",
		dataIndx: "departmenFullName"
	}, {
		title: 单位名称,
		width: Dwith / 4,
		align: "center",
		dataType: "string",
		dataIndx: "companyName"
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
				data: 'sid='
					+ frmMain.sid.value
					+ '&cmd=CONSOLE_M_ORG_ROLE_USER_JSON&start=' + this.curPage
					+ "&limit=" + this.rPP + "&roleId=" + frmMain.roleId.value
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
	roleUserGrid = $("#center").awsGrid(obj);
	// 选中行的事件
	roleUserGrid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		roleUserGrid.awsGrid("refreshCell", {rowIndx: rowIndx, dataIndx: 1});
	});
	// 关闭选中行事件
	roleUserGrid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		roleUserGrid.awsGrid("refreshCell", {rowIndx: rowIndx, dataIndx: 1});
	});
	// 单击单元格事件
	roleUserGrid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				roleUserGrid.awsGrid("selection", {type: 'row', method: 'remove', rowIndx: rowIndx});
			} else {
				roleUserGrid.awsGrid("selection", {type: 'row', method: 'add', rowIndx: rowIndx});
			}
			evt.stopPropagation();
			return false;
		}
	});
};
