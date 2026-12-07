/*!
 * =====================================================
 * AWS多表单运行时库文件
 * v1.0 (http://www.actionsoft.com.cn)
 * 发布后文件名：client.bpm.form.page.multiformzone.js
 * =====================================================
 */
var multiFormZoneMenuBar = {
	/**
	 * Tree的DOM元素，最外层的UL容器对象
	 */
	treeDom: null,
	/**
	 * 表单frmMain元素
	 */
	form: null,
	/**
	 * 初始化
	 */
	init: function (pageElement) {
		if ($("#pageType").val() == "2") {
			return;
		}
		if ($("#multiFormZone").length == 0) {
			return;
		}
		if ($("#isMobile").val() == "true") {//判断为手机模版的时候
			var lis = $("#multiFormZone").children().eq(0).children();
			var select = "<div class='mui-icon-div' id='change-for-div'><select id='form-select' onchange='return AWSFormMainUtil.changeForm($(this).val());' class='mobileMultiSel'>";
			var hasGroup = false;
			var otherOpetion = "";
			lis.each(function (i) {
				var li = lis.eq(i);
				var groupObjs = li.find("ul");
				if (groupObjs.length > 0) {
					var text = li.find("div:first").text();
					select += "<optgroup label=\"" + text + "\">";
					groupObjs.find("li>div").each(function () {
						var record = "";
						if ($(this).hasClass("icon-no-record")) {
							record = "record = 'icon-no-record'";
						}
						var isnull = "";
						if ($(this).hasClass("is-not-null")) {
							isnull = "isnull = 'is-not-null'";
						}
						select += "<option  " + record + " " + isnull + " value=\"" + $(this).attr("formId") + "\">" + $(this).text() + "</option>";
					});
					select += "</optgroup>";
					hasGroup = true;
				} else {
					li.find("div").each(function () {
						var record = "";
						if ($(this).hasClass("icon-no-record")) {
							record = "record = 'icon-no-record'";
						}
						var isnull = "";
						if ($(this).hasClass("is-not-null")) {
							isnull = "isnull = 'is-not-null'";
						}
						otherOpetion += "<option " + record + " " + isnull + " value=\"" + $(this).attr("formId") + "\">" + $(this).text() + "</option>";
					});
				}
			});
			if (hasGroup) {
				otherOpetion = "<optgroup label=\"" + 未分类 + "\">" + otherOpetion + "</optgroup>";
			}
			select += otherOpetion;
			select += "</select><span class='mui-icon-span  form-select-icon'><span class='mui-icon mui-icon-select'></span></span></div>";
			if ($("#mobile-header").is(":hidden")) {
				$("#mobile-header").find("a").hide();
				$("#mobile-header").show();
				$("#frmMain").css("margin-top", ($("#mobile-header").height() + "px"));
				$(document.body).attr("style", "");
			}
			$("#mobile-header").append(select);
			var maxWidth = $("#mobile-header").width() - 100;
			$("#change-for-div").css({"max-width": maxWidth + "px", "min-width": "120px"});
			$("#change-for-div .mui-icon-span").css("background", "#f3eeee");
			$("#change-for-div .mui-icon-span").css("padding-top", "1px");
			$(".mobileMultiSel").css("margin-bottom", "0px");
			$(".mobileMultiSel").css("width", $("#change-for-div").width() + 30);//让select的宽度到箭头图片那
			$(".form-select-icon .mui-icon-select").css("margin-left", "-13px");
			$("#change-for-div").css("margin-left", "100px");
			$(".mobileMultiSel").val($("#formDefId").val());
			return;
		}
		$("#aws-form-container").css({
			"margin-top": "30px"
		});
		if($("#FormToolbar").length == 0 || $("#FormToolbar").is(":hidden")){
			$("#multiFormZoneTab").css({
				"top": "-1px",
				"box-sizing": "border-box", //ie8 不必生效
				"width": "calc(100% - 1px)", //ie8 不必生效
			});
		}
		$("#multiFormZoneTab").find("a").removeClass("active");
		$("#multiFormZoneTab").find("a.selected").addClass("active");
		if ($("#multiFormZoneTab").find("span.selected").parent().parent().parent().hasClass("formlist-show")) {//选中的是分组下面的
			var groupid = $("#multiFormZoneTab").find("span.selected").parent().parent().parent().attr("groupid");
			$("#multiFormZoneTab").find("a[groupid='" + groupid + "']").addClass("active");
		}
		$("#multiFormZoneTab a[layer='first']").each(function () {
			var groupid = $(this).attr("groupid");
			$(".formlist-show[groupid = '" + groupid + "']").appendTo($(this));
		});
		$("#multiFormZoneTab").prependTo($("#frmMain"));
		var nodes = $("#multiFormZoneTab a[layer='first']");
		for (var i = 0; i < nodes.length; i++) {
			multiFormZoneMenuBar.initNode(nodes[i]);
		}
		nodes = $("#multiFormZoneTab span[layer='second']");
		for (var i = 0; i < nodes.length; i++) {
			multiFormZoneMenuBar.initNode(nodes[i]);
		}
		showOrHideArrow("multiFormTabsPanel");
		var bodyStyle = "";
		if (window.formRuntimeParam && window.formRuntimeParam.toolbarPosition === "bottom") {
			bodyStyle = "margin-bottom:55px !important;";
		}
		if($("#multiFormZoneTab").is(":visible")){
			//多表单标签页显示时
			if($("#FormToolbar").is(":visible") || $("#FormReturnZone").is(":visible") ){
				//按钮栏或返回按钮显示时
				bodyStyle += "margin-top: 95px !important;";
			}else{
				//按钮栏隐藏时
				bodyStyle += "margin-top: 55px !important;";
			}
		}
		$("body").attr("style", bodyStyle);
	},
	/**
	 * 初始化一个Tree节点
	 * 1.初始化icon样式与展开样式
	 * 2.绑定click事件
	 * @param {} treeNode
	 */
	initNode: function (treeNode) {
		var newHtml = "";
		var iconClass = $(treeNode).hasClass("icon-no-record");
		var groupid = $(treeNode).attr("groupid");
		var title = "";
		if (groupid) {
		} else {
			if (!iconClass) {
				newHtml = '<span style="margin-right:2px;">' +
					'<i class="awsui-iconfont" style="font-size:13px;font-weight:bold;color:green">&#xe639;</i>' +
					'</span>';
			} else {
				var requiredClass = $(treeNode).hasClass("is-not-null");
				if (requiredClass) {
					newHtml = '<span style="margin-right:2px;">' +
						'<i class="awsui-iconfont" style="font-size:13px;font-weight:bold;color:#E8574E">*</i>' +
						'</span>';
				}
			}
		}
		treeNode.innerHTML = newHtml + treeNode.innerHTML;
		if (window.isSnapshotPage == undefined) {
			if ($(treeNode).attr("event") == "click") {
				$(treeNode).off("click").on("click", function () {
					var formId = $(this).attr("formId");
					AWSFormMainUtil.changeForm(formId);
				});
			} else {
				$(treeNode).hover(function () {
					var groupid = $(this).attr("groupid");
					$(".formlist-show[groupid = '" + groupid + "']").show();
					eval("formgrouphover" + groupid + "= true");
					eval("formlisthover" + groupid + "= false");
					$(".formlist-show[groupid = '" + groupid + "']").hover(function () {
						eval("formlisthover" + groupid + "= true");
					}, function () {
						eval("formlisthover" + groupid + "= false");
						if (eval("!formgrouphover" + groupid + "&& !formlisthover" + groupid + "")) {
							$(".formlist-show[groupid = '" + groupid + "']").hide();
						}
					});
				}, function () {
					eval("formgrouphover" + groupid + "= false");
					setTimeout(function () {
						if (eval("!formgrouphover" + groupid + "&& !formlisthover" + groupid + "")) {
							$(".formlist-show[groupid = '" + groupid + "']").hide();
						}
					}, 0);
				});
			}
		}
	}
};
