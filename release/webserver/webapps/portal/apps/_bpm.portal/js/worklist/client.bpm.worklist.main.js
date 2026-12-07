var owner = "";
//搜索条件-来自
var title = "";
//业务域
var iobd = "";
//组织区域
var ior = "";
//系统
var ios = "";
//自定义
var ioc = "";
//搜索条件-标题
var pageLimit = 50;
// 数据分页-每页页数
var searchTimeStart = "";
var searchTimeEnd = "";
var currentpage = 0;
var extObj = {};
$(document).ready(function () {

    // layout
    LoadContent.layout();
    // 元素鼠标点击事件
    WorklistContentEvent.loadContentClick();
    awsui.parse();
    //如果boxType的值非工作箱列表的const值时默认显示待办列表
	setTimeout(function () {
		if (!$('#navDiv ul li[boxtype = "' + $("#boxType").val() + '"]')) {
			$('#navDiv ul li:first').trigger('click');
		} else {
			$('#navDiv ul li[boxtype = "' + $("#boxType").val() + '"]').trigger('click');
		}
	}, 1);
    // 时间区间
    LoadContent.datepicker();
    LoadContent.loadNav();
    LoadContent.ownerSearch();
    LoadContent.liveSearch();
    LoadContent.initExtendPropertyCombobox();
    //初始化待办气泡隐藏
    $(".operation").hide();
    //初始化鼠标位置-聚焦在搜索框
    $("#barTitle").focus();
    var options = {
        editable: false,
        width: $("#title").outerWidth(),
        multiple: false,
        data: archivelist
    };
    $("#archives").combobox(options);
});
// 时间区间控件
var LoadContent = {
    layout: function () {
        var options = {
            left: {
                target: "#navDiv",
                closable: false
            },
            right: {
                target: "#contentDiv"
            }
        };
        $(window).layout(options);
        $("#navDiv").css("border-right", "0px solid #eee");
    },
    initExtendPropertyCombobox: function () {
        var commonOpt = {
            width: 270,
            height: 25,
            filter: false
        };
        commonOpt.data = iobdData;
        // commonOpt.selectVal = iobd;
        $("#iobd").combobox(commonOpt);
        commonOpt.data = iorData;
        // commonOpt.selectVal = ior;
        $("#ior").combobox(commonOpt);
        commonOpt.data = iosData;
        // commonOpt.selectVal = ios;
        $("#ios").combobox(commonOpt);
        commonOpt.data = iocData;
        // commonOpt.selectVal = ioc;
        $("#ioc").combobox(commonOpt);
    },
    liveSearch: function () {
        // 实时查询 标题模糊搜索
        $("#buttoneditSuperior").buttonedit({
            onLiveSearch: function (e) {
                WorklistContentEvent.contentEvent.search(1);
            },
            onSuperior: function (e) {
                $('#processSearchTable').show();
                $('#processSearchTable').click(function (e1) {
                    e1.stopPropagation();
                    // 阻止事件冒泡
                });
            }
        });
    },
    datepicker: function () {
        var testcallbackfun = function (start, end) {
            searchTimeEnd = end;
            searchTimeStart = start;
        };
        var emptyBtnCallbackfun = function () {
            searchTimeEnd = "";
            searchTimeStart = "";
        };
        var timeOptions = {
            callbackfun: testcallbackfun,
            showLeft: -150,
            emptyBtn: true,
            emptyBtnCallbackfun: emptyBtnCallbackfun,
            startTime: "",
            endTime: "",
            showTop: 2,
            isShowToday: true
        };
        $("#datepickerRange").datepickerRange(timeOptions);
    },
    loadNav: function () {
        if (!isShowNav) {
            $("#navDiv").remove();
            $(window).trigger("resize");
        }
        var workListNav = getCookie('AWSWORKLISTNAV');
        if (workListNav == 1 || screen.width <= 1024) {
            $("#left-toggle").click();
        }
    },
    cookie: function (value) {
        pathname = location.pathname;
        myDomain = pathname.substring(0, pathname.lastIndexOf('/')) + '/';
        var largeExpDate = new Date();
        largeExpDate.setTime(largeExpDate.getTime() + (365 * 24 * 3600 * 1000));
        setCookie('AWSWORKLISTNAV', value, largeExpDate, myDomain);
    },
    ownerSearch: function () {
        $("#userinput").userinput({
            superbox: $("#owner"),
            target: $("#owner"),
            listHeight: 120,
            multiple: true,
            listHeight: 120,
            source: "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_WORKLIST_TASK_MEMBERLIST"
        });
    }
};
var WorklistContentEvent = {
    loadContentClick: function () {
        // 搜索框回车键
        $('#title').bind('keyup', function (event) {
            if (event.keyCode == "13") {
                WorklistContentEvent.contentEvent.search(0);
            }
        });
        // 按钮-新建
        $('#more').click(function () {
            $("#processMenu").css("display", "block");
        });
        // 搜索下拉按钮
        $('.searchMenu').click(function () {
            $("#processSearchTable").toggle();
        });
        // 模糊搜索 --确定
        $("#searchOk").click(function () {
            WorklistContentEvent.contentEvent.search(0);
        });
        // 模糊搜索 --重置
        $("#searchReset").click(function () {
            $(".close").click();
            $("#title").val("");
            $("#iobd").val("");
            $("#ior").val("");
            $("#ios").val("");
            $("#ioc").val("");
            $("#_awsui_combobox_display_value_iobd").val("");
            $("#_awsui_combobox_display_value_ior").val("");
            $("#_awsui_combobox_display_value_ios").val("");
            $("#_awsui_combobox_display_value_ioc").val("");
            if (archivelist.length > 0 && $("#archives").data("comboboxObj") != null) {
                $("#archives").setComboboxVal("");
            }
            title = "";
            iobd = "";
            ior = "";
            ios = "";
            ioc = "";
            extObj = {};
            $("#navigationIntervalStart").html("");
            $("#navigationIntervalEnd").html("");
            searchTimeStart = "";
            searchTimeEnd = "";
        });
        // 导航栏 -展开/收起
        $("#left-toggle").click(function () {
            var dataFrame = window.frames["dataFrame"];
            if ($("#left-toggle span")[0].className == "icon-big icon-toggle") {
                $(".icon-toggle").addClass("icon-toggle-low").removeClass("icon-toggle");
                $("#nav ul").addClass("ul-simple").removeClass("normal");
                $("#nav ul li").addClass("simple");
                $(".operation").addClass("operation-simple").removeClass("operation");
                $(".navBox").hide();
                $(".icon-nav").hide();
                $(".mainTitle").hide();
                $("#navDiv").css("width", "60px");
                $("#navDiv").css("background", "#555555");
                $("#lTask").css("border-top", "0px solid #d5d5d5");
                $("#left-toggle").css("color", "white");
                $(".icon-document").attr("title", titleDocument);
                $(".icon-task").attr("title", titleTask);
                $(".icon-history").attr("title", titleHistory);
                $(".icon-send").attr("title", titleSend);
                LoadContent.cookie(1);
            } else {
                $(".icon-toggle-low").addClass("icon-toggle").removeClass("icon-toggle-low");
                $("#nav ul").addClass("normal").removeClass("ul-simple");
                $("#nav ul li").removeClass("simple");
                $(".operation-simple").addClass("operation").removeClass("operation-simple");
                $(".navBox").show();
                $("#navDiv").css("width", "200px");
                $("#navDiv").css("background", "");
                $("#lTask").css("border-top", "1px solid #d5d5d5");
                $(".mainTitle").show();
                $(".icon-nav").show();
                $("#left-toggle").css("color", "black");
                $(".icon-document").removeAttr("awsui-qtip");
                $(".icon-task").removeAttr("awsui-qtip");
                $(".icon-history").removeAttr("awsui-qtip");
                $(".icon-send").removeAttr("awsui-qtip");
                LoadContent.cookie(0);
            }
            $(window).trigger("resize");
        });
        // 隐藏搜索框和新建菜单
        $(document).click(function (event) {
            if (event.target.id == "processSearchTable" || event.target.id == "popButton" || $("#processSearchTable").has(event.target).length > 0 || event.target.className.indexOf("datepicker") > -1 || event.target.className.indexOf("state-default") > -1 || $("#new").has(event.target).length > 0 || event.target.id == "processMenu" || $("#userinput_menu").has(event.target).length > 0)
                return;
            // 隐藏div的方法
            $("#processSearchTable").css("display", "none");
            $("#processMenu").css("display", "none");
        });
        // 导航li的click事件
        $("#nav ul li").click(function (event, obj, t) {
            var li = $(this);
            if (obj) {
                li = obj;
            }
            var boxType = encodeURIComponent(li.attr('boxType'));
            // 导航栏选项更新
            li.addClass('active').siblings().removeClass('active');
            //重置搜索框
            $("#searchReset").click();
            $("#buttoneditSuperior").val("");
            title = "";
            //重置搜索框---end
            var start = currentpage * pageLimit + 1;
            var src = './w?sid=' + encodeURIComponent($('#sid').val()) + '&cmd=' + li.attr('cmd') + '&appId=' + $("#appId").val() + '&boxType=' + boxType + '&processGroupId=' + encodeURIComponent($('#processGroupId').val()) + '&start=' + start + '&pageLimit=' + pageLimit;
            var dataFrame = window.frames["dataFrame"];
            if(typeof(dataFrame.document) == 'undefined'){
				dataFrame = dataFrame.contentWindow;
			}
            var dataFrameBoxType = dataFrame.boxType;//获取数据页面的箱子类型
            if ($(dataFrame.document).find("#dataForm").is(":visible") && boxType == dataFrameBoxType) {//如果表单页面可见并且当前点击的和数据页面的箱子一致，则直接调用返回
                WorklistContentEvent.contentEvent.returnTaskListPage();
            } else {
				$.simpleAlert("", "loading");
                $('#dataFrame').attr('src', src);
				var iframe = document.getElementById("dataFrame");
				if (iframe.attachEvent) {
					iframe.attachEvent("onload", function () {
						$.simpleAlert("close");
					});
				} else {
					iframe.onload = function () {
						$.simpleAlert("close");
					};
				}
                $("#group").html("");
                $("#searchOwner").show();
                $("#searchDiv").show();
                $('#toolbar.awsui-toolbar').show();
                $('#taskReturnButton').hide();
                if ($("#isAvailableIOBD").val() == 'false') {
                    $(".iox_search.iobd").remove();
                }
                if ($("#isAvailableIOS").val() == 'false') {
                    $(".iox_search.ios").remove();
                }
                if ($("#isAvailableIOR").val() == 'false') {
                    $(".iox_search.ior").remove();
                }
                if ($("#isAvailableIOC").val() == 'false') {
                    $(".iox_search.ioc").remove();
                }
                if (archivelist.length > 0) {// 是否显示SAD归档属性
                    if (boxType == 1 || boxType == 5) {
                        $("#archives").closest("tr").show();
                    } else {
                        $("#archives").closest("tr").hide();
                    }
                }
                //待办
                if (boxType == 2) {
                    $("#group").append('<span type="button" id="refreshButton"  class="button" onclick="WorklistContentEvent.contentEvent.refreshTask();">' + 刷新 + '</span><span type="button" id="deleteButton"  class="button red" onclick="WorklistContentEvent.contentEvent.deleteTask();">' + 删除 + '</span>');
                    $("#deleteButton").hide();
                    $("#new").show();
                } else if (boxType == 10) {//说明文档
                    $("#searchDiv").hide();
                    $('#toolbar.awsui-toolbar').hide();
                    $("#new").hide();
                } else if (boxType == 1) {//发起
                    $("#searchOwner").hide();
                    $("#group").append('<span type="button" id="refreshButton"  class="button" onclick="WorklistContentEvent.contentEvent.refreshTask();">' + 刷新 + '</span>');
                    $("#new").hide();
                } else {//已办
                    $("#group").append('<span type="button" id="refreshButton"  class="button" onclick="WorklistContentEvent.contentEvent.refreshTask();">' + 刷新 + '</span>');
                    $("#new").hide();
                }
            }
        });
    },
    contentEvent: {
		// 按钮-刷新
		refreshTask: function () {
			var dataFrame = window.frames["dataFrame"];
			// 钉钉上无法读取这个信息，需要contentWindow处理一下
			try {
				dataFrame.$("body");
			} catch (e) {
				dataFrame = dataFrame.contentWindow;
			}
			dataFrame.$("#tableData>tbody").html("");
			dataFrame.$("#noDataTip").remove();
			var pageNo = dataFrame.pageNO - 1;
			currentpage = pageNo >= dataFrame.pageNumGlobal ? 0 : pageNo;
			dataFrame.WorklistDataEvent.searchData(owner, title, searchTimeStart, searchTimeEnd, pageNo * pageLimit + 1, true, iobd, ior, ios, ior, extObj);
			$("#deleteButton").hide();
			dataFrame.$(".check-group").prop("checked", false);
			dataFrame.$(".check-group").check("update");
		},
		// 按钮-删除
		deleteTask: function () {
			window.frames[0].WorklistTaskEvent.deleteTask(window.frames[0].frmMain);
		},
		// // 按钮-隐藏导航栏
		hideNav: function () {
			$("ul").css("width", "100px;");
			$("navBox").css("dispaly", "none");
			$(window).trigger("resize");
		},
		// 按钮-新建
		createProcessInst: function (processGroupId, processDefId, taskOpenType) {
			//模式alert的作用，防止重复点击新建按钮，在dataFrame.WorklistTaskEvent.createProcessInst请求完服务器后关闭该alert
			$.simpleAlert("正在新建", "loading", "no", {model: true});
			$("#" + processDefId).addClass('active').siblings().removeClass('active');
			var dataFrame = window.frames["dataFrame"];
			try {
				dataFrame.WorklistTaskEvent.createProcessInst(processGroupId, processDefId, taskOpenType);
			} catch (e) {
				dataFrame.contentWindow.WorklistTaskEvent.createProcessInst(processGroupId, processDefId, taskOpenType);
			}
		},
        //清空键盘输入
        removeUserinput: function () {
            $("#userinput").val("");
        },
        //搜索
        search: function (searchFlag) {
            // searchFlag:0时指定条件的模糊查询；1时搜索框的标题的模糊查询;
            owner = $("#userinput").userinput("value");
            title = searchFlag == 0 ? $("#title").val() : $("#buttoneditSuperior").val();
            if ($("#isAvailableIOBD").val() == 'true') {
                iobd = $("#iobd").val();
            }
            if ($("#isAvailableIOR").val() == 'true') {
                ior = $("#ior").val();
            }
            if ($("#isAvailableIOS").val() == 'true') {
                ios = $("#ios").val();
            }
            if ($("#isAvailableIOC").val() == 'true') {
                ioc = $("#ioc").val();
            }
            $("#processSearchTable").css("display", "none");
            if ($("#boxType", window.frames[0].document).val() == 10)
                return;
            var dataFrame = window.frames["dataFrame"];
            if(typeof(dataFrame.document) == 'undefined'){
				dataFrame = dataFrame.contentWindow;
			}
            dataFrame.start = 1;
            currentpage = 0;
            extObj = {archives: $("#archives").val()};
            dataFrame.WorklistDataEvent.searchData(owner, title, searchTimeStart, searchTimeEnd, 1, true, iobd, ior, ios, ioc, extObj);
        },
        //返回任务列表页面
        returnTaskListPage: function () {
			try {
				window.frames["dataFrame"].contentWindow.WorklistTaskEvent.returnTaskListPage();
			} catch (e) {
				window.frames["dataFrame"].WorklistTaskEvent.returnTaskListPage();
			}
			setTimeout(function () {
				WorklistContentEvent.contentEvent.refreshTask();
			}, 100);
		}
    }
};
