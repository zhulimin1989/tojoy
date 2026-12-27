/**
 * 测试问题module
 */
var testToDoMod = (function () {
    var isToDoTabInit = false;//ToDo的tab是否初始化
    var toDoCBFlag = false;//防止单个checkbox重复触发
    var toDoCBFlagSingle = false;//防止总checkbox重复触发
    var toDoTestCaseSelect;
    var toDoBatchPlanSelect;
    var searchToDoInputVal = '';
    /**
     * 初始化ToDo的tab
     */
    var initToDoTab = function (data) {
        //测试用例select2
        toDoTestCaseSelect = $("#toDoTestCaseSelect").select2({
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
        toDoTestCaseSelect.off('change.pat').on('change.pat', function () {
            searchToDo();
        });
        //批计划select2
        toDoBatchPlanSelect = $("#toDoBatchPlanSelect").select2({
            placeholder: "请选择批计划……",
            width: 240,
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
                        testCaseId: toDoTestCaseSelect.val()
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
        toDoBatchPlanSelect.off('change.pat').on('change.pat', function () {
            searchToDo();
        });
        //对齐
        $('#toDoStatusSelect,#toDoStyleSelect').parent('span.awsui-select-span').css('vertical-align', 'middle')
            .end().prev('span.awsui-select-text').css({'height': '20px', 'line-height': '20px'});
        $('#searchToDoInput').css({'height': '18px'});
        $('#toDoStatusSelect').off('change.pat').on('change.pat', function () {
            searchToDo();
        });
        $('#toDoStyleSelect').off('change.pat').on('change.pat', function () {
            searchToDo();
        });
        // 模糊查询input
        $('#searchToDoInput').buttonedit({
            onClick: function () {
                searchToDoInputVal = $('#searchToDoInput').val();
                searchToDo();
            }
        });
        $('#searchToDoInput').next('span.awsui-buttonedit-search').css({'border-left': 0, 'background-color': '#ffffff', 'top': '2px'});//buttonEdit的样式
        $('#searchToDoInput').off('keypress').on('keypress', function (e) {
            if (e.which === 13) {
                searchToDoInputVal = $('#searchToDoInput').val();
                searchToDo();
            }
        });
        //刷新按钮
        $('div.content[index=toDo] > .head > .refreshImg').off('click').on('click', searchToDo);
        //批计划排序
        initToDoOrder();
        if (data && data.testCaseId) {//如果来自测试用例
            $("#toDoTestCaseSelect").append($('<option selected>' + data.testCaseName + '</option>').val(data.testCaseId)).trigger('change');
        } else if (data && data.batchPlanId) {//如果来自批计划
            $("#toDoBatchPlanSelect").append($('<option selected>' + data.batchPlanName + '</option>').val(data.batchPlanId)).trigger('change');
        } else if (data && data.isPlanPath) {//如果来自planPath则不进行查询，由外部调用方法查询
        } else {
            //初始化列表数据
            searchToDo();
        }
        //批计划总的checkbox事件和样式
        initToDoAllCB();
        //删除测试问题
        $('#deleteToDoBtn').off('click').on('click', function () {
            deleteToDo();
        });
        //标记为已经初始化
        testToDoMod.isToDoTabInit = true;
    };

    /**
     * 测试问题总的checkbox事件和样式
     */
    function initToDoAllCB() {
        $('#toDoAllCB').parent('div').css({'margin-left': '25px', 'top': '5px', 'height': '26px'})
            .end().off('ifToggled').on('ifToggled', function () {
            if (!toDoCBFlagSingle) {
                toDoCBFlag = true;
                if ($(this).prop('checked')) {
                    $('#toDoListDiv input[name=toDoCB]').check("option", "checked", true);
                } else {
                    $('#toDoListDiv input[name=toDoCB]').check("option", "checked", false);
                }
                toDoCBFlag = false;
            }
        });
    }

    /**
     * 测试问题排序
     */
    function initToDoOrder() {
        var isShowFlag = true;//延迟若干毫秒再显示，防止鼠标经过误显示
        // 绑定排序下拉列表的事件
        $('#toDoOrder').off('mouseenter').on('mouseenter', function () {
            isShowFlag = true;
            setTimeout(function () {
                if (isShowFlag) {
                    $('#toDoOrder .order-list-ul').slideDown({duration: 200});
                }
            }, 150);
        }).off('mouseleave').on('mouseleave', function () {
            isShowFlag = false;
            $('#toDoOrder .order-list-ul').slideUp({duration: 200});
        }).off('click').on('click', function () {// 绑定排序的事件
            var orderTextJQ = $('#toDoOrder div.order-text');
            var currSortDir = orderTextJQ[0].getAttribute('sortDir');
            if (currSortDir === "DESC") {
                orderTextJQ[0].setAttribute('sortDir', 'ASC');
            } else if (currSortDir === "ASC") {
                orderTextJQ[0].setAttribute('sortDir', 'DESC');
            }
            $('#toDoOrder div.order-img > div[indx=ASC]').toggleClass('order-img-up-gray').toggleClass('order-img-up-green');
            $('#toDoOrder div.order-img > div[indx=DESC]').toggleClass('order-img-down-gray').toggleClass('order-img-down-green');
            searchToDo();
        });
        $('#toDoOrder ul.order-list-ul li').off('click').on('click', function (e) {
            var orderTextJQ = $('#toDoOrder div.order-text');
            var currSortIndx = orderTextJQ[0].getAttribute('sortIndx');
            var currSortDir = orderTextJQ[0].getAttribute('sortDir');
            if (currSortIndx === this.getAttribute('sortIndx')) {
                if (currSortDir === "DESC") {
                    orderTextJQ[0].setAttribute('sortDir', 'ASC');
                } else if (currSortDir === "ASC") {
                    orderTextJQ[0].setAttribute('sortDir', 'DESC');
                }
                var orderImgJQ = $('#toDoOrder div.order-img');
                orderImgJQ.children('div[indx=ASC]').toggleClass('order-img-up-gray').toggleClass('order-img-up-green');
                orderImgJQ.children('div[indx=DESC]').toggleClass('order-img-down-gray').toggleClass('order-img-down-green');
            } else {
                orderTextJQ[0].setAttribute('sortIndx', this.getAttribute('sortIndx'));
                orderTextJQ[0].setAttribute('sortDir', 'DESC');
                var orderImgJQ = $('#toDoOrder div.order-img');
                orderImgJQ.children('div[indx=ASC]').removeClass('order-img-up-gray').removeClass('order-img-up-green');
                orderImgJQ.children('div[indx=DESC]').removeClass('order-img-down-gray').removeClass('order-img-down-green');
                orderImgJQ.children('div[indx=ASC]').addClass('order-img-up-gray');
                orderImgJQ.children('div[indx=DESC]').addClass('order-img-down-green');
                $('#toDoOrder div.order-text').text($(this).text());
            }
            $('#toDoOrder ul.order-list-ul li').removeClass('current');
            $(this).addClass('current');
            $('#toDoOrder ul.order-list-ul').slideUp({duration: 200});
            e.stopPropagation();
            searchToDo();
        });
    }

    /**
     *  查询测试问题
     */
    var searchToDo = function () {
        loadToDoList(1, toDoRPP, $('#toDoOrder div.order-text')[0].getAttribute('sortIndx'), $('#toDoOrder div.order-text')[0].getAttribute('sortDir'), toDoTestCaseSelect.val(), toDoBatchPlanSelect.val(), $('#toDoStyleSelect').val(), $('#toDoStatusSelect').val(), searchToDoInputVal);
    };

    /**
     * 查询测试问题
     * @param curPage
     * @param rowsPerPage
     * @param sortIndx
     * @param sortDir
     * @param testCaseId
     * @param status
     * @param searchText
     */
    function loadToDoList(curPage, rowsPerPage, sortIndx, sortDir, testCaseId, batchPlanId, style, status, searchText) {
        $.simpleAlert('正在加载...', 'loading', 'no', {model: false});
        awsui.ajax.request({
            url: "./jd",
            method: "POST",
            loading: false,
            alert: false,
            data: {
                sid: sid,
                cmd: "com.actionsoft.apps.addons.pat.query_toDo_list",
                curPage: curPage,
                rowsPerPage: rowsPerPage,
                sortIndx: sortIndx,
                sortDir: sortDir,
                testCaseId: testCaseId,
                style: style,
                status: status,
                searchText: searchText,
                processDefId: patCommonMod.processDefId,
                batchPlanId: batchPlanId
            },
            success: function (ro) {
                $.simpleAlert('close');
                if (ro.result === 'ok') {
                    loadToDoListCallback(ro);
                } else {
                    $.simpleAlert(ro.msg, ro.result);
                }
            }
        });
    }

    /**
     * 查询测试问题回调
     * @param ro
     */
    var loadToDoListCallback = function (ro) {
        //取消选中总的checkbox
        $('#toDoAllCB').check("option", "checked", false);
        //隐藏删除按钮
        $('#deleteToDoBtn').hide();
        var toDoListJQ = $('#toDoListDiv');
        //清空现有列表
        toDoListJQ.empty();
        //构建列表html
        var list = ro.data.list;
        for (var i = 0; i < list.length; i++) {
            var toDoModel = list[i];
            var returnObj = getToDoRowHtml(i, toDoModel);
            toDoListJQ.append(returnObj.html);
            //设置data
            toDoListJQ.children('.tr[toDoId=' + toDoModel.ID + ']').data({
                'toDoName': toDoModel.TODONAME, 'toDoStatus': toDoModel.STATUS,
                'batchPlanId': toDoModel.BATCHPLANID, 'planId': toDoModel.PLANID, 'planPathId': toDoModel.PLANPATHID
            });
        }
        bindToDoList();
        //构建分页
        if (ro.data.count > 0) {
            $('.content[index=toDo] .emptyList').hide();
            $('#toDoPaginationDiv').show();
            initToDoPagination(ro.data.count, ro.data.curPage);
        } else {
            $('.content[index=toDo] .emptyList').show();
            $('#toDoPaginationDiv').hide();
        }
        //替换tab上活动的toDo数目
        var toDoCountJQ = $('.wizard > .item[for=toDo] .toDoCount');
        toDoCountJQ.text(ro.data.activeToDoCount);
        if (ro.data.activeToDoCount !== 0) {
            toDoCountJQ.show();
        } else {
            toDoCountJQ.hide();
        }
    };

    /**
     * 初始化测试问题分页组件
     */
    function initToDoPagination(count, currentPage) {
        $("#toDoPaginationDiv").pagination(count, {
            pageLimit: toDoRPP,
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
                loadToDoList(pageNum, toDoRPP, $('#toDoOrder div.order-text')[0].getAttribute('sortIndx'), $('#toDoOrder div.order-text')[0].getAttribute('sortDir'), toDoTestCaseSelect.val(), toDoBatchPlanSelect.val(), $('#todoStatusSelect').val(), $('#toDoStyleSelect').val(), searchToDoInputVal);
            }
        });
    }

    /**
     * 生成测试问题行的html
     * @param i
     * @param toDoModel
     * @returns {{html: string}}
     */
    function getToDoRowHtml(i, toDoModel) {
        var html = '';
        html += '<div class="tr" toDoId="' + toDoModel.ID + '">';
        html += '   <div class="tdIndx">' + ((i === null || i === 'null') ? '' : (parseInt(i) + 1)) + '</div>';
        html += '   <div class="tdCB">';
        if (toDoModel.hasDeletePerm === true) {
            html += '<input class="awsui-checkbox" name="toDoCB" value="' + toDoModel.ID + '" type="checkbox">';
        }
        html += '</div>';
        html += '    <div class="' + (toDoModel.STATUS === 1 ? 'tdStatusEnable' : 'tdStatusUnable') + '">';
        html += '        <div class="ableToDo"';
        if (toDoModel.STATUS === 1) {
            html += ' title="点击关闭"';
        } else {
            html += ' title="点击激活"';
        }
        html += '        ></div>';
        html += '    </div>';
        html += '   <div class="tdName">';
        html += '       <div class="toDoName">';
        html += '           <div class="toDoNameText">' + toDoModel.TODONAME + '</div>';
        // html += '           <div class="toDoInfo"></div>';
        html += '       </div>';
        html += '       <div class="planName">' + toDoModel.PLANNAME + '</div>';
        html += '   </div>';
        html += '   <div class="desc">';
        html += '       <div class="nodeName">';
        html += toDoModel.nodeName;
        html += '       </div>';
        html += '       <div class="type">';
        html += toDoModel.type;
        html += '       </div>';
        html += '   </div>';
        html += '   <div class="tdOperate">';
        html += '       <div class="checkPlan" awsui-qtip="查看计划信息"></div>';
        html += '       <div class="remarks" title="查看备注" style="visibility: ' + (toDoModel.hasRemarks === true ? 'visible' : 'hidden') + ';"></div>';
        html += '       <div class="moreOpt">';
        html += '           <div class="optList none">';
        html += '               <ul>';
        html += '                   <li class="updateStatus">修改状态</li>';
        html += '                   <li class="updateName">修改名称</li>';
        html += '               </ul>';
        html += '           </div>';
        html += '       </div>';
        html += '   </div>';
        html += '    <div class="toDoDetailWrap">';
        html += '        <div class="detailHeader">';
        html += '            <div class="detailHeaderName" style="display: inline-block;">' + toDoModel.TODONAME + '</div>';
        // html += '            <div class="closeToDoDetail"></div>';
        html += '        </div>';
        html += '        <div class="toDoDetail">';
        html += '            <div class="detailTR" style="line-height: 30px;">';
        html += '                <div class="detailColumn1">创建</div>';
        html += '                <div class="detailColumn2">' + toDoModel.CREATEUSER + '&nbsp;&nbsp;&nbsp;&nbsp;' + toDoModel.CREATETIME + '</div>';
        html += '            </div>';
        html += '            <div class="detailTR" style="line-height: 30px;">';
        html += '                <div class="detailColumn1">来源</div>';
        html += '                <div class="detailColumn2">';
        if (toDoModel.STYLE === 0) {
            html += '自动生成';
        } else if (toDoModel.STYLE === 1) {
            html += '人工添加';
        }
        html += '                </div>';
        html += '            </div>';
        html += '        </div>';
        html += '    </div>';
        html += '</div>';
        return {html: html};
    }

    /**
     * 绑定测试问题列表各元素的事件
     */
    function bindToDoList() {
        $.each($('#toDoListDiv > .tr'), function () {
            bindToDoRow(this.getAttribute('toDoId'));
        });
    }

    /**
     * 绑定单个测试问题的事件
     */
    function bindToDoRow(toDoId) {
        var toDoRowJQ = $('#toDoListDiv > .tr[toDoId=' + toDoId + ']');
        toDoRowJQ.find('input[type=checkbox]').check();
        //绑定checkbox事件
        toDoRowJQ.find('input[name=toDoCB]').off('ifToggled').on('ifToggled', function () {
            toDoCBFlagSingle = true;
            /*选中行后改变背景色*/
            if ($(this).prop('checked')) {
                $(this).parents('.tr').css({'background-color': '#fafafa'})
            } else {
                $(this).parents('.tr').css({'background-color': ''})
            }
            //显示隐藏下载和删除按钮组
            var checkedCBCount = 0;
            $.each($('#toDoListDiv input[name=toDoCB]'), function () {
                if ($(this).prop('checked')) {
                    checkedCBCount++;
                }
            });
            if (checkedCBCount === 0) {//全未选中
                $('#deleteToDoBtn').hide();
            } else {
                $('#deleteToDoBtn').show();
            }
            if (!toDoCBFlag) {
                /*计算是否需要选中总checkbox*/
                if (checkedCBCount === 0) {//全未选中
                    $('#toDoAllCB').check("option", "checked", false)
                } else if (checkedCBCount === $('#toDoListDiv input[name=toDoCB]').length) {//全选中
                    $('#toDoAllCB').check("option", "checked", true);
                } else {//选中部分
                    $('#toDoAllCB').check("option", "checked", false)
                }
            }
            toDoCBFlagSingle = false;
        });
        //更多操作
        toDoRowJQ.find('.moreOpt').off('mouseenter').on('mouseenter', function () {//展示下拉列表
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
        toDoRowJQ.find('.moreOpt .updateStatus').off('mouseenter').on('mouseenter', function () {//修改三角背景色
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
        toDoRowJQ.find('.moreOpt .updateName').off('mouseenter').on('mouseenter', function () {//修改三角背景色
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
        var isShowFlag = true;//延迟若干毫秒再显示，防止鼠标经过误显示
        var isShowDown = true;
        //批计划summary信息
        toDoRowJQ.find('.toDoNameText').off('mouseenter').on('mouseenter', function (e) {
            var toDoNameText = $('#toDoListDiv > .tr[toDoId=' + toDoId + '] .toDoNameText');
            isShowFlag = true;
            setTimeout(function () {
                if (isShowFlag) {
                    //计算位置
                    var detailDiv = toDoNameText.parents('div.tdName').siblings('div.toDoDetailWrap');
                    if ((toDoNameText.offset().top + toDoNameText.outerHeight(true) + detailDiv.outerHeight(true)) + 20 > $(window).height()) {//触发了底部边界值
                        detailDiv.css({'top': toDoNameText.offset().top - detailDiv.height() - 12, 'left': toDoNameText.offset().left}).show('slide', {direction: 'down'}, 200);
                        isShowDown = false;
                    } else {
                        detailDiv.css({'top': toDoNameText.offset().top + toDoNameText.height(), 'left': toDoNameText.offset().left}).show('slide', {direction: 'up'}, 200);
                        isShowDown = true;
                    }
                    e.stopPropagation();
                }
            }, 150);
        });
        toDoRowJQ.find('.toDoNameText').off('mouseleave').on('mouseleave', function () {
            if (isShowDown) {
                $(this).parents('div.tr:first').find('div.toDoDetailWrap:first').hide('slide', {direction: 'up'}, 200);
            } else {
                $(this).parents('div.tr:first').find('div.toDoDetailWrap:first').hide('slide', {direction: 'down'}, 200);
            }
            isShowFlag = false;
        });
        //点击状态图标修改状态
        toDoRowJQ.find('.ableToDo').off('click').on('click', function () {
            updateToDoStatusDialog(toDoId);
        });
        //修改状态
        toDoRowJQ.find('.moreOpt .updateStatus').off('click').on('click', function () {
            updateToDoStatusDialog(toDoId);
        });
        //修改名称
        toDoRowJQ.find('.moreOpt .updateName').off('click').on('click', function () {
            $('#toDoName1').val($('#toDoListDiv > .tr[toDoId=' + toDoId + ']').data('toDoName'));
            $("#updateToDoName").dialog({
                title: '修改测试问题名称',
                buttons: [
                    {
                        text: '确定', cls: "blue", handler: function () {
                        updateToDoName(toDoId);
                    }
                    },
                    {
                        text: '取消', handler: function () {
                        $("#updateToDoName").dialog('close');
                    }
                    }
                ]
            });
        });
        //查看计划
        toDoRowJQ.find('.checkPlan').off('click').on('click', function () {
            var toDoRowJQ = $('#toDoListDiv > .tr[toDoId=' + toDoId + ']');
            var batchPlanId = toDoRowJQ.data('batchPlanId');
            var planId = toDoRowJQ.data('planId');
            var planPathId = toDoRowJQ.data('planPathId');
            var batchPlanRowJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + ']');
            if (batchPlanRowJQ.length > 0) {//该批计划存在于列表中
                //打开批计划tab
                $('.wizard .item[for=batchPlan]').trigger('click');
                var packUpJQ = $('.content[index=batchPlan] .planList:visible .pack-up');
                if (packUpJQ.length > 0) {
                    //隐藏打开的旧的planList
                    $('.content[index=batchPlan] .planList:visible .pack-up').trigger('click', {
                        callback: function () {
                            //打开新的planList
                            batchPlanRowJQ.children('.tdOperate').children('.run').trigger('click', {planId: planId, planPathId: planPathId});
                        }
                    });
                } else {
                    //打开新的planList
                    batchPlanRowJQ.children('.tdOperate').children('.run').trigger('click', {planId: planId, planPathId: planPathId});
                }
            } else {
                $.simpleAlert('正在查询计划...', 'loading', 'no', {model: false});
                awsui.ajax.request({
                    url: "./jd",
                    method: "POST",
                    loading: false,
                    alert: false,
                    data: {
                        sid: sid,
                        cmd: "com.actionsoft.apps.addons.pat.get_to_do_batch_plan",
                        toDoId: toDoId
                    },
                    success: function (ro) {
                        $.simpleAlert('close');
                        if (ro.result === 'ok') {
                            var batchPlanJO = ro.data.batchPlanJO;
                            testPlanMod.toDoBatchPlanCallback(batchPlanJO, {planId: planId, planPathId: planPathId});
                        } else {
                            $.simpleAlert(ro.msg, ro.result);
                        }
                    }
                });
            }
        });
        //查看备注
        toDoRowJQ.find('.remarks').off('click').on('click', function () {
            //备注
            $.simpleAlert('正在查询备注...', 'loading', 'no', {model: false});
            awsui.ajax.request({
                url: "./jd",
                method: "POST",
                loading: false,
                alert: false,
                data: {
                    sid: sid,
                    cmd: "com.actionsoft.apps.addons.pat.query_to_do_remarks",
                    toDoId: toDoId
                },
                success: function (ro) {
                    $.simpleAlert('close');
                    if (ro.result === 'ok') {
                        var list = ro.data.list;
                        var html = '';
                        for (var j = 0; j < list.length; j++) {
                            var toDoRemarksModel = list[j];
                            html += '<div class="remarks-row">';
                            html += '   <div class="remarks-text">';
                            html += '   <span class="text">';
                            html += toDoRemarksModel.REMARKS;
                            html += '     </span>';
                            html += '</br>';
                            html += '   <span class="author">';
                            html += toDoRemarksModel.CREATEUSER + '    ' + toDoRemarksModel.CREATETIME;
                            html += '     </span>';
                            html += '   </div>';
                            html += '   <div class="remarks-style">';
                            if (toDoRemarksModel.STYLE === 1) {
                                html += '关闭测试问题';
                            } else if (toDoRemarksModel.STYLE === 2) {
                                html += '激活测试问题';
                            } else if (toDoRemarksModel.STYLE === 3) {
                            }
                            html += '   </div>';
                            html += '</div>';
                        }
                        var toDoRemarksDialogJQ = $('#toDoRemarksDialog');
                        toDoRemarksDialogJQ.find('.dlg-content').html(html);
                        toDoRemarksDialogJQ.dialog({
                            title: '备注',
                            onClose: function () {
                                toDoRemarksDialogJQ.find('.dlg-content').empty();
                            }
                        });
                    } else {
                        $.simpleAlert(ro.msg, ro.result);
                    }
                }
            });
        });
    }

    /**
     * 修改名称
     * @param toDoId
     */
    function updateToDoName(toDoId) {
        var toDoName1 = $('#toDoName1').val();
        if ($.trim(toDoName1) === '') {
            $.simpleAlert('[名称]不能为空');
            $('#toDoName1').focus();
            return;
        }
        awsui.ajax.request({
            url: "./jd",
            method: "POST",
            loading: true,
            alert: false,
            data: {
                sid: sid,
                cmd: "com.actionsoft.apps.addons.pat.update_to_do_name",
                toDoId: toDoId,
                toDoName: toDoName1
            },
            success: function (ro) {
                if (ro.result === 'ok') {
                    $("#updateToDoName").dialog('close');
                    $.simpleAlert('修改成功', ro.result);
                    //更新页面上显示的测试问题名称和描述、以及data中的数据
                    var toDoRowJQ = $('#toDoListDiv > .tr[toDoId=' + toDoId + ']');
                    toDoRowJQ.find('.tdName .toDoNameText').text(toDoName1);
                    toDoRowJQ.find('.toDoDetailWrap .detailHeader .detailHeaderName').text(toDoName1);
                    toDoRowJQ.data('toDoName', toDoName1);
                } else {
                    $.simpleAlert(ro.msg, ro.result);
                }
            }
        });
    }

    /**
     * 打开修改ToDo状态的dialog
     */
    var toDoStatusSB;

    function updateToDoStatusDialog(toDoId) {
        if (!toDoStatusSB) {
            toDoStatusSB = $('#toDoStatusSB').switchButton({
                ontext: "活动",
                offtext: "关闭",
                swheight: 25
            });
        }
        var toDoStatusI = $('#toDoListDiv > .tr[toDoId=' + toDoId + ']').data('toDoStatus');
        if (toDoStatusI === 0) {
            toDoStatusSB.changeStatus(false);
        } else if (toDoStatusI === 1) {
            toDoStatusSB.changeStatus(true);
        } else {
            $.simpleAlert('测试问题状态错误', 'error');
            return;
        }
        $("#updateToDoStatus").dialog({
            title: '修改测试问题状态',
            buttons: [
                {
                    text: '确定', cls: "blue", handler: function () {
                    updateToDoStatus(toDoId);
                }
                },
                {
                    text: '取消', handler: function () {
                    $("#updateToDoStatus").dialog('close');
                }
                }
            ],
            onClose: function () {
                $('#toDoRemarks').val('');
            }
        });
    }

    /**
     * 修改测试问题状态
     * @param toDoId
     */
    function updateToDoStatus(toDoId) {
        var toDoRemarks = $('#toDoRemarks').val();
        if ($.trim(toDoRemarks) === '') {
            $.simpleAlert('[备注]不能为空');
            $('#toDoRemarks').focus();
            return;
        }
        var toDoStatusSBVal = $("#toDoStatusSB")[0].checked;
        awsui.ajax.request({
            url: "./jd",
            method: "POST",
            loading: false,
            alert: false,
            data: {
                sid: sid,
                cmd: "com.actionsoft.apps.addons.pat.update_to_do_status",
                toDoId: toDoId,
                toDoStatus: toDoStatusSBVal,
                toDoRemarks: toDoRemarks
            },
            success: function (ro) {
                if (ro.result === 'ok') {
                    $("#updateToDoStatus").dialog('close');
                    $.simpleAlert('更新成功', ro.result);
                    var toDoRowJQ = $('#toDoListDiv > .tr[toDoId=' + toDoId + ']');
                    //修改测试问题行的显示状态
                    if (toDoStatusSBVal) {
                        toDoRowJQ.find('.tdStatusUnable').addClass('tdStatusEnable').removeClass('tdStatusUnable');
                        toDoRowJQ.find('div .ableToDo')[0].setAttribute('title', '点击关闭');
                    } else {
                        toDoRowJQ.find('.tdStatusEnable').addClass('tdStatusUnable').removeClass('tdStatusEnable');
                        toDoRowJQ.find('div .ableToDo')[0].setAttribute('title', '点击激活');
                    }
                    //显示查看备注按钮
                    toDoRowJQ.children('.tdOperate').children('.remarks').css('visibility', 'visible');
                    //修改data之前，获取状态是否改变，修改tab上的活动toDo数量
                    var toDoCountJQ = $('.wizard > .item[for=toDo] .toDoCount');
                    var toDoCount = parseInt(toDoCountJQ.text());
                    if (toDoRowJQ.data('toDoStatus') === 1 && toDoStatusSBVal === false) {
                        toDoCount -= 1;
                    } else if (toDoRowJQ.data('toDoStatus') === 0 && toDoStatusSBVal === true) {
                        toDoCount += 1;
                    }
                    toDoCountJQ.text(toDoCount);
                    if (toDoCount !== 0) {
                        toDoCountJQ.show();
                    } else {
                        toDoCountJQ.hide();
                    }
                    //修改data
                    toDoRowJQ.data('toDoStatus', toDoStatusSBVal ? 1 : 0);
                } else {
                    $.simpleAlert(ro.msg, ro.result);
                }
            }
        });
    }

    /**
     * 删除测试问题
     */
    function deleteToDo() {
        var toDoCB = $('input[name=toDoCB]:checked');
        if (toDoCB.length === 0) {
            $.simpleAlert('请选择要删除的ToDo', 'error');
            return;
        }
        $.confirm({
            title: '请确认',
            content: '确认删除测试问题吗？',
            onConfirm: function () {
                var toDoIdStr = JSON.stringify(toDoCB.map(function () {
                    return this.value;
                }).get());
                $.simpleAlert('正在删除测试问题...', 'loading', 'no', {model: false});
                awsui.ajax.request({
                    url: "./jd",
                    method: "POST",
                    loading: false,
                    alert: false,
                    data: {
                        sid: sid,
                        cmd: "com.actionsoft.apps.addons.pat.delete_to_do",
                        toDoIdStr: toDoIdStr
                    },
                    success: function (ro) {
                        $.simpleAlert('close');
                        if (ro.result === 'ok') {
                            $.simpleAlert('删除成功', ro.result);
                        } else {
                            $.simpleAlert(ro.msg, ro.result);
                        }
                        //刷新列表，因为删除失败的状态不完全正确，可能删除成功一部分，所以刷新代码在ok状态的逻辑外
                        searchToDo();
                        //刷新tab上的活动问题数量
                        getActiveToDoCount();
                    }
                });
            },
            onCancel: function () {
            }
        });
    }

    /**
     * 获取活动的测试问题数量
     */
    var getActiveToDoCount = function () {
        awsui.ajax.request({
            url: "./jd",
            method: "POST",
            loading: false,
            alert: false,
            data: {
                sid: sid,
                cmd: "com.actionsoft.apps.addons.pat.get_active_to_do_count",
                processDefId: patCommonMod.processDefId
            },
            success: function (ro) {
                if (ro.result === 'ok') {
                    //替换tab上活动的toDo数目
                    var toDoCountJQ = $('.wizard > .item[for=toDo] .toDoCount');
                    toDoCountJQ.text(ro.data.activeToDoCount);
                    if (ro.data.activeToDoCount !== 0) {
                        toDoCountJQ.show();
                    } else {
                        toDoCountJQ.hide();
                    }
                } else {
                    $.simpleAlert(ro.msg, ro.result);
                }
            }
        });
    };
    //模块返回object
    return {
        isToDoTabInit: isToDoTabInit,
        initToDoTab: initToDoTab,
        searchToDo: searchToDo,
        getActiveToDoCount: getActiveToDoCount,
        loadToDoListCallback: loadToDoListCallback
    }
})();