$(function () {
	options = {
		left: {
			target: "#wpsfiles_left",
			closable: false
		},
		separater: {
			target: "#wpsfiles_separater"
		},
		right: {
			target: "#wpsfiles_right"
		}
	};
	$("#wpsfiles").layout(options);
	initProfileTab();
	$(".aws-simple-tab-content").height($(window).height() - 45);
});
var CloudFile = {
	addCallbackFn: function (addFn, options, data, currentFileCount) {
		var e;
		var flag = true;
		if (typeof(addFn) == "function") {
			var returnValue = addFn(e, data);
			if (returnValue == false) {
				flag = false;
			}
		} else {
			//三员开启  上传文件名必须包含秘级信息
			var boItemName = options.fileDomId;
			if ($("select[uid=securityLevelSelBo_" + boItemName + "]").length > 0) {
				var securityLevelSel = $("select[uid=securityLevelSelBo_" + boItemName + "]").val();
				var canUpFile = true;
				$.each(data.files, function (index, file) {
					var fileName = file.name;
					if (securityLevelSel == '0') {//普通
						if (fileName.indexOf("普通") < 0) {
							canUpFile = false;
						}
					} else if (securityLevelSel == '1') {//秘密
						if (fileName.indexOf("秘密") < 0) {
							canUpFile = false;
						}
					} else if (securityLevelSel == '2') {//机密
						if (fileName.indexOf("机密") < 0) {
							canUpFile = false;
						}
					} else if (securityLevelSel == '3') {//绝密
						if (fileName.indexOf("绝密") < 0) {
							canUpFile = false;
						}
					}
				});
				if (!canUpFile) {
					$.simpleAlert("上传文件名必须包含所选密级信息", 'info', 3000);
					return false;
				}
			}
			if (options.numLimit != 0 && options.numLimit < currentFileCount + data.originalFiles.length) {
				$.simpleAlert(上传文件总数不允许超过 + options.numLimit, "info");
				flag = false;
			}
			if (data.originalFiles.length > 0) {
				$.each(data.originalFiles, function (index, file) {
					if (file.size > 0) {
						if (options.sizeLimit != 0 && options.sizeLimit < file.size) {
							flag = false;
							var _sizeLimitStr = AWSFile.formatSize(options.sizeLimit);
							_sizeLimitStr = _sizeLimitStr.replace(".00", "");
							$.simpleAlert(文件大小不允许超过 + _sizeLimitStr, "info", 2000);
							return false;
						}
					} else {
						flag = false;
						$.simpleAlert(空文件不能上传, "info", 2000);
						return false;
					}
				});
			}
			var accept = "";
			if (options.filesToFilter) {
				var acceptFile = options.filesToFilter[0][1];
				if (acceptFile) {
					var acceptFilter = acceptFile.split(";").join(",");
					accept = acceptFilter.replace(/\*/g, "");
				}
			}
			if (flag) {
				$.each(data.files, function (index, file) {
					accept = accept.toLowerCase();	// 忽略文件类型大小写
					if (accept.length > 0) {
						var dotIndex = file.name.lastIndexOf(".");
						if (dotIndex == -1) {
							flag = false;
							$.simpleAlert(文件类型不正确, "info", 2000);
							return false;
						}
						var fileType = file.name.substring(dotIndex, file.name.length);
						fileType = fileType.toLowerCase();	// 忽略文件类型大小写
						if ((accept + ",").indexOf(fileType + ",") == -1) {
							flag = false;
							$.simpleAlert(文件类型不正确, "info", 2000);
							return false;
						}
					}
					if (file.size > 0) {
						try {
							if (options.isShowProgress) {
								AWSFile.upfileAddCallBackFun(file.name, file.type, file.size);
							}
						} catch (e) {
						}
					}
				});
			}
		}
		return flag;
	},
	doneCallbackFn: function (doneFn, options, data) {
		var e;
		if (typeof(doneFn) == "function") {
			doneFn(e, data);
		} else {//附件
			var fileValue = $("#" + options.fileDomId).val();
			if (!fileValue) {
				fileValue = '';
			}
			var oldFileArray = fileValue.split("@@@@");
			// 上传成功将上传后的名称赋值给真正这个字段的值
			$.each(data.files, function (index, file) {
				//忘记处理什么问题了，回到PC端同名文件无法上传的问题
				// if($.inArray(file.name, oldFileArray) > -1) { // 如果旧数据包含新上传的文件，那么不执行上传
				// 	return true;
				// }
				if (options.saveFile) {//处理表单中的UI组件的特殊方法
					var fileName = file.name;
					try {
						fileName = data.result.data.data.attrs.fileName;
					} catch (e) {
					}
					fileValue = fileValue + "@@@@" + fileName;
					options.saveFile(fileName, file.size, options.fileDomId, options.boId, options.groupValue, options.fileValue, options.repositoryName);
				}
			});
			if (fileValue.startWith("@@@@")) {
				fileValue = fileValue.substring(4, fileValue.length);
			}
			$("#" + options.fileDomId, parent.document).val(fileValue);
		}
	}
}

