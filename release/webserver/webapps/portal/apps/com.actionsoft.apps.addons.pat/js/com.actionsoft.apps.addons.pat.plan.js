/**
 * 测试计划module
 */
var testPlanMod = (function () {
	var isPlanStartUserInit = false;//启动人address是否初始化
	var isPlanTabInit = false;//计划的tab是否初始化
	var batchPlanCBFlag = false;//防止单个checkbox重复触发
	var batchPlanCBFlagSingle = false;//防止总checkbox重复触发
	var planTestCaseSelect;
	var searchBPInputVal = '';
	/**
	 * 初始化批计划tab
	 */
	var initBatchPlanTab = function (data) {
		//测试用例select2
		planTestCaseSelect = $("#planTestCaseSelect").select2({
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
		planTestCaseSelect.off('change.pat').on('change.pat', function () {
			searchBatchPlan();
		});
		//对齐
		$('#batchPlanStatusSelect,#reExecuteSelect,#batchPlanEndStyleSelect').parent('span.awsui-select-span').css('vertical-align', 'middle')
			.end().prev('span.awsui-select-text').css({'height': '20px', 'line-height': '20px'});
		$('#searchPlanInput').css({'height': '18px'});
		//执行状态为未执行时，将执行次数重置
		$('#batchPlanStatusSelect').off('change.pat').on('change.pat', function () {
			if ($(this).val() === '2') {
				$('#reExecuteSelect').customSelect('');
			}
			searchBatchPlan();
		});
		$('#reExecuteSelect').off('change.pat').on('change.pat', function () {
			searchBatchPlan();
		});
		$('#batchPlanEndStyleSelect').off('change.pat').on('change.pat', function () {
			searchBatchPlan();
		});
		// 模糊查询input
		var searchPlanInputJQ = $('#searchPlanInput');
		searchPlanInputJQ.buttonedit({
			onClick: function () {
				searchBPInputVal = $('#searchPlanInput').val();
				searchBatchPlan();
			}
		});
		searchPlanInputJQ.next('span.awsui-buttonedit-search').css({'border-left': 0, 'background-color': '#ffffff', 'top': '2px'});//buttonEdit的样式
		searchPlanInputJQ.off('keypress').on('keypress', function (e) {
			if (e.which === 13) {
				searchBPInputVal = $('#searchPlanInput').val();
				searchBatchPlan();
			}
		});
		//刷新按钮
		$('div.content[index=batchPlan] > .head > .refreshImg').off('click').on('click', searchBatchPlan);
		//批计划排序
		initBatchPlanOrder();
		if (data && data.testCaseId) {//如果来自测试用例
			$("#planTestCaseSelect").append($('<option selected>' + data.testCaseName + '</option>').val(data.testCaseId)).trigger('change');
		} else {
			//来自测试问题的回调
			if (data && data.toDoCallback) {//如果来自测试问题
				//初始化列表数据
				searchBatchPlan(data.toDoCallback);
			} else {
				//初始化列表数据
				searchBatchPlan();
			}
		}
		//批计划总的checkbox事件和样式
		initBatchPlanAllCB();
		//增加计划的地址簿
		$('#addPlanUserHidden').address({
			inDialog: true,
			isAdvMode: true,
			filter: {
				addressSetting: {
					choiceType: 'multiple',
					itemDisplayType: 'name'
				},
				sourceField: 'DEPTID,ROLEID,USERNAMEALIAS',
				targetField: 'addPlanUserDeptIdHidden,addPlanUserRoleIdHidden,addPlanUserHidden'
			}
		});
		$('#addPlanUserHidden').parent('span').hide();
		//删除批计划
		$('#deleteBatchPlanBtn').off('click').on('click', function () {
			deleteBatchPlanConfirm();
		});
		//标记为已经初始化
		testPlanMod.isPlanTabInit = true;
	};
	
	/**
	 * 批计划总的checkbox事件和样式
	 */
	function initBatchPlanAllCB() {
		$('#batchPlanAllCB').parent('div').css({'margin-left': '25px', 'top': '5px', 'height': '26px'})
			.end().off('ifToggled').on('ifToggled', function () {
			if (!batchPlanCBFlagSingle) {
				batchPlanCBFlag = true;
				if ($(this).prop('checked')) {
					$('#batchPlanListDiv input[name=batchPlanCB]').check("option", "checked", true);
				} else {
					$('#batchPlanListDiv input[name=batchPlanCB]').check("option", "checked", false);
				}
				batchPlanCBFlag = false;
			}
		});
	}
	
	/**
	 * 批计划排序
	 */
	function initBatchPlanOrder() {
		var isShowFlag = true;//延迟若干毫秒再显示，防止鼠标经过误显示
		// 绑定排序下拉列表的事件
		$('#batchPlanOrder').off('mouseenter').on('mouseenter', function () {
			isShowFlag = true;
			setTimeout(function () {
				if (isShowFlag) {
					$('#batchPlanOrder .order-list-ul').slideDown({duration: 200});
				}
			}, 150);
		}).off('mouseleave').on('mouseleave', function () {
			isShowFlag = false;
			$('#batchPlanOrder .order-list-ul').slideUp({duration: 200});
		}).off('click').on('click', function () {// 绑定排序的事件
			var orderTextJQ = $('#batchPlanOrder div.order-text');
			var currSortDir = orderTextJQ[0].getAttribute('sortDir');
			if (currSortDir === "DESC") {
				orderTextJQ[0].setAttribute('sortDir', 'ASC');
			} else if (currSortDir === "ASC") {
				orderTextJQ[0].setAttribute('sortDir', 'DESC');
			}
			var orderImgJQ = $('#batchPlanOrder div.order-img');
			orderImgJQ.children('div[indx=ASC]').toggleClass('order-img-up-gray').toggleClass('order-img-up-green')
				.end().children('div[indx=DESC]').toggleClass('order-img-down-gray').toggleClass('order-img-down-green');
			searchBatchPlan();
		});
		$('#batchPlanOrder ul.order-list-ul li').off('click').on('click', function (e) {
			var orderTextJQ = $('#batchPlanOrder div.order-text');
			var currSortIndx = orderTextJQ[0].getAttribute('sortIndx');
			var currSortDir = orderTextJQ[0].getAttribute('sortDir');
			var orderImgJQ = $('#batchPlanOrder div.order-img');
			if (currSortIndx === this.getAttribute('sortIndx')) {
				if (currSortDir === "DESC") {
					orderTextJQ[0].setAttribute('sortDir', 'ASC');
				} else if (currSortDir === "ASC") {
					orderTextJQ[0].setAttribute('sortDir', 'DESC');
				}
				orderImgJQ.children('div[indx=ASC]').toggleClass('order-img-up-gray').toggleClass('order-img-up-green')
					.end().children('div[indx=DESC]').toggleClass('order-img-down-gray').toggleClass('order-img-down-green');
			} else {
				orderTextJQ[0].setAttribute('sortIndx', this.getAttribute('sortIndx'));
				orderTextJQ[0].setAttribute('sortDir', 'DESC');
				orderImgJQ.children('div[indx=ASC]').removeClass('order-img-up-gray').removeClass('order-img-up-green')
					.end().children('div[indx=DESC]').removeClass('order-img-down-gray').removeClass('order-img-down-green')
					.end().children('div[indx=ASC]').addClass('order-img-up-gray')
					.end().children('div[indx=DESC]').addClass('order-img-down-green');
				orderTextJQ.text($(this).text());
			}
			var orderListULJQ = $('#batchPlanOrder ul.order-list-ul');
			orderListULJQ.find('li').removeClass('current');
			$(this).addClass('current');
			orderListULJQ.slideUp({duration: 200});
			e.stopPropagation();
			searchBatchPlan();
		});
	}
	
	/**
	 * 组合页面查询条件——查询批计划
	 */
	var searchBatchPlan = function (callback) {
		loadBatchPlanList(1, batchPlanRPP, $('#batchPlanOrder div.order-text')[0].getAttribute('sortIndx'), $('#batchPlanOrder div.order-text')[0].getAttribute('sortDir'), planTestCaseSelect.val(), $('#batchPlanStatusSelect').val(), $('#reExecuteSelect').val(), $('#batchPlanEndStyleSelect').val(), searchBPInputVal, callback);
	};
	
	/**
	 * 加载批计划数据
	 * @param curPage
	 * @param rowsPerPage
	 * @param sortIndx
	 * @param sortDir
	 * @param searchText
	 */
	function loadBatchPlanList(curPage, rowsPerPage, sortIndx, sortDir, testCaseId, executeStatus, isReExecuted, endStyle, searchText, callback) {
		$.simpleAlert('正在加载...', 'loading', 'no', {model: false});
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			loading: false,
			alert: false,
			data: {
				sid: sid,
				cmd: "com.actionsoft.apps.addons.pat.batch_plan_list",
				curPage: curPage,
				rowsPerPage: rowsPerPage,
				sortIndx: sortIndx,
				sortDir: sortDir,
				testCaseId: testCaseId,
				executeStatus: executeStatus,
				isReExecuted: isReExecuted,
				endStyle: endStyle,
				searchText: searchText,
				processDefId: patCommonMod.processDefId
			},
			success: function (ro) {
				$.simpleAlert('close');
				if (ro.result === 'ok') {
					//取消选中总的checkbox
					$('#batchPlanAllCB').check("option", "checked", false);
					//隐藏删除按钮
					$('#deleteBatchPlanBtn').hide();
					var batchPlanListJQ = $('#batchPlanListDiv');
					//清空现有列表
					batchPlanListJQ.empty();
					//构建列表html
					var list = ro.data.list;
					for (var i = 0; i < list.length; i++) {
						var batchPlanModel = list[i];
						var returnObj = getBatchPlanRowHtml(i, batchPlanModel);
						batchPlanListJQ.append(returnObj.html);
						//设置data
						batchPlanListJQ.children('.tr[batchPlanId=' + batchPlanModel.ID + ']').data({
							'batchPlanName': batchPlanModel.BATCHPLANNAME,
							'batchPlanStatus': batchPlanModel.BATCHPLANSTATUS
						});
					}
					bindBatchPlanList();
					//构建分页
					if (ro.data.count > 0) {
						$('.content[index=batchPlan] .emptyList').hide();
						$('#planPaginationDiv').show();
						initBPPagination(ro.data.count, ro.data.curPage);
					} else {
						$('.content[index=batchPlan] .emptyList').show();
						$('#planPaginationDiv').hide();
					}
					if (callback) {
						callback();
					}
				} else {
					$.simpleAlert(ro.msg, ro.result);
				}
			}
		});
	}
	
	/**
	 * 初始化批计划分页组件
	 */
	function initBPPagination(count, currentPage) {
		$("#planPaginationDiv").pagination(count, {
			pageLimit: batchPlanRPP,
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
				loadBatchPlanList(pageNum, batchPlanRPP, $('#batchPlanOrder div.order-text')[0].getAttribute('sortIndx'), $('#batchPlanOrder div.order-text')[0].getAttribute('sortDir'), planTestCaseSelect.val(), $('#batchPlanStatusSelect').val(), $('#reExecuteSelect').val(), $('#batchPlanEndStyleSelect').val(), searchBPInputVal);
			}
		});
	}
	
	/**
	 * 生成批计划行的html
	 * @param i
	 * @param batchPlanModel
	 * @param isTest 是否是测试时获取，测试时获取用于替换，所以不返回planList信息和tr信息
	 * @returns {{html: string}}
	 */
	function getBatchPlanRowHtml(i, batchPlanModel, isTest) {
		var html = '';
		if (!isTest) {
			html += '<div class="tr" batchPlanId="' + batchPlanModel.ID + '" testCaseId="' + batchPlanModel.TESTCASEID + '">';
		}
		html += '   <div class="tdIndx">' + ((i === null || i === 'null') ? '' : (parseInt(i) + 1)) + '</div>';
		html += '   <div class="tdCB">';
		if (batchPlanModel.hasDeletePerm === true) {
			html += '<input class="awsui-checkbox" name="batchPlanCB" value="' + batchPlanModel.ID + '" type="checkbox">';
		}
		html += '</div>';
		html += '   <div class="tdName">';
		html += '       <div class="batchPlanName">';
		html += '           <div class="batchPlanNameText">' + batchPlanModel.BATCHPLANNAME + '</div>';
		// html += '           <div class="batchPlanInfo"></div>';
		html += '       </div>';
		html += '       <div class="testCaseName">' + batchPlanModel.TESTCASENAME + '</div>';
		html += '   </div>';
		html += '   <div class="tdStatus">';
		if (batchPlanModel.BATCHPLANSTATUS === 0) {
			html += '       <div class="status failure">测试未通过</div>';
			if (batchPlanModel.ENDSTYLE === 0) {
				html += '       <div class="endStyle unfinished">未结束</div>';
			} else if (batchPlanModel.ENDSTYLE === 1) {
				html += '       <div class="endStyle nature">正常结束</div>';
			} else if (batchPlanModel.ENDSTYLE === 2) {
				html += '       <div class="endStyle manual">手动结束</div>';
			} else if (batchPlanModel.ENDSTYLE === 3) {
				html += '       <div class="endStyle exception">出错结束</div>';
			}
		} else if (batchPlanModel.BATCHPLANSTATUS === 1) {
			html += '       <div class="status success">测试通过</div>';
			if (batchPlanModel.ENDSTYLE === 2) {
				html += '       <div class="endStyle manual">手动结束</div>';
			} else if (batchPlanModel.ENDSTYLE === 3) {
				html += '       <div class="endStyle exception">出错结束</div>';
			}
		} else if (batchPlanModel.BATCHPLANSTATUS === 2) {
			html += '       <div class="status un-execute">未测试</div>';
		}
		html += '   </div>';
		html += '   <div class="tdTime">';
		if (batchPlanModel.STARTTIME) {
			html += '       <div class="startTime">' + batchPlanModel.STARTTIME + '</div>';
			html += '       <div class="createUser">' + batchPlanModel.TESTUSER + '</div>';
		}
		html += '   </div>';
		html += '   <div class="tdOperate">';
		html += '        <div class="run" title="运行"></div>';
		html += '        <div class="report" title="查看测试报告"></div>';
		html += '        <div class="toDo" title="查看测试问题"></div>';
		html += '       <div class="remarks" title="查看备注" style="visibility: ' + (batchPlanModel.hasRemarks === true ? 'visible' : 'hidden') + ';"></div>';
		html += '       <div class="moreOpt">';
		html += '           <div class="optList none">';
		html += '               <ul>';
		html += '                   <li class="genReport">生成测试报告</li>';
		html += '                   <li class="updateStatus">修改状态</li>';
		html += '                   <li class="updateName">修改名称</li>';
		html += '               </ul>';
		html += '           </div>';
		html += '       </div>';
		html += '   </div>';
		html += '    <div class="batchPlanDetailWrap">';
		html += '        <div class="detailHeader">';
		html += '            <div style="display: inline-block;" class="detailHeaderName">' + batchPlanModel.BATCHPLANNAME + '</div>';
		// html += '            <div class="closeBatchPlanDetail"></div>';
		html += '        </div>';
		html += '        <div class="batchPlanDetail">';
		html += '            <div class="detailTR" style="line-height: 30px;">';
		html += '                <div class="detailColumn1">创建</div>';
		html += '                <div class="detailColumn2">' + batchPlanModel.CREATEUSER + '&nbsp;&nbsp;&nbsp;&nbsp;' + batchPlanModel.CREATETIME + '</div>';
		html += '            </div>';
		html += '        </div>';
		html += '    </div>';
		if (!isTest) {
			html += '   <div class="planList">';
			html += '       <div class="planContent">';
			html += '           <div class="table">';
			html += '           </div>';
			html += '           <div class="emptyList" style="display: none;">';
			html += '                 <div class="emptyListText">';
			html += '                     <div style="margin-top: 180px;" class="planSearch">没有测试计划</div>';
			if (batchPlanModel.BATCHPLANSTATUS === 2) {//未测试才提示新建
				// html += '                     <div style="margin-top: 7px;">请&nbsp;改变查询条件&nbsp;或点击&nbsp;<a href="javascript:" onclick="document.getElementById(\'add-plan\').click()" style="">增加计划</a>&nbsp;按钮新建</div>';
			}
			html += '                 </div>';
			html += '           </div>';
			html += '       </div>';
			html += '       <div class="toolbar">';
			html += '           <div class="tool-button condition" title="查询">';
			html += '               <div class="conditionWrap">';
			html += '                   <table class="awsui-ux" width="100%" cellspacing="3" cellpadding="0" style="font-size:13px;">';
			html += '                       <colgroup>';
			html += '                           <col class="awsui-ux-title" style="width: 80px;">';
			html += '                           <col style="width: 100%;">';
			html += '                       </colgroup>';
			html += '                       <tbody>';
			html += '                           <tr>';
			html += '                               <td style="height: 36px;">状态</td>';
			html += '                               <td>';
			html += '                                   <select name="planStatusSelect" style="width:270px">';
			html += '                                       <option value="">全部</option>';
			html += '                                       <option value="1">测试通过</option>';
			html += '                                       <option value="0">测试未通过</option>';
			html += '                                       <option value="2">未测试</option>';
			html += '                                   </select>';
			html += '                               </td>';
			html += '                           </tr>';
			html += '                           <tr>';
			html += '                               <td style="height: 36px;">启动人</td>';
			html += '                               <td>';
			html += '                                   <select name="planStartUserSelect"  style="width:270px"></select>';
			html += '                               </td>';
			html += '                           </tr>';
			html += '                           <tr>';
			html += '                               <td style="height: 36px;">测试问题</td>';
			html += '                               <td>';
			html += '                                   <select name="hasToDoSelect" style="width:270px">';
			html += '                                       <option value="">全部</option>';
			html += '                                       <option value="1">包含</option>';
			html += '                                       <option value="2">包含活动的</option>';
			html += '                                       <option value="3">包含关闭的</option>';
			html += '                                       <option value="0">不包含</option>';
			html += '                                   </select>';
			html += '                               </td>';
			html += '                           </tr>';
			html += '                           <tr>';
			html += '                               <td style="height: 36px;">名称</td>';
			html += '                               <td>';
			html += '                                   <select name="planNameSelect"  style="width:270px"></select>';
			html += '                               </td>';
			html += '                           </tr>';
			html += '                           <tr>';
			html += '                               <td style="height: 36px;"></td>';
			html += '                               <td style="    text-align: right;">';
			html += '                                   <button type="button" name="resetPlanConditionBtn" class="button" style="margin-right:1px;">清空条件</button>';
			html += '                               </td>';
			html += '                           </tr>';
			html += '                       </tbody>';
			html += '                   </table>';
			html += '               </div>';
			html += '             </div>';
			html += '           <div class="tool-button pack-up" title="收起面板"></div>';
			if (batchPlanModel.BATCHPLANSTATUS !== 2) {//已经执行过测试
				if (testable) {
					html += '           <div class="tool-button rerun" title="重新测试"></div>';
					html += '           <div class="tool-button terminate gray" title="停止测试"></div>';
				} else {
					html += '           <div class="tool-button start gray" title="测试所有计划</br>(只允许在TEST、DEV和QAS的设计器环境中测试)"></div>';
					html += '           <div class="tool-button terminate gray" title="停止测试</br>(只允许在TEST、DEV和QAS的设计器环境中测试)"></div>';
				}
			} else {
				if (testable) {
					html += '           <div class="tool-button start" title="测试所有计划"></div>';
					html += '           <div class="tool-button terminate gray" title="停止测试"></div>';
				} else {
					html += '           <div class="tool-button start gray" title="测试所有计划</br>(只允许在TEST、DEV和QAS的设计器环境中测试)"></div>';
					html += '           <div class="tool-button terminate gray" title="停止测试</br>(只允许在TEST、DEV和QAS的设计器环境中测试)"></div>';
				}
			}
			// html += '           <div class="tool-button scroll-lock" title="日志滚动锁定"></div>';//执行时间非常快，日志锁定好像意义不大
			if (batchPlanModel.BATCHPLANSTATUS === 2) {//未测试
				html += '           <div class="tool-button expand-all gray" title="展开所有"></div>';
				html += '           <div class="tool-button collapse-all gray" title="收起所有"></div>';
			} else {
				html += '           <div class="tool-button expand-all" title="展开所有"></div>';
				html += '           <div class="tool-button collapse-all" title="收起所有"></div>';
			}
			if (batchPlanModel.BATCHPLANSTATUS === 2) {//未测试
				if (testable) {
					html += '           <div id="add-plan" class="tool-button add-plan" title="增加计划"></div>';
				} else {
					html += '           <div id="add-plan" class="tool-button add-plan gray" title="增加计划（只允许在TEST、DEV和QAS的设计器环境中测试）"></div>';
				}
			} else {
				html += '           <div id="add-plan" class="tool-button add-plan gray" title="增加计划（批计划测试后不允许增加计划）"></div>';
			}
			html += '       </div>';
			html += '   </div>';
		}
		if (!isTest) {
			html += '</div>';
		}
		return {html: html};
	}
	
	/**
	 * 绑定批计划列表各元素的事件
	 */
	function bindBatchPlanList() {
		$.each($('#batchPlanListDiv > .tr'), function () {
			bindBatchPlanRow(this.getAttribute('batchPlanId'));
		});
	}
	
	var batchPlanStatusSB;
	
	/**
	 * 绑定单个批计划的事件
	 */
	function bindBatchPlanRow(batchPlanId) {
		var batchPlanRowJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + ']');
		batchPlanRowJQ.find('input[type=checkbox]').check();
		//绑定checkbox事件
		batchPlanRowJQ.find('input[name=batchPlanCB]').off('ifToggled').on('ifToggled', function () {
			batchPlanCBFlagSingle = true;
			/*选中行后改变背景色*/
			if ($(this).prop('checked')) {
				$(this).parents('.tr').css({'background-color': '#fafafa'})
			} else {
				$(this).parents('.tr').css({'background-color': ''})
			}
			//显示隐藏下载和删除按钮组
			var checkedCBCount = 0;
			$.each($('#batchPlanListDiv input[name=batchPlanCB]'), function () {
				if ($(this).prop('checked')) {
					checkedCBCount++;
				}
			});
			if (checkedCBCount === 0) {//全未选中
				$('#deleteBatchPlanBtn').hide();
			} else {
				$('#deleteBatchPlanBtn').show();
			}
			if (!batchPlanCBFlag) {
				/*计算是否需要选中总checkbox*/
				if (checkedCBCount === 0) {//全未选中
					$('#batchPlanAllCB').check("option", "checked", false)
				} else if (checkedCBCount === $('#batchPlanListDiv input[name=batchPlanCB]').length) {//全选中
					$('#batchPlanAllCB').check("option", "checked", true);
				} else {//选中部分
					$('#batchPlanAllCB').check("option", "checked", false)
				}
			}
			batchPlanCBFlagSingle = false;
		});
		var isShowFlag = true;//延迟若干毫秒再显示，防止鼠标经过误显示
		var isShowDown = true;
		//批计划summary信息
		batchPlanRowJQ.find('.batchPlanNameText').off('mouseenter').on('mouseenter', function (e) {
			var batchPlanNameText = $(this);
			isShowFlag = true;
			setTimeout(function () {
				if (isShowFlag) {
					//计算位置
					var detailDiv = batchPlanNameText.parents('div.tdName').siblings('div.batchPlanDetailWrap');
					if ((batchPlanNameText.offset().top + batchPlanNameText.outerHeight(true) + detailDiv.outerHeight(true)) + 20 > $(window).height()) {//触发了底部边界值
						detailDiv.css({'top': batchPlanNameText.offset().top - detailDiv.height() - 12, 'left': batchPlanNameText.offset().left}).show('slide', {direction: 'down'}, 200);
						isShowDown = false;
					} else {
						detailDiv.css({'top': batchPlanNameText.offset().top + batchPlanNameText.height(), 'left': batchPlanNameText.offset().left}).show('slide', {direction: 'up'}, 200);
						isShowDown = true;
					}
					e.stopPropagation();
				}
			}, 150);
		}).off('mouseleave').on('mouseleave', function () {
			if (isShowDown) {
				$(this).parents('div.tr:first').find('div.batchPlanDetailWrap:first').hide('slide', {direction: 'up'}, 200);
			} else {
				$(this).parents('div.tr:first').find('div.batchPlanDetailWrap:first').hide('slide', {direction: 'down'}, 200);
			}
			isShowFlag = false;
		});
		var tdOperateJQ = batchPlanRowJQ.children('.tdOperate');
		var moreOptJQ = tdOperateJQ.children('.moreOpt');
		//更多操作
		moreOptJQ.off('mouseenter').on('mouseenter', function () {//展示下拉列表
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
		moreOptJQ.find('.genReport').off('mouseenter').on('mouseenter', function () {//修改三角背景色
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
		moreOptJQ.find('.updateName').off('mouseenter').on('mouseenter', function () {//修改三角背景色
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
		//运行
		tdOperateJQ.children('.run').off('click').on('click', function (e, data) {
			$.simpleAlert('正在加载...', 'loading', 'no', {model: false});
			awsui.ajax.request({
				url: "./jd",
				method: "POST",
				loading: false,
				alert: false,
				data: {
					sid: sid,
					cmd: "com.actionsoft.apps.addons.pat.plan_list",
					batchPlanId: batchPlanId
				},
				success: function (ro) {
					$.simpleAlert('close');
					if (ro.result === 'ok') {
						//构建列表html
						var planListJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList');
						var tableJQ = planListJQ.find('.table');
						var list = ro.data.list;
						for (var i = 0; i < list.length; i++) {
							var planModel = list[i];
							var returnObj = getPlanRowHtml(i, planModel);
							tableJQ.append(returnObj.html);
							//设置data
							planListJQ.find('.tr[planId=' + planModel.ID + ']').data({
								'planName': planModel.PLANNAME, 'planStatus': planModel.PLANSTATUS,
								'trackURL': planModel.trackURL, 'hasDeletePerm': planModel.hasDeletePerm
							});
							var planPathJA = planModel.planPathJA;
							for (var j = 0; j < planPathJA.length; j++) {
								handelPlanPath(j, planPathJA[j], batchPlanId, planModel.ID);
							}
						}
						//如果不存在计划则提示空
						if (planListJQ.find('.tr').length === 0) {
							planListJQ.find('.emptyList').show();
						}
						//绑定事件
						bindPlanList(batchPlanId);
						//计划渲染成可排序的
						if (!ro.data.isTested) {
							sortablePlan(batchPlanId);
						}
						//展开侧边栏，绑定事件
						planListJQ.show('slide', {direction: 'right'}, 500, function () {//展开侧边栏以后再定位，否则不准确
							//如果来自测试问题，打开对应的plan定位到planPath
							if (data && data.planId) {
								//展开该计划
								var planListJQInner = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList');
								planListJQInner.find('.tr[planId=' + data.planId + '] .expandPlanRow').click();
								var planRowJQ = planListJQInner.find('.tr[planId=' + data.planId + ']');
								//定位到该plan
								setTimeout(function () {
									planRowJQ.parent().parent().scrollTop(planRowJQ.position().top);
								}, 200);//此处的200和expandPlanRow的动画时常一样
								// if (data && data.planPathId) {//定位到planPath
								// }else{//正常情况下，planPathId是存在的，如果不存在（程序异常？）则定位到计划
								//
								// }
							}
							//顶部测试进度条
							testProcessInit(batchPlanId);
						});
						bindPlanListToolbar(batchPlanId);
						//初始化计划条件查询
						initPlanCondition(batchPlanId);
					} else {
						$.simpleAlert(ro.msg, ro.result);
					}
				}
			});
		});
		//生成测试报告
		moreOptJQ.find('.genReport').off('click').on('click', function () {
			$.simpleAlert('正在获取测试报告名称...', 'loading', 'no', {model: false});
			awsui.ajax.request({
				url: "./jd",
				method: "POST",
				loading: false,
				alert: false,
				data: {
					sid: sid,
					cmd: "com.actionsoft.apps.addons.pat.get_report_name",
					batchPlanId: batchPlanId
				},
				success: function (ro) {
					$.simpleAlert('close');
					if (ro.result === 'ok') {
						$('#genReportName').val(ro.data.reportName);
						$("#genReport").dialog({
							title: '生成测试报告',
							buttons: [
								{
									text: '确定', cls: "blue", handler: function () {
										addReport(batchPlanId);
									}
								},
								{
									text: '取消', handler: function () {
										$("#genReport").dialog('close');
									}
								}
							],
							onClose: function () {
								$('#genReportName').val('');
							}
						});
					} else {
						$.simpleAlert(ro.msg, ro.result);
					}
				}
			});
		});
		//修改状态
		moreOptJQ.find('.updateStatus').off('click').on('click', function () {
			if (!batchPlanStatusSB) {
				batchPlanStatusSB = $('#batchPlanStatusSB').switchButton({
					ontext: "通过",
					offtext: "未通过",
					swheight: 25
				});
			}
			var batchPlanStatusI = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + ']').data('batchPlanStatus');
			if (batchPlanStatusI === 0) {
				batchPlanStatusSB.changeStatus(false);
			} else if (batchPlanStatusI === 1) {
				batchPlanStatusSB.changeStatus(true);
			} else if (batchPlanStatusI === 2) {
				$.simpleAlert('批计划未执行，不能修改状态', 'warning');
				return;
			} else {
				$.simpleAlert('批计划状态错误', 'error');
				return;
			}
			$("#updateBatchPlanStatus").dialog({
				title: '修改批计划状态',
				buttons: [
					{
						text: '确定', cls: "blue", handler: function () {
							updateBatchPlanStatus(batchPlanId);
						}
					},
					{
						text: '取消', handler: function () {
							$("#updateBatchPlanStatus").dialog('close');
						}
					}
				],
				onClose: function () {
					$('#batchPlanRemarks').val('');
				}
			});
		});
		//修改名称
		moreOptJQ.find('.updateName').off('click').on('click', function () {
			$('#batchPlanName').val($('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + ']').data('batchPlanName'));
			$("#updateBatchPlanName").dialog({
				title: '修改批计划名称',
				buttons: [
					{
						text: '确定', cls: "blue", handler: function () {
							updateBatchPlanName(batchPlanId);
						}
					},
					{
						text: '取消', handler: function () {
							$("#updateBatchPlanName").dialog('close');
						}
					}
				]
			});
		});
		//测试报告
		tdOperateJQ.children('.report').off('click').on('click', function () {
			var batchPlanName = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + ']').data('batchPlanName');
			if (testReportMod.isReportTabInit) {
				$('.wizard .item[for=report]').trigger('click');
				$("#reportBatchPlanSelect").append($('<option selected>' + batchPlanName + '</option>').val(batchPlanId)).trigger('change');
				testReportMod.searchReport();
			} else {
				$('.wizard .item[for=report]').trigger('click', {batchPlanId: batchPlanId, batchPlanName: batchPlanName});
			}
		});
		//ToDo事件
		tdOperateJQ.children('.toDo').off('click').on('click', function () {
			var batchPlanName = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + ']').data('batchPlanName');
			if (testToDoMod.isToDoTabInit) {
				$('.wizard .item[for=toDo]').trigger('click');
				$("#toDoBatchPlanSelect").append($('<option selected>' + batchPlanName + '</option>').val(batchPlanId)).trigger('change');
				testToDoMod.searchToDo();
			} else {
				$('.wizard .item[for=toDo]').trigger('click', {batchPlanId: batchPlanId, batchPlanName: batchPlanName});
			}
		});
		//查看备注
		tdOperateJQ.children('.remarks').off('click').on('click', function () {
			//备注
			$.simpleAlert('正在查询备注...', 'loading', 'no', {model: false});
			awsui.ajax.request({
				url: "./jd",
				method: "POST",
				loading: false,
				alert: false,
				data: {
					sid: sid,
					cmd: "com.actionsoft.apps.addons.pat.query_batch_plan_remarks",
					batchPlanId: batchPlanId
				},
				success: function (ro) {
					$.simpleAlert('close');
					if (ro.result === 'ok') {
						var list = ro.data.list;
						var html = '';
						for (var j = 0; j < list.length; j++) {
							var batchPlanRemarksModel = list[j];
							html += '<div class="remarks-row">';
							html += '   <div class="remarks-text">';
							html += '   <span class="text">';
							html += batchPlanRemarksModel.REMARKS;
							html += '     </span>';
							html += '</br>';
							html += '   <span class="author">';
							html += batchPlanRemarksModel.CREATEUSER + '    ' + batchPlanRemarksModel.CREATETIME;
							html += '     </span>';
							html += '   </div>';
							html += '   <div class="remarks-style">';
							if (batchPlanRemarksModel.STYLE === 1) {
								html += '改为未通过';
							} else if (batchPlanRemarksModel.STYLE === 2) {
								html += '改为通过';
							} else if (batchPlanRemarksModel.STYLE === 3) {
							}
							html += '   </div>';
							html += '</div>';
						}
						var batchPlanRemarksDialogJQ = $('#batchPlanRemarksDialog');
						batchPlanRemarksDialogJQ.find('.dlg-content').html(html);
						batchPlanRemarksDialogJQ.dialog({
							title: '备注',
							onClose: function () {
								batchPlanRemarksDialogJQ.find('.dlg-content').empty();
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
	 * 打开创建测试批计划dialog
	 * 两个场景使用：1、点击测试用例的运行按钮  2、点击批计划的重新运行按钮
	 * @param testCaseId
	 * @param batchPlanId 如果是场景2，则batchPlanId参数不为空
	 */
	var addBatchPlanDialog = function (testCaseId, batchPlanId) {
		$('#testCaseId').val(testCaseId);
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			loading: true,
			alert: false,
			data: {
				sid: sid,
				cmd: "com.actionsoft.apps.addons.pat.generate_batch_plan_name",
				testCaseId: testCaseId,
				batchPlanId: batchPlanId
			},
			success: function (ro) {
				if (ro.result === 'ok') {
					if (!batchPlanId) {
						//打开批计划tab
						$('.wizard .item[for=batchPlan]').click();
						//收起计划列表
						$('.content[index=batchPlan] .planList:visible .pack-up').click();
					}
					$('#batchPlanName1').val(ro.msg);
					if (batchPlanId) {
						$("#planStartUser").val(ro.data.startUsersAlias);
						$("#planStartUserDeptId").val(ro.data.startUserDeptId);
						$("#planStartUserRoleId").val(ro.data.startUserRoleId);
					}
					if (isPlanStartUserInit) {
						$('#planStartUser').val('').trigger("change");
					}
					$("#createPlanDialog").dialog({
						title: '创建测试计划',
						buttons: [
							{
								text: '确定', cls: "blue", handler: function () {
									addBatchPlan(batchPlanId);
								}
							},
							{
								text: '取消', handler: function () {
									$("#createPlanDialog").dialog('close');
									if (!batchPlanId) {
										//返回测试用例tab
										$('.wizard .item[for=testCase]').click();
									}
								}
							}
						],
						onClose: function () {
							$('#batchPlanName1').val('');
							$('#planStartUser').val('').trigger("change");
						}
					});
					if (!isPlanStartUserInit) {
						var options = {
							callback: null,
							filter: {
								addressType: "user",//地址簿类型
								isAdvMode: true,//是否启用高级模式
								addressSetting: {
									rootDetpId: "",
									isDisplayMap: false,
									isDisplayOtherMap: false,
									layerFrom: "",
									layerTo: "",
									range: "department|role|team",//department:仅显示部门； role:仅显示角色；team:仅显示团队
									delimiter: " ",
									choiceType: "multiple",//single:单选; multiple:多选
									leafType: "user",//叶子节点类型,user:用户; dept:部门
									filterClass: "",//过滤事件
									itemDisplayType: "name"
								},
								sourceField: "USERNAMEALIAS,DEPTID,ROLEID",//字典的数据源字段，通常是orguser表中的字段 ,多个用逗号隔开;回填值选择：
								targetField: "planStartUser,planStartUserDeptId,planStartUserRoleId"//回填字段 targetField应与sourceField个数相匹配
							},
							valueType: 0, //0:aliasname; 1:uid; 2:username
							separator: " ", //逗号 空格……分隔符
							inDialog: false, //是否在dialog内部
							dialogId: "designerPatIframe"// 如果地址簿渲染组件在iframe，那么应当配置dialogId，用来定位回填多个的target
						};
						//地址薄（创建计划）
						/*$("#planStartUser").address({
							inDialog: true,
							isAdvMode: true,
							filter: {
								addressSetting: {
									choiceType: 'multiple',
									itemDisplayType: 'name'
								},
								sourceField: 'USERNAMEALIAS,DEPTID,ROLEID',
								targetField: 'planStartUser,planStartUserDeptId,planStartUserRoleId'
							},
							dialogId: "designerPatIframe"
						});*/
						$("#planStartUser").address(options);
						$("#id-awsui-win-frm-2013address_dialog").css("z-index", "20000");
						$("#awsui-address-planStartUser").css({
							maxHeight: "24px",
							overflow: "auto"
						});
						isPlanStartUserInit = true;
					}
				} else {
					$.simpleAlert(ro.msg, ro.result);
				}
			}
		});
	};
	
	/**
	 * 新建批计划
	 * 两个场景使用：1、点击测试用例的运行按钮  2、点击批计划的重新运行按钮
	 * @param batchPlanId 如果为场景2，则batchPlanId不为空
	 */
	function addBatchPlan(batchPlanId) {
		var batchPlanName1 = $('#batchPlanName1').val();
		if ($.trim(batchPlanName1) === '') {
			$.simpleAlert('[批计划名称]不能为空');
			$('#batchPlanName1').focus();
			return;
		}
		var planStartUser = $('#planStartUser').val();
		if ($.trim(planStartUser) === '') {
			$.simpleAlert('[计划启动人]不能为空');
			return;
		}
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			loading: true,
			alert: false,
			data: {
				sid: sid,
				cmd: "com.actionsoft.apps.addons.pat.add_batch_plan",
				testCaseId: $('#testCaseId').val(),
				batchPlanName: encodeURIComponent(batchPlanName1),
				planStartUser: encodeURIComponent(planStartUser),
				planStartUserDeptId: $('#planStartUserDeptId').val(),
				planStartUserRoleId: $('#planStartUserRoleId').val(),
				processDefId: patCommonMod.processDefId
			},
			success: function (ro) {
				if (ro.result === 'ok') {
					$('#planStartUser').val('').trigger("change");
					$("#createPlanDialog").dialog('close');
					$.simpleAlert('新建成功', 'ok');
					var batchPlanModel = ro.data.batchPlanJO;
					addBatchPlanCallback(batchPlanModel, batchPlanId);
				} else {
					$.simpleAlert(ro.msg, ro.result);
				}
			}
		});
	}
	
	/**
	 * 测试问题-查看计划的回调方法
	 * @param batchPlanModel
	 */
	var toDoBatchPlanCallback = function (batchPlanModel, data) {
		//隐藏打开的旧的planList
		$('.content[index=batchPlan] .planList:visible .pack-up').click();
		//打开批计划tab
		if (testPlanMod.isPlanTabInit) {
			$('.wizard .item[for=batchPlan]').trigger('click');
			addBatchPlanCallback(batchPlanModel, '', data);
		} else {
			$('.wizard .item[for=batchPlan]').trigger('click', {
				toDoCallback: function () {
					var batchPlanRowJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanModel.ID + ']');
					if (batchPlanRowJQ.length > 0) {//该批计划存在于列表中
						//隐藏打开的旧的planList
						$('.content[index=batchPlan] .planList:visible .pack-up').click();
						//打开新的planList
						batchPlanRowJQ.children('.tdOperate').children('.run').trigger('click', data);
					} else {
						addBatchPlanCallback(batchPlanModel, '', data);
					}
				}
			});
		}
	};
	
	/**
	 * 新建批计划后的回调方法
	 * @param batchPlanModel
	 * @param batchPlanId (重新执行时，此ID不为空)
	 * @param data object类型，来自测试问题时，该object存储planId和planPathId
	 */
	function addBatchPlanCallback(batchPlanModel, batchPlanId, data) {
		//追加html为列表第一个
		var returnObj = getBatchPlanRowHtml(null, batchPlanModel);
		$('#batchPlanListDiv').prepend(returnObj.html);
		//隐藏没有计划的提示
		$('.content[index=batchPlan] .emptyList').hide();
		//设置data
		var batchPlanRow = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanModel.ID + ']');
		batchPlanRow.data({'batchPlanName': batchPlanModel.BATCHPLANNAME, 'batchPlanStatus': batchPlanModel.BATCHPLANSTATUS});
		bindBatchPlanRow(batchPlanModel.ID);
		if (batchPlanId) {//重新运行
			//隐藏打开的旧的planList
			$('.content[index=batchPlan] .planList:visible .pack-up').click();
		}
		//打开新创建的planList
		batchPlanRow.children('.tdOperate').children('.run').trigger('click', data);
	}
	
	/**
	 * 生成测试报告
	 * @param batchPlanId
	 */
	function addReport(batchPlanId) {
		var genReportName = $('#genReportName').val();
		if ($.trim(genReportName) === '') {
			$.simpleAlert('[名称]不能为空');
			$('#genReportName').focus();
			return;
		}
		$.simpleAlert('正在生成测试报告...', 'loading', 'no', {model: false});
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			loading: false,
			alert: false,
			data: {
				sid: sid,
				cmd: "com.actionsoft.apps.addons.pat.add_report",
				batchPlanId: batchPlanId,
				reportName: encodeURIComponent(genReportName)
			},
			success: function (ro) {
				$.simpleAlert('close');
				if (ro.result === 'ok') {
					$("#genReport").dialog('close');
					$.simpleAlert('生成测试报告成功', 'ok');
					if (testReportMod.isReportTabInit) {//如果测试报告tab已经初始化，则追加到最上面
						var reportModel = ro.data.reportJO;
						var returnObj = testReportMod.getReportRowHtml(null, reportModel);
						$('#reportListDiv').prepend(returnObj.html);
						//设置data
						$('#reportListDiv > .tr[reportId=' + reportModel.ID + ']').data({
							'downloadURL': reportModel.downloadURL, 'previewURL': reportModel.previewURL,
							'createUserPhoto': reportModel.createUserPhoto, 'createUserId': reportModel.createUserId, 'reportName': reportModel.REPORTNAME
						});
						//绑定事件
						testReportMod.bindReportRow(reportModel.ID);
					}
				} else {
					$.simpleAlert(ro.msg, ro.result);
				}
			}
		});
	}
	
	var planListSort;
	var sortBatchPlanId;
	
	/**
	 * 计划渲染成可排序的
	 * @param batchPlanId
	 */
	function sortablePlan(batchPlanId) {
		var planListTable = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .table')[0];
		planListSort = Sortable.create(planListTable, {
			filter: '.planName,.optList',//标题列，和操作列表不允许拖动
			onEnd: function (evt) {
				var trListJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .table .tr');
				$.simpleAlert('正在排序...', 'loading', 'no', {model: false});
				awsui.ajax.request({
					url: "./jd",
					method: "POST",
					loading: false,
					alert: false,
					data: {
						sid: sid,
						cmd: "com.actionsoft.apps.addons.pat.plan_list_sort",
						batchPlanId: batchPlanId,
						planIdList: JSON.stringify($.map(trListJQ, function (n) {
							return $(n)[0].getAttribute('planId');
						}))
					},
					success: function (ro) {
						$.simpleAlert('close');
						if (ro.result === 'ok') {
							//对调序号（div已经排完序，所以newIndex对应newIndex+1）
							trListJQ.eq(evt.newIndex).children('.tdIndx:first').text(evt.newIndex + 1);
							trListJQ.eq(evt.oldIndex).children('.tdIndx:first').text(evt.oldIndex + 1);
						} else {
							$.simpleAlert(ro.msg, ro.result);
						}
					}
				});
			}
		});
		sortBatchPlanId = batchPlanId;
	}
	
	/**
	 * 修改批计划名称
	 * @param batchPlanId
	 */
	function updateBatchPlanName(batchPlanId) {
		var batchPlanName = $('#batchPlanName').val();
		if ($.trim(batchPlanName) === '') {
			$.simpleAlert('[名称]不能为空');
			$('#batchPlanName').focus();
			return;
		}
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			loading: true,
			alert: false,
			data: {
				sid: sid,
				cmd: "com.actionsoft.apps.addons.pat.update_batch_plan_name",
				batchPlanId: batchPlanId,
				batchPlanName: batchPlanName
			},
			success: function (ro) {
				if (ro.result === 'ok') {
					$("#updateBatchPlanName").dialog('close');
					$.simpleAlert('修改成功', ro.result);
					//更新页面上显示的批计划名称和描述、以及data中的数据
					$('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + ']').find('.tdName .batchPlanNameText').text(batchPlanName)
						.end().find('.batchPlanDetailWrap .detailHeader .detailHeaderName').text(batchPlanName)
						.end().data('batchPlanName', batchPlanName);
				} else {
					$.simpleAlert(ro.msg, ro.result);
				}
			}
		});
	}
	
	/**
	 * 修改批计划状态
	 * @param batchPlanId
	 */
	function updateBatchPlanStatus(batchPlanId) {
		var batchPlanRemarks = $('#batchPlanRemarks').val();
		if ($.trim(batchPlanRemarks) === '') {
			$.simpleAlert('[备注]不能为空');
			$('#batchPlanRemarks').focus();
			return;
		}
		var batchPlanStatusSBVal = $("#batchPlanStatusSB")[0].checked;
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			loading: false,
			alert: false,
			data: {
				sid: sid,
				cmd: "com.actionsoft.apps.addons.pat.update_batch_plan_status",
				batchPlanId: batchPlanId,
				batchPlanStatus: batchPlanStatusSBVal,
				batchPlanRemarks: batchPlanRemarks
			},
			success: function (ro) {
				if (ro.result === 'ok') {
					$("#updateBatchPlanStatus").dialog('close');
					$.simpleAlert('更新成功', ro.result);
					var batchPlanRowJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + ']');
					//修改批计划行的显示状态
					if (batchPlanStatusSBVal) {
						batchPlanRowJQ.find('.tdStatus .status').removeClass('failure').addClass('success').text('测试通过');
					} else {
						batchPlanRowJQ.find('.tdStatus .status').removeClass('success').addClass('failure').text('测试未通过');
					}
					//修改测试用例中的通过次数、未通过次数
					var testCaseId = batchPlanRowJQ[0].getAttribute('testCaseId');
					var testCaseRowJQ = $('#testCaseListDiv > .tr[testCaseId=' + testCaseId + ']');
					var successTimesJQ = testCaseRowJQ.children('.tdTimes').children('.success').children('.times');
					var failureTimesJQ = testCaseRowJQ.children('.tdTimes').children('.failure').children('.times');
					var successTimes = parseInt(successTimesJQ.text());
					var failureTimes = parseInt(failureTimesJQ.text());
					//修改测试用例的通过和未通过次数
					if (batchPlanStatusSBVal && batchPlanRowJQ.data('batchPlanStatus') === 0) {
						successTimesJQ.text(successTimes + 1);
						failureTimesJQ.text((failureTimes - 1) < 0 ? 0 : (failureTimes - 1));
					} else if (!batchPlanStatusSBVal && batchPlanRowJQ.data('batchPlanStatus') === 1) {
						successTimesJQ.text((successTimes - 1) < 0 ? 0 : (successTimes - 1));
						failureTimesJQ.text(failureTimes + 1);
					}
					//显示查看备注按钮
					batchPlanRowJQ.children('.tdOperate').children('.remarks').css('visibility', 'visible');
					//修改data
					batchPlanRowJQ.data('batchPlanStatus', batchPlanStatusSBVal ? 1 : 0);
				} else {
					$.simpleAlert(ro.msg, ro.result);
				}
			}
		});
	}
	
	/**
	 * 初始化计划查询的条件
	 * @param batchPlanId
	 */
	function initPlanCondition(batchPlanId) {
		//计划状态
		var conditionWrapJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .condition .conditionWrap');
		conditionWrapJQ.find('select[name=planStatusSelect]').select2({
			minimumResultsForSearch: -1,
			dropdownParent: conditionWrapJQ
		});
		conditionWrapJQ.find('select[name=planStatusSelect]').off('change.pat').on('change.pat', function () {
			filterPlan(batchPlanId);
		});
		//是否包含测试问题
		conditionWrapJQ.find('select[name=hasToDoSelect]').select2({
			minimumResultsForSearch: -1,
			dropdownParent: conditionWrapJQ
		});
		conditionWrapJQ.find('select[name=hasToDoSelect]').off('change.pat').on('change.pat', function () {
			filterPlan(batchPlanId);
		});
		initPlanConditionActive(batchPlanId);
		//清空
		conditionWrapJQ.find('button[name=resetPlanConditionBtn]').off('click').on('click', function () {
			//触发select2的namespace的change，不触发pat的change，避免多次执行过滤
			conditionWrapJQ.find('select[name=planStatusSelect]').val('').trigger('change.select2');
			conditionWrapJQ.find('select[name=planStartUserSelect]').val(conditionWrapJQ.find('select[name=planStartUserSelect] option:eq(0)').val()).trigger('change.select2');
			conditionWrapJQ.find('select[name=hasToDoSelect]').val('').trigger('change.select2');
			conditionWrapJQ.find('select[name=planNameSelect]').val(conditionWrapJQ.find('select[name=planNameSelect] option:eq(0)').val()).trigger('change.select2');
			//统一执行过滤
			filterPlan(batchPlanId);
		});
	}
	
	/**
	 * 初始化计划查询的条件(动态的值：计划启动者和名称，随着增加计划和删除计划而动态渲染)
	 * @param batchPlanId
	 */
	function initPlanConditionActive(batchPlanId) {
		var conditionWrapJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .condition .conditionWrap');
		//启动人 options
		var planStartUserArray = [{id: new UUID().createUUID(), text: '全部'}];
		planStartUserArray = planStartUserArray.concat($('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .startUser').map(function () {
			return {id: new UUID().createUUID(), text: $(this).text()};
		}).get());
		conditionWrapJQ.find('select[name=planStartUserSelect]').select2({
			data: planStartUserArray,
			dropdownParent: conditionWrapJQ
		});
		conditionWrapJQ.find('select[name=planStartUserSelect]').off('change.pat').on('change.pat', function () {
			filterPlan(batchPlanId);
		});
		//计划名称 options
		var planNameArray = [{id: new UUID().createUUID(), text: '全部'}];
		planNameArray = planNameArray.concat($('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .planName').map(function () {
			return {id: new UUID().createUUID(), text: $(this).text()};
		}).get());
		conditionWrapJQ.find('select[name=planNameSelect]').select2({
			data: planNameArray,
			dropdownParent: conditionWrapJQ
		});
		conditionWrapJQ.find('select[name=planNameSelect]').off('change.pat').on('change.pat', function () {
			filterPlan(batchPlanId);
		});
	}
	
	/**
	 * 销毁查询区域（4个select2）
	 * @param batchPlanId
	 */
	function destroyPlanCondition(batchPlanId) {
		var conditionWrapJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .condition .conditionWrap');
		try {//从测试问题打开的时候，可能还未构建select2
			conditionWrapJQ.find('select[name=planStatusSelect]').select2('destroy');
		} catch (e) {
		}
		try {
			conditionWrapJQ.find('select[name=hasToDoSelect]').select2('destroy');
		} catch (e) {
		}
		destroyPlanConditionActive(batchPlanId);
	}
	
	/**
	 * 销毁动态查询区域
	 * @param batchPlanId
	 */
	function destroyPlanConditionActive(batchPlanId) {
		var conditionWrapJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .condition .conditionWrap');
		try {
			conditionWrapJQ.find('select[name=planStartUserSelect]').select2('destroy');
		} catch (e) {
		}
		try {
			conditionWrapJQ.find('select[name=planStartUserSelect] option').remove();
		} catch (e) {
		}
		try {
			conditionWrapJQ.find('select[name=planNameSelect]').select2('destroy');
		} catch (e) {
		}
		try {
			conditionWrapJQ.find('select[name=planNameSelect] option').remove();
		} catch (e) {
		}
	}
	
	/**
	 *
	 * 过滤计划（前端内存过滤）
	 * 使用了text()和class过滤，修改计划的前端展示结构后，可能需要重构此处
	 * 涉及到的内容：计划状态的data、计划名称text、计划启动人text、planPath的hasToDo的class、以及select的默认text为"全部"
	 * @param batchPlanId
	 */
	function filterPlan(batchPlanId) {
		var planListJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList');
		var conditionWrapJQ = planListJQ.find('.condition .conditionWrap');
		var status = conditionWrapJQ.find('select[name=planStatusSelect]').val();
		var startUserText = conditionWrapJQ.find('select[name=planStartUserSelect]').select2('data')[0].text;
		var hasToDo = conditionWrapJQ.find('select[name=hasToDoSelect]').val();
		var name = conditionWrapJQ.find('select[name=planNameSelect]').select2('data')[0].text;
		//先全部显示
		planListJQ.find('.tr').show();
		//再过滤
		var visibleTRListJQ = planListJQ.find('.tr:visible');
		if (status !== '') {
			visibleTRListJQ.each(function () {
				if ($(this).data('planStatus') !== parseInt(status)) {
					$(this).hide();
				}
			});
		}
		if (startUserText !== '全部') {
			visibleTRListJQ.each(function () {
				if ($(this).find('.startUser').text() !== startUserText) {
					$(this).hide();
				}
			});
		}
		if (hasToDo !== '') {
			visibleTRListJQ.each(function () {
				if (hasToDo === '1') {//包含ToDo
					if (!$(this).find('.planPathDesc').hasClass('hasEnableToDo') && !$(this).find('.planPathDesc').hasClass('hasUnableToDo')) {
						$(this).hide();
					}
				} else if (hasToDo === '2') {//包含活动的ToDo
					if (!$(this).find('.planPathDesc').hasClass('hasEnableToDo')) {
						$(this).hide();
					}
				}
				else if (hasToDo === '3') {//包含关闭的ToDo
					if (!$(this).find('.planPathDesc').hasClass('hasUnableToDo')) {
						$(this).hide();
					}
				} else if (hasToDo === '0') {//不包含ToDo
					if ($(this).find('.planPathDesc').hasClass('hasEnableToDo') || $(this).find('.planPathDesc').hasClass('hasUnableToDo')) {
						$(this).hide();
					}
				}
			});
		}
		if (name !== '全部') {
			visibleTRListJQ.each(function () {
				if ($(this).find('.planName').text() !== name) {
					$(this).hide();
				}
			});
		}
		//重新赋值
		visibleTRListJQ = planListJQ.find('.tr:visible');
		//重新构建序号
		visibleTRListJQ.each(function (i) {
			$(this).children('.tdIndx').text(i + 1);
		});
		if (visibleTRListJQ.length === 0) {
			planListJQ.find('.emptyList').show();
		} else {
			planListJQ.find('.emptyList').hide();
		}
	}
	
	/**
	 * 绑定计划列表的toolbar事件
	 * @param batchPlanId
	 */
	function bindPlanListToolbar(batchPlanId) {
		var planListJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList');
		//条件查询
		planListJQ.find('.condition').off('mouseenter').on('mouseenter', function () {
			$(this).find('.conditionWrap').show();
		}).off('mouseleave').on('mouseleave', function () {
			$(this).find('.conditionWrap').hide();
		});
		//隐藏计划列表
		planListJQ.find('.pack-up').off('click').on('click', function (e, data) {
			//立即删除fixed的测试统计，而不是500毫秒之后再删除
			var planListJQInner = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList');
			planListJQInner.find('.planContent .hide-test-process').remove();
			planListJQInner.find('.planContent .test-process').remove();
			planListJQInner.hide('slide', {direction: 'right'}, 500, function () {
				//隐藏之后remove掉，释放资源
				$('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .table').empty();
				destroyPlanCondition(batchPlanId);
				if (data && data.callback) {//执行回调
					data.callback();
				}
			});
		});
		//新建计划
		planListJQ.find('.add-plan').off('click').on('click', function () {
			if (!$(this).hasClass('gray')) {//如果按钮可用
				if (testable) {
					$('#addPlanUserHidden').off('blur.pat').on('blur.pat', function () {
						addPlan(batchPlanId);
					});
					$('#addPlanUserHidden').click();
				}
			}
		});
		//启动测试
		planListJQ.find('.start').off('click').on('click', function () {
			if (testable) {
				//开始测试
				$.simpleAlert('开始测试...', 'loading', 'no', {model: true});
				awsui.ajax.request({
					url: "./jd",
					method: "POST",
					loading: false,
					alert: false,
					data: {
						sid: sid,
						cmd: "com.actionsoft.apps.addons.pat.test_start",
						processDefId: patCommonMod.processDefId,
						batchPlanId: batchPlanId
					},
					success: function (ro) {
						if (ro.result === 'ok') {
							try {
								//禁用计划排序
								if (sortBatchPlanId === batchPlanId) {
									planListSort.destroy();
								}
							} catch (e) {
							}
							var batchPlanRowJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + ']');
							var planListJQ = batchPlanRowJQ.find('.planList');
							var planContentJQ = planListJQ.find('.planContent .test-process');
							//测试过程状态
							planContentJQ.find('.icon').removeClass('success').removeClass('unexecute').removeClass('failure').addClass('testing');
							planContentJQ.find('.icon')[0].setAttribute('title', '正在测试批计划');
							planContentJQ.find('.close').css('visibility', 'hidden');
							if (planContentJQ.is(':hidden')) {
								planListJQ.find('.planContent .hide-test-process').click();
							}
							//启用停止按钮和展开所有、关闭所有按钮
							planListJQ.find('.toolbar').find('.terminate').removeClass('gray')
								.end().find('.add-plan').addClass('gray')
								.end().find('.expand-all').removeClass('gray')
								.end().find('.collapse-all').removeClass('gray');
							var key = ro.data.key;
							//将key存入batchPlan的data，以便停止时使用
							batchPlanRowJQ.data('key', key);
							//测试开始回调
							testStartCallback(batchPlanId);
							//轮询监控执行状态
							var continueFlag = true;//后台返回结果再继续下次轮询
							var monitorInterval = setInterval(function () {
								if (!continueFlag) {
									return;
								}
								continueFlag = false;
								awsui.ajax.request({
									url: "./jd",
									method: "POST",
									loading: false,
									alert: false,
									data: {
										sid: sid,
										cmd: "com.actionsoft.apps.addons.pat.test_monitor",
										key: key
									},
									success: function (ro) {
										$.simpleAlert('close');//关闭开始测试时打开的loading
										if (ro.result === 'ok') {
											continueFlag = true;
											var planPathJA = ro.data.planPathJA;
											for (var i = 0; i < planPathJA.length; i++) {
												var planPathJO = planPathJA[i];
												var planId = planPathJO.planId;
												if (planId) {
													batchPlanRowJQ.find('.planList .tr[planId=' + planId + '] > .planPath').show();
													batchPlanRowJQ.find('.planList .tr[planId=' + planId + '] .expandPlanRow').addClass('collapse');
													handelPlanPath(i, planPathJO, batchPlanId, planId);
													//滚动到当前planPath
													var planPathJQ = batchPlanRowJQ.find('.planList .tr[planId=' + planId + '] .planPathContent .planPath[planPathId=' + planPathJO.id + ']');
													if (planPathJQ.length !== 0) {
														//当前planPath滚动到window中央
														var planContentJQ = batchPlanRowJQ.find('.planList .planContent');
														planContentJQ.scrollTop(planContentJQ.scrollTop() + planPathJQ.offset().top - $(window).scrollTop() - $(window).height() / 2);
													}
												}
												if (planPathJO.planPathType === 'TYPE_TEST_EXCEPTION' || planPathJO.planPathType === 'TYPE_TEST_END' || planPathJO.planPathType === 'TYPE_TEST_STOP') {//如果发生异常或者测试正常结束或者停止测试，停止监控
													if (planPathJO.planPathType === 'TYPE_TEST_EXCEPTION') {
														$.simpleAlert(planPathJO.planPathDesc + "（错误已经进入测试问题列表）", 'info');
													} else if (planPathJO.planPathType === 'TYPE_TEST_END') {
														$.simpleAlert(planPathJO.planPathDesc, 'ok');
													} else {
														$.simpleAlert(planPathJO.planPathDesc, 'info');
													}
													if (planPathJO.planPathType === 'TYPE_TEST_STOP') {//停止测试后，最后一个正在测试的计划会是测试失败状态，需要执行和TYPE_TEST_PLAN_END一样的逻辑
														handleMonitorPlanRow(planPathJO, batchPlanId);
													}
													if (planPathJO.planPathType === 'TYPE_TEST_END' || planPathJO.planPathType === 'TYPE_TEST_STOP') {
														testEndCallback(batchPlanId);
														clearInterval(monitorInterval);
													}
													var batchPlanModel = planPathJO.batchPlanJO;
													var batchPlanIndex = batchPlanRowJQ.children('.tdIndx').text();
													var batchPlanHtml = getBatchPlanRowHtml(batchPlanIndex ? parseInt(batchPlanIndex) - 1 : null, batchPlanModel, true).html;
													//替换html
													batchPlanRowJQ.children(':not(.planList)').remove();
													batchPlanRowJQ.prepend(batchPlanHtml);
													//设置data
													$('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanModel.ID + ']').data('batchPlanName', batchPlanModel.BATCHPLANNAME);
													$('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanModel.ID + ']').data('batchPlanStatus', batchPlanModel.BATCHPLANSTATUS);
													//更换测试过程中的测试图标
													if (batchPlanModel.BATCHPLANSTATUS === 0) {
														batchPlanRowJQ.find('.planList .planContent .test-process .icon').removeClass('success').removeClass('unexecute').removeClass('testing').addClass('failure');
														batchPlanRowJQ.find('.planList .planContent .test-process .icon')[0].setAttribute('title', '批计划测试未通过');
													} else if (batchPlanModel.BATCHPLANSTATUS === 1) {
														batchPlanRowJQ.find('.planList .planContent .test-process .icon').removeClass('failure').removeClass('unexecute').removeClass('testing').addClass('success');
														batchPlanRowJQ.find('.planList .planContent .test-process .icon')[0].setAttribute('title', '批计划测试通过');
													}
													//显示关闭进度条按钮
													batchPlanRowJQ.find('.planList .planContent .test-process .close').css('visibility', 'visible');
													//绑定事件
													bindBatchPlanRow(batchPlanId);
												} else if (planPathJO.planPathType === 'TYPE_TEST_PLAN_END') {//计划测试结束，修改计划的测试信息（测试时间、状态等）
													handleMonitorPlanRow(planPathJO, batchPlanId);
												}
											}
										} else {//如果出错，终止轮询
											$.simpleAlert(ro.msg, ro.result);
											testEndCallback(batchPlanId);
											clearInterval(monitorInterval);
										}
									}
								});
							}, 500);
						} else {
							$.simpleAlert('close');
							$.simpleAlert(ro.msg, ro.result);
						}
					}
				});
			}
		});
		//停止测试
		planListJQ.find('.terminate').off('click').on('click', function () {
			if (testable && !$(this).hasClass('gray')) {
				//立即禁用，防止重复点击
				var batchPlanRowJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + ']');
				batchPlanRowJQ.find('.planList .toolbar .terminate').addClass('gray');
				var key = batchPlanRowJQ.data('key');
				awsui.ajax.request({
					url: "./jd",
					method: "POST",
					loading: false,
					alert: false,
					data: {
						sid: sid,
						cmd: "com.actionsoft.apps.addons.pat.test_stop",
						key: key
					},
					success: function (ro) {
						if (ro.result === 'ok') {
						} else {
							$.simpleAlert(ro.msg, ro.result);
						}
					}
				});
			}
		});
		//重新测试（复制当前测试批计划，并立即展示）
		planListJQ.find('.rerun').off('click').on('click', function () {
			if (testable && !$(this).hasClass('gray')) {
				var testCaseId = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + ']')[0].getAttribute('testCaseId');
				addBatchPlanDialog(testCaseId, batchPlanId);
			}
		});
		//展开所有
		planListJQ.find('.expand-all').off('click').on('click', function () {
			if ($('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + ']').data('batchPlanStatus') === 2) {//未测试
			} else {
				$('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList > .planContent > .table > .tr > .planPath').slideDown(200, function () {
					$('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .tr .expandPlanRow').addClass('collapse');
				});
			}
		});
		//收起所有
		planListJQ.find('.collapse-all').off('click').on('click', function () {
			if ($('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + ']').data('batchPlanStatus') === 2) {//未测试
			} else {
				$('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList > .planContent > .table > .tr > .planPath').slideUp(200, function () {
					$('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .tr .expandPlanRow').removeClass('collapse');
				});
			}
		});
	}
	
	/**
	 * 处理测试时的planRow信息
	 * @param planPathJO
	 * @param batchPlanId
	 */
	function handleMonitorPlanRow(planPathJO, batchPlanId) {
		var planModel = planPathJO.planJO;
		var planListJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList');
		var planRowJQ = planListJQ.find('.tr[planId=' + planModel.ID + ']');
		if (planRowJQ.data('endStyle') === 2) {//计划手工结束时，会有stop和planEnd两条planPath，所以第二条planEnd无需执行，
			return;
		}
		var planIndex = planListJQ.find('.tr[planId=' + planModel.ID + '] > .tdIndx').text();
		var planHtml = getPlanRowHtml(parseInt(planIndex) - 1, planModel, true).html;
		//替换html
		planRowJQ.children(':not(.planPath)').remove();
		planRowJQ.prepend(planHtml);
		//设置data
		planRowJQ.data({
			'planName': planModel.PLANNAME, 'planStatus': planModel.PLANSTATUS,
			'endStyle': planModel.ENDSTYLE, 'trackURL': planModel.trackURL, 'hasDeletePerm': planModel.hasDeletePerm
		});
		//绑定事件
		bindPlanRow(batchPlanId, planModel.ID);
		//重新渲染测试过程
		var testProcessJQ = planListJQ.find('.planContent .test-process');
		var unexecuteCount = parseInt(testProcessJQ.find('.unexecute').text());
		var successCount = parseInt(testProcessJQ.find('.success').text());
		var failureCount = parseInt(testProcessJQ.find('.failure').text());
		//显示个数
		unexecuteCount -= 1;
		testProcessJQ.find('.process .unexecute').text(unexecuteCount);
		if (unexecuteCount === 0) {//全部执行
			testProcessJQ.find('.process .unexecute').hide();
		}
		if (planModel.PLANSTATUS === 0) {//失败
			failureCount += 1;
			testProcessJQ.find('.process .failure').text(failureCount).show();
			//设置失败样式（背景色）
			planRowJQ.addClass('plan-status-failure');
		} else if (planModel.PLANSTATUS === 1) {//成功
			successCount += 1;
			testProcessJQ.find('.process .success').text(successCount).show();
		}
		//计算div宽度
		var totalCount = unexecuteCount + successCount + failureCount;
		testProcessJQ.find('.process .unexecute').css('width', (unexecuteCount / totalCount) * 100 + '%');
		testProcessJQ.find('.process .failure').css('width', (failureCount / totalCount) * 100 + '%');
		testProcessJQ.find('.process .success').css('width', (successCount / totalCount) * 100 + '%');
	}
	
	/**
	 * 初始化测试过程html
	 * @param batchPlanId
	 */
	function testProcessInit(batchPlanId) {
		var batchPlanRowJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + ']');
		var planContentJQ = batchPlanRowJQ.find('.planList .planContent');
		//移除掉，重新渲染
		planContentJQ.find('.hide-test-process').remove();
		planContentJQ.find('.test-process').remove();
		var batchPlanStatus = batchPlanRowJQ.data('batchPlanStatus');//测试状态
		var successCount = 0;
		var failureCount = 0;
		var unexecuteCount = 0;
		$.each(planContentJQ.find('.tr[planId]'), function () {
			if ($(this).data('planStatus') === 0) {
				failureCount++;
			} else if ($(this).data('planStatus') === 1) {
				successCount++;
			} else if ($(this).data('planStatus') === 2) {
				unexecuteCount++;
			}
		});
		var html = '';
		html += '<div class="hide-test-process"></div>';
		html += '<div class="test-process" style="display: none;">';
		html += '        <div class="icon ';
		if (batchPlanStatus === 0) {//失败
			html += 'failure" title="批计划测试未通过"';
		} else if (batchPlanStatus === 1) {//成功
			html += 'success" title="批计划测试通过"';
		} else if (batchPlanStatus === 2) {//未执行
			html += 'unexecute"  title="批计划未测试"';
		}
		html += '        ></div>';
		html += '        <div class="close" title="关闭"></div>';
		html += '        <div class="process"><div class="success" title="测试通过计划">' + successCount + '</div><div class="failure" title="测试未通过计划">' + failureCount + '</div><div class="unexecute" title="未测试">' + unexecuteCount + '</div></div>';
		html += '</div>';
		planContentJQ.append(html);
		//计算宽度
		var unexecuteJQ = planContentJQ.find('.test-process .process .unexecute');
		var failureJQ = planContentJQ.find('.test-process .process .failure');
		var successJQ = planContentJQ.find('.test-process .process .success');
		if (failureCount === 0) {
			failureJQ.hide();
		}
		if (successCount === 0) {
			successJQ.hide();
		}
		if (unexecuteCount === 0) {
			unexecuteJQ.hide();
		}
		var totalCount = unexecuteCount + successCount + failureCount;
		unexecuteJQ.css('width', (unexecuteCount / totalCount) * 100 + '%');
		failureJQ.css('width', (failureCount / totalCount) * 100 + '%');
		successJQ.css('width', (successCount / totalCount) * 100 + '%');
		//绑定事件
		planContentJQ.find('.hide-test-process').off('click').on('click', function () {
			$(this).hide();
			$('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + ']').find('.planList .planContent .test-process').slideDown({duration: 500});
		});
		planContentJQ.find('.test-process .close').off('click').on('click', function () {
			$('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .planContent .test-process').slideUp(500, function () {
				$('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .planContent .hide-test-process').show();
			});
		});
	}
	
	/**
	 * 处理planPath的html、data、event
	 * @param i
	 * @param planPathJO
	 * @param batchPlanId
	 * @param planId
	 */
	function handelPlanPath(i, planPathJO, batchPlanId, planId) {
		if (planPathJO.planPathType !== 'TYPE_TEST_PLAN_END') {//不显示计划测试结束
			var planPathRow = getPlanPathRowHtml(i, planPathJO);
			var planPathContentJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .tr[planId=' + planId + '] .planPathContent');
			planPathContentJQ.append(planPathRow.html);
			//设置data
			var planPathJQ = planPathContentJQ.find('.planPath[planPathId=' + planPathJO.id + ']');
			planPathJQ.data('planPathId', planPathJO.id);
			//绑定事件
			bindPlanPathRow(batchPlanId, planId, planPathJO.id);
		}
	}
	
	/**
	 * 测试开始回调
	 * 运行按钮变为重新执行按钮
	 * @param batchPlanId
	 */
	function testStartCallback(batchPlanId) {
		$('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .toolbar .start').attr('title', '重新测试').addClass('rerun').addClass('gray').removeClass('start');
		bindPlanListToolbar(batchPlanId);
	}
	
	/**
	 * 测试结束（停止）回调
	 * 禁用停止按钮
	 */
	function testEndCallback(batchPlanId) {
		$('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .toolbar').find('.rerun').removeClass('gray')
			.end().find('.terminate').addClass('gray');
	}
	
	/**
	 * 生成计划行的html
	 * @param isTest 是否是测试时获取，测试时获取用于替换，所以不返回planPath信息和tr信息
	 * @returns {{html: string}}
	 */
	function getPlanRowHtml(i, planModel, isTest) {
		var html = '';
		if (!isTest) {
			html += '<div class="tr';
			if (planModel.PLANSTATUS === 0) {
				html += ' plan-status-failure';
			}
			html += '" planId="' + planModel.ID + '">';
		}
		html += '   <div class="tdIndx">' + ((i === null || i === 'null') ? '' : (parseInt(i) + 1)) + '</div>';
		html += '   <div class="tdName">';
		html += '       <div class="planName">' + planModel.PLANNAME + '</div>';
		html += '       <div class="startUser">' + planModel.COMPANYNAME + '/' + planModel.STARTUSERDEPTFULLNAME + planModel.STARTUSER + '（' + planModel.STARTUSERROLENAME + '）</div>';
		html += '   </div>';
		html += '   <div class="tdStatus">';
		if (planModel.PLANSTATUS === 0) {
			html += '       <div class="status failure">测试未通过</div>';
			if (planModel.ENDSTYLE === 0) {
				html += '       <div class="endStyle unfinished">未结束</div>';
			} else if (planModel.ENDSTYLE === 1) {
				html += '       <div class="endStyle nature">正常结束</div>';
			} else if (planModel.ENDSTYLE === 2) {
				html += '       <div class="endStyle manual">手动结束</div>';
			} else if (planModel.ENDSTYLE === 3) {
				html += '       <div class="endStyle exception">出错结束</div>';
			}
		} else if (planModel.PLANSTATUS === 1) {
			html += '       <div class="status success">测试通过</div>';
			if (planModel.ENDSTYLE === 2) {
				html += '       <div class="endStyle manual">手动结束</div>';
			} else if (planModel.ENDSTYLE === 3) {
				html += '       <div class="endStyle exception">出错结束</div>';
			}
		} else if (planModel.PLANSTATUS === 2) {
			html += '       <div class="status un-execute">未测试</div>';
		}
		html += '   </div>';
		html += '   <div class="tdTime">';
		html += '       <div class="startTime">';
		if (planModel.STARTTIME) {
			html += '开始时间：' + planModel.STARTTIME;
		}
		html += '       </div>';
		html += '       <div class="endTime">';
		if (planModel.ENDTIME) {
			html += '结束时间：' + planModel.STARTTIME;
		}
		html += '       </div>';
		html += '   </div>';
		html += '   <div class="operate">';
		html += '   <div class="process-track" title="流程跟踪" style="visibility: ' + (planModel.trackURL ? 'visible' : 'hidden') + ';"></div>';
		html += '       <div class="remarks" title="查看备注" style="visibility: ' + (planModel.hasRemarks === true ? 'visible' : 'hidden') + ';"></div>';
		html += '       <div class="moreOpt">';
		html += '           <div class="optList none">';
		html += '               <ul>';
		html += '                   <li class="updateStatus">修改状态</li>';
		html += '                   <li class="updateName">修改名称</li>';
		html += '                   <li class="delete">删除</li>';
		html += '               </ul>';
		html += '           </div>';
		html += '       </div>';
		html += '       <div class="expandPlanRow"';
		if (planModel.PLANSTATUS === 2) {
			html += ' style="display:none;" ';
		}
		html += '>';
		html += '       </div>';
		html += '   </div>';
		html += '    <div class="planDetailWrap">';
		html += '        <div class="detailHeader">';
		html += '            <div style="display: inline-block;" class="detailHeaderName">' + planModel.PLANNAME + '</div>';
		html += '        </div>';
		html += '        <div class="planDetail">';
		html += '            <div class="detailTR" style="line-height: 30px;">';
		html += '                <div class="detailColumn1">创建</div>';
		html += '                <div class="detailColumn2">' + planModel.CREATEUSER + '&nbsp;&nbsp;&nbsp;&nbsp;' + planModel.CREATETIME + '</div>';
		html += '            </div>';
		html += '        </div>';
		html += '    </div>';
		if (!isTest) {
			html += '   <div class="planPath">';
			html += '       <div class="planPathContent">';
			html += '   </div>';
		}
		html += '</div>';
		if (!isTest) {
			html += '</div>';
		}
		return {html: html};
	}
	
	/**
	 * 绑定计划列表各元素的事件
	 */
	function bindPlanList(batchPlanId) {
		$.each($('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .tr'), function () {
			bindPlanRow(batchPlanId, this.getAttribute('planId'));
		});
	}
	
	var planStatusSB;
	
	/**
	 * 绑定单个计划的事件
	 */
	function bindPlanRow(batchPlanId, planId) {
		var planRowJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .tr[planId=' + planId + ']');
		//展开/关闭执行路径
		planRowJQ.find('.expandPlanRow').off('click.pat').on('click.pat', function () {
			$(this).parent().siblings('.planPath').slideToggle(200, function () {
				$('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .tr[planId=' + planId + '] .expandPlanRow').toggleClass('collapse');
			});
		});
		//流程跟踪
		planRowJQ.find('.process-track').off('click.pat').on('click.pat', function () {
			var trackURL = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .tr[planId=' + planId + ']').data('trackURL');
			var context = window;
			if (patCommonMod.processDefId) {
				context = window.parent;
			}
			context.FrmDialog.open({
				width: $(context).width(),
				height: $(context).height() - 50,
				url: trackURL,
				data: {}
			});
		});
		//更多操作
		planRowJQ.find('.moreOpt').off('mouseenter').on('mouseenter', function () {//展示下拉列表
			//区分底部边界和非底部边界
			if (($(this).offset().top + $(this).outerHeight(true) + $(this).children('.optList').outerHeight(true)) + 20 > $(window).height()) {//触发了底部边界值
				$(this).children('.optList').css({'top': '', 'left': ''}).offset({'top': $(this).offset().top - $(this).children('.optList').height() - 1, 'left': $(this).offset().left + $(this).width() / 2 - $(this).children('.optList').width() / 2 - 46});
				$(this).children('.optList').addClass('down');
			} else {
				$(this).children('.optList').css({'top': '', 'left': ''}).offset({'top': $(this).offset().top + $(this).height() + 19, 'left': $(this).offset().left + $(this).width() / 2 - $(this).children('.optList').width() / 2 - 46});
				$(this).children('.optList').removeClass('down');
			}
			$(this).children('.optList').addClass('block').removeClass('none');
		}).off('mouseleave').on('mouseleave', function () {
			$(this).children('.optList').removeClass('block').addClass('none');
		});
		planRowJQ.find('.moreOpt .updateStatus').off('mouseenter').on('mouseenter', function () {//修改三角背景色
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
		planRowJQ.find('.moreOpt .delete').off('mouseenter').on('mouseenter', function () {//修改三角背景色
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
		//计划summary信息
		planRowJQ.find('.planName').off('mouseenter').on('mouseenter', function (e) {
			var planNameText = $(this);
			isShowFlag = true;
			setTimeout(function () {
				if (isShowFlag) {
					//计算位置
					var detailDiv = planNameText.parents('div.tdName').siblings('div.planDetailWrap');
					if ((planNameText.offset().top + planNameText.outerHeight(true) + detailDiv.outerHeight(true)) + 20 > $(window).height()) {//触发了底部边界值
						detailDiv.css({'top': planNameText.offset().top - detailDiv.height() - 12, 'left': planNameText.offset().left}).show('slide', {direction: 'down'}, 200);
						isShowDown = false;
					} else {
						detailDiv.css({'top': planNameText.offset().top + planNameText.height(), 'left': planNameText.offset().left}).show('slide', {direction: 'up'}, 200);
						isShowDown = true;
					}
					e.stopPropagation();
				}
			}, 150);
		});
		planRowJQ.find('.planName').off('mouseleave').on('mouseleave', function () {
			if (isShowDown) {
				$(this).parents('div.tr:first').find('div.planDetailWrap:first').hide('slide', {direction: 'up'}, 200);
			} else {
				$(this).parents('div.tr:first').find('div.planDetailWrap:first').hide('slide', {direction: 'down'}, 200);
			}
			isShowFlag = false;
		});
		//修改状态
		planRowJQ.find('.moreOpt .updateStatus').off('click').on('click', function () {
			if (!planStatusSB) {
				planStatusSB = $('#planStatusSB').switchButton({
					ontext: "通过",
					offtext: "未通过",
					swheight: 25
				});
			}
			var planStatusI = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .tr[planId=' + planId + ']').data('planStatus');
			if (planStatusI === 0) {
				planStatusSB.changeStatus(false);
			} else if (planStatusI === 1) {
				planStatusSB.changeStatus(true);
			} else if (planStatusI === 2) {
				$.simpleAlert('计划未执行，不能修改状态', 'warning');
				return;
			} else {
				$.simpleAlert('计划状态错误', 'error');
				return;
			}
			$("#updatePlanStatus").dialog({
				title: '修改计划状态',
				buttons: [
					{
						text: '确定', cls: "blue", handler: function () {
							updatePlanStatus(batchPlanId, planId);
						}
					},
					{
						text: '取消', handler: function () {
							$("#updatePlanStatus").dialog('close');
						}
					}
				],
				onClose: function () {
					$('#planRemarks').val('');
				}
			});
		});
		//修改名称
		planRowJQ.find('.moreOpt .updateName').off('click').on('click', function (e) {
			$('#planName').val($('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .tr[planId=' + planId + ']').data('planName'));
			$("#updatePlanName").dialog({
				title: '修改计划名称',
				buttons: [
					{
						text: '确定', cls: "blue", handler: function () {
							updatePlanName(batchPlanId, planId);
						}
					},
					{
						text: '取消', handler: function () {
							$("#updatePlanName").dialog('close');
						}
					}
				]
			});
		});
		//删除计划
		planRowJQ.find('.moreOpt .delete').off('click.pat').on('click.pat', function () {
			if ($('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .tr[planId=' + planId + ']').data('hasDeletePerm') === false) {
				$.simpleAlert('无权限删除该计划', 'warning');
				return;
			}
			$.confirm({
				title: '请确认',
				content: '确认删除计划吗？</br></br><span style="font-size:12px;color:#6e6e6e;">相关的测试问题、流程数据会被一并删除</span>',
				onConfirm: function () {
					$.simpleAlert('正在删除计划...', 'loading', 'no', {model: false});
					awsui.ajax.request({
						url: "./jd",
						method: "POST",
						loading: false,
						alert: false,
						data: {
							sid: sid,
							cmd: "com.actionsoft.apps.addons.pat.delete_plan",
							planId: planId
						},
						success: function (ro) {
							$.simpleAlert('close');
							if (ro.result === 'ok') {
								$.simpleAlert('删除成功', ro.result);
								var planListJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList');
								//删除行
								planListJQ.find('.tr[planId=' + planId + ']').remove();
								//如果全部删除则提示空
								if (planListJQ.find('.tr:visible').length === 0) {
									planListJQ.find('.emptyList').show();
								}
								if (planListJQ.find('.tr').length === 0) {
									//提示用户，所有计划已经删除，是否删除批计划
									$.confirm({
										title: '请确认',
										content: '所有计划已被删除，是否删除该测试批计划？</br></br><span style="font-size:12px;color:#6e6e6e;">相关的计划、测试报告、测试问题、流程数据会被一并删除</span>',
										onConfirm: function () {
											//收起面板
											$('.content[index=batchPlan] .planList:visible .pack-up').click();
											var batchPlanIdStr = JSON.stringify([batchPlanId]);
											deleteBatchPlan(batchPlanIdStr);
										},
										onCancel: function () {
										}
									});
								}
								//重新渲染测试统计
								testProcessInit(batchPlanId);
								//先销毁动态查询区域
								destroyPlanConditionActive(batchPlanId);
								//再初始化动态查询区域
								initPlanConditionActive(batchPlanId);
							} else {
								$.simpleAlert(ro.msg, ro.result);
							}
						}
					});
				},
				onCancel: function () {
				}
			});
		});
		//查看备注
		planRowJQ.find('.remarks').off('click').on('click', function () {
			//备注
			$.simpleAlert('正在查询备注...', 'loading', 'no', {model: false});
			awsui.ajax.request({
				url: "./jd",
				method: "POST",
				loading: false,
				alert: false,
				data: {
					sid: sid,
					cmd: "com.actionsoft.apps.addons.pat.query_plan_remarks",
					planId: planId
				},
				success: function (ro) {
					$.simpleAlert('close');
					if (ro.result === 'ok') {
						var list = ro.data.list;
						var html = '';
						for (var j = 0; j < list.length; j++) {
							var planRemarksModel = list[j];
							html += '<div class="remarks-row">';
							html += '   <div class="remarks-text">';
							html += '   <span class="text">';
							html += planRemarksModel.REMARKS;
							html += '     </span>';
							html += '</br>';
							html += '   <span class="author">';
							html += planRemarksModel.CREATEUSER + '    ' + planRemarksModel.CREATETIME;
							html += '     </span>';
							html += '   </div>';
							html += '   <div class="remarks-style">';
							if (planRemarksModel.STYLE === 1) {
								html += '改为未通过';
							} else if (planRemarksModel.STYLE === 2) {
								html += '改为通过';
							} else if (planRemarksModel.STYLE === 3) {
							}
							html += '   </div>';
							html += '</div>';
						}
						var planRemarksDialogJQ = $('#planRemarksDialog');
						planRemarksDialogJQ.find('.dlg-content').html(html);
						planRemarksDialogJQ.dialog({
							title: '备注',
							onClose: function () {
								planRemarksDialogJQ.find('.dlg-content').empty();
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
	 * 修改计划名称
	 * @param batchPlanId
	 * @param planId
	 */
	function updatePlanName(batchPlanId, planId) {
		var planName = $('#planName').val();
		if ($.trim(planName) === '') {
			$.simpleAlert('[名称]不能为空');
			$('#planName').focus();
			return;
		}
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			loading: true,
			alert: false,
			data: {
				sid: sid,
				cmd: "com.actionsoft.apps.addons.pat.update_plan_name",
				planId: planId,
				planName: planName
			},
			success: function (ro) {
				if (ro.result === 'ok') {
					$("#updatePlanName").dialog('close');
					$.simpleAlert('修改成功', ro.result);
					//更新页面上显示的计划名称和描述、以及data中的数据
					var planRowJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .tr[planId=' + planId + ']');
					planRowJQ.find('.tdName .planName').text(planName);
					planRowJQ.find('.batchPlanDetailWrap .detailHeader .detailHeaderName').text(planName);
					planRowJQ.data('planName', planName);
				} else {
					$.simpleAlert(ro.msg, ro.result);
				}
			}
		});
	}
	
	/**
	 * 修改计划状态
	 * @param batchPlanId
	 * @param planId
	 */
	function updatePlanStatus(batchPlanId, planId) {
		var planRemarks = $('#planRemarks').val();
		if ($.trim(planRemarks) === '') {
			$.simpleAlert('[备注]不能为空');
			$('#planRemarks').focus();
			return;
		}
		var planStatusSBVal = $("#planStatusSB")[0].checked;
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			loading: false,
			alert: false,
			data: {
				sid: sid,
				cmd: "com.actionsoft.apps.addons.pat.update_plan_status",
				planId: planId,
				planStatus: planStatusSBVal,
				planRemarks: planRemarks
			},
			success: function (ro) {
				if (ro.result === 'ok') {
					$("#updatePlanStatus").dialog('close');
					$.simpleAlert('更新成功', ro.result);
					var planRowJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .tr[planId=' + planId + ']');
					//修改计划行的显示状态
					if (planStatusSBVal) {
						planRowJQ.find('.tdStatus .status').removeClass('failure').addClass('success').text('测试通过');
						planRowJQ.removeClass('plan-status-failure');
					} else {
						planRowJQ.find('.tdStatus .status').removeClass('success').addClass('failure').text('测试未通过');
						planRowJQ.addClass('plan-status-failure');
					}
					//显示查看备注按钮
					planRowJQ.children('.operate').children('.remarks').css('visibility', 'visible');
					//修改data
					planRowJQ.data('planStatus', planStatusSBVal ? 1 : 0);
				} else {
					$.simpleAlert(ro.msg, ro.result);
				}
			}
		});
	}
	
	/**
	 * 新建计划
	 */
	function addPlan(batchPlanId) {
		if ($('#addPlanUserHidden').val() !== '') {
			$.simpleAlert('正在执行...', 'loading', 'no', {model: false});
			awsui.ajax.request({
				url: "./jd",
				method: "POST",
				loading: false,
				alert: false,
				data: {
					sid: sid,
					cmd: "com.actionsoft.apps.addons.pat.add_plan",
					batchPlanId: batchPlanId,
					startUser: encodeURIComponent($('#addPlanUserHidden').val()),
					startUserDeptId: $('#addPlanUserDeptIdHidden').val(),
					startUserRoleId: $('#addPlanUserRoleIdHidden').val()
				},
				success: function (ro) {
					$.simpleAlert('close');
					if (ro.result === 'ok') {
						var list = ro.data.list;
						var planListJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList');
						var planCount = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList > .planContent > .table > .tr[planId]:visible').length;
						var tableJQ = planListJQ.find('.table');
						for (var i = 0; i < list.length; i++) {
							var planModel = list[i];
							var returnObj = getPlanRowHtml(planCount + i, planModel);//在已有的序号基础上追加
							tableJQ.append(returnObj.html);
							//绑定事件
							bindPlanRow(batchPlanId, planModel.ID);
							//设置data
							planListJQ.find('.tr[planId=' + planModel.ID + ']').data({
								'planName': planModel.PLANNAME, 'planStatus': planModel.PLANSTATUS, 'hasDeletePerm': true
							});
							planListJQ.find('.emptyList').hide();
						}
						//重新渲染测试统计
						testProcessInit(batchPlanId);
						//先销毁动态查询区域
						destroyPlanConditionActive(batchPlanId);
						//再初始化动态查询区域
						initPlanConditionActive(batchPlanId);
					} else {
						$.simpleAlert(ro.msg, ro.result);
					}
				}
			});
			//清空
			$('#addPlanUserHidden,#addPlanUserDeptIdHidden,#addPlanUserRoleIdHidden').val('');
		}
	}
	
	/**
	 * 生成测试单元的html
	 * @param i
	 * @param planPathJO
	 */
	function getPlanPathRowHtml(i, planPathJO) {
		var html = '';
		html += '<div class="planPath" planPathId="' + planPathJO.id + '">';
		html += '     <div class="planPathDesc';
		if (planPathJO.hasEnableToDo === true) {
			html += ' hasEnableToDo">';
		} else if (planPathJO.hasUnableToDo === true) {
			html += ' hasUnableToDo">';
		} else {
			html += '">';
		}
		html += planPathJO.desc;
		html += '     </div>';
		html += '     <div class="showToDoList" title="查看测试问题" ';
		if (planPathJO.hasEnableToDo === true || planPathJO.hasUnableToDo === true) {
			html += 'style="visibility:visible;">';
		} else {
			html += 'style="visibility:hidden;">';
		}
		html += '     </div>';
		html += '     <div class="addToDo" title="添加测试问题">';
		html += '     </div>';
		html += '</div>';
		return {html: html};
	}
	
	/**
	 * 绑定测试单元的事件
	 */
	function bindPlanPathRow(batchPlanId, planId, planPathId) {
		var planPathRowJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .tr[planId=' + planId + '] .planPathContent .planPath[planPathId=' + planPathId + ']');
		//添加测试问题
		planPathRowJQ.find('.addToDo').off('click.pat').on('click.pat', function (e) {
			//填写原因
			$('#toDoName').val(''); // 清空内容
			$('#addToDoPopbox').popbox({
				target: e.target,
				height: 146,
				width: 230
			});
			$('#toDoName').focus();
			var planPathJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .tr[planId=' + planId + '] .planPathContent .planPath[planPathId=' + planPathId + ']');
			var testCaseId = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + ']')[0].getAttribute('testCaseId');
			$('#addToDoBtn').off('click.pat').on('click.pat', function (e) {
				if ($.trim($('#toDoName').val()) === '') {
					$.simpleAlert('请输入测试问题的简要描述');
					$('#toDoName').focus();
					return;
				}
				$.simpleAlert('正在添加测试问题...', 'loading', 'no', {model: false});
				awsui.ajax.request({
					url: "./jd",
					method: "POST",
					loading: false,
					alert: false,
					data: {
						sid: sid,
						cmd: "com.actionsoft.apps.addons.pat.add_toDo",
						name: $('#toDoName').val(),
						testCaseId: testCaseId,
						batchPlanId: batchPlanId,
						planId: planId,
						planPathId: planPathJQ.data('planPathId')
					},
					success: function (ro) {
						$.simpleAlert('close');
						if (ro.result === 'ok') {
							$.simpleAlert('添加成功', 'ok');
							$('#reportCardPopbox').popbox("close");
							//修改行的状态
							var planPathJQ = $('#batchPlanListDiv > .tr[batchPlanId=' + batchPlanId + '] .planList .tr[planId=' + planId + '] .planPathContent .planPath[planPathId=' + planPathId + ']');
							planPathJQ.find('.planPathDesc').addClass('hasEnableToDo');
							planPathJQ.find('.showToDoList').css('visibility', 'visible');
							//修改tab上的活动toDo数量
							var toDoCountJQ = $('.wizard > .item[for=toDo] .toDoCount');
							var toDoCount = parseInt(toDoCountJQ.text());
							if (toDoCount < 99) {//最多显示99
								toDoCount += 1;
								toDoCountJQ.text(toDoCount);
								toDoCountJQ.show();
							}
						} else {
							$.simpleAlert(ro.msg, ro.result);
						}
					}
				});
			});
		});
		//查询测试问题
		planPathRowJQ.find('.showToDoList').off('click.pat').on('click.pat', function (e) {
			$('.wizard .item[for=toDo]').trigger('click', {isPlanPath: true});
			$.simpleAlert('正在加载...', 'loading', 'no', {model: false});
			awsui.ajax.request({
				url: "./jd",
				method: "POST",
				loading: false,
				alert: false,
				data: {
					sid: sid,
					cmd: "com.actionsoft.apps.addons.pat.query_plan_path_report_list",
					planPathId: planPathId,
					processDefId: patCommonMod.processDefId
				},
				success: function (ro) {
					$.simpleAlert('close');
					if (ro.result === 'ok') {
						testToDoMod.loadToDoListCallback(ro)
					} else {
						$.simpleAlert(ro.msg, ro.result);
					}
				}
			});
		});
	}
	
	/**
	 * 删除测批计划的确认框
	 */
	function deleteBatchPlanConfirm() {
		var batchPlanCB = $('input[name=batchPlanCB]:checked');
		if (batchPlanCB.length === 0) {
			$.simpleAlert('请选择要删除的测试批计划', 'error');
			return;
		}
		$.confirm({
			title: '请确认',
			content: '确认删除测试批计划吗？</br></br><span style="font-size:12px;color:#6e6e6e;">相关的计划、测试报告、测试问题、流程数据会被一并删除</span>',
			onConfirm: function () {
				var batchPlanIdStr = JSON.stringify(batchPlanCB.map(function () {
					return this.value;
				}).get());
				deleteBatchPlan(batchPlanIdStr);
			},
			onCancel: function () {
			}
		});
	}
	
	/**
	 * 删除测试批计划
	 * @param batchPlanIdStr 批计划ID的JSON数组
	 */
	function deleteBatchPlan(batchPlanIdStr) {
		$.simpleAlert('正在删除测试批计划...', 'loading', 'no', {model: false});
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			loading: false,
			alert: false,
			data: {
				sid: sid,
				cmd: "com.actionsoft.apps.addons.pat.delete_batch_plan",
				batchPlanIdStr: batchPlanIdStr
			},
			success: function (ro) {
				$.simpleAlert('close');
				if (ro.result === 'ok') {
					$.simpleAlert('删除成功', ro.result);
				} else {
					$.simpleAlert(ro.msg, ro.result);
				}
				//刷新列表，因为删除失败的状态不完全正确，可能删除成功一部分，所以刷新代码在ok状态的逻辑外
				searchBatchPlan();
				//刷新tab上的活动问题数量
				testToDoMod.getActiveToDoCount();
			}
		});
	}
	
	//模块返回object
	return {
		isPlanTabInit: isPlanTabInit,
		initBatchPlanTab: initBatchPlanTab,
		addBatchPlanDialog: addBatchPlanDialog,
		searchBatchPlan: searchBatchPlan,
		toDoBatchPlanCallback: toDoBatchPlanCallback
	};
})();