var relationGrid;
var updateGrid;
var url = '';

$(document).ready(function(){
	
	url = encodeURI('./w?sid=' + $("#sid").val()+ '&cmd=CONSOLE_M_BO_DESIGN_RELATION_DATA&dtype=r&keyId=' + $("#relationId").val())+"&fieldName=";
	
	if($("#relationId").val() != ""){
	   $("#keyGridToolbar").hide();
	}
	
	if($("#relationId").val() != "" && $("#constrainttype").val() == 0){
		
	}else{
		$("#tr9").hide();
	}
	initGrid();
	createUpdateGrid();
	setVA();
	document.onclick=function(e){
		  var event = e || window.event;
		  var ele = event.srcElement || event.target;
		  if(ele.id!='pname' && ele.id != "fname" ){//鼠标点击的范围不在指定范围内
			  hidePopMenu();
		  }
	}
});
function initGrid(){
	var edit = $("#relationId").val() == "";
	var obj = {
		title : 关系映射,
		width :510,
		height : 100,
		bottomVisible : false,
		topVisible : false,
		wrap : false, // 单元格内容超出后内容隐藏显示
		scrollModel : {
			horizontal:false,
			vertical:true
		},
		selectionModel:{type:"none"},
		numberCell: false,
		editable: edit,
		roundCorners:false,
		editModel: { 
			clicksToEdit:1,//则可以编辑
			saveKey: '13' //保存数据的键盘按键
		}//编辑模式 
	};	
	
	obj.colModel = getKeyGridColModel(edit);
	obj.dataModel = {
		location: "remote",
		method : "GET",
		getUrl : function() {
			return {
				url : url
			};
		},
		getData : function(dataJSON) {
			var result = awsui.decode(dataJSON);
			return {
				data : result
			};
		}
	};
	relationGrid = $("#keyGrid").awsGrid(obj);	
	//退出编辑状态时的事件(修改显示)
	relationGrid.on("awsgridquiteditmode", function (evt, ui) {		   	 
	       //不按Esc 或者  Tab 	   	  	
	       if (evt.keyCode != 27 || evt.keyCode != 9) {	           
	       	   //保存当前正在编辑的单元格
	           relationGrid.awsGrid("saveEditCell");	          	                     
	       }	                      
	   });
	   
	   //选中行的事件
	  relationGrid.on("awsgridrowselect", function (evt, ui) {            
	       var rowIndx = ui.rowIndx,
	           data = ui.dataModel.data;
	       data[rowIndx][1] = true;
	       relationGrid.awsGrid("refreshCell", { rowIndx: rowIndx, dataIndx: 1 }); 
	   });
	   
	   //取消选中行事件
	  relationGrid.on("awsgridrowunselect", function (evt, ui) {
	       var rowIndx = ui.rowIndx,
	           data = ui.dataModel.data;
	       data[rowIndx][1] = false;
	       relationGrid.awsGrid("refreshCell", { rowIndx: rowIndx, dataIndx: 1 });
	   });
	   
	   //单击单元格事件
	  relationGrid.on("awsgridcellclick", function(evt, ui){
	       var rowIndx = ui.rowIndx, colIndx = ui.colIndx,
	                     column = ui.column, dataModel = ui.dataModel,
	                     data = dataModel.data;
	       var check = ui.$td.find("input[type=checkbox]");
	       if (column && column.dataIndx == 1) {
	           if(data[rowIndx]["selectedRow"]){
	               relationGrid.awsGrid("selection", { type: 'row', method: 'remove', rowIndx: rowIndx });
	           }else{
	               relationGrid.awsGrid("selection", { type: 'row', method: 'add', rowIndx: rowIndx });
	           }
	           evt.stopPropagation();
	           return false;
	       }
	   });	  
}

