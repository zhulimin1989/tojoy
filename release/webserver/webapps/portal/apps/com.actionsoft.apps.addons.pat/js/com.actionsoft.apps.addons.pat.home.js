(function () {
    $(function () {
        //页面加载立即请求数据，然后渲染页面，减少用户等待时间
        testCaseMod.loadTestCaseList('', 1, testCaseRPP, "EXECUTETIME", "DESC", "", "all", JSON.stringify([]), '');
        init();
    });
    var isTestMax = false;
    var testOriginalHeight = 0;

    function init() {
        /*导航菜单*/
        initNav();
        /*初始化测试用例tab*/
        testCaseMod.initTestCaseTab();
        //按ESC键收起计划列表
        $(document).off('keyup.patPlan').on('keyup.patPlan', function (e) {
            if (e.which === 27) {
                if ($('.wizard .item[for=batchPlan]').hasClass('current')) {
                    var planListJQ = $('.content[index=batchPlan] .planList:visible');
                    if (planListJQ.length) {
                        //收起计划列表
                        planListJQ.find('.pack-up').click();
                    }
                }
                //隐藏添加测试问题的popbox
                $('#addToDoPopbox').popbox('close');
            }
        });
        //容器工具
        if (patCommonMod.processDefId) {
            var containerToolsJQ = $('#container-tools');
            containerToolsJQ.find('.close').off('click.pat').on('click.pat', function () {
                parent.$('#testCaseContainer').toggle();
                try {
                    parent.closeTest();
                } catch (e) {
                }
            });
            containerToolsJQ.find('.maximize').off('click.pat').on('click.pat', function () {
                var testCaseContainerJQ = parent.$('#testCaseContainer');
                if (!isTestMax) {
                    testOriginalHeight = testCaseContainerJQ.height();
                    testCaseContainerJQ.css('height', parent.BpmnUI.maxTestHeight);
                    $(this).addClass('revert');
                    isTestMax = true;
                } else {
                    testCaseContainerJQ.css('height', testOriginalHeight);
                    $(this).removeClass('revert');
                    isTestMax = false;
                }
            });
        } else {//非设计器环境不显示工具
            $('#container-tools').remove();
            $('#downloadTemplateBtn').css('margin-right', '16px');
        }
    }

    /**
     * 初始化导航菜单
     */
    function initNav() {
        var itemMap = {};
        itemMap.testCase = 0, itemMap.batchPlan = 1, itemMap.report = 2, itemMap.toDo = 3;
        $('.wizard .item').off('click').on('click', function (e, data) {
            var currentWizardJQ = $('.wizard .item.current');
            var currentWizardJQFor = currentWizardJQ[0].getAttribute('for');
            var thisJQFor = this.getAttribute('for');
            if (thisJQFor !== currentWizardJQFor) {
                var direction = itemMap[this.getAttribute('for')] - itemMap[currentWizardJQFor] > 0 ? 'down' : 'up';//方向
                //此hide的effect会引起scrollbar滚动到最上方，此处先获取到原始位置，在show的effect的callback里设置scrollTop
                var currentContentJQ = $('.content[index=' + currentWizardJQFor + ']');
                var hideScrollTop = currentContentJQ.find('.list .body').scrollTop();
                currentContentJQ.data('hideScrollTop', hideScrollTop);
                if (currentWizardJQFor === 'batchPlan') {
                    var packUpJQ = $('.content[index=batchPlan] .planList:visible .planContent');
                    if (packUpJQ.length) {//如果当前是批计划tab，打开了planList，记录位置
                        currentContentJQ.data('hideScrollTopPlanList', packUpJQ.scrollTop());
                    } else {
                        currentContentJQ.data('hideScrollTopPlanList', 0);
                    }
                }

                currentContentJQ.hide('slide', {direction: direction === 'up' ? 'down' : 'up'}, 500);
                currentWizardJQ.removeClass('current');
                $(this).addClass('current');
                $('.content[index=' + thisJQFor + ']').show('slide', {direction: direction}, 500, function () {
                    var hideScrollTop1 = $(this).data('hideScrollTop');
                    if (hideScrollTop1) {
                        $(this).children('.list').children('.body').scrollTop(hideScrollTop1);
                    }
                    if (thisJQFor === 'batchPlan') {
                        var hideScrollTopPlanList = $(this).data('hideScrollTopPlanList');
                        var packUpJQ = $('.content[index=batchPlan] .planList:visible .planContent');
                        packUpJQ.scrollTop(hideScrollTopPlanList);
                    }
                });
                //切换container工具按钮位置
                $('#container-tools').prependTo($('.content[index=' + thisJQFor + ']'));

                if (thisJQFor === 'batchPlan' && !testPlanMod.isPlanTabInit) {//初始化计划tab
                    testPlanMod.initBatchPlanTab(data);
                } else if (thisJQFor === 'report' && !testReportMod.isReportTabInit) {//初始化测试报告的tab
                    testReportMod.initReportTab(data);
                } else if (thisJQFor === 'toDo' && !testToDoMod.isToDoTabInit) {//初始化ToDo的tab
                    testToDoMod.initToDoTab(data);
                }
            }
        });
        //如果测试问题的个数不为0，则显示
        var toDoCountJQ = $('.toDoCount');
        var toDoCount = toDoCountJQ.text();
        if (toDoCount !== '0') {
            toDoCountJQ.show();
        }
    }
})();