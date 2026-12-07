var reportNameSelect2;
$(document).ready(function() {
	if (parent.isReadOnly) {
		$("#add").hide();
		$("input[type=checkbox]").attr("disabled","disabled");
	}
	var wH = $(window).height();
	$("#reporter_list_div").height(wH-200);
	renderMreporterData();
	
	renderMreportSelect2();
	
	//全选
	$('#checkboxAll').on('ifClicked', function(event) {
		var $checkbox = $('#reporter_list_table').find('.awsui-checkbox');
		if(event.target.checked){
			$checkbox.iCheck('uncheck');
		}else{
			$checkbox.iCheck('check');
		}
	});
	//Bug #52892
	$(".mreporterCheckbox").each(function (index,ele) {
		$(ele).on('ifClicked', function(event) {
			if(event.target.checked){
				$('#checkboxAll').iCheck('uncheck');
			}
		});
		
	});
	//删除按钮是否显示
	showDeleteBtn();
	
	
	initAddress();
	
});
function initAddress(){
	var options = {
		allowAnyValue:false,
		filter : {
			addressType: "user",
			isAdvMode: true,
			addressSetting: {
				layerFrom: "1",
				layerTo: "3",
				range: "department|position|role|team",
				delimiter: " ",
				choiceType: "single",
				leafType: "user"
			},
			sourceField : "USERNAMEALIAS",
			targetField : "reportUser"
		}
	};
	$("#reportUser").address(options);
	$("#awsui-address-reportUser").css("width","100%");
	$("#awsui-placeholder-reportUser").width(150);
}
function showDeleteBtn() {
	$('.mreporterCheckbox').on('ifChanged', function() {
		var ids = getSelectedData();
		if (ids != '') {
			$('#remove').show();
		} else{
			$('#remove').hide();
		}
	});
}

function renderMreporterData() {
	var mreporterDataJson = $("#mreporter_data").text();
	if (typeof (mreporterDataJson) != 'undefined' && mreporterDataJson != '' && typeof (mreporterDataJson) == 'string') {
		mreporterDataJson = JSON.parse(mreporterDataJson);
	}
	renderMreporterTable(mreporterDataJson);
}
function renderMreporterTable(mreporterDataJson) {
	var table = $('#reporter_list_table');
	table.find('tbody').empty();
	var len = mreporterDataJson.length;
	if (len>0) {
		table.show();
		$('#reporter_nocontent_table').hide();
		for(var i=0;i<len;i++){
			var model = mreporterDataJson[i];
			var id = model.id;
			var mNo = model.mNo;
			var mName = model.mName;
			var reporteTo = model.reporteTo;
			var reporterName = model.reporterName;
			var reporteToName = model.reporteToName;
			var isanomalous = model.isAnomalous_reporteTo;
			var remark = typeof(model.remark)=="undefined"?"":model.remark ;
			var updateDate = model.updateDate;
			var updateUser = model.updateUser;
			
			var anomalouscls = "";
			if (isanomalous=="1"){
				anomalouscls = "anomalous";
			}
			
			var tr_ = $('<tr mid="'+id+'"></tr>');
			var td_0 = $('<td></td>')	;
			var checkbox_ = $('<input class="awsui-checkbox mreporterCheckbox" value="'+id+'" type="checkbox"/>')	;
			var td_name = $('<td class="mName" mno="'+mNo+'" reporteTo="'+reporteTo+'" remark="'+remark+'" style="color:cornflowerblue;cursor: pointer;">'+mName+'</td>')	;
			//var td_reporter = $('<td class="'+anomalouscls+'">'+reporterName+'</td>');
			var td_reportto=$('<td class="'+anomalouscls+'">'+reporteToName+'</td>');
			var td_remark = $('<td>'+remark+'</td>');
			var td_updateuser = $('<td>'+updateUser+'</td>');
			var td_updatedate = $('<td>'+updateDate+'</td>');
			tr_.append(td_0.append(checkbox_)).append(td_name).append(td_reportto).append(td_remark).append(td_updateuser).append(td_updatedate);
			table.find('tbody').append(tr_);
			checkbox_.check();
			
			//删除按钮是否显示
			showDeleteBtn();
		}
	}else{
		table.hide();
		$('#reporter_nocontent_table').show();
		awsuiMessagePage();
	}
	
	clickReportNameEvent();
}
/**
 * 初始化业务线名称select2组件
 */
function renderMreportSelect2() {
	var select2DataJson = $("#select2Data").text();
	if (typeof (select2DataJson) != 'undefined' && select2DataJson != '' && typeof (select2DataJson) == 'string') {
		select2DataJson = JSON.parse(select2DataJson);
	}
	var opt = {
		width : "100%",
		placeholder:"请选择",
		data : select2DataJson
	};
	reportNameSelect2 = $("#reportName").select2(opt);
}
/**
 * 编辑点击事件
 */
function clickReportNameEvent() {
	$('.mName').off('click').on('click',function() {
		var target = $(this);
		var mid = target.parent().attr('mid');
		var title = target.text();
		var mNo = target.attr("mno");
		var reporteTo =target.attr("reporteTo");
		var remark=target.attr("remark");
		editReport(mid,title,mNo,reporteTo,remark);
	});
	
}
function renderAddress(mid,mNo,reporteTo,remark){
	if (typeof (mid)!="undefined" && mid!=""){
		reportNameSelect2.val(mNo).trigger("change");
		$("#reportUser").val(reporteTo).trigger("change");
		$("#reportRemark").val(remark);
	}else{
		//reportNameSelect2.val("").trigger("change");
		$("#reportUser").val("").trigger("change");
		$("#reportRemark").val("");
	}
}

