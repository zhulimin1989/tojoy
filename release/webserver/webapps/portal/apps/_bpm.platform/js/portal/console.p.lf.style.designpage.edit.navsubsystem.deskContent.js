
//Grid对象
var $grid;
$(document).ready(function(){  	
	initGrid();
	initLinkbutton();		
});


//初始化门户继承策略的grid
function initGrid(){	 
     //保存
	 var saveCell = function (ui) {
	       var $cell = ui.$cell;
	       return $cell.children().val();
	 }
     
	 //初始化文本
	 function initTextField(ui){
			var $cell = ui.$cell,data = ui.data,rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
        	$cell.append("<input class='aws-grid-editor-default'  type='text' value='"+dataCell+"'>");
	 }
		
	 //初始化select
	 function initSelect(ui, arr){
	         var $cell = ui.$cell, 
	        	 data = ui.data, 
	        	 rowIndx = ui.rowIndxPage, 
	        	 colIndx = ui.colIndx;
	         var dataCell = $.trim(data[rowIndx][colIndx]);
	         var str = "";
	         for (var i = 0; i < arr.length; i++) {
	              var json = arr[i];	                          	 
	              if (dataCell == json.userId)
	                  str += "<option selected value='"+json.userId+"'>"+json.userId+"</option>";
	              else
	                  str += "<option value='"+json.userId+"'>"+json.userId+"</option>";
	         }
	         var $sel = $("<select class='aws-grid-editor-select'>"+str+"</select>")
	             .appendTo($cell);
	  }
	   
	var obj = { 
                height:"100",
		        width:'678',
                title: "门户继承策略",  
				topVisible:false,//顶部标题栏是否显示
				bottomVisible:false,//底部菜单栏是否显示
      		 	scrollModel:{
      		 	             horizontal:false,
      		 	             vertical:true
      		 	             },   //是否开启水平滚动
	         	columnBorders:true,//是否显示列边框
	         	rowBorders:true,//是否显示行边框
	         	roundCorners:false,//grid边框是否启用圆角
	         	editable:true,//开启编辑模式的总开关
	         	editModel: { 
	         	             clicksToEdit:1,//则可以编辑
	         	             saveKey: '13' //保存数据的键盘按键
	         	            },//编辑模式 	         	
	            numberCell:false,//是否显示行的索引
	            wrap:false //单元格内容超出后的行为，如果设置为true，则内容超出列宽的时候自动换行，反之自动隐藏。
           };
      
      obj.colModel = [
                      { title:"",dataIndx:1, checkbox:true, id:"ck_parent", resizable:false,align:"center",sortable:false,editable:false,width: 30, render:function(ui){
                       var rowData = ui.rowData, dataIndx = ui.dataIndx;
                       var val = rowData[dataIndx];
                       str = "";
                       if (val) {
                           str = "checked='checked'";
                       }
                       return "<input pid='ck_parent' "+ str +" id='ck_"+ui.rowIndx+"' type='checkbox'/>";
                       }},                        
                       { title: "主键", width: 10, align:"center",dataIndx: "key",sortable:false,editable:false,hidden:true},
                       
                       { title: "提供桌面门户", width:120 , align:"center",dataIndx: "offer",sortable:false,editable:true,hidden:false,editor:function(ui){
                                    initSelect(ui, window.parent.userList);
                                   },getEditCellData: saveCell},
                                   
                       { title: "继承者范围", width:380 , align:"left",dataIndx: "inheritor",sortable:false,editable:false,hidden:false, render: function (ui) {                                   
                                           var rowData = ui.rowData,dataIndx = ui.dataIndx,cellData = rowData[dataIndx];                                           
                                           return "<a href='#' onclick=\"addInheritor('" + rowData['key'] + "');return false;\">"+cellData+"</a>";                                                                        
                       }},
                                  
                       { title: "顺序", width:80 , align:"center",dataIndx: "orderIndex",sortable:false,editable:true,hidden:false, editor:function(ui){
                                   initTextField(ui);
                                  },getEditCellData: saveCell}
                                  
       ];
       
       
       obj.dataModel = {
	        	        location: "remote",
	        	        sorting: "remote",	        	        
	        	        dataType: "JSON",
	        	        method: "POST",
	        	        getUrl: function () {	
	        	            return { url: encodeURI('../r/jd?sid='+$('#sid').attr("value")+'&cmd=CONSOLE_P_LF_STYLE_NAVSYSTEM_EXTENDS_DATA_JSON&navSubSystemId='+$('#navSubSystemId').attr("value"))};
	        	        },
	        	        getData: function (dataJSON) {	        	        
	        	            return { data:  dataJSON};
	        	        } 
	    };
	
	   //初始化grid
	   var gridId = "deskContentGrid_"+$('#navSubSystemId').attr("value");
	   $grid = $("#"+gridId).awsGrid(obj);
	   
	  //退出编辑状态时的事件(修改显示)
	   $grid.on("awsgridquiteditmode", function (evt, ui) {		   	 
	       //不按Esc 或者  Tab 	   	  	
	       if (evt.keyCode != 27 || evt.keyCode != 9) {	           
	       	   //保存当前正在编辑的单元格
	           $grid.awsGrid("saveEditCell");	          	                     
	       }	                      
	   });
	   
	   //选中行的事件
	   $grid.on("awsgridrowselect", function (evt, ui) {            
	       var rowIndx = ui.rowIndx,
	           data = ui.dataModel.data;
	       data[rowIndx][1] = true;
	       $grid.awsGrid("refreshCell", { rowIndx: rowIndx, dataIndx: 1 }); 
	   });
	   
	   //取消选中行事件
	   $grid.on("awsgridrowunselect", function (evt, ui) {
	       var rowIndx = ui.rowIndx,
	           data = ui.dataModel.data;
	       data[rowIndx][1] = false;
	       $grid.awsGrid("refreshCell", { rowIndx: rowIndx, dataIndx: 1 });
	   });
	   
	   //单击单元格事件
	   $grid.on("awsgridcellclick", function(evt, ui){
	       var rowIndx = ui.rowIndx, colIndx = ui.colIndx,
	                     column = ui.column, dataModel = ui.dataModel,
	                     data = dataModel.data;
	       var check = ui.$td.find("input[type=checkbox]");
	       if (column && column.dataIndx == 1) {
	           if(data[rowIndx]["selectedRow"]){
	               $grid.awsGrid("selection", { type: 'row', method: 'remove', rowIndx: rowIndx });
	           }else{
	               $grid.awsGrid("selection", { type: 'row', method: 'add', rowIndx: rowIndx });
	           }
	           evt.stopPropagation();
	           return false;
	       }
	   });	  
}

