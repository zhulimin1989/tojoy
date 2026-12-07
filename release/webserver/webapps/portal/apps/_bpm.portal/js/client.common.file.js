$(document).ready(function () {
	initFileWidth();
	if (showSecurityLevel) {
		$(".security_panel").show();
	}
	if ($("#file_tab .file_item").length > 1) {
		$(".downloadfile").show();
	}
    try {
        if (typeof(window.highSecurityAllDataList) == "undefined") {
            awsui.ajax.request({
                url: './jd',
                type: 'POST',
                dataType: "json",
                data: {
                    sid: $("#sid").val(),
                    cmd: "CLIENT_BPM_FORM_GET_SECURITY_LEVEL_DATA",
                },
                success: function (r) {
                    window.highSecurityAllDataList = r.data.secList;
                },
                error: function () {
                }
            });
        }
    } catch (e) {
    }
	if ($("#isMobile").val() != 'true') {
		var id = "file_tab";
		initUploadFileNameCommentWidth(id);
	}
	$("input[type=checkbox]").check();
	var grid = parent.AWSGrid.getGrid(boDefName);
	var rowData = grid.awsGrid("getRowData", rowIndx);
	rowData[boItemDefName] = fileNames;
	//$("#"+boItemDefName).val(rowData[boItemDefName]);
	if ($("select[uid=securityLevelSelBo_" + boItemDefName + "]").length > 0) {
		$("select[uid=securityLevelSelBo_" + boItemDefName + "]").select2({});
	}
	var filterFile;
	var first = new Array();
	var suf = "";
	var pre = "";
	var accept;
	var waterMarkFontSize = 30;
	var waterMarkFontColor = 'white';
	var waterMarkPosition = 'rightbottom';
	var fileMaxSize = uiSetting.fileMaxSize;
	var fileCount = uiSetting.fileCount;
	$("#groupname_" + boItemDefName + "_File").select2({});
	if (uiSetting.uiType == "list") {
		var second = new Array();
		var ext = uiSetting.uiSetting.officeExtList;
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
		filterFile = first;
	} else if (uiSetting.albumExtList) {// 图片类附件
		var second = new Array();
		var ext = uiSetting.albumExtList;
		var exts = ext.split(",");
		var realValue = "";
		for (var i = 0; i < exts.length; i++) {
			pre = "*." + exts[i] + ";" + pre;
			accept = "image/" + exts[i] + ";" + accept;
		}
		if (accept) {
			accept = accept.replace('undefined', '');
		}
		if (pre.endWith(",")) {
			pre = pre.substring(0, pre.length - 1);
		}
		second.push("Images (" + pre + ")");
		second.push(pre);
		first.push(second);
		filterFile = first;
		if (uiSetting.waterMarkFontColor) {
			waterMarkFontSize = uiSetting.waterMarkFontSize;
			waterMarkFontColor = uiSetting.waterMarkFontColor;
			waterMarkPosition = uiSetting.waterMarkPosition;
		}
	} else if (uiSetting.anyFile) {
		var second = new Array();
		var ext = uiSetting.uiSetting.anyFileExtList;
		if (ext) {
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
			filterFile = first;
		} else {
			filterFile = [[]];
		}
	}
	var newGroupValue = {
		boItemName: boItemDefName,
		processInstId: parent.$("#processInstId").val(),
		taskInstId: parent.$("#taskInstId").val(),
		boId: boId,
		boDefId: boDefId
	};
	var isShowProgress = true;
	var isMobile = parent.$("#isMobile").val();
	if (isMobile == "true" || isMobile == true) {
		isShowProgress = false;
	}
	//对删除绑定一个方法
	AWSFile.removeComplete = function () {
		removeFileCallBack(boItemDefName);
	}
	var isMobile = parent.$("#isMobile").val();
	//附件下载
	$(".downloadfile").off('click').on('click', function () {
		var formFileIds = "";
		$('#file_tab .file_item').each(function () {
			var name = $(this).attr('id');
			if (name != undefined) {
				formFileIds += name + ',';
			}
		});
		if (formFileIds.length > 0) {
			formFileIds = formFileIds.substring(0, formFileIds.length - 1);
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
	$("#commonFiles").upfile({
		sid: frmMain.sid.value,
		appId: parent.$("#appId").val(),
		groupValue: awsui.encode(newGroupValue), //boId, // $("#"+name).val(),boId
		fileValue: boItemDefName, //boItemId
		numLimit: fileCount,
		sizeLimit: parseInt(fileMaxSize) * 1024 * 1024,
		repositoryName: "!form-ui-file-",
		filesToFilter: filterFile,
		accept: accept,
		fileDomId: boItemDefName,
		boId: boId,
		isShowProgress: isShowProgress,
		cloudDCEnabled: true,
		saveFile: function (fileName, fileSize, boItemDefName, boId, groupValue, fileValue, repositoryName) {
			var cnt = $("textarea[id^=remark]").length + 1;
			//初始化保密级别默认值
			var securityLevelSel = 0;
			if ($("select[uid=securityLevelSelBo_" + boItemDefName + "]").length > 0) {
				securityLevelSel = $("select[uid=securityLevelSelBo_" + boItemDefName + "]").val();
				if (!$("select[uid=securityLevelSelBo_" + boItemDefName + "]").is(":visible")) {
					securityLevelSel = '0';
				}
			}
			var groupName = "";
			if ($("#groupname_" + boItemDefName + "_File").length > 0) {
				groupName = $("#groupname_" + boItemDefName + "_File").val();//分类名
			}
			var extendsParams = "{'securityLevel':" + securityLevelSel + ",'groupName':'" + groupName + "'}";
			awsui.ajax.get("./w", {
				sid: frmMain.sid.value,
				appId: parent.$("#appId").val(),
				fileName: fileName,
				fileSize: fileSize,
				boItemName: boItemDefName,
				boId: boId,
				repositoryName: "!form-ui-file-",
				boDefId: boDefId,
				cnt: cnt,
				processInstId: parent.$("#processInstId").val(),
				taskInstId: parent.$("#taskInstId").val(),
				cmd: "CLIENT_UI_FILE_SAVE",
				extendsParam: extendsParams
			}, function (data) {
				var table = $("#file_tab");
				//先查一下表格里有没有重名的文件
				var isFind = false;
				var duplicateTr;
				if ($("#groupname_" + boItemDefName + "_File").length > 0) {
					table.find(".filename_panel").each(function () {
						var td = $(this);
						var name = td.find("span.aws-form-ui-file-label").text();
						//var groupNameTmp = td.next().text();
						var groupNameTmp = td.parent().find('.info_panel span[groupname]').attr("groupname");
						if (name == fileName && groupNameTmp == groupName) {
							isFind = true;
							duplicateTr = td.parent();
						}
					});
				} else {
					table.find(".filename_panel").each(function () {
						var td = $(this);
						var name = td.find("span.aws-form-ui-file-label").text();
						if (name == fileName) {
							isFind = true;
							duplicateTr = td.parent();
						}
					});
				}
				if (duplicateTr) {
					duplicateTr.remove();
				}
				if (isFind) {
					$.simpleAlert(上传成功同名文件被覆盖, "ok");
				}
				$("#file_tab ").append(data);
				operatef();
				initFileWidth();
				if ($("#isMobile").val() != 'true') {
					var id = "file_tab";
					initUploadFileNameCommentWidth(id);
				}
				$("#file_tab select[name=securityLevelSelBo]").customSelect();
				if ($("#file_tab .file_item").length > 1) {
					$(".downloadfile").show();
				}
				rowData[boItemDefName] = rowData[boItemDefName] == "" ? fileName : (rowData[boItemDefName] + "@@@@" + fileName);
				rowData.rowIndx = rowIndx;
				grid.awsGrid("setEditData", rowData, {track: false, updateDB: false});
				refreshGrid();
				$("#checktdOne").show();
				$("input[type=checkbox]").check();
				var manualSort = $("#manualSort").val();
				if (manualSort == "true") {
					var resultCount = table.find(".eachfiletr").length;
					table.find(".eachfiletr").each(function (i, ele) {
						$(ele).find("." + boItemDefName + "td").attr("rownumber", i + 1);
					});
					table.find("script").remove();
					var script = document.createElement('script');
					$(script).append("AWSFile.renderFileSort('" + boItemDefName + "','" + resultCount + "');");
					table.append($(script));
					//orderIndex重置
					AWSFile.renderFileOrderIndex(boItemDefName, resultCount, true);
					//排序箭头重置
					AWSFile.renderFileSort(boItemDefName, resultCount);
				}
				/**************************添加压缩水印功能*********************************/
				if (uiSetting.isCompressMark) {
					var mark = $("#watermark_ajax_file").prop("checked");
					var compress = $("#compress_ajax_file").prop("checked");
					var fileId = "";
					if (isMobile == 'true') {
					} else {
						fileId = $("#file_tab .file_item:last").attr("id");
					}
					//先压缩再进行添加水印
					if (compress && mark) {
						var compressWidth = "";
						var params = {
							sid: $("#sid").val(),
							uuId: fileId,
							appId: parent.$("#appId").val(),
							fileName: fileName,
							boDefId: boDefId,
							boItemName: boItemDefName,
							compressWidth: compressWidth,
							waterMarkFontColor: waterMarkFontColor,
							waterMarkPosition: waterMarkPosition,
							waterMarkFontSize: waterMarkFontSize
						};
						var url = './jd?cmd=CLIENT_UI_FILE_COMPRESS_FILE';
						awsui.ajax.post(url, params, function (responseObject) {
							if (responseObject['result'] == 'ok') {
								if (!responseObject["data"]["isCloud"]) {
									var oldTitleTxt = $("#" + fileId).find("a[rel=fancyboxgroup]").find("span").attr("title");
									if (oldTitleTxt == undefined) {
										oldTitleTxt = $("#" + fileId).find("a[rel=fancyboxgroup]").find("span").attr("awsui-qtip");
									}
									var newTxt = fileName + "&nbsp;&nbsp;无水印&nbsp;&nbsp;已压缩";
									$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").removeAttr("title");
									$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").removeAttr("awsui-qtip");
									$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").attr("awsui-qtip", newTxt);
									var pictureLogoThumDownLoadUrl = responseObject["data"]["pictureLogoThumDownLoadUrl"];
									if (isMobile != 'true') {
										$.simpleAlert('图片压缩成功', "ok");
									}
								} else {
									$.simpleAlert(responseObject["data"]["msg"], "info");
								}
								//延迟执行
								setTimeout(function () {
									var url = './jd?cmd=CLIENT_UI_FILE_ADD_WATERMARK';
									awsui.ajax.post(url, params, function (responseObject) {
										if (responseObject['result'] == 'ok') {
											if (!responseObject["data"]["isCloud"]) {
												var pictureLogoThumDownLoadUrl = responseObject["data"]["pictureLogoThumDownLoadUrl"];
												if (pictureLogoThumDownLoadUrl != '') {
													$("#" + fileId + ' a[rel=fancyboxgroup]').attr("href", pictureLogoThumDownLoadUrl);
													if (isMobile != 'true') {
														if ($('a[rel=fancyboxgrouppreview]').length > 0) {
															$("#preview_a_" + fileId).attr("href", pictureLogoThumDownLoadUrl);
															$("#img_" + fileId).attr("src", pictureLogoThumDownLoadUrl);
														}
														$.simpleAlert('水印添加成功', "ok");
													}
													var oldTitleTxt = $("#" + fileId).find("a[rel=fancyboxgroup]").find("span").attr("title");
													if (oldTitleTxt == undefined) {
														oldTitleTxt = $("#" + fileId).find("a[rel=fancyboxgroup]").find("span").attr("awsui-qtip");
													}
													var newTxt = fileName + "&nbsp;&nbsp;有水印&nbsp;&nbsp;已压缩";
													$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").removeAttr("title");
													$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").removeAttr("awsui-qtip");
													$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").attr("awsui-qtip", newTxt);
													$(".is_mark" + fileId).text('有水印');
												}
											} else {
												$.simpleAlert(responseObject["data"]["msg"], "info");
											}
										} else {
											$.simpleAlert(responseObject['msg'], responseObject['result']);
										}
									}, 'json');
								}, 1);
							} else {
								$.simpleAlert(responseObject['msg'], responseObject['result']);
							}
						}, 'json');
					} else if (compress) {//压缩
						//$(".is_compress"+fileId).text('已压缩');
						//var compressWidth = $("#compresswidth_" + fileId).val();
						var compressWidth = '';
						var params = {
							sid: $("#sid").val(),
							uuId: fileId,
							appId: parent.$("#appId").val(),
							fileName: fileName,
							boDefId: boDefId,
							boItemName: boItemDefName,
							compressWidth: compressWidth,
							waterMarkFontColor: waterMarkFontColor,
							waterMarkPosition: waterMarkPosition,
							waterMarkFontSize: waterMarkFontSize
						};
						var url = './jd?cmd=CLIENT_UI_FILE_COMPRESS_FILE';
						awsui.ajax.post(url, params, function (responseObject) {
							if (responseObject['result'] == 'ok') {
								if (!responseObject["data"]["isCloud"]) {
									$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").removeAttr("title");
									$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").removeAttr("awsui-qtip");
									$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").attr("awsui-qtip", "已压缩");
									var pictureLogoThumDownLoadUrl = responseObject["data"]["pictureLogoThumDownLoadUrl"];
									$("#" + fileId + ' a[rel=fancyboxgroup]').attr("href", pictureLogoThumDownLoadUrl);
									if ($("#isMobile").val() != 'true') {
										$.simpleAlert('图片压缩成功', "info");
									}
								} else {
									$.simpleAlert(responseObject["data"]["msg"], "info");
								}
							} else {
								$.simpleAlert(responseObject['msg'], responseObject['result']);
							}
						}, 'json');
					} else if (mark) {
						//水印
						//$(".is_mark"+fileId).text('有水印');
						var params = {
							sid: $("#sid").val(),
							uuId: fileId,
							appId: parent.$("#appId").val(),
							fileName: fileName,
							boDefId: boDefId,
							boItemName: boItemDefName
						};
						var url = './jd?cmd=CLIENT_UI_FILE_ADD_WATERMARK';
						awsui.ajax.post(url, params, function (responseObject) {
							if (responseObject['result'] == 'ok') {
								if (!responseObject["data"]["isCloud"]) {
									var pictureLogoThumDownLoadUrl = responseObject["data"]["pictureLogoThumDownLoadUrl"];
									if (pictureLogoThumDownLoadUrl != '') {
										$("#" + fileId + ' a[rel=fancyboxgroup]').attr("href", pictureLogoThumDownLoadUrl);
										if ($("#isMobile").val() != 'true') {
											if ($('a[rel=fancyboxgrouppreview]').length > 0) {
												$("#preview_a_" + fileId).attr("href", pictureLogoThumDownLoadUrl);
												$("#img_" + fileId).attr("src", pictureLogoThumDownLoadUrl);
											}
											$.simpleAlert('水印添加成功', "ok");
										}
										$(".is_mark" + fileId).text('有水印');
										$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").removeAttr("title");
										$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").removeAttr("awsui-qtip");
										$("#" + fileId).find("a[rel=fancyboxgroup]").find("span").attr("awsui-qtip", "有水印");
									}
								} else {
									$.simpleAlert(responseObject["data"]["msg"], "info");
								}
							} else {
								$.simpleAlert(responseObject['msg'], responseObject['result']);
							}
						}, 'json');
					}
				}
			});
		}
	});
	operatef();
	$("#clouddcfile").on("click", function () {
		var dlg = FrmDialog.open({
			title: "云文档",
			width: 800,
			height: 500,
			id: "openclouddc",
			url: "./w?cmd=CLIENT_UI_FILE_CLOUDDC_PULL_PAGE&sid=" + $('#sid').val() + "formFileId=&appId=" + $('#appId').val() + "&boDefId=" + boDefId + "&boItemName=" + boItemDefName + "&boId=" + boId + "&processInstId=" + $('#processInstId').val() + "&taskInstId=" + $('#taskInstId').val(),
			data: {},
			buttons: [
				{
					text: '确认上传', cls: "blue", handler: function () {
						var ifrm = $("#id-awsui-win-frm-2013-frmopenclouddc")[0];
						var win = ifrm.contentWindow ? ifrm.contentWindow : (ifrm.contentDocument.document ? ifrm.contentDocument.document : ifrm.contentDocument);
						win.saveCloudDCFile(function (data, fileNames) {
							$("#file_tab tbody").append(data);
							$("#file_tab tbody select[name=securityLevelSelBo]").customSelect();
							for (var i = 0; i < fileNames.length; i++) {
								var fileName = fileNames[i];
								if (rowData[boItemDefName].indexOf(fileName) == -1) {
									rowData[boItemDefName] = rowData[boItemDefName] == "" ? fileName : (rowData[boItemDefName] + "@@@@" + fileName);
									rowData.rowIndx = rowIndx;
									grid.awsGrid("setEditData", rowData, {track: false, updateDB: false});
								}
							}
							refreshGrid();
							FrmDialog.close();
						});
					}
				},
				{
					text: '取消', handler: function () {
						FrmDialog.close();
					}
				}
			]
		});
	});
});

function initFileWidth() {
	$(".file_item").each(function () {
		var infoW = $(this).find(".aws-form-ui-file-item-info").width();
		var nameW = $(this).width() - infoW - 20;
		$(this).find(".aws-form-ui-file-filename").width(nameW);
	});
}

function operatef() {
	//初始化
	$(" .file_item").hover(function () {
		$(this).find('.info_panel').css("display", "none");
		$(this).find('.editor_panel').css("display", "inline-block");
	}, function () {
		var addcommdId = $(this).find('.aws-form-ui-file-addComment').attr('id');
		var hideEditorFlag = false;
		if ($(this).find('.aws-form-ui-file-addComment').length > 0 && addcommdId) {
			if ($("#" + (addcommdId.replace("img_", ''))).css('display') == 'none') {
				hideEditorFlag = true;
			}
		}
		if (hideEditorFlag || $(this).find('.aws-form-ui-file-addComment').length == 0) {
			$(this).find('.info_panel').css("display", "inline-block");
			$(this).find('.editor_panel').css("display", "none");
		}
	});
	$(" .file_item .fancyboxgrouppreview").each(function () {
		$(this).next().find('a').popBox({
			trigger: 'hover',
			position: 'right',
			content: '<img width="150" src="' + $(this).html() + '">'
		});
	});
}

function removeFileCallBack(boItemDefName) {
	var grid = parent.AWSGrid.getGrid(boDefName);
	var rowData = grid.awsGrid("getRowData", rowIndx);
	rowData[boItemDefName] = $("#" + boItemDefName).val();
	rowData.rowIndx = rowIndx;
	grid.awsGrid("setEditData", rowData, {track: false, updateDB: false});
	refreshGrid();
}

function refreshGrid() {
	var grid = parent.AWSGrid.getGrid(boDefName);
	grid.awsGrid("refreshCell", {
		rowIndxPage: rowIndx,
		dataIndx: boItemDefName
	});
}