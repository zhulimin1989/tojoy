/*!
 * =====================================================
 * AWS地址簿运行时库文件
 * v1.0 (http://www.actionsoft.com.cn)
 * 发布后文件名：aws.address.js
 * =====================================================
 */
(function($) {
	$.fn.address = function(options) {
		var defaults = {
			callback : null,
			beforeCancel : null,
			filter : {
				addressType : "user", //地址簿类型
				isAdvMode : true, //是否启用高级模式
				isAddTeam :false,//是否 展示群组添加
				addressSetting : {
					title:地址簿,
					rootDetpId : "",
					isDisplayMap : false,
					isDisplayOtherMap : false,
					layerFrom : "",
					layerTo : "",
					range : "department|role|team", //department:仅显示部门； role:仅显示角色；team:仅显示团队
					delimiter : " ",
					choiceType : "single", //single:单选; multiple:多选
					leafType : "user", //叶子节点类型,user:用户; dept:部门
					filterClass : "", //过滤事件
					itemDisplayType : "all"//item显示规则: all显示回填信息， name显示用户名或者部门名，仅在多选情况下有效
				},
				sourceField : "", //字典的数据源字段，通常是orguser表中的字段 ,多个用逗号隔开;回填值选择：
				/*
				 COMPANYNAME,单位名称
				 COMPANYID,单位ID,
				 COMPANYNO,单位编码
				 DEPTNAME,部门名称
				 DEPTID,部门ID
				 DEPTNO,部门编码
				 USERID,用户ID
				 UID,用户帐号
				 USERNAME,用户姓名
				 USERNAMEALIAS,用户全名
				 USERNO,员工代码
				 ROLEID,角色ID
				 POSITIONNAME,职位名称
				 POSITIONNO,职位编码
				 POSITIONLAYER,职位等级
				 EMAIL,邮箱
				 OFFICETEL,电话
				 MOBILE,手机
				 OFFICEFAX,传真
				 EXT1,扩展标记1
				 EXT2,扩展标记2
				 EXT3,扩展标记3
				 EXT4,扩展标记4
				 EXT5,扩展标记5
				 */
				targetField : "", //回填字段 targetField应与sourceField个数相匹配
				deptSourceField : "", //部门数据源字段
				/*
				 COMPANYNAME,单位名称
				 COMPANYID,单位ID,
				 COMPANYNO,单位编码
				 DEPTNAME,部门名称
				 DEPTID,部门ID
				 DEPTNO,部门编码
				 DEPTZONE,区域划分
				 EXT1,扩展标记A
				 EXT2,扩展标记B
				 */
				deptTargetField : "" //部门回填字段
			},
			valueType : 0, //0:ALIASNAME; 1:UID; 2:USERNAME
			separator : " ", //逗号 空格……分隔符
			inDialog : false, //是否在dialog内部
			dialogId : "", // 如果地址簿渲染组件在iframe，那么应当配置dialogId，用来定位回填多个的target
			target : null, //回填对象
			isGrid : false, //在grid中打开
			gridId : "", //初始化grid的jquery对象
			gridRowIndx : 0,//grid行索引
			isClearData : true,//默认提供清空按钮
			clearCallback: null
		};

		var opt = defaults;
		if (options) {
			opt = $.extend(true, defaults, options);
		}
		opt.separator = opt.filter.addressSetting.delimiter;

		var temp = $(this);
		var target = opt.target == null ? $(this) : opt.target;
        //控制 添加群组 按钮的展示
		if(!opt.isAddTeam){
			if($('#addTeamDlg')){
				$('#addTeamDlg').hide();
			}
			
		}
		//以下两种都是高级模式的判断
		if (opt.filter.addressType == "dept") {//部门
			opt.address = getTargetValue($(this).attr("name"), opt);
			opt.value = temp.val();
		} else if (opt.filter.addressType == "user" && opt.filter.isAdvMode) {//高级
			opt.value = temp.val();
		}

		var clearField;
		//清除表单项列表
		if (opt.filter.targetField) {
			clearField = opt.filter.targetField.replace(/,/g, "|");
		} else if (opt.filter.deptTargetField) {
			clearField = opt.filter.deptTargetField.replace(/,/g, "|");
		}
		opt.isClearData = temp.hasClass("disable") ? false : opt.isClearData;
		opt.boItemName = temp.attr("id");
		var sid = "";
		if ($("#sid").length > 0) {
			sid = $("#sid").val();
		} else if ($("input[name=sid]").length > 0){
			sid = $("input[name=sid]").val()
		}
		var appId = "_bpm.portal";
		if ($("#appId").length > 0) {
			appId = $("#appId").val();
		}
		if (sid == "" || sid == undefined) {
			//alert("字段["+temp.attr("name")+"]渲染地址簿组件时，在当前页面未发现sid信息");
			return;
		}
		//高级地址簿自定义dialog标题  
		var dlgTitle = 地址簿;
		dlgTitle =opt.filter.addressSetting.title;
		
		temp.buttonedit({
			isClearData : opt.isClearData, //允许清空数据
			callback: opt.clearCallback, //清空的回调函数
			gridRowIndx : opt.gridRowIndx,
			iconCls : "icon-address",
			clearField : clearField,
			onClick : function() {
				if (temp.hasClass("disable")) {
					return;
				}
				if (options == undefined || options.filter == undefined) {//普通地址簿在点击操作再处理
					var common = {};
					common.valueType = opt.valueType;
					common.separator = opt.separator;
					opt = $.extend(common, options);
				}
				if(typeof AWSForm != "undefined"){ //增加formData
					opt.formData = awsui.encode(AWSForm.getFormData($('#frmMain'), $("#boItemList").val()));
				} else {
					opt.formData = "{}";
				}
				//多个字段的值回填
				if (opt.filter) {
					var value;
					if(opt.filter.targetField){
						var targetFields = opt.filter.targetField.split(",");
						value= $("#" + targetFields[0]).val();
					} else if(opt.filter.deptTargetField) {
						var deptTargetFields = opt.filter.deptTargetField.split(",");
						value= $("#" + deptTargetFields[0]).val();
					}
					if(opt.isGrid){
						value = $(temp).val();
					}
					if (value && value.length > 0) {
//						var values = value.split(opt.separator); // 分割放到地址簿内部执行，因为需要先转义
						opt.value = value;
					} else {
						opt.value = "";
					}
				} else {
					opt.value = temp.val();
				}
				var dialogWidth = 600;
				var dialogHeight = 450;
				if (opt.inDialog == false) {
					dialogWidth = $(window).width() - 50;
					dialogHeight = $(window).height() - 50;
				}
				if (dialogWidth > 615) {
					dialogWidth = 615;
				}
				if (dialogHeight > 450) {
					dialogHeight = 450;
				}
				var isMobile = false;
				try {
					isMobile = $("#isMobile").val();
				} catch(e) {
				}
				//处理级联的rootDetpId
				var restoreOpt = {}; 
				$.extend(true,restoreOpt,opt);//防止引用
				try{
					//防止opt.filter.addressSetting.rootDetpId为空
					var rootId = opt.filter.addressSetting.rootDetpId
					if(/^\$.*/g.test(rootId)){
						var rootIdBy = "";
						rootIdBy = $("#"+rootId.replace("$","")).val();
						opt.filter.addressSetting.rootDetpId = rootIdBy;
					}
				}catch(e){}
				var boItemName = temp.attr("id");
				if (isMobile == "true" || isMobile == true) {
					try {
						openMobileDialog("address", boItemName, opt.filter);
					} catch(e) {
					}
				} else {
					var dlgId = "address_dialog";
					var dialog = FrmDialog;
					if (opt.inDialog) {
						dialog = parent.FrmDialog;
						$.mask();
						disableAllAddress(true);
					}
					var btns = [];
					if (temp.is(":hidden") && opt.isClearData) {
						btns.push({
							text : 清空,
							handler : function() {
								temp.val("");
								temp.blur();
								dlg.close("address_dialog");
							}
						});
					}
					btns.push({
						text : 确定,
						id : 'address_dialog_button_confirm',
						cls : "blue",
						handler : function() {
							var value = "";
							var data = {};
							if (dlg.win().targetField == "" && dlg.win().addressType == "user") {
								target.focus();
								value = dlg.win().getSelectList(opt.separator);
								data[boItemName] = value;
								target.val(value);
								target.blur();
								(opt.inDialog ? parent.FrmDialog : FrmDialog).close("address_dialog");
							} else {
								data = getValue(dlg, opt.inDialog, opt);
								if(data) {
									value = data[boItemName];
								}
							}
							if (opt.callback != null) {
								opt.callback();
							}

							//如果扩展代码包含onchange事件,在回填之后执行该事件  by wangb
							var inp = $(target).get(0);
							if (inp.onchange) {
								if (inp.fireEvent) {
									inp.fireEvent("onchange");
								} else {
									var evt = document.createEvent('HTMLEvents');
									evt.initEvent('change', true, true);
									inp.dispatchEvent(evt);
								}
							}
							
							// 如果表单配置了选择事件，则执行该事件
							var selectEvent = window.onAddressSelectedEvent;
							if (value && selectEvent) {
								window.onAddressSelectedEvent(boItemName, value, data);
							}
						}
					});
					btns.push({
						text : 取消,
						handler : function() {
							$.mask("close");
							enableAllAddress(true);
							if (opt.beforeCancel != null) {
								opt.beforeCancel();
							}
							dlg.close("address_dialog");
						}
					});
					temp.data("callback", opt.callback); // 存回调
					var dlg = dialog.open({
						id : dlgId,
						title : dlgTitle,
						width : dialogWidth,
						height : dialogHeight,
						url : "../../../../r/w",
						data : {
							sid : sid,
							cmd : 'CLIENT_UI_ADDRESSBOOK',
							appId: appId,
							address : awsui.encode(opt)
						},
						buttons : btns,
						onClose : function() {
							$.mask("close");
							enableAllAddress(true);
							if (opt.inDialog) {
								$($(window.parent.document).find(".dlg-close")[0]).show();
							}
						}
					});
					//默认地址本的确定按钮不可用，有选中值时才可用
					if (opt.inDialog) {
						$($(window.parent.document).find(".dlg-close")[0]).hide();
						parent.$("#" + dlg.name().substring(0, dlg.name().indexOf("-frm" + dlgId)) + dlgId + " .blue").attr("disabled", "true");
						parent.$("#" + dlg.name().substring(0, dlg.name().indexOf("-frm" + dlgId)) + dlgId + " .blue").addClass("disable");
					} else {
						$("#" + dlg.name().substring(0, dlg.name().indexOf("-frm" + dlgId)) + dlgId + " .blue").attr("disabled", "true");
						$("#" + dlg.name().substring(0, dlg.name().indexOf("-frm" + dlgId)) + dlgId + " .blue").addClass("disable");
					}
				}
				opt = restoreOpt;//防止引用，还原opt
			}
		});
	};
	
	 $.fn.acAddress = function(options) { 
	        var defaultOpt = {
	            title: "",
	            width: 700,
	            resourceType: "platform.companyAdmin",
	            defAssignmentTypes: 'department',
	            isClearData:false,
	            clearField:'',
	            okHandler: null,
	        }
	        var opt = defaultOpt;
	        if (options) {
	            opt = $.extend(true, defaultOpt, options);
	        }
	        var sid = "";
	        if ($("#sid").length > 0) {
	            sid = $("#sid").val();
	        } else if ($("input[name=sid]").length > 0) {
	            sid = $("input[name=sid]").val()
	        }
	        var temp = $(this);
	        temp.buttonedit({
	            iconCls: "icon-address",
	            isClearData: opt.isClearData,
	            clearField:opt.clearField,
	            onClick: function(){
	            	 //打开界面操作
	                var dlg = FrmDialog.open({
	                    title: opt.title,
	                    width: 700,
	                    fixed: false,
	                    model: false,
	                    height: 380,
	                    id: 'AC_FRAMEDLG',
	                    url: "../../../../r/w",
	                    data: {
	                        sid: sid,
	                        cmd: "CLIENT_UI_AC_ADDRESSBOOK_PAGE",
	                        resourceId: "",
	                        resourceType: opt.resourceType, //"platform.companyAdmin",
	                        defAssignmentTypes: opt.defAssignmentTypes, //默认展示的组织结构,为空时，仅展示部门，例 "department"
	                    },
	                    buttons: [{
	                        text: "确定",
	                        cls: "blue",
	                        handler: opt.okHandler
	                    }, {
	                        text: "关闭",
	                        handler: function() {
	                            dlg.close();
	                        }
	                    }]
	                });
	            }
	        });
	    }
})(jQuery);

