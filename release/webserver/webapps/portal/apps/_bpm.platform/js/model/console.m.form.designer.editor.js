document.write('<script type="text/javascript" src="../apps/_bpm.platform/js/model/console.m.form.designer.editor.tpl.js"></script>');
/*全局变量*/
var editor;
var isDesign = true;
var currentNode;
var currentTab;
var currentTabContainer;
var currentAcc;
var currentLogo;
var currentFieldset;
var currentFieldsetItem;
var currentSegmentLine;
var currentSegmentTr;
var currentAccWidth;
var currentHeader;
var currentHistory;
var currentQrCodeDataLink;
var tabValue = "";
var tabNode;
var currentSub;
var toolbar = "[#ToolBar]";
var codeEditor;
var javaScriptCodeEditor;
var currentFieldGrid;
//监听table 当前td元素
var currentTd;
var currentTr;
var currentLabel;
var currentBgBlock;
var currenturlFrame;
var currentTip;
var moverNode;
var preNode;
var isDraging;
var currentActionSoft;
var globalMouseDown = false;
var isSelect = true;
var divScrollTop = 0;
//定时器引用
var intervalInd = 0;
var subReport = "<input class='subReport' type='text' />";
var boDataSource;
var boDataSelectSource = [];
var currentHiddenFields = hiddenFields;
var initFormFlag = true;
var insertCellObj;
var containerFocusObj;//存储当前被选中的容器，用于快速布局定位到容器内部
var layoutColumn = 2;
var formTitle = "";
var oldFormName = "";
var currentActiveTab;
var valiateLayout = false;
var verticalLayout = false;
var updateStyle = false;//是否修改属性中的样式
/**
 * 启动加载
 */
$(document).ready(function () {
	//初始化布局
	initLayout();
	//初始化左侧事件
	initLeftEvent();
	//初始化编辑器
	initEditor();
	//初始化表单配色方案
	initColorSchemes();
	//初始化配色方案hover
	initSchemeHover();
	//初始化编辑器所有事件
	if (!isReadOnlyAppAuth) {
		registerEvent();
	} else {
		$('#dialog_logo .button.blue,#delLogo').remove();
		$('.logo_item').unbind("click");
		$('.dlg-button .button.blue,#addAdvancedBtn,.qradv-data-list-row .edit-item-op').remove();
		redisterEvent2();
		try {
			tinymce.activeEditor.getBody().setAttribute('contenteditable', false);
		} catch (e) {
		}
		$("#jsType").removeAttr("disabled").removeClass("disable");
		$("#jsType").parent().removeClass("disable");
		$("#jsType").prev().removeClass("disable");
	}
	//初始化toolbar布局
	setUseBtn();
	setTimeout(function () {
		UI.init();
	}, 800);
	//初始化校验窗口
	initCheckBox();
	//定时轮询查看按钮状态
	checkButtonState();
	$("#checkMsg").on("mouseover", function () {
		initCheckBox();
	});
	if (clientType == "mobile") {
		initMobileBg();
	}
	outOfHoverHidden();
	//监听插入行事件 渲染新增行
	getBoDataSource();
	resizeWin();
	//快速布局
	$('#containerTitle').off('keyup').on("keyup", function () {
		var item = $(("#tabItems .tabitemdiv.active a"));
		if (item.length > 0) {
			item[0].innerText = $.trim($(this).val());
		}
	});
	tabItemChange();
	//判断当前布局
	if (layoutType == 'columnOne') {
		layoutColumn = 2;
	} else if (layoutType == 'columnTwo') {
		layoutColumn = 4;
	} else if (layoutType == 'columnThree') {
		layoutColumn = 6;
	} else if (layoutType == 'columnFour') {
		layoutColumn = 8;
	}
	oldFormName = $("#formName").val();
	if (currentThemeAppId == "com.actionsoft.apps.form.theme.fieldbg") {
		$("#oneRowShow").hide();
	}
	//移動端展示二維碼
	if (clientType == "mobile") {
		getRcode();
	}
	$(".columnOpt .awsui-numberbox").css("width", '19px');
	if (isURLForm) {
		$("#toolbar-theme").hide();
	}
	$("#dateFormateSetting").off("click").on("click", function () {
		openDateFormateDlg();
	});
	$("#second").on("ifChecked", function () {
		$("#minute").check("check");
		$("#hour").check("check");
	});
	$("#minute").on("ifToggled", function () {
		if ($(this).prop("checked")) {
			$("#hour").check("check");
		} else {
			$("#second").check("uncheck");
		}
	});
	$("#hour").on("ifToggled", function () {
		if (!$(this).prop("checked")) {
			$("#minute").check("uncheck");
			$("#second").check("uncheck");
		}
	});
});

function openDateFormateDlg() {
	var parentObj = currentNode.parent();
	var dateFormate = parentObj.attr("date-formate");
	if (dateFormate) {
		if (dateFormate == "yyyy-MM-dd") {
			$("#hour,#second,#minute").check("uncheck");
		} else if (dateFormate == "yyyy-MM-dd HH") {
			$("#hour").check("check");
			$("#second,#minute").check("uncheck");
		} else if (dateFormate == "yyyy-MM-dd HH:mm") {
			$("#hour,#minute").check("check");
			$("#second").check("uncheck");
		} else if (dateFormate == "yyyy-MM-dd HH:mm:ss") {
			$("#hour,#second,#minute").check("check");
		}
	} else {
		$("#hour,#second,#minute").check("check");
	}
	var buttons = [{
		text: '取消', handler: function () { //具体要实现什么操作请自行实现
			$("#dateFormateDialog").dialog("close");
		}
	}];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: '确定', cls: "blue", handler: function () { //具体要实现什么操作请自行实现
				var formate = "yyyy-MM-dd";
				if ($("#hour").prop("checked")) {
					formate = "yyyy-MM-dd HH";
				}
				if ($("#minute").prop("checked")) {
					formate = "yyyy-MM-dd HH:mm";
				}
				if ($("#second").prop("checked")) {
					formate = "yyyy-MM-dd HH:mm:ss"
				}
				currentNode.parent().attr("date-formate", formate);
				$("#dateFormateDialog").dialog("close");
			}
		})
	}
	$("#dateFormateDialog").dialog({
		height: 200,
		buttons: buttons
	});
}

//移动端获取二维码
function getRcode() {
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		dataType: 'json',
		alert: false,
		data: {
			sid: sessionId,
			cmd: 'CONSOLE_M_FORM_DESIGN_MOBILE_PREVIEW_ERCODE',
			formDefId: formDefId
		},
		success: function (r) {
			if (r.result == "ok") {
				$("#erCodePanel #codeContennt").html('');
				var a = $("<a target='_blank'></a>");
				a.attr("href", r.data.mobileUrl);
				a.css({
					"height": "150px",
					"display": "block"
				});
				var img = $(r.data.html);
				a.append(img);
				$("#AWSFormURLQRCode").find("#QRCodeContent").html(a);
				//新版本二维码
				$("#erCodePanel #codeContennt").append(a);
			}
		}
	});
}

var tId;

function resizeWin() {
	$(window).resize(function () {
		var winH = window.innerHeight;
		var winW = window.innerWidth;
		$("#left,#tabContent,#workspace,#layout-separater").css("height", (winH - 41) + 'px');
		//初始化tree高度
		setTreeHeight();
		if (clientType == 'mobile') {
			initMobileBg();
		} else {
			$("#tabContent,#designer_ifr").css("width", (winW - 188) + 'px');
		}
		$("#head").css("width", (winW) + 'px');
		initCheckBox();
		var leftHeight = $("#left").height();
		var bottomTabHeight = $("#tabs").height();
		var designerHeight = (leftHeight - bottomTabHeight - 73);
		$("#designer_ifr").height(designerHeight);
		if (clientType == 'mobile') {
			$("#tip,#rowDiv").hide();
		}
	});
}

//取消回车键
function cancalEnter() {
	$("#designer_ifr").contents().find(".tipcontent").off("keypress").on("keypress", function (e) {
	});
}

/**设置表单 主表单和子表单上哪些按钮可以使用*/
function setUseBtn() {
	var formItemDefId = $("#formItemDefId").val();
	if (formItemDefId == "") {
		setButtonShowOrHide(true);
	} else {
		setButtonShowOrHide(false);
	}
}

//初始化字段子表tips
function initFiledGrid(id) {
	for (var i = 0; i < subGridIds.length; i++) {
		var gridId = subGridIds[i];
		//获取字段子表json对象
		if (formFiledGridArray[gridId]) {
			if (formFiledGridArray[gridId].length > 0) {
				var filedGridItem = formFiledGridArray[gridId];
				var filedFormIdItem = formFiledFormIdArray[gridId];
				if (filedGridItem) {
					for (var k = 0; k < filedGridItem.length; k++) {
						var item = filedGridItem[k];
						for (var key in item) {
							$("#subFiled" + key + "Properties").remove();
							$("#sub" + key + "Template").remove();
							$("#del" + key + "SubTemplate").remove();
							$("div[name='split']").remove();
						}
					}
				}
				if (id == gridId) {
					if (filedGridItem) {
						for (var j = 0; j < filedGridItem.length; j++) {
							var item = filedGridItem[j];
							var formItem = filedFormIdItem[j];
							for (var key in item) {
								if ($("#subFiled" + key + "Properties").length == 0) {
									var borderCss = "";
									var html = "";
									html += "<div class='split' name='split' ></div>";
									html += "<div id='subFiled" + key + "Properties' class='setting' va='" + key + "' formId='" + formItem[key] + "' name='" + item[key] + "'   title='" + 配置字段子表 + "[" + item[key] + "]' ></div>";
									html += "<div id='sub" + key + "Template' class='grid_template' va='" + key + "'  name='" + item[key] + "'  title='" + 字段子表模板 + "[" + item[key] + "]' ></div>";
									html += "<div id='del" + key + "SubTemplate' " + borderCss + " class='grid_del' va='" + key + "' name='" + item[key] + "'   title='" + 删除字段子表模板 + "[" + item[key] + "]' ></div>";
									//alert(html);
									$("#subReportTip").append(html);
									//注册事件
									$("#subFiled" + key + "Properties").off("click").on("click", function (e) {
										openConfigSubReport($(e.target).attr("va"), filedGridBoNames[$(e.target).attr("va")], $(e.target).attr("formid"));
									});
									$("#sub" + key + "Template").off("click").on("click", function (e) {
										configSubTemplate($(e.target).attr("va"), filedGridBoNames[$(e.target).attr("va")], item[$(e.target).attr("va")]);
									});
									$("#del" + key + "SubTemplate").off("click").on("click", function (e) {
										delSubGrid($(e.target).attr("va"));
									});
									gridIsExist(key, clientType, true);
								}
							}
						}
					}
				}
			}
		}
	}
}

/**控制按钮显示隐藏*/
function setButtonShowOrHide(isShow) {
	if (isShow) {
		$("#toolbar-js").show();
		$("#toolbar-basicinfo").show();
		$("#toolbar-preview").show();
	} else {
		$("#toolbar-js").hide();
		$("#toolbar-basicinfo").hide();
		$("#toolbar-preview").hide();
	}
	//URL表单下切换风格不显示
	if (isURLForm) {//支持表单风格，不做控制
		//$("#toolbar-theme").hide();
	}
}

/**绑定左侧事件*/
function initLeftEvent() {
	//初始化tree高度
	setTreeHeight();
	$(".panel_title").off("click").on("click", function (event) {
		panelClick($(this).parent());
		event.stopPropagation();
	});
	//根据当前是否是子表控制数据源管理
	var isGrid = $("#formItemDefId").val() != "" ? true : false;
	if (isGrid) {
		$("#seting").css("display", "none");
	} else {
		$("#seting").css("display", "");
	}
}

/**点击面板*/
function panelClick(obj) {
	var isClass = obj.hasClass("panel_collapsed");
	if (isClass) {
		obj.removeClass("panel_collapsed");
		setTreeHeight();
		obj.find('.ico_accordion').find('.awsui-iconfont').html("&#58886;");
	} else {
		obj.addClass("panel_collapsed");
		setTreeHeight();
		obj.find('.ico_accordion').find('.awsui-iconfont').html("&#xe7b9;");
	}
	return false;
}

/**设置数据源tree的高度*/
function setTreeHeight() {
	var left = $("#left").height();
	var panel_container = $(".panel_container:first").height();
	var panel_title = $(".panel_title").height();
	var treeHeight = left - panel_container - panel_title;
	treeHeight = treeHeight - 7;
	if (treeHeight > 0) {
		$("#panel_datasource").css("height", treeHeight);
		$("#uiTreeIframe").contents().find("#tree").height(treeHeight);
	}
}

/******************初始化******************/
/**
 *初始化布局
 */
function initLayout() {
	var headHeight = "40px";
	if (isReadOnly) {
		$("#left").css("width", "0");
		headHeight = "0px";
		$("#toolbar").hide();
	}
	options = {
		head: {
			target: "#head",
			height: headHeight
		},
		left: {
			target: "#left",
			title: "",
			dragable: false,
			width: 180,
			nogradient: false
		},
		right: {
			target: "#tabContent"
		},
		separater: {
			target: "#layout-separater",
			width: 6
		}
	};
	$("#head").width($(window).width());
	$("#container").height($(window).height());
	$("#container").layout(options);
}

/**
 *初始化右侧编辑器
 */
function initEditor() {
	var leftHeight = $("#left").height();
	var topHeight = $("#head").height();
	var bottomTabHeight = $("#tabs").height();
	var rightWidth = $(window).width() - $("#left").width() - 10;
	$("#designer").width(rightWidth);
	var designerHeight = (leftHeight - bottomTabHeight);
	$("#workspace").height(leftHeight - bottomTabHeight);
	$("#tabs").height($("#tabs").height() + 1);
	var mobileCss = "";
	if (clientType == "mobile") {
		UIStyles += "table.awsui-ux {	border: 0;	width: 100%;	white-space: nowrap;	table-layout: auto !important;	border-collapse: collapse;}";
	}
	var valid_elements = "script[language|src|async|defer|type|charset|id|name],";
	valid_elements += "link[href|rel|type|media|id|name],li[onclick|class],";
	valid_elements += "button[onclick|style|class|type|id|name],";
	valid_elements += "select[onchange|id|class|style|name],";
	valid_elements += "div[id|class|border=0|style|alt|title|width|height|align|onmouseover|onmouseout|name|tit|for|contentid|onbeforechange|onchange|onexpand|onexpand|cookie|appid|framesrc|limit],";
	valid_elements += "span[id|class|style|alt|title|width|height|align|onmouseover|onmouseout|name|tit|for|contentid|onbeforechange|onchange|onexpand|onexpand|cookie|message-type],";
	valid_elements += "a[id|class|border=0|alt|style|title|width|height|align|onmouseover|onmouseout|name|tit|for|href|onclick|target],";
	valid_elements += "img[src|id|name|style|onclick|class|title|width|height]";
	var parmlang = "";
	if (AWS_LANGUAGE == "cn") {
		parmlang = "zh_CN";
	}
	//实例化编辑器
	tinymce.init({
		selector: "textarea",
		forced_root_block: false,
		height: designerHeight - 72, //designerHeight-36,
		auto_resize: false,
		plugins: ["advlist autolink link image lists charmap print preview hr anchor pagebreak spellchecker", "searchreplace  visualblocks visualchars code fullscreen insertdatetime nonbreaking", "table tab div accordion js contextmenu directionality emoticons template textcolor paste fullpage textcolor"],
		extended_valid_elements: valid_elements,
		custom_elements: "style",
		menubar: false,
		toolbar: false,
		readonly: (isReadOnlyAppAuth ? isReadOnlyAppAuth : isReadOnly),
		fullpage_default_title: 表单设计器,
		fullpage_default_encoding: "UTF-8",
		fullpage_default_js: "../commons/js/jquery/scripts/jquery.js ../commons/js/awsui.js",
		fullpage_default_css: "../commons/css/awsui.css ../apps/_bpm.platform/css/model/console.m.form.designer.editor.inner.css",
		object_resizing: false,
		allow_html_in_named_anchor: true,
		resize: false,
		autosave_ask_before_unload: false,
		contextmenu: "cell row column | inserttable tableprops deletetable ",
		content_style: UIStyles,
		verify_html: false,
		trim_span_elements: false,
		style_formats: [{
			title: 'Bold text',
			inline: 'b'
		}, {
			title: 'Red text',
			inline: 'span',
			styles: {
				color: '#ff0000'
			}
		}, {
			title: 'Red header',
			block: 'h1',
			styles: {
				color: '#ff0000'
			}
		}, {
			title: 'Example 1',
			inline: 'span',
			classes: 'example1'
		}, {
			title: 'Example 2',
			inline: 'span',
			classes: 'example2'
		}, {
			title: 'Table styles'
		}, {
			title: 'Table row 1',
			selector: 'tr',
			classes: 'tablerow1'
		}],
		templates: [{
			title: 'Test template 1',
			content: 'Test 1'
		}, {
			title: 'Test template 2',
			content: 'Test 2'
		}],
		language: parmlang,
		init_instance_callback: "editorInitCallback",
		setup: function (ed) {
			ed.on('keyup', function (e) {
				setTabNodeAndTabValue(ed);
				//处理回车
				if (e.keyCode == 13) {
					var o = ed.selection.getSel();
				}
			});
			ed.on('keydown', function (e) {
				var container = ed.selection.getRng().commonAncestorContainer;
				if (container) {
					var parentDom = $(container).parent();
					if (parentDom.length > 0) {
						if (e.keyCode == 8) {
							//var dom=$(container);
							var isNotDel = false;
							var str = "";
							//当前光标在删除和添加按钮后
							if (($(container).text() == "" || escape($(container).text()) == "%A0" || $(container).text() == undefined) && ($(parentDom).hasClass("delbtn") || $(parentDom).hasClass("addbtn"))) {
								isNotDel = true;
							}
							parentDom.children().each(function () {
								var dom = $(this);
								var tabp = dom.hasClass("tabP");
								var text = dom.text();
								var del = tabp && (text == "");
								if (del) {
									str += "1";
								} else {
									str += "-1";
								}
							});
							if (str != "" && str.indexOf("-1") == -1) {
								isNotDel = true;
							}
							if (($(tabNode).length > 0 && $(tabNode).html() == "&nbsp;") || isNotDel) {
								return false;
							}
						}
						//处理回车
						if (e.keyCode == 13) {
							//var o = ed.selection.getSel();
							//当前光标在删除和添加按钮后添加回车
							if (($(parentDom).hasClass("delbtn") || $(parentDom).hasClass("addbtn"))) {
								return false;
							}
						}
					}
				}
			});
			ed.on('mouseup', function () {
				setTabNodeAndTabValue(ed);
			});
		}
	});
}

//设置tabvalue的值和tabNode元素
function setTabNodeAndTabValue(ed) {
	var container = ed.selection.getRng().commonAncestorContainer;
	if (container) {
		if (container.parentNode) {
			var parent = container.parentNode;
			if (parent && parent.tagName.toLowerCase() == "a") {
				if (parent.attributes["tit"]) {
					if (parent.attributes["tit"].value.indexOf("tab") > -1) {
						tabValue = ed.selection.getRng().commonAncestorContainer.nodeValue;
						tabNode = parent;
					} else {
						tabValue = "";
						tabNode = undefined;
					}
				} else {
					tabValue = "";
					tabNode = undefined;
				}
			} else {
				tabValue = "";
				tabNode = undefined;
			}
		}
	}
}

/**初始化校信息宽度*/
function initCheckBox() {
	var w = $("#tabs-panel").width() - 2;
	if (clientType == "mobile") {
		w = w + 9;
	}
	$("#checkHead").css("width", w);
	$("#checkContent").css("width", w);
	var totalWidth = $("#tabContent").parent().parent().width();
	var leftWidth = $("#tabContent").css("left").replace("px", "");
	var width = $("#tabContent").width();
	var marginRight = $("#container").css("marginRight");
	$("#checkMsg").css("right", parseInt(totalWidth) - parseInt(leftWidth) - width);
}

/********************事件************************************/
/**
 * 给每个元素注入click事件
 */
function readonlyAppFun() {
	$("#rowDiv,.readonlyAppHide").remove();
	$("#designer_ifr").contents().find("[class^=AWSUI_]").off("click").on("click", function (e) {
		$(".mce-tinymce.mce-tinymce-inline").hide();
		$("#subReportTip").hide();
		var isContainer = false; //当前是否在容器中  控制是否展示左侧移动操作等面板
		currentNode = $(this);//当前选中的节点
		currentTd = getParentByNode(currentNode);
		if (currentTd.attr("class") == "required") {
			currentTd = currentTd.parent();
		}
		currentTr = currentTd.parent();
		if ($(this).parent().hasClass('aws-form-ux-header') || currentTr.hasClass('bgBlockContent') || currentTr.hasClass('aws-form-ux-tab-item') || currentTr.hasClass("aws-form-ux-accordion-content") || currentTr.hasClass("aws-form-ux-title-table-fieldset")) {
			isContainer = true;
		}
		/*---------------设置tip   组件移动删除等tip控制展示-----------*/
		/*-------------左侧 行 操作模块展示-----------------*/
		var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
		if (currentTr.children() && (currentTr.children("td[id*='_prefix']").length > 0 || currentTr.children("td[id*='_suffix']").length > 0)) {
			//该行有组合时，最外层出现
			$("#tip").hide();
		} else {
			$("#widthNumber_div").hide();
			setTipCss(currentNode, scrollTop);
			$("#tip").show();
			if (currentNode.hasClass("system-field") && (currentNode.attr('id') == 'CREATEDATE' || currentNode.attr('id') == 'UPDATEDATE')) {
				$("#dateFormateSetting").show();
				$("#uiProperties").hide();
			} else {
				$("#dateFormateSetting").hide();
				$("#uiProperties").show();
			}
		}
		// $("#tip").show();
		/*------------------所选区域的高亮-----------------*/
		$("#designer_ifr").contents().find('.focus-Hightlight').removeClass('focus-Hightlight');
		var focusObj = $(this);
		if (focusObj.parent().hasClass("required")) {
			focusObj = focusObj.parent();
		}
		if (focusObj.parent().parent().hasClass('bgBlockContent')) {//背景块区域
			focusObj.addClass('focus-Hightlight');
		} else if (focusObj.parent().parent().hasClass('aws-form-ux-title-table-fieldset') || $(this).parent().parent().hasClass('aws-form-ux-tab-item')) {
			focusObj.parent().addClass('focus-Hightlight');
		} else if (focusObj.parent().hasClass('aws-form-ux-accordion-item')) {
			focusObj.parent().addClass('focus-Hightlight');
		} else {
			focusObj.parent().parent().children('td').addClass('focus-Hightlight');
		}
		e.stopPropagation();
	});
	//子表
	$("#designer_ifr").contents().find("[class=subReport]").off("mousedown").on("mousedown", function (e) {
		currentNode = $(this);
		var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
		//设置tip
		currentSub = $(this);
		setGridTipCss($(this), scrollTop);
		var gridType = eval("gridTypes.grid_" + currentNode.attr("id").replaceAll("-", "_"));
		if (gridType == "common" || gridType == "sheet" || gridType == "multicolumn" || gridType == "multicolumngrid") {
			$("#subTemplate").show();
			$("#userValue_span").show();
		} else {
			if (clientType == "mobile") {//如果是移动表单，那么也按照普通子表的逻辑处理
				$("#subTemplate").show();
				$("#userValue_span").show();
			} else {
				$("#subTemplate").hide();
				$("#delSubTemplate").hide();
				$("#userValue_span").hide();
			}
		}
		if ($(".placeHolder").css("display") == "none") {
			$("#subReportTip").show();
		} else {
			$("#subReportTip").hide();
		}
		setTargetNodeCss(true);
		/*-----------高亮-------------*/
		$("#designer_ifr").contents().find('.focus-Hightlight').removeClass('focus-Hightlight');
		$(this).parent().parent().parent().children('td').addClass('focus-Hightlight');
		$("#tip,#rowDiv").hide();
		e.stopPropagation();
		return false;
	});
}

function commonOpEvent() {
	//点击头部
	$("#checkHead").off("click").on("click", function () {
		var className = $("#iconExpand").attr("class");
		if (className == "expand") {
			closeCheckBox();
		} else {
			openCheckBox();
		}
	});
	//源码
	$("#toolbar-viewcode").off("click").off("click").on("click", function () {
		openCodeDialog();
	});
	//预览
	$("#toolbar-preview").off("click").on("click", function () {
		var formId = $("#formId").val();
		var win = "win_form";
		var param = "location=no,menubar=no,toolbar=no,status=no,directories=no,";
		var url = './w?sid=' + sessionId + '&cmd=CONSOLE_M_FORM_DESIGN_DISPLAY_PREVIEW&formDefId=' + formId + "&client=" + clientType;
		if (clientType == "mobile") {
			url = './w?sid=' + sessionId + '&cmd=CONSOLE_M_FORM_DESIGN_MOBILE_PREVIEW&formDefId=' + formId + "&client=" + clientType;
			param += "scrollbars=no,resizable=no,width=400,height=800,top=" + ((screen.availHeight - 800) / 2) + ",left=" + ((screen.availWidth - 400) / 2);
		} else {
			param += "scrollbars=yes,resizable=yes,width=" + (screen.availWidth - 10) + ",height=" + (screen.availHeight - 30) + ",top=0,left=0";
		}
		var wi = window.open(url, win, param);
		// wi.moveTo(0, 0);
		// wi.resizeTo(screen.availWidth, screen.availHeight);
		setTimeout(function () {
			wi.location.href = url;
		}, 200);
		return false;
	});
	$("#toolbar-hidden").off('click').on('click', function () {
		setHiddenUi();
	});
	//js脚本
	$("#toolbar-js").off("click").on("click", function () {
		//tinymce.execCommand('mceJs');
		openJavaScriptDialog();
	});
	//基本信息
	$("#toolbar-basicinfo").off("click").on("click", function () {
		openBasicinfo();
	});
	//logo管理
	$("#toolbar-logo").off("click").on("click", function () {
		openLogoManager();
	});
	//基本信息
	$("#toolbar-gridcontrol").off("click").on("click", function () {
		//openGridControl(); 应该无用了
		openFormControl();
	});
	//表单控制
	$("#toolbar-formControl").off("click").on("click", function () {
		openFormControl();
	});
	//打开背景块属性窗口
	$("#bgBlockProperties").off("click").on("click", function () {
		openBgBlockManager();
	});
	//打开分隔线属性窗口
	$("#segmentLineProperties").off("click").on("click", function () {
		openSegmentLineManager(设置标题分割线属性, "segmentLine");
	});
	//打开分隔线属性窗口
	$("#historySetting").off("click").on("click", function () {
		var width = "";
		var height = "";
		var num = 30;
		if (currentHistory) {
			width = editor.dom.getStyle(currentHistory.get(0), 'width');
			height = editor.dom.getStyle(currentHistory.get(0), 'height');
			if (currentHistory.attr('limit') != undefined) {
				num = currentHistory.attr('limit');
			}
			if (width == 'auto') {
				width = '';
			}
			if (height == 'auto') {
				height = '';
			}
		}
		$("#historyWidth").val(removePxSuffix(width));
		$("#historyHeight").val(removePxSuffix(height));
		$("#historyNum").val(num);
		$("#historySettingDlg").dialog({
			title: "设置表单留痕属性"
		});
	});
	//打开分组标题属性窗口
	$("#fieldsetProperties").off("click").on("click", function () {
		openSegmentLineManager(设置分组标题属性, 'fieldset');
	});
	//打开tipContainer属性窗口
	$("#tipContainerProperties").off("click").on("click", function () {
		openTipContainerManager();
	});
	//打开二维码数据链设置窗口
	$("#qrCodeDataLinkSetting").off("click").on("click", function () {
		openQrCodeDataLinkDlg();
	});
}

function redisterEvent2() {
	/**注册所有按钮事件**/
	commonOpEvent();
	//注册UI组件操作事件
	UIOperation();
	//注册子表操作事件
	subOperation();
	isShowCheckoutTip();
}

function registerEvent() {
	//拖动容器值目标区域
	$('#panel_layout .panel_box').off('mousedown').on('mousedown', function () {
	});
	$('#panel_layout .panel_box').off('mousemove').on('mousemove', function () {
	});
	$('#panel_layout .panel_box').off('mouseup').on('mouseup', function () {
	});
	$("#toolbar-hidden").off('click').on('click', function () {
		setHiddenUi();
	});
	$('#panel_layout .panel_box').off("click").on("click", function (e) {
		e.stopPropagation();
	});
	$('#panel_layout .panel_box').off("dblclick").on("dblclick", function (e) {
		$("#tip,#subReportTip").hide();
		insertByType($(this));
		e.stopPropagation();
	});
	/**注册所有按钮事件**/
	commonOpEvent();
	//全局属性
	$("#toolbar-properties").off("click").on("click", function () {
		tinymce.execCommand('mceDiv');
	});
	uploadFormHtml();
	//上传表单
	//$("#toolbar-upload").off("click").on("click", function() {
	//	uploadFormHtml();
	//});
	//下载表单
	$("#toolbar-download").off("click").on("click", function () {
		downloadForm();
	});
	//删除Tips
	$("#bgBlockDel").off("click").on("click", function () {
		delBgBlock();
	});
	//删除Tips
	$("#tipContainerDel").off("click").on("click", function () {
		delTips();
	});
	//注册esc
	setTimeout(function () {
		$(window).on("keydown", function (e) {
			if (e.keyCode == 27) {
				hideButtonState();
				//取消拖动事件
				if ($(".placeHolder").css('display') != 'none') {
					$(".placeHolder").hide();
					dragObj = null;
					currentTd = null;
					$("#designer_ifr").contents().find("#table_container td").removeClass('sourceFocus');
					$("#designer_ifr").contents().find(".targetFocus").removeClass('targetFocus');
				}
			}
		});
		try {
			$($("#designer_ifr").get(0).contentWindow).on("keydown", function (e) {
				if (e.keyCode == 27) {
					hideButtonState();
					//取消拖动事件
					if ($(".placeHolder").css('display') != 'none') {
						$(".placeHolder").hide();
						dragObj = null;
						currentTd = null;
						$("#designer_ifr").contents().find(".targetFocus").removeClass('targetFocus');
						$("#designer_ifr").contents().find("#table_container td").removeClass('sourceFocus');
					}
				}
			});
			//注册点击事件
			$($("#designer_ifr").get(0).contentWindow).off("click").on("click", function (e) {
				//if(e.keyCode==27){
				hideThemeAndScheme();
				FrmDialog.close();
				//}
			});
		} catch (e) {
		}
	}, 1000);
	/**添加校验按钮事件
	 $("#iconExpand").off("click").on("click", function() {
	 var className = $(this).attr("class");
	 if (className == "expand") {
	 closeCheckBox();
	 } else {
	 openCheckBox();
	 }
	 });*/
	/**添加校验按钮事件*/
	//点击头部
	// $("#checkHead").off("click").on("click", function () {
	// 	var className = $("#iconExpand").attr("class");
	// 	if (className == "expand") {
	// 		closeCheckBox();
	// 	} else {
	// 		openCheckBox();
	// 	}
	// });
	/**风格选择*/
	$("#toolbar-theme").on("click", function (e) {
		if ($("#colorschemes").is(":visible")) {
			$("#colorschemes").hide();
			$("#toolbar-scheme").removeClass("selected");
		}
		if ($("#bar_font_color").hasClass("select")) {
			$("#bar_font_color").removeClass("select");
		}
		if ($("#bar_bg_color").hasClass("select")) {
			$("#bar_bg_color").removeClass("select");
		}
		if ($("#color_picker").is(":visible")) {
			$("#color_picker").hide();
		}
		$(this).addClass("selected");
		var x = $(this).offset().left;
		var y = $(this).offset().top;
		var css = {
			left: x,
			top: y + 25
		};
		//使指定元素选中
		var obj = $(".theme_box[theme='" + currentThemeAppId + "']").next().children(".apply").children("div").children("button").get(0);
		//使指定主题选中
		var item = $(obj).parent().parent().parent().prev().children("div[name='selectThemeIcon']");
		selecteTheme(item);
		if ($("#themes").is(":hidden")) {
			$("#themes").show();
		} else {
			$("#toolbar-theme").removeClass("selected");
			$("#themes").hide();
		}
		//默认让第一列选中
		for (var i = 0; i < comboxApps.length; i++) {
			var app = comboxApps[i];
			var appData = comboxAppsData[i];
			var id = app.replaceAll("\\.", "\\\.");
			$("#" + id).val(appData.label);
			var el = getThemeEle(item);
			if (el) {
				if (con.layoutType) {
					if (con.layoutType != "") {
						var lab = getComboxAppsDatasLabel(app, layoutType);
						if (lab) {
							$("#" + id).val(lab);
						}
					}
				}
			}
		}
		$("#themes").css(css);
	});
	//方案选择
	$("#toolbar-scheme").off("click").on("click", function (e) {
		if ($("#themes").is(":visible")) {
			$("#themes").hide();
			$("#toolbar-theme").removeClass("selected");
		}
		if ($("#bar_font_color").hasClass("select")) {
			$("#bar_font_color").removeClass("select");
		}
		if ($("#bar_bg_color").hasClass("select")) {
			$("#bar_bg_color").removeClass("select");
		}
		if ($("#color_picker").is(":visible")) {
			$("#color_picker").hide();
		}
		$(this).addClass("selected");
		var x = $(this).offset().left;
		var y = $(this).offset().top;
		var css = {
			left: x,
			top: y + 25
		};
		//使指定配色方案选中
		schemeSelected(scheme);
		if ($("#colorschemes").is(":hidden")) {
			$("#colorschemes").show();
		} else {
			$("#toolbar-scheme").removeClass("selected");
			$("#colorschemes").hide();
		}
		$("#colorschemes").css(css);
		e.stopPropagation();
		return false;
	});
	$("#toolbar-scheme").on("mousedown.closeWin", function (e) {
		$("#toolbar-scheme").removeClass("selected");
		e.stopPropagation();
		return false;
	});
	$("#toolbar-theme").on("mousedown.closeWin", function (e) {
		$("#toolbar-theme").removeClass("selected");
		e.stopPropagation();
		return false;
	});
	//方案点击事件
	$(".schemeItem").off("click").on("click", function (e, isShow) {
		isSave = false;
		var obj = $(this);
		scheme = $(this).attr("schemename");
		//使指定配色方案选中
		schemeSelected(scheme);
		//var item = obj.children("div[name='selectScheme']");
		//selecteScheme(item);
		$.simpleAlert(正在应用请稍候, "loading", "no", {
			model: true
		});
		setTimeout(function () {
			var css = obj.attr("schemecss");
			var ifm = getIframeNameByClient(clientType);
			validateForm(function () {
				$("#designer_ifr").contents().find("link[href*='scheme_']").attr("href", css);
				var content = editor.getContent();
				var oldcss = content.substring(content.indexOf("id='schemeCss' href='") + 20, content.indexOf("name='schemeCss'"));
				content = content.replace(oldcss, "'" + css + "' ");
				editor.setContent(content);
				//保存更改
				saveForm(false);
				if (!isReadOnly) {
					addTipEvent();
					addTabEvent();
				}
			});
			$.mask("close");
			$.simpleAlert("close");
			//alert($("#designer_ifr").contents().find("#tinymce").length);
		}, 500);
		setTimeout(function () {
			$("#designer_ifr").contents().find("#tinymce").css("overflow", "auto");
			$("#designer_ifr").contents().find("#tinymce").attr("data-mce-style", "auto");
		}, 1000);
	});
	$(".columnOpt").off("click").on("click", function () {
		//使指定主题选中
		var item = $(this).prev().children("div[name='selectThemeIcon']");
		selecteTheme(item);
	});
	$(".theme_box").on("mouseenter", function () {
		var obj = $(this).next();
		var left = $(this).offset().left + 4;
		var top = $(this).offset().top - 28 + $("#themes").scrollTop();
		var themeTop = $("#toolbar-theme").offset().top;
		var themeLeft = $("#toolbar-theme").offset().left;
		var newLeft = left - themeLeft;
		var opacity = {
			position: "absolute",
			zIndex: 3,
			left: newLeft,
			top: top,
			backgroundImage: "url(../apps/_bpm.platform/img/model/form_designer/bg.png)"
		};
		var hid = {
			left: -1132,
			top: -10000
		};
		$(".columnOpt").css(hid);
		obj.css(opacity);
		//	$(".columnOpt").show();
	});
	$(document).on("mousedown.closeWin", function (e) {
		hideThemeAndScheme();
		e.stopPropagation();
	});
	if (isURLForm) {
		$("#seting").hide();
		$("#toolbar-formControl,#toolbar-gridcontrol,#toolbar-hidden").hide();
	} else {
		var isGrid = $("#formItemDefId").val() != "" ? true : false;
		if (!isGrid) {
			$("#seting").show();
		}
	}
	//设置数据源
	$(".seting").off("click").on("click", function (e) {
		var iframe = $("#uiTreeIframe").get(0).contentWindow;
		iframe.openDataSourceManager(e);
		return false;
	});
	$("#themes").on("mousedown.closeWin_", function (e) {
		e.stopPropagation();
		return true;
	});
	$("#colorschemes").on("mousedown.closeWin2_", function (e) {
		e.stopPropagation();
		return true;
	});
	//启动注册定时器 5秒钟轮询一次
	intervalRefresh();//关闭监听，没几个人用 zhanghf 20180426
	//设置获取编辑权是否可见
	isShowCheckoutTip();
	//添加行操作事件
	rowOperation();
	//注册UI组件操作事件
	UIOperation();
	//注册子表操作事件
	subOperation();
	//注册actionsoft操作事件
	actionsoftOperation();
	setMultiLanguage();
}

//设置多语言选中
function setMultiLanguage() {
	if (multiLanguage) {
		if (clientType == "pc") {
			$("#multiLanguage").val(multiLanguage);
			$("#multiLanguage").customSelect(multiLanguage);
		} else {
			$("#multiLanguage_div").hide();
		}
	}
}

//获取label
function getComboxAppsDatasLabel(key, value) {
	var label;
	var datas = comboxAppsDatas[key];
	for (var i = 0; i < datas.length; i++) {
		var val = datas[i].value;
		if (val == value) {
			label = datas[i].label;
			break;
		}
	}
	return label;
}

/**
 *重置按钮和窗口状态
 */
function hideButtonState() {
	try {
		hideThemeAndScheme();
		FrmDialog.close();
		$("#font_align_list").css("display", "none");
		$("#bar_font_align").removeClass("selected");
		$("#color_picker").css("display", "none");
		$("#bar_bg_color").removeClass("selected");
		$("#bar_font_color").removeClass("selected");
		$("#font_list").css("display", "none");
		$("#bar_font_family").removeClass("selected");
	} catch (e) {
	}
}

/**设置当前主题为n列*/
function setColumnToTheme(obj) {
	var options = {
		title: 提示,
		content: 设置后将覆盖原有布局样式是否确定,
		onConfirm: function () {
			isSave = false;
			autoBuildHtml(obj);
		},
		onCancel: function () {
		}
	};
	$.confirm(options);
	return false;
}

//自动生成默认布局
function autoBuildHtml(obj) {
	var inputId = $(obj).parent().prev().children("span").children("input").attr("id");
	if (inputId == undefined) {
		inputId = $(obj).parent().parent().parent().children(".apply").children("input").attr("id");
	}
	if (inputId) {
		inputId = inputId.replaceAll("\\.", "\\\.");
	}
	var column = $("#" + inputId).val();
	if (!isNaN(parseInt(column))) {
		column = getColumnType(parseInt(column));
	}
	if ($("#" + inputId).length == 0) {
		//手机表单时使用单列
		column = "columnOne";
	}
	if (column == "") {
		column = "columnOne";
	}
	var item = $(obj).parent().parent().prev().children("div[name='selectThemeIcon']");
	var themeAppId = $(obj).parent().parent().parent().parent().children("div").attr("theme");
	parent.themeAppId = themeAppId;
	currentThemeAppId = themeAppId;
	//回去布局结构  0 左右布局   1 上下布局
	var themeStructure = "horizontal";
	if ($(".themeStructure").length > 0) {
		themeStructure = $(".themeApply div[theme='" + themeAppId + "']").parent().find(".themeStructure").val()
	}
	//使指定主题选中
	selecteTheme(item);
	//设置当前主题下的内容
	setContentByTheme(themeAppId, column, function () {
		//返回指定的设备的iframe名称
		var ifm = getIframeNameByClient(clientType);
		//设置父窗口的tabsArray值
		setTabArray(ifm, themeAppId);
		setTimeout(function () {
			var ca = parent.categoryName;
			if (ca == "") {
				ca = categoryName;
			}
			var url = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_FORM_DESIGN_DISPLAY_OPEN&formDefId=" + formDefId + "&clientType=" + clientType + "&targetAppId=" + themeAppId + "&layoutType=" + column + "&isgrid=false&crateType=Bo&categoryName=" + ca + "&themeStructure=" + themeStructure;
			parent.$("iframe[index='" + ifm + "']").attr("src", encodeURI(url));
			$("#designer_ifr").contents().find("#tinymce").css("overflow", "auto");
			$("#designer_ifr").contents().find("#tinymce").attr("data-mce-style", "auto");
		}, 200);
	});
}

//返回选择的列
function getColumnType(val) {
	var col;
	if (val == 1) {
		col = "columnOne";
	} else if (val == 2) {
		col = "columnTwo";
	} else if (val == 3) {
		col = "columnThree";
	} else if (val == 4) {
		col = "columnFour";
	} else {
		col = val;
	}
	return col;
}

/**选择主题 */
function selecteTheme(item) {
	$("div[name='selectThemeIcon']").each(function () {
		var cla = $(this).hasClass("themeSelectedIconInner");
		if (item.attr('id') == $(this).attr("id")) {
			if (!cla) {
				$(this).addClass("themeSelectedIconInner");
			}
		} else {
			$(this).removeClass("themeSelectedIconInner");
		}
	});
}

function getThemeEle(item) {
	var el;
	$("div[name='selectThemeIcon']").each(function () {
		var cla = $(this).hasClass("themeSelectedIconInner");
		if (cla) {
			el = $(this);
		}
	});
	return el;
}

/**
 *隐藏风格和配色方案
 */
function hideThemeAndScheme() {
	$("#toolbar-theme").removeClass("selected");
	$("#themes").hide();
	$("#toolbar-scheme").removeClass("selected");
	$("#colorschemes").hide();
}

/**使指定的配色方案选中*/
function selecteScheme(item) {
	$("div[name='selectScheme']").each(function () {
		var cla = $(this).hasClass("schemeSelectedIconInner");
		if (item.attr('id') == $(this).attr("id")) {
			if (!cla) {
				$(this).addClass("schemeSelectedIconInner");
			}
		} else {
			$(this).removeClass("schemeSelectedIconInner");
		}
	});
}

function getSelectScheme() {
	var schemeDiv = $("div[class='schemeSelectedIconInner']");
	var selectschem = schemeDiv.attr("selectschem");
	return selectschem;
}

/**设置tabarray*/
function setTabArray(ifm, themeAppId) {
	var tabs = parent.tabArray;
	if (tabs) {
		for (var i = 0; i < tabs.length; i++) {
			var tabNameAndType = tabs[i].split("|");
			var tabName = tabNameAndType[0];
			var pageType = tabNameAndType[1];
			var cmd = tabNameAndType[2];
			var clientType = tabNameAndType[3];
			if (ifm.indexOf(pageType) > -1) {
				parent.tabArray[i] = tabName + "|" + pageType + "|" + cmd + "|" + clientType + "|" + themeAppId;
			}
		}
	}
}

/**根据表单类型返回iframe*/
function getIframeNameByClient(client) {
	var iframeName = "AWS_FormModel_Page_9";
	if (client == "mobile") {
		iframeName = "AWS_FormModel_Page_10";
	} else if (client == "tablet") {
		iframeName = "AWS_FormModel_Page_11";
	}
	return iframeName;
}

/**打开基本信息页面*/
function openBasicinfo() {
	//editor.focus();
	var url = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_FORM_DESIGN_BASEDATA_OPEN&formDefId=" + formDefId + "&client=" + clientType;
	var w = 800;
	var h = $(window).height() - 50;
	var dlg = openDialog("basicInfo", 表单属性, w, h, url, undefined, function () {
		//设置编辑器的页面宽度
		if (checkLayoutInfo(dlg)) {
			// isSave = false;
			$("#" + dlg.name()).get(0).contentWindow.setEditorValue();
			var con = $("#" + dlg.name()).contents();
			var masterval = con.find("#master").val();
			if (!validateLengthAndSpace(模型管理员, masterval)) {
				return false;
			}
			if (!validateLengthAndSpace(模型管理员, masterval, 1000, true, false)) {
				return false;
			}
			if (checkSymbols(masterval)) {
				$.simpleAlert("[" + 模型管理员 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, "info", 2000, {
					model: true
				});
				return false;
			}
			var formTitle = con.find("#formTitle").val();
			//基本验证
			if (!validateLengthAndSpace(表单名称, formTitle)) {
				return false;
			}
			if (formTitle.length > 20) {
				$.simpleAlert(表单名称长度不能超过20个字符);
				return false;
			}
			// if (!validateLengthAndSpace("表单名称", formTitle, 20)) {
			// return false;
			// }
			if (checkSymbols(formTitle)) {
				$.simpleAlert("[" + 表单名称 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符);
				return false;
			}
			if (fTitles != undefined && fTitles != "" && formTitle != "") {
				var array = eval(fTitles);
				for (var i = 0; i < array.length; i++) {
					var tit = array[i];
					if (tit != "") {
						var title = $("#formName").val();
						if (formTitle != title && tit == formTitle) {
							$.simpleAlert('[' + 表单名称 + ']' + 已存在 + '，' + 请重新输入, 'info', 2000, {
								model: true
							});
							return false;
						}
					}
				}
			}
			var contents = $("#" + FrmDialog.name()).contents();
			var url = contents.find("#formUrl").val();
			var urlHeight = contents.find("#urlHeight").val();
			if (!contents.find("#urlHeight").is(":hidden")) {
				if (urlHeight != "") {
					//验证iframe高度
					if (urlHeight.indexOf("%") > -1) {
						var tmpH = urlHeight.substring(0, urlHeight.indexOf("%"));
						if (isNaN(tmpH)) {
							$.simpleAlert(表单 + "URL" + 高度必须为数字, "info", 2000);
							return false;
						} else {
							if (tmpH < 0) {
								$.simpleAlert(表单 + "URL" + 高度必须大于等于 + "0", "info", 2000);
								return false;
							}
						}
					} else {
						if (isNaN(urlHeight)) {
							$.simpleAlert(表单 + "URL" + 高度必须为数字, "info", 2000);
							return false;
						} else {
							if (urlHeight < 0) {
								$.simpleAlert(表单 + "URL" + 高度必须大于等于 + "0", "info", 2000);
								return false;
							}
						}
					}
				} else {
					$.simpleAlert(表单 + "URL" + 高度不允许为空, "info", 2000);
					return false;
				}
			}
			var contnet = "";
			//当前在URL表单模式
			if (editor.dom.get("urlFormIframe") && url == "") {
				var options = {
					title: 提示,
					content: 当前表单链接为空将自动生成默认表单,
					onConfirm: function () {
						// isSave = false;
						saveBasicInfo(dlg);
					}
				};
				$.confirm(options);
			} else if (editor.dom.get("urlFormIframe") == undefined && url != "") {
				//当前在普通表单模式
				var options = {
					title: 提示,
					content: 当前表单设置链接将转化为链接表单,
					onConfirm: function () {
						// isSave = false;
						saveBasicInfo(dlg);
					}
				};
				$.confirm(options);
			} else {
				saveBasicInfo(dlg);
			}
		}
	});
}

/**打开基本信息页面*/
function openGridControl() {
	var w = 800;
	var h = $(window).height() - 100;

	function sssdf() {
		var w = 800;
		var h = $(window).height() - 100;
		var formId = $("#formId").val();
		var subFormId = $("#formItemDefId").val();
		var url = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_FORM_DESIGN_FORM_CONTROL_OPEN&isTool=true&formDefId=" + formId + "&formItemDefId=" + subFormId;
		$("#subReportTip").hide();
		var okbtn = subFormId == "" ? null : function () {
			saveFormControl(formId, subFormId);
		};
		openDialog("subSheetBdkz_" + subFormId, 表单规则, w, h, url, undefined, okbtn);
		$("div.dialog-wrap.dlg-content").height($("div.dialog-wrap.dlg-content").height() - 2);
		try {
			event.stopPropagation();
		} catch (e) {
		}
		$("div[tit='interactionStyle']").height($(window).height() - 10);
	}

	FrmDialog.open({
		title: 表单控制,
		width: 800,
		height: h,
		url: "./w",
		data: {
			sid: sessionId,
			cmd: 'CONSOLE_M_FORM_DESIGN_FORM_CONTROL_OPEN',
			formItemDefId: "",
			formDefId: formDefId
		},
		buttons: [{
			text: 确定,
			cls: "blue",
			handler: function () {
				// isSave = false;
				var formControl = $("#" + FrmDialog.name())[0].contentWindow;
				var controlConfig = formControl.GenCode();
				//awsui.encode(gridControl);
				if (controlConfig == "") {
					return false;
				}
				var json = awsui.decode(controlConfig);
				var params = {};
				params.sid = sessionId;
				params.cmd = "CONSOLE_M_FORM_DESIGN_STORE_SAVE";
				params.formItemDefId = formControl.$("#formItemDefId").val();
				params.formDefId = formDefId;
				params.gridControl = awsui.encode(json.gridControl);
				params.icon = json.icon;
				disableAll();
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					data: params,
					dataType: "json",
					alert: false,
					success: function (r) {
						$.simpleAlert(r.msg, r.result, 2000, {
							callback: function () {
								enableAll();
								FrmDialog.close();
							}
						});
					}
				});
			}
		}, {
			text: 取消,
			handler: function () {
				FrmDialog.close();
			}
		}]
	});
}

/**验证布局信息*/
function checkLayoutInfo(dlg) {
	var con = $("#" + dlg.name()).contents();
	var width = con.find("#width").val();
	var heigth = con.find("#heigth").val();
	var paddingLeft = con.find("#paddingLeft").val();
	var paddingRight = con.find("#paddingRight").val();
	var paddingTop = con.find("#paddingTop").val();
	var paddingBottom = con.find("#paddingBottom").val();
	var marginLeft = con.find("#marginLeft").val();
	var marginRight = con.find("#marginRight").val();
	var marginTop = con.find("#marginTop").val();
	var marginBottom = con.find("#marginBottom").val();
	return checkValue(con.find("#width")) && checkValue(con.find("#height")) && checkValue(con.find("#paddingLeft")) && checkValue(con.find("#paddingRight")) && checkValue(con.find("#paddingTop")) && checkValue(con.find("#paddingBottom")) && checkValue(con.find("#marginLeft")) && checkValue(con.find("#marginRight")) && checkValue(con.find("#marginTop")) && checkValue(con.find("#marginBottom"));
}

/**检测值*/
function checkValue(obj) {
	var v = obj.val();
	if (v != "") {
		if (isNaN(v)) {
			parent.$.simpleAlert(请输入数字, "info", 2000);
			obj.addClass("error");
			return false;
		} else {
			obj.removeClass("error");
			return true;
		}
	}
	return true;
}

/**保存表单信息**/
function saveBasicInfo(dlg) {
	var ca = parent.categoryName;
	if (ca == "") {
		ca = categoryName;
	}
	var formId = $("#formId").val();
	var contents = $("#" + FrmDialog.name()).contents();
	var formTitle = contents.find("#formTitle").val();
	var groupName = contents.find("#groupName").val();
	var master = contents.find("#createUserText").html();
	var url = contents.find("#formUrl").val();
	htmlName = ca + "-" + formTitle + ".htm";
	if (url == "") {
		$("#seting").show();
	} else {
		$("#seting").hide();
	}
	var urlHeight = contents.find("#urlHeight").val();
	var isSupport = false;
	//isSupport=$("#isSupport").attr("checked");
	parent.$("#layer1").html(groupName);
	parent.$("#layer2").html(formTitle);
	try {
		parent.parent.bmtabs.setTitle(formId, '<img src="../commons/img/model/biz/form16.png" width="16"> ' + formTitle);
	} catch (e) {
	}
	//同时修改表单设计器中的标题
	if (oldFormName != formTitle && $("#designer_ifr").contents().find("#aws-form-title").length > 0) {
		var titleContent = $("#designer_ifr").contents().find("#aws-form-title").html();
		$("#designer_ifr").contents().find("#aws-form-title").html(titleContent.replace(oldFormName, formTitle));
	}
	isSupport = contents.find('#isSupport').is(":checked");
	var currentTemp = groupName + "-" + formTitle;
	if (clientType == 'mobile') {
		currentTemp += "_m.htm";
	} else {
		currentTemp += ".htm";
	}
	if (htmlName != currentTemp) {
		htmlName = currentTemp
	}
	var params = {};
	params.sid = sessionId;
	params.cmd = "CONSOLE_M_FORM_DESIGN_BASEDATA_SAVE";
	params.formDefId = formId;
	params.formTitle = formTitle;
	params.groupName = groupName;
	params.master = master;
	params.isSupport = isSupport;
	params.url = url;
	params.client = clientType;
	params.urlHeight = urlHeight;
	params.isManaged = contents.find("#managed").prop("checked");
	awsui.ajax.request({
		url: "./jd",
		method: "POST",
		data: params,
		alert: false,
		success: function (r) {
			var data = r.data;
			var result = r.result;
			var msg = r.msg + (r.data.desc ? "\n" + r.data.desc : "");
			var dom = editor.dom.get("title");
			var newURL = data.newURL;
			if (result == "ok") {
				editor.dom.setHTML(dom, formTitle);
				//判断是否修改了模型分类或者表单标题
				var saveMsg = false;
				if (groupName == ca || oldFormName != formTitle) {
					saveMsg = true;
				}
				if (updateStyle) {
					parent.$.simpleAlert(保存成功 + "," + 关闭后请保存表单, result, 2000);
				} else if (saveMsg) {
					parent.$.simpleAlert(保存成功, result, 2000);
				}
				oldFormName = formTitle;
				FrmDialog.close();
				if (editor.dom.get("urlFormIframe")) {
					//只要当前表单URL不为空则自动生成URL表单
					editor.dom.setAttrib(editor.dom.get("urlFormIframe"), "style", "width:100%;height:" + urlHeight);
					$(editor.dom.get("urlFormIframe")).parent().removeAttr("style");
					if (urlHeight == '100%') {
						var h = $("#designer_ifr").innerHeight() - 118;
						if (clientType == 'mobile') {
							h = h - 16;
						}
						$(editor.dom.get("urlFormIframe")).parent().height(h);
					}
				}
				if (url != "") {
					if (editor.dom.get("urlFormIframe")) {
						editor.dom.setAttrib(editor.dom.get("urlFormIframe"), "src", newURL);
					} else {
						//自动生成新的URL表单
						autoBuildFormHtml(clientType, htmlName, currentThemeAppId, function () {
							saveForm(false, undefined, true);
							isURLForm = true;
							$("#toolbar-theme").hide();
							setTimeout(function () {
								resetInfoConsole();
							}, 1000);
						}, true, false);
					}
				} else if (editor.dom.get("urlFormIframe")) {//当前已经在URL表单模式下
					//自动生成一个默认的表单样式
					//获取平台默认风格触发自动生成
					var appDiv = $("div[class='apply']").first();
					var btn = appDiv.children("div").children("button");
					autoBuildHtml(btn);
					isURLForm = false;
					$("#toolbar-theme").show();
				} else {
					$("#toolbar-theme").show();
				}
				try {
					parent.parent.refreshNavAndList();
				} catch (e) {
				}
				try {
					parent.refreshNavAndList();
				} catch (e) {
				}
				var formNotify = r.data.formNotify;
				if (formNotify != undefined) {
					$.notification({
						title: formNotify.title,
						description: formNotify.description,
						icon: "&#xe75e;",
						delay: 20000,
						fontSize: 45
					});
				}
			} else {
				var isManagedError = false;
				if (r.data.desc == 模型受管操作被拒绝) {
					isManagedError = true;
				}
				var callback = function () {
				};
				if (isManagedError) {
					callback = function () {
						refreshDesigner();
					};
				}
				parent.$.simpleAlert(msg, result, 2000, {model: true, callback: callback});
			}
		},
		error: function (r) {
			//alert("server exception!");
		}
	});
}

/**下载表单*/
function downloadForm() {
	var url = encodeURI("./w?sid=" + sessionId + "&cmd=CONSOLE_M_FORM_DESIGN_DISPLAY_FORMMODEL_DOWN&modelName=" + htmlName + "&appId=" + appId);
	var width = 600;
	var height = 250;
	var css = {
		width: (width) + "px",
		height: (height) + "px"
	};
	var css2 = {
		height: (height - 90) + "px"
	};
	$("#dialog_downloadForm").css(css);
	$("#dialog_downloadForm_area").css(css2);
	var iframe = "<iframe frameborder=0 width=100% height=100%  src=" + url + "></iframe>";
	$("#dialog_downloadForm_area").html($(iframe));
	$("#dialog_downloadForm").dialog({
		title: 下载表单,
		url: url,
		onClose: function () {
			document.getElementById("dialog_code_area").innerHTML = "";
			return true;
		}
	});
}

/**上传表单*/
function uploadFormHtml() {
	$("#toolbar-upload").upfile({
		sid: sessionId,
		appId: appId,
		groupValue: "TemplateUp",
		fileValue: "FormDesigner",
		filesToFilter: [[表单模板文件 + " (*.htm)", "*.htm"]],
		repositoryName: "!appresource",
		add: function (e, data) {
			var name = data.files[0].name;
			if (!name.endWith(".htm")) {
				try {
					parent.parent.$.simpleAlert(请上传 + ".htm" + 文件, "info", 2000);
				} catch (e) {
					parent.$.simpleAlert(请上传 + ".htm" + 文件, "info", 2000);
				}
				return false;
			}
		},
		done: function (e, data) {
			isSave = false;
			var name = data.files[0].name;
			updateFormItem(name);
		}
	});
}

/**使指定配色方案选中*/
function schemeSelected(scheme) {
	//使指定配色方案选中
	var item = $("div[selectSchem='" + scheme + "']");
	selecteScheme(item);
}

/**上传后更新对应的表单项*/
function updateFormItem(uploadHtml) {
	isSave = false;
	var params = {};
	params.sid = sessionId;
	params.cmd = "CONSOLE_M_FORM_DESIGN_GET_UPLOAD_CONTENT";
	params.formDefId = $("#formId").val();
	params.formItemDefId = $("#formItemDefId").val();
	params.clientType = clientType;
	params.uploadHtmlName = uploadHtml;
	//返回要要上传的文件内容
	formUtil.doAjax(params, function (r) {
		//用做设计器显示
		var analysiScontent = r.data.analysiScontent;
		//获取当前表单的配色方案
		var scheme = r.data.scheme;
		//用做校验
		var content = r.data.content;
		awsui.MessageBox.confirm(提示, 是否应用模板 + "【" + uploadHtml + "】?", function () {
			$.simpleAlert(正在加载请稍候, "loading", "no", {
				model: true
			});
			var parames = {};
			parames.sid = sessionId;
			parames.cmd = "CONSOLE_M_FORM_DESIGN_SAVE_UPLOAD_CONTENT";
			parames.formDefId = $("#formId").val();
			parames.formItemDefId = $("#formItemDefId").val();
			parames.clientType = clientType;
			parames.uploadHtmlName = uploadHtml;
			parames.content = content;
			parames.scheme = scheme;
			//保存至子表项中
			formUtil.doAjax(parames, function (r) {
				//异步请求 得到结果放入设计器 并且重新给con.content 赋值
				analysiScontent = getNewContent(analysiScontent);
				tinymce.execCommand('mcesetcontent', false, analysiScontent);
				con.content = analysiScontent;
				validateForm();
				//window.location=window.location;
				// 重新校验表单
				//关闭遮罩
				$.mask("close");
				$.simpleAlert("close");
				$.simpleAlert(r.msg, r.result, 2000);
				//因为需要重新渲染所以需要  刷新一下
				window.location = window.location;
			}, "json", "./jd");
		});
	}, "json", "./jd");
}

/**事件切换动作*/
function changeSelectValue() {
	var jsType = $("#jsType").val();
	var js = getBodyJSByType(jsType);
	javaScriptCodeEditor.setValue(js);
}

/**添加tab*/
function addTab() {
	isSave = false;
	var obj = currentTab;
	var parentObj = obj.parent();
	var tabCount = parentObj.children("a").length;
	var currentTit = currentTab.attr('tit');
	var tabTitle = "&nbsp;" + 新页签;
	if (tabCount > 0) {
		tabTitle += parseInt(tabCount) - 2;
	}
	var uuid = getUUID();
	var newTab = '<a border="0" tit="tab_' + uuid + '">' + tabTitle + '</a>';
	var newTabContent = '<div border="0" style="padding: 20px;" class="aws-form-ux-tab-item tab-display" tit="tab_' + uuid + '"><p class="tabP">' + tabTitle + '</p></div>';
	//添加新页签
	$(newTab).insertAfter(obj);
	//添加底部
	parentObj.next().find("div[tit=" + currentTit + "]").after(newTabContent);
	if (parentObj.find("a").length > 0) {
		$(obj).next().show();
	}
	if (!isReadOnly) {
		addTipEvent();
	}
	checkTextChange();
	//判断当前tab是否有滑动箭头 兼容历史数据
	if (parentObj.find("span.formtab_prev").length == 0) {
		parentObj.append("<span class='formtab_next hide'></span>");
		parentObj.prepend("<span class='formtab_prev hide'></span>");
	}
	formShowOrHideArrow(parentObj);
	tabSliderFun();
}

/*tab滑动事件*/
function tabSliderFun() {
	var content = $("#designer_ifr").contents();
	content.find(".formtab_next").off("click").on("click", function () {
		currentActiveTab = $(this).parent();
		var a = $(this).parent().find("a");
		var lastA = $(this).parent().find("a:last");
		if ($(this).hasClass("hide") || a.is(":animated")) {
			return;
		}
		var lw = lastA.get(0).offsetLeft;
		var maxW = lw + lastA.outerWidth() - $(this).parent().width(); // 最大偏移量
		var temp = maxW < 100 ? maxW : 100; // 偏移量
		a.animate({
			left: "-=" + temp
		}, 200);
		setTimeout(function () {
			formShowOrHideArrow(currentActiveTab);
		}, 200);
	});
	content.find(".formtab_prev").off("click").on("click", function () {
		currentActiveTab = $(this).parent();
		var a = $(this).parent().find("a");
		var firstA = $(this).parent().find("a:first");
		if ($(this).hasClass("hide") || a.is(":animated")) {
			return;
		}
		var left = Math.abs(parseInt(firstA.css("left")));
		if (isNaN(left)) {
			left = 0;
		}
		var temp = left < 100 ? left : 100; // 偏移量
		a.animate({
			left: "+=" + temp
		}, 200);
		setTimeout(function () {
			formShowOrHideArrow(currentActiveTab);
		}, 200);
	});
}

/**
 * 隐藏或者显示箭头
 * @param tabId
 */
function formShowOrHideArrow(tabObj) {
	var tabs = $(tabObj);
	var prev = tabs.find(".formtab_prev");
	var next = tabs.find(".formtab_next");
	var left = parseInt(tabs.find("a:first").css("left")); // 向左偏移量
	if (isNaN(left)) {
		left = 0;
	}
	var w = tabs.width(); // 容器宽度
	var aw = formGetTabSumWidth(tabObj); // 内容总宽度
	if (w < aw) {
		if (aw + left > w) {
			prev.removeClass("hide");
		} else if (!prev.hasClass("hide")) {
			prev.addClass("hide");
		}
		if (left < 0) {
			next.removeClass("hide");
		} else if (left >= 0) {
			next.addClass("hide");
		}
	} else {
		tabs.find("span").addClass("hide");
	}
};

/**
 * 计算tabs宽度
 * @param tabId
 * @returns {number}
 */
function formGetTabSumWidth(tabObj) {
	var tabs = tabObj;
	var aw = 0;
	tabs.find("a").each(function () {
		aw += $(this).outerWidth();
	});
	return aw;
}

/**删除 tab*/
function delTab(obj) {
	isSave = false;
	var obj = currentTab;
	currentActiveTab = $(obj).parent();
	if ($(obj).parent().find("a").length == 1) {
		delContainerCommon($(obj).parent().parent(), "false");
		$(obj).parent().parent().remove();
	} else {
		var tit = obj.attr("tit");
		if (tit) {
			delContainerCommon($(obj).parent().next().find("div[tit='" + tit + "']"), "false");
			$(obj).parent().next().find("div[tit='" + tit + "']").remove();
		}
		currentTab.remove();
	}
	$("#tabtip").hide();
	//判断当前tab是否有滑动箭头 兼容历史数据
	if (currentActiveTab.find("span.formtab_prev").length == 0) {
		currentActiveTab.append("<span class='formtab_next hide'></span>");
		currentActiveTab.prepend("<span class='formtab_prev hide'></span>");
	}
	formShowOrHideArrow(currentActiveTab);
	tabSliderFun();
}

/**添加tab页中按钮事件**/
function addTabEvent() {
	var content = $("#designer_ifr").contents();
	content.find(".addbtn").off("click").on("click", function (e) {
		isSave = false;
		addTab($(this));
		checkTextChange()
	});
	content.find(".delbtn").off("click").on("click", function (e) {
		isSave = false;
		delTab($(this));
	});
}

/**添加手风琴项**/
function addAccItem() {
	isSave = false;
	var uuid = getUUID();
	var newAcc = "<a class='aws-form-ux-accordion-title' border='0'  tit='' for='accordion_title_" + uuid + "'>" + 新标题 + "</a><div  class='aws-form-ux-accordion-content' border='0'><div border='0' for='accordion_title_" + uuid + "' style='margin: 10px;'>" + 新内容 + "</div></div>";
	currentAcc.next().after($(newAcc));
	if (!isReadOnly) {
		addTipEvent();
	}
	$("#accWidthTip").hide();
	checkTextChange();
}

/**删除手风琴项**/
function deleteAccItem() {
	isSave = false;
	delContainerCommon(currentAcc.next(), "false");
	if (currentAcc.parent().children("a").length == 1) {
		currentAcc.parent().parent().next("script").remove();
		currentAcc.parent().parent().remove();
	} else {
		currentAcc.next().remove();
		currentAcc.remove();
	}
	$("#acctip").hide();
}

/**更新标题**/
function updateAccTitle() {
	//tinymce.execCommand('mceAccordion');
	var title = getAccTitle();
	$("#update_acc_title").dialog({
		title: 修改标题
	});
	$("#accTitle").val(title);
}

function saveAccTitle() {
	editor.undoManager.transact(function () {
		if ($("#accTitle").val().trim() == "") {
			try {
				parent.parent.$.simpleAlert(输入手风琴标题, "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(输入手风琴标题, "info", 2000);
			}
			return;
		}
		setAccTitle($("#accTitle").val());
		//editor.focus();
		$('#update_acc_title').dialog('close');
	});
}

function resetCls() {
	$("#designer_ifr").contents().find('.focus-Hightlight').removeClass('focus-Hightlight');
	$("#designer_ifr").contents().find('.targetFocus').removeClass('targetFocus');
	$("#designer_ifr").contents().find('.sourceFocus').removeClass('sourceFocus');
	$("#designer_ifr").contents().find('.panelHighlight').removeClass('panelHighlight');
	$("#designer_ifr").contents().find('.highTd').removeClass('highTd');
}

//组件click事件  行获取焦点事件
function onfocusTr() {
	$("#designer_ifr").contents().find("input").focus(function (event) {
		$(this).attr("readOnly", "readOnly");
		return false;
	});
	$("#designer_ifr").contents().find("input").blur(function (event) {
		$("#designer_ifr").contents().find("input[readonly]").removeAttr('readonly');
		$(this).removeAttr("readOnly");
		return false;
	});
	$("#designer_ifr").contents().find("[class^=AWSUI_]").off("click").on("click", function (e) {
		$(".mce-tinymce.mce-tinymce-inline").hide();
		$("#subReportTip").hide();
		var isContainer = false; //当前是否在容器中  控制是否展示左侧移动操作等面板
		currentNode = $(this);//当前选中的节点
		currentTd = getParentByNode(currentNode);
		if (currentTd.attr("class") == "required") {
			currentTd = currentTd.parent();
		}
		currentTr = currentTd.parent();
		if ($(this).parent().hasClass('aws-form-ux-header') || currentTr.hasClass('bgBlockContent') || currentTr.hasClass('aws-form-ux-tab-item') || currentTr.hasClass("aws-form-ux-accordion-content") || currentTr.hasClass("aws-form-ux-title-table-fieldset")) {
			isContainer = true;
		}
		/*---------------设置tip   组件移动删除等tip控制展示-----------*/
		/*-------------左侧 行 操作模块展示-----------------*/
		var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
		if (currentTr.children() && (currentTr.children("td[id*='_prefix']").length > 0 || currentTr.children("td[id*='_suffix']").length > 0)) {
			//该行有组合时，最外层出现
			$("#rowDiv").hide();
			var tmpTd = getParentByNode(currentTd);
			tmpTd = tmpTd.parent().parent().parent().parent().parent().parent().parent();
			var num = 0;
			tmpTd.children("table[class*='groupTable']").children().children().children().each(function (index) {
				//组件内部td
				var innerTd = $(this);
				var uiNode = innerTd.find("input");
				if (uiNode.length > 0) {
					initUiTip(uiNode, currentNode, num * 25);
					num++;
				}
				$("#rowDiv").hide();
			});
			$("#tip").hide();
		} else {
			$("#widthNumber_div").hide();
			if (isContainer) {
				$("#rowDiv").hide();
			} else {
				setRowTipCss(currentTr, scrollTop, e);
				$("#rowDiv").show();
			}
			setTipCss(currentNode, scrollTop);
			if (clientType != "mobile") {
				if (currentTd[0].nodeName == "TD") {
					$("#oneRowShow").show();
					var newColNum = layoutColumn;
					var colgroup = currentTr.parent().prev();
					if (colgroup.length > 0 && colgroup[0].nodeName == "COLGROUP") {
						if (colgroup.children().length == 2) {
							if (currentTr.children("td").length == 2) {
								$("#oneRowShow").hide();
							} else {
								$("#oneRowShow").show();
							}
						} else if (colgroup.children().length > layoutColumn) {
							newColNum = colgroup.children().length;
						}
					}
					if (currentTr.children("td").length <= 2 && newColNum > 2) {
						$("#oneRowShow").attr("title", 拆分列);
					} else if (newColNum > 2) {
						$("#oneRowShow").attr("title", 合并列);
					}
				} else {
					$("#oneRowShow").hide();
				}
			}
			$("#tip").show();
			if (currentNode.hasClass("system-field")) {
				$("#uiProperties,#hidden_ui,#oneRowShow").hide();
			} else {
				$("#uiProperties,#hidden_ui,#oneRowShow").show();
			}
			if (currentNode.hasClass("system-field") && (currentNode.attr('id') == 'CREATEDATE' || currentNode.attr('id') == 'UPDATEDATE')) {
				$("#dateFormateSetting").show();
			} else {
				$("#dateFormateSetting").hide();
			}
		}
		// $("#tip").show();
		/*------------------所选区域的高亮-----------------*/
		$("#designer_ifr").contents().find('.focus-Hightlight').removeClass('focus-Hightlight');
		var focusObj = $(this);
		if (focusObj.parent().hasClass("required")) {
			focusObj = focusObj.parent();
		}
		if (focusObj.parent().parent().hasClass('bgBlockContent')) {//背景块区域
			focusObj.addClass('focus-Hightlight');
		} else if (focusObj.parent().parent().hasClass('aws-form-ux-title-table-fieldset') || $(this).parent().parent().hasClass('aws-form-ux-tab-item')) {
			focusObj.parent().addClass('focus-Hightlight');
		} else if (focusObj.parent().hasClass('aws-form-ux-accordion-item')) {
			focusObj.parent().addClass('focus-Hightlight');
		} else {
			focusObj.parent().parent().children('td').addClass('focus-Hightlight');
		}
		e.stopPropagation();
	});
	$("#designer_ifr").contents().find("#table_container td,#aws-form-maintable td").off('click').on('click', function (e) {
		// currentNode = $(this);//当前选中的节点
		currentTd = $(this);
		currentTr = currentTd.parent();
		if (currentTd.hasClass('aws-form-ux-gridbg')) {//向子表所在行插入容器
			containerFocusObj = currentTd;
		}
		$("#designer_ifr").contents().find('.focus-Hightlight').removeClass('focus-Hightlight');
		if (currentTr.children() && (currentTr.children("td[id*='_prefix']").length > 0 || currentTr.children("td[id*='_suffix']").length > 0)) {
			//组合
			currentTr = currentTr.parent().parent().parent().parent().parent().parent().parent().parent();
			currentTr.children('td').addClass('focus-Hightlight');
			var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
			setRowTipCss(currentTr, scrollTop, e);
			$("#rowDiv").show();
		} else {
			var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
			/*-------------左侧 行 操作模块展示-----------------*/
			if ($(this).parent().attr("id") == "tr_ui") {
				$("#rowDiv").hide();
			} else {
				setRowTipCss(currentTr, scrollTop, e);
				$("#rowDiv").show();
			}
			/*-----------高亮-------------*/
			$(this).parent().children('td').addClass('focus-Hightlight');
		}
		$("#tip").hide();//隐藏组件tip
		e.stopPropagation();
		return false;
	});
	$("#designer_ifr").contents().find(".bgBlockContent p,.aws-form-ux-tab-item .tabP,.aws-form-ux-title-table-fieldset p,.aws-form-ux-accordion-item,#aws-form-title,.aws-form-ux-actionsoft,.form-segmenting-line").off('click').on('click', function (e) {
		$("#designer_ifr").contents().find('.focus-Hightlight').removeClass('focus-Hightlight');
		if ($(this).hasClass("form-segmenting-line")) {
			$(this).children().addClass('focus-Hightlight');
		} else {
			$(this).addClass('focus-Hightlight');
		}
		$("#rowDiv,#tip").hide();
		$("#subReportTip").hide();
		//更新选中容器文本域 用于快速布局操作对象
		if ($(this)[0].id != 'aws-form-title') {
			if ($(this).hasClass('form-segmenting-line')) {
				containerFocusObj = $($(this).find('.segment-content p')[0]);
			} else {
				containerFocusObj = $($(this)[0]);
			}
		}
		e.stopPropagation();
	});
	$("#designer_ifr").contents().find('.bgBlock').off('click').on('click', function () {
		containerFocusObj = $($(this).find('.bgBlockContent p'));
	});
	$("#designer_ifr").contents().find('.container_title').off('click').on('click', function (e) {
		$("#designer_ifr").contents().find('.focus-Hightlight').removeClass('focus-Hightlight');
		$(this).addClass('focus-Hightlight');
		$("#rowDiv,#tip").hide();
		$("#subReportTip").hide();
		e.stopPropagation();
	});
	$("#designer_ifr").contents().off('click').on('click', function (e) {
		$("#designer_ifr").contents().find('.focus-Hightlight').removeClass('focus-Hightlight');
		e.stopPropagation();
	});
	$("#uiTreeIframe").contents().off('click').on('click', function (e) {
		$("#designer_ifr").contents().find('.focus-Hightlight').removeClass('focus-Hightlight');
		e.stopPropagation();
	});
	$(document).off('click').on('click', function (e) {
		// $("#designer_ifr").contents().find('.focus-Hightlight').removeClass('focus-Hightlight');
		e.stopPropagation();
	});
}

function onMouseOverTr() {//最外层表格忽略  避免删除主表单  标题等 aws-form-maintable table_container
	$("#designer_ifr").contents().find("#table_container tr").off("mouseover").on("mouseover", function (e) {
	});
}

/**添加tip事件**/
function addTipEvent() {
	//计算滚动时tip高度的控制
	$($("#designer_ifr").get(0).contentWindow).scroll(function (e) {
		var scrollTop = $(this).scrollTop();
		setTipCss(currentNode, scrollTop);
		setRowTipCss(currentTd, scrollTop, e);
		setTabTipCss(currentTab, scrollTop);
		setBgBlockTipCss(currentTab, scrollTop);
		try {
			setAccTipCss(currentAcc, scrollTop);
		} catch (e) {
		}
		try {
			setAccWidthTipCss(currentAccWidth, scrollTop, 'accWidthTip');
		} catch (e) {
		}
		try {
			setAccWidthTipCss(currentFieldset, scrollTop, 'fieldsetParentTip');
			setAccWidthTipCss(currentFieldsetItem, scrollTop, 'fieldsetDelTip');
			setAccWidthTipCss(currentSegmentLine, scrollTop, "segmentLineTip");
			setAccWidthTipCss(currentSegmentTr, scrollTop, "segmentTrTip");
			setAccWidthTipCss(currenturlFrame, scrollTop, 'urlFrameTip');
		} catch (e) {
		}
		setGridTipCss(currentSub, scrollTop);
		//setGridFiledTipCss(currentFieldGrid, scrollTop);
		setActionSoftTipCss(currentActionSoft, scrollTop);
	});
	$("#tabContent").scroll(function (e) {
		divScrollTop = $(this).scrollTop();
	});
	//添加组件的mouseover事件
	onMouseOverUI();
	//容器添加事件 鼠标悬浮式样式高亮
	onMouseOverTabContainer();
	onMouseOverAccordionContainer();
	onMouseOverFieldsetContainer();
	onMouseOverSegmentLine();
	onMouseOverSegmentTr();
	onMouseOverHiddenContainer();
	onMouseOverHeader();
	onMouseOverHistory();
	onMouseOverHeaderTitle();
	onMouseOverNewContent();
	onMouseOverQrcodeDataLink();
	//注册所有Td
	onMouseOverTd();
	//监听所有tr
	checkTextChange();
	if (!isReadOnlyAppAuth) {
		onMouseOverTr();
		onfocusTr();
	} else {
		$("#designer_ifr").contents().find("input").attr("readonly", "readonly");
	}
	tabSliderFun();
	//拖拽至容器
	dragToContainer();
	$("#designer_ifr").contents().find("#aws-form-title").focus(function () {
		var value = $(this)[0].innerText;
		$(this).blur(function () {
			if (value != $(this)[0].innerText) {
				isSave = false;
			}
		});
	});
	//注册所有lable
	$("#designer_ifr").contents().find("#table_container label").off("mouseover").on("mouseover", function (e) {
		currentLabel = $(this);
	});
	//设置tab tip
	$("#designer_ifr").contents().find(".aws-form-ux-tab").children("a").off("mouseover").on("mouseover", function (e) {
		currentTab = $(this);
		var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
		//设置tabtip
		setTabTipCss($(this), scrollTop);
		$("#tabtip").show();
		e.stopPropagation();
		return false;
	});
	//设置bgBlock tip
	$("#designer_ifr").contents().find(".bgBlock").off("mouseover").on("mouseover", function (e) {
		currentBgBlock = $(this);
		var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
		//设置tabtip
		setBgBlockTipCss($(this), scrollTop);
		$("#bgBlockTip").show();
		isDraging = (!($(".placeHolder").css("display") == "none"));
		if (isDraging) {
			$("#designer_ifr").contents().find("#table_container td").removeClass('targetFocus');
			$("#designer_ifr").contents().find('.targetFocus').removeClass('targetFocus');
			currentBgBlock.removeClass('targetFocus').addClass('targetFocus');
		}
		e.stopPropagation();
		return false;
	});
	//设置urlFrame tip
	$("#designer_ifr").contents().find(".urlFrameContainer").off("mouseover").on("mouseover", function (e) {
		currenturlFrame = $(this);
		var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
		//设置tabtip
		setAccWidthTipCss(currenturlFrame, scrollTop, 'urlFrameTip');
		$("#urlFrameTip").show();
		e.stopPropagation();
		return false;
	});
	//设置 tips
	$("#designer_ifr").contents().find(".tips").off("mouseover").on("mouseover", function (e) {
		currentTip = $(this);
		var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
		//tips
		setTipContainerCss($(this), scrollTop);
		e.stopPropagation();
		return false;
	});
	//设置logo tip
	$("#designer_ifr").contents().find("img[name='logoImg']").off("mouseover").on("mouseover", function (e) {
		currentLogo = $(this);
		var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
		//设置logo tip
		setLogoTipCss($(this), scrollTop);
		$("#logoTip").show();
		e.stopPropagation();
		return false;
	});
	//设置Acc tip
	$("#designer_ifr").contents().find(".aws-form-ux-accordion").children("a").off("mouseover").on("mouseover", function (e) {
		currentAcc = $(this);
		var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
		//设置tabtip
		setAccTipCss($(this), scrollTop);
		$("#acctip").show();
		//设置tabtip
		currentAccWidth = $(this).parent().parent();
		setAccWidthTipCss($(this).parent().parent(), scrollTop, 'accWidthTip');
		$("#accWidthTip").show();
		e.stopPropagation();
		return false;
	});
	//设置AccWidth tip
	$("#designer_ifr").contents().find(".aws-form-ux-accordion-container").off("mouseover").on("mouseover", function (e) {
		currentAccWidth = $(this);
		var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
		//设置tabtip
		setAccWidthTipCss($(this), scrollTop, 'accWidthTip');
		$("#accWidthTip").show();
		e.stopPropagation();
		return false;
	});
	//子表
	$("#designer_ifr").contents().find("[class=subReport]").off("mousedown").on("mousedown", function (e) {
		currentNode = $(this);
		var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
		//设置tip
		currentSub = $(this);
		setGridTipCss($(this), scrollTop);
		var gridType = eval("gridTypes.grid_" + currentNode.attr("id").replaceAll("-", "_"));
		if (gridType == "common" || gridType == "sheet" || gridType == "multicolumn" || gridType == "multicolumngrid") {
			$("#subTemplate").show();
			$("#userValue_span").show();
		} else {
			if (clientType == "mobile") {//如果是移动表单，那么也按照普通子表的逻辑处理
				$("#subTemplate").show();
				$("#userValue_span").show();
			} else {
				$("#subTemplate").hide();
				$("#delSubTemplate").hide();
				$("#userValue_span").hide();
			}
		}
		if ($(".placeHolder").css("display") == "none") {
			$("#subReportTip").show();
		} else {
			$("#subReportTip").hide();
		}
		setTargetNodeCss(true);
		/*-----------高亮-------------*/
		$("#designer_ifr").contents().find('.focus-Hightlight').removeClass('focus-Hightlight');
		$(this).parent().parent().parent().children('td').addClass('focus-Hightlight');
		$("#tip,#rowDiv").hide();
		e.stopPropagation();
		return false;
	});
	//字段子表
	/*$("#designer_ifr").contents().find("[class=filedSubGrid]").off("mouseover").on("mouseover", function(e) {
	 currentNode = $(this);
	 var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
	 //设置tip
	 currentFieldGrid=$(this);
	 setGridFiledTipCss(currentFieldGrid, scrollTop);
	 if($(".placeHolder").css("display") == "none"){
	 $("#subReportTip").show();
	 }else{
	 $("#subReportTip").hide();
	 }
	 //setTargetNodeCss(true);
	 return false;
	 });
	 */
	//Actionsoft
	$("#designer_ifr").contents().find("[class=aws-form-ux-actionsoft]").off("mouseover").on("mouseover", function (e) {
		currentActionSoft = $(this);
		var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
		//设置tip
		setActionSoftTipCss($(this), scrollTop);
		$("#actionSoftTip").show();
		return false;
	});
	$("#designer_ifr").contents().on("mouseover._hidetip1", function (e) {
		hideTips();
		e.stopPropagation();
		return false;
	});
	$("#tip").off("mouseover").on("mouseover", function (e) {
		$(this).show();
	});
	$("#tip").off("mouseout").on("mouseout", function (e) {
		$(this).hide();
	});
	$("#tabtip").off("mouseover").on("mouseover", function (e) {
		$(this).show();
	});
	$("#logoTip").off("mouseover").on("mouseover", function (e) {
		$(this).show();
	});
	$("#acctip").off("mouseover").on("mouseover", function (e) {
		$(this).show();
	});
	$("#subReportTip").off("mouseover").on("mouseover", function (e) {
		$(this).show();
	});
	$("#rowDiv").off("mouseover").on("mouseover", function (e) {
		$(this).show();
	});
	$("#actionSoftTip").off("mouseover").on("mouseover", function (e) {
		$(this).show();
	});
	$('.form-head-icon-zone').off('click').on('click', function () {
		return false;
	});
}

function checkTextChange() {
	$("#designer_ifr").contents().find("#aws-form-maintable td").keydown(function () {
		var text = $(this)[0].innerText;
		$(this).keydown(function () {
			if (text != $(this)[0].innerText) {
				isSave = false;
			}
		});
	});
	//监听组件是否修改内容
	$("#designer_ifr").contents().find("p").focus(function () {
		var text = $(this)[0].innerText;
		$(this).blur(function () {
			if (text != $(this)[0].innerText) {
				isSave = false;
			}
		});
	});
	//监听组件是否修改内容
	$("#designer_ifr").contents().find(".aws-form-ux-accordion-item,.aws-form-ux-title-table-legend").focus(function () {
		var text = $(this)[0].innerText;
		$(this).blur(function () {
			if (text != $(this)[0].innerText) {
				isSave = false;
			}
		});
	});
}

function hideTips() {
	// $("#tip").hide();
	$("div[id*='_tip']").hide();
	$("#tabtip").hide();
	$("#logoTip").hide();
	$("#acctip").hide();
	$("#accWidthTip").hide();
	$("#subReportTip").hide();
	$("#actionSoftTip").hide();
	$("#bgBlockTip").hide();
	$("#urlFrameTip").hide();
	// $("#rowDiv").hide();
	$("#tipContainer").hide();
	$("#fieldsetParentTip").hide();
	$("#fieldsetDelTip").hide();
	$("#tabContainerTip").hide();
	$("#segmentLineTip").hide();
	$("#headerTip").hide();
	$("#historyTip").hide();
	$("#qrCodeDataLinkTip").hide();
	$("#segmentTrTip").hide();
	$("#designer_ifr").contents().find(".panelHighlight").removeClass('panelHighlight');
	$("#designer_ifr").contents().find(".highTd").removeClass('highTd');
}

//注册悬浮td事件
function onMouseOverTd() {
	$("#designer_ifr").contents().find("#table_container td,#aws-form-maintable .awsui-ux td").off("mouseover").on("mouseover", function (e) {
		e.stopPropagation();
		currentTd = $(this);
		if ($(this).hasClass("segmenttr")) {
			currentSegmentTr = $(this).parent();
			commonMouseFun(null, currentSegmentTr, 'segmentTrTip');
			$("#segmentTrTip").show();
		} else {
			var currTdId = currentTd.attr("id");
			if (currTdId != undefined && (currTdId.indexOf("_prefix") > -1 || currTdId.indexOf("_suffix") > -1)) {
				currentTd = $(editor.dom.getParent(currentTd[0], "table")).parent().parent().parent().parent().parent();
			} else if (currentTd.prev().length > 0) {
				var tdId = currentTd.prev().attr('id');
				if (tdId != undefined && (tdId.indexOf("_prefix") > -1 || tdId.indexOf("_suffix") > -1)) {
					currentTd = $(editor.dom.getParent(currentTd[0], "table")).parent().parent().parent().parent().parent();
				}
			}
			dragUI(currentTd);
			setTargetNodeCss();
			hideTips();
		}
	});
}

//新增文本去域注册悬浮事件
function onMouseOverNewContent() {
	$("#designer_ifr").contents().find(".aws-form-ux-formcontent td").off("mouseover").on("mouseover", function (e) {
		if ($(this).parent()[0].id != 'aws-form-formcontent') {
			currentTd = $(this);
			changeTargetNodeCss($(this));
			hideTips();
			e.stopPropagation();
		}
	});
}

//标题区域注册悬浮事件
function onMouseOverHeaderTitle() {
	$("#designer_ifr").contents().find("#aws-form-title").off("mouseover").on("mouseover", function (e) {
		currentTd = $(this);
		changeTargetNodeCss($(this));
		hideTips();
		e.stopPropagation();
	});
}

//悬浮更改背景色样式  公共方法
function commonMouseFun(changeObj, currentContainerObj, tipId) {
	if (changeObj != null) {
		changeTargetNodeCss(changeObj);
	}
	hideTips();
	var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
	setAccWidthTipCss(currentContainerObj, scrollTop, tipId);
}

//tab容器注册悬浮事件
function onMouseOverTabContainer() {
	$("#designer_ifr").contents().find(".aws-form-ux-tab-item").off("mouseover").on("mouseover", function (e) {
		currentTd = $(this);
		currentTabContainer = $(this).parent().parent();
		commonMouseFun($(this).find('.tabP'), currentTabContainer, "tabContainerTip");
		$("#tabContainerTip").show();
		e.stopPropagation();
	});
	$("#designer_ifr").contents().find(".out-container").off("mouseover").on("mouseover", function (e) {
		if ($(this).find('.aws-form-ux-tab-content').length > 0) {
			currentTabContainer = $(this);
			commonMouseFun(null, currentTabContainer, "tabContainerTip");
			$("#tabContainerTip").show();
			e.stopPropagation();
		}
	});
}

//手风琴容器注册悬浮事件
function onMouseOverAccordionContainer() {
	$("#designer_ifr").contents().find(".aws-form-ux-accordion-content").off("mouseover").on("mouseover", function (e) {
		currentTd = $(this);
		//设置tabtip
		currentAccWidth = $(this).parent().parent();
		commonMouseFun($(this).find('.aws-form-ux-accordion-item'), currentAccWidth, "accWidthTip");
		$("#accWidthTip").show();
		e.stopPropagation();
	});
	$("#designer_ifr").contents().find(".aws-form-ux-accordion-content").off("mouseout").on("mouseout", function (e) {
		$(this).find('.aws-form-ux-accordion-item').removeClass('targetFocus');
		e.stopPropagation();
	});
}

//分组容器注册悬浮事件  添加tip 添加子项
function onMouseOverFieldsetContainer() {
	$("#designer_ifr").contents().find(".aws-form-ux-title-table-fieldset").parent().off("mouseover").on("mouseover", function (e) {
		currentTd = $($(this).find(".aws-form-ux-title-table-fieldset")[0]);
		currentFieldset = $(this);
		commonMouseFun(currentTd.children('p'), currentFieldset, "fieldsetParentTip");
		$("#fieldsetParentTip").show();
		e.stopPropagation();
	});
	$("#designer_ifr").contents().find(".aws-form-ux-title-table-fieldset").off("mouseover").on("mouseover", function (e) {
		currentTd = $(this);
		currentFieldset = $(this).parent();
		commonMouseFun($(this).children('p'), currentFieldset, 'fieldsetParentTip');
		$("#fieldsetParentTip").show();
		e.stopPropagation();
	});
	$("#designer_ifr").contents().find(".aws-form-ux-title-table-legend").off("mouseover").on("mouseover", function (e) {
		currentTd = $(this);
		hideTips();
		currentFieldsetItem = $(this);
		var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
		setAccWidthTipCss(currentFieldsetItem, scrollTop, 'fieldsetDelTip');
		$("#fieldsetDelTip").show();
		currentFieldset = $(this).parent().parent();
		setAccWidthTipCss(currentFieldset, scrollTop, 'fieldsetParentTip');
		$("#fieldsetParentTip").show();
		e.stopPropagation();
	});
}

//分隔线组件悬浮tip展示事件
function onMouseOverSegmentLine() {
	$("#designer_ifr").contents().find(".form-segmenting-line").off("mouseover").on("mouseover", function (e) {
		currentTd = $(this);
		currentSegmentLine = $(this);
		commonMouseFun(null, currentSegmentLine, "segmentLineTip");
		$("#segmentLineTip").show();
		e.stopPropagation();
	});
}

//分隔组件悬浮tip展示事件
function onMouseOverSegmentTr() {
	$("#designer_ifr").contents().find(".segmenttr").off("mouseover").on("mouseover", function (e) {
		currentTd = $(this);
		currentSegmentTr = $(this);
		commonMouseFun(null, currentSegmentTr, 'segmentTrTip');
		$("#segmentTrTip").show();
		e.stopPropagation();
	});
}

//头像区域注册悬浮事件
function onMouseOverHeader() {
	$("#designer_ifr").contents().find(".form-head-icon-zone.icon-container").off("mouseover").on("mouseover", function (e) {
		currentTd = $(this);
		currentHeader = $(this);
		commonMouseFun(null, currentHeader, 'headerTip');
		$("#headerTip").show();
		e.stopPropagation();
	});
}

//头像区域注册悬浮事件
function onMouseOverHistory() {
	$("#designer_ifr").contents().find(".formDataHistory").off("mouseover").on("mouseover", function (e) {
		currentTd = $(this);
		currentHistory = $(this);
		commonMouseFun(null, currentHistory, 'historyTip');
		$("#historyTip").show();
		e.stopPropagation();
	});
}

//二维码数据链注册悬浮事件
function onMouseOverQrcodeDataLink() {
	$("#designer_ifr").contents().find(".qrCodeDataLink").off("mouseover").on("mouseover", function (e) {
		currentTd = $(this);
		currentQrCodeDataLink = $(this);
		commonMouseFun(null, currentQrCodeDataLink, 'qrCodeDataLinkTip');
		$("#qrCodeDataLinkTip").show();
		e.stopPropagation();
	});
}

//隐藏容器注册悬浮事件
function onMouseOverHiddenContainer() {
	$("#designer_ifr").contents().find(".form-hidden-field-content").off("mouseover").on("mouseover", function (e) {
		currentTd = $(this);
		changeTargetNodeCss($(this));
		hideTips();
		e.stopPropagation();
	});
	$("#designer_ifr").contents().find(".form-hidden-field-content").off("mouseout").on("mouseout", function (e) {
		currentTd = $(this);
		$(this).removeClass('targetFocus');
		e.stopPropagation();
	});
}

//设置目标元素样式 简洁版  用于容器
function changeTargetNodeCss(obj) {
	$("#designer_ifr").contents().find("#table_container td").removeClass('targetFocus');
	$("#designer_ifr").contents().find('.targetFocus').removeClass('targetFocus');
	isDraging = (!($(".placeHolder").css("display") == "none"));
	if (isDraging) {
		obj.removeClass('targetFocus').addClass('targetFocus');
	}
}

//设置目标元素样式N
function setTargetNodeCss(isGrid) {
	// $("#designer_ifr").contents().find("#table_container td").removeClass('targetFocus');
	$("#designer_ifr").contents().find('.targetFocus').removeClass('targetFocus');
	isDraging = (!($(".placeHolder").css("display") == "none"));
	if (isDraging) {
		$("#designer_ifr").contents().find("#table_container td").removeClass('targetFocus');
		if (isGrid) {
			currentNode.parent().parent().removeClass('targetFocus').addClass('targetFocus');
		} else {
			if (currentTd.hasClass("awsui-ux-title") || currentTd.hasClass("aws-form-ux-title")) {
				currentTd.removeClass('targetFocus').addClass('targetFocus');
				currentTd.next().removeClass('targetFocus').addClass('targetFocus');
			} else {
				if (!verticalLayout) {
					currentTd.prev().removeClass('targetFocus').addClass('targetFocus');
				}
				currentTd.removeClass('targetFocus').addClass('targetFocus');
			}
		}
	} else {
		if (isGrid) {
			currentNode.parent().parent().removeClass('targetFocus');
		} else {
			if (currentTd.hasClass("awsui-ux-title") || currentTd.hasClass("aws-form-ux-title")) {
				currentTd.removeClass('targetFocus');
				currentTd.next().removeClass('targetFocus');
			} else {
				currentTd.prev().removeClass('targetFocus');
				currentTd.removeClass('targetFocus');
			}
		}
	}
}

//关闭悬浮td事件
function offMouseOverTd() {
	$("#designer_ifr").contents().find("#table_container td,#aws-form-maintable .awsui-ux td").off("mouseover");
}

//注册组件选择事件
function onMouseOverUI() {
}

function offMouseOverUI() {
	$("#designer_ifr").contents().find("[class^=AWSUI_]").off("mouseover");
}

//初始化组合UItip
function initUiTip(uiNode, currentTd, differenceTop) {
	$("#" + uiNode.attr('id') + "_widthNumber_div").show();
	var parentTd = getParentByNode(uiNode).parent().parent().parent().parent();
	var styleStr = parentTd.attr("style");
	if (styleStr == "") {
		$("#" + uiNode.attr('id') + "_widthNumber_div").hide();
	}
	styleStr = trim(styleStr);
	styleStr = styleStr.replace(' ', "");
	styleStr = styleStr.replaceAll("\"", "");
	var w = styleStr.substring(styleStr.indexOf('width') + 6, styleStr.indexOf('%'));
	$("#" + uiNode.attr('id') + "_widthNumber_div").children(".awsui-numberbox-arrow").remove();
	$("#" + uiNode.attr('id') + "_widthNumber_div").children("div").remove();
	var val = $("#" + uiNode.attr('id') + "_width_number").val();
	var totalCount = parentTd.parent().children("td").length;
	var otherTdCount = totalCount - 1;
	// var val=$("#width_number").val();
	var per = 100;
	$("#" + uiNode.attr('id') + "_width_number").numberbox({
		symbol: "%",
		defaultValue: w,
		upClick: function () {
			isSave = false;
			var val = $("#" + uiNode.attr('id') + "_width_number").val();
			val = parseInt(val) + 1;
			setCombinationWidth(parentTd, per, val, otherTdCount);
		},
		downClick: function () {
			isSave = false;
			var val = $("#" + uiNode.attr('id') + "_width_number").val();
			val = parseInt(val) - 1;
			setCombinationWidth(parentTd, per, val, otherTdCount);
		}
	});
	$("#" + uiNode.attr('id') + "_width_number").off("keyup").on("keyup", function () {
		isSave = false;
		var val = parseInt($(this).val());
		setCombinationWidth(parentTd, per, val, otherTdCount);
	});
	var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
	setCombinationTip(currentTd, uiNode, scrollTop, differenceTop);
}

//设置组合提示信息
function setCombinationTip(obj, uiNode, scrollTop, differenceTop) {
	var h = -5;
	if (obj) {
		var separaterLeft = $("#layout-separater").css("left");
		separaterLeft = parseInt(separaterLeft.replace("px", ""));
		var lf = 0;
		var top = 0;
		var tp = $("#tabContent").scrollTop();
		if ($("#mobileBg")) {
			if ($("#mobileBg").length > 0) {
				lf = 0;//$("#mobileBg").position().left;
				top = 105 - tp - 5;
			}
		}
		var left = parseInt($("#left").width());
		var leftWidth = ($("#tabContent").width() - $("#workspace").width()) / 2;
		var leftWidthCss = obj.offset().left + $("#left").width() + 10 + leftWidth + lf - 20;
		if (leftWidthCss + 232 > window.innerWidth) {
			leftWidthCss = window.innerWidth - 232;
		}
		var css = {
			top: obj.offset().top + $("#toolbar").height() + obj.height() + h + differenceTop - scrollTop - 1 + top + 14,
			left: leftWidthCss
		};
	}
	$("#" + uiNode.attr('id') + "_tip").css(css);
	$("#" + uiNode.attr('id') + "_tip").show();
}

//设置组合列其他td宽度百分比
function setCombinationWidth(parentTd, per, val, otherTdCount) {
	isSave = false;
	if (parentTd.length > 0) {
		var total = 0;
		//计算其他td的宽度
		var otherPre = (parseInt(per) - parseInt(val)) / otherTdCount;
		parentTd.parent().children("td").each(function () {
			if ($(this).attr("id") != parentTd.attr("id")) {
				var style = $(this).attr('style');
				style = style.replaceAll("\"", "");
				var pre = style.substring(style.indexOf('width') + 6, style.indexOf('%'));
				total += parseInt(pre);
			}
		});
		total += val;
		editor.dom.setStyle(parentTd.get(0), 'width', val + '%');
		if (total > 100) {
			$.simpleAlert(设置百分比总和不允许超过 + "100%", "info", 2000);
			return false;
		}
	}
}

//获取当前节点的父节点
function getParentNode() {
	var currentNodeParent = currentNode.parent();
	if (currentNodeParent.attr("class") == "required") {
		currentNodeParent = currentNodeParent.parent();
	}
	return currentNodeParent;
}

//获取指定节点的父节点
function getParentByNode(obj) {
	if (obj && obj.length > 0) {
		var currentNodeParent = obj.parent();
		if (currentNodeParent.attr("class") == "required") {
			currentNodeParent = currentNodeParent.parent();
		}
		return currentNodeParent;
	} else {
		return obj;
	}
}

//获取指定节点的子节点
function getChildrenByNode(obj) {
	var childrenNode;
	if (obj.children().length > 0) {
		childrenNode = obj.children();
	} else {
		childrenNode = obj;
	}
	//var childrenNode=obj.children();
	if (childrenNode.attr("class") == "required") {
		childrenNode = childrenNode.children();
	}
	return childrenNode;
}

function setDragSource(targetObj) {
	var isRequired = false;
	if (dragHiddenSource.prevObject != undefined) {
		isRequired = dragHiddenSource.prevObject.prevObject != undefined && dragHiddenSource.prevObject.prevObject.hasClass('required');
	} else {
		isRequired = dragHiddenSource.parent() != undefined && dragHiddenSource.parent().hasClass('required');
	}
	var label = '';
	var sourceId = dragHiddenSource.context.id;
	var title = uiTitles[sourceId];
	if (title != undefined) {
		label = "<label id='" + sourceId + "Label' class=\"aws-form-ux-label\" for='" + sourceId + "'>" + title + "</label>";
	}
	if (targetObj.children().length == 0) {
		var targetContent = targetObj;
		if (targetObj.hasClass('aws-form-ux-content')) {
			targetObj.prev().html('').html(label);
		} else if (targetObj.hasClass("awsui-ux-title")) {
			targetContent = targetObj.next();
			targetObj.html(label);
		}
		if (isRequired) {
			var spanObj = $("<span class='required'></span>");
			if (dragHiddenSource.length > 0) {
				spanObj.html(dragHiddenSource[0].outerHTML);
			} else {
				spanObj.html(dragHiddenSource.context);
			}
			targetContent.html('').html(spanObj);
		} else {
			if (dragHiddenSource.length > 0) {
				targetContent.html(dragHiddenSource[0].outerHTML);
				dragHiddenSource.remove();
			} else {
				targetContent.html('').html(dragHiddenSource.context);
			}
		}
		if (isRequired) {
			if (dragHiddenSource.prevObject != undefined) {
				dragHiddenSource.prevObject.prevObject.remove();
			} else {
				dragHiddenSource.parent().remove();
			}
		}
	}
	onfocusTr();
	isMouseDown = false;
	dragHiddenSourceFlag = false;
	$(".placeHolder").hide();
}

//拖拽组件
function dragUI(obj) {
	var isMouseDown = false;
	var isMouseMove = false;
	obj.off("mousedown").on("mousedown", function () {
		isMouseDown = true;
		//判断是否是从隐藏域拖拽出来
		if (dragHiddenSourceFlag && isMouseMove) {
			if ($(this).find('.out-container').length > 0 || $(this).find('.aws-form-ux-accordion-container').length > 0 || $(this).find('.bgBlock').length > 0) {
			} else {
				setDragSource($(this));
			}
		}
	});
	obj.off("mousemove").on("mousemove", function (e) {
		isMouseMove = true;
		if (isMouseDown && globalMouseDown && $("#placeHolder").css("display") == "none") {
			//添加drag样式
			addDrag(obj);
			if (obj.find('.aws-form-ux-title-table-fieldset') == 0) {
				setPlaceHolder(obj, e, false);
			}
		}
		e.stopPropagation();
	});
	//拖拽
	$($("#designer_ifr").get(0).contentWindow).off("mousemove").on("mousemove", function (e) {
		if (isMouseMove) {//&& isMouseDown && isMouseDown
			//拖拽时取消选中状态
			dragDiv(e);
		}
		e.stopPropagation();
		if (!isSelect) {
			return false;
		}
	});//拖拽
	$($("#designer_ifr").get(0).contentWindow).off("mouseup").on("mouseup", function (e) {
		globalMouseDown = false;
		isSelect = true;
		if (isMouseMove) {// && isMouseDown
			isMouseMove = false;
			isMouseDown = false;
			resetDrag(obj, e, true);
		}
		$(".placeHolder").hide();
		$("#designer_ifr").contents().find(".uiexist").removeClass("uiexist");
		$("#tip,#rowDiv").hide();
		$("#subReportTip").hide();
		//e.stopPropagation();
	});
	$(obj).off("mouseup").on("mouseup", function (e) {
		globalMouseDown = false;
		isSelect = true;
		if (isMouseMove) {//&& isMouseDown
			isMouseMove = false;
			isMouseDown = false;
			resetDrag(obj, e, true);
		}
		$(".placeHolder").hide();
		$("#designer_ifr").contents().find(".uiexist").removeClass("uiexist");
		//e.stopPropagation();
	});
	$(window).off("mouseup").on("mouseup", function (e) {
		globalMouseDown = false;
		isSelect = true;
		if (clientType == 'mobile' && $("#designer_ifr").contents().find(".targetFocus").length > 0) {
			if (obj.hasClass('awsui-ux-title') || obj.hasClass('aws-form-ux-content')) {
				if (obj.children().length == 0) {
					obj.mouseup();
				}
			}
		}
		if (isMouseMove) {//&& isMouseDown
			isMouseMove = false;
			isMouseDown = false;
			resetDrag(obj, e, false);
		}
		$(".placeHolder").hide();
		$("#designer_ifr").contents().find(".uiexist").removeClass("uiexist");
		//e.stopPropagation();
		//e.preventDefault();
	});
	$(".placeHolder").off("mouseup").on("mouseup", function (e) {
		$(".placeHolder").hide();
	});
	$(document).off("mouseup").on("mouseup", function (e) {
		globalMouseDown = false;
		isSelect = true;
		if (clientType == 'mobile' && $("#designer_ifr").contents().find(".targetFocus").length > 0) {
			var tarobj = $("#designer_ifr").contents().find(".sourceFocus")[0];
			if (obj.hasClass('awsui-ux-title') || obj.hasClass('aws-form-ux-content')) {
				if (obj.children().length == 0) {
					obj.mouseup();
				}
			}
		}
		if (isMouseMove) {//&& isMouseDown
			isMouseMove = false;
			isMouseDown = false;
			resetDrag(obj, e, true);
		}
		$(".placeHolder").hide();
		$("#designer_ifr").contents().find(".uiexist").removeClass("uiexist");
		//e.stopPropagation();
		//e.preventDefault();
	});
	$($("#designer_ifr").contents().find("#aws-form-maintable")).off("mouseup").on("mouseup", function (e) {
		globalMouseDown = false;
		isSelect = true;
		if (isMouseMove) {// && isMouseDown
			isMouseMove = false;
			isMouseDown = false;
			resetDrag(obj, e, true);
		}
		$(".placeHolder").hide();
		$("#designer_ifr").contents().find(".uiexist").removeClass("uiexist");
		//删除焦点样式
		$("#tip,#rowDiv").hide();
		$("#subReportTip").hide();
		//e.stopPropagation();
		//e.preventDefault();
	});
	$($("#designer_ifr").contents().find("#table_container,#aws-form-maintable .awsui-ux")).off("mouseup").on("mouseup", function (e) {
		globalMouseDown = false;
		isSelect = true;
		if (isMouseMove) {//&& isMouseDown
			isMouseMove = false;
			isMouseDown = false;
			resetDrag(obj, e, true);
		}
		$(".placeHolder").hide();
		$("#designer_ifr").contents().find(".uiexist").removeClass("uiexist");
		//e.stopPropagation();
		//e.preventDefault();
	});
	$($("#designer_ifr").contents().find(".mce-item-table")).off("mouseup").on("mouseup", function (e) {
		globalMouseDown = false;
		isSelect = true;
		if (isMouseMove) {//&& isMouseDown
			isMouseMove = false;
			isMouseDown = false;
			resetDrag(obj, e, true);
		}
		$(".placeHolder").hide();
		$("#designer_ifr").contents().find(".uiexist").removeClass("uiexist");
		//e.stopPropagation();
		//e.preventDefault();
	});
	//拖拽组件至新建表格中
	$($("#designer_ifr").contents().find("table#table_container td,#aws-form-maintable .awsui-ux td")).off("mouseup").on("mouseup", function (e) {
		if (dragFlag) {
			moveToGridPanel(this);
		}
	});
	$($("#designer_ifr").contents().find("#aws-form-maintable")).off("click").on("click", function () {
		return false;
	});
}

//组件拖拽值容器 td区域
function dragToContainer() {
	// //拖拽组件至组合区
	$($("#designer_ifr").contents().find(".aws-form-ux-title-table-fieldset")).off("mouseup").on("mouseup", function (e) {
		if (dragFlag) {
			moveToFieldSetPanel(this, "aws-form-ux-title-table-fieldset");
			dragFlag = false;
		}
		e.stopPropagation();
	});
	//拖拽组件至tab区
	$($("#designer_ifr").contents().find(".aws-form-ux-tab-item")).off("mouseup").on("mouseup", function (e) {
		if (dragFlag) {
			moveToFieldSetPanel(this, "aws-form-ux-tab-item");
			dragFlag = false;
		}
		// $("#tip").hide();
	});
	//拖拽组件至新建表格中
	$($("#designer_ifr").contents().find("table#table_container td,#aws-form-maintable .awsui-ux td")).off("mouseup").on("mouseup", function (e) {
		if (dragFlag) {
			moveToGridPanel(this);
		}
	});
	// //拖拽组件至手风琴区域
	$($("#designer_ifr").contents().find(".aws-form-ux-accordion-item")).off("mouseup").on("mouseup", function (e) {
		if (dragFlag) {
			moveToHiddenPanel(this, 'aws-form-ux-accordion-item');
			dragFlag = false;
		}
		e.stopPropagation();
	});
	// 拖拽组件至新增文本区域 1
	$($("#designer_ifr").contents().find(".aws-form-ux-formcontent")).off("mouseup").on("mouseup", function (e) {
		if ($(this)[0].id != 'aws-form-formcontent') {
			if (dragFlag) {
				moveToNewContentPanel(this, 'aws-form-ux-formcontent');
				dragFlag = false;
			}
		}
		e.stopPropagation();
	});
	// 拖拽组件至新增文本区域 2
	$($("#designer_ifr").contents().find(".aws-form-ux-gridbg")).off("mouseup").on("mouseup", function (e) {
		if (dragFlag) {
			moveToHiddenPanel(this, 'aws-form-ux-gridbg');
			dragFlag = false;
		}
		e.stopPropagation();
	});
	// //拖拽组件至背景区域
	$($("#designer_ifr").contents().find(".bgBlock")).off("mouseup").on("mouseup", function (e) {
		if (dragFlag) {
			moveToBackgroundPanel(this, 'aws-form-ux-accordion-item');
			dragFlag = false;
		}
		e.stopPropagation();
	});
	// //拖拽组件至标题区域
	$($("#designer_ifr").contents().find("#aws-form-title")).off("mouseup").on("mouseup", function (e) {
		if (dragFlag) {
			moveToHeaderPanel(this);
			dragFlag = false;
		}
		e.stopPropagation();
	});
	//隐藏区点击事件
	$($("#designer_ifr").contents().find(".form-hidden-field-content")).off("mouseup").on("mouseup", function (e) {
		if (dragFlag) {
			moveToHiddenPanel(this, 'form-hidden-field-content');
			dragFlag = false;
		}
		e.stopPropagation();
	});
}

function setPlaceHolder(obj, e, dragComponentFlag) {
	isSave = false;
	if (currentTd != null) {
		var separaterLeft = $("#layout-separater").css("left");
		separaterLeft = parseInt(separaterLeft.replace("px", ""));
		var left = parseInt($("#left").width());
		var leftWidth = ($("#tabContent").width() - $("#workspace").width()) / 2;
		var h = 10;
		var parentWidth = obj.parent().width();//tr width
		if (parentWidth == null) {
			parentWidth = $(editor.dom.get(obj.context.id)).width();
		}
		if (obj.attr('class')) {
			if (obj.attr('class').indexOf("AWSUI_") == -1) {
				if (obj.hasClass("awsui-ux-title") || obj.hasClass("aws-form-ux-title")) {
					var total = obj.width() + obj.next().width();
					parentWidth = total;
				} else {
					var total = obj.width() + obj.prev().width();
					parentWidth = total;
				}
			}
		}
		var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
		var outerScrollTop = 0;
		if (clientType == "mobile") {
			outerScrollTop = $("#tabContent").scrollTop();
		}
		var lf = 0;
		var top = 0;
		if ($("#mobileBg")) {
			if ($("#mobileBg").length > 0) {
				lf = $("#mobileBg").css("left");
				top = 105;
			}
		}
		var l = 0;
		if (obj.offset()) {
			l = obj.offset().left;
		}
		if (obj.length == 0) {
			l = $('#designer_ifr').contents().find('tr').offset().left;
		}
		var css = {
			top: e.clientY + $("#toolbar").height() - $("#toolbar").height() + top - outerScrollTop, //e.clientY + - scrollTop
			left: l + $("#left").width() + parseInt(lf) + 10 // e.clientX +
		};
		//定位div
		$(".placeHolder").hide();
		$(".placeHolder").css(css);
		$(".placeHolder").css("cursor", "move");
		$(".placeHolder").css("position", "absolute");
		$(".placeHolder").css("zIndex", 999);
		$(".placeHolder").width(parentWidth);
		$(".placeHolder").show();
		var ui = $(obj).val();
		if (ui == undefined) {
			ui = '';
		}
		var title = "";
		if (verticalLayout) {
			if (obj.find("input").length > 0) {
				ui = obj.html();
			}
		} else {
			var parent = getParentByNode($(obj));
			if (obj.attr('class')) {
				if (obj.attr('class').indexOf("AWSUI_") == -1) {
					if (obj.hasClass("awsui-ux-title") || obj.hasClass("aws-form-ux-title")) {
						title = $(obj).html();
						var node = getChildrenByNode($(obj).next());
						ui = node.val();
						//组合数据特殊处理
						if (node.attr("class")) {
							if (node.hasClass('groupTable')) {
								title = $(obj).html();
								if (title.indexOf('<label') > -1) {
									title = title.substring(title.indexOf('<label'), title.indexOf('</label')) + "</label>";
								}
								ui = node.parent().html();
							}
						}
					} else {
						var node = getChildrenByNode($(obj));
						if (node.hasClass("aws-form-ux-grid")) {//移动的是子表
							title = obj.children().children().val();
						} else {
							ui = node.val();
							title = $(obj).prev().html();
						}
					}
				}
			}
		}
		if (verticalLayout) {
			if (obj.children().hasClass("tips") || (!dragComponentFlag && obj.children().hasClass('aws-form-ux-accordion-container')) || obj.children().hasClass('form-hidden-field-content') || (title == undefined || ui == undefined) || ((title == "&nbsp;") && (ui == "&nbsp;")) || ((title == "&nbsp;") && (ui == "")) || ((title == "") && (ui == "&nbsp;"))) {
				$(".placeHolder").hide();
			} else {
				if (ui) {
					$("#dragUI").html(ui);
				}
				$("#dragTitle").children().css("cursor", "move");
				$("#dragUI").css("cursor", "move");
			}
		} else {
			if (obj.children().hasClass("tips") || obj.hasClass("aws-form-ux-content") || (!dragComponentFlag && obj.find('.aws-form-ux-tab-content').length > 0) || (!dragComponentFlag && obj.children().hasClass('aws-form-ux-accordion-container')) || obj.children().hasClass('form-hidden-field-content') || (title == undefined || ui == undefined) || ((title == "&nbsp;") && (ui == "&nbsp;")) || ((title == "&nbsp;") && (ui == "")) || ((title == "") && (ui == "&nbsp;"))) {
				$(".placeHolder").hide();
			} else {
				if (title) {
					$("#dragTitle").html(title);
				}
				if (ui) {
					$("#dragUI").html(ui);
				}
				if (obj.length == 0 || title == '') {
					var newTitle = uiTitles[obj.context.id];
					$("#dragTitle").html(newTitle);
					$("#dragUI").html(obj.context.defaultValue);
				}
				$("#dragTitle").children().css("cursor", "move");
				$("#dragUI").css("cursor", "move");
			}
		}
	}
}

function dragDiv(e) {
	var left = parseInt($("#left").width());
	var lf = 0;
	var top = 0;
	if ($("#mobileBg")) {
		if ($("#mobileBg").length > 0) {
			lf = $("#mobileBg").css("left");
			top = 105;
		}
	}
	var scrollTop = $($("#designer_ifr").get(0).contentWindow).scrollTop();
	var css = {
		top: e.pageY + $("#toolbar").height() - scrollTop + top,
		left: e.pageX + left + parseInt(lf) + 30
	};
	$(".placeHolder").css(css);
	var isHidden = $(".placeHolder").is(":hidden");
	if (isHidden == false) {
		//调整滚动条
		var pTop = e.pageY;
		//+ $("#toolbar").height();
		var iframeHeight = $("#designer_ifr").height();
		var sourceScrollTop = $("#designer_ifr").contents().find("body").scrollTop();
		//如果再屏幕上半部分
		var isUp = true;
		if (pTop < (iframeHeight / 2) + sourceScrollTop) {
			pTop -= $(".placeHolder").height();
		} else {
			isUp = false;
			//下半部分
			pTop += $(".placeHolder").height();
		}
		var separaterHeight = $("#layout-separater").height();
		if (clientType == "mobile") {
			pTop += $("#toolbar").height() + 105;
		}
		var scrollTop = $("#designer_ifr").contents().find("body").scrollTop();
		//pTop - iframeHeight + sourceScrollTop;
		if (pTop - scrollTop < 0 && isUp) {
			scrollTop -= 23;
		}
		if (pTop - scrollTop > iframeHeight && !isUp) {
			scrollTop += 23;
		}
		$("#designer_ifr").contents().find("body").scrollTop(scrollTop);
		if (clientType == "mobile") {
			$("#tabContent").scrollTop(scrollTop);
			$(".placeHolder").css("top", $(".placeHolder").css("top") - scrollTop);
		}
	}
}

//拖拽放的操作
function dropDiv(obj, e, flag, isMove) {
	if (isDrag(obj)) {
		var combinationBtn = 组合;
		var moveBtn = 移动;
		var swap = 对调;
		var options;
		//记录弹出对话框前当前的Td防止弹出后继续为td复制
		moverNode = currentTd;
		if (verticalLayout) {
			if (isMove) {
				openIsMoveDialog(obj, e, flag, true);
			}
			$("#tip,#rowDiv,#subReportTip").hide();
		} else {
			if (obj.next().length > 0) {
				if (obj.next()) {
					if (obj.next().html()) {
						if (obj.next().html().indexOf('groupTable') > -1) {
							//检查当前是否含有移动元素
							if (isMove) {
								openIsMoveDialog(obj, e, flag, false);
							}
						} else {
							if (isMove) {
								openIsMoveDialog(obj, e, flag, true);
							}
						}
						$("#tip,#rowDiv,#subReportTip").hide();
					}
				}
			} else {
				//子表
				if (obj.hasClass("aws-form-ux-gridbg")) {
					if (isMove) {
						openIsMoveDialog(obj, e, flag, false);
						$("#tip,#rowDiv,#subReportTip").hide();
					}
				}
			}
		}
	}
	$("#designer_ifr").contents().find("#table_container td,#aws-form-maintable .awsui-ux td").removeClass('sourceFocus');
	$(".placeHolder").hide();
}

//检查是否可以拖拽
function isDrag(obj) {
	dragFlag = false;
	var isdrag = false;
	var targetObj = $("#designer_ifr").contents().find('.targetFocus');
	if (verticalLayout) {
		if (targetObj.length > 0) {
			if (obj.parent().html() != targetObj.html()) {
				isdrag = true;
			}
		}
	} else {
		if (targetObj.length > 0) {
			var parObj = targetObj.parent();
			if (parObj.hasClass('aws-form-ux-tab-item') || parObj.hasClass('aws-form-ux-accordion-content') || parObj.hasClass('aws-form-ux-title-table-fieldset') || targetObj.hasClass('bgBlock')) {
				return false;
			}
		}
		if (obj.children()) {
			if (obj.hasClass("aws-form-ux-content")) {
				obj = obj.prev();
			}
			if (obj.hasClass("awsui-ux-title") || obj.hasClass("aws-form-ux-title")) {
				if (obj.children().attr("id")) {
					var uiName = obj.children().attr("id").replaceAll('Label', '');
					var newCurrentTd = currentTd;
					if (currentTd.hasClass('awsui-ux-title') && currentTd.next().length > 0 && currentTd.next().hasClass("aws-form-ux-content")) {
						newCurrentTd = currentTd.next();
					}
					if (newCurrentTd.children().hasClass('required')) {
						if (($(newCurrentTd.children()[0]).children().attr("id") != undefined && $(newCurrentTd.children()[0]).children().attr("id") != obj.children().attr("id")) && $(newCurrentTd.children()[0]).children().attr("id") != uiName) {
							isdrag = true;
						}
					} else {
						if ((newCurrentTd.children().attr("id") != undefined && newCurrentTd.children().attr("id") != obj.children().attr("id")) && newCurrentTd.children().attr("id") != uiName) {
							isdrag = true;
						}
					}
				} else {
					if (obj.html() != "" && obj.html() != "&nbsp;" && obj.html() != targetObj.html() && targetObj.html() != '' && targetObj.html() != '&nbsp;') {
						isdrag = true;
					}
				}
			} else {
				if (obj.attr("id") != undefined && obj.attr("id").indexOf("_prefix") < 0 && obj.attr("id").indexOf("_suffix") < 0 && currentNode.attr("id") != obj.attr("id")) {
					isdrag = true;
				} else if (obj.hasClass("aws-form-ux-gridbg")) {
					isdrag = true;
				} else {
					if (currentTd.children().length == 0) {
						if (currentTd.attr("id") != undefined) {
							if (currentTd.attr("id").indexOf("_prefix") > -1 || currentTd.attr("id").indexOf("_suffix") > -1) {
								return false;
							}
						}
						if (currentTd.length > 0 && currentTd.html() == '<br data-mce-bogus="1">' || currentTd.html() == '' || currentTd.html() == '&nbsp;') {
							isdrag = true;
						}
					}
				}
			}
		}
	}
	return isdrag;
}

//移动组件至容器中的公共方法提取
function commonMoveFun() {
	var trObj = dragObj.parent();
	dragObj.prev().html('');
	dragObj.html('');
	if (trObj && trObj.length > 0 && trObj[0].nodeName == 'TR') {
		var delTr = true;
		trObj.children('td').each(function () {
			if ($(this).html() != '' && $(this).html().replaceAll('&nbdp;', '') != '') {
				delTr = false;
			}
		})
		if (delTr) {
			trObj.remove();
			// var parDiv = $(editor.dom.getParent(trObj[0], "div"));
			// var parTable = $(editor.dom.getParent(trObj[0], "table"));
			// if (parTable.find('tbody tr').length <= 1) {
			// 	if (parDiv.attr('tit') != undefined) {
			// 		parTable.remove();
			// 		if (parDiv.find('p').html() == '') {
			// 			parDiv.find('p').html('&nbsp;');
			// 		}
			// 	} else if (parDiv.hasClass('aws-form-ux-accordion-item')) {
			// 		parTable.remove();
			// 		if (parDiv.find('.aws-form-ux-accordion-item').html() == '') {
			// 			parDiv.find('.aws-form-ux-accordion-item').html('&nbsp;');
			// 		}
			// 	} else if (parDiv.hasClass('out-container') && parDiv.find('.aws-form-ux-title-table-fieldset').length > 0) {
			// 		parTable.remove();
			// 		if (parDiv.find('p').html() == '') {
			// 			parDiv.find('p').html('&nbsp;');
			// 		}
			// 	} else if (parDiv.hasClass('shadow_panel')) {
			// 		parTable.remove();
			// 		if (parDiv.find('.shadow_panel').html() == '') {
			// 			parDiv.find('.shadow_panel').html('&nbsp;');
			// 		}
			// 	}
			// } else {
			// 	trObj.remove();
			// }
		}
	}
	setTimeout(function () {
		addTipEvent();
		//保存一下设计器
	}, 60);
	$(".placeHolder").hide();
	$("#designer_ifr").contents().find("#table_container td,#aws-form-maintable .awsui-ux td").removeClass('sourceFocus');
}

//容器之间互相拖拽 公共方法
function commonDragSetVal(obj) {
	var isRequired = false;
	if (dragHiddenSource.prevObject != undefined) {
		isRequired = dragHiddenSource.prevObject.prevObject != undefined && dragHiddenSource.prevObject.prevObject.hasClass('required');
	} else {
		isRequired = dragHiddenSource.parent() != undefined && dragHiddenSource.parent().hasClass('required');
	}
	if (isRequired) {
		var spanObj = $("<span class='required'></span>");
		if (dragHiddenSource.length > 0) {
			spanObj.html(dragHiddenSource[0].outerHTML);
		} else {
			spanObj.html(dragHiddenSource.context);
		}
		obj.append(spanObj);
	} else {
		if (dragHiddenSource.length > 0) {
			obj.append(dragHiddenSource[0].outerHTML);
			dragHiddenSource.remove();
		} else {
			obj.append(dragHiddenSource.context);
		}
	}
	if (isRequired) {
		if (dragHiddenSource.prevObject != undefined) {
			dragHiddenSource.prevObject.prevObject.remove();
		} else {
			dragHiddenSource.parent().remove();
		}
	}
	onMouseOverUI();
	onfocusTr();
	isMouseDown = false;
	dragHiddenSourceFlag = false;
	$(".placeHolder").hide();
	$("#designer_ifr").contents().find("#table_container td").removeClass('sourceFocus');
	$("#designer_ifr").contents().find("td.sourceFocus").removeClass('sourceFocus');
	isSave = false;
}

function moveToHeaderPanel(targetObj) {
	isSave = false;
	if (dragHiddenSourceFlag) {//组件之间拖动
		commonDragSetVal($(targetObj));
	} else {
		if (dragObj != undefined && dragObj.length > 0) {
			var sourceUI = dragObj.html();
			$($(targetObj)).append(sourceUI);
			dragObj.prev().html('');
			dragObj.html('');
			setTimeout(function () {
				addTipEvent();
				//保存一下设计器
			}, 60);
			$(".placeHolder").hide();
			$("#designer_ifr").contents().find("#table_container td").removeClass('sourceFocus');
			$("#designer_ifr").contents().find("td.sourceFocus").removeClass('sourceFocus');
		}
	}
}

//拖拽到新增文本域 1
function moveToNewContentPanel(targetObj, cls) {
	if (dragObj != null && !dragObj.hasClass(cls)) {
		isSave = false;
		//拖拽源
		if (dragHiddenSourceFlag) {//组件之间拖动
			commonDragSetVal($(targetObj).children('td')[0]);
		} else {
			var sourceUI = dragObj.html();
			$($(targetObj).children('td')[0]).append(sourceUI);
			commonMoveFun();
		}
	} else {
		dragObj = null;
	}
}

//拖拽组件至隐藏域
function moveToHiddenPanel(targetObj, cls) {
	isSave = false;
	if (dragObj != null && !dragObj.hasClass(cls)) {
		//拖拽源
		if (dragHiddenSourceFlag) {//组件之间拖动
			commonDragSetVal($(targetObj));
		} else {
			var sourceUI = dragObj.html();
			$(targetObj).append(sourceUI);
			commonMoveFun();
		}
	} else {
		dragObj = null;
	}
	if (cls == 'aws-form-ux-gridbg') {
	}
}

//拖拽组件至tab fieldSed区域
function moveToFieldSetPanel(targetObj, cls) {
	if (dragObj != null && !dragObj.parent().hasClass(cls)) {
		isSave = false;
		if (dragHiddenSourceFlag) {//组件之间拖动
			commonDragSetVal($(targetObj).children('p'));
		} else {
			//拖拽源
			var sourceUI = dragObj.html();
			$(targetObj).children('p').append(sourceUI);
			commonMoveFun();
		}
	} else {
		dragObj = null;
	}
}

//拖拽组件至背景区域
function moveToBackgroundPanel(targetObj, cls) {
	if (dragObj != null && !dragObj.parent().hasClass('bgBlockContent')) {
		isSave = false;
		//拖拽源
		if (dragHiddenSourceFlag) {//组件之间拖动
			commonDragSetVal($(targetObj).children('.bgBlockContent').children('p'));
		} else {
			var sourceUI = dragObj.html();
			$(targetObj).children('.bgBlockContent').children('p').append(sourceUI);
			commonMoveFun();
		}
	} else {
		dragObj = null;
	}
}

//拖拽组件至表格区域
function moveToGridPanel(targetObj) {
	isSave = false;
	var tarid = $(targetObj).attr("id");
	if (tarid != undefined && (tarid.indexOf("_prefix") > -1 || tarid.indexOf("_suffix") > -1)) {
		dragFlag = false;
		dragObj = null;
		return false;
	}
	if ($(targetObj).children('br[data-mce-bogus]').length > 0 && $(targetObj).children().length == 1) {
		$(targetObj).html('');
	}
	if (dragObj != null && $(targetObj).children().length == 0) {
		//拖拽源
		var sourceUI = dragObj.html();
		var sourceTitle = dragObj.prev().html();
		var trObj = dragObj.parent();
		if (sourceTitle == "") {
			if (dragObj.children().length > 0) {
				var uid = dragObj.children().get(0).attributes["id"].value;
				sourceTitle = "<label class='aws-form-ux-label' for='" + uid + "'>" + uiTitles[uid] + "</label>";
			}
		}
		if ($(targetObj).hasClass('aws-form-ux-content')) {
			$(targetObj).html('').append(sourceUI);
			$(targetObj).prev().html('').append(sourceTitle);
		} else if ($(targetObj).hasClass('awsui-ux-title')) {
			$(targetObj).html('').append(sourceTitle);
			$(targetObj).next().html('').append(sourceUI);
		}
		commonMoveFun();
	} else {
		dragObj = null;
	}
}

//对调组件
function swapUI(obj, e, flag) {
	isSave = false;
	editor.undoManager.transact(function () {
		if (currentNode || obj) {
			if (flag) {
				var sourceNode = obj;
				var targetNode = currentNode;
				var parentNode = obj.parent();
				var currentNodeParent;
				if (currentNode) {
					parentNode = currentNode.parent();
					if (parentNode.attr("class") == "required") {
						parentNode = parentNode.parent();
					}
				}
				setTimeout(function () {
					var f;
					//当前拖拽源为td
					if (verticalLayout) {
						if (sourceNode.parent().hasClass("aws-form-ux-content")) {
							var sourceHtm = sourceNode.parent().html();
							var targetHtm = moverNode.html();
							sourceNode.parent().html(targetHtm);
							moverNode.html(sourceHtm);
						}
					} else {
						if (sourceNode.hasClass("aws-form-ux-title") || sourceNode.hasClass("awsui-ux-title")) {
							if (moverNode.html() != "" || moverNode.html() != "&nbsp;") {
								//对调
								var sourceTitle = sourceNode.html();
								var sourceUI = sourceNode.next().html();
								var targetTitle = moverNode.prev().html();
								var targetUI = moverNode.html();
								var node = getChildrenByNode(moverNode);
								if (currentTd.children()) {
									if (node.is("label")) {
										targetTitle = moverNode.html();
										targetUI = moverNode.next().html();
										sourceNode.html(targetTitle);
										sourceNode.next().html(targetUI);
										moverNode.html(sourceTitle);
										moverNode.next().html(sourceUI);
									} else {
										if (node.attr("class")) {
											if (moverNode.hasClass("awsui-ux-title") || moverNode.hasClass("aws-form-ux-title")) {
												targetTitle = moverNode.html();
												targetUI = moverNode.next().html();
											} else {
												targetTitle = moverNode.prev().html();
												targetUI = moverNode.html();
											}
											sourceNode.html(targetTitle);
											sourceNode.next().html(targetUI);
											if (node.hasClass("awsui-ux-title") || node.hasClass("aws-form-ux-title")) {
												moverNode.html(sourceTitle);
												moverNode.next().html(sourceUI);
											} else {
												moverNode.prev().html(sourceTitle);
												moverNode.html(sourceUI);
											}
										} else {
											if (moverNode.attr('class') == 'aws-form-ux-content') {
												targetTitle = moverNode.html();
												targetUI = moverNode.prev().html();
												sourceNode.html(targetTitle);
												sourceNode.next().html(targetUI);
												moverNode.prev().html(sourceTitle);
												moverNode.html(sourceUI);
											} else {
												targetTitle = moverNode.html();
												targetUI = moverNode.next().html();
												sourceNode.html(targetTitle);
												sourceNode.next().html(targetUI);
												moverNode.html(sourceTitle);
												moverNode.next().html(sourceUI);
											}
										}
									}
								} else {
									targetTitle = moverNode.html();
									targetUI = moverNode.next().html();
									sourceNode.html(targetTitle);
									sourceNode.next().html(targetUI);
									moverNode.html(sourceTitle);
									moverNode.next().html(sourceUI);
								}
							}
						} else {
							if (moverNode.html() != "" || moverNode.html() != "&nbsp;") {
								//对调
								var sourceTitle = sourceNode.prev().html();
								var sourceUI = sourceNode.html();
								var targetTitle = moverNode.prev().html();
								var targetUI = moverNode.html();
								if (moverNode.children().is("label")) {
									//当前为子表 或actionsoft对调与其他元素对调
									if (sourceNode.hasClass("aws-form-ux-gridbg") || sourceNode.hasClass("aws-form-ux-actionsoft") || moverNode.hasClass("aws-form-ux-gridbg") || moverNode.hasClass("aws-form-ux-actionsoft")) {
										swapSubAndComp(sourceNode, moverNode);
									} else {
										targetTitle = moverNode.html();
										targetUI = moverNode.next().html();
										sourceNode.prev().html(targetTitle);
										sourceNode.html(targetUI);
										moverNode.html(sourceTitle);
										moverNode.next().html(sourceUI);
									}
								} else {
									sourceNode.prev().html(targetTitle);
									sourceNode.html(targetUI);
									if (moverNode.children().is("label")) {
										moverNode.html(sourceTitle);
										moverNode.next().html(sourceUI);
									} else if (moverNode.children().attr("class").indexOf("AWSUI_") > -1) {
										moverNode.prev().html(sourceTitle);
										moverNode.html(sourceUI);
									}
								}
							}
						}
					}
				}, 50);
			}
		}
		setTimeout(function () {
			addTipEvent();
			//保存一下设计器
			// saveForm(false);
		}, 60);
	});
	$("#tip,#rowDiv").hide();
}

//组合组件
function combinationUI(obj, e, flag) {
	isSave = false;
	editor.undoManager.transact(function () {
		if (currentNode) {
			//拖拽源
			var parentNode = obj.parent();
			var currentNodeParent = currentNode.parent();
			var percentage = 100;
			if (parentNode.attr("class") == "required") {
				parentNode = parentNode.parent();
			}
			if (currentNodeParent.attr("class") == "required") {
				currentNodeParent = currentNodeParent.parent();
			}
			var n = getChildrenByNode(obj);
			var mynode = getChildrenByNode(moverNode);
			if (flag) {
				setTimeout(function () {
					if (n.is("label")) {
						var node = getChildrenByNode(obj.next());
						//检测当前移动目标放置在内部组合字段上时
						var tr_ui = moverNode.parent().parent().parent().parent().parent();
						var tr_ui_parent = tr_ui.parent().parent().parent();
						if (tr_ui.length > 0 && tr_ui_parent.length > 0) {
							if (tr_ui.attr("id") == "tr_ui") {
								moverNode = tr_ui_parent.prev();
							}
						}
						var tnode = moverNode.next();
						var uid = node.attr('id');
						var tuid = tnode.attr('id');
						$(".placeHolder").css("cursor", "");
						var sourceTitle = obj.html();
						var sourceUI = obj.next().html();
						var targetTitle = moverNode.prev().html();
						var targetUI = moverNode.html();
						if (mynode.length > 0) {
							if (mynode.hasClass("awsui-ux-title") || mynode.hasClass("aws-form-ux-title")) {
								targetTitle = moverNode.html();
								targetUI = moverNode.next().html();
								obj.next().html("&nbsp;");
								obj.html("&nbsp;");
							} else {
								obj.html("&nbsp;");
								obj.next().html("&nbsp;");
								tuid = moverNode.children().attr('id');
							}
							if (moverNode.hasClass("awsui-ux-title") || moverNode.hasClass("aws-form-ux-title")) {
								targetTitle = moverNode.html();
								targetUI = moverNode.next().html();
							} else {
								targetTitle = moverNode.prev().html();
								targetUI = moverNode.html();
							}
						}
						var tableHtml = "";
						var moverNodeNext = moverNode.next();
						if (moverNode.length > 0 && (moverNodeNext.length == 0 || moverNodeNext.hasClass("awsui-ux-title"))) {
							moverNodeNext = moverNode;
						}
						//组合新的布局
						if (moverNode.parent().parent().parent().parent().parent().children().length == 0) {//|| (!currentTd.children().has(".groupTable"))
							tableHtml += "<table width='100%' class='groupTable' cellspacing='0' cellpadding='0'>";
							tableHtml += "<tr id='tr_ui'>";
							tableHtml += "<td id='" + uid + "_td' style='width:" + percentage + "%'>";
							tableHtml += "<table style='width:100%;' cellspacing='0' cellpadding='0'>";
							tableHtml += "<tr>";
							tableHtml += "<td id='" + uid + "_prefix' style='white-space: nowrap;padding-right:3px !important;' >";
							tableHtml += "";
							tableHtml += "</td>";
							tableHtml += "<td >";
							tableHtml += sourceUI;
							;
							//sourceTitle +
							tableHtml += "</td>";
							tableHtml += "<td id='" + uid + "_suffix' style='white-space: nowrap;' >";
							tableHtml += "";
							tableHtml += "</td>";
							tableHtml += "</tr>";
							tableHtml += "</table>";
							tableHtml += "</td>";
							tableHtml += "</tr>";
							tableHtml += "</table>";
							if (moverNode.prev().length > 0) {
								moverNode.html(tableHtml);
							} else {
								moverNode.next().html(tableHtml);
							}
							obj.html("&nbsp;");
							obj.next().html("&nbsp;");
						} else if (moverNodeNext.children().children().children('#tr_ui').length == 0) {
							tuid = getChildrenByNode(moverNode).attr('id');
							var table2Html = "";
							table2Html += "<table width='100%' class='groupTable' cellspacing='0' cellpadding='0'>";
							table2Html += "<tr id='tr_ui'>";
							table2Html += "<td id='" + tuid + "_td' style='width:50%' >";
							table2Html += "<table style='width:100%;' cellspacing='0' cellpadding='0'>";
							table2Html += "<tr>";
							table2Html += "<td id='" + tuid + "_prefix' style='white-space: nowrap;padding-right:3px !important;' >";
							table2Html += "";
							table2Html += "</td>";
							table2Html += "<td>";
							table2Html += targetUI;
							;
							//targetTitle +
							table2Html += "</td>";
							table2Html += "<td id='" + tuid + "_suffix' style='white-space:nowarp;' >";
							table2Html += "";
							table2Html += "</td>";
							table2Html += "</tr>";
							table2Html += "</table>";
							table2Html += "</td>";
							table2Html += "<td id='" + uid + "_td' style='width:50%'>";
							table2Html += "<table style='width:100%;' cellspacing='0' cellpadding='0'>";
							table2Html += "<tr>";
							table2Html += "<td id='" + uid + "_prefix' style='white-space:nowarp;' >";
							table2Html += "";
							table2Html += "</td>";
							table2Html += "<td>";
							table2Html += sourceUI;
							;
							//sourceTitle +
							table2Html += "</td>";
							table2Html += "<td id='" + uid + "_suffix'style='white-space: nowrap;' >";
							table2Html += "";
							table2Html += "</td>";
							table2Html += "</tr>";
							table2Html += "</table>";
							table2Html += "</td>";
							table2Html += "</tr>";
							table2Html += "</table>";
							if (moverNode.hasClass("awsui-ux-title") || moverNode.hasClass("aws-form-ux-title")) {
								//currentTd.prev().html(sourceTitle);
								moverNode.next().html(table2Html);
							} else {
								//currentTd.html(sourceTitle);
								moverNode.html(table2Html);
							}
							obj.html("&nbsp;");
							obj.next().html("&nbsp;");
						} else {
							var parent = moverNodeNext.children().children().children();
							var count = parent.children("td").length;
							//alert(count);
							//alert(percentage);
							var tmpAverage = percentage / (parseInt(count) + 1);
							var average = tmpAverage.toFixed(0);
							//同步其他td为当前百分比
							parent.children("td").each(function (index) {
								$(this).css("width", average + "%");
								// if ($(this).attr("style") && $(this).attr("style").indexOf("%") > -1) {
								// } else {
								// }
							});
							var html = "";
							html += "<td id='" + uid + "_td' style='width:" + average + "%' >";
							html += "<table style='width:100%;' cellspacing='0' cellpadding='0'>";
							html += "<tr>";
							html += "<td id='" + uid + "_prefix' style='white-space: nowrap;padding-right:3px !important;' >";
							html += "";
							html += "</td>";
							html += "<td>";
							html += sourceUI;
							;
							html += "</td>";
							html += "<td id='" + uid + "_suffix' style='white-space:nowarp;' >";
							html += "";
							html += "</td>";
							html += "</tr>";
							html += "</table>";
							//sourceTitle +
							html += "</td>";
							var tr = moverNodeNext.children().children().children();
							$(html).appendTo($(tr));
							//tr.after();
							obj.html("&nbsp;");
							obj.next().html("&nbsp;");
						}
					} else {
						//当前拖拽节点
						var node = getChildrenByNode(obj.next());
						var tnode = moverNode.next();
						var uid = node.attr('id');
						var tuid = tnode.attr('id');
						$(".placeHolder").css("cursor", "");
						var sourceTitle = obj.html();
						var sourceUI = obj.next().html();
						var targetTitle = moverNode.prev().html();
						var targetUI = moverNode.html();
						if (verticalLayout) {
							uid = obj.attr('id');
							var moveNod = moverNode.find("input");
							tuid = moveNod.attr('id');
							sourceUI = obj[0].outerHTML;
							targetUI = moveNod[0].outerHTML;
						} else {
							if (mynode.length > 0) {
								if (mynode.hasClass("awsui-ux-title") || mynode.hasClass("aws-form-ux-title")) {
									targetTitle = moverNode.html();
									targetUI = moverNode.next().html();
									obj.prev().html("&nbsp;");
									obj.html("&nbsp;");
								} else if (mynode.attr("class").indexOf('AWSUI_') > -1) {
									obj.html("&nbsp;");
									obj.next().html("&nbsp;");
									tuid = moverNode.children().attr('id');
								}
								if (moverNode.hasClass("awsui-ux-title") || moverNode.hasClass("aws-form-ux-title")) {
									targetTitle = moverNode.html();
									targetUI = moverNode.next().html();
								} else {
									targetTitle = moverNode.prev().html();
									targetUI = moverNode.html();
								}
							}
						}
						var tableHtml = "";
						//组合新的布局
						if (moverNode.parent().parent().parent().parent().parent().children().length == 0) {//|| (!currentTd.children().has(".groupTable"))
							tableHtml += "<table width='100%' class='groupTable' cellspacing='0' cellpadding='0'>";
							tableHtml += "<tr id='tr_ui'>";
							tableHtml += "<td id='" + uid + "_td' style='width:\"" + percentage + "%\"'>";
							tableHtml += "<table style='width:100%;' cellspacing='0' cellpadding='0'>";
							tableHtml += "<tr>";
							tableHtml += "<td id='" + uid + "_prefix' style='white-space: nowrap;padding-right:3px !important;' >";
							tableHtml += "";
							tableHtml += "</td>";
							tableHtml += "<td>";
							tableHtml += sourceUI;
							;
							//sourceTitle +
							tableHtml += "</td>";
							tableHtml += "<td id='" + uid + "_suffix' style='white-space:nowarp;' >";
							tableHtml += "";
							tableHtml += "</td>";
							tableHtml += "</tr>";
							tableHtml += "</table>";
							tableHtml += "</td>";
							tableHtml += "</tr>";
							tableHtml += "</table>";
							if (verticalLayout) {
								moverNode.find('input').remove();
								moverNode.append(tableHtml);
								obj.parent().html("&nbsp;");
							} else {
								if (moverNode.hasClass("awsui-ux-title") || moverNode.hasClass("aws-form-ux-title")) {
									moverNode.next().html(tableHtml);
								} else {
									moverNode.html(tableHtml);
								}
								obj.html("&nbsp;");
								obj.next().html("&nbsp;");
							}
						} else if (moverNode.next().children().children().children('#tr_ui').length == 0) {
							if (!verticalLayout) {
								tuid = getChildrenByNode(moverNode).attr('id');
							}
							var table2Html = "";
							table2Html += "<table width='100%' class='groupTable' cellspacing='0' cellpadding='0'>";
							table2Html += "<tr id='tr_ui'>";
							table2Html += "<td id='" + uid + "_td' style='width:\"50%\"'>";
							table2Html += "<table style='width:100%;' cellspacing='0' cellpadding='0'>";
							table2Html += "<tr>";
							table2Html += "<td id='" + uid + "_prefix' style='white-space: nowrap;padding-right:3px !important;' >";
							table2Html += "";
							table2Html += "</td>";
							table2Html += "<td>";
							table2Html += sourceUI;
							;
							// sourceTitle +
							table2Html += "</td>";
							table2Html += "<td id='" + uid + "_suffix' style='white-space:nowarp;' >";
							table2Html += "";
							table2Html += "</td>";
							table2Html += "</tr>";
							table2Html += "</table>";
							table2Html += "</td>";
							table2Html += "<td id='" + tuid + "_td' style='width:\"50%\"' >";
							table2Html += "<table style='width:100%;' cellspacing='0' cellpadding='0'>";
							table2Html += "<tr>";
							table2Html += "<td id='" + tuid + "_prefix' style='white-space: nowrap;padding-right:3px !important;' >";
							table2Html += "";
							table2Html += "</td>";
							table2Html += targetUI;
							;
							//targetTitle +
							table2Html += "</td>";
							table2Html += "<td id='" + tuid + "_suffix' style='white-space:nowarp;' >";
							table2Html += "";
							table2Html += "</td>";
							table2Html += "</tr>";
							table2Html += "</table>";
							table2Html += "</td>";
							table2Html += "</tr>";
							table2Html += "</table>";
							if (verticalLayout) {
								moverNode.find('input').remove();
								moverNode.append(table2Html);
								obj.parent().html("&nbsp;");
							} else {
								if (moverNode.hasClass("awsui-ux-title") || moverNode.hasClass("aws-form-ux-title")) {
									moverNode.next().html(table2Html);
								} else {
									moverNode.html(table2Html);
								}
								obj.html("&nbsp;");
								obj.next().html("&nbsp;");
							}
						} else {
							var parent = moverNode.next().children().children().children();
							var count = parent.children("td").length;
							//alert(count);
							//alert(percentage);
							var tmpAverage = percentage / (parseInt(count) + 1);
							var average = tmpAverage.toFixed(0);
							//同步其他td为当前百分比
							parent.children("td").each(function (index) {
								if ($(this).attr("style") && $(this).attr("style").indexOf("%") > -1) {
								} else {
									$(this).css("width", average + "%");
								}
							});
							var html = "";
							html += "<td id='" + uid + "_td' style='width:" + average + "%' >";
							tableHtml += "<table style='width:100%;' cellspacing='0' cellpadding='0'>";
							tableHtml += "<tr>";
							tableHtml += "<td id='" + uid + "_prefix' style='white-space: nowrap;padding-right:3px !important;' >";
							tableHtml += "";
							tableHtml += "</td>";
							tableHtml += "<td>";
							html += sourceUI.replace("type=", "style='width:98%;' type=");
							;
							//sourceTitle +
							tableHtml += "</td>";
							tableHtml += "<td id='" + uid + "_suffix' style='white-space:nowarp;' >";
							tableHtml += "";
							tableHtml += "</td>";
							tableHtml += "</tr>";
							tableHtml += "</table>";
							html += "</td>";
							var tr = moverNode.next().children().children().children();
							$(html).appendTo($(tr));
						}
					}
					combinationTips(moverNode);
					//var mynode=	getChildrenByNode(moverNode);
					// addCombinationTip(node);
					// if (mynode.hasClass('groupTable')) {
					// $("#widthNumber_div").show();
					// }
				}, 50);
			}
		}
		//设置组合提示信息
		setTimeout(function () {
			//beforeMoveUI(obj, obj.next());
			$("#designer_ifr").contents().find("td[id*='_prefix']").focus(function () {
				var value = $(this)[0].innerText;
				$(this).blur(function () {
					if (value != $(this)[0].innerText) {
						isSave = false;
					}
				});
			});
			$("#designer_ifr").contents().find("td[id*='_suffix']").focus(function () {
				var value = $(this)[0].innerText;
				$(this).blur(function () {
					if (value != $(this)[0].innerText) {
						isSave = false;
					}
				});
			});
			addTipEvent();
			//保存一下设计器
		}, 60);
	});
}

function combinationTips(node) {
	var p = node.parent().parent().parent().parent().parent().parent().parent();
	if (p.length > 0) {
		if (p.parent() && p.hasClass('groupTable')) {
			node = p.parent();
		}
	}
	var mynode = getChildrenByNode(node);
	addCombinationTip(node);
	if (mynode.hasClass('groupTable')) {
		$("#widthNumber_div").show();
	}
}

//移动(插入指定ui后方)其他元素后移动
function moveUI(sourceNode, e, flag) {
	isSave = false;
	//拖拽目标
	var targetNode = currentTd;
	//拖拽源的标题
	if (sourceNode.hasClass("awsui-ux-title") || sourceNode.hasClass("aws-form-ux-title")) {
		//检测源和目标的位置关系
		var flag = checkInsertPosition(sourceNode, targetNode);
		if (flag == "before") {
			//alert("所有元素前移");
			var tmpSourceTitleHtml = sourceNode.html();
			var tmpSourceContentHtml = sourceNode.next().html();
			if (sourceNode.next()) {
				if (targetNode.hasClass("awsui-ux-title") || targetNode.hasClass("aws-form-ux-title")) {
					beforeMoveUI(sourceNode, sourceNode.next(), targetNode);
					targetNode.html(tmpSourceTitleHtml);
					targetNode.next().html(tmpSourceContentHtml);
				} else {
					//如果不是titleNode向前找
					beforeMoveUI(sourceNode, sourceNode.next(), targetNode.prev());
					targetNode.prev().html(tmpSourceTitleHtml);
					targetNode.html(tmpSourceContentHtml);
				}
			}
		} else {
			var tmpSourceTitleHtml = sourceNode.html();
			var tmpSourceContentHtml = sourceNode.next().html();
			if (sourceNode.next()) {
				if (targetNode.hasClass("awsui-ux-title") || targetNode.hasClass("aws-form-ux-title")) {
					afterMoveUI(sourceNode, sourceNode.next(), targetNode);
					targetNode.html(tmpSourceTitleHtml);
					targetNode.next().html(tmpSourceContentHtml);
				} else {
					//如果是是titleNode向前找
					afterMoveUI(sourceNode, sourceNode.next(), targetNode.prev());
					targetNode.prev().html(tmpSourceTitleHtml);
					targetNode.html(tmpSourceContentHtml);
				}
			}
		}
	}
	addTipEvent();
	//保存一下设计器
}

//检查当前元素在目标元素的前方(-1)还是后方 (1)
function checkInsertPosition(sourceNode, targetNode) {
	var scount = 0;
	var tcount = 0;
	var isbreak = false;
	$("#designer_ifr").contents().find("#table_container").children("tbody").children("tr").each(function (i) {
		var tr = this;
		if (isbreak) {
			return false;
		}
		$(tr).children().each(function (j) {
			if ($(this).html() == sourceNode.html()) {
				scount++;
				isbreak = true;
				return false;
			}
			if ($(this).html() == targetNode.html()) {
				tcount++;
				isbreak = true;
				return false;
			}
		});
	});
	if (scount > tcount) {
		return "before";
	} else {
		return "after";
	}
}

//取消组合
function unGroupUI(id) {
	isSave = false;
	var obj = $("#designer_ifr").contents().find('#' + id);
	var parentNode = getParentByNode(obj);
	var parentPNode = parentNode.parent().parent().parent().parent().parent().parent().parent().parent();
	var innerhtml = parentNode.html();
	var sourceNodeTitle = "";
	var sourceNodeContent = "";
	var tips = $("div[id*=_tip][class='tip']:visible").length;
	var tipsId = $("div[id*=_tip][class='tip']:visible").attr("id");
	//同步更新该行的标题
	var obj_td = $("#designer_ifr").contents().find("#" + id + "_td");//解除对象所在的td
	var objnextId = "";
	var firstAndTwo = false;//解除的对象是第一个且当前只有两个UI组件时 为 true
	if (obj_td.length == 0) {
		obj_td = $("#designer_ifr").contents().find("#" + id + "Label_td");
	}
	if (obj_td.prev().length == 0) {//解除第一个时  更新标题
		objnextId = obj_td.next()[0].id;
		if (objnextId.endWith("Label_td")) {
			objnextId = objnextId.replace('Label_td', '')
		} else if (objnextId.endWith('_td')) {
			objnextId = objnextId.replace('_td', '');
		}
		if (tips == 2) {
			firstAndTwo = true;
		} else {
			if (uiTitles[objnextId] != undefined) {
				parentPNode.prev('.awsui-ux-title').html(uiTitles[objnextId]);
			}
		}
	}
	if (tips == 2) {//只有2个组合时  全部解除
		if (obj_td.prev().length > 0) {//解除的是第二个
			objnextId = obj_td.prev()[0].id;
			if (objnextId.endWith("Label_td")) {
				objnextId = objnextId.replace('Label_td', '')
			} else if (objnextId.endWith('_td')) {
				objnextId = objnextId.replace('_td', '');
			}
			parentPNode.html($("#designer_ifr").contents().find('#' + objnextId).parent().html());
		} else {//解除的是第一个时
		}
	}
	if (firstAndTwo) {
		parentNode = getParentByNode($("#designer_ifr").contents().find('#' + objnextId));
	}
	if (parentNode.length > 0) {
		if (parentNode.prev().html() != "") {
			sourceNodeTitle = parentNode.prev().html();
		} else if (parentNode.next().html() != "") {
			sourceNodeTitle = parentNode.next().html();
		}
		sourceNodeContent = parentNode.html();
	}
	//将元素移动至最后一个单元格
	if (tips > 1) {
		var insertNode = getInsertTd();
		//查找table最后一行遍历最后一行的每一个td找到空列填入
		if (insertNode) {
			if (insertNode.next().length > 0) {
				if (sourceNodeTitle == '') {
					var title = uiTitles[id];
					if (firstAndTwo) {
						title = uiTitles[objnextId];
					}
					sourceNodeTitle = "<label id='" + title + "Label' class='aws-form-ux-label' for='" + title + "'>" + title + "</label>";
				}
				insertNode.html(sourceNodeTitle);
				insertNode.next().html(sourceNodeContent);
			}
		} else {
			//如果不存在空行
			var newTrColumnNum = getLastRowColumnNum();
			//创建新的行
			if (newTrColumnNum) {
				createRow(newTrColumnNum);
			}
			insertNode = getInsertTd();
			//将内容填入
			if (insertNode) {
				if (insertNode.next().length > 0) {
					if (sourceNodeTitle == "") {
						if (sourceNodeContent) {
							var filed = $(sourceNodeContent).attr("id");
							if (filed) {
								sourceNodeTitle = "<label id='" + filed + "Label' class='aws-form-ux-label' for='" + filed + "'>" + uiTitles[filed] + "</label>";
							}
						}
					}
					insertNode.html(sourceNodeTitle);
					insertNode.next().html(sourceNodeContent);
				}
			}
		}
	}
	var content = "";
	if (tips == 1) {
		//当只有一个元素时记录元素html
		var field = tipsId.substring(0, tipsId.indexOf("_tip"));
		var fobj = $("#designer_ifr").contents().find('#' + field);
		var parentNode2 = getParentByNode(fobj);
		content = parentNode2.html();
	}
	//取消之前的td
	if (firstAndTwo) {
		if ($("#designer_ifr").contents().find('#' + id).parent().hasClass("required")) {
			parentPNode.html($("#designer_ifr").contents().find('#' + id).parent().parent().html());
		} else {
			parentPNode.html($("#designer_ifr").contents().find('#' + id).parent().html());
		}
	}
	cannelGroupState(obj);
	if (tips == 1) {
		//将元素重新写入当前td
		parentPNode.html(content);
	}
	addTipEvent();
	//保存
	onMouseOverUI();
}

//取消组合状态
function cannelGroupState(obj) {
	isSave = false;
	//检查当前表格中组合字段个数，如果只剩下一个则一组则删除当前组合容器 恢复之前状态
	var titleNode;
	var contentNode;
	var parentNode = getParentByNode(obj);
	var tr = parentNode.parent().parent().parent().parent().parent();
	tr.children("td").each(function () {
		var td = $(this);
		if (parentNode.parent().parent().parent().parent().attr("id") == td.attr("id")) {
			//删除此td
			td.remove();
		}
	});
	//检查当前table中td的个数当td只剩下一个时去掉table
	if (tr.children("td").length == 0) {
		tr.parent().parent().remove();
	}
	$("div[id*='_tip']").hide();
}

//检查最后一行tr中td是否有两个或以上连续空td 并返回标题td
function getInsertTd() {
	var iscreat = false;
	var node;
	var count = 0;
	var trObj = $("#designer_ifr").contents().find("#table_container").children().children("tr:last");
	if ($("#designer_ifr").contents().find("#table_container").length == 0) {
		trObj = $("#designer_ifr").contents().find("#aws-form-maintable .awsui-ux").children("tbody").children("tr:last");
	}
	if (trObj.children().length == 0 && trObj.prev().length > 0) {
		trObj = trObj.prev();
	}
	if (trObj.find('.awsui-ux-title').length == 0 && trObj.children('td:first').hasClass('aws-form-ux-gridbg')) {
		if (trObj.prev().length > 0) {
			trObj = trObj.prev();
		}
	}
	trObj.children().each(function () {
		var td = $(this);
		if (td.hasClass("awsui-ux-title") || td.hasClass("aws-form-ux-title")) {
			if (count == 0) {
				if ((td.html() == "" || td.html() == "&nbsp;") && (td.next().html() == "" || td.next().html() == "&nbsp;")) {
					count++;
					node = td;
				}
			}
		} else {
			if (count == 0) {
				if ((td.html() == "" || td.html() == "&nbsp;") && (td.prev().html() == "" || td.prev().html() == "&nbsp;")) {
					count++;
					node = td;
				}
			}
		}
	});
	return node;
}

//创建指定的1行
function createRow(columnNum) {
	isSave = false;
	var html = "";
	if (columnNum > 0) {
		if (columnNum % 2 == 0) {
			columnNum = columnNum / 2;
		} else {
			columnNum = columnNum / 2 + 1;
		}
		if (clientType == 'mobile') {
			columnNum = 1;
		}
		html += "<tr>";
		for (var i = 0; i < columnNum; i++) {
			html += "<td class='awsui-ux-title'>&nbsp;</td>";
			html += "<td class='aws-form-ux-content'>&nbsp;</td>";
		}
		html += "</tr>";
	}
	var tr = $(html);
	if ($("#designer_ifr").contents().find("#table_container tr:last").find('.aws-form-ux-gridbg').length > 0) {
		$("#designer_ifr").contents().find("#table_container tr:last").before(tr);
	} else {
		$("#designer_ifr").contents().find("#table_container").children("tbody").append(tr);
	}
}

//返回最后一行的列数
function getLastRowColumnNum() {
	var columnNum = 0;
	var lastTds = $("#designer_ifr").contents().find("#table_container").children("tbody").children("tr:last").children();
	var lastTR = $("#designer_ifr").contents().find("#table_container").children("tbody").children("tr:last");
	if ($("#designer_ifr").contents().find("#table_container").length == 0) {
		lastTR = $("#designer_ifr").contents().find("#aws-form-maintable .awsui-ux").children("tbody").children("tr:last");
	}
	if (lastTR.children().length == 0 && lastTR.prev().length > 0) {
		lastTR = lastTR.prev();
	}
	if (lastTR.find('.awsui-ux-title').length == 0 && lastTR.children('td:first').hasClass('aws-form-ux-gridbg')) {
		if (lastTR.prev().length > 0) {
			lastTR = lastTR.prev();
		}
	}
	lastTds = lastTR.children();
	lastTds.each(function () {
		//检查最后一行中是否含有跨行单元格
		var td = $(this);
		if (td.attr("colspan")) {
			var colspanCount = td.attr("colspan");
			columnNum += parseInt(colspanCount) - 1;
		}
		columnNum++;
	});
	return columnNum;
}

//向前移动组件单元格
function beforeMoveUI(sourceTitleNode, sourceCntentNode, tTitleNode) {
	isSave = false;
	if (tTitleNode) {
		if (sourceTitleNode.html() == tTitleNode.html()) {
			return;
		}
	}
	//同一行中有两个空闲的td
	if (sourceCntentNode.next().length > 0 && sourceCntentNode.next().next().length > 0) {
		//同一行中下一个节点还有值 无论是否空交换位置
		var targetTitleNode = sourceCntentNode.next();
		var targetContentNode = sourceCntentNode.next().next();
		//后面的前移
		if (targetContentNode.attr("colspan") == undefined) {
			sourceTitleNode.html(targetTitleNode.html());
			sourceCntentNode.html(targetContentNode.html());
			beforeMoveUI(targetTitleNode, targetContentNode, tTitleNode);
		} else {
			sourceTitleNode.html("&nbsp;");
			sourceCntentNode.html("&nbsp;");
		}
	} else {
		//不在同一行 获取下一行的tr
		var nextTr = getParentByNode(sourceCntentNode).next();
		if (nextTr.length > 0) {
			var title = nextTr.children().first();
			var ui = title.next();
			if (ui.attr("colspan") == undefined) {
				//后面的前移
				sourceTitleNode.html(title.html());
				sourceCntentNode.html(ui.html());
				beforeMoveUI(title, ui, tTitleNode);
			} else {
				sourceTitleNode.html("&nbsp;");
				sourceCntentNode.html("&nbsp;");
			}
		} else {
			sourceTitleNode.html("&nbsp;");
			sourceCntentNode.html("&nbsp;");
		}
	}
}

//向后移动所有单元格
function afterMoveUI(sourceTitleNode, sourceCntentNode, tTitleNode) {
	isSave = false;
	if (tTitleNode) {
		if (sourceTitleNode.html() == tTitleNode.html()) {
			return;
		}
	}
	//同一行中有两个空闲的td
	if (sourceTitleNode.prev().length > 0 && sourceTitleNode.prev().prev().length > 0) {
		//同一行中上一个节点还有值 无论是否空交换位置
		var targetTitleNode = sourceTitleNode.prev().prev();
		var targetContentNode = sourceTitleNode.prev();
		//前面的后移
		if (targetContentNode.attr("colspan") == undefined) {
			sourceTitleNode.html(targetTitleNode.html());
			sourceCntentNode.html(targetContentNode.html());
			afterMoveUI(targetTitleNode, targetContentNode, tTitleNode);
		} else {
			sourceTitleNode.html("&nbsp;");
			sourceCntentNode.html("&nbsp;");
		}
	} else {
		//不在同一行 获取下一行的tr
		var prevTr = getParentByNode(sourceTitleNode).prev();
		if (prevTr.length > 0) {
			var title = prevTr.children().last().prev();
			var ui = prevTr.children().last();
			if (ui.attr("colspan") == undefined) {
				//后面的前移
				sourceTitleNode.html(title.html());
				sourceCntentNode.html(ui.html());
				afterMoveUI(title, ui, tTitleNode);
			} else {
				sourceTitleNode.html("&nbsp;");
				sourceCntentNode.html("&nbsp;");
			}
		} else {
			sourceTitleNode.html("&nbsp;");
			sourceCntentNode.html("&nbsp;");
		}
	}
}

//向后移动所有单元格
function afterGroupMoveUI(sourceTitleNode, sourceCntentNode, tTitleNode) {
	isSave = false;
	if (tTitleNode) {
		if (sourceTitleNode.html() == tTitleNode.html()) {
			return;
		}
	}
	//同一行中有两个空闲的td
	if (sourceTitleNode.prev().length > 0 && sourceTitleNode.prev().prev().length > 0) {
		//同一行中上一个节点还有值 无论是否空交换位置
		var targetTitleNode = sourceTitleNode.prev().prev();
		var targetContentNode = sourceTitleNode.prev();
		//前面的后移
		if (targetContentNode.attr("colspan") == undefined) {
			sourceTitleNode.html(targetTitleNode);
			sourceCntentNode.html(targetContentNode);
			afterMoveUI(targetTitleNode, targetContentNode, tTitleNode);
		} else {
			sourceTitleNode.html("&nbsp;");
			sourceCntentNode.html("&nbsp;");
		}
	} else {
		//不在同一行 获取下一行的tr
		var prevTr = getParentByNode(sourceTitleNode).prev();
		if (prevTr.length > 0) {
			var title = prevTr.children().last().prev();
			var ui = prevTr.children().last();
			if (ui.attr("colspan") == undefined) {
				//后面的前移
				sourceTitleNode.html(title.html());
				sourceCntentNode.html(ui.html());
				afterMoveUI(title, ui, tTitleNode);
			} else {
				sourceTitleNode.html("&nbsp;");
				sourceCntentNode.html("&nbsp;");
			}
		} else {
			sourceTitleNode.html("&nbsp;");
			sourceCntentNode.html("&nbsp;");
		}
	}
}

function resetDrag(obj, e, flag) {
	var o = getSourceNodeObj();
	if (o.length > 0) {
		obj = o;
	}
	//检查当前元素被选中了
	var isMove = $("#designer_ifr").contents().find(".sourceFocus").length > 0 ? true : false;
	isMove = isMove && (currentTd.html() != obj.html());
	var parent = getParentByNode(obj);
	if (obj.length > 0) {
		if (obj.hasClass("awsui-ux-title") || obj.hasClass("aws-form-ux-title")) {
			obj.removeClass("sourceFocus");
			obj.next().removeClass("sourceFocus");
			//alert("移除焦点1");
			$(".placeHolder").hide();
		} else {
			obj.removeClass("sourceFocus");
			obj.prev().removeClass("sourceFocus");
			//alert("移除焦点2");
			$(".placeHolder").hide();
		}
	}
	$(".placeHolder").hide();
	//$("#designer_ifr").contents().find(".mce-item-selected").removeClass('mce-item-selected');
	//重置数据之后计算最后放置的位置
	dropDiv(obj, e, flag, isMove);
}

function addDrag(obj) {
	// $("#tip").hide();
	$("div[id*='_tip']").hide();
	$("#rowDiv").hide();
	// $("#designer_ifr").contents().find("#table_container td").removeClass('sourceFocus');
	if (verticalLayout) {
		if (!obj.hasClass('targetFocus')) {
			obj.removeClass('sourceFocus').addClass('sourceFocus');
		}
	} else {
		var parentNode = getParentByNode(obj);
		if (obj.hasClass("awsui-ux-title") || obj.hasClass("aws-form-ux-title")) {
			if (!obj.hasClass('targetFocus')) {
				obj.next().removeClass('sourceFocus').addClass('sourceFocus');
				obj.removeClass('sourceFocus').addClass('sourceFocus');
			}
		} else if (obj.hasClass("aws-form-ux-gridbg")) {//子表处理
			obj.removeClass('sourceFocus').addClass('sourceFocus');
		} else {
			if (obj.attr('class')) {
				if (obj.attr('class').indexOf("AWSUI_") == -1) {
					parentNode = obj;
				}
			}
			//组合后的样式
			if (parentNode.parent()) {
				if (parentNode.parent().attr("id") == "tr_ui") {
					parentNode.removeClass('sourceFocus').addClass('sourceFocus');
				} else {
					if (obj.attr('class')) {
						if (obj.attr('class').indexOf("AWSUI_") == -1) {
							if (parentNode.hasClass('awsui-ux-title') && (parentNode.html() != "&nbsp;" && parentNode.html() != " ")) {
								parentNode.removeClass('sourceFocus').addClass('sourceFocus');
								parentNode.next().removeClass('sourceFocus').addClass('sourceFocus');
							}
						}
					}
				}
			}
		}
	}
}

function getSourceNodeObj() {
	var sNode = $("#designer_ifr").contents().find(".sourceFocus").first();
	if (sNode.hasClass("aws-form-ux-content")) {
		return sNode.prev();
	} else {
		return sNode;
	}
}

//控制gird中的操作项是否可见**/
function setGridItemShow() {
	if (currentNode) {
		var formItemId = currentNode.attr("id");
		var template = gridTemplateFiles[formItemId];
		if (template == undefined || template == "") {
			$("#delSubTemplate").hide();
			$("#gridPreview").hide();
		} else {
			$("#delSubTemplate").show();
			$("#gridPreview").show();
		}
	}
}

//控制是否显示滚动条是否勾选**/
function isSelectGrid() {
	if (currentNode) {
		if (currentNode.parent().css("overflow") == "auto") {
			$("#isScrollGrid").check("option", "checked", true);
		} else {
			$("#isScrollGrid").check("option", "checked", false);
		}
	}
}

/**设置子表tipcss**/
function setGridTipCss(obj, scrollTop) {
	//控制gird中的操作项是否可见
	if (obj) {
		var id = obj.attr("id");
		var gridType = eval("gridTypes.grid_" + currentNode.attr("id").replaceAll("-", "_"));
		initFiledGrid(id);
		gridIsExist(id, clientType);
	}
	//
	isSelectGrid();
	var separaterLeft = $("#layout-separater").css("left");
	separaterLeft = parseInt(separaterLeft.replace("px", ""));
	var left = parseInt($("#left").width());
	var leftWidth = ($("#tabContent").width() - $("#workspace").width()) / 2;
	var h = 10;
	if (obj) {
		var mobileTop = 0;
		var mobileLeft = 0;
		if (clientType == "mobile") {
			mobileTop = 100;
			scrollTop += divScrollTop;
			mobileLeft = -5;
		}
		var css = {
			top: obj.offset().top + $("#toolbar").height() + obj.height() + mobileTop + h - scrollTop - 3,
			left: obj.offset().left + $("#left").width() + 10 + leftWidth + mobileLeft - 3
		};
		$("#subReportTip").css(css);
	}
}

/**设置字段子表tipcss**/
function setGridFiledTipCss(obj, scrollTop) {
	//控制gird中的操作项是否可见
	/*if (obj) {
	 var id = obj.attr("id");
	 var gridType = eval("gridTypes.grid_" + currentNode.attr("id").replaceAll("-", "_"));
	 gridIsExist(id, clientType);
	 }*/
	//
	//isSelectGrid();
	var separaterLeft = $("#layout-separater").css("left");
	separaterLeft = parseInt(separaterLeft.replace("px", ""));
	var left = parseInt($("#left").width());
	var leftWidth = ($("#tabContent").width() - $("#workspace").width()) / 2;
	var h = 10;
	if (obj) {
		var mobileTop = 0;
		var mobileLeft = 0;
		if (clientType == "mobile") {
			mobileTop = 106;
			scrollTop += divScrollTop;
			mobileLeft = -5;
		}
		var css = {
			top: obj.offset().top + $("#toolbar").height() + obj.height() + mobileTop + h - scrollTop - 3,
			left: obj.offset().left + $("#left").width() + 10 + leftWidth + mobileLeft - 3
		};
		$("#subFiledGridTip").css(css);
	}
}

/**设置actionsoft css**/
function setActionSoftTipCss(obj, scrollTop) {
	var separaterLeft = $("#layout-separater").css("left");
	separaterLeft = parseInt(separaterLeft.replace("px", ""));
	var left = parseInt($("#left").width());
	var leftWidth = ($("#tabContent").width() - $("#workspace").width()) / 2;
	var h = 10;
	if (obj) {
		var mobileTop = 0;
		var mobileLeft = 0;
		if (clientType == "mobile") {
			mobileTop = 106;
			scrollTop += divScrollTop;
			mobileLeft = -5;
		}
		var css = {
			top: obj.offset().top + $("#toolbar").height() + obj.height() + mobileTop + h - scrollTop - 3,
			left: obj.offset().left + $("#left").width() + 10 + leftWidth + mobileLeft - 3
		};
		$("#actionSoftTip").css(css);
	}
}

/**
 * 获取属性标签距组件的相对高度样式
 */
function setTipCss(obj, scrollTop) {
	var h = 9;
	//textarea少了一个像素点
	if (obj) {
		if (obj.is("textarea")) {
			h = h + 1;
		}
		var separaterLeft = $("#layout-separater").css("left");
		separaterLeft = parseInt(separaterLeft.replace("px", ""));
		var left = parseInt($("#left").width());
		var leftWidth = ($("#tabContent").width() - $("#workspace").width()) / 2;
		var mobileTop = 0;
		var mobileLeft = 0;
		if (clientType == "mobile") {
			mobileTop = 100;
			scrollTop += divScrollTop;
			mobileLeft = -5;
		}
		var top = obj.offset().top + $("#toolbar").height() + obj.height() + h + mobileTop - scrollTop;
		var left = obj.offset().left + $("#left").width() + 10 + leftWidth + mobileLeft;
		var css = {
			top: top,
			left: left
		};
		if (currentTd.css("width") && currentTd.parent().attr('id') == 'tr_ui') {
			$("#tip").css(css);
			$("#tip").hide();
		} else {
			$("#tip").css(css);
			if (!currentTd.hasClass("awsui-ux-title")) {
				// $("#tip").show();
			}
		}
		//控制调宽调窄显示
		changeAdjustShow(obj);
		var filedId = obj.attr("id");
		filedGridIsExist(filedId, clientType);
	}
}

//控制调宽调窄显示
function changeAdjustShow(obj) {
	if (obj.parent().next().length > 0 && (obj.parent().next().html() == "&nbsp;" || obj.parent().next().html() == "") && obj.parent().next()[0].nodeName == 'td') {
		$("#adjust_width").show();
	} else {
		$("#adjust_width").hide();
	}
	if (obj.parent().attr("colspan") && obj.parent().attr("colspan") > 1) {
		if (clientType == "mobile") {
			if ($("#adjust_width").css("display") == "none") {
				$("#adjust_narrow").hide();
			} else {
				$("#adjust_narrow").show();
			}
		} else {
			if ($("#adjust_width").css("display") == "none") {
				$("#adjust_narrow").hide();
			} else {
				$("#adjust_narrow").show();
			}
		}
	} else {
		$("#adjust_narrow").hide();
	}
}

/**
 * 获取属性标签距tab的相对高度样式
 */
function setTabTipCss(obj, scrollTop) {
	var h = 16;
	if (obj) {
		var mobileTop = 0;
		var mobileLeft = 0;
		if (clientType == "mobile") {
			mobileTop = 106;
			scrollTop += divScrollTop;
			mobileLeft = -5;
		}
		var css = {
			top: obj.offset().top + $("#toolbar").height() + obj.height() + mobileTop + h - scrollTop,
			left: obj.offset().left + $("#left").width() + mobileLeft + 10
		};
		$("#tabtip").css(css);
	}
}

/**
 * 获取属性标签距行的相对高度样式
 */
function setRowTipCss(obj, scrollTop, e) {
	$("#rowDiv").hide();
	var h = 32;
	var left = parseInt($("#left").width());
	var leftWidth = ($("#tabContent").width() - $("#workspace").width()) / 2;
	if (obj) {
		var mobileTop = 0;
		var mobileLeft = 0;
		if (clientType == "mobile") {
			mobileTop = 75;
			scrollTop += divScrollTop;
			mobileLeft = -5;
		}
		var objHeight = obj.height();
		if (currentThemeAppId == "_bpm.platform") {
			if (obj.find('.aws-form-ux-gridbg').length > 0) {
				h = obj.height();
			} else {
				if (objHeight > 32) {
					h = 0;
				}
				if (objHeight == 34) {
					h = 34;
				}
			}
		}
		if (clientType == 'mobile') {
			h = 0;
		}
		var css = {
			top: obj.offset().top + $("#toolbar").height() + 15 + mobileTop - h - scrollTop, // + (obj.height() / 2)
			left: obj.offset().left + $("#left").width() - 13 + leftWidth + mobileLeft
		};
		if (css.top < 0) {
			css.top = -1000;
		}
		$("#rowDiv").css(css);
	}
}

/**
 * 获取属性标签距背景块的相对高度样式
 */
function setBgBlockTipCss(obj, scrollTop, e) {
	var h = 4;
	var left = parseInt($("#left").width());
	var leftWidth = ($("#tabContent").width() - $("#workspace").width()) / 2 + 2;
	if (obj) {
		var mobileTop = 0;
		var mobileLeft = 0;
		if (clientType == "mobile") {
			mobileTop = 106;
			scrollTop += divScrollTop;
			mobileLeft = -5;
		}
		var css = {
			top: obj.offset().top + $("#toolbar").height() + obj.height() + mobileTop + h - scrollTop,
			left: obj.offset().left + $("#left").width() + h + leftWidth + mobileLeft
		};
		$("#bgBlockTip").css(css);
		hideTips();
	}
}

/**
 * 获取属性标签距背景块的相对高度样式
 */
function setTipContainerCss(obj, scrollTop, e) {
	var h = 3;
	var left = parseInt($("#left").width());
	var leftWidth = ($("#tabContent").width() - $("#workspace").width()) / 2;
	if (obj) {
		var css = {
			top: obj.offset().top + $("#toolbar").height() + obj.height() + h - scrollTop,
			left: obj.offset().left + $("#left").width() + h + leftWidth + 13
		};
		$("#tipContainer").css(css);
		hideTips();
		$("#tipContainer").show();
	}
}

/**
 * 获取属性标签距logoImg的相对高度样式
 */
function setLogoTipCss(obj, scrollTop) {
	var h = 5;
	if (obj) {
		var mobileTop = 0;
		var mobileLeft = 0;
		if (clientType == "mobile") {
			mobileTop = 106;
			scrollTop += divScrollTop;
			mobileLeft = -5;
		}
		var css = {
			top: obj.offset().top + $("#toolbar").height() + obj.height() + mobileTop + h - scrollTop,
			left: obj.offset().left + $("#left").width() + mobileLeft + 10
		};
		$("#logoTip").css(css);
	}
}

/**获取属性标签距acc的相对高度样式**/
function setAccTipCss(obj, scrollTop) {
	var h = 5;
	if (obj) {
		var mobileTop = 0;
		var mobileLeft = 0;
		if (clientType == "mobile") {
			mobileTop = 106;
			scrollTop += divScrollTop;
			mobileLeft = -5;
		}
		var css = {
			top: obj.offset().top + $("#toolbar").height() + obj.height() + h + mobileTop - scrollTop,
			left: obj.offset().left + $("#left").width() + 10 + mobileLeft
		};
		$("#acctip").css(css);
	}
}

/**获取属性标签距acc的相对高度样式    公共方法  **/
function setAccWidthTipCss(obj, scrollTop, id) {
	var h = 0;
	if (obj) {
		var mobileTop = 0;
		var mobileLeft = 0;
		if (clientType == "mobile") {
			mobileTop = 106;
			scrollTop += divScrollTop;
			mobileLeft = -5;
			if (id == 'fieldsetDelTip' || id == 'fieldsetParentTip' || id == 'segmentLineTip' || id == 'segmentTrTip' || id == 'headerTip' || id == 'historyTip' || id == 'qrCodeDataLinkTip') {
				mobileLeft = $("#designer_ifr").offset().left - 190;
			}
		}
		if (id == 'segmentLineTip' && clientType == 'mobile') {
			h += 17;
		}
		var css = {
			top: obj.offset().top + $("#toolbar").height() + obj.height() + mobileTop + h - scrollTop,
			left: obj.offset().left + $("#left").width() + 10 + mobileLeft
		};
		$("#" + id).css(css);
	}
}

function updateAccWidth() {
	var width = getAccWidth();
	$("#update_accwidth").dialog({
		title: 设置手风琴宽度
	});
	$("#accWidth").css("width", width);
}

function getAccWidth() {
	var width = editor.dom.getStyle(currentAccWidth, 'width');
	$("#accWidth").val(removePxSuffix(width));
}

/**
 *获取logo图片宽度
 */
function getLogoWidth() {
	var width = editor.dom.getStyle(currentLogo, 'width');
	$("#logoImgWidth").val(removePxSuffix(width));
}

function getLogoHeight() {
	var height = editor.dom.getStyle(currentLogo, 'height');
	$("#logoImgHeight").val(removePxSuffix(height));
}

function addSizeSuffix(size) {
	if (size == "") {
		return size;
	}
	if (/^[0-9]+$/.test(size)) {
		size += "px";
	}
	return size;
}

function removePxSuffix(size) {
	return size ? size.replace(/px$/, '') : "";
}

//保存宽度
function saveAccWidth() {
	editor.undoManager.transact(function () {
		if ($("#accWidth").val() == "") {
			try {
				parent.parent.$.simpleAlert(请输入宽度, "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(请输入宽度, "info", 2000);
			}
			return;
		}
		isSave = false;
		//currentAccWidth.css("width",$("#accWidth").val());
		editor.dom.setStyle(currentAccWidth, "width", addSizeSuffix($("#accWidth").val()));
		//editor.focus();
		$('#update_accwidth').dialog('close');
	});
}

function saveHistorySetting() {
	editor.undoManager.transact(function () {
		var w = $("#historyWidth").val();
		var h = $("#historyHeight").val();
		var num = $("#historyNum").val();
		var tmpWidth = w;
		var tmpHeight = h;
		if (h.indexOf("%") > -1) {
			tmpHeight = h.substring(0, h.indexOf("%"));
		}
		if (tmpWidth != '') {
			if (w.indexOf("%") > -1) {
				tmpWidth = w.substring(0, w.indexOf("%"));
			}
			if (isNaN(tmpWidth)) {
				try {
					parent.parent.$.simpleAlert(输入的值必须为数字, "info", 2000);
				} catch (e) {
					parent.$.simpleAlert(输入的值必须为数字, "info", 2000);
				}
				return false;
			} else if (tmpWidth < 0) {
				try {
					parent.parent.$.simpleAlert(输入的值必须大于 + "0", "info", 2000);
				} catch (e) {
					parent.$.simpleAlert(输入的值必须大于 + "0", "info", 2000);
				}
				return false;
			}
		}
		if (tmpHeight != '') {
			if (h.indexOf("%") > -1) {
				tmpHeight = h.substring(0, h.indexOf("%"));
			}
			if (isNaN(tmpHeight)) {
				try {
					parent.parent.$.simpleAlert(输入的值必须为数字, "info", 2000);
				} catch (e) {
					parent.$.simpleAlert(输入的值必须为数字, "info", 2000);
				}
				return false;
			} else if (tmpHeight < 0) {
				try {
					parent.parent.$.simpleAlert(输入的值必须大于 + "0", "info", 2000);
				} catch (e) {
					parent.$.simpleAlert(输入的值必须大于 + "0", "info", 2000);
				}
				return false;
			}
		}
		if (num == '') {
			try {
				parent.parent.$.simpleAlert("【加载个数】不允许为空", "info", 2000);
			} catch (e) {
				parent.$.simpleAlert("【加载个数】不允许为空", "info", 2000);
			}
			return false;
		} else if (isNaN(num)) {
			try {
				parent.parent.$.simpleAlert(输入的值必须为数字, "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(输入的值必须为数字, "info", 2000);
			}
			return false;
		} else if (num < 0) {
			try {
				parent.parent.$.simpleAlert(输入的值必须大于 + "0", "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(输入的值必须大于 + "0", "info", 2000);
			}
			return false;
		} else {
			if (w != '') {
				editor.dom.setStyle(currentHistory.get(0), "width", addSizeSuffix(w));
			} else {
				editor.dom.setStyle(currentHistory.get(0), "width", "auto");
			}
			if (h != '') {
				editor.dom.setStyle(currentHistory.get(0), "height", addSizeSuffix(h));
			} else {
				editor.dom.setStyle(currentHistory.get(0), "height", 'auto');
			}
			currentHistory.attr("limit", num);
		}
		$('#historySettingDlg').dialog('close');
	});
}

/**
 * 编辑器右侧初始化完毕事件
 */
function editorInitCallback() {
	editor = tinymce.get('designer');
	// var toolbar_div = $("div[class*='mce-toolbar-grp']");
	// toolbar_div.hide();
	$(".mce-panel").css("borderWidth", 0);
	setTimeout(function () {
		//添加表单内容
		var content = con.content;
		if (content.indexOf("Not find this html file") > -1 || content.indexOf(请选择对应风格重新生成) > -1) {
			//parent.awsui.MessageBox.confirm(提示, 当前表单不存在是否要自动生成+ "?", function() {
			var htmlNa = htmlName;
			if (content.indexOf("[") > -1) {
				htmlNa = content.substring(content.indexOf("[") + 1, content.indexOf("]"));
			}
			if (htmlNa) {
				var themeId = "";
				if (currentThemeAppId) {
					themeId = currentThemeAppId;
				}
				autoBuildFormHtml(clientType, htmlNa, themeId, undefined, false, true);
			} else {
				$.simpleAlert(表单名称为空检查后重试, "info", 2000);
			}
			//});
		}
		// content=content.replaceAll("[#ToolBar]","<input type='button' value='工具栏'>");
		content = replaceHtml(content, "[#", "]", "ToolBar", toolbar);
		if (content.indexOf(请选择对应风格重新生成) == -1) {
			tinymce.execCommand('mcesetcontent', false, getNewContent(content));
			//校验表单
			validateForm();
		}
		if (!isReadOnly) {
			addTipEvent();
			addTabEvent();
			addGroupTips();
		}
		var css = {
			border: 0,
			marginLeft: "auto",
			marginRight: "auto",
			marginTop: 0,
			marginBottom: 0
		};
		$("#designer_ifr").contents().find("#container").css(css);
		if (!isReadOnly) {
		} else {
			//初始化设置只读
			setTimeout(function () {
				$("#designer_ifr").contents().find("input").attr("disabled", true);
			}, 200);
		}
		//校验表单
		//svalidateForm();
		cancalEnter();
		//清空堆栈中所有数据
		if (editor.undoManager) {
			editor.undoManager.clear();
		}
		$("#designer_ifr").contents().find("td.targetFocus").removeClass('targetFocus');
		$("#designer_ifr").contents().find("#tinymce").css("overflow", "auto");
		$("#designer_ifr").contents().find("#tinymce").attr("data-mce-style", "auto");
		initBrowserTips();
		setRequired();
		initBONotDisplayField();
		if (editor.dom.get("urlFormIframe")) {
			var whStyle = $(editor.dom.get("urlFormIframe"))[0].dataset.mceStyle;
			if (whStyle.indexOf("height:100%") > -1 || whStyle.indexOf("height: 100%") > -1) {
				var h = $("#designer_ifr").innerHeight() - 118;
				if (clientType == 'mobile') {
					h = h - 16;
				}
				$(editor.dom.get("urlFormIframe")).parent().height(h);
			}
		}
		//保存
		$("#bar_save").off("click").on("click", function () {
			//setTimeout(function(){
			//validateForm(function(){
			saveForm(true);
			isSave = true;
			// });
			//},500);
			//;
		});
		if (isReadOnlyAppAuth) {
			readonlyAppFun();
		}
	}, 500);
}

/**自动构建表单**/
function autoBuildFormHtml(clientType, htlName, themeId, callback, isURLForm, isShowLoading) {
	var ca = categoryName;
	if (ca == "") {
		ca = parent.categoryName;
	}
	if (isShowLoading != false) {
		$.simpleAlert(正在构建请稍候, "loading", "no", {
			model: true
		});
	}
	var params = {};
	params.sid = sessionId;
	params.cmd = "CONSOLE_M_FORM_DESIGN_CREATE_AND_MAPS_SAVE_AJAX";
	params.formDefId = $("#formId").val();
	params.formFileName = htlName;
	params.client = clientType;
	params.formItemDefId = $("#formItemDefId").val();
	params.themeAppId = themeId;
	params.preThemeAppId = themeId;
	params.categoryName = ca;
	params.isgrid = true;
	params.isURLForm = isURLForm;
	params.hiddenFields = hiddenFields;
	formUtil.doAjax(params, function (r) {
		var content = r.data.content;
		content = getNewContent(content);
		//异步请求 得到结果放入设计器 并且重新给con.content 赋值
		tinymce.execCommand('mcesetcontent', false, content);
		con.content = content;
		htmlName = r.data.templateFileName;
		validateForm();
		// 重新校验表单
		if (isShowLoading != false) {
			//关闭遮罩
			$.mask("close");
			//parent.
			$.simpleAlert("close");
		}
		content = replaceHtml(content, "[#", "]", "ToolBar", toolbar);
		editor.execCommand('mcesetcontent', false, getNewContent(content));
		$("#designer_ifr").contents().find("#tinymce").css("overflow", "auto");
		$("#designer_ifr").contents().find("#tinymce").attr("data-mce-style", "auto");
		if (callback) {
			callback();
		}
	}, "json", "./jd");
}

/**********************动作*************************/
/**向编辑器中插入指定html片段**/
function insertEditor(html, type) {
	isSave = false;
	var t = $($("#designer_ifr").get(0).contentWindow).scrollTop();
	//当前插入元素为UI组件时
	if (type == "ui") {
		if (html.indexOf("|") > -1) {
			//是否默认添加标题
			var isReplaceTitle = true;
			var ht = html.split("|");
			var title = ht[0];
			var ui = ht[1];
			var id = ht[2];
			var cls = $(ui).attr('class');
			//先插入组件
			var tmpUi = $("#designer_ifr").contents().find("#" + id);
			//检查组件是否已经插入过
			if (tmpUi.length == 0) {
				if (ui) {
					if (ui.indexOf('subReport') > -1) {//插入子表
						var isNullTr = true;
						var newLayout = currentTr.parent().parent().find("col").length;
						if (newLayout == 0) {
							newLayout = layoutColumn;
						}
						if (currentTr.find('td.focus-Hightlight').length > 0) {
							currentTr.find("td").each(function () {
								if ($(this).html() != "" && $(this).html().replaceAll("&nbsp;", '') != "") {
									isNullTr = false;
								}
							});
							var sunHtml = "<td colspan=" + newLayout + " class='aws-form-ux-gridbg'>"
								+ "<div class='aws-form-ux-grid' border='0'>" + ui + "</div></td>";
							if (isNullTr) {
								currentTr.html(sunHtml);
							} else {
								sunHtml = "<tr>" + sunHtml + "</tr>";
								currentTr.after(sunHtml);
							}
						}
						addTipEvent();
						return;
					}
					var rng = tinymce.activeEditor.selection.getRng();
					var tdInnerHtml = $(rng.startContainer).html();
					//alert(rng.startContainer);
					//添加对插入ui的处理
					if ($(rng.startContainer).parent().length > 0) {
						if ($(rng.startContainer).parent().get(0).tagName == "TD") {
							tdInnerHtml = $(rng.startContainer).parent().html();
						}
					}
					if (tdInnerHtml == "&nbsp;" || tdInnerHtml == "") {
						tdInnerHtml = undefined;
						//$(rng.startContainer).html("");
					}
					// if (tdInnerHtml != undefined && tdInnerHtml != "<br>" && tdInnerHtml != '<br data-mce-bogus="1">' && tdInnerHtml.indexOf('container') == -1) {
					// 	tinymce.execCommand('mceInsertContent', false, "<br>&nbsp;" + ui);
					// 	isReplaceTitle = false;
					// } else {
					if (html.indexOf("subReport") > -1) {//当前插入的是子表
						ui = "<div class='aws-form-ux-grid' border='0' >" + ui + "</div>";
						//style='overflow: auto;'
						var cell = getCell();
						//设置子表前先将之前的样式换成子表样式
						editor.dom.setAttrib(cell, 'class', 'td_subReport');
					}
					//去掉td中多余的空格
					if ($(rng.startContainer).parent().length > 0) {
						if ($(rng.startContainer).parent().get(0).tagName == "TD") {
							$(rng.startContainer).parent().html("");
						}
					}
					if (clientType == 'mobile' && $(rng.startContainer).get(0).tagName == "TD" && isAutoColspan && (cls == "AWSUI_File" || cls == "AWSUI_File" || cls == "AWSUI_ComboBox" || cls == "AWSUI_RelatedProcessTask" || cls == "AWSUI_Stream" || cls == "AWSUI_Textarea" || cls == "AWSUI_HTMLEditor" || cls == "AWSUI_LogoPhoto")) {
						var h = "<td class='awsui-ux-title updown' colspan='2'>" + uiTitles[id] + ui + "</td>"
						$(rng.startContainer).parent().html(h);
					} else {
						if ($(rng.startContainer).hasClass('awsui-ux-title') && $(rng.startContainer).next()) {
							if ($(rng.startContainer).next().html() == '' || $(rng.startContainer).next().html() == '&nbsp;') {
								tinymce.execCommand('mceInsertContent', false, uiTitles[id]);
								$(rng.startContainer).next().html("").html(ui);
							} else {
								tinymce.execCommand('mceInsertContent', false, ui);
							}
						} else {
							if ($(rng.startContainer).parent().prev()) {
								if ($(rng.startContainer).parent().prev().html() == '' || $(rng.startContainer).parent().prev().html() == '&nbsp;') {
									$(rng.startContainer).parent().prev().html("").html(id);
								}
							}
							tinymce.execCommand('mceInsertContent', false, ui);
						}
					}
					isReplaceTitle = true;
					// }
					if (!isReadOnly) {
						addTipEvent();
					}
				}
				//插入标题
				if (verticalLayout) {
					var titLabel = "<label id='" + id + "Label' class='aws-form-ux-label'  for='" + id + "'>" + title.substring(0, title.indexOf("(")) + "</label>";
					$("#designer_ifr").contents().find("#" + id).before(titLabel);
				} else {
					var parentNode = $("#designer_ifr").contents().find("#" + id).parent();
					//当前不允许为空时
					if (parentNode) {
						if (parentNode.attr("class") == "required") {
							parentNode = parentNode.parent();
						}
					}
					if (parentNode) {
						var td = parentNode.prev("td");
						var ch = parentNode.parent().prev().children();
						if (ch.length == 1 && ch.css("paddingLeft")) {
							if (parentNode.parent().prev().children().css("paddingLeft") == "0px") {
								//手机单列上下布局时的样式
								td = parentNode.parent().prev().children().first();
								if (td.length > 0) {
									if (title) {
										if (isReplaceTitle) {
											title = title.substring(0, title.indexOf("("));
											td.html("<label id='" + id + "Label' class='aws-form-ux-label'  for='" + id + "'>" + title + "</label>");
										}
									}
								}
							} else {
								if (td.length > 0) {
									if (title) {
										if (isReplaceTitle) {
											title = title.substring(0, title.indexOf("("));
											td.html("<label id='" + id + "Label' class='aws-form-ux-label'  for='" + id + "'>" + title + "</label>");
										}
									}
								}
							}
						} else {
							if (td.length > 0 && (td.html() == "" || td.html() == "&nbsp;" || td.html() == "<br>" || (td.children().length == 1) && td.children().get(0).nodeName == "BR")) {//如果TD的内容为空的时候再添加标题
								if (title) {
									if (isReplaceTitle) {
										title = title.substring(0, title.indexOf("("));
										td.html("<label id='" + id + "Label' class='aws-form-ux-label'  for='" + id + "'>" + title + "</label>");
									}
								}
							}
						}
					}
				}
			} else {
				//添加已经存在组件提示样式
				addUIExsitCss(tmpUi);
				//parent.$.simpleAlert("[" + title + "]" + 在设计器中已经存在先删除后重新添加, "info", 2000);
			}
		}
	} else {
		if (html) {
			//获取UUId
			var uuid = getUUID();
			html = html.replaceAll("tabcontent_", "tabcontent_" + uuid);
			html = html.replaceAll("accordion_1", "accordion_" + uuid);
			html = html.replaceAll("aws-form-title-table_", "aws-form-title-table_" + uuid);
			html = html.replaceAll("aws-form-table_", "aws-form-table_" + uuid);
			html = html.replaceAll("aws-form-ux-tab_", "aws-form-ux-tab_" + uuid);
			html = html.replaceAll("mce-item-table", "mce-item-table new-add-grid");
			var cell = getCell();
			if (type == "headIconZone") {
				var start = $(editor.selection.getStart());
				if (start.is("input") || start.is("label")) {
					$.simpleAlert(头像组件请插入到合适的区域, 4000);
					return;
				}
			}
			if (type == 'groupGrid' || type == 'tabContainer' || type == 'groupDiv') {
				html = "<div class='out-container'>" + html + "</div>"
			}
			//设置子表前先将之前的样式换成子表样式
			editor.dom.setAttrib(cell, 'class', '');
			editor.dom.setStyle(cell, 'overflow', 'hidden');
			tinymce.execCommand('mceInsertContent', false, html);
			var html = "";
			//临时解决方案
			try {
				html = $(editor.getBody()).find('script#script_tabcontent').html().replace('<span id="mce_marker" data-mce-type="bookmark" data-mce-fragment="1">﻿​</span>', "");
				$(editor.getBody()).find('script#script_tabcontent').html(html);
			} catch (e) {
			}
			try {
				html = $(editor.getBody()).find('script#script_accordion').html().replace('<span id="mce_marker" data-mce-type="bookmark" data-mce-fragment="1">﻿​</span>', "");
				$(editor.getBody()).find('script#script_accordion').html(html);
			} catch (e) {
			}
			if (!isReadOnly) {
				addTipEvent();
				addTabEvent();
				cancalEnter();
			}
		}
	}
	checkTextChange();
	$("#rowDiv,#subReportTip").hide();
	$("#designer_ifr").contents().find(".focus-Hightlight").removeClass("focus-Hightlight");
	setRequired();
	if ($.browser.isFirefox) {
		setTimeout(function () {
			$($("#designer_ifr").get(0).contentWindow).scrollTop(t);
		}, 90);
	}
	return false;
}

//添加元素已经存样式并定位元素
function addUIExsitCss(tmpUi) {
	var parentNod = getParentByNode(tmpUi);
	var t = parentNod.offset().top;
	$($("#designer_ifr").get(0).contentWindow).scrollTop(t);
	$("#designer_ifr").contents().find('.uiexist').removeClass('uiexist');
	twinkleRemind(parentNod);
	$("#designer_ifr").contents().find(".focus-Hightlight").removeClass('focus-Hightlight');
	$("#tip").hide();
	$("#rowDiv").hide();
	if (parentNod.hasClass('aws-form-ux-content')) {
		parentNod.parent().children('td').addClass('focus-Hightlight');
	} else {
		parentNod.addClass('focus-Hightlight');
	}
}

//选中字段
//var count = 0;
function twinkleRemind(node) {
	if (node.hasClass("uiexist")) {
		node.removeClass("uiexist");
	} else {
		node.addClass("uiexist");
	}
	if (node.prev().hasClass("awsui-ux-title") || node.prev().hasClass("aws-form-ux-title")) {
		if (node.prev().hasClass("uiexist")) {
			node.prev().removeClass("uiexist");
		} else {
			node.prev().addClass("uiexist");
		}
	}
	//count++;
	//if (count < 20) {
	//timer = setTimeout(function() {
	//	twinkleRemind(node);
	//}, 100);
	//} else {
	//	count = 0;
	//	node.prev().removeClass("uiexist");
	//}
}

function getCell() {
	var dom = editor.dom, cellElm, data, cells = [];
	// Get selected cells or the current cell
	cells = dom.select('td.mce-item-selected,th.mce-item-selected');
	cellElm = dom.getParent(editor.selection.getStart(), 'td,th');
	if (!cells.length && cellElm) {
		cells.push(cellElm);
	}
	cellElm = cellElm || cells[0];
	if (!cellElm) {
		// If this element is null, return now to avoid crashing.
		return;
	}
	return cellElm;
}

function updateTab() {
	var title = getTabTitle();
	$("#update_tab_title").dialog({
		title: 修改标题
	});
	$("#tabTitle").val(title);
}

//保存标题
function saveTabTitle() {
	editor.undoManager.transact(function () {
		if ($("#tabTitle").val().trim() == "") {
			try {
				parent.parent.$.simpleAlert("[" + 标题 + "]" + 不允许为空, "info", 2000);
			} catch (e) {
				parent.$.simpleAlert("[" + 标题 + "]" + 不允许为空, "info", 2000);
			}
			return;
		}
		setTabTitle($("#tabTitle").val());
		//editor.focus();
		$('#update_tab_title').dialog('close');
	});
}

/**设置组件属性**/
function propertiesDialog(obj) {
	if (obj) {
		currentNode = obj;
	}
	var id = currentNode.attr("id");
	var url = eval("uiUrls." + id);
	var comType = eval("uiTypes." + id);
	if (comType) {
		var tmpNode = getParentByNode(currentNode);
		if (tmpNode.parent().parent()) {
			if (tmpNode.parent().parent().html()) {
				var html = tmpNode.parent().parent().html();
				if (tmpNode.prev().attr("id")) {
					if (tmpNode.prev().attr("id").indexOf("prefix") > -1) {
						//如果当前为组合字段抓取前缀后缀
						//拆除组合时前缀优先
						var prefix = tmpNode.prev().text();
						var suffix = tmpNode.next().text();
						url += "&source=formDesigner&prefix=" + prefix + "&suffix=" + suffix;
					}
				}
			}
		}
	}
	if (AWS_LANGUAGE == 'en') {
		comType += " ";
	}
	var wh = window.screen.height;
	var ww = window.screen.width;
	var w = 800;
	var h = $(window).height() - 50;
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: 确定,
			cls: "blue",
			handler: function () {
				isSave = false;
				saveConfig(obj, comType);
			}
		});
	}
	buttons.push({
		text: 取消,
		handler: function () {
			FrmDialog.close();
		}
	});
	var dlg = FrmDialog.open({
		width: w,
		url: url,
		height: h,
		title: comType + 属性,
		data: {},
		id: "ui_config",
		buttons: buttons
	});
	var dlgId = FrmDialog.win();
}

//保存UI组件属性配置信息**/
function saveConfig(obj, comType) {
	var commonConfigWin = $("#id-awsui-win-frm-2013-frmui_config").get(0).contentWindow.document.getElementById('ui_config').contentWindow;
	var detailConfigWin = $("#id-awsui-win-frm-2013-frmui_config").get(0).contentWindow.document.getElementById('ui_config').contentWindow.document.getElementById('DisplayFrame').contentWindow;
	var form = commonConfigWin.document.frmMain;
	form.cmd.value = 'CONSOLE_M_BO_DESIGN_DISPLAY_SAVE';
	form.target = "_self";
	if (form.needDisplay.value == "true") {
		var vvv = detailConfigWin.initEditor ? detailConfigWin.initEditor() : null;
		if (vvv === false) {
			return false;
		} else if (vvv != null) {
			form.componentSetting.value = vvv;
		} else {
			var componentSetting = detailConfigWin.UIConfig.getConfigJson();
			var resultJson = awsui.decode(componentSetting);
			if (resultJson.error) {
				$.simpleAlert(resultJson.error, "info", 2000);
				return false;
			}
			form.componentSetting.value = componentSetting;
		}
	}
	if (!validateLengthAndSpace(提示说明, form.tooltip.value, 225, true, false)) {
		return false;
	}
	if (!validateLengthAndSpace(查询列宽度, form.columnWidth.value, 3, false, true)) {
		return false;
	}
	if (!validateLengthAndSpace(参考值, form.componentSetting.value, 2000)) {
		return false;
	}
	var displayRule = "";//注意，不设置显示规则的时候，别给赋值，也不能是{}
	var displayRuleJson = {};
	if ($(form).find("#orgsel").val() != "") {
		displayRuleJson.type = "org";//目前是一种，如果后期增加，此处可进行相应取值
		displayRuleJson.orgtype = $(form).find("#orgsel").val();
		displayRule = awsui.encode(displayRuleJson);
	}
	awsui.ajax.request({
		url: './w',
		method: 'POST',
		data: {
			sid: form.sid.value,
			cmd: 'CONSOLE_M_BO_DESIGN_DISPLAY_SAVE',
			boDefId: form.boDefId.value,
			mapId: form.mapId.value,
			columnWidth: form.columnWidth.value,
			componentId: form.componentId.value,
			componentSetting: BASE64.encoder(form.componentSetting.value),
			componentExtendCode: BASE64.encoder(form.componentExtendCode.value),
			tooltip: form.tooltip.value,
			displayRule: displayRule
		},
		success: function (response, options) {
			if (response == 'ajax_error') {
				awsui.MessageBox.alert(操作失败, 保存失败可能包含非法字符或其他原因造成);
				return false;
			}
			parent.$.simpleAlert(组件属性设置成功, "ok", 2000);
			// 当切换外观时，为了显示完整的功能，在保存成功后刷新一下页面
			//commonConfigWin.location.href = commonConfigWin.location.href;
			var dlgId = FrmDialog.win();
			setTimeout(function () {
				if (comType) {
					if (obj) {
						var tmpNode = getParentByNode(obj);
						if (tmpNode.parent().parent()) {
							if (tmpNode.parent().parent().html()) {
								var html = tmpNode.parent().parent().html();
								if (tmpNode.prev().attr("id")) {
									if (tmpNode.prev().attr("id").indexOf("prefix") > -1) {
										//设置前缀和后缀文字
										var dlgId = FrmDialog.win();
										var prefix = FrmDialog.win().$("#ui_config").contents().find("#prefix").val();
										var suffix = FrmDialog.win().$("#ui_config").contents().find("#suffix").val();
										var prefixHtml = createTitleHtml(prefix);
										var suffixHtml = createTitleHtml(suffix);
										var node = currentNode;
										if (node.parent().attr("class") == "required") {
											node = node.parent();
										}
										node.parent().prev().html($(prefixHtml));
										node.parent().next().html($(suffixHtml));
										//保存表单
										saveForm(false);
										//如果当前为组合字段抓取前缀后缀
										var prefix = tmpNode.prev().text();
										var suffix = tmpNode.next().text();
										FrmDialog.win().$("#ui_config").contents().find("#prefix").val(prefix);
										FrmDialog.win().$("#ui_config").contents().find("#suffix").val(suffix);
										FrmDialog.win().$("#ui_config").contents().find("#prefix_tr").show();
									}
								}
							}
						}
					}
					//刷新页面
					setTimeout(function () {
						var iframeName = getIframeNameByClient(clientType);
						parent.$("#" + iframeName).attr("src", parent.$("#" + iframeName).attr("src"));
					}, 300);
				}
			}, 500);
			//alert($("#container").parent().parent("iframe").length);
		}
	});
	saveForm(false);
}

//创建前缀或后缀的html代码
function createTitleHtml(title) {
	var fixHtml = "";
	fixHtml += "<label id='" + title + "Label' class='aws-form-ux-label' style='white-space: nowrap;'  for='" + title + "'>";
	fixHtml += title;
	fixHtml += "</label>";
	return fixHtml;
}

//创建前缀或后缀的html代码
function setTitleText(title) {
	var dlgId = FrmDialog.win();
	dlgId.$("#" + title + "Label").html(title);
}

/**根据传入的类型向编辑器中做插入动作**/
function insertByType(obj) {
	//判断当前表格是否是新建 旧表格 添加colgroup 防止添加容器影响列宽
	if (layoutType == 'columnOne') {
		var tableObj = $("#designer_ifr").contents().find("#aws-form-formcontent #table_container");
		if (tableObj.length > 0) {
			var colgroupObj = tableObj.find("colgroup:first");
			if (colgroupObj.length > 0 && colgroupObj.children().length == 0) {
				var childrenHtml = "<col class=\"awsui-ux-title\"><col style=\"width: 100.0%;\" data-mce-style=\"width: 100.0%;\">";
				colgroupObj.append($(childrenHtml));
			}
		}
	}
	//根据html标签上的type类型 决定向设计器中插入何种html模板
	var htmlTmplTy = obj.attr("ty");
	if (htmlTmplTy == "qrCodeDataLink") {
		//如果是二维码数据链时 默认添加到标题的左边 判断表单是否存在标题
		var titleFlag = chargeHasTitleFlagForQrcodeLink();
		if (titleFlag) {
			var htmlTmpl = eval(htmlTmplTy);
			if ($("#designer_ifr").contents().find(".qrCodeDataLink").length > 0) {
				$.simpleAlert(二维码数据链是否存在校验, "info", 2000);
				return false;
			} else {
				if (formType == "PC") {
					$("#designer_ifr").contents().find("#aws-form-title").prepend(htmlTmpl);
					currentQrCodeDataLink = $("#designer_ifr").contents().find(".qrCodeDataLink");
					$("#designer_ifr").contents().find(".qrCodeDataLink").css("float", "left");
					$("#designer_ifr").contents().find("#aws-form-title").css("line-height", "100px");
					onMouseOverQrcodeDataLink();
					openQrCodeDataLinkDlg();
				}
			}
		}
	}
	var focusTd = $("#designer_ifr").contents().find("td.focus-Hightlight:eq(0)");
	if (focusTd.length > 0 && focusTd.hasClass('aws-form-ux-gridbg')) {
		insertCellObj = focusTd;
	} else if (focusTd.children('div').hasClass('bgBlock')) {
		insertCellObj = focusTd;
	} else {
		insertCellObj = $(getCell());
		if (insertCellObj.hasClass("aws-form-ux-header") && !insertCellObj.hasClass("focus-Hightlight")) {
			insertCellObj = focusTd;
		}
	}
	var htmlTmpl = "";
	if (verticalLayout) {
		if (htmlTmplTy == 'columnOne') {
			htmlTmpl = getTable(5, 1);
		} else if (htmlTmplTy == 'columnTow') {
			htmlTmpl = getTable(5, 2);
		} else if (htmlTmplTy == 'columnThree') {
			htmlTmpl = getTable(5, 3);
		} else if (htmlTmplTy == 'columnFour') {
			htmlTmpl = getTable(5, 4);
		} else {
			htmlTmpl = eval(htmlTmplTy);
		}
	} else {
		htmlTmpl = eval(htmlTmplTy);
	}
	if (insertCellObj.length == 0) {
		return false;
	}
	if (insertCellObj.children('div').length > 0 && !insertCellObj.children('div').hasClass('bgBlock')) {//添加到容器区域
		if (!containerFocusObj) {
			return false;
		}
	}
	if (insertCellObj != undefined && htmlTmplTy.indexOf("column") == -1 && htmlTmplTy != 'headIconZone' && htmlTmplTy != 'segmentLine' && htmlTmplTy != "segmentTr" && htmlTmplTy != 'urlFrameContainerTy' && htmlTmplTy != 'formDataHistory' && htmlTmplTy != 'qrCodeDataLink') {
		fastLayoutFun(htmlTmpl, obj.attr("ty"));
	} else {
		insertPhotoSegment(htmlTmpl, htmlTmplTy);//自动合并
	}
	// insertEditor(htmlTmpl, obj.attr("ty"));
}

function insertPhotoSegment(htmlTmpl, type) {
	if (type == "qrCodeDataLink") {
		var titleFlag = chargeHasTitleFlagForQrcodeLink();
		if (!titleFlag) {
			if ($("#designer_ifr").contents().find(".qrCodeDataLink").length > 0) {
				$.simpleAlert(二维码数据链是否存在校验, "info", 2000);
				return false;
			}
			openQrCodeDataLinkDlg();
		} else {
			return false;
		}
	}
	$("#designer_ifr").contents().find(".focus-Hightlight").removeClass("focus-Hightlight");
	var targetObj = insertCellObj;
	var isConatinerFocus = "";
	if (insertCellObj.hasClass('aws-form-ux-actionsoft') || insertCellObj.hasClass('aws-form-ux-gridbg') || insertCellObj.html().indexOf("[#Actionsoft]") > -1 || insertCellObj.parent().html().indexOf("[#Actionsoft]") > -1) {//添加到子表 Actionsoft区域
		isConatinerFocus = "bottom";
	} else if (insertCellObj.children('div').length > 0) {//添加到容器区域
		isConatinerFocus = "container";
		targetObj = containerFocusObj;
	} else {//添加到tr
		var parentObj = insertCellObj.parent();
		if (parentObj[0].nodeName == 'TR') {
			var col = parentObj.children('td').length;
			if (clientType != "mobile" && col > layoutColumn) {
				layoutColumn = col;
			}
			if (parentObj.hasClass('title-newtr')) {
				layoutColumn = 0;
			}
		}
		var isNullTd = true;
		if (parentObj.length > 0) {
			if (insertCellObj.hasClass('aws-form-ux-header')) {
				isConatinerFocus = "title";
			} else {
				if (parentObj[0].nodeName == 'TR') {
					var tdChilds = parentObj.children();
					for (var i = 0; i < tdChilds.length; i++) {
						var td = $(tdChilds[i]);
						if (td.hasClass("awsui-ux-title") || td.hasClass("aws-form-ux-title")) {
							if (td.html() == "" || td.html() == "&nbsp;" || td.html().replaceAll("&nbsp;", "") == "") {
							} else {
								isNullTd = false;
								break;
							}
						} else {
							if (td.html() == "" || td.html() == "&nbsp;" || td.html().replaceAll("&nbsp;", "") == "") {
							} else {
								isNullTd = false;
								break;
							}
						}
					}
				}
			}
			//合并
			var trHtml = "<td class=\"awsui-ux-title\" style='padding: 0px !important;' colspan='" + layoutColumn + "'></td>";
			if (isConatinerFocus == 'title') {
				if (parentObj.next().hasClass('title-newtr')) {
				} else {
					//在标题下添加一行
					var trr = "<tr class='title-newtr'><td class=\"awsui-ux-title\" style='padding: 0px !important;'></td></tr>";
					parentObj.after($(trr));
				}
				targetObj = parentObj.next().children('td:first');
			} else if (isNullTd) {
				if (type == "segmentTr") {//如果是 分隔 直接插入tr
					editor.dom.setHTML(parentObj, "<td class='segmenttr' style='background-color: #f8f8f8 !important' colspan='" + layoutColumn + "'></td>");
					onMouseOverTd();
					onMouseOverSegmentTr();
					return;
				} else {
					editor.dom.setHTML(parentObj, trHtml);
					targetObj = parentObj.children('td:first');
				}
			} else {
				if (type == "segmentTr") {
					parentObj.before($("<tr><td class='segmenttr' style='background-color: #f8f8f8 !important' colspan='" + layoutColumn + "'></td></tr>"));
					onMouseOverTd();
					onMouseOverSegmentTr();
					return;
				} else {
					var newTr = "<tr>" + trHtml + "</tr>";
					parentObj.before($(newTr));
					targetObj = parentObj.prev().children('td:first');
				}
			}
		}
	}
	newInsertContainer(htmlTmpl, type, targetObj, isConatinerFocus);
}

/**设置源码**/
function setEditorSource(html) {
	editor.setContent(html);
}

/**设置元素属性**/
function uiProperties(id) {
	var obj;
	if (id) {
		obj = $("#designer_ifr").contents().find('#' + id);
	}
	propertiesDialog(obj);
}

/**保存表单**/
function saveForm(isShowSuc, callback, isURL) {
	resetCls();
	if (editor.dom.get("urlFormIframe")) {
		//只要当前表单URL不为空则自动生成URL表单
		$(editor.dom.get("urlFormIframe")).parent().removeAttr("style");
	}
	validateForm(function () {
		if (!checkAcc().state && (checkAcc().err) != "") {
			parent.$.simpleAlert(当前表单存在错误 + "[" + checkAcc().err + "]，" + 检查后重试, "warning", 2000);
			return false;
		} else if (!checkTab().state && (checkTab().err) != "") {
			parent.$.simpleAlert(当前表单存在错误 + "[" + checkTab().err + "]，" + 检查后重试, "warning", 2000);
			return false;
		} else {
			var params = {};
			params.sid = sessionId;
			params.cmd = "CONSOLE_M_FORM_DESIGN_HTMLEDIT_SAVE";
			params.formDefId = $("#formId").val();
			params.hiddenFields = hiddenFields;
			params.newTitle = "";
			var tmpHtmlName = htmlName;
			if (tmpHtmlName != "") {
				if (tmpHtmlName.indexOf(".htm") > -1) {
					tmpHtmlName = tmpHtmlName.substring(0, tmpHtmlName.indexOf(".htm"));
				}
			}
			params.templateFileName = tmpHtmlName;
			//修改历史 表单中的tab页签添加 删除按钮
			if ($("#designer_ifr").contents().find(".aws-form-ux-tab .addbtn").length > 0) {
				$("#designer_ifr").contents().find(".aws-form-ux-tab .addbtn").remove();
				$("#designer_ifr").contents().find(".aws-form-ux-tab .delbtn").remove();
			}
			if (isFirewallDetection) {
				params.htmlContext = BASE64.encoder(transformationAt(editor.getContent()));
			} else {
				params.htmlContext = transformationAt(editor.getContent());
			}
			params.formItemDefId = $("#formItemDefId").val();
			params.clientType = clientType;
			params.themeAppId = parent.themeAppId;
			params.scheme = scheme;
			params.isShowSuc = isShowSuc;
			params.isManaged = $("#managed").prop("checked");
			awsui.ajax.request({
				url: './jd',
				method: 'POST',
				data: params,
				alert: false,
				success: function (r, options) {
					if (r.result == "ok") {
						if (editor.dom.get("urlFormIframe")) {
							var whStyle = $(editor.dom.get("urlFormIframe"))[0].dataset.mceStyle;
							if (whStyle.indexOf("height:100%") > -1 || whStyle.indexOf("height: 100%") > -1) {
								var h = $("#designer_ifr").innerHeight() - 118;
								if (clientType == 'mobile') {
									h = h - 16;
								}
								$(editor.dom.get("urlFormIframe")).parent().height(h);
							}
						}
						if (clientType == 'mobile') {
							getRcode();//重新生成二维吗
						}
						var result = r.result;
						var data = r.msg;
						if (data) {
							if (isShowSuc) {
								//alert(checkTab().state);
								if ((checkAcc().err) == "" && (checkTab().err) == "") {
									$.simpleAlert(data, result, 2000);
								}
							}
						}
						if (callback) {
							callback();
						}
						// 易鲸云环境保存表单设计器后进行回调，处理其他流程表单的场景
						try {
							if (typeof parent.parent.formSaveCallback == "function") {
								parent.parent.formSaveCallback()
							}else{
								//不是易鲸云情况下对模型分类下的相关表单就行绑定
								getFormList();
							}
						} catch (e) {
						}
					} else {
						$.simpleAlert(r.msg + (r.data.desc ? "\n" + r.data.desc : ""), r.result, 2000, {
							callback: function () {
								refreshDesigner();
							}
						});
					}
				}
			});
		}
	}, isURL);
}

function getFormList() {
    var ajaxSid = ("#sid").val();
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		data : {
			cmd : 'CONSOLE_M_COMPONENT_APP_MODEL_MANAGE_LIST',
            sid: ajaxSid ? ajaxSid : sessionId,
			modelType : 'BMFormCategory',
			appId : appId,
			categoryName : categoryName,
			filterParam : '{}',
		},
		success : function(r) {
			if(r.result=="ok"&&r.data.list.length==1){
				getProcessList(r.data.list[0].id);
			}
		}
	});
}

// 查询模型分类下的流程模型 给流程模型绑定表单 （已存在表单的流程不行不进行绑定 后端请求判断）
function getProcessList(formDefId) {
    var ajaxSid = ("#sid").val();
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		data : {
			cmd : 'CONSOLE_M_COMPONENT_APP_MODEL_MANAGE_LIST',
            sid: ajaxSid ? ajaxSid : sessionId,
			modelType : 'BMPDCategory',
			appId : appId,
			categoryName : categoryName,
			filterParam : '{}',
		},
		success : function(r) {
			if(r.result=='ok'){
				 var processDefIdList=new Array();
				 var processList=r.data.list;
                 for(var i=0;i<processList.length;i++){
					 processDefIdList.push(processList[i].id)
				 }
                 if(processDefIdList.length>0){
					if(formDefId!==undefined&&formDefId!=""){
						LinkFormProcess(formDefId,processDefIdList.join(","))
					}
				 }
			}
		}
	});
}
//关联表单和流程
function LinkFormProcess(formDefId,processDefIdStr) {
    var ajaxSid = ("#sid").val();
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		data : {
			cmd : 'CONSOLE_M_PROCESS_GET_PROCESS_MODEL_BY_MODELID',
            sid: ajaxSid ? ajaxSid : sessionId,
			appId:appId,
			processDefId:processDefIdStr,
			formId:formDefId,
		},
		success : function(r) {
		}
	});

}
function replaceHtml(html, head, foot, sourceHtml, replaceHtml) {
	var begin = 0;
	var end = 0;
	var repString = "";
	var firstsign = true;
	while (begin != -1) {
		begin = end;
		if (firstsign) {
			begin = html.indexOf(head, begin);
		} else {
			begin = html.indexOf(head, begin + 1);
		}
		if ((begin == -1) && (firstsign)) {
			repString += html.substring(end);
		} else if ((begin == -1) && (!firstsign)) {
			repString += html.substring(end + 1);
		} else {
			if (!firstsign) {
				repString += html.substring(end + 1, begin);
			} else {
				repString += html.substring(end, begin);
			}
			end = html.indexOf(foot, begin);
			var tag = html.substring((begin + head.length), end);
			var reptag = "";
			if (tag == sourceHtml) {
				reptag = replaceHtml;
			}
			if (tag.indexOf("Actionsoft") > -1) {
				reptag = "[#Actionsoft]";
			} else if (tag.indexOf("AWSImportJS") > -1) {
				reptag = "[#AWSImportJS]";
			} else if (tag.indexOf("AWSImport") > -1) {
				reptag = "[#AWSImport]";
			} else if (tag.indexOf("AWSUIImport") > -1) {
				reptag = "[#AWSUIImport]";
			} else {
				reptag = "[#" + tag + "]";
			}
			if (reptag) {
				repString += reptag;
			}
		}
		firstsign = false;
	}
	return repString;
}

/**通过全局map将设计器中的转换为@字段名格式   html---->#**/
function transformationAt(html) {
	if (html != undefined) {
		var tmpHtml = "";
		html = html.replace(/(<input(.*?)id="(.*?)".*?)\/>/g, function () {
			var key = arguments[3];
			for (var i = 0; i < keys.length; i++) {
				if (key == keys[i]) {
					return "[#" + key + "]";
				}
			}
			for (var j = 0; j < subcont; j++) {
				var keyg = "Grid";
				keyg += (j + 1);
				var val = eval("subMap." + keyg);
				if (key == $(val).attr("id")) {
					return "[#" + keyg + "]";
				}
			}
			return arguments[0];
		});
		//去掉所有的required
		for (var i = 0; i < keys.length; i++) {
			var key = keys[i];
			var re = new RegExp("<span class=\"required\">\\[#" + key + "\\]</span>", "g");
			html = html.replace(re, "[#" + key + "]");
		}
		// for (var i = 0; i < subcont; i++) {
		// 	var key = "Grid";
		// 	key += (i + 1);
		// 	var val = eval("subMap." + key);
		// 	var subobj = editor.dom.get($(val).attr("id"));//强制编辑打开，html会多出一个disabled
		// 	//后台已经改成双引号，不需要替换了
		// 	if (subobj) {
		// 		var attrsub = subobj.attributes;
		// 		//谷歌浏览器
		// 		if (attrsub.length == 5 && attrsub[1].localName == "id" && attrsub[1].localName == "class" && attrsub[2].localName == "name" && attrsub[3].localName == "type" && attrsub[4].localName == "value") {
		// 		} else {
		// 			var disabled = "";
		// 			if ((isReadOnly || attrsub.length == 6) && attrsub['disabled']) {
		// 				disabled = 'disabled="disabled"';
		// 			}
		// 			if (attrsub.length == 5) {
		// 				var newsubMap = '<input ' + attrsub[0].localName + '="' + attrsub[0].value + '" ' + attrsub[1].localName + '="' + attrsub[1].value + '" ' + attrsub[2].localName + '="' + attrsub[2].value + '" ' + attrsub[3].localName + '="' + attrsub[3].value + '" ' + attrsub[4].localName + '="' + attrsub[4].value + '" ' + disabled + ' />';
		// 				html = html.replace(newsubMap, "[#" + key + "]");
		// 			}
		// 		}
		// 	}
		// 	if (val != undefined) {
		// 		html = html.replace(val, "[#" + key + "]");
		// 	}
		// }
		if (isURLForm) {
			var urlFrame = $("#designer_ifr").contents().find("#urlFormIframe");
			var url = urlFrame.attr("src");
			if (url == "[#urlOfForm]") {
				urlFrame.attr("src", window.formRealUrl);
			} else {
				window.formRealUrl = url;
			}
			url = url.replace(/&/g, "&amp;").replace(/^\.\//, "");
			var c = 0;
			if(url != "") {
				for (var i = html.indexOf(url); i > -1; i = html.indexOf(url)) {
					if (c > 20) {
						break;//防止意外的死循环
					}
					html = html.replace(url, "[#urlOfForm]");
					c++;
				}
			}
		}
		var toolbar = "<div id='sub_toolbar' border='0' style='border: 0px; margin-right: 20px; font-size: 16px !important; float: right;'>" + 工具条 + "</div>";
		//后台已经改成双引号，不需要替换了
		//html = html.replaceAll("\"", "'").replaceAll(toolbar, "[#ToolBar]");
		if (html) {
			html = html.replaceAll(toolbar, "[#ToolBar]");
			if (html.indexOf("<!--" + 设计器所用 + "css-->") > -1) {
				html = html.replaceAll("<!--" + 设计器所用 + "css-->", "");
			}
			if (html.indexOf("<link rel='stylesheet' href='../commons/css/awsui.css'>") > -1) {
				html = html.replaceAll("<link rel='stylesheet' href='../commons/css/awsui.css'><link type='text/css' rel='stylesheet' href='../apps/_bpm.platform/css/model/console.m.form.designer.editor.inner.css'>", "");
			}
			if (html.indexOf("<!--" + 若自定义模板 + "title" + 的 + " id -->") > -1) {
				html = html.replaceAll("<!--" + 若自定义模板 + "title" + 的 + " id -->", "");
			}
			if (html.indexOf("<!--" + 公共的 + "js" + 和 + "css end-->") > -1) {
				html = html.replaceAll("<!--" + 公共的 + "js" + 和 + "css end-->", "");
			}
			if (html.indexOf("<!--" + 公共的 + "js" + 和 + "css start-->") > -1) {
				html = html.replaceAll("<!--" + 公共的 + "js" + 和 + "css start-->", "");
			}
			if (html.indexOf("<!--" + 配色方案 + "-->") > -1) {
				html = html.replaceAll("<!--" + 配色方案 + "-->", "");
			}
			if (html.indexOf("<!--" + 每个模板必须含有 + " aws-form-titlebg " + 和 + " title" + 样式 + " " + 否则无法应用配色风格 + "-->") > -1) {
				html = html.replaceAll("<!--" + 每个模板必须含有 + " aws-form-titlebg " + 和 + " title" + 样式 + " " + 否则无法应用配色风格 + "-->", "");
			}
			//去除空行
			var reg = /\n(\n)*( )*(\n)*\n/g;
			html = html.replace(reg, "\n");
			html = html.replace("// ]]>", "");
			html = html.replace("// ]]&gt;", "");
			html = html.replace("// <![CDATA[", "");
		}
	}
	return html;
}

/**将#转换为html**/
function transformationHtml(html, head, foot) {
	var begin = 0;
	var end = 0;
	var repString = "";
	var firstsign = true;
	while (begin != -1) {
		begin = end;
		if (firstsign) {
			begin = html.indexOf(head, begin);
		} else {
			begin = html.indexOf(head, begin + 1);
		}
		if ((begin == -1) && (firstsign)) {
			repString += html.substring(end);
		} else if ((begin == -1) && (!firstsign)) {
			repString += html.substring(end + 1);
		} else {
			if (!firstsign) {
				repString += html.substring(end + 1, begin);
			} else {
				repString += html.substring(end, begin);
			}
			end = html.indexOf(foot, begin);
			var tag = html.substring((begin + head.length), end);
			var reptag = eval("uiMap[\"" + tag + "\"]");
			var isUI = false;
			for (var i = 0; i < keys.length; i++) {
				if (tag == keys[i]) {
					isUI = true;
					break;
				}
			}
			if (tag.indexOf("Grid") > -1) {
				reptag = eval("subMap." + tag);
			} else if (tag == "Actionsoft") {
				reptag = "[#Actionsoft]";
			} else if (tag == "AWSUIImport") {
				reptag = "[#AWSUIImport]";
			} else if (tag == "AWSImportJS") {
				reptag = "[#AWSImportJS]";
			} else if (tag == "AWSImport") {
				reptag = "[#AWSImport]";
			} else if (tag == "ToolBar") {
				//toolbar 的替换
				reptag = toolbar;
			} else {
				if (isUI == false) {//判断这个标签是不是一个标准的UI组件，如果不是，把原便签拼接
					reptag = "[#" + tag + "]";
				}
			}
			if (reptag) {
				repString += reptag;
			}
		}
		firstsign = false;
	}
	if (repString.indexOf("[#AWSUIImport]") > -1) {
		repString = repString.replace("[#AWSUIImport]", "[#AWSUIImport]<!--" + 设计器所用 + "css--><link rel='stylesheet' href='../commons/css/awsui.css'><link type='text/css' rel='stylesheet' href='../apps/_bpm.platform/css/model/console.m.form.designer.editor.inner.css'>");
	}
	return repString;
}

/******************工具**********************/
function getBodyJSType() {
	var type = "";
	$("#designer_ifr").contents().find("script").each(function () {
		var script = $(this).html();
		if (script.indexOf("formOnload") > -1 || script.indexOf("formSave") > -1 || subStr.indexOf(script) > -1) {
			var tmp = script.substring((script.indexOf("// <![CDATA[") + 9), script.indexOf('// ]]>"'));
			if (tmp) {
				type = tmp;
			}
		}
	});
	return type;
};

/**获取表单js脚本**/
function getBodyJS(jsType) {
	var js = "";
	var js2 = $("#designer_ifr").contents().find("#" + jsType);
	if (js2.length > 0) {
		js = js2.html();
		if (js.indexOf("<![CDATA[") > -1) {
			js = js.substring((js.indexOf("// <![CDATA[") + "// <![CDATA[".length), js.lastIndexOf("// ]]>"));
			js = js.replace("\n", "");
		}
	} else {
		if (jsType != "") {
			if (jsType.endWith("_afteredit")) {
				js = "function " + jsType + "(rowIndx, colIndx, dataModel, data){\n " + "\n}";
			} else if (jsType != "formOnload" && jsType != "formSave") {
				js = "function " + jsType + "(rowIndx, colIndx, column, dataModel, data){\n " + "\n}";
			} else {
				js = "function " + jsType + "(){\n " + "\n}";
			}
		} else {
			js = "function " + jsType + "(){\n " + "\n}";
		}
	}
	// $("#designer_ifr").contents().find("script").each(function() {
	// var script = $(this).html();
	// if (script.indexOf(jsType) > -1) {
	// js = script.substring((script.indexOf("{\n") + 2), script.lastIndexOf("\n}"));
	//
	// }
	// });
	return js;
}

/**获取脚本类型**/
function getBodyJSByType(jsType) {
	var js = "";
	var js2 = $("#designer_ifr").contents().find("#" + jsType);
	if (js2.length > 0) {
		js = js2.html();
		if (js.indexOf("<![CDATA[") > -1) {
			js = js.substring((js.indexOf("// <![CDATA[") + "// <![CDATA[".length), js.lastIndexOf("// ]]>"));
			js = js.replace("\n", "");
		}
	} else {
		js = "function " + jsType + "(){\n " + "\n}";
		if (jsType != "" && jsType == "formSave") {
			js = "/*\n" + 参数表示办理按钮触发的保存动作 + "\n" + 其他情况是保存按钮触发的保存动作 + "\n*/\n";
			js += "function " + jsType + "(isTransact){\n\n" + "\n}";
		}
		if (jsType != "" && jsType.indexOf("beforeedit") > -1) {
			js = "function " + jsType + "(ui, boDefName, boItemDefName, uiSetting){\n " + "\n}";
		}
		if (jsType != "" && jsType.indexOf("afteredit") > -1) {
			js = "function " + jsType + "(rowIndx, colIndx, dataModel, data){\n " + "\n}";
		}
		if (jsType != "" && jsType.indexOf("rowremoved") > -1) {
			js = "function " + jsType + "(ids){\n " + "\n}";
		}
		if (jsType != "" && jsType.indexOf("cellclick") > -1) {
			js = "function " + jsType + "(rowIndx, colIndx, column, dataModel, rowData, data){\n " + "\n}";
		}
		if (jsType != "" && jsType.indexOf("celleditkeydown") > -1) {
			js = "function " + jsType + "(rowIndx, colIndx, column, dataModel, data, $cell, $td){\n " + "\n}";
		}
		if (jsType != "" && jsType.indexOf("refresh") > -1) {
			js = "function " + jsType + "(dataModel, data){\n " + "\n}";
		}
		if (jsType != "" && jsType.indexOf("load") > -1 && jsType !== 'formOnload') {
			js = "function " + jsType + "(dataModel, data){\n " + "\n}";
		}
		if (jsType != "" && jsType.indexOf("rowselect") > -1) {
			js = "function " + jsType + "(rowIndx, dataModel, data){\n " + "\n}";
		}
		if (jsType != "" && jsType.indexOf("rowsinserted") > -1) {
			js = "function " + jsType + "(rowIndx, newRowData){\n " + "\n}";
		}
	}
	return js;
}

/**设置脚本**/
function setBodyJS(jsType, js) {
	var isHas = $("#designer_ifr").contents().find("#" + jsType).length;
	//window."+jsType+"=function(){"+js+"};
	var bodyJS = "<script id='" + jsType + "'>";
	//bodyJS += "function " + jsType + "(){\n" + js + "\n}";
	bodyJS += js;
	bodyJS += "</script>";
	if (isHas > 0) {
		$("#designer_ifr").contents().find("#" + jsType).remove();
	}
	$("#designer_ifr").contents().find("body").append(bodyJS);
	parent.$.simpleAlert(修改成功 + "，" + 关闭后请保存表单, "ok", 2000);
	//$('#dialog_javascript').dialog('close');
	// saveForm();
}

/**得到tab标题**/
function getTabTitle() {
	return currentTab.text().trim();
}

/**设置tab标题**/
function setTabTitle(newTitle) {
	isSave = false;
	currentTab.text(newTitle);
}

/**得到acc标题**/
function getAccTitle() {
	var txt = "";
	if (currentAcc) {
		txt = currentAcc.text().trim();
	}
	return txt;
}

/**设置acc标题**/
function setAccTitle(newTitle) {
	isSave = false;
	currentAcc.text(newTitle);
}

/*移除子表*/
function removeGrid() {
	currentNode.parent().parent().parent().remove();
	$("#subReportTip").hide();
	$("#rowDiv").hide();
	$("#tip").hide();
}

/**打开子表配置界面**/
function openConfigSubReport(id, name, formId) {
	var boName = currentNode.attr("name");
	var subFormId = currentNode.attr("id");
	if (id) {
		subFormId = id;
	}
	if (name) {
		boName = name;
	}
	openSubReportConfig(boName, subFormId, formId);
}

/**配置子表**/
function openSubReportConfig(boName, subFormId, targetFormId) {
	var w = 800;
	var h = $(window).height() - 50;
	var formId = $("#formId").val();
	if (targetFormId) {
		formId = targetFormId;
	}
	var boNameA = "(<span style='cursor:pointer;'>" + boName + "</span>)";
	var url = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_FORM_DESIGN_CONFIG_SUBREPORT&formDefId=" + formId + "&subReportId=" + subFormId;
	$("#subReportTip").hide();
	var subSheetDlg = openDialog("subSheet_" + subFormId, 配置子表 + boNameA, w, h, url, undefined, function () {
		saveSubSheet();
	});
	$('#' + subSheetDlg.div).find('div.dlg-button').prepend('<div class="dlg-info"><span class="IDSpan">' + 表单项 + 'ID:<input type="text" class="IDInput" onclick="$(this).select();" readonly="readonly" value="' + subFormId + '"></span></div>');
	$("div.dialog-wrap.dlg-content").height($("div.dialog-wrap.dlg-content").height() - 2);
	try {
		event.stopPropagation();
	} catch (e) {
	}
	$("div[tit='interactionStyle']").height($(window).height() - 10);
}

//子表配置保存
function saveSubSheet() {
	var win = $("#" + FrmDialog.name()).get(0).contentWindow;
	var con = $("#" + FrmDialog.name()).contents().find("#sheetHeadIframe").get(0).contentWindow;
	var formControl = $("#" + FrmDialog.name()).contents().find("#formControlIframe").get(0).contentWindow;
	var girdSetting = con.GenCode();
	//var controlConfig = formControl.GenCode();
	var controlConfig = win.GenCode();
	//表单控制中的移动端子表实现类值赋值到girdSetting交互风格中
	var jsonControl = JSON.parse(controlConfig);
	var jsonGird = JSON.parse(girdSetting);
	jsonGird.mobileRenderClass = jsonControl.gridControl.mobileRenderClass;
	var girdSetting = JSON.stringify(jsonGird);
	//awsui.encode(gridControl);
	if (girdSetting == "" || controlConfig == "") {
		return false;
	}
	var json = awsui.decode(controlConfig);
	if (girdSetting.indexOf("-1") > -1) {
		var array = girdSetting.split("|");
		var msg = array[1];
		if (msg != null) {  //多级表头填写出现-1的时候会误判断
			parent.$.simpleAlert(msg, "info", 2000);
			return false;
		}
	}
	var pageNum = win.$("#pageNum").val();
	var sheetOrderBy = win.$("#sheetOrderBy").val();
	var xmlFile = [];
	var isAllNull = true;
	var xmlFileCount = 0;
	var orders = [];
	win.$(".xmlFile").each(function () {
		xmlFileCount++;
		var trObj = $(this).parent().parent();
		var filename = $(this).val();
		if (filename != "") {
			isAllNull = false;
			var btnname = trObj.find(".btntitle").val();
			var index = trObj.find(".btnindex").val();
			var obj = {
				"fileName": filename,
				"btnName": btnname,
				"orderIndex": index
			}
			xmlFile.push(obj);
			orders.push(index);
		}
	});
	if (isAllNull && xmlFileCount > 0) {
		parent.$.simpleAlert(请至少配置一个参考录入, "info", 2000);
		return false;
	}
	orders.sort();
	for (var i = 0; i < orders.length - 1; i++) {
		if (orders[i] == orders[i + 1]) {
			parent.$.simpleAlert(参考录入顺序不允许重复, "info", 2000);
			return false;
		}
	}
	var hiddenAddBtn = false;
	if (win.$("#hiddenAddBtn").prop("checked")) {
		hiddenAddBtn = true;
	}
	if (isNaN(pageNum)) {
		parent.$.simpleAlert(请填写数字, "info", 2000);
		return false;
	} else {
		if (pageNum < 0) {
			parent.$.simpleAlert(请填写大于0的数字, "info", 2000);
			return false;
		}
		if (pageNum.indexOf(".") > -1) {
			parent.$.simpleAlert(请填写一个整数, "info", 2000);
			return false;
		}
	}
	var conditionControl = {};
	var conditions = win.$("#conditionControl").select2("data");
	for (var i = 0; i < conditions.length; i++) {
		var fieldName = conditions[i].id;
		conditionControl[fieldName] = {"name": fieldName};
	}
	var ruleControl = "";
	if (win.createRuleControl) {
		if (!win.validateRule()) {
			return;
		}
		ruleControl = awsui.encode(win.createRuleControl());
	} else if (win.saveFormDynamicRule) {
		ruleControl = awsui.encode(win.saveFormDynamicRule());
		if (ruleControl == "null") {
			return;
		}
	}
	if (girdSetting == "-1") {
		return false;
	} else {
		var params = {};
		params.sid = parent.$("input[name='sid']").val();
		params.cmd = "CONSOLE_M_FORM_DESIGN_STORE_SAVE";
		params.formItemDefId = win.subReportId;
		params.formDefId = win.formId;
		params.xmlFile = JSON.stringify(xmlFile);
		params.pageNum = pageNum;
		params.gridSetting = girdSetting;
		params.sheetOrderBy = sheetOrderBy;
		params.gridControl = awsui.encode(json.gridControl);
		params.icon = json.icon;
		params.conditionControl = JSON.stringify(conditionControl);
		var summaryControl = "";
		var summaryControlArr = win.$("#summaryControl").select2("data");
		for (var i = 0; i < summaryControlArr.length; i++) {
			summaryControl += summaryControlArr[i].id + ",";
		}
		if (summaryControl != "") {
			summaryControl = summaryControl.substring(0, summaryControl.length - 1);
		}
		params.summaryControl = summaryControl;
		params.ruleControl = ruleControl;
		params.hiddenAddBtn = hiddenAddBtn;
		disableAll();
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			data: params,
			dataType: "json",
			ok: function (r) {
				var formItemDefId = win.subReportId;
				var selectType = con.$("#selectType").val();
				//重新赋值给全局变量
				var data = eval("gridTypes");
				var gridId = "grid_" + formItemDefId.replaceAll("-", "_");
				data[gridId] = selectType;
				subStr = r.data.subStr;
				$("#jsType").html(r.data.jsTypeOptions);
				enableAll();
				//FrmDialog.close();
			},
			err: function (r) {
				enableAll();
			}
		});
	}
}

/**dialog**/
function openTinymceDialog(id, title, w, h, url, okCallback, cancelCallback, isButton) {
	var width = 400;
	var height = 300;
	if (w) {
		width = w;
	}
	if (h) {
		height = h;
	}
	var buttons = [];
	if (isButton) {
		buttons = [{
			text: 'Ok',
			subtype: 'primary',
			onclick: function () {
				if (okCallback) {
					okCallback();
				} else {
					win.find('form')[0].submit();
				}
				//closeWin();
			}
		}, {
			text: 'Close',
			onclick: function () {
				if (cancelCallback) {
					cancelCallback();
				} else {
					win.close();
				}
			}
		}];
	}
	var win = editor.windowManager.open({
		id: id,
		title: title,
		url: encodeURI(url),
		width: width,
		height: height,
		buttons: buttons
	});
	return win;
}

/**获取uuid**/
function getUUID() {
	var newuuid = new UUID();
	return newuuid;
}

/**检查tab页签的完整性**/
function checkTab() {
	var isOk = true;
	var errStr = "";
	var result = "0";
	//正向查找
	$("#designer_ifr").contents().find(".aws-form-ux-tab").each(function () {
		$(this).find("a").each(function () {
			var f = $(this).attr("tit");
			if (f) {
				if (checkItem(f, "div", "tit") == "-1") {
					errStr += 页签标题 + ":" + $(this).text() + "--->" + 标签体 + ":(" + 空 + ")";
				}
			}
			result += checkItem(f, "div", "tit");
		});
	});
	//反向查找
	$("#designer_ifr").contents().find(".aws-form-ux-tab").next().each(function () {
		$(this).find("div[class='aws-form-ux-tab-item']").each(function () {
			var f = $(this).attr("tit");
			if (f) {
				if (checkItemA(f, "a", "tit") == "-1") {
					errStr += 页签标题 + ":(" + 空 + ")--->" + 标签体 + ":" + $(this).text() + "";
				}
			}
			result += checkItemA(f, "a", "tit");
		});
	});
	if (result) {
		if (result.indexOf("-1") > -1) {
			isOk = false;
		}
	}
	var json = {};
	json.state = isOk;
	json.err = errStr;
	return json;
}

/**检查acc标签是否都对应上**/
function checkAcc() {
	var isOk = true;
	var result = "0";
	var errStr = "";
	//正向查找
	$("#designer_ifr").contents().find("div[id^=accordion]").each(function () {
		$(this).find("a").each(function () {
			var f = $(this).attr("for");
			if (f) {
				if (checkItem(f, "div", "for") == "-1") {
					errStr += $(this).text() + "--->" + 空;
				}
			}
			result += checkItem(f, "div", "for");
		});
	});
	//反向查找
	$("#designer_ifr").contents().find("div[id^=accordion]").each(function () {
		var childrenDiv = "";
		if ($(this).find("div[class='mce-item-table']").length) {
			childrenDiv = $(this).find("div[class='mce-item-table']").children();
		} else {
			childrenDiv = $(this).children();
		}
		childrenDiv.each(function () {
			if ($(this).attr("class") == "mce-item-table") {
				var f = $(this).attr("for");
				if (checkItemA(f, "a", "for") == "-1") {
					errStr += $(this).text() + "--->" + 空;
				}
				result += checkItemA(f, "a", "for");
			}
		});
	});
	if (result) {
		if (result.indexOf("-1") > -1) {
			isOk = false;
		}
	}
	var json = {};
	json.state = isOk;
	json.err = errStr;
	return json;
}

/**正向检查a--->div**/
function checkItem(f, tag, t) {
	return $("#designer_ifr").contents().find(tag + "[" + t + "=" + f + "]").length > 0 ? "1" : "-1";
}

/**反向检查div--->a**/
function checkItemA(f, tag, t) {
	return $("#designer_ifr").contents().find(tag + "[" + t + "=" + f + "]").length > 0 ? "1" : "-1";
}

/**打开dialog**/
function openDialog(id, title, w, h, url, data, callback, closeCallBack) {
	if (data == undefined) {
		data = {};
	}
	var buttons = [];
	if (typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth) {
	} else {
		if (callback) {
			buttons.push({
				text: 确定,
				cls: "blue",
				handler: function () {
					if (callback) {
						callback();
					}
				}
			});
		}
	}
	buttons.push({
		text: 关闭,
		handler: function () {
			if (closeCallBack) {
				closeCallBack();
			}
			FrmDialog.close();
		}
	});
	var dlg = FrmDialog.open({
		width: w,
		height: h,
		title: title,
		url: url,
		data: data,
		id: id,
		buttons: buttons
	});
	return dlg;
}

function resetInfoConsole() {
	$("#ok").html(没有错误);
	$("#ok").show();
	$("#errmsg").hide();
	$("#warnmsg").hide();
	$("#checkHead").removeClass("errHeader").removeClass("warnHeader").addClass("infoHeader");
	$("#checkContent").find("td").each(function () {
		$(this).html("");
	});
	//关闭校验窗口
	closeCheckBox();
}

//初始化隐藏字段 BO表中设置的不显示 的字段
function initBONotDisplayField() {
	if (hideUIIds.length > 0) {
		for (var i in hideUIIds) {
			if ($(editor.dom.get(hideUIIds[i])).length > 0) {
				$("#uiTreeIframe").contents().find('#tree_icon_' + uiIds[hideUIIds[i]]).addClass('hidden-icon');
				$("#uiTreeIframe").contents().find('#tree_span_' + uiIds[hideUIIds[i]]).addClass('hidden-title');
			}
		}
	}
}

//更新隐藏字段 移除页面被隐藏字段
function removFormUI(obj) {
	if (obj.length > 0 && !obj.parent().hasClass('form-hidden-field-content')) {
		var newObj = obj;
		if (obj.parent().hasClass('required')) {
			newObj = obj.parent();
		}
		if (newObj.parent().prev().hasClass('awsui-ux-title')) {
			newObj.parent().prev().html('');
		}
		if (newObj.parent().parent()[0].nodeName == 'TR') {//普通单行
			if (newObj.parent().hasClass('mui-mobile-fieldbg')) {//移动端 上下两行展示
				if (newObj.parent().parent().prev().length > 0 && newObj.parent().parent().prev().find('.awsui-ux-title-fieldbg').length > 0) {
					newObj.parent().parent().prev().remove();
				}
			}
			var trObj = newObj.parent().parent();
			if (isAutoColspan && clientType == "mobile") {
				if (trObj.prev() && trObj.prev().find("#" + obj.attr("id") + "Label").length > 0) {
					trObj.prev().remove();
				}
			}
			newObj.parent().html('');
			var delTr = true;
			trObj.children('td').each(function () {
				if ($.trim($(this).html()).length > 0) {
					delTr = false;
				}
			});
			if (delTr) {
				if (trObj.prev().length > 0 || trObj.next().length > 0) {
					trObj.remove();
				}
			}
		} else if (obj.parent().parent().children("td[id*='_prefix']").length > 0 || obj.parent().parent().children("td[id*='_suffix']").length > 0) {//组合状态
			var objtd = obj.parent().parent().parent().parent().parent();
			unGroupUI(field);
			obj.parent().parent().remove();
		} else {//直接存储在容器中的
			obj.remove();
		}
	}
	setRequired();
}

//更新隐藏字段 还原被隐藏字段的展示
function insertNewTr(movrarr) {
	var moveArr = removeHiddenFields.split(',');
	if (movrarr != undefined) {
		moveArr = movrarr;
	}
	var tableobj = $("#designer_ifr").contents().find("#table_container");
	if ($("#designer_ifr").contents().find("#table_container").length == 0) {
		tableobj = $("#designer_ifr").contents().find("#aws-form-maintable #aws-form-formcontent .awsui-ux");
	}
	for (var i in moveArr) {
		var title = moveArr[i];
		if (title != '' && tableobj.find("input#" + title).length == 0) {
			var sourceNodeTitle = "<label id='" + title + "Label' class='aws-form-ux-label' for='" + title + "'>" + uiTitles[title] + "</label>";
			var sourceNodeContent = eval("uiMap." + title);
			var insertNode = getInsertTd();
			//查找table最后一行遍历最后一行的每一个td找到空列填入
			if (insertNode) {
				if (insertNode.next().length > 0) {
					insertNode.html(sourceNodeTitle);
					insertNode.next().html(sourceNodeContent);
				}
			} else {
				if (clientType == 'mobile') {
					if ($("#designer_ifr").contents().find("td.mui-mobile-fieldbg").length == 0) {
						var cls = $(sourceNodeContent).attr("class");
						if ($(sourceNodeContent).hasClass("required")) {
							cls = $($(sourceNodeContent).find("input")).attr("class");
						}
						var newTr = "";
						if (isAutoColspan && (cls == "AWSUI_File" || cls == "AWSUI_File" || cls == "AWSUI_ComboBox" || cls == "AWSUI_RelatedProcessTask" || cls == "AWSUI_Stream" || cls == "AWSUI_Textarea" || cls == "AWSUI_HTMLEditor" || cls == "AWSUI_LogoPhoto")) {
							newTr = "<tr>"
								+ "<td class=\"awsui-ux-title updown\" colspan='2'>" + sourceNodeTitle
								+ sourceNodeContent + "</td></tr>";
						} else {
							newTr = "<tr>"
								+ "<td class=\"awsui-ux-title\">" + sourceNodeTitle + "</td>"
								+ "<td class=\"aws-form-ux-content\">" + sourceNodeContent + "</td></tr>";
						}
						var tdObj = $("#designer_ifr").contents().find("td.aws-form-ux-gridbg");
						if (tdObj.length > 0) {
							var obj = $(tdObj[0]).parent();
							obj.before($(newTr));
						} else {
							$("#designer_ifr").contents().find("#table_container").children().children("tr:last").after($(newTr));
						}
					} else {//移动端 上下两行展示情况
						var newTr = "<tr><td class='awsui-ux-title-fieldbg'>" + sourceNodeTitle + "</td></tr><tr><td class='mui-mobile-fieldbg'>" + sourceNodeContent + "</td></tr>"
						var tdObj = $("#designer_ifr").contents().find("td.aws-form-ux-gridbg-fieldbg");
						if (tdObj.length > 0) {
							var obj = $(tdObj[0]).parent();
							obj.before($(newTr));
						} else {
							if ($("#designer_ifr").contents().find("#table_container").length == 0) {
								$("#designer_ifr").contents().find("#aws-form-maintable #aws-form-formcontent .awsui-ux").children().children("tr:last").after($(newTr));
							} else {
								$("#designer_ifr").contents().find("#table_container").children().children("tr:last").after($(newTr));
							}
						}
					}
				} else {
					//如果不存在空行
					var newTrColumnNum = getLastRowColumnNum();
					//创建新的行
					if (newTrColumnNum) {
						createRow(newTrColumnNum);
					}
					insertNode = getInsertTd();
					//将内容填入
					if (insertNode) {
						if (insertNode.next().length > 0) {
							insertNode.html(sourceNodeTitle);
							insertNode.next().html(sourceNodeContent);
						}
					}
				}
			}
		}
		addTipEvent();
	}
}

//初始化隐藏字段展示   主要处理移动 pc切换情况。移动端 分为两种情况
function initHiddenFieldHtml() {
	var oldHiddenArr = [];
	if ($("#designer_ifr").contents().find('#hiddenArea').length > 0) {//获取当前隐藏的字段
		$("#designer_ifr").contents().find('#hiddenArea input').each(function () {
			oldHiddenArr.push($(this)[0].id);
		});
	}
	if (hiddenFields != '') {
		var hiddenArr = hiddenFields.split(",");
		var hiddenHtml = "";
		var resverHidden = [];
		for (var i in hiddenArr) {
			var name = hiddenArr[i];
			if (name != "") {
				var inpObj = $("#designer_ifr").contents().find("#" + name);
				if (inpObj.length > 0 && inpObj.parent()[0].id != 'hiddenArea') {
					removFormUI($(inpObj));
				}
				if (eval("uiMap." + name)) {
					hiddenHtml += eval("uiMap." + name);
				}
			}
		}
		if ($("#designer_ifr").contents().find('#hiddenArea').length > 0) {
			$("#designer_ifr").contents().find('#hiddenArea').html('').html($(hiddenHtml));
		} else {
			var newHtml = "<div id='hiddenArea' style='display: none'>" + hiddenHtml + "</div>";
			if ($("#designer_ifr").contents().find('.aws-form-ux-bottom').length > 0) {//移动端样式为上下格式展示情况
				$($("#designer_ifr").contents().find('.aws-form-ux-bottom')[0]).append($(newHtml));
			} else {
				$($("#designer_ifr").contents().find('.aws-form-ux-actionsoft')[0]).append($(newHtml));
			}
		}
		for (var m in oldHiddenArr) {
			var flag = false;
			for (var n = 0; n < hiddenArr.length; n++) {
				if (hiddenArr[n] == oldHiddenArr[m]) {
					flag = true;
					break;
				}
			}
			if (!flag) {
				resverHidden.push(oldHiddenArr[m]);
			}
		}
		if (resverHidden.length > 0) {
			insertNewTr(resverHidden);
		}
	} else {
		if (oldHiddenArr.length > 0) {
			insertNewTr(oldHiddenArr);
		}
		$("#designer_ifr").contents().find('#hiddenArea').remove();
	}
	//保存表单
	// saveForm(false);
}

/**校验表单完整性**/
var initValid = false;

function validateForm(callback, isURL) {
	if (isURLForm) {
		if (clientType == 'mobile') {
			if ($("#designer_ifr").contents().find("#table_container colgroup>col").length > 1) {
				$("#designer_ifr").contents().find("#table_container colgroup").remove();
			}
		}
		if (callback) {
			callback();
		}
		resetInfoConsole();
	} else if (initValid != undefined && initValid) {
		initValid = undefined;
		if (callback) {
			callback();
		}
	} else {
		var table_container = $("#designer_ifr").contents().find("#table_container");
		var aws_form_maintable = $("#designer_ifr").contents().find("#aws-form-maintable");
		if (!valiateLayout && clientType != 'mobile') {
			var vflag = false;
			if (table_container.length > 0 && table_container.find("col.awsui-ux-title").length == 0 && table_container.find("td.awsui-ux-title").length == 0) {
				vflag = true;
				layoutColumn = $("#designer_ifr").contents().find("#table_container").find("col").length;
			} else if (aws_form_maintable.length > 0 && aws_form_maintable.find(".awsui-ux col.awsui-ux-title").length == 0 && aws_form_maintable.find(".awsui-ux td.awsui-ux-title").length == 0) {
				layoutColumn = aws_form_maintable.find(".awsui-ux col").length;
				vflag = true;
			}
			if (vflag) {
				if (layoutColumn == 1) {
					layoutType = "columnOne";
				} else if (layoutColumn == 2) {
					layoutType = 'columnTwo';
				} else if (layoutColumn == 3) {
					layoutType = 'columnThree';
				} else if (layoutColumn == 4) {
					layoutType = 'columnFour';
				}
				valiateLayout = true;
				verticalLayout = true;
			}
		}
		var html = transformationAt(editor.getContent());
		var isSuccess = true;
		var params = {};
		params.sid = sessionId;
		params.cmd = "CONSOLE_M_FORM_DESIGN_DISPLAY_VERIFY";
		params.formDefId = $("#formId").val();
		params.formItemDefId = $("#formItemDefId").val();
		params.client = clientType;
		params.hiddenFields = hiddenFields;
		if (isFirewallDetection) {
			params.html = BASE64.encoder(html);
		} else {
			params.html = html;
		}
		formUtil.doAjax(params, function (r) {
			var data = r.data;
			if (data) {
				var error = data.error;
				var warning = data.warning;
				var hiddenNum = data.hiddenNum;
				var validateFileds = data.validateFileds;
				if (error == 0) {
					isSuccess = true;
				} else {
					isSuccess = false;
				}
				if (error || warning) {
					if (error) {
						$("#err").text(error);
					}
					if (warning) {
						$("#warn").text(warning);
					}
					if (warning && error == 0) {
						if (callback) {
							callback();
						}
					}
					$("#errmsg").show();
					$("#warnmsg").show();
					$("#ok").hide();
				} else {
					//没有错误
					$("#ok").html(没有错误);
					$("#ok").show();
					$("#errmsg").hide();
					$("#warnmsg").hide();
					if (callback) {
						callback();
					}
					//关闭校验窗口
					closeCheckBox();
				}
				if (hiddenNum == 0) {
					$("#hiddenmsg").hide();
				} else {
					$("#hiddenUI").html(hiddenNum);
					$("#hiddenmsg").show();
				}
				if (validateFileds) {
					$("#validate_fileds").html(validateFileds);
				}
				if (error > 0) {//红色
					$("#checkHead").removeClass("warnHeader").removeClass("infoHeader").addClass("errHeader");
				} else if (warning > 0) {//黄色
					$("#checkHead").removeClass("infoHeader").removeClass("errHeader").addClass("warnHeader");
				} else {//白色
					$("#checkHead").removeClass("errHeader").removeClass("warnHeader").addClass("infoHeader");
				}
				//如果有错误或警告信息提示框自动弹出
				setTimeout(function () {
					if (error) {
						openCheckBox();
					}
				}, 800);
			}
		}, "json", "./jd", parent.$);
		if (initFormFlag && !formIsManager) {
			initFormFlag = false;
			if (initValid != undefined && !initValid) {
				initValid = true;
			}
			initHiddenFieldHtml();
		}
	}
	// if(isURLForm){
	// return isSuccess;
	// }
	return isSuccess;
}

/**定时刷新**/
function intervalRefresh() {
	//每隔5秒发送请求 检查当前用户是否发生变化
	intervalInd = setInterval(function () {
		var data = {
			appId: jQuery("#appId").val(),
			sid: sessionId,
			cmd: "CONSOLE_M_FORM_DESIGN_GET_CHECKOUT_INFO",
			formDefId: $("#formId").val(),
			client: clientType
		};
		formUtil.doAjax(data, function (r) {
			var data = r.data;
			if (data.desc) {
			} else {
				if(typeof data.checkoutJSON == "string"){
					data.checkoutJSON = JSON.parse(data.checkoutJSON);
				}
				var checkoutJson = data.checkoutJSON;
				var fileUser = checkoutJson.user;
				var checkOutState = checkoutJson.state;
				var clientType = checkoutJson.clientType;
				//从文件中获取的用户名
				//如果发生变动提示文件被xxx强行检出刷新页面进入只读
				if (fileUser) {
					if (fileUser != "" && checkoutuser != "") {
						if (fileUser.indexOf("DOC") == -1) {
							if (fileUser != checkoutuser) {
								if (clientType == checkoutClient) {
									refreshDesigner();
								}
							}
						}
					}
				}
				if (fileUser == "" && checkOutState == "IDLE") {
					// refreshDesigner();
				}
			}
		}, "json", "./jd", parent.$);
	}, 5000);
}

/**定时轮询查看 按钮状态 **/
function checkButtonState() {
	try {
		var btnState = setInterval(function () {
			if (editor) {
				if (editor.undoManager) {
					var hasUndo = editor.undoManager.hasUndo();
					if (!hasUndo) {
						$("#bar_undo").removeClass("disabled").addClass("disabled");
					} else {
						$("#bar_undo").removeClass("disabled");
					}
				}
				if (editor.undoManager) {
					var hasRedo = editor.undoManager.hasRedo();
					if (!hasRedo) {
						$("#bar_redo").removeClass("disabled").addClass("disabled");
					} else {
						$("#bar_redo").removeClass("disabled");
					}
				}
			}
		}, 10);
	} catch (e) {
	}
}

/**强行获取编辑权**/
function getCheckoutRight() {
	$.simpleAlert(正在获取权限请稍候, "loading", "no", {
		model: true
	});
	var data = {
		sid: sessionId,
		cmd: "CONSOLE_M_FORM_DESIGN_GET_CHECKOUT_RIGHT",
		appId: appId,
		formDefId: $("#formId").val(),
		clientType: clientType
	};
	formUtil.doAjax(data, function (r) {
		if (r == "1") {
			refreshDesigner();
		}
	}, "text", "./w", parent.$);
}

/**刷新当前页面**/
function refreshDesigner() {
	//刷新当前页面
	location.href = location.href;
}

/**停止定时器**/
function clearIntervalRefresh() {
	clearInterval(intervalInd);
}

/**设置获取编辑权是否可见**/
function isShowCheckoutTip() {
	if (checkoutuser != "") {
		if (user != checkoutuser) {
			if (clientType != checkoutClient) {
				$("#checkoutTip").hide();
			} else {
				$("#checkoutTip").show();
			}
		} else {
			$("#checkoutTip").hide();
		}
	}
}

/**打开校验结果窗口**/
function openCheckBox() {
	$("#iconExpand").removeClass("collapse").addClass("expand");
	$("#checkContent").slideDown(1000);
}

/**关闭校验窗口**/
function closeCheckBox() {
	$("#iconExpand").removeClass("expand").addClass("collapse");
	$("#checkContent").slideUp(1000);
}

/**关闭窗口**/
function closeWin() {
	editor.windowManager.close();
}

/**打开子表模板窗口**/
function configSubTemplate(itemId, bName, gName) {
	//打开子表之前先保存一下主表设计器
	saveForm(false, function () {
		var ca = parent.categoryName;
		if (ca == "") {
			ca = categoryName;
		}
		var boName = currentNode.attr("name");
		var formItemDefId = currentNode.attr("id");
		var gridName = currentNode.val();
		if (bName) {
			boName = bName;
		}
		if (itemId) {
			formItemDefId = itemId;
		}
		if (gName) {
			gridName = gName;
		}
		//alert(boName);
		//alert(formItemDefId);
		//alert(gridName);
		var htmlName = "";
		var targetAppId = parent.themeAppId;
		var categoryName = ca;
		var url = encodeURI("./w?sid=" + sessionId + "&cmd=CONSOLE_M_FORM_DESIGN_DISPLAY_OPEN&formDefId=" + formDefId + "&templateFileName=" + htmlName + "&formItemDefId=" + formItemDefId + "&targetAppId=" + targetAppId + "&clientType=" + clientType + "&boName=" + boName + "&categoryName=" + categoryName + "&isgrid=true");
		openNewSubTab(formItemDefId, "<i class='awsui-iconfont awsui-tab-curent-text' style='color:#57c6bc;font-size: 16px;'>&#xe706;</i> " + gridName, "", url, "AWS_BM_Tab_Form_" + formItemDefId);
		var iframeName = getIframeNameByClient(clientType);
		var local = parent.$("#" + iframeName).get(0).contentWindow.location + "&tmp=" + Math.random();
		if (local.indexOf("&tmp=") > -1) {
			local = local.substring(0, local.indexOf("&tmp="));
			local = local + "&tmp=" + Math.random();
		}
		//salert(parent.parent.$("iframe[index='"+formDefId+"']").length);
		//parent.parent.$("iframe[index='"+formDefId+"']").attr("src",local);
		//刷新一下
		// parent.$("#" + iframeName).attr("src", local);
	});
}

/**打开新tab页面**/
function openNewSubTab(nodeId, nodeName, cls, htmlSrc, frameName) {
	try {
		parent.parent.createViewTab(nodeId, nodeName, cls, htmlSrc, frameName);
	} catch (e) {
        try {
            parent.parent.formOpenOther(htmlSrc);
        } catch (e) {
        }
	}
}

/**打开代码编辑窗口**/
function openCodeDialog() {
	var width = $(window).width() - 100;
	var height = $(window).height() - 50;
	if (window.screen.availWidth == 1024) {
		// width = 850;
		//height = 350;
	}
	if (editor.dom.get("urlFormIframe")) {
		$(editor.dom.get("urlFormIframe")).parent().removeAttr("style");
	}
	var css = {
		width: (width) + "px",
		height: (height) + "px"
	};
	var css2 = {
		height: (height - 100) + "px"
	};
	$("#dialog_code").css(css);
	$("#dialog_code_area").css(css2);
	$("#dialog_code").dialog({
		title: 源代码,
		onClose: function () {
			document.getElementById("dialog_code_area").innerHTML = "";
			if (editor.dom.get("urlFormIframe")) {
				var whStyle = $(editor.dom.get("urlFormIframe"))[0].dataset.mceStyle;
				if (whStyle.indexOf("height:100%") > -1 || whStyle.indexOf("height: 100%") > -1) {
					var h = $("#designer_ifr").innerHeight() - 118;
					if (clientType == 'mobile') {
						h = h - 16;
					}
					$(editor.dom.get("urlFormIframe")).parent().height(h);
				}
			}
			if (isFullScreen) {
				exitFullScreen();
				// returnSize();
			}
			return true;
		}
	});
	var txt = '<textarea id="code" name="code" style="height:' + height + 'px;"></textarea>';
	$("#dialog_code_area").html($(txt));
	var sourceCode = editor.getContent({
		source_view: true//,
		//format : 'raw'
	});
	$("#code").val(transformationAt(sourceCode));
	codeEditor = CodeMirror.fromTextArea(document.getElementById("code"), {
		mode: {
			name: "htmlmixed"
		},
		lineNumbers: true,
		matchBrackets: true,
		tabSize: 4,
		theme: "rubyblue"
	});
	codeEditor.setSize(width - 30, height - 100);
	if (isReadOnlyAppAuth) {
		codeEditor.setOption("readOnly", true);
	}
}

var isFullScreen = false;
var tavContentW = 0;

function fullScreen() {
	enterFullScreen(document.documentElement);
	var tabObj = $("#tabContent", parent.document);
	if (tabObj.length == 0) {
		tabObj = $("#tabContent").parent();
	}
	tavContentW = tabObj.width();
	isFullScreen = true;
	resizeEditorWindow();
	//监听退出全屏事件
	parent.window.onresize = function () {
		var currentW = tabObj.width();
		if (tavContentW >= currentW && isFullScreen) {
			setTimeout(function () {
				returnSize();
			}, 100);
			isFullScreen = false;
		}
	}
}

//全屏模式下 重新计算尺寸
function resizeEditorWindow() {
	var winObj = parent.parent.parent.window;
	var width = window.screen.availWidth - 40;
	var height = window.screen.height - 45;
	var css = {
		top: 0,
		left: 0,
		width: (width) + "px",
		height: (height) + "px"
	};
	var css2 = {
		height: (height - 100) + "px"
	};
	$("#dialog_code").css(css);
	$("#dialog_code_area").css(css2);
	$(".CodeMirror.cm-s-rubyblue").css(css2);
	$(".CodeMirror-scroll,.CodeMirror.cm-s-rubyblue").css({
		width: (width - 40) + 'px'
	});
	$("#code").css({
		top: 0,
		left: 0,
		width: (width - 40) + 'px',
		height: height + 'px'
	});
}

//还原尺寸
function returnSize() {
	var width = $(window).width() - 100;
	var height = $(window).height() - 50;
	if (window.screen.availWidth == 1024) {
		// width = 850;
		//height = 350;
	}
	var css = {
		top: 4,
		left: 29,
		width: (width) + "px",
		height: (height) + "px"
	};
	var css2 = {
		height: (height - 100) + "px"
	};
	$("#dialog_code").css(css);
	$("#dialog_code_area").css(css2);
	$(".CodeMirror.cm-s-rubyblue").css(css2);
	$(".CodeMirror-scroll,.CodeMirror.cm-s-rubyblue").css({
		width: (width - 40) + 'px'
	});
	$("#code").css({
		top: 4,
		left: 29,
		width: (width - 40) + 'px',
		height: height + 'px'
	});
}

function isIE() { //ie?
	if (!!window.ActiveXObject || "ActiveXObject" in window)
		return true;
	else
		return false;
}

//进入全屏
function enterFullScreen(element) {
	if (element.requestFullscreen) {
		element.requestFullscreen();
	} else if (element.mozRequestFullScreen) {
		element.mozRequestFullScreen();
	} else if (element.webkitRequestFullscreen) {
		element.webkitRequestFullscreen();
	} else if (element.msRequestFullscreen) {
		element.msRequestFullscreen();
	} else if (typeof window.ActiveXObject != "undefined") {
		//for IE，这里其实就是模拟了按下键盘的F11，使浏览器全屏
		var wscript = new ActiveXObject("WScript.Shell");
		if (wscript != null) {
			wscript.SendKeys("{F11}");
		}
	}
}

function exitFullScreen() {
	if (document.exitFullscreen) {
		document.exitFullscreen();
	} else if (document.msExitFullscreen) {
		document.msExitFullscreen();
	} else if (document.mozCancelFullScreen) {
		document.mozCancelFullScreen();
	} else if (document.webkitCancelFullScreen) {
		document.webkitCancelFullScreen();
	} else if (typeof window.ActiveXObject !== "undefined") { //for Internet Explorer
		var wscript = new ActiveXObject("WScript.Shell");
		if (wscript !== null) {
			wscript.SendKeys("{F11}");
		}
	}
}

/**保存源码**/
function saveCode() {
	isSave = false;
	//editor.focus();
	editor.undoManager.transact(function () {
		var val = codeEditor.getValue();
		var code = transformationHtml(val, "[#", "]");
		editor.setContent(code);
		if (!isReadOnly) {
			addTipEvent();
			addTabEvent();
		}
	});
	editor.selection.setCursorLocation();
	editor.nodeChanged();
	//$('#dialog_code').dialog('close');
	//保存一下设计器
	saveForm(true);
}

/**根据主题风格获取表单内容并保存下数据**/
function setContentByTheme(themeId, layoutType, callback) {
	var params = {};
	var ca = categoryName;
	if (ca == "") {
		ca = parent.categoryName;
	}
	params.sid = sessionId;
	params.cmd = "CONSOLE_M_FORM_DESIGN_CREATE_AND_MAPS_SAVE_AJAX";
	params.formDefId = formDefId;
	params.formFileName = htmlName;
	params.client = clientType;
	params.formItemDefId = fromItemId;
	params.themeAppId = themeId;
	params.preThemeAppId = currentThemeAppId;
	params.layoutType = layoutType;
	params.categoryName = ca;
	params.isgrid = false;
	params.isURLForm = false;
	params.hiddenFields = hiddenFields;
	//回去布局结构  0 左右布局   1 上下布局
	var themeStructure = "horizontal";
	if ($(".themeStructure").length > 0) {
		themeStructure = $(".themeApply div[theme='" + currentThemeAppId + "']").parent().find(".themeStructure").val()
	}
	params.themeStructure = themeStructure;
	// formUtil.doAjax(params, function (r) {
	// 	var content = r.data.content;
	// 	var newKeys = r.data.keys;
	// 	content = getNewContent(content);
	// 	//异步请求 得到结果放入设计器 并且重新给con.content 赋值
	// 	content = replaceHtml(content, "[#", "]", "ToolBar", toolbar);
	// 	con.content = content;
	// 	keys = eval('(' + newKeys + ')');
	// 	con.clientType = r.data.layoutType;
	// 	tinymce.execCommand('mcesetcontent', false, content);
	// 	htmlName = r.data.templateFileName;
	// 	//调保存方法将当前的数据保存
	// 	validateForm(function () {
	// 	saveForm(false);
	// 	});
	// 	// 重新校验表单
	// 	//重新初始化tip事件
	// 	if (!isReadOnly) {
	// 		addTipEvent();
	// 		addTabEvent();
	// 	}
	// 	initBONotDisplayField();
	// 	if (callback) {
	// 		callback();
	// 	}
	// }, "json", "./jd");
	$.ajax({
		type: 'POST',
		dataType: 'json',
		url: "./jd",
		data: params,
		success: function (r) {
			if (r.result == "ok") {
				initFormFlag = true;
				var content = r.data.content;
				var newKeys = r.data.keys;
				content = getNewContent(content);
				//异步请求 得到结果放入设计器 并且重新给con.content 赋值
				content = replaceHtml(content, "[#", "]", "ToolBar", toolbar);
				con.content = content;
				keys = eval('(' + newKeys + ')');
				con.clientType = r.data.layoutType;
				tinymce.execCommand('mcesetcontent', false, content);
				htmlName = r.data.templateFileName;
				//调保存方法将当前的数据保存
				validateForm(function () {
					saveForm(false);
				});
				// 重新校验表单
				//重新初始化tip事件
				if (!isReadOnly) {
					addTipEvent();
					addTabEvent();
				}
				initBONotDisplayField();
				if (callback) {
					callback();
				}
				return;
			}
			if (r.result == "error") {
				var result = r.result;
				var msg = r.msg + (r.data.desc ? "\n" + r.data.desc : "");
				var isManagedError = false;
				if (r.data.desc == 模型受管操作被拒绝) {
					isManagedError = true;
				}
				var callback = function () {
				};
				if (isManagedError) {
					callback = function () {
						refreshDesigner();
					};
				}
				parent.$.simpleAlert(msg, result, 2000, {model: true, callback: callback});
				return;
			}
		},
		error: function (r) {
		}
	});
}

/**获取处理后的内容**/
function getNewContent(content) {
	var newContent = content;
	var layout = "";
	if (content == undefined) {
		return;
	}
	var actionsoftDiv = "<div id='aws-form-container' class='aws-form-ux-container' style='width:100%;height:100%;'>[#Actionsoft]</div>";
	if (content.indexOf(actionsoftDiv) > -1) {
		var tmpstart = content.substring(0, content.indexOf(actionsoftDiv));
		var tmpend = content.substring(content.indexOf(actionsoftDiv) + actionsoftDiv.length, content.length);
		tmpend = tmpend.substring(tmpend.indexOf("{"), tmpend.indexOf("}") + 1);
		json = awsui.decode(tmpend);
		if (json) {
			var type = json.type;
			var formName = $("#formName").val();
			//body中的内容
			var bodyContentStart = "<div id='aws-form-container' class='aws-form-ux-container' border='0' >\n<table id='aws-form-maintable'  class='aws-form-ux-maintable' border='0' width='100%' cellspacing='0' cellpadding='0' align='center'	>\n<tbody>\n<tr id='aws-form-titlebg' class='aws-form-ux-titlebg'>\n<td class='aws-form-ux-header' id='aws-form-title'>\n" + formName + "\n</td>\n</tr>\n<tr>\n<td>\n<table width='100%'  style='margin: -7px 0px;' align='center'>\n<tbody>\n<tr><td>";
			var bodyContentEnd = "</td></tr><tr id='aws-form-bottom'>\n<td class='aws-form-ux-actionsoft'  style='padding-top: 0px;'>[#Actionsoft]</td>\n</tr>\n</tbody>\n</table>";
			if (type == "columnN") {//n行n列表格
				var row = json.row;
				var column = json.column;
				layout = getTable(row, column);
			} else if (type == "common") {
				//简单表格
				layout = tipsDiv;
			} else {
				//分组表格
				layout = groupDiv;
			}
			content = bodyContentStart + layout + bodyContentEnd;
			tmpstart += content;
			tmpstart += "</div></body>\n</html>\n";
			newContent = tmpstart;
		}
	}
	return newContent;
}

/**返回table类型布局**/
function getTable(row, column) {
	var table = "<table id='table_container' class='awsui-ux table-striped mce-item-table focus-Hightlight' style='padding: 0px;' >";
	if (verticalLayout) {
		var pre = 100 / column;
		table += "<colgroup>";
		for (var i = 0; i < column; i++) {
			table += "<col style='width:" + pre + "%;'>";
		}
		table += "</colgroup>";
		for (var i = 0; i < row; i++) {
			var tr = "<tr>";
			for (var j = 0; j < column; j++) {
				var td = "<td class='aws-form-ux-content'></td>";
				tr += td;
			}
			;
			tr += "</tr>";
			table += tr;
		}
		;
		table += "</table>";
	} else {
		var pre = 100 / column;
		table += "<colgroup>";
		for (var i = 0; i < column; i++) {
			table += " <col class='awsui-ux-title'>";
			table += "<col style='width:" + pre + "%;'>";
		}
		table += "</colgroup>";
		for (var i = 0; i < row; i++) {
			var tr = "<tr>";
			for (var j = 0; j < column; j++) {
				var td = "<td class='awsui-ux-title'></td><td class='aws-form-ux-content'></td>";
				tr += td;
			}
			;
			tr += "</tr>";
			table += tr;
		}
		;
		table += "</table>";
	}
	return table;
}

/**返回手机上下布局片段**/
function getMobileTable(row, column) {
	var table = "<table id='table_container' class='awsui-ux table-striped mce-item-table' style='padding: 0px;' >";
	//id='aws-form-table_' class='aws-form-ux-table'
	var pre = 100 / column;
	table += "<colgroup>";
	for (var i = 0; i < column; i++) {
		table += " <col class='awsui-ux-title'>";
		table += "<col style='width:" + pre + "%;>";
	}
	for (var i = 0; i < row; i++) {
		for (var j = 0; j < column; j++) {
			var tr = "<tr>";
			var td = "<td class='awsui-ux-title' style='padding-left: 0px;'></td>";
			tr += td;
			tr += "</tr>";
			tr += "<tr>";
			var td2 = "<td class='aws-form-ux-content'></td>";
			tr += td2;
			tr += "</tr>";
		}
		;
		table += tr;
	}
	;
	table += "</table>";
	return table;
}

/**删除子表表单**/
function delSubGrid(itemId) {
	isSave = false;
	var formItemId = currentNode.attr("id");
	if (itemId) {
		formItemId = itemId;
	}
	var params = {};
	params.sid = sessionId;
	params.cmd = "CONSOLE_M_FORM_DESIGN_REMOVE_SUBGRID_TEMPLATE";
	params.formDefId = formDefId;
	params.formItemId = formItemId;
	params.client = clientType;
	formUtil.doAjax(params, function (r) {
		if (r) {
			if (r.data.template) {
				var newTemplate = r.data.template;
				try {
					gridTemplateFiles = awsui.decode(newTemplate);
				} catch (e) {
					gridTemplateFiles = {};
				}
				setGridItemShow();
			}
			$.simpleAlert(r.msg, r.result, 2000);
		}
	}, "json", "./jd");
}

//异步检测指定子表是否存在
function gridIsExist(formItemId, clientType, isFiledGrid) {
	var params = {};
	params.sid = sessionId;
	params.cmd = "CONSOLE_M_FORM_DESIGN_TEMPLATE_EXIST";
	params.formItemId = formItemId;
	params.client = clientType;
	formUtil.doAjax(params, function (r) {
		if (r) {
			if (r.isExist != undefined) {
				var isExist = r.isExist;
				if (isExist != undefined) {
					if (isFiledGrid) {//字段子表
						if (isExist) {
							$("#del" + formItemId + "SubTemplate").show();
						} else {
							$("#del" + formItemId + "SubTemplate").hide();
						}
					} else {
						if (isExist) {
							$("#delSubTemplate").show();
							$("#subTemplate").attr("title", 点击编辑子表模板文件);
						} else {
							$("#delSubTemplate").hide();
							$("#subTemplate").attr("title", 点击生成子表模板文件)
						}
					}
					//控制子表预览功能是否显示
					showGridPreview(isExist);
				}
			}
		}
	}, "json", "./jd");
}

//控制子表预览是否显示
function showGridPreview(isExist, isFiledGrid) {
	//控制子表预览功能是否显示
	var gridType = eval("gridTypes.grid_" + currentNode.attr("id").replaceAll("-", "_"));
	//普通子表并且模板存在时显示
	if (gridType) {
		if (isExist && (gridType == "common" || gridType == "sheet")) {
			//显示子表预览
			$("#gridPreview").show();
		} else if (gridType != "common" && gridType != "sheet") {
			if (gridType == "grid" || gridType == "ajaxgrid") {
				$("#gridPreview").show();
			} else {
				$("#gridPreview").hide();
			}
		} else {
			$("#gridPreview").hide();
		}
	}
}

//异步检测指定该字段是否存在字段子表
function filedGridIsExist(filedName, clientType) {
	var params = {};
	params.sid = sessionId;
	params.cmd = "CONSOLE_M_FORM_DESIGN_FILEDGRID_EXIST";
	params.filedName = filedName;
	params.formDefId = formDefId;
	params.client = clientType;
	formUtil.doAjax(params, function (r) {
		if (r) {
			if (r.isExist != undefined) {
				var isExist = r.isExist;
				if (isExist != undefined) {
					if (isExist) {
						//$("#filedGridConfig").show();
					} else {
						//$("#filedGridConfig").hide();
					}
				}
			}
		}
	}, "json", "./jd");
}

/**设置子表是否显示滚动**/
function isScrollGrid(isScroll) {
	if (currentNode) {
		if (isScroll) {
			if (currentNode.parent) {
				currentNode.parent().css("overflow", "auto");
			}
		} else {
			if (currentNode.parent) {
				currentNode.parent().css("overflow", "visible");
			}
		}
	}
}

/**打开javascript脚本页面**/
function openJavaScriptDialog() {
	var width = 800;
	var height = $(window).height() - 50;
	// if (window.screen.availWidth == 1024) {
	// width = 850;
	// height = 190;
	// }
	var css = {
		width: (width) + "px",
		height: (height) + "px"
	};
	var css2 = {
		height: (height - 140) + "px"
	};
	var agent = navigator.userAgent;
	var tmpWidth = width;
	if (agent.indexOf("Safari") > -1 && agent.indexOf("Chrome") == -1) {
		tmpWidth = width - 27;
	}
	// $("#jsType").customSelect();
	$("#dialog_javascript").css(css);
	$("#dialog_javascript_area").css(css2);
	$("#dialog_javascript").dialog({
		title: 'JavaScript' + 脚本,
		onClose: function () {
			document.getElementById("dialog_javascript_area").innerHTML = "";
			return true;
		}
	});
	var txt = '<textarea id="javaScriptCode" name="javaScriptCode" style="height:' + height + 'px;"></textarea>';
	$("#dialog_javascript_area").html($(txt));
	var jsType = "";
	// getBodyJSType();
	//alert($("#jsType").val());
	jsType = $("#jsType").val();
	if (jsType == "") {
		jsType = "formOnload";
	}
	var jsContent = getBodyJS(jsType);
	// $("#jsType").val(jsType);
	$("#javaScriptCode").val(jsContent);
	javaScriptCodeEditor = CodeMirror.fromTextArea(document.getElementById("javaScriptCode"), {
		lineNumbers: true,
		matchBrackets: true,
		styleActiveLine: true,
		tabSize: 4,
		theme: 'eclipse',
		mode: {
			name: "javascript",
			globalVars: true
		}
	});
	$("#jsType").width(width);
	$("#jsType").prev().width(width - 20);
	$("#jsType").parent().width(width - 10);
	javaScriptCodeEditor.setSize(width - 30, height - 140);
	if (isReadOnlyAppAuth) {
		javaScriptCodeEditor.setOption("readOnly", true);
	}
}

/**
 *打开logo管理界面
 */
function openLogoManager() {
	var width = 800;
	var height = $(window).height() - 50;
	var css = {
		width: (width) + "px",
		height: (height) + "px"
	};
	var css2 = {
		height: (height - 100) + "px",
		overflow: 'auto'
	};
	var agent = navigator.userAgent;
	var tmpWidth = width;
	if (agent.indexOf("Safari") > -1 && agent.indexOf("Chrome") == -1) {
		tmpWidth = width - 27;
	}
	$("#dialog_logo").css(css);
	$("#dialog_logo_area").css(css2);
	$("#dialog_logo").dialog({
		title: 'Logo'// + 管理
	});
	var css3 = {
		height: (height - 109) + "px",
		overflow: 'auto'
	};
	$("#logo_list_panel").css(css3);
	showLogoList();
	setTimeout(function () {
		uploadLogo();
	}, 1000);
}

/**
 *打开表单控制界面
 */
function openFormControl() {
	var w = 800;
	var h = $(window).height() - 100;
	var formId = $("#formId").val();
	var subFormId = $("#formItemDefId").val();
	var url = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_FORM_DESIGN_FORM_CONTROL_OPEN&isTool=true&formDefId=" + formId + "&formItemDefId=" + subFormId;
	$("#subReportTip").hide();
	var okbtn = subFormId == "" ? function () {
		isSave = false;
		saveFormDynamicRule(formId, subFormId);
	} : function () {
		isSave = false;
		saveFormControl(formId, subFormId);
	};
	openDialog("subSheetBdkz_" + subFormId, 表单规则, w, h, url, null, okbtn);
	$("div.dialog-wrap.dlg-content").height($("div.dialog-wrap.dlg-content").height() - 2);
	try {
		event.stopPropagation();
	} catch (e) {
	}
	$("div[tit='interactionStyle']").height($(window).height() - 10);
}

/**
 *保存表单控制界面
 */
function saveFormControl(formId, formItemDefId) {
	var formControl = $("#" + FrmDialog.name()).get(0).contentWindow;
	var controlConfig = formControl.GenCode();
	var ruleControl = "";
	if (formControl.createRuleControl) {
		if (!formControl.validateRule()) {
			return;
		}
		ruleControl = awsui.encode(formControl.createRuleControl());
	} else if (formControl.saveFormDynamicRule) {
		ruleControl = awsui.encode(formControl.saveFormDynamicRule());
	}
	var json = awsui.decode(controlConfig);
	var params = {};
	params.sid = sessionId;
	params.cmd = "CONSOLE_M_FORM_DESIGN_STORE_SAVE";
	params.formItemDefId = formItemDefId;
	params.formDefId = formId;
	params.icon = json.icon;
	params.gridControl = awsui.encode(json.gridControl);
	params.ruleControl = ruleControl;
	disableAll();
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		data: params,
		dataType: "json",
		ok: function (r) {
			enableAll();
			//FrmDialog.close();
		},
		err: function (r) {
			enableAll();
		}
	});
}

/**
 *
 * 保存动态规则
 */
function saveFormDynamicRule(formId, formItemDefId) {
	var ruleControl = "";
	var formControl = $("#" + FrmDialog.name()).get(0).contentWindow;
	if (formControl.createRuleControl) {
		if (!formControl.validateRule()) {
			return;
		}
		ruleControl = awsui.encode(formControl.createRuleControl());
	} else if (formControl.saveFormDynamicRule) {
		ruleControl = awsui.encode(formControl.saveFormDynamicRule());
		if (ruleControl == "null") {
			return;
		}
	}
	var params = {};
	params.sid = sessionId;
	params.cmd = "CONSOLE_M_FORM_DESIGN_STORE_SAVE_DYNAMIC_RULE";
	params.formItemDefId = formItemDefId == "" ? $("#formItemDefId", formControl.document).val() : formItemDefId;
	params.formDefId = formId;
	params.ruleControl = BASE64.encoder(ruleControl);
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		data: params,
		dataType: "json",
		ok: function (r) {
		},
		err: function (r) {
		}
	});
}

/**
 *上传logo
 */
function uploadLogo() {
	var filter = [["Images (*.jpg; *.jpeg; *.gif; *.png; *.bmp)", "*.jpg; *.jpeg; *.gif; *.png; *.bmp"]];
	var limit = 2 * 1024 * 1024;
	$("#logoUpload").upfile({
		sid: sessionId,
		appId: appId,
		groupValue: "formLogo",
		fileValue: "logo",
		sizeLimit: limit,
		filesToFilter: filter,
		repositoryName: "!form-logo",
		add: function (e, data) {
			var name = data.files[0].name;
			var size = data.files[0].size;
			//验证文件扩展名
			if (name.toLowerCase().indexOf(".png") == -1) {
				$.simpleAlert(必须上传扩展名为的图片请重新上传, "info", 2000);
				return false;
			}
			//检测文件大小
			if (limit < size) {
				$.simpleAlert(当前 + "Logo" + 大于 + "2M," + 请重新上传, "info", 2000);
				return false;
			}
		},
		done: function (e, data) {
			var name = data.files[0].name;
			showLogoList(name);
		}
	});
}

/**
 *显示logo列表
 */
function showLogoList(fileName) {
	//重新读取上传后的dc列表
	$("#selectLogoDiv").hide();
	$("#delLogo").hide();
	var params = {};
	params.sid = sessionId;
	params.cmd = "CONSOLE_M_FORM_DESIGN_GET_LOGOLIST";
	params.appId = appId;
	params.fileName = fileName;
	//返回要要上传的文件内容
	formUtil.doAjax(params, function (r) {
		var logoList = r.data.logoList;
		var html = "";
		for (var i = 0; i < logoList.length; i++) {
			var logoInfo = logoList[i];
			var fileName = logoInfo.filename;
			var filePath = logoInfo.filepath;
			var src = logoInfo.src;
			var span = "<div class='logo_item unSelectLogo'><img  im='" + filePath + "' src='" + src + "' imgname='" + fileName + "' title='" + fileName + "'/></div>";
			html += span;
		}
		;
		if (html != "") {
			$("#logo_list").html($(html));
		} else {
			$("#logo_list").html($("<div style='font-size:28px;width:300px;padding-top: 68px;text-align: center;margin:0px auto;color: #CCCCCC;'>" + 请在此处上传 + "Logo</div>"));
		}
		//初始化点击动作
		initLogoSelect();
	}, "json", "./jd");
}

/**
 * 初始化logo选中样式和hover显示delete
 */
function initLogoSelect() {
	$('.logo_item').off("click").on("click", function (e) {
		$("#selectLogoDiv").show();
		var left = $(this).offset().left;
		var top = $(this).offset().top;
		var w = $(this).width();
		var h = $(this).height();
		var dialogLeft = $("#dialog_logo").css("left");
		dialogLeft = dialogLeft.replace("px", "");
		$("#selectLogoDiv").css("left", left - dialogLeft + w - 22);
		$("#selectLogoDiv").css("top", top + h - 26);
		$("#selectLogoDiv").addClass('current').siblings().removeClass('current');
		$(this).addClass('selectLogo').siblings().removeClass('selectLogo');
		$(this).removeClass('unSelectLogo').siblings().addClass('unSelectLogo');
		$(this).attr("sel", "sel").siblings().removeAttr('sel');
		$("#delLogo").show();
	});
	$("#logo_list_panel").on("mousedown.hideLogo", function (e) {
		$("#delLogo").hide();
	});
	$('.logo_item').on("mouseover", function () {
		$("#delLogo").show();
		var left = $(this).offset().left;
		var top = $(this).offset().top;
		var w = $(this).width();
		var h = $(this).height();
		var dialogLeft = $("#dialog_logo").css("left");
		dialogLeft = dialogLeft.replace("px", "");
		$("#delLogo").css("left", left - dialogLeft + w - 15);
		$("#delLogo").css("top", top - 19);
		$("#delLogo").addClass('logoDel').siblings().removeClass('logoDel');
		$(this).attr("del", "del").siblings().removeAttr('del');
	});
}

/**
 *插入logo图片
 */
function saveLogo() {
	var img = $(".logo_item[sel='sel']").children("img");
	if (img.length > 0) {
		var src = img.attr("im");
		var imgStr = "<img name='logoImg' src='" + src + "' style='max-height:150px;'/>";
		tinymce.execCommand('mceInsertContent', false, imgStr);
		$('#dialog_logo').dialog('close');
	} else {
		$.simpleAlert(选择要插入的 + 'Logo', "info", 2000);
		return false;
	}
}

/**
 *删除logo
 */
function deleteLogo() {
	//var img = $("div .selectLogo").children("img");
	//if(img.length==0){
	//	$.simpleAlert('请先选择logo后删除', "info", 2000);
	//	return false;
	//}
	var img = $(".logo_item[del='del']").children("img");
	var imgName = img.attr("imgname");
	var options = {
		title: 提示,
		content: 确认删除该图标吗,
		onConfirm: function () {
			//var img = $("div .selectLogo").children("img");
			//var imgName = img.attr("awsui-qtip");
			var params = {};
			params.sid = sessionId;
			params.cmd = "CONSOLE_M_FORM_DESIGN_LOGO_REMOVE";
			params.appId = appId;
			params.fileName = imgName;
			//删除logo
			formUtil.doAjax(params, function (r) {
				$.simpleAlert(r.msg, r.result, 2000);
				showLogoList("");
				$("#delLogo").hide();
				$("#selectLogoDiv").hide();
			}, "json", "./jd");
		},
		onCancel: function () {
		}
	};
	$.confirm(options);
}

/**
 *设置logo的宽度和高度
 */
function getLogoPro() {
	var width = getLogoWidth();
	var height = getLogoHeight();
	$("#update_logo_pro").dialog({
		title: 设置 + 'Logo' + 属性
	});
	//$("#logoImgWidth").css("width", width);
	$("#logoImgHeight").css("height", height);
	return false;
}

function saveLogoPro() {
	editor.undoManager.transact(function () {
		//var logoWidth = $("#logoImgWidth").val();
		var logoHeight = $("#logoImgHeight").val();
		/*if (logoWidth == "") {
		 parent.parent.$.simpleAlert(请输入 + "Logo" + 宽度, "info", 2000);
		 return;
		 } else if (isNaN(logoWidth)) {
		 parent.parent.$.simpleAlert(输入的值必须为数字, "info", 2000);
		 return;
		 } else if (logoWidth < 0) {
		 parent.parent.$.simpleAlert(输入的值必须大于 + "0", "info", 2000);
		 return;
		 }*/
		if (logoHeight == "") {
			try {
				parent.parent.$.simpleAlert(请输入 + "Logo" + 高度, "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(请输入 + "Logo" + 高度, "info", 2000);
			}
			return;
		} else if (isNaN(logoHeight)) {
			try {
				parent.parent.$.simpleAlert(输入的值必须为数字, "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(输入的值必须为数字, "info", 2000);
			}
			return;
		} else if (logoHeight < 0) {
			try {
				parent.parent.$.simpleAlert(输入的值必须大于 + "0", "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(输入的值必须大于 + "0", "info", 2000);
			}
			return;
		}
		//editor.dom.setStyle(currentLogo, "width", addSizeSuffix(logoWidth));
		var logoWidth = currentLogo.width();
		//editor.dom.setStyle(currentLogo, "width", addSizeSuffix(logoWidth));
		editor.dom.setStyle(currentLogo, "height", addSizeSuffix(logoHeight));
		$('#update_logo_pro').dialog('close');
	});
}

/**保存javascript**/
function saveJavaScript() {
	var jsType = $("#jsType").val();
	//editor.focus();
	editor.undoManager.transact(function () {
		var jsContent = javaScriptCodeEditor.getValue();
		if (jsContent.indexOf("function") == -1) {
			$.simpleAlert(请输入函数, "info", 2000);
			return false;
		} else if (jsContent.indexOf(jsType) == -1) {
			$.simpleAlert(请输入完整的函数名 + '[' + jsType + ']', "info", 2000);
			return false;
		}
		setBodyJS(jsType, jsContent);
	});
}

/**初始化配色方案列表**/
function initColorSchemes() {
	var html = "";
	if (schemes) {
		for (var i = 0; i < schemes.length; i++) {
			var scheme = schemes[i];
			var schemeCss = scheme.schemeCss;
			var name = scheme.schemeName;
			var titleBgColor = scheme.schemeHeaderColor;
			var bgColor = scheme.schemeBackgroundColor;
			var titleColor = scheme.schemeHeaderTitleColor;
			var schemeName = "scheme_aws.css";
			if (schemeCss.endWith(".css")) {
				schemeName = schemeCss.substring(schemeCss.lastIndexOf("/") + 1, schemeCss.length);
			}
			html += "<div name='schemeDiv' class='schemediv'>";
			html += "<div  class=' schemeItem' schemeName='" + schemeName + "'  schemecss='" + schemeCss + "' >";
			html += "<div class='color_show_block csbs'  style='cursor:pointer ;background-color:" + bgColor + ";color:#000000'>";
			html += "<div class='csb_title csbs'  style='background-color:" + titleBgColor + ";color: " + titleColor + ";'>" + 表单 + "</div>";
			html += "<div class='csb_contect csbs' style='background-color:#FFFFFF;color:#000000;' title='" + name + "'>";
			html += "<p class='csb_stitle' style='background-color:#000000;color:#000000;'>";
			html += "</p>";
			html += "<p class='csb_des csbs'   style='background-color:#7C7C7C;color:#7C7C7C;'></p>";
			html += "<p class='csb_highlight csbs'  style='background:#FFF8DC;color:#000000'></p>";
			html += "</div>";
			html += "</div>";
			html += "<div id='selectScheme" + (i + 1) + "' selectSchem='" + schemeName + "'  name='selectScheme'></div>";
			html += "</div>";
			html += "</div>";
		}
	}
	$("#colorschemes").html(html);
}

/**设配色风格样式**/
function initSchemeHover() {
	$(".color_show_block").hover(function () {
		$(".color_show_block").parent().parent().removeClass("schemeSelect");
		$(this).parent().parent().addClass("schemeSelect");
	});
}

/**删除组件**/
function delCom(id) {
	isSave = false;
	var obj;
	if (id) {
		obj = $("#designer_ifr").contents().find('#' + id);
	}
	var rng = editor.selection.getRng();
	if (obj) {
		currentNode = obj;
	}
	var dom = editor.dom.get(currentNode.attr("id"));
	var trObj = $(editor.dom.getParent(dom, "tr"));
	var tdObj = $(editor.dom.getParent(dom, "td"));
	var isDelHiddenVal = false;
	if (tdObj.hasClass("updown")) {
		editor.dom.remove(tdObj.parent());
	} else {
		if (currentNode.parent().length > 0) {
			if (currentNode.parent().attr("class") == "required") {
				dom = currentNode.parent().get(0);
			} else if (!currentNode.parent().hasClass('aws-form-ux-content')) {
				isDelHiddenVal = true;
			}
		}
		if (isDelHiddenVal) {
			editor.dom.remove(currentNode);
		} else {
			try {
				var p = editor.dom.getParent(dom, "td");
				editor.dom.setHTML(p, "&nbsp;");
				if (!verticalLayout) {
					editor.dom.setHTML(editor.dom.getPrev(p, "td"), "&nbsp;");
				} else {
				}
			} catch (e) {
			}
			editor.dom.remove(dom);
			editor.dom.remove(editor.dom.get(currentNode.attr("id") + "Label"));
		}
	}
	// 保存当前表单
	//validateForm(function(){
	// saveForm(false);
	//});
	var delTr = true;
	trObj.children('td').each(function () {
		if ($(this).html() != '' && $(this).html().replaceAll('&nbsp;', '') != '') {
			delTr = false;
		}
	});
	if (delTr) {
		//容器中的组件被完全移除后需要删除外部的table
		if (trObj.parent().children("tr").length == 1) {
			var tableObj = trObj.parent().parent();
			if (tableObj.parent().hasClass("tabP")) {
				tableObj.parent().html("&nbsp;");
			} else if (tableObj.parent().hasClass("aws-form-ux-accordion-item")) {
				tableObj.parent().html("&nbsp;");
			} else if (tableObj.parent().parent().hasClass("aws-form-ux-title-table-fieldset")) {
				tableObj.parent().html("&nbsp;");
			} else if (tableObj.parent().hasClass("shadow_panel")) {
				if (tableObj.parent().parent().find(".container_title").length > 0 || tableObj.parent().parent().find(".content_desc") > 0) {
					if (tableObj.parent().parent().find(".content_desc").length == 0) {
						tableObj.parent().parent().append($("<div class=\"content_desc\"><p>&nbsp;</p></div>"));
					}
					tableObj.parent().remove();
				} else {
					tableObj.parent().parent().html("&nbsp;");
				}
			}
		}
		trObj.remove();
	}
	editor.selection.setRng(rng);
	$("#tip").hide();
	$("#rowDiv").hide();
}

//隐藏字段
function hideui() {
	isSave = false;
	var dom = editor.dom.get(currentNode.attr("id"));
	var name = currentNode.attr("id");
	var tdObj = $(editor.dom.getParent(dom, "td"));
	var obj = $(dom);
	if (obj.parent().hasClass('required')) {
		obj = obj.parent();
	}
	if (verticalLayout) {
		var curTr = obj.parent().parent();
		obj.prev().remove();
		obj.remove();
		var delTr = true;
		curTr.children("td").each(function () {
			if ($(this).children().length > 0) {
				delTr = false;
			}
		});
		if (delTr) {
			curTr.remove();
		}
	} else {
		if (obj.parent().prev().hasClass('awsui-ux-title')) {
			obj.parent().prev().html('');
		}
		if (obj.parent().parent() && obj.parent().parent()[0].nodeName == 'TR') {
			var trObj = obj.parent().parent();
			if (isAutoColspan && clientType == "mobile") {
				if (tdObj.hasClass("updown")) {
					tdObj.parent().remove();
				} else if (trObj.prev() && trObj.prev().find("#" + name + "Label").length > 0) {
					trObj.prev().remove();
				}
			}
			obj.remove();
			var delTr = true;
			trObj.children('td').each(function () {
				if ($.trim($(this).html()).length > 0) {
					delTr = false;
				}
			});
			if (delTr) {
				if (trObj.prev().length > 0 || trObj.next().length > 0) {
					trObj.remove();
					$("#rowDiv").hide();
				}
			}
		} else if (clientType == "mobile" && tdObj.hasClass("updown")) {
			tdObj.parent().remove();
		} else {
			obj.remove();
		}
	}
	$("#uiTreeIframe").contents().find('#tree_icon_' + uiIds[name]).addClass('hidden-icon');
	$("#uiTreeIframe").contents().find('#tree_span_' + uiIds[name]).addClass('hidden-title');
	hiddenFields = hiddenFields + ',' + name;
	initHiddenFieldHtml();
	$('#tip').hide();
}

/**
 *UI组件下方按钮操作
 */
var dragFlag = false;
var dragObj = null;
var dragHiddenSourceFlag = false; //从隐藏域拖拽
var dragHiddenSource;
var dragComponentDown = false;

function UIOperation() {
	$("#dargComponent").off("click").on("click", function (e) {
		$("#tip").hide();
		dragComponent();
		dragComponentDown = true;
		var obj = currentNode;
		var parentNode = obj.parent();
		if (parentNode.hasClass('required')) {
			parentNode = parentNode.parent();
		}
		if (parentNode.length == 0) {
			parentNode = obj;
		}
		if (!verticalLayout) {
			if (parentNode[0].nodeName == 'P' || obj.parent().hasClass('aws-form-ux-accordion-item') || obj.parent().hasClass('aws-form-ux-header')) {//拖拽目标为 隐藏域 tab 等容器时
				dragObj = obj;
				dragHiddenSourceFlag = true;
				dragHiddenSource = obj;
			} else if (obj.hasClass('aws-form-ux-title-table-legend')) {
				obj = obj;
				dragHiddenSourceFlag = true;
				dragHiddenSource = obj;
			} else {
				obj = currentTd.prev();
				dragObj = currentTd;
				dragHiddenSourceFlag = false;
			}
		}
		addDrag(obj);
		setPlaceHolder(obj, e, true);
		currentTd.prev().trigger("mousedown");
		currentTd.prev().trigger("mousemove");
		dragFlag = true;
	});
	$("#uiProperties").off("click").on("click", function () {
		uiProperties();
	});
	$("#delCom").off("click").on("click", function () {
		$("#tip").hide();
		delCom();
	});
	$("#hidden_ui").off("click").on("click", function () {
		$("#tip").hide();
		hideui();
	});
	$("#oneRowShow").off("click").on("click", function () {
		$("#tip").hide();
		oneRowShow();
	});
	$("#adjust_narrow").off("click").on("click", function () {
		adjustNarrow();
		changeAdjustShow(currentNode);
	});
	$("#adjust_width").off("click").on("click", function () {
		adjustWidth();
		changeAdjustShow(currentNode);
	});
	$("#filedGridConfig").off("click").on("click", function () {
		var filedName = currentNode.attr("id");
		var boName = getFieldBoName(fieldMap[filedName]);
		var subFormId = getFieldItemId(fieldMap[filedName]);
		var targetFormId = getFieldFormId(fieldMap[filedName]);
		openSubReportConfig(boName, subFormId, targetFormId);
	});
}

//title自动生成到上方，通行展示UI组件
function oneRowShow() {
	if (clientType == "mobile") {
		if (currentTd && currentTd.prev().length > 0) {
			var title = currentTd.prev();
			var titleTr = $("<tr></tr>");
			titleTr.append(title);
			title.attr("colspan", "2");
			currentTd.css("padding-left", "12px");
			currentTd.attr("colspan", "2");
			currentTd.parent().before(titleTr);
			currentTd.prev().remove();
		}
	} else {
		var nowTd = currentNode.parent();
		if (nowTd.hasClass("required")) {
			nowTd = nowTd.parent();
		}
		if (nowTd) {
			var currentFormLayCol = layoutColumn;
			var colgroup = currentTr.parent().prev();
			if (colgroup.length > 0 && colgroup[0].nodeName == "COLGROUP" && colgroup.children().length != currentFormLayCol) {
				currentFormLayCol = colgroup.children().length;
			}
			var childrens = currentTr.children("td");//layoutColumn2 4 6 8
			if (childrens.length <= 2 && currentFormLayCol > 2) {//拆分 只要当前行是两列且当前布局是2列布局以上，就拆分为与当前布局一样的结构
				var htm = "";
				for (var i = 0; i < currentFormLayCol / 2; i++) {
					if (i == 0) {
						htm += "<td class='awsui-ux-title'>" + nowTd.prev().html() + "</td>" +
							"<td class='aws-form-ux-content'>" + nowTd.html() + "</td>";
					} else {
						htm += "<td class='awsui-ux-title'></td>" +
							"<td class='aws-form-ux-content'></td>";
					}
				}
				currentTr.html($(htm));
			} else if (currentFormLayCol > 2) {//合并  只要当前行列数大于2个，且是2列以上布局，就合并当前行，展示成两列
				var otherHtm = "<tr>";
				var cols = 0;
				var currentTdHtm = nowTd.html();
				currentTr.find("td.aws-form-ux-content").each(function () {
					if ($(this).html() != currentTdHtm && $.trim($(this).html()) != "" && $(this).html() != "&nbsp;" && $(this).html() != "&nbsp;&nbsp;") {
						otherHtm += "<td class='awsui-ux-title'>" + $(this).prev().html() + "</td><td class='aws-form-ux-content'>" + $(this).html() + "</td>";
						cols += 2;
					}
				});
				if (cols > 0) {
					for (var m = 0; m < currentFormLayCol - cols; m++) {
						otherHtm += "<td class='awsui-ux-title'></td>" +
							"<td class='aws-form-ux-content'></td>";
					}
					otherHtm += "</tr>";
					currentTr.after($(otherHtm));
				}
				var nowInputId = nowTd.find("input").attr("id");
				var currentTdTitle = "<label class='aws-form-ux-label' for='" + nowTd.find("input").attr("id") + "'>" + uiTitles[nowInputId] + "</label>";
				var newCurrentTr = "<td class='awsui-ux-title'>" + currentTdTitle + "</td><td class='aws-form-ux-content' colspan=" + (currentFormLayCol - 1) + ">" + currentTdHtm + "</td>";
				currentTr.html(newCurrentTr);
			}
		}
	}
	addTipEvent();
}

//返回字段子表中的bo名称
function getFieldBoName(json) {
	for (var key in json) {
		return key;
	}
}

//返回字段子表中的子表项编号
function getFieldItemId(json) {
	for (var key in json) {
		var tmp = json[key];
		var itemId = "";
		if (tmp) {
			if (tmp.indexOf("|") > -1) {
				itemId = tmp.substring(0, tmp.indexOf("|"));
			}
		}
		return itemId;
	}
}

//返回字段子表中的子表项编号
function getFieldFormId(json) {
	for (var key in json) {
		var tmp = json[key];
		var targetFormId = "";
		if (tmp) {
			if (tmp.indexOf("|") > -1) {
				targetFormId = tmp.substring(tmp.indexOf("|") + 1, tmp.length);
			}
		}
		return targetFormId;
	}
}

/**
 * 组件调换位置
 */
//调窄(左)-
function adjustNarrow(id) {
	isSave = false;
	var obj;
	if (id) {
		obj = $("#designer_ifr").contents().find('#' + id);
	}
	if (obj) {
		currentNode = obj;
	}
	if (currentNode.length > 0) {
		var parentNode = currentNode.parent();
		if (parentNode.attr("class") == "required") {
			parentNode = parentNode.parent();
		}
		var nextTd = parentNode.next();
		if (parentNode.attr("colspan")) {
			var colspan;
			var col = parentNode.attr("colspan");
			if (col >= 2) {
				colspan = parseInt(col) - 1;
			}
			if (colspan > 1) {
				parentNode.attr("colspan", colspan);
			} else {
				parentNode.removeAttr("colspan");
			}
			var uiTd = $("<td class='aws-form-ux-content'></td>");
			if (nextTd.length > 0) {
				//已经存在uitd
				if (nextTd.hasClass("aws-form-ux-content")) {
					//插入title td
					uiTd = $("<td class='awsui-ux-title'></td>");
				} else if (nextTd.hasClass("awsui-ux-title") || nextTd.hasClass("aws-form-ux-title")) {
					//插入tdUI 样式
					uiTd = $("<td class='aws-form-ux-content'></td>");
				} else {
					//普通td
					uiTd = $("<td></td>");
				}
			}
			parentNode.after(uiTd);
		} else {
			$.simpleAlert(已经到达最小值 + "," + 无法进行调整);
		}
	} else {
		$.simpleAlert(请选中指定 + "UI");
	}
}

//调宽+
function adjustWidth(id) {
	isSave = false;
	var obj;
	if (id) {
		obj = $("#designer_ifr").contents().find('#' + id);
	}
	if (obj) {
		currentNode = obj;
	}
	if (currentNode.length > 0) {
		var parentNode = currentNode.parent();
		if (parentNode.attr("class") == "required") {
			parentNode = parentNode.parent();
		}
		var nextTd = parentNode.next();
		if (nextTd.length > 0) {
			if (nextTd.html() == "" || nextTd.html() == "&nbsp;") {
				//当前可以进行合并操作
				var colspan = 2;
				//先查找当前是否存在colspan元素 如果合并过在原来的基础上加1
				if (parentNode.attr("colspan")) {
					var col = parentNode.attr("colspan");
					if (col >= 2) {
						colspan = parseInt(col) + 1;
					}
				}
				parentNode.attr("colspan", colspan);
				nextTd.remove();
			} else {
				$.simpleAlert(右侧存在文字信息 + "，" + 请调整后再进行调宽);
			}
		} else {
			$.simpleAlert(已经到达最大值 + "," + 无法进行调整);
		}
	} else {
		$.simpleAlert(请选中指定 + "UI");
	}
}

/**
 *行上的操作
 */
function rowOperation() {
	// $("#up").on("click",function(){
	// moveUp();
	// });
	$("#addUp").off("click").on("click", function () {
		addUpRow();
		$("#designer_ifr").contents().find(".panelHighlight").removeClass('panelHighlight');
		$("#designer_ifr").contents().find(".highTd").removeClass('highTd');
	});
	$("#add").off("click").on("click", function () {
		addRow();
		$("#designer_ifr").contents().find(".panelHighlight").removeClass('panelHighlight');
		$("#designer_ifr").contents().find(".highTd").removeClass('highTd');
	});
	$("#del").off("click").on("click", function () {
		isSave = false;
		delRow();
	});
	$("#up").off("click").on("click", function () {
		moveUp();
	});
	$("#down").off("click").on("click", function () {
		moveDown();
	});
	$("#downtobottom").off("click").on("click", function () {
		moveDownToBottom();
	});
	$("#uptotop").off("click").on("click", function () {
		moveUpToTop();
	});
}

jss.push("../designer/extend/js/util/uuid.js");

/**
 *添加1行 (下)
 */
function addRow() {
	if (currentTr.length > 0) {
		isSave = false;
		var newTr = currentTr.clone();
		if (currentTr.find('.aws-form-ux-gridbg').length > 0) {
			newTr = $("<tr><td colspan='" + layoutColumn + "' class='awsui-ux-title'>&nbsp;</td></tr>");
		}
		if (clientType == 'mobile' && (newTr.find("td.updown").length > 0 || newTr.find("td").length < 2)) {
			newTr.html("<td class='awsui-ux-title'>&nbsp;</td><td class='aws-form-ux-content'>&nbsp;</td>");
		}
		var id = new UUID(true) + "";
		id = id.replace(/-/g, "_");
		newTr.attr("id", id);
		newTr.children("td").each(function () {
			if ($(this).children().length > 0) {
				$(this).html("&nbsp;");
			} else {
				if ($(this).html() != "") {
					$(this).html("&nbsp;");
				}
			}
		});
		currentTr.children().removeClass("focus-Hightlight");
		currentTr.after(newTr);
		addTipEvent();
		checkTextChange();
		//保存一下表单
		$("#rowDiv").hide();
		$("#tip").hide();
	}
}

/**
 *添加1行(上)
 */
function addUpRow() {
	if (currentTr.length > 0) {
		isSave = false;
		var newTr = currentTr.clone();
		if (currentTr.find('.aws-form-ux-gridbg').length > 0) {
			newTr = $("<tr><td colspan='" + layoutColumn + "' class='awsui-ux-title'>&nbsp;</td></tr>");
		}
		var id = new UUID(true) + "";
		id = id.replace(/-/g, "_");
		newTr.attr("id", id);
		if (clientType == 'mobile' && (newTr.find("td.updown").length > 0 || newTr.find("td").length < 2)) {
			newTr.html("<td class='awsui-ux-title'>&nbsp;</td><td class='aws-form-ux-content'>&nbsp;</td>");
		}
		if (!newTr.children().hasClass('awsui-ux-title') && !newTr.children().hasClass('aws-form-ux-content')) {//容器所在行添加时
			var colspan = newTr.children('td:first').attr('colspan');
			newTr = $("<tr><td class='awsui-ux-title' colspan='" + colspan + "'></td></tr>");
		} else {
			newTr.children("td").each(function () {
				if ($(this).children().length > 0) {
					$(this).html("&nbsp;");
				} else {
					if ($(this).html() != "") {
						$(this).html("&nbsp;");
					}
				}
			});
		}
		currentTr.children().removeClass("focus-Hightlight");
		currentTr.before(newTr);
		addTipEvent();
		checkTextChange();
		//保存一下表单
		// saveForm(false);
		$("#rowDiv").hide();
		$("#tip").hide();
	}
}

/**
 *删除1行
 */
function delRow() {
	isSave = false;
	$("#rowDiv").hide();
	$("#tip").hide();
	var id = currentTr.attr('id');
	var removeTr = function (isSave) {
		currentTr.remove();
		//保存一下表单
		if (isSave) {
			// saveForm(false);
		}
	};
	var confirmText = 确定要删除吗;
	//删除时，分别对所删除的内容进行判断，防止误删
	if (id == undefined || id == "aws-form-formcontent" || currentTr.hasClass("aws-form-bottom")) {//
		if (currentTr.parent().parent()[0].id != 'table_container') {//主表最后两行没有id
			confirmText = 确定要删除吗 + "\n" + 该行是表单主体内容 + "，" + 删除后需要重新设计;
		} else {
			removeTr(true);
			return;
		}
	} else if (id == "aws-form-titlebg") {
		confirmText = 确定要删除吗 + "\n" + 该行是表单标题内容 + "，" + 删除后需要重新设计;
	} else if (id.length == 36) {
		removeTr(true);
		return;
	}
	awsui.MessageBox.confirm(提示, confirmText, function () {
		removeTr(false);
		awsui.MessageBox.confirm(提示, 是否需要保存该操作, function () {
			saveForm(false);
		});
	});
}

/**
 * 向上移动
 */
function moveUp() {
	currentTr.find("input").removeAttr("readOnly");
	if (currentTr.find('.awsui-ux-title-fieldbg').length > 0 || currentTr.find('.mui-mobile-fieldbg').length > 0) {
		if (currentTr.prev().html() == null) {//获取tr的前一个相同等级的元素是否为空
			$.simpleAlert(已经是最顶部了);
			return false;
		} else {
			if (currentTr.find('.mui-mobile-fieldbg').length > 0) {
				if (currentTr.prev().prev().html() == null) {//获取tr的前一个相同等级的元素是否为空
					$.simpleAlert(已经是最顶部了);
					return false;
				} else {
					isSave = false;
					var tempTitle = currentTr.prev().prev();
					currentTr.prev().insertBefore(currentTr.prev().prev().prev());
					currentTr.insertBefore(currentTr.prev().prev());
					currentTr = tempTitle;
				}
			} else if (currentTr.find('.awsui-ux-title-fieldbg').length > 0) {
				if (currentTr.prev().html() == null) {//获取tr的前一个相同等级的元素是否为空
					$.simpleAlert(已经是最顶部了);
					return false;
				} else {
					isSave = false;
					var tempTitle = currentTr.prev().prev();
					currentTr.next().insertBefore(currentTr.prev().prev());
					currentTr.insertBefore(currentTr.prev().prev().prev());
					currentTr = tempTitle;
				}
			}
		}
		$("#rowDiv").hide();
		$("#tip").hide();
	} else {
		if (currentTr.prev().html() == null) {//获取tr的前一个相同等级的元素是否为空
			$.simpleAlert(已经是最顶部了);
			return false;
		} else {
			isSave = false;
			var tmpNode = currentTr.prev();
			currentTr.insertBefore(currentTr.prev());
			//将本身插入到目标tr的前面
			currentTr = tmpNode;
			//保存一下表单
			// saveForm(false);
			$("#rowDiv").hide();
			$("#tip").hide();
		}
	}
}

/**
 * 向下移动
 */
function moveDown() {
	currentTr.find("input").removeAttr("readOnly");
	if (currentTr.find('.awsui-ux-title-fieldbg').length > 0 || currentTr.find('.mui-mobile-fieldbg').length > 0) {
		if (currentTr.next().html() == null) {//获取tr的前一个相同等级的元素是否为空
			$.simpleAlert(已经是最底部了);
			return false;
		} else {
			if (currentTr.find('.mui-mobile-fieldbg').length > 0) {
				isSave = false;
				if (currentTr.prev().find('.awsui-ux-title-fieldbg').length > 0) {
					if (currentTr.next().find('.awsui-ux-title-fieldbg').length > 0) {
						var tempTitle = currentTr.next().next();
						currentTr.prev().insertAfter(currentTr.next().next());
						currentTr.insertAfter(currentTr.next().next().next());
						currentTr = tempTitle;
					} else {
						var tempTitle = currentTr.next();
						currentTr.insertAfter(currentTr.next());
					}
				} else {
					var tempTitle = currentTr.next();
					currentTr.insertAfter(currentTr.next());
				}
			} else if (currentTr.find('.awsui-ux-title-fieldbg').length > 0) {
				if (currentTr.next().next().html() == null) {//获取tr的前一个相同等级的元素是否为空
					$.simpleAlert(已经是最底部了);
					return false;
				} else {
					isSave = false;
					var tempTitle = currentTr.next().next();
					currentTr.next().insertAfter(currentTr.next().next().next());
					currentTr.insertAfter(currentTr.next().next());
					currentTr = tempTitle;
				}
			}
		}
		$("#rowDiv").hide();
		$("#tip").hide();
	} else if (currentTr.next().html() == null) {//获取tr的前一个相同等级的元素是否为空
		$.simpleAlert(已经是最底部了);
		return;
	} else {
		isSave = false;
		var tmpNode = currentTr.next();
		currentTr.insertAfter(currentTr.next());
		//将本身插入到目标tr的前面
		//editor.selection.select(currentTr.children().get(0));
		currentTr = tmpNode;
		//保存一下表单
		// saveForm(false);
		$("#rowDiv").hide();
		$("#tip").hide();
	}
}

/**
 * 上移至顶部
 */
function moveUpToTop() {
	currentTr.find("input").removeAttr("readOnly");
	if (currentTr.find('.awsui-ux-title-fieldbg').length > 0 || currentTr.find('.mui-mobile-fieldbg').length > 0) {
		if (currentTr.prev().html() == null) {//获取tr的前一个相同等级的元素是否为空
			$.simpleAlert(已经是最顶部了);
			return false;
		} else {
			if (currentTr.find('.mui-mobile-fieldbg').length > 0) {
				if (currentTr.prev().length > 0 && currentTr.prev().prev().html() == null) {//获取tr的前一个相同等级的元素是否为空
					$.simpleAlert(已经是最顶部了);
					return false;
				} else {
					isSave = false;
					var tempTitle = currentTr.parent().children().first();
					currentTr.prev().insertBefore(currentTr.parent().children().first());
					currentTr.insertAfter(currentTr.parent().children().first());
					currentTr = tempTitle;
				}
			} else if (currentTr.find('.awsui-ux-title-fieldbg').length > 0) {
				if (currentTr.prev().html() == null) {//获取tr的前一个相同等级的元素是否为空
					$.simpleAlert(已经是最顶部了);
					return false;
				} else {
					isSave = false;
					var tempTitle = currentTr.parent().children().first();
					currentTr.next().insertBefore(currentTr.parent().children().first());
					currentTr.insertBefore(currentTr.parent().children().first());
					currentTr = tempTitle;
				}
			}
		}
		$("#rowDiv").hide();
		$("#tip").hide();
	} else {
		if (currentTr.prev().html() == null) {//获取tr的前一个相同等级的元素是否为空
			$.simpleAlert(已经是最顶部了);
			return;
		} else {
			isSave = false;
			var tmpNode = currentTr.parent().children().first();
			currentTr.insertBefore(currentTr.parent().children().first());
			//将本身插入到目标tr的前面
			//editor.selection.select(currentTr.children().get(0));
			currentTr = tmpNode;
			//保存一下表单
			// saveForm(false);
			$("#rowDiv").hide();
			$("#tip").hide();
		}
	}
}

/**
 * 下移至底部
 */
function moveDownToBottom() {
	currentTr.find("input").removeAttr("readOnly");
	if (currentTr.find('.awsui-ux-title-fieldbg').length > 0 || currentTr.find('.mui-mobile-fieldbg').length > 0) {
		if (currentTr.next().html() == null) {//获取tr的前一个相同等级的元素是否为空
			$.simpleAlert(已经是最底部了);
			return false;
		} else {
			if (currentTr.find('.mui-mobile-fieldbg').length > 0) {
				isSave = false;
				var tempTitle = currentTr.parent().children().last();
				currentTr.prev().insertAfter(currentTr.parent().children().last());
				currentTr.insertAfter(currentTr.parent().children().last());
				currentTr = tempTitle;
			} else if (currentTr.find('.awsui-ux-title-fieldbg').length > 0) {
				if (currentTr.next().next().html() == null) {//获取tr的前一个相同等级的元素是否为空
					$.simpleAlert(已经是最底部了);
					return false;
				} else {
					isSave = false;
					var tempTitle = currentTr.parent().children().last();
					currentTr.next().insertAfter(currentTr.parent().children().last());
					currentTr.insertBefore(currentTr.parent().children().last());
					currentTr = tempTitle;
				}
			}
		}
		$("#rowDiv").hide();
		$("#tip").hide();
	} else {
		if (currentTr.next().html() == null) {//获取tr的前一个相同等级的元素是否为空
			$.simpleAlert(已经是最底部了);
			return;
		} else {
			isSave = false;
			var tmpNode = currentTr.parent().children().last();
			currentTr.insertAfter(currentTr.parent().children().last());
			//将本身插入到目标tr的前面
			//editor.selection.select(currentTr.children().get(0));
			currentTr = tmpNode;
			//保存一下表单
			// saveForm(false);
			$("#rowDiv").hide();
			$("#tip").hide();
		}
	}
}

//生成组合tip
function addCombinationTip(obj) {
	if (obj.hasClass("awsui-ux-title") || obj.hasClass("aws-form-ux-title")) {
		obj = obj.next();
	}
	var node = obj.children().children().children().children();
	if (obj.attr("id")) {
		if (obj.attr("id").indexOf("_td") > -1) {
			node = getParentByNode(obj).children();
		}
	}
	node.each(function () {
		createGroupTip($(this));
	});
}

function createGroupTip(th) {
	var id = th.attr("id").replaceAll('_td', '').replaceAll('Label', '');
	obj = th.find("#" + id);
	var tmp = id;
	// if (id.length > 4) {
	// 	tmp = id.substring(0, 4) + "...";
	// }
	var combinationTip = $("<div id='" + id + "_tip' class='tip'><div class='filed'><div class='filed_span' title='" + id + "'>" + tmp + "</div></div><div class='widthNumber' id='" + id + "_widthNumber_div'   style='display: none;'>	<input type='text' title='" + 宽度 + "' style='width:28px;' id='" + id + "_width_number'/></div><div class='setting' id='" + id + "_uiProperties'  title='" + 组件属性 + "' ></div>		<div class='adjust_narrow' id='" + id + "_adjust_narrow' title='" + 调窄 + "'></div>		<div class='adjust_width' id='" + id + "_adjust_width' title='" + 调宽 + "'></div><div class='del' title='" + 删除 + "' id='" + id + "_delCom'></div><div class='ungroup' title='" + 解除此字段组合 + "' id='" + id + "_ungroup'></div></div>");
	//如果当前元素不存在
	if ($("#" + id + "_tip").length == 0) {
		$("body").append(combinationTip);
	}
	$("#" + id + "_uiProperties").off('click').on("click", function () {
		uiProperties(id);
	});
	$("#" + id + "_delCom").off('click').on("click", function () {
		delCom(id);
	});
	$("#" + obj.attr('id') + "_adjust_narrow").off('click').on("click", function () {
		adjustNarrow(id);
	});
	$("#" + obj.attr('id') + "_adjust_width").off('click').on("click", function () {
		adjustWidth(id);
	});
	//解除字段组合
	$("#" + obj.attr('id') + "_ungroup").off('click').on("click", function () {
		unGroupUI(id);
	});
}

//删除组合tip
function removeCombinationTip() {
}

//初始化添加组件下tip
function addGroupTips() {
	var obj = $("#designer_ifr").contents().find("#aws-form-formcontent").find("table[class*='groupTable']").find("td[id$='_td']");
	obj.each(function () {
		createGroupTip($(this));
	});
}

/**
 *打开组件移动或组合对话框界面
 */
var moveDialog;

function openIsMoveDialog(obj, eve, flag, isShowGroup) {
	//if(!moveDialog){
	var width = 320;
	var height = 150;
	var css = {
		width: (width) + "px",
		height: (height) + "px"
	};
	var css2 = {
		height: (height - 50) + "px"
	};
	var agent = navigator.userAgent;
	var tmpWidth = width;
	if (agent.indexOf("Safari") > -1 && agent.indexOf("Chrome") == -1) {
		tmpWidth = width - 27;
	}
	$("#dialog_operation").css(css);
	$("#dialog_operation_area").css(css2);
	var dialog = $("#dialog_operation").dialog({
		title: 操作
	});
	$("#move").off("click").on("click", function () {
		swapUI(obj, eve, flag);
		$('#dialog_operation').dialog('close');
		//设置目标元素样式
		setTargetNodeCss();
	});
	$("#combination").off("click").on("click", function () {
		combinationUI(obj, eve, flag);
		$('#dialog_operation').dialog('close');
		//设置目标元素样式
		setTargetNodeCss();
		$("#tip").hide();
	});
	setTargetNodeCss();
	if (isShowGroup) {
		$("#combination").show();
	} else {
		$("#combination").hide();
	}
	//}
}

/**
 *打开背景块设置
 */
function openBgBlockManager() {
	openSegmentLineManager(设置标题盒子属性, 'bgblock');
}

/*
* 打开分隔线设置
* */
var setDialog;

function openSegmentLineManager(title, type) {
	var h = 361;
	if (type == 'bgblock') {
		h = 423;
	}
	var url = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_FORM_DESIGN_CONTAINER_SETTING_PAGE&type=" + type;
	var okbtn = function () {
		settingOkFun(type);
	};
	setDialog = openDialog("segmentLineDialog", title, 546, h, url, null, okbtn);
}

//含有描述信息的容器setting设置 保存
function settingOkFun(type) {
	isSave = false;
	var frameObj = $("#id-awsui-win-frm-2013-frmsegmentLineDialog").contents();
	var setTitle = frameObj.find("#containerTitle").val();
	var ty = frameObj.find('td.line_checked').attr('ty');
	var desc = $("#id-awsui-win-frm-2013-frmsegmentLineDialog")[0].contentWindow.ue.getContent();
	var borderStyle = 'segment-line-solid';
	if (ty == 'lineNull') {
		borderStyle = 'segment-line-null';
	} else if (ty == 'lineSolidHigh') {
		borderStyle = 'segment-line-solid-high';
	} else if (ty == 'lineDashed') {
		borderStyle = 'segment-line-dashed ';
	}
	if (type == 'segmentLine') {
		currentSegmentLine.find('.segment-title').attr('class', 'segment-title ' + borderStyle);
		currentSegmentLine.find('.segment-title').html(setTitle);
		var descObj = $(currentSegmentLine.find('.segment-content')[0]);
		descObj.html('').append($(desc));
		setDialog.close();
	} else if (type == 'fieldset') {//分组标题
		var descObj;
		currentFieldsetItem.attr('class', 'aws-form-ux-title-table-legend ' + borderStyle);
		if (setTitle.length > 0) {
			currentFieldsetItem.html('').html(setTitle);
		} else {
			currentFieldsetItem.html('&nbsp;');
		}
		descObj = currentFieldsetItem;
		//描述暂定
		if (desc.length > 0) {
			var chl = descObj.next().children();
			if (descObj.next()) {
				if (descObj.next().find('.content_desc').length > 0) {
					descObj.next().find('.content_desc').html($(desc));
				} else {
					var descHtm = "<div class='content_desc'>" + desc + "</div>";
					if (chl.length > 0) {
						$(chl[0]).before($(descHtm));
					} else {
						descObj.next().html('').append($(descHtm)).append('&nbsp;');
					}
				}
			} else {
				descObj.append("<p> <div class='content_desc'>" + desc + "</div>&nbsp;</p>");
			}
		} else {
			if (currentFieldsetItem.next().find('.content_desc').length > 0) {
				$(currentFieldsetItem.next().find('.content_desc')[0]).remove();
			}
		}
		setDialog.close();
	} else {//标题盒子
		if (setTitle != '') {
			if (currentBgBlock.find('.container_title').length > 0) {
				currentBgBlock.find('.container_title')[0].innerText = setTitle;
			} else {
				var pobj = $(currentBgBlock.find('p')[0]);
				var titleHtml = "<div class=\"container_title\">" + setTitle + "</div>";
				if (pobj.children().length > 0) {
					$(pobj.children()[0]).before($(titleHtml));
				} else {
					pobj.html('').append($(titleHtml)).append('&nbsp;');
				}
			}
		} else {
			if (currentBgBlock.find('.container_title').length > 0) {
				$(currentBgBlock.find('.container_title')[0]).remove();
			}
		}
		if (desc != '') {
			if (currentBgBlock.find('.content_desc').length > 0) {
				$(currentBgBlock.find('.content_desc')[0]).html('').html(desc);
			} else {
				var descHtm = "<div class='content_desc'>" + desc + "</div>";
				var pobj = $(currentBgBlock.find('p')[0]);
				if (setTitle != '') {
					if (pobj.children().length <= 1) {
						descHtm = descHtm + '&nbsp;';
					}
					$(currentBgBlock.find('.container_title')[0]).after(descHtm);
				} else {
					if (pobj.children().length > 0) {
						$(pobj.children()[0]).before($(descHtm));
					} else {
						pobj.html('').append($(descHtm)).append('&nbsp;');
					}
				}
			}
		} else {
			if (currentBgBlock.find('.content_desc').length > 0) {
				$(currentBgBlock.find('.content_desc')[0]).remove();
			}
		}
		var bgBlockWidth = frameObj.find("#containerWidth").val();
		var bgBlockHeight = frameObj.find("#containerHeight").val();
		var bgBlockColor = frameObj.find("#containerBgcolor").val();
		saveBgBlock(bgBlockWidth, bgBlockHeight, bgBlockColor);
	}
}

/**
 *打开背景块设置
 */
function openTipContainerManager() {
	var width = 403;
	var height = 200;
	var css = {
		width: (width) + "px",
		height: (height) + "px"
	};
	var css2 = {
		height: (height - 100) + "px"
	};
	var agent = navigator.userAgent;
	var tmpWidth = width;
	if (agent.indexOf("Safari") > -1 && agent.indexOf("Chrome") == -1) {
		tmpWidth = width - 27;
	}
	var width = getTipContainerWidth();
	var height = getTipContainerHeight();
	var color = getTipContainerColor();
	var font = getTipContainerSize();
	$("#update_tipContainer_pro").css(css);
	$("#update_tipContainer_pro_area").css(css2);
	$("#update_tipContainer_pro").dialog({
		title: 设置 + 'Tip' + 属性,
		onClose: function () {
			$("#iColorPicker").hide();
		}
	});
	$("#update_tipContainer_pro_area").show();
	$("#tipContainerWidth").val(width);
	$("#tipContainerHeight").val(height);
	$("#tipContainerColor").val(color);
	$("#tipContainerSize").val(font);
	var obj = $("#tipContainerColor");
	var top = obj.offset().top;
	var left = obj.offset().left;
	var height = obj.height();
	var pos = {
		top: top + height + 8,
		left: left,
		display: "none"
	};
	$("#icp_tipContainerColor").off("click").on("click", function () {
		isSave = false;
		iColorShow('tipContainerColor', 'icp_tipContainerColor');
		$("#iColorPicker").css(pos);
	});
	$("#tipContainerColor").css("backgroundColor", color);
}

//删除tips
function delTips() {
	$.confirm({
		title: 提示,
		content: 确定删除吗,
		onConfirm: function () {
			isSave = false;
			var p = editor.dom.getParent(currentTip.get(0), "td");
			editor.dom.setHTML(p, "&nbsp;");
			editor.dom.remove(currentTip);
		},
		onCancel: function () {
		}
	});
}

function delBgBlock() {
	$.confirm({
		title: 提示,
		content: 确定删除吗,
		onConfirm: function () {
			isSave = false;
			$("#bgBlockTip").hide();
			delContainerCommon(currentBgBlock);
		},
		onCancel: function () {
		}
	});
}

//设置保存背景块
function saveBgBlock(bgBlockWidth, bgBlockHeight, bgBlockColor) {
	editor.undoManager.transact(function () {
		isSave = false;
		var tmpWidth = bgBlockWidth;
		var tmpHeight = bgBlockHeight;
		if (bgBlockWidth.indexOf("%") > -1) {
			tmpWidth = bgBlockWidth.substring(0, bgBlockWidth.indexOf("%"));
		}
		if (bgBlockHeight.indexOf("%") > -1) {
			tmpHeight = bgBlockHeight.substring(0, bgBlockHeight.indexOf("%"));
		}
		if (tmpWidth == "") {
			try {
				parent.parent.$.simpleAlert(请输入背景块宽度, "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(请输入背景块宽度, "info", 2000);
			}
			return false;
		} else if (isNaN(tmpWidth)) {
			try {
				parent.parent.$.simpleAlert(输入的值必须为数字, "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(输入的值必须为数字, "info", 2000);
			}
			return false;
		} else if (tmpWidth < 0) {
			try {
				parent.parent.$.simpleAlert(输入的值必须大于 + "0", "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(输入的值必须大于 + "0", "info", 2000);
			}
			return false;
		}/* else if (tmpHeight == "") {
		 parent.parent.$.simpleAlert(请输入背景块高度, "info", 2000);
		 return false;
		 }*/ else if (isNaN(tmpHeight)) {
			try {
				parent.parent.$.simpleAlert(输入的值必须为数字, "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(输入的值必须为数字, "info", 2000);
			}
			return false;
		} else if (tmpHeight < 0) {
			try {
				parent.parent.$.simpleAlert(输入的值必须大于 + "0", "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(输入的值必须大于 + "0", "info", 2000);
			}
			return false;
		} else {
			if (bgBlockColor == "") {
				bgBlockColor = "#FFFFFF";
			}
			editor.dom.setStyle(currentBgBlock.get(0), "width", addSizeSuffix(bgBlockWidth));
			editor.dom.setStyle(currentBgBlock.get(0), "height", addSizeSuffix(bgBlockHeight));
			editor.dom.setStyle(currentBgBlock.get(0), "backgroundColor", bgBlockColor);
			if (bgBlockColor == "#FFFFFF" || bgBlockColor == "#fff" || bgBlockColor == "rgb(255, 255, 255)") {
				editor.dom.setStyle(currentBgBlock.get(0), "border-color", "#e5e5e5");
				editor.dom.setStyle(currentBgBlock.get(0), "box-shadow", "1px 1px 15px #ddd");
			} else {
				editor.dom.setStyle(currentBgBlock.get(0), "border-color", bgBlockColor);
				editor.dom.setStyle(currentBgBlock.get(0), "box-shadow", "1px 1px 15px " + bgBlockColor);
			}
			// editor.dom.setStyle(currentBgBlock.get(0), "fontSize", addSizeSuffix(bgBlockSize));
			// $('#update_bgblock_pro').dialog('close');
			//保存已有表单
			// saveForm(false);
			setDialog.close();
		}
	});
}

//设置保存Tips
function saveTipContainer() {
	editor.undoManager.transact(function () {
		isSave = false;
		var tipContainerWidth = $("#tipContainerWidth").val();
		var tipContainerHeight = $("#tipContainerHeight").val();
		var tipContainerColor = $("#tipContainerColor").val();
		var tipContainerSize = $("#tipContainerSize").val() + "px";
		var tmpWidth = tipContainerWidth;
		var tmpHeight = tipContainerHeight;
		if (tipContainerWidth.indexOf("%") > -1) {
			tmpWidth = tipContainerWidth.substring(0, tipContainerWidth.indexOf("%"));
		}
		if (tipContainerHeight.indexOf("%") > -1) {
			tmpHeight = tipContainerHeight.substring(0, tipContainerHeight.indexOf("%"));
		}
		if (tmpWidth == "") {
			try {
				parent.parent.$.simpleAlert(请输入 + "Tips" + 宽度, "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(请输入 + "Tips" + 宽度, "info", 2000);
			}
			return false;
		} else if (isNaN(tmpWidth)) {
			try {
				parent.parent.$.simpleAlert(输入的值必须为数字, "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(输入的值必须为数字, "info", 2000);
			}
			return false;
		} else if (tmpWidth < 0) {
			try {
				parent.parent.$.simpleAlert(输入的值必须大于 + "0", "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(输入的值必须大于 + "0", "info", 2000);
			}
			return false;
		}/* else if (tmpHeight == "") {
		 //parent.parent.$.simpleAlert(请输入 + "Tips" + 高度, "info", 2000);
		 //return false;
		 }*/ else if (isNaN(tmpHeight)) {
			try {
				parent.parent.$.simpleAlert(输入的值必须为数字, "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(输入的值必须为数字, "info", 2000);
			}
			return false;
		} else if (tmpHeight < 0) {
			try {
				parent.parent.$.simpleAlert(输入的值必须大于 + "0", "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(输入的值必须大于 + "0", "info", 2000);
			}
			return false;
		} else {
			if (bgBlockColor == "") {
				bgBlockColor = "#FFFFFF";
			}
			editor.dom.setStyle(currentTip.get(0), "width", addSizeSuffix(tipContainerWidth));
			editor.dom.setStyle(currentTip.get(0), "height", addSizeSuffix(tipContainerHeight));
			editor.dom.setStyle(currentTip.get(0), "backgroundColor", tipContainerColor);
			editor.dom.setStyle(currentTip.get(0), "fontSize", addSizeSuffix(tipContainerSize));
			$('#update_tipContainer_pro').dialog('close');
			//保存已有表单
			// saveForm(false);
		}
	});
}

/**
 *获取背景块宽度
 */
function getBgBolockWidth() {
	var width = editor.dom.getStyle(currentBgBlock.get(0), 'width');
	return removePxSuffix(width);
}

/**
 *获取背景块高度
 */
function getBgBolockHeight() {
	var height = editor.dom.getStyle(currentBgBlock.get(0), 'height');
	return removePxSuffix(height);
}

/**
 *获取背景块颜色
 */
function getBgBolockColor() {
	var backGroundColor = editor.dom.getStyle(currentBgBlock.get(0), 'backgroundColor');
	return backGroundColor;
}

/**
 *获取背景块字体大小
 */
function getBgBlockSize() {
	var fontSize = editor.dom.getStyle(currentBgBlock.get(0), 'fontSize');
	return removePxSuffix(fontSize);
}

/**
 *获取分隔线宽度
 */
function getSegmentLineWidth(obj) {
	var width = editor.dom.getStyle(currentSegmentLine.get(0), 'width');
	return removePxSuffix(width);
}

/**
 *获取分隔线高度
 */
function getSegmentLineHeight() {
	var height = editor.dom.getStyle(currentSegmentLine.get(0), 'height');
	return removePxSuffix(height);
}

/**
 *获取分隔线字体大小
 */
function getSegmentLineSize() {
	var fontSize = editor.dom.getStyle(currentSegmentLine.get(0), 'fontSize');
	return removePxSuffix(fontSize);
}

/**
 *获取高度
 */
function getSegmentLineHeight() {
	var height = editor.dom.getStyle(currentSegmentLine.get(0), 'height');
	return removePxSuffix(height);
}

/**
 *获取Tip宽度
 */
function getTipContainerWidth() {
	var width = editor.dom.getStyle(currentTip.get(0), 'width');
	return removePxSuffix(width);
}

/**
 *获取Tip高度
 */
function getTipContainerHeight() {
	var height = editor.dom.getStyle(currentTip.get(0), 'height');
	return removePxSuffix(height);
}

/**
 *获取Tip颜色
 */
function getTipContainerColor() {
	var backGroundColor = editor.dom.getStyle(currentTip.get(0), 'backgroundColor');
	return backGroundColor;
}

/**
 *获取Tip字体大小
 */
function getTipContainerSize() {
	var fontSize = editor.dom.getStyle(currentTip.get(0), 'fontSize');
	return removePxSuffix(fontSize);
}

/**
 *添加多语言支持
 */
function changeLanguage() {
	isSave = false;
	var params = {};
	params.sid = sessionId;
	params.cmd = "CONSOLE_M_FORM_DESIGN_CHANGE_MULTILANGUAGE";
	params.formDefId = $("#formId").val();
	params.multiLanguage = $("#multiLanguage").val();
	formUtil.doAjax(params, function (r) {
	}, "json", "./jd");
}

/**
 *模拟预览
 */
function gridPreview() {
	var formItemDefId = currentNode.attr("id");
	var win = "win_grid";
	var url = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_FORM_DESIGN_GRIDPERVIEW&formItemDefId=" + formItemDefId;
	openGridPreview(url);
	return false;
}

function openGridPreview(url) {
	var w = $(window).width() * 0.7;
	var h = $(window).height() - 200;
	var dlg = FrmDialog.open({
		width: w,
		height: h,
		title: 子表模拟,
		url: url,
		id: "gridPreview"
	});
	$("div.dialog-wrap.dlg-content").height($("div.dialog-wrap.dlg-content").height() - 2);
	try {
		event.stopPropagation();
	} catch (e) {
	}
	$("div[tit='interactionStyle']").height($(window).height() - 10);
}

//异步修改bo字段的查询宽度
function modifyBoFieldWidth(boId, boItemId, colWidth) {
	isSave = false;
	var params = {};
	params.sid = sessionId;
	params.cmd = "CONSOLE_M_FORM_DESIGN_MODIFY_BOFILEDWIDTH";
	params.boId = boId;
	params.boItemId = boItemId;
	params.colWidth = colWidth;
	formUtil.doAjax(params, function (r) {
		var msg = r.msg;
		var result = r.result;
		$.simpleAlert(msg, result, 2000);
	}, "json", "./jd");
}

//设置toolbar按钮是否选中样式
function setToolbarSelect(type, val) {
	if (type != null) {
		if (type == "fontsize") {
			if (val) {
				//$("#bar_font_size").val(val);
				$(".spinner_input").children("input").val(val);
				$("#bar_font_size").attr("old", val);
			} else {
				//$("#bar_font_size").val("12px");
				$(".spinner_input").children("input").val("12px");
				$("#bar_font_size").attr("old", "12px");
			}
			//$("#bar_font_size").removeClass('selected').addClass('selected');
		} else if (type == "fontname") {
			if (val) {
				$("#bar_font_family").button("setText", val);
				$("#bar_font_family").removeClass('selected').addClass('selected');
				//将所有选中清除
				$("div[class*='ico_selected']").remove();
				$("#font_list").children().each(function () {
					//if(!$("div[class*='ico_selected']").length>1){
					if ($(this).text() == val) {
						$("#font_list").dropdown("select", $(this));
					} else {
						//$("#font_list").dropdown("select", $("#font_list").children().first());
					}
					//}
				});
			} else {
				//将所有选中清除
				$("div[class*='ico_selected']").remove();
				$("#bar_font_family").removeClass('selected');
				var li = $("#font_list").children().first();
				$("#bar_font_family").children(".text_content").text(li.text());
				if ($("div[class*='ico_selected']").length == 0) {
					$("#font_list").dropdown("select", $("#font_list").children().first());
				}
			}
		} else {
			if (val) {
				$("#bar_font_" + type).removeClass('selected').addClass('selected');
			} else {
				$("#bar_font_" + type).removeClass('selected');
			}
		}
	}
	return false;
}

//初始化浏览器提示信息
function initBrowserTips() {
	if (getExplorer() == "IE") {
		var rightWidth = $(window).width() - $("#left").width() - 10;
		var left = $("#left").width() + 8;
		//var ifrHeigth=$("#designer_ifr").height();
		var top = $("#toolbar").height() + 5;
		//+ifrHeigth;
		$(".browserTips").css("width", rightWidth);
		$(".browserTips").css("left", left);
		$(".browserTips").css("top", top);
		$(".browserTips").show();
	}
	$(".browserContent").children(".close").off("click").on("click", function () {
		closeBrowserTips();
	});
}

//关闭提示信息
function closeBrowserTips() {
	$(".browserTips").hide();
}

function initMobileBg() {
	var leftWidth = $("#left").width();
	var tabContentWidth = $("#tabContent").width();
	var workspaceWith = 380;
	$("#mobileBg").css("left", (tabContentWidth - workspaceWith) / 2);
	$("#workspace").css("marginTop", 105);
	$("#workspace").css("width", workspaceWith - 70);
	$("#workspace").css("height", 600);
	$("#designer").width(312);
	setTimeout(function () {
		$("#designer_ifr").css("height", 470);
	}, 500);
	$("#mobileBg").show();
}

/**设置元素可拖动*/
function dragComponent() {
	globalMouseDown = true;
	isSelect = false;
}

/**设置元素可拖动*/
function resetDragComponent() {
	globalMouseDown = false;
}

/*
* 删除容器公共方法
* */
function delContainerCommon(containerObj, isAll) {
	//恢复ui字段
	var revertFields = "";
	containerObj.find("input[class^=AWSUI_]").each(function () {
		revertFields += $(this).attr('id') + ",";
	});
	if (revertFields != "") {
		insertNewTr(revertFields.split(","));
	}
	//恢复子表 aws-form-ux-grid
	containerObj.find(".aws-form-ux-grid").each(function () {
		var gridHtml = "<tr><td class='aws-form-ux-gridbg' colspan='" + layoutColumn + "'>" + $(this).parent().html() + "</td></tr>";
		$("#designer_ifr").contents().find("table#table_container:eq(0)").find("tr:last").after($(gridHtml));
	});
	if (isAll == 'false') {
		return false;
	}
	var parNode = containerObj.parent();
	if (parNode.length > 0 && parNode[0].nodeName == 'TD') {
		containerObj.remove();
		var parTr = parNode.parent();
		var isNull = true;
		parTr.children("td").each(function () {
			if ($(this).html() != '' && $(this).html() != '&nbsp;') {
				isNull = false;
			}
		});
		if (isNull) {
			parTr.remove();
		}
	} else {
		containerObj.remove();
	}
	addTipEvent();
}

/*删除链接窗口组件*/
function delUrlFrame(obj) {
	$.confirm({
		title: 提示,
		content: 确定删除吗,
		onConfirm: function () {
			isSave = false;
			$("#urlFrameTip").hide();
			delContainerCommon(currenturlFrame);
		}
	});
}

/**
 * 删除分隔线组件
 */
function delSegmentLine(obj) {
	$.confirm({
		title: 提示,
		content: 确定删除吗,
		onConfirm: function () {
			isSave = false;
			$("#segmentLineTip").hide();
			delContainerCommon(currentSegmentLine);
			// currentSegmentLine.remove();
		},
		onCancel: function () {
		}
	});
}

/**
 * 删除分隔组件
 */
function delSegmentTr(obj) {
	$.confirm({
		title: 提示,
		content: 确定删除吗,
		onConfirm: function () {
			isSave = false;
			$("#segmentLineTip").hide();
			currentSegmentTr.remove();
		},
		onCancel: function () {
		}
	});
}

/**
 * 删除手风琴组件
 */
function delAcc(obj) {
	$.confirm({
		title: 提示,
		content: 确定删除吗,
		onConfirm: function () {
			isSave = false;
			$("#acctip").hide();
			delContainerCommon(currentAccWidth);
			// currentAccWidth.remove();
		},
		onCancel: function () {
		}
	});
}

/**
 * 删除分组组件删除所有
 * */
function delParentFieldset(obj) {
	$.confirm({
		title: 提示,
		content: 确定删除吗,
		onConfirm: function () {
			isSave = false;
			$("#fieldsetParentTip").hide();
			delContainerCommon(currentFieldset);
		},
		onCancel: function () {
		}
	});
}

/**
 * 删除分组组件 删除子项
 * */
function delItemFieldset(obj) {
	isSave = false;
	$("#fieldsetDelTip").hide();
	delContainerCommon(currentFieldsetItem.parent(), "false");
	if (currentFieldsetItem.parent().parent().find("fieldset.aws-form-ux-title-table-fieldset").length == 1) {
		currentFieldsetItem.parent().parent().remove();
	} else {
		currentFieldsetItem.parent().remove();
	}
	$("#fieldsetParentTip").hide();
}

/*
* 添加分组组件*/
function addfieldsetItem(obj) {
	isSave = false;
	var html = "<fieldset class='aws-form-ux-title-table-fieldset'>"
		+ "<legend class='aws-form-ux-title-table-legend'>" + 此处为分组标题 + "</legend>"
		+ "<p>&nbsp;</p>"
		+ "</fieldset>";
	currentFieldsetItem.parent().after($(html));
	onMouseOverFieldsetContainer();
	checkTextChange();
	$("#fieldsetParentTip").hide();
}

/*
* 删除tab组件*/
function delTabContainer(obj) {
	$.confirm({
		title: 提示,
		content: 确定删除吗,
		onConfirm: function () {
			isSave = false;
			$("#tabContainerTip").hide();
			delContainerCommon(currentTabContainer);
			// currentTabContainer.remove();
		},
		onCancel: function () {
		}
	});
}

//删除头像组件
function delHeaderCont() {
	$.confirm({
		title: 提示,
		content: 确定删除吗,
		onConfirm: function () {
			isSave = false;
			$("#headerTip").hide();
			if (currentHeader.next().hasClass('form-grid-mobile-separator')) {
				currentHeader.next().remove();
			}
			delContainerCommon(currentHeader);
		}
	});
}

//删除时间轴组件
function delHistory() {
	$.confirm({
		title: 提示,
		content: 确定删除吗,
		onConfirm: function () {
			isSave = false;
			$("#historyTip").hide();
			delContainerCommon(currentHistory);
		}
	});
}

//删除二维码数据链组件
function delQrCodeDataLink() {
	$.confirm({
		title: 提示,
		content: 确定删除吗,
		onConfirm: function () {
			isSave = false;
			$("#qrCodeDataLinkTip").hide();
			delContainerCommon(currentQrCodeDataLink);
			//删除qrCodeLink相关配置
			deleteQrCodeConfigData();
		}
	});
}

//给所有Input元素添加事件
function initInputEvent() {
	return false;
}

function clearInfoToURLForm() {
	$("#ok").html(没有错误);
	$("#checkHead").removeClass("errHeader").removeClass("warnHeader").addClass("infoHeader");
}

/**
 *拖拽sub
 */
function dragSub(e) {
	isSave = false;
	dragComponent();
	var obj = currentTd;
	addDrag(obj);
	setPlaceHolder(obj, e, false);
	currentTd.trigger("mousedown");
	currentTd.trigger("mousemove");
}

/**
 *拖拽actionsoft
 */
function dragActionSoft(e) {
	isSave = false;
	dragComponent();
	var obj = currentTd;
	addDrag(obj);
	setPlaceHolder(obj, e, false);
	currentTd.trigger("mousedown");
	currentTd.trigger("mousemove");
}

//注册子表事件
function subOperation() {
	$("#dargSubComponent").off("click").on("click", function (e) {
		dragSub(e);
	});
	$("#subProperties").off("click").on("click", function (e) {
		openConfigSubReport();
	});
	$("#subTemplate").off("click").on("click", function (e) {
		configSubTemplate();
	});
	$("#delSubTemplate").off("click").on("click", function (e) {
		delSubGrid();
	});
	$("#gridPreview").off("click").on("click", function (e) {
		gridPreview();
	});
	$("#removeSub").off("click").on("click", function (e) {
		removeGrid();
	});
}

//注册actionsoft事件
function actionsoftOperation() {
	$("#actionSoftTip").off("click").on("click", function (e) {
		dragActionSoft(e);
	});
}

function swapSubAndComp(sourceNode, targetNode) {
	//子表 -子表    子表 -actionsft   actionsft-子表
	if ((sourceNode.hasClass("aws-form-ux-gridbg") && moverNode.hasClass("aws-form-ux-gridbg")) || (sourceNode.hasClass("aws-form-ux-gridbg") && moverNode.hasClass("aws-form-ux-actionsoft")) || (sourceNode.hasClass("aws-form-ux-actionsoft") && moverNode.hasClass("aws-form-ux-gridbg"))) {
		//直接对调
		var tmpSHtml = sourceNode.html();
		var tmpMHtml = moverNode.html();
		sourceNode.html(tmpMHtml);
		moverNode.html(tmpSHtml);
	} else {
		//可能是 子表-字段 或 actionsoft -字段
		// sourceNode.attr("colspan",2);
		var sTr = sourceNode.parent();
		var titleTd = targetNode.get(0);
		var contentTd = targetNode.next().get(0);
		//sTr.append(contentTd);
		//sTr.append(titleTd);
		//targetNode.html("&nbsp;");
		//targetNode.next().html("&nbsp;");
		var tmpTd = $("<td id='tmp'>&nbsp;</td>").get(0);
		editor.dom.insertAfter(tmpTd, contentTd);
		if (parseInt(sourceNode.attr("colspan")) > 1) {
			targetNode.next().attr("colspan", parseInt(sourceNode.attr("colspan")) - 1);
		}
		editor.dom.insertAfter(contentTd, sourceNode.get(0));
		editor.dom.insertAfter(titleTd, sourceNode.get(0));
		//editor.dom.insertAfter(sourceNode.get(0),titleTd);
		editor.dom.remove(sourceNode);
		if (parseInt(targetNode.next().attr("colspan")) > 1) {
			sourceNode.attr("colspan", parseInt(targetNode.next().attr("colspan")) + 1);
		} else {
			sourceNode.attr("colspan", 2);
		}
		editor.dom.insertAfter(sourceNode, tmpTd);
		editor.dom.remove(tmpTd);
	}
}

// 弹出层失去焦点 自动隐藏
function outOfHoverHidden() {
	$("#color_picker,#font_align_list,#colorschemes,#themes,#font_list").hover(function () {
	}, function () {
		$("#color_picker").hide();
		$("#font_align_list").hide();
		$("#colorschemes").hide();
		$("#themes").hide();
		$("#font_list").hide();
		$(".toolbar_button.selected").removeClass('selected');
	});
}

function getBoDataSource() {
	var params = {};
	params.sid = sessionId;
	params.cmd = "CONSOLE_M_FORM_DESIGN_UITREEJSON";
	params.formId = $("#formId").val();
	params.pid = "2";
	params.fromItemId = fromItemId;
	params.boName = boName;
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		data: params,
		dataType: "json",
		alert: false,
		success: function (r) {
			boDataSource = r;
		}
	});
}

//初始化下拉列表数据
function initBoList() {
	var hiddenArr = hiddenFields.split(',');
	if (boDataSource.length > 0) {
		boDataSelectSource = [];
		for (var i in boDataSource) {
			var model = boDataSource[i];
			if (model.systemField) {
				continue;
			}
			var title = model.title;
			var disabled = false;
			for (var m = 0; m < hiddenArr.length; m++) {
				if (hiddenArr[m] == title) {
					disabled = true;
					break;
				}
			}
			var obj = {
				id: title,
				uid: model.id,
				text: model.titleLabel,
				columnType: model.columnType,
				boName: model.boName,
				disabled: disabled,
				iconFontCode: model.iconFontCode
			}
			boDataSelectSource.push(obj);
		}
	}
}

//隐藏字段设置
var hiddlg;

function setHiddenUi() {
	removeHiddenFields = '';
	initBoList();
	var w = 800;
	var h = $(window).height() - 50;
	var formId = $("#formId").val();
	var subFormId = $("#formItemDefId").val();
	var url = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_FORM_DESIGN_HIDDEN_FIELDS_PAGE&clientType=" + clientType + "&formDefId=" + formId + "&formItemDefId=" + subFormId;
	var okbtn = function () {
		setHiddenOk();
	};
	hiddlg = openDialog("dislog_hidden", 隐藏字段, w, h, url, null, okbtn);
	$("div.dialog-wrap.dlg-content").height($("div.dialog-wrap.dlg-content").height() - 2);
	try {
		event.stopPropagation();
	} catch (e) {
	}
}

var removeHiddenFields = '';

//隐藏字段 确定按钮  需要重新校驗表单
function setHiddenOk() {
	isSave = false;
	$("#uiTreeIframe").contents().find('.hidden-icon').removeClass('hidden-icon');
	$("#uiTreeIframe").contents().find('.hidden-title').removeClass('hidden-title');
	insertNewTr();
	hiddenFields = '';
	$("#id-awsui-win-frm-2013-frmdislog_hidden").contents().find(".hiddenitem").each(function () {
		var field = $(this).attr('field');
		var id = uiIds[field];
		hiddenFields += field + ',';
		$("#uiTreeIframe").contents().find('#tree_icon_' + id).addClass('hidden-icon');
		$("#uiTreeIframe").contents().find('#tree_span_' + id).addClass('hidden-title');
		var obj = $("#designer_ifr").contents().find("#" + field);
		removFormUI(obj);
	});
	if (hiddenFields.length > 0) {
		hiddenFields = hiddenFields.substring(0, hiddenFields.length - 1);
		var arr = hiddenFields.split(",");
		var html = "";
		for (var m in arr) {
			html += eval("uiMap." + arr[m]);
		}
		if ($("#designer_ifr").contents().find('#hiddenArea').length > 0) {
			$("#designer_ifr").contents().find('#hiddenArea').html('').html($(html));
		} else {
			var newHtml = "<div id='hiddenArea' style='display: none'>" + html + "</div>";
			$($("#designer_ifr").contents().find('.aws-form-ux-actionsoft')[0]).append($(newHtml));
		}
	} else {
		$("#designer_ifr").contents().find('#hiddenArea').remove();
	}
	//校验表单
	validateForm();
	$.simpleAlert(保存成功 + "," + 关闭后请保存表单, 'ok', 900, {callback: myCallback});
}

function myCallback() {
	if (hiddlg != undefined) {
		hiddlg.close();
	}
}

/*-------------快速布局---------------------*/
var layoutData = [];//存放快速布局选择的数据
//添加子项
function addLayoutTab(obj) {
	updateItemData();//更新上一个item数据
	$("#tabItems .tabitemdiv.active").removeClass('active');
	var indx = parseInt($(".tabitemdiv:last").attr('indx')) + 1;
	var htm = "<div indx=" + indx + " class='tabitemdiv active'><a class=\"tab-item\">" + 标题 + "</a> <span class=\"tab_del\" onclick=\"removeLayoutTab(this);return false;\"></span></div>";
	$(obj).before($(htm));
	$('#containerTitle').val('');
	//更新选项展示
	$("#fastLayout input[master^=indx_]").parent().parent().hide();
	$('#fastLayout .radio_panel input:first').check("option", "checked", true);
	tabItemChange();
}

//更新数据
function updateItemData() {
	var activeObj = $("#tabItems .tabitemdiv.active a");
	var indx = activeObj.parent().attr('indx');
	var chkFields = "";
	var subFields = "";
	var subFieldId = "";
	//选中的字段
	$("#mainBoData input[type=checkbox]:checked").each(function () {
		if ($(this).attr('master') == 'indx_' + indx) {
			chkFields += $(this).val() + ',';
		}
	});
	//选中的子表
	$("#subBoData input[type=checkbox]:checked").each(function () {
		if ($(this).attr('master') == 'indx_' + indx) {
			subFields += $(this).val() + ',';
			subFieldId += $(this).attr('uid') + ',';
		}
	});
	if (chkFields.length > 0) {
		chkFields = chkFields.substring(0, chkFields.length - 1);
	}
	if (subFields.length > 0) {
		subFields = subFields.substring(0, subFields.length - 1);
		subFieldId = subFieldId.substring(0, subFieldId.length - 1);
	}
	var dataJson = [{
		title: $.trim($('#containerTitle').val()),
		chkFields: chkFields,
		subFields: subFields,
		subFieldId: subFieldId
	}];
	activeObj.attr('itemdata', JSON.stringify(dataJson));
	activeObj.parent().attr('colnum', $(".radio_panel input[type=radio]:checked").val());
	activeObj.parent().removeClass('active');
}

//移除子项
function removeLayoutTab(obj) {
	var indx = $(obj).parent().attr('indx');
	//删除该子项对应的chk
	$("#fastLayout input[master=indx_" + indx + "]").attr('master', '');
	var cls = "";
	if ($(obj).parent().hasClass('active')) {
		cls = "active";
	}
	var activeObj = $(obj).parent();
	if ($(obj).parent().next().length > 0) {
		$(obj).parent().next().addClass(cls);
		activeObj = $(obj).next();
	} else if ($(obj).parent().prev().length > 0) {
		$(obj).parent().prev().addClass(cls);
		activeObj = $(obj).prev();
	}
	$(obj).parent().remove();
	tabItemChangeCommon(activeObj);
}

//tabItem change事件
function tabItemChangeCommon(obj) {
	var childa = obj.children("a");
	if (!obj.hasClass('active')) {
		updateItemData();
		var indx = obj.attr('indx');
		var colNum = obj.attr('colnum');
		$("#fastLayout input[master^=indx_]").parent().parent().hide();
		$("#fastLayout input[master=indx_" + indx + "]").parent().parent().show();
		$("#fastLayout .radio_panel input[value=" + colNum + "]").check("option", "checked", true);
		if (childa[0].innerText != 标题) {
			$("#containerTitle").val(childa[0].innerText);
		} else {
			$("#containerTitle").val('');
		}
		$("#tabItems .tabitemdiv.active").removeClass('active');
		obj.addClass('active');
	}
}

function tabItemChange() {
	$('#fastLayout .tabitemdiv').off('click').on('click', function () {
		tabItemChangeCommon($(this));
	});
}

//初始化布局数据
function initLayoutData() {
	var fieldHtm = "<div style='margin-bottom: 10px;font-size: 14px;color: #444'>" + 主表字段 + "</div>";
	var subHtm = "<div style='margin-bottom: 10px;font-size: 14px;color: #444'>" + 子表 + "</div>";
	var hiddenFieldAr = hiddenFields.split(',');
	for (var i in keys) {//主表 未隐藏字段
		var fieldId = keys[i];
		var flag = true;
		for (var m = 0; m < hiddenFieldAr.length; m++) {
			if (fieldId == hiddenFieldAr[m]) {
				flag = false;
				break;
			}
		}
		if (flag) {
			fieldHtm += "<div class='item_chk'><input class=\"awsui-checkbox\" id=\"" + fieldId + "\" value=\"" + fieldId + "\" type=\"checkbox\">";
			fieldHtm += "<label class=\"awsui-checkbox-label\" for=\"" + fieldId + "\">" + uiTitles[fieldId] + "(" + fieldId + ")" + "</label></div>";
		}
	}
	for (var k = 0; k < subcont; k++) {
		var keyName = "Grid" + (k + 1);
		subHtm += "<div class='item_chk'><input class=\"awsui-checkbox\" uid='" + subGridIds[k] + "' id=\"sub" + keyName + "\" value=\"" + keyName + "\" type=\"checkbox\">";
		subHtm += "<label class=\"awsui-checkbox-label\" for=\"sub" + keyName + "\">" + subMap[keyName + "Title"] + "</label></div>";
	}
	$("#mainBoData").html('').html($(fieldHtm));
	if (subcont > 0) {
		$("#subBoData").html('').html($(subHtm));
	} else {
		$("#subBoData").hide();
	}
	$("input[type=checkbox]").check();
	initChkChange();
}

//初始化change事件
function initChkChange() {
	$("#fastLayout input[type=checkbox]").on("ifChanged", function () {
		var activeObj = $("#tabItems .tabitemdiv.active");
		if (activeObj.length > 0) {
			var indx = activeObj.attr('indx');
			if ($(this).prop("checked")) {
				$(this).attr("master", "indx_" + indx);
			} else {
				$(this).attr("master", "");
			}
		} else {
			$(this).attr("master", "");
		}
	});
	$("#fastLayout .radio_panel input[type=radio]").on("ifChecked", function () {
		var activeObj = $("#tabItems .tabitemdiv.active");
		if (activeObj.length > 0) {
			$(this).parent().attr('colnum', $(this).val());
		}
	});
}

function fastLayoutFun(htmlTmpl, type) {
	var w = 800;
	var h = $(window).height() - 50;
	$("#layoutContent").css({
		width: '760px',
		height: (h - 118) + 'px',
	});
	$("#layoutDataPanel").css({
		height: (h - 240) + 'px'
	});
	var opt = {
		title: 快速构建布局内容,
		width: w,
		height: h,
		buttons: [
			{
				text: 确定, cls: "blue", handler: function () {
					isSave = false;
					layoutOkFun(htmlTmpl, type);
					$("#fastLayout").dialog('close');
				}
			},
			{
				text: 取消, handler: function () {
					$("#fastLayout").dialog('close');
				}
			}
		]
	}
	initLayoutData();
	if (type == 'bgBlock') {
		$('#fastLayout #addItem').hide();
	} else {
		$('#fastLayout #addItem').show();
	}
	$("#tabItems .tabitemdiv").remove();
	var itemHtm = '<div indx="0" class="tabitemdiv active"><a class="tab-item">' + 标题 + '</a></div>';
	$("#tabItems #addItem").before($(itemHtm));
	$("#containerTitle").val('');
	$(".radio_panel input:first").check("option", "checked", true);
	$("#fastLayout").dialog(opt);
}

//确定按钮
function layoutOkFun(htmlTmpl, type) {
	updateItemData();//实时保存数据
	$("#designer_ifr").contents().find(".focus-Hightlight").removeClass("focus-Hightlight");
	isSave = false;
	if (clientType == "mobile") {
		layoutColumn = 4;
	}
	var chkFields = "";
	var subFields = "";
	var subFieldId = "";
	//标题
	var containerTitle = $.trim($("#containerTitle").val());
	//选中的字段
	$("#mainBoData input[type=checkbox]:checked").each(function () {
		chkFields += $(this).val() + ',';
	});
	//选中的子表
	$("#subBoData input[type=checkbox]:checked").each(function () {
		subFields += $(this).val() + ',';
		subFieldId += $(this).attr('uid') + ',';
	});
	if (chkFields.length > 0) {
		chkFields = chkFields.substring(0, chkFields.length - 1);
	}
	if (subFields.length > 0) {
		subFields = subFields.substring(0, subFields.length - 1);
		subFieldId = subFieldId.substring(0, subFieldId.length - 1);
	}
	var radioVal = $(".radio_panel input[type=radio]:checked").val();
	//计算需要添加几行
	var newTableRower = 0;
	var chkFiledsSize = 0;
	var subFieldSize = 0;
	if (chkFields.length > 0) {
		chkFiledsSize = chkFields.split(',').length;
		var colum = parseInt(radioVal);
		var mod = chkFiledsSize % colum;
		newTableRower = parseInt(chkFiledsSize / colum);
		if (mod > 0) {
			newTableRower++;
		}
	}
	if (subFields.length > 0) {
		subFieldSize = subFields.split(',').length;
		newTableRower += subFieldSize;
	}
	//判断当前行是否全为空，自动合并单元格
	if (insertCellObj != undefined && insertCellObj.length > 0) {
		var targetObj = insertCellObj;
		var isConatinerFocus = "";
		if (insertCellObj.hasClass('aws-form-ux-actionsoft') || insertCellObj.hasClass('aws-form-ux-gridbg') || insertCellObj.html().indexOf("[#Actionsoft]") > -1 || insertCellObj.parent().html().indexOf("[#Actionsoft]") > -1) {//添加到子表 Actionsoft区域
			isConatinerFocus = "bottom";
		} else if (insertCellObj.children('div').length > 0 && !insertCellObj.children('div').hasClass('bgBlock')) {//添加到容器区域
			isConatinerFocus = "container";
			targetObj = containerFocusObj;
		} else {
			var parentObj = insertCellObj.parent();
			if (parentObj[0].nodeName == 'TR') {
				var tdobj = parentObj.children('td');
				var col = tdobj.length;
				if (clientType != "mobile" && col > layoutColumn) {
					layoutColumn = col;
				}
				if (clientType != "mobile" && tdobj.length == 1 && tdobj.attr("colspan")) {
					var td_colspan = parseInt(tdobj.attr("colspan"));
					if (td_colspan > layoutColumn)
						layoutColumn = td_colspan;
				}
				if (parentObj.hasClass('title-newtr')) {
					layoutColumn = 0;
				}
			}
			var isNullTd = true;
			if (parentObj.length > 0) {
				//添加容器开始
				if (targetObj.hasClass('aws-form-ux-header')) {
					isConatinerFocus = "title";
				} else {
					if (parentObj[0].nodeName == 'TR' || isConatinerFocus) {
						if (!isConatinerFocus) {
							var tdChilds = parentObj.children();
							for (var i = 0; i < tdChilds.length; i++) {
								var td = $(tdChilds[i]);
								if (td.hasClass("awsui-ux-title") || td.hasClass("aws-form-ux-title")) {
									if (td.html() == "" || td.html() == "&nbsp;" || td.html().replaceAll("&nbsp;", "") == "") {
									} else {
										isNullTd = false;
										break;
									}
								} else {
									if (td.html() == "" || td.html() == "&nbsp;" || td.html().replaceAll("&nbsp;", "") == "") {
									} else {
										isNullTd = false;
										break;
									}
								}
							}
						} else {
							isNullTd = false;
						}
					}
				}
			}
			/*-------------插入容器 向容器插入单元格开始---------------*/
			var trHtml = "<td class=\"awsui-ux-title\" style='padding: 0px' colspan='" + layoutColumn + "'></td>";
			if (isConatinerFocus == "title") {
				if (parentObj.next().hasClass('title-newtr')) {
				} else {
					//在标题下添加一行
					var trr = "<tr  class='title-newtr'><td class=\"awsui-ux-title\" style='padding: 0px'></td></tr>";
					parentObj.after($(trr));
				}
				targetObj = parentObj.next().children('td:first');
			} else if (isNullTd) {//合并当前行 并插入容器
				editor.dom.setHTML(parentObj, trHtml);
				targetObj = parentObj.children('td:first');
			} else {//在当前行上部插入一行并添加容器
				var trr = "<tr>" + trHtml + "</tr>";
				parentObj.before($(trr));
				targetObj = parentObj.prev().children('td:first');
			}
		}
		/*-------------插入容器 向容器插入单元格开始---------------*/
		newInsertContainer(htmlTmpl, type, targetObj, isConatinerFocus);
		/*------------向容器插入表格-------------*/
		var insertGridObj;
		var shadowcls = false;
		//获取布局子项，循环添加对应的数据
		$("#fastLayout .tabitemdiv").each(function (index, el) {
			var dataStr = $(this).children('a').attr('itemdata');
			var colNum = $(this).attr('colnum');
			var dataJson = JSON.parse(dataStr)[0];
			var title = dataJson.title;
			var chkFields = dataJson.chkFields;
			var subFields = dataJson.subFields;
			var subFieldId = dataJson.subFieldId;
			//计算需要添加几行
			var newTableRower2 = 0;
			var chkFiledsSize = 0;
			var subFieldSize = 0;
			if (chkFields.length > 0) {
				chkFiledsSize = chkFields.split(',').length;
				var colum = parseInt(colNum);
				var mod = chkFiledsSize % colum;
				newTableRower2 = parseInt(chkFiledsSize / colum);
				if (mod > 0) {
					newTableRower2++;
				}
			}
			if (subFields.length > 0) {
				subFieldSize = subFields.split(',').length;
				newTableRower2 += subFieldSize;
			}
			index = index + 1;
			if (type == 'groupDiv') {//分组标题
				if (index == 1) {
					insertGridObj = targetObj.find('.aws-form-ux-title-table-fieldset:first').find('p:first');
				} else {
					//添加自末班
					targetObj.find('.aws-form-ux-title-table-fieldset:last').after($(eval('groupDiv')));
					insertGridObj = targetObj.find('.aws-form-ux-title-table-fieldset:last').find('p:first');
				}
				if (title != '') {
					insertGridObj.prev().html('').html(title);
				}
			} else if (type == 'tabContainer') {//tab
				if (index < 4) {
					insertGridObj = targetObj.find('.aws-form-ux-tab-content:first').find('.aws-form-ux-tab-item:eq(' + (index - 1) + ') p:first');
				} else {
					var tabHtm = "<div class=\"aws-form-ux-tab-item tab-display\" border=\"0\" tit=\"tab" + index + "\"><p class=\"tabP\">Tab" + index + "</p></div>";
					var taba = "<a border=\"0\" tit=\"tab" + index + "\">&nbsp;Tab" + index + "</a>";
					targetObj.find('.aws-form-ux-tab-content:first').find('.aws-form-ux-tab-item:last').after($(tabHtm));
					targetObj.find('.aws-form-ux-tab:first').find('a:last').after($(taba));
					insertGridObj = targetObj.find('.aws-form-ux-tab-content:first').find('.aws-form-ux-tab-item:last');
				}
				if (title == '') {
					title = 标题;
				}
				targetObj.find('.aws-form-ux-tab-content:first').prev().find('a:eq(' + (index - 1) + ')')[0].innerText = title;
			} else if (type == 'accordion') {//手风琴
				if (index < 4) {
					insertGridObj = targetObj.find('.aws-form-ux-accordion-container:first').find('.aws-form-ux-accordion-content:eq(' + (index - 1) + ') div:first');
				} else {
					var accordhtm = "<a tit='' class=\"aws-form-ux-accordion-title\" for=\"accordion_title_" + index + "\">" + 标题 + index + "</a>" +
						"<div class=\"aws-form-ux-accordion-content\"><div class=\"aws-form-ux-accordion-item\" for=\"accordion_title_" + index + "\">" + 子项 + index + "</div></div>";
					targetObj.find('.aws-form-ux-accordion-container:first').find('.aws-form-ux-accordion-content:last').after($(accordhtm));
					insertGridObj = targetObj.find('.aws-form-ux-accordion-container:first').find('.aws-form-ux-accordion-content:last').find('.aws-form-ux-accordion-item');
				}
				if (title != '') {
					targetObj.find('.aws-form-ux-accordion-container:first').find('.aws-form-ux-accordion-title:eq(' + (index - 1) + ')').html('').html(title);
				}
			} else if (type == 'bgBlock') {//背景盒子
				shadowcls = true;
				insertGridObj = targetObj.find('.bgBlock:last').find('.bgBlockContent p:last');
			}
			//未选择时 创建成空白模板
			if (chkFields.length > 0 || subFields.length > 0) {
				var titleHtml = "";
				if (type == 'bgBlock') {//标题盒子 添加标题 背景加阴影
					titleHtml = "<div class='shadow_panel'>" + getTable(newTableRower2, parseInt(colNum)) + "</div>";
					if (containerTitle != '') {
						titleHtml = "<div class='container_title'>" + containerTitle + "</div><div class='shadow_panel'>" + getTable(newTableRower2, parseInt(colNum)) + "</div>";
					}
				} else {
					titleHtml = getTable(newTableRower2, parseInt(colNum));
				}
				insertGridObj.html('').html(titleHtml);
				/*--------向单元格中插入字段------------*/
				insertUIToContainer(chkFields, subFields, subFieldId, insertGridObj.find('table'), parseInt(colNum));
			}
		});
		//渲染事件
		addTipEvent();
	}
}

function insertUIToContainer(chkFields, subFields, subFieldId, obj, columNum) {
	var tdTitle = obj.find('td.awsui-ux-title');//当前表格的title td
	var tdContent = obj.find('td.aws-form-ux-content');//当前表格的content td
	var chkNum = 0;
	var newTrNum = 0;//添加字段时避免tr不足 所添加的行个数
	if (chkFields != '') {
		var chkArr = chkFields.split(',');
		chkNum = chkArr.length;
		for (var i in chkArr) {
			var name = chkArr[i];
			//删除表单中的
			var formuiObj = $("#designer_ifr").contents().find('#' + name);
			if (formuiObj.parent().hasClass('required')) {
				formuiObj = formuiObj.parent();
			}
			var oldTr = null;
			if (verticalLayout) {
				formuiObj.parent().html('');
			} else {
				if (formuiObj.parent().hasClass('aws-form-ux-content')) {
					if (formuiObj.parent().prev().hasClass('awsui-ux-title')) {
						formuiObj.parent().prev().html('');
					}
					oldTr = formuiObj.parent().parent();
				}
				formuiObj.remove();
			}
			//添加字段
			var label = "<label class=\"aws-form-ux-label\" for=\"" + name + "\">" + uiTitles[name] + "</label>";
			if (verticalLayout) {
				if (i < (tdContent.length + newTrNum)) {
					$(tdContent[i]).html('').html(label + eval("uiMap." + name));
				} else {//字段个数所占td大于总的td  自动 添加tr
					var newTr = "<tr>";
					for (var i = 0; i < columNum; i++) {
						if (i == 0) {
							newTr += "<td class='aws-form-ux-content'>" + label + eval("uiMap." + name) + "</td>";
						} else {
							newTr += "<td class='aws-form-ux-content'></td>";
						}
					}
					newTr += "<tr>";
					obj.find('tbody').append($(newTr));
					newTrNum = newTrNum + columNum;
				}
			} else {
				if (i < (tdContent.length + newTrNum)) {
					$(tdTitle[i]).html('').html(label);
					$(tdContent[i]).html('').html(eval("uiMap." + name));
				} else {//字段个数所占td大于总的td  自动 添加tr
					var newTr = "<tr>";
					for (var i = 0; i < columNum; i++) {
						if (i == 0) {
							newTr += "<td class='awsui-ux-title'>" + label + "</td><td class='aws-form-ux-content'>" + eval("uiMap." + name) + "</td>";
						} else {
							newTr += "<td class='awsui-ux-title'></td><td class='aws-form-ux-content'></td>";
						}
					}
					newTr += "<tr>";
					obj.find('tbody').append($(newTr));
					newTrNum = newTrNum + columNum;
				}
			}
			//判断组件所在tr是否为空 为空删除整行tr
			if (oldTr != null) {
				var isRemoveTr = true;
				oldTr.children("td").each(function () {
					var tdHtm = $.trim($(this).html().replace("&nbsp;", ""));
					if (tdHtm != "") {
						isRemoveTr = false;
					}
				});
				if (isRemoveTr) {
					//容器中的组件被完全移除后需要删除外部的table
					if (oldTr.parent().children("tr").length == 1) {
						var tableObj = oldTr.parent().parent();
						if (tableObj.parent().hasClass("tabP")) {
							tableObj.parent().html("&nbsp;");
						} else if (tableObj.parent().hasClass("aws-form-ux-accordion-item")) {
							tableObj.parent().html("&nbsp;");
						} else if (tableObj.parent().parent().hasClass("aws-form-ux-title-table-fieldset")) {
							tableObj.parent().html("&nbsp;");
						} else if (tableObj.parent().hasClass("shadow_panel")) {
							if (tableObj.parent().parent().find(".container_title").length > 0 || tableObj.parent().parent().find(".content_desc") > 0) {
								if (tableObj.parent().parent().find(".content_desc").length == 0) {
									tableObj.parent().parent().append($("<div class=\"content_desc\"><p>&nbsp;</p></div>"));
								}
								tableObj.parent().remove();
							} else {
								tableObj.parent().parent().html("&nbsp;");
							}
						}
					}
					oldTr.remove();
				}
			}
		}
	}
	if (subFields.length > 0) {
		//计算子表所在的位置 通行
		var filedsTd = verticalLayout ? chkNum : chkNum * 2;//UI字段需要占用的td个数
		var trTd = verticalLayout ? columNum : columNum * 2;//当前表格一行tr 含有的td
		var trIndex = 0;//定位插入的行 index
		if (filedsTd == 0) {//子表插入第一行
			trIndex = 0;
		} else if (filedsTd > 0 && filedsTd <= trTd) {//一行就完事了 子表插入第二行
			trIndex = 1;
		} else {
			var mm = filedsTd % trTd;//判断字段占用了几行
			trIndex = parseInt(filedsTd / trTd);//定位插入的行 index
			if (mm > 0) {
				trIndex++;
			}
		}
		var trNum = obj.find('tr').length;//此时此刻 该表格中tr个数
		var subNewTrNum = 0;//添加的行
		var subArr = subFields.split(',');
		var subIds = subFieldId.split(',');
		for (var m in subArr) {
			var key = subArr[m];
			//删除表单中的对应的子表
			var subForms = $('#designer_ifr').contents().find('.subReport');
			for (var k = 0; k < subForms.length; k++) {
				if (subForms[k].id == subIds[m]) {
					if (clientType == 'mobile') {
						$(subForms[k]).parent().parent().remove();
					} else {
						$(subForms[k]).parent().parent().parent().remove();
					}
					break;
				}
			}
			//添加子表到对应位置
			if (trIndex > (trNum + subNewTrNum - 1)) {//添加行
				var subTr = "<tr><td class=\"aws-form-ux-gridbg\" colspan='" + (verticalLayout ? columNum : columNum * 2) + "'><div class=\"aws-form-ux-grid\" border=\"0\">" + eval("subMap." + key) + "</div></td></tr>";
				obj.find('tbody').append($(subTr));
				subNewTrNum++;
			} else {
				obj.find('tr').eq(trIndex).html("").html("<td class=\"aws-form-ux-gridbg\" colspan='" + (verticalLayout ? columNum : columNum * 2) + "'><div class=\"aws-form-ux-grid\" border=\"0\">" + eval("subMap." + key) + "</div></td>")
			}
			trIndex++;
		}
	}
}

function newInsertContainer(html, type, targetObj, isConatinerFocus) {
	isSave = false;
	if (html) {
		//获取UUId
		var uuid = getUUID();
		html = html.replaceAll("tabcontent_", "tabcontent_" + uuid);
		html = html.replaceAll("accordion_1", "accordion_" + uuid);
		html = html.replaceAll("aws-form-title-table_", "aws-form-title-table_" + uuid);
		html = html.replaceAll("aws-form-table_", "aws-form-table_" + uuid);
		html = html.replaceAll("aws-form-ux-tab_", "aws-form-ux-tab_" + uuid);
		html = html.replaceAll("mce-item-table", "mce-item-table new-add-grid");
		// var cell = getCell();
		if (type == 'groupGrid' || type == 'tabContainer' || type == 'groupDiv') {
			html = "<div class='out-container'>" + html + "</div>"
		}
		var containerObj = $(html);
		if ("tabContainer" == type || "accordion" == type) {
			if ($("#fastLayout .tabitemdiv").length == 1) {
				if ("tabContainer" == type) {
					containerObj.find('a[tit=tab2]').remove();
					containerObj.find('a[tit=tab3]').remove();
					containerObj.find('div[tit=tab3]').remove();
					containerObj.find('div[tit=tab2]').remove();
				} else if ("accordion" == type) {
					var titl = containerObj.find(".aws-form-ux-accordion-title");
					var cont = containerObj.find(".aws-form-ux-accordion-content");
					$(titl[1]).remove();
					$(titl[2]).remove();
					$(cont[1]).remove();
					$(cont[2]).remove();
				}
			} else if ($("#fastLayout .tabitemdiv").length == 2) {
				if ("tabContainer" == type) {
					containerObj.find('a[tit=tab3]').remove();
					containerObj.find('div[tit=tab3]').remove();
				} else if ("accordion" == type) {
					var titl = containerObj.find(".aws-form-ux-accordion-title");
					var cont = containerObj.find(".aws-form-ux-accordion-content");
					$(titl[2]).remove();
					$(cont[2]).remove();
				}
			}
		}
		//设置子表前先将之前的样式换成子表样式
		if (isConatinerFocus == "container") {
			targetObj.append(containerObj).append('<br>');
		} else if (isConatinerFocus == "bottom") {
			if (targetObj.children().length > 0) {
				$(targetObj.children()[0]).before(containerObj);
			} else {
				targetObj.html('').html(containerObj).append('[#Actionsoft]');
			}
		} else if (isConatinerFocus == 'title') {
			if (targetObj.children().length > 0) {
				targetObj.children().eq(0).before(containerObj);
			} else {
				targetObj.html(containerObj);
			}
		} else {
			targetObj.css({
				padding: "0px",
				whiteSpace: "normal"
			});
			if (targetObj[0].nodeName == 'td') {
				targetObj.css("height", "auto");
			}
			targetObj.html('').html(containerObj);
			if (type == 'headIconZone') {
				targetObj.css({
					whiteSpace: "unset"
				});
				targetObj.css('background-color', '#fff');
				if (clientType != 'mobile') {
					targetObj.find('.form-head-icon-zone.designer-show-info').remove();
				}
			}
		}
		if (!isReadOnly) {
			addTipEvent();
			addTabEvent();
			cancalEnter();
		}
	}
	checkTextChange();
	$("#rowDiv").hide();
	if (type == 'urlFrameContainerTy') {//打开配置界面
		currenturlFrame = targetObj.find('.urlFrameContainer');
		openUrlFrameManager();
	}
}

/*重写replaceall方法*/
String.prototype.replaceAll = function (reallyDo, replaceWith, ignoreCase) {
	if (reallyDo == undefined) {
		return;
	}
	if (reallyDo.indexOf("(") > -1) {
		reallyDo = reallyDo.replace(/\(/g, "\\\(");
	}
	if (reallyDo.indexOf(")") > -1) {
		reallyDo = reallyDo.replace(/\)/g, "\\\)");
	}
	try {
		if (!RegExp.prototype.isPrototypeOf(reallyDo)) {
			return this.replace(new RegExp(reallyDo, (ignoreCase ? "gi" : "g")), replaceWith);
		} else {
			return this.replace(reallyDo, replaceWith);
		}
	} catch (e) {
		return this.replace(reallyDo, replaceWith);
	}
};
String.prototype.startWith = function (str) {
	var reg = new RegExp("^" + str);
	return reg.test(this);
};
String.prototype.endWith = function (str) {
	var reg = new RegExp(str + "$");
	return reg.test(this);
};
/*打开链接窗口设置*/
var dwDialog;

function getFrameWidth() {
	var width = "100%";
	if (currenturlFrame) {
		width = editor.dom.getStyle(currenturlFrame.get(0), 'width');
		if (width == "") {
			width = "100%";
		}
	}
	return removePxSuffix(width);
}

function getFrameHeight() {
	var height = "400";
	if (currenturlFrame) {
		height = editor.dom.getStyle(currenturlFrame.get(0), 'height');
		if (height == "") {
			height = "400";
		}
	}
	return removePxSuffix(height);
}

function openUrlFrameManager(obj) {
	var includeSearcher = "";
	var includeToolbar = "";
	var hideTitle = "";
	var hideTab = "";
	try {
		if (obj != undefined) {
			var url = currenturlFrame.attr("framesrc");
			if (url.indexOf('hideToolbar') > -1) {
				includeToolbar = "true";
			}
			if (url.indexOf('hideSearcher') > -1) {
				includeSearcher = "true";
			}
			if (url.indexOf('hideTab') > -1) {
				hideTab = "true";
			}
			if (url.indexOf('hideTitle') > -1) {
				hideTitle = "true";
			}
		}
	} catch (e) {
	}
	var h = 450;
	var url = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_FORM_DESIGN_CONTAINER_SETTING_PAGE&type=dw&includeToolbar=" + includeToolbar + "&includeSearcher=" + includeSearcher + "&hideTab=" + hideTab + "&hideTitle=" + hideTitle;
	var okbtn = function () {
		dwSettinfOk();
	};
	dwDialog = openDialog("urlFrameDialog", "DW" + 视图窗口配置, 500, h, url, null, okbtn);
}

function dwSettinfOk() {
	editor.undoManager.transact(function () {
		var frameObj = $("#id-awsui-win-frm-2013-frmurlFrameDialog").contents();
		var url = frameObj.find("#urlText").val();
		var dwHeight = frameObj.find("#frameHeight").val();
		var dwWidth = frameObj.find("#frameWidth").val();
		isSave = false;
		var tmpWidth = dwWidth;
		var tmpHeight = dwHeight;
		if (dwWidth.indexOf("%") > -1) {
			tmpWidth = dwWidth.substring(0, dwWidth.indexOf("%"));
		}
		if (dwHeight.indexOf("%") > -1) {
			tmpHeight = dwHeight.substring(0, dwHeight.indexOf("%"));
		}
		if (tmpWidth == "") {
			try {
				parent.parent.$.simpleAlert(请输入 + "DW" + 视图窗口宽度, "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(请输入 + "DW" + 视图窗口宽度, "info", 2000);
			}
			return false;
		} else if (isNaN(tmpWidth)) {
			try {
				parent.parent.$.simpleAlert(宽度值必须为数字, "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(宽度值必须为数字, "info", 2000);
			}
			return false;
		} else if (tmpWidth < 0) {
			try {
				parent.parent.$.simpleAlert(宽度值必须大于 + "0", "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(宽度值必须大于 + "0", "info", 2000);
			}
			return false;
		} else if (tmpHeight == "") {
			try {
				parent.parent.$.simpleAlert(请输入 + "DW" + 视图窗口高度, "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(请输入 + "DW" + 视图窗口高度, "info", 2000);
			}
			return false;
		} else if (isNaN(tmpHeight)) {
			try {
				parent.parent.$.simpleAlert(高度值必须为数字, "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(高度值必须为数字, "info", 2000);
			}
			return false;
		} else if (tmpHeight < 0) {
			try {
				parent.parent.$.simpleAlert(高度值必须大于 + "0", "info", 2000);
			} catch (e) {
				parent.$.simpleAlert(高度值必须大于 + "0", "info", 2000);
			}
			return false;
		} else {
			editor.dom.setStyle(currenturlFrame.get(0), "width", addSizeSuffix(dwWidth));
			editor.dom.setStyle(currenturlFrame.get(0), "height", addSizeSuffix(dwHeight));
			editor.dom.setStyle(currenturlFrame.find('iframe').get(0), "height", addSizeSuffix(dwHeight) - 10);
			var appSelVal = frameObj.find("#appSel").val();
			var category = frameObj.find("#category").val();
			var dataView = frameObj.find("#dataView").val();
			var appid = "{\"appid\": \"" + appSelVal + "\",\"category\": \"" + category + "\",\"dataView\": \"" + dataView + "\"}";
			currenturlFrame.attr('appid', appid);
			currenturlFrame.attr("id", dataView);
			currenturlFrame.attr("name", frameObj.find("#select2-dataView-container").html());
			currenturlFrame.attr('framesrc', url);
			currenturlFrame.attr("contentid", frameObj.find("#dataView").attr("dwId"));
			dwDialog.close();
		}
	});
}

function setRequired() {
	if (currentThemeAppId == 'com.actionsoft.apps.form.theme.gdui' || currentThemeAppId == 'com.actionsoft.apps.form.theme.antdui') {
		$('#designer_ifr').contents().find("td.aws-form-ux-content span.required").each(function () {
			var id = $(this).find('input').attr('id');
			var prev = $(this).parent().prev();
			if (prev && prev.length > 0) {
				prev.find('label[for=' + id + ']').attr('flag', 'labelRequired');
			}
		});
	}
}

function openQrCodeDataLinkDlg() {
	var qrCodeLinkSize = 100;
	try {
		qrCodeLinkSize = $(currentQrCodeDataLink.get(0)).height();
	} catch (e) {
	}
	$("#qrCodeLinkSize").val(qrCodeLinkSize);
	getQrCodeLinkInfo();
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: 确定,
			cls: "blue",
			handler: function () {
				saveQrCodeInfo();
			}
		});
	}
	buttons.push({
		text: 取消, handler: function () {
			$("#qrCodeDataLinkDlg").dialog("close");
		}
	});
	$("#qrCodeDataLinkDlg").dialog({
		title: 二维码数据链, model: true, draggable: false, width: 800, height: 410,
		buttons: buttons
	});
	if (!isReadOnlyAppAuth) {
		registerQrCodeLinkEvent();
	}
}

var isRelationDw = false;

function getQrCodeLinkInfo() {
	var params = {};
	params.sid = parent.$("input[name='sid']").val();
	params.cmd = "CONSOLE_M_FORM_DESIGN_GET_QR_CODE_LINK";
	params.formDefId = formDefId;
	disableAll();
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		data: params,
		dataType: "json",
		ok: function (ro) {
			enableAll();
			var accessScope = ro.data.accessScope;
			var opType = ro.data.opType;
			var advancedInfo = ro.data.advancedInfo;
			var advancedList = ro.data.advancedList;
			var isRelationProcess = ro.data.isRelationProcess;
			isRelationDw = ro.data.isRelationDw;
			$(".qr-advanced-panel").empty();
			renderAdvancedList(advancedList);
			//访问范围
			for (var i = 1; i <= 4; i++) {
				if (accessScope.indexOf(i) > -1) {
					$("#qrck" + i).check("option", "checked", true);
				} else {
					$("#qrck" + i).check("option", "checked", false);
				}
			}
			//如果是选中了全部数据
			var acListSize = ro.data.acListSize;
			$(".allDataQrAcSize").html(acListSize);
			if (accessScope.indexOf("4") > -1) {
				$(".alldatatext").show();
			} else {
				$(".alldatatext").hide();
			}
			//操作权限
			if (opType == "1") {
				$("#qrRadioGroup1").check("option", "checked", true);
			} else if (opType == "2") {
				$("#qrRadioGroup2").check("option", "checked", true);
			} else if (opType == "3") {
				$("#qrRadioGroup3").check("option", "checked", true);
			} else {
				$("#qrRadioGroup1").check("option", "checked", true);
			}
			//advancedInfo
			$("#advancedInfo").val(advancedInfo);
			if (isRelationProcess) {
				$("#qrck3").check("enable");
				//$(".qrck3wrap").show();
			} else {
				$("#qrck3").check("disable");
				$("#qrck3").check("option", "checked", false);
				//$(".qrck3wrap").hide();
			}
			if (isRelationDw) {
				$("#qrRadioGroup3").check("enable")
				//$(".qrRadioGroup3wrap").show();
			} else {
				$("#qrRadioGroup3").check("disable")
				//$(".qrRadioGroup3wrap").hide();
			}
			if (isReadOnlyAppAuth) {
				$("#qrRadioGroup3,#qrRadioGroup2,#qrRadioGroup1").check("disable");
			}
		},
		err: function (ro) {
			enableAll();
		}
	});
}

function renderAdvancedList(advancedList) {
	if (advancedList != undefined && advancedList.length > 0) {
		var html = "<table width='100%' class='advlisttable' border='0' cellspacing='0' cellpadding='0'>";
		for (var i = 0; i < advancedList.length; i++) {
			var info = advancedList[i];
			var jsonReadOnlyList = info.jsonReadOnlyList;
			var jsonUpdateList = info.jsonUpdateList;
			var jsonConventionalList = info.jsonConventionalList;
			html += '<tr class="qradv-data-list-row" rowid="' + info.id + '" formdefid="' + info.formDefId + '" rowname="' + info.name + '">';
			html += '<td class="w20 leftalign">' + info.name + '</td>';
			html += '<td class="w70 leftalign">';
			html += '<table class="eachaclisttable" width="100%" style="table-layout: fixed;" border="0" cellspacing="0" cellpadding="0">';
			for (var j = 0; j < jsonUpdateList.length; j++) {
				html += '<tr>';
				html += '<td class="w10 leftalign">(可修改)</td>';
				html += '<td class="w90 leftalign" title="' + jsonUpdateList[j].name + '">' + jsonUpdateList[j].name + '</td>';
				html += '</tr>';
			}
			for (var j = 0; j < jsonReadOnlyList.length; j++) {
				html += '<tr>';
				html += '<td class="w10 leftalign">(只读)</td>';
				html += '<td class="w90 leftalign" title="' + jsonReadOnlyList[j].name + '">' + jsonReadOnlyList[j].name + '</td>';
				html += '</tr>';
			}
			for (var j = 0; j < jsonConventionalList.length; j++) {
				html += '<tr>';
				html += '<td class="w10 leftalign">(常规)</td>';
				html += '<td class="w90 leftalign" title="' + jsonConventionalList[j].name + '">' + jsonConventionalList[j].name + '</td>';
				html += '</tr>';
			}
			html += '</table>';
			html += '</td>';
			html += '<td class="w10">';
			html += '		<a href="#" class="qrAdvancedOp edit-item-op" style="display: none;"><i class="awsui-iconfont" style="color:#6f6f6f;">&#xe64c;</i></a>';
			html += '		<a href="#" class="qrAdvancedOp remove-item-op" style="display: none;"><i class="awsui-iconfont" style="color:red;">&#xe626;</i></a>';
			/*html += '		<a href="#" class="qrAdvancedOp remove-item-op" style="display: none;"><i class="awsui-iconfont" style="color:red;">&#xe626;</i></a>';*/
			html += '</td>';
			html += '</tr>';
		}
		html += '</table>';
		$(".qr-advanced-panel").append(html);
		if (!isReadOnlyAppAuth) {
			registerAdvancedEvent();
		}
	}
	if (advancedList == undefined || $(".qradv-data-list-row").length == 0) {
		$(".qr-advanced-panel").hide();
		$(".qr-advanced-message-panel").show();
	} else {
		$(".qr-advanced-panel").show();
		$(".qr-advanced-message-panel").hide();
	}
}

function chargeHasTitleFlagForQrcodeLink() {
	var titleFlag = $("#designer_ifr").contents().find("#aws-form-title").length > 0;
	if (formType == "mobile") {
		//mobile的标题默认是隐藏的 如果显示在想着放在标题的左侧吧
		titleFlag = $("#designer_ifr").contents().find("#aws-form-title").length > 0 && $("#designer_ifr").contents().find("#aws-form-title").is(":visible");
	}
	return titleFlag;
}

function saveQrCodeInfo(closeDlg) {
	var qrCodeLinkSize = $("#qrCodeLinkSize").val();
	if (!qrCodeLinkSize) {
		$.simpleAlert("二维码尺寸不允许为空", "info", 2000);
		return false;
	}
	if (qrCodeLinkSize != '') {
		if (isNaN(qrCodeLinkSize)) {
			$.simpleAlert(输入的值必须为数字, "info", 2000);
			return false;
		} else if (qrCodeLinkSize < 0) {
			$.simpleAlert(输入的值必须大于 + "0", "info", 2000);
			return false;
		} else if (qrCodeLinkSize < 80) {
			$.simpleAlert(输入的值必须大于 + "80", "info", 2000);
			return false;
		}
		if (currentQrCodeDataLink != undefined) {
			if ($("#designer_ifr").contents().find("#aws-form-title").length > 0) {
				editor.dom.setStyle($("#designer_ifr").contents().find("#aws-form-title"), "line-height", qrCodeLinkSize + "px");
			}
			editor.dom.setStyle(currentQrCodeDataLink.get(0), "height", qrCodeLinkSize + "px");
			editor.dom.setStyle(currentQrCodeDataLink.get(0), "width", qrCodeLinkSize + "px");
			editor.dom.setStyle($(currentQrCodeDataLink.get(0)).find("i"), "font-size", qrCodeLinkSize + "px");
			editor.dom.setStyle($(currentQrCodeDataLink.get(0)).find("i"), "line-height", qrCodeLinkSize + "px");
		}
		isSave = false;
	}
	var accessScope = "";
	if ($("#qrck1").prop("checked")) {
		accessScope += "1,";
	}
	if ($("#qrck2").prop("checked")) {
		accessScope += "2,";
	}
	if ($("#qrck3").prop("checked")) {
		accessScope += "3,";
	}
	if ($("#qrck4").prop("checked")) {
		accessScope += "4,";
	}
	if (accessScope.length > 0) {
		accessScope = accessScope.substring(0, accessScope.length - 1);
	}
	//表单操作权限
	var opType = 1;
	if ($("#qrRadioGroup1").prop("checked")) {
		opType = 1;
	}
	if ($("#qrRadioGroup2").prop("checked")) {
		opType = 2;
	}
	if ($("#qrRadioGroup3").prop("checked")) {
		opType = 3;
	}
	var advancedInfo = $("#advancedInfo").val();
	var params = {};
	params.sid = parent.$("input[name='sid']").val();
	params.cmd = "CONSOLE_M_FORM_DESIGN_SAVE_QR_CODE_LINK";
	params.formDefId = formDefId;
	params.accessScope = accessScope;
	params.opType = opType;
	params.advancedInfo = advancedInfo;
	disableAll();
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		data: params,
		dataType: "json",
		ok: function (ro) {
			enableAll();
			parent.$.simpleAlert(保存成功, ro.result, 2000);
			if (closeDlg == undefined) {
				$("#qrCodeDataLinkDlg").dialog("close");
			} else if (closeDlg != undefined && closeDlg == "no") {
				var advancedList = ro.data.advancedList;
				$(".qr-advanced-panel").empty();
				renderAdvancedList(advancedList);
			}
		},
		err: function (ro) {
			enableAll();
		}
	});
}

function registerQrCodeLinkEvent() {
	//全部数据checkbox事件
	$("#qrck4").on("ifChanged", function () {
		if ($(this).prop("checked")) {
			$(".alldatatext").show();
		} else {
			$(".alldatatext").hide();
		}
	});
	$(".setQrAccessScope").off('click').on('click', function (e) {
		var resourceId = formDefId;
		var resourceType = "platform.qrVisitForm";
		openSetAcDialog(resourceId, resourceType);
	});
	$("#addAdvancedBtn").off('click').on('click', function (e) {
		$("#acRelationformId").val("");
		$("#acRelationform").val("");
		var uuid = getUUID();
		$("#eachAdvId").val(uuid);
		$(".qr-advanced-ac-panel").empty();
		showAdvancedDlgForQR();
	});
}

function showAdvancedDlgForQR() {
	if ($("#acRelationformId").val() != "") {
		//修改
		$("#isCreateForAdvanced").val("1");
		//$(".qrAdvAcBtn").show();
		getQRAdvAcData($("#eachAdvId").val());
	} else {
		$("#isCreateForAdvanced").val("0");
		//$(".qrAdvAcBtn").hide();
	}
	$("#qrCodeAdvancedDlg").dialog({
		title: "高级配置", model: true, draggable: false, width: 800, height: 380,
		buttons: [
			{
				text: 保存,
				cls: "blue",
				handler: function () {
					//校验是否选择
					if ($("#acRelationform").val().trim() == "") {
						$.simpleAlert("请选择表单", "info", 2000);
						return;
					}
					$("#qrCodeAdvancedDlg").dialog("close");
					//把高级数据返回
					returnAdvancedDlgData();
				}
			},
			{
				text: 取消, handler: function () {
					$("#qrCodeAdvancedDlg").dialog("close");
					//判断是新建时取消还是修改时取消 如果是新建时取消，则删除AC数据
					if ($("#isCreateForAdvanced").val() == "0") {
						//新建时取消
						var id = $("#eachAdvId").val();
						deleteQrAdvConfigData(id);
					}
				}
			}
		],
		onClose: function () {
		}
	});
	registerAdvancedEvent();
}

function returnAdvancedDlgData() {
	//将值放入隐藏域
	if ($("#isCreateForAdvanced").val() == "0") {
		var eachFormDefId = $("#acRelationformId").val();
		var acRelationform = $("#acRelationform").val();
		//var uuid = getUUID();
		var uuid = $("#eachAdvId").val();
		var advStr = uuid + "#" + eachFormDefId + ",";
		var oldValue = $("#advancedInfo").val();
		if (oldValue.indexOf(eachFormDefId) == -1) {
			$("#advancedInfo").val(oldValue + advStr);
			saveQrCodeInfo("no");
			//$.simpleAlert("已存在该表单");
		}
	} else if ($("#isCreateForAdvanced").val() == "1") {
		//修改
		var eachFormDefId = $("#acRelationformId").val();
		var acRelationform = $("#acRelationform").val();
		var uuid = $("#eachAdvId").val();
		var advStr = uuid + "#" + eachFormDefId + ",";
		var oldValue = $("#advancedInfo").val();
		var oldFormId = $(".qradv-data-list-row[rowid='" + uuid + "']").attr("formdefid");
		var newValue = oldValue.replace(uuid + "#" + oldFormId + ",", "");
		$("#advancedInfo").val(newValue + advStr);
		saveQrCodeInfo("no");
	}
}

//打开AC授权窗口
function openSetAcDialog(resourceId, resourceType) {
	var dlg = FrmDialog.open({
		title: "设置范围", width: 700, height: 500, url: "./w", id: "setqracid",
		data: {
			sid: sessionId,
			cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId: resourceId,
			resourceType: resourceType
		},
		buttons: [{
			text: "添加",
			cls: "blue",
			handler: function () {
				dlg.win().saveAC();
			}
		}, {
			text: "关闭",
			handler: function () {
				getQRAcData();
				dlg.close();
			}
		}]
	});
}

function getQRAcData() {
	var params = {
		formDefId: formDefId
	};
	var url = './jd?sid=' + sessionId + '&cmd=CONSOLE_M_FORM_DESIGN_GET_QR_VISIT_AC';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			var acListSize = responseObject["data"]['acListSize'];
			$(".allDataQrAcSize").html(acListSize);
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function getQRAdvAcData(id) {
	var params = {
		id: id
	};
	var url = './jd?sid=' + sessionId + '&cmd=CONSOLE_M_FORM_DESIGN_GET_QR_ADVAC_LIST';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			var userModelListReadOnly = responseObject["data"]['userModelListReadOnly'];
			var userModelListUpdate = responseObject["data"]['userModelListUpdate'];
			var userModelListConventional = responseObject["data"]['userModelListConventional'];
			renderQrAdvAcData(userModelListReadOnly, userModelListUpdate, userModelListConventional);
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function renderQrAdvAcData(userModelListReadOnly, userModelListUpdate, userModelListConventional) {
	$(".qr-advanced-ac-panel").empty();
	if (userModelListReadOnly.length != 0 || userModelListUpdate.length != 0 || userModelListConventional.length != 0) {
		$(".qr-advanced-ac-panel").append("<ul class='acdata-list-header'></ul><div class='acdata-list'></div>");
		var headerstr = "<li class='w10'>权限</li><li  class='w20'>类型</li><li class='w70'>名称</li>";
		$(".acdata-list-header").append(headerstr);
		var tablestr = "";
		if (userModelListUpdate.length != 0) {
			for (var i = 0; i < userModelListUpdate.length; i++) {
				var messageinfo = userModelListUpdate[i];
				if (i == (userModelListUpdate.length - 1)) {
					tablestr += '<ul  class="acdata-list-row"  style="border-bottom:none;">';
				} else {
					tablestr += '<ul  class="acdata-list-row">';
				}
				//tablestr += '<li  class="w10">' + messageinfo.acMode + '</li>';
				tablestr += '<li class="w10 middlealign">';
				if (messageinfo.acMode == "0") {
					tablestr += '只读';
				} else if (messageinfo.acMode == "1") {
					tablestr += '可修改';
				} else if (messageinfo.acMode == "2") {
					tablestr += '常规';
				}
				tablestr += '</li>';
				tablestr += '<li  class="w20 centeralign">' + messageinfo["type"] + '</li>';
				tablestr += '<li  class="w70 leftalign">' + messageinfo["name"] + '</li>';
				tablestr += '</ul>';
			}
			$(".qr-advanced-ac-panel").append(tablestr);
		}
		var tablestr = "";
		if (userModelListReadOnly.length != 0) {
			for (var i = 0; i < userModelListReadOnly.length; i++) {
				var messageinfo = userModelListReadOnly[i];
				if (i == (userModelListReadOnly.length - 1)) {
					tablestr += '<ul  class="acdata-list-row"  style="border-bottom:none;">';
				} else {
					tablestr += '<ul  class="acdata-list-row">';
				}
				//tablestr += '<li  class="w10">' + messageinfo.acMode + '</li>';
				tablestr += '<li class="w10 middlealign">';
				if (messageinfo.acMode == "0") {
					tablestr += '只读';
				} else if (messageinfo.acMode == "1") {
					tablestr += '可修改';
				} else if (messageinfo.acMode == "2") {
					tablestr += '常规';
				}
				tablestr += '</li>';
				tablestr += '<li  class="w20 centeralign">' + messageinfo["type"] + '</li>';
				tablestr += '<li  class="w70 leftalign">' + messageinfo["name"] + '</li>';
				tablestr += '</ul>';
			}
			$(".qr-advanced-ac-panel").append(tablestr);
		}
		var tablestr = "";
		if (userModelListConventional.length != 0) {
			for (var i = 0; i < userModelListConventional.length; i++) {
				var messageinfo = userModelListConventional[i];
				if (i == (userModelListConventional.length - 1)) {
					tablestr += '<ul  class="acdata-list-row"  style="border-bottom:none;">';
				} else {
					tablestr += '<ul  class="acdata-list-row">';
				}
				//tablestr += '<li  class="w10">' + messageinfo.acMode + '</li>';
				tablestr += '<li class="w10 middlealign">';
				if (messageinfo.acMode == "0") {
					tablestr += '只读';
				} else if (messageinfo.acMode == "1") {
					tablestr += '可修改';
				} else if (messageinfo.acMode == "2") {
					tablestr += '常规';
				}
				tablestr += '</li>';
				tablestr += '<li  class="w20 centeralign">' + messageinfo["type"] + '</li>';
				tablestr += '<li  class="w70 leftalign">' + messageinfo["name"] + '</li>';
				tablestr += '</ul>';
			}
			$(".qr-advanced-ac-panel").append(tablestr);
		}
		if ($(".acdata-list-row").length == 0) {
			$(".qr-advanced-ac-panel").hide();
			$(".qr-advanced-ac-message-panel").show();
		} else {
			$(".qr-advanced-ac-panel").show();
			$(".qr-advanced-ac-message-panel").hide();
		}
	}
}

function registerAdvancedEvent() {
	$(".qradv-data-list-row").off('mouseenter').on('mouseenter', function (e) {
		$(this).find(".qrAdvancedOp").css("display", "inline-block");
	});
	$(".qradv-data-list-row").off('mouseleave').on('mouseleave', function (e) {
		$(this).find(".qrAdvancedOp").css("display", "none");
	});
	$(".edit-item-op").off('click').on('click', function (e) {
		var formDefId = $(this).parent().parent().attr("formdefid");
		var formDefName = $(this).parent().parent().attr("rowname");
		var eachAdvId = $(this).parent().parent().attr("rowid");
		if (formDefId != undefined) {
			//获取下AC数据吧
			$("#acRelationformId").val(formDefId);
			$("#acRelationform").val(formDefName);
			$("#eachAdvId").val(eachAdvId);
		} else {
			$("#acRelationformId").val("");
			$("#acRelationform").val("");
			$("#eachAdvId").val("");
		}
		showAdvancedDlgForQR();
	});
	$(".remove-item-op").off('click').on('click', function (e) {
		var eachAdvId = $(this).parent().parent().attr("rowid");
		var eachFormDefId = $(this).parent().parent().attr("formdefid");
		var that = $(this);
		var options = {
			title: "提示",
			content: "确定要删除吗？",
			onConfirm: function () {
				that.parents(".qradv-data-list-row").remove();
				var oldValue = $("#advancedInfo").val();
				var myValue = eachAdvId + "#" + eachFormDefId + ",";
				if (oldValue.indexOf(myValue) != -1) {
					var newValue = oldValue.replace(eachAdvId + "#" + eachFormDefId + ",", "");
					$("#advancedInfo").val(newValue);
					saveQrCodeInfo("no"); // 保存二维码数据链信息
					deleteQrAdvConfigData(eachAdvId);
				}
			}
		};
		$.confirm(options);
	});
	$("#acRelationform").off("click").on("click", function () {
		openForms();
	});
	$(".qrAdvAcBtn").off("click").on("click", function () {
		var eachAdvId = $("#eachAdvId").val();
		var resourceType = "platform.qrAdvConfigForm";
		openAdvAcDlg(eachAdvId, resourceType);
	});
}

//打开AC授权窗口
function openAdvAcDlg(resourceId, resourceType) {
	var dlg = FrmDialog.open({
		title: "设置范围", width: 700, height: 500, url: "./w", id: "advacid",
		data: {
			sid: sessionId,
			cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId: resourceId,
			resourceType: resourceType,
			accessModeScope: isRelationDw ? "[2,0,1]" : "[2,0]"
		},
		buttons: [{
			text: "添加",
			cls: "blue",
			handler: function () {
				dlg.win().saveAC();
			}
		}, {
			text: "关闭",
			handler: function () {
				getQRAdvAcData(resourceId);
				dlg.close();
			}
		}]
	});
}

function openForms() {
	var processDefId = "";
	var elementId = "";
	var url = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_PROCESS_USERTASK_ACTIVEAPP_SELECTFORM_OPEN&processDefId=' + processDefId + '&elementId=' + elementId + '&appId=' + appId + '&newTime=' + new Date().toLocaleString());
	openDlg('selectFormIframe', 'selectFormDialog', 430, 270, "表单库", url, []);
}

function openDlg(iframeId, dialogId, width, height, title, url, btn, isShow) {
	if (document.getElementById(dialogId).style.display != 'none') {
		return false;
	}
	jQuery('#' + iframeId).attr('src', url);
	jQuery('#' + dialogId).attr('title', title);
	jQuery('#' + dialogId + "_content").css({
		//height: $(window).height() - 140
		height: 330
	});
	var option = {width: width};
	if (btn) {
		option["buttons"] = btn;
	}
	if (isShow == undefined) {
		isShow = true;
	}
	option["closable"] = isShow;
	option["onClose"] = function () {
		jQuery('#' + iframeId).attr('src', "../commons/wait.htm");
	};
	jQuery("#" + dialogId).dialog(option);
	return false;
}

function selectFrom(processDefId, elementId) {
	var node = document.getElementById("selectFormIframe").contentWindow.tree.getSelectedNode();
	var formId = node.formId;
	var name = node.name;
	if (!node || !node.formId) {
		$.simpleAlert(请选择表单, "info", 2000);
		return false;
	}
	if (formId == formDefId) {
		$.simpleAlert("高级配置中的表单请不要选择当前表单", "info", 2000);
		return false;
	}
	var oldValue = $("#advancedInfo").val();
	//已选列表中没有
	if (formId == $("#acRelationformId").val() || oldValue.indexOf(formId) == -1) {
		$("#acRelationformId").val(formId);
		$("#acRelationform").val(name);
		jQuery("#selectFormDialog").dialog("close");
	} else {
		$.simpleAlert("列表中已存在该表单");
	}
}

function deleteQrCodeConfigData() {
	var params = {
		formDefId: formDefId
	};
	var url = './jd?sid=' + sessionId + '&cmd=CONSOLE_M_FORM_DESIGN_QR_CODE_DELETE';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			$.simpleAlert("删除成功", responseObject['result'], 2000);
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function deleteQrAdvConfigData(id) {
	var params = {
		id: id
	};
	var url = './jd?sid=' + sessionId + '&cmd=CONSOLE_M_FORM_DESIGN_QR_CODE_ADV_DELETE';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			//
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function formUpgradeToVUE() {
	var options = {
		title: 提示,
		content: $("#form_upgrade_info").html(),
		model: true,
		secondaryConfirm: true, //是否支持二次确认
		secondaryConfirmInfo: 是确定, //二次确认时checkbox后的信息
		onConfirm: function () {
			disableAll();
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				data: {
					sid: sessionId,
					cmd: "CONSOLE_M_FORM_DESIGNER_UPGRADE_FORMMODEL",
					formDefId: formDefId
				},
				dataType: "json",
				ok: function (ro) {
					enableAll();
					window.location.replace(window.location.href);
				},
				err: function (ro) {
					enableAll();
				}
			});
		}
	};
	$.confirm(options);
	return false;
}