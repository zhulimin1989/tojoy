var boGrid;
var columestore = [
  ['ENTITY',实体字段],
  ['VIRTUAL',虚拟字段]
];
//字段类型
var columntype = [['TEXT', 文本], ['NUMBER', 数值], ['DATE', 日期], ['BIGTEXT', 大文本]];
var isReadOnlyAppAuth = false;
try {
	if (parent.isReadOnlyAppAuth) {
		isReadOnlyAppAuth = true;
	}
} catch (e) {
}
$(document).ready(function(){
	if (isReadOnlyAppAuth) {
		$("#save").remove();
	}
	data = "sid=" + sessionId + "&cmd=CONSOLE_M_BO_DESIGN_MAP_GET_MAP_LIST_JSON&boDefId="+boDefId;
	//初始化grid
	initGrid();
})
function initGrid(){
	var editableFlag = true;
	if (isReadOnlyAppAuth) {
		editableFlag = false;
	}
	var obj = {
		width : "99.8%",
		roundCorners:false,
		flexWidth:false,
		height :  $(document).height()-$(".awsui-toolbar").height() - 14,
		bottomVisible : false,
		selectionModel : {
			type : "none",
			model : "single"
		},
		topVisible:false,
		scrollModel : {
			horizontal : false
		},
		numberCellWidth: 30,
		scrollModel:{
			horizontal:false,//是否启用水平滚动条
			vertical:true //是否启用竖直滚动条
		},//Grid滚动条的模式
		editable:true,//开启编辑模式的总开关
		editModel: { 
			clicksToEdit:1,//则可以编辑
			saveKey: '13' //保存数据的键盘按键
		}//编辑模式 
	};
	var saveCell = function (ui) {
		var $cell = ui.$cell;
		return $cell.children().val();
	}
	obj.colModel = [
	{
		title : "",
		checkbox : true,
		resizable : false,
		align : "center",
		width: 30,
		hidden: !editableFlag
	},
	{
		title : 分类,
		sortable : false,
		align : 'center',
		width : 80,
		dataIndx : 'MAP_TYPE',
		editable:false,
		render : function (ui){
			var record = ui.rowData;
			var dataIndx = ui.dataIndx;
			var value = record[dataIndx];
			for (var i = 0; i < columestore.length; i++) {
				if(value == columestore[i][0]){
					return columestore[i][1];
				}
			}
		}
	}
	,{
		title : 名称,
		sortable : false,
		width : 150,
		editable:false,
		dataIndx : 'FIELD_NAME'
	}, {
		title : 标题,
		align : 'left',
		dataIndx : 'FIELD_TITLE',
		sortable : false,
			editable: editableFlag,
		editor:function(ui){initTextField(ui);},                          
        getEditCellData: saveCell,
		width : 150,
		render : renderText
	}, {
		title : 类型,
		align : 'center',
		dataIndx : 'FIELD_TYPE',
		sortable : false,
		editable:false,
		width : 60,
		render : function (ui){
			var record = ui.rowData;
			var dataIndx = ui.dataIndx;
			var value = record[dataIndx];
			for (var i = 0; i < columntype.length; i++) {
				if(value == columntype[i][0]){
					return columntype[i][1];
				}
			}
		}		
	}, {
		title : 长度,         
		align : 'center',
		dataIndx : 'FIELD_LENGTH',
		sortable : false,
			editable: editableFlag,
		width : 60
	}, {
		title : 允许空,
		sortable : false,
		align : 'center',
		width : 50,
		editable:false,
		dataIndx : 'FIELD_NULLABLE',
			render: renderNotNull
	},
	{
		title : 默认值,
		sortable : false,
		align : 'left',
		width : 150,
		dataIndx : 'FIELD_DEFAULT',
		editable:false,
		hidden :true
	},
	{
		title : 有效性,
		sortable : false,
		align : 'center',
		width : 50,
		editable:false,
		dataIndx :'SET_VALIDATE',
		render :renderCheckBox,
		hidden :true
		
	},
	{
		title : 'UI' + 组件,
		sortable : false,
		align : 'left',
		width : 180,
		editable:false,
		dataIndx : 'DISPLAY_TYPE',
		render :renderIcon,
		hidden :false
	},
	{
		title : 允许显示,
		sortable : false,
		align : 'center',
		width : 70,
		editable:false,
		dataIndx : 'ISDISPLAY',
		render :renderCheckBox,
		hidden :true
	},
	{
		title : 允许编辑,
		sortable : false,
		align : 'center',
		width : 70,
		editable:false,
		dataIndx : 'ISMODIFY',
		render :renderCheckBox,
		hidden :true
	},
	{
		title : 允许插入,
		sortable : false,
		align : 'center',
		width : 70,
		editable:false,
		dataIndx : 'ISCOPY',
		render :renderCheckBox,
		hidden :true
	},
	{
		title : 'UUID',
		sortable : false,
		align : 'center',
		width : 280	,
		editable:true,
		dataIndx : 'UUID',
		render:function(ui){
			var record = ui.rowData;
	        var dataIndx = ui.dataIndx;
	        var value = record[dataIndx];
	        return "<span style='font-family: \"Courier New\";'>"+value+"</span>";			
		},
		editor:function(ui){
			var $cell = ui.$cell,data = ui.data,rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			$cell.append("<input id='id' readonly=true class='aws-grid-editor-default' type='text' value='"+dataCell+"'>");
		},
		getEditCellData:function(ui){
			var $cell = ui.$cell,data = ui.data,rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var record = boGrid.awsGrid("getRowData", rowIndx);
			return record['id'];
		}
	},
	{
		title : 'id',
		sortable : false,
		align : 'left',
		width : 70,
		dataIndx : 'id',
		editable:false,
		hidden :true
	},
	{
		title : 'VALIDATETYPE',
		sortable : false,
		align : 'left',
		width : 70,
		dataIndx : 'VALIDATETYPE',
		editable:false,
		hidden :true
	},
	{
		title : 'VALIDATEERR',
		sortable : false,
		align : 'left',
		width : 70,
		dataIndx : 'VALIDATEERR',
		editable:false,
		hidden :true
	},
	{
		title : 'VALIDATETIP',
		sortable : false,
		align : 'left',
		width : 70,
		dataIndx : 'VALIDATETIP',
		editable:false,
		hidden :true
	},
	{
		title : 'VALIDATERULE',
		sortable : false,
		align : 'left',
		width : 70,
		dataIndx : 'VALIDATERULE',
		editable:false,
		hidden :true
	},
	{
		title : 'rowid',
		sortable : false,
		align : 'left',
		width : 70,
		dataIndx : 'rowid',
		editable:false,
		hidden :true
	}
	];
	obj.dataModel = {
		location : "remote",
		sorting : "remote",
		method : "GET",
		dataType:"TEXT",
		sortDir : "up", // 排序规则
		getUrl : function() {
			return {
				url : './jd',
				data: data
			};
		},
		getData : function(dataJSON) {
			var result = awsui.decode(dataJSON);	
			return {
				data : result
			};
		}
	};
	boGrid = $("#AWS_MetaData_Map_Grid").awsGrid(obj);

	//行双击事件
	boGrid.awsGrid({
		cellClick: function( event, ui ) {
			cellClick(event,ui)
		}
	});
	boGrid.on("awsgridrowselect", function (evt, ui) {            
		var rowIndx = ui.rowIndx,
		data = ui.dataModel.data;
		data[rowIndx][1] = true;
		boGrid.awsGrid("refreshCell", { rowIndx: rowIndx, dataIndx: 1 });		          
	});
	boGrid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx,
		data = ui.dataModel.data;
		data[rowIndx][1] = false;
		boGrid.awsGrid("refreshCell", { rowIndx: rowIndx, dataIndx: 1 });
	});
	boGrid.on("awsgridcellclick", function(evt, ui){
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx,column = ui.column, dataModel = ui.dataModel,data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		 if (column && column.dataIndx == 1) {
			 if(data[rowIndx]["selectedRow"]){
				 boGrid.awsGrid("selection", { type: 'row', method: 'remove', rowIndx: rowIndx });
			 }else{
				 boGrid.awsGrid("selection", { type: 'row', method: 'add', rowIndx: rowIndx });
			 }
			 evt.stopPropagation();
			 return false;
		 }
	});
	//退出编辑状态时的事件(修改显示)
	boGrid.on("awsgridquiteditmode", function (evt, ui) {		   	 
	    //不按Esc 或者  Tab 	   	  	
		if (evt.keyCode != 27 || evt.keyCode != 9) {	           
		   //保存当前正在编辑的单元格
		   boGrid.awsGrid("saveEditCell");	          	                     
		}      
	});
}
//刷新grid
function loadGridData() {
	DM = boGrid.awsGrid("option", "dataModel");
	boGrid.awsGrid("refreshDataAndView");
}
//注册一行
function insertRow(){
	DM = boGrid.awsGrid("option", "dataModel");
	var count = DM.data.length;
	var newRowData = {FIELD_NAME: '', FIELD_TITLE: '', FIELD_TYPE: 'TEXT', FIELD_LENGTH: '',FIELD_NULLABLE:'true',FIELD_DEFAULT:'',/*SET_VALIDATE:'true',*/DISPLAY_TYPE:'AWSUI.Text',ISDISPLAY:'true',ISMODIFY:'true',ISCOPY:'false',MAP_TYPE:'ENTITY',UUID:'',rowid:''};
	boGrid.awsGrid("addRow", newRowData,'bottom');
}
function saveGrid(){
	boGrid.awsGrid("quitEditMode");
	var m = boGrid.awsGrid("getEditData");
	if (m==null || m.length == 0) {		
		$.simpleAlert(没有修改数据, "info", 2000);
		return false;
	}
	var bindDataStr1 = getGridData();
	if (bindDataStr1 == false) {
		//boGrid.awsGrid("clearEditData");
		//boGrid.awsGrid("");
		return false;
	}
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		dataType: 'json',
		data : {
			sid : sessionId,
			cmd : 'CONSOLE_M_BO_DESIGN_MAPS_SAVE',
			boDefId : boDefId,
			data : bindDataStr1
		},
		success : function(r) {
			var msg = r.msg;
			if (r.result != 'ok') {
				var msg1 = msg.substring(0, msg.indexOf(错误原因 + ':'));
				var msg2 = msg.substring(msg.indexOf(错误原因 + ':'));
				awsui.MessageBox.alert(提示, 表格中的下列数据没有保存成功 + "：<br/>"+msg1+"<br/>"+msg2);
				reloadGrid();
			} else {
				//清除编辑状态
				boGrid.awsGrid("clearEditData");
				reloadGrid();
			}
		}
	});
}
function getGridData() {	
	var m = boGrid.awsGrid("option", "dataModel").data;
	var bindDataStr1 = [];
	for (var i = 0, len = m.length; i < len; i++) {
		var rec = m[i];
		if (!validataRowValue(rec)) {
			return false;
		}
		var bindData = {};
		for(fieldName in rec){
			//跳过第二列checkbox字段
			if(fieldName=='1' || fieldName=='selectedRow'){
				continue;
			}
			if (fieldName != '') {
				var cellValue = rec[fieldName];
				if (!validataCellValue(fieldName, cellValue)) {
					return false;
				}
				if (String.valueOf(cellValue) != '') {
					bindData[fieldName] = cellValue;
				}
			}
		}
		bindDataStr1.push(bindData);
	}
	return awsui.encode(bindDataStr1);
}

