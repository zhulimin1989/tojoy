$(function () {
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		$(".ccsavebtn,.ccleftbtn").remove();
	}
});
function saveStore(){
	parent.saveCC(window, function(r, oid) {
		parent.$('#' + parent.serviceid)[0].contentWindow.loadCCList();
		var oid = $("#id").val();
		if (oid == null || oid == "") {
			var id = r.data.id;
			var setting = {
				item: {
					title: $("#name").val(),
					index: r.data.id,
					type: "iframe"
				},
				contextMenu: true,
				contextMenuTarget: "contextMenu1",
				close: true
			};
			var url = "./w?sid=" + parent.document.getElementById("sid").value + "&cmd=CONSOLE_I_CC_DESIGN_OPEN&operat=edit&id=" + id;
			if (!parent.ccTabs.existsTab(id)) {// 如果tab不存在创建新的tab
				html = $("<iframe index='" + id + "' frameborder='0' height='100%' width='100%' class='awsui-layout-iframe' src='" + url + "'></iframe>").appendTo(parent.ccTabs.tabObj.parent().find(".awsui-tabs-panel"));
				parent.ccTabs.addTab(setting);
			}
			parent.ccTabs.closeTab("NewCompTab");
		} else {
			location.reload();
		}
	});
}

function htmlEscape(text) {
	return text.replace(/[<>"&]/g, function (match, pos, originalText) {
		switch (match) {
			case "<":
				return "&lt;";
			case ">":
				return "&gt;";
			case "&":
				return "&amp;";
			case "\"":
				return "&quot;";
		}
	});
}

function testConnect() {
	awsui.ajax.request({
		url : './jd',
		loading : true,
		method : 'POST',
		data : {
			sid :  parent.document.getElementById("sid").value,
			cmd : 'CONSOLE_I_CC_DESIGN_TESTCONNECT',
			type : $("#type").val(),
			id : $("#id").val(),
			profile : getProfile()
		}
	})
}

/**
 * 判断s是否负数
 * @param s
 * @return
 */
function positive(s){
	var patrn=/^[0-9]*[1-9][0-9]*$/;
	if (!patrn.exec(s)) return false;
	return true;
}

/**
 * 生成自定义属性网格
 * @param gid
 * @param data
 * @return
 */
