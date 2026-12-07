var time=2000;
var filterFields = "value1,";
var BYODUtil = {
	/**
	 * ajax 工具方法
	 * @param {Object} params  ajax 参数列表
	 * @param {Object} callback  回调函数
	 */
	doAjax : function(params, callback, dataType,reqType) {
		var mydataType = "text";
		var url="./w";
		if (dataType) {
			mydataType = dataType;
		}
		if(reqType){
			url=reqType;
		}
		if (!params)
			return;

		awsui.ajax.request({
			type : "POST",
			url : url,
			dataType : mydataType,
			data : params,
			alert:false,
			success : function(data) {
				if (data.result) {
					var msg = data.msg;
					if (data.data && data.data.desc && data.data.desc.length > 0) {
						msg = data.data.desc;
					}
				//	$.simpleAlert(msg, data.result);
					if (callback) {
						callback(data);
					}
				}
				if ( typeof (data) == 'string') {
					if (callback) {
						callback(data);
					}
				}
			},
			error : function(data) {
				jQuery.simpleAlert("暂时无法处理请求，请稍候重试", "error", 2000);
			}
		});
	},
	getJsonStr : function(elements) {
		//过滤elements,取需要的表单值放入newElements
		var k = 0;
		var newElements = new Array();
		for (var i = 0; i < elements.length; i++) {
			if (elements[i].type == 'checkbox' || elements[i].type == 'textarea' || elements[i].type == 'text' || elements[i].type == 'select-one' || elements[i].type == 'hidden' || (elements[i].type == 'radio' && elements[i].checked)) {
				if (elements[i].name != "cmd") {
					newElements[k] = elements[i];
					k++;
				}
			}
		}
		var element;
		var type;
		var jsonStr = '';
		var j = 0;
		var title = "";
		for (var i = 0; i < newElements.length; i++) {
			element = newElements[i];

			if (filterFields.indexOf(element.name + ",") > -1) {
				j++;
				continue;
			}

			type = element.type;
			title = $("td [for='" + element.id + "']").html();
			if (i == j) {
				if (type == 'checkbox') {
					jsonStr += ('{"' + element.name + '":"' + (element.checked == true ? "true" : "false") + '",');
				} else {
					if (element.type != "hidden" && !BYODUtil.checkValue(element.value, "不允许出现|'\"。、，+*/%^=\\!&:;~`#<>$等字符", false,true,title,element.name)) {
						jQuery("input[name='" + element.name + "']").css("border", "dashed #FF3300 1px");
						jQuery("input[name='" + element.name + "']").focus();
						return false;
					}
					if (element.name=="referenceValue") {
						element.value = element.value.replace(/(\\)/g,'\\$1');
					}
					if (newElements.length == 1) {
						jsonStr += ('{"' + element.name + '":"' + element.value + '"}');
					} else {
						jsonStr += ('{"' + element.name + '":"' + element.value + '",');
					}
				}
			} else if (i == newElements.length - 1) {
				if (type == 'checkbox') {
					if (isQuot) {
						jsonStr += ('"' + element.name + '":' + (element.checked == true ? "true" : "false") + '}');
					} else {
						jsonStr += ('"' + element.name + '":"' + (element.checked == true ? "true" : "false") + '"}');
					}
				} else {
					if (element.type != "hidden" && !BYODUtil.checkValue(element.value, "不允许出现|'\"。、，+*/%^=\\!&:;~`#<>$等字符", false,true,title,element.name)) {
						jQuery("input[name='" + element.name + "']").css("border", "dashed #FF3300 1px");
						jQuery("input[name='" + element.name + "']").focus();
						return false;
					}
					if (element.name=="referenceValue") {
						element.value = element.value.replace(/(\\)/g,'\\$1');
					}
					jsonStr += ('"' + element.name + '":"' + element.value + '"}');
				}
			} else {
				if (type == 'checkbox') {
					jsonStr += ('"' + element.name + '":"' + (element.checked == true ? "true" : "false") + '",');
				} else {
					if(element.name=="desc"||element.name=="htmlEditorDesc"){
						jsonStr += ('"' + element.name + '":"' + element.value + '",');
					}else{
						if (element.type != "hidden" &&!BYODUtil.checkValue(element.value, "不允许出现|'\"。、，+*/%^=\\!&:;~`#<>$等字符", false,true,title,element.name)) {
							jQuery("input[name='" + element.name + "']").css("border", "dashed #FF3300 1px");
							jQuery("input[name='" + element.name + "']").focus();
							return false;
						}
						if (element.name=="referenceValue") {
							element.value = element.value.replace(/(\\)/g,'\\$1');
						}
						jsonStr += ('"' + element.name + '":"' + element.value + '",');
					}
				}
			}
		}
		return jsonStr;
	},
	checkValue : function(str, info, isNumber, f,title,name) {
		var flag = false;
		if (f) {
			flag = f;
		}
		if (isNumber) {
			if (isNaN(str)) {
				$.simpleAlert("不是一个数值", "info", time);
				return false;
			}
		}
		if (str.indexOf(">") > -1) {
			BYODUtil.alertInfo(info,title);
			return false;
		}
		if (str.indexOf("<") > -1) {
			BYODUtil.alertInfo(info,title);
			return false;
		}
		if (!flag) {
			if (str.indexOf("[") > -1) {
				BYODUtil.alertInfo(info,title);
				return false;
			}
			if (str.indexOf("]") > -1) {
				BYODUtil.alertInfo(info,title);
				return false;
			}
		}

		if (str.indexOf("{") > -1) {
			BYODUtil.alertInfo(info,title);
			return false;
		}
		if (str.indexOf("}") > -1) {
			BYODUtil.alertInfo(info,title);
			return false;
		}
		if (str.indexOf("|") > -1  && $("#type").val() != 'combox') {
			BYODUtil.alertInfo(info,title);
			return false;
		}
		if (name!="referenceValue"&&str.indexOf("\\") > -1) {
			BYODUtil.alertInfo(info,title);
			return false;
		}
		// if (str.indexOf('/') > -1) {
		// BYODUtil.alertInfo(info);
		// return false;
		// }
		if (str.indexOf("'") > -1) {
			BYODUtil.alertInfo(info,title);
			return false;
		}
		if (str.indexOf('"') > -1) {
			BYODUtil.alertInfo(info,title);
			return false;
		}
		if (str.indexOf('&') > -1) {
			BYODUtil.alertInfo(info,title);
			return false;
		}
		if (str.indexOf('%') > -1) {
			BYODUtil.alertInfo(info,title);
			return false;
		}
		return true;
	},
	alertInfo : function(info, title) {
		if (info) {
			if (title) {
				$.simpleAlert("[" + title + "]" + info, "info", time);
			} else {
				if (info) {
					$.simpleAlert(info, "info", time);
				}
			}
		}
	},
	changeTableColor:function(id){
		$("#"+id+" tr:even").addClass("even");//奇数行
		$("#"+id+" tr:odd").addClass("odd");//偶数行
	},
	uploadApp : function(flag2) {
		//应用安装上传app
		if ("installApp" == flag2) {
			$("#localUpfile").upfile({
				sid : $("#sid").val(),
				appId : "_bpm.platform",
				groupValue : "amc",
				fileValue : flag2,
				filesToFilter : [["APP套件文件 (*.app)", "*.app"]],
				repositoryName : "!appresource",
				add : function(e, data) {
					var name = data.files[0].name;
					if (!name.endWith(".app")) {
						$.simpleAlert("请上传app文件", "info", 2000);
						return false;
					}
					var test = name.match(/[^\x00-\xff]/ig);
					if ((test!=null && test.length > 0) || name.indexOf(" ") > -1) {
						$.simpleAlert("文件名不符合要求", "info");
						return false;
					}
				},
				complete : function(e, data) {
					console.log(e,data);
					//应用安装上传app 后调用
					//$.simpleAlert("上传成功", "info",time);
					AppIntall.ref(false);
				}
			});
			return false;
		}
		//应用升级上传app
		else if ("upgradeApp" == flag2) {
			$("#upgradeUpfile").upfile({
				sid : $("#sid").val(),
				appId : "_bpm.platform",
				groupValue : "amc",
				fileValue : flag2,
				filesToFilter : [["APP套件文件 (*.app)", "*.app"]],
				repositoryName : "!appresource",
				add : function(e, data) {
					var name = data.files[0].name;
					if (!name.endWith(".app")) {
						$.simpleAlert("请上传app文件", "info", 2000);
						return false;
					}
					var test = name.match(/[^\x00-\xff]/ig);
					if ((test!=null && test.length > 0) || name.indexOf(" ") > -1) {
						$.simpleAlert("文件名不符合要求", "info");
						return false;
					}
				},
				complete : function() {
					//应用升级上传app后调用
					//$.simpleAlert("上传成功", "info",time);
					AppUpgrade.refGrid(false);
				}
			});
			 
		}
		 
	},
	initSelect : function(tmpId) {
		var id = "";
		if (tmpId) {
			id = "#" + tmpId + " ";
		}
		$(id + ".awsui-selects").each(function(i) {
			if ($(this).data('render') == null) {
				$(this).removeClass('awsui-selects').addClass('awsui-select').customSelect().data('render', true);
			}
		});
	},
	scrollToBottom : function(obj, scrollTop) {
		obj.scrollTop(scrollTop);
	}
};

String.prototype.startWith = function(str) {
	var reg = new RegExp("^" + str);
	return reg.test(this);
};
String.prototype.endWith=function(str){     
  var reg=new RegExp(str+"$");     
  return reg.test(this);        
};