var grid;
var treeObj;
var boDataSourceChanged = false;
var sqlDataSourceChanged = false;
var newSql = "";
var oldSql = "";
var sortStore = [
	['', 不排序],
	['asc', 升序],
	['desc', 降序]
];
// var securityLevelStore = [['0', 普通], ['1', 秘密], ['2', 机密]];
var alignStore = [
	['left', 居左],
	['center', 居中],
	['right', 居右]
];
var isHidden = false;
var isSave = false;
if (navigator.userAgent.indexOf("MSIE 8.0") > 0) {
	String.prototype.trim = function () {
		return $.trim(this);
	};
}
var bo_sql_editor;
var sql_editor;
var sql_count_editor;
$(document).ready(function () {
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
			$("#impBtn").remove();
	} else {
		$("#datasource").buttonedit({
			onClick: openDataSourceTree
		});
	}
	
	$("#dataBaseConn").select2({
	});
	$("#datasource").css("cursor", "pointer");
	$("#ds_sql1").css("display", boDisplayNone);
	
	if (!$("#sqlTextArea").is(":hidden")) {
		$("#ds_sql2").show();
		$("#ds_sql2").css('visibility', 'visible');
		if(typeof (sql_editor) =='undefined'){
			sql_editor=$("#sqlTextArea").awsfullsql({
				codeMirrorDef:{
					lineNumbers:true,
					theme:'dracula'
				},
				fullSqlDef:{
					isFull:false
				}
			});
			$("#sqlTextAreaTip").show();
		}
		sql_editor.on("blur",function () {
			compareSQL();
		});
		sql_editor.on("change",function () {
			sqlDataSourceChanged=true;
		});
		if(typeof (sql_count_editor) =='undefined'){
			sql_count_editor=$("#sqlCountArea").awsfullsql({
				codeMirrorDef:{
					lineNumbers:true,
					theme:'dracula'
				},
				fullSqlDef:{
					isFull:false
				}
			});
			$("#sqlCountAreaTip").show();
		}
		/*$("#sqlTextArea").atFormula({
			sid: frmMain.sid.value
		});
		$("#sqlCountArea").atFormula({
			sid: frmMain.sid.value
		});*/
	}
	if (!$("#whereSqlTextArea").is(":hidden")) {
		$("#whereSqlTextArea").atFormula({
			sid: frmMain.sid.value
		});
	}
	initBehaviorConfig();
	$("#datasource").val(dataSourceValue);
	initGridPanel();
	parent.getDesignViewList($('#dwViewId').val());
	parent.urltool.init({
		dwViewId: $("#dwViewId").val(),
		button: $("#urlBtn")
	});
	$("#dataSourceTypeBO").on("ifChecked", function () {
		changeDataSource();
	});
	$("#dataSourceTypeSQL").on("ifChecked", function () {
		if(window.isDingDingDaRuntime){
			openUpgradeService("SQL数据源");
			setTimeout(function(){
				$("#dataSourceTypeBO").check("check");
			},50);
			return false;
		}
		changeDataSource();
	});
	setCheckedRadioValue('dataSourceType', dataSourceType);
	$("#isshownumbercol").on("ifChanged", function () {
		this.checked ? $('#numberCellTotalSpan').show() : $('#numberCellTotalSpan').hide();
	});
	$("#isshownumbercol").trigger("ifChanged");
	checkBehaviorButton();
	var winHeight = $(window).height();
	var divS = $(".pq-scrollbar-horiz");
	var innerG = $(".aws-grid-inner");
	$(window).off("scroll").on("scroll", function () {
		scrollTop = $(this).scrollTop(); // 滚动高度
		if (scrollTop > $(".aws-grid-toolbar").offset().top - 28) {
			$(".aws-grid-toolbar button,.aws-grid-toolbar span").appendTo($("div.awsui-toolbar"));
		} else {
			$("div.awsui-toolbar button[move!=false],div.awsui-toolbar span").appendTo($("div.aws-grid-toolbar"));
		}
		var tempTop = innerG.offset().top - winHeight + 27 * 2 + 8;
		var innerGHeight = $(".aws-grid-inner").height();
		if (scrollTop > tempTop && scrollTop < tempTop + innerGHeight - 27 * 2 - 8) {
			divS.css({
				"position": "fixed",
				"bottom": "1px",
				"right": "34px"
			});
		} else {
			divS.css({
				"position": "absolute",
				"bottom": "0px",
				"right": "0px"
			});
		}
		parent.changeTabScroll.writeTabScroll("designDatalistZone",scrollTop);
	});
	initReprtSetting();
	setReadonlyFun();
});

function setReadonlyFun() {
	try {
		if (isReadOnlyAppAuth) {
			$(".color").unbind("click").addClass("disable");
			$(".color").unbind("hover");
		}
	} catch (e) {
	}
}

function openDataSourceTree() {
	var treeDataUrl = "./jd";
	var setting = {
		showIcon: true,
		dblClickToExpand: true,
		event: {
			beforeExpand: getChildren,
			onClick: onTreeClick
		},
		dataModel: {
			url: treeDataUrl,
			method: "GET",
			dataType: "text",
			params: {
				sid: encodeURIComponent($('#sid').val()),
				cmd: 'CONSOLE_M_BM_TREE_DATA_JSON',
				requestType: 'BMRoot',
				autoHeight: false,
				appId: parent.$("#appId").val(),
				param1: "BO",
				param2: "isType",
				param4: "dependencies"
			}
		}
	};
	var height = autoWinSize().height;
	$("#dataSourceDialog").height(height - 30);
	$("#dataSourceDialog").dialog({
		onClose: function () {
			$.mask("close",true);
		},
		height: height - 30
	});
	if (!treeObj) {
		treeObj = awsui.tree.init($("#dataSourceTree"), setting);
	}
}

function getChildren(treeNode) {
	if (treeNode.type == 'BMApps') {
		treeObj.setting.dataModel.params.appId = treeNode.appid;
		treeObj.setting.dataModel.params.requestType = 'BMDWApps';
		treeObj.setting.dataModel.params.param1 = "BO";
		treeObj.setting.dataModel.params.param2 = "";
		treeObj.setting.dataModel.params.param3 = "0";
		treeObj.setting.dataModel.params.param4 = 'dependencies';
	}
	if (treeNode.type == 'BMCategory') {
		treeObj.setting.dataModel.params.appId = treeNode.appid;
		treeObj.setting.dataModel.params.requestType = 'BMBOCategory';
		treeObj.setting.dataModel.params.param1 = treeNode.name;
		treeObj.setting.dataModel.params.param2 = "bo";
		treeObj.setting.dataModel.params.param3 = "1";
		treeObj.setting.dataModel.params.param4 = $("#processGroupId").val() + "|" + $("#dwViewId").val() + "|dwDataSourceType|"+treeNode.id;
	}
	var tnid = $.escapeSelector(treeNode.id);
	var isClose = $("#tree_switch_" + tnid).hasClass("root-close");
	if (isClose) {
		$("#tree_li_" + tnid).find("ul").remove();
		var result = treeObj.getData(treeObj.setting.dataModel);
		if (engineType == "0" && result.length == 0) {
			$.simpleAlert(在此模型分类下匹配不到数据源信息或请检查该流程是否有任务节点绑定表单, "info", 3200);
			return false;
		}
		treeObj.buildChilren(result, treeNode, "reload");
	}
}

function onTreeClick(treeNode) {
	if (treeNode.type == 'BMBO') {
		var dataSource = $('#datasource').val();
		if (dataSource == treeNode.qtip) {
			$.confirm({
				title: 提示,
				content: 此数据列表已绑定该数据源注此操作会删除虚拟字段是否重新绑定,
				model: true,
				onConfirm: function () {
					if (boDataSourceChanged) {
						$('#dataSourceDialog').dialog('close');
						setTimeout(function () {
							$.simpleAlert(数据源已经修改请先进行保存操作, "info", 2000);
						}, 1);
						return;
					}
					$('#datasource').val(treeNode.qtip);
					changeGridData(1);
					$('#dataSourceDialog').dialog('close');
					boDataSourceChanged = true;
				},
				onCancel: function () {
					$.mask();
					$("#window-mask").css("z-index", 133);
					return true;
				},
				onClose: function () {
					$.mask();
					$("#window-mask").css("z-index", 133);
					return true;
				}
			});
			$("#window-mask").css({
				"z-index": 553
			});
		} else {
			if (boDataSourceChanged) {
				$('#dataSourceDialog').dialog('close');
				$.simpleAlert(数据源已经修改请先进行保存操作, "info", 2000);
				return;
			}
			$('#datasource').val(treeNode.qtip);
			$("#mergeRows").val("0");
			changeGridData(1);
			$('#dataSourceDialog').dialog('close');
			boDataSourceChanged = true;
		}
	}
}

function initSQL() {
	if (oldSql == "") {
		oldSql = compareRule($('#sqlTextArea').val());
	}
}

function compareRule(sqlstr) {
	if (sqlstr.toLowerCase().indexOf("where") > -1) {
		sqlstr = sqlstr.substring(0, sqlstr.toLowerCase().indexOf("where"));
	}
	sqlstr = sqlstr.trim();
	sqlstr = sqlstr.toLowerCase();
	return sqlstr;
}

function compareSQL() {
	newSql = compareRule($('#sqlTextArea').val());
	clickIDgetOption();
}

function clickIDgetOption() {
	if (sqlDataSourceChanged && (oldSql.length != newSql.length || oldSql != newSql)) {
		ajaxGetIdentifier({async: false, ignoreError: true});
		return true;
	} else {
		return true;
	}
}

function perfectDatas() {
	var params = {};
	var processGroupId = $('#processGroupId').val();
	var dwViewId = $('#dwViewId').val();
	params['cmd'] = 'CONSOLE_M_DW_DESIGN_DATAGRID_PERFECTDATAS';
	params['appId'] = $("#appId").val();
	params['sid'] = $("#sid").val();
	params['processGroupId'] = processGroupId;
	params['dwViewId'] = dwViewId;
	$.simpleAlert("loading");
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		data: params,
		dataType: "json",
		alert: false,
		success: function (ro) {
			$.simpleAlert("close");
			if (ro.result == "ok") {
				$.simpleAlert(修复成功, "ok", 2000);
			} else {
				var msg = ro.msg;
				if (ro.data && ro.data.desc) {
					msg += "\n" + ro.data.desc;
				}
				$.simpleAlert(msg, "error", 2000);
				setTimeout(function () {
					parent.errorAfertRefresh(msg, window);
				}, 2000);
			}
		}
	});
}