function getKeyGridColModel(flag){
	var colModel;
	if(flag){
	  colModel = [/*
	  {title:"",dataIndx:1, checkbox:true, id:"ck_parent", resizable:false,align:"center",sortable:false,editable:false,width: 40, 		render:function(ui){
                       var rowData = ui.rowData, dataIndx = ui.dataIndx;
                       var val = rowData[dataIndx];
                       str = "";
                       if (val) {
                           str = "checked='checked'";
                       }
                       return "<input pid='ck_parent' "+ str +" id='ck_"+ui.rowIndx+"' type='checkbox' />";
             }
	   }
	   */
	    {title:"",dataIndx:1, checkbox:true, id:"ck_parent", resizable:false,align:"center",sortable:false,editable:false,width: 40
	   }, {
		title : 外键字段 + "(<span style='color:red'>*</span>)",
		align : 'left',
		dataIndx : 'fname',
		sortable : false,
		width : 200,
		editor:function(ui){
			initTextField(ui,'fname');
		},
		getEditCellData:saveMenuCell
	},{	
		title : 主键字段 + "(<span style='color:red'>*</span>)",
		sortable : false,
		width : 200,
		dataIndx : 'pname',
		editor:function(ui){
			initTextField(ui,'pname');
		},
		getEditCellData:saveMenuCell
	  }
	];
	
	}else{		
       colModel = [{
       		title : 外键字段 + "(<span style='color:red'>*</span>)",
       		align : 'left',
       		dataIndx : 'fname',
       		sortable : false,
       		width : 150,
       		editor:function(ui){
       			initTextField(ui,'fname');
       		},
       		getEditCellData:saveMenuCell
       	},
       {	
		title : 主键字段 + "(<span style='color:red'>*</span>)",
		sortable : false,
		width : 150,
		dataIndx : 'pname',
		editor:function(ui){
			initTextField(ui,'pname');
		},
		getEditCellData:saveMenuCell
	  }
	];	
	}  
	
	return colModel;
}

function saveMenuCell(ui){
	var $cell = ui.$cell;
	return $cell.find("input[type=text]").val();
}

function addKeyGridRow(){
   relationGrid.awsGrid("quitEditMode");
   var newRowData = {pname:'',fname:''};
   relationGrid.awsGrid("addRow", newRowData,'bottom');
}

function deleteKeyGridRow(){
   var rows = relationGrid.awsGrid("getSelectedRow");
   if(rows!=null && rows.length>0){
   	  relationGrid.awsGrid("deleteRows",rows);
   }else{
      $.simpleAlert(请选择要删除的记录, "info", 2000);
   }
}

function initPopMenu(e,obj,key){
	var left = $(obj).offset().left;
	var top = $(obj).offset().top+$(obj).outerHeight();	
	if(key=='pname' || key=='updatepname'){
		$("#popGrid").css("position",'absolute');
		$("#popGrid").show();
		$("#popGrid").css("top",top);
		$("#popGrid").css("left",left);
		$("#popGrid").css("width",200);
		$("#popGrid").css("height",120);
		initEditorGrid(key);
	}
	else if(key=='fname' || key=='updatefname'){
		if($("#ftable").val()=="" || $("#ftable").val().length == 0){
		   $.simpleAlert(请先选择参照表, "info");
		   return false;
		}
		$("#popGrid").css("position",'absolute');
		$("#popGrid").show();
		$("#popGrid").css("top",top);
		$("#popGrid").css("left",left);
		$("#popGrid").css("width",200);
		$("#popGrid").css("height",120);
		initEditorGrid(key);		
	}
	stopPP(e);
}

function stopPP(e){
   var evt = e|| window.event;
   //IE用cancelBubble=true来阻止而FF下需要用stopPropagation方法
   evt.stopPropagation ?evt.stopPropagation() : (evt.cancelBubble=true);
}


