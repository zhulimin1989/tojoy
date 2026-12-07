function goBack() {
	var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN" + "&processInstId=" + $("#processInstId").val() + "&taskInstId=" + $("#taskInstId").val() + "&openState=" + 1;
	window.location.href = url;
}

function choosePerson(user, dept,nodeType) {
	var todoChoiceType = $("#loopCardinality").val() == "1" ? "single" : "multiple";
	setTimeout(function () {
		awsui.ajax.request({
			type: "POST",
			url: "../r/jd",
			dataType: "json",
			alert: false,
			data: {
				sid: $("#sid").val(),
				cmd: 'CLIENT_UI_MOBILE_CHOOSE_TASK_PERSON',
				keyWord: user,
				dept: dept,
				type: 'task',
				haveChooseUser: '',
				nodeType: nodeType==undefined?"":nodeType,
				appId: $("#appId").length > 0 ? $("#appId").val() : "_bpm.portal",
				todoChoiceType: todoChoiceType,
				addressConfig: addressSetting.hasOwnProperty("rootDetpId") ? awsui.encode({addressSetting: addressSetting}) : ""
			},
			ok: function (r) {
				parent.$("#window-mask").height(0);
				parent.$("#mainFormPage").hide();
				parent.$("#boItemNameSearch_div").html("");
				parent.$("#boItemNameSearch_div").html(r.data.html);
				if (parent.$("#checkAll").length > 0) {
					if (parent.$("#upParentDept").attr('value') == '0') {
						parent.$("#checkAll").hide();
					} else {
						parent.$("#checkAll").show();
					}
				}
				parent.$("#boItemNameSearch_div").show();
				if (parent.$("#boItemNameSearch_div").find("#checkAll").length > 0) {
					parent.$("#boItemNameSearch_div").find("#checkAll").off('tap').on("tap", function (event) {
						var $checkbox = parent.$("#boItemNameSearch_div").find(".mui-table-view input[name=choosePersonCheck]");
						if (event.target.checked) {
							$checkbox.iCheck('uncheck');
						} else {
							$checkbox.iCheck('check');
						}
						parent.$("#boItemNameSearch_div").find("li.mui-address-li").each(function () {
							mobileDialogOpen.changeAddressData($(this)[0]);
						});
					});
				}
				//展开最近联系人
				parent.$(".mui-address-history-div").off("tap").on("tap", function () {
					if ($(this).attr("showtag") == "false") {
						parent.$(".select_history").show();
						$(this).attr("showtag", "true");
						parent.$("#address-history-forword").children('img').attr('src', '../commons/img/down16.png');
					}
					else {
						parent.$(".select_history").hide();
						$(this).attr("showtag", "false");
						parent.$("#address-history-forword").children('img').attr('src', '../commons/img/forward_16.png');
					}
				});
				var list = parent.document.getElementById('list');
				list.style.height = (parent.$("#boItemNameSearch_div").height() - 50) + 'px';
				try {
					window.indexedList = new mui.IndexedList(list);
				} catch (e) {
				}
				parent.$("#chooseUserBack").off("tap").on("tap", function () {
					chooseUserBack();
					return false;
				});
				parent.$("#choosePersondone").off("click").on("click", function (e) {
					e.stopPropagation();
					e.preventDefault();
					chooseDone(false);
					return false;
				});
				parent.$("#searchPersonIcon").off("tap").on("tap", function () {
					searchPerson();
					return false;
				});
				parent.$("#emptyAddress").off("tap").on("tap", function () {
					emptyAddress();
					return false;
				});
				//群组
				mui(parent.$("#userHeader")).on('tap', '#openteamdialog', function (e) {
					// parent.$("#openteamdialog").off('click').on('click', function (e) {
					var participantsAddress = "";
					/*$("#personsSpan").find("input[type='checkbox']").each(function () {
						participantsAddress += $(this).val() + " ";
					});
					if (participantsAddress.length > 0) {
						participantsAddress = participantsAddress.substring(0, participantsAddress.length - 1);
					}*/
					var choiceType = todoChoiceType;
					var delimiter = " ";
					var leafType = "user";
					var teamConfig = {
						"teamSetting": {
							"choiceType": choiceType,
							"selimiter": delimiter
						},
						"addressSetting": {
							"sourceFields": "UID",
							"targetFields": "participantsAddress",
							"leafType": leafType,
							"addressDatasObj": {"participantsAddress": participantsAddress},
							"delimiter": delimiter
						}
					}
					openTeamDialog("", teamConfig, "address", {});
				});
				//绑定手机的return或搜索键
				parent.$("#searchPerson").bind('keyup', function (event) {
					if (event.which === 13) {
						parent.$("#searchPerson").blur();
						searchPerson();
						return false;
					}
				});
				if (parent.$("#upParentDept")) {
					parent.$("#upParentDept").off("click").on("click", function () {
						choosePerson('', $(this).attr("companyId") ? $(this).attr("companyId") : $(this).attr("value"),$(this).attr("type"));
						return false;
					});
				}
			},
			err: function (r) {
				$.simpleAlert(r.msg, r.result);
			}
		});
	}, 200);
}

