$(window).ready(function() {
			initVUserMapGrid();
	});
var vUserMapGrid;
function refresh(){
vUserMapGrid.awsGrid("refreshDataAndView");
$.simpleAlert(已刷新, "info", 2000);
}
function initVUserMapGrid() {
	var Dwith=$("#center").width();
	var obj = {
		width :"99.8%",
		draggable:false,
		sortable:false,
		numberCellWidth: 30,
		roundCorners:false,
		height :  $(document).height()-$(".awsui-toolbar").height()-10,
		topVisible : false,
		bottomVisible : true,
		wrap : false, // 单元格内容超出后内容隐藏显示
		scrollModel : {
			horizontal : false
		}

	};

	obj.colModel = [
	{
		title : 分类名称,
		width :  Dwith/4,
		dataType : "string",
		dataIndx : "unitGroup"
	}, {
		title : 部门全路径,
		width : Dwith/4,
		dataType : "string",
		dataIndx : "departmentFullName"
	}, {
		title : 角色名称,
		width : Dwith/4,
		align : "center",
		dataType : "string",
		dataIndx : "roleName"
	}, {
		title : 是否管理者,
		width : Dwith/4,
		dataType : "string",
		align : "center",
		dataIndx : "isManager"
	}];
	obj.dataModel = {
		location : "remote",
		sorting : "remote",
		paging : "remote",
		dataType : "JSON",
		method : "GET",
		curPage : 1, // 当前页
		rPP : 50, // 页数
		sortDir : "up", // 排序规则
		filterIndx : "",
		filterValue : "",
		getUrl : function() {
			return {
				url : "./jd",
				data : 'sid='
						+frmMain.sid.value
						+ '&cmd=CONSOLE_M_ORG_V_USER_MAP_JSON&start=' + this.curPage
						+ "&limit=" + this.rPP+ "&user_id=" + frmMain.user_id .value
			};
		},
		getData : function(jsonArray) {
			return {
				data : jsonArray.data.data.data,
				totalRecords:jsonArray.data.data.totalRecords,
				curPage:jsonArray.data.data.curPage
			};
		}
	};
	vUserMapGrid = $("#center").awsGrid(obj);

	// 选中行的事件
	vUserMapGrid.on("awsgridrowselect", function(evt, ui) {
				var rowIndx = ui.rowIndx, data = ui.dataModel.data;
				data[rowIndx][1] = true;
				vUserMapGrid.awsGrid("refreshCell", {rowIndx : rowIndx,dataIndx : 1});
			});

	// 关闭选中行事件
	vUserMapGrid.on("awsgridrowunselect", function(evt, ui) {
				var rowIndx = ui.rowIndx, data = ui.dataModel.data;
				data[rowIndx][1] = false;
				vUserMapGrid.awsGrid("refreshCell", {rowIndx : rowIndx,dataIndx : 1});
			});

	// 单击单元格事件
	vUserMapGrid.on("awsgridcellclick", function(evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				vUserMapGrid.awsGrid("selection", {type : 'row',method : 'remove',rowIndx : rowIndx});
			} else {
				vUserMapGrid.awsGrid("selection", {type : 'row',method : 'add',rowIndx : rowIndx});
			}
			evt.stopPropagation();
			return false;
		}
	});
}