function initEditorGrid(key){
	var obj = {
		title : 关系映射,
		width : 320,
		height : 120,
		bottomVisible : false,
		topVisible : false,
		wrap : false, // 单元格内容超出后内容隐藏显示
		scrollModel : {
			horizontal : false
		},
		numberCell: false,
		editable:false//开启编辑模式的总开关
	};
	obj.colModel = [
	{
		title : 名称,
		sortable : false,
		width : 110,
		dataIndx : 'name'
	}, {
		title : 标题,
		sortable : false,
		align : 'left',
		dataIndx : 'title',
		width : 100
	},
	{
		title : 类型,
		sortable : false,
		align : 'left',
		dataIndx : 'type',
		width : 45
	},
	{
		title : 长度,
		sortable : false,
		align : 'left',
		dataIndx : 'length',
		width : 45
	}
	];
	obj.dataModel = {	
		location: "remote",
		method : "GET",		
		getUrl : function() {			
			if(key == 'fname' || key == 'updatefname'){
				return {url : encodeURI('./w?sid=' + $("#sid").val()+ '&cmd=CONSOLE_M_BO_DESIGN_RELATION_DATA&dtype=fk&keyId=' + $("#ftable").val()+"&fieldName="+$("#fname").val())}
			}else if(key == 'pname' || key == 'updatepname'){
			    return {url : encodeURI('./w?sid=' + $("#sid").val()+ '&cmd=CONSOLE_M_BO_DESIGN_RELATION_DATA&dtype=pk&keyId=' + $("#ptable").val()+"&fieldName="+$("#pname").val())}
			}else{
			  return {url : ""};
			}
		},
		getData : function(dataJSON) {
			var result = awsui.decode(dataJSON);
			return {
				data : result
			};
		}
	};
	$("#popGrid").awsGrid(obj);
	$("#popGrid").awsGrid({
		rowClick: function( event, ui ) {
			var rowIndx = ui.rowIndx;
			var value = ui.dataModel.data[rowIndx].name;
			$("#"+key).val(value);//回填所选的值
			$("#popGrid").awsGrid("destroy");
			$("#popGrid").hide();
			//阻住事件传播
			return false;
		}
	});	
}
function loadTabColumn(dtype,keyId){
	awsui.ajax.request({
	    type : "POST",
	    url : "./jd",
	    dataType:"json",
	    data : {
	    	sid:$("#sid").val(),
	    	cmd:'CONSOLE_M_BO_DESIGN_RELATION_DATA',
	    	dtype:dtype,
	    	keyId:keyId,
	    	fieldName:''
	    },
	    success : function(r) {
	    	return false;
	    }
	});
}
//初始化文本
function initTextField(ui,key){
	var $cell = ui.$cell,data = ui.data,rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
	var dataCell = $.trim(data[rowIndx][colIndx]);
	$cell.append("<input id='"+key+"' onclick="+"initPopMenu(arguments[0],this,'"+key+"');"+"  onkeyup="+"initPopMenu(arguments[0],this,'"+key+"');"+" class='aws-grid-editor-default' type='text' value='"+dataCell+"'/>");
}


function addUpdateGridRow(){
   updateGrid.awsGrid("quitEditMode");
   var newRowData = {pname:'',fname:''};
   updateGrid.awsGrid("addRow", newRowData,'bottom');
}

function deleteUpdateGridRow(){
  var rows = updateGrid.awsGrid("getSelectedRow");
  if(rows!=null && rows.length>0){
  	 updateGrid.awsGrid("deleteRows", rows);
  }else{
     $.simpleAlert(请选择要删除的记录, "info", 2000);
  }
  
}
function hidePopMenu(){
	//$("#popGrid").awsGrid("destroy");
	$("#popGrid").hide();
	return false;
}
function setVA(){
	var ct = $("#constrainttype").val();
	setVisible("tr1",ct!=2);
	setVisible("tr2",ct==1);
	setVisible("tr3",ct!=2);
	setVisible("tr4",ct==1); 
	setA();	
}

function setVisible(dom,visible){
	$('#'+dom).get(0).style.display=visible?"":"none";
}

function setA(){
	var val = $('input:radio[name="updateaction"]:checked').val();
	
	var visible = (val ==1) && $("#constrainttype").val() == 1;
	
	$("#tr5").get(0).style.display=visible?"table-row":"none";
}

/**
 * 获得updateGrid的数据
 * @return {}
 */
function getUpdateGridData(){
	var updatefields = $("#updatefields").val();
    var ay = [];	
	if(updatefields != null && updatefields.length>0){
		var s = updatefields.split(";");		
		for(var i=0;i<s.length;i++){
			var ss = s[i].split(",");
			var jsonObj = {
				"updatepname":ss[0],
				"updatefname":ss[1]
			};
			ay.push(jsonObj);
		}
	}
	return ay;
}

