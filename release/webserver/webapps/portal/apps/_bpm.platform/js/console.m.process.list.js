/**
 * 流程列表业务相关
 */
var selectDefId;
var selectedGroupId;
var selectedGroupName;
var processDefId;
var oldProcessGroupNames = "";
var managedBut;
$(function () {
	// if (!isDevelopApp) {
	// 	$(".developProcess").remove();
	// 	$("#more_menu_chart").height(29);
	// }
	// DM.init();
	// initToolBar();
	// //优化列表的宽度
	// if ($(document.body).is(":visible")) {
	// 	$(document.body).find("div[class='item_row']").each(function (index, item) {
	// 		var width = $(item).actual("width");
	// 		var maxWidth = width - 125 - 30;
	// 		$(item).find("div[class='title']").css("max-width", maxWidth).css("width", maxWidth);
	// 	});
	// 	$(document.body).find("ul[class='content_layout_gorup']").find("li[class='header']").find("div[class='title']").each(function (index, item) {
	// 		var width = $(item).closest("li").actual("width");
	// 		var maxWidth = width - $(item).closest("li").find('div[name="titleModifyImg"]').actual("width") - $(item).closest("li").find('div[name="operateEventImg"]').actual("width") - 32;
	// 		$(item).closest("li").find("div[class='title']").css("max-width", maxWidth).css("width", maxWidth);
	// 	});
	// }
	getAppList();
	// checkOne();
	var options = {
		swheight: 26,//高度
		swwidth: 88, //宽度
		color: '#D9422F',//开背景色
		secondaryColor: '#009688',//关背景色
		onColor: '#FFFFFF',
		offColor: '#FFFFFF',
		jackColor: '#FFFFFF',
		ontext: 受管, //开显示文字
		offtext: 不受管 //关显示文字
	};
	managedBut = $("#ifManaged").switchButton(options);
	// $("a[id^=n_edit_obj_][updateCls]").i18n({
	// 	metadataType: "PROCESS_NAME_",
	// 	createKey: function (ele, obj) {
	// 		var versioId = $((ele.ele)[0]).attr('versionid');
	// 		return "PROCESS_NAME_" + versioId;
	// 	},
	// 	appId: $("#appId").val(), //页面上有appId的input可以不用写
	// 	sid: $("#sid").val(), //页面上有sid的input可以不用写
	// 	getValue: function (a) {
	// 		return (a.ele)[0]['attributes']['sname']['value'];
	// 	},
	// 	css: {'height': '31px', 'position': 'right', 'margin-left': '3px'}
	// });
	// if ($.awsui.i18nHelp.isI18n !== false) {
	// 	$("a[id^=n_edit_obj_][updateCls]").each(function () {
	// 		if ($(this).width() > 0) {
	// 			$(this).parent().width($(this).width() + 21);
	// 		}
	// 	});
	// }
});
var DM = {
	init: function () {
		$(window).bind("resize.layout", function () {
			if ($(window).height() != 0) {
				$(".bench_layout").height($(window).height());
				parent.BM_Main_Height = $(window).height();
			} else {
				$(".bench_layout").height(parent.BM_Main_Height);
			}
			var b;
			if ($(window).width() != 0) {
				b = $(window).width();
				parent.BM_Main_Width = b;
			} else {
				b = parent.BM_Main_Width;
			}
			var e = b - 0;
			$(".layout_main").width(b);
			if (e < 700) {
				e = 700;
			}
			$("#content").width(e);
			if ($(".item_box").width() != 0) {
				$(".item_list").width($(".item_box").width() - 240);
				parent.BM_Main_item_box_width = $(".item_box").width();
			} else {
				$(".item_list").width(parent.BM_Main_item_box_width - 257);
			}
			var c = $(".item_list").width();
			var d;
			if ($(window).height() != 0) {
				d = $(window).height();
			} else {
				d = parent.BM_Main_Height;
			}
			$(".content_layout").height(d - 34);
			if (c < 230 * 3) {
				var a = Math.floor((c - 32 * 3 - 20) / 3);
				$(".icon_item").find("img").css({
					width: a,
					height: a
				});
				$(".icon_item").find(".title").width(a + 1);
			} else {
				$(".icon_item").find("img").css({
					width: "198px",
					height: "198px"
				});
				$(".icon_item").find(".title").width(200);
			}
			$("a[id^=n_edit_obj_]").each(function () {
				if ($(this).parent().hasClass('awsui-i18n-container') && $(this).width() > 0) {
					$(this).parent().width($(this).width() + 21);
				}
			});
		});
		$(window).trigger("resize.layout");
		$(function () {
			//初始化显示小图
			var img = $(".item_list").find(".selected").attr("img");
			if (img) {
				$("#thumb_img").attr("src", img);
			}
			//查看大图
			$("#thumb_img").click(function () {
				if (!$(this).attr("style")) {
					return;
				}
				var bigimg = $("#bigimg").val();
				if (typeof(bigimg) == "string") {
					$.simpleAlert(正在加载 + "...", "loading");
					var widht, height;
					if (window.screen.availWidth < 1100) {
						width = 650;
					} else {
						width = $(window).width() * 0.8;
					}
					width = width > 1000 ? 1000 : width;
					$("#processBigImgDialog").dialog({
						width: width,
						onClose: function () {
							$("#bigimg").hide();
						}
					});
					Util.ajax({
						url: "./w",
						data: {
							appId: document.getElementsByName('appId')[0].value,
							sid: $("#sid").val(),
							cmd: "CONSOLE_M_PROCESS_DESIGNER_PNG_URL_QUERY",
							processDefId: $(".item_list").find(".selected").attr("id"),
							versionId: ""
						},
						success: function (data) {
							$.simpleAlert("close");
							$("#bigimg").attr("src", data + "&r=" + Math.random());
							$("#bigimg").show();
						}
					});
				}
			});
		});
		$(".file_item").hover(function () {
			if (!$(this).hasClass('selected')) {
				$(this).find('.item_row .awsui-iconfont.aws-i18n-icon').css('background', '#F3F3F3');
			}
		}, function () {
			if (!$(this).hasClass('selected')) {
				if ($(this).hasClass('design')) {
					$(this).find('.item_row .awsui-iconfont.aws-i18n-icon').css('background', '#ffed80');
				} else if ($(this).hasClass('release')) {
					$(this).find('.item_row .awsui-iconfont.aws-i18n-icon').css('background', "#d2ff99");
				}
			}
		});
		$(".file_item").off("click").on("click", function () {
			var a = $(this);
			if (a.attr("tp") == "chart") {
				$(".btn_publish").css("display", "inline-block");
			} else {
				$(".btn_publish").hide();
			}
			$('.design .item_row .awsui-iconfont.aws-i18n-icon').css('background', '#ffed80');
			$('.release .item_row .awsui-iconfont.aws-i18n-icon').css('background', "#d2ff99");
			$(".btn_operation").css("display", "inline-block");
			$(".item_list").find(".selected").removeClass("selected");
			a.toggleClass("selected");
			if (!$(this).hasClass('selected')) {
				$(this).find('.item_row .awsui-iconfont.aws-i18n-icon').css('background', '#ffed80');
			} else {
				$(this).find('.item_row .awsui-iconfont.aws-i18n-icon').css('background', '#63ABF7');
			}
			$("#thumb_img").attr("src", a.attr("img") + "&r=" + Math.random());
			$("#thumb_img").attr("awsui-qtip", 点击查看流程图);
			$("#thumb_img").css("cursor", "pointer");
			$("#file_info_title").text(a.attr("tit"));
			var c = a.attr("tp");
			if (c == "chart") {
				var changeprocessnamepal = $(this).parent().parent().parent().find('.header').attr("changeprocessnamepal");
				var movebtn = "<a href='#' class='button small' onclick=\"moveProcessGroupDialogShow('" + a.attr("versionId") + "');return false;\">" + 迁移模型 + "</a>";
				if ((typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) || (changeprocessnamepal && changeprocessnamepal == 'false')) {
					movebtn = "";
				}
				var downbtn = "";//暂时注释未实现的功能"<a href='#' class='button small' onclick=\"downloadModel('" + a.attr("id") + "');return false;\">" + 下载模型 + "</a><input type='hidden' id='bimg' value='" + a.attr("bigImg") + "'>";
				$("#move").html(movebtn).parent().show();
				$("#download").html(downbtn).parent().show();
				$("#file_create_user").text(a.attr("createusr")).parent().show();
				if (a.attr("pubuser") != "") {
					$("#file_pub_user").text(a.attr("pubuser")).parent().show();
				} else {
					$("#file_pub_user").parent().hide();
				}
				if (a.attr("pubdate") != "") {
					$("#file_pub_date").text(a.attr("pubdate")).parent().show();
				} else {
					$("#file_pub_date").parent().hide();
				}
				var processId = a.attr("id");
				var processGroupId = a.attr("processGroupId");
				var processIdInfo = "<input type='text' class='IDInput' style='width:220px !important;' onclick='$(this).select();' value='" + processId + "' readonly='readonly' awsui-qtip=\"text:'" + processId + "，" + 点击后可复制 + "',position:'bottom',maxWidth:'500px'\"/>";
				processIdInfo += "<br/><b>" + 流程组 + "ID</b>&nbsp;&nbsp;<span style='color:gray;font-size:9px;font-style:Italic;'>ProcessGroupId</span><br/><input type='text' class='IDInput' style='width:220px !important;' onclick='$(this).select();' value='" + processGroupId + "' readonly='readonly' awsui-qtip=\"text:'" + processGroupId + "，" + 点击后可复制 + "',position:'bottom',maxWidth:'500px'\"/>";
				$("#file_info_id").html(processIdInfo).parent().show();
				$("#file_info_date").text(a.attr("date")).parent().show();
				$("#file_info_modify").text(a.attr("modify")).parent().show();
				$("#file_info_item").parent().hide();
				$("#nameText").text(名称);
				//流程文档
				$("#processDocText").html(a.children().get(0).value);
			}
		});
	},
	showMoreMenu: function (c) {
		var b = DM.getSelected();
		var a = b.attr("tp");
		$("#more_menu_chart").popMenu({
			offsetY: 1,
			target: $(c),
			closeAfterClick: true
		});
	},
	getSelected: function () {
		return $(".item_list").find(".selected");
	}
};

