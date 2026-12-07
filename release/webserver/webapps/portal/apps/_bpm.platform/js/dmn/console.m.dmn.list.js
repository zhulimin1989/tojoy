var managedBut;
var selectDefId;
$(document).ready(function () {
	var options = {
		swheight: 26,//高度
		swwidth: 88, //宽度
		color: '#D9422F',//开背景色
		secondaryColor: '#009688',//关背景色
		onColor: '#FFFFFF',
		offColor:'#FFFFFF',
		jackColor: '#FFFFFF',
		ontext: 受管, //开显示文字
		offtext: 不受管 //关显示文字
	};
	managedBut = $("#ifManaged").switchButton(options);
	//上传文件
	var importfileValue = (new Date()).getTime();
	$("#upDmnFile").upfile({
		sid: settingParam.sessionId,
		appId: "_bpm.platform",
		groupValue: "importedDmn",
		fileValue: importfileValue,
		filesToFilter: [["Document (*.dmn;)", "*.dmn;"]],
		repositoryName: "tmp",
		numLimit: 1,
		add:function(){//操作前回调函数
			var importDmnName = $.trim($('#importDmnName').val());
			if (importDmnName == '') {
				$.simpleAlert("[" + 决策名称 + "]" + 不允许为空, "info", 2000);
				return false;
			}
			if (checkSymbols(importDmnName)) {
				$.simpleAlert("[" + 决策名称 + "]" + 不允许包含特殊符号 + "<br/>" + 不能包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000);
				return false;
			}
			/*var importDmnGroupName = $.trim($("#importDmnGroupName").val());
			var importDmnGroupNameTit = $("#importDmnGroupName").find('option[value="' + importDmnGroupName + '"]').html();
			if (importDmnGroupNameTit == '' || typeof(importDmnGroupNameTit) == "undefined") {
				$.simpleAlert("[" + 决策组名称 + "]" + 不允许为空, "info", 2000);
				return false;
			}
			if (checkSymbols(importDmnGroupNameTit, "")) {
				$.simpleAlert("[" + 决策组名称 + "]" + 不允许包含特殊符号 + "<br/>" + 不能包含 + "|'\"。、，+*!/%^=\\!&:;~`#<>$", "info", 2000);
				return false;
			}*/
			var importDmnCategory = $.trim($("#importDmnCategory").val());
			if (importDmnCategory == '' || importDmnCategory == null) {
				$.simpleAlert("[" + 模型分类 + "]" + 不允许为空, "info", 2000);
				return false;
			}
		},
		complete: function (e, data) {
			/*var dmnGroupName = $("#importDmnGroupName").val();
			var groupArr = dmnGroupName.split('|');
			var groupName = "", groupId = "";
			if (groupArr.length > 1) {
				groupName = groupArr[1];
				groupId = groupArr[0];
			} else {
				groupName = groupArr[0];
			}*/
			awsui.ajax.request({
				url: "./jd",
				method: "POST",
				data: {
					cmd: 'CONSOLE_M_DMN_IMPORT_DEFINE_FILE',
					sid: settingParam.sessionId,
					appId: settingParam.appId,
					fileValue: importfileValue,
					fileName: e.responseJSON.files.name,
					dmnDefName:$("#importDmnName").val(),
					dmnGroupId:"",
					dmnGroupName:"",
					dmnCategory:$("#importDmnCategory").val()
				},
				ok: function (r) {
					if (r.result == "error") {
						$.simpleAlert(r.msg, r.result, 2000);
					}else {
						$("#importDmnDefineFileDialog").dialog("close");
						$.simpleAlert(上传成功,"ok",1000,{
							callback:function(){
								if (typeof (r.data.extendInfo) != "") {
									var extendInfo = JSON.parse(r.data.extendInfo);
									var tabTitle = extendInfo.name + " ";
									if(typeof(extendInfo.versionNo) != "undefined" && extendInfo.versionNo != ""){
										tabTitle += "v" + extendInfo.versionNo + ".0";
									}
									var versionStatus = extendInfo.versionStatus;
									if (typeof (versionStatus) != "undefined") {
										if (versionStatus == '1') {
											versionStatus = "设计";
										} else if (versionStatus == '2') {
											versionStatus = "停用";
										} else if (versionStatus == '0') {
											versionStatus = "发布";
										}else {
											versionStatus = "设计";
										}
									}
									tabTitle += "(" + versionStatus + ")";
									try {
										parent.openDmnCard(extendInfo.id, extendInfo.name, extendInfo.appId, extendInfo.categoryName,extendInfo.groupName,tabTitle,false,true);
									} catch (e) {
									}
								}
								setTimeout(function () {
									window.location.reload(true);
									try {
										parent.refreshLastList();
									} catch (e) {
									}
								},2000);
							}
						});
					}
				},
				err: function (r) {
					//alert("server exception!");
				}
			});
		}
	});
});