function openTeamDialog(boItemName, config, form, formConfig) {
	var addresstype = parent.$("div[addresstype]").attr("addresstype");
	config.addresstype = addresstype;
	var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_UI_TEAM_OPEN&config=" + encodeURI(JSON.stringify(config)) + "&boItemValue=" + $("#" + boItemName).val() + "&boItemName=" + boItemName + "&showval=" + $("#" + boItemName).val() + "&hidval=" + $("#" + boItemName).val() + "&isMobile=true";
	mobileTeamUi.openMobileTeamUi("addressHandle", url, config, form, formConfig);
}

var mobileTeamUi = {
	openMobileTeamUi: function (boItemName, url, config, form, formConfig) {
		fieldName = boItemName;
		var h = parent.$("#aws-form-container").height();
		var divName = boItemName + "_div";
		var iframename = boItemName + "_ifm";
		var width = $(window).width();
		var height = $(window).height();
		var html = "<header class='mui-bar mui-bar-nav' id='userHeader'>";
		html += "<a class='mui-icon mui-icon-left-nav mui-pull-left'  id='chooseUserBack'>";
		html += "<font size='4'>返回</font>";
		html += "</a>";
		html += "<a id='setTeamValue' class='mui-icon mui-pull-right' onclick=''>";
		html += "<font size='4'>" + 确定 + "</font>";
		html += "</a>";
		html += "</header>";
		html += "<iframe  id='" + iframename + "' frameborder=0 style='width:100%;height:100%;position:relative;top:44px;' src='" + url + "'></iframe>";
		parent.$("#boItemNameSearch_div").html(html);
		parent.$("#setTeamValue").off("click").on("click", function (e) {
			if (form == "address") {
				chooseDone(true);
				mobileTeamUi.close();
				e.preventDefault();
				e.stopPropagation();
			} else {
				if (config.teamSetting.choiceType == 'multiple') {
					$("#" + iframename)[0].contentWindow.getTeamValue(boItemName, config);
				} else {
					$("#" + iframename)[0].contentWindow.setRadio();
				}
			}
		});
		parent.$("#chooseUserBack").off("click").on("click", function () {
			if (form == "address") {
				choosePerson('', '');
			} else {
				mobileTeamUi.close();
			}
		});
		mobileTeamUi.openMobileDialog();
		return;
	},
	openMobileDialog: function () {
		mobileTeamUi.scrollTop = $("body").scrollTop();
		parent.$("#frmMain").hide();
		parent.$("#boItemNameSearch_div").show();
	},
	close: function (isSelf) {
		parent.$("#boItemNameSearch_div").hide();
		parent.$("#boItemNameSearch_div").html("");
		parent.$("#frmMain").show();
		$("body").scrollTop(mobileTeamUi.scrollTop);
	}
};