//特殊字符显示问题
function renderText(ui){
	var record = ui.rowData;
	var dataIndx = ui.dataIndx;
	var value = record[dataIndx];
	var v= $('<div/>').text(value).html();
	return v;
}

function validataCellValue(f, v) {	
	if (f == "FIELD_TITLE" && v.indexOf("-") > -1 && v.indexOf("[") > -1 && v.indexOf("]") > -1) {		
		$.simpleAlert(标题不允许包含减号, "info", 2000);
		return false;
	}
	
	if (f == "FIELD_TITLE" && !validateLengthAndSpace(标题, v, 50, false, false)) {		
		return false;
	}
	return true;
}
function validataRowValue(rec) {
	fieldType_value = rec["FIELD_TYPE"];
	fieldLength_value = rec["FIELD_LENGTH"];
	var fieldTitle_value=rec["FIELD_TITLE"];
	if(fieldTitle_value=='' || fieldTitle_value.trim().length == 0){		
		$.simpleAlert(标题不能为空, "info", 2000);
		return false;
	}
	if (fieldType_value == 'TEXT') {
		if (fieldLength_value == "0") {			
			$.simpleAlert(长度必须大于 + "0", "info", 2000);
			return false;
		}
		if(!(/(^\d+$)|(^\d+,?\d$)/.test(fieldLength_value))){			
			$.simpleAlert(长度必须是数值类型, "info", 2000);
			return false;
		}
		if (!validateLengthAndSpace(长度, fieldLength_value, 6)) {
			return false;
		}		
	}
	if (fieldType_value == 'NUMBER') {
		if (fieldLength_value == "0") {			
			$.simpleAlert(长度必须大于 + "0", "info", 2000);
			return false;
		}
		if (fieldLength_value.indexOf(",") > 0) {
			if (parseInt(fieldLength_value.substring(0, fieldLength_value.indexOf(","))) > 200) {				
				$.simpleAlert(长度不能超过 + "200", "info", 2000);
				return false;
			}
		} else {
			if (isNaN(fieldLength_value)) {				
				$.simpleAlert(长度需要一个数值除英文半角逗号不能出现其他字符, "info", 2000);
				return false;
			}
			if (parseInt(fieldLength_value) > 200) {				
				$.simpleAlert(长度不能超过 + "200", "info", 2000);
				return false;
			}
		}
	}	
	return true;
}