function saveCloudDCFile(options, addCallback, completeCallback, doneCallback) {
	var files = [];
	$("#content iframe").each(function () {
		var iframeId = $(this).attr("id");
		var ifrm = $("#" + iframeId)[0];
		var win = ifrm.contentWindow ? ifrm.contentWindow : (ifrm.contentDocument.document ? ifrm.contentDocument.document : ifrm.contentDocument);
		try{
			files = files.concat(win.getFiles());
		}catch(e){}
	});
	if (files.length == 0) {
		$.simpleAlert("请选择要上传的文件", "error");
		return;
	}
	AWSFile.currentLoading_t = 0;
	AWSFile.currentLoading_t_progress = 1;
	var currentFileCount = 0;
	var fileVal = $("#" + options.fileDomId, parent.document).val();
	if (fileVal) {
		currentFileCount = fileValue.split("@@@@").length;
	}
	var newData = {};//新文件对象
	var datas = new Array();//文件集合
	var len = files.length;
	if (len > 0) {
		for (var i = 0; i < len; i++) {
			var data = {};//文件对象
			data["name"] = files[i]["fileName"];//文件名称
			data["type"] = files[i]["fileType"];//文件类型
			data["size"] = files[i]["fileSize"];//文件大小
			datas.push(data);//填充
		}
	}
	newData["files"] = datas;
	newData["originalFiles"] = datas;
	if (CloudFile.addCallbackFn(addCallback, options, newData, currentFileCount)) {
		awsui.ajax.request({
			type: "POST",
			url: "./jd?sid=" + $("#sid").val() + "&cmd=CLIENT_FILE_CLOUDDC_SAVE_CLOULDDC_2_UIFILE",
			async: false,
			data: {
				appId: appId,
				groupValue: groupValue,
				fileValue: fileValue,
				repositoryName: repositoryName,
				boName: boName,
				boItemName: boItemName,
				boId: boId,
				processInstId: processInstId,
				taskInstId: taskInstId,
				remark: '',
				isCreate: true,
				files: JSON.stringify(files),
				boDefId: boDefId
			},
			ok: function (data) {
				//$.simpleAlert(上传成功, "ok", 2000);
				var datas = data.data.datas;
				for (var i = 0; i < datas.length; i++) {
					var dataArray = [];
					var data = {};//文件对象
					data["name"] = files[i]["fileName"];//文件名称
					data["type"] = files[i]["fileType"];//文件类型
					data["size"] = files[i]["fileSize"];//文件大小
					dataArray.push(data);//填充
					newData = {};
					newData["files"] = dataArray;
					newData["originalFiles"] = dataArray;
					var json = datas[i];
					newData["result"] = json;
					if (typeof(completeCallback) == "function") {
						var e;
						completeCallback(e, newData);
					}
					CloudFile.doneCallbackFn(doneCallback, options, newData);
				}
				setTimeout(function () {
					parent.FrmDialog.close();
				}, 1000);
			},
			err: function () {
			}
		});
	}
}

function initProfileTab() {
	for(var i = 0;i < profiles.length;i++){
		var cloudId = profiles[i].cloudId;
		var cloudAppId = profiles[i].appId;
		formSubmit(cloudId, $("#sid").val(), appId, 'CLIENT_FILE_CLOUDDC_PULL_PAGE', fileValue, groupValue, repositoryName, processInstId, taskInstId, boId, boItemName, boDefId, boName, cloudId, cloudAppId);
	}
	$("#content_tab").find("a:first").click();
}

function formSubmit(iframeId, sid, appId, cmd, fileValue, groupValue, repositoryName, processInstId, taskInstId, boId, boItemName, boDefId, boName, cloudId, cloudAppId) {
	var html = '';
	var url = './w';
	html += '<html>';
	/*html += '<head>';
	html += '<title>loading...</title>';
	html += '<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">';
	html += '</head>';*/
	html += '<body style="overflow:hidden;">';
	html += '<p>&nbsp;</p>';
	html += '<p align="center"><img src="../commons/js/jquery/themes/default/ui/images/loading.gif"><br><span style="font-family:Arial;color:gray;font-size:11px">loading...</span></p>';
	html += '<p>&nbsp;</p>';
	html += "<form action='" + url + "' method='post' target='_self' id='postData_form'>";
	html += "<input id='appId' name='appId' type='hidden' value='" + appId + "'/>";
	html += "<input id='sid' name='sid' type='hidden' value='" + sid + "'/>";
	html += "<input id='cmd' name='cmd' type='hidden' value='" + cmd + "'/>";
	html += "<input id='fileValue' name='fileValue' type='hidden' value='" + fileValue + "'/>";
	html += "<input id='groupValue' name='groupValue' type='hidden' value='" + escape(groupValue) + "'/>";
	html += "<input id='repositoryName' name='repositoryName' type='hidden' value='" + repositoryName + "'/>";
	html += "<input id='processInstId' name='processInstId' type='hidden' value='" + processInstId + "'/>";
	html += "<input id='taskInstId' name='taskInstId' type='hidden' value='" + taskInstId + "'/>";
	html += "<input id='boId' name='boId' type='hidden' value='" + boId + "'/>";
	html += "<input id='boItemName' name='boItemName' type='hidden' value='" + boItemName + "'/>";
	html += "<input id='boDefId' name='boDefId' type='hidden' value='" + boDefId + "'/>";
	html += "<input id='boName' name='boName' type='hidden' value='" + boName + "'/>";
	html += "<input id='cloudId' name='cloudId' type='hidden' value='" + cloudId + "'/>";
	html += "<input id='cloudAppId' name='cloudAppId' type='hidden' value='" + cloudAppId + "'/>";
	html += "</form>";
	html += "</body>";
	html += "</html>";
	document.getElementById(iframeId).contentWindow.document.write(html);
	setTimeout(function () {
		document.getElementById(iframeId).contentWindow.document.getElementById('postData_form').submit();
	}, 100);
}