function regVal(srcString) {
	// 转义之后的结果
	var escapseResult = srcString;
	// javascript正则表达式中的特殊字符
	var jsSpecialChars = ["\\", "^", "$", "*", "?", ".", "+", "(", ")", "[",
		"]", "|", "{", "}"];
	// jquery中的特殊字符,不是正则表达式中的特殊字符
	var jquerySpecialChars = ["~", "`", "@", "#", "%", "&", "=", "'", "\"",
		":", ";", "<", ">", ",", "/"];
	for (var i = 0; i < jsSpecialChars.length; i++) {
		escapseResult = escapseResult.replace(new RegExp("\\"
			+ jsSpecialChars[i], "g"), "\\"
			+ jsSpecialChars[i]);
	}
	for (var i = 0; i < jquerySpecialChars.length; i++) {
		escapseResult = escapseResult.replace(new RegExp(jquerySpecialChars[i],
			"g"), "\\" + jquerySpecialChars[i]);
	}
	return escapseResult;
}

function chooseDone(isTeam) {
	var participantsAddress = $("#participantsAddress").val();
	var chooseArr = participantsAddress.split(" ");
	var addPerson = $("#addPerson").parent();
	$("#addPerson").parent().remove();
	var checkedData = parent.$('input[name="choosePersonCheck"]:checked');
	var len = 4;
	if (isTeam) {
		var frameCont = parent.$("#addressHandle_ifm").contents();
		checkedData = frameCont.find('input[name=choosePersonCheck]:checked');
		len = 5;
	} else if (addressSetting.hasOwnProperty("range")) {
		isTeam = true;
		len = 5;
	}
	checkedData.each(function () {
		var arr = $(this).val().split(",");
		if (isTeam) {
			arr = $(this).val().split("$");
		}
		var ishave = false;
		for (var i = 0; i < chooseArr.length; i++) {
			if (arr[0] == chooseArr[i]) {
				ishave = true;
				break;
			}
		}
		var isSingle = $("#loopCardinality").val() == "1";
		if (arr.length >= len && !ishave) {
			var val = regVal(arr[0]);
			var id = 'send_user_' + val;
			if (isSingle) {//如果为单选 则删除多余选项
				$("#personsSpan .mui-user-out-div").remove();
			}
			if ($("#" + id).length == 0) {
				var userHtml = "<div align='right' class='mui-user-out-div'>";
				userHtml = userHtml + "<div class='mui-img-out-div'>";
				userHtml = userHtml + "<img class='mui-user-img' src='" + arr[2] + "' onclick=\"clickImgForCheckbox('" + id + "')\">";
				userHtml = userHtml + "<span class='mui-user-op_img mobile-default-selected'></span><input type='" + (isSingle ? "radio" : "checkbox") + "' class='mui-send-input' id='" + id + "' name='" + id + "' value='" + arr[0] + "' checked/>";
				userHtml = userHtml + "</img></div>";
				var text = arr[1];
				if (window.isYijingWechat) {
					text = "<ww-open-data type=\"userName\" style=\"display:inline-block;\" openid=\"" + text + "\"></ww-open-data>"
				}
				userHtml = userHtml + "<div align='center' class='mui-user-text-div'>" + text + "</div>";
				userHtml = userHtml + "</div>";
				$("#personsSpan").append(userHtml);
				if (window.isYijingWechat) {
					var querySelector = document.querySelectorAll('ww-open-data');
					try {
						if (self.frameElement && self.frameElement.tagName == "IFRAME") {
							top.window.WWOpenData.bindAll(querySelector);
						} else {
							window.WWOpenData.bindAll(querySelector);
						}
					} catch (e) {
						console.log("WWOpenData.bind不存在");
					}
				}
			} else {
				$("#" + id).prop("checked", true);
			}
		}
	});
	$("#personsSpan").append(addPerson);
	parent.$("#mainFormPage").show();
	parent.$("#boItemNameSearch_div").html('');
	parent.$("#boItemNameSearch_div").hide();
	parent.$("#window-mask").height($(parent.window).height() - $("#mobile-div").height());
	parent.$("#dialog_toolbar_extend_btn_action_page_frame_mobile").height($("#mobile-div").height());
}

function emptyAddress() {
	$("#personsSpan").find(".mui-user-out-div").remove();
	$("#participant").val("");
	parent.$("#boItemNameSearch_div").hide();
	parent.$("#boItemNameSearch_div").html('');
	parent.$("#MD_Div").show();
}