//下载
function downloadModel(id) {
	var form = $("#frmMain").get(0);
	requestDownXMLDialog(form, 'CONSOLE_M_PROCESS_DOWNLOADXML_DATA_JSON', id);
}

//下载模型文件的对话框
function requestDownXMLDialog(form, mycmd, id) {
	alert(敬请期待);
	return false;
}

//上传
function openUploadDialog() {
	alert(敬请期待);
	return false;
	var sessionId = document.getElementsByName('sid')[0].value;
	//var filter = '[["*.zip","*.zip"],["*.jar","*.jar"]]';
	var filter = '[["*.zip;*.jar;","*.zip;*.jar;"]]';
	FlexWindow.get("CC_Flex_File", {
		width: 550,
		height: 350
	}).show({
		sid: sessionId,
		flag1: 'Model',
		flag2: 'Workflow',
		rootDir: "tmp",
		maxFileSize: 2 * 1024 * 1024,
		maxUpLength: 1,
		filesToFilter: filter
	});
	return false;
}

function importAction(form, cmd) {
	alert(敬请期待);
	return false;
}

function initAppList() {
	awsui.ajax.request({
		url: "./jd",
		data: {
			sid: $("#sid").val(),
			cmd: 'CONSOLE_M_BM_TREE_DATA_JSON_LIST',
			requestType: "BMRoot",
			param1: "0",
			appId: frmMain.appId.value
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
					initCategory();
				});
				$("#appList").val(frmMain.appId.value).trigger("change");
			}
		},
		err: function (r) {
		}
	});
}