/* save */
function saveHandel() {
	grid.awsGrid("quitEditMode");
	var dwViewId = $('#dwViewId').val();
	var appId = $('#appId').val();
	var ccId = $('#ccId').val();
	var processGroupName = $('#processGroupName').val();
	var processGroupId = $('#processGroupId').val();
	var dataSourceType = getCheckedRadioValue('dataSourceType');
	var dataSource = $('#datasource').val();
	var countSql = "";
	if (dataSourceType == 'sql') {
		dataSource = $('#sqlTextArea').val();
		countSql = $('#sqlCountArea').val();
		if (dataSource == "") {
			$.simpleAlert(SQL语句不允许为空, "info", 2000);
			return;
		}
		var tempSource = dataSource.toUpperCase();
		var whereindex = tempSource.indexOf("WHERE");
		var markindex = tempSource.indexOf("???");
		if (whereindex == -1 || markindex == -1 || markindex <= whereindex) {
			$.simpleAlert(SQL语句必须填写关键字和且要作为查询条件放在关键字后, "info", 4000);
			return;
		}
		if (countSql == "") {
			$.simpleAlert(数据量语句不允许为空, "info", 2000);
			return;
		}
		var tempSource = countSql.toUpperCase();
		var whereindex = tempSource.indexOf("WHERE");
		var markindex = tempSource.indexOf("???");
		if (whereindex == -1 || markindex == -1 || markindex <= whereindex) {
			$.simpleAlert(数据量语句必须填写关键字和且要作为查询条件放在关键字后, "info", 4000);
			return;
		}
	}
	var sqlDataSourceType = $('#sqlDataSourceType').val();
	var ccUUID = $('#ccUUID').val();
	var whereSqlTextArea = $('#whereSqlTextArea').val();
	var pageSize = $('#pagesize').val();
	var dataBaseConn = $('#dataBaseConn').val();
	var isMultiple = getCheckboxValue('ismultiple');
	var isShowNumberCol = getCheckboxValue('isshownumbercol');
	var rowDefHeight = "25";
	var numberCellTotal = getCheckboxValue('numberCellTotal');
	var customSet = getCheckboxValue('customSet');
	var freezeCols = $('#freezeCols').val();
	var wrap = getCheckboxValue('wrap');
	var nowrapTitle = getCheckboxValue('nowrapTitle');
	var iDentifier = getSelectedValue('identifier');
	var behavior = getSelectedValue('behavior');
	var mergeRows = $("#mergeRows").val();
	var color = $(".color.select").attr("value");
	var scheme = $("#scheme").val();
	var tableAlign = $("#tableAlign").val();
	var tableWidth = $("#tableWidth").is(":visible") ? $("#tableWidth").val() : 0;
	if (tableWidth && isNaN(tableWidth)) {
		$.simpleAlert(表格总宽度必须为数字, "info", 2000);
		return false;
	}
	var reportExtend = {
		mergeRows: mergeRows,
		color: color,
		scheme: scheme,
		tableAlign: tableAlign,
		tableWidth: tableWidth
	};
	if (pageSize == "") {
		$.simpleAlert(每页行数行页不允许为空, "info", 2000);
		return false;
	}
	if (whereSqlTextArea.indexOf(";") > 0) {
		$.simpleAlert(Where子语句不允许出现分号, "info", 2000);
		return false;
	}
	// 数值效验
	if (!f_check_number('pagesize')) {
		return;
	}
	if (parseInt(pageSize, 10) < 1) {
		$.simpleAlert(每页行数行页不允许小于1, "info", 2000);
		return false;
	}
	if (!f_check_number('freezeCols')) {
		return;
	}
	if (dataSourceType == '') {
		$.simpleAlert(请选择数据源类型, "info", 2000);
		return;
	}
	if (dataSource.trim() == '') {
		$.simpleAlert(数据源不允许为空, "info", 2000);
		return;
	}
	var column = getGridData();
	if (!column) {
		return;
	}
	if (column.length > 0 && sqlDataSourceChanged && newSql.replace(/\s{2,}/g, " ") != oldSql.replace(/\s{2,}/g, " ")) {
		$.simpleAlert(SQL语句发生变化请切换列属性, "info", 2000);
		return false;
	}
	for (var i in column) {
		if (!tableWidth && column[i].COLUMN_FONTCOLOR && column[i].COLUMN_FONTCOLOR.indexOf("%") > 0) {
			$.simpleAlert(列属性的外观宽度单位出现百分比表格总宽度不允许为空, "info", 2000);
			return;
		}
		if (mergeRows > 0 && column[i].COLUMN_TABLEHEADSORT == "true") {
			$.simpleAlert(合并列大于时不允许出现表头排序 + "]", "info", 2000);
			return;
		}
	}
	var isSelect = getCheckboxValue('isSelect');
	//不允许删除时显示复选框 1为显示 0为不显示
	var params = {};
	params['cmd'] = 'CONSOLE_M_DW_DESIGN_DATAGRID_SAVE';
	params['ccId'] = ccId;
	params['appId'] = appId;
	params['dwViewId'] = dwViewId;
	params['pageSize'] = pageSize;
	params['isMultiple'] = isMultiple;
	params['dataBaseConn'] = dataBaseConn;
	params['isShowNumberCol'] = isShowNumberCol;
	params['rowDefHeight'] = rowDefHeight;
	params['numberCellTotal'] = numberCellTotal;
	params['freezeCols'] = freezeCols;
	params['wrap'] = wrap;
	params['nowrapTitle'] = nowrapTitle;
	params['customSet'] = customSet;
	params['dataSourceType'] = dataSourceType;
	params['sqlDataSourceType'] = sqlDataSourceType;
	params['ccUUID'] = ccUUID;
	params['isSelect'] = isSelect;
	params['dataSource'] = BASE64.encoder(dataSource);
	params['countSql'] = BASE64.encoder(countSql);
	params['extendSql'] = BASE64.encoder(whereSqlTextArea);
	params['iDentifier'] = iDentifier;
	params['reportExtend'] = awsui.encode(reportExtend);
	var targetObj = {behavior: behavior};
	params['behavior'] = escape(JSON.stringify(targetObj));
	params['processGroupName'] = processGroupName;
	params['processGroupId'] = processGroupId;
	params['column'] = awsui.encode(column);
	doAjax(params);
	isGetColumnInfo = false;
	sqlDataSourceChanged = false;
	boDataSourceChanged = false;
}

function doAjax(params) {
	$(".button").attr("disabled", true);
	$(".button").addClass("disable");
	if (!params)
		return;
	params['sid'] = $('#sid').val();
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		data: params,
		dataType: "json",
		alert: false,
		success: function (ro) {
			$(".button").removeAttr("disabled");
			$(".button").removeClass("disable");
			if (ro.data.ids && ro.data.ids == "-1") {
				$.simpleAlert(当前的数据窗口模型 + ro.data.msg + 类型绑定的数据源只能选择主表, "warning", 3000);
				return;
			}
			if (ro.data.ids) {
				$('#ccId').val(ro.data.ids);
				changeGridData(0);
				if (ro.data.msg == "-2") {
					$.simpleAlert(数据保存成功请注意以下提示信息系统检测到当前所选的数据源未绑定流程信息请增加新增行为以便实现对数据的数据管理, "info", "no");
				} else {
					dataSourceTypeBase = params['dataSourceType'];
					$.simpleAlert(保存成功, 'ok', 2000);
				}
				if (ro.data.hasDBImp) {
					$("#impBtn").show();
				} else {
					$("#impBtn").hide();
				}
				if (ro.data.boname != undefined) {
					var notparam = {};
					notparam['processGroupName'] = $(processGroupName).val();
					notparam['processGroupId'] = $(processGroupId).val();
					notparam['appId'] = $(appId).val();
					notparam['dwViewId'] = $(dwViewId).val();
					notparam['boname'] = BASE64.encoder(ro.data.boname);
					notparam['isCreate'] = ro.data.isCreate;
					notparam['oldColumnsList'] = JSON.stringify(ro.data.oldColumnsList);
					notparam['cmd'] = "CONSOLE_M_DW_DESIGN_DATAGRID_SMART_UPDATE";
					notparam['sid'] = $('#sid').val();
					awsui.ajax.request({
						url: './jd',
						type: 'POST',
						data: notparam,
						dataType: "json",
						alert: false,
						success: function (r) {
							var notifyData = r.data.notifyData;
							if (notifyData != undefined && notifyData.length > 0) {
								grid.awsGrid("refreshDataAndView");
								for (var i = 0; i < notifyData.length; i++) {
									var notifyObj = notifyData[i];
									if (notifyObj != undefined) {
										$.notification({
											title: notifyObj.title,
											description: notifyObj.description,
											icon: "&#xe75e;",
											delay: 20000,
											fontSize: 45
										});
									}
								}
							}
						}
					});
				} else {
					var notifyData = ro.data.notifyData;
					if (notifyData != undefined) {
						for (var i = 0; i < notifyData.length; i++) {
							var notifyObj = notifyData[i];
							if (notifyObj != undefined) {
								$.notification({
									title: notifyObj.title,
									description: notifyObj.description,
									icon: "&#xe75e;",
									delay: 20000
								});
							}
						}
					}
				}
			} else {
				var msg = ro.msg;
				if (ro.data && ro.data.desc) {
					msg += "\n" + ro.data.desc;
				}
				$.simpleAlert(msg, "error", 2000);
				setTimeout(function () {
					parent.errorAfertRefresh(msg, window);
				}, 2000);
			}
		}
	});
}

function getGridData() {
	var columns = [];
	var column;
	var griddata = grid.awsGrid("option").dataModel.data;
	var data = [];
	
	function getSize(data) {
		var size = data.length;
		return size < 10 ? ("00" + size) : (size < 100 ? ("0" + size) : ("" + size));
	}
	
	for (var i = 0; i < griddata.length; i++) {
		griddata[i].ORDERINDEX = getSize(data);
		data.push(griddata[i]);
	}
	for (var i = 0; i < sysHideRows.length; i++) {
		sysHideRows[i].ORDERINDEX = getSize(data);
		sysHideRows[i].BACKHIDE = "1";
		data.push(sysHideRows[i]);
	}
	if(window.isUseHideSys !== "true"){
		for (var i = 0; i < sysRows.length; i++) {
			sysRows[i].ORDERINDEX = getSize(data);
			data.push(sysRows[i]);
		}
	}
	var tempFieldIdStrs = "";
	// grid的行数
	for (var i = 0; i < data.length; i++) {
		var v = data[i];
		if (v['HANDLETYPE'] == 0 && v['BACKHIDE'] == 1) {
			//如果是ｄｗ业务字段隐藏则不保存
			continue;
		}
		column = {};
		var fieldId = column['COLUMN_FIELD'] = $.trim(v['COLUMN_FIELD']);
		if (fieldId == null || fieldId == "") {
			$.simpleAlert(列名不允许为空, "info", 2000);
			return false;
		}
		if (/^[0-9]/.test(fieldId)) {
			$.simpleAlert(列名不允许以数字开头, "info", 2000);
			return false;
		}
		if (/["~\!@#\$%\^&\*`\{\}\[\]:\|\?\/;\\]/g.test(fieldId)) {
			$.simpleAlert(列名不允许使用特殊符号, "info", 2000);
			return false;
		}
		var nameLable = $.trim(v['COLUMN_LABEL']);
		if (nameLable == null || nameLable == "") {
			$.simpleAlert(显示名称不允许为空, "info", 2000);
			return false;
		}
		if (/["']+/g.test(nameLable)) {
			$.simpleAlert(显示名称不允许使用英文单引号双引号, "info", 2000);
			return false;
		}
		column['COLUMN_LABEL'] = nameLable;
		column['COLUMN_SORT'] = v['COLUMN_SORT'];
		column['COLUMN_TABLEHEADSORT'] = v['COLUMN_TABLEHEADSORT'] == '' ? false : v['COLUMN_TABLEHEADSORT'];
		column['COLUMN_FONTCOLOR'] = v['COLUMN_FONTCOLOR'];
		column['COLUMN_ALIGN'] = v['COLUMN_ALIGN'] != '' ? v['COLUMN_ALIGN'] : 'left';
		var behavior = v['COLUMN_BEHAVIOR'];
		column['COLUMN_BEHAVIOR'] = v['COLUMN_BEHAVIOR'];
		column['COLUMN_ACTION'] = v['COLUMN_ACTION'];
		column['COLUMN_ISCOUNT'] = v['COLUMN_ISCOUNT'] == '' ? false : v['COLUMN_ISCOUNT'];
		column['COLUMN_EXPORT'] = v['COLUMN_EXPORT'] == '' ? false : v['COLUMN_EXPORT'];
		//是否合计
		column['COLUMN_ISHIDDEN'] = v['COLUMN_ISHIDDEN'] == '' ? false : v['COLUMN_ISHIDDEN'];
		column['COLUMN_ISUSEDVALUE'] = v['COLUMN_ISUSEDVALUE'] == '' ? false : v['COLUMN_ISUSEDVALUE'];
		column['COLUMN_SHOWRULE'] = v['COLUMN_SHOWRULE'];
		column['COLUMN_LENGTH'] = v['COLUMN_LENGTH'];
		column['COLUMN_TABLE'] = v['COLUMN_TABLE'];
		column['COLUMN_ALIAS'] = v['COLUMN_ALIAS'];
		column['COLUMN_TABLEALIAS'] = v['COLUMN_TABLEALIAS'];
		column['COLUMN_UPSHOWRULE'] = v['COLUMN_UPSHOWRULE'];
		column['COLUMN_UPSHOWRULECLASSNAME'] = v['COLUMN_UPSHOWRULECLASSNAME'] == null ? '' : v['COLUMN_UPSHOWRULECLASSNAME'];
		column['COLUMN_SECURITY'] = v['COLUMN_SECURITY'];
		column['COLUMN_SECURITYLEVEL'] = v['COLUMN_SECURITYLEVEL'];
		column['COLUMN_EVENT'] = v['COLUMN_EVENT'];
		column['COLUMN_ID'] = v['COLUMN_ID'];
		column['ORDERINDEX'] = i;
		column['COLUMN_DATATYPE'] = v['COLUMN_DATATYPE'];
		column['HANDLETYPE'] = v['HANDLETYPE'];
		column['BACKHIDE'] = v['BACKHIDE'];
		columns.push(column);
		tempFieldIdStrs += "'" + fieldId + "'";
	}
	for (var i in data) {
		var f = new RegExp("'" + data[i]["COLUMN_FIELD"] + "'", "gim");
		var result = tempFieldIdStrs.match(f);
		if (result != null && result.length > 1) {
			$.simpleAlert(列名不允许重复如果存在虚拟字段请重命名虚拟字段 + "[<font color='blue'>" + data[i]["COLUMN_FIELD"] + "</font>]" + 的名称如果不存在请为数据源的字段使用别名, "info", 4500);
			return false;
		}
	}
	return columns;
}

function getCheckedRadioValue(radioName) {
	var checkedNames = document.getElementsByName(radioName);
	for (var i = 0; i < checkedNames.length; i++) {
		if (checkedNames[i].checked) {
			return checkedNames[i].value;
		}
	}
	return '';
}

function setCheckedRadioValue(radioName, val) {
	$("input[name='" + radioName + "'][value='" + val + "']").check("option", "checked", true);
	changeDataSource();
}

/**
 * 复选框值(根据loopType value 取值)
 */
function getCheckboxValue(checkboxNames) {
	if ($("#" + checkboxNames).prop("checked")) {
		return 1;
	}
	return 0;
}

function getSelectedValue(selectNames) {
	var slt = document.getElementById(selectNames);
	if (slt == null || slt.options == null) {
		return '';
	}
	for (var i = 0; i < slt.options.length; i++)
		if (slt.options[i].selected) {
			return slt.options[i].value;
		}
	return '';
}

function checkBoxExtend(obj, rowIndx, dataIndx) {
	var data = grid.awsGrid("option").dataModel.data;
	var rowData = data[rowIndx];
	var fe = rowData["COLUMN_FIELD"];
	var h = rowData["COLUMN_ISHIDDEN"];
	var u = rowData["COLUMN_ISUSEDVALUE"];
	var t = rowData["COLUMN_DATATYPE"];
	var c = rowData["COLUMN_ISCOUNT"];
	//是否合计
	if (fe.indexOf("_") == 0 && dataIndx == "COLUMN_ISUSEDVALUE" && eval(rowData["COLUMN_ISHIDDEN"])) {
		resetCheckboxStatus(obj);
		$.simpleAlert(该列不允许取消使用值, "info", 2000);
		return;
	}
	if (fe.indexOf("_") == 0 && dataIndx == "COLUMN_ISHIDDEN") {
		rowData["COLUMN_ISUSEDVALUE"] = !eval(rowData[dataIndx]);
		grid.awsGrid("setEditData", rowData);
		grid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: "COLUMN_ISUSEDVALUE"
		});
	}
	if (dataIndx == "COLUMN_ISCOUNT" && !(t == 数值 || t == "NUMBER" || rowData["HANDLETYPE"] == "2" || rowData["HANDLETYPE"] == "3")) {
		$.simpleAlert(该列不是数值列虚拟列或该列为默认列不能进行合计, "info", 2000);
		resetCheckboxStatus(obj);
		return;
	}
	if (dataIndx == "COLUMN_ISCOUNT" && (t == 数值 || t == "NUMBER")) {
		if (fe.indexOf("_") == 0) {//仅判断下划线开头的，现在字段中支持下划线了
			$.simpleAlert(该列不是数值列或该列为默认列不能进行合计, "info", 2000);
			resetCheckboxStatus(obj);
			return;
		}
	}
	//点击checkbox后改变值
	if (rowData[dataIndx] == 'false' || rowData[dataIndx] == false) {
		rowData[dataIndx] = 'true';
	} else {
		rowData[dataIndx] = 'false';
	}
	grid.awsGrid("setEditData", rowData);
	//根据隐藏列重新输出FreezeCols选项
	if (dataIndx == "COLUMN_ISHIDDEN") {
		changeFreezeCols();
		changeMergeRows();
	}
}