function chooseUserBack() {
	parent.$("#mainFormPage").show();
	parent.$("#boItemNameSearch_div").hide();
	parent.$("#boItemNameSearch_div").html('');
	parent.$("#window-mask").height($(parent.window).height() - 200);
}

function searchPerson() {
	var searchPerson = parent.$("#searchPerson").val();
//	if(searchPerson == ''){
//		alert('请输入查询条件', 'info');
//		return false;
//	}
	setTimeout(function () {
		choosePerson(searchPerson, '');
	}, 300);
}

function cancelExecute() {
	parent.$("#form_nav").show();
	parent.$("#dialog_toolbar_extend_btn_action_page_frame_mobile").attr("src", "");
	parent.$("#send_nav").hide();
	//$(parent.window.frames["pageFrame"].document).find(".mui-backdrop").remove();
	parent.$.mask("close");
	try {
		//特事特办的mask
		parent.$(".MD_Context iframe").get(0).contentWindow.$.mask("close");
	} catch (e) {
	}
	parent.$("#dialog_toolbar_extend_btn_action_page_frame_mobile").height(0);
}

//	function changeChooseState(obj,userId){
//		var participantsAddress = $("#participantsAddress").val();
//		var chooseArr = participantsAddress.split(" ");
//		var userIds = '';
//		if(parent.$(obj).find("span").hasClass("mui-icon-chosen")){
//			parent.$(obj).find("span").removeClass("mui-icon-chosen");
//			for(var i=0;i<chooseArr.length;i++){
//				if(userId != chooseArr[i]){
//					userIds = userIds+" "+chooseArr[i];
//				}
//			}
//		}else{
//			parent.$(obj).find("span").addClass("mui-icon-chosen");
//			var isHave = false;
//			for(var i=0;i<chooseArr.length;i++){
//				if(userId == chooseArr[i]){
//					isHave = true;
//					break;
//				}
//			}
//			if(!isHave){
//				userIds = $("#participantsAddress").val()+" "+userId;
//			}
//		}
//		$("#participantsAddress").val($.trim(userIds));
//	}
function clickImgForCheckbox(id) {
	id = escapeJquery(id);
	if ($("#" + id).attr("disabled") != undefined) {
		return;
	}
	if ($("#loopCardinality").val() == "1") {
		//取消所有选择
		$("input[name='uid-user']").prop("checked", false);
		$(".mui-user-op_img").removeClass('mobile-default-selected');
		//指定id的选择
		$("#" + id).prop("checked", true);
		$($("#" + id)[0].previousSibling).addClass('mobile-default-selected');
	} else {
		if ($("#" + id).prop("checked")) {
			$("#" + id).prop("checked", false);
			$($("#" + id)[0].previousSibling).removeClass('mobile-default-selected');
		} else {
			$("#" + id).prop("checked", true);
			if ($("#" + id).siblings("span").length == 0) {
				$("<span class='mui-user-op_img mobile-default-selected'></span>").insertAfter($($("#" + id)[0].previousSibling));
			} else {
				$($("#" + id)[0].previousSibling).addClass('mobile-default-selected');
			}
		}
	}
}

//id选择器转义
function escapeJquery(srcString) {
	// 转义之后的结果
	var escapseResult = srcString;
	// javascript正则表达式中的特殊字符
	var jsSpecialChars = ["\\", "^", "$", "*", "?", ".", "+", "(", ")", "[",
		"]", "|", "{", "}"];
	// jquery中的特殊字符,不是正则表达式中的特殊字符
	var jquerySpecialChars = ["@"];
	for (var i = 0; i < jsSpecialChars.length; i++) {
		escapseResult = escapseResult.replace(new RegExp("\\"
			+ jsSpecialChars[i], "g"), "\\"
			+ jsSpecialChars[i]);
	}
	for (var i = 0; i < jquerySpecialChars.length; i++) {
		escapseResult = escapseResult.replace(new RegExp(jquerySpecialChars[i],
			"g"), "\\" + jquerySpecialChars[i]);
	}
	return escapseResult;
}


