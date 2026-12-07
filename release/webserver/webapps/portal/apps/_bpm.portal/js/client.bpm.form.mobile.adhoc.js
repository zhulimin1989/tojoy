$(function () {
	$("#addPerson").off("tap").on("tap", function () {
		choosePerson('', '');
	});
	if(isMobile){
		$(window).on("resize.keyBoard", function () {
			if ($("#msg").is(":focus")) {
				$(window).scrollTop($("form").height() - 30);
			}
		});
		$('#sliderSegmentedControl ').find('.mui-adhoc-div').off("tap").on("tap", function () {
			if (!$(this).hasClass("adhoc-active")) {
				$("#personsSpan .mui-user-out-div").remove();
			}
		});
	}
});

function choosePerson(user, dept,nodeType) {
	var todoChoiceType = "multiple";
	if(typeof($("#loopCardinality")) != "undefined" && $("#loopCardinality").val() == "1"){
		todoChoiceType = "single";
	}
	var type = '';
	if ($('#sliderSegmentedControl ').find('.mui-active')[0]) {
		type = $('#sliderSegmentedControl ').find('.mui-active')[0].attributes.value.value;
	}
	if (type != '0' && type != '1') {
		type = '';
	}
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
				taskType: type,
				todoChoiceType: todoChoiceType,
				addressConfig: window.addressConfig ? JSON.stringify(window.addressConfig.filter) : "",
				appId: $('#appId').val(),
				nodeType: nodeType==undefined?"":nodeType
			},
			ok: function (r) {
				parent.$("#MD_Div").hide();
				parent.$("#boItemNameSearch_div").html(r.data.html);
				if (parent.$("#checkAll").length > 0) {
					if (parent.$("#upParentDept").attr('value') == '-1') {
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
				var list = parent.document.getElementById('list');
				list.style.height = (parent.$("#boItemNameSearch_div").height() - 50) + 'px';
				if ($(".mui-control-item.mui-active").length > 0) {
					var value = $(".mui-control-item.mui-active").attr("value");//沟通类型
					if (value == '0') {
						parent.$(".mui_address-dept-span").remove();
						parent.$("#deptList").remove();
					}
					if (parent.$("#upParentDept").length > 0) {//是否有上级部门或单位
						var parentId = parent.$("#upParentDept").attr("value");//上级部门或单位的id
						var parentDeptId = $("#pParentDeptId").val();//当前用户的上级部门的上级部门
						if (value == '1') {
							if (parentId == '0') {//parentId==0说明是单位
								parentId = parent.$("#upParentDept").attr("companyId");
							}
							if (parentId == parentDeptId) {
								parent.$("#upParentDept").remove();
							}
						}
					}
				}
				try {
					window.indexedList = new mui.IndexedList(list);
				} catch (e) {
				}
				if (parent.$("#listDiv input[name=choosePersonCheck]").attr("type") == 'radio') {
					parent.$("#listDiv .mui-address-li").removeAttr("onclick");
					parent.$("#listDiv .mui-address-li").off("tap").on("tap", function () {
						chooseDoneSingle($($(this).find("input[name=choosePersonCheck]")));
						return false;
					});
				}
				parent.$("#chooseUserBack").off("tap").on("tap", function () {
					chooseUserBack();
					return false;
				});
				parent.$("#choosePersondone").off("tap").on("tap", function () {
					chooseDone();
					return false;
				});
				parent.$("#searchPersonIcon").off("tap").on("tap", function () {
					searchPerson(r.data.currentDeptId);
					return false;
				});
				parent.$("#emptyAddress").off("tap").on("tap", function () {
					emptyAddress();
					return false;
				});
				//绑定手机的return或搜索键
				parent.$("#searchPerson").bind('keypress', function (event) {
					if (event.which === 13) {
						parent.$("#searchPerson").blur();
						searchPerson(r.data.currentDeptId);
					}
				});
				if (parent.$("#upParentDept")) {
					parent.$("#upParentDept").off("click").on("click", function () {
						choosePerson('', $(this).attr("companyId") ? $(this).attr("companyId") : $(this).attr("value"),$(this).attr("type"));
						return false;
					});
				}
				parent.$(".mui-address-dept-row .mui-deparment-list-ellipsis").removeAttr("onClick");
				parent.$(".mui-address-dept-row .mui-deparment-list-ellipsis").off("tap").on("tap", function () {
					var id = $(this).parent().attr("value");
					choosePerson('', id);
				});
			},
			err: function (r) {
				$.simpleAlert(r.msg, r.result);
			}
		});
	}, 200);
}

