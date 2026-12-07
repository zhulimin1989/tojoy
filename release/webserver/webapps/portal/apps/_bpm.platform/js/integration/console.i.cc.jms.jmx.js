/**
 * add by zhangmeng
 * 2014-01-06
 */
$(document).ready(function() {
			buildGrid();

		})
function saveStore() {
	var properties = getGridProperties();
	if (properties === false) {
		return;
	}
	frmMain.properties.value = awsui.encode(properties);
	frmMain.cmd.value = "CONSOLE_I_CC_JMS_JMX_SAVE";
	frmMain.submit();
	return false;
}
var grid;

function buildGrid() {
    var obj = {
        width: "100%",
        numberCell: false,
        columnBorders: false,
        editable: true,
        flexHeight: true,
        topVisible: false,
        bottomVisible: false,
        sortable: false,
        wrap: false, // 单元格内容超出后内容隐藏显示
        scrollModel: {
            horizontal: false
        }

    };
    obj.colModel = [{
        title: "",
        dataIndx: 1,
        checkbox: true,
        cls: 'awsui-checkbox',
        id: "ck_parent",
        resizable: false,
        align: "center",
        sortable: false,
        width: 30,
        render: function(ui) {
            var rowData = ui.rowData;
            var dataIndx = ui.dataIndx;
            var val = rowData[dataIndx];
            str = "";
            if (val) {
                str = "checked='checked'";
            }
            return "<input  pid='ck_parent' " + str + " id='ck_" + ui.rowIndx + "' type='checkbox'/>";
        }
    }, {
        id: 'title',
        title: '属性',
        align: 'center',
        dataIndx: 'key',
        width: 200,
        editor: function(ui) {
            getKey(ui);
        },
        getEditCellData: saveMenuCell
    }, {
        title: '值',
        align: 'center',
        dataIndx: 'value',
        width: 200
    }];
    obj.dataModel = {
        data: gridData,
        location: "local",
        sorting: "local",
        paging: "local"
    };
    grid = $("#GridDIV").awsGrid(obj);

    // 选中行的事件
    grid.on("awsgridrowselect", function(evt, ui) {
        var rowIndx = ui.rowIndx,
            data = ui.dataModel.data;
        data[rowIndx][1] = true;
        grid.awsGrid("refreshCell", { rowIndx: rowIndx, dataIndx: 1});
    });

    // 取消选中行事件
    grid.on("awsgridrowunselect", function(evt, ui) {
        var rowIndx = ui.rowIndx,
            data = ui.dataModel.data;
        data[rowIndx][1] = false;
        grid.awsGrid("refreshCell", { rowIndx: rowIndx, dataIndx: 1 });
    });

    // 单击单元格事件
    grid.on("awsgridcellclick", function(evt, ui) {
        var rowIndx = ui.rowIndx,
            colIndx = ui.colIndx,
            column = ui.column,
            dataModel = ui.dataModel,
            data = dataModel.data;
        var check = ui.$td.find("input[type=checkbox]");
        if (column && column.dataIndx == 1) {
            if (data[rowIndx]["selectedRow"]) {
                grid.awsGrid("selection", { type: 'row', method: 'remove',rowIndx: rowIndx});
            } else {
                grid.awsGrid("selection", { type: 'row', method: 'add', rowIndx: rowIndx });
            }
            evt.stopPropagation();
            return false;
        }
    });
    // 保存
    grid.on("awsgridquiteditmode", function(evt, ui) {
        if (evt.keyCode != 27 || evt.keyCode != 9) {
            // 保存当前正在编辑的单元格
            grid.awsGrid("saveEditCell");
        }
    });

    function saveCell(ui) {
        var $cell = ui.$cell;
        return $cell.children().val();
    }
      function saveMenuCell(ui) {
        var $cell = ui.$cell;
        return $cell.children().find("input[type=text]").val();
    }
  function getKey(ui) {
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var dataCell = $.trim(data[rowIndx][colIndx]);
		$cell.append("<input style='width:85%;height:20px;border:0px;outline:none;' type='text' id='keys'>");
		$("#keys").val(dataCell);
		$("#keys").combobox({
					width : 320,
					source : cbbData  ,
					select : function() {
						$("#keys").focus();
					}
				});

	}
}
function addRecord() {
    var insertData = {
        key: '',
        value: ''
    };
    grid.awsGrid("addRow", insertData);
}

function deleteRecord() {
    var data = grid.awsGrid("getRows");
    if(data==null){
    	return false;
    }
    if (data.length < 1) {
        $.simpleAlert("请选择要删除的记录", "info", 1000, {
            model: true
        });
        return;
    } else {
        grid.awsGrid("deleteRows", data);
    }

}
function getGridProperties(){
	grid.awsGrid("quitEditMode");
	 var mapStore = grid.awsGrid("getEditData");
    if (mapStore == null) {
        return;
    }
	var arraySt = [];
	var count = mapStore.length;
	for(var i=0;i<count;i++){
		var arrayRc = [];
		var rc = mapStore[i];
		if(rc["key"]==""){
			  $.simpleAlert("第" + (i + 1)+ "行属性不能为空", "error",1000,{model:true});
			return false;
		}
		
		if(rc["value"]==""){
			  $.simpleAlert("第" + (i + 1)+ "行值不能为空", "error",1000,{model:true});
			return false;
		}
		arrayRc.push(rc["key"]);
		arrayRc.push(rc["value"]);
		arraySt.push(arrayRc);
	}
	return arraySt;
}