function resetCheckboxStatus(obj) {
	if (obj.checked) {
		obj.checked = false;
	} else {
		obj.checked = true;
	}
}

function initGridPanel() {
	$("#saveBtn").bind("click", function () {
		saveHandel();
	});
	$("#impBtn:visible").bind("click", function () {
		perfectDatas();
	});
	var gridOptions = {
		width: "98%",
		minWidth: 30,
		freezeCols: 2,
		flexHeight: true,
		scrollModel: {
			horizontal: true
		},
		selectionModel: {
			mode: "single"
		},
		editable: true,
		topVisible: false,
		bottomVisible: false,
		rowDrag: true,
		sortable: false,
		cellClick: function (event, ui) {
			var dataIndx = ui.dataIndx,
				rowData = grid.awsGrid("getRowData", ui.rowIndx),
				cellData = rowData[dataIndx];
			if (dataIndx == "COLUMN_FONTCOLOR") {
				openFontColorConfigDialog(cellData, ui.rowIndx, dataIndx);
			} else if (dataIndx == "COLUMN_ACTION") {
				columnDrill.openActionDialog(rowData, ui.rowIndx, "COLUMN_ACTION", grid);
			}
			var rowid = rowData["ID"];
			// 编辑行所在flagId值
			if (dataIndx.indexOf('_') == 0) { //当前字段 以_ 开头的
				if (dataIndx == "COLUMN_SORT" && rowid != '0') { // 逻辑判断，设置单元编辑框是只读还是可编辑
					grid.awsGrid("quitEditMode");
					return false;
				}
			}
		}
	};
	var items = [];
	var disableFlag = "";
	var editorFlag = true;
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		disableFlag = "disabled";
		editorFlag = false;
	} else {
		items.push({
			type: 'button',
			cls: 'blue',
			id: 'addColumnBtn',
			label: 添加字段,
			render: function () {
				addColumnBtn();
			}
		}, {
			type: 'button',
			cls: 'red',
			id: 'sel_del',
			label: 删除,
			style: 'display:none',
			render: function () {
				deleteColumn();
			}
		}, {
			type: 'button',
			label: 重置,
			id: 'sel_rest',
			style: 'display:none',
			render: function () {
				resetColumn();
			}
		}, {
			type: 'separator'
		});
		if (getCheckedRadioValue('dataSourceType') == "bo") {
			items.push({
				type: 'button',
				id: 'checkColumnChange',
				label: 检查数据源变化,
				render: function () {
					checkBOColumnChangeHandel();
				}
			});
		}
	}