//初始化文本
function initTextField(ui){
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
	var dataCell = $.trim(data[rowIndx][colIndx]);
	$("<input class='aws-grid-editor-default' type='text'>").appendTo($cell).val(dataCell);
}

//列表图标配置
function renderIcon(ui) {
	var record = ui.rowData;
	var dataIndx = ui.dataIndx;
	var value = record[dataIndx];
	var ui = uiList[value];
	if (ui) {
		var iconUrl = ui.iconUrl;
		var title = ui.title;
		if (ui == undefined) {
			return "<img src=../apps/_bpm.platform/img/model/def.gif align='absmiddle'> " + value;
		} else {
			return "<img src=" + iconUrl + " align='absmiddle'> " + title;
		}
	}
	return UI组件无效;
}
function deleteRow() {
	var info=确定要删除选定的记录吗 ;
	if($('#boDefId').value==0){			
		info=确定要删除选定的记录吗;
	}else{
		var rows = boGrid.awsGrid( "getSelectedRow");
		//有选中的但是都没有uuid 即没有有效数据
		var m=boGrid.awsGrid("getEditData");
		var ss = m.length;
		if(ss>0){
			info=info+执行删除操作会导致未保存的数据丢失是否执行删除操作 ;
		}
	}
	if (rows!=null && rows.length >0) {
		awsui.MessageBox.confirm(提示, info, function() {
			var rows = boGrid.awsGrid( "getSelectedRow");
			var selectedKeys = [];
			//如果选中的行没有uuid则删除时不与服务器通信
			for(i=0;i<rows.length;i++){
				if(rows[i].UUID!=''){
					selectedKeys.push(rows[i].UUID);			
				}else{
					boGrid.awsGrid("deleteRows", rows[i]);
				}
			}
			selectedKeys = awsui.encode(selectedKeys);
			awsui.ajax.request({
				url : './w',
				method : 'POST',
				dataType: 'json',
				data : {
					sid : sessionId,
					cmd : 'CONSOLE_M_BO_DESIGN_MAP_REMOVE',
					boDefId : boDefId,
					mapId : selectedKeys
				},
				success : function(r) {
					var msg = r.msg;
					if (r.result != 'ok') {						
						$.simpleAlert(msg.substring(2), r.result, 2000);
						return false;
					}
					reloadGrid();
				}
			});
		});
	} else {
		awsui.MessageBox.alert(提示, 请选择要删除的记录);
	}
}
function openTemplateWin() {
	var waiturl = "../commons/wait.htm";
	var url = encodeURI( "./w?sid=" + sessionId
				+ "&cmd=CONSOLE_M_BM_TEMPLATE_PAGE&boDefId=" + boDefId
				+ "&templateType=bofield");
	var buttons =[
		{text:确定,cls:"blue",handler:function(){
			var childwin = FrmDialog.win();
			var form = childwin.document.frmMain;
			var selectedKeys = form.selectedKeys.value;
			if (selectedKeys == "") {
				awsui.MessageBox.alert(提示,请选择字段信息);
				return;
			} else {
				awsui.ajax.request({
					url : './w',
					method : 'POST',
					data : {
						sid : sessionId,
						cmd : 'CONSOLE_M_BO_DESIGN_MAP_CREATETEMPLATEVALUE',
						boDefId : boDefId,
						templateList : selectedKeys
					},
					success : function(response, options) {
						var array = awsui.decode(response);
						for (var i = 0; i < array.length; i++) {
							boGrid.awsGrid("addRow", array[i],'bottom');
						}
						closeDialog();
					}
				});
			}
		}},
		{text:关闭,cls:"blue",handler:closeDialog}
	]
	openDialog(500,300,从模板中组合,waiturl,buttons);
	FrmDialog.win().location.href = url;
}

