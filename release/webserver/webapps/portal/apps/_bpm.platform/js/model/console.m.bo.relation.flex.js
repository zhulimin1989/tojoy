function getFlashPlayerVersion() {// ���flashplayer�İ汾 google
	var f = "", n = navigator;
	if (n.plugins && n.plugins.length) {
		for (var ii = 0; ii < n.plugins.length; ii++) {
			if (n.plugins[ii].name.indexOf('Shockwave Flash') != -1) {
				f = n.plugins[ii].description.split('Shockwave Flash ')[1];
				break;
			}
		}
	} else if (window.ActiveXObject) {
		for (var ii = 10; ii >= 2; ii--) {
			try {
				var fl = eval("new ActiveXObject('ShockwaveFlash.ShockwaveFlash."
						+ ii + "');");
				if (fl) {
					f = ii + '.0';
					break;
				}
			} catch (e) {
			}
		}
	}
	return f;
}

/**
 * ��FPD�����ͨ�ŵ�javascript����
 */
/**
 * ��ȡSWF�Ķ���
 * @return {}
 */
function getFPDObject() {
	return swfobject.getObjectById("FlexProcessDesigner");
}

/**
 * ��iframe�У���ȡ��ҳ���е�SWF����
 * @return {}
 */
function getParentFPDObject() {
	return parent.swfobject.getObjectById("FlexProcessDesigner");
}

var info = "\n�����´���������ҽ��л�����ʼ��������";

/*******************************************************************************
 * ������������е�HTMLҳ�����FPD������еķ���
 ******************************************************************************/
/**
 * �ڵ����Ϣ������ϵ���
 * @param {} nodeUUID �ڵ�uuid
 * @param {} nodeName �ڵ����
 */
function setActivityNodeName(nodeUUID, nodeName) {
 	var fpdObj = getFPDObject();
	if (fpdObj && fpdObj.setActivityNodeName!=null) {
	 	fpdObj.setActivityNodeName(nodeUUID, nodeName);
	} else {
		alert("δ����ȷ���û����е����̽ڵ���ƣ�"+info);
		return;
	}
}

function setLine(lineType, json) {
	var fpdObj = getFPDObject();
	if (fpdObj && fpdObj.setLine!=null) {
	 	fpdObj.setLine(lineType, json);
	} else {
		alert("δ����ȷ���û����е��������ԣ�"+info);
		return;
	}
}

/**
 * ���json����֪ͨFPD�ڻ����ϴ�����˹���ڵ������
 * @param {} json
 */
function createOpinion(json) {
	var fpdObj = getFPDObject();
	if (fpdObj && fpdObj.createOpinion!=null) {
	 	fpdObj.createOpinion(json);
	} else {
		alert("δ���ڻ����еĴ����˹���˹���"+info);
		return;
	}
}

/**
 * ���json����֪ͨFPD�ڻ����ϴ���ϵͳ����ڵ������
 * @param {} json
 */
function createRule(json) {
	var fpdObj = getFPDObject();
	if (fpdObj && fpdObj.createRule!=null) {
		fpdObj.createRule(json);
	} else {
		alert("δ���ڻ����еĴ���ϵͳ����"+info);
		return;
	}
}

/**
 * �ر�����ҳ����
 */
function closeActivityPropertiesWin() {
	var fpdObj = getFPDObject();
	if (fpdObj && fpdObj.closeActivityPropertiesWin!=null) {
	 	fpdObj.closeActivityPropertiesWin();
	} else {
		alert("���ܹر����Դ��ڣ����ֶ��رգ�");
		return;
	}
}
function closeOpinionLinePropertiesWin() {
	var fpdObj = getFPDObject();
	if (fpdObj && fpdObj.closeOpinionLinePropertiesWin!=null) {
		fpdObj.closeOpinionLinePropertiesWin();
	} else {
		alert("���ܹر����Դ��ڣ����ֶ��رգ�");
		return;
	}
}
function closeRuleLinePropertiesWin() {
	var fpdObj = getFPDObject();
	if (fpdObj && fpdObj.closeRuleLinePropertiesWin!=null) {
		fpdObj.closeRuleLinePropertiesWin();
	} else {
		alert("���ܹر����Դ��ڣ����ֶ��رգ�");
		return;
	}
}
function closeStartNodePropertiesWin() {
	var fpdObj = getFPDObject();
	if (fpdObj && fpdObj.closeStartNodePropertiesWin!=null) {
		fpdObj.closeStartNodePropertiesWin();
	} else {
		alert("���ܹر����Դ��ڣ����ֶ��رգ�");
		return;
	}
}
function closeEndNodePropertiesWin() {
	var fpdObj = getFPDObject();
	if (fpdObj && fpdObj.closeEndNodePropertiesWin!=null) {
		fpdObj.closeEndNodePropertiesWin();
	} else {
		alert("���ܹر����Դ��ڣ����ֶ��رգ�");
		return;
	}
}

function closeCopyWFWin() {
	var fpdObj = getFPDObject();
	if (fpdObj && fpdObj.closeCopyWFWin!=null) {
		fpdObj.closeCopyWFWin();
	} else {
		alert("���ܹرմ��ڣ����ֶ��رգ�");
		return;
	}
}

function closeWFVersionListWin() {
	var fpdObj = getFPDObject();
	if (fpdObj && fpdObj.closeWFVersionListWin!=null) {
		fpdObj.closeWFVersionListWin();
	} else {
		alert("���ܹرմ��ڣ����ֶ��رգ�");
		return;
	}
}

