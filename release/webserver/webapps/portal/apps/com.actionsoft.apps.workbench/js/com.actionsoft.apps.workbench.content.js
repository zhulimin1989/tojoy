//搜索条件-来自
var owner = "";
//搜索条件-标题
var title = "";
//业务域
var iobd = "";
//组织区域
var ior = "";
//系统
var ios = "";
//自定义
var ioc = "";
var extObj = {};
//列表显示页数
var currentpage = 0;
// 搜索：时间区间-开始时间
var searchTimeStart = "";
// 搜索：时间区间-结束时间
var searchTimeEnd = "";
//
var tempEAITaskId = "";
var aws52WebEnable = false;
var workbenchGroupCookie = {
	'todo': {'group': 'noGroup', 'expansion': []},
	'unreadNotice': {'group': 'noGroup', 'expansion': []},
	'notice': {'group': 'noGroup', 'expansion': []},
	'history': {'group': 'noGroup', 'expansion': []},
	'track': {'group': 'noGroup', 'expansion': []}
};
//定时刷新Id
var intervalId = "";
$(document).ready(function () {
	awsui.parse();
	//
	//LoadContent.sidebar();
	LoadContent.layout();
	// 元素鼠标点击事件
	WorkbenchContentEvent.loadContentClick();
	LoadContent.datepicker();
	LoadContent.loadNav();
	LoadContent.loadGroup();
	//LoadContent.cookieWorkbenchNav(0);//注释掉此行代码。解决Bug #56109 如果刷新两次，记录收回的cookie会丢失
	LoadContent.timer.startTimer();
	LoadContent.liveSearch();
	LoadContent.userinput();
	LoadContent.initExtendPropertyCombobox();
	//如果boxType的值非工作台列表的const值时默认显示待办列表
	setTimeout(function () {
		if ($('#navDiv ul li[boxname = "' + $("#boxName").val() + '"]').length < 1) {
			//$('#navDiv ul li:first').trigger('click');
			$('#navDiv ul li[boxname = "todo"]').trigger('click');
		} else {
			$('#navDiv ul li[boxname = "' + $("#boxName").val() + '"]').trigger('click');
		}
	}, 1);
	Datepicker();
	$(".operation").each(function () {
		var total = parseInt($(this).text(), 10);
		if (isNaN(total) || total < 1) {
			$(this).hide();
		}
	});
	var options = {
		editable: false,
		width: $("#title").outerWidth() - 2,
		multiple: false,
		data: archivelist
	};
	$("#archives").combobox(options);
});
