var initItemWidth ="";
var initSearchDemo = false;
var itemNameTag = false;
var dlg ;
$(function () {
	//计算查询框的位置left
	$("#searchDiv").css("left", window.innerWidth - $("#searchDiv").width() + "px");
	//是否有模糊搜索
	var hasFilter = false;
	var hasExect = false;
	if(fieldList.length > 0){
		hasFilter = true;
		$("#search_right").show();
	}
	//是否有精确搜索
	if(uiJsonArr.length > 0){
		hasExect = true;
		$("#search_right").show();
	}
	if(!hasFilter && !hasExect){
		$("#searchContent").hide();
	}
	// 计算搜索框的宽度
	var searchItemWidth = $("#searchContent").width() - $("#search_right").width() - 38;
	var initItemCount = 0;
	if(uiJsonArr){
		for (var i = 0, size_i = uiJsonArr.length; i < size_i; i++) {
			var uiJsonArrElement = uiJsonArr[i];
			initItemCount ++;
		}
	}
	$("#search_left").width($("#searchContent").width() - 8);
	//var initItemCount = $("#search_left").find('.uitype').length;
	if(initItemCount != 0){
		if(hasFilter){
			if(initItemCount >=3){
				initItemWidth = searchItemWidth/(initItemCount);
			}else {
				initItemWidth = searchItemWidth/(initItemCount+1);
			}
		}else {
			initItemWidth = searchItemWidth/(initItemCount);
		}
		$(".uitype").width(initItemWidth);
	}else {
		$(".uitype").width(750);
	}
	//拼接固定搜索框
	if(uiJsonArr){
		if(hasFilter){
			//只取精确搜索的前俩个
			for(var index = 0 ;index < uiJsonArr.length;index++){
				if(index >= 2){
					break;
				}
				var inputNmae = uiJsonArr[index].name;
				var uicomponent = uiJsonArr[index].uicomponent;
				var uiref = uiJsonArr[index].uiref;
				var title = uiJsonArr[index].title;
				var config = uiJsonArr[index].config;
				isUIComponentSettingUI(uicomponent,inputNmae,uiref,title,config);
			}
		}else {
			for(var index = 0 ;index < uiJsonArr.length;index++){
				var inputNmae = uiJsonArr[index].name;
				var uicomponent = uiJsonArr[index].uicomponent;
				var uiref = uiJsonArr[index].uiref;
				var title = uiJsonArr[index].title;
				var config = uiJsonArr[index].config;
				isUIComponentSettingUI(uicomponent,inputNmae,uiref,title,config);
			}
		}
	}
	
	$(".save").click(function () {
		saveCondition();
		initGroupS_h();
		initSearchDemo = false;
	});
	$(".cancel").click(function () {
		$(".select_fields").hide();
		$("#custom_private").height("auto");
	});
	$("#closeDiv").click(function () {
		$("#searchDiv").hide();
		$.mask("close");
	});
	$("#search_right_icon").on('click',function(){
		var seacrItemheight = $("#dict_content").height();
		$("#searchDiv").height(seacrItemheight - 20);
		if (runModel == "simulated") {
			$.simpleAlert(模拟使用下不支持高级查询请在运行环境下使用);
			return false;
		}
		if ($("#searchDiv").is(":hidden")) {
			$("#searchDiv").show();
			//是否有查询方案
			if($("#custom_private").children().length <= 0){
				if(!initSearchDemo){
					var initHtml = $("#initHideSelectFields").html();
					$(".select_field").html("");
					$(".select_field").html(initHtml);
				}
				$(".select_fields").show();
				$(".select_field").find("select").select2();
				$(".select_field").find("select").on("select2:open",function(e){
					$(".select2-container--default .select2-results > .select2-results__options").addClass("dict_select_item");
				});
				condelSH();
			}else {
				if(!initSearchDemo){
					$(".select_fields").hide();
					$("#title_right_tag").html("&#xe623;");
				}else {
					$(".select_fields").show();
				}
			}
			$.mask();
		} else {
			$("#searchDiv").hide();
			$.mask("close");
			$("#title_right_tag").html("&#xe718;");
		}
		$('.window-mask').on('click',function () {
			$("#closeDiv").trigger('click');
		});
		var maxHeight = $("#searchDiv").height() - ($("#searchConditions").height()) - 95;
		$("#custom_private").css('max-height',maxHeight+"px");
		
		initGroupS_h();
	});
	$("#title_right").on('click',function () {
		var seacrItemheight = $("#dict_content").height();
		$("#searchDiv").height(seacrItemheight - 20);
		var initHtml = $("#initHideSelectFields").html();
		if(!initSearchDemo){
			$(".select_field").html("");
			$(".select_field").html(initHtml);
			$("#edit_cancel").trigger('click');
		}
		$(".select_fields").find("#heightChild").find("#queryName").val("");
		condelSH();
		if($(".select_fields").is(":hidden") && !initSearchDemo){
			$(".select_field").find("select").select2();
			$(".select_field").find("select").on("select2:open",function(e){
				$(".select2-container--default .select2-results > .select2-results__options").addClass("dict_select_item");
			});
			$(".select_fields").show();
			var maxHeight = $("#searchDiv").height() - ($("#searchConditions").height()) -  95;
			$("#custom_private").css('max-height',maxHeight+"px");
			$("#title_right_tag").html("&#xe718;");
		}else {
			$(".edit_select_field").find("select").select2();
			$(".edit_select_field").find("select").on("select2:open",function(e){
				$(".select2-container--default .select2-results > .select2-results__options").addClass("dict_select_item");
			});
			$(".select_fields").hide();
			//计算高度
			var maxHeight = $("#searchDiv").height() - ($("#searchConditions").height()) - 95;
			$("#custom_private").css('max-height',maxHeight+"px");
			$("#title_right_tag").html("&#xe623;");
		}
		//$(".save_act_tip").hide();
	});
	
	$(document).mouseup(function (e) {
		var container = $("#searchDiv,.icon-down-arrow2,#window-mask,.awsui-dialog");//#searchDiv,$.mask("close");
		if (!container.is(e.target) && container.has(e.target).length === 0) {
			//$("#searchDiv").hide();
		}
	});
	$("#custom_private").find(".condition_del").on("click", function () {
		$(this).parent().fadeOut(function () {
			var id = $(this).parent().parent().attr("id");
			removeGroup(id);
			$(this).parent().parent().remove();
			//$("#custom_private").find(".condition_group");
		});
	});
	//鼠标滑到查询方案上时展示相应查询方案的编辑和删除
	/*$(".condition_group").mouseover(function(){
		$(this).find(".condition_edit_del").css("visibility","visible");
	});
	$(".condition_group").mouseout(function(){
		$(this).find(".condition_edit_del").css("visibility","hidden");
	});*/
	initGroupS_h();
	condelSH();
	
	var maxHeight = $("#searchDiv").height() - ($("#searchConditions").height()) - 95;
	$("#custom_private").css('max-height',maxHeight+"px");
	if (runModel == "simulated") {
		$(".uitype").find('input[type=text],.awsui-address-btn').attr('disabled', 'disabled');
		$(".uitype").find('.awsui-address-btn').addClass('disable');
		$.simpleAlert(模拟使用下不支持高级查询请在运行环境下使用);
		return false;
	}
	//改变方案select的高度
	$('[id^=compareType]').on("select2:open",function(e){
		alert("ss");
	});
});

