$(document).ready(function () {
	initDwJavaScript({
		width: $("#javaScriptArea").parent().width(),
		height: $(window).height() - 60,
		showInfo: showInfo,
		title: parent.$(".dlg-title").text()
	});
	$("#eventcall").on("keydown", function (e) {
		enterToedit(e);
	});
	$(".awsui-textbox.dw").width($(".awsui-ux.dw").width() / 2 - 60);
	document.onkeydown = function (event) {
		if (event.ctrlKey == true && event.keyCode == 83) {//Ctrl+S
			if (!saveButton.isAjaxLock) {
				//saveButton(true); //TODO
			}
			event.preventDefault();
			return false;
		}
	};
});

// 确定按钮事件
function saveButton(isKey) {
	var sid = document.getElementById("sid").value;
	var btid = document.getElementById("btid").value;
	var appId = parent.document.getElementById("appId").value;
	var processGroupName = parent.parent.document.getElementById("processGroupName").value;
	var processGroupId = parent.parent.document.getElementById("processGroupId").value;
	var btname = document.getElementById("butname").value;
	// 按钮名称
	var eventcall = document.getElementById("eventcall").value;
	// 事件调用
	var eventscript = javascriptEditor.getValue();
	// 事件脚本
	var aftereventcall = "";
	//去除空格
	if (btname == "") {
		$.simpleAlert("[" + 名称 + "]" + 不允许为空, "info", 2000);
		return;
	}
	if (!checkvalue2(名称, btname)) {
		return;
	}
	if (eventcall == "") {
		$.simpleAlert("[" + 事件调用 + "]" + 不允许为空, "info", 2000);
		return;
	}
	if (/^[0-9]/.test(eventcall)) {
		$.simpleAlert("[" + 事件调用 + "]" + 不允许以数字开头, "info", 2000);
		return;
	}
	if (eventcall.indexOf("\"") > 0) {
		$.simpleAlert("[" + 事件调用 + "]" + 中不允许包含英文双引号, "info", 2000);
		return;
	}
	if (eventscript == "") {
		$.simpleAlert("[" + 调用脚本 + "]" + 不允许为空, "info", 2000);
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
	params['appId'] = appId;
	params['cmd'] = "CONSOLE_M_DW_CUSTOM_SAVE";
	params['processGroupName'] = processGroupName;
	params['processGroupId'] = processGroupId;
	params['btname'] = btname;
	params['eventcall'] = eventcall;
	params['eventscript'] = escape(eventscript);
	params['beforeeventcall'] = "";
	params['beforeeventscript'] = "";
	params['aftereventcall'] = aftereventcall;
	params['btid'] = btid;
	saveButton.isAjaxLock = true;
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		data: params,
		dataType: "json",
		alert: false,
		success: function (ro) {
			saveButton.isAjaxLock = false;
			if (ro.data.status == "1") {
				var rowindexs = document.getElementById("rowIndexs").value;
				if (rowindexs != -1) {
					var rowData = parent.grid.awsGrid("getRowData", rowindexs);
					rowData["BUTTON_NAME"] = ro.data.btname;
					rowData["BUTTON_ID"] = ro.data.extendbutid;
					parent.grid.awsGrid("setEditData", rowData);
					var isNew = true;
					for (var i = 0; i < parent.buttons.length; i++) {
						if (parent.buttons[i][1] == ro.data.extendbutid) {
							isNew = false;
							parent.buttons[i][0] = ro.data.btname;
							break;
						}
					}
					if (isNew) {
						parent.buttons.push([ro.data.btname, ro.data.extendbutid]);
					}
				} else {
					//更改新建方式,所以暂时保留
					parent.doInsertRowData(ro.data.extendbutid, ro.data.btname);
				}
				parent.grid.awsGrid("quitEditMode");
				parent.saveNewOrDeleteButton();
				if (!isKey) {
					parent.FrmDialog.close();
				}
				//$.simpleAlert('保存成功', 'ok', 2000, {callback : function() {parent.FrmDialog.close();}});
			} else {
				var msg = ro.msg;
				if (ro.data && ro.data.desc) {
					msg += "\n" + ro.data.desc;
				}
				$.simpleAlert(msg, "error", 2000);
			}
		}
	});
}

function setSysButtonDefault(btid) {
	if (btid == "new_ID") {//新增
		$("#eventcall").val("newF()");
		javascriptEditor.setValue("function newF(){ \n  addData(); \n  return false; \n}");
	} else {//删除
		$("#eventcall").val("deleteF()");
		javascriptEditor.setValue("function deleteF() { \n  removeData(); \n return false; \n }");
	}
}