function buildGrid(id, gdata, gridPs, keys, gridKeySel) {
	var grid = id;
	var hiddenFlag = false;
	var editableFlag = true;
	if (typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth) {
		hiddenFlag = true;
		editableFlag = false;
	}
	var obj = {
		columnBorders : false,
		editable : true,
		flexWidth: false,
		height:120,
		topVisible : false,
		bottomVisible : false,
		sortable : false,
		scrollModel : {
			autoFit : true
		}
	};
	var keyW = 150;
	var valueW = 270;
	valueW = $("#" + id).width() - keyW - 85 - 22;
	var colKey = {
		id : 'title',
		title : '键',
		align : 'left',
		dataIndx : 'key',
		width: keyW,
		editable: editableFlag
	}
	var colVal = {
		title : '值',
		align : 'left',
		dataIndx : 'value',
		width: valueW,
		editable: editableFlag
	}
	if (gridKeySel != null && gridKeySel != undefined) {
		function initSelectField(ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			//$("<input id='ccgkeyinput' style='height:20px;border:0px;outline:none;width:100%;' type='text'>").appendTo($cell).val(dataCell);
			$("<select id='ccgkeyselect' style='height:20px;border:0px;outline:none;width:100%;'></select>").appendTo($cell).val(dataCell);
		}
		
		colKey.editor = function (ui) {
			initSelectField(ui);
			var atObj = ui.$cell.find("select");
			var sel2opt = {
				data: gridKeySel,
				multiple: false,
				tags: true,
				width: atObj.width()
			};
			atObj.select2(sel2opt);
		}
		colKey.getEditCellData = function (ui) {
			var $cell = ui.$cell;
			var value = ui.$cell.find("select").val();
			return value;
		}
	} else if (keys != null && $.isArray(keys)) {
		function initTextField(ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			$("<input id='ccgkeyinput' style='height:20px;border:0px;outline:none;width:100%;' type='text'>").appendTo($cell).val(dataCell);
		}
		
		colKey.editor = function(ui) {
			initTextField(ui);
			var atObj = ui.$cell.find("input");
			var options = {
				width: atObj.width(),
				height: atObj.height(),
				menuMaxHeight: 180,
				multiple: false,
				placeholder: "请选择属性"
			};
			options.data = keys;
			atObj.combobox(options);
		}
		colKey.getEditCellData = function(ui) {
			var $cell = ui.$cell;
			var value = ui.$cell.find("input").val();
			return value;
		}
	}
	var objColModel = [];
	objColModel.push({
		title: "",
		dataIndx: 1,
		checkbox: true,
		cls: 'awsui-checkbox',
		id: "ck_parent",
		resizable: false,
		align: "center",
		sortable: false,
		width: 30,
		hidden: hiddenFlag
	});
	objColModel.push(colKey, colVal);
	obj.colModel = objColModel;
	obj.dataModel = {
		data : gdata == null || gdata == "" ? [] : gdata
	};
	var newObj = {};
	$.extend(newObj, obj, gridPs || {});
	grid = $("#" + id).awsGrid(newObj);
	// 单击单元格事件
	grid.on("awsgridcellclick", function(evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				grid.awsGrid("selection", {type : 'row',method : 'remove',rowIndx : rowIndx});
			} else {
				grid.awsGrid("selection", {type : 'row',method : 'add',rowIndx : rowIndx});
			}
			evt.stopPropagation();
			return false;
		}
		var cks = $(".aws-grid-cell").find("input[type=checkbox]");
		cks.off("click").on("click", function () {
			deleteCheckEvent(cks);
		});
	});
	grid.on("awsgridrowselect", function (evt, ui) {
		var cks = $("#" + id).find(".aws-grid-cell").find("input[type=checkbox]");
		deleteCheckEvent(id, cks);
	});
	grid.on("awsgridrowunselect", function (evt, ui) {
		var cks = $("#" + id).find(".aws-grid-cell").find("input[type=checkbox]");
		deleteCheckEvent(id, cks);
	});
	// 保存
	grid.on("awsgridquiteditmode", function(evt, ui) {
		if (evt.keyCode != 27 || evt.keyCode != 9) {
			// 保存当前正在编辑的单元格
			grid.awsGrid("saveEditCell");
		}
	});
	
	function deleteCheckEvent(id, cks) {
		var selectItem = 0;
		cks.each(function () { // 如果一列只有一个选项，则隐藏label，并且居中显示
			if ($(this).prop('checked')) {
				selectItem++;
			}
		});
		if (selectItem > 0) {
			$("#" + id).parent().find(".showoncheckcls").show();
		} else {
			$("#" + id).parent().find(".showoncheckcls").hide();
		}
	}
	
	function saveCell(ui) {
		var $cell = ui.$cell;
		var value = $cell.children().val();
		return value;
	}
	
	return grid;
}
function addRecord(id){
	id = id == null ? "diyGrid" : id;
	var insertData = {
		key : '',
		value : ''
	};
	$("#" + id).awsGrid("addRow", insertData, 'bottom');
}
function deleteRecord(id){
	id = id == null ? "diyGrid" : id;
	var data = $("#"+id).awsGrid("getRows");
	if(data.length < 1){
		$.simpleAlert("请选择要删除的记录", "info",1000,{model:true});
		return;
	}else{
		$("#"+id).awsGrid("deleteRows", data);
	}
}
/**
 * 获得自定义属性json值
 * @return
 */
function getDiyData(id){
	if(id==null || id == 'undefined'){
		id="diyGrid";
	}
	$("#"+id).awsGrid("quitEditMode");
	var datas = $("#"+id).awsGrid("option").dataModel.data;
	if (datas == null) {
		return false;
	}
	var arraySt = [];
	for (var i = 0; i < datas.length; i++) {
		var key = datas[i]['key']
		var o = {
			"key": key,
			"value" : datas[i]['value']
		};
		arraySt.push(o);
	}
	return arraySt;
}

//转义字符，替换　
function replaceHtml(str) {
	//var RexStr = /\<|\>|\"|\'|\&/g  ; //emoji 需要显示所以去掉&
	var RexStr = /\<|\>|\"|\'/g;
	str = str.replace(RexStr, function (MatchStr) {
		switch (MatchStr) {
			case "<":
				return "&lt;";
				break;
			case ">":
				return "&gt;";
				break;
			case "\"":
				return "&quot;";
				break;
			case "'":
				return "&#39;";
				break;
			/*
		case "&":
				return "&amp;";
			break;
			*/
			default:
				break;
		}
	});
	return str;
}

function scrollbarWidth() {
	var w1, w2, outer, inner;
	outer = document.createElement('div');
	inner = document.createElement('div');
	outer.appendChild(inner);
	outer.style.display = 'block';
	outer.style.position = 'absolute';
	outer.style.width = '50px';
	outer.style.height = '50px';
	outer.style.overflow = 'hidden';
	inner.style.height = '100px';
	inner.style.width = 'auto';
	document.body.appendChild(outer);
	w1 = inner.offsetWidth;
	outer.style.overflow = 'scroll';
	w2 = inner.offsetWidth;
	if (w1 === w2) {
		w2 = outer.clientWidth;
	}
	document.body.removeChild(outer);
	return w1 - w2;
}