function initCategory() {
	//初始化流程迁移数据
	var sid = $("#sid").val();
	var url = "./jd";
	var params = {
		sid: sid,
		cmd: "CONSOLE_M_BM_TREE_DATA_JSON_LIST",
		requestType: "BMApps",
		param1: $("#appList").val(),
		param2: $("#appList").val(),
		appId: $("#appList").val()
	};
	Util.ajax({
		url: url,
		data: params,
		success: function (rs) {
			$("#bpmnCategory option").remove();
			var categoryArr = rs.data.newArr;
			var opt1 = {
				width: 240,
				data: categoryArr
			};
			$("#bpmnCategory").select2(opt1);
			$("#bpmnCategory").on("change", function (e) {
				processGroupInitt();
			});
			if (frmMain.appId.value != $("#appList").val()) {
				if (categoryArr.length > 0) {
					$("#bpmnCategory").val(categoryArr[0]['id']).trigger("change");
				} else {
					$("#bpmnCategory").val("").trigger("change");
				}
			} else {
				$("#bpmnCategory").val($("#categoryName").val());
				$("#bpmnCategory").trigger("change");
			}
		},
		error: function () {
		}
	});
}

function processGroupInitt() {
	$("#processGroup option").remove();
	awsui.ajax.request({
		url: "./jd",
		data: {
			sid: $("#sid").val(),
			cmd: 'CONSOLE_M_PROCESS_DEF_GET_PROCESS_GROUP_LIST',
			appId: $("#appList").val(),
			categoryName: encodeURI($("#bpmnCategory").val())
		},
		ok: function (r) {
			if (r.result == 'ok') {
				var options = r.data.procGroupArr;
				var optgrop = {
					width: 240,
					data: options,
					placeholder: 请选择
				};
				$("#processGroup").empty();
				$("#processGroup").select2(optgrop);
				if (options.length == 0) {
					$("#processGroup").val("").trigger("change");
				}
			}
		},
		err: function (r) {
		}
	});
}
//流程迁移对话框
function moveProcessGroupDialogShow(processDefId) {
	initAppList();
	$("#processMoveDialog").dialog();
	selectDefId = processDefId;
}

