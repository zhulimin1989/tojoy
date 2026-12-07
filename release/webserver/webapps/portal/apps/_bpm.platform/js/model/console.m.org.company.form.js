/**
 * add by zhangmeng
 */
function saveCompany() {
	if (frmMain.companyName.value.length < 1) {
		$.simpleAlert(单位名称不允许为空, "info", 2000, {
			model : true
		});
		try {
			parent.parent.enableAll();
		} catch(e) {
		}
		return false;
	}
	if (frmMain.companyNo.value.length < 1) {
		$.simpleAlert(单位代码不允许为空, "info", 2000, {
			model : true
		});
		try {
			parent.parent.enableAll();
		} catch(e) {
		}
		return false;
	}
	if (orgCheckSymbols(frmMain.companyName.value, false)) {
		$.simpleAlert(单位名称不允许包含特殊符号不能包含 + "?", "info", 2000, {
			model : true
		});
		try {
			parent.parent.enableAll();
		} catch(e) {
		}
		return false;
	}
	if (checkSymbols(frmMain.companyNo.value, false, false, false)) {
		$.simpleAlert(单位代码不允许包含特殊符号不能包含, "info", 2000, {
			model : true
		});
		try {
			parent.parent.enableAll();
		} catch(e) {
		}
		return false;
	}
	if (checkSymbols(frmMain.companyType.value, false, false, false)) {
		$.simpleAlert(单位类型不允许包含特殊符号不能包含, "info", 2000, {
			model: true
		});
		try {
			parent.parent.enableAll();
		} catch (e) {
		}
		return false;
	}
	if (frmMain.companyType.value.length > 0 && !validateLengthAndSpace(单位类型, frmMain.companyType.value, 128, true, false)) {
		try {
			parent.parent.enableAll();
		} catch (e) {
		}
		return false;
	}
	if (frmMain.companyDesc.value.length > 0 && !validateLengthAndSpace(单位描述, frmMain.companyDesc.value, 225, true, false)) {
		try {
			parent.parent.enableAll();
		} catch (e) {
		}
		return false;
	}
	if(!orgExtendParams.saveValidata()){
		try {
			parent.parent.enableAll();
		} catch (e) {
		}
		return false;
	}
	
	var param = {};
	for (var i = 1; i <= 5; i++) {
		param["Ext" + i] = $("#extend" + i).val();
	}
	param.BeginDate = $("#BeginDate").val();
	param.EndDate = $("#EndDate").val();
	param.Closed = $("#Closed").prop("checked");
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		dataType : 'JSON',
		data : {
			sid : frmMain.sid.value,
			cmd : 'CONSOLE_M_ORG_COMPANY_SAVE',
			companyId : frmMain.companyId.value,
			companyName : frmMain.companyName.value,
			companyDesc : frmMain.companyDesc.value,
			companyType: $("#companyType").val(),
			companyNo : frmMain.companyNo.value,
			t1 : "",
			workcanlendar: frmMain.workcanlendar != null ? frmMain.workcanlendar.value : "",
			param: awsui.encode(param)
		},
		success : function(r) {
			if (frmMain.companyId.value.length == 0) {
				if(awsui.ajax.ok(r)){
					var parentTree = parent.parent.parent.orgTree;
					parentTree.addNode(r.data.data, parentTree.getNodeDomById('AWS_NODE_RT_ID_Org'), function() {
						parentTree.initStyles();
						parentTree.initIcon(r.data.data);
					});
					parentTree.initEvent();
					$("#CloseDate").val(r.data.closeDate);
					setTimeout(function() {
						parent.parent.window.location = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_COMPANY_LIST");
						parent.parent.FrmDialog.close();
					}, 100);

				} else {
					try {
						parent.parent.enableAll();
					} catch(e) {
					}
				}
			} else {
				var parentTree = parent.parent.orgTree;
				//刷新树节点
				var did = "AWS_NODE_OC_ID_" + frmMain.companyId.value;
				var node = parentTree.getNodeById(did);
				var pNode = parentTree.getNodeById(node.pid);
				$("#CloseDate").val(r.data.closeDate);
				$("#UpdateDate").val(r.data.updateDate);
				parent.parent.loadOrgTreeNode(pNode);
				parent.parent.orgTab.setTitle(frmMain.companyId.value, frmMain.companyName.value,50);
				try {
					parent.enableAll();
				} catch(e) {
				}
				try {
					setTimeout(function () {//刷新表单
						parent.window.location = parent.window.location;
					}, 100);
				} catch (e) {
				}
			}
			//如果是新增，重新定位页面至新增页面
		}
	});
	return true;
	//保存动作发送ajax请求后退出
}

function back(form, mycmd) {
	form.cmd.value = mycmd;
	form.target = "_parent";
	disableAll(form);
	form.submit();
	return false;
}

function openCalenderWin() {
	var html = "<div id='workCalender' title='" + 工作日历 + "' style='width:630px;height:430px;display:none;'><div id='content' class='dlg-content' style='height:350px;'><iframe name='workCalenderDialog' id='workCalenderDialog'  frameborder=0 style='width:100%;height:99%;'   src=''></iframe></div></div>"
	$("#displayArea").append(html);
	var curLocal = $('#workcanlendar').val();
	url = './w?sid=' + frmMain.sid.value + '&cmd=CONSOLE_COMMON_WORKINGCALENDAR&local=' + curLocal;
	$("#workCalenderDialog").attr("src", url);
	$("#workCalender").dialog({
		buttons : [{
			text : 确定,
			cls : "blue",
			handler : function() {
				document.getElementById('workcanlendar').value = $("#workCalenderDialog")[0].contentWindow.document
				.getElementsByName("locallist")[0].value;
				$("#workCalenderDialog")[0].contentWindow.saveWorkCanlendar();
				$("#workCalender").dialog("close");
			}
		}, {
			text : 关闭,
			handler : function() {
				$("#workCalender").dialog("close");
			}
		}]
	});
}
