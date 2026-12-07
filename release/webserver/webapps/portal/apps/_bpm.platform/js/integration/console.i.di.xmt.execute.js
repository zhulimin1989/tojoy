/**
 * add by zhangmeng
 * 2013-12-13
 */
$(document).ready(function() {
	if (rendertb) {
		$(".awsui-toolbar").css({
					display : ''
				});
	}
		//	if(renderGrid){
		//		buildGrid();
		//	}
	})
function $$(arg){
	return document.getElementById(arg)?document.getElementById(arg):document.getElementsByName(arg)[0];
}
function save() {
//	if (gridData.length > 0) {
//		var params = getParams();
//		if (params === false) {
//			return;
//		}
//		$("params").value = awsui.encode(params);
//	}

		if ($$("profile").value == "") {
			 $.simpleAlert("[服务策略]不允许为空","info",2000,{model:true});
			return;
		}

		if ($$("endpointAddress").value == "") {
			 $$.simpleAlert("[服务地址]不允许为空","info",2000,{model:true});
			return;
		}

	frmMain.submit();
}
//function renderTb(){
//	var array = [{
//		id:"runbt",
//		text : '运行',
//		handler : function() {
//			if(gridData.length > 0){
//				var params = getParams();
//				if(params===false){
//					return;
//				}
//				$("params").value = Ext.encode(params);
//			}
//			
//			if(!Ext.isEmpty(Ext.get("profile"))){
//				if($("profile").value==""){
//					alert("请输入服务策略");
//					return;
//				}
//				
//				if($("endpointAddress").value==""){
//					alert("请输入服务地址");
//					return;
//				}
//			}
//			
//			frmMain.submit();
//		},
//		iconCls : 'iconRunSimulate'
//	}];
//	var tb = new Ext.Toolbar(array);
//	tb.render('toolbar');
//}
//
//function getParams(){
//	var store = Ext.getCmp("DiyGrid").store;
//	var arraySt = {};
//	var count = store.getCount();
//	for(var i=0;i<count;i++){
//		var rc = store.getAt(i);
//		if(rc.get("value")==""){
//			alert("第" + (i + 1)+ "行值不能为空");
//			return false;
//		}
//		arraySt[rc.get("key")]=rc.get("value");
//	}
//	store.commitChanges();
//	return arraySt;
//}
//
//function buildGrid(){
//	  var cm = new Ext.grid.ColumnModel([
//	     {id:'title',
//	      header: '参数',
//	      dataIndex: 'key',
//	      width: 80
//	      },{
//		      header: '值',
//		      dataIndex: 'value',
//		      width: 100,
//		      editor: new Ext.form.TextField()
//	       }
//	   ]);
//
//	  var record = Ext.data.Record.create([
//       	 	{name: 'key',mapping:0},
//       		{name: 'value',mapping:1}
//	   ]);
//
//	  var store = new Ext.data.Store({
//		  	data: gridData,
//	   		reader: new Ext.data.ArrayReader({}, record)
//	  });
//	  
//	 var grid = new Ext.grid.EditorGridPanel({
//	      store: store,
//	      id:'DiyGrid',
//	      cm: cm,
//	      renderTo: "GridDIV",
//	      autoHeight:true,
//	      width:510,
//	      viewConfig: {
//	          forceFit: true
//	      },
//	      autoScroll :true,
//	      clicksToEdit:1
//	  });
//}