var $secGridAdd;
var flag;
var sid;
var id;
var permissionType;
$(document).ready(function(){
	sid = $('input[name="sid"]').val();
	id = $('input[name="id"]').val();
	permissionType = $('input[name="permissionType"]').val();
	//初始化Grid
	initGrid();
	initSelect();
	changePermission();
});
function initSelect() {
	changeCategroy();
	searchPermission();
}
function saveSec() {
	//获取选中的行数据
	var data = $secGridAdd.awsGrid("getRows");
	var datas = [];
	if(data.length < 1){
		$.simpleAlert("请选择要授权的记录", "info", 2000);
		return false;
	}else{
		for(var i=0;i<data.length;i++){
			datas.push(data[i].id);
		}
	}
	datas = datas.join(" ");

	//保存权限
	awsui.ajax.request({
	    type : "POST",
	    url : "./jd",
	    data : {
			sid : sid,
			cmd : "CONSOLE_M_COMMON_SECURITYGROUP_SAVE",
			id : id,
			permissionType : permissionType,
			securityList : datas
	    },
	    dataType:"json",
	    success : function(r) {
	    	//parent.disableAll();
	    	if(r.result == "ok"){
	    		$.simpleAlert("授权成功", "ok", 2000, {callback:function(){
	    			if(permissionType == "mobile"){//
	    				parent.$("#secGrid").awsGrid( "refreshDataAndView" );
	    				parent.$("#secGridapp").awsGrid( "refreshDataAndView" );
	    				parent.$("#addbutton").removeClass("button blue disable").addClass("button blue");
	    				parent.$("#addbutton").attr("disabled",false);
	    				
	    				parent.$("#right").removeClass("button disable").addClass("button");
	    				parent.$("#right").attr("disabled",false);
	    				//关闭添加页面
	    				parent.FrmDialog.get("sec_id").close();
	    				
	    			}else{
	    				//刷新父页面
	    				parent.$("#secGrid").awsGrid( "refreshDataAndView" );
	    				parent.$("#secGridapp").awsGrid( "refreshDataAndView" );
	    			}
	    		}});
	    	}else{
	    		$.simpleAlert(r.msg ,r.resut ,2000);
	    	}
	    }
	});
}

function searchPermission(){
    $secGridAdd.awsGrid("refreshDataAndView");
}

function changePermission(){
	
	 $("#permissionName").keyup(function(event){
        searchPermission();
    });
}

function changeCategroy(){
	$('#categoryName').on("change",function(){
        searchPermission();
    });
}
function initGrid(){
    var Dwidth = $("#frmMain").width();    
	var obj = {
		width:"99.7%",           //宽度设为100%
		sortable: false,				  		//禁止排序
		height: $(document).height()-$(".awsui-toolbar").height()-2,
		wrap : false, 					  //单元格内容超出后内容隐藏显示
		scrollModel: {horizontal:false},  //是否开启水平滚动
		numberCellWidth: 30,
		bottomVisible: false,
		topVisible:false
//		groupRow:true,
// 		groupFileId:"secCategory"
	};
	
//	obj.groupFormatter = function(groupName){
//		return groupName;
//	}
	

	//列名设置
	obj.colModel = [
		{title : "",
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
			width : Dwidth/3,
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
				data : 'sid='+ sid+ '&cmd=CONSOLE_M_COMMON_SECURITYGROUP_JSON_DATA&id='+ id+'&permissionType='+ encodeURIComponent(permissionType)+"&type=SECURITY_ADD&permissionName="+encodeURIComponent(frmMain.permissionName.value)+"&categoryName="+encodeURIComponent($("#categoryName").val())
			};
		},
		getData : function(jsonData) {
			return {data : jsonData.data.data };
		}
    };
	$secGridAdd = $("#secGridAdd").awsGrid(obj);
	
	$secGridAdd.on("awsgridrowselect", function(evt, ui) {
				var rowIndx = ui.rowIndx, data = ui.dataModel.data;
				data[rowIndx][1] = true;
				$secGridAdd.awsGrid("refreshCell", {
							rowIndx : rowIndx,
							dataIndx : 1
						});
			});
	$secGridAdd.on("awsgridrowunselect", function(evt, ui) {
				var rowIndx = ui.rowIndx, data = ui.dataModel.data;
				data[rowIndx][1] = false;
				$secGridAdd.awsGrid("refreshCell", {
							rowIndx : rowIndx,
							dataIndx : 1
						});
			});
	$secGridAdd.on("awsgridcellclick", function(evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		
		if(data[rowIndx].isSec){
			check.attr("checked", null);
			evt.stopPropagation();
			return;
		}
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				$secGridAdd.awsGrid("selection", {
							type : 'row',
							method : 'remove',
							rowIndx : rowIndx
						});
			} else {
				$secGridAdd.awsGrid("selection", {
							type : 'row',
							method : 'add',
							rowIndx : rowIndx
						});
			}
			evt.stopPropagation();
			return false;
		}
	});
	$secGridAdd.on("awsgridquiteditmode", function(evt, ui) {
			if (evt.keyCode != 27 || evt.keyCode != 9) {
				// 保存当前正在编辑的单元格
				$secGridAdd.awsGrid("saveEditCell");
			}
	});

}