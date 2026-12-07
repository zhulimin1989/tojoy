$(function(){
	if(triggerRule.length > 0){
		initRule(triggerRule);
		setRadioChecked(triggerRule[0]);
		showCycleDiv(triggerRule[0]);
	}
	buildGrid("sqlGrid",recoredData);
});

	var sqlgrid;
function buildGrid(id,data){
	grid=id;
	var width = 547;
	width = $("#gtd").width();
	$("#gtdtoolbar").css("width", (width - 20) + "px");
	var obj = {
		width: width,
			numberCell : false,
			columnBorders : false,
			editable : true,
			flexHeight : true,
			topVisible : false,
			bottomVisible : false,
			sortable : false,
			roundCorners : false,
			wrap : false, // 单元格内容超出后内容隐藏显示
			scrollModel : {
				horizontal : false
			}
		};
		obj.colModel = [{
			id : 'sql',
			title : 'SQL语句',
			dataIndx : 'sql',
			editable: !(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth),
			width:547
		}];
		obj.dataModel = {
			data : data,
			location : "local",
			sorting : "local",
			paging : "local"
		};
		sqlgrid = $("#"+id).awsGrid(obj);

		// 选中行的事件
		sqlgrid.on("awsgridrowselect", function(evt, ui) {
					var rowIndx = ui.rowIndx, data = ui.dataModel.data;
					data[rowIndx][1] = true;
					sqlgrid.awsGrid("refreshCell", {rowIndx : rowIndx,dataIndx : 1});
				});

		// 取消选中行事件
		sqlgrid.on("awsgridrowunselect", function(evt, ui) {
					var rowIndx = ui.rowIndx, data = ui.dataModel.data;
					data[rowIndx][1] = false;
					sqlgrid.awsGrid("refreshCell", {rowIndx : rowIndx,dataIndx : 1});
				});

		// 单击单元格事件
		sqlgrid.on("awsgridcellclick", function(evt, ui) {
			var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
			var check = ui.$td.find("input[type=checkbox]");
			if (column && column.dataIndx == 1) {
				if (data[rowIndx]["selectedRow"]) {
					sqlgrid.awsGrid("selection", {type : 'row',method : 'remove',rowIndx : rowIndx});
				} else {
					sqlgrid.awsGrid("selection", {type : 'row',method : 'add',rowIndx : rowIndx});
				}
				evt.stopPropagation();
				return false;
			}
		});
		// 保存
		sqlgrid.on("awsgridquiteditmode", function(evt, ui) {
					if (evt.keyCode != 27 || evt.keyCode != 9) {
						// 保存当前正在编辑的单元格
						sqlgrid.awsGrid("saveEditCell");
					}
				});
		 function saveMenuCell(ui) {
	             var $cell = ui.$cell;
	             return $cell.children().find("input[type=text]").val();
	}
		function saveCell(ui) {
			var $cell = ui.$cell;
			return $cell.children().val();
		}
}
function addRecord(){
	var insertData={sql:''};
	sqlgrid.awsGrid("addRow", insertData,"bottom");
}
function deleteRecord(){
	var data = sqlgrid.awsGrid("getRows");
	if(data.length < 1){
		$.simpleAlert("请选择要删除的记录", "info",2000);
		return;
	}else{
		sqlgrid.awsGrid("deleteRows", data);
	}

}



function getSqls(){
	sqlgrid.awsGrid("quitEditMode");
	var arraySt = [];
	var data = sqlgrid.awsGrid("option").dataModel.data;
	var count = data.length;
	if(count==0){
		$.simpleAlert("[SQL]不允许为空", "info",2000);
		return false;
	}
	
	for(var i=0;i<count;i++){
		var rc = data[i];
		if(rc["sql"]==""){
			$.simpleAlert((i+1) + lineSql, "info",2000);
			return false;
		}
		
		var arrayRc = new Object;
		arrayRc["sql"]=rc["sql"];
		arraySt.push(arrayRc);
	}
	
	return arraySt;
}

function save(cmd){
    var def = getSqls();
	if (!checkInput()) {
		return false;
	} else {
		frmMain.cmd.value = cmd;
		var cz = {
			ccjdbc:$("#ccjdbc").val(),
			isTransaction:$("#isTransaction").prop("checked"),
			sqlExc:def
		};
		frmMain.triggerRule.value = getTriggerRule();
		frmMain.userParam.value = awsui.encode(cz);
		//通知规则
		setNotificationFormData();
		
        var disabled = $(frmMain).find(':input:disabled').removeAttr('disabled');
        var serialized = $(frmMain).serializeArray();
        disabled.attr('disabled','disabled');
		$(".awsui-btn").attr("disabled", true);
		$(".awsui-btn").addClass("disable");
		awsui.ajax.request({
            type : "POST",
            url : "./jd",
            data : serialized,
			//alert : false,
            success : function(r) {
				var that = parent;
				if (parentSideBar == "1") {
					var rightContentFrames = window.top.$("#frmMain").find(".content-right-content-frames[tit=job]");
					that = rightContentFrames[0].contentWindow;
				}
				that.changeText(r);
				var id = $("input[name='planId']").val();
				if (id == "" && r.data.planId != null) {
					id = r.data.planId;
				}
				var url = "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_I_JOB_SCHEDULE_OPEN&planId=" + id + "&appId=" + $("#appId").val() + "&jobType=" + $("input[name=jobGroup]").val() + "&parentSideBar=" + parentSideBar;
				window.location.href = url;
				that.loadJobList("refresh");
            }
        });
	}
}

// 检测输入交验
function checkInput() {
	if (document.all.appId != null && document.all.appId.value == "") {
		$.simpleAlert(applicationNameIsNotEmpty, "info", 2000);
        return false;
    }
	
	if (document.all.name.value=="") {
		$.simpleAlert(taskNameNotEmpty, "info",2000);
		return false;
	}
	 if (document.all.name.value.length>120) {
		 $.simpleAlert(taskNameLenthLength, "info", 2000);
		 return false;
    }
	 if (document.all.desc.value.length>480) {
		 $.simpleAlert(descriptionLength, "info", 2000);
		 return false;
    }
	 if (document.all.userParam.value.length>2000) {
        $.simpleAlert(customerParamLength, "info", 2000);
        return false;
    }
	if (document.all.ccjdbc.value=="") {
		$.simpleAlert(dbConnectionMessageError, "info",2000);
		return false;
	}
	var def = getSqls();
    if(def===false){
        return false;
    }
	if(triggerChecked()===false){
		return false;
	}
	if (!checkNotificationElement()) {
		return false;
	}
	
	return true;
}
