jQuery(document).ready(function() {
    setTimeout(init, 100);
	setTimeout((function() {
		initDoc($('#processDefId').val());
	}), 500);
});

var contentHtml;

function init() {
	var height = parent.$("#toolbar-area").height() - 100;
	var config = $.extend(processDocToolbar, {autoHeightEnabled: false, initialFrameHeight: height, UEDITOR_HOME_URL: "../commons/plug-in/ueditor/"});
	var um = UE.getEditor("docContent", config);
}

function initDoc(processDefId) {
	//初始化标签选择(活动的标签)
	try {
		if (!parent.workflowDocumentTypeFlag) {
			if (docType == 'km') {
				window.parent.jQuery('li[toolbarId=toolbar_KM]').trigger('click');
			}
		} else {
			if (window.parent.jQuery('li[toolbarId=toolbar_processDoc]').attr('active') == 'true') {
				//临时改变docType值,不会存入数据文件,只为显示
				docType = 'doc';
			}
		}
	} catch(e) {
	}
	try {
		parent.workflowDocumentTypeFlag = true;
	} catch(e) {
	}
	var sid = document.getElementsByName("sid")[0].value;
	var paramsTemp = {
		'sid' : sid,
		'cmd' : "CONSOLE_M_PROCESS_DOCUMENT_GETDOC",
		'processDefId' : processDefId,
		'docType' : docType,
		'processDocument' : parent.parent.Model.define.processDocument
	};

	$.ajax({
		url : "./w",
		data : paramsTemp,
		type : "post",
		success : function(rs) {
			if (docType == 'km' && parent.FlexProcessDesignerPortal == null) {
				document.body.innerHTML = rs;
			} else {
				var ueditor = UE.getEditor("docContent");
				ueditor.ready(function () {
					ueditor.setContent(rs);
				});
				old_rs = rs;
			}
			document.getElementById("loading").style.display = "none";
			document.getElementById("processDocument").style.display = "";
		},
		error : function(XMLHttpRequest, textStatus, errorThrown) {
			$.simpleAlert('打开流程文档失败', "error", 2000);
		}
	});
}

var old_rs = '';
var new_rs = '';
function saveWfDocument() {
	var sid = document.getElementsByName("sid")[0].value;
	var processDocument = UE.getEditor("docContent").getContent();
	parent.parent.Model.define.processDocument = processDocument;
}
