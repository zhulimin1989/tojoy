/**
 * 测试用例module
 */
var testCaseMod = (function () {
    var searchTestCaseInputVal = '';
    var testCaseCBFlag = false;//防止单个checkbox重复触发
    var testCaseCBFlagSingle = false;//防止总checkbox重复触发
    var processTree;//设置流程树
    /**
     * 初始化测试用例tab
     */
    var initTestCaseTab = function () {
        /*上传测试用例*/
        initUploadTestCase();
        /*下载测试用例模板*/
        initDownloadTestCaseTemplate();
        //模糊查询input
        var searchTestCaseInputJQ = $('#searchTestCaseInput');
        searchTestCaseInputJQ.buttonedit({
            onClick: function () {
                searchTestCaseInputVal = $('#searchTestCaseInput').val();
                searchTestCase();
            }
        });
        searchTestCaseInputJQ.off('keypress').on('keypress', function (e) {
            if (e.which === 13) {
                searchTestCaseInputVal = $('#searchTestCaseInput').val();
                searchTestCase();
            }
        }).css({'height': '18px'});
        searchTestCaseInputJQ.next('span.awsui-buttonedit-search').css({'border-left': 0, 'background-color': '#ffffff', 'top': '2px'});//buttonEdit的样式
        var testCaseStatusSelectJQ = $('#testCaseStatusSelect');
        testCaseStatusSelectJQ.parent('span.awsui-select-span').css('vertical-align', 'middle')
            .end().prev('span.awsui-select-text').css({'height': '20px', 'line-height': '20px'})
            .end().off('change.pat').on('change.pat', function () {
            searchTestCase();
        });
        //刷新按钮
        $('div.content[index=testCase] > .head > .refreshImg').off('click').on('click', searchTestCase);
        //测试用例的总checkbox
        initTestCaseAllCB();
        //我创建的checkbox事件
        $('#createdCB').off('ifToggled').on('ifToggled', function () {
            searchTestCase();
        });
        //我使用的checkbox事件
        $('#usedCB').off('ifToggled').on('ifToggled', function () {
            searchTestCase();
        });
        //测试用例排序
        initTestCaseOrder();
        //删除测试用例事件
        $('#deleteTestCaseBtn').off('click').on('click', function () {
            deleteTestCase();
        });
    };

    /**
     * 初始化下载测试用例模板
     */
    function initDownloadTestCaseTemplate() {
        $('#downloadTemplateBtn').off('click').on('click', function () {
            if (!patCommonMod.processDefId) {
                $.confirm({
                    title: "提示",
                    content: "此模板为空模板，不包含BO和流程变量，请到表单页面生成测试用例，或在设计器环境中下载完整模板",
                    bOkText: "继续下载",
                    onConfirm: function () {
                        downloadTestCaseTemplate();
                    },
                    onCancel: function () {
                    }
                });
                //修改按钮背景颜色
                $('.confirm-window').find('button:first').removeClass('blue')
                    .end().find('button:last').removeClass('last').addClass('blue');
            } else {
                downloadTestCaseTemplate();
            }
        });
    }

    /**
     * 下载测试用例模板
     */
    function downloadTestCaseTemplate() {
        $.simpleAlert('正在下载...', 'loading', 'no', {model: false});
        awsui.ajax.request({
            url: "./jd",
            method: "POST",
            loading: false,
            alert: false,
            data: {
                sid: sid,
                cmd: "com.actionsoft.apps.addons.pat.download_test_case_template",
                processDefId: patCommonMod.processDefId
            },
            success: function (ro) {
                $.simpleAlert('close');
                if (ro.result === 'ok') {
                    patCommonMod.download(ro.data.src);
                } else {
                    $.simpleAlert(ro.msg, ro.result);
                }
            }
        });
    }

    /**
     * 上传测试用例
     */
    function initUploadTestCase() {
        var uploadResult = '';
        $("#uploadTestCaseBtn").upfile({
            sid: sid,
            appId: "com.actionsoft.apps.addons.pat",
            groupValue: uid,
            fileValue: 'obj_' + (new UUID()).createUUID().toLowerCase(), // 测试用例UUID,在此生成因上传文件需此ID作为fileValue
            numLimit: 0,
            extParam: JSON.stringify({processDefId: patCommonMod.processDefId}),
            sizeLimit: 100 * 1024 * 1024,
            filesToFilter: [["Document (*.xls;)", "*.xls;"]],
            repositoryName: "testCase",
            done: function (e, data) {
                if (data['result']['data']['result'] === 'ok') {//上传并解析成功
                    //追加到列表
                    var testCaseModel = data['result']['data']['data']['attrs']['testCaseModelJO'];
                    var returnObj = getTestCaseRowHtml(null, testCaseModel);
                    $('#testCaseListDiv').prepend(returnObj.html);
                    //隐藏没有测试用例的提示
                    $('.content[index=testCase] .emptyList').hide();
                    //设置data
                    $('#testCaseListDiv > .tr[testCaseId=' + testCaseModel.ID + ']').data({
                        'testCaseName': testCaseModel.TESTCASENAME, 'atStrategy': testCaseModel.ATSTRATEGY,
                        'testCaseDesc': testCaseModel.TESTCASEDESC, 'createUID': testCaseModel.createUID
                    });
                    bindTestCaseRow(testCaseModel.ID);
                } else {
                    uploadResult += data['result']['data']['msg'] + '<br>';
                }
            },
            complete: function () {
                if (uploadResult !== '') {
                    $.simpleAlert(uploadResult, 'error');
                } else {
                    $.simpleAlert('上传成功', 'ok');
                }
                //重新初始化
                initUploadTestCase();
            }
        });
    }

    /**
     * 测试用例总的checkbox事件和样式
     */
    function initTestCaseAllCB() {
        $('#testCaseAllCB').parent('div').css({'margin-left': '25px', 'top': '-12px'})
            .end().off('ifToggled').on('ifToggled', function () {
            if (!testCaseCBFlagSingle) {
                testCaseCBFlag = true;
                if ($(this).prop('checked')) {
                    $('#testCaseListDiv input[name=testCaseCB]').check("option", "checked", true);
                } else {
                    $('#testCaseListDiv input[name=testCaseCB]').check("option", "checked", false);
                }
                testCaseCBFlag = false;
            }
        });
    }

    /**
     * 测试用例排序
     */
    function initTestCaseOrder() {
        var isShowFlag = true;//延迟若干毫秒再显示，防止鼠标经过误显示
        // 绑定排序下拉列表的事件
        $('#testCaseOrder').off('mouseenter').on('mouseenter', function () {
            isShowFlag = true;
            setTimeout(function () {
                if (isShowFlag) {
                    $('#testCaseOrder').find('.order-list-ul').slideDown({duration: 200});
                }
            }, 150);
        }).off('mouseleave').on('mouseleave', function () {
            isShowFlag = false;
            $('#testCaseOrder').find('.order-list-ul').slideUp({duration: 200});
        }).off('click').on('click', function () { // 绑定排序的事件
            var orderTextJQ = $(this).find('div.order-text');
            var currSortDir = orderTextJQ[0].getAttribute('sortDir');
            if (currSortDir === "DESC") {
                orderTextJQ[0].setAttribute('sortDir', 'ASC');
            } else if (currSortDir === "ASC") {
                orderTextJQ[0].setAttribute('sortDir', 'DESC');
            }
            $(this).find('div.order-img').children('div[indx=ASC]').toggleClass('order-img-up-gray')
                .end().children('div[indx=ASC]').toggleClass('order-img-up-green')
                .end().children('div[indx=DESC]').toggleClass('order-img-down-gray')
                .end().children('div.order-img > div[indx=DESC]').toggleClass('order-img-down-green');
            searchTestCase();
        }).find('ul.order-list-ul li').off('click').on('click', function (e) {
            var testCaseOrderJQ = $('#testCaseOrder');
            var orderTextJQ = testCaseOrderJQ.find('div.order-text');
            var currSortIndx = orderTextJQ[0].getAttribute('sortIndx');
            var currSortDir = orderTextJQ[0].getAttribute('sortDir');
            if (currSortIndx === this.getAttribute('sortIndx')) {
                if (currSortDir === "DESC") {
                    orderTextJQ[0].setAttribute('sortDir', 'ASC');
                } else if (currSortDir === "ASC") {
                    orderTextJQ[0].setAttribute('sortDir', 'DESC');
                }
                testCaseOrderJQ.find('div.order-img').children('div[indx=ASC]').toggleClass('order-img-up-gray')
                    .end().children('div[indx=ASC]').toggleClass('order-img-up-green')
                    .end().children('div[indx=DESC]').toggleClass('order-img-down-gray')
                    .end().children('div[indx=DESC]').toggleClass('order-img-down-green');
            } else {
                orderTextJQ.attr({'sortIndx': this.getAttribute('sortIndx'), 'sortDir': 'DESC'});
                testCaseOrderJQ.find('div.order-img').children('div[indx=ASC]').removeClass('order-img-up-gray')
                    .end().children('div[indx=ASC]').removeClass('order-img-up-green')
                    .end().children('div[indx=DESC]').removeClass('order-img-down-gray')
                    .end().children('div[indx=DESC]').removeClass('order-img-down-green')
                    .end().children('div[indx=ASC]').addClass('order-img-up-gray')
                    .end().children('div[indx=DESC]').addClass('order-img-down-green');
                orderTextJQ.text($(this).text());
            }
            var orderListULJQ = testCaseOrderJQ.find('ul.order-list-ul');
            orderListULJQ.find('li').removeClass('current');
            $(this).addClass('current');
            orderListULJQ.slideUp({duration: 200});
            e.stopPropagation();
            searchTestCase();
        });
    }

    /**
     * 获取标签（JSONArray）
     */
    function getTags() {
        var tagArr = [];
        $.each($('.tagSearchDiv .tag .tagText'), function () {
            tagArr[tagArr.length] = $(this).text();
        });
        return JSON.stringify(tagArr);
    }

    /**
     * 获取查询范围
     * @returns {*}
     */
    function getScope() {
        //scope值：我创建的 created，我使用的 used， 两者 all
        if ($('#createdCB').prop('checked') && $('#usedCB').prop('checked')) {
            return 'all';
        } else if ($('#createdCB').prop('checked')) {
            return 'created';
        } else if ($('#usedCB').prop('checked')) {
            return 'used';
        } else {
            return '';
        }
    }

    /**
     * 组合页面查询条件——查询测试用例
     */
    function searchTestCase() {
        loadTestCaseList('', 1, testCaseRPP, $('#testCaseOrder .order-text')[0].getAttribute('sortIndx'), $('#testCaseOrder .order-text')[0].getAttribute('sortDir'), searchTestCaseInputVal, getScope(), getTags(), $('#testCaseStatusSelect').val());
    }

    /**
     * 加载测试用例数据
     * @param curPage
     * @param rowsPerPage
     * @param sortIndx
     * @param sortDir
     * @param searchText
     * @param scope
     */
    var loadTestCaseList = function (testCaseId, curPage, rowsPerPage, sortIndx, sortDir, searchText, scope, tags, status) {
        $.simpleAlert('正在加载...', 'loading', 'no', {model: false});
        awsui.ajax.request({
            url: "./jd",
            method: "POST",
            loading: false,
            alert: false,
            data: {
                sid: sid,
                cmd: "com.actionsoft.apps.addons.pat.test_case_list",
                testCaseId: testCaseId,
                curPage: curPage,
                rowsPerPage: rowsPerPage,
                sortIndx: sortIndx,
                sortDir: sortDir,
                processDefId: patCommonMod.processDefId,
                searchText: encodeURIComponent(searchText),
                scope: scope,
                tags: tags,
                status: status
            },
            success: function (ro) {
                $.simpleAlert('close');
                if (ro.result === 'ok') {
                    //取消选中总的checkbox
                    $('#testCaseAllCB').check("option", "checked", false);
                    //隐藏删除按钮
                    $('#deleteTestCaseBtn').css('visibility', 'hidden');
                    //清空现有列表
                    var testCaseListJQ = $('#testCaseListDiv');
                    testCaseListJQ.empty();
                    //构建列表html
                    var list = ro.data.list;
                    for (var i = 0; i < list.length; i++) {
                        var testCaseModel = list[i];
                        var returnObj = getTestCaseRowHtml(i, testCaseModel);
                        testCaseListJQ.append(returnObj.html);
                        //设置data
                        $('#testCaseListDiv > .tr[testCaseId=' + testCaseModel.ID + ']').data({
                            'testCaseName': testCaseModel.TESTCASENAME, 'atStrategy': testCaseModel.ATSTRATEGY,
                            'testCaseDesc': testCaseModel.TESTCASEDESC, 'createUID': testCaseModel.createUID
                        });
                    }
                    bindTestCaseList();
                    //构建分页
                    if (ro.data.count > 0) {
                        $('.content[index=testCase] .emptyList').hide();
                        $('#testCasePaginationDiv').show();
                        initTCPagination(ro.data.count, ro.data.curPage);
                    } else {
                        $('.content[index=testCase] .emptyList').show();
                        $('#testCasePaginationDiv').hide();
                    }
                } else {
                    $.simpleAlert(ro.msg, ro.result);
                }
            }
        });
    };

    /**
     * 初始化测试用例分页组件
     */
    function initTCPagination(count, currentPage) {
        $("#testCasePaginationDiv").pagination(count, {
            pageLimit: testCaseRPP,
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
                loadTestCaseList('', pageNum, testCaseRPP, $('#testCaseOrder .order-text')[0].getAttribute('sortIndx'), $('#testCaseOrder .order-text')[0].getAttribute('sortDir'), searchTestCaseInputVal, getScope(), getTags(), $('#testCaseStatusSelect').val());
            }
        });
    }

    /**
     * 生成测试用例行的html
     * @param i
     * @param testCaseModel
     * @returns {{html: string}}
     */
    function getTestCaseRowHtml(i, testCaseModel) {
        var html = '';
        html += '<div class="tr" testCaseId="' + testCaseModel.ID + '" testCaseStatus="' + testCaseModel.TESTCASESTATUS + '">';
        html += '    <div class="tdIndx">' + ((i === null || i === 'null') ? '' : (parseInt(i) + 1)) + '</div>';
        html += '    <div class="tdCB">';
        if (testCaseModel.createUID === uid) {//创建者才允许删除
            html += '       <input class="awsui-checkbox" name="testCaseCB" value="' + testCaseModel.ID + '" type="checkbox">';
        }
        html += '    </div>';
        html += '    <div class="' + (testCaseModel.TESTCASESTATUS === 1 ? 'tdStatusSuccess' : 'tdStatusFailure') + '">';
        html += '        <div class="ableTestCase"';
        if (testCaseModel.createUID === uid) {//创建者才允许禁用
            html += ' style="cursor:pointer;" title="' + (testCaseModel.TESTCASESTATUS === 1 ? '点击关闭' : '点击激活') + '"';
        }
        html += '        ></div>';
        html += '    </div>';
        html += '    <div class="tdName">';
        html += '           <div class="testCaseName"><div class="testCaseNameText">' + testCaseModel.TESTCASENAME + '</div>';
        html += '   </div>';
        var tagArr = testCaseModel.TAG;
        html += getTagsHtml(tagArr);
        html += '        <div class="updateTag" title="修改标签"></div>';
        html += '    </div>';
        html += '    <div class="tdTimes">';
        html += '        <div class="success">测试通过<span class="times">' + testCaseModel.SUCCESSTIMES + '</span>次</div>';
        html += '        <div class="failure">测试未通过<span class="times">' + testCaseModel.FAILURETIMES + '</span>次</div>';
        html += '    </div>';
        html += '    <div class="tdOperate">';
        if (testCaseModel.TESTCASESTATUS === 1 && testable) {//状态是活动的并且可以测试
            html += '        <div class="run" title="测试" style="visibility: visible;"></div>';
        } else {
            html += '        <div class="run" title="测试" style="visibility: hidden;"></div>';
        }
        if (testCaseModel.TESTCASESTATUS === 1) {//状态是活动的
            html += '        <div class="plan" title="查看计划" style="visibility: visible;"></div>';
            html += '        <div class="report" title="查看测试报告" style="visibility: visible;"></div>';
            html += '        <div class="toDo" title="查看测试问题" style="visibility: visible;"></div>';
        } else {
            html += '        <div class="plan" title="查看计划" style="visibility: hidden;"></div>';
            html += '        <div class="report" title="查看测试报告" style="visibility: hidden;"></div>';
            html += '        <div class="toDo" title="查看测试问题" style="visibility: hidden;"></div>';
        }
        html += '        <div class="moreOpt">';
        html += '        <div class="optList none">';
        html += '           <ul>';
        html += '                <li class="download">下载</li>';
        html += '                <li class="reUpload" GroupValue="' + testCaseModel.GroupValue + '" i="' + i + '">重新上传</li>';
        html += '                <li class="updateProcess">设置流程</li>';
        html += '                <li class="setUser">设置使用账户</li>';
        html += '                <li class="update">修改</li>';
        html += '           </ul>';
        html += '        </div>';
        html += '        </div>';
        html += '    </div>';
        html += '    <div class="testCaseDetailWrap">';
        html += '        <div class="detailHeader">';
        html += '            <div class="detailHeaderName" style="display: inline-block;">' + testCaseModel.TESTCASENAME + '</div>';
        // html += '            <div class="closeTestCaseDetail"></div>';
        html += '        </div>';
        html += '        <div class="testCaseDetail">';
        html += '            <div class="detailTR" style="line-height: 30px;">';
        html += '                <div class="detailColumn1">创建</div>';
        html += '                <div class="detailColumn2">' + testCaseModel.CREATEUSER + '&nbsp;&nbsp;&nbsp;&nbsp;' + testCaseModel.CREATETIME + '</div>';
        html += '            </div>';
        html += '            <div class="detailTR" style="line-height: 30px;">';
        html += '                <div class="detailColumn1">修改</div>';
        html += '                <div class="detailColumn2">' + testCaseModel.UPDATEUSER + '&nbsp;&nbsp;&nbsp;&nbsp;' + testCaseModel.UPDATETIME + '</div>';
        html += '            </div>';
        html += '            <div class="detailTR" style="line-height: 30px;">';
        html += '                <div class="detailColumn1">测试</div>';
        html += '                <div class="detailColumn2">' + testCaseModel.EXECUTEUSER + '&nbsp;&nbsp;&nbsp;&nbsp;' + testCaseModel.EXECUTETIME + '</div>';
        html += '            </div>';
        html += '            <div class="detailTR" style="line-height: 30px;">';
        html += '                <div class="detailColumn1">@公式策略</div>';
        html += '                <div class="detailColumn2 atStrategy">' + getAtStrategyText(testCaseModel.ATSTRATEGY) + '</div>';
        html += '            </div>';
        html += '            <div class="detailTR" style="line-height: 30px;">';
        html += '                <div class="detailColumn1">描述</div>';
        html += '                <div class="detailColumn2 detailTestCaseDesc">' + testCaseModel.TESTCASEDESC + '</div>';
        html += '            </div>';
        html += '        </div>';
        html += '    </div>';
        html += '</div>';
        return {html: html};
    }

    /**
     * 绑定测试用例列表各元素的事件
     */
    function bindTestCaseList() {
        $.each($('#testCaseListDiv > .tr'), function () {
            bindTestCaseRow(this.getAttribute('testCaseId'));
        });
    }

    /**
     * 绑定单个测试用例的事件
     */
    function bindTestCaseRow(testCaseId) {
        var testCaseRowJQ = $('#testCaseListDiv > .tr[testCaseId=' + testCaseId + ']');
        testCaseRowJQ.find('input[type=checkbox]').check();
        //绑定checkbox事件
        testCaseRowJQ.find('input[name=testCaseCB]').off('ifToggled').on('ifToggled', function () {
            testCaseCBFlagSingle = true;
            /*选中行后改变背景色*/
            if ($(this).prop('checked')) {
                $(this).parents('.tr').css({'background-color': '#fafafa'})
            } else {
                $(this).parents('.tr').css({'background-color': ''})
            }
            //显示隐藏下载和删除按钮组
            var checkedCBCount = 0;
            $.each($('#testCaseListDiv input[name=testCaseCB]'), function () {
                if ($(this).prop('checked')) {
                    checkedCBCount++;
                }
            });
            if (checkedCBCount === 0) {//全未选中
                $('#deleteTestCaseBtn').css('visibility', 'hidden');
            } else {
                $('#deleteTestCaseBtn').css('visibility', 'visible');
            }
            if (!testCaseCBFlag) {
                /*计算是否需要选中总checkbox*/
                if (checkedCBCount === 0) {//全未选中
                    $('#testCaseAllCB').check("option", "checked", false)
                } else if (checkedCBCount === $('#testCaseListDiv input[name=testCaseCB]').length) {//全选中
                    $('#testCaseAllCB').check("option", "checked", true);
                } else {//选中部分
                    $('#testCaseAllCB').check("option", "checked", false)
                }
            }
            testCaseCBFlagSingle = false;
        });
        //绑定启用禁用事件
        if (testCaseRowJQ.data('createUID') === uid) {//创建者才允许禁用
            testCaseRowJQ.find('.ableTestCase').off('click').on('click', function () {
                var testCaseId = $(this).parents('.tr')[0].getAttribute('testCaseId');
                var testCaseStatus = $(this).parents('.tr')[0].getAttribute('testCaseStatus');
                $.simpleAlert('正在执行...', 'loading', 'no', {model: false});
                awsui.ajax.request({
                    url: "./jd",
                    method: "POST",
                    loading: false,
                    alert: false,
                    data: {
                        sid: sid,
                        cmd: "com.actionsoft.apps.addons.pat.test_case_status",
                        testCaseId: testCaseId
                    },
                    success: function (ro) {
                        $.simpleAlert('close');
                        if (ro.result === 'ok') {
                            var testCaseRowJQInner = $('#testCaseListDiv > .tr[testCaseId=' + testCaseId + ']');
                            if (testCaseStatus === '1') {
                                testCaseRowJQInner.attr('testCaseStatus', '0').find('.tdStatusSuccess').removeClass('tdStatusSuccess').addClass('tdStatusFailure');
                                //关闭后，隐藏四个操作按钮
                                testCaseRowJQInner.find('.run').css('visibility', 'hidden')
                                    .end().find('.plan').css('visibility', 'hidden')
                                    .end().find('.report').css('visibility', 'hidden')
                                    .end().find('.toDo').css('visibility', 'hidden')
                                    .end().find('.tdStatusFailure .ableTestCase')[0].setAttribute('title', '点击激活');
                                $.simpleAlert('关闭成功', 'ok');
                            } else if (testCaseStatus === '0') {
                                testCaseRowJQInner.attr('testCaseStatus', '1').find('.tdStatusFailure').removeClass('tdStatusFailure').addClass('tdStatusSuccess');
                                //显示操作按钮
                                if (testable) {
                                    testCaseRowJQInner.find('.run').css('visibility', 'visible');
                                }
                                testCaseRowJQInner.find('.plan').css('visibility', 'visible')
                                    .end().find('.report').css('visibility', 'visible')
                                    .end().find('.toDo').css('visibility', 'visible')
                                    .end().find('.tdStatusSuccess .ableTestCase')[0].setAttribute('title', '点击关闭');
                                $.simpleAlert('激活成功', 'ok');
                            }
                        } else {
                            $.simpleAlert(ro.msg, ro.result);
                        }
                    }
                });
            });
        }
        var isShowFlag = true;//延迟若干毫秒再显示，防止鼠标经过误显示
        var isShowDown = true;
        //测试用例名称事件
        testCaseRowJQ.find('.testCaseNameText').off('mouseenter').on('mouseenter', function (e) {
            var testCaseNameText = $(this);
            isShowFlag = true;
            setTimeout(function () {
                if (isShowFlag) {
                    //计算位置
                    var detailDiv = testCaseNameText.parents('div.tdName').siblings('div.testCaseDetailWrap');
                    if ((testCaseNameText.offset().top + testCaseNameText.outerHeight(true) + detailDiv.outerHeight(true)) + 20 > $(window).height()) {//触发了底部边界值
                        detailDiv.css({'top': testCaseNameText.offset().top - detailDiv.height() - 12, 'left': testCaseNameText.offset().left}).show('slide', {direction: 'down'}, 200);
                        isShowDown = false;
                    } else {
                        detailDiv.css({'top': testCaseNameText.offset().top + testCaseNameText.height(), 'left': testCaseNameText.offset().left}).show('slide', {direction: 'up'}, 200);
                        isShowDown = true;
                    }
                    e.stopPropagation();
                }
            }, 150);
        }).off('mouseleave').on('mouseleave', function () {
            if (isShowDown) {
                $(this).parents('div.tr:first').find('div.testCaseDetailWrap:first').hide('slide', {direction: 'up'}, 200);
            } else {
                $(this).parents('div.tr:first').find('div.testCaseDetailWrap:first').hide('slide', {direction: 'down'}, 200);
            }
            isShowFlag = false;
        });
        //绑定标签查询事件
        testCaseRowJQ.find('.tdName > .tag').off('click').on('click', function () {
            bindSearchTag.call(this);
        });
        //绑定修改标签事件
        testCaseRowJQ.find('.tdName > .updateTag').off('click').on('click', function () {
            $("#tagList").userinputpat({
                superbox: $("#usersuper"),
                target: $("#usersuper"),
                seperator: '@`@',
                initData: $.map($(this).siblings('div.tag').children('div.tagText'), function (n) {
                    return $(n).text();
                }),
                listHeight: 120,
                multiple: true, // 多选
                source: [],
                add: function (e, d) {
                },
                del: function (e, d) {
                }
            });
            var testCaseId = $(this).parents('.tr')[0].getAttribute('testCaseId');
            $.simpleAlert('正在加载标签...', 'loading', 'no', {model: false});
            //我最近使用过的标签
            awsui.ajax.request({
                url: "./jd",
                method: "POST",
                loading: false,
                alert: false,
                data: {
                    sid: sid,
                    cmd: "com.actionsoft.apps.addons.pat.my_recent_tags"
                },
                success: function (ro) {
                    $.simpleAlert('close');
                    if (ro.result === 'ok') {
                        var tags = ro.data.myRecentTags;
                        var html = '';
                        for (var j = 0; j < tags.length; j++) {
                            html += '<div class="tag">';
                            html += '<div class="tagText">';
                            html += tags[j];
                            html += '</div>';
                            html += '</div>';
                        }
                        $('#myRecentTagsDiv .recentTags').append(html);
                        bindRecentTags();
                        $("#updateTagDiv").dialog({
                            title: '修改标签：' + $('#testCaseListDiv > .tr[testCaseId=' + testCaseId + '] .tdName .testCaseNameText').text(),
                            width: 400,
                            buttons: [{
                                text: '确定', cls: "blue", handler: function () {
                                    var tagArr = $('#usersuper span[class=awsui-supertext-item]').map(function () {
                                        return $(this).text();
                                    }).toArray();
                                    if (tagArr.length > 5) {
                                        $.simpleAlert('标签不能超过5个', 'info');
                                        return false;
                                    }
                                    $.simpleAlert('正在下载...', 'loading', 'no', {model: false});
                                    awsui.ajax.request({
                                        url: "./jd",
                                        method: "POST",
                                        loading: false,
                                        alert: false,
                                        data: {
                                            sid: sid,
                                            cmd: "com.actionsoft.apps.addons.pat.update_tags",
                                            testCaseId: testCaseId,
                                            tags: JSON.stringify(tagArr)
                                        },
                                        success: function (ro) {
                                            $.simpleAlert('close');
                                            if (ro.result === 'ok') {
                                                $.simpleAlert('更新标签成功', 'ok');
                                                //重新渲染标签行
                                                var html = getTagsHtml(tagArr);
                                                var testCaseRowJQ = $('#testCaseListDiv > .tr[testCaseId=' + testCaseId + ']');
                                                testCaseRowJQ.children('div.tdName').children('div.tag').remove();
                                                testCaseRowJQ.children('div.tdName').children('div.testCaseName').after(html);
                                                //重新绑定标签事件
                                                testCaseRowJQ.children('.tdName').children('.tag').off('click').on('click', function () {
                                                    bindSearchTag.call(this);
                                                });
                                                $("#updateTagDiv").dialog('close');
                                            } else {
                                                $.simpleAlert(ro.msg, ro.result);
                                            }
                                        }
                                    });
                                }
                            }, {
                                text: '取消', handler: function () {
                                    $("#updateTagDiv").dialog('close');
                                }
                            }],
                            onClose: function () {
                                var tasListJQ = $("#tagList");
                                tasListJQ.userinputpat('destroy');//清空userinput
                                tasListJQ.val('');
                                $('#myRecentTagsDiv .recentTags').empty();//清空最近使用的
                            }
                        });
                    } else {
                        $.simpleAlert(ro.msg, ro.result);
                    }
                }
            });
        });
        //绑定设置使用账户事件
        testCaseRowJQ.find('.setUser').off('click').on('click', function () {
            var testCaseId = $(this).parents('.tr')[0].getAttribute('testCaseId');
            var url = './w?sid=' + sid + '&cmd=CLIENT_COMMON_AC_ACTION_OPEN&resourceId=' + testCaseId + '&resourceType=pat.testCase.used';
            var testCaseUserFrmDialog;
            if (patCommonMod.processDefId) {//如果设计器环境，就在父窗口打开
                testCaseUserFrmDialog = parent.FrmDialog;
            } else {//如果不是设计器环境，就在本窗口打开
                testCaseUserFrmDialog = FrmDialog;
            }
            testCaseUserFrmDialog.open({
                title: "使用人员：" + $(this).parents('.tdOperate').siblings('.tdName').children('.testCaseName').children('.testCaseNameText').text(),
                width: 750,
                height: 400,
                url: url,
                id: "testCaseAC",
                buttons: [{
                    text: '添加',
                    cls: "blue",
                    handler: function () {
                        testCaseUserFrmDialog.win().saveAC();
                    }
                }, {
                    text: '关闭',
                    handler: function () {
                        testCaseUserFrmDialog.close();
                    }
                }]
            });
        });
        //绑定修改测试用例事件
        testCaseRowJQ.find('.update').off('click').on('click', function () {
            var testCaseId = $(this).parents('.tr')[0].getAttribute('testCaseId');
            $('#testCaseName').val($(this).parents('.tr').data('testCaseName'));
            $('#testCaseDesc').val($(this).parents('.tr').data('testCaseDesc'));
            $("#atStrategy").customSelect('' + $(this).parents('.tr').data('atStrategy'));//customSelect参数必须是string类型
            $("#updateTestCaseDialog").dialog({
                title: '修改测试用例',
                buttons: [
                    {
                        text: '确定', cls: "blue", handler: function () {
                        updateTestCase(testCaseId);
                    }
                    },
                    {
                        text: '取消', handler: function () {
                        $("#updateTestCaseDialog").dialog('close');
                    }
                    }
                ]
            });
        });
        //绑定单下载按钮事件
        testCaseRowJQ.find('.download').off('click').on('click', function () {
            $.simpleAlert('正在下载...', 'loading', 'no', {model: false});
            awsui.ajax.request({
                url: "./jd",
                method: "POST",
                loading: false,
                alert: false,
                data: {
                    sid: sid,
                    cmd: "com.actionsoft.apps.addons.pat.download_test_case",
                    testCaseId: $(this).parents('.tr')[0].getAttribute('testCaseId')
                },
                success: function (ro) {
                    $.simpleAlert('close');
                    if (ro.result === 'ok') {
                        patCommonMod.download(ro.data.src);
                    } else {
                        $.simpleAlert(ro.msg, ro.result);
                    }
                }
            });
        });
        //绑定重新上传测试用例按钮事件
        var reUploadJqObj = testCaseRowJQ.find('.reUpload');
        var i = reUploadJqObj[0].getAttribute('i');
        reUploadJqObj.upfile({
            sid: sid,
            appId: "com.actionsoft.apps.addons.pat",
            groupValue: reUploadJqObj[0].getAttribute('GroupValue'),
            fileValue: reUploadJqObj.parents('.tr')[0].getAttribute('testCaseId'),
            numLimit: 1,
            sizeLimit: 100 * 1024 * 1024,
            filesToFilter: [["Document (*.xls;)", "*.xls;"]],
            repositoryName: "testCase",
            extParam: JSON.stringify({'reupload': true}),//重新上传的dc标记
            done: function (e, data) {
                if (data['result']['data']['result'] === 'ok') {//上传并解析成功
                    //重新渲染此行
                    var testCaseModel = data['result']['data']['data']['attrs']['testCaseModelJO'];
                    var htmlObj = getTestCaseRowHtml(i, testCaseModel);
                    var curRow = $('#testCaseListDiv .tr[testCaseId=' + testCaseModel.ID + ']');
                    curRow.replaceWith(htmlObj.html);
                    //设置data
                    $('#testCaseListDiv > .tr[testCaseId=' + testCaseModel.ID + ']').data({
                        'testCaseName': testCaseModel.TESTCASENAME, 'atStrategy': testCaseModel.ATSTRATEGY,
                        'testCaseDesc': testCaseModel.TESTCASEDESC, 'createUID': testCaseModel.createUID
                    });
                    bindTestCaseRow(testCaseModel.ID);
                    $.simpleAlert('重新上传成功', 'ok');
                } else {
                    $.simpleAlert(data['result']['data']['msg'], data['result']['data']['result']);
                }
            },
            complete: function (e, data) {
            }
        });
        //更多操作
        testCaseRowJQ.find('.moreOpt').off('mouseenter').on('mouseenter', function () {//展示下拉列表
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
        testCaseRowJQ.find('.moreOpt .download').off('mouseenter').on('mouseenter', function () {//修改三角背景色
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
        testCaseRowJQ.find('.moreOpt .update').off('mouseenter').on('mouseenter', function () {//修改三角背景色
            var moreOptJqObj = $(this).parents('.moreOpt');
            if ((moreOptJqObj.offset().top + moreOptJqObj.outerHeight(true) + moreOptJqObj.children('.optList').outerHeight(true)) + 20 > $(window).height()) {//触发了底部边界值
                $(this).parents('.optList').addClass('gray');
            }
        }).off('mouseleave').on('mouseleave', function () {
            var moreOptJqObj = $(this).parents('.moreOpt');
            if ((moreOptJqObj.offset().top + moreOptJqObj.outerHeight(true) + moreOptJqObj.children('.optList').outerHeight(true)) + 20 > $(window).height()) {//触发了底部边界值
                $(this).parents('.optList').removeClass('gray');
            }
        });
        //测试
        testCaseRowJQ.find('.run').off('click').on('click', function () {
            testPlanMod.addBatchPlanDialog(testCaseId);
        });
        //计划
        testCaseRowJQ.find('.plan').off('click').on('click', function () {
            var testCaseName = $('#testCaseListDiv > .tr[testCaseId=' + testCaseId + ']').data('testCaseName');
            if (testPlanMod.isPlanTabInit) {
                $('.wizard .item[for=batchPlan]').trigger('click');
                $("#planTestCaseSelect").append($('<option selected>' + testCaseName + '</option>').val(testCaseId)).trigger('change');
                testPlanMod.searchBatchPlan();
            } else {
                $('.wizard .item[for=batchPlan]').trigger('click', {testCaseId: testCaseId, testCaseName: testCaseName});
            }
        });
        //测试
        testCaseRowJQ.find('.report').off('click').on('click', function () {
            var testCaseName = $('#testCaseListDiv > .tr[testCaseId=' + testCaseId + ']').data('testCaseName');
            if (testReportMod.isReportTabInit) {
                $('.wizard .item[for=report]').trigger('click');
                $("#reportTestCaseSelect").append($('<option selected>' + testCaseName + '</option>').val(testCaseId)).trigger('change');
                testReportMod.searchReport();
            } else {
                $('.wizard .item[for=report]').trigger('click', {testCaseId: testCaseId, testCaseName: testCaseName});
            }
        });
        //测试问题事件
        testCaseRowJQ.find('.toDo').off('click').on('click', function () {
            var testCaseName = $('#testCaseListDiv > .tr[testCaseId=' + testCaseId + ']').data('testCaseName');
            if (testToDoMod.isToDoTabInit) {
                $('.wizard .item[for=toDo]').trigger('click');
                $("#toDoTestCaseSelect").append($('<option selected>' + testCaseName + '</option>').val(testCaseId)).trigger('change');
                testToDoMod.searchToDo();
            } else {
                $('.wizard .item[for=toDo]').trigger('click', {testCaseId: testCaseId, testCaseName: testCaseName});
            }
        });
        //绑定设置流程事件
        testCaseRowJQ.find('.updateProcess').off('click').on('click', function () {
            //请求app层数据
            awsui.ajax.request({
                url: "./jd",
                method: "POST",
                loading: true,
                alert: false,
                data: {
                    sid: sid,
                    cmd: "com.actionsoft.apps.addons.pat.process_tree_list",
                    testCaseId: testCaseId
                },
                success: function (ro) {
                    if (ro.result === 'ok') {
                        var processListJQ = $('#processList');
                        //清空原有数据
                        if (processTree) {
                            processTree.destroy();
                            processListJQ.html('');
                        }
                        //显示dialog
                        $("#processDialog").dialog({
                            title: '设置流程-' + $('#testCaseListDiv > .tr[testCaseId=' + testCaseId + '] .testCaseNameText').text(),
                            width: 600,
                            height: 280
                        });
                        //初始化树
                        var treeSetting = {
                            showLine: false,
                            showTitle: true,
                            dataModel: {
                                data: ro.data.processTreeJA
                            },
                            event: {
                                onDblClick: function (treeNode) {
                                    addProcess(treeNode, testCaseId);
                                }
                            }
                        };
                        processTree = awsui.tree.init($('#processTree'), treeSetting);
                        //构建列表
                        var processListJA = ro.data.processListJA;
                        var html = '';
                        for (var i = 0; i < processListJA.length; i++) {
                            var processListJO = processListJA[i];
                            html += getProcessRowHtml(processListJO);
                        }
                        processListJQ.html(html);
                        processListJQ.find('.row').each(function () {
                            bindProcessRow(this, testCaseId);
                        });
                    } else {
                        $.simpleAlert(ro.msg, ro.result);
                    }
                }
            });
        });
    }

    /**
     * 绑定最近使用的标签事件
     * 点击自动添加
     */
    function bindRecentTags() {
        $('#myRecentTagsDiv .tag').off('click').on('click', function () {
            var e = jQuery.Event('keyup');
            e.which = 108;
            e.keyCode = 108;
            $('#tagList').val($(this).children('.tagText').text()).trigger(e);
        });
    }

    /**
     * 删除测试用例
     */
    function deleteTestCase() {
        var testCaseCB = $('input[name=testCaseCB]:checked');
        if (testCaseCB.length === 0) {
            $.simpleAlert('请选择要删除的测试用例', 'error');
            return;
        }
        $.confirm({
            title: '请确认',
            content: '确认删除测试用例吗？</br></br><span style="font-size:12px;color:#6e6e6e;">相关的计划、测试报告、测试问题、流程数据会被一并删除</span>',
            onConfirm: function () {
                var testCaseIdStr = JSON.stringify(testCaseCB.map(function () {
                    return this.value;
                }).get());
                $.simpleAlert('正在删除测试用例...', 'loading', 'no', {model: false});
                awsui.ajax.request({
                    url: "./jd",
                    method: "POST",
                    loading: false,
                    alert: false,
                    data: {
                        sid: sid,
                        cmd: "com.actionsoft.apps.addons.pat.delete_test_case",
                        testCaseIdStr: testCaseIdStr
                    },
                    success: function (ro) {
                        $.simpleAlert('close');
                        if (ro.result === 'ok') {
                            $.simpleAlert('删除成功', ro.result);
                        } else {
                            $.simpleAlert(ro.msg, ro.result);
                        }
                        //刷新列表，因为删除失败的状态不完全正确，可能删除成功一部分，所以刷新代码在ok状态的逻辑外
                        searchTestCase();
                        //刷新tab上的活动问题数量
                        testToDoMod.getActiveToDoCount();
                    }
                });
            },
            onCancel: function () {
            }
        });
    }

    /**
     * 生成标签行
     * @param tagArr
     * @returns html
     */
    function getTagsHtml(tagArr) {
        var html = '';
        for (var j = 0; j < tagArr.length; j++) {
            html += '    <div class="tag">';
            html += '        <div class="tagText">' + tagArr[j] + '</div>';
            html += '    </div>';
        }
        return html;
    }

    /**
     *绑定标签事件，使用call调用
     */
    function bindSearchTag() {
        //是否已经存在该标签，如果不存在则加入搜索条件
        var isExistSearchTag = false;
        var tagText = $(this).find('.tagText').text();
        $.each($('.tagSearchDiv .tag .tagText'), function () {
            if ($(this).text() === tagText) {
                isExistSearchTag = true;
                return false;
            }
        });
        if (!isExistSearchTag) {
            $('.tagSearchDiv').append($(this)[0].outerHTML);
            var searchTagText = $(this).find('.tagText').text();
            var searchTag = $('.tagSearchDiv .tag').filter(function () {
                return $(this).children('.tagText').text() === searchTagText;
            });
            $(document.body).append('<div class="fly"></div>');
            $('.fly').fly({
                start: {
                    left: $(this).offset().left + $(this).width() / 2 - $('.fly').width() / 2,  //开始位置（必填）#fly元素会被设置成position: fixed
                    top: $(this).offset().top  //开始位置（必填）
                },
                end: {
                    left: searchTag.offset().left + searchTag.width() / 2, //结束位置（必填）
                    top: searchTag.offset().top,  //结束位置（必填）
                    width: $('.fly').width(), //结束时高度
                    height: $('.fly').height() //结束时高度
                },
                autoPlay: true, //是否直接运动,默认true
                speed: 1.2, //越大越快，默认1.2
                vertex_Rtop: 0, //运动轨迹最高点top值，默认10
                onEnd: function () { //结束回调
                    $('.fly').remove();
                }
            });
            searchTestCase();
            searchTag.off('click').on('click', function () {
                $(this).remove();
                searchTestCase();
            });
        }
    }

    /**
     * 修改测试用例
     */
    function updateTestCase(testCaseId) {
        var testCaseName = $('#testCaseName').val();
        if ($.trim(testCaseName) === '') {
            $.simpleAlert('[名称]不能为空');
            $('#testCaseName').focus();
            return;
        }
        var testCaseDesc = $('#testCaseDesc').val();
        var atStrategy = $('#atStrategy').val();
        awsui.ajax.request({
            url: "./jd",
            method: "POST",
            loading: true,
            alert: false,
            data: {
                sid: sid,
                cmd: "com.actionsoft.apps.addons.pat.update_test_case",
                testCaseId: testCaseId,
                testCaseName: encodeURIComponent(testCaseName),
                testCaseDesc: encodeURIComponent(testCaseDesc),
                atStrategy: atStrategy
            },
            success: function (ro) {
                if (ro.result === 'ok') {
                    $("#updateTestCaseDialog").dialog('close');
                    $.simpleAlert('修改成功', ro.result);
                    //更新页面上显示的测试用例名称和描述、以及data中的数据
                    var atStrategyText = getAtStrategyText(atStrategy);
                    $('#testCaseListDiv > .tr[testCaseId=' + testCaseId + ']').find('.tdName .testCaseNameText').text(testCaseName)
                        .end().find('.testCaseDetailWrap .detailHeader .detailHeaderName').text(testCaseName)
                        .end().find('.testCaseDetailWrap .testCaseDetail .detailTestCaseDesc').text(testCaseDesc)
                        .end().find('.testCaseDetailWrap .testCaseDetail .atStrategy').text(atStrategyText)
                        .end().data({'testCaseName': testCaseName, 'testCaseDesc': testCaseDesc, 'atStrategy': atStrategy});
                } else {
                    $.simpleAlert(ro.msg, ro.result);
                }
            }
        });
    }

    /**
     * 根据数字获取@公式策略文本
     * @param atStrategy
     * @returns {string}
     */
    function getAtStrategyText(atStrategy) {
        var atStrategyText = '';
        if (atStrategy == 1) {
            atStrategyText = '解析!@公式';
        } else if (atStrategy == 2) {
            atStrategyText = '解析所有@公式';
        }
        if (atStrategy == 3) {
            atStrategyText = '不解析@公式';
        }
        return atStrategyText;
    }
    /**
     * 增加一个流程到测试用例中
     */
    function addProcess(treeNode, testCaseId) {
        //检查是否已经存在
        var existProcess = $('#processList .row[processDefId="' + treeNode.processDefId + '"]:first');
        if (existProcess.length) {
            $.simpleAlert("流程已经存在", "warning");
            //已经存在的行滚动到可视区域并且变色
            var processListHeight = $('#processList').height();
            var rowScrollTop = existProcess.position().top;
            if (rowScrollTop < 0) {
                $('#processList').scrollTop(existProcess.height());//显示在可见区域的第二个
            } else if ((rowScrollTop + existProcess.height()) > processListHeight) {
                $('#processList').scrollTop(rowScrollTop - processListHeight + existProcess.height() * 2);//显示在可见区域的倒数第二个
            }
            var interval = setInterval(function () {
                existProcess.toggleClass('process-gray');
            }, 500);
            setTimeout(function () {
                clearInterval(interval);
            }, 3000);
            return;
        }
        if (treeNode.processDefId) {//如果是流程节点
            awsui.ajax.request({
                url: "./jd",
                method: "POST",
                loading: true,
                alert: false,
                data: {
                    sid: sid,
                    cmd: "com.actionsoft.apps.addons.pat.add_process",
                    testCaseId: testCaseId,
                    processDefId: treeNode.processDefId
                },
                success: function (ro) {
                    if (ro.result === 'ok') {
                        $.simpleAlert('添加成功', ro.result);
                        var html = getProcessRowHtml(ro.data.processListJO);
                        var processListJQ = $('#processList');
                        processListJQ.append(html);
                        bindProcessRow(processListJQ.find('.row[processDefId="' + ro.data.processListJO.processDefId + '"]'), testCaseId);
                        processListJQ.scrollTop(1000);//滚动到最底部，1000px足够大
                    } else {
                        $.simpleAlert(ro.msg, ro.result);
                    }
                }
            });
        }
    }

    /**
     * 生成设置流程时的流程html行
     * @returns {string}
     */
    function getProcessRowHtml(processListJO) {
        var html = '';
        html += '<div class="row" processDefId="' + processListJO.processDefId + '">';
        if (processListJO.isExist) {
            html += '<div class="process-name">';
        } else {
            html += '<div class="process-name not-exist">';
        }
        html += processListJO.processDefVersionName;
        html += '</div>';
        html += '   <div class="remove-process"></div>';
        html += '</div>';
        return html;
    }

    /**
     * 绑定设置流程时的流程行的事件
     * @param row
     * @param testCaseId
     */
    function bindProcessRow(row, testCaseId) {
        //删除流程
        $(row).find('.remove-process:first').off('click').on('click', function () {
            if (patCommonMod.processDefId === $(row)[0].getAttribute('processDefId')) {
                $.confirm({
                    title: "请确认",
                    content: "该流程是当前流程，确认删除吗？",
                    onConfirm: function () {
                        deleteProcessDef(row, testCaseId, function () {
                            //删除成功后刷新列表
                            searchTestCase();
                            //关闭设置流程窗口
                            $("#processDialog").dialog('close');
                        });
                    },
                    onCancel: function () {
                    }
                });
            } else {
                deleteProcessDef(row, testCaseId);
            }
        });
    }

    /**
     * 删除流程
     * @param row
     * @param testCaseId
     */
    function deleteProcessDef(row, testCaseId, callback) {
        awsui.ajax.request({
            url: "./jd",
            method: "POST",
            loading: true,
            alert: false,
            data: {
                sid: sid,
                cmd: "com.actionsoft.apps.addons.pat.remove_process",
                testCaseId: testCaseId,
                processDefId: $(row)[0].getAttribute('processDefId')
            },
            success: function (ro) {
                if (ro.result === 'ok') {
                    $.simpleAlert('删除成功', ro.result);
                    row.remove();
                    if (callback) {
                        callback();
                    }
                } else {
                    $.simpleAlert(ro.msg, ro.result);
                }
            }
        });
    }

    //模块返回object
    return {
        initTestCaseTab: initTestCaseTab,
        loadTestCaseList: loadTestCaseList
    };
})();