function shwoAlert(mes) {
	$.mask();
	$.simpleAlert(mes, "loading", "no");
}

function hideAlert(mes, icon, callback) {
	$.mask("close");
	if (callback == undefined) {
		callback = function () {
		};
	}
	$.simpleAlert(mes, icon, {callback: callback});
}

//流程迁移
function moveProcess() {
	var sid = $("#sid").val();
	if (selectDefId) {
		var newGroupId = $('#processGroup').val();
		if (newGroupId != null && newGroupId.length > 0) {
			newGroupId = newGroupId.split("|")[0];
		} else {
			newGroupId = "";
		}
		var newGroup = $('#processGroup option:selected').text();
		var categoryName = $("#bpmnCategory").val();
		var sourceGropId = $("#file_info_id input.IDInput:last").val();
		if (categoryName == '') {
			$.simpleAlert(请选择迁移到的目标业务模型, "info", 2000);
		} else if (newGroupId == '') {
			$.simpleAlert(请选择迁移到的目标流程组, "info", 2000);
		} else if (sourceGropId == newGroupId) {
			$.simpleAlert(目标流程组与原流程组相同请重新选择, "info", 2000);
		} else {
			$("#processMoveDialog").dialog("close");
			shwoAlert(正在迁移流程组请稍候 + "...");
			var url = "./w";
			var params = {
				sid: sid,
				cmd: "CONSOLE_M_PROCESS_DEF_MOVE_SAVE",
				sourceAppId: frmMain.appId.value,
				targetAppId: $("#appList").val(),
				processDefId: selectDefId,
				newGroupId: newGroupId,
				newGroup: newGroup,
				categoryName: categoryName
			};
			Util.ajax({
				url: url,
				data: params,
				success: function (data) {
					//刷新列表
					if (data == "-1") {
						hideAlert(流程迁移失败, "error");
					} else {
						hideAlert(流程迁移成功, "ok", function () {
							reloadProcessList();
							parent.parent.refreshNavAndList();
						});
					}
				},
				error: function () {
				}
			});
		}
	}
}

function reloadProcessList(searchKey) {
	var sid = $("#sid").val();
	var categoryName = $("#categoryName").val();
	var url = "./w?sid=" + sid + "&appId=" + frmMain.appId.value + "&cmd=CONSOLE_M_PROCESS_DEF_LIST_PAGE&categoryName=" + encodeURI(categoryName) + "&searchKey=";
	if (searchKey) {
		url = url + searchKey;
	}
	window.location = url;
}

function showList(processId, groupId, groupName, obj) {
	var lio = $(obj).parent().parent();
	if (lio.attr('changeProcessNamePAL') != undefined && lio.attr('changeProcessNamePAL') == 'false') {
		$(".delete_proc_group").hide();
		$("#more_menu_chart").height(60);
	} else {
		$(".delete_proc_group").show();
		if (!isDevelopApp) {
			$("#more_menu_chart").height(29);
		} else {
			$("#more_menu_chart").height(90);
		}
	}
	DM.showMoreMenu(obj);
	selectedGroupId = groupId;
	selectedGroupName = groupName;
	processDefId = processId;
}

