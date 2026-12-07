/**
 * add by zhangmeng 2014-05-19 UI组件电子字典设计页面
 */
$(document).ready(function () {
	var options = {
		head: {
			target: "#header",
			height: "41px"
		},
		left: {
			target: "#left",
			closable: false,
			width: "200px"
		},
		right: {
			target: "#right"
		}
	};
	if (dictTitle == "") {
		$("#xmldialog2").dialog({
			title: 新建字典,
			closable: false,
			buttons: [{
				text: 确定,
				cls: "blue",
				handler: function () {
					var txt = $("#addText2").val();
					txt = trim(txt.replace(".xml", ""));
					if (txt.length == '') {
						$.simpleAlert("["+标题名称+"]不允许为空", "info", 2000);
						return false;
					} else {
						if (checkSymbols(txt)) {
							$.simpleAlert(标题名称不允许包含等字符, "info", 2000, {
								model: true
							});
							return false;
						}
						var isHiddenDataSource = $("#isHiddenDataSource").val();
						if (isHiddenDataSource == undefined) {
							isHiddenDataSource = $("#isHiddenDataSource").val();
						}
						window.location = encodeURI('./w?sid=' + document.getElementById('sid').value + "&cmd=CONSOLE_M_XMLDICT_EDIT_WEB&dictName=" + document.getElementById('dictName').value + "&dictTitle=" + txt + "&boId=" + document.getElementById('boId').value + "&type=" + document.getElementById('type').value + "&appId=" + document.getElementById('appId').value + "&categoryName=" + document.getElementById('categoryName').value + "&isHiddenDataSource=" + isHiddenDataSource);
					}
				}
			}]
		});
	}
	$(window).layout(options);
	$('#contentFrame').attr('src', "../commons/wait.htm");
	var src = './w?sid=' + encodeURIComponent($('#sid').val()) + '&cmd=CONSOLE_M_XMLDICT_EDIT_FILEINFO&metaDataId=' + frmMain.boId.value + "&dictName=" +  document.getElementById('dictName').value + "&appId=" + frmMain.appId.value + "&type=" + frmMain.type.value;
	$('#contentFrame').attr('src', src);
	$(".awsui-toolbar").find("span").bind("click", function () {
		var id = $(this).attr("id");
		if (id == "new") {
			dictionaryManager.newDic();
		} else if (id == "remove") {
			dictionaryManager.removeDic();
		} else if (id == "save") {
			dictionaryManager.save('', true, function (r) {
				var win = contentFrame.document;
				if(typeof(contentFrame.document) == "undefined"){
					win = contentFrame.contentWindow.document;
					var dictSql = win.getElementById('dictSqllocalValue').value;
					contentFrame.contentWindow.sql = dictSql;
					$.simpleAlert(保存成功, "ok", 2000);
					contentFrame.contentWindow.$mappingGrid.awsGrid("quitEditMode");
					contentFrame.contentWindow.$mappingGrid.awsGrid("refreshDataAndView");
				}else {
					var dictSql = win.getElementById('dictSqllocalValue').value;
					contentFrame.sql = dictSql;
					$.simpleAlert(保存成功, "ok", 2000);
					contentFrame.$mappingGrid.awsGrid("quitEditMode");
					contentFrame.$mappingGrid.awsGrid("refreshDataAndView");
				}
				try {
					if (parent.bmtabs != null) {
						var index = parent.bmtabs.getCurrentTab().attr("index");
						if (index.indexOf("dwXmlTab_") == 0) {
							var pDefId = index.replace("dwXmlTab_", "");
							var searchc = parent.$("iframe[index=DataWindow" + pDefId + "]").contents().find("iframe[index=designSearcherZone]");
							searchc.get(0).contentWindow.FrmDialog.win().refreshXmlData();
						}
						var titleSpan = parent.bmtabs.getCurrentTab().find("span:first");
						var img = titleSpan.find("img");
						if(img.length == 0){
							if(titleSpan.find('i').hasClass('copy_grid')){
								img = "<i class='awsui-iconfont copy_grid' style='color:rgb(248, 123, 121);font-size: 16px;padding-right: 5px;'>&#59063;</i>";
							}else{
								img = "<i class='awsui-iconfont' style='color:#fb9a66;font-size: 16px;padding-right: 5px;'>&#xe7dc;</i>";
							}

						}
						titleSpan.empty();//
						titleSpan.append(img);//
						titleSpan.append(win.getElementById('dictTitle').value.replace(/\</g, "&lt;").replace(/\>/g, "&gt;"));//
					}
				} catch (e) {
				}
				var sqlData = win.getElementById('dictSqllocalValue').value;
				if (sqlData != "" && r.updateField != undefined) {
					var updateFields = r.updateField;
					var dictTitle = document.getElementById('categoryName').value + "-" + win.getElementById('dictTitle').value;
					awsui.ajax.request({
						type: "POST",
						url: "./jd",
						data: {
							cmd: "CONSOLE_M_XMLDICT_DESIGN_SMART_UPDATE_FIELD_WIDTH",
							sid: document.getElementById('sid').value,
							data: BASE64.encoder(win.getElementById('dictSqllocalValue').value),
							updateFields: JSON.stringify(updateFields),
							dictTitle: dictTitle
						},
						dataType: "json",
						alert: false,
						success: function (r) {
							if (r.data != undefined) {
								var boNotify = r.data.boNotify;
								if (boNotify != undefined) {
									$.notification({
										title: boNotify.title,
										description: boNotify.description,
										icon: "&#xe75e;",
										delay: 20000,
										fontSize: 45
									});
								}
							}
						}
					});
				}
			});
		} else if (id == "saveAS") {
			dictionaryManager.saveAS();
		} else if (id == "run") {
			dictionaryManager.run();
		} else if (id == "source") {
			dictionaryManager.source();
		} else if (id == 'look') {
			dictionaryManager.look();
		}
	});
	$(".awsui-radio").on("ifChanged", function () {
		change(this.value, $(this).attr("id"));
	});
});