function createUpdateGrid(){
	var updateobj = {
		width :384,
		height : 100,
		bottomVisible : false,
		topVisible : false,
		wrap : false, // 单元格内容超出后内容隐藏显示
		scrollModel : {
			horizontal:false,
			vertical:true
		},
		selectionModel:{type:"none"},
		numberCellWidth: 30,
		editable:true,//开启编辑模式的总开关
		roundCorners:false,
		editModel: { 
			clicksToEdit:1,//则可以编辑
			saveKey: '13' //保存数据的键盘按键
		}//编辑模式 
	};
	
	updateobj.colModel = [
	{title:"",dataIndx:1, checkbox:true, id:"ck_parent", resizable:false,align:"center",sortable:false,editable:false,width: 40, 		render:function(ui){
                       var rowData = ui.rowData, dataIndx = ui.dataIndx;
                       var val = rowData[dataIndx];
                       str = "";
                       if (val) {
                           str = "checked='checked'";
                       }
                       return "<input pid='ck_parent' "+ str +" id='ck_"+ui.rowIndx+"' type='checkbox'/>";
             }
	}
	,{
		title : 主表字段 + "(<span style='color:red'>*</span>)",
		sortable : false,
		width : 150,
		dataIndx : 'updatepname',
		editor:function(ui){
			initUpdateGridTextField(ui,'updatepname');
		},
		getEditCellData:saveUpdateGridCell
	}, {
		title : 更新字段 + "(<span style='color:red'>*</span>)",
		sortable : false,
		align : 'left',
		dataIndx : 'updatefname',
		width : 150,
		editor:function(ui){
			initUpdateGridTextField(ui,'updatefname');
		},
		getEditCellData:saveUpdateGridCell
	}
	];
	
	updateobj.dataModel = {	
          data: getUpdateGridData(),
          location: "local" 
	};
	
	updateGrid = $("#updateGrid").awsGrid(updateobj);	
	updateGrid.on("awsgridquiteditmode", function (evt, ui) {		   	 
	    //不按Esc 或者  Tab 	   	  	
		if (evt.keyCode != 27 || evt.keyCode != 9) {	           
		   //保存当前正在编辑的单元格
		   updateGrid.awsGrid("saveEditCell");	          	                     
		}      
	});
	
	//退出编辑状态时的事件(修改显示)
	updateGrid.on("awsgridquiteditmode", function (evt, ui) {		   	 
	       //不按Esc 或者  Tab 	   	  	
	       if (evt.keyCode != 27 || evt.keyCode != 9) {	           
	       	   //保存当前正在编辑的单元格
	           updateGrid.awsGrid("saveEditCell");	          	                     
	       }	                      
	   });
	   
	   //选中行的事件
	 updateGrid.on("awsgridrowselect", function (evt, ui) {            
	       var rowIndx = ui.rowIndx,
	           data = ui.dataModel.data;
	       data[rowIndx][1] = true;
	       updateGrid.awsGrid("refreshCell", { rowIndx: rowIndx, dataIndx: 1 }); 
	   });
	   
	   //取消选中行事件
	  updateGrid.on("awsgridrowunselect", function (evt, ui) {
	       var rowIndx = ui.rowIndx,
	           data = ui.dataModel.data;
	       data[rowIndx][1] = false;
	       updateGrid.awsGrid("refreshCell", { rowIndx: rowIndx, dataIndx: 1 });
	   });
	   
	   //单击单元格事件
	  updateGrid.on("awsgridcellclick", function(evt, ui){
	       var rowIndx = ui.rowIndx, colIndx = ui.colIndx,
	                     column = ui.column, dataModel = ui.dataModel,
	                     data = dataModel.data;
	       var check = ui.$td.find("input[type=checkbox]");
	       if (column && column.dataIndx == 1) {
	           if(data[rowIndx]["selectedRow"]){
	               updateGrid.awsGrid("selection", { type: 'row', method: 'remove', rowIndx: rowIndx });
	           }else{
	               updateGrid.awsGrid("selection", { type: 'row', method: 'add', rowIndx: rowIndx });
	           }
	           evt.stopPropagation();
	           return false;
	       }
	   });	  
}

//初始化文本
function initUpdateGridTextField(ui,key){
	var $cell = ui.$cell,data = ui.data,rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
	var dataCell = $.trim(data[rowIndx][colIndx]);
	$cell.append("<input id='"+key+"' onclick="+"initPopMenu(arguments[0],this,'"+key+"');"+" class='aws-grid-editor-default' type='text' value='"+dataCell+"'/>");
}

function saveUpdateGridCell(ui){
	var $cell = ui.$cell;
	return $cell.find("input[type=text]").val();
}