//初始化门户继承策略的添加和删除的button按钮
function initLinkbutton(){
    $(".awsui-linkbutton:visible").click(function(){
		var id=$(this).attr("id");
		if(id=='add'){
			addRow();
		}else if(id=='delete'){
			deleteRow();
		}
	});	
}

//添加行
function addRow(){
	//使单元格退出编辑状态，未保存的修改不会起作用
	$grid.awsGrid("quitEditMode");
	
	awsui.ajax.request({
          type : "post",
          url : "../r/jd",
          data:{
				sid : $('#sid').attr("value"),
				cmd : 'CONSOLE_P_LF_STYLE_NAVSYSTEM_EXTENDS_GETID'								
		   },
          dataType:"JSON",
          success : function(r) {
              if(r.result == 'warning'){
                  $.simpleAlert(r.msg, r.result, 2000);
              }else if(r.result == 'error'){
                 $.simpleAlert(r.msg, r.result, 2000);
              }else{
              	  var options = $grid.awsGrid("option");
                  var data = options.dataModel.data;                   
                  var count = data.length;                 
              	  var newRowData = { 
	                    key: r.data.id, 
	                    offer: 'admin', 	                 
	                    inheritor: '*',
	                    orderIndex: (count+1)
	                  };
	                  
	               $grid.awsGrid("addRow", newRowData);                 
              }             
           }
   });
}

//删除行
function deleteRow(){
	var datas = $grid.awsGrid("getSelectedRow");
	if(datas.length < 1){
		$.simpleAlert("请选择要删除的记录", "info",2000);
		return;
	}else{
		
      var options = {
         title : "提示",
         content:"确定要删除吗？",
         model:false,
         onConfirm: function(){
            executeDelete(datas);
         }
       };
       $.confirm(options);		
	}
}

//去后台删除
function executeDelete(datas){
        var key = "";
		for(var i=0;i<datas.length;i++){
		    var json = datas[i];
		    key = key + json.key + " ";		    
		}		
		awsui.ajax.request({
          type : "post",
          url : "../r/jd",
          data:{
				sid : $('#sid').attr("value"),				
				cmd : 'CONSOLE_P_LF_STYLE_NAVSYSTEM_EXTENDS_REMOVE',
				navSubSystemId: $('#navSubSystemId').attr("value"),
				key: key
		  },
          dataType:"JSON",
          success : function(r) {
              if(r.result == 'warning'){
                  $.simpleAlert(r.msg, r.result, 2000);
              }else if(r.result == 'error'){
                 $.simpleAlert(r.msg, r.result, 2000);
              }else{
              	  $grid.awsGrid("deleteRows", datas); 
              	  $grid.awsGrid("refreshDataAndView");
              }             
           }
        });
}

//继承者范围打开AC对话框
function addInheritor(key){	
	window.parent.openACDialog(key);	
}