function initToolBar() {
	//$('#toolbar').append($("<div class='awsui-toolbar'><button id='add' type='button' class='button blue' style='display:inline-block;;margin-right:10px;'>新建</button></div>"));//暂时注释未实现的功能<a id='upMF'  style='font-size:12px;'  class='awsui-linkbutton'><span class='icon icon-form-import'></span><span class='title'>上传</span></a>
	$('#toolbar').append($("<div class='awsui-toolbar'>" + addButton + "</div>"));
	parent.refreshAddButton(addtoolbar);
	$("#add").click(function () {
		createProcessDialogShow();
		return false;
	});
	//作废该功能，应用管理员那里处理所有的权限信息了
	// $('.awsui-toolbar').append($("<button id='batchLicense' type='button' class='button' style='display:inline-block;;margin-right:10px;'>" + 批量授权 + "</button>"));
	// $('.awsui-toolbar').append($("<span style='display: none;'><input class='addr' type='text' id='licenseAddr'/></span>"));
	// $('.awsui-toolbar').append($("<button id='transfer' type='button' class='button' style='display:inline-block;;margin-right:10px;'>" + 授权移交 + "</button>"));
	// $('.awsui-toolbar').append($("<span style='display: none;'><input class='addr' type='text' id='transferAddr'/></span>"));
	var opt = {
		callback: function () {
			license("batch");
		},
		filter: {
			isAdvMode: true,
			addressSetting: {
				range: "department",
				delimiter: " ",
				choiceType: "multiple",
				filterClass: "com.actionsoft.bpms.commons.model.AppTeamsMemberFilter"
			},
			sourceField: "UID",
			targetField: "licenseAddr"
		},
		isClearData: false
	};
	$('#licenseAddr').address(opt);
	var f = function () {
		$(".dlg-button:last").prepend("<div class='dlg-info'><span style='font-size: 16px;font-weight: bold;color: #3383da;'>" + 仅显示当前用户所在的开发小组中的用户 + "</span></div>");
	};
	$('#batchLicense').click(function () {
		var cks = $(".title .awsui-checkbox:checked");
		if (cks.length == 0) {
			$.simpleAlert(请选择流程模型);
		} else {
			$('#licenseAddr').next().click(); // 批量授权
			f();
		}
		return false;
	});
	opt = {
		callback: function () {
			$.confirm({
				title: 提示,
				content: 确认要移交权限吗,
				model: true,
				onConfirm: function () {
					license("transfer");
				}
			});
		},
		filter: {
			isAdvMode: true,
			addressSetting: {
				range: "department",
				delimiter: " ",
				choiceType: "single",
				filterClass: "com.actionsoft.bpms.commons.model.AppTeamsMemberFilter"
			},
			sourceField: "UID",
			targetField: "transferAddr"
		},
		isClearData: false
	};
	$('#transferAddr').address(opt);
	$('#transfer').click(function () {
		var cks = $(".title .awsui-checkbox:checked");
		if (cks.length == 0) {
			$.simpleAlert(请选择流程模型);
		} else {
			$('#transferAddr').next().click(); // 授权移交
			f();
		}
		return false;
	});
	$("#upMF").click(function () {
		openUploadDialog();
		return false;
	});
}

// 批量授权 、授权移交
function license(type) {
	var target = type == "batch" ? $('#licenseAddr').val() : $('#transferAddr').val();
	var cmd = type == "batch" ? 'CONSOLE_M_LICENSE_BATCH' : 'CONSOLE_M_LICENSE_TRANSFER';
	var cks = $(".title .awsui-checkbox:checked");
	var ids = "";
	cks.each(function (i, checkbox) {
		ids += $(checkbox).attr("value") + " ";
	});
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		data: {
			sid: $("#sid").val(),
			cmd: cmd,
			type: 'process',
			modelId: ids.trim(),
			target: target
		},
		success: function (r) {
			$('.addr').val("");
			if (type == "transfer") {
				parent.refreshBMTree();
				window.location.reload();
			}
		}
	});
}

//显示新建dialog
function createProcessDialogShow(type) {
	var categoryName = $("#categoryName").val();
	var appId = $("input[name='appId']").val();
	parent.processCreateModel("BMPDCategory", categoryName, appId);
}

function showSelect() {
	$("#processGroupNameTextdiv").hide();
	$("#processGroupNamediv").show();
	$("#processGroupName").val(0);
}

function getChangeValue() {
	var val = $("#processGroupName").val();
	if (val == -1) {
		showInput();
	}
}

function showInput() {
	$("#processGroupNameTextdiv").show();
	$("#processGroupNamediv").hide();
}

function creaetProcess(categoryName, p, g, myAppId, processGroupId) {
	var isSelect = false;
	var processName;
	var processGroupName;
	if (p) {
		processName = p;
	} else {
		processName = $.trim($("#processName").val());
	}
	if (processName == "") {
		$.simpleAlert("[" + 流程名称 + "]" + 不允许为空, "info", 2000);
		return;
	}
	if (checkSymbols(processName)) {
		$.simpleAlert("[" + 流程名称 + "]" + 不允许包含特殊符号 + "<br/>" + 不能包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000);
		return;
	}
	if (g) {
		processGroupName = g;
	} else {
		processGroupName = $.trim($("#processGroupNameText").val());
	}
	if (processGroupName == "") {
		$.simpleAlert("[" + 流程组名称 + "]" + 不允许为空, "info", 2000);
		return;
	}
	if (checkSymbols(processGroupName, "")) {
		$.simpleAlert("[" + 流程组名称 + "]" + 不允许包含特殊符号 + "<br/>" + 不能包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000);
		return;
	}
	var appId = document.getElementById("frmMain").appId.value;
	parent.openWorkFlowCardByNewBtn('', processName, processGroupName, categoryName, myAppId, processGroupId);
	parent.closeDialog();
}