//    items.push({
//        type: 'button',
//        id: 'colomnOrder',
//        label: '管理排序方案',
//        style: 'display:none',
//        render: function() {
//            openColomnOrder();
//        }
//    });
	items.push({
		type: 'button',
		id: 'multiHeaderSet',
		label: 多级表头,
		style: 'display:none',
		render: function () {
			openMultiHeader();
		}
	});
	items.push({
		type: 'button',
		id: 'batchSetting',
		label: 批量设置,
		style: 'display:none',
		render: function () {
			batchSetting();
		}
	});
	gridOptions.toolbar = {
		cls: 'ui-grid-toolbar',
		items: items
	};
	gridOptions.colModel = [{
		title: 列名,
		dataIndx: "COLUMN_FIELD",
		align: "left",
		width: 110,
		editable: editorFlag,
		editor: function (ui) {
			var $cell = ui.$cell,
				data = ui.data,
				rowIndx = ui.rowIndxPage,
				colIndx = ui.colIndx;
			var columnField = data[rowIndx]["COLUMN_FIELD"];
			if (data[rowIndx]["HANDLETYPE"] != 3) {
				$("<input type='text'  readonly=true value='" + columnField + "'/>").appendTo($cell);
			} else {
				$("<input type='text' value='" + columnField + "' class='aws-grid-editor-default'/>").appendTo($cell);
			}
			$(document).off("selectstart").on("selectstart", "input", function () {
				return true;
			});
		},
		render: function (ui) {
			var rowData = ui.rowData,
				dataIndx = ui.dataIndx,
				cellData = rowData[dataIndx];
			if (rowData["HANDLETYPE"] != 3) {
				return rowData[dataIndx].replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/ /g, "&nbsp;");
			} else {
				return "<font title='" + 虚拟字段 + "' color='blue'>" + rowData[dataIndx] + "</font>";
			}
		},
		getEditCellData: function (ui) {
			var $cell = ui.$cell;
			var value = $cell.children().val();
			if (ui.data.length > 0 && ui.data[ui.rowIndxPage]["HANDLETYPE"] != 3) {
				return value;
			}
			return value.replace(/^_/, "").toUpperCase();
		}
	}, {
		title: 显示名称,
		width: 100,
		showText: true,
		dataIndx: "COLUMN_LABEL",
		editable: editorFlag
	}, {
		title: 外观,
		width: 160,
		dataIndx: "COLUMN_FONTCOLOR",
		render: rendfont,
		editable: false
	}, {
		title: 隐藏,
		width: 45,
		dataIndx: "COLUMN_ISHIDDEN",
		align: "center",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData,
				dataIndx = ui.dataIndx,
				cellData = rowData[dataIndx];
			return "<input " + disableFlag + " type='checkbox' class='awsui-checkbox' " + backIsCheck(cellData) + " onclick='checkBoxExtend(this," + ui.rowIndx + ",\"" + dataIndx + "\")'/>";
		}
	}, {
		title: 使用值,
		width: 55,
		dataIndx: "COLUMN_ISUSEDVALUE",
		align: "center",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData,
				dataIndx = ui.dataIndx,
				cellData = rowData[dataIndx];
			if (rowData["HANDLETYPE"] == "2" || rowData["HANDLETYPE"] == "3") {
				return "";
			}
			return "<input " + disableFlag + " type='checkbox' class='awsui-checkbox' " + backIsCheck(cellData) + " onclick='checkBoxExtend(this," + ui.rowIndx + ",\"" + dataIndx + "\")'/>";
		}
	}, {
		title: AWS_DW_显示规则,
		width: 70,
		dataIndx: "COLUMN_SHOWRULE_CONF",
		render: function (ui) {
			var rowData = ui.rowData;
			var cellData = rowData["COLUMN_SHOWRULE"];
			var showbutton = "";
			var svgi = "<svg  class=\"icon icon-compose\" ><use xlink:href=\"#icon-compose\"/></svg>";
			if (cellData != null && cellData != "") {
				showbutton = "<button  class= 'button' style='height:21px;padding: 0px 14px 1px 6px;' type='button'  onclick=\"openConfiguration(" + ui.rowIndx + ",'" + ui.dataIndx + "', true)\">" + svgi + 修改 + "</button>";
			} else {
				showbutton = "<button  class= 'button small' style='height:21px;padding: 0px 14px 1px;' type='button'  onclick=\"openConfiguration(" + ui.rowIndx + ",'" + ui.dataIndx + "', false)\">" + 配置 + "</button>";
			}
			return showbutton;
		},
		editable: false
	}, {
		title: AWS_DW_显示规则,
		dataIndx: "COLUMN_SHOWRULE",
		hidden: true
	}, {
		title: 修改规则,
		width: 70,
		dataIndx: "COLUMN_SHOWRULE_UPCONF",
		hidden: dwType == 2 ? true : isHidden,
		render: configurationUpdateRenderer,
		editable: false
	}, {
		title: 修改规则,
		width: 60,
		dataIndx: "COLUMN_UPSHOWRULE",
		hidden: true
	}, {
		title: 修改规则事件,
		width: 60,
		dataIndx: "COLUMN_UPSHOWRULECLASSNAME",
		hidden: true
	}, {
		title: 行为,
		width: 65,
		dataIndx: "COLUMN_ACTION",
		render: function (ui) {
			var rowData = ui.rowData;
			var COLUMN_ACTION = rowData["COLUMN_ACTION"]; // 钻取
			var showbutton = "";
			var svgi = "<svg class=\"icon icon-compose\" ><use xlink:href=\"#icon-compose\"/></svg>";
			if (COLUMN_ACTION) {
				showbutton = "<button  class= 'button' style='height:21px;padding: 0px 14px 1px 6px;' type='button'>" + svgi + 修改 + "</button>";
			} else {
				showbutton = "<button  class= 'button small' style='height:21px;padding: 0px 14px 1px;' type='button'>" + 配置 + "</button>";
			}
			return showbutton;
		},
		editable: false
	}, {
		title: 合计,
		width: 45,
		dataIndx: "COLUMN_ISCOUNT",
		align: "center",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData,
				dataIndx = ui.dataIndx,
				cellData = rowData[dataIndx];
			var s = rowData["COLUMN_DATATYPE"];
			var t = rowData["HANDLETYPE"];
			if (s == "NUMBER" && t != 2 && t != 3) {
				return "<input " + disableFlag + " type='checkbox' class='awsui-checkbox' " + backIsCheck(cellData) + " onclick='checkBoxExtend(this," + ui.rowIndx + ",\"" + dataIndx + "\")'/>";
			}
			return "";
		}
	}, {
		title: 对齐,
		width: 60,
		dataIndx: "COLUMN_ALIGN",
		align: "center",
		render: rendAlign,
		editor: function (ui) {
			var $cell = ui.$cell,
				data = ui.data,
				rowIndx = ui.rowIndxPage,
				colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var str = "";
			for (var i = 0; i < alignStore.length; i++) {
				var alignStoreArray = alignStore[i];
				str += "<option value='" + alignStoreArray[0] + "' " + (alignStoreArray[0] == dataCell ? 'selected' : '') + ">" + alignStoreArray[1] + "</option>";
			}
			var $sel = $("<select " + disableFlag + " style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' onblur='selectblur()'>" + str + "</select>").appendTo($cell);
		},
		getEditCellData: saveCell
	}, {
		title: 排序,
		width: 60,
		dataIndx: "COLUMN_SORT",
		render: rendSort,
		hidden: isHideOrder,
		editor: function (ui) {
			var $cell = ui.$cell,
				data = ui.data,
				rowIndx = ui.rowIndxPage,
				colIndx = ui.colIndx;
			if (/^_/.test(data[rowIndx]["COLUMN_FIELD"]) || data[rowIndx]['HANDLETYPE'] == 2 || data[rowIndx]['HANDLETYPE'] == 3) {
				stopEdit(rowIndx, colIndx);
				return false;
			}
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var str = "";
			for (var i = 0; i < sortStore.length; i++) {
				var sortArray = sortStore[i];
				str += "<option value='" + sortArray[0] + "' " + (sortArray[0] == dataCell ? 'selected' : '') + ">" + sortArray[1] + "</option>";
			}
			var $sel = $("<select " + disableFlag + " style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' onblur='selectblur()' >" + str + "</select>").appendTo($cell);
		},
		getEditCellData: saveCell
	}, {
		title: 事件,
		dataIndx: "COLUMN_EVENT",
		hidden: true
	}, {
		title: 数据类型,
		dataIndx: "COLUMN_DATATYPE",
		hidden: true
	}, {
		title: "ID",
		dataIndx: "COLUMN_ID",
		hidden: true
	}, {
		title: "ORDERINDEX",
		dataIndx: "ORDERINDEX",
		hidden: true
	}, {
		title: 组件类型,
		dataIndx: "DISPLACE",
		hidden: true
	}, {
		title: 导出,
		width: 65,
		dataIndx: "COLUMN_EXPORT",
		align: "center",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData,
				dataIndx = ui.dataIndx,
				cellData = rowData[dataIndx];
			var t = rowData["HANDLETYPE"];
			if (t != 2 && t != 3) {
				return "<input " + disableFlag + " type='checkbox' class='awsui-checkbox' " + backIsCheck(cellData) + " onclick='checkBoxExtend(this," + ui.rowIndx + ",\"" + dataIndx + "\")'/>";
			} else {
				return "";
			}
		}
	}, {
		title: 表头排序,
		width: 65,
		dataIndx: "COLUMN_TABLEHEADSORT",
		align: "center",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			return "<input " + disableFlag + " type='checkbox' class='awsui-checkbox' " + backIsCheck(cellData) + " onclick='checkBoxExtend(this," + ui.rowIndx + ",\"" + dataIndx + "\")'/>";
		}
	}, {
		title: AWS_DW_访问权限,
		width: 60,
		dataIndx: "COLUMN_SECURITY",
		align: "center",
		editable: false,
		hidden: true,
		render: function (ui) {
			var rowData = ui.rowData,
				dataIndx = ui.dataIndx,
				cellData = rowData[dataIndx];
			var id = rowData['COLUMN_ID'];
			if (id != null && id != "" && id != 0) {
				if (cellData == "" || cellData == null) {
					return "<a href='#' onclick='openAc(\"" + id + "\",\"" + 列访问权限 + "\");return false;'>" + 授权 + "</a>";
				} else {
					return "<a href='#' onclick='openAc(\"" + id + "\",\"" + 列访问权限 + "\");return false;' title='" + 点击查看权限 + "'>" + 已授权 + "</a>";
				}
			} else {
				return "<a href='#'style='color:gray' onclick='openAc();return false;'>" + 授权 + "</a>";
			}
		}
	}];
	if (isHighSecurity) {
		gridOptions.colModel.push({
			title: 密级级别,
			width: 60,
			align: "center",
			dataIndx: "COLUMN_SECURITYLEVEL",
			render: rendSecurity,
			hidden: isHideOrder,
			editor: function (ui) {
				var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
				if (/^_/.test(data[rowIndx]["COLUMN_FIELD"]) || data[rowIndx]['HANDLETYPE'] == 2 || data[rowIndx]['HANDLETYPE'] == 3) {
					stopEdit(rowIndx, colIndx);
					return false;
				}
				var dataCell = $.trim(data[rowIndx][colIndx]);
				var str = "";
				for (var i = 0; i < securityLevelStore.length; i++) {
					var securityArray = securityLevelStore[i];
					str += "<option value='" + securityArray[0] + "' " + (securityArray[0] == dataCell ? 'selected' : '') + ">" + securityArray[1] + "</option>";
				}
				var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' onblur='selectblur()' >" + str + "</select>").appendTo($cell);
			},
			getEditCellData: saveCell
		});
	} else {
		gridOptions.colModel.push({
			title: 密级级别,
			dataIndx: "COLUMN_SECURITYLEVEL",
			hidden: true
		});
	}
	var sqlDataSourceType = $('#sqlDataSourceType').val();
	var ccUUID = $('#ccUUID').val();
	var dataSource = $('#datasource').val();
	dataSource = dataSource.replace(/\+/g, "<''!_!''>");
	gridOptions.dataModel = {
		location: "remote",
		method: "POST",
		filterIndx: "",
		filterValue: "",
		dataType: "JSON",
		sorting: "local",
		sortIndx: "ORDERINDEX",
		sortDir: "up",
		getUrl: function () {
			var url = './jd?sid=' + $('#sid').val();
			return {
				url: url,
				data: {
					cmd: 'CONSOLE_M_DW_DESIGN_DATAGRID_DATASOURCE_COLUMN_DATA_JSON',
					appId: $('#appId').val(),
					ccId: $('#ccId').val(),
					dwViewId: $('#dwViewId').val(),
					dataSourceType: dataSourceType,
					columnType: 0,
					dataSource: BASE64.encoder(dataSource),
					processGroupName: $('#processGroupName').val(),
					processGroupId: $('#processGroupId').val(),
					sqlDataSourceType: sqlDataSourceType,
					ccUUID: ccUUID
				}
			};
		},
		getData: function (data) {
			if (data.result != "error") {
				sysHideRows = data.sysHideRows;
				sysRows = data.sysRows;
				$("#colomnOrder").show();
				$("#multiHeaderSet").show();
				if (data.gridData != null && data.gridData.length > 1) {
					$("#batchSetting").show();
				} else {
					$("#batchSetting").hide();
				}
			} else {
				$("#colomnOrder").hide();
				$("#multiHeaderSet").hide();
				$("#sysColumn").hide();
				$("#batchSetting").hide();
				$.simpleAlert(data.msg, "error", 2000);
				return {
					data: null
				};
			}
			if (data.gridData.length == 0 && !window.focusTabScrollOnce) {
				parent.changeTabScroll.focusTabScroll("designDatalistZone");
				window.focusTabScrollOnce = true;
			}
			if(window.isUseHideSys === "true") {
				data.gridData = data.gridData.concat(sysRows);
			}
			return {
				data: data.gridData
			};
		}
	};
	grid = $("#griddata").awsGrid(gridOptions);
	grid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx,
			data = ui.dataModel.data;
		data[rowIndx][1] = true;
		doIsShowButton();
		grid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	grid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		if (data.length > 0) {
			data[rowIndx][1] = false;
			doIsShowButton(true);
			grid.awsGrid("refreshCell", {
				rowIndx: rowIndx,
				dataIndx: 1
			});
		}
	});
	grid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		if (data.length > 0) {
			var check = ui.$td.find("input[type=checkbox]");
			if (column && column.dataIndx == 1) {
				if (data[rowIndx]["selectedRow"]) {
					grid.awsGrid("selection", {
						type: 'row',
						method: 'remove',
						rowIndx: rowIndx
					});
				} else {
					grid.awsGrid("selection", {
						type: 'row',
						method: 'add',
						rowIndx: rowIndx
					});
				}
				evt.stopPropagation();
				return false;
			}
		}
	});
	grid.on("awsgridrefresh", function (evt, ui) {
		doIsShowButton();
		if (!window.focusTabScrollOnce) {
			parent.changeTabScroll.focusTabScroll("designDatalistZone");
			window.focusTabScrollOnce = true;
		}
	});
	//退出编辑状态时的事件(修改显示)
	grid.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 && evt.keyCode != 9) {
			grid.awsGrid("saveEditCell");
		}
	});
	grid.awsGrid("option", "rowDragCallback", function (source, target) {
		return true;
	});
	grid.awsGrid("option", "rowDragSuccessCallback", function (source, target) {
		var data = grid.awsGrid("option").dataModel.data;
		var n = 1;
		for (var i = 0; i < data.length; i++) {
			data[i]['ORDERINDEX'] = n++;
			grid.awsGrid("setEditData", data[i]);
		}
		return true;
	});
	$("#more-contextmenu").hover(function () {
		clearTimeout($("#more-contextmenu").data("ss"));
	}, function (e) {
		$("#more-contextmenu").menu("close");
	});
}

function doIsShowButton(isUnSelect) {
	var rowindexs = grid.awsGrid("getSelectRowIndx");
	if (rowindexs != null && rowindexs.length > (isUnSelect ? 1 : 0)) {
		$("button[id^='sel_']").show();
	} else {
		$("button[id^='sel_']").hide();
	}
}

//修改规则render
function configurationUpdateRenderer(ui) {
	var rowData = ui.rowData,
		dataIndx = ui.dataIndx,
		cellData = rowData[dataIndx],
		rowIndex = ui.rowIndx;
	var showbutton = "";
	var svgi = "<svg  class=\"icon icon-compose\" ><use xlink:href=\"#icon-compose\"/></svg>";
	var fieldName = rowData['COLUMN_FIELD'];
	if (fieldName.indexOf('_') != 0 && rowData['COLUMN_LENGTH'] != -1 && rowData['HANDLETYPE'] != 2 && rowData['HANDLETYPE'] != 3) { //当前字段不是以_ 开头的,长度不能为-1,不能是虚拟字段
		var data = rowData['COLUMN_UPSHOWRULE'];
		if (data != null && data != "") {
			showbutton = "<button  class= 'button' style='height:21px;padding: 0px 14px 1px 6px;' type='button'  onclick=\"openUpConfiguration(" + rowIndex + ",'" + dataIndx + "', true)\">" + svgi + 修改 + "</button>";
		} else {
			showbutton = "<button  class= 'button small' style='height:21px;padding: 0px 14px 1px;'  type='button'  onclick=\"openUpConfiguration(" + rowIndex + ",'" + dataIndx + "', false)\">" + 配置 + "</button>";
		}
	}
	return showbutton;
}

function rendSecurity(ui) {
	var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
	var fieldName = rowData['COLUMN_FIELD'];
	if (fieldName.indexOf('_') != 0 && rowData['HANDLETYPE'] == 0) { // 当前字段不是以_ 开头的,并且不能是虚拟字段
		if (cellData == '' || cellData == null) {
			return '';
		}
		for (var i = 0; i < securityLevelStore.length; i++) {
			var tmpValue = securityLevelStore[i];
			if (tmpValue.length > 1) {
				if (tmpValue[0] == cellData) {
					return tmpValue[1];
				}
			}
		}
	} else {
		return '';
	}
}

