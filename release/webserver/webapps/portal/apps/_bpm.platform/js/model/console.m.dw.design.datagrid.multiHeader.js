$(document).ready(function() {
	multiHeader.setSelectColumn = function() {
		//需要实现获取字段数据方法
		var selectColumn = [];
		var data;
		if (!parent.grid) {
			data = getVueGridData();
		} else {
			data = parent.grid.awsGrid("option").dataModel.data;
		}
		for (var i = 0, size = data.length; i < size; i++) {
			//TODO 设置更多的参数支持
			var tlabel = getFieldValueByType(data[i], "COLUMN_LABEL") != getFieldValueByType(data[i], "COLUMN_FIELD") ? getFieldValueByType(data[i], "COLUMN_LABEL") : getFieldValueByType(data[i], "COLUMN_FIELD");
			var tfield = getFieldValueByType(data[i], "COLUMN_FIELD");
			selectColumn.push({
				iconFontColor:'',
				iconFontCode:'',
				columnType: getFieldValueByType(data[i], "COLUMN_DATATYPE"),
				text:tlabel,
				id:tfield,
				label:tlabel+'('+tfield+')',
				value:tfield
			});
		}
		return selectColumn;
	}
	multiHeader.init("multiHeaderTable");
});

function saveMultiHeader() {
	return multiHeader.getJson();
}

function getVueGridData() {
	var dwSettingTmp = parent.$doExec("getSetting");
	var dataView = dwSettingTmp.dataView;
	for (var i = 0; i < dataView.length; i++) {
		var item = dataView[i];
		if (item.id == dwViewId) {
			return item.datagrid.column;
		}
	}
}

var columnFieldMap = {
	"datatype": "COLUMN_DATATYPE",
	"COLUMN_DATATYPE": "datatype",
	"field": "COLUMN_FIELD",
	"COLUMN_FIELD": "field",
	"label": "COLUMN_LABEL",
	"COLUMN_LABEL": "label"
}

function getFieldValueByType(obj, name) {
	if (obj[name] == undefined) {
		return obj[columnFieldMap[name]];
	} else {
		return obj[name];
	}
}