//运行
function runProcess(processDefId, processGroupId, processGroupName) {
	var sessionId = $("#sid").val();
	var url = encodeURI("./w?sid=" + sessionId + "&cmd=CLIENT_BPM_WORKLIST_MAIN&processGroupId=" + processGroupId + "&boxTitle=" + processGroupName);
	parent.parent.createViewTab(processGroupId.substring(1), "<span><i class='awsui-iconfont' style='font-size:15px;color:#656565;'>&#59526;</i></span> " + processGroupName, "", url, "WorkFlowRunFrame_" + processDefId, true);
}

/**
 从树上将节点删除
 */
function removeNode(id, tree) {
	var node = tree.getNodeById(id);
	if (node) {
		//要铲除的节点为叶子节点，如果该节点下就一个节点则从根删除，否则只删除叶子节点
		if (node.isLeaf) {
			var parent = node.parentNode;
			if (parent.childNodes.length > 1) {
				parent.removeChild(node);
			} else {
				tree.getRootNode().removeChild(node);
			}
		} else {
			tree.getRootNode().removeChild(node);
		}
	}
}

//删除流程(组)
function removeProcess(selectedGroupId) {
	var sessionId = $("#sid").val();
	var content1 = 确认要删除吗 + "<br/>" + 删除后相关数据不可恢复;
	var options = {
		title: 提示,
		content: content1,
		model: false,
		secondaryConfirm: true, //是否支持二次确认
		secondaryConfirmInfo: 是确定, //二次确认时checkbox后的信息
		onConfirm: function () {
			removeProcessData(selectedGroupId);
		}
	};
	$.confirm(options);
}

function removeProcessData(selectedGroupId) {
	var url = "./jd";
	var params = {
		sid: $("#sid").val(),
		cmd: "CONSOLE_M_PROCESS_REMOVE",
		appId: frmMain.appId.value,
		groupId: selectedGroupId
	};
	$.simpleAlert(正在删除 + "...", "loading");
	Util.ajax({
		url: url,
		data: params,
		success: function (data) {
			if (data.result == "ok") {
				$.simpleAlert("close");
				$.simpleAlert(data.msg, data.result, {
					callback: function () {
						reloadProcessList();
						parent.parent.refreshNavAndList();
					}
				});
			} else {
				hideAlert(data.msg, data.result);
				return false;
			}
		},
		error: function () {
			$.simpleAlert(删除失败, "error", 2000);
		}
	});
}

function deploy(selectedGroupId,selectedGroupName,processDefId) {
	var raw = "./w?sid=@sid&cmd=CLIENT_BPM_WORKLIST_MAIN&processGroupId=" + selectedGroupId + "&boxTitle=";
	var url = './w?sid=' + document.getElementById('sid').value + '&cmd=CONSOLE_COMMON_NAVIGATION_DESIGN_DEPLOY_OPEN&url=' + encodeURIComponent(raw) + "&functionName=" + encodeURIComponent(selectedGroupName);
	var appId=frmMain.appId.value;
	var categoryName=frmMain.categoryName.value;
	deployFunction(url, true,appId,categoryName,processDefId);
}

function showModifyProcessGroupDialog(processGroupId, oldProcessGroupName) {
	selectedGroupId = processGroupId;
	$("#oldProcesGroupName").text(oldProcessGroupName);
	oldProcessGroupNames = oldProcessGroupName;
	$("#processGroupModifyDialog").dialog();
}

