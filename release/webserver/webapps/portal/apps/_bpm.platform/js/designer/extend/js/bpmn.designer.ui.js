/** 该js中存放与设计器相关的方法*/

var designerLayoutHeight;
var windowHeight;
$(function () {
    //全局属性
    $("#toolbar-globalproperties").bind("click", function () {
        BPMNBiz.showPropertiesDialog(true);
    });
    //保存
    $("#bar_save").bind("click", function () {
        BPMNBiz.saveDesigner();
    });
    // 流程文档
    $("#toolbar-wfdoc").bind("click", function () {
        BPMNBiz.showWfDocDialog();
    });
    //验证
    $("#dock_btn_validate").bind("click", function () {
        BPMNBiz.validateBPMN(false);
    });
    //模拟运行
    $("#toolbar-run").bind("click", function () {
        if (document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement) {
            $.simpleAlert(全屏模式下不支持该操作);
        } else {
            BPMNBiz.runProcess();
        }
    });
    //易鲸云户门中打开隐藏运行按钮
    if(top.window.yijingPortal){
        $("#toolbar-run").hide();
    }
    //上传文件
    var importfileValue = (new Date()).getTime();
    $("#upProcessFile").upfile({
        sid: sessionId,
        appId: "_bpm.platform",
        groupValue: "importedProcess",
        fileValue: importfileValue,
        filesToFilter: [["Document (*.bpmn;)", "*.bpmn;"]],
        repositoryName: "tmp",
        numLimit: 1,
        complete: function (e, data) {
            awsui.ajax.request({
                url: "./jd",
                method: "POST",
				data: {cmd: 'CONSOLE_M_PROCESS_DESIGNER_PARSE_IMPORTEDFILE', sid: sessionId, importedProcessType: $('#importedProcessType').val(), fileValue: importfileValue, fileName: e.responseJSON.files.name, processDefName: process.title, processDefId: process.processDefId, appId: $("#appId").val()},
                ok: function (r) {
                    var definitonStr = r.data;
                    Designer.open(definitonStr);
                    $("#importProcessDialog").dialog("close");
                },
                err: function (r) {
					//alert("server exception!");
                }
            });
        }
    });
    // 流程版本管理
    $("#toolbar_wfversion_info").bind("click", function () {
        if (document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement) {
            $.simpleAlert(全屏模式下不支持该操作);
        } else {
            BPMNBiz.showWfVersionDialog();
        }
    });
    // 字体
    $("#bar_advmenu").button({
        onMousedown: function () {
            $("#aws_advemnu_list").dropdown({
                target: $("#bar_advmenu"),
                onSelect: function (item) {
                    var id = item.attr("id");
                    //查看bpmn文件
                    if (id == "toolbar-viewbpmn") {
                        BPMNBiz.showBPMNTextDialog();
                    }
                    //导出图片
                    if (id == "toolbar-exp") {
                        BPMNBiz.downLoadBigImg();
                    }
                    //导入文件，只允许未保存的流程导入
                    if (id == "toolbar-import") {
                        BPMNBiz.importProcess();
                    }
                    if (id == "toolbar-template") {
                        templateAction();
                    }
                    if (id == "toolbar-activityNo") {
                        BPMNBiz.activityNoDialog();
                    }

                }
            });
        }
    });
    if (window.isPatUsable === true) {
        $('#toolbar-testCaseMgr').prev('.toolbar_devider').show();
        $('#toolbar-testCaseMgr').show();
        $('#toolbar-testCaseMgr').off('click.pat').on('click.pat', function () {
            if (!$('#designerPatIframe').attr('src')) {
                $('#designerPatIframe').attr('src', './w?sid=' + sessionId + '&cmd=com.actionsoft.apps.addons.pat.designer_home_html&processDefId=' + $('#processDefId').val());
            }
            $('#testCaseContainer').toggle();
        });
        //悬浮文字提示
        $('#toolbar-testCaseMgr').off('mouseover.pat').on('mouseover.pat', function () {
            if ($('#testCaseContainer').is(':hidden')) {
                $(this).attr('title', 打开测试用例列表);
            } else {
                $(this).attr('title', 关闭测试用例列表);
            }
        });
        //测试用例列表先注释掉，此功能的实用性存疑
        // if (testCaseJA.length !== 0) {
        //     $('#toolbar-testCaseList').show();
        // }
        //初始化测试用例列表
        // $("#toolbar-testCaseList").button({
        //     onMousedown: function () {
        //         if ($('#testCaseList').length === 0) {
        //             var testCaseListHTML = '';
        //             testCaseListHTML += '<ul id="testCaseList" class="menu list options_menu" style="display: none;">';
        //             for (var i = 0; i < testCaseJA.length; i++) {
        //                 testCaseListHTML += '<li style="padding-left: 10px;padding-right: 10px;width: auto;" id="' + testCaseJA[i].ID + '">运行：' + testCaseJA[i].TESTCASENAME + '</li>';
        //             }
        //             testCaseListHTML += '</ul>';
        //             $(document.body).append(testCaseListHTML);
        //         }
        //         $("#testCaseList").dropdown({
        //             target: $("#toolbar-testCaseList"),
        //             onSelect: function (item) {
        //                 alert(1);
        //             }
        //         });
        //     }
        // });
        BpmnUI.initTestCaseDiv();
    }
    //设置鹰眼初始化位置
    BpmnUI.initNavigationEye();
    //设置获取编辑权是否可见
    BpmnUI.isShowCheckoutTip();
    //启动注册定时器 5秒钟轮询一次
    var isExtendEmpty = true;
    for (var prop in extend) {
        isExtendEmpty = false;
        break;
    }
    if (isExtendEmpty) {//非扩展的情况下，再处理文件
        BPMNBiz.intervalRefresh();
    }
    //初始化线的orderindex
    OutLinkerOrderIndexOpt.init();
    if (window.screen.height <= 768) {
        $.each($("#shape_panel").find(".panel_title"), function (i, n) {
            if ($(n).text() == "Lane") {
                $(n).parent().toggleClass("panel_collapsed");
            }
        });
	}
	$(window).resize(function () {
		var h = $(window).height();
		var navH = $("#navigation_view").outerHeight();
		if ((typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) || (typeof PALProcessLockState != 'undefined' && PALProcessLockState)) {
		} else {
			$("#navigation_view").css("top", (h - navH - 40) + "px");
		}
		//调整designer_layout高度
		$("#designer_layout").height(h - $("#designer_header").outerHeight());
		designerLayoutHeight = $("#designer_layout").height();
	});
	document.addEventListener("fullscreenchange", function (e) {
		if (document.fullscreenElement) {
			//console.log('进入全屏')
		} else {
			var time = 0;
			if ($.browser.isFirefox) {
				time = 300;
			}
			setTimeout(function () {
				$("#navigation_view").css("top", ($(window).height() - $("#navigation_view").outerHeight() - 40 - 46) + "px");
			}, time);
		}
	})
	designerLayoutHeight = $("#designer_layout").height();
	try {
		windowHeight = $(parent.parent.parent.window).height();
	} catch (e) {
	}
	$("#dock_zoom").spinner("setValue", Math.round(Designer.config.scale * 100) + "%");
	if (extend && extend.extendType) {
		if (extend.extendType == "track") {
			BpmnUI.initTrackStyleDefaultUI();
		}
	}
});
var BpmnUI = {
    setNavigationVisible: function (isShow) {
        if (isShow) {
            $("#shape_panel").removeClass("readonly");
            $("#designer_viewport").removeClass("readonly");
        } else {
            $("#shape_panel").addClass("readonly");
            $("#designer_viewport").addClass("readonly");
        }
        $(window).unbind("resize.designer");
    },
    initNavigationEye: function () {
        var layoutW = $("#designer_layout").width();
        var desiger = $("#designer").width();
        var designerHeight = $("#designer").height();
        var viewHeight = $("#navigation_view").height();
        //总宽度减去可视区域的宽度，得到滚动条宽度
        var navleft = 0;//layoutW-desiger;
        var navtop = designerHeight - viewHeight;
        var dockLeft = navleft - 163;
        var dockTop = navtop - 2;
        $("#navigation_view").css("left", dockLeft);
        $("#navigation_view").css("top", dockTop);
        $("#navigation_view").css("width", 161);
        $("#navigation_view").css("height", 250);
        $("#navigation_view").css("border-right", 0);
        Dock.showView("navigator");
    },
    initTrackStyleDefaultUI: function () {
        $("#designer_layout").css({
            "background-image": "none"
        });
        $("#designer_canvas").css({
            "background-color": "#ffffff",
            "box-shadow": "none"
        });
        Designer.setPageStyle({
            showGrid: false,
            padding: 0
        });
    },
    getIsDesignerSave: function () {
        return isSave;
    },
    isShowCheckoutTip: function () {
        if (extend.extendType) {
            return;//流程跟踪时候不显示检出信息
        }
        if (checkoutuser != "") {
            if (user != checkoutuser) {
                $("#checkoutTip").show();
            } else {
                $("#checkoutTip").hide();
            }
        }
    },
    changeTitle: function (title) {
        var params = {
            sid: sessionId,
            cmd: "BPMN_DESIGNER_Change_Title",
            processDefId: process.processDefId,
            title: title
        };
        Util.ajax({
            url: "./w",
            data: params,
            success: function (data) {
                //alert(data);
            }
        });
    },
    maxTestHeight: $(window).height() - 56,
    initTestCaseDiv: function () {
        BpmnUI.initTestCaseDivPosition();
        $('#testCaseContainer').resizable({
            minHeight: 380,
            maxHeight: BpmnUI.maxTestHeight,
            handles: {
                'n': '.testCaseDrag'
            },
            start: function (event, ui) {
                $('<div class="ui-resizable-iframeFix"></div>').css({//拖动时，避免鼠标快速定位到iframe而失去响应，加上覆盖body的层，使鼠标事件在本窗口内响应
                    background: '#ffffff',
                    left: 0, top: 0, right: 0, bottom: 0,
                    position: "fixed", opacity: "0.001", zIndex: 1000
                }).appendTo("body");
            },
            stop: function (event, ui) {
                $('.ui-resizable-iframeFix').remove();
                setCookie('pat-testCaseContainer-height-' + processDefId, $('#testCaseContainer').height());
            }
        });
        $(window).off('resize.pat').on('resize.pat', function () {
            //改变宽度
            var width = ($('#designer_layout').width() - BpmnUI.getScrollBarWidth());
            $('#testCaseContainer').css({'bottom': BpmnUI.getScrollBarWidth(), 'right': BpmnUI.getScrollBarWidth(), 'width': width, top: 'auto', left: 'auto'});
        });
    },
    initTestCaseDivPosition: function () {
        var height;
        var cookieHeight = getCookie('pat-testCaseContainer-height-' + processDefId);
        if (cookieHeight) {
            height = cookieHeight;
        } else {//默认一半高度
            height = ($('#designer_layout').height() - BpmnUI.getScrollBarWidth()) / 2;
        }
        if (height < 380) {//最小380像素，否则菜单显示不全
            height = 380;
        }
        var width = ($('#designer_layout').width() - BpmnUI.getScrollBarWidth());
        $('#testCaseContainer').css({'bottom': BpmnUI.getScrollBarWidth(), 'right': BpmnUI.getScrollBarWidth(), 'width': width, 'height': height});
    },
    getScrollBarWidth: function () {//获取滚动条的宽度
        var inner = document.createElement('p');
        inner.style.width = "100%";
        inner.style.height = "200px";
        var outer = document.createElement('div');
        outer.style.position = "absolute";
        outer.style.top = "0px";
        outer.style.left = "0px";
        outer.style.visibility = "hidden";
        outer.style.width = "200px";
        outer.style.height = "150px";
        outer.style.overflow = "hidden";
        outer.appendChild(inner);
        document.body.appendChild(outer);
        var w1 = inner.offsetWidth;
        outer.style.overflow = 'scroll';
        var w2 = inner.offsetWidth;
        if (w1 == w2) w2 = outer.clientWidth;
        document.body.removeChild(outer);
        return (w1 - w2);
    }
};