function chooseDoneSingle(obj) {
	var addPerson = $("#addPerson").parent();
	$("#addPerson").parent().remove();
	var arr = obj.val().split("$");
	if (arr.length >= 4) {
		var id = 'send_user_' + arr[0];
		if ($("#" + $.escapeSelector(id)).length == 0) {
			var userHtml = "<div align='right' class='mui-user-out-div'>";
			userHtml = userHtml + "<div class='mui-img-out-div'>";
			userHtml = userHtml + "<img class='mui-user-img' src='" + arr[2] + "' onclick=\"clickImgForCheckbox('" + id + "')\">";
			userHtml = userHtml + "<input type='checkbox' class='mui-send-input' id='" + id + "' name='" + id + "' value='" + arr[0] + "' checked/>";
			userHtml = userHtml + "</img></div>";
			var text = arr[1];
			if (window.isYijingWechat) {
				text = "<ww-open-data type=\"userName\" style=\"display:inline-block;\" openid=\"" + text + "\"></ww-open-data>"
			}
			userHtml = userHtml + "<div align='center' class='mui-user-text-div'>" + text + "</div>";
			userHtml = userHtml + "</div>";
			$("#personsSpan .mui-user-out-div").remove();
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
	$("#personsSpan").append(addPerson);
	$("#addPerson").off("tap").on("tap", function () {
		choosePerson('', '');
	});
	parent.$("#boItemNameSearch_div").hide();
	parent.$("#boItemNameSearch_div").html('');
	parent.$("#MD_Div").show();
}
function chooseDone() {
	var addPerson = $("#addPerson").parent();
	$("#addPerson").parent().remove();
	parent.$('input[name="choosePersonCheck"]:checked').each(function () {
		var arr = $(this).val().split("$");
		if (arr.length >= 4) {
			var id = 'send_user_' + arr[0];
			if ($("#" + $.escapeSelector(id)).length == 0) {
				var userHtml = "<div align='right' class='mui-user-out-div'>";
				userHtml = userHtml + "<div class='mui-img-out-div'>";
				userHtml = userHtml + "<img class='mui-user-img' src='" + arr[2] + "' onclick=\"clickImgForCheckbox('" + id + "')\">";
				userHtml = userHtml + "<input type='checkbox' class='mui-send-input' id='" + id + "' name='" + id + "' value='" + arr[0] + "' checked/>";
				userHtml = userHtml + "</img></div>";
				userHtml = userHtml + "<div align='center' class='mui-user-text-div'>" + arr[1] + "</div>";
				userHtml = userHtml + "</div>";
				$("#personsSpan").append(userHtml);
			} else {
				$("#" + id).prop("checked", true);
			}
		}
	});
	$("#personsSpan").append(addPerson);
	$("#addPerson").off("tap").on("tap", function () {
		choosePerson('', '');
	});
	parent.$("#boItemNameSearch_div").hide();
	parent.$("#boItemNameSearch_div").html('');
	parent.$("#MD_Div").show();
	if (isCounterSignPage) {
		var selectUser = selectChecked(frmMain);
		var selectUserArr = selectUser.split(" ");
		for (var i = 0; i < selectUserArr.length; i++) {
			var eachUid = selectUserArr[i];
			var flag = chargeExist(eachUid);
			if (flag && isMobile) {
				var sendUserStr = "send_user_" + eachUid;
				clickImgForCheckbox(sendUserStr);
			}
		}
	}
}

function emptyAddress() {
	$("#personsSpan").find(".mui-user-out-div").remove();
	$("#participant").val("");
	parent.$("#boItemNameSearch_div").hide();
	parent.$("#boItemNameSearch_div").html('');
	parent.$("#MD_Div").show();
}

//选择勾选的地址
function selectChecked(form) {
	var x = "";
	var chooseUsers = $("#personsSpan").find("input[type='checkbox']");
	for (var i = 0; i < chooseUsers.length; i++) {
		if ((true == chooseUsers[i].checked)) {
			x = (x + " " + chooseUsers[i].value);
		}
	}
	return x;
}

function chooseUserBack() {
	parent.$("#boItemNameSearch_div").hide();
	parent.$("#boItemNameSearch_div").html('');
	parent.$("#MD_Div").show();
}

function searchPerson(currentDeptId) {
	var searchPerson = parent.$("#searchPerson").val();
	setTimeout(function () {
		choosePerson(searchPerson, currentDeptId ? currentDeptId : '');
	}, 300);
}

function clickImgForCheckbox(id) {
	id = $.escapeSelector(id);
	if ($("#" + id).attr("disabled") != undefined) {
		return;
	}
	$("#" + id).parent().parent().remove();
}