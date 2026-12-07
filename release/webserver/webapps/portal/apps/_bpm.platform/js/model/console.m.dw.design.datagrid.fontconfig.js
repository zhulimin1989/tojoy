function openFontColorConfigDialog(fontColorValue, rowIndx, dataIndx,onlyNeedSetting, thiz) {
	grid = thiz || grid;
	fontColorValue = escape(fontColorValue);
	var buttons = [];
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
	} else {
		buttons.push({
			text: 确定,
			cls: "blue",
			handler: function () {
				var fontStr = '';
				var win = FrmDialog.get("dataGrid_FontSetting").win();
				var colWidth = win.document.getElementById('colWidth').value;
				if (colWidth.trim().length > 0) {
					fontStr = fontStr + '_colWidth{' + colWidth + '}colWidth_';
				}
				var colWidthUnits = win.document.getElementById('colWidthUnits').value;
				if (colWidthUnits.trim().length > 0) {
					fontStr = fontStr + '_colWidthUnits{' + colWidthUnits + '}colWidthUnits_';
				}
				var fontSize = win.document.getElementById('fontSize').value;
				if (fontSize.trim().length > 0) {
					fontStr = fontStr + '_fontSize{' + fontSize + '}fontSize_';
				}
				var fontColor = win.document.getElementById('fontColor').value;
				if (fontColor.trim().length > 0) {
					fontStr = fontStr + '_fontColor{' + fontColor + '}fontColor_';
				}
				var backgroundColor = win.document.getElementById('backgroundColor').value;
				if (backgroundColor.trim().length > 0) {
					fontStr = fontStr + '_backgroundColor{' + backgroundColor + '}backgroundColor_';
				}
				if (onlyNeedSetting) {
					FrmDialog.get("batchSettingByDialog").win().$("#datagrid_wg_value").val(fontStr);
					FrmDialog.close("dataGrid_FontSetting");
					return;
				}
				var rowData = grid.awsGrid("getRowData", rowIndx);
				rowData['COLUMN_FONTCOLOR'] = fontStr;
				grid.awsGrid("setEditData", rowData);
				grid.awsGrid("refreshCell", {
					rowIndx: rowIndx,
					dataIndx: dataIndx
				});
				FrmDialog.close();
			}
		});
	}
	buttons.push({
		text : 取消,
		handler : function() {
			FrmDialog.close("dataGrid_FontSetting");
		}
	});
	FrmDialog.open({
		height : 214,
		width : 333,
		url : "./w",
		buttons : buttons,
		data : {
			sid : document.getElementById('sid').value,
			cmd : "CONSOLE_M_DW_DESIGN_DATAGRID_FONTCONFIG_OPEN",
			fontStr : fontColorValue,
			processGroupId : document.getElementById('processGroupId').value
		},
		id : "dataGrid_FontSetting"
	});
}
