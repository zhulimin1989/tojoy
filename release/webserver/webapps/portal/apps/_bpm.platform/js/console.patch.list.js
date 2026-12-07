$(function () {
	$("#patchCount", parent.document).html(patchCount);
	if (patchCount == 0) {
		$("#patchCount", parent.document).hide();
	} else {
		$("#patchCount", parent.document).show();
		$("#patchCount", parent.document).css("background-color", "#FF5722");
	}
	var fileHtml = "";
	if (fileList.length == 0) {
		$("#no_patchfile").show();
	} else {
		for (var i = 0; i < fileList.length; i++) {
			fileHtml += "<tr><td style='position:relative;padding:8px 0px'>";
			fileHtml += "<div style='display:inline-block;height:28px;line-height:28px;font-size:16px;font-weight:bold'>" + (i + 1) + ".</div><div onclick='downloadFile(this)' filepath='" + fileList[i].filePath + "' class='filepath' style='background-color: #e0eeff;cursor:pointer;margin-left:5px;display:inline-block;height:28px;line-height:28px;font-size:16px;font-weight:bold'>" + fileList[i].filePath.replace(".", "bin") + "</div>";
			fileHtml += "<div style='padding-left: 15px;'>" + fileList[i].fileListName + "</div>";
			fileHtml += "<div ><div style='display:inline-block;height:28px;line-height:28px'>" + fileList[i].updateTime + "</div><div style='display:inline-block;margin-left:30px;height:28px;line-height:28px'>" + formatSize(fileList[i].fileSize) + "</div></div>";
			if (fileList[i].memo && fileList[i].memo != '') {
				fileHtml += "<div class='memocontent' style='cursor:pointer;display:inline-block;max-width: 97%;' onclick='editPatchMemo(this)'>" + fileList[i].memo + "</div>";
				fileHtml += "<div class=\"awsui-iconfont editbtn\"  style='cursor:pointer;font-size:13px;display:inline-block;margin-left:5px;' onclick='editPatchMemo(this)'>&#58914</div>";
				fileHtml += "<textarea style='height:50px;width:97%;display:none' placeholder=\"请输入备注\" onblur='savePatchMemo(this)' ></textarea>";
			} else {
				fileHtml += "<div class='memocontent' style='cursor:pointer;display:inline-block;max-width: 97%;' onclick='editPatchMemo(this)'>无备注</div><div onclick='editPatchMemo(this)'  class=\"awsui-iconfont editbtn\"  style='margin-left:5px;display:inline-block;cursor:pointer;font-size:13px;'>&#58914</div>";
				fileHtml += "<textarea style='height:50px;width:97%;display:none'  placeholder=\"请输入备注\" onblur='savePatchMemo(this)' ></textarea>";
			}
			fileHtml += "<div style='text-align:center;width:59px;display:none;position:absolute;right:0px;top:15px;color:red;cursor:pointer' onclick='deleteFile(this)'  class=\"awsui-iconfont deletebtn\">&#58918;</div>";
			fileHtml += "</td></tr>";
		}
		$("#patchTable").find("tbody").html(fileHtml);
	}
	$("#patchupload").upfile({
		sid: sid,
		appId: "_bpm.platform",
		groupValue: "binpatch",
		fileValue: "patch",
		numLimit: 3,
		filesToFilter: [
			["javafile (*.jar;*.zip;*.class)", "*.jar;*.zip;*.class"]
		],
		repositoryName: "tmp",
		done: function (e, data) {
			if (data['result']['data']['result'] == 'ok') {
				$.simpleAlert(上传成功 + "\n重启平台生效", 'ok', 1500, {
					callback: function () {
						var src = './w?sid=' + sid + '&cmd=CONSOLE_BINPATCH_PAGE';
						window.location.href = src;
					}
				});
			} else {
				$.simpleAlert(data['result']['data']['msg'], data['result']['data']['result']);
			}
		},
		add: function (e, data) {
			var flag = true;
			// 判断后缀
			if (flag) {
				if (data.originalFiles.length > 0) {
					$.each(data.originalFiles, function (index, file) {
						var dotIndex = file.name.lastIndexOf(".");
						var fileType = file.name.substring(dotIndex + 1, file.name.length);
						var blackFileArr = ["class", "jar", "zip"];
						if ($.inArray(fileType, blackFileArr) == -1) {
							flag = false;
							$.simpleAlert('只支持jar/zip/class类型的文件', "info");
							return false;
						}
					});
				}
			}
			return flag;
		}
	});
	$("#patchTable").find("td").hover(function () {
		$(this).find(".deletebtn").css("display", "inline-block");
	}, function () {
		$(this).find(".deletebtn").css("display", "none");
	});
});

function formatSize(size) {
	if (size == '0') {
		return "-";
	}
	size = parseFloat(size);
	var units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB', 'BB'];
	var step = 1024;
	var unitIndex = 0;
	while (true) {
		if (size >= 1024) {
			size = parseFloat(size / step).toFixed(2);
			unitIndex++;
		} else {
			break;
		}
	}
	return size + units[unitIndex];
}

function editPatchMemo(obj) {
	$(obj).parent().find(".memocontent").hide();
	$(obj).parent().find(".editbtn").hide();
	var originMemo = $(obj).parent().find(".memocontent").html();
	if (originMemo != "无备注") {
		$(obj).parent().find("textarea").val(originMemo);
	} else {
		$(obj).parent().find("textarea").val("");
	}
	$(obj).parent().find("textarea").show();
}

function savePatchMemo(obj) {
	var newMemo = $(obj).val();
	var filePath = $(obj).parent().find(".filepath").attr("filepath");
	if (newMemo == '') {
		newMemo = "无备注";
	}
	$(obj).parent().find(".memocontent").html(newMemo);
	$(obj).hide();
	$(obj).parent().find(".memocontent").show();
	$(obj).parent().find(".editbtn").show();
	awsui.ajax.request({
		type: "post",
		url: './jd',
		data: {
			sid: sid,
			cmd: "CONSOLE_BINPATCH_SAVEMEMO",
			filePath: filePath,
			memo: $(obj).val()
		},
		success: function (msg) {
		}
	});
}

function deleteFile(obj) {
	var options = {
		title: "删除",
		content: "确定删除吗？\n删除成功后需重启平台生效。",
		onConfirm: function () {
			var filePath = $(obj).parent().find(".filepath").attr("filepath");
			awsui.ajax.request({
				type: "post",
				url: './jd',
				data: {
					sid: sid,
					cmd: "CONSOLE_BINPATCH_DELETE",
					filePath: filePath
				},
				ok: function (msg) {
					$.simpleAlert("删除成功\n重启平台即可生效", "ok", 1000, {
						callback: function () {
							var src = './w?sid=' + sid + '&cmd=CONSOLE_BINPATCH_PAGE';
							window.location.href = src;
						}
					});
				}
			});
		}
	};
	$.confirm(options);
}

function downloadFile(obj) {
	var filePath = $(obj).attr("filepath");
	awsui.ajax.request({
		type: "post",
		url: './jd',
		data: {
			sid: sid,
			cmd: "CONSOLE_BINPATCH_DOWNLOAD",
			filePath: filePath
		},
		success: function (ro) {
			var downloadUrl = ro.data.downloadUrl;
			$("#patchdownload").attr("src", downloadUrl);
		}
	});
}