function closeWindowAndSave() {
	try {
		var fpdObj = getFPDObject();
		fpdObj.closeWindowAndSave();
	} catch(e) {
	}
}

/*******************************************************************************
 * FPD������е���javascript����
 ******************************************************************************/
//Flex�е��õĺ���
//��¼��־
function getXML() {
	return xml;
}

function getServerURL() {
	var url = document.URL;
	var ret = "";
	if(url && url.indexOf("/workflow/")!=-1){
		ret = url.substring(0,url.indexOf("/workflow/"));
	}
	return ret;
}
function issueLog(logContent) {
	var params = Ext.urlEncode({
		sid: sessionId,
		cmd:'WorkFlow_Flex_Design_Issue_Log',
		logContent:logContent
	});
	Ext.Ajax.request({
		url: './w',
		method:'POST',
		params:params,
		success: function(response, options){
		},
		failure: function(response, options){
		}
	});
}
//��������ʹ��
function openWorkFlowCard(workflowId, workflowName, icon) {
	if (icon == "undefined") {
		icon = "iconBMWF";
	}
	try {
		parent.parent.parent.openWorkFlowCard(workflowId, workflowName, icon);
	} catch(e) {
		alert("��ǰ��ƴ��ڲ�֧�ָò�����");
	}
}

function closeWorkFlowCard() {
	try {
		parent.parent.closeCurrentTab();
	} catch(e) {
		if(typeof(parent.parent.opener.openMetaDataCard)!= "undefined"){
			parent.parent.opener.changeBox(parent.parent.opener.frmMain,8);
		}
		parent.window.close();
	}
}
//�������ϵ��õķ���
//ˢ��
function refreshWindow() {
	window.location = getUrl();
}
function refreshNavAndList(){
	try{
		parent.parent.refreshNavAndList();
	}catch(e){}
}

function expImage(imgData, isDownload) {
	Ext.Ajax.request({
		url : './w',
		method : 'POST',
		params : {
			sid : sessionId,
			cmd : 'AWSFPD_Exp_Image',
			wfUUID : workFlowUUID,
			imgData : imgData
		},
		success : function(response, options) {
			if (response.responseText.indexOf('-1') == -1) {
				var tmpURL=encodeURI(response.responseText);
				//if (isDownload) {
					window.open(tmpURL,'_blank');
				//}
			} else {
				alert(response.responseText.substring(2));
			}
		},
		failure : function(response, options) {
			Ext.MessageBox.alert('����ʧ��', '����������ԭ���²���ʧ�ܣ�');
		}
	});
}

function expXPDL() {
	Ext.Ajax.request({
		url : './w',
		method : 'POST',
		params : {
			sid : sessionId,
			cmd : 'AWSFPD_Exp_XPDL',
			wfUUID : workFlowUUID
		},
		success : function(response, options) {
			if (response.responseText.indexOf('-1') == -1) {
				var tmpURL=encodeURI(response.responseText);
				window.open(tmpURL,'_blank');
			} else {
				alert(response.responseText.substring(2));
			}
		},
		failure : function(response, options) {
			Ext.MessageBox.alert('����ʧ��', '����������ԭ���²���ʧ�ܣ�');
		}
	});
}
//��ʼ������
function initLayout() {
	Ext.Ajax.request({
		url : './w',
		method : 'POST',
		params : {
			sid : sessionId,
			cmd : 'WorkFlow_Flex_Design_Iint_Layout',
			wfUUID : workFlowUUID
		},
		success : function(response, options) {
			if (response.responseText.indexOf('-1') == -1) {
				//alert(response.responseText);
				document.getElementById("FlexProcessDesigner").style.display="none";
				var mymask = new Ext.LoadMask(Ext.getBody(),{msg:"AWS���������<br/>���ڼ�����ݣ����Ժ�..."});
				mymask.show();
				setTimeout(function() {
					window.location = getUrl();
				}, 1500);
			} else {
				alert(response.responseText.substring(2));
			}
		},
		failure : function(response, options) {
			Ext.MessageBox.alert('����ʧ��', '����������ԭ���²���ʧ�ܣ�');
		}
	});
}
//����
function wfRun() {
	var url = "./w?sid="+sessionId+"&isShowTabs=true&boxType=2&cmd=WorkFlow_Execute_Worklist&processGroupName="+encodeURI(wfStyle);
	try {
		parent.parent.createViewTab(workFlowId,wfStyle+"-Worklist","",url);
	} catch(e) {
		alert("��ǰ��ƴ��ڲ�֧�ָò�����");
	}
}


/*******************************************************************************
 * ��������
 ******************************************************************************/
function getUrl() {
	var url = encodeURI("./w?sid=" + sessionId
			+ "&cmd=AWSFlexProcessDesigner_Portal&wfId=" + workFlowId
			+ "&editable=" + editable);
	return url;
}

//���ùرմ��ڵ���ʾ
var NeedToConfirm = false;//zhanghf 2010.08.24 ��ʱ�رոù��ܣ��Ѿ�ʵ�ֹر��Զ�����Ĺ���
var ConfirmIds = new Array("cmd");;
var ConfirmValues = new Array();
var ConfirmText = "���ڹرձ�ҳ��ǰ���滭����Ϣ��";

function confirmWhenExit() {
	if(NeedToConfirm) {
		return ConfirmText;
	}
	//closeWindowAndSave();
}

window.onbeforeunload =	confirmWhenExit;
