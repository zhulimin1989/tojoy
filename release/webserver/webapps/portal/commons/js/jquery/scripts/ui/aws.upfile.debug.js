/*!
 * =====================================================
 * AWS附件上传通用库文件
 * v1.0 (http://www.actionsoft.com.cn)
 * 发布后文件名：aws.upfile.js
 * =====================================================
 */
function __awsui_upfile_handler(embid, evt, data) {
	var opts = $("#" + embid).parent().data("upfile-opts");
	var callback = opts[evt];
	if (callback != null) {
		if (evt == "complete") {
			callback();
		} else {
			return callback.apply(opts, data);
		}
	}
}

function __awsui_upfile_initLimit(options){// 设置options.sizeLimit触发前台大小校验
	options.sizeLimit = options.sizeLimit || options.maxFileSize;
	if(options.appId){
	}
	if(options.repositoryName){
	}
	if(options.groupValue){
	}
}

(function ($) {
	var isIE_8_9 = false;
	if ($.browser.isIE8 || $.browser.isIE9) {
		isIE_8_9 = true;
	}
	var getUploadDestination = function () {
		var url = document.URL;
		var ret = "uf";
		if (url && url.indexOf("/r/") != -1) {
			ret = url.substring(0, url.indexOf("/r/")) + "/r/uf";
		} else if (url && url.indexOf("/apps") > -1) {
			ret = url.substring(0, url.indexOf("/apps")) + "/r/uf";
		}
		var finalUrl = ret + "?";
		return finalUrl;
	};
	$.fn.upfile = function (options) {
		if (isIE_8_9) {
			if ("close" == options) {
				$(this).find("div[t_upfile]").remove();
				$(this).removeData("upfile-instance");
				return;
			}
			if ($(this).data("upfile-instance") != null) {
				return;
			}
		}
		//公共代码
		var that = $(this);
		var opt = options || {};
		var sid = options.sid,
			group = options.groupValue,
			ext = options.extParam === undefined ? '' : options.extParam,
			file = options.fileValue,
			root = options.repositoryName;
		var isShowProgress = false;
		__awsui_upfile_initLimit(options);
		var filter = "[]";
		if (options.filter != null || options.filesToFilter != null) {
			filter = options.filter || options.filesToFilter;
			if (jQuery.isArray(filter)) {
				filter = awsui.encode(filter);
			}
		}
		if (options.isShowProgress && options.isShowProgress == true) {
			isShowProgress = true;
			AWSFile.initProgress();
		}
		var appId = options.appId;
		var numLimit = 0;
		if (options.numLimit != null || options.maxUpLength != null) {
			numLimit = options.numLimit || options.maxUpLength;
		}
		if (options.filesToFilter) {
			var filesToFilter;
			try {
				filesToFilter = options.filesToFilter[0][1];
			} catch (e) {
			}
		}
		var currentFileCount = 0;
		var id = "";
		if ($(this).attr("id") != undefined) {
			id = "upfile_" + $(this).attr("id");
		} else {
			id = "upfile_" + Math.random().toString(36).substring(7);
		}
		var sizelimit = 5 * 1024 * 1024;
		if (options.maxFileSize != null || options.sizeLimit != null) {
			sizelimit = options.maxFileSize || options.sizeLimit;
		}
		var getFileCount = function (fileDomId) {
			var currentFileCount = 0;
			var fileValue = $("#" + fileDomId).val();
			if (fileValue) {
				currentFileCount = fileValue.split("@@@@").length;
			}
			return currentFileCount;
		}
		if (isIE_8_9) {//isIE_8_9
			var urlOpt = {
				sizeLimit: sizelimit,
				filter: filter,
				numLimit: numLimit,
				url: getUploadDestination() + "appId=" + options.appId + "&sid=" + sid + "&groupValue=" + group + "&fileValue=" + file + "&repositoryName=" + root + "&extParam=" + ext,
				eId: id
			};
			// var s = options.start;
			var c = options.complete;
			var p = options.progress;
			var done = options.done;
			var add = options.add;
			options.add = function (e, data) {// 操作前回调函数
				AWSFile.currentLoading_t = 0;
				AWSFile.currentLoading_t_progress = 1;
				currentFileCount = getFileCount(options.fileDomId);
				var newData = {};//新文件对象
				var files = new Array();//文件集合
				var len = arguments[0].length;
				if (len > 0) {
					for (var i = 0; i < len; i++) {
						var file = {};//文件对象
						file["name"] = arguments[0][i]["fileName"];//文件名称
						file["type"] = arguments[0][i]["fileType"];//文件类型
						file["size"] = arguments[0][i]["fileSize"];//文件大小
						files.push(file);//填充
					}
				}
				newData["files"] = files;
				newData["originalFiles"] = files;
				var flag = AWSFile.addCallbackFn(add, newData, options, currentFileCount);
				if (flag) {
					$.simpleAlert(正在上传请稍候, "loading", {model: true});
				}
				return flag;
			};
			options.progress = function (e, data) {
				var newData = {};//新文件对象
				var files = new Array();//文件集合
				if (arguments != null) {
					var file = {};//文件对象
					file["name"] = arguments[0];//文件名称
					files.push(file);//填充
				}
				newData["files"] = files;
				newData["loaded"] = arguments[1];//文件已加载大小
				newData["total"] = arguments[2];//文件总大小
				AWSFile.progressCallbackFn(p, newData, isShowProgress);
			};
			options.done = function (e, data) {
				// 关闭遮罩
				$.simpleAlert('close');
				var error = false;
				if (arguments.length > 3 && arguments[3] != null) {
					try {
						var json = awsui.decode(arguments[3]);
						if (json.data.result !== "ok") {
							error = true;
						}
						if (error) {
							if (options.error != null) {
								options.error.apply(that, arguments);
							} else {
								$.simpleAlert(json.data.result.data.msg, "error");
							}
						}
					} catch (e) {
						alert(e);
					}
				}
				if (!error) {
					var newData = {};//新文件对象
					var files = new Array();//文件集合
					if (arguments != null) {
						var file = {};//文件对象
						file["name"] = arguments[0];//文件名称
						file["type"] = arguments[2];//文件类型
						file["size"] = arguments[1];//文件大小
						files.push(file);//填充
					}
					newData["files"] = files;
					var json = awsui.decode(arguments[3]);
					newData["result"] = json;
					AWSFile.doneCallbackFn(done, options, newData);
				}
			};
			options.complete = function (e, data) {
				$.simpleAlert("close");
				//设置为100%
				$('.ph_loaded').html(100 + '%');
				$('.inner_mask').css('width', 100 + '%');
				$.simpleAlert(上传成功, "ok", 2000);
				if (c != null) {
					c.apply(that, arguments);
				} else {
					AWSFile.completeCallbackFn(isShowProgress);
				}
			};
			var divId = "upfile" + id;
			var url = '../commons/js/jquery/scripts/ui/upfile/FileUpload.swf';
			htmls = '';
			htmls += '<div id="' + divId + '" style="position :absolute;top:0px;left:0px;">';
			htmls += '<object classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" width="100%" height="100%" id="' + id + '">';
			htmls += '<param name="movie" value="' + url + '" />';
			htmls += '<param name="quality" value="high" />';
			htmls += '<param name="allowScriptAccess" value="sameDomain" />';
			htmls += '<param name="allowFullScreen" value="true" />';
			htmls += '<param name="wmode" value="transparent" />';
			htmls += '<param name="flashvars" value="' + $.param(urlOpt) + '" />';
			htmls += '<embed id="' + id + '" name="' + id + '" wmode="transparent" allowScriptAccess="sameDomain" allowNetworking ="all" quality="high" width="100%" height="100%" src="' + url;
			htmls += '" type="application/x-shockwave-flash" pluginspage="http://www.adobe.com/cn/products/flashplayer" flashvars="' + $.param(urlOpt) + '">';
			htmls += '</embed>';
			htmls += '</object>';
			htmls += '</div>';
			$(this).css("position", "relative");
			var w = $(this).actual("outerWidth");
			var h = $(this).actual("outerHeight");
			var d = $(htmls).appendTo($(this));
			$(this).data("upfile-instance", d);
			d.data("upfile-opts", options);
			d.width(w);
			d.height(h);
		} else {//IE10+,chrome,firefox
			var input = "";
			var accept = "";
			var capture = "";
			if (options.filesToFilter) {
				var acceptFile = options.filesToFilter[0][1];
				if (acceptFile) {
					var acceptFilter = acceptFile.split(";").join(",");
					acceptFilter = acceptFilter.replace(/\*/g, "");
					if (acceptFilter.length > 0) {
						//Firefox中，doc和docx同时出现时，只能显示一种，换成下面的方式，则两种都能显示
						// if (acceptFilter.indexOf(".xls,") > -1) {
						// 	acceptFilter = acceptFilter.replace(".xls,", "application/vnd.ms-excel,");
						// }
						// if (acceptFilter.indexOf(".xlsx,") > -1) {
						// 	acceptFilter = acceptFilter.replace(".xlsx,", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,");
						// }
						// if (acceptFilter.indexOf(".doc,") > -1) {
						// 	acceptFilter = acceptFilter.replace(".doc,", "application/msword,");
						// }
						// if (acceptFilter.indexOf(".docx,") > -1) {
						// 	acceptFilter = acceptFilter.replace(".docx,", "application/vnd.openxmlformats-officedocument.wordprocessingml.document,");
						// }
						// if (acceptFilter.indexOf(".ppt,") > -1) {
						// 	acceptFilter = acceptFilter.replace(".ppt,", "application/vnd.ms-powerpoint,");
						// }
						// if (acceptFilter.indexOf(".pptx,") > -1) {
						// 	acceptFilter = acceptFilter.replace(".pptx,", "application/vnd.openxmlformats-officedocument.presentationml.presentation,");
						// }
						if (acceptFilter.indexOf(".app") > -1) {
							acceptFilter = acceptFilter.replace(".app", "application/app");
						}
						if (acceptFilter.indexOf(".zip") > -1) {
							acceptFilter = acceptFilter.replace(".zip", "application/zip");
						}
						// if (acceptFilter.indexOf(".apk") > -1) {
						// 	acceptFilter = acceptFilter.replace(".apk", "application/apk");
						// }
						if (acceptFilter.indexOf(".cer") > -1) {
							acceptFilter = acceptFilter.replace(".cer", "application/x-x509-ca-cert");
						}
						if (acceptFilter.indexOf(".p12") > -1) {
							acceptFilter = acceptFilter.replace(".p12", "application/x-pkcs12");
						}
						if (acceptFilter.indexOf(".crt") > -1) {
							acceptFilter = acceptFilter.replace(".crt", "application/x-x509-ca-cert");
						}
						if (acceptFilter.indexOf(".pdf") > -1) {
							acceptFilter = acceptFilter.replace(".pdf", "application/pdf");
						}
					}
					accept = "accept='" + acceptFilter + "'";
					if (options.accept) {
						accept = "accept='" + options.accept + "'";
					}
				}
			}
			if (options.capture) {
				capture = "capture='" + options.capture + "'";
			}
			input = "<input type='file' style='display:none;' id='" + id + "' " + (numLimit == 1 ? "" : "multiple='multiple' ") + accept + capture + ">";
			$(input).insertAfter($(this));
			var url = encodeURI(getUploadDestination() + "appId=" + options.appId + "&sid=" + sid + "&groupValue=" + group + "&fileValue=" + file + "&repositoryName=" + root + "&extParam=" + ext);
			var param = {
				appId: options.appId,
				sid: sid,
				groupValue: group,
				fileValue: file,
				repositoryName: root,
				extParam: ext
			};
			var counter = 0;
			var config = {
				url: url,
				autoUpload: true,
				pasteZone: null,
				dropZone: null,
				sequentialUploads: options.sequentialUploads === true,
				dataType: 'json',
				fileInput: $("#" + id),
				paramName: param,
				add: function (e, data) {// 操作前回调函数
					if (data) {//微信上传文件特殊处理
						if (data.files && data.files.length > 0) {
							if ("/" == data.files[0].name) {
								return false;
							}
						}
					}
					currentFileCount = getFileCount(options.fileDomId);
					var flag = AWSFile.addCallbackFn(options.add, data, options, currentFileCount);
					if (flag) {
						data.submit();
						if (counter == 0) {
							$.simpleAlert(正在上传请稍候, "loading", {model: true});
						}
						counter++;
					}
				},
				progress: function (e, data) {
					AWSFile.progressCallbackFn(options.progress, data, isShowProgress);
				},
				complete: function (e, data) {
					if (options.complete) {
						options.complete(e, data);
					} else {
						AWSFile.completeCallbackFn(isShowProgress);
					}
					if(data == "error"){
						$.simpleAlert("上传失败，可能超过大小限制", "error");
					}
				},
				done: function (e, data) {
					// 关闭遮罩
					counter--;
					if (counter == 0) {
						$.simpleAlert('close');
					}
					if (data.result.data && data.result.data.result == "error") {
						$.simpleAlert(data.result.data.msg, "error");
					} else {
						AWSFile.doneCallbackFn(options.done, options, data);
					}
				}
			};
			var isMobile = $("#isMobile").val();
			var eventName = "click";
			// 方舟客户端使用tap事件可以，但是其他客户端会无法上传，恢复一下，方舟客户端判断userAgent后再修改
			// if (isMobile == "true") {
			// 	eventName = "tap";
			// }
			$("#" + id).on(eventName, function () {
				$("#" + id).fileupload(config);
				$("#" + id).off(eventName);
				//$(".progress_content").empty();
			});
			$(this).off(eventName).on(eventName, function () {
				if ($(this).hasClass("disable")) {
					return;
				}
				try {
					if ($(this).attr('id')) {
						var boItemId = $(this).attr('id').substring(3, $(this).attr('id').length - 5);
						var fileCount = $("#" + boItemId).attr('fileCount');
						var value = $("#" + boItemId).val();
						if (fileCount && parseInt(fileCount) > 0 && value) {
							var len = value.split("@@@@").length;
							if (parseInt(fileCount) <= len) {
								$.simpleAlert(上传文件总数不允许超过 + parseInt(fileCount), "info");
								return;
							}
						}
					}
				} catch (e) {
				}
				$("#" + id).trigger("click");
				//$(".progress_content").empty();
				AWSFile.currentLoading_t = 0;
				AWSFile.currentLoading_t_progress = 1;
				return false;
			});
		}
		if (isMobile != 'true') {
			var cloudDCEnabled = options.cloudDCEnabled != null ? options.cloudDCEnabled : false;
			var cloudDCBut = options.cloudDCBut != null ? options.cloudDCBut : "";
			if (cloudDCEnabled) {
				//云文档
				var supportCloudDC = false;
				if (sid && sid != '') {
					awsui.ajax.request({
						type: "POST",
						url: "./jd",
						dataType: "json",
						async: false,
						data: {
							sid: sid,
							cmd: "CLIENT_FILE_IFSUPPORT_CLOUDDC"
						},
						success: function (r) {
							supportCloudDC = r.data.ifSupportCloudDC;
						},
						error: function (r) {
						}
					});
				}
				if (supportCloudDC) {
					var btnclass = $(this).attr("class");
					var btnid = $(this).attr("id");
					var btnstyle = $(this).attr("style");
					var btnheight = $(this).outerHeight();
					var boItemName = options.fileDomId;
					var boId = options.boId;
					var boDefId = options.boDefId;
					var boName = $("#boDefName").length > 0 ? $("#boDefName").val() : "";
					var taskInstId = $('#taskInstId').val() == undefined ? "" : $('#taskInstId').val();
					var processInstId = $('#processInstId').val() == undefined ? "" : $('#processInstId').val();
					if ($("#clouddc_" + btnid).length == 0) {
						if (cloudDCBut != '') {
							var clouddcbut = $(cloudDCBut);
							clouddcbut.attr("id", "clouddc_" + btnid);
							$(clouddcbut).insertAfter($(this));
						} else {
							var clouddcbut = "<button type='button' id=\"clouddc_" + btnid + "\" class='" + btnclass + "'  style=\"" + btnstyle + ";height:" + btnheight + "px; \">" + 云文档 + "</button>";
							$(clouddcbut).insertAfter($(this));
						}
						$("#clouddc_" + btnid).on("click", function () {
							var dlg = FrmDialog.open({
								title: 云文档,
								width: 800,
								height: 500,
								id: "openclouddc",
								url: "./w?cmd=CLIENT_FILE_CLOUDDC_PULL_HOME_PAGE&sid=" + sid,
								data: {"appId": options.appId, "groupValue": group, "fileValue": file, "repositoryName": root, "processInstId": processInstId, "taskInstId": taskInstId, "boId": boId, "boItemName": boItemName, "boDefId": boDefId, "boName": boName},
								buttons: [
									{
										text: 确认上传, cls: "blue", handler: function () {
											var ifrm = $("#id-awsui-win-frm-2013-frmopenclouddc")[0];
											var win = ifrm.contentWindow ? ifrm.contentWindow : (ifrm.contentDocument.document ? ifrm.contentDocument.document : ifrm.contentDocument);
											win.saveCloudDCFile(options, options.add, options.complete, options.done);
										}
									},
									{
										text: 取消, handler: function () {
											FrmDialog.close();
										}
									}
								]
							});
						});
					}
				}
			}
		}
	};
})(jQuery);
var AWSFile = {
	currentLoading_t: 0,
	currentLoading_t_progress: 1,
	addCallbackFn: function (addFn, data, options, currentFileCount) {
		var that = this;
		var e;//该变量只为兼容性调用方法时使用，防止报错，不做具体用途
		var flag = true;
		if (addFn) {
			var returnValue = addFn(e, data);
			if (returnValue == false) {
				flag = false;
				return false;
			}
		}

		//三员开启  上传文件名必须包含秘级信息
		var boItemName = options.fileDomId;
		if ($("select[uid=securityLevelSelBo_" + boItemName + "]").length > 0) {
			var securityLevelSel = $("select[uid=securityLevelSelBo_" + boItemName + "]").val();
			if (!$("select[uid=securityLevelSelBo_" + boItemName + "]").is(":visible")) {
				securityLevelSel = '0';
			}
			var canUpFile = true;
			var formFileSecurityCheck = true;
			try {
				if ($("#formFileSecurityCheck").length > 0) {
					formFileSecurityCheck = $("#formFileSecurityCheck").val() === "true";
				} else {
					formFileSecurityCheck = parent.$("#formFileSecurityCheck").val() === "true";
				}
			} catch (e) {
			}
			if (formFileSecurityCheck) {
				$.each(data.files, function (index, file) {
					var fileName = file.name;
					if (window.highSecurityAllDataList) {
						var len = window.highSecurityAllDataList.length;
						for (var m = 0; m < len; m++) {
							var objArr = window.highSecurityAllDataList[m];
							if (objArr.length >= 2) {
								if (securityLevelSel == objArr[0]) {
									var text = objArr[1];
									if (fileName.indexOf(text) < 0) {
										canUpFile = false;
									} else {
										for (var n = 0; n < len; n++) {
											if (n != m) {
												var oobj = window.highSecurityAllDataList[n];
												if (oobj.length >= 2 && fileName.indexOf(oobj[1]) > -1) {
													canUpFile = false;
													break;
												}
											}
										}
									}
									break;
								}
							}
						}
					}
				});
			}
			if (!canUpFile) {
				$.simpleAlert('上传文件名必须包含所选密级信息且不允许包含其他密级信息', 'info', 3000);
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
						var _sizeLimitStr = that.formatSize(options.sizeLimit);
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
				//校验非法字符重点防止看不见的非法字符
				// 添加\u00a0的特殊空格
				var reg = /^[\u0391-\uFFE5\u00a0\w`~\!@#\$%\^\&\*\(\)_\+\| \-=\\\[\];',\.\/<>\?:"{}]*$/g;
				if (!reg.test(file.name)) {
					flag = false;
					$.simpleAlert(文件名可能存在不可见的非法字符请重新命名文件名再上传, "info", 7000);
					return false;
				}
                if (file.name.indexOf("...") > -1) {
                    flag = false;
                    $.simpleAlert("文件名可能存在非法字符...请重新命名文件名再上传", "info", 3000);
                    return false;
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
		return flag;
	},
	progressCallbackFn: function (progressFn, data, isShowProgress) {
		var e;
		if (progressFn) {
			progressFn(e, data);
		} else {
			$.each(data.files, function (index, file) {
				try {
					if (isShowProgress) {
						AWSFile.upfileProgressCallBackFun(file.name, data.loaded, data.total);
					}
				} catch (e) {
				}
			});
		}
	},
	doneCallbackFn: function (doneFn, options, data) {
		var e;
		if (doneFn) {
			doneFn(e, data);
		} else {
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
						if (data.result.data.data.attrs.fileName) {
							fileName = data.result.data.data.attrs.fileName;
						}
					} catch (e) {
					}
					fileValue = fileValue + "@@@@" + fileName;
					options.saveFile(fileName, file.size, options.fileDomId, options.boId, options.groupValue, options.fileValue, options.repositoryName,options.config);
				}
			});
			if (fileValue.startWith("@@@@")) {
				fileValue = fileValue.substring(4, fileValue.length);
			}
			$("#" + options.fileDomId).val(fileValue);
		}
		if (options.isShowProgress) {
		}
	},
	completeCallbackFn: function (isShowProgress) {
		if (!($("#simplealert").length > 0 && $("#simplealert").is(":visible"))) {
			$.simpleAlert(上传成功, "ok", 2000);
		}
		if (isShowProgress) {
			setTimeout(function () {
				$(".progress_wrap").animate({
					height: "0px"
				}, 'fast', function () {
					$('.dlg_hd .min').removeClass('min').addClass('max');
				});
			}, "2000");
		}
	},
	// 文件上传 add回调
	initProgress: function () {
		if (!($("div").hasClass("dlg_hd"))) {
			progressFile = '';
			progressFile += '<div class="box">';
			progressFile += '<div class="dlg_hd"><font style="font-size:16px;">' + 上传状态 + '</font>  <h3><a href="javascript:void();" class="min zom"></a><a href="#" class="progress_close"></a></h3></div>';
			progressFile += '<div class="progress_wrap"><div class="progress_header clearfix">';
			progressFile += '<div class="progress_title">' + 标题 + '</div><div class="progress_size">' + 大小 + '</div>';
			progressFile += '<div class="progress_loaded">' + 进度 + '</div><div class="progress_content"></div></div></div></div>';
			$(progressFile).appendTo("body");
		}
		;
	},
	upfileAddCallBackFun: function (name, type, size) {
		AWSFile.currentLoading_t++;
		// is() 根据选择器、元素或 jQuery 对象来检测匹配元素集合，如果这些元素中至少有一个元素匹配给定的参数，则返回 true
		if ($(".box").is(":visible") == false) {
			if ($(".progress_wrap").height() == 0) {
				$(".progress_wrap").height(170);
			}
			$(".box").slideToggle("fast", function () {
			});
			// 动画 最大化最小化
			$('.dlg_hd .zom').off('click').on('click', function () {
				if ($(this).hasClass('min')) {
					$(".progress_wrap").animate({
						height: "0px"
					}, 'fast', function () {
						$('.dlg_hd .min').removeClass('min').addClass('max');
					});
					return false;
				} else {
					$(".progress_wrap").animate({
						height: "170px"
					}, 'fast', function () {
						$('.dlg_hd .max').removeClass('max').addClass('min');
					});
					return false;
				}
			});
			$('.dlg_hd .progress_close').off('click').on('click', function () {
				AWSFile.currentLoading_t = 0;
				AWSFile.currentLoading_t_progress = 1;
				$(".box").hide();
				$('.progress_content').empty();
				return false;
			});
			// 关闭
			// 生成html结构
		} else {
			$(".progress_wrap").animate({
				height: "170px"
			}, 'fast', function () {
				$('.dlg_hd .max').removeClass('max').addClass('min');
			});
		}
		if (AWSFile.currentLoading_t == 1) {
			$(".progress_content").empty();
		}
		var item = $("<div class='p_item' t=" + AWSFile.currentLoading_t + "><div class='inner_mask'></div><div class='inner_result'><div class='ph_title'></div><div class='ph_size'></div><div class='ph_loaded'></div></div>");
		$('.progress_content').append(item);
		return true;
	},
	// 文件上传 progress 回调
	upfileProgressCallBackFun: function (name, bytesLoaded, bytesTotal) {
		// 将数据显示
		if (name != "" && name != null && name != undefined) {
			var percent = (bytesLoaded / bytesTotal) * 100;
			$('.p_item[t=' + AWSFile.currentLoading_t_progress + ']').find('.ph_title').html(name);
			$('.p_item[t=' + AWSFile.currentLoading_t_progress + ']').find('.ph_size').html(AWSFile.formatSize(bytesTotal));
			$('.p_item[t=' + AWSFile.currentLoading_t_progress + ']').find('.ph_loaded').html(Math.floor(percent) + '%');
			$('.p_item[t=' + AWSFile.currentLoading_t_progress + ']').find('.inner_mask').css('width', percent + '%');
			if (bytesLoaded == bytesTotal) {
				AWSFile.currentLoading_t_progress++;
			}
			if (Math.floor(percent) == 100) {
				setTimeout(function () {
					$(".box").slideToggle("fast", function () {
						AWSFile.currentLoading_t = 0;
						AWSFile.currentLoading_t_progress = 1;
						$(".box").hide();
						$('.progress_content').empty();
					});
				}, 1000)

			}
		}
	},
	// 计算文件大小
	formatSize: function formatSize(size) {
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
	},
	/**
	 * 删除附件
	 *
	 * @param {}
	 *            appId 应用ID
	 * @param {}
	 *            boItemName 字段名
	 * @param {}
	 *            fileName 文件名
	 */
	removeFile: function (uuId, appId, boDefId, boItemName, fileName) {
		var isMobile = $("#isMobile").val();
		fileName = fileName.replace(/\\'/g, "'");
		if ($("#isMobile").val() != 'true') {
			var historyPanel = $("div[data-id=history_pop" + boItemName + "_" + uuId + "]");
			if (historyPanel.length > 0) {
				historyPanel.remove();
			}
		}
		awsui.MessageBox.confirm(提示, 确定要删除吗文件名 + fileName, function () {
			AWSFile.removeFileAjax(uuId, appId, boDefId, boItemName, fileName);
		});
		var e = arguments.callee.caller.arguments[0] || event;
		if (e && e.stopPropagation) {
			e.stopPropagation();
		} else if (window.event) {
			window.event.cancelBubble = true;
		}
	},
	removeFileAjax: function (uuId, appId, boDefId, boItemName, fileName) {
		var that = this;
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			alert: false,
			data: {
				sid: $("#sid").val(),
				cmd: "CLIENT_UI_FILE_ROVEME",
				uuId: uuId,
				appId: appId,
				fileName: fileName,
				boDefId: boDefId,
				boItemName: boItemName
			},
			success: function (r) {
				if (r.result == "ok") {
					$.simpleAlert(r.msg, r.result);
					$("#" + uuId).remove();
					var tabledom =  $("table[bodefid=" + $.escapeSelector(boDefId) + "]");
					if ($("isMobile").val() == "true" &&  tabledom.length > 0 && tabledom.attr("id").indexOf("AWS-MobileMultiColumnGrid-Zone") == 0) {//折列子表可以在主表直接删除
						return;
					}
					var newValue = $("#" + boItemName).val();
					var moreFileFlag = "@@@@";
					if (newValue.indexOf(moreFileFlag) > -1) {
						fileName = fileName.replace(/\\'/g, "'");
						newValue = newValue.replace(/\\'/g, "'");
						if (newValue.endWith(fileName)) {
							newValue = newValue.replace(moreFileFlag + fileName, "");
						} else {
							newValue = newValue.replace(fileName + moreFileFlag, "");
						}
					} else {
						//单个附件删除情况
						newValue = "";
					}
					$("#" + boItemName).val(newValue);
					if ($("#awsuiFile_" + boItemName).find(".file_item.eachfiletr").length > 1) {
						$("#download_btn_" + boItemName).show();
					} else {
						$("#download_btn_" + boItemName).hide();
					}
					if (that.removeComplete) {
						that.removeComplete();
					}
					if ($("#isMobile").val() != 'true') {
						//删除后重新渲染排序
						var resultCount = $("#awsuiFile_" + boItemName).find(".eachfiletr").length;
						$("#awsuiFile_" + boItemName).find(".eachfiletr").last().find("." + boItemName + "td").attr("rownumber", resultCount);
						if ($("#file_tab").length > 0) {
							//子表的resultcount计算
							resultCount = $("#file_tab").find(".eachfiletr").length;
						}
						// 为了处理删除后rownumber不连贯
						$("." + boItemName + "td").each(function (i, ele) {
							$(ele).attr("rownumber", i + 1);
						});
						AWSFile.renderFileSort(boItemName, resultCount);
					} else {
						if ($("#groupname_" + boItemName + "_File").length > 0) {
							//判断是否配置了文件分组
							AWSFile.sortFileByGroupName(boItemName);
						}
					}
				} else {
					$.simpleAlert(r.msg, r.result);
				}
			}
		});
	},
	/**
	 * 附件添加详情
	 *
	 * @param {}
	 *            appId 应用ID
	 * @param {}
	 *            boItemName 字段名
	 * @param {}
	 *            fileName 文件名
	 */
	addComment: function (uuId, popBoxId, remarkId, readonly) {
		if (!$("#" + popBoxId).parent().is("body")) {  // 把popBox移到body里面，防止必填的span影响其定位
			$(document.body).append($("#" + popBoxId));
		}
		$("#" + popBoxId).popbox({
			target: $("#img_" + popBoxId),
			height: 100,
			onClose: function () {
				$(".file_item .aws-form-ui-file-item-info").show();
				$(".file_item .aws-form-ui-file-item-editor").hide();
			}
		});
		$("#" + remarkId).off("blur").on("blur", function () {
			if (!readonly) {
				var value = $(this).val();
				awsui.ajax.request({
					url: './jd',
					method: 'POST',
					data: {
						sid: $("#sid").val(),
						cmd: "CLIENT_UI_FILE_SAVE_COMMENT",
						uuId: uuId,
						remark: value
					},
					success: function (r) {
						if (awsui.ajax.ok(r)) {
							$("#" + remarkId).val(value);
							$("span[remarkId=" + remarkId + "]").html($("<div>").text(value).html());
							var id = remarkId.replace("remark_", "img_pop");
							$("#" + id).attr("awsui-qtip", $("<div>").text(value).html());
							if (value == null || value.trim() == '') {//值为空，改变图标颜色，透明度50%
								$("#" + id).find('img').css('opacity', '0.5');
								$("#" + id).find('img').css('filter', 'alpha(opacity=50)');
							} else {
								$("#" + id).find('img').css('opacity', '1.0');
								$("#" + id).find('img').css('filter', 'alpha(opacity=100)');
							}
							var fileNamePanelWidth = $("span[remarkId=" + remarkId + "]").parent().width();
							var fileNameWidth = $("span[remarkId=" + remarkId + "]").parent().find("span.aws-form-ui-file-label").width();
							var remarkWidth = fileNamePanelWidth - fileNameWidth - 20;
							if (remarkWidth > 30) {
								var cssWidth = remarkWidth + "px !important;"
								$("span[remarkId=" + remarkId + "]").css('cssText', "max-width:" + cssWidth);
							}
						}
					}
				});
			}
		});
	},
	/**
	 * 文件历史版本
	 * @constructor
	 */
	fileHistoryVersion: function (uuId, popBoxId, boId, fileName, boDefId, boItemName, groupName, readonly) {
		var isMobile = $("#isMobile").val();
		setTimeout(function () {
			$("#history_" + popBoxId).popBox({
				pId: "id-awsui-win-frm-2013",
				trigger: "no",
				title: 附件历史版本,
				width: 630,
				height: 150,
				delay: 0,
				content: function () {
					return AWSFile.fileHistoryElement(popBoxId, boId, fileName, boDefId, boItemName, groupName, readonly);
				}
			});
			$(".file-history-list").css("height", "115px").css("overflow", "auto");
			$(".file-history-list td").css("border", "none").css("border-bottom", "1px solid #e9e9e9");
			$(".file-history-list table").css("border", "none");
		}, "300");
		event.stopPropagation();
	},
	fileHistoryElement: function (popBoxId, boId, fileName, boDefId, boItemName, groupName, readonly) {
		var listHtml = "";
		var sid = $("#sid").val();
		var params = {
			boId: boId,
			boItemName: boItemName,
			fileName: fileName,
			groupName: groupName
		};
		var url = './jd?sid=' + sid + '&cmd=CLIENT_UI_FILE_HISTORY_VERSION';
		$.ajaxSettings.async = false;
		awsui.ajax.post(url, params, function (responseObject) {
			if (responseObject['result'] == 'ok') {
				var fileList = responseObject['data']['fileList'];
				if (fileList.length > 0) {
					listHtml += '<table class="awsui-table awsui-table-bordered"  border="0" cellspacing="0" cellpadding="0" style="background: #e9e9e9;font-weight: bold;">';
					listHtml += '<tr>';
					listHtml += '<td width="60%">' + 文件名 + '</td><td width="24%" style="text-align:center;">' + 上传信息 + '</td>';
					if (!readonly) {
						listHtml += '<td width="16%">' + 操作 + '</td>';
					}
					listHtml += '</tr>';
					listHtml += '</table>';
					listHtml += '<div class="file-history-list " popboxid="' + popBoxId + '" boitemname="' + boItemName + '" style="height:115px;overflow:auto;">';
					listHtml += '<table class="awsui-table awsui-table-bordered"  border="0" cellspacing="0" cellpadding="0">';
					listHtml += '<tbody>';
					for (var i = 0; i < fileList.length; i++) {
						var info = fileList[i];
						var id = info["id"];
						var name = info["fileName"];
						var uid = info["uid"];
						var downloadUrl = info["downloadUrl"];
						var createDate = info["createDate"];
						var userName = info["userName"];
						var groupName = info["groupName"];
						/*
						if (groupName != "") {
							name = "[" + groupName + "]" + name;
						}
						*/
						listHtml += '<tr rowid="' + id + '">';
						listHtml += '<td width="60%"><a class="ellipsistext td1text" awsui-qtip="' + name + '" href="' + downloadUrl + '" style="cursor:pointer;">' + name + '</a></td>';
						listHtml += '<td width="24%" style="padding:0px 3px;"><div class="ellipsistext td3text" style="text-align:center;">' + userName + "<br/>" + createDate + '</div></td>';
						if (!readonly) {
							listHtml += '<td width="16%"><div style="cursor:pointer;" class="ellipsistext td2text historydelete" bodefid="' + boDefId + '" boid="' + boId + '" fileid="' + id + '" filename="' + name + '" onClick="AWSFile.removeHistoryFile(this);">' + 删除 + '</div></td>';
						}
						listHtml += '</tr>';
					}
					listHtml += '</tbody>';
					listHtml += '</table>';
					listHtml += '</div>';
				} else {
					listHtml = $('<div class="awsui-message-page">' +
						'<div class="content">' +
						'<span class="icon" message-type="no_content"></span>' +
						'<span class="title">' + 暂无数据 + '</span>' +
						'</div>' +
						'</div>');
					awsuiMessagePage();
				}
			} else {
				$.simpleAlert(responseObject['msg'], responseObject['result']);
			}
		}, 'json');
		$.ajaxSettings.async = true;
		return listHtml;
	},
	/**
	 * 删除历史文件
	 * @param fileId
	 */
	removeHistoryFile: function (obj) {
		var fileId = $(obj).attr("fileid");
		var fileName = $(obj).attr("filename");
		var boDefId = $(obj).attr("bodefid");
		var isMobile = $("#isMobile").val();
		//if (isMobile == "false" || isMobile == undefined || isMobile == false) {
		awsui.MessageBox.confirm(提示, 确定要删除吗文件名 + fileName, function () {
			var sid = $("#sid").val();
			var params = {
				fileId: fileId,
				boDefId: boDefId
			};
			var url = './jd?sid=' + sid + '&cmd=CLIENT_UI_FILE_HISTORY_REMOVE';
			awsui.ajax.post(url, params, function (responseObject) {
				if (responseObject['result'] == 'ok') {
					var listDiv = $(obj).parents(".file-history-list");
					$("tr[rowid='" + fileId + "']").remove();
					$.simpleAlert("删除成功", "ok");
					var boItemName = $(listDiv).attr("boitemname");
					var popboxid = $(listDiv).attr("popboxid");
					if ($(listDiv).find("tr").length == 0) {
						$(".awsui-popBox").hide();
						$("#history_" + popboxid).hide();
					}
				} else {
					$.simpleAlert(responseObject['msg'], responseObject['result']);
				}
			}, 'json');
		});
	},
	renderFileHtml:function(appId,processInstId,taskInstId,boDefId,boItemName,boId,readonly){
		//获取上传的数据
		var params = {
			appId:appId,
			processInstId: processInstId,
			taskInstId: taskInstId,
			boDefId: boDefId,
			boItemName: boItemName,
			boId: boId,
			readonly:readonly,
			sid: $("#sid").val(),
			cmd: 'CLIENT_UI_FILE_RENDER'
		};
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			data: params,
			err: function (r) {
				$.simpleAlert("close");
				$.simpleAlert(r.msg, r.result, 2000);
			},
			ok: function (r) {
				$.simpleAlert("close");
				if (r.result == "ok") {
					var renderFileHtml=r.data.html;//renderFileHtml 返回渲染好的html片段
					var isMobile = r.data.isMobile;
					var fileName = r.data.fileName;
					if(isMobile=="true"||isMobile){
						/*		var input = "<input type='file' style='display:none;' id='#up_"+boItemName+"_File' multiple='multiple'>";
								$(input).insertAfter($("#up_"+boItemName+"_File"));*/
						$("#"+boItemName).val(fileName);
						$("#awsuiFile_"+boItemName).find('.each-mobile-file-row').remove();
						$("#awsuiFile_"+boItemName).prepend(renderFileHtml);
						$("#awsuiFile_" + boItemName).find('input[type=checkbox]').hide();
					}
					else {
						$("#awsuiFile_"+boItemName).html(renderFileHtml);
						$("input[type='checkbox']").check();
					}


				} else {
					$.simpleAlert(r.msg, r.result, 2000);
				}

			}
		});

	},
	renderFileOrderIndex: function (boItemName, resultCount, subFlag) {
		if (subFlag) {
			//子表
			var obj = $("#file_tab").find(".eachfiletr").toArray().sort(function (a, b) {
				return parseInt($(a).attr("orderindex")) - parseInt($(b).attr("orderindex"))
			});
			$(obj).appendTo("#file_tab");
		} else {
			var obj = $("#awsuiFile_" + boItemName).find(".eachfiletr").toArray().sort(function (a, b) {
				return parseInt($(a).attr("orderindex")) - parseInt($(b).attr("orderindex"))
			});
			$(obj).appendTo("#awsuiFile_" + boItemName);
		}
		$("." + boItemName + "td").each(function (i, ele) {
			$(ele).attr("rownumber", i + 1);
		});
		AWSFile.renderFileSort(boItemName, resultCount);
	},
	renderFileSort: function (boItemName, resultCount) {
		var buttonUp = "<a href='javascript:void(0);' boItemName='" + boItemName + "' resultCount='" + resultCount + "'   onClick='AWSFile.saveFileSort(this,\"up\");'><span awsui-qtip='text:\"上移\",relativeTop:3'><i class='awsui-iconfont' style='font-size:15px;color:green;cursor:pointer;'>&#xe70f;</i></span></a>";
		var buttonDown = "&nbsp;<a href='javascript:void(0);' boItemName='" + boItemName + "' resultCount='" + resultCount + "'   onClick='AWSFile.saveFileSort(this,\"down\");'><span awsui-qtip='text:\"下移\",relativeTop:3' ><i class='awsui-iconfont' style='font-size:15px;color:green;cursor:pointer;'>&#xe707;</i></span></a>";
		$("." + boItemName + "td").each(function (i, ele) {
			$(ele).show();
			$(ele).empty();
			var rownumber = $(ele).attr("rownumber");
			if (parseInt(rownumber) > 1) {
				$(ele).append(buttonUp);
			}
			if (parseInt(rownumber) < parseInt(resultCount)) {
				$(ele).append(buttonDown);
			}
		});
		if ($("." + boItemName + "td").length == 1) {
			$("." + boItemName + "td").hide();
		}
	},
	saveFileSort: function (obj, type) {
		var resultCount = $(obj).attr("resultCount");
		var boItemName = $(obj).attr("boItemName");
		var rownumber = $(obj).parent().attr("rownumber");
		var fileId = $(obj).parent().attr("rowid");
		var taskInstId = $('#taskInstId').val() == undefined ? "" : $('#taskInstId').val();
		var processInstId = $('#processInstId').val() == undefined ? "" : $('#processInstId').val();
		var currentObj = $("#" + fileId);
		var currentOrderIndex = $("#" + fileId).attr("orderindex");
		var sortStr = "";
		var prevObj;
		var prevOrderIndex;
		var nextObj;
		var nextOrderIndex;
		if (type == "up") {
			//上移
			prevObj = $("#" + fileId).prev();
			var pervrownumber = $(prevObj).find(".sorttdcls").attr("rownumber");
			prevObj.insertAfter(currentObj);
			$(prevObj).find(".sorttdcls").attr("rownumber", rownumber);
			$(currentObj).find(".sorttdcls").attr("rownumber", pervrownumber);
			prevOrderIndex = $(prevObj).attr("orderindex");
			var otherFileId = $(prevObj).attr("id");
			sortStr += fileId + "#" + prevOrderIndex + "," + otherFileId + "#" + currentOrderIndex;
		} else if (type == "down") {
			//下移
			nextObj = $("#" + fileId).next();
			var nextrownumber = $(nextObj).find(".sorttdcls").attr("rownumber");
			currentObj.insertAfter(nextObj);
			$(nextObj).find(".sorttdcls").attr("rownumber", rownumber);
			$(currentObj).find(".sorttdcls").attr("rownumber", nextrownumber);
			nextOrderIndex = $(nextObj).attr("orderindex");
			var otherFileId = $(nextObj).attr("id");
			sortStr += fileId + "#" + nextOrderIndex + "," + otherFileId + "#" + currentOrderIndex;
		}
		var sid = $("#sid").val();
		var params = {
			boItemName: boItemName,
			taskInstId: taskInstId,
			processInstId: processInstId,
			sortStr: sortStr
		};
		var url = './jd?sid=' + sid + '&cmd=CLIENT_UI_FILE_SAVE_SORT';
		awsui.ajax.post(url, params, function (responseObject) {
			if (responseObject['result'] == 'ok') {
				//对上下箭头重新渲染
				AWSFile.renderFileSort(boItemName, resultCount);
				//保存成功后，交换orderindex
				if (type == "up") {
					//上移
					$(prevObj).attr("orderindex", currentOrderIndex);
					$(currentObj).attr("orderindex", prevOrderIndex);
				} else if (type == "down") {
					//下移
					$(nextObj).attr("orderindex", currentOrderIndex);
					$(currentObj).attr("orderindex", nextOrderIndex);
				}
			} else {
				$.simpleAlert(responseObject['msg'], responseObject['result']);
			}
		}, 'json');
	},
	sortFileByGroupName: function (boItemName) {
		$("#awsuiFile_" + boItemName).find(".each-mobile-file-row").each(function (i, ele) {
			var groupname = $(ele).attr("groupname");
			var eachFileObj = $(ele)[0];
			$("#awsuiFile_" + boItemName).find(".groupname-body[groupname='" + groupname + "']").append(eachFileObj);
		});
		//移除分组下没有数据的分组
		$("#awsuiFile_" + boItemName).find(".groupname-panel").each(function (i, ele) {
			var groupNameFileLength = $(ele).find(".groupname-body").find(".each-mobile-file-row").length;
			if (groupNameFileLength > 0) {
				$(ele).show();
			} else {
				$(ele).hide();
			}
		});
	},
	/**
	 * 预览office文件
	 */
	officeFilePreview: function (downLoadUrl, fileName, groupValue, repositoryName, appId, fileValue, editType, copyType, printType, localType) {
		if (editType == "1") {
			this.officeFileEdit(downLoadUrl, fileName, groupValue, repositoryName, appId, fileValue, editType, copyType, printType, localType);
			return;
		}
		var extendParams = {};
		var isCopy = "true";
		if ($.browser.isIE8 || $.browser.isIE9 || $.browser.isIE10) {
			copyType = "0";
			extendParams.ie11Below = true;
		}
		var url = "";
		var sid = $("#sid").val();
		var params = {
			appId: appId,
			repositoryName: repositoryName,
			groupValue: JSON.stringify(groupValue),
			fileValue: fileValue,
			fileName: fileName,
			editType: editType,
			copyType: copyType,
			printType: printType,
			localType: localType,
			isCopy: isCopy,// 参数不需要加，作废
			showHandToolbar: 0,
			sid: $("#sid").val(),
			cmd: 'CLIENT_UI_FILE_PREVIEW_FILE',
			extendParams: JSON.stringify(extendParams),
			documentHeight: '95%'
		};
		$.simpleAlert("文件预览后台处理中...", "info", 800);
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			alert: false,
			data: params,
			err: function (r) {
				$.simpleAlert("close");
				$.simpleAlert(r.msg, r.result, 2000);
			},
			ok: function (r) {
				$.simpleAlert("close");
				if (r.result == "ok") {
					try {
						if (awsWebview.isMobileAWSApp()) {
							if(r.data.url.indexOf(".") == 0){
								var head = new String(document.location);
								head = head.substring(0, head.indexOf("r/w"));
								awsWebview.openWebview(head + "r/w" + r.data.url.replace("./w", ""));
							}else{
								awsWebview.openWebview(r.data.url);
							}
						} else {
							var win = window.open(r.data.url, fileName);
							if ($.browser.isMobile && $.browser.isSafari) {
								if (win == null) { //如果被阻止
									window.location.href = r.data.url;
								}
							}
						}
					} catch (e) {
						var agent = navigator.userAgent.toLowerCase();
						if (agent.indexOf("msie 8") > -1) {
							var gotolink = document.createElement('a');
							gotolink.href = r.data.url;
							gotolink.setAttribute("target", "_blank");
							document.body.appendChild(gotolink);
							gotolink.click();
						} else {
							var win = window.open(r.data.url, fileName);
							if ($.browser.isMobile && $.browser.isSafari) {
								if (win == null) { //如果被阻止
									window.location.href = r.data.url;
								}
							}
						}
					}
				} else {
					$.simpleAlert(r.msg, r.result, 2000);
				}
			}
		});
	},
	officeFileEdit: function (downLoadUrl, fileName, groupValue, repositoryName, appId, fileValue, editType, copyType, printType, localType) {
		var url = "";
		var sid = $("#sid").val();
		var params = {
			'downloadUrl': downLoadUrl,
			'appId': appId,
			'repositoryName': repositoryName,
			'groupValue': JSON.stringify(groupValue),
			'fileValue': fileValue,
			'fileName': fileName,
			'editType': editType,
			'copyType': copyType,
			'printType': printType,
			'localType': localType,
			'showHandToolbar': 0,
			'documentHeight': '95%'
		};
		url = './w?sid=' + sid + '&cmd=com.actionsoft.apps.formui.iweboffice_view_online&' + $.param(params);
		window.open(url);
	},
	/**
	 * 添加水印
	 */
	addWaterMark: function (uuId, appId, boDefId, boItemName, fileName, waterMarkFontColor, waterMarkPosition, waterMarkFontSize, readonly,ifWaterOriginalDc) {
		if (!readonly) {
			var sid = $("#sid").val();
			var params = {
				sid: sid,
				uuId: uuId,
				appId: appId,
				fileName: fileName,
				boDefId: boDefId,
				boItemName: boItemName,
				waterMarkFontColor: waterMarkFontColor,
				waterMarkPosition: waterMarkPosition,
				waterMarkFontSize: waterMarkFontSize,
				ifWaterOriginalDc:ifWaterOriginalDc?ifWaterOriginalDc:false
			};
			var url = './jd?cmd=CLIENT_UI_FILE_ADD_WATERMARK';
			awsui.ajax.post(url, params, function (responseObject) {
				if (responseObject['result'] == 'ok') {
					var pictureLogoThumDownLoadUrl = responseObject["data"]["pictureLogoThumDownLoadUrl"];
					if (pictureLogoThumDownLoadUrl != '') {
						$("#img_" + uuId).attr("src", pictureLogoThumDownLoadUrl + "&v=" + new Date().getTime());
						$("#preview_a_" + uuId).attr("href", pictureLogoThumDownLoadUrl);
						$($($("#" + uuId).children()[0]).children().children()[1]).attr('href', pictureLogoThumDownLoadUrl);
						if ($("#isMobile").val() != 'true') {
							$('a[rel=fancyboxgrouppreview]').fancybox({'transitionIn': 'none', 'transitionOut': 'none', 'titlePosition': 'over', 'showNavArrows': 'true'});
							$.simpleAlert(水印添加成功, "ok");
						}
					}
				} else {
					$.simpleAlert(responseObject['msg'], responseObject['result']);
				}
			}, 'json');
		} else {
		}
	},
	compressFile: function (uuId, appId, boDefId, boItemName, fileName, readonly) {
		if (!readonly) {
			var compressWidth = $("#compresswidth_" + uuId).val();
			var sid = $("#sid").val();
			var params = {
				sid: sid,
				uuId: uuId,
				appId: appId,
				fileName: fileName,
				boDefId: boDefId,
				boItemName: boItemName,
				compressWidth: compressWidth
			};
			var url = './jd?cmd=CLIENT_UI_FILE_COMPRESS_FILE';
			awsui.ajax.post(url, params, function (responseObject) {
				if (responseObject['result'] == 'ok') {
					var pictureLogoThumDownLoadUrl = responseObject["data"]["pictureLogoThumDownLoadUrl"];
					$("#img_" + uuId).attr("src", pictureLogoThumDownLoadUrl + "&v=" + new Date().getTime());
					$("#preview_a_" + uuId).attr("href", pictureLogoThumDownLoadUrl);
					if ($("#isMobile").val() != 'true') {
						$('a[rel=fancyboxgrouppreview]').fancybox({'transitionIn': 'none', 'transitionOut': 'none', 'titlePosition': 'over', 'showNavArrows': 'true'});
						$.simpleAlert(图片压缩成功, "info");
					}
				} else {
					$.simpleAlert(responseObject['msg'], responseObject['result']);
				}
			}, 'json');
		} else {
		}
	},
	fileAuth: function (id) {
		var url = './w?sid=' + $('#sid').val() + '&cmd=CLIENT_COMMON_AC_ACTION_OPEN&resourceId=' + id + '&resourceType=portal.uifile';
		FrmDialog.open({
			title: "AC授权",
			width: 750,
			height: 400,
			url: url,
			id: "addFileAC",
			buttons: [{
				text: '添加',
				cls: "blue",
				handler: function () {
					FrmDialog.win().saveAC();
				}
			}, {
				text: '关闭',
				handler: function () {
					FrmDialog.close();
				}
			}]
		});
	},
	/**
	 * 根据文件名获得描述改类文件的图标文件 (对应UtilFile.getFileSuffixIcon)
	 * @param fileName 带后缀的文件名
	 * @return 一个URL图形文件
	 */
	getFileSuffixIcon: function (fileName) {
		try {
			fileName = fileName.toLowerCase();
		} catch (e) {
		}
		var suffix = fileName.substring(fileName.lastIndexOf(".") + 1);
		/* 文件后缀名有直接对应的本地图标名称 */
		var types = ["ai", "apk", "avi", "bmp", "chm", "css", "dmg", "doc", "exe", "file", "gif", "html", "icon", "ics", "ie", "ipa", "jpg", "js", "key", "mov", "mp3", "mp4", "mpg", "normal", "outlook", "pdf", "php", "png", "ppt", "psd", "rar", "torrent", "txt", "visio", "vsd", "xls", "xml", "zip"];
		if ($.inArray(suffix, types) > -1) {
			return "../commons/img/fileSuffix/" + suffix + ".png";
		}
		/* 本地图标中没有与目标文件后缀名直接对应的：二维数组中的一级数组中的数据对应同一个图标名称，一级数组中的第一个数据是该数组对应的图标名称 */
		var fix = [["word", "rtf", "docx", "wps"], ["xls", "xlt", "xlw", "xlsx", "et"], ["html", "htm"], ["jpg", "pcx", "jpeg"], ["ppt", "pot", "dps", "pps", "pptx", "potx", "ppsx"], ["zip", "tar", "jar", "gz"], ["txt", "logging", "ini"], ["avi", "mpeg", "mpg", "ra", "rm", "rmvb", "mov", "qt", "asf", "wmv", "swf"], ["access", "mdb", "accdb"], ["xml", "xsd"]];
		for (var i in fix) {
			if ($.inArray(suffix, fix[i]) > -1) {
				return "../commons/img/fileSuffix/" + fix[i][0] + ".png";
			}
		}
		return "../commons/img/fileSuffix/unknown.png";
	},
	/**
	 * 根据多个文件名获得描述改类文件的图标文件的HTML
	 * @param fileNames 以@@@@或逗号隔开带后缀的文件名
	 * @return 多个带HTML的图标文件，以逗号隔开
	 */
	getFilesHtml: function (fileNames) {
		if (fileNames == null || $.trim(fileNames) == "") {
			return "";
		}
		var fileNameArr = fileNames.split(/@@@@|,/);
		for (var i = 0; i < fileNameArr.length; i++) {
			fileNameArr[i] = "<img border=\"0\" width=\"15\" src=\"" + this.getFileSuffixIcon(fileNameArr[i]) + "\" align=\"absmiddle\"\>" + fileNameArr[i];
		}
		return fileNameArr.join(",");
	},
	checkCallback: function (checkboxObj, boItemName) {
		if ($("#awsuiFile_" + boItemName).length > 0 && $("#awsuiFile_" + boItemName).find('input[group=fileAll_' + boItemName + ']').length == 1) {
			$("#download_btn_" + boItemName).hide();
		} else if ($("#file_tab").length > 0 && $("#file_tab").find('input[group=fileAll_' + boItemName + ']').length == 1) {
			$("#download_btn_" + boItemName).hide();
		} else {
			if ($(checkboxObj).prop("checked")) {
				$("#download_btn_" + boItemName).show();
			} else {
				if ($("#awsuiFile_" + boItemName).length > 0 && $("#awsuiFile_" + boItemName).find('input[group=fileAll_' + boItemName + ']:checked').length > 0) {
					$("#download_btn_" + boItemName).show();
				} else if ($("#file_tab").length > 0 && $("#file_tab").find('input[group=fileAll_' + boItemName + ']:checked').length > 0) {
					$("#download_btn_" + boItemName).show();
				} else {
					$("#download_btn_" + boItemName).hide();
				}
			}
		}
	}
	/*******************************************************end**************************************************************************/
};
function confirmDialog(text, content, callback) {
	var popupDialogId = 'popupDialog';
	$('<div data-role="popup" id="' + popupDialogId + '" data-confirmed="no" data-transition="pop" data-overlay-theme="a" data-theme="a" data-dismissible="false" style="max-width:500px;"> \<div data-role="header" data-theme="a">\<h1>' + text + '</h1>\</div>\<div role="main" class="ui-content">\<h3 class="ui-title">' + text + '</h3>' + content + '<br>\<a href="#" class="ui-btn ui-corner-all ui-shadow ui-btn-inline ui-btn-b optionConfirm" data-rel="back">Yes</a>\<a href="#" class="ui-btn ui-corner-all ui-shadow ui-btn-inline ui-btn-b optionCancel" data-rel="back" data-transition="flow">No</a>\</div>\</div>').appendTo($.mobile.pageContainer);
	var popupDialogObj = $('#' + popupDialogId);
	popupDialogObj.trigger('create');
	popupDialogObj.popup({
		afterclose: function (event, ui) {
			popupDialogObj.find(".optionConfirm").first().off('click');
			var isConfirmed = popupDialogObj.attr('data-confirmed') === 'yes' ? true : false;
			$(event.target).remove();
			if (isConfirmed && callback) {
				callback();
			}
		}
	});
	popupDialogObj.popup('open');
	popupDialogObj.find(".optionConfirm").first().on('click', function () {
		popupDialogObj.attr('data-confirmed', 'yes');
	});
}

/**
 * 计算附件文件名和备注合适的可用宽度
 */
function initUploadFileNameCommentWidth(id) {
	try {
		var table = $("#" + id);
		table.find(".file_item").each(function () {
			var td = $(this);
			var fileInfoWidth = td.find(".aws-form-ui-file-item-info.info_panel").width();
			var fileRemarkWidth = td.find("span.aws-form-ui-file-remark").width();
			var fileNameWidth = td.find("span.aws-form-ui-file-label").width();
			var fileRemarkText = td.find("span.aws-form-ui-file-remark").text();
			var fileInfoText = td.find(".aws-form-ui-file-item-info.info_panel").text().trim();
			//文件信息不显示文件名就显示长一些
			if (fileInfoText == "") {
				fileInfoWidth = fileInfoWidth - 150;
			}
			if (fileRemarkText == "") {
				fileRemarkWidth = 0;
				var spanWidth = table.width() - fileRemarkWidth - fileInfoWidth - 20;
				//文件名称原始宽度为62%
				if (spanWidth > table.width() * 0.62) {
					var cssWidth = spanWidth + "px !important;"
					td.find("div.aws-form-ui-file-filename.filename_panel").css("cssText", "display:inline-block;width :" + cssWidth);
					td.find("span.aws-form-ui-file-label").css("cssText", "max-width :" + cssWidth - 20);
				}
			} else {
				var remarkWidth = table.width() - fileNameWidth - fileInfoWidth - 22;
				//文件备注原始宽度为16%
				if (remarkWidth > table.width() * 0.16) {
					var cssWidth = remarkWidth + "px !important;"
					td.find("span.aws-form-ui-file-remark").css("cssText", "max-width :" + cssWidth);
				}
			}
		});
	} catch (e) {
	}
}