function renderNotNull(ui){
	  return renderCheckBox(ui);
}

function renderCheckBox(ui){
	var record = ui.rowData;
	var dataIndx = ui.dataIndx;
	var value = record[dataIndx];
	var rowIndx = ui.rowIndx;
	var colIndx = ui.colIndx;
	if (value == "true" || value == true) {
		return "<input " + (isReadOnlyAppAuth ? "disabled" : "") + " style='margin-top:3px' type='checkbox' checked=checked onclick=changeCheckValue(this," + rowIndx + ",'" + dataIndx + "')></input>";
	} else {
		return "<input " + (isReadOnlyAppAuth ? "disabled" : "") + " style='margin-top:3px' type='checkbox' onclick=changeCheckValue(this," + rowIndx + ",'" + dataIndx + "')></input>";
	}
}
//选中行
function selectionRow(index){
	//清除上一次的选中
	boGrid.awsGrid("setSelection", null);
	boGrid.awsGrid("setSelection", { rowIndx:index} );
0}
//刷新grid
function reloadGrid() {
	boGrid.awsGrid("refreshDataAndView");
}
function changeCheckValue(obj,rowIndex,dataIndx){
	var rowData = boGrid.awsGrid( "getRowData", rowIndex);
    if($(obj).is(":checked")){
        rowData[dataIndx] = true;
    }else{
        rowData[dataIndx] = false;
    }
    boGrid.awsGrid("setEditData", rowData);
}
function changeSelect(obj,rowIndex,dataIndx){
	var rowData = boGrid.awsGrid( "getRowData", rowIndex);
	if(dataIndx=='FIELD_TYPE'){
		if (obj.value == "DATE") {
			rowData["FIELD_LENGTH"] = "0";
			rowData["DISPLAY_TYPE"] = "AWSUI.Date";
		} else if (obj.value == "BIGTEXT") {
			rowData["FIELD_LENGTH"] = "2000";
			rowData["DISPLAY_TYPE"] = "AWSUI.HTMLEditor";
		} else if (obj.value == "NUMBER") {
			rowData["DISPLAY_TYPE"] = "AWSUI.Number";
			rowData["FIELD_LENGTH"] = "";
		} else if (obj.value == "TEXT"){
			rowData["DISPLAY_TYPE"] = "AWSUI.Text";
			rowData["FIELD_LENGTH"] = "";
		}
	}
	boGrid.awsGrid("setEditData", rowData);
	boGrid.awsGrid( "refreshCell", { rowIndx: rowIndex, dataIndx: 'DISPLAY_TYPE' } );
	boGrid.awsGrid( "refreshCell", { rowIndx: rowIndex, dataIndx: 'FIELD_LENGTH' } );
}
function openDialog(width,height,title,url,buttons){	
	FrmDialog.open({
		width:width,height:height,title:title,
		url:url,buttons:buttons,
		data:{}
	});
}
function closeDialog(){
	FrmDialog.close();
}
function openUIConfig(sessionId, boDefId, mapId, componentId, fieldTitle,fieldName, rowIndx) {
	var dialogTitle = fieldName + '(' + fieldTitle + ')';
	var url = encodeURI('./w?sid=' + sessionId
				+ '&cmd=CONSOLE_M_BO_DESIGN_DISPLAY_OPEN&boDefId=' + boDefId
				+ '&mapId=' + mapId + '&componentId=' + componentId);
	parent.AWS_MetaData_Page_1 = window;
	parent.openUIConfigDialog(dialogTitle,url, rowIndx, boGrid.awsGrid("option").dataModel.data.length, boGrid);
}
function cellClick(event,ui) {
	var rowIndx = ui.rowIndx;
	if (ui.dataIndx == 'DISPLAY_TYPE') {
		var record = ui.dataModel.data[rowIndx]
		var rowid = record['rowid'];
		if (rowid <= 0) {			
			$.simpleAlert(请保存表格中的数据, "info", 2000);
			return false;
		}
		openUIConfig(sessionId, boDefId, record['rowid'], record['FIELD_TYPE'], record['FIELD_TITLE'], record['FIELD_NAME'], rowIndx);
	}else if(ui.dataIndx == 'SET_VALIDATE'){
		var record = ui.dataModel.data[rowIndx]
		var rowid = record['rowid'];
		if (rowid <= 0) {			
			$.simpleAlert(请保存表格中的数据, "info", 2000);
			return false;
		}
		openSetValidate(sessionId, boDefId, record['rowid']);
	}
}
function openSetValidate(sessionId, boDefId, mapId) {	
	var waiturl = "../commons/wait.htm";
	var url = encodeURI('./w?sid=' + sessionId
				+ '&cmd=CONSOLE_M_BO_DESIGN_SETVALIDATE_OPEN&boDefId=' + boDefId
				+ '&mapId=' + mapId);
	var buttons =[
		{text:确定,cls:"blue",handler:function(){
				var childwin = FrmDialog.win();
				var form = childwin.document.frmMain;
				if(!childwin.check()){
					return;
				}
    	  		
	          	awsui.ajax.request({
	              url : './w',
	              method : 'POST',
				  dataType:'json',
	              data : {
	                sid : form.sid.value,
	                cmd : 'CONSOLE_M_BO_DESIGN_SETVALIDATE_SAVE',
	                boDefId:boDefId,
	                mapId:form.mapId.value,
	                validateType: form.validateType.value,
	                validateTip : form.validateTip.value,
	                validateRule : childwin.getRule(),
	                validateErr: form.validateErr[0].checked?0:1
	              },
	              success : function(r, options) {
						var msg = r.msg;
						if (r.result!='ok') {
							awsui.MessageBox.alert(保存失败,可能包含非法字符或其他原因造成详细可查询日志);
							return false;
						}
						$.simpleAlert(有效性设置成功,"ok", 2000);
						reloadGrid();
	              }
	            });
		}},
		{text:关闭,cls:"blue",handler:closeDialog}
	]
	openDialog(600,400,数据有效性,waiturl,buttons);
	FrmDialog.win().location.href = url;
}