function saveRelation(form, mycmd) {	
var editFlag = $("#relationId").val() == "";
var pk = "";
var fk = "";
var uf = "";
//如果relationGrid是编辑判断开始(需要校验)
if(editFlag){	
	relationGrid.awsGrid("quitEditMode");	
	var m = relationGrid.awsGrid("getEditData");	
	if($("#ptable").val()=="" || $("#ptable").val().length == 0){
		   $.simpleAlert(参照表不允许为空, "info");
		   return false;
	}
	
	//loadTabColumn('fk',$("#ftable").val());
	if(m==null || typeof m=='undefined' || m.length==0){
		$.simpleAlert( 约束字段不允许为空, "info");		
		return false;
	}	
	var tpk = "";	
	for(var i=0;i<m.length;i++){
		var rec = m[i];
		if(rec["pname"]==""||rec["pname"]==null||rec["pname"]==undefined){			
			$.simpleAlert(参照字段不允许为空, "info");
			relationGrid.awsGrid("editCell", {rowIndx:i, colIndx:2});			
			return false;
		}
		if(rec["fname"]==""||rec["fname"]==null||rec["fname"]==undefined){			
			$.simpleAlert(外键字段不允许为空, "info");
			relationGrid.awsGrid("editCell", {rowIndx:i, colIndx:2});			
			return false;
		}
		
		if((tpk+",").indexOf(rec["pname"] + ",")!=-1){		
			$.simpleAlert("[" + 参照字段 + "]"+rec["pname"]+不能重复, "info");			
			relationGrid.awsGrid("editCell", {rowIndx:i, colIndx:1});
			return false;
		}
	}
} 
//如果relationGrid是编辑判断结束
    var relationGridOptions = relationGrid.awsGrid("option");
    var relationGridData = relationGridOptions.dataModel.data; 
    if(relationGridData!=null && relationGridData.length >0){
       for(var i=0;i<relationGridData.length;i++){
       	  var rec = relationGridData[i];
          pk+=rec["pname"];
		  fk+=rec["fname"];
		  if(i!=relationGridData.length-1){
			pk+=",";
			fk+=",";
		  }
       }
    }


    var updateaction = "";
    var updateactions = document.getElementsByName("updateaction");
    for(var i=0;i<updateactions.length;i++){
    	if(updateactions[i].checked){
    	   updateaction = updateactions[i].value; 
    	}
    }

	if(!checkPkeyFkey(pk,fk)){
		return false;
	}
	
	//获取级联删除动作选中的值
	var deleteaction = "";
	$("input[name='deleteaction']").each(function(){
		if($(this).prop("checked")){
			deleteaction = $(this).val();
		}
	});
	//获取级联修改动作选中的值
	var updateaction = "";
	$("input[name='updateaction']").each(function(){
		if($(this).prop("checked")){
			updateaction = $(this).val();
		}
	});
	var paramObj ={};
	paramObj.boDefId = $("#boDefId").val();
	paramObj.relationId = $("#relationId").val();
	paramObj.ptable = $("#ptable").val();
	paramObj.ftable = $("#ftable").val();
	paramObj.constrainttype = $("#constrainttype").val();
	paramObj.deleteaction = deleteaction;
	paramObj.updateaction = updateaction;
	paramObj.actionType = $("select[name='actionType']").val();
	paramObj.pkey = pk;
	paramObj.fkey = fk;
	paramObj.updatefields = uf;
	paramObj.deleteEx = $("input[name='deleteEx']").val();
	paramObj.updateEx = $("input[name='updateEx']").val();
	
	awsui.ajax.request({
		type:'POST',
		url:'./jd',
		dataType:'json',
		loading:true,
		data:{
			sid:$("#sid").val(),
			cmd:'CONSOLE_M_BO_DESIGN_RELATION_SAVE',
			params:awsui.encode(paramObj)
		},
		ok : function(r) {
			parent.window.location = encodeURI("./w?sid=" + $("#sid").val() + "&cmd=CONSOLE_M_BO_DESIGN_RELATION_OPEN&boDefId=" + $("#boDefId").val());
		}
	})
}
function checkPkeyFkey(pk,fk){
	var pkeys= loadFtableData('pk');
	var pkArr = pk.split(',');
	var fkeys= loadFtableData('fk');
	var fkArr = fk.split(',');
	
	//判断主键值是否正确
	for(var j=0; j<pkArr.length; j++){
		var count =0;
		for(var i=0; i<pkeys.length; i++){
			if(pkArr[j] !=  pkeys[i].name){
				count++;
			}
		}
		if(count ==pkeys.length ){
			$.simpleAlert(参照字段不存在,"info");
			return false;
		}
	}
	
	//判断外键值是否正确
	for(var j=0; j<fkArr.length; j++){
		var count =0;
		for(var i=0; i<fkeys.length; i++){
			if(fkArr[j] !=  fkeys[i].name){
				count++;
			}
		}
		if(count ==fkeys.length ){
			$.simpleAlert(外键字段不存在,"info");
			return false;
		}
	}
	return true;
}
//根据表名加载表字段
function loadFtableData(dtype){
	var keyId ="";
	if(dtype == 'pk'){
		keyId = $("#ptable").val();	
	}else{
		keyId = $("#ftable").val();
	}
	var columnList;
	awsui.ajax.request({
		type:'POST',
		url:'./jd',
		dataType:'json',
		async:false,
		data:{
			sid: $("#sid").val(),
			cmd:'CONSOLE_M_BO_DESIGN_RELATION_DATA',
			dtype:dtype,
			keyId:keyId,
			fieldName:''
		},
		success:function(r){
			columnList  =  r;
		}
	})
	return columnList;
}
