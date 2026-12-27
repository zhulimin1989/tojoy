/**
 * 测试报告module
 */
var testReportMod = (function () {
    var isReportTabInit = false;//测试报告的tab是否初始化
    var reportCBFlag = false;//防止单个checkbox重复触发
    var reportCBFlagSingle = false;//防止总checkbox重复触发
    var reportTestCaseSelect;
    var reportBatchPlanSelect;
    var searchReportInputVal = '';
    /**
     * 初始化测试报告tab
     */
    var initReportTab = function (data) {
        //测试用例select2
        reportTestCaseSelect = $("#reportTestCaseSelect").select2({
            placeholder: "请选择测试用例……",
            width: 240,
            ajax: {
                url: "./jd",
                dataType: 'json',
                delay: 250,
                data: function (params) {
                    return {
                        sid: $('#sid').val(),
                        cmd: 'com.actionsoft.apps.addons.pat.select2_test_case_list',
                        curPage: params.page || 1,
                        rowsPerPage: 20,
                        searchKey: params.term,
                        processDefId: patCommonMod.processDefId
                    };
                },
                processResults: function (data, params) {
                    params.page = data.data.curPage || 1;
                    return {
                        results: data.data.data,
                        pagination: {
                            more: (params.page * 20) < data.data.totalRecords
                        }
                    };
                },
                cache: true
            },
            escapeMarkup: function (markup) {
                return markup;
            },
            minimumInputLength: 0,
            templateResult: function (repo) {
                if (!repo.testCaseName) {
                    return;
                }
                var html = '';
                html += '<div>' + repo.testCaseName + '</div>';
                html += '<div class="select2-batchPlan-wrapper">';
                html += '   <div class="select2-batchPlan-inner1">测试通过/未通过：</div>';
                html += '   <div class="select2-batchPlan-inner2">' + repo.successTimes + '&nbsp;/&nbsp;' + repo.failureTimes + '</div>';
                html += '</div>';
                return html;
            },
            templateSelection: function (repo) {
                return repo.testCaseName || repo.text;
            },
            allowClear: true
        });
        reportTestCaseSelect.off('change.pat').on('change.pat', function () {
            searchReport();
        });
        //批计划select2
        reportBatchPlanSelect = $("#reportBatchPlanSelect").select2({
            placeholder: "请选择批计划……",
            width: 300,
            ajax: {
                url: "./jd",
                dataType: 'json',
                delay: 250,
                data: function (params) {
                    return {
                        sid: $('#sid').val(),
                        cmd: 'com.actionsoft.apps.addons.pat.select2_batch_plan_list',
                        curPage: params.page || 1,
                        rowsPerPage: 20,
                        searchText: params.term,
                        processDefId: patCommonMod.processDefId,
                        testCaseId: reportTestCaseSelect.val()
                    };
                },
                processResults: function (data, params) {
                    params.page = data.data.curPage || 1;
                    return {
                        results: data.data.data,
                        pagination: {
                            more: (params.page * 20) < data.data.totalRecords
                        }
                    };
                },
                cache: true
            },
            escapeMarkup: function (markup) {
                return markup;
            },
            minimumInputLength: 0,
            templateResult: function (repo) {
                if (!repo.batchPlanName) {
                    return;
                }
                var statusText = '';
                if (repo.status === 0) {
                    statusText = '测试未通过';
                } else if (repo.status === 1) {
                    statusText = '测试通过';
                } else if (repo.status === 2) {
                    statusText = '未测试';
                } else {
                    statusText = '状态错误';
                }
                return '<div>' + repo.batchPlanName + '</div><div class="select2-testCase">' + statusText + '</div>';
            },
            templateSelection: function (repo) {
                return repo.batchPlanName || repo.text;
            },
            allowClear: true
        });
        reportBatchPlanSelect.off('change.pat').on('change.pat', function () {
            searchReport();
        });
        //对齐
        $('#reportStatusSelect').parent('span.awsui-select-span').css('vertical-align', 'middle')
            .end().prev('span.awsui-select-text').css({'height': '20px', 'line-height': '20px'});
        $('#searchReportInput').css({'height': '18px'});
        // 模糊查询input
        $('#searchReportInput').buttonedit({
            onClick: function () {
                searchReportInputVal = $('#searchReportInput').val();
                searchReport();
            }
        });
        $('#searchReportInput').next('span.awsui-buttonedit-search').css({'border-left': 0, 'background-color': '#ffffff', 'top': '2px'});//buttonEdit的样式
        $('#searchReportInput').off('keypress').on('keypress', function (e) {
            if (e.which === 13) {
                searchReportInputVal = $('#searchReportInput').val();
                searchReport();
            }
        });
        //刷新按钮
        $('div.content[index=report] > .head > .refreshImg').off('click').on('click', searchReport);
        //测试报告排序
        initReportOrder();
        if (data && data.testCaseId) {//如果来自测试用例
            $("#reportTestCaseSelect").append($('<option selected>' + data.testCaseName + '</option>').val(data.testCaseId)).trigger('change');
        } else if (data && data.batchPlanId) {//如果来自批计划
            $("#reportBatchPlanSelect").append($('<option selected>' + data.batchPlanName + '</option>').val(data.batchPlanId)).trigger('change');
        } else {
            //初始化列表数据
            searchReport();
        }
        //批计划总的checkbox事件和样式
        initReportAllCB();
        //删除测试报告
        $('#deleteReportBtn').off('click').on('click', function () {
            deleteReport();
        });
        //标记为已经初始化
        testReportMod.isReportTabInit = true;
    };

    /**
     * 测试报告总的checkbox事件和样式
     */
    function initReportAllCB() {
        $('#reportAllCB').parent('div').css({'margin-left': '25px', 'top': '5px', 'height': '26px'})
            .end().off('ifToggled').on('ifToggled', function () {
            if (!reportCBFlagSingle) {
                reportCBFlag = true;
                if ($(this).prop('checked')) {
                    $('#reportListDiv input[name=reportCB]').check("option", "checked", true);
                } else {
                    $('#reportListDiv input[name=reportCB]').check("option", "checked", false);
                }
                reportCBFlag = false;
            }
        });
    }

    /**
     * 测试报告排序
     */
    function initReportOrder() {
        var isShowFlag = true;//延迟若干毫秒再显示，防止鼠标经过误显示
        // 绑定排序下拉列表的事件
        $('#reportOrder').off('mouseenter').on('mouseenter', function () {
            isShowFlag = true;
            setTimeout(function () {
                if (isShowFlag) {
                    $('#reportOrder .order-list-ul').slideDown({duration: 200});
                }
            }, 150);
        }).off('mouseleave').on('mouseleave', function () {
            isShowFlag = false;
            $('#reportOrder .order-list-ul').slideUp({duration: 200});
        }).off('click').on('click', function () {// 绑定排序的事件
            var currSortDir = $('#reportOrder div.order-text')[0].getAttribute('sortDir');
            if (currSortDir === "DESC") {
                $('#reportOrder div.order-text')[0].setAttribute('sortDir', 'ASC');
            } else if (currSortDir === "ASC") {
                $('#reportOrder div.order-text')[0].setAttribute('sortDir', 'DESC');
            }
            var orderImg = $('#reportOrder div.order-img');
            orderImg.children('div[indx=ASC]').toggleClass('order-img-up-gray').toggleClass('order-img-up-green');
            orderImg.children('div[indx=DESC]').toggleClass('order-img-down-gray').toggleClass('order-img-down-green');
            searchReport();
        });
        $('#reportOrder ul.order-list-ul li').off('click').on('click', function (e) {
            var orderTextJQ = $('#reportOrder div.order-text');
            var currSortIndx = orderTextJQ[0].setAttribute('sortIndx');
            var currSortDir = orderTextJQ[0].setAttribute('sortDir');
            if (currSortIndx === $(this)[0].setAttribute('sortIndx')) {
                if (currSortDir === "DESC") {
                    orderTextJQ[0].setAttribute('sortDir', 'ASC');
                } else if (currSortDir === "ASC") {
                    orderTextJQ[0].setAttribute('sortDir', 'DESC');
                }
                var orderImgJQ = $('#reportOrder div.order-img');
                orderImgJQ.children('div[indx=ASC]').toggleClass('order-img-up-gray').toggleClass('order-img-up-green');
                orderImgJQ.children('div[indx=DESC]').toggleClass('order-img-down-gray').toggleClass('order-img-down-green');
            } else {
                orderTextJQ.attr({'sortIndx': this.getAttribute('sortIndx'), 'sortDir': 'DESC'});
                var orderImgJQ = $('#reportOrder div.order-img');
                orderImgJQ.children('div[indx=ASC]').removeClass('order-img-up-gray').removeClass('order-img-up-green');
                orderImgJQ.children('div[indx=DESC]').removeClass('order-img-down-gray').removeClass('order-img-down-green');
                orderImgJQ.children('div[indx=ASC]').addClass('order-img-up-gray');
                orderImgJQ.children('div[indx=DESC]').addClass('order-img-down-green');
                orderTextJQ.text($(this).text());
            }
            var orderListULJQ = $('#reportOrder ul.order-list-ul');
            orderListULJQ.find('li').removeClass('current');
            $(this).addClass('current');
            orderListULJQ.slideUp({duration: 200});
            e.stopPropagation();
            searchReport();
        });
    }

    /**
     *  查询测试报告
     */
    var searchReport = function () {
        loadReportList(1, reportRPP, $('#reportOrder div.order-text')[0].getAttribute('sortIndx'), $('#reportOrder div.order-text')[0].getAttribute('sortDir'), reportTestCaseSelect.val(), reportBatchPlanSelect.val(), searchReportInputVal);
    };

    /**
     * 查询测试报告
     * @param curPage
     * @param rowsPerPage
     * @param sortIndx
     * @param sortDir
     * @param testCaseId
     * @param searchText
     */
    function loadReportList(curPage, rowsPerPage, sortIndx, sortDir, testCaseId, batchPlanId, searchText) {
        $.simpleAlert('正在加载...', 'loading', 'no', {model: false});
        awsui.ajax.request({
            url: "./jd",
            method: "POST",
            loading: false,
            alert: false,
            data: {
                sid: sid,
                cmd: "com.actionsoft.apps.addons.pat.query_report_list",
                curPage: curPage,
                rowsPerPage: rowsPerPage,
                sortIndx: sortIndx,
                sortDir: sortDir,
                testCaseId: testCaseId,
                batchPlanId: batchPlanId,
                searchText: searchText,
                processDefId: patCommonMod.processDefId
            },
            success: function (ro) {
                $.simpleAlert('close');
                if (ro.result === 'ok') {
                    loadReportListCallback(ro)
                } else {
                    $.simpleAlert(ro.msg, ro.result);
                }
            }
        });
    }

    /**
     * 查询测试报告的回调方法
     * @param ro
     */
    function loadReportListCallback(ro) {
        //取消选中总的checkbox
        $('#reportAllCB').check("option", "checked", false);
        //隐藏删除按钮
        $('#deleteReportBtn').hide();
        var reportListJQ = $('#reportListDiv');
        //清空现有列表
        reportListJQ.empty();
        //构建列表html
        var list = ro.data.list;
        for (var i = 0; i < list.length; i++) {
            var reportModel = list[i];
            var returnObj = getReportRowHtml(i, reportModel);
            reportListJQ.append(returnObj.html);
            //设置data
            $('#reportListDiv > .tr[reportId=' + reportModel.ID + ']').data({
                'downloadURL': reportModel.downloadURL, 'previewURL': reportModel.previewURL,
                'createUserPhoto': reportModel.createUserPhoto, 'createUserId': reportModel.createUserId, 'reportName': reportModel.REPORTNAME
            });
        }
        bindReportList();
        //构建分页
        if (ro.data.count > 0) {
            $('.content[index=report] .emptyList').hide();
            $('#reportPaginationDiv').show();
            initReportPagination(ro.data.count, ro.data.curPage);
        } else {
            $('.content[index=report] .emptyList').show();
            $('#reportPaginationDiv').hide();
        }
    }

    /**
     * 初始化测试报告分页组件
     */
    function initReportPagination(count, currentPage) {
        $("#reportPaginationDiv").pagination(count, {
            pageLimit: reportRPP,
            showItem: 10,
            currentPage: currentPage,
            ellipseCount: 0,
            linkTo: "#",
            prevText: "上一页",
            nextText: "下一页",
            ellipseText: "...",
            prevShowAlways: true,
            nextShowAlways: true,
            showIfSinglePage: true,
            loadFirstPage: false,
            showDisplay: true,
            display: "显示 {0} 到 {1} 条， 共 {2} 条",
            callback: function (pageNum) {
                loadReportList(pageNum, reportRPP, $('#reportOrder div.order-text')[0].getAttribute('sortIndx'), $('#reportOrder div.order-text')[0].getAttribute('sortDir'), reportTestCaseSelect.val(), reportBatchPlanSelect.val(), searchReportInputVal);
            }
        });
    }

    /**
     * 生成测试报告行的html
     * @param i
     * @param reportModel
     * @returns {{html: string}}
     */
    var getReportRowHtml = function (i, reportModel) {
        var html = '';
        html += '<div class="tr" reportId="' + reportModel.ID + '">';
        html += '   <div class="tdIndx">' + ((i === null || i === 'null') ? '' : (parseInt(i) + 1)) + '</div>';
        html += '   <div class="tdCB">';
        if (reportModel.hasDeletePerm === true) {
            html += '<input class="awsui-checkbox" name="reportCB" value="' + reportModel.ID + '" type="checkbox">';
        }
        html += '</div>';
        html += '   <div class="tdName">';
        html += '       <div class="reportName">';
        html += '           <div class="reportNameText">' + reportModel.REPORTNAME + '</div>';
        // html += '           <div class="reportInfo"></div>';
        html += '       </div>';
        html += '       <div class="batchPlanName">' + reportModel.BATCHPLANNAME + '</div>';
        html += '   </div>';
        html += '   <div class="tdTime">';
        html += '       <div class="createTime">' + reportModel.CREATETIME + '</div>';
        html += '       <div class="createUser">' + reportModel.CREATEUSER + '</div>';
        html += '   </div>';
        html += '   <div class="tdOperate">';
        html += '       <div class="preview" awsui-qtip="预览"></div>';
        html += '       <div class="download" awsui-qtip="下载"></div>';
        html += '       <div class="moreOpt">';
        html += '           <div class="optList none">';
        html += '               <ul>';
        html += '                   <li class="updateName">修改名称</li>';
        html += '               </ul>';
        html += '           </div>';
        html += '       </div>';
        html += '   </div>';
        html += '    <div class="reportDetailWrap">';
        html += '        <div class="detailHeader">';
        html += '            <div class="detailHeaderName" style="display: inline-block;">' + reportModel.REPORTNAME + '</div>';
        // html += '            <div class="closeReportDetail"></div>';
        html += '        </div>';
        html += '        <div class="reportDetail">';
        html += '            <div class="detailTR" style="line-height: 30px;">';
        html += '                <div class="detailColumn1">创建</div>';
        html += '                <div class="detailColumn2">' + reportModel.CREATEUSER + '&nbsp;&nbsp;&nbsp;&nbsp;' + reportModel.CREATETIME + '</div>';
        html += '            </div>';
        html += '        </div>';
        html += '    </div>';
        html += '</div>';
        return {html: html};
    };

    /**
     * 绑定测试报告列表各元素的事件
     */
    function bindReportList() {
        $.each($('#reportListDiv > .tr'), function () {
            bindReportRow(this.getAttribute('reportId'));
        });
    }

    /**
     * 绑定单个测试报告的事件
     */
    var bindReportRow = function (reportId) {
        var reportRowJQ = $('#reportListDiv > .tr[reportId=' + reportId + ']');
        reportRowJQ.find('input[type=checkbox]').check();
        //绑定checkbox事件
        reportRowJQ.find('input[name=reportCB]').off('ifToggled').on('ifToggled', function () {
            reportCBFlagSingle = true;
            /*选中行后改变背景色*/
            if ($(this).prop('checked')) {
                $(this).parents('.tr').css({'background-color': '#fafafa'})
            } else {
                $(this).parents('.tr').css({'background-color': ''})
            }
            //显示隐藏下载和删除按钮组
            var checkedCBCount = 0;
            $.each($('#reportListDiv input[name=reportCB]'), function () {
                if ($(this).prop('checked')) {
                    checkedCBCount++;
                }
            });
            if (checkedCBCount === 0) {//全未选中
                $('#deleteReportBtn').hide();
            } else {
                $('#deleteReportBtn').show();
            }
            if (!reportCBFlag) {
                /*计算是否需要选中总checkbox*/
                if (checkedCBCount === 0) {//全未选中
                    $('#reportAllCB').check("option", "checked", false)
                } else if (checkedCBCount === $('#reportListDiv input[name=reportCB]').length) {//全选中
                    $('#reportAllCB').check("option", "checked", true);
                } else {//选中部分
                    $('#reportAllCB').check("option", "checked", false)
                }
            }
            reportCBFlagSingle = false;
        });
        //更多操作
        reportRowJQ.find('.moreOpt').off('mouseenter').on('mouseenter', function () {//展示下拉列表
            var optListJQ = $(this).children('.optList');
            //区分底部边界和非底部边界
            if (($(this).offset().top + $(this).outerHeight(true) + optListJQ.outerHeight(true)) + 20 > $(window).height()) {//触发了底部边界值
                optListJQ.css({'top': '', 'left': ''})
                    .offset({'top': $(this).offset().top - optListJQ.height() - 1, 'left': $(this).offset().left + $(this).width() / 2 - optListJQ.width() / 2 - 46})
                    .addClass('down');
            } else {
                optListJQ.css({'top': '', 'left': ''})
                    .offset({'top': $(this).offset().top + $(this).height() + 19, 'left': $(this).offset().left + $(this).width() / 2 - optListJQ.width() / 2 - 46})
                    .removeClass('down');
            }
            optListJQ.addClass('block').removeClass('none');
        }).off('mouseleave').on('mouseleave', function () {
            $(this).children('.optList').removeClass('block').addClass('none');
        });
        reportRowJQ.find('.moreOpt .updateName').off('mouseenter').on('mouseenter', function () {//修改三角背景色
            var moreOptJqObj = $(this).parents('.moreOpt');
            if ((moreOptJqObj.offset().top + moreOptJqObj.outerHeight(true) + moreOptJqObj.children('.optList').outerHeight(true)) + 20 > $(window).height()) {//触发了底部边界值
            } else {
                $(this).parents('.optList').addClass('gray');
            }
        }).off('mouseleave').on('mouseleave', function () {
            var moreOptJqObj = $(this).parents('.moreOpt');
            if ((moreOptJqObj.offset().top + moreOptJqObj.outerHeight(true) + moreOptJqObj.children('.optList').outerHeight(true)) + 20 > $(window).height()) {//触发了底部边界值
            } else {
                $(this).parents('.optList').removeClass('gray');
            }
        });
        var isShowFlag = true;//延迟若干毫秒再显示，防止鼠标经过误显示
        var isShowDown = true;
        //summary信息
        reportRowJQ.find('.reportNameText').off('mouseenter').on('mouseenter', function (e) {
            var reportNameText = $(this);
            isShowFlag = true;
            setTimeout(function () {
                if (isShowFlag) {
                    //计算位置
                    var detailDiv = reportNameText.parents('div.tdName').siblings('div.reportDetailWrap');
                    if ((reportNameText.offset().top + reportNameText.outerHeight(true) + detailDiv.outerHeight(true)) + 20 > $(window).height()) {//触发了底部边界值
                        detailDiv.css({'top': reportNameText.offset().top - detailDiv.height() - 12, 'left': reportNameText.offset().left}).show('slide', {direction: 'down'}, 200);
                        isShowDown = false;
                    } else {
                        detailDiv.css({'top': reportNameText.offset().top + reportNameText.height(), 'left': reportNameText.offset().left}).show('slide', {direction: 'up'}, 200);
                        isShowDown = true;
                    }
                    e.stopPropagation();
                }
            }, 150);
        });
        reportRowJQ.find('.reportNameText').off('mouseleave').on('mouseleave', function () {
            if (isShowDown) {
                $(this).parents('div.tr:first').find('div.reportDetailWrap:first').hide('slide', {direction: 'up'}, 200);
            } else {
                $(this).parents('div.tr:first').find('div.reportDetailWrap:first').hide('slide', {direction: 'down'}, 200);
            }
            isShowFlag = false;
        });
        //预览
        reportRowJQ.find('.preview').off('click').on('click', function () {
            var reportJQ = $('#reportListDiv > .tr[reportId=' + reportId + ']');
            $.previewReport({
                previewURL: reportJQ.data('previewURL'),
                downloadURL: reportJQ.data('downloadURL'),
                authorURL: reportJQ.data('createUserPhoto'),
                authorUserId: reportJQ.data('createUserId'),
                context: (patCommonMod.processDefId ? window.parent : window)
            });
        });
        //下载
        reportRowJQ.find('.download').off('click').on('click', function () {
            patCommonMod.download($('#reportListDiv > .tr[reportId=' + reportId + ']').data('downloadURL'));
        });
        //修改名称
        reportRowJQ.find('.moreOpt .updateName').off('click').on('click', function () {
            $('#reportName').val($('#reportListDiv > .tr[reportId=' + reportId + ']').data('reportName'));
            $("#updateReportName").dialog({
                title: '修改测试报告名称',
                buttons: [
                    {
                        text: '确定', cls: "blue", handler: function () {
                        updateReportName(reportId);
                    }
                    },
                    {
                        text: '取消', handler: function () {
                        $("#updateReportName").dialog('close');
                    }
                    }
                ]
            });
        });
    };

    /**
     * 修改测试报告名称
     * @param reportId
     */
    function updateReportName(reportId) {
        var reportName = $('#reportName').val();
        if ($.trim(reportName) === '') {
            $.simpleAlert('[名称]不能为空');
            $('#reportName').focus();
            return;
        }
        awsui.ajax.request({
            url: "./jd",
            method: "POST",
            loading: true,
            alert: false,
            data: {
                sid: sid,
                cmd: "com.actionsoft.apps.addons.pat.update_report_name",
                reportId: reportId,
                reportName: reportName
            },
            success: function (ro) {
                if (ro.result === 'ok') {
                    $("#updateReportName").dialog('close');
                    $.simpleAlert('修改成功', ro.result);
                    var reportRowJQ = $('#reportListDiv > .tr[reportId=' + reportId + ']');
                    //更新页面上显示的测试报告名称、以及data中的数据
                    reportRowJQ.find('.tdName .reportNameText').text(reportName);
                    reportRowJQ.find('.reportDetailWrap .detailHeader .detailHeaderName').text(reportName);
                    reportRowJQ.data('reportName', reportName);
                } else {
                    $.simpleAlert(ro.msg, ro.result);
                }
            }
        });
    }

    /**
     * 删除测试报告
     */
    function deleteReport() {
        var reportCB = $('input[name=reportCB]:checked');
        if (reportCB.length === 0) {
            $.simpleAlert('请选择要删除的测试报告', 'error');
            return;
        }
        $.confirm({
            title: '请确认',
            content: '确认删除测试报告吗？',
            onConfirm: function () {
                var reportIdStr = JSON.stringify(reportCB.map(function () {
                    return this.value;
                }).get());
                $.simpleAlert('正在删除测试报告...', 'loading', 'no', {model: false});
                awsui.ajax.request({
                    url: "./jd",
                    method: "POST",
                    loading: false,
                    alert: false,
                    data: {
                        sid: sid,
                        cmd: "com.actionsoft.apps.addons.pat.delete_report",
                        reportIdStr: reportIdStr
                    },
                    success: function (ro) {
                        $.simpleAlert('close');
                        if (ro.result === 'ok') {
                            $.simpleAlert('删除成功', ro.result);
                        } else {
                            $.simpleAlert(ro.msg, ro.result);
                        }
                        //刷新列表，因为删除失败的状态不完全正确，可能删除成功一部分，所以刷新代码在ok状态的逻辑外
                        searchReport();
                    }
                });
            },
            onCancel: function () {
            }
        });
    }

    //模块返回object
    return {
        isReportTabInit: isReportTabInit,
        initReportTab: initReportTab,
        searchReport: searchReport,
        getReportRowHtml: getReportRowHtml,
        bindReportRow: bindReportRow
    };
})();