function initGroupS_h() {
	var isMobile = parent.$("#isMobile").val();
	if(isMobile != 'true'){
		if (shared) {
			//鼠标滑到查询方案上时展示相应查询方案的编辑和删除
			$(".condition_group").mouseover(function(){
				$(this).find(".condition_edit_del").css("visibility","visible");
			});
			$(".condition_group").mouseout(function(){
				$(this).find(".condition_edit_del").css("visibility","hidden");
			});
		} else {
			$(".condition_group.share_item").mouseover(function () {
				$(this).find(".condition_edit_del").css("visibility", "visible");
			});
			$(".condition_group.share_item").mouseout(function () {
				$(this).find(".condition_edit_del").css("visibility", "hidden");
			});
		}
	}else {
		if(!shared){
			$(".condition_group_mobile").find(".condition_edit_del").css("visibility","hidden");
			$(".condition_group_mobile.share_item").find(".condition_edit_del").css("visibility", "visible");
		}
	}
	
}

function closeConItem() {
	$(".select_fields").find("#heightChild").find("#queryName").val("");
	$(".select_fields").hide();
	$("#title_right_tag").html("&#xe623;");
	var maxHeight = $("#searchDiv").height() - ($("#searchConditions").height()) - 95;
	$("#custom_private").css('max-height',maxHeight+"px");
}
function condelSH() {
	var isMobile = parent.$ ? parent.$("#isMobile").val() : false;
	if(isMobile != 'true'){
		//鼠标滑到查询条件上展示删除
		$(".select_field ,.edit_select_field, .select_field_con").mouseover(function(){
			$(this).find(".select_field_con_del").css("visibility","visible");
		});
		$(".select_field ,.edit_select_field, .select_field_con").mouseout(function(){
			$(this).find(".select_field_con_del").css("visibility","hidden");
		});
	}
	$(".edit_select_field").find("select").on("select2:open",function(e){
		$(".select2-container--default .select2-results > .select2-results__options").addClass("dict_select_item");
	});
	
}
// 判断是否合法的UI类型
function isUIComponentSettingUI(displayType,name,config,title,DataConfig) {
	switch (displayType) {
		case '列表':
			initCombox(name,config,title);
			return true;
		case '时间':
			datepickerMTime(name,config,title);
			return true;
		case '日期':
			initDatePicker(name,config,title);
			return true;
		case '日期时间':
			initDateTimes(name,config,title);
			return true;
		case '文本':
			initText(name,config,title);
			return true;
		case '级联':
			return true;
		case '地址簿':
			initAddress(name,config,title);
			return true;
		case '数据字典':
			initXMLDict(name,config,title);
			initXML(name,"","",DataConfig);
			return true;
		case '树形数据字典':
			initTreeDict(name,config,"");
			initTreeDictFun(name,title,title,DataConfig);
			return true;
		default:
			return false;
	}
}
function initXMLDict(name,config,title){
	var html = "<div class='uitype'>"+config+"</div>";
	//$("#searcher").hide();
	$("#search_left").append(html);
	$("#"+name+"_tict_other_name").css('width',initItemWidth -10);
	$("#"+name+"_tict_other_name").attr('placeholder',title);
	$("#"+name+"_tict_other_name").addClass('dict_xml_item');
	$(".uitype").css('width',initItemWidth);
}
function initXML(boItemName,title,palceholder, config) { // 数据字典(网格)
	var exticBoItemName = boItemName;
	boItemName = boItemName+"_tict_other_name";
	config = unescape(config);
	/** *允许清空* */
	var isMobile = $("#isMobile").val();
	var css = "";
	if (isMobile == "true" || isMobile == true) {
		css = "margin-top: 3px;";
	}
	var removeHtml = "<span style='" + css + " z-index: 1;cursor: pointer;display:none;padding:3px;' id='" + boItemName + "_removeAll'><img  src='../apps/_bpm.portal/img/cancel.png' id='" + boItemName + "_clearBtn'  border='0' ></span>";
	var top = $("#" + boItemName).offset().top - ($("#popbox").length > 0 ? $("#popbox").offset().top : 0);
	var left = $("#" + boItemName).offset().left;
	var dialogHeight = $(window).height() - 50;
	if (dialogHeight > 520) {
		dialogHeight = 520;
	}
	var isMobile = $("#isMobile").val();
	if (config) {
		var configo = JSON.parse(config);
		var title = configo.dicTitle;
		if (configo.clearData) {
			$(removeHtml).insertAfter($("#" + boItemName));
			left = left + $("#" + boItemName).width() - 50;
			if (isMobile == true || isMobile == "true") {
				$("#" + boItemName + "_removeAll").css({
					left: left + 5
				});
				setTimeout(function () {
					$("#" + boItemName + "_removeAll").css({
						position: "absolute"
					});
				}, 1000);
			} else {
				$("#" + boItemName + "_removeAll").css({
					top: top + 1,
					left: left + 4,
					position: "absolute"
				});
			}
			$("#" + boItemName + "_removeAll").show();
			$("#" + boItemName + "_removeAll").on("click", function () {
				$("#" + boItemName).val('');
			});
		}
		var mode = configo.mode;
		var isMultiple = configo.multiple;
		var containerType = !isMultiple ? "common" : "multichoice";
		var config = JSON.parse(config);
		config.exticName = boItemName;
		
		config.openType = display == "" ? "list" : "dialog";
		config.parentBoItemName = parentBoItemName;
		config.exticBoItemName = exticBoItemName;
		var uconfig = JSON.stringify(config);
		// 模式：1对话框模式，
		if (mode != 'dialog') {
			$("#" + boItemName).buttonedit({
				onClick: function () {
					if (runModel == "simulated") {
						$.simpleAlert(模拟使用下不支持高级查询请在运行环境下使用);
						return false;
					}
					var bindVal = "";
					if (isMobile == true || isMobile == "true") {
						var url = "./w?sid=" + frmMain.sid.value + "&cmd=CLIENT_UI_XMLDICT_OPEN&config=" + uconfig + "&appId=" + frmMain.appId.value + "&condition=&pageIndex=1&bindValue=" + BASE64.encoder(bindVal) + "&boId=" + boId + "&processInstId=" + frmMain.processInstId.value + "&taskInstId=" + frmMain.taskInstId.value + "&containerId=&containerType=" + containerType;
						// gridDictionaryMobile(boItemName, url, isMultiple);
					} else {
						
						var setting = {
							id: exticBoItemName,
							title: title, //57918 字典套字典，名称前面多了字典两字
							width: 800,
							height: '520',
							url: "./w",
							onClose: function () {
								// 事件注册
								$(document).off("mousedown.popbox").on("mousedown.popbox", ".awsui-popbox", function (e) {
									e.stopPropagation();
								});
								$(document).off("mousedown.popbox_").on("mousedown.popbox_", function (e) {
									$("#popbox.awsui-popbox").popbox("close");
								});
								$("#id-awsui-win-frm-2013"+exticBoItemName).remove();
								return false;
							},
							data: {
								sid: frmMain.sid.value,
								cmd: 'CLIENT_UI_XMLDICT_OPEN',
								config: uconfig,
								appId: frmMain.appId.value,
								condition: '',
								pageIndex: 1,
								bindValue: BASE64.encoder(bindVal),
								boId: "",
								processInstId: "",
								taskInstId: "",
								containerId: "",
								containerType: 'common'
							}
						};
						if (configo.multiple) {
							setting.buttons = [{
								text: 确定,
								cls: "blue",
								handler: function () {
									try {
										parent.FrmDialog.get(exticBoItemName)[0].contentWindow.getFormValue();
									}catch (e) {
									
									}
									dlg.close();
								}
							}, {
								text: 取消,
								handler: function () {
									dlg.close();
								}
							}];
						} else {
							setting.buttons = [{
								text: 取消,
								handler: function () {
									dlg.close();
								}
							}];
						}
						dlg = parent.FrmDialog.open(setting);//下拉模式
						// 事件注册
						$(document).off("mousedown.popbox");
						$(document).off("mousedown.popbox_");
					}
				}
			});
		} else { // 2下拉模式
			var containerType = !isMultiple ? "common" : "multichoice";
			$("#" + boItemName).buttonedit({
				onClick: function () {
					var bindVal = "";
					var url = "./w?sid=" + frmMain.sid.value + "&cmd=CLIENT_UI_XMLDICT_OPEN&config=" + config + "&appId=" + frmMain.appId.value + "&pageIndex=1&bindValue=" + BASE64.encoder(bindVal) + "&boId=" + boId + "&processInstId=" + frmMain.processInstId.value + "&taskInstId=" + frmMain.taskInstId.value + "&containerId=" + "&containerType=" + containerType;
					if (isMobile == true || isMobile == "true") {
						// gridDictionaryMobile(boItemName, url, isMultiple);
						mobileGridDictionary.openMobileGridDictionary(boItemName, url, isMultiple);
					} else {
						$("#popbox_" + boItemName + "_grid_frm").attr("src", url);
						$("#popbox_" + boItemName).popbox({
							target: $("#" + boItemName),
							width: !isMultiple ? 700 : 800,
							height: dialogHeight
						});
					}
				}
			});
		}
	}
}