function change(val, lineNum) {
	$("#" + lineNum).check("option", "checked", true);
	dictName = val;
	var htmlSrc = './w?sid=' + frmMain.sid.value + "&cmd=CONSOLE_M_XMLDICT_EDIT_WEB&type=" + frmMain.type.value + "&appId=" + frmMain.appId.value + "&dictName=" + dictName + "&boId=" + frmMain.boId.value + "&isHiddenDataSource=false";
	htmlSrc = encodeURI(htmlSrc);
	var title = dictName.substring(0, dictName.indexOf("."));
	try {
		parent.createViewTab(title, title, '', htmlSrc, title, true);
		$("#lookDetail").dialog("close");
	} catch (e) {
		window.location = htmlSrc;
	}
}

var codeEditor;
var dictionaryManager = {
	look: function () {
		$("#lookDetail").dialog({
			title: createType == "createCD" ? "当前App下参考录入" : "当前App下数据字典",
			buttons: [{
				text: 取消,
				handler: function () {
					$("#lookDetail").dialog("close");
				}
			}]
		});
	},
	newDic: function () {// 新建数据字典
		var createType = frmMain.type.value;
		if (createType == 'createCD') {
			$("#xmldialog1").dialog({
				buttons: [{
					text: 确定,
					cls: "blue",
					handler: function () {
						var text = $("#addText1").val();
						var flag = dictEditNew(text, 'mainWeb');
						if (flag) {
							$("#xmldialog1").dialog("close");
						}
						$("#addText1").val("");
					}
				}, {
					text: 取消,
					handler: function () {
						$("#xmldialog1").dialog("close");
						$("#addText1").val("");
					}
				}]
			});
		} else {
			$("#xmldialog2").dialog({
				buttons: [{
					text: 确定,
					cls: "blue",
					handler: function () {
						var text = $("#addText2").val();
						text = trim(text);
						if (checkSymbols(text)) {
							$.simpleAlert(标题名称不允许包含等字符, "info", 2000, {
								model: true
							});
							return false;
						}
						dictEditNew(text, 'mainWeb');
						$("#xmldialog2").dialog("close");
						$("#addText2").val("");
					}
				}, {
					text: 取消,
					handler: function () {
						$("#xmldialog2").dialog("close");
						$("#addText2").val("");
					}
				}]
			});
		}
	},
	removeDic: function () {// 删除数据字典
		var options = {
			title: 提示,
			content: 确定要删除吗删除当前的数据字典后业务数据也将被删除,
			onConfirm: function () {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					data: {
						sid: document.getElementById('sid').value,
						cmd: "CONSOLE_M_XMLDICT_EDIT_FILEOPERATE",
						dictName: dictName,
						type: "decide",
						appId: frmMain.appId.value
					},
					dataType: "json",
					success: function (r) {
						if (r.msg != '') {
							var options = {
								title: 提示,
								content: 与 + r.msg + 相关联确认删除吗 + "\n",
								onConfirm: function () {
									dictionaryManager.doDeleteEditDic(dictName);
								},
								onCancel: function () {
									return 1;
								}
							};
							$.confirm(options);
						} else {
							dictionaryManager.doDeleteEditDic(dictName);
						}
					}
				});
			},
			onCancel: function () {
				return 1;
			}
		};
		$.confirm(options);
	},
	save: function (dictName, isValidate, callback, operateType) {// 保存
		var flag;
		var type;
		var win = contentFrame.document;
		if(typeof(contentFrame.document) =="undefined"){
			win = contentFrame.contentWindow.document;
			type = contentFrame.contentWindow.$("#ccprofile option[value='" + $.escapeSelector(win.getElementById('ccprofile').value) + "']").attr("type");
		}else {
			type = contentFrame.$("#ccprofile option[value='" + $.escapeSelector(win.getElementById('ccprofile').value) + "']").attr("type");
		}
		//是否需要验证
		if (isValidate == false) {
			flag = true;
		} else {
			flag = dictionaryManager.validata(type);
		}
		if (!flag) {// 非空校验
			return false;
		}
		if (typeof dictName == 'undefined' || dictName == '') {
			dictName = document.getElementById('dictName').value;
		}
		var sid = document.getElementById('sid').value;
		var dictName2 = document.getElementById('dictName').value;
		var dictTitle = win.getElementById('dictTitle').value;
		var dictLine = win.getElementById('dictLineNum').value;
		var source = "";
		var target = "";
		try {
			source = win.getElementById('source').value;
		} catch (e) {
		}
		try {
			target = win.getElementById('target').value;
		} catch (e) {
		}
		//每页行数校验
		if (isNaN(dictLine)) {
			$.simpleAlert(每页行数必须为数字, "info", 2000);
			return false;
		} else {
			if (dictLine < 0) {
				$.simpleAlert(每页行数必须大于等于0, "info", 2000);
				return false;
			}
		}
		var dictSql = win.getElementById('dictSqllocalValue').value;
		var dictJsBefore = win.getElementById('jsBefore').value;
		var dictJsAfter = win.getElementById('jsAfter').value;
		var sourceVal = win.getElementById('ccprofile').value;
		var dataAdapter = document.getElementById("contentFrame").contentWindow.getDataSource(sourceVal);
		var dictMapping = document.getElementById("contentFrame").contentWindow.getMappingGridData();
		var isWrap = $(win.getElementById("isWrap")).prop("checked");
		var isSaveForm = $(win.getElementById("isSaveForm")).prop("checked");
		var isCheckNotNull = $(win.getElementById("isCheckNotNull")).prop("checked");
		var isAftersaveAlert = $(win.getElementById("isAftersaveAlert")).prop("checked");
		var isShowChoose = $(win.getElementById("isShowChoose")).prop("checked");
		var administrator = $(win.getElementById('createUserText')).html();
		if (isValidate == false) {
			if (dictMapping == false) {
				dictMapping = "";
			}
		} else {
			/*	if(dictMapping==false){
					$.simpleAlert(请配置关系映射, "info", 2000);
					return false;
				}
				*/
		}
		var dictFromTable;
		try {
			dictFromTable = win.getElementById('dictFromTable').value;
		} catch (e) {
			dictFromTable = '';
		}
		var dictTargetTable;
		try {
			dictTargetTable = win.getElementById('dictTargetTable').value;
		} catch (e) {
			dictTargetTable = '';
		}
		if (dictName == ".xml") {
			dictName = dictTitle + dictName;
		}
		var appId = document.getElementById('appId').value;
		var fileInfo = document.getElementById('xmlJs').value;
		//alert(target);
		//target=win.getElementById("selBoDefId").value;
		var config;
		if (type == "http") {
			var totalCol;
			var nowPageCol;
			var dictLineCol;
			var jsonRoot;
			var URLParams;
			if(typeof(contentFrame.document) == "undefined"){
				totalCol = contentFrame.contentWindow.$("#totalCol").val();
				nowPageCol = contentFrame.contentWindow.$("#nowPageCol").val();
				dictLineCol = contentFrame.contentWindow.$("#dictLineCol").val();
				jsonRoot = contentFrame.contentWindow.$("#jsonRoot").val();
				URLParams = contentFrame.contentWindow.$("#URLParams").val();
			}else {
				totalCol = contentFrame.$("#totalCol").val();
				nowPageCol = contentFrame.$("#nowPageCol").val();
				dictLineCol = contentFrame.$("#dictLineCol").val();
				jsonRoot = contentFrame.$("#jsonRoot").val();
				URLParams = contentFrame.$("#URLParams").val();
			}
			config = {
				type: "http",
				totalCol: totalCol,
				nowPageCol: nowPageCol,
				dictLineCol: dictLineCol,
				jsonRoot: jsonRoot
			}
			try {
				config.URLParams = JSON.parse(URLParams);
			} catch (e) {
			}
			config = JSON.stringify(config);
		}
		var params = {};
		params['cmd'] = 'CONSOLE_M_XMLDICT_FILE_SAVE';
		params['sid'] = document.getElementById('sid').value;
		params['dictName'] = dictName;
		params['dictId'] = win.getElementById('dictId').value;
		params['type'] = operateType != undefined ? operateType : 'save';
		params['dataAdapter'] = dataAdapter;
		params['dictTitle'] = dictTitle;
		params['source'] = source;
		params['target'] = target;
		params['dictLine'] = dictLine;
		params['dictSql'] = BASE64.encoder(dictSql);
		params['dictJsBefore'] = dictJsBefore;
		params['dictJsAfter'] = dictJsAfter;
		params['dictMapping'] = dictMapping;
		params['appId'] = appId;
		params['isWrap'] = isWrap;
		params['isSaveForm'] = isSaveForm;
		params['isCheckNotNull'] = isCheckNotNull;
		params['isAftersaveAlert'] = isAftersaveAlert;
		params['isShowChoose'] = isShowChoose;
		params['categoryName'] = document.getElementById('categoryName').value;
		if(typeof(contentFrame.document) =="undefined"){
			params['isManaged'] = contentFrame.contentWindow.$("#managed").prop("checked");
		}else {
			params['isManaged'] = contentFrame.$("#managed").prop("checked");
		}
		params['administrator'] = administrator.trim();
		params['config'] = config;
		dictionaryManager.doAjax(params, callback);
		return false;
	},
	saveAS: function () {//另存为
		$("#xmldialog2").dialog({
			title: 另存为,
			width: 400,
			buttons: [{
				text: 确定,
				cls: "blue",
				handler: function () {
					var txt = $("#addText2").val();
					txt = trim(txt);
					if (txt.length == '') {
						$.simpleAlert("["+标题名称+"]不允许为空", "info", 2000);
						return false;
					} else {
						if (checkSymbols(txt)) {
							$.simpleAlert(标题名称不允许包含等字符, "info", 2000, {
								model: true
							});
							return false;
						}
						dictionaryManager.doSaveAS(txt);
					}
				}
			}, {
				text: 取消,
				handler: function () {
					$("#xmldialog2").dialog("close");
					$("#addText2").val("");
				}
			}]
		});
	},
	run: function () {//模拟运行
		var win = contentFrame;
		var type;
		if(typeof(contentFrame.document) =="undefined"){
			win = contentFrame.contentWindow.document;
			type = contentFrame.contentWindow.$("#ccprofile option[value='" + $.escapeSelector(win.$("#ccprofile").val()) + "']").attr("type");
		}else {
			type = contentFrame.$("#ccprofile option[value='" + $.escapeSelector(win.$("#ccprofile").val()) + "']").attr("type");
		}
		if (type != "http" && win.sql == "") {
			$.simpleAlert(请保存后模拟运行, "info", 2000);
			return false;
		}
		var sq = win.document.getElementById("dictSqllocalValue").value;
		if (sq.toLowerCase().indexOf("$getform") > -1) {
			$.simpleAlert(当前查询语句中含有$getForm不支持模拟运行, "info", 2000);
			return false;
		}
		if (sq.toLowerCase().indexOf("$getgrid") > -1) {
			$.simpleAlert(当前查询语句中含有$getGrid不支持模拟运行, "info", 2000);
			return false;
		}
		var xml = $("#dictName").val();
		//调用保存
		dictionaryManager.save(xml, true, function () {
			var win = contentFrame.document;
			if(typeof(contentFrame.document) == "undefined"){
				win = contentFrame.contentWindow.document;
			}
			var merageTitle = 模拟使用 + '(' + win.getElementById('dictTitle').value + ')';
			var config = {};
			config.multiple = false;
			config.dictionryName = document.getElementById('dictName').value;
			var type = document.getElementById('type').value;
			if (type == "createCD") {
				type = 'copy2grid';
			} else {
				type = 'common';
			}
			var h = $(window).height();
			var w = $(window).width();
			var bindVal = "";
			if (parent.AWSForm) {
				if (parent.AWSForm.getFormData()) {
					bindVal = awsui.encode(parent.AWSForm.getFormData());
				}
			}
			// var bindVal = awsui.encode(parent.AWSForm.getFormData());
			var width = w - 200;
			if (width < 800) {
				width = 800;
			}
			var setting = {
				title: merageTitle,
				width: width,
				height: h - 140,
				url: "./w",
				data: {
					sid: frmMain.sid.value,
					cmd: 'CLIENT_UI_XMLDICT_OPEN',
					config: awsui.encode(config),
					appId: win.getElementById("appId").value,
					condition: '',
					pageIndex: 1,
					bindValue: BASE64.encoder(bindVal),
					boId: frmMain.boId.value,
					processInstId: "",
					taskInstId: "",
					containerId: "",
					containerType: type,
					runModel: "simulated"
				}
			};
			setting.buttons = [{
				text: 取消,
				handler: function () {
					FrmDialog.close();
				}
			}];
			FrmDialog.open(setting);
		});
		return false;
	},
	source: function () {//脚本
		var type = $("#type").val();
		var sid = $("#sid").val();
		var appId = $("#appId").val();
		var params = {
			sid: sid,
			cmd: "CONSOLE_M_XMLDICT_EDIT_FILEINFO_AJAX",
			appId: appId,
			dictXMLName: dictName,
			type: type
		};
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			data: params,
			dataType: "json",
			success: function (r) {
				js = r.xml;
				$("#sourceDialog").dialog({
					width: 700,
					onClose: function () {
						$("#sourceJs").html("");
					},
					height: 400,
					buttons: [{
						text: 取消,
						handler: function () {
							$("#sourceJs").html("");
							$("#sourceDialog").dialog("close");
						}
					}]
				});
				$('#lispcode').empty();
				$("#sourceJs").text(js);
				$('.CodeMirror').remove();
				codeEditor = CodeMirror.fromTextArea(document.getElementById("sourceJs"), {
					lineNumbers: true,
					matchBrackets: true,
					mode: {
						name: "xml",
						alignCDATA: false
					},
					readOnly: true,
					tabSize: 4,
					theme: "rubyblue"
				});
				codeEditor.setSize(699, 314);
			}
		});
	},
	doDeleteEditDic: function (dictName) {//确认删除
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			data: {
				sid: document.getElementById('sid').value,
				cmd: "CONSOLE_M_XMLDICT_EDIT_FILEOPERATE", // 按钮操作
				dictName: dictName,
				type: 'delete',
				appId: frmMain.appId.value
			},
			dataType: "json",
			success: function (r) {
				if (r.msg == "failure") {
					$.simpleAlert("【" + dictName + "】" + 不存在, "warning", 2000);
				} else {
					$.simpleAlert(删除成功, "ok", 2000);
					try {
						var index = parent.bmtabs.tabContainer.find(".current").attr("index");
						parent.bmtabs.closeTab(index);
					} catch (e) {
						window.close();
					}
				}
			}
		});
	},
	doAjax: function (params, callback) {
		var callbackFn = callback;
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			data: params,
			dataType: "json",
			alert: false,
			success: function (r) {
				if (r.msg == 'success') {
					if (callbackFn) {
						callbackFn(r);
					} else {
						$.simpleAlert(保存成功, "ok", 2000);
						var win = contentFrame.document;
						if(typeof(contentFrame.document) == "undefined"){
							win = contentFrame.contentWindow.document;
							contentFrame.contentWindow.$mappingGrid.awsGrid("quitEditMode");
							contentFrame.contentWindow.$mappingGrid.awsGrid("refreshDataAndView");
						}else {
							contentFrame.$mappingGrid.awsGrid("quitEditMode");
							contentFrame.$mappingGrid.awsGrid("refreshDataAndView");
						}
						//window.location = encodeURI('./w?sid=' + document.getElementById('sid').value + "&cmd=CONSOLE_M_XMLDICT_EDIT_WEB&dictName=" + params.dictName + "&boId=" + document.getElementById('boId').value + "&type=" + document.getElementById('type').value + "&appId=" + document.getElementById('appId').value)+"&categoryName="+document.getElementById('categoryName').value;
					}
				} else {
					var isManagedError = false;
					var desc = r.msg;
					if (r.data.desc) {
						desc += "\n" + r.data.desc;
						if (r.data.desc == 模型受管操作被拒绝) {
							isManagedError = true;
						}
					}
					var callback = function () {
					};
					if (isManagedError) {
						callback = function () {
							window.location.href = window.location.href;
						};
					}
					$.simpleAlert(desc, "error", 2000, {callback: callback});
				}
			}
		});
	},
	doSaveAS: function (dictTitle) {
		var flag = dictionaryManager.validata();
		if (!flag) {// 非空校验
			return false;
		}
		var win = contentFrame.document;
		if(typeof(contentFrame.document) == "undefined"){
			win = contentFrame.contentWindow.document;
		}
		var fileInfo = document.getElementById('xmlJs').value;
		var dictLine = win.getElementById('dictLineNum').value;
		var dictSql = win.getElementById('dictSqllocalValue').value;
		var dictJsBefore = win.getElementById('jsBefore').value;
		var dictJsAfter = win.getElementById('jsAfter').value;
		var dictMapping = document.getElementById("contentFrame").contentWindow.getMappingGridData();
		var dataAdapter = win.getElementById('ccprofile').value;
		dataAdapter = document.getElementById("contentFrame").contentWindow.getDataSource(dataAdapter);
		var isWrap = $(win.getElementById("isWrap")).prop("checked");
		var administrator = $(win.getElementById('createUserText')).html();
		var source = "";
		var target = "";
		try {
			source = win.getElementById('source').value;
		} catch (e) {
		}
		try {
			target = win.getElementById('target').value;
		} catch (e) {
		}
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			data: {
				sid: document.getElementById('sid').value,
				cmd: "CONSOLE_M_XMLDICT_FILE_SAVE",
				dictName: "",
				dictId: win.getElementById('dictId').value,
				type: "saveAs",
				appId: frmMain.appId.value,
				source: source,
				target: target,
				categoryName: document.getElementById('categoryName').value,
				dictTitle: dictTitle,
				dictLine: dictLine,
				dictSql: BASE64.encoder(dictSql),
				dictJsBefore: dictJsBefore,
				dictJsAfter: dictJsAfter,
				dictMapping: dictMapping,
				dataAdapter: dataAdapter,
				administrator: administrator.trim(),
				isWrap: isWrap
			},
			dataType: "json",
			success: function (r) {
				if (r.msg == 'failure') {
					$.simpleAlert("【" + dicName + "】" + 保存失败, "warning", 2000);
				} else {
					dicName = r.dicName;
					$.simpleAlert(保存成功, "ok", 2000);
					if(typeof(contentFrame.document) == "undefined"){
						contentFrame.contentWindow.$mappingGrid.awsGrid("quitEditMode");
						contentFrame.contentWindow.$mappingGrid.awsGrid("refreshDataAndView");
					}else{
						contentFrame.$mappingGrid.awsGrid("quitEditMode");
						contentFrame.$mappingGrid.awsGrid("refreshDataAndView");
					}
					var htmlSrc = './w?sid=' + frmMain.sid.value + "&cmd=CONSOLE_M_XMLDICT_EDIT_WEB&type=" + frmMain.type.value + "&appId=" + frmMain.appId.value + "&dictName=" + dicName + "&dictTitle=" + dictTitle + "&boId=" + frmMain.boId.value + "&categoryName=" + document.getElementById('categoryName').value + "&isHiddenDataSource=false";
					dicName = dicName.substring(0, dicName.indexOf('.'));
					try {
						var img = "<i class='awsui-iconfont' style='color:#fb9a66;font-size: 16px;padding-right: 5px;'>&#xe7dc;</i>";
						if (createType == "createCD") { //参考录入的图标
							img = "<i class='awsui-iconfont copy_grid' style='color:rgb(248, 123, 121);font-size: 16px;padding-right: 5px;'>&#59063;</i>";
						}
						parent.createViewTab(new Date().getTime(), img + dictTitle, "", encodeURI(htmlSrc), dictTitle + new Date().getTime(), true); //, parent.bmtabs.tabContentPanel dicName,
					} catch (e) {
						window.location = encodeURI(htmlSrc);
					}
					$("#xmldialog2").dialog("close");
					$("#addText2").val("");
				}
			}
		});
	},
	validata: function (type) {//验证
		var win = contentFrame.document;
		if(typeof(contentFrame.document) == "undefined"){
			win = contentFrame.contentWindow.document;
		}
		if (!validateLengthAndSpace(标题名称, win.getElementById('dictTitle').value)) {
			return false;
		}
		if (!validateLengthAndSpace(数据源, win.getElementById('ccprofile').value)) {

			return false;
		}
		//57939
		if (checkSymbols(trim(win.getElementById('source') == null ? "" : win.getElementById('source').value), false, false, false)) {
			$.simpleAlert("[源数据表]不允许包含" + "|'\"。、，+*/%^=\\!&:;~`#<>$" + "等字符", "info", 2000);
			return false;
		}
		if (checkSymbols(trim(win.getElementById('target') == null ? "" : win.getElementById('target').value), false, false, false)) {
			$.simpleAlert("["+目标数据表 + "]不允许包含|'\"。、，+*/%^=\\!&:;~`#<>$" + "等字符", "info", 2000);
			return false;
		}

		try {
			if (!validateLengthAndSpace(目标数据表, win.getElementById('target').value)) {
				return false;
			}

		} catch (e) {
		}
		if (type == "http") {
			if (!validateLengthAndSpace(当前页字段, win.getElementById('nowPageCol').value)) {
				return false;
			}
			if (!validateLengthAndSpace(数据总数字段, win.getElementById('totalCol').value)) {
				return false;
			}
		} else {
			if (!validateLengthAndSpace(查询语句, win.getElementById('dictSqllocalValue').value)) {
				return false;
			}
		}
		try {
			var grid = document.getElementById("contentFrame").contentWindow.$mappingGrid.awsGrid("quitEditMode");
		}catch (e) {

		}
		var dataM = document.getElementById("contentFrame").contentWindow.$mappingGrid.awsGrid("option").dataModel.data;
		var rowIndex = dataM.length;
		var colIndex = document.getElementById("contentFrame").contentWindow.$mappingGrid.awsGrid("option", "colModel").length;
		var colM = document.getElementById("contentFrame").contentWindow.$mappingGrid.awsGrid("option", "colModel");
		for (var i = 0; i < rowIndex; i++) {
			var record = document.getElementById("contentFrame").contentWindow.$mappingGrid.awsGrid("getRowData", i);
			for (var j = 1; j < colIndex; j++) {
				var colName = colM[j].dataIndx;
				// 获取列名
				if (colName == 'name') {
					if (record[colName] == null || record[colName].replace(/\s/g, "") == "") {
						$.simpleAlert(源字段名称不允许为空, 'info', 1000, {
							model: true
						});
						return false;
					}
				} else if (colName == "nameType") { //源字段类型
					var val = record[colName];
					if (val == "" || val == null) {
						$.simpleAlert(源字段类型不允许为空, 'info', 1000, {
							model: true
						});
						return false;
					}
				} else if (colName == 'display') {
					if (record[colName] == null || record[colName].replace(/\s/g, "") == "") {
						$.simpleAlert(列标题不允许为空, 'info', 1000, {
							model: true
						});
						return false;
					}
				} else if (colName == "width") { //列宽度
					var val = record[colName];
					if (val == "" || val == null) {
						$.simpleAlert(列宽度不允许为空, 'info', 1000, {
							model: true
						});
						return false;
					} else if (isNaN(val)) {
						$.simpleAlert(列宽度必须为数字, 'info', 1000, {
							model: true
						});
						return false;
					} else if (val <= 0) {
						$.simpleAlert(列宽度必须大于 + "0", 'info', 1000, {
							model: true
						});
						return false;
					}
				}
				else if (colName == 'UICOMPONET') {
					if(record[colName] =="列表" || record[colName] =="地址簿" || record[colName] =="数据字典" || record[colName] =="树形数据字典" ){
						if (record['UIREF'] == null || record['UIREF'] == "") {
							$.simpleAlert("第"+(i+1)+"行请填写[参考值配置]", 'info', 1000, {
								model: true
							});
							return false;
						}
					}
				}else if (colName == "title") { //列标题
					var val = record[colName];
					val = val.trim();
					if (val == "" || val == null) {
						$.simpleAlert(列标题不允许为空, 'info', 1000, {
							model: true
						});
						return false;
					} else if (checkSymbols(val, false)) {
						$.simpleAlert(列标题不允许包含等字符);
						return false;
					}
				}
			}
		}
		return true;
	}
};
