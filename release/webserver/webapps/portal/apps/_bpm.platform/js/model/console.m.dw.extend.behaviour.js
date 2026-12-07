$(document).ready(function() {
	initDwJavaScript({
		width : $("#javaScriptArea").parent().width(),
		height : $(window).height() - 60,
		showInfo : showInfo,
		title : parent.$(".dlg-title").text()
	});
	$("#eventcall").on("keydown", function(e) {
		enterToedit(e);
	});
	$(".awsui-textbox.dw").width($(".awsui-ux.dw").width()/2 - 110);
});

function saveBehaviour(type) {
	var sid = document.getElementById("sid").value;
	var btid = document.getElementById("btid").value;
	var processGroupName = parent.parent.document.getElementById("processGroupName").value;
	var processGroupId = parent.parent.document.getElementById("processGroupId").value;
	var btname = document.getElementById("butname").value;
	// 按钮名称
	var eventcall = document.getElementById("eventcall").value;
	// 事件调用
	var eventscript = javascriptEditor.getValue();
	if (btname == "") {
		$.simpleAlert("[" + 名称 + "]" + 不允许为空, "info", 2000);
		return;
	}
	if (!checkvalue2(名称, btname)) {
		return;
	}
	if (eventcall == "") {
		$.simpleAlert("[" + JavaScript事件调用 + "]" + 不允许为空, "info", 2000);
		return;
	} else if (/^[0-9]/.test(eventcall)) {
		$.simpleAlert("[" + JavaScript事件调用 + "]" + 不允许以数字开头, "info", 2000);
		return;
	} else {
		eventcall = (document.getElementById('event').value) + '=' + eventcall;
	}
	if (eventcall.indexOf("\"") > 0) {
		$.simpleAlert("[" + JavaScript事件调用 + "]" + 中不允许包含英文双引号, "info", 2000);
		return;
	}
	if (eventscript == "") {
		$.simpleAlert("[" + JavaScript事件脚本 + "]" + 不允许为空, "info", 2000);
		return;
	}
	var msg = checkJavaScript(eventscript);
	if (msg != "") {
		$.simpleAlert(msg, "info", 2000);
		return;
	}
	// ajax提交保存
	var params = {};
	params['sid'] = sid;
	params['cmd'] = "CONSOLE_M_DW_CUSTOM_BEHAVIOUR_SAVE";
	params['processGroupName'] = processGroupName;
	params['processGroupId'] = processGroupId;
	params['btname'] = btname;
	params['eventcall'] = eventcall;
	params['eventscript'] = escape(eventscript);
	params['btid'] = btid;
	params['appId'] = $("#appId").val();
	awsui.ajax.request({
		url : './jd',
		type : 'POST',
		data : params,
		dataType : "json",
		alert : false,
		success : function(ro) {
			if (ro.msg == 'success') {
				window.parent.setDataGridBehavior(ro.data.behaviorJsonData);
				if (type == "0") {
					parent.initSelectByJson(ro.data.id);
					document.getElementById("butname").value = "";
					document.getElementById("eventcall").value = "";
					document.frmMain.eventscript.value = "";
					parent.checkBehaviorButton();
					parent.$.simpleAlert(保存成功, "ok", 2000);
					parent.FrmDialog.close();
				} else {
					parent.initSelectByJson(btid);
					parent.initColumnSelectByJson(btid, false);
					parent.$.simpleAlert(修改成功, "ok", 2000);
					parent.FrmDialog.close();
				}
			} else {
				var msg = ro.msg;
				if (ro.data && ro.data.desc){
					msg += "\n"+ro.data.desc;
				}
				parent.$.simpleAlert(msg, "error", 2000);
			}
		}
	});

}
