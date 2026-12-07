var $secGrid;
var appPermId;
var permissionType;

function addSec(appPermId,type){
	// var Dwidth = $("#frmMainapp").parent().width();
	// var Dheight = $("#frmMainapp").parent().height();
    FrmDialog.open({
		id:'sec_id',
		title:"授权",
		closable:false,
		width:600,
		height:400,
	    url:"./w",
	    data:{
	    	sid : sid,
	    	cmd : "CONSOLE_BYOD_MAM_SECURITYGROUP_ADD",
	    	id : appPermId,
	    	permissionType : type
	    },
	    buttons:[{
		text : '确定',
		cls : 'blue',
		handler : function() {
			$(this).attr("id", "addbutton");
			$(this).attr("disabled", true);
			 FrmDialog.win().saveSec();
		}
	},{
		text : '取消',
		handler : function() {
			FrmDialog.close();
		}
	}]});
}
function refresh(){
	$("#secGridapp").awsGrid( "refreshDataAndView" );
}
function removeSec(){
	var data = $secGrid.awsGrid("getRows");
	var datas = [];
	if(data.length < 1){
		$.simpleAlert("请选择要删除的记录", "info", 2000);
		return false;
	}else{
		var options = {
			title : "提示",
			content:"确定要删除吗？",
			onConfirm: function(){
				//获取选中的数据
	            for(var i=0;i<data.length;i++){
					datas.push(data[i].id);
				}
				datas = datas.join(" ");
				//删除权限
				awsui.ajax.request({
				    type : "POST",
				    url : "./jd",
				    data : {
						sid : sid,
						cmd : "CONSOLE_M_COMMON_SECURITYGROUP_REMOVE",
						id : appPermId,
						permissionType : permissionType,
						securityList : datas
				    },
				    dataType:"json",
				    success : function(r) {
				    	if(r.result == "ok"){
			    			$secGrid.awsGrid( "refreshDataAndView" );
				    	}else{
				    		$.simpleAlert(r.msg ,r.resut ,2000);
				    	}
				    }
				});
			},
			onCancel : function(){
				return 1;
			}
		};
		$.confirm(options);
	}
}

function initSecGrid(){
	
	appPermId = $('input[name="appPermId"]').val();
	permissionType = $('input[name="permissionType"]').val();
	$("#btnAddapp").click(function(){
		var dlg=$(this).get("securityapp");
		if(dlg != null){
			return;
		}
		
		if(permissionType == "nav" ){
			addSec(appPermId,permissionType);
		}else{
			addSec(appPermId,permissionType);
		}
	});
	$("#btnRemoveapp").click(function(){
		removeSec();
	});
	$("#btnResfreshapp").click(function(){
		refresh();
		$.simpleAlert("权限列表已刷新", "info", 2000);
	});
	
    var Dwidth = $("#frmMainapp").width();
	var obj = {
		width :Dwidth-15,
		numberCellWidth: 36,
		roundCorners:false,
		height :265,
		topVisible : false,
		bottomVisible : false,
		wrap : false, // 单元格内容超出后内容隐藏显示
		scrollModel : {
			horizontal : false
		} 
	};
	//列名设置
	obj.colModel = [
		{
		title : "",
		dataIndx : 1,
		checkbox : true,
		id : "ck_parent1",
		editable : false,
		resizable : false,
		align : "center",
		sortable : false,
		width : 30
		},{
			title : "权限组",
			width : Dwidth/4,
			dataType : "string",
			dataIndx : "secGroup"
		},{
			title : "分类",
			width : Dwidth/4,
			dataType : "string",
			dataIndx : "secCategory"
		},{
			title : "说明",
			width : Dwidth/4,
			dataType : "string",
			dataIndx : "explanation"
		},{
			title : "id",
			hidden : true,
			dataType : "string",
			dataIndx : "id"
		}
	];
	
	obj.dataModel = {
		location : "remote",
		dataType : "JSON",
		method : "GET",
		getUrl : function() {
			return {
				url : "./jd",
				data : "sid="+sid+ "&cmd=CONSOLE_M_COMMON_SECURITYGROUP_JSON_DATA&id="+ appPermId+"&permissionType="+permissionType
			};
		},
		getData : function(jsonData) {
			return {data : jsonData.data.data };
		}
    };
	$secGrid = $("#secGridapp").awsGrid(obj);
	$secGrid.on("awsgridrowselect", function(evt, ui) {
				var rowIndx = ui.rowIndx, data = ui.dataModel.data;
				data[rowIndx][1] = true;
				$secGrid.awsGrid("refreshCell", {
							rowIndx : rowIndx,
							dataIndx : 1
						});
			});
	$secGrid.on("awsgridrowunselect", function(evt, ui) {
				var rowIndx = ui.rowIndx, data = ui.dataModel.data;
				data[rowIndx][1] = false;
				$secGrid.awsGrid("refreshCell", {
							rowIndx : rowIndx,
							dataIndx : 1
						});
			});
	$secGrid.on("awsgridcellclick", function(evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				$secGrid.awsGrid("selection", {
							type : 'row',
							method : 'remove',
							rowIndx : rowIndx
						});
			} else {
				$secGrid.awsGrid("selection", {
							type : 'row',
							method : 'add',
							rowIndx : rowIndx
						});
			}
			evt.stopPropagation();
			return false;
		}
	});
	$secGrid.on("awsgridquiteditmode", function(evt, ui) {
			if (evt.keyCode != 27 || evt.keyCode != 9) {
				// 保存当前正在编辑的单元格
				$secGrid.awsGrid("saveEditCell");
			}
	});
}