var DMNList = {
	validataUpFileName:function (){
		var importDmnName = $.trim($('#importDmnName').val());
		if (importDmnName == '') {
			$.simpleAlert("[" + 决策名称 + "]" + 不允许为空, "info", 2000);
			return false;
		}
		if (checkSymbols(importDmnName)) {
			$.simpleAlert("[" + 决策名称 + "]" + 不允许包含特殊符号 + "<br/>" + 不能包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000);
			return false;
		}
		/*var importDmnGroupName = $.trim($("#importDmnGroupName").val());
		var importDmnGroupNameTit = $("#importDmnGroupName").find('option[value="' + importDmnGroupName + '"]').html();
		if (importDmnGroupNameTit == '' || typeof(importDmnGroupNameTit) == "undefined") {
			$.simpleAlert("[" + 决策组名称 + "]" + 不允许为空, "info", 2000);
			return false;
		}
		if (checkSymbols(importDmnGroupNameTit, "")) {
			$.simpleAlert("[" + 决策组名称 + "]" + 不允许包含特殊符号 + "<br/>" + 不能包含 + "|'\"。、，+*!/%^=\\!&:;~`#<>$", "info", 2000);
			return false;
		}*/
		var importDmnCategory = $.trim($("#importDmnCategory").val());
		if (importDmnCategory == '' || importDmnCategory == null) {
			$.simpleAlert("[" + 模型分类 + "]" + 不允许为空, "info", 2000);
			return false;
		}
		$("#upDmnFile").click();
		return true;
	},
	exportDefineFile :function(data){
		if(data.length > 1){
			$.simpleAlert(请勾选一条记录, "error", "no");
		}else {
			$.simpleAlert(开始下载 + "...", "loading", "no");
			var params = {
				appId: settingParam.appId,
				sid: settingParam.sessionId,
				cmd: "CONSOLE_M_DMN_DEFINE_FILE_DOWNLOAD",
				dmnDefId: data[0]
			};
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				data: params,
				dataType: "json",
				ok: function (r) {
					$.simpleAlert("close");
					if (r.result == "error") {
						$.simpleAlert(r.msg, r.result, 2000);
					} else if (r.result == 'ok'){
						var iframe = $("#downloadDmnFileIframe");
						iframe.attr("src",r.data);
						$.simpleAlert(下载成功, "ok", 2000);
					}
				},
				err: function (r) {
					$.simpleAlert("close");
				}
			});
		}
	},
	openDefineFileSaveAsDlg:function (data,sid,appId,categoryName) {
		if(data.length > 1){
			$.simpleAlert(请勾选一条记录, "error", "no");
		}else {
			managedBut.changeStatus(false);
			$("#saveAsDmnName").val("");
			DMNList.initSaveAsDlgAppList(sid,appId,categoryName);
			DMNList.initDmnGroupList(sid,appId,"saveAsDmnGroupName");
			$("#saveAsGroupName").val(categoryName).trigger("change");
			//另存为对话框
			var opt = {
				title: 另存 + "...",
				buttons: [{
					text: 确定,
					cls: 'blue',
					handler: function () {
						disableAll();
						DMNList.saveAsSend(data[0],sid,appId);
					}
				}, {
					text: 取消,
					handler: function () {
						saveAsDialog.dialog('close');
					}
				}]
			};
			var saveAsDialog = $("#dialogSaveAs").dialog(opt);
		}
		
	},
	initDmnGroupList:function (sid,appId,selectId) {
		awsui.ajax.request({
			url: "./jd",
			data: {
				sid: sid,
				cmd: 'CONSOLE_M_DMN_DEF_GET_GROUP_LIST',
				appId: appId
			},
			ok: function (r) {
				if (r.result == "error") {
					$.simpleAlert(r.msg, r.result, 2000);
				} else if (r.result == 'ok') {
					var options = r.data.dmnGroupArr;
					var optgrop = {
						width: 370,
						data: options,
						tags: true,
						allowClear: true,
						placeholder: 请选择或输入一个决策组
					};
					$("#"+selectId).empty();
					$("#"+selectId).select2(optgrop);
				}
			}
		});
	},
	initSaveAsDlgAppList:function(sid,appId,categoryName){
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			dataType: "json",
			data: {
				sid: sid,
				cmd: 'CONSOLE_M_BM_TREE_DATA_JSON_LIST',
				requestType: "BMRoot",
				param1: "0",
				appId: appId
			},
			ok: function (r) {
				var options = r.data.newArr;
				var opt = {
					width: 370,
					data: options
				};
				$("#saveAsAppId").select2(opt);
				$("#saveAsAppId").val(appId).trigger("change");
				//更新应用分类列表
				DMNList.appIdChangeFun(sid,appId,categoryName);
				$("#saveAsAppId").on("select2:select", function (e) {
					var curappid = $('#saveAsAppId').val();
					DMNList.appIdChangeFun(sid,curappid,categoryName);
				});
			},
			err: function () {
			}
		});
	},
	appIdChangeFun:function(sid,appId,categoryName){
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			dataType: "json",
			data: {
				sid: sid,
				cmd: 'CONSOLE_M_BM_TREE_DATA_JSON_LIST',
				requestType: "BMApps",
				param1: appId,
				param2: appId,
				appId: appId
			},
			ok: function (r) {
				var options = r.data.newArr;
				var optgrop = {
					width: 370,
					data: options,
					tags: true,
					allowClear: true,
					placeholder: 请选择或输入一个应用分类
				};
				$("#saveAsGroupName").empty();
				$("#saveAsGroupName").select2(optgrop);
				var catogeryName = "";
				if (options.length > 0) {
					catogeryName = options[0].text;
				}
				//更新决策组名列表
				DMNList.initDmnGroupList(sid, appId,"saveAsDmnGroupName");
				$("#saveAsGroupName").val(categoryName).trigger("change");
				//select事件
				$("#saveAsGroupName").on("select2:select", function (e) {
					var curname = $("#saveAsGroupName").val();
					DMNList.initDmnGroupList(sid, appId,"saveAsDmnGroupName");
				});
			},
			err: function () {
			}
		});
	},
	openMoveDmnToOtherDlg:function(data,sid,appId,categoryName){
		if(data.length > 1){
			$.simpleAlert(请勾选一条记录, "error", "no");
		}else {
			DMNList.initMoveDlgAppList(sid,appId,categoryName);
			$("#dmnMoveDialog").dialog();
			selectDefId = data[0];
		}
	},
	initMoveDlgAppList:function(sid,appId,categoryName){
		awsui.ajax.request({
			url: "./jd",
			data: {
				sid: sid,
				cmd: 'CONSOLE_M_BM_TREE_DATA_JSON_LIST',
				requestType: "BMRoot",
				param1: "0",
				appId: appId
			},
			ok: function (r) {
				if (r.result == 'ok') {
					var options = r.data.newArr;
					var optgrop = {
						width: 240,
						data: options,
						placeholder: "请选择"
					};
					$("#appList").empty();
					$("#appList").select2(optgrop);
					$("#appList").on("change", function (e) {
						var curappid = $('#appList').val();
						DMNList.initMoveDlgCategory(sid,curappid,categoryName,appId);
					});
					$("#appList").val(appId).trigger("change");
				}
			},
			err: function (r) {
			}
		});
	},
	initMoveDlgCategory:function(sid,curappid,categoryName,appId){
		awsui.ajax.request({
			url: "./jd",
			data: {
				sid: sid,
				cmd: "CONSOLE_M_BM_TREE_DATA_JSON_LIST",
				requestType: "BMApps",
				param1: $("#appList").val(),
				param2: $("#appList").val(),
				appId: $("#appList").val()
			},
			ok: function (r) {
				$("#dmnCategory option").remove();
				var categoryArr = r.data.newArr;
				var opt1 = {
					width: 240,
					data: categoryArr
				};
				$("#dmnCategory").select2(opt1);
				$("#dmnCategory").on("change", function (e) {
					DMNList.dmnGroupInit(sid,curappid);
				});
				if (appId != curappid) {
					if (categoryArr.length > 0) {
						$("#dmnCategory").val(categoryArr[0]['id']).trigger("change");
					} else {
						$("#dmnCategory").val("").trigger("change");
					}
				} else {
					$("#dmnCategory").val(categoryName);
					$("#dmnCategory").trigger("change");
				}
			}
		});
	},
	dmnGroupInit:function(sid,appId){
		$("#dmnGroup option").remove();
		awsui.ajax.request({
			url: "./jd",
			data: {
				sid: sid,
				cmd: 'CONSOLE_M_DMN_DEF_GET_GROUP_LIST',
				appId: appId
			},
			ok: function (r) {
				if (r.result == 'ok') {
					var options = r.data.dmnGroupArr;
					var optgrop = {
						width: 240,
						data: options,
						placeholder: 请选择
					};
					$("#dmnGroup").empty();
					$("#dmnGroup").select2(optgrop);
					if (options.length == 0) {
						$("#dmnGroup").val("").trigger("change");
					}
				}
			},
			err: function (r) {
			}
		});
	},
	moveDmnToOtherSend:function(){
		if (selectDefId) {
			/* var newGroupId = $('#dmnGroup').val();
			 if (newGroupId != null && newGroupId.length > 0) {
				 newGroupId = newGroupId.split("|")[0];
			 } else {
				 newGroupId = "";
			 }
			 var newGroup = $('#dmnGroup option:selected').text();*/
			var categoryName = $("#dmnCategory").val();
			/*var sourceGropId = $("#file_info_id input.IDInput:last").val();*/
			if (categoryName == '') {
				$.simpleAlert(请选择迁移到的目标业务模型, "info", 2000);
			} /*else if (newGroupId == '') {
                $.simpleAlert(请选择迁移到的目标决策组, "info", 2000);
            }*/ /*else if (sourceGropId == newGroupId) {
                $.simpleAlert(目标决策组与原决策组相同请重新选择, "info", 2000);
            } */else {
				$("#dmnMoveDialog").dialog("close");
				$.simpleAlert(正在迁移决策组请稍候 + "...", "loading");
				awsui.ajax.request({
					url: "./jd",
					data: {
						sid: settingParam.sessionId,
						cmd: "CONSOLE_M_DMN_DEF_MOVE_SAVE",
						sourceAppId:settingParam.appId,
						targetAppId: $("#appList").val(),
						dmnDefId: selectDefId,
						newGroupId: "",
						newGroupName: "",
						categoryName: categoryName
					},
					ok: function (r) {
						if (r.result == 'ok') {
							$.simpleAlert("close");
							$.simpleAlert(决策迁移成功,"ok",2000,{
								callback:function(){
									dmnListInstance.refreshCurrentList();
									try {
										parent.refreshLastList();
										parent.parent.closeModelTab(selectDefId);
									} catch (e) {
									}
								}
							});
						}
					},
					err: function (r) {
						$.simpleAlert("close");
						enableAll();
					}
				});
			}
		}
	},
	publicDmnVersion:function (sid,appId,dmnDefId,versionStatus){
		if(versionStatus.indexOf("发布") > -1){
			$.simpleAlert(此决策模型已经是发布状态, "info", 2000);
			return false;
		}
		awsui.ajax.request({
			type: "POST",
			url: "./jd?sid=" + sid + "&cmd=CONSOLE_M_DMN_VERSION_MANAGER_PUBLISH",
			data: "dmnDefId=" + dmnDefId + "&appId="+appId +"&currentDmnDefId="+dmnDefId,
			dataType: "json",
			loadingText: "正在加载",
			alert: false,
			success: function (r) {
				if (r.result == "error") {
					$.simpleAlert(r.msg, r.result, 2000);
				} else {
					$.simpleAlert("决策模型发布成功", "ok", 2000, {
						callback: function () {
							window.location.reload(true);
							try {
								parent.refreshLastList();
							} catch (e) {
							}
						}
					});
				}
			}
		});
	},
	openmodifyDmnDefNameDlg:function(dmnDefId){
		$("#modifyDmnDefNameDialog").dialog();
		$("#modifyDmnDefId").val(dmnDefId)
	},
	openmodifyDmnGroupNameDlg:function(dmnDefId){
		DMNList.initDmnGroupList(settingParam.sessionId,settingParam.appId,"modifyDmnGroupName");
		$("#modifyDmnGroupNameDialog").dialog();
		$("#modifyDmnDefId").val(dmnDefId)
	},
	modifyDmnDefName:function(dmnDefId,dmnDefName,currentName){
		if(typeof(dmnDefId) != 'undefined' && dmnDefId != "" && currentName != dmnDefName) {
			if (dmnDefName == '') {
				$.simpleAlert("[" + 决策名称 + "]" + 不允许为空, "info", 2000);
				return false;
			}
			if (checkSymbols(dmnDefName)) {
				$.simpleAlert("[" + 新决策名称 + "]" + 不允许包含特殊符号 + "<br/>" + 不能包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000);
				return false;
			}
			$.simpleAlert(正在保存 + "...", "loading");
			var params = {
				sid: settingParam.sessionId,
				cmd: "CONSOLE_M_DMN_MODIFY_DEF_NAME",
				appId: settingParam.appId,
				dmnDefId: dmnDefId,
				newDmnName: dmnDefName
			};
			awsui.ajax.request({
				url: "./jd",
				data: params,
				ok: function (r) {
					if (r.result == 'ok') {
						$.simpleAlert("close");
						$.simpleAlert(修改成功, "ok", 2000, {
							callback: function () {
								dmnListInstance.refreshCurrentList();
								try {
									parent.refreshLastList();
								} catch (e) {
								}
							}
						});
					}
				},
				err: function (r) {
					$.simpleAlert("close");
					enableAll();
				}
			});
		}
		
	},
	modifyDmnGroupName:function(){
		var dmnDefId =$("#modifyDmnDefId").val();
		var dmnGroupName = $.trim($("#modifyDmnGroupName").val());
		if (dmnGroupName == '' || typeof(dmnGroupName) == "undefined") {
			$.simpleAlert("[" + 决策组名称 + "]" + 不允许为空, "info", 2000);
			return false;
		}
		if (checkSymbols(dmnGroupName, "")) {
			$.simpleAlert("[" + 新决策组名称 + "]" + 不允许包含特殊符号 + "<br/>" + 不能包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000);
			return;
		}
		$("#modifyDmnGroupNameDialog").dialog("close");
		$.simpleAlert(正在保存 + "...", "loading");
		var params = {
			sid: settingParam.sessionId,
			cmd: "CONSOLE_M_DMN_MODIFY_GROUP_NAME",
			appId: settingParam.appId,
			dmnDefId:dmnDefId,
			dmnGroupName: dmnGroupName
		};
		awsui.ajax.request({
			url: "./jd",
			data: params,
			ok: function (r) {
				if (r.result == 'ok') {
					$.simpleAlert("close");
					$.simpleAlert(修改成功,"ok",2000,{
						callback:function(){
							window.location.reload(true);
							parent.refreshLastList();
						}
					});
				}
			},
			err: function (r) {
				$.simpleAlert("close");
				enableAll();
			}
		});
		
	},
	openImportDmnDefineDlg:function(){
		DMNList.initImportDlgCategory(settingParam.sessionId,settingParam.appId)
		DMNList.initDmnGroupList(settingParam.sessionId,settingParam.appId,"importDmnGroupName");
		$("#importDmnName").val("");
		/*$("#importDmnGroupName").val("").trigger("change");
		$("#importDmnName").on("input", function () {
			DMNList.setImportSelect2Val($("#importDmnGroupName"), $(this).val());
		});*/
		$("#importDmnDefineFileDialog").dialog();
	},
	setImportSelect2Val:function(obj, values){
		if (values == null) {
			return;
		}
		var valArray = values;
		if (typeof values == "string") {
			valArray = values.split(",");
		}
		var isTags = obj.data("select2").options.options.tags;
		if (isTags == "true" || isTags === true) {
			var html = "";
			for (var i = 0, size = valArray.length; i < size; i++) {
				var val = valArray[i];
				if (val == null || val == "") {
					continue;
				}
				if (obj.find("option[value=\"" + val + "\"]").length == 0) {
					html += "<option  data-select2-tag=\"true\" value=\"" + val + "\">" + val + "</option>";
				}
			}
			obj.append(html);
		}
		obj.val(valArray).trigger("change");
	},
	initImportDlgCategory:function(sid,appId){
		awsui.ajax.request({
			url: "./jd",
			data: {
				sid: sid,
				cmd: "CONSOLE_M_BM_TREE_DATA_JSON_LIST",
				requestType: "BMApps",
				param1: appId,
				param2: appId,
				appId: appId
			},
			ok: function (r) {
				$("#importDmnCategory option").remove();
				var categoryArr = r.data.newArr;
				var opt = {
					width: 370,
					data: categoryArr
				};
				$("#importDmnCategory").select2(opt);
				$("#importDmnCategory").val(settingParam.categoryName).trigger("change");
			}
		});
	},
	saveAsSend:function (dmnDefId,sid,appId) {
		appId = $.trim($('#saveAsAppId').val());
		var appCatogery = $.trim($("#saveAsGroupName").val());
		if (appCatogery == '' || appCatogery == null) {
			$.simpleAlert("[" + 模型分类 + "]" + 不允许为空, "info", 2000);
			enableAll();
			return false;
		}
		var saveAsDmnName = $.trim($('#saveAsDmnName').val());
		if (saveAsDmnName == '') {
			$.simpleAlert("[" + 决策名称 + "]" + 不允许为空, "info", 2000);
			enableAll();
			return false;
		}
		/*var saveAsDmnGroupName = $.trim($("#saveAsDmnGroupName").val());
		var saveAsDmnGroupNameTit = $("#saveAsDmnGroupName").find('option[value="' + saveAsDmnGroupName + '"]').html();
		if (saveAsDmnGroupNameTit == '' || typeof(saveAsDmnGroupNameTit) == "undefined") {
			$.simpleAlert("[" + 决策组名称 + "]" + 不允许为空, "info", 2000);
			enableAll();
			return false;
		}
		if (checkSymbols(saveAsDmnName)) {
			enableAll();
			$.simpleAlert("[" + 新决策名称 + "]" + 不允许包含特殊符号 + "<br/>" + 不能包含 + "|'\"。、，+*!/%^=\\!&:;~`#<>$", "info", 2000);
			return;
		}
		if (checkSymbols(saveAsDmnGroupNameTit, "")) {
			enableAll();
			$.simpleAlert("[" + 新决策组名称 + "]" + 不允许包含特殊符号 + "<br/>" + 不能包含 + "|'\"。、，+*!/%^=\\!&:;~`#<>$", "info", 2000);
			return;
		}
		var groupArr = saveAsDmnGroupName.split('|');
		var groupName = "", groupId = "";
		if (groupArr.length > 1) {
			groupName = groupArr[1];
			groupId = groupArr[0];
		} else {
			groupName = groupArr[0];
		}*/
		$("#dialogSaveAs").dialog("close");
		$.simpleAlert(正在保存 + "...", "loading");
		var params = {
			sid: sid,
			cmd: "CONSOLE_M_DMN_COPY_DEFINE_FILE",
			appId: appId,
			dmnDefId: dmnDefId,
			newDmnName: saveAsDmnName,
			newDmnGroupId: "",
			newGroupName: "",
			categoryName: appCatogery,
			managed: $('#ifManaged').prop("checked")
		};
		awsui.ajax.request({
			url: "./jd",
			data: params,
			ok: function (r) {
				if (r.result == 'ok') {
					$.simpleAlert("close");
					$.simpleAlert(保存成功,"ok",2000,{
						callback:function(){
							enableAll();
							dmnListInstance.refreshCurrentList();
							parent.refreshLastList();
						}
					});
				}
			},
			err: function (r) {
				$.simpleAlert("close");
				enableAll();
			}
		});
	}
	
}