function checkBOColumnChangeHandel() {
	var editData = grid.awsGrid("getEditData");
	if (editData != null && editData.length > 0) {
		$.simpleAlert(请保存数据后再检查存储字段变化, "info", 2000);
		return false;
	}
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		dataType: "json",
		data: {
			sid: document.getElementById('sid').value,
			cmd: "CONSOLE_M_DW_DESIGN_DATAGRID_CHECKBOCOLUMNCHANGE_QUERY",
			ccId: document.getElementById('ccId').value,
			appId: document.getElementById('appId').value,
			dwViewId: document.getElementById('dwViewId').value,
			processGroupName: document.getElementById('processGroupName').value,
			processGroupId: document.getElementById('processGroupId').value
		},
		alert: false,
		success: function (ro) {
			if (ro.result == "error") {
				var msg = ro.msg;
				if (ro.data && ro.data.desc) {
					msg += "\n" + ro.data.desc;
				}
				$.simpleAlert(msg, "error", 2000);
			} else {
				if (ro.msg == "") {
					$.simpleAlert(没有存储字段变化, "info", 2000);
				} else {
					grid.awsGrid("refreshDataAndView");
					$.simpleAlert(ro.msg, "ok", 5000);
				}
			}
		}
	});
}

//打开修改规则窗口
function openUpConfiguration(rowIndex, columnIndex, isShowClearBtn) {
	var rowData = grid.awsGrid("getRowData", rowIndex);
	var rule = rowData["COLUMN_UPSHOWRULE"] != null ? rowData["COLUMN_UPSHOWRULE"] : "";
	var className = rowData["COLUMN_UPSHOWRULECLASSNAME"];
	var buttons = [{
		text: 确定,
		cls: "blue",
		handler: function () {
			var rowData = grid.awsGrid("getRowData", rowIndex);
			FrmDialog.win().getDisplayUpdateValue(rowData);
			grid.awsGrid("setEditData", rowData);
			grid.awsGrid("refreshCell", {
				rowIndx: rowIndex,
				dataIndx: 'COLUMN_SHOWRULE_UPCONF'
			});
		}
	}];
	if (isShowClearBtn) {
		buttons[1] = {
			text: 清除,
			cls: "green",
			handler: function () {
				$.confirm({
					title: 提示,
					content: 确定要清除该配置吗,
					onConfirm: function () {
						var rowData = grid.awsGrid("getRowData", rowIndex);
						rowData['COLUMN_UPSHOWRULE'] = "";
						rowData['COLUMN_UPSHOWRULECLASSNAME'] = "";
						grid.awsGrid("setEditData", rowData);
						grid.awsGrid("refreshCell", {
							rowIndx: rowIndex,
							dataIndx: 'COLUMN_SHOWRULE_UPCONF'
						});
						FrmDialog.close();
					}
				});
			}
		};
	}
	buttons[buttons.length] = {
		text: 取消,
		handler: function () {
			FrmDialog.close();
		}
	};
	var url;
	if (rule != null && rule != "") {
		url = "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_M_DW_DESIGN_DATAGRID_SHOWUPDATERULE_CONFIG_OPEN&appId=" + $("#appId").val() + "&javaeventinterface=" + className + "&rowIndx=" + rowIndex;
	} else {
		url = "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_M_DW_DESIGN_DATAGRID_SHOWUPDATERULE_CONFIG_OPEN&appId=" + $("#appId").val() + "&rowIndx=" + rowIndex;
	}
	rule = typeof(rule) == "object" ? JSON.stringify(rule) : rule;
	rule = escape(rule);
	var winSize = autoWinSize();
	FrmDialog.open({
		height: winSize.height,
		width: winSize.width,
		title: 修改规则配置,
		buttons: buttons,
		url: url,
		data: {
			rule: rule
		},
		id: "modifyRuleDialog"
	});
}

function openConfiguration(rowIndex, columnIndex, isShowClearBtn) {
	var rowData = grid.awsGrid("getRowData", rowIndex);
	var rule = rowData["COLUMN_SHOWRULE"];
	var buttons = [];
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
	} else {
		buttons.push({
			text: 确定,
			cls: "blue",
			handler: function () {
				var rowData = grid.awsGrid("getRowData", rowIndex);
				rowData = FrmDialog.win().getDisplayValue(rowData);
				grid.awsGrid("setEditData", rowData);
				grid.awsGrid("refreshCell", {
					rowIndx: rowIndex,
					dataIndx: 'COLUMN_SHOWRULE_CONF'
				});
			}
		});
		if (isShowClearBtn) {
			buttons[1] = {
				text: 清除,
				cls: "green",
				handler: function () {
					$.confirm({
						title: 提示,
						content: 确定要清除该配置吗,
						onConfirm: function () {
							var rowData = grid.awsGrid("getRowData", rowIndex);
							rowData["COLUMN_SHOWRULE"] = '';
							grid.awsGrid("refreshCell", {
								rowIndx: rowIndex,
								dataIndx: 'COLUMN_SHOWRULE_CONF'
							});
							FrmDialog.close();
						}
					});
				}
			};
		}
	}
	buttons[buttons.length] = {
		text: 取消,
		handler: function () {
			FrmDialog.close();
		}
	};
	var winSize = autoWinSize();
	rule = typeof(rule) == "object" ? JSON.stringify(rule) : rule;
	rule = escape(rule);
	FrmDialog.open({
		height: winSize.height,
		width: winSize.width,
		buttons: buttons,
		title: 显示规则配置,
		url: './w',
		data: {
			rule: rule,
			rowIndx: rowIndex,
			cmd: 'CONSOLE_M_DW_DESIGN_DATAGRID_SHOWRULE_CONFIG_OPEN',
			sid: $('#sid').val(),
			appId: $('#appId').val(),
			boItemName: rowData["COLUMN_FIELD"],
			boName: $('#datasource').val(),
			processGroupName: $('#processGroupName').val(),
			processGroupId: $('#processGroupId').val()
		},
		id: "showRuleDialog"
	});
}

function changeGridData(columnType, isCompare, isKeepData) {
	var dataSourceType = getCheckedRadioValue('dataSourceType');
	var dataSource = document.getElementById('datasource').value;
	if (columnType == null) {
		//如果切换回以前视图则直接调用原来配置
		if (dataSourceType == dataSourceTypeBase) {
			columnType = 0;
		} else {
			columnType = 1;
		}
	}
	if (dataSourceType == 'sql') {
		dataSource = $('#sqlTextArea').val();
	}
	if (dataSource == "") {
		return;
	}
	var sqlDataSourceType = document.getElementById('sqlDataSourceType').value;
	var ccUUID = document.getElementById('ccUUID').value;
	var dataModel = grid.awsGrid("option", "dataModel");
	dataSource = dataSource.replace(/\+/g, "<''!_!''>").replace(/\?\?\?/g, " 1=1 ");
	//dataSource = escape(dataSource);
	var datap = {
		cmd: 'CONSOLE_M_DW_DESIGN_DATAGRID_DATASOURCE_COLUMN_DATA_JSON',
		appId: $('#appId').val(),
		ccId: $('#ccId').val(),
		dwViewId: $('#dwViewId').val(),
		dataSourceType: dataSourceType,
		columnType: columnType,
		dataSource: BASE64.encoder(dataSource),
		processGroupName: $('#processGroupName').val(),
		processGroupId: $('#processGroupId').val(),
		sqlDataSourceType: sqlDataSourceType,
		ccUUID: ccUUID
	};
	if (columnType == 0) {
		//如果0时直接读取配置
		dataModel.getUrl = function () {
			var url = './jd?sid=' + $('#sid').val();
			return {
				url: url,
				data: datap
			};
		};
		grid.awsGrid("refreshDataAndView");
	} else {
		//获取数据库里的数据
		awsui.ajax.request({
			url: './jd?sid=' + $('#sid').val(),
			type: 'POST',
			data: datap,
			dataType: "json",
			alert: false,
			success: function (data) {
				if (data.result != "error") {
					if (!isKeepData) {
						grid.awsGrid("clearAllData");
						sqlDataSourceChanged = false;//切换数据源后更改字段时要改变这个状态；
					}
					sysHideRows = data.gridData;
					for (var i = 0; i < data.sysHideRows.length; i++) {
						sysHideRows.push(data.sysHideRows[i]);
					}
					sysRows = data.sysRows;
					setSysColumnDisplay(isCompare);
					$("#colomnOrder").show();
					$("#multiHeaderSet").show();
					openSysColumn();
				} else {
					$("#colomnOrder").hide();
					$("#multiHeaderSet").hide();
					$("#batchSetting").hide();
					$("#sysColumn").hide();
					var msg = data.msg;
					if (data.data && data.data.desc) {
						msg += "\n" + data.data.desc;
					}
					$.simpleAlert(msg, "error", 2000);
					setTimeout(function () {
						parent.errorAfertRefresh(msg, window);
					}, 2000);
					return {
						data: null
					};
				}
			}
		});
	}
}

function f_check_number(objId) {
	var inputObj = $("#" + objId);
	var value = inputObj.val();
	if (value == "") {
		return true;
	}
	
	function isNum(value, fieldN) {
		if (/^\d+$/.test(value)) {
			if (fieldN.indexOf(默认行高度) > -1) {
				if (parseInt(value, 10) < 16) {
					$.simpleAlert(fieldN + 不能小于 + "16px", "info", 2000);
					inputObj.focus();
					return false;
				}
			}
			return true;
		} else {
			$.simpleAlert(fieldN + 不能输入非数字, "info", 2000);
			inputObj.focus();
			return false;
		}
	}
	
	function isPNum(value, fieldN) {
		var m = /^\d+$/.test(value);
		if (m)
			return m;
		if (/^\d+%$/.test(value)) {
			var i = parseInt(value, 10);
			if (i > 99 || i < 4) {
				$.simpleAlert(fieldN + 百分比范围为 + "3%~99%", "info", 2000);
				inputObj.focus();
				return false;
			}
			return true;
		} else {
			$.simpleAlert(fieldN + 只允许输入数字或数字百分比, "info", 2000);
			inputObj.focus();
			return false;
		}
	}
	
	var fieldN = "";
	switch (inputObj.attr("id")) {
		case "pagesize":
			fieldN = 每页行数行页;
			return isNum(value, fieldN);
		case "freezeCols":
			fieldN = 列锁的起始列数;
			return isNum(value, fieldN);
		case "showNumberColWidth":
			fieldN = 序号列宽度;
			return isNum(value, fieldN);
		case "rowDefHeight":
			fieldN = 默认行高度;
			return isNum(value, fieldN);
			break;
	}
}

function rendSort(ui) {
	var rowData = ui.rowData,
		dataIndx = ui.dataIndx,
		cellData = rowData[dataIndx];
	var fieldName = rowData['COLUMN_FIELD'];
	if (fieldName.indexOf('_') != 0 && rowData['HANDLETYPE'] == 0) { //当前字段不是以_ 开头的,并且不能是虚拟字段
		if (cellData == '' || cellData == null) {
			return 不排序;
		}
		for (var i = 0; i < sortStore.length; i++) {
			var tmpValue = sortStore[i];
			if (tmpValue.length > 1) {
				if (tmpValue[0] == cellData) {
					return tmpValue[1];
				}
			}
		}
	} else {
		return '';
	}
}

function rendAlign(ui) {
	var rowData = ui.rowData,
		dataIndx = ui.dataIndx,
		cellData = rowData[dataIndx];
	if (cellData == '') {
		return 居左;
	}
	for (var i = 0; i < alignStore.length; i++) {
		var tmpAlign = alignStore[i];
		if (tmpAlign.length > 1) {
			if (tmpAlign[0] == cellData) {
				return tmpAlign[1];
			}
		}
	}
}

function rendfont(ui) {
	var rowData = ui.rowData,
		dataIndx = ui.dataIndx,
		cellData = rowData[dataIndx];
	var fontStr = '';
	if (cellData.trim().length > 0) {
		var colWidth = matchValue(cellData, '_colWidth{', '}colWidth_');
		var fontSize = matchValue(cellData, '_fontSize{', '}fontSize_');
		var fontColor = matchValue(cellData, '_fontColor{', '}fontColor_');
		var backgroundColor = matchValue(cellData, '_backgroundColor{', '}backgroundColor_');
		var colWidthUnits = matchValue(cellData, '_colWidthUnits{', '}colWidthUnits_');
		if ($("#tableWidth").is(":hidden") && colWidthUnits == "%") {
			$("#tableWidth").parent().parent().parent().show();
		} else {
			checkTableWidth();
		}
		if (colWidth.trim().length > 0 && colWidthUnits.trim().length > 0) {
			fontStr = fontStr + 列宽 + ':' + colWidth + colWidthUnits + ';';
		}
		if (fontSize.trim().length > 0) {
			fontStr = fontStr + 字体大小 + ':' + fontSize + ';';
		}
		if (fontColor.trim().length > 0) {
			fontStr = fontStr + 字体颜色 + ':' + fontColor + ';';
		}
		if (backgroundColor.trim().length > 0) {
			fontStr = fontStr + 背景色 + ':' + backgroundColor;
		}
	}
	fontStr = '<span style="cursor:pointer" title=' + fontStr + '>' + fontStr;
	fontStr += '</span>';
	return fontStr;
}

function checkTableWidth() { // 检查改变列表总宽的显示与否
	var column = getGridData();
	if (column) {
		for (var i in column) {
			if (column[i].COLUMN_FONTCOLOR && column[i].COLUMN_FONTCOLOR.indexOf("%") > 0) {
				$("#tableWidth").parent().parent().parent().show();
				return;
			}
		}
		$("#tableWidth").parent().parent().parent().hide();
	}
}

function matchValue(str0, str1, str2) {
	if (str0.length == 0) {
		return '';
	}
	var str1Length = str1.length;
	if (str1Length == 0) {
		return '';
	}
	var indexof = str0.indexOf(str1);
	if (indexof == -1) {
		return '';
	}
	var lastIndexof = str0.lastIndexOf(str2);
	if (lastIndexof == -1) {
		return '';
	}
	var tmpStr = str0.substring(indexof + str1Length, lastIndexof);
	return tmpStr;
}

function changeDataSource() {
	var sqlValue = getCheckedRadioValue('dataSourceType');
	//如果未更换数据源只是点一下则退出
//    if (dataSourceType == sqlValue) {
//        return false;
//    }
	var editdata = grid.awsGrid("getEditData");
	var isOk;
	if (editdata != null) {
		awsui.MessageBox.confirm(提醒您当前的数据可能会丢失, 您当前数据未保存切换数据源不会保留此次更改您确定要不保存数据切换数据源吗, changeDataSourceOk, changeDataSourceNo);
	} else {
		changeDataSourceOk();
	}
}

//sql数据源时，判断是否选择cc数据源或当前bpmn数据源
function changeCC(obj) {
	$('#sqlDataSourceType').val(obj.value == 'local' || obj.value == '' ? "awsdf" : "awscc");
}

var  changeDataSourceOk = function () {
	var sqlValue = getCheckedRadioValue('dataSourceType');
	if (sqlValue == 'bo') {
		document.getElementById('ds_sql1').style.display = '';
		document.getElementById('tr_sql1').style.display = '';
		document.getElementById('tr_sql1_1').style.display = '';
		document.getElementById('ccUUID').style.display = 'none';
		document.getElementById('ccUUID').style.display = 'none';
		$('#ds_sql1').next().css("display", 'none');
		document.getElementById('tr_sql2').style.display = 'none';
		document.getElementById('tr_sql2tip').style.display = 'none';
		if ($('#checkColumnChange').length == 0 && !(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth)) {
			$("div.aws-grid-toolbar.ui-grid-toolbar").append("<button id=\"checkColumnChange\" type=\"button\" class=\"button\" style=\"margin: 1px 8px 0px 0px; display: inline-block;\">" + 检查存储字段变化 + "</button>");
			$('#checkColumnChange').on("click", function () {
				checkBOColumnChangeHandel();
			});
		} else {
			$('#checkColumnChange').show();
		}
	} else if (sqlValue == 'sql') {
		document.getElementById('ds_sql1').style.display = 'none';
		document.getElementById('tr_sql1').style.display = 'none';
		document.getElementById('tr_sql1_1').style.display = 'none';
		document.getElementById('ccUUID').style.display = '';
		$('#ds_sql1').next().css("display", '');
		$('#tr_sql2').show();
		$('#tr_sql2tip').show();
		$('#tr_sql2').css('visibility', 'visible');
		$('#tr_sql2tip').css('visibility', 'visible');
		/*document.getElementById('tr_sql2').style.display = '';
		document.getElementById('tr_sql2tip').style.display = '';*/
		$('#checkColumnChange').hide();
		if(typeof (sql_editor) =='undefined'){
			sql_editor=$("#sqlTextArea").awsfullsql({
				codeMirrorDef:{
					lineNumbers:true,
					theme:'dracula'
				},
				fullSqlDef:{
					isFull:false
				}
			});
			$("#sqlTextAreaTip").show();
		}
		sql_editor.on("blur",function () {
			compareSQL();
		});
		sql_editor.on("change",function () {
			sqlDataSourceChanged=true;
		});
		if(typeof (sql_count_editor) =='undefined'){
			sql_count_editor=$("#sqlCountArea").awsfullsql({
				codeMirrorDef:{
					lineNumbers:true,
					theme:'dracula'
				},
				fullSqlDef:{
					isFull:false
				}
			});
			$("#sqlCountAreaTip").show();
		}
	}
	dataSourceType = sqlValue;
	if (!$("#sqlTextArea").is(":hidden")) {
		if(typeof (sql_editor) =='undefined'){
			sql_editor=$("#sqlTextArea").awsfullsql({
				codeMirrorDef:{
					lineNumbers:true,
					theme:'dracula'
				},
				fullSqlDef:{
					isFull:false
				}
			});
			$("#sqlTextAreaTip").show();
		}
		if(typeof (sql_count_editor) =='undefined'){
			sql_count_editor=$("#sqlCountArea").awsfullsql({
				codeMirrorDef:{
					lineNumbers:true,
					theme:'dracula'
				},
				fullSqlDef:{
					isFull:false
				}
			});
			$("#sqlCountAreaTip").show();
		}
		$("#sqlTextArea").atFormula({
			sid: frmMain.sid.value
		});
		if ($("#sqlTextArea").val() == "") {
			grid.awsGrid("clearAllData");
			sqlDataSourceChanged = false;//切换数据源后更改字段时要改变这个状态；
			return;
		}
	}
	if (!$("#whereSqlTextArea").is(":hidden")) {
		if(typeof (bo_sql_editor) =='undefined'){
			bo_sql_editor=$("#whereSqlTextArea").awsfullsql({
				codeMirrorDef:{
					lineNumbers:true,
					theme:'dracula'
				},
				fullSqlDef:{
					isFull:false
				}
			});
			$("#whereSqlTextAreaTip").show();
		}
		
		$("#whereSqlTextArea").atFormula({
			sid: frmMain.sid.value
		});
		if ($("#datasource").val() == "") {
			grid.awsGrid("clearAllData");
			sqlDataSourceChanged = false;//切换数据源后更改字段时要改变这个状态；
			return;
		}
	}
	changeGridData();
};
var changeDataSourceNo = function () {
	if (dataSourceType == "sql") {
		setCheckedRadioValue("dataSourceType", "sql");
	} else {
		setCheckedRadioValue("dataSourceType", "bo");
	}
};

// 自定义行为的新增
function addBehaviour() {
	var winSize = autoWinSize();
	var buttons = [{
		text: 确定,
		cls: "blue",
		handler: function () {
			FrmDialog.win().saveBehaviour(0);
		}
	}, {
		text: 关闭,
		handler: function () {
			FrmDialog.close();
		}
	}];
	FrmDialog.open({
		width: winSize.width,
		height: winSize.height,
		buttons: buttons,
		title: 新增行为,
		url: './w',
		data: {
			cmd: 'CONSOLE_M_DW_CUSTOM_BEHAVIOUR_OPEN',
			sid: parent.document.getElementById('sid').value,
			appId: $("#appId").val(),
			dwViewId: parent.document.getElementById('dwViewId').value,
			processGroupId: parent.document.getElementById('processGroupId').value,
			rowindexs: -1
		},
		id: "customBehaviorDialog"
	});
}

// 自定义行为的修改
function modifyBehaviour() {
	var winSize = autoWinSize();
	var value = "";
	var text = "";
	var behavior = getSelectedValue('behavior');
	if (behavior == "" || behavior.length <= 0) {
		$.simpleAlert(请选择要修改的行为, "info", 2000);
		return;
	}
	var buttons = [{
		text: 确定,
		cls: "blue",
		handler: function () {
			FrmDialog.win().saveBehaviour(1);
			parent.$.simpleAlert(修改成功, "ok", 2000);
		}
	}, {
		text: 关闭,
		handler: function () {
			FrmDialog.close();
		}
	}];
	FrmDialog.open({
		width: winSize.width,
		height: winSize.height,
		buttons: buttons,
		title: 修改行为,
		url: './w',
		data: {
			cmd: 'CONSOLE_M_DW_CUSTOM_BEHAVIOUR_OPEN',
			sid: parent.document.getElementById('sid').value,
			dwViewId: parent.document.getElementById('dwViewId').value,
			processGroupId: parent.document.getElementById('processGroupId').value,
			btId: behavior,
			appId: $("#appId").val(),
			rowindexs: -1
		},
		id: "customBehaviorDialog"
	});
}

// 自定义行为的删除
function deleteBehaviour() {
	var dwViewId = document.getElementById("dwViewId").value;
	var behavior = getSelectedValue('behavior');
	if (behavior == "" || behavior.length <= 0) {
		$.simpleAlert(请选择要删除的行为, "info", 2000);
		return;
	}
	if (behavior.length < 27) {
		$.simpleAlert(该行为属于系统内置不支持删除, "info", 2000);
		return;
	}
	awsui.MessageBox.confirm(提示, 确定要删除吗, function () {
		var sid = parent.$('#sid').val();
		var processGroupName = parent.$('#processGroupName').val();
		var processGroupId = parent.$('#processGroupId').val();
		// ajax提交删除
		var params = {};
		params['sid'] = sid;
		params['cmd'] = "CONSOLE_M_DW_CUSTOM_BEHAVIOUR_EXIST_QUERY";
		params['processGroupName'] = processGroupName;
		params['processGroupId'] = processGroupId;
		params['btid'] = behavior;
		params['appId'] = $("#appId").val();
		params['dwViewId'] = dwViewId;
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			dataType: "json",
			data: params,
			alert: false,
			success: function (ro) {
				if (ro.msg == "isExist") {
					awsui.MessageBox.confirm(提示, 该行为正在被使用是否删除, suiteddeleteBehaviour, null);
				} else if (ro.msg == "notExist") {
					suiteddeleteBehaviour();
				}
			}
		});
	}, null);
}

function suiteddeleteBehaviour() {
	var dwViewId = document.getElementById("dwViewId").value;
	var behavior = getSelectedValue('behavior');
	var sid = parent.document.getElementById('sid').value;
	var processGroupName = parent.document.getElementById('processGroupName').value;
	var processGroupId = parent.document.getElementById('processGroupId').value;
	// ajax提交删除
	var params = {};
	params['sid'] = sid;
	params['cmd'] = "CONSOLE_M_DW_CUSTOM_BEHAVIOUR_REMOVE";
	params['processGroupName'] = processGroupName;
	params['processGroupId'] = processGroupId;
	params['btid'] = behavior;
	params['dwViewId'] = dwViewId;
	params['appId'] = $("#appId").val();
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		data: params,
		alert: false,
		dataType: "json",
		success: function (ro) {
			if ("ok" == ro.result) {
				setDataGridBehavior(ro.data.behaviorJsonData);
				initSelectByJson("");
				$.simpleAlert(删除成功, "ok", 2000);
				initColumnSelectByJson(behavior, true);
				checkBehaviorButton();
				checkBehaviorInGridData(behavior);
			} else if ("error" == ro.result) {
				var msg = ro.msg;
				if (ro.data && ro.data.desc) {
					msg += "\n" + ro.data.desc;
				}
				$.simpleAlert(msg, "error", 2000);
				setTimeout(function () {
					parent.errorAfertRefresh(msg, window);
				}, 2000);
				return false;
			}
		}
	});
}

//检查grid里面是否包含已经删除的事件
function checkBehaviorInGridData(behavior) {
	var column = getGridData(grid, false);
	if (column) {
		for (var i in column) {
			if (column[i].COLUMN_ACTION && column[i].COLUMN_ACTION.toString().indexOf(behavior) > 0) {
				var rowData = grid.awsGrid("getRowData", i);
				rowData["COLUMN_ACTION"] = "";
				grid.awsGrid("refreshCell", {
					rowIndx: i,
					dataIndx: 'COLUMN_ACTION'
				});
			}
		}
	}
}

function initBehaviorConfig() {
	var config = $("#behaviorConfig").val();
	if (config.indexOf("|") > -1) {
		var arr = config.split("|");
		$('#compTitle').val(matchValue(config, '_title{', '}title_'));
		$('#winWidth').val(arr[2]);
		$('#winHeight').val(arr[3]);
		if (arr.length > 4) {
			$('#sideWidth').val(arr[4]);
			if (arr[5] == "1") {
				$("#isMask").check("option", "checked", true);
			} else {
				$("#isMask").check("option", "checked", false);
			}
		}
		return;
	}
	try {
		var obj = JSON.parse(unescape(config));
		$('#compTitle').val(obj["title"] != null ? obj["title"] : "");
		$('#winWidth').val(obj["w"] != null ? obj["w"] : "");
		$('#winHeight').val(obj["h"] != null ? obj["h"] : "");
		$('#innerHeight').val(obj["ih"] != null ? obj["ih"] : "");
		$('#sideWidth').val(obj["sw"] != null ? obj["sw"] : "");
		$("#isMask").check("option", "checked", obj["isMask"] != null && obj["isMask"] == 1 ? true : false);
	} catch (e) {
	}
}

function openAc(id, title) {
	if (id == null) {
		setTimeout(function () {
			$.simpleAlert(请保存数据信息后再授权, "info", 2000);
		}, 20);
		return;
	}
	if (title == undefined) {
		title = 组件访问授权;
	}
	var winSize = autoWinSize();
	var width = winSize.width < 640 ? 640 : winSize.width;
	parent.FrmDialog.open({
		title: title,
		closable: false,
		width: width,
		height: 410,
		onClose: function () {
			grid.awsGrid("refreshDataAndView");
		},
		url: "./w",
		data: {
			sid: $("input[name=sid]").val(),
			cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId: id,
			resourceType: "platform.dw"
		},
		buttons: [{
			text: 添加,
			cls: "blue",
			handler: function () {
				parent.FrmDialog.win().saveAC();
			}
		}, {
			text: 关闭,
			handler: function () {
				parent.FrmDialog.close();
			}
		}]
	});
}

var saveCell = function (ui) {
	var $cell = ui.$cell;
	return $cell.children().val();
};

function backIsCheck(cellData) {
	return cellData == 'true' || cellData == true ? 'checked' : '';
}

function setDataGridBehavior(obj) {
	dataGridBehavior = typeof(obj) == "string" ? eval(obj) : obj;
}

function initSelectByJson(val) {
	$("#behavior").empty();
	var str;
	for (var i = 0; i < dataGridBehavior.length; i++) {
		var dataGridBehaviorArray = dataGridBehavior[i];
		str += "<option value='" + dataGridBehaviorArray[0] + "'>" + dataGridBehaviorArray[1] + "</option>";
	}
	$("#behavior").append(str);
	$("#behavior").customSelect(val);
}

function initColumnSelectByJson(val, isDel) {
	var data = grid.awsGrid("option").dataModel.data;
	var isChange = false;
	for (var k = 0; k < data.length; k++) {
		var rowData = data[k];
		if (rowData['COLUMN_BEHAVIOR'] == val) {
			grid.awsGrid("refreshCell", {
				rowIndx: k,
				dataIndx: 'COLUMN_BEHAVIOR'
			});
		}
	}
}

function closeShowInfo() {
	var element = $("#showUseInfo");
	element.hide();
	element.find(".dialog-wrap").children().unwrap();
	var title = element.find(".dlg-title");
	element.attr("title", title.text());
	title.remove();
	element.find(".dialog-button-wrap").remove();
	element.removeClass("awsui-dialog").find(".dlg-close").remove();
	$(window).unbind("resize.dialog");
}

//控制行行为编辑/删除按钮
function checkBehaviorButton() {
	var val = $("#behavior").val();
	if (val == "" || val == "addform" || val == "openform" || val == "openmodifyform" || val == "openreadonlyform") {
		$("#editBehavior").hide();
		$("#deleteBehavior").hide();
	} else {
		$("#editBehavior").show();
		$("#deleteBehavior").show();
	}
}

//grid中select修改时onblur退出编辑
function selectblur() {
	grid.awsGrid("quitEditMode");
}

function autoWinSize() {
	var clientHeight = document.documentElement.clientHeight - 100;
	var clientWidth = document.documentElement.clientWidth * 0.85;
	var ex = getExplorer();
	var exheight = 24;
	if ("Firefox" == ex) {
		exheight += 10;
	}
	if ("IE" == ex) {
		exheight += 15;
	}
	if (clientWidth < 600) {
		clientWidth = 600;
	}
	if (clientWidth > 800) {
		clientWidth = 800;
	}
	if (clientHeight < 200) {
		clientHeight = 200;
	}
	if (clientHeight > 496) {
		clientHeight = 496 + exheight;
	}
	return {
		height: clientHeight,
		width: clientWidth
	};
}

function fixedSelect(selobj, width) {
	var lew = 0;
	if (isIE()) {
		iew = -2;
	}
	selobj.width(width - 12 + lew);
	selobj.prev().width(width - 19 + lew);
	selobj.parent().width(width - 10 + lew);
}

function stopEdit(rowIndx, colIndx) {
	grid.awsGrid("quitEditMode");
	var $td = grid.awsGrid("getCell", {
		rowIndxPage: rowIndx,
		colIndx: grid.awsGrid("getColIndxFromDataIndx", colIndx)
	});
	$td.find("span.aws-grid-after-edit").remove();
	return $td;
}

function changeFreezeCols() {
	var data = grid.awsGrid("option").dataModel.data;
	var freeValue = $("#freezeCols").val();
	var freezeNum = 1;
	var options = "<option value='0'>" + 不执行列锁 + "</option>";
	for (var i = 0; i < data.length; i++) {
		var ishidden = data[i].COLUMN_ISHIDDEN;
		if (ishidden != true && ishidden != "true") {
			options += "<option " + ((freeValue == freezeNum + "") ? "selected" : "") + " value='" + freezeNum + "'>" + 锁定前 + freezeNum + 列 + "</option>";
			freezeNum++;
		}
	}
	$("#freezeCols").html(options);
	$("#freezeCols").customSelect("0");
}

function changeMergeRows() {
	var data = grid.awsGrid("option").dataModel.data;
	var mergeRows = $("#mergeRows").val();
	var mergeNum = 1;
	var options = "<option value='0'>" + 不合并 + "</option>";
	for (var i = 0; i < data.length; i++) {
		var ishidden = data[i].COLUMN_ISHIDDEN;
		if (ishidden != true && ishidden != "true") {
			options += "<option " + ((mergeRows == mergeNum + "") ? "selected" : "") + " value='" + mergeNum + "'>" + 合并前 + mergeNum + 列 + "</option>";
			mergeNum++;
		}
	}
	$("#mergeRows").html(options);
	$("#mergeRows").customSelect("0");
}

function addColumnBtn() {
	if (sqlDataSourceChanged && (oldSql.length != newSql.length || oldSql != newSql)) {
		var dataSourceType = getCheckedRadioValue('dataSourceType');
		var dataSource = document.getElementById('datasource').value;
		if (dataSourceType == 'sql') {
			dataSource = document.getElementById('sqlTextArea').value;
			if (dataSource.indexOf(";") > 0) {
				$.simpleAlert(SQL语句不允许出现分号, "info", 2000);
				return false;
			}
			var tempSource = dataSource.toUpperCase();
			var whereindex = tempSource.indexOf("WHERE");
			var markindex = tempSource.indexOf("???");
			if (whereindex == -1 || markindex == -1 || markindex <= whereindex) {
				$.simpleAlert(SQL语句必须填写关键字和且要作为查询条件放在关键字后, "info", 4000);
				return false;
			}
		}
		changeGridData(1);
		oldSql = compareRule($('#sqlTextArea').val());
	} else {
		changeGridData(1, true, true);
	}
}

function addVirtual() {
	var data = grid.awsGrid("option").dataModel.data;
	var newIndex = 0;
	if (data.length != 0) {
		newIndex = data[data.length - 1]['ORDERINDEX'];
	}
	grid.awsGrid("quitEditMode");
	var insertRowInd = newIndex;
	var json = {
		COLUMN_ALIGN: "left",
		COLUMN_BEHAVIOR: "",
		COLUMN_DATATYPE: "TEXT",
		COLUMN_EVENT: "",
		COLUMN_FIELD: "",
		COLUMN_FONTCOLOR: "_backgroundColor{}backgroundColor__fontColor{}fontColor__fontSize{13px}fontSize__colWidth{120}colWidth__colWidthUnits{px}colWidthUnits_",
		COLUMN_ID: "",
		COLUMN_ISREQUIRED: "0",
		COLUMN_ISCOUNT: "false",
		COLUMN_EXPORT: "false",
		COLUMN_ISHIDDEN: "false",
		COLUMN_ISUSEDVALUE: "false",
		COLUMN_LABEL: "",
		COLUMN_LENGTH: "-1",
		COLUMN_TABLE: "",
		COLUMN_ALIAS: "",
		COLUMN_TABLEALIAS: "",
		COLUMN_SECURITY: "",
		COLUMN_SECURITYLEVEL: "",
		COLUMN_SHOWRULE: "",
		COLUMN_SORT: "",
		COLUMN_TABLEHEADSORT: "false",
		COLUMN_UPSHOWRULE: "",
		COLUMN_UPSHOWRULECLASSNAME: "",
		DISPLACE: "",
		HANDLETYPE: "3",
		BACKHIDE: "0",
		ID: "",
		ORDERINDEX: newIndex
	};
	grid.awsGrid("addRow", json, "bottom");
	changeFreezeCols();
	changeMergeRows();
}

function deleteColumn() {
	var selData = grid.awsGrid("getRows");
	if (selData != null && selData.length > 0) {
		$.confirm({
			title: 提示,
			content: 确定要删除选定的行吗,
			onConfirm: function () {
				var deleteRows = [];
				for (var i; i < selData.length; i++) {
					deleteRows.push(selData[i]);
				}
				grid.awsGrid("deleteRows", deleteRows, "local");
				setTimeout(function () {
					$.simpleAlert(删除成功, "ok", 2000);
				}, 1);
				grid.awsGrid("refresh");
				doIsShowButton();
				changeFreezeCols();
				changeMergeRows();
				var data = grid.awsGrid("option").dataModel.data;
				if (data.length > 1) {
					$("#batchSetting").show();
				} else {
					$("#batchSetting").hide();
				}
				$(".tooltip").remove();
				checkTableWidth();
			}
		});
	} else {
		$.simpleAlert(请选择要删除的行, "info", 2000);
	}
}

function moveSysColumn(selData) {
	$.confirm({
		title: 提示,
		content: 系统字段不能删除只能从数据列表中移除并不会在前端显示确定要移除选定的行吗,
		onConfirm: function () {
			var nameLable = selData.COLUMN_FIELD;
			if (nameLable == null || nameLable == "") {
				$.simpleAlert(显示名称不允许为空, "info", 2000);
				return false;
			}
			if (/["']+/g.test(nameLable)) {
				$.simpleAlert(显示名称不允许使用英文单引号双引号, "info", 2000);
				return false;
			}
			selData.BACKHIDE = "1";
			delete selData["1"];
			delete selData["rowIndx"];
			delete selData["selectedRow"];
			sysHideRows.push(selData);
			var deleteRows = [];
			deleteRows.push(selData);
			grid.awsGrid("deleteRows", deleteRows, "local");
			setTimeout(function () {
				$.simpleAlert(移除成功移除的字段可以通过管理系统字段按钮恢复显示, "ok", 2000);
			}, 1);
			grid.awsGrid("refresh");
			doIsShowButton();
			changeFreezeCols();
			changeMergeRows();
			$(".tooltip").remove();
			setSysColumnDisplay();
		}
	});
}

function setSysColumnDisplay(isCompare) {
	if (sysHideRows.length > 0) {
		$("#sysColumn").show();
		$("#allc").check("uncheck");
		var html = "";
		if (!isCompare) {
			for (var i = 0; i < sysHideRows.length; i++) {
				var fieldid = sysHideRows[i].COLUMN_FIELD;
				html += "<tr for=\"" + fieldid + "\"><td style=\"padding: 3px;text-align: center;\"><input name=\"sysc\"  type=\"checkbox\" value=\"" + fieldid + "\" class=\"awsui-checkboxtr\"/></td>";
				html += "<td style=\"padding: 3px;\"><label style=\"line-height:25px\">" + fieldid + "</label></td>";
				html += "<td style=\"padding: 3px;\"><label style=\"line-height:25px\">" + sysHideRows[i].COLUMN_LABEL + "</label></td></tr>";
			}
		} else {
			var datas = grid.awsGrid("option").dataModel.data;
			for (var i = 0; i < sysHideRows.length; i++) {
				var fieldid = sysHideRows[i].COLUMN_FIELD;
				var isAdd = true;
				for (var j = 0; j < datas.length; j++) {
					if (datas[j].COLUMN_FIELD == fieldid && datas[j].HANDLETYPE != 3) {
						isAdd = false;
						break;
					}
				}
				if (isAdd) {
					html += "<tr for=\"" + fieldid + "\"><td style=\"padding: 3px;text-align: center;\"><input name=\"sysc\"  type=\"checkbox\" value=\"" + fieldid + "\" class=\"awsui-checkboxtr\"/></td>";
					html += "<td style=\"padding: 3px;\"><label style=\"line-height:25px\">" + fieldid + "</label></td>";
					html += "<td style=\"padding: 3px;\"><label style=\"line-height:25px\">" + sysHideRows[i].COLUMN_LABEL + "</label></td></tr>";
				} else {
					sysHideRows.splice(i, 1);
					i--;
				}
			}
		}
		$("#sysTb").html(html);
	} else {
		$("#sysColumn").hide();
	}
}

function openSysColumn() {
	var buttons = [{
		text: 添加,
		cls: "blue",
		handler: function () {
			recoverySysColumn();
		}
	}, {
		text: 关闭,
		handler: function () {
			$("#sysColumn_Dialog").dialog("close");
		}
	}];
	$("#sysColumn_Dialog").dialog({
		height: 412,
		buttons: buttons
	});
	$("#sysColumn_Dialog div.dialog-wrap").css({
		overflow: "auto"
	});
	$(".awsui-checkboxtr").check({
		label: "tr"
	});
	$("#allc").off("ifChecked").on("ifChecked", function () {
		$("input[name=sysc]").check("option", "checked", true);
	});
	$("#allc").off("ifUnchecked").on("ifUnchecked", function () {
		$("input[name=sysc]").check("option", "checked", false);
	});
	$("input[name=sysc]").off("ifChecked").on("ifChecked", function () {
		var check = true;
		$("input[name=sysc]").each(function () {
			if (!$(this).prop("checked")) {
				check = false;
			}
		});
		if (check) {
			$("#allc").check("option", "checked", true);
		}
	});
	$("input[name=sysc]").off("ifUnchecked").on("ifUnchecked", function () {
		$("#allc").prop("checked", false);
		$("#allc").check("update");
	});
}

function recoverySysColumn() {
	if ($("input[name=sysc]:checked").length == 0) {
		$.simpleAlert(请选择一个字段, "info", 2000);
		return;
	}
	var j = 0;
	var newData = [];
	$("input[name=sysc]").each(function (i) {
		var ci = $(this);
		if (ci.prop("checked")) {
			var sys = sysHideRows[i + j];
			var size = grid.awsGrid("option").dataModel.data.length + 1;
			sys.ORDERINDEX = size < 10 ? ("00" + size) : (size < 100 ? ("0" + size) : ("" + size));
			sys.BACKHIDE = "0";
			newData.push(sys);
			sysHideRows.splice(i + j, 1);
			j--;
		}
	});
	grid.awsGrid("addRow", newData, "bottom");
	changeFreezeCols();
	changeMergeRows();
	setTimeout(function () {
		$.simpleAlert(添加成功, "ok", 2000);
	}, 1);
	var gsdata = grid.awsGrid("option").dataModel.data;
	if (gsdata.length > 1) {
		$("#batchSetting").show();
	} else {
		$("#batchSetting").hide();
	}
	$("#sysColumn_Dialog").dialog("close");
}

function resetColumn() {
	var selDatas = grid.awsGrid("getRows");
	if (selDatas != null && selDatas.length > 0) {
		$.confirm({
			title: 提示,
			content: 确定要重置选定的行吗,
			onConfirm: function () {
				var rowIndxs = grid.awsGrid("getSelectRowIndx");
				for (var i = 0; i < selDatas.length; i++) {
					selData = selDatas[i];
					selData.COLUMN_ISCOUNT = "false";
					selData.COLUMN_EXPORT = "false";
					selData.COLUMN_SHOWRULE = "";
					selData.COLUMN_UPSHOWRULE = "";
					selData.COLUMN_UPSHOWRULECLASSNAME = "";
					selData.COLUMN_SORT = "";
					selData.COLUMN_BEHAVIOR = "";
					selData.COLUMN_FONTCOLOR = "_backgroundColor{}backgroundColor__fontColor{}fontColor__fontSize{12px}fontSize__colWidth{120}colWidth__colWidthUnits{px}colWidthUnits_";
					selData.COLUMN_ISHIDDEN = "false";
					selData.COLUMN_ISUSEDVALUE = "false";
					if (selData.COLUMN_DATATYPE == "NUMBER") {
						selData.COLUMN_ALIGN = "right";
					} else if (selData.COLUMN_DATATYPE == "DATE") {
						selData.COLUMN_ALIGN = "center";
					} else {
						selData.COLUMN_ALIGN = "left";
					}
					grid.awsGrid("setEditData", selData);
					grid.awsGrid("refreshRow", {
						rowInx: rowIndxs[i],
						rowIndxPage: rowIndxs[i]
					});
				}
				$.simpleAlert(重置完成保存后生效, "ok", 2000);
			}
		});
	} else {
		$.simpleAlert(请选择要重置的行, "info", 2000);
	}
}

function saveMultiHeaders(multStr) {
	if (multStr === false) {
		return;
	}
	var params = {
		sid: $('#sid').val(),
		cmd: 'CONSOLE_M_DW_DESIGN_DATAGRID_MULTIHEADER_SAVE',
		appId: $("#appId").val(),
		processGroupId: $('#processGroupId').val(),
		dwViewId: $("#dwViewId").val(),
		multHeaderRule: escape(JSON.stringify(multStr))
	};
	$(".button").attr("disabled", true);
	$(".button").addClass("disable");
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		data: params,
		dataType: "json",
		alert: false,
		success: function (ro) {
			$(".button").removeAttr("disabled");
			$(".button").removeClass("disable");
			if (ro.result == "ok") {
				setTimeout(function () {
					$.simpleAlert(保存成功, 'ok', 2000);
				}, 1);
				FrmDialog.close();
			} else {
				var msg = ro.msg;
				if (ro.data && ro.data.desc) {
					msg += "\n" + ro.data.desc;
				}
				$.simpleAlert(msg, "error", 2000);
				setTimeout(function () {
					parent.errorAfertRefresh(msg, window);
				}, 2000);
			}
		}
	});
}

function saveOrders(json) {
	if (json == false && json.length != 0) {
		return;
	}
	if (json.length == 0) {
		isShowColumnOrder(false);
	} else {
		isShowColumnOrder(true);
	}
	var params = {
		sid: $('#sid').val(),
		cmd: 'CONSOLE_M_DW_DESIGN_DATAGRID_ORDER_SAVE',
		appId: $("#appId").val(),
		processGroupId: $('#processGroupId').val(),
		dwViewId: $("#dwViewId").val(),
		orderRule: JSON.stringify(json)
	};
	$(".button").attr("disabled", true);
	$(".button").addClass("disable");
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		data: params,
		dataType: "json",
		alert: false,
		success: function (ro) {
			$(".button").removeAttr("disabled");
			$(".button").removeClass("disable");
			if (ro.result == "ok") {
				setTimeout(function () {
					$.simpleAlert(保存成功, 'ok', 2000);
				}, 1);
				FrmDialog.close();
			} else {
				var msg = ro.msg;
				if (ro.data && ro.data.desc) {
					msg += "\n" + ro.data.desc;
				}
				$.simpleAlert(msg, "error", 2000);
				setTimeout(function () {
					parent.errorAfertRefresh(msg, window);
				}, 2000);
			}
		}
	});
}

//批量设置
function batchSetting() {
	var winSize = autoWinSize();
	var buttons = [];
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
	} else {
		buttons.push({
			text: 设置,
			cls: "blue",
			handler: function () {
				if (FrmDialog.win().saveSetting()) {
					FrmDialog.close();
					$.simpleAlert(保存成功, 'ok', 2000);
				}
			}
		});
	}
	buttons.push({
		text: 关闭,
		handler: function () {
			FrmDialog.close();
		}
	});
	var data = grid.awsGrid("option").dataModel.data;
	var dataStr = "[{}]";
	if (data) {
		dataStr = JSON.stringify(data);
	}
	FrmDialog.open({
		width: winSize.width,
		height: winSize.height,
		buttons: buttons,
		title: 批量设置,
		url: './w',
		data: {
			cmd: 'CONSOLE_M_DW_DESIGN_DATAGRID_BATCHSETTING_OPEN',
			sid: $('#sid').val(),
			appId: $("#appId").val(),
			processGroupName: $('#processGroupName').val(),
			processGroupId: $('#processGroupId').val(),
			dwViewId: $("#dwViewId").val(),
			gridData: dataStr
		},
		id: "batchSettingByDialog"
	});
}

//多级表头
function openMultiHeader() {
	var winSize = autoWinSize();
	var buttons = [];
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
	} else {
		buttons.push({
			text: 保存,
			cls: "green",
			handler: function () {
				saveMultiHeaders(FrmDialog.win().saveMultiHeader());
			}
		}, {
			text: 清除,
			cls: "red",
			handler: function () {
				saveMultiHeaders("");
			}
		})
	}
	
	buttons.push({
		text: 关闭,
		handler: function () {
			FrmDialog.close();
		}
	});
	FrmDialog.open({
		width: document.documentElement.clientWidth * 0.718,
		height: winSize.height,
		buttons: buttons,
		title: 多级表头,
		url: './w',
		data: {
			cmd: 'CONSOLE_M_DW_DESIGN_DATAGRID_MULTIHEADER_OPEN',
			sid: $('#sid').val(),
			appId: $("#appId").val(),
			processGroupName: $('#processGroupName').val(),
			processGroupId: $('#processGroupId').val(),
			dwViewId: $("#dwViewId").val()
		},
		id: "MULTIHEADERDialog"
	});
	$("#id-awsui-win-frm-2013-frmMULTIHEADERDialog").height("calc(100% - 4px)");
}

// 管理排序方案
function openColomnOrder() {
	var winSize = autoWinSize();
	var buttons = [{
		text: 保存,
		cls: "green",
		handler: function () {
			saveOrders(FrmDialog.win().saveOrders());
		}
	}, {
		text: 关闭,
		handler: function () {
			FrmDialog.close();
		}
	}];
	FrmDialog.open({
		width: winSize.width,
		height: winSize.height,
		buttons: buttons,
		title: 管理排序方案,
		url: './w',
		data: {
			cmd: 'CONSOLE_M_DW_DESIGN_DATAGRID_ORDER_OPEN',
			sid: $('#sid').val(),
			appId: $("#appId").val(),
			processGroupName: $('#processGroupName').val(),
			processGroupId: $('#processGroupId').val(),
			dwViewId: $("#dwViewId").val()
		},
		id: "orderByDialog"
	});
}

function isShowColumnOrder(hidden) {
	var options = grid.awsGrid("option");
	var colModel = options.colModel;
	var isRefresh = false;
	for (var i = 0; i < colModel.length; i++) {
		if (colModel[i].dataIndx == "COLUMN_SORT") {
			if (colModel[i].hidden == hidden) {
				break;
			}
			colModel[i].hidden = hidden;
			isRefresh = true;
			break;
		}
	}
	if (isRefresh) {
		grid.awsGrid("option", {
			colModel: colModel
		});
		grid.awsGrid("refresh");
	}
}

function initReprtSetting() {  // 初始化报表内容
	if (tableAlign) {
		$("#tableAlign").customSelect(tableAlign);
	}
	if ($("#tableWidth").attr("value")) {
		$("#tableWidth").parent().parent().parent().show();
	}
	// 配色方案
	if (color) {
		$("div[value=" + color + "]").addClass("select");
	}
	$(".color").on("click", function () {
		if (!$(this).hasClass("select")) {
			var value = $(this).attr("value");
			$(".select").removeClass("select");
			$(this).addClass("select");
		}
	});
	if (scheme) { // 布局方案 适中、紧凑
		$("#scheme").customSelect(scheme);
	}
}