/**
 * 打开编辑汇报线的对话框
 * @param mid 汇报线id
 * @param title 汇报线名称
 */
function editReport(mid,title,mNo,reporteTo,remark) {
	renderAddress(mid,mNo,reporteTo,remark);
	$("#editReportDlg").dialog({
		scrollDiv:$("#reportToMeDlgContent"),
		height:330,
		buttons:[{
			text:'确定',cls:"blue",handler:function(){
				saveMreporterContent(mid);
			},
		},{
			text:'关闭',handler:function(){$("#editReportDlg").dialog("close");}
		}]
	});
	if (typeof (title)=="undefined" || title==""){
		title="新建";
	}
	$("#editReportDlg").dialog("option","title",title);
}

/**
 * * 保存汇报线
 * @param id 汇报线id
 */
function saveMreporterContent(mid) {
	if (typeof (mid)!="undefined" && mid!=""){
	
	}
	var reportName = $("#reportName").val();
	var reporteTo = $("#reportUser").val();
	var remark = $("#reportRemark").val();
	if(reportName==""){
		$.simpleAlert("请选择业务线", 'warning');
		return false;
	}
	if(reporteTo==""){
		$.simpleAlert("请填选被汇报人", 'warning');
		return false;
	}
	awsui.ajax.request({
		url : "./jd",
		method : "POST",
		data : {
			sid:$("#sid").val(),
			cmd:"CONSOLE_M_ORG_USER_MREPORTER_SAVE",
			id:mid,
			reportName:reportName,
			reporter:userId,
			reporteTo:reporteTo,
			remark:remark
		},
		ok : function(r) {
			var dataJson = r.data.data;
			if (typeof (dataJson) != 'undefined' && dataJson != '' && typeof (dataJson) == 'string') {
				dataJson = JSON.parse(dataJson);
			}
			renderMreporterTable(dataJson);
			$.simpleAlert("保存成功",r.result);
			$("#editReportDlg").dialog("close");
		},
		err:function(r){
		}
	});
}

/**
 * 删除汇报线
 */
function delReport() {
	var ids = getSelectedData();
	if (ids == '') {
		return $.simpleAlert("请选择要删除的数据", 'warning');
	}
	ids = ids.substr(0,ids.length-1);
	var options = {
		title : "删除",
		content: "确定要删除吗？",
		onConfirm: function(){
			awsui.ajax.request({
				url : "./jd",
				method : "POST",
				data : {
					sid:$("#sid").val(),
					cmd:"CONSOLE_M_ORG_USER_MREPORTER_DELETE",
					userId:userId,
					ids:ids
				},
				ok : function(r) {
					var dataJson = r.data.data;
					if (typeof (dataJson) != 'undefined' && dataJson != '' && typeof (dataJson) == 'string') {
						dataJson = JSON.parse(dataJson);
					}
					renderMreporterTable(dataJson);
					$.simpleAlert("删除成功", 'ok');
				},
				err:function(r){
				}
			});
		},
		onClose : function(){}
	};
	$.confirm(options);
}
function getSelectedData() {
	var ids = '';
	$('.mreporterCheckbox').each(function(index, ele) {
		if (ele.checked) {
			ids += ele.value + ',';
		}
	});
	return ids;
}
/**
 * 刷新汇报线数据
 */
function refreshReport() {
	awsui.ajax.request({
		url : "./jd",
		method : "POST",
		data : {
			sid:$("#sid").val(),
			cmd:"CONSOLE_M_ORG_USER_MREPORTER_REFRESH",
			userId:userId
		},
		ok : function(r) {
			var dataJson = r.data.data;
			if (typeof (dataJson) != 'undefined' && dataJson != '' && typeof (dataJson) == 'string') {
				dataJson = JSON.parse(dataJson);
			}
			renderMreporterTable(dataJson);
			
			$.simpleAlert("已刷新", 'info');
		},
		err:function(r){
		}
	});
}

/**
 * 查看向我汇报的
 */
function reportToMe() {
	openDialog();
	getReportToMeData()
}

/**
 * 打开向我汇报的对话框
 */
function openDialog() {
	$("#reportToMeDlg").dialog({
		scrollDiv:$("#reportToMeDlgContent"),
		height:430,
		buttons:[{text:'关闭',handler:function(){$("#reportToMeDlg").dialog("close");}}]
	});
}

/**
 * 向后台请求向我汇报的汇报线数据
 */
function getReportToMeData() {
	awsui.ajax.request({
		url : "./jd",
		method : "POST",
		data : {
			sid:$("#sid").val(),
			cmd:"CONSOLE_M_ORG_USER_MREPORTER_REPORTTOME",
			userId:userId
		},
		ok : function(r) {
			var dataJson = r.data.data;
			if (typeof (dataJson) != 'undefined' && dataJson != '' && typeof (dataJson) == 'string') {
				dataJson = JSON.parse(dataJson);
			}
			$("#report2me_accordion").empty();
			$("#report2me_accordion").accordions({
				list:dataJson
			});
			if (dataJson.length<=0){
				$("#reportToMeDlgContent").hide();
				$("#dlg_nocontent").show();
				awsuiMessagePage();
			}
		},
		err:function(r){
			alert("server exception!");
		}
	});
}