function initTreeDict(name,config,title) {
	var treeVal = "<input type='hidden' id='dict_"+name+"' name='dict_"+name+"' value>";
	var html = "<div class='uitype'>"+treeVal+config+"</div>";
	//$("#searcher").hide();
	$("#search_left").append(html);
	$(".uitype").css('width',initItemWidth);
}
function initTreeDictFun(boItemName,title,plachHolder,DataConfig) { // 树形数据字典
	if ($("#" + boItemName + "VAL").attr("type") == 'hidden') {
		return;
	}
	if (DataConfig) {
		if(typeof(DataConfig) == "string"){
			DataConfig = JSON.parse(DataConfig);
		}
		if ($("#" + boItemName + "VAL").attr("disabled")) {
			return;
		}
		var sp = $("#" + boItemName).parent();
		if ($.browser.isFirefox && sp.is("span") && sp.hasClass("required")) {
			sp.css("display", "block");
		}
		$("#" + boItemName + "VAL").attr("autocomplete", "off");
		var input = $("#" + boItemName);
		var treeDom = $("#" + boItemName + "dicttree");
		var p = input.attr("placeholder") ? input.attr("placeholder") : title;
		var inputPlaceholder = $("<div id='awsui-placeholder-" + input.attr("id") + "' class='placeholder' style='color: #ccc;font-size: 13px;display:none;height:24px;line-height:25px;'>" + p + "</div>");
		if (input.val() == '') {
			inputPlaceholder.show();
		}
		if(treeDom.find("awsui-placeholder-" + input.attr("id")).length <= 0 ){
			treeDom.append(inputPlaceholder);
		}
		treeDom.css('overflow','auto').css('height','24px').css('width',' initial');
		UIInit.treeDictionaryHelper.bindClose(treeDom, boItemName, DataConfig);
		treeDom.off("click").on("click", function () {
			if ($("#" + boItemName + "VAL").attr("disabled")) {
				return;
			}
			DataConfig.isGrid = false;
			var beforVal = $("#" + boItemName).val();
			DataConfig.beforVal = beforVal;
			var data = {
				sid: $("#sid").val(),
				cmd: 'CLIENT_UI_TREEDICTIONARY_FILLBACK_GETDATA',
				boItemName: boItemName,
				config: BASE64.encoder(escape(JSON.stringify(DataConfig))),
				formData: "{" + boItemName + ":\"" + beforVal + "\"}"
			};
			var html = "";
			html += '<html>';
			html += '<head>';
			html += '<title>loading...</title>';
			html += '<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">';
			html += '<body>';
			html += '<p>&nbsp;</p>';
			html += '<p align="center"><img src="../commons/img/waiting.gif" style="width:40px;"></p>';
			html += '<p>&nbsp;</p>';
			html += "<form action='./w' method='post' target='_self' id='postData_form'>";
			for (var key in data) {
				if (key == "config") {
					html += "<textarea style='display:none;' id='" + key + "' name='" + key + "'>" + data[key] + "</textarea>";
				} else if (data[key] != null) {
					html += "<input id='" + key + "' name='" + key + "' type='hidden' value='" + data[key] + "'/>";
				}
			}
			html += "</form>";
			html += '</body>';
			html += '</html>';
			setTimeout(function () {
				$("#popbox_tree_" + boItemName + "_frm").get(0).contentWindow.document.write(html);
			}, 50);
			setTimeout(function () {
				$("#popbox_tree_" + boItemName + "_frm").get(0).contentWindow.document.getElementById("postData_form").submit();
				return false;
			}, 100);
			$("#popbox_tree_" + boItemName).css("z-index", 7);
			if (!$("#popbox_tree_" + boItemName).parent().is("body")) {
				$("#popbox_tree_" + boItemName).appendTo($("body"));
			}
			var height = 400;
			if ($(window).height() - $(this).offset().top < 400) {
				if ($(this).offset().top < $(window).height() / 2) {
					height = $(window).height() - $(this).offset().top - $(this).height();
				} else if ($(this).offset().top > $(window).height() / 2) {
					height = $(this).offset().top - 25;
				}
			}
			height = height > 400 ? 400 : height - 15;
			var width = 400 > $("#" + boItemName + "dicttree").width() ? 400 : $("#" + boItemName + "dicttree").width() + 8;
			$("#popbox_tree_" + boItemName).popbox({
				target: $("#" + boItemName + "dicttree"),
				width: width,
				height: height,
				hideArrow: true
			});
			$("#popbox_tree_" + boItemName + "_frm").height($("#popbox_tree_" + boItemName).height() - 45);
			if (DataConfig.multiselect === true) {
				if ($('#tree_ok' + boItemName).length == 0) {
					var button = $('<button type="button" id="tree_ok' + boItemName + '" name="tree_ok' + boItemName + '" class="button blue" style="float:right;">' + 确定 + '</button>');
					$("#popbox_tree_" + boItemName).append(button);
					button.off("click").on("click", function () {
						$("#popbox_tree_" + boItemName + "_frm").get(0).contentWindow.getValue();
						$("#" + boItemName + "dicttree").data("popbox", "close"); //防止popbox要点击2次才能打开
						$("#popbox_tree_" + boItemName).hide();
						//triggerChangeByBoItemName(boItemName, beforVal);
					});
				}else{
					$("#popbox_tree_" + boItemName).show();
				}
			}
			if ($('#tree_cancel' + boItemName).length == 0) {
				var button2 = $('<button type="button" id="tree_cancel' + boItemName + '" name="tree_cancel' + boItemName + '" class="button" style="float:right;">' + 清空 + '</button>');
				$("#popbox_tree_" + boItemName).append(button2);
				button2.off("click").on("click", function () {
					UIInit.treeDictionaryHelper.clearAllVal(boItemName, DataConfig);
					$("#popbox_tree_" + boItemName).hide();
				});
			}else{
			
			}
		});
	}
}
function initText(name,config,title){
	var html = "<div class='uitype'><span class='awsui-input-wrapper'><input type='text' class='awsui-input' placeholder='"+title+"' name='dict_"+name+"' id='dict_"+name+"' value=''></span></div>";
	//$("#searcher").hide();
	$("#search_left").append(html);
	$(".uitype").css('width',initItemWidth);
	$("#dict_"+name).on("keyup", function (e) {
		$("#searchTitle").trigger("click");
	});
}
function datepickerMTime(name,config,title) {
	var html = "<div class='uitype'><span class='awsui-input-wrapper'><input type='text' class='awsui-input'  style='caret-color:transparent;' placeholder='"+title+"' name='dict_"+name+"' id='dict_"+name+"' value=''><span class=\"awsui-input-suffix\">" +
		"<i class=\"awsui-iconfont\">&#59047;</i>" +
		"</span></span></div>";
	//$("#searcher").hide();
	$("#search_left").append(html);
	$(".uitype").css('width',initItemWidth);
	$("#dict_"+name).datepicker({
		dateFmt:'H:mm:ss',
		readOnly:true,
		onpicked:function(dp){
			
			$("#searchTitle").trigger("click");
		},
		onclearing:function (dp) {
			$("#dict_"+name).val("");
			$("#searchTitle").trigger("click");
		}
	});
	
}
function initDatePicker(name,config,title) {
	var html = "<div class='uitype'><span class=\"awsui-input-wrapper\"><input type='text' class='awsui-input' style='caret-color:transparent;' placeholder='"+title+"' name='dict_"+name+"' id='dict_"+name+"' value=''><span class=\"awsui-input-suffix\">" +
		"<i class=\"awsui-iconfont\">&#59047;</i>" +
		"</span></span></div>";
	//$("#searcher").hide();
	$("#search_left").append(html);
	$(".uitype").css('width',initItemWidth);
	$("#dict_"+name).datepicker({
		dateFmt:"yyyy-MM-dd",
		readOnly:true,
		onpicked:function(dp){
			$("#dict_"+name).val();
			$("#searchTitle").trigger("click");
		},
		onclearing:function (dp) {
			$("#dict_"+name).val("");
			$("#searchTitle").trigger("click");
		}
	});
}
function initDateTimes(name,config,title) {
	var html = "<div class='uitype'><span class=\"awsui-input-wrapper\"><input type='text'  class='awsui-input'  style='caret-color:transparent;' placeholder='"+title+"' name='dict_"+name+"' id='dict_"+name+"' value=''><span class=\"awsui-input-suffix\">" +
		"<i class=\"awsui-iconfont\">&#59047;</i>" +
		"</span></span></div>";
	//$("#searcher").hide();
	$("#search_left").append(html);
	$(".uitype").css('width',initItemWidth);
	$("#dict_"+name).datepicker({
		dateFmt:"yyyy-MM-dd HH:mm:ss",
		readOnly:true,
		onpicked:function(dp){
			
			$("#searchTitle").trigger("click");
		},
		onclearing:function (dp) {
			$("#dict_"+name).val("");
			$("#searchTitle").trigger("click");
		}
	});
}
function initAddress(name,config,title) {
	if(config){
	
	}else {
		config = "{\"placeholder\":\"\",\"addressType\":\"user\",\"isAdvMode\":false}"; // 默认配置
	}
	var html = "<div class='uitype'><input type='text' class='address_searcher_init' placeholder='"+title+"' class='awsui-input' name='"+name+"' id='"+name+"' value><input type='hidden' id='dict_"+name+"' value></div>";
	$("#search_left").append(html);
	//<input  type='hidden'  class='awsui-input' name='address_"+name+"' id='address_"+name+"' value='' >
	$(".uitype").css('width',initItemWidth);
	var tempConf = JSON.parse(config);
	var tagFlag = "USERNAMEALIAS";
	var sourceFlag = "USERNAMEALIAS";
	var hasuid = false;
	//当普通模式时取值和回填都是USERNAMEALIAS
	if(tempConf.sourceField != undefined ||tempConf.sourceField !=null){
		tagFlag = tempConf.sourceField;
		sourceFlag = "USERNAME";
	}
	if(tempConf.sourceField == "UID"){
		hasuid = true;
	}
	var defaults = {
		callback:null,
		filter: {
			addressType: tempConf.addressType, //地址簿类型
			isAdvMode: tempConf.isAdvMode ?tempConf.isAdvMode :true , //是否启用高级模式
			isAddTeam: false,//是否 展示群组添加
			readonly: false,
			addressSetting: {
				rootDetpId: tempConf.addressSetting.rootDetpId ? tempConf.addressSetting.rootDetpId :"" ,
				isDisplayMap: tempConf.addressSetting.isDisplayMap ? tempConf.addressSetting.isDisplayMap :"", // 是否显示兼职
				isMapFormat: tempConf.addressSetting.isDisplayMap ? tempConf.addressSetting.isDisplayMap: "", // true 回填兼职的时候，包含详细兼职信息，账户ID|兼职单位ID|兼职部门ID|兼职角色ID
				isDisplayOtherMap: false,
				layerFrom: tempConf.addressSetting.layerFrom ? tempConf.addressSetting.layerFrom : "",
				layerTo: tempConf.addressSetting.layerTo ? tempConf.addressSetting.layerTo :"",
				range: tempConf.addressSetting.layerTo ? tempConf.addressSetting.layerTo: "", //department:仅显示部门； role:仅显示角色；team:仅显示团队
				delimiter: tempConf.addressSetting.delimiter?tempConf.addressSetting.delimiter :",",
				choiceType: tempConf.addressSetting.choiceType?tempConf.addressSetting.choiceType:"single", //single:单选; multiple:多选
				leafType: tempConf.addressSetting.leafType ?tempConf.addressSetting.leafType:"user", //叶子节点类型,user:用户; dept:部门
				filterClass: "" //过滤事件
			},
			//sourceField:'USERNAME',tagFlag,
			sourceField:tagFlag+','+sourceFlag,
			targetField:"dict_"+name+','+name
			
			//targetField:name+',dict_'+name,
		},
		isClearData: true,//默认提供清空按钮
		isLiveSearch: tempConf.isLiveSearch, // 快速搜索
		
		};
	//sourceField:tagFlag+',USERNAME',
	//targetField:name+',dict_'+name,
	$("#"+name).address(defaults);
	window.onAddressChangeEvent = function () {
		if(hasuid){
			$("#"+name).val($("#dict_"+name).val()).trigger('change');
		}
		//$("#exact_search").val($("#dict_"+name).val());
		$("#searchTitle").trigger("click");
	};
	$(".address_searcher_init").parent().css('width',initItemWidth-8);
	$("#awsui-address-"+name).css('min-height','24px').css('overflow','auto').css('max-height','25px'); //57977 网格字典 地址簿回填
	$("#awsui-address-"+name).find('.awsui-address-btn').css('margin','1px');//57977 网格字典 地址簿回填
	$("#awsui-address-"+name).on('click',function (e) {
		var w = $(this).width()-20;
		$(this).find('.select2-container--focus').css('width',w);
	})
}
function initCombox(name,config,title) {
	var html = "<div class='uitype'><select type='text' placeholder='"+title+"' class='select_searcher_init ' name='dict_"+name+"' id='dict_"+name+"' value=''></select></div>";
	$("#search_left").append(html);
	var isdisabled =false;
	if(runModel == "simulated"){
		isdisabled =true;
	}
	var opt = {
		width : initItemWidth,
		data:JSON.parse(config),
		placeholder:title,
		allowClear: true,
		disabled:isdisabled
	};
	$("#dict_"+name).select2(opt);
	$("#dict_"+name).on("change", function (e) {
		if($("#dict_"+name).val()=='-999999'){
			$("#dict_"+name).val("");
		}
		$("#searchTitle").trigger("click");
	});
}