function enableAllAddress(isParent) {
	if (isParent && document.parent) {
		parent.$("button, .button, input[type='button']").removeAttr("disabled");
		parent.$("button, .button, input[type='button']").removeClass("disable");
	} else {
		$("button, .button, input[type='button']").removeAttr("disabled");
		$("button, .button, input[type='button']").removeClass("disable");
	}
}

function disableAllAddress(isParent) {
	if (isParent && document.parent) {
		parent.$("button, .button, input[type='button']").attr("disabled", "true");
		parent.$("button, .button, input[type='button']").addClass("disable");
	} else {
		$("button, .button, input[type='button']").attr("disabled", "true");
		$("button, .button, input[type='button']").addClass("disable");
	}
}

function getValue(dlg, isIndialog, opt, w) {
	var win;
	if (dlg) {
		win = dlg.win();
	} else {
		win = w;
	}
	var isMobile = false;
	try {
		isMobile = parent.$("#isMobile").val();
	} catch(e) {
	}

	var data;
	if (win.addressType == 'user') {
		if(win.isSingle) {
			data = win.getAdvancedSelectValue();
		} else {
			data = win.getAdvancedMultipartValue();
		}
	} else if (win.addressType == 'dept') {
		if(win.isSingle) {
			data = win.getDeparmentValue();
		} else {
			data = win.getAdvancedMultipartValue();
		}
	}
	data = awsui.decode(data);
	if (opt.isGrid) {
		$("#" + opt.gridId).awsGrid("quitEditMode");
	}
	for (var id in data) {
		if (opt.isGrid) {
			var record = $("#" + opt.gridId).awsGrid("getRowData", opt.gridRowIndx);
			record[id] = data[id];
			$("#" + opt.gridId).awsGrid("setEditData", record);
			$("#" + opt.gridId).awsGrid("refreshCell", {
				rowIndx : opt.gridRowIndx,
				dataIndx : id
			});
			;
		} else {
			try {
				var target = $("#" + id);
				var values = data[id].split(opt.separator);
				if(target.length == 1){
					target.focus();
					target.val(data[id]);
					if(target.hasClass("awsui-select")){ // select
						target.customSelect(values[0]);
						target.val(values[0]);
					} else if(target.hasClass("awsui-combobox")){
						target.setComboboxVal(data[id]);
					}
					target.attr("separator", opt.separator);
					if(target.is(":hidden") &&　target.parent().find("label")){
						target.parent().find("label").html(data[id]);
					}
					target.blur();
				} else { // 单选组、复选组
					var type = $("input[name='"+id +"']:first").attr("type").toLowerCase();;
					switch (type) {
						case 'radio':
							var radio = $("input[name='"+id + "'][value='"+values[0]+"']");
							if(radio.is(":visible")){
								radio.check("option","checked", true);
							} else {
								var src = $("input[name='"+id +"']:first").prev().attr("src");
								var uncheck = src.replace("icheck_radio_check","icheck_radio_uncheck");
								var check = src.replace("icheck_radio_uncheck","icheck_radio_check");
								$("input[name='"+id + "']").prev().attr("src",uncheck);
								$("input[name='"+id + "']").prop("checked",false);
								radio.prop("checked",true);
								radio.prev().attr("src",check);
							}
							break;
						case 'checkbox':
							if($("input[name='"+id + "'][value='"+values[0]+"']").is(":visible")){
								$("input[name='"+id + "']").check("option","checked", false);
								$.each(values,function(i,val){
									$("input[name='"+id + "'][value='"+val+"']").check("option","checked", true);
								});
							} else {
								var src = $("input[name='"+id +"']:first").prev().attr("src");
								var uncheck = src.replace("icheck_checkbox_check","icheck_checkbox_uncheck");
								var check = src.replace("icheck_checkbox_uncheck","icheck_checkbox_check");
								$("input[name='"+id + "']").prev().attr("src",uncheck);
								$("input[name='"+id + "']").prop("checked",false);
								$.each(values,function(i,val){
									var checkbox = $("input[name='"+id + "'][value='"+val+"']");
									checkbox.prop("checked",true);
									checkbox.prev().attr("src",check);
								});
							}
							break;
						default:
					}
				}
			} catch(e) {
			}
		}
	}
	if (isMobile == true || isMobile == "true") {
	} else {
		( isIndialog ? parent.FrmDialog : FrmDialog).get("address_dialog").close();
	}
	return data;
}

/**
 * 回显字段的值到打开界面上
 */
function getTargetValue(adressName, opt) {
	var targetField = $("#targetField_" + adressName).val();
	var delimiter = $("#targetField_" + adressName).attr("delimiter");
	if (targetField == undefined || targetField == "") {//非bo数据库调用
		targetField = "";
		if (opt.filter.addressType == 'user') {
			delimiter = opt.filter.addressSetting.delimiter;
			targetField = opt.filter.targetField;
		} else if (opt.filter.addressType == 'dept') {
			targetField = opt.filter.deptTargetField;
		}
	}
	var fieldValue = new Array();
	if (targetField != "") {
		var fields = targetField.split(",");
		for (var i = 0; i < fields.length; i++) {
			try {
				if (opt.isGrid) {
					var record = $("#" + opt.gridId).awsGrid("getRowData", opt.gridRowIndx);
					if (record[fields[i]] == undefined) {
						fieldValue.push("");
					} else {
						fieldValue.push(record[fields[i]]);
					}
				} else {
					fieldValue.push(document.getElementById(fields[i]).value);
				}
			} catch (e) {
			}
		}
	}
	if (delimiter == undefined) {
		return fieldValue;
	}
	var fieldValue0 = getmailListOptions(fieldValue[0]);
	var le = fieldValue0 ? fieldValue0.split(delimiter).length : 0;
	var targetValue = new Array(le);
	for (var j = 0; j < le; j++) {
		targetValue[j] = "";
		for (var i = 0; i < fieldValue.length; i++) {
			var fieldValueTemp = getmailListOptions(fieldValue[i]);
			var k = fieldValueTemp.split(delimiter);
			var kk = k[j] == "" ? null : k[j];
			targetValue[j] += kk == null ? "" : (kk.replace(/&nbsp;/g, " ") + delimiter);
		}
		if (targetValue[j].endWith(delimiter)) {
			targetValue[j] = targetValue[j].substring(0, targetValue[j].length - 1);
		}
	}
	return targetValue;
}

function getmailListOptions(str) {
	if (str) {
		var options = str.match(/<[^>]+>/g);
		for (var i = 0; options != null && i < options.length; i++) {
			var s1 = options[i].replace(/\s/g, "&nbsp;");
			str = str.replace(options[i], s1);
		}
	}
	return str;
}

/**
 *回填字段
 */
function fillBackTargetValue() {
	var targetField = $("#targetField_" + adressName).val();
	var delimiter = $("#targetField_" + adressName).attr("delimiter");
}

/**
 *手机地址簿
 */
function openMobileDialog(type, boItemName, config) {
	var isMobile = $("#isMobile").val();
	if (isMobile || isMobile == 'true') {
		mobileDialogOpen.scrollTop = $("body").scrollTop();
		$('#aws-form-container').hide();
		var win = $("#isMainForm").val() == "true" ? window : parent;
		win.$("#mainFormPage").hide();
		win.$("#boItemNameSearch_div").html("");
		//$("#boItemNameSearch_div").show('slide-in-right', 150);
		if ( type = 'address') {
			if($("#isMainForm").val()  == "false"){
				if(config){
					config.isSelf = true;
				}else{
					config = {isSelf : true};
				}
			}
			mobileDialogOpen.openMobileAddress("", "", boItemName, "", config, false);
			//第一次打开地址簿，清空内存数据
			boItemNameGlobal = undefined;
			configGlobal = undefined;
			addressDatasObj = {};
		}
	}
}

var boItemNameGlobal;
var configGlobal;
var addressDatasObj = {};
//地址簿内存数据
var mobileDialogOpen = {
	openMobileAddress : function(user, dept, boItemName, haveChooseUser, config, isShowUser) {
		awsui.ajax.request({
			type : "POST",
			url : "../../../../r/jd",
			dataType : "json",
			alert : false,
			data : {
				sid : $("#sid").val(),
                cmd: 'CLIENT_UI_MOBILE_CHOOSE_TASK_PERSON',
				user : user,
				dept : dept,
				type : 'address',
				haveChooseUser : '',
				addressConfig : awsui.encode(config),
				isShowUser : isShowUser
			},
			ok : function(r) {
				if (config != undefined && configGlobal == undefined) {
					configGlobal = config;
				}
				var iframe = $("#isMainForm").val() == "true"  || (configGlobal && configGlobal.isSelf) ? window : parent;
				//沟通，委托等是本页面
				if (boItemName && !boItemNameGlobal) {
					boItemNameGlobal = boItemName;
				}
				iframe.$("#mainFormPage").hide();
				iframe.$("#boItemNameSearch_div").html(r.data.html);
				iframe.$("#boItemNameSearch_div").show();

				mobileDialogOpen.initCheckBoxStatus();

				var list = iframe.document.getElementById('list');
				list.style.height = (iframe.$("#boItemNameSearch_div").height() - 50) + 'px';
				var clickEvent = "click";
				try{
					if(!($.browser.isIPhone && top.location.href != location.href)){
						clickEvent = "tap";
					}
				}catch(e){}

				//返回
				iframe.$("#chooseUserBack").off(clickEvent).on(clickEvent, function(e) {
					setTimeout(function() {
						mobileDialogOpen.chooseUserBack();
					}, 12);
					e.preventDefault();
					e.stopPropagation();
				});
				//确定
				
				iframe.$("#choosePersondone").off(clickEvent).on(clickEvent, function(e) {
					setTimeout(function() {
						mobileDialogOpen.chooseDone();
					}, 12);
					e.preventDefault();
					e.stopPropagation();
				});
				//清空 
				iframe.$("#emptyAddress").off("click").on("click", function(e) {
					mobileDialogOpen.emptyAddress();
					e.preventDefault();
					e.stopPropagation();
					return false;
				});
				
				//搜索
				iframe.$("#searchPersonIcon").off(clickEvent).on(clickEvent, function(e) {
					mobileDialogOpen.searchPerson();
				});
				//绑定手机的return或搜索键
				iframe.$("#searchPerson").bind('keyup', function(event) {
					if (event.which === 13) {
						iframe.$("#searchPerson").blur();
						mobileDialogOpen.searchPerson();
					}
				});
				mobileDialogOpen.bindAllEvent();
			},
			err : function(r) {
				$.simpleAlert(r.msg, r.result);
			}
		});
	},
	bindAllEvent : function() { // 绑定事件
		//返回上级
		if ($("#upParentDept")) {
			$("#upParentDept").off("tap").on("tap", function() {
				mobileDialogOpen.upParentDept($(this).attr("value"));
			});
		}
		//沟通，委托等是本页面
		var iframe = $("#isMainForm").val() == "true"  || (configGlobal && configGlobal.isSelf) ? window : parent;
		//勾选部门不要钻取
		iframe.$("input[name^=chooseDept]").off("click").on("click",function(e){
			mobileDialogOpen.changeDeptAddressData(this);
			e.stopPropagation();
		});
		//所有部门
		iframe.$("div[name=mui-address-dept-user-click]").each(function() {
			var that = $(this);
			that.off("click").on("click", function() {
				var value = that.attr("value");
				var isShowUser = that.attr("isShowUser");
				mobileDialogOpen.showDeptPerson(value, boItemNameGlobal, isShowUser);
			});
		});
		if($("#searchPerson").attr("placeholder") == "搜索部门"){ // 部门地址簿样式
			$("#deptList").css("max-height","100%");
			$(".fullDeptName").css("max-width",$(".fullDeptName").parent().width() - 100);
		}
	},
	chooseDone : function() {
		var jsonVal = {};
		var chooseValue = "";
		if (configGlobal && configGlobal.isAdvMode) {
			for (var i = 0; i < Object.keys(addressDatasObj).length; i++) {
				var key = Object.keys(addressDatasObj)[i];
				$("#" + key).val(addressDatasObj[key]);
				chooseValue = addressDatasObj[boItemNameGlobal];
				jsonVal[key] = addressDatasObj[key];
				try {
					$("#" + key).trigger("blur.case" + key);
				} catch(e) {
				}
			}
		} else {
			for (var userId in addressDatasObj[boItemNameGlobal]) {
				if (chooseValue == "") {
					chooseValue = addressDatasObj[boItemNameGlobal][userId];
				} else {
					chooseValue += " " + addressDatasObj[boItemNameGlobal][userId];
				}
			}
			$("#" + boItemNameGlobal).val(chooseValue);
			jsonVal[boItemNameGlobal] = chooseValue;
			try {
				$("#" + boItemNameGlobal).trigger("blur.case" + boItemNameGlobal);
			} catch(e) {
			}
		}
		if(window.onAddressSelectedEvent) {
			window.onAddressSelectedEvent(boItemNameGlobal, chooseValue, jsonVal);
		}
		mobileDialogOpen.chooseUserBack();
	},
	emptyAddress : function(){
		if (configGlobal && configGlobal.isAdvMode) {
			var targetFieldArr = (configGlobal.targetField || configGlobal.deptTargetField).split(",");
			for (var i = 0; i < targetFieldArr.length; i++) {
				var targetField = targetFieldArr[i];
				$("#" + targetField).val("");
				try {
					$("#" + targetField).trigger("blur.case" + key);
				} catch(e) {
				}
			}
		} else {
			$("#" + boItemNameGlobal).val("");
			try {
				$("#" + boItemNameGlobal).trigger("blur.case" + boItemNameGlobal);
			} catch(e) {
			}
		}
		mobileDialogOpen.chooseUserBack();
	},
	chooseUserBack : function() {
		if($("#isMainForm").val()  == "false"){
			mobileChooseDivShow.close(true);
		}else{
			mobileChooseDivShow.close();
		}
		if (configGlobal && configGlobal.isSelf) {//沟通，委托等是本页面
			parent.mobileDialog.btnControl("enable");
			//针对父页面的工具条
		}
		$('#aws-form-container').show();
		$("body").scrollTop(mobileDialogOpen.scrollTop);
		mobileDialogOpen.scrollTop = 0;
		return false;
	},
	searchPerson : function() {
		var iframe = $("#isMainForm").val() == "true"  || (configGlobal && configGlobal.isSelf) ? window : parent;
		//沟通，委托等是本页面
		var searchPerson = iframe.$("#searchPerson").val();
		if (searchPerson == '') {
			$.simpleAlert(请输入查询条件, 'info');
			return false;
		}
		setTimeout(function() {
			mobileDialogOpen.openMobileAddress(searchPerson, '', '', '', configGlobal);
		}, 300);
	},
	showDeptPerson : function(dept, boItemName, isShowUser) {
		mobileDialogOpen.openMobileAddress('', dept, boItemName, "", configGlobal, isShowUser);
	},
	upParentDept : function(deptId) {
		awsui.ajax.request({
			url : "../../../../r/w/jd",
			method : "POST",
			data : {
				sid : $("#sid").val(),
                cmd: "CLIENT_UI_MOBILE_PARENT_DEPT_USER_HTML",
				deptId : deptId,
				addressConfig : awsui.encode(configGlobal)
			},
			success : function(responseObject) {
				$("#listDiv").children().remove();
				$("#listDiv").prepend(responseObject.data.departmentHtml);
				$("#listDiv").append(responseObject.data.userHtml);
				
				mobileDialogOpen.initCheckBoxStatus();

				mobileDialogOpen.bindAllEvent();
			}
		});
	},
	initCheckBoxStatus : function() {
		if (configGlobal && configGlobal.isAdvMode) {
			var targetFieldsArr = configGlobal.targetField.split(",");
			if(targetFieldsArr.length > 0){
				for (var i = 0; i < targetFieldsArr.length; i++) {
					var targetField = targetFieldsArr[i];
					if (configGlobal.sourceField.indexOf("UID") > -1 || configGlobal.sourceField.indexOf("USERNAMEALIAS") > -1) {//当取值字段中含有UID信息时才初始化checkbox选中状态，否则无法初始化
						if (addressDatasObj[targetField] == undefined) {
							addressDatasObj[targetField] = $("#" + targetField).val();
						}
						$('input[name="choosePersonCheck"]').each(function() {
							//取UID或USERNAMEALIAS所在文本框的值
							var idx = -1;
							var sourceFieldsArray = configGlobal.sourceField.split(",");
							for (var j = 0; j < sourceFieldsArray.length; j++) {
								if (sourceFieldsArray[j] == "UID" || sourceFieldsArray[j] == "USERNAMEALIAS") {
									idx = j;
								}
							}
							var boItemUIDValuesArr;
							if (addressDatasObj[targetField] == undefined) {
								if ($.trim($("#" + targetFieldsArr[idx]).val()) != "") {
									boItemUIDValuesArr = $("#" + targetFieldsArr[idx]).val().split(" ");
								}
							} else {
								if (addressDatasObj[targetField] != "") {
									boItemUIDValuesArr = addressDatasObj[targetField].split(" ");
								}
							}
							if (boItemUIDValuesArr) {//如果UID相关的字段有值
								$('input[name="choosePersonCheck"]').each(function() {
									var arr = $(this).val().split("$");
									for (var j = 0; j < boItemUIDValuesArr.length; j++) {
										var userId;
										if (boItemUIDValuesArr[j].indexOf("<") > -1) {
											userId = boItemUIDValuesArr[j].substring(0, boItemUIDValuesArr[j].indexOf("<"));
										} else {
											userId = boItemUIDValuesArr[j];
										}
										if (userId == arr[0]) {//如果input框里的值和checkbox的值（id）相等
											$(this).attr("checked", true);
											break;
										}
									}
								});
							} else {
								addressDatasObj[targetField] = "";
							}
						});
					} else {
						addressDatasObj[targetField] = "";
					}
				}
			} else { //处理部门地址簿
				var deptTargetFieldsArr = configGlobal.deptTargetField.split(",");
				if(deptTargetFieldsArr.length > 0){
					for (var i = 0; i < deptTargetFieldsArr.length; i++) {
						var targetField = deptTargetFieldsArr[i];
						
					}
				}
			}
		} else {
			//初始化checkbox选中状态and更新内存数据
			if (!addressDatasObj[boItemNameGlobal]) {
				addressDatasObj[boItemNameGlobal] = {};
				var boItemVals = $("#" + boItemNameGlobal).val();
				var boItemValArray = boItemVals.split(" ");
				for (var i = 0; i < boItemValArray.length; i++) {
					var boItemVal = boItemValArray[i];
					if (boItemVal != "") {
						var userId = boItemVal;
						if (boItemVal.indexOf("<") != -1) {
							userId = boItemVal.substring(0, boItemVal.indexOf("<"));
						}
						addressDatasObj[boItemNameGlobal][userId] = boItemVal;
						$('input[name="choosePersonCheck"]').each(function() {
							var arr = $(this).val().split(",");
							if (userId == arr[0]) {//如果input框里的值和checkbox的值（id）相等
								$(this).attr("checked", true);
								return false;
							}
						});
					}
				}
			} else {
				for (var userId in addressDatasObj[boItemNameGlobal]) {
					$('input[name="choosePersonCheck"]').each(function() {
						var arr = $(this).val().split(",");
						if (userId == arr[0]) {//如果input框里的值和checkbox的值（id）相等
							$(this).attr("checked", true);
							return false;
						}
					});
				}
			}
		}
	},
	changeAddressData : function(obj) {
		var ckBox = $(obj).find("input[name=choosePersonCheck]:first");
		if (configGlobal && configGlobal.isAdvMode) {
			var userInfoArr = ckBox.val().split("$");
			var advUserInfoJA = awsui.decode(userInfoArr[4]);
			if (ckBox.is(":checked")) {
				var targetFieldsArr = configGlobal.targetField.split(",");
				for (var i = 0; i < targetFieldsArr.length; i++) {
					var targetField = targetFieldsArr[i];
					var separator = $("#"+targetField).data("separator") || " "; // 公用分隔符,相当于把地址簿的delimiter赋值给separator
					if (addressDatasObj[targetField] == "") {
						addressDatasObj[targetField] = advUserInfoJA[i][Object.keys(advUserInfoJA[i])[0]];
					} else {
						if ($(obj).hasClass("mui-radio")) { // 区分单选、多选
							addressDatasObj[targetField] = advUserInfoJA[i][Object.keys(advUserInfoJA[i])[0]];
						} else {
							addressDatasObj[targetField] += separator + advUserInfoJA[i][Object.keys(advUserInfoJA[i])[0]];
						}
					}
				}
			} else {
				//因为某些值一样（比如部门名称、单位名称）,可能存在顺序可能不对应的bug
				var targetFieldsArr = configGlobal.targetField.split(",");
				for (var i = 0; i < targetFieldsArr.length; i++) {
					var targetField = targetFieldsArr[i];
					var targetFieldValuesArr = addressDatasObj[targetField].split(" ");
					for (var j = 0; j < targetFieldValuesArr.length; j++) {
						var targetFieldValue = targetFieldValuesArr[j];
						if (targetFieldValue == advUserInfoJA[i][Object.keys(advUserInfoJA[i])[0]]) {
							targetFieldValuesArr.splice(j, 1);
							break;
						}
					}
					addressDatasObj[targetField] = targetFieldValuesArr.join(" ");
				}
			}

			if (configGlobal.sourceField.indexOf("UID") > -1 || configGlobal.sourceField.indexOf("USERNAMEALIAS") > -1) {//当取值字段中含有UID信息时才保留不同层级的人员选中信息

			}
		} else {
			var userInfoArr = ckBox.val().split(",");
			if (ckBox.is(":checked")) {
				if(ckBox.hasClass("mui-address-radio")){ // 如果是单选，先清空旧数据
					addressDatasObj[boItemNameGlobal] = {};
				}
				addressDatasObj[boItemNameGlobal][userInfoArr[0]] = userInfoArr[3];
			} else {
				for (var userId in addressDatasObj[boItemNameGlobal]) {
					if (userId == userInfoArr[0]) {
						delete addressDatasObj[boItemNameGlobal][userId];
						break;
					}
				}
			}
		}
	},
	changeDeptAddressData : function(obj){
		var targetFieldsArr = (configGlobal.deptTargetField || configGlobal.targetField).split(",");
		var deptInfoJA = awsui.decode("[" + $(obj).attr("value") + "]");
		if ($(obj).is(":checked")) {
			for (var i = 0; i < targetFieldsArr.length; i++) {
				var targetField = targetFieldsArr[i];
				var separator = $("#"+targetField).data("separator") || " ";
				if (!addressDatasObj[targetField]) {
					addressDatasObj[targetField] = deptInfoJA[i][Object.keys(deptInfoJA[i])[0]];
				} else if ($(obj).attr("type") == "radio") { // 区分单选、多选
					addressDatasObj[targetField] = deptInfoJA[i][Object.keys(deptInfoJA[i])[0]];
				} else {
					addressDatasObj[targetField] += separator + deptInfoJA[i][Object.keys(deptInfoJA[i])[0]];
				}
			}
		} else {
			for (var i = 0; i < targetFieldsArr.length; i++) {
				var targetField = targetFieldsArr[i];
				var separator = $("#"+targetField).data("separator") || " ";
				try{
					var targetFieldValuesArr = addressDatasObj[targetField].split(separator);
					for (var j = 0; j < targetFieldValuesArr.length; j++) {
						var targetFieldValue = targetFieldValuesArr[j];
						if (targetFieldValue == deptInfoJA[i][Object.keys(deptInfoJA[i])[0]]) {
							targetFieldValuesArr.splice(j, 1);
							break;
						}
					}
					addressDatasObj[targetField] = targetFieldValuesArr.join(" ");
				}catch(e){}
			}
		}
	}
}; 