function modifyProcessGroup(newName,oldProcessGroupNames,selectedGroupId){
	if (newName == "") {
		$.simpleAlert("[" + 流程组名称 + "]" + 不允许为空, "info", 2000);
		return false;
	} else if (oldProcessGroupNames == newName) {
		$.simpleAlert(流程组名称不能相同, "info", 2000);
		return false;
	}
	if (checkSymbols(newName)) {
		$.simpleAlert("[" + 流程组名称 + "]" + 不允许包含特殊符号 + "<br/>" + 不能包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000);
		return false;
	}
	shwoAlert(正在变更流程组请稍候 + "...");
	var url = "./jd";
	var sessionId = $("#sid").val();
	var params = {
		sid: sessionId,
		appId: $("input[name='appId']").val(),
		cmd: "CONSOLE_M_PROCESS_GROUPNAME_SAVE",
		processGroupId: selectedGroupId,
		newName: newName
	};
	disableAll();
	Util.ajax({
		url: url,
		data: params,
		success: function (data) {
			enableAll();
			if (data.result == "ok") {
				if (data.data != undefined) {
					var procNotify = data.data.procNotify;
					if (procNotify != undefined) {
						$.notification({
							title: procNotify.title,
							description: procNotify.description,
							icon: "&#xe75e;",
							delay: 20000,
							fontSize: 45
						});
					}
				}
				var msg = "[" + oldProcessGroupNames + "]-->[" + newName + "]" + 变更成功;
				hideAlert(msg, data.result, function () {
					//刷新列表
					//reloadProcessList();
					parent.parent.refreshNavAndList(newName);
				});
			} else {
				var msg = "[" + oldProcessGroupNames + "]-->[" + newName + "]" + 变更失败;
				hideAlert(msg, data.result);
			}
		},
		error: function () {
		}
	});
}

function checkOne() {
	var checkObjs = $(".content_layout.item_list input[type='checkbox']");
	checkObjs.each(function (i) {
		$(this).on("ifChecked", function () {
			if ($(".content_layout.item_list input[type='checkbox']:checked").length == 1) {
				$("#saveAs").show();
			} else {
				$("#saveAs").hide();
			}
		});
		$(this).on("ifUnchecked", function () {
			if ($(".content_layout.item_list input[type='checkbox']:checked").length == 1) {
				$("#saveAs").show();
			} else {
				$("#saveAs").hide();
			}
		});
	});
}

function getAppList() {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "json",
		data: {
			sid: $("#sid").val(),
			cmd: 'CONSOLE_M_BM_TREE_DATA_JSON_LIST',
			requestType: "BMRoot",
			param1: "0",
			appId: $('input[name="appId"]').val()
		},
		ok: function (r) {
			var options = r.data.newArr;
			var opt = {
				width: 370,
				data: options
			};
			var appid = $('input[name="appId"]').val();
			$("#saveAsAppId").select2(opt);
			$("#saveAsAppId").val(appid).trigger("change");
			appIdChangeFun(appid);//更新应用分类列表
			$("#saveAsAppId").on("select2:select", function (e) {
				var curappid = $('#saveAsAppId').val();
				appIdChangeFun(curappid);
			});
		},
		err: function () {
		}
	});
}

//select change事件
function appIdChangeFun(appid) {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "json",
		data: {
			sid: $("#sid").val(),
			cmd: 'CONSOLE_M_BM_TREE_DATA_JSON_LIST',
			requestType: "BMApps",
			param1: appid,
			param2: appid,
			appId: appid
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
			initProGroupList(appid, catogeryName);//更新流程组名列表
			$("#saveAsGroupName").val($("#categoryName").val()).trigger("change");
			//select事件
			$("#saveAsGroupName").on("select2:select", function (e) {
				var curname = $("#saveAsGroupName").val();
				initProGroupList(appid, curname);
			});
		},
		err: function () {
		}
	});
}

//获取流程组列表
function initProGroupList(appId, categoryName) {
	awsui.ajax.request({
		url: "./jd",
		data: {
			sid: $("#sid").val(),
			cmd: 'CONSOLE_M_PROCESS_DEF_GET_PROCESS_GROUP_LIST',
			appId: appId,
			categoryName: encodeURI(categoryName)
		},
		ok: function (r) {
			if (r.result == 'ok') {
				var options = r.data.procGroupArr;
				var optgrop = {
					width: 370,
					data: options,
					tags: true,
					allowClear: true,
					placeholder: 请选择或输入一个流程组
				};
				$("#saveAsProGroupName").empty();
				$("#saveAsProGroupName").select2(optgrop);
			}
		},
		err: function (r) {
		}
	});
}

//另存为 bo
function saveAsBut(checkDatas) {
	if(checkDatas.length > 1) {
		$.simpleAlert("请勾选一条记录", "error", "no");
		return;
	}
	enableAll();
	managedBut.changeStatus(false);
	$("#saveAsProcessName").val("");
	//初始化流程组列表
	var proDefID = checkDatas[0].id;
	initProGroupList($('input[name="appId"]').val(), $('#categoryName').val());
	$("#saveAsGroupName").val($('#categoryName').val()).trigger("change");
	//另存为对话框
	var opt = {
		title: 另存 + "...",
		buttons: [{
			text: 确定,
			cls: 'blue',
			handler: function () {
				disableAll();
				saveAsOk(checkDatas);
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

function saveAsOk(checkDatas) {
	var appCatogery = $.trim($("#saveAsGroupName").val());
	if (appCatogery == '' || appCatogery == null) {
		$.simpleAlert("[" + 模型分类 + "]" + 不允许为空, "info", 2000);
		enableAll();
		return false;
	}
	var saveAsProcessName = $.trim($('#saveAsProcessName').val());
	if (saveAsProcessName == '') {
		$.simpleAlert("[" + 流程名称 + "]" + 不允许为空, "info", 2000);
		enableAll();
		return false;
	}
	var saveAsProGroupName = $.trim($("#saveAsProGroupName").val());
	var saveAsProGroupNameTit = $("#saveAsProGroupName").find('option[value="' + saveAsProGroupName + '"]').html();
	if (saveAsProGroupNameTit == '') {
		$.simpleAlert("[" + 流程组名称 + "]" + 不允许为空, "info", 2000);
		enableAll();
		return false;
	}
	if (checkSymbols(saveAsProcessName)) {
		enableAll();
		$.simpleAlert("[" + 新流程名称 + "]" + 不允许包含特殊符号 + "<br/>" + 不能包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000);
		return;
	}
	if (checkSymbols(saveAsProGroupNameTit, "")) {
		enableAll();
		$.simpleAlert("[" + 新流程组名称 + "]" + 不允许包含特殊符号 + "<br/>" + 不能包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000);
		return;
	}
	var chkObj = $('#frmMain .content_layout.item_list').find('li input[type="checkbox"]:checked');
	var defId = checkDatas[0].id;
	var groupArr = saveAsProGroupName.split('|');
	var groupName = "", groupId = "";
	if (groupArr.length > 1) {
		groupName = groupArr[1];
		groupId = groupArr[0];
	} else {
		groupName = groupArr[0];
	}
	$.simpleAlert(正在保存 + "...", "loading");
	var params = {
		sid: $("#sid").val(),
		cmd: "CONSOLE_M_PROCESS_DESIGNER_COPY_PROCESSDEF",
		appId: $.trim($("#saveAsAppId").val()),
		sourceProcessDefId: defId,
		newFlowName: encodeURI(saveAsProcessName),
		newProcessGroupId: groupId,
		newGroupName: encodeURI(groupName),
		categoryName: encodeURI(appCatogery),
		managed: $('#ifManaged').prop("checked")
	};
	awsui.ajax.request({
		url: "./jd",
		data: params,
		ok: function (r) {
			if (r.result == 'ok') {
				$.simpleAlert("close");
				$.simpleAlert(保存成功);
				$("#dialogSaveAs").dialog("close");
				reloadProcessList();
				var node = parent.bmtree.getSelectedNode();
				parent.refreshBMTree();
				parent.tryExpandListNode(node);
			}
		},
		err: function (r) {
			$.simpleAlert("close");
			enableAll();
		}
	});
}
function updatePDTitleName(newName,modelId,appId,processGroupId){
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "json",
		data: {
			sid:  $("#sid").val(),
			cmd: 'CONSOLE_UPDATE_MODEL_NAME',
			requestType:"BMPDCategory",
			modelId:modelId,
			newName:newName,
			appId:appId,
			processGroupId:processGroupId
		},
		ok: function (r) {
			if (r.result == 'ok') {
				$.simpleAlert("close");
				$.simpleAlert(保存成功, 'ok');
				pdApp.refreshCurrentList();
			}
		},
		err: function () {
			$.simpleAlert("close");
			enableAll();
		}
	});
}
function openStart(processDefId) {
	var title = 启动权限;
	var url = './w?sid=' + $("#sid").val() + '&cmd=CONSOLE_M_COMMON_SECURITYGROUP_OPEN&id=' + processDefId + "&permissionType=process";
	var height = 500;
	var width = 700;
	$("#moduleACDialog").height(height - 80);
	$("#moduleACDialog").width(width);
	$("#startupFrame").height(height - 165);
	var opt = {
		buttons: [{
			text: 关闭,
			handler: function () {
				$("#moduleACDialog").dialog("close");
			}
		}]
	};
	if (title) {
		opt.title = title;
	}
	$("#moduleACDialog").dialog(opt);
	$("#startupFrame").attr("src", url);
}