var xmlTool = {
	editCondition :function (id,val,isDict) {
		awsui.ajax.request({
			url: './w',
			method: 'POST',
			dataType: 'json',
			async:false,
			data: {
				sid: frmMain.sid.value,
				cmd: 'CLIENT_UI_XMLDICT_GET_CONDITION',
				uuId: id,
				appId: frmMain.appId.value,
				dictName: frmMain.xmlFile.value,
				boId: frmMain.boId.value,
				isDict: isDict
			},
			success: function (r) {
				var edithtml = r.data;
				var share = r.share;
				$(".condition_edit_item").each(function () {
					var target_id = $(this).attr("id");
					var checked_share = 'uncheck';
					if(id == target_id){
						
						$(this).html('');
						$(this).prev().hide();
						//添加一个标识
						$(this).addClass("editCurrent");
						//添加案例名称显示框
						var shareHtml = "<div id='heightChild' style='padding-bottom: 5px;'>";
						shareHtml+="<div>";
						shareHtml+="<div style='margin-left: 35px;' id='childView' class='save_act_tip'>";
						shareHtml+="<span class='required'></span>";
						shareHtml+="<input name='queryName' id='queryName' maxlength='25' type='text' class='awsui-input' value='"+val+"' placeholder='"+查询方案名称+"' style='width: 87%;'>";
						shareHtml+="<div id='share_check'>";
						shareHtml+="<input name='share' id='share' type='checkbox' class='awsui-checkbox' >";///*checked='"+checked_share+"'*/
						shareHtml+="<i style='cursor: help;font-style: unset;' title='共享后可供其他用户使用该查询方案'>"+共享+"</i>";
						shareHtml+="</div>";
						shareHtml+="</div>";
						shareHtml+="</div>";
						shareHtml+="</div>";
						$(this).append(shareHtml);
						if(share){
							$(this).find("#share").check("check");
						}else {
							$(this).find("#share").check("uncheck");
						}
						$(this).append("<div class='edit_select_field' style='height: 105px;max-height: 105px;'>"+edithtml+"</div>");
						//编辑案例保存
						
						var addHtml ="<div style='margin: 1px 9px 0px 25px;padding-bottom: 5px'>";
						addHtml +="<span id='addContionsEdit'><i style='font-size: 12px' class='awsui-iconfont'>&#58915;</i>&nbsp;添加条件</span>";
						addHtml +="<div style='float: right;'>";
					
						//<span class="save condition_act" style="float: left;"><I18N#保存方案></span>
						addHtml +="<span id='edit_cancel' class='cancel condition_act save_act_tip' style='color:#727272;float: right;padding-left: 10px;'>取消</span>";
						addHtml +="<span id='edit_save' class='save condition_act' style='float: left;'>"+保存+"</span>";
						addHtml +="</div>";
						addHtml +="</div>";
						
						$(this).append(addHtml);
						$("#custom_private").find("select").select2(); //58057 网格字典 编辑查询方案时，下面精确查询的样式变了
						$(".edit_select_field").find("select").on("select2:open",function(e){
							$(".select2-container--default .select2-results > .select2-results__options").addClass("dict_select_item");
						});
						$(this).parent().height(160);
						$(".awsui-checkbox").check();
						$("#addContionsEdit").click(function () {// 添加查询条件
							addCondionItem(false);
							//触发条件的显示和隐藏
							//鼠标滑到查询条件上展示删除
							condelSH();
							return false;
						});
						//编辑保存
						$("#edit_save").click(function () {// 添加查询条件
							xmlTool.saveEditCondition(isDict);
							if(!itemNameTag){
								$(".editCurrent").prev().find('.condition_name').html($(".editCurrent").find("#queryName").val());
								//
								$(".editCurrent").prev().show();
								$(".editCurrent").parent().height(30);
								$(".editCurrent").html('');
								$(".editCurrent").parent().css('background', '');
								//
								$(".condition_edit_del").css("visibility","hidden");
							}
						});
						//编辑取消
						$("#edit_cancel").click(function () {
							$(".editCurrent").prev().show();
							$(".editCurrent").parent().height(30);
							$(".editCurrent").html('');
							$(".editCurrent").parent().css('background', '');
						});
						//更改背景颜色
						$(".editCurrent").parent().css('background', '#fafafa');
						
					}else {
						$(this).html('');
						$(this).prev().show();
						$(this).removeClass('editCurrent');
						$(this).parent().height(30);
						$(this).parent().css('background', '');
					}
				})
			}
		});
		
	},
	saveEditCondition :function (isDict) {
		itemNameTag = false;
		var data = {};
		var conditionItem = [];
		var editItemArr = [];
		var conditionSize = $(".edit_select_field").find("div[name^='num']").length;
		if(conditionSize <= 0 ){
			$.simpleAlert("添加[" + 查询条件 + "]", "info");
			itemNameTag = true;
			return false;
		}
		//获取每个编号
		$(".edit_select_field").find("div[name^='num']").each(function (i,item) {
			var divName = $(item).attr("name");
			var nameIndex = divName.substring(3,divName.length);
			editItemArr.push(nameIndex);
		});
		for (var i = 0; i < conditionSize; i++) {
			var json = {};
			var isContinue = true;
			if ($(".edit_select_field").find("div[name='num" + editItemArr[i] + "']").is(":hidden")) {
				continue;
			}
			var v1 = $(".edit_select_field").find("#resourceSet" + editItemArr[i]).val();
			var v2 = $(".edit_select_field").find("#compareType" + editItemArr[i]).val();
			var v3 = $(".edit_select_field").find("#compareValue" + editItemArr[i]).val();
			if (v1 == "0") {
				$.simpleAlert("[" + 查询条件 + "]" + 不允许为空, "info");
				itemNameTag = true;
				return false;
			}
			if (v3 == "") {
				$.simpleAlert("[" + 值 + "]" + 不允许为空, "info");
				itemNameTag = true;
				return false;
			}
			if (checkSymbols(v3, false, false, false, true)) {
				$.simpleAlert("[" + 值 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&;~`#<>$" + 等字符, "info", 2000);
				itemNameTag = true;
				return;
			}
			json.field = v1;
			json.op = v2;
			json.value = v3;
			json.type = $("#compareValue" + i).attr("sqlType") || 'text';
			if (v1 != undefined) {
				conditionItem.push(json);
			}
		}
		var queryName = $(".condition_edit_item").find("#queryName").val();
		if (queryName == "") {
			$.simpleAlert("[" + 查询方案名称 + "]" + 不允许为空, "info");
			itemNameTag = true;
			return ;
		}
		if (checkSymbols(queryName)) {
			$.simpleAlert("[" + 查询方案名称 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, "info", 2000);
			itemNameTag = true;
			return;
		}
		data.conditions = awsui.encode(conditionItem);
		data.share = $(".condition_edit_item").find("#share").prop("checked");
		data.queryName = queryName;
		$(".editCurrent").find("#queryName").attr('value',queryName);
		$(".editCurrent").attr('value',queryName);
		$(".editCurrent").prev().find(".condition_edit").attr('value',queryName);
		var uuId = $(".editCurrent").attr("id");
		//var currentName = $(".current").html();
		if (uuId == undefined) {
			uuId = "";
		}
		/*if (queryName != currentName) {
			uuId = "";
		}*/
		awsui.ajax.request({
			url: './jd',
			async:false,
			method: 'POST',
			dataType: "JSON",
			data: {
				sid: frmMain.sid.value,
				cmd: 'CLIENT_UI_XMLDICT_SAVE_CONDITION',
				condition: awsui.encode(data),
				appId: frmMain.appId.value,
				uuId: uuId,
				dictName: frmMain.xmlFile.value,
				isDic: isDict
			},
			success: function (r) {
				if (r.result == "ok" && r.data.name != "") {
					
					//$("#custom_private").append(r.data.name);
					$(".condition_del").on("click", function () {
						var id = $(this).attr("id");
						removeGroup(id);
						$(this).remove();
					});
					$("#custom_private").find(".condition_name").off("click").on("click", function () {
						//更改长度
						$("#search_left").width(580);
						$("#search_right").width(185);
						$("#search_right").css('background-color','#E1EEFD');//background-color: #E1EEFD;
						var id = $(this).parent().attr("id");
						var val = $(this).html();
						$(this).addClass("current");
						$("#search_right_content").show();
						$("#search_name_val").html(val +"&nbsp;&nbsp;");
						renderCondition(id, val);
						$("#queryName").val(val);
					});
				}
			}
		});
	}
};
var clientUIInit = {
	
	// 判断是否合法的UI类型
	isUIComponentSettingUI :function (displayType,name,config,title) {
	switch (displayType) {
		case '列表':
			clientUIInit.initClientCombox(name,config,title);
			return true;
		case '时间':
			clientUIInit.datepickerClientMTime(name,config,title);
			return true;
		case '日期':
			clientUIInit.initDateClientPicker(name,config,title);
			return true;
		case '日期时间':
			clientUIInit.initDateClientTimes(name,config,title);
			return true;
		case '文本':
			clientUIInit.initClientText(name,config,title);
			return true;
		case '地址簿':
			clientUIInit.initClientAddress(name,config,title);
			return true;
		case '树形数据字典':
			return true;
		default:
			return false;
	}
},
	initClientCombox :function (name,config,title) {
		var opt = {
			width : '185px',
			placeholder:title,
			allowClear: true,
			data:JSON.parse(config)
		};
		if($(".select_fields").is(":hidden")){
			$(".edit_select_field").find("#compareValue"+name).select2(opt);
		}else{
			$(".select_field").find("#compareValue"+name).select2(opt);
		}
		
	},
	datepickerClientMTime :function(name,config,title){
		if($(".select_fields").is(":hidden")){
			$(".edit_select_field").find("#compareValue"+name).datepicker({
				dateFmt: 'H:mm:ss',
				readOnly:true
			});
		}else{
			$(".select_field").find("#compareValue"+name).datepicker({
				dateFmt: 'H:mm:ss',
				readOnly:true
			});
		}
	},
	initDateClientPicker : function(name,config,title){
		if($(".select_fields").is(":hidden")){
			$(".edit_select_field").find("#compareValue"+name).datepicker({
				dateFmt:"yyyy-MM-dd",
				readOnly:true
			});
		}else{
			$(".select_field").find("#compareValue"+name).datepicker({
				dateFmt:"yyyy-MM-dd",
				readOnly:true
			});
		}
	},
	initDateClientTimes : function(name,config,title){
		if($(".select_fields").is(":hidden")){
			$(".edit_select_field").find("#compareValue"+name).datepicker({
				dateFmt:"yyyy-MM-dd HH:mm:ss",
				readOnly:true
			});
		}else{
			$(".select_field").find("#compareValue"+name).datepicker({
				dateFmt:"yyyy-MM-dd HH:mm:ss",
				readOnly:true
			});
		}
	},
	initClientText : function(name,config,title){
		if($(".select_fields").is(":hidden")){
			$(".edit_select_field").find("#compareValue"+name).on("keyup", function (e) {
			
			});
		}else {
			$(".select_field").find("#compareValue"+name).select2(opt);
		}
		
	},
	initClientAddress : function(name,config,title){
		var html = "<input type='hidden' id='address_search_edit"+name+"' value>";
		$("#compareValue" + name).append(html);
		var tempConf = JSON.parse(config);
		var defaults = {
			callback:null,
			filter: {
				addressType: tempConf.addressType, //地址簿类型
				isAdvMode: tempConf.isAdvMode, //是否启用高级模式
				isAddTeam: false,//是否 展示群组添加
				readonly: false,
				addressSetting: {
					rootDetpId: tempConf.addressSetting.rootDetpId,
					isDisplayMap: tempConf.addressSetting.isDisplayMap, // 是否显示兼职
					isMapFormat: tempConf.addressSetting.isDisplayMap, // true 回填兼职的时候，包含详细兼职信息，账户ID|兼职单位ID|兼职部门ID|兼职角色ID
					isDisplayOtherMap: false,
					layerFrom: tempConf.addressSetting.layerFrom,
					layerTo: tempConf.addressSetting.layerTo,
					range: tempConf.addressSetting.layerTo, //department:仅显示部门； role:仅显示角色；team:仅显示团队
					delimiter: tempConf.addressSetting.delimiter,
					choiceType: tempConf.addressSetting.choiceType, //single:单选; multiple:多选
					leafType: tempConf.addressSetting.leafType, //叶子节点类型,user:用户; dept:部门
					filterClass: "" //过滤事件
				},
				sourceField:tempConf.sourceField+',USERNAME',
				targetField:"address_search_edit"+name+',compareValue'+name
			},
			isClearData: true,//默认提供清空按钮
			isLiveSearch: true, // 快速搜索
			
		};
		if($(".select_fields").is(":hidden")){
			$(".edit_select_field").find("#compareValue"+name).address(defaults);
			$("#id-awsui-win-frm-2013").css('z-index','280');
			$("#searchDiv").css('z-index',290);
			window.onAddressChangeEvent = function () {
				$("#compareValue"+name).val($("#address_search_edit"+name).val());
			};
			
		}else {
			$(".select_field").find("#compareValue"+name).address(defaults);
			$("#id-awsui-win-frm-2013").css('z-index','280');
			$("#searchDiv").css('z-index',290);
			window.onAddressChangeEvent = function () {
				$("#compareValue"+name).val($("#address_search_edit"+name).val());
			};
		}
	},
	parentSearch:function (parentConfig) {
		if (parentConfig.openType == "dialog") { //对话框模式
			$("#id-awsui-win-frm-2013-frm"+parentConfig.parentBoItemName, parent.document).contents().find("#searchContent").find("#searchTitle").trigger("click");
		} else {
			$("#popbox_" + parentConfig.parentBoItemName + "_grid_frm", parent.document).contents().find("#searchContent").find("#searchTitle").trigger("click");
		}
	}

}
var UIInit = {
	treeDictionaryHelper: {
		bindClose: function (treeDom, columnId, config) {
			treeDom.data("config", config);
			var that = this;
			$("#dict_"+columnId).val($("#"+columnId).val());
			$("#searchTitle").trigger("click");
			treeDom.find(".awsui-item-del").click(function (e) {
				that.removeVal(columnId, config, $(this).attr("val"), this);
				e.stopPropagation();
				return false;
			});
		},
		clearAllVal: function (columnId, config) {
			this.removeVal(columnId, config, null, null, true);
		},
		removeVal: function (columnId, config, delVal, itemDom, clear) {
			var val = $("#" + columnId).val();
			var newVal = "", newDval = "";
			if (!clear) {
				var displayVal = $("#" + columnId + "VAL").val();
				var valarray = val.split(config.separator);
				var displayValarray = displayVal.split(config.separator);
				for (var i = 0, size_i = valarray.length; i < size_i; i++) { //查找delval
					var x = valarray[i];
					if (x == delVal) {
						valarray.splice(i, 1);
						displayValarray.splice(i, 1);
						break;
					}
				}
				newVal = valarray.length > 0 ? valarray.join(config.separator) : "";
				newDval = displayValarray.length > 0 ? displayValarray.join(config.separator) : "";
			}
			$("#" + columnId).val(newVal);
			$("#" + columnId + "VAL").val(newDval);
			$("#dict_" + columnId).val(newDval);
			if (newVal == '') {
				$("#" + columnId).parent().find(".placeholder").show();
			}
			if (config.isGrid) {
				var rowData = AWSGrid.getGrid(config.boDefName).awsGrid("getRowData", {rowIndxPage: config.rowIndxPage});
				rowData[config.boItemDefName + "_DISPLAYVALUE"] = newDval;
				AWSGrid.getGrid(config.boDefName).awsGrid("setEditData", {rowData: rowData, rowIndx: config.rowIndxPage});
			}
			//triggerChangeByBoItemName(columnId, val);
			if (clear) {
				$("#" + columnId + "dicttree").find(".awsui-item").remove();
			} else {
				$(itemDom).parent().remove();
			}
			$("#searchTitle").trigger("click");
		},
		refreshNode: function (boItemName) {
			var treeDom = $("#" + boItemName + "dicttree");
			var config = treeDom.data("config");
			var values = $("#" + boItemName).val();
			if (values == "") {
				return "";
			}
			var dvalues = $("#" + boItemName + "VAL").val();
			var valarr = values.split(config.separator);
			var dvalarr = dvalues.split(config.separator);
			var html = [];
			for (var i = 0, size_i = valarr.length; i < size_i; i++) {
				var val = valarr[i], dval = dvalarr[i];
				html.push("<div class='awsui-item' val='" + val + "'>");
				html.push("<div class='awsui-item-t'>" + dval + "</div>");
				html.push("<div val='" + val + "' class='awsui-item-del awsui-iconfont'>&#xec7b;</div></div>");
			}
			treeDom.find(".awsui-item").remove();
			treeDom.find(".placeholder").hide(); // 隐藏空值提示
			treeDom.append($(html.join("")));
			this.bindClose(treeDom, boItemName, config);
		},
		setVal: function (obj) {
			var val = obj.val, showVal = obj.showVal ? obj.showVal : val, boItemName = obj.boItemName;
			$("#" + boItemName + "VAL").val(showVal);
			$("#" + boItemName).val(val);
			this.refreshNode(boItemName);
		},
		refreshDictNode: function (boItemName) {
			var treeDom = parent.$("#" + boItemName + "dicttree");
			var config = treeDom.data("config");
			var values = parent.$("#" + boItemName).val();
			if (values == "") {
				return "";
			}
			var dvalues = parent.$("#" + boItemName + "VAL").val();
			var valarr = values.split(config.separator);
			var dvalarr = dvalues.split(config.separator);
			var html = [];
			for (var i = 0, size_i = valarr.length; i < size_i; i++) {
				var val = valarr[i], dval = dvalarr[i];
				if(dval == ""){
					dval = val;
				}
				html.push("<div class='awsui-item' val='" + val + "'>");
				html.push("<div class='awsui-item-t'>" + dval + "</div>");
				html.push("<div val='" + val + "' class='awsui-item-del  awsui-iconfont'>&#59134;</div></div>");
			}
			treeDom.find(".awsui-item").remove();
			treeDom.find(".placeholder").hide(); // 隐藏空值提示
			treeDom.append($(html.join("")));
			//this.bindClose(treeDom, boItemName, config);
		}
	}
}
