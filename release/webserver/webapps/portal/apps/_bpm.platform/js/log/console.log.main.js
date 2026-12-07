
var awsTabs_; // tabs对象
$(function() {
	initLayout();
	initTabs();
	initEvts();
});

function initEvts(){
	$("#left li div").click(function(){
		var id = $(this).attr("id");
		var index = "rtQTab_" + id;
		var url = "./w?cmd=CONSOLE_LOG_RT&sid=" + sid + "&type=" + id;
		var setting = {
			item : {
				title : $(this).text(),
				index : index
			},
			contextMenu : true,
			contextMenuTarget : "contextMenu1",
			close : true
		};
		createViewTab(setting, awsTabs_, index, url, "tabf_" + index);
	});
}

function initLayout() {
	var options;
	if (isHighSecurity && isVisible) {
		$("#left").hide();
		options = {
			right: {
				target: "#right"
			}
		};
	} else {
		options = {
			left: {
				target: "#left",
				title: ""
			},
			separater: {
				target: "#separater"
			},
			right: {
				target: "#right"
			}
		};
	}
	
	$(window).layout(options);
	$("#left").css({"height":"811px","overflow-y":"auto"});
}

function initTabs() {
	var options = {
		contentPanel : $("#content"),
		onClick : function(tab) {
			return true;
		},
		height : 35,
		nogradient : false
	};
	awsTabs_ = awsui.tabs.init($("#content_tab"), options);
	var cmd = isVisible ? "CONSOLE_LOG_AUDIT" : "CONSOLE_LOG_RT";
	var index = isVisible ? "auditQTab" : "rtQTab_web";
	var url = "./w?cmd=" + cmd + "&sid=" + sid;
	var setting = {
		item : {
			title: isVisible ? "审计日志" : "web",
			index : index
		},
		contextMenu : true,
		contextMenuTarget : "contextMenu1",
		close : false
	};
	createViewTab(setting, awsTabs_, index, url, "tabf_" + index);
}

function createViewTab(setting, tabUI, index, url, frameName) {
	var contentContainer = tabUI.tabContentPanel;
	if (contentContainer.find(".awsui-layout-iframe[index=" + $.escapeSelector(index) + "]").length) {
		tabUI.focusTab(index);
		return;
	}
	var html = $(
			"<iframe allowfullscreen='true' webkitallowfullscreen='true' name='"
					+ frameName
					+ "' index="
					+ index
					+ " class='awsui-layout-iframe' frameborder='0' height='100%' width='100%' src='"
					+ url + "'></iframe>").appendTo(contentContainer);
	tabUI.addTab(setting);
}