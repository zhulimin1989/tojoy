function initFile(boItemName, config) {// 附件上传
	if (config) {
		window.boItemName = boItemName;
		var boDefId = config.boDefId;
		var filterFile;
		var first = [];
		var suf = "";
		var boId = frmMain.boId.value;
		var pre = "";
		var fileMaxSize = config.fileMaxSize;
		if (config.uiType == "list") {
			var second = [];
			var ext = config.uiSetting.officeExtList;
			var exts = ext.split(",");
			var realValue = "";
			// 文本类附件
			for (var i = 0; i < exts.length; i++) {
				pre = "(*." + exts[i] + ")," + pre;
				suf = "*." + exts[i] + ";" + suf;
			}
			if (suf.endWith(";")) {
				suf = suf.substring(0, suf.length - 1);
			}
			if (pre.endWith(",")) {
				pre = pre.substring(0, pre.length - 1);
			}
			second.push("Documents " + pre);
			second.push(suf);
			first.push(second);
		} else if (config.albumExtList) {// 图片类附件
			var second = [];
			var ext = config.albumExtList;
			var exts = ext.split(",");
			var realValue = "";
			for (var i = 0; i < exts.length; i++) {
				pre = "*." + exts[i] + ";" + pre;
			}
			if (pre.endWith(",")) {
				pre = pre.substring(0, pre.length - 1);
			}
			second.push("Images (" + pre + ")");
			second.push(pre);
			first.push(second);
		} else if (config.anyFile) {
			filterFile = [[]];
		}
		//对删除绑定一个方法
		AWSFile.removeComplete = function() {
			removeFileCallBack(boItemName);
		}
		var newGroupValue = {
			boItemName : boItemName,
			processInstId : frmMain.processInstId.value,
			taskInstId : "",
			boId : boId,
			boDefId : boDefId
		};
		$("#up_" + boItemName + "_File").upfile({
			sid : frmMain.sid.value,
			appId : frmMain.appId.value,
			groupValue : awsui.encode(newGroupValue),
			fileValue : boItemName,
			numLimit : config.fileCount, //读取bo字段配置
			sizeLimit : parseInt(fileMaxSize) * 1024 * 1024,
			repositoryName : "!form-ui-file-",
			filesToFilter : filterFile,
			fileDomId : boItemName,
			//fileInput : $("#" + boItemName),
			boId : boId,
			isShowProgress : false,
			complete : function(e, data) {
				saveFileCallBack(boItemName);
			},
			appendDom : function(data,$fieldDom){
				var $appendFile = $(data);
				var domAndClasses = [];
				var findClass = function($dom){
					var classStrs = $dom[0].className.split(" ");
					for (var i = 0, size_i = classStrs.length; i < size_i; i++) {
						var classStr = classStrs[i];
						if(/_fileid$/.test(classStr)){
							return classStr;
						}
					}
				}
				$appendFile.each(function(i,v){
					domAndClasses.push({
						classStr : findClass($(v)),
						$dom : $(v)
					});
				});
				for (var i = 0, size_i = domAndClasses.length; i < size_i; i++) {
					var dac = domAndClasses[i];
					var oldDataDom = $fieldDom.find("."+dac.classStr);
					if(oldDataDom.length > 0){
						//已存在的替换
						oldDataDom.replaceWith(dac.$dom);
					}else{
						//追加
						$fieldDom.append(dac.$dom);
					}
				}
			},
			saveFile : function(fileName, fileSize, boItemName, boId, groupValue, fileValue, repositoryName) {
				var cnt = $("textarea[id^=remark]").length + 1;
				var that = this;
				awsui.ajax.get("./w", {
					sid : frmMain.sid.value,
					appId : frmMain.appId.value,
					fileName : fileName,
					fileSize : fileSize,
					boItemName : boItemName,
					boId : boId,
					boDefId : boDefId,
					cnt : cnt,
					processInstId : frmMain.processInstId.value,
					taskInstId : "",
					extendsParam: "{\"DWOpen\":true}",
					cmd : "CLIENT_UI_FILE_SAVE"
				}, function(data, k) {
					var $fieldDom = 	$("#awsuiFile_" + boItemName);
					that.appendDom(data,$fieldDom);
					isShowAllDown(boItemName);
					$fieldDom.find("select.awsui-select").customSelect();
				});
			}
		});
		isShowAllDown(boItemName);
		//$("#download_btn_" + boItemName).show();
		$("#download_btn_" + boItemName).off('click').on('click', function () {
			var formFileIds = "";
			$("#awsuiFile_" + boItemName + " .file_item").each(function () {
				var name = $(this).attr('id');
				if (name != undefined) {
					formFileIds += name + ',';
				}
			});
			if (formFileIds.length > 0) {
				formFileIds = formFileIds.substring(0, formFileIds.length - 1);
			} else {
				$.simpleAlert(请选择要下载的文件);
				return false;
			}
			var params = {
				sid: $("#sid").val(),
				formFileIds: formFileIds
			};
			var url = './jd?cmd=CLIENT_UI_FILE_DOWNLOAD_BATCH_FILES';
			awsui.ajax.post(url, params, function (r) {
				if (r['result'] == 'ok') {
					var url = r.msg;
					if($.browser.isIE8){
						var targetUrlA = $("#targetUrlA-allDown");
						if($("#targetUrlA-allDown").length == 0){
							$("body").append("<iframe style='display:none;' id='targetUrlA-allDown'   ></iframe>")
							targetUrlA = $("#targetUrlA-allDown");
						}
						targetUrlA.attr('src', url);
					}else{
						window.open(url);
					}
					// $("#download_" + boItemName).attr('href', url);
					// $("#download_" + boItemName).trigger("click");
				}
			});
		});
	}
}

function removeFileCallBack(boItemName) {
	var rowData = parent.$grid.awsGrid("getRowData", rowIndx);
	rowData[boItemName] = "";
	isShowAllDown(boItemName);
	parent.$grid.awsGrid("refreshCell", {
		rowIndx : rowIndx,
		dataIndx : boItemName
	});
}
function saveFileCallBack(boItemName) {
	var fileValue = $("#"+boItemName).val();
	parent.updateRuleSpecialSave(fileValue, null, boItemName, rowIndx);
}

var AWSFormMainUtil = {
	changeLevel: function (obj, fid) {
		var params = {};
		params['sid'] = $("#sid").val();
		params['cmd'] = 'CLIENT_BPM_FORM_SET_FILE_SECURITY_LEVEL';
		params['id'] = fid;
		params['value'] = obj.value;
		params['processInstId'] = processInstId.value;
		var that = this;
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			dataType: 'json',
			data: params,
			success: function (res) {
				if (res.result == "ok") {
					//that.casecadeFileLevel(obj);
				} else {
					$.simpleAlert(res.msg, "error", 2000, {
						model: true
					});
				}
			}
		});
	}
};
$(document).ready(function () {
	//附件下载
	$("span.downloadfile").off('click').on('click', function () {
		var formFileIds = "";
		$('input[type=checkbox]:checked').each(function () {
			var name = $(this).attr('formfileID');
			if (name != undefined) {
				formFileIds += name + ',';
			}
		});
		if (formFileIds.length > 0) {
			formFileIds = formFileIds.substring(0, formFileIds.length - 1);
		} else {
			$.simpleAlert("请选择要下载的文件");
			return false;
		}
		var params = {
			sid: frmMain.sid.value,
			formFileIds: formFileIds
		};
		var url = './jd?cmd=CLIENT_UI_FILE_DOWNLOAD_BATCH_FILES';
		awsui.ajax.post(url, params, function (r) {
			if (r['result'] == 'ok') {
				var url = r.msg;
				window.open(url);
			}
		});
	});
});

function isShowAllDown(boItemName) {
	if ($("#awsuiFile_" + boItemName).children().length <= 1) {
		$("#download_btn_" + boItemName).hide();
	} else {
		$("#download_btn_" + boItemName).show();
	}

	if ($("#awsuiFile_" + boItemName + " .file_item .editor_panel").length > 0) {
		$("#awsuiFile_" + boItemName + " .file_item").hover(function (e) {
			$(this).find('.info_panel').css("display", "none");
			$(this).find('.editor_panel').css("display", "inline-block");
		}, function () {
			var addcommdId = $(this).find('.aws-form-ui-file-addComment').attr('id');
			var hideEditorFlag = false;
			if (addcommdId) {
				if ($("#" + (addcommdId.replace("img_", ''))).css('display') == 'none') {
					hideEditorFlag = true;
				}
			} else {
				hideEditorFlag = true;
			}
			if (hideEditorFlag) {
				$(this).find('.info_panel').css("display", "inline-block");
				$(this).find('.editor_panel').css("display", "none");
			}
			var historyPanel = $("div[data-id=history_pop" + boItemName + "_" + addcommdId + "]");
			if (historyPanel.length > 0) {
				historyPanel.remove();
			}
		});
	}
	var id = "awsuiFile_" + boItemName;
	initUploadFileNameCommentWidth(id);
}