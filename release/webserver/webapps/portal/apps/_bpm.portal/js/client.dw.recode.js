$(document).ready(function() {
	gotoRecordPage(1);
	$("#pageFrame").load(function() {
		var frameWindow = $("#pageFrame")[0].contentWindow;
		$(frameWindow).unload(function() {
			return false;
			removeUnsave(frameWindow.$("#processInstId").val());
		});
	});
});

//isRefresh 是否刷新（默认刷新）
function gotoRecordPage(pageNow, isRefresh, condition,fn) {
	isRefresh = isRefresh == null ? true : isRefresh;
	var params = {};
	params['sid'] = sessionId;
	params['cmd'] = 'CLIENT_DW_RECORD_DATA_JSON';
	params['appId'] = $("#appId").val();
	params['pageNow'] = pageNow;
	params['processGroupId'] = processGroupId;
	params['dwViewId'] = dwViewId;
	if (null != condition) {
		params['condition'] = condition;
	}
	var p = {
		url : './jd',
		dataType : "json",
		data : params,
		ansyc : false,
		success : function(res) {
			if (res != null) {
				if (isRefresh) {
					doSingleRecord(res);
				} else {
					setPageBarRecord(res.items[0]);
				}
				if(fn!=null){
					fn();
				}
			} else {
				$.simpleAlert("数据加载失败", "error", 2000, {
					model : true
				});
			}
		},
		error : function(data, ioArgs) {
			$.simpleAlert("数据加载失败！请查看log日志", "error", 2000, {
				model : true
			});
		}
	}
	awsui.ajax.request(p);
}

function doSingleRecord(res) {
	processInstId = res.items[0].processInstId;
	if (processInstId == null || processInstId == "") {
		addDataBySingleRecord();
		$("#Pagination").html("");
		return;
	}
	if (processInstId == "0") {
		addDataBySingleRecord(frmMain, 'CLIENT_DW_GETADDSINGLERECORD_URL');
	} else {
		var sid = document.getElementById("sid").value;
		pageFrame.location = encodeURI("./w?sid=" + sid + "&cmd=CLIENT_DW_RECORD_OPEN&bindid=" + processInstId);
		var showPrintBtn = res.items[0].showPrintBtn;
		//隐藏打印按钮
		if (showPrintBtn == "false") {
			$("#dw_pBtn").hide();
		}else{
			$("#dw_pBtn").show();
		}
		if (res.items[0].formId != "undefined" || res.items[0].formId != undefined) {
			document.getElementById("formModelId").value = res.items[0].formId;
			document.getElementById("processInstId").value = processInstId;
		}
		try {
			document.all['pageFrame'].style.height = document.body.clientHeight - 100;
			//-toolbar的高度
		} catch(e) {
		}
	}
	setPageBarRecord(res.items[0]);
}

/*
 * 分页控制
 */
function setPageBarRecord(res) {
	var pageNow = res.pageNow ? res.pageNow : 1;
	$("#pageNow").val(pageNow);
	//刷新按钮时调用此数值
	var total = res.total ? res.total : 0;
	$("#Pagination").pagination(total, {
		pageLimit : 1,
		showItem : 5,
		currentPage : pageNow - 1,
		ellipseCount : 1,
		ellipseText : "...",
		linkTo : "#",
		prevText : "上一条",
		nextText : "下一条",
		prevShowAlways : true,
		nextShowAlways : true,
		showIfSinglePage : true,
		loadFirstPage : false,
		showDisplay : true,
		display : " 共 {2} 条",
		callback : function(pageNum, start, dom) {
			var AWSFormUtil = $("#pageFrame")[0].contentWindow.AWSFormUtil;
			if (AWSFormUtil != null) {
				var isChange = AWSFormUtil.checkModifyState();
				if (isChange) {
					var isCancel = true;
					awsui.MessageBox.confirm("提示", "切换此数据会丢失未保存的信息，是否继续？", function() {
						isCancel = false;
						AWSFormMainAPI.isSingleRecordCreate = false;
						gotoRecordPage(pageNum);
					}, function() {
						gotoRecordPage(pageNow, false);
					}, function() {
						if (isCancel) {
							gotoRecordPage(pageNow, false);
						}
					});
				} else {
					AWSFormMainAPI.isSingleRecordCreate = false;
					gotoRecordPage(pageNum);
				}
			} else {
				AWSFormMainAPI.isSingleRecordCreate = false;
				gotoRecordPage(pageNum);
			}
		}
	});
}

function openFromById(processInstId) {
	var sid = document.getElementById("sid").value;
	pageFrame.location = encodeURI("./w?sid=" + sid + "&cmd=CLIENT_DW_RECORD_OPEN&bindid=" + processInstId);
	AWSFormMainAPI.isSingleRecordCreate = false;
	$('#singleDlg').dialog("close");
}

function removeUnsave(processInstId) {
	//此处处理清理数据的工作
	//包括新建的没有业务数据的流程实例，清理BO附件表中的临时数据
	awsui.ajax.request({
		alert : false,
		type : "POST",
		url : "./jd",
		dataType : "json",
		data : {
			cmd : "CLIENT_BPM_WORKLIST_TASK_NOBO_REMOVE",
			sid : $("#sid").val(),
			processInstId : processInstId
		},
		success : function(data) {
			//this.onloadEvent();
		}
	});

}

function insertSecurityLayer(html) {
	$("#securityOptionZone").remove();
	if (html.length > 10) {//就是判断html是否为空
		$("#Pagination").after(html);
		$("#securityOptionZone").find("input").check();
		$("input[name='securityLayer']").check("enable");
		$("input[name='securityLayer']").on("ifChecked", function () {
			if ($(this).prop("checked")) {
				var securityLayer = $(this).val();
				$("#pageFrame").get(0).contentWindow.AWSFormMainUtil.setSecurity(securityLayer);
				return false;
			}
		});
	}
}

var AWSFormMainUtil = {
	checkSaveAndTransactBtn : function() {
		return true;
	},
	checkExtendBtn : function (){
		return false;
	},
	commonGridNavBtnAction : function(rowId) {
		disableAll();
		window.frames["dialog_c_m_page_frame"].AWSCommonGrid.openRowDataByNav(rowId);
		return false;
	}
};