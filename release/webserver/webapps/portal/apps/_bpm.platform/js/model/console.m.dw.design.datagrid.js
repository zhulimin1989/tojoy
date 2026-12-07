var grid;
var treeObj;
var boDataSourceChanged = false;
var sqlDataSourceChanged = false;
var sortStore = [['', 不排序], ['asc', 升序], ['desc', 降序]];
// var securityLevelStore = [['0', 普通], ['1', 秘密], ['2', 机密]];
var alignStore = [['left', 居左], ['center', 居中], ['right', 居右]];
var isHidden = false;
var doNotExport = {_TRACK:1,_PRESS:1,_REVOKE:1}
var isSave = false;
// var isfirst = true;
if (navigator.userAgent.indexOf("MSIE 8.0") > 0) {
	String.prototype.trim = function () {
		return $.trim(this);
	};
}
$(document).ready(function () {
	var bo_sql_editor;
	var sql_editor;
	var sql_count_editor;
	if ($.trim(dataParams) != "") {
		try {
			dataParams = JSON.parse(unescape(dataParams));
		} catch (e) {
			dataParams = {};
		}
	} else {
		dataParams = {};
	}
	$("#dataBaseConn").select2({
	});
	if (!isReadOnlyAppAuth) {
		$("#datasource").buttonedit({
			onClick: openDataSourceTree
		});
	}
	$("#datasource").css("cursor", "pointer");
	$("#ds_sql1").css("display", boDisplayNone);
	if (!$("#sqlTextArea").is(":hidden")) {
		if(typeof (sql_editor) =='undefined'){
			sql_editor = $("#sqlTextArea").awsfullsql({
				codeMirrorDef:{
					lineNumbers:true,
					theme:'dracula'
					
				},
				fullSqlDef:{
					isFull:false
				}});
		}
		sql_editor.on("blur", function () {
			compareSQL();
		});
		sql_editor.on("change",function () {
			sqlDataSourceChanged=true;
		});
		if(typeof (sql_count_editor) =='undefined'){
			sql_count_editor = $("#sqlCountArea").awsfullsql({
				codeMirrorDef:{
					lineNumbers:true,
					theme:'dracula'
					
				},
				fullSqlDef:{
					isFull:false
				}});
		}
		if (isReadOnlyAppAuth) {
			sql_count_editor.setOption("readOnly", true);
			sql_editor.setOption("readOnly", true);
		} else {
			$("#sqlTextArea").atFormula({
				sid: frmMain.sid.value
			});
		}
	}
	if (!$("#whereSqlTextArea").is(":hidden")) {
		if(typeof (bo_sql_editor) =='undefined'){
			bo_sql_editor = $("#whereSqlTextArea").awsfullsql('','',false);
		}
		if (isReadOnlyAppAuth) {
			bo_sql_editor.setOption("readOnly", true);
		} else {
			$("#whereSqlTextArea").atFormula({
				sid: frmMain.sid.value
			});
		}
	}
	document.getElementById("isshownumbercol").checked ? document.getElementById('NumberColumn').style.display = '' : document.getElementById('NumberColumn').style.display = 'none';
	changeBehaviorTargetDesign($("#behaviortarget").val());
	initBehaviorConfig();
	if (dwType == 2) {
		if (dwReportType == 1) {
			dataSourceType = "sql";
		} else {
			dataSourceType = "bo";
		}
	}
	setCheckedRadioValue('dataSourceType', dataSourceType);
	$("#datasource").val(dataSourceValue);
	initGridPanel();
	parent.getDesignViewList($('#dwViewId').val());
	$("#dataSourceTypeBO").on("ifChecked", function () {
		changeDataSource();
		// smallScreen("bo");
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
		//刷新编辑框
		// smallScreen("sql");
	});
	$("#isshownumbercol").on("ifChanged", function () {
		this.checked ? $('#NumberColumn').show() : $('#NumberColumn').hide();
	});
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
	datagridNewConfig.init();
	parent.urltool.init({
		dwViewId: $("#ccId").val(),
		button: $("#urlBtn")
	});
});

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
		height: height - 30,
		onClose:function(){
			$.mask("close");
		}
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
				content: 此数据列表已绑定该数据源注此操作会删除虚拟字段是否重新绑定 + "？",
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
				onCancel: function(){
					$("#window-mask").css("z-index", 133);
					return true;
				},
				onClose: function () {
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
			$("#mergeRows").val("");
			changeGridData(1);
			$('#dataSourceDialog').dialog('close');
			boDataSourceChanged = true;
		}
	}
}

var oldSql = "";
//onclick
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

var newSql = "";
//blur
function compareSQL() {
	newSql = compareRule($('#sqlTextArea').val());
	clickIDgetOption();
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
			$.simpleAlert("[" + SQL语句 + "]" + 不允许为空, "info", 2000);
			return;
		}
		var tempSource = dataSource.toUpperCase();
		var whereindex = tempSource.indexOf("WHERE");
		var markindex = tempSource.indexOf("???");
		if (whereindex == -1 || markindex == -1 || markindex <= whereindex) {
			$.simpleAlert("[" + SQL语句 + "]" + 必须填写关键字和且要作为查询条件放在关键字后, "info", 4000);
			return;
		}
		if (countSql == "") {
			$.simpleAlert("[" + 数据量SQL语句 + "]" + 不允许为空, "info", 2000);
			return;
		}
		var tempSource = countSql.toUpperCase();
		var whereindex = tempSource.indexOf("WHERE");
		var markindex = tempSource.indexOf("???");
		if (whereindex == -1 || markindex == -1 || markindex <= whereindex) {
			$.simpleAlert("[" + 数据量SQL语句 + "]" + 必须填写关键字和且要作为查询条件放在关键字后, "info", 4000);
			return;
		}
	}
	// if (dataSourceType == 'sql') {
	// if (sqlDataSourceChanged && (oldSql.length != newSql.length || oldSql != newSql)) {
	// $.simpleAlert(SQL语句已经修改请点击添加字段按钮, "info", 2000);
	// return;
	// }
	// }
	var sqlDataSourceType = $('#sqlDataSourceType').val();
	var ccUUID = $('#ccUUID').val();
	var whereSqlTextArea = $('#whereSqlTextArea').val();
	var pageSize = $('#pagesize').val();
	var isMultiple = getCheckboxValue('ismultiple');
	var isShowNumberCol = getCheckboxValue('isshownumbercol');
	var showNumberColWidth = $('#showNumberColWidth').val();
	var dataBaseConn = $('#dataBaseConn').val();
	var rowDefHeight = $('#rowDefHeight').val() != "" ? $('#rowDefHeight').val() : "25";
	// var autoSearch = getCheckboxValue('autoSearch');
	var numberCellTotal = getCheckboxValue('numberCellTotal');
	var customSet = getCheckboxValue('customSet');
	var freezeCols = $('#freezeCols').val();
	var wrap = getCheckboxValue('wrap');
	var nowrapTitle = getCheckboxValue('nowrapTitle');
	var units = getSelectedValue('units');
	showNumberColWidth = showNumberColWidth + units;
	var iDentifier = getSelectedValue('identifier');
	var behavior = getSelectedValue('behavior');
	var behaviorMobile = getSelectedValue('behaviorMobile');
	var behaviorTarget = getSelectedValue('behaviortarget');
	var color = $(".color.select").attr("value");
	var scheme = $("#scheme").val();
	var dataParams = {};
	if (buildNewParams(dataParams) === false) {
		return;
	}
	var reportExtend = {
		mergeRows: $("#mergeRows").val(),
		color: color,
		scheme: scheme
	};
	if (pageSize == "") {
		$.simpleAlert("[" + 每页行数行页 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	if (whereSqlTextArea.indexOf(";") > 0) {
		$.simpleAlert("[" + Where子语句 + "]" + 不允许出现分号, "info", 2000);
		return false;
	}
	if ((behavior != "" && behaviorTarget == "") || (behavior == "" && behaviorTarget != "")) {
		$.simpleAlert(请同时设置行属性的行为和行为目标, "info", 2000);
		return;
	}
	// 数值效验
	if (!f_check_number('pagesize')) {
		return;
	}
	if (parseInt(pageSize, 10) < 1) {
		$.simpleAlert("[" + 每页行数行页 + "]" + 不允许小于 + "1", "info", 2000);
		return false;
	}
	if (!f_check_number('showNumberColWidth')) {
		return;
	}
	if (!f_check_number('rowDefHeight')) {
		return;
	}
	if (!f_check_number('freezeCols')) {
		return;
	}
	if (!f_check_number('winWidth') || !f_check_number('winHeight') || !f_check_number('sideWidth') || !f_check_number('innerHeight')) {
		return;
	}
	if (dataSourceType == '') {
		$.simpleAlert(请选择数据源类型, "info", 2000);
		return;
	}
	if (dataSource.trim() == '') {
		$.simpleAlert("[" + 数据源 + "]" + 不允许为空, "info", 2000);
		return;
	}
	if ($("#identifier").val() == "") {
		$.simpleAlert("[" + 唯一标识列 + "]" + 不允许为空, "info", 2000);
		return;
	}
	if (!checkIdentifier) {
		$.simpleAlert(字段 + "：" + $("#identifier").val() + 不能作为唯一标识列请重新选择, "info", 2000);
		return;
	}
	var column = getGridData();
	if (!column) {
		return;
	}
	var isSelect = getCheckboxValue('isSelect');
	// 不允许删除时显示复选框 1为显示 0为不显示
	var params = {};
	params['cmd'] = 'CONSOLE_M_DW_DESIGN_DATAGRID_SAVE';
	params['ccId'] = ccId;
	params['appId'] = appId;
	params['dwViewId'] = dwViewId;
	params['pageSize'] = pageSize;
	params['isMultiple'] = isMultiple;
	params['isShowNumberCol'] = isShowNumberCol;
	params['showNumberColWidth'] = showNumberColWidth;
	params['dataBaseConn'] = dataBaseConn;
	params['rowDefHeight'] = rowDefHeight;
	params['numberCellTotal'] = numberCellTotal;
	params['freezeCols'] = freezeCols;
	params['wrap'] = wrap;
	params['nowrapTitle'] = nowrapTitle;
	// params['autoSearch'] = autoSearch;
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
	params['dataParams'] = escape(JSON.stringify(dataParams));
	var compTitle = $('#compTitle').val();
	if (compTitle.indexOf('"') > -1 || compTitle.indexOf("'") > -1) {
		$.simpleAlert(标题中不能包含英文单引号或双引号, "info", 2000);
		$('#compTitle').focus();
		return;
	}
	var winWidth = $('#winWidth').val();
	var winHeight = $('#winHeight').val();
	var sideWidth = $('#sideWidth').val();
	var innerHeight = $('#innerHeight').val();
	var isMask = getCheckboxValue('isMaskInput');
	var targetObj = {
		behavior: behavior,
		behaviorMobile: behaviorMobile,
		target: behaviorTarget,
		title: compTitle,
		w: winWidth,
		h: winHeight,
		sw: sideWidth,
		isMask: isMask,
		ih: innerHeight
	};
	var targetStr = escape(JSON.stringify(targetObj));
	params['behavior'] = targetStr; //兼容旧平台（20190101前版本）使用新平台app
	params['behaviorTarget'] = behaviorTarget; //兼容旧平台（20190101前版本）使用新平台app
	params["behaviorConfig"] = targetStr;
	params['processGroupName'] = processGroupName;
	params['processGroupId'] = processGroupId;
	params['column'] = awsui.encode(column);
	doAjax(params);
	isGetColumnInfo = false;
	sqlDataSourceChanged = false;
	boDataSourceChanged = false;
	// isSave = true;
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
				$.simpleAlert(当前的数据窗口模型类型为 + "“" + ro.data.msg + "”" + 类型 + "，" + 绑定的数据源只能选择主表, "warning", 3000);
				// window.location.href = window.location.href;
				return;
			}
			if (ro.data.ids) {
				$('#ccId').val(ro.data.ids);
				changeGridData(0);
				if (ro.data.msg == "-2") {
					$.simpleAlert(数据保存成功 + "！" + 请注意以下提示信息 + "：" + 系统检测到当前所选的数据源未绑定流程信息 + "，" + 请增加新增行为以便实现对数据的数据管理, "info", "no");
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
					notparam['processGroupName'] = $("#processGroupName").val();
					notparam['processGroupId'] = $("#processGroupId").val();
					notparam['appId'] = $("#appId").val();
					notparam['dwViewId'] = $("#dwViewId").val();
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
	setSysColumnDisplay(true);//重新设置sysHideRows集合，确保与griddata的实体字段不重复。
	var columns = new Array();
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
	var fb = "$#"
	var fe = "#$"
	var tempFieldIdStrs = "";
	// grid的行数
	for (var i = 0; i < data.length; i++) {
		var v = data[i];
		if (v['HANDLETYPE'] == 0 && v['BACKHIDE'] == 1) {
			// 如果是ｄｗ业务字段隐藏则不保存
			continue;
		}
		column = new Object();
		var fieldId = column['COLUMN_FIELD'] = $.trim(v['COLUMN_FIELD']);
		if (fieldId == null || fieldId == "") {
			$.simpleAlert("[" + 列名 + "]" + 不允许为空, "info", 2000);
			return false;
		}
		if (/^[0-9]/.test(fieldId)) {
			$.simpleAlert("[" + 列名 + "]" + 不允许以数字开头, "info", 2000);
			return false;
		}
		if (/["~\!@#\$%\^&\*`\{\}\[\]:\|\?\/;\\]/g.test(fieldId)) {
			$.simpleAlert("[" + 列名 + "]" + 不允许使用特殊符号, "info", 2000);
			return false;
		}
		var nameLable = $.trim(v['COLUMN_LABEL']);
		if (nameLable == null || nameLable == "") {
			$.simpleAlert("[" + 显示名称 + "]" + 不允许为空, "info", 2000);
			return false;
		}
		if (/["']+/g.test(nameLable)) {
			$.simpleAlert("[" + 显示名称 + "]" + 不允许使用英文单引号 + "、" + 双引号, "info", 2000);
			return false;
		}
		column['COLUMN_LABEL'] = nameLable;
		column['COLUMN_ISFILTER'] = v['COLUMN_ISFILTER'] == '' ? false : v['COLUMN_ISFILTER'];
		column['COLUMN_SORT'] = v['COLUMN_SORT'];
		column['COLUMN_TABLEHEADSORT'] = v['COLUMN_TABLEHEADSORT'] == '' ? false : v['COLUMN_TABLEHEADSORT'];
		column['COLUMN_FONTCOLOR'] = v['COLUMN_FONTCOLOR'];
		column['COLUMN_ALIGN'] = v['COLUMN_ALIGN'] != '' ? v['COLUMN_ALIGN'] : 'left';
		var behavior = v['COLUMN_BEHAVIOR'];
		var behaviorTarget = v['COLUMN_BEHAVIORTARGET'];
		if ((behavior != "" && behaviorTarget == "") || (behavior == "" && behaviorTarget != "")) {
			$.simpleAlert(请同时设置列属性的行为和行为目标, "info", 2000);
			return false;
		}
		column['COLUMN_BEHAVIOR'] = v['COLUMN_BEHAVIOR'];
		column['COLUMN_BEHAVIORTARGET'] = v['COLUMN_BEHAVIORTARGET'];
		column['COLUMN_ISCOUNT'] = v['COLUMN_ISCOUNT'] == '' ? false : v['COLUMN_ISCOUNT'];
		column['COLUMN_EXPORT'] = v['COLUMN_EXPORT'] == '' ? false : v['COLUMN_EXPORT'];
		// 是否合计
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
		tempFieldIdStrs += fb + fieldId + fe;
	}
	for (var i in data) {
		var tempf = fb + data[i]["COLUMN_FIELD"] + fe;
		var result = tempFieldIdStrs.replace(tempf, "").indexOf(tempf);
		if (result > -1) {
			$.simpleAlert("[" + 列名 + "]" + 不允许重复 + "：<br>" + 如果存在虚拟字段请重命名虚拟字段 + "[<font color='blue'>" + data[i]["COLUMN_FIELD"] + "</font>]" + 的名称 + "；" + 如果不存在请为SQL数据源的字段使用别名, "info", 4500);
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
	isShowSelect(val);
}

// sql数据源时 隐藏 行多选选项
function isShowSelect(type) {
	if (type != "sql") {
		$("input[tid=ismultiple2]").attr("id", "ismultiple2");
		$("input[tid=ismultiple]").attr("id", "ismultiple").check("option", "checked", $("input[tid=ismultiple2]").prop("checked"));
		$("#selectTr1").show();
		$("#selectTr2").hide();
	} else {
		$("input[tid=ismultiple2]").attr("id", "ismultiple").check("option", "checked", $("input[tid=ismultiple]").prop("checked"));
		$("input[tid=ismultiple]").attr("id", "ismultiple2");
		$("#selectTr1").hide();
		$("#selectTr2").show();
	}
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
	var f = rowData["COLUMN_ISFILTER"];
	var h = rowData["COLUMN_ISHIDDEN"];
	var u = rowData["COLUMN_ISUSEDVALUE"];
	var t = rowData["COLUMN_DATATYPE"];
	var c = rowData["COLUMN_ISCOUNT"];
	// 是否合计
	if (dataIndx == "COLUMN_ISHIDDEN" && f == true) {
		$.simpleAlert(已经参与筛选不能隐藏, "info", 2000);
		resetCheckboxStatus(obj);
		return;
	}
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
	if (dataIndx == "COLUMN_ISFILTER" && !(t == "文本" || t == "TEXT" || t == "备注")) {
		$.simpleAlert(该列不是文本类型不能参与筛选, "info", 2000);
		resetCheckboxStatus(obj);
		return;
	}
	if (dataIndx == "COLUMN_ISFILTER" && h == true) {
		$.simpleAlert(该列已经隐藏去掉隐藏才能参与筛选, "info", 2000);
		resetCheckboxStatus(obj);
		return;
	}
	// if (dataIndx == "COLUMN_ISHIDDEN" && u == false && LCList.indexOf("'" + fe + "',") > -1) {
	// $.simpleAlert("该列已经参与高级查询，不能隐藏！<br/>请先勾选“隐藏时使用列值”，再进行此操作", "info", 2000);
	// resetCheckboxStatus(obj);
	// return;
	// }
	if (dataIndx == "COLUMN_ISCOUNT" && !(t == "数值" || t == "NUMBER" || rowData["HANDLETYPE"] == "2" || rowData["HANDLETYPE"] == "3")) {
		$.simpleAlert(该列不是数值列虚拟列或该列为默认列不能进行合计, "info", 2000);
		resetCheckboxStatus(obj);
		return;
	}
	if (dataIndx == "COLUMN_ISCOUNT" && (t == "数值" || t == "NUMBER")) {
		// if (fe.indexOf("_") > -1) {
		if (fe.indexOf("_") == 0) {// 仅判断下划线开头的，现在字段中支持下划线了
			$.simpleAlert(该列不是数值列或该列为默认列不能进行合计, "info", 2000);
			resetCheckboxStatus(obj);
			return;
		}
	}
	// 点击checkbox后改变值
	if (rowData[dataIndx] == 'false' || rowData[dataIndx] == false) {
		rowData[dataIndx] = 'true';
	} else {
		rowData[dataIndx] = 'false';
	}
	grid.awsGrid("setEditData", rowData);
	// 根据隐藏列重新输出FreezeCols选项
	if (dataIndx == "COLUMN_ISHIDDEN") {
		changeFreezeCols();
		changeMergeRows();
	}
	datagridNewConfig.rebuildAllColumn();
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
			var dataIndx = ui.dataIndx, rowData = grid.awsGrid("getRowData", ui.rowIndx), cellData = rowData[dataIndx];
			if (dataIndx == "COLUMN_FONTCOLOR" && !isReadOnlyAppAuth) {
				openFontColorConfigDialog(cellData, ui.rowIndx, dataIndx);
			}
			var rowid = rowData["ID"];
			// 编辑行所在flagId值
			if (dataIndx.indexOf('_') == 0) { // 当前字段 以_ 开头的
				if (dataIndx == "COLUMN_SORT" && rowid != '0') { // 逻辑判断，设置单元编辑框是只读还是可编辑
					grid.awsGrid("quitEditMode");
					return false;
				}
			}
		}
	};
	var items = [{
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
	}];
	if (getCheckedRadioValue('dataSourceType') == "bo") {
		items.push({
			type: 'button',
			id: 'checkColumnChange',
			label: 同步数据源,
			render: function () {
				checkBOColumnChangeHandel();
			}
		});
	}
	/*
	 * items.push({ type: 'button', id: 'sysColumn', label: 添加字段, style: 'display:none', render: function() {
	 * openSysColumn(); } });
	 */
	var editableFlag = true;
	var gridDisabled = "";
	var hiddenFlag = false;
	if (isReadOnlyAppAuth) {
		items = [];
		editableFlag = false;
		gridDisabled = "disabled";
		hiddenFlag = true;
	}
	items.push({
		type: 'button',
		id: 'colomnOrder',
		label: 排序方案,
		//style: 'display:none',
		render: function () {
			openColomnOrder();
		}
	});
	items.push({
		type: 'button',
		id: 'dynamicRule',
		label: 动态规则,
		style: 'display:none',
		render: function () {
			openDynamicRule();
		}
	});
	openDynamicRule
	items.push({
		type: 'button',
		id: 'batchSetting',
		label: 批量设置,
		style: 'display:none',
		render: function () {
			batchSetting();
		}
	});
	items.push({
		type: 'button',
		id: 'multiHeaderSet',
		label: 多级表头,
		style: 'display:none',
		render: function () {
			openMultiHeader();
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
		editable: editableFlag,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var columnField = data[rowIndx]["COLUMN_FIELD"];
			if (data[rowIndx]["HANDLETYPE"] != 3) {
				var input = $("<input type='text'  readonly=true/>");
				input.val(columnField);
				input.appendTo($cell);
			} else {
				var input = $("<input type='text' class='aws-grid-editor-default'/>");
				input.val(columnField);
				input.appendTo($cell);
			}
			$(document).off("selectstart").on("selectstart", "input", function () {
				return true;
			});
		},
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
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
		editable: editableFlag
	}, {
		title: 外观,
		width: 160,
		dataIndx: "COLUMN_FONTCOLOR",
		render: rendfont,
		editable: false
	}, {
		title: 对齐,
		width: 60,
		dataIndx: "COLUMN_ALIGN",
		align: "center",
		render: rendAlign,
		editable: editableFlag,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var str = "";
			for (var i = 0; i < alignStore.length; i++) {
				var alignStoreArray = alignStore[i];
				str += "<option value='" + alignStoreArray[0] + "' " + (alignStoreArray[0] == dataCell ? 'selected' : '') + ">" + alignStoreArray[1] + "</option>";
			}
			var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' onblur='selectblur()'>" + str + "</select>").appendTo($cell);
		},
		getEditCellData: saveCell
	}, {
		title: 隐藏 + " ",
		width: 45,
		dataIndx: "COLUMN_ISHIDDEN",
		align: "center",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			return "<input type='checkbox' " + gridDisabled + " class='awsui-checkbox' " + backIsCheck(cellData) + " onclick='checkBoxExtend(this," + ui.rowIndx + ",\"" + dataIndx + "\")'/>";
		}
	}, {
		title: 使用值 + " ",
		width: 55,
		dataIndx: "COLUMN_ISUSEDVALUE",
		align: "center",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			if (rowData["HANDLETYPE"] == "2" || rowData["HANDLETYPE"] == "3") {
				return "";
			}
			return "<input type='checkbox' " + gridDisabled + " class='awsui-checkbox' " + backIsCheck(cellData) + " onclick='checkBoxExtend(this," + ui.rowIndx + ",\"" + dataIndx + "\")'/>";
		}
	}, {
		title: AWS_DW_显示规则,
		width: 80,
		dataIndx: "COLUMN_SHOWRULE_CONF",
		render: configurationRenderer,
		editable: false
	}, {
		title: 显示规则,
		dataIndx: "COLUMN_SHOWRULE",
		hidden: true
	}, {
		title: AWS_DW_修改规则,
		width: 80,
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
		dataIndx: "COLUMN_BEHAVIOR",
		render: rendBehavior,
		editable: editableFlag,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var str = "";
			for (var i = 0; i < dataGridBehavior.length; i++) {
				var dataGridBehaviorArray = dataGridBehavior[i];
				str += "<option value='" + dataGridBehaviorArray[0] + "' " + (dataGridBehaviorArray[0] == dataCell ? 'selected' : '') + ">" + dataGridBehaviorArray[1] + "</option>";
			}
			var $sel = $("<select  style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px'  onblur='selectblur()' >" + str + "</select>").appendTo($cell);
		},
		getEditCellData: saveCell
	}, {
		title: 行为目标,
		width: 85,
		dataIndx: "COLUMN_BEHAVIORTARGET",
		render: rendBehaviorTarget,
		editable: editableFlag,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var str = "";
			for (var i = 0; i < dataGridBehaviorTarget.length; i++) {
				var dataGridBehaviorTargetArray = dataGridBehaviorTarget[i];
				str += "<option value='" + dataGridBehaviorTargetArray[0] + "' " + (dataGridBehaviorTargetArray[0] == dataCell ? 'selected' : '') + ">" + dataGridBehaviorTargetArray[1] + "</option>";
			}
			var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' onblur='selectblur()' onchange='changeDataGridBehaviorTarget(this)'>" + str + "</select>").appendTo($cell);
			// 进入edit前回调
			var target = $("#behaviortarget").val();
			changeBehaviorTargetDesign(dataCell);
		},
		getEditCellData: saveCell
	}, {
		title: 筛选,
		width: 40,
		dataIndx: "COLUMN_ISFILTER",
		align: "center",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			if (rowData["HANDLETYPE"] == "2" || rowData["HANDLETYPE"] == "3") {
				return "";
			}
			return "<input " + gridDisabled + " type='checkbox' class='awsui-checkbox' " + backIsCheck(cellData) + " onclick='checkBoxExtend(this," + ui.rowIndx + ",\"" + dataIndx + "\")'/>";
		}
	}, {
		title: 合计 + " ",
		width: 45,
		dataIndx: "COLUMN_ISCOUNT",
		align: "center",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			var s = rowData["COLUMN_DATATYPE"];
			var t = rowData["HANDLETYPE"];
			if (s == "NUMBER" && t != 2 && t != 3) {
				return "<input " + gridDisabled + " type='checkbox' class='awsui-checkbox' " + backIsCheck(cellData) + " onclick='checkBoxExtend(this," + ui.rowIndx + ",\"" + dataIndx + "\")'/>";
			}
			return "";
		}
	}, {
		title: 排序 + " ",
		width: 60,
		dataIndx: "COLUMN_SORT",
		render: rendSort,
		hidden: isHideOrder,
		editable: editableFlag,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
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
			var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' onblur='selectblur()' >" + str + "</select>").appendTo($cell);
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
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			var t = rowData["HANDLETYPE"];
			if(doNotExport[rowData["COLUMN_FIELD"]]){
				return "";
			}
			return "<input " + gridDisabled + " type='checkbox' class='awsui-checkbox' " + backIsCheck(cellData) + " onclick='checkBoxExtend(this," + ui.rowIndx + ",\"" + dataIndx + "\")'/>";
		}
	}, {
		title: 表头排序,
		width: 65,
		dataIndx: "COLUMN_TABLEHEADSORT",
		align: "center",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			return "<input " + gridDisabled + " type='checkbox' class='awsui-checkbox' " + backIsCheck(cellData) + " onclick='checkBoxExtend(this," + ui.rowIndx + ",\"" + dataIndx + "\")'/>";
		}
	}, {
		title: AWS_DW_访问权限,
		width: 60,
		dataIndx: "COLUMN_SECURITY",
		align: "center",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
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
			title: 密级级别 + " ",
			width: 60,
			align: "center",
			dataIndx: "COLUMN_SECURITYLEVEL",
			render: rendSecurity,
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
					dataBaseConn : $("#dataBaseConn").val(),
					processGroupName: $('#processGroupName').val(),
					processGroupId: $('#processGroupId').val(),
					sqlDataSourceType: sqlDataSourceType,
					ccUUID: ccUUID
				}
			};
		},
		getData: function (data) {
			var tabType = $("#pcmtab div.tabv.st").attr("value");
			var type = $("div[name=" + tabType + "].modeselect.select").attr("value");
			if (data.result != "error") {
				ajaxGetIdentifier();
				sysHideRows = data.sysHideRows;
				sysRows = data.sysRows;
				if (type == 'table') {
					$("#colomnOrder").show();
					$("#dynamicRule").show();
					$("#multiHeaderSet").show();
					if (data.gridData != null && data.gridData.length > 1) {
						$("#batchSetting").show();
					} else {
						$("#batchSetting").hide();
					}
					
				} else {
					$("#dynamicRule,#multiHeaderSet,#batchSetting").hide();//移动端排序方案不隐藏
				}
			} else {
				//$("#colomnOrder").hide();//移动端排序方案不隐藏
				$("#dynamicRule").hide();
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
		var rowIndx = ui.rowIndx, data = ui.data;
		data[rowIndx][1] = true;
		doIsShowButton();
		grid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	grid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.data;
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
		datagridNewConfig.rebuildAllColumn();
		if (!window.focusTabScrollOnce) {
			parent.changeTabScroll.focusTabScroll("designDatalistZone");
			window.focusTabScrollOnce = true;
		}
		// initMergeRows();
	});
	// 退出编辑状态时的事件(修改显示)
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
	$("#addColumnBtn").hover(function () {
		$("#more-contextmenu").menu({
			target: $("#addColumnBtn")
		});
	}, function (e) {
		var ss = setTimeout(function () {
			$("#more-contextmenu").menu("close");
		}, 1);
		$("#more-contextmenu").data("ss", ss);
	});
	$("#more-contextmenu").hover(function () {
		clearTimeout($("#more-contextmenu").data("ss"));
	}, function (e) {
		$("#more-contextmenu").menu("close");
	});
}

function changeDataGridBehaviorTarget(obj) {
	changeBehaviorTargetDesign(obj.value);
}

function doIsShowButton(isUnSelect) {
	var rowindexs = grid.awsGrid("getSelectRowIndx");
	if (rowindexs != null && rowindexs.length > (isUnSelect ? 1 : 0)) {
		$("button[id^='sel_']").show();
	} else {
		$("button[id^='sel_']").hide();
	}
}

// 修改规则render
function configurationUpdateRenderer(ui) {
	var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx], rowIndex = ui.rowIndx;
	var showbutton = "";
	var svgi = "<svg  class=\"icon icon-compose\" ><use xlink:href=\"#icon-compose\"/></svg>";
	var fieldName = rowData['COLUMN_FIELD'];
	if (fieldName.indexOf('_') != 0 && rowData['COLUMN_LENGTH'] != -1 && rowData['HANDLETYPE'] != 2 && rowData['HANDLETYPE'] != 3) { // 当前字段不是以_
		// 开头的,长度不能为-1,不能是虚拟字段
		var data = rowData['COLUMN_UPSHOWRULE'];
		if (data != null && data != "") {
			showbutton = "<button  class= 'button' style='height:21px;padding: 0px 14px 1px 6px;' type='button'  onclick=\"openUpConfiguration(" + rowIndex + ",'" + dataIndx + "', true)\">" + svgi + 修改 + "</button>";
		} else {
			showbutton = "<button  class= 'button small' style='height:21px;padding: 0px 14px 1px;'  type='button'  onclick=\"openUpConfiguration(" + rowIndex + ",'" + dataIndx + "', false)\">" + 配置 + "</button>";
		}
	}
	return showbutton;
}

function configurationRenderer(ui) {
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

// 打开修改规则窗口
function openUpConfiguration(rowIndex, columnIndex, isShowClearBtn) {
	var rowData = grid.awsGrid("getRowData", rowIndex);
	var rule = rowData["COLUMN_UPSHOWRULE"] != null ? rowData["COLUMN_UPSHOWRULE"] : "";
	var className = rowData["COLUMN_UPSHOWRULECLASSNAME"];
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons[0] = {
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
		};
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
	rule = typeof (rule) == "object" ? JSON.stringify(rule) : rule;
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
	if (!isReadOnlyAppAuth) {
		buttons[0] = {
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
		};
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
	rule = typeof (rule) == "object" ? JSON.stringify(rule) : rule;
	rule = escape(rule);
	FrmDialog.open({
		height: winSize.height + 3,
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

// 动态获取唯一标识列选项
function ajaxGetIdentifier(obj) {
	var dataSourceType = getCheckedRadioValue('dataSourceType');
	var dataSource = $("#datasource").val();
	if (dataSourceType == 'sql') {
		dataSource = $("#sqlTextArea").val();
	}
	var sqlDataSourceType = $("#sqlDataSourceType").val();
	var ccUUID = $("#ccUUID").val();
	var appId = $("#appId").val();
	var oldID = $("#identifier").val();
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		dataType: "json",
		async: obj && obj.async ? obj.async : false,
		data: {
			sid: document.getElementById('sid').value,
			cmd: "CONSOLE_M_DW_DESIGN_DATAGRID_IDENTIFIER_DATA_HTML",
			dwViewId: $("#dwViewId").val(),
			sqlDataSourceType: sqlDataSourceType,
			ccUUID: ccUUID,
			appId: appId,
			dataBaseConn : $("#dataBaseConn").val(),
			dataSourceType: dataSourceType,
			dataSource:  BASE64.encoder(dataSource),
			processGroupName: $("#processGroupName").val(),
			processGroupId: $("#processGroupId").val()
		},
		success: function (res) {
			if (res.result == "ok") {
				$("#sqlReference").html(res.data.sqlReference);
				$('#identifier').html(res.data.iDentifierSelect);
				if (oldID != null && oldID != "" && $("#identifier option[value=" + $.escapeSelector(oldID) + "]").length > 0) {
					$("#identifier").customSelect(oldID);
				} else {
					$("#identifier").customSelect($("#identifier").val());
				}
				if (isReadOnlyAppAuth && $("#identifier").val() != "") {
					var vv = $("#identifier option[value=" + $("#identifier").val() + "]").html();
					$("#identifierLabel .awsui-select-text ").html(vv);
				}
				fixedSelect($("#identifier"), $("#identifierLabel").parent().width() + 12);
				//sqlDataSourceChanged = false;
				//oldSql = "";
				//newSql = "";
				ajaxCheckIdentifier();
				return true;
			} else {
				if (obj && obj.ignoreError) {
					return true;
				}
				var msg = res.msg;
				if (res.data && res.data.desc) {
					msg += "\n" + res.data.desc;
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

var checkIdentifier = false;

// 动态检查唯一标识列选项
function ajaxCheckIdentifier() {
	var dataSourceType = getCheckedRadioValue('dataSourceType');
	var dataSource = $("#datasource").val();
	if (dataSourceType == 'sql') {
		dataSource = $("#sqlTextArea").val();
	}
	var sqlDataSourceType = $("#sqlDataSourceType").val();
	var ccUUID = $("#ccUUID").val();
	var appId = $("#appId").val();
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		dataType: "json",
		alert: false,
		data: {
			sid: document.getElementById('sid').value,
			cmd: "CONSOLE_M_DW_DESIGN_DATAGRID_IDENTIFIER_CHECK_JSON",
			dwViewId: $("#dwViewId").val(),
			dataBaseConn : $("#dataBaseConn").val(),
			sqlDataSourceType: sqlDataSourceType,
			columnName: $("#identifier").val(),
			ccUUID: ccUUID,
			appId: appId,
			dataSourceType: dataSourceType,
			dataSource: BASE64.encoder(dataSource),
			processGroupName: $("#processGroupName").val(),
			processGroupId: $("#processGroupId").val()
		},
		success: function (res) {
			if (res.result == "ok") {
				if (res.msg == "") {
					checkIdentifier = true;
				} else {
					checkIdentifier = false;
					$.simpleAlert(res.msg, "info", 2000);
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
				checkIdentifier = false;
			}
		}
	});
}

function changeGridData(columnType, isCompare, isKeepData) {
	var dataSourceType = getCheckedRadioValue('dataSourceType');
	var dataSource = document.getElementById('datasource').value;
	if (columnType == null) {
		// 如果切换回以前视图则直接调用原来配置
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
		dataBaseConn : $("#dataBaseConn").val(),
		dataSourceType: dataSourceType,
		columnType: columnType,
		dataSource: BASE64.encoder(dataSource),
		processGroupName: $('#processGroupName').val(),
		processGroupId: $('#processGroupId').val(),
		sqlDataSourceType: sqlDataSourceType,
		ccUUID: ccUUID
	};
	if (columnType == 0) {
		// 如果0时直接读取配置
		dataModel.getUrl = function () {
			var url = './jd?sid=' + $('#sid').val();
			return {
				url: url,
				data: datap
			};
		};
		grid.awsGrid("refreshDataAndView");
	} else {
		// 获取数据库里的数据
		awsui.ajax.request({
			url: './jd?sid=' + $('#sid').val(),
			type: 'POST',
			data: datap,
			dataType: "json",
			alert: false,
			success: function (data) {
				if (data.result != "error") {
					if (!isKeepData) {
						ajaxGetIdentifier();
						grid.awsGrid("clearAllData");
						datagridNewConfig.rebuildAllColumn();
					}
					sysHideRows = data.gridData;
					for (var i = 0; i < data.sysHideRows.length; i++) {
						sysHideRows.push(data.sysHideRows[i]);
					}
					sysRows = data.sysRows;
					setSysColumnDisplay(isCompare);
					$("#colomnOrder").show();
					$("#dynamicRule").show();
					$("#multiHeaderSet").show();
					openSysColumn();
				} else {
					//$("#colomnOrder").hide();//移动端排序方案不隐藏
					$("#dynamicRule").hide();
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
	// ajaxGetIdentifier();
}

function rendBehavior(ui) {
	var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
	if (cellData == '') {
		return '';
	}
	for (var i = 0; i < dataGridBehavior.length; i++) {
		var tmpTemple = dataGridBehavior[i];
		if (tmpTemple.length > 1) {
			if (tmpTemple[0] == cellData) {
				return tmpTemple[1];
			}
		}
	}
	return "";
}

function rendBehaviorTarget(ui) {
	var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
	if (cellData == '') {
		return '';
	}
	for (var i = 0; i < dataGridBehaviorTarget.length; i++) {
		var tmpTarget = dataGridBehaviorTarget[i];
		if (tmpTarget.length > 1) {
			if (tmpTarget[0] == cellData) {
				return tmpTarget[1];
			}
		}
	}
	return "";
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
			fieldN = "[" + 每页行数行页 + "]";
			return isNum(value, fieldN);
		case "freezeCols":
			fieldN = "[" + 列锁的起始列数 + "]";
			return isNum(value, fieldN);
		case "showNumberColWidth":
			fieldN = "[" + 序号列宽度 + "]";
			return isNum(value, fieldN);
		case "rowDefHeight":
			fieldN = "[" + 默认行高度 + "]";
			return isNum(value, fieldN);
		case "winWidth":
			fieldN = "[" + 行为打开目标 + "-" + 弹出层窗口 + "-" + 宽度 + "]";
			return isPNum(value, fieldN);
			break;
		case "winHeight":
			fieldN = "[" + 行为打开目标 + "-" + 弹出层窗口 + "-" + 高度 + "]";
			return isPNum(value, fieldN);
			break;
		case "sideWidth":
			fieldN = "[" + 行为打开目标 + "-" + 弹出侧边栏 + "-" + 宽度 + "]";
			return isPNum(value, fieldN);
			break;
		case "innerHeight":
			fieldN = "[" + 行为打开目标 + "-" + 内嵌下发 + "-" + 默认高度 + "]";
			return isPNum(value, fieldN);
			break;
	}
}

function rendSort(ui) {
	var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
	var fieldName = rowData['COLUMN_FIELD'];
	if (fieldName.indexOf('_') != 0 && rowData['HANDLETYPE'] == 0) { // 当前字段不是以_ 开头的,并且不能是虚拟字段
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

function rendAlign(ui) {
	var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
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
	var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
	var fontStr = '';
	if (cellData.trim().length > 0) {
		var colWidth = matchValue(cellData, '_colWidth{', '}colWidth_');
		var fontSize = matchValue(cellData, '_fontSize{', '}fontSize_');
		var fontColor = matchValue(cellData, '_fontColor{', '}fontColor_');
		var backgroundColor = matchValue(cellData, '_backgroundColor{', '}backgroundColor_');
		var colWidthUnits = matchValue(cellData, '_colWidthUnits{', '}colWidthUnits_');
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
	fontStr = "<span style=\"cursor:pointer\" title=\"" + fontStr + "\">" + fontStr;
	fontStr += '</span>';
	return fontStr;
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
	// 如果未更换数据源只是点一下则退出
	if (dataSourceType == sqlValue) {
		return false;
	}
	var editdata = grid.awsGrid("getEditData");
	var isOk;
	if (editdata != null) {
		awsui.MessageBox.confirm(提醒 + "：" + 您当前的数据可能会丢失, 您当前数据未保存切换数据源不会保留此次更改您确定要不保存数据切换数据源吗, changeDataSourceOk, changeDataSourceNo);
	} else {
		changeDataSourceOk();
	}
}

// sql数据源时，判断是否选择cc数据源或当前bpmn数据源
function changeCC(obj) {
	$('#sqlDataSourceType').val(obj.value == 'local' || obj.value == '' ? "awsdf" : "awscc");
	$("getColumn").removeAttr("disabled");
}

var changeDataSourceOk = function () {
	var sqlValue = getCheckedRadioValue('dataSourceType');
	if (sqlValue == 'bo') {
		$(".sqltip").hide();
		$(".botip").show();
		document.getElementById('ds_sql1').style.display = '';
		document.getElementById('tr_sql1').style.display = '';
		document.getElementById('tr_sql1_1').style.display = '';
		document.getElementById('ccUUID').style.display = 'none';
		document.getElementById('ccUUID').style.display = 'none';
		$('#ds_sql1').next().css("display", 'none');
		document.getElementById('tr_sql2').style.display = 'none';
		document.getElementById('tr_sql2tip').style.display = 'none';
		//document.getElementById('sqlTextArea').value = ""
		if ($('#checkColumnChange').length == 0) {
			$("div.aws-grid-toolbar.ui-grid-toolbar").append("<button id=\"checkColumnChange\" type=\"button\" class=\"button\" style=\"margin: 1px 8px 0px 0px; display: inline-block;\">" + 检查存储字段变化 + "</button>");
			$('#checkColumnChange').on("click", function () {
				checkBOColumnChangeHandel();
			});
		} else {
			$('#checkColumnChange').show();
		}
	} else if (sqlValue == 'sql') {
		$(".sqltip").show();
		$(".botip").hide();
		document.getElementById('ds_sql1').style.display = 'none';
		document.getElementById('tr_sql1').style.display = 'none';
		document.getElementById('tr_sql1_1').style.display = 'none';
		document.getElementById('ccUUID').style.display = '';
		$('#ds_sql1').next().css("display", '');
		document.getElementById('tr_sql2').style.display = '';
		document.getElementById('tr_sql2tip').style.display = '';
		$('#checkColumnChange').hide();
		
	}
	dataSourceType = sqlValue;
	isShowSelect(dataSourceType);
	if (!$("#sqlTextArea").is(":hidden")) {
		if(typeof (sql_editor) =='undefined'){
			sql_editor = $("#sqlTextArea").awsfullsql({
				codeMirrorDef:{
					lineNumbers:true,
					theme:'dracula'
					
				},
				fullSqlDef:{
					isFull:false
				}});
		}
		sql_editor.on("blur",function () {
			compareSQL();
		});
		sql_editor.on("change",function () {
			sqlDataSourceChanged=true;
		});
		if(typeof (sql_count_editor) =='undefined'){
			sql_count_editor = $("#sqlCountArea").awsfullsql({
				codeMirrorDef:{
					lineNumbers:true,
					theme:'dracula'
					
				},
				fullSqlDef:{
					isFull:false
				}});
		}
		if (isReadOnlyAppAuth) {
			sql_count_editor.setOption("readOnly", true);
		} else {
			$("#sqlTextArea").atFormula({
				sid: frmMain.sid.value
			});
		}
		
		if ($("#sqlTextArea").val() == "") {
			grid.awsGrid("clearAllData");
			return;
		}
		
	}
	if (!$("#whereSqlTextArea").is(":hidden")) {
		if(typeof (bo_sql_editor) =='undefined'){
			bo_sql_editor = $("#whereSqlTextArea").awsfullsql({
				codeMirrorDef:{
					lineNumbers:true,
					theme:'dracula'
					
				},
				fullSqlDef:{
					isFull:false
				}});
		}
		if (isReadOnlyAppAuth) {
			bo_sql_editor.setOption("readOnly", true);
		} else {
			$("#whereSqlTextArea").atFormula({
				sid: frmMain.sid.value
			});
		}
		if ($("#datasource").val() == "") {
			grid.awsGrid("clearAllData");
			return;
		}
	}
//	if (dataSourceType == "sql") {
//		getColumnInfo();
//	} else {
	changeGridData();
//	}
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
	var behavior = $("#behavior").is(":visible") ? getSelectedValue('behavior') : getSelectedValue('behaviorMobile');
	if (behavior == "" || behavior.length <= 0) {
		$.simpleAlert(请选择要修改的行为, "info", 2000);
		return;
	}
	if (behavior.length < 27) {
		$.simpleAlert(该行为属于系统内置不支持修改, "info", 2000);
		return;
	}
	var buttons = [{
		text: 确定,
		cls: "blue",
		handler: function () {
			FrmDialog.win().saveBehaviour(1);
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
			processGroupId: parent.document.getElementById('processGroupId').value,
			dwViewId: parent.document.getElementById('dwViewId').value,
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
	awsui.MessageBox.confirm(信息提示, 是否删除所选的行为属性 + "？", function () {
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
					awsui.MessageBox.confirm(信息提示, 该行为正在被使用是否删除 + "？", suiteddeleteBehaviour, null);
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

function changeBehaviorTargetDesign(value) {
	switch (value) {
		case "dialog":
			$("#tdTitle").show();
			$("#tdWidth").show();
			$("#tdHeight").show();
			$("#sideWidthD").hide();
			$("#innerHeightD").hide();
			$("#isMask").hide();
			break;
		case "tab":
			$("#tdTitle").show();
			$("#tdWidth").hide();
			$("#tdHeight").hide();
			$("#sideWidthD").hide();
			$("#innerHeightD").hide();
			$("#isMask").hide();
			break;
		case "side":
			$("#tdTitle").show();
			$("#sideWidthD").show();
			$("#isMask").show();
			$("#tdWidth").hide();
			$("#innerHeightD").hide();
			$("#tdHeight").hide();
			break;
		case "inner":
			$("#tdTitle").hide();
			$("#sideWidthD").hide();
			$("#isMask").hide();
			$("#tdWidth").hide();
			$("#innerHeightD").show();
			$("#tdHeight").hide();
			break;
		default:
			$("#tdTitle").hide();
			$("#tdWidth").hide();
			$("#tdHeight").hide();
			$("#innerHeightD").hide();
			$("#sideWidthD").hide();
			$("#isMask").hide();
			break;
	}
}

function initBehaviorConfig() {
	var config = $("#behaviorConfig").val();
	try {
		var obj = window.behaviorConfig = JSON.parse(unescape(config));
		$('#compTitle').val(obj["title"] != null ? obj["title"] : "");
		$('#winWidth').val(obj["w"] != null ? obj["w"] : "");
		$('#winHeight').val(obj["h"] != null ? obj["h"] : "");
		$('#innerHeight').val(obj["ih"] != null ? obj["ih"] : "");
		$('#sideWidth').val(obj["sw"] != null ? obj["sw"] : "");
		$("#isMask").check("option", "checked", obj["isMask"] != null && obj["isMask"] == 1 ? true : false);
		if (obj.behaviorMobile != null) {
			$("#behaviorMobile").customSelect(obj.behaviorMobile);
		}
		return;
	} catch (e) {
	}
	if (config.indexOf("|") > -1) {
		//20161017 旧版本兼容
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
			ajaxGetIdentifier();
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
	dataGridBehavior = typeof (obj) == "string" ? eval(obj) : obj;
}

function initSelectByJson(val) {
	var hs = $("select[name=behavior]:hidden");
	var vs = $("select[name=behavior]:visible");
	var hsVal = hs.val();
	hs.empty();
	vs.empty();
	var removeHVal = true; //考虑删除时隐藏的那事件是否一致
	var str;
	for (var i = 0; i < dataGridBehavior.length; i++) {
		var dataGridBehaviorArray = dataGridBehavior[i];
		if (dataGridBehaviorArray[0] == hsVal) {
			removeHVal = false;
		}
		str += "<option value='" + dataGridBehaviorArray[0] + "'>" + dataGridBehaviorArray[1] + "</option>";
	}
	hs.append(str);
	vs.append(str);
	vs.customSelect(val);
	hs.customSelect(removeHVal ? val : hsVal);
}

function initColumnSelectByJson(val, isDel) {
	var data = grid.awsGrid("option").dataModel.data;
	var isChange = false;
	for (var k = 0; k < data.length; k++) {
		var rowData = data[k];
		if (rowData['COLUMN_BEHAVIOR'] == val) {
			if (isDel) {
				rowData['COLUMN_BEHAVIOR'] = "";
				rowData['COLUMN_BEHAVIORTARGET'] = "";
				grid.awsGrid("setEditData", rowData);
				grid.awsGrid("refreshCell", {
					rowIndx: k,
					dataIndx: 'COLUMN_BEHAVIORTARGET'
				});
			}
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

// 控制行行为编辑/删除按钮
function checkBehaviorButton(obj) {
	obj = obj == null ? $("select[name=behavior]:visible") : obj;
	var val = $(obj).val();
	if (val == "" || val == "addform" || val == "openform" || val == "openmodifyform" || val == "openreadonlyform") {
		$("#editBehavior").hide();
		$("#deleteBehavior").hide();
	} else {
		$("#editBehavior").show();
		$("#deleteBehavior").show();
	}
}

// grid中select修改时onblur退出编辑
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
	var options = "<option value='0'>0</option>";
	for (var i = 0; i < data.length; i++) {
		var ishidden = data[i].COLUMN_ISHIDDEN;
		if (ishidden != true && ishidden != "true") {
			options += "<option " + ((freeValue == freezeNum + "") ? "selected" : "") + " value='" + freezeNum + "'>" + freezeNum + "</option>";
			freezeNum++;
		}
	}
	$("#freezeCols").html(options);
}

function changeMergeRows() {
	var data = grid.awsGrid("option").dataModel.data;
	var mergeRows = $("#mergeRows").val();
	var mergeNum = 1;
	var options = "<option value='0'>0</option>";
	for (var i = 0; i < data.length; i++) {
		var ishidden = data[i].COLUMN_ISHIDDEN;
		if (ishidden != true && ishidden != "true") {
			options += "<option " + ((mergeRows == mergeNum + "") ? "selected" : "") + " value='" + mergeNum + "'>" + mergeNum + "</option>";
			mergeNum++;
		}
	}
	$("#mergeRows").html(options);
}

function clickIDgetOption() {
	if (sqlDataSourceChanged && (oldSql.length != newSql.length || oldSql != newSql)) {
		ajaxGetIdentifier({async: false, ignoreError: true});
		return true;
	} else {
		return true;
	}
}

function addColumnBtn() {
	//检查数据字段 TODO 目的是切换数据源互殴字段需要重新检查，避免上个数据源遗留的字段，还需要更换数据长度，数据类型等。。。
//	var unLiveColumns;
	//var oldColumns =
	//var newColumns =
//	$.confirm({
//			title : "提示",
//			content : "字段列表中的字段[]不存在该数据源中，点击确定会自动删除这些字段。",
//			onConfirm : function() {
//
//		});
//	} else {
//		$.simpleAlert("请选择要删除的行", "info", 2000);
//	}
	if (sqlDataSourceChanged && (oldSql.length != newSql.length || oldSql != newSql)) {
		var dataSourceType = getCheckedRadioValue('dataSourceType');
		var dataSource = document.getElementById('datasource').value;
		if (dataSourceType == 'sql') {
			dataSource = document.getElementById('sqlTextArea').value;
			if (dataSource.indexOf(";") > 0) {
				$.simpleAlert("[" + SQL语句 + "]" + 不允许出现分号, "info", 2000);
				return false;
			}
			var tempSource = dataSource.toUpperCase();
			var whereindex = tempSource.indexOf("WHERE");
			var markindex = tempSource.indexOf("???");
			if (whereindex == -1 || markindex == -1 || markindex <= whereindex) {
				$.simpleAlert("[" + SQL语句 + "]" + 必须填写关键字和且要作为查询条件放在关键字后, "info", 4000);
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
		COLUMN_BEHAVIORTARGET: "",
		COLUMN_DATATYPE: "TEXT",
		COLUMN_EVENT: "",
		COLUMN_FIELD: "",
		COLUMN_FONTCOLOR: "_backgroundColor{}backgroundColor__fontColor{}fontColor__fontSize{12px}fontSize__colWidth{120}colWidth__colWidthUnits{px}colWidthUnits_",
		COLUMN_ID: "",
		COLUMN_ISREQUIRED: "0",
		COLUMN_ISCOUNT: "false",
		COLUMN_EXPORT: "false",
		COLUMN_ISFILTER: "false",
		COLUMN_ISHIDDEN: "false",
		COLUMN_ISUSEDVALUE: "false",
		COLUMN_LABEL: "",
		COLUMN_LENGTH: "-1",
		COLUMN_TABLE: "",
		COLUMN_ALIAS: "",
		COLUMN_TABLEALIAS: "",
		COLUMN_SECURITY: "",
		COLUMN_SECURITYLEVEL: "0",
		COLUMN_SHOWRULE: "",
		COLUMN_SORT: "",
		COLUMN_TABLEHEADSORT: "true",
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
		/*
		 * for (var i = 0; i < selData.length; i++) { if (/^_/.test(selData[0].COLUMN_FIELD) || selData[0].HANDLETYPE ==
		 * "1") { //$.simpleAlert("系统业务字段不允许删除", "info", 2000); moveSysColumn(selData[0]); return; } }
		 */
		$.confirm({
			title: 提示,
			content: 确定要删除选定的行吗,
			onConfirm: function () {
				var deleteRows = new Array();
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
				if (data.length == 0) {
					datagridNewConfig.rebuildAllColumn();
				}
			}
		});
	} else {
		$.simpleAlert(请选择要删除的行, "info", 2000);
	}
}

function moveSysColumn(selData) {
	$.confirm({
		title: 提示,
		content: 系统字段不能删除 + "，" + 只能从数据列表中移除并不会在前端显示 + "，<br/>" + 确定要移除选定的行吗 + "？",
		onConfirm: function () {
			var nameLable = selData.COLUMN_FIELD;
			if (nameLable == null || nameLable == "") {
				$.simpleAlert("[" + 显示名称 + "]" + 不允许为空, "info", 2000);
				return false;
			}
			if (/["]+/g.test(nameLable)) {
				$.simpleAlert("[" + 显示名称 + "]" + 不允许使用英文双引号, "info", 2000);
				return false;
			}
			selData.BACKHIDE = "1";
			delete selData["1"];
			delete selData["rowIndx"];
			delete selData["selectedRow"];
			sysHideRows.push(selData);
			var deleteRows = new Array();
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
		// for (var i = 0; i < sysHideRows.length; i++) {
		// var fieldid = sysHideRows[i].COLUMN_FIELD;
		// / html += "<tr for=\"" + fieldid + "\"><td style=\"padding: 3px;text-align: center;\"><input name=\"sysc\"
		// type=\"checkbox\" value=\"" + sysHideRows[i].COLUMN_FIELD + "\" class=\"awsui-checkboxtr\"/></td>"
		// html += "<td style=\"padding: 3px;\"><label style=\"line-height:25px\">" + fieldid + "</label></td>";
		// html += "<td style=\"padding: 3px;\"><label style=\"line-height:25px\">" + sysHideRows[i].COLUMN_LABEL +
		// "</label></td></tr>";
		// }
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
	var resizeTop = function () {
		//$("#sysColumn_Dialog").css("top", ($(window).height() - $("#sysColumn_Dialog").height()) / 2 + $(window).scrollTop());
	}
	$("#sysColumn_Dialog").dialog({
		height: 412,
		buttons: buttons,
		onClose: function () {
			$(window).off("scroll.addColumn");
		}
	});
	$(window).off("scroll.addColumn").on("scroll.addColumn", function () {
		resizeTop();
	});
	resizeTop();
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
					selData.COLUMN_ISFILTER = "false";
					selData.COLUMN_SHOWRULE = "";
					selData.COLUMN_UPSHOWRULE = "";
					selData.COLUMN_UPSHOWRULECLASSNAME = "";
					selData.COLUMN_SORT = "";
					selData.COLUMN_BEHAVIOR = "";
					selData.COLUMN_BEHAVIORTARGET = "";
					selData.COLUMN_FONTCOLOR = "_backgroundColor{}backgroundColor__fontColor{}fontColor__fontSize{12px}fontSize__colWidth{120}colWidth__colWidthUnits{px}colWidthUnits_";
					if (/^_/.test(selData.COLUMN_FIELD) && selData.HANDLETYPE == "1") {
						selData.COLUMN_TABLEHEADSORT = "false";
						selData.COLUMN_ISHIDDEN = "true";
						selData.COLUMN_ISUSEDVALUE = "true";
					} else {
						selData.COLUMN_TABLEHEADSORT = "true";
						selData.COLUMN_ISHIDDEN = "false";
						selData.COLUMN_ISUSEDVALUE = "false";
					}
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

// 批量设置
function batchSetting() {
	var winSize = autoWinSize();
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: 设置,
			cls: "blue",
			handler: function () {
				if (FrmDialog.win().saveSetting()) {
					FrmDialog.close();
					$.simpleAlert(保存成功, 'ok', 2000);
				}
			}
		})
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

// 多级表头
function openMultiHeader() {
	var winSize = autoWinSize();
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: 保存,
			cls: "green",
			handler: function () {
				saveMultiHeaders(FrmDialog.win().saveMultiHeader());
			}
		});
		buttons.push({
			text: 清除,
			cls: "red",
			handler: function () {
				saveMultiHeaders("");
			}
		});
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

// 管理动态规则
function openDynamicRule() {
	var winSize = autoWinSize();
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: 保存,
			cls: "green",
			handler: function () {
				saveDynamic(FrmDialog.win().DWDynamicRule.getValue());
			}
		});
	}
	buttons.push({
		text: 关闭,
		handler: function () {
			FrmDialog.close();
		}
	});
	FrmDialog.open({
		width: winSize.width,
		height: winSize.height+20,
		buttons: buttons,
		title: 管理动态规则,
		url: './w',
		data: {
			cmd: 'CONSOLE_M_DW_DESIGN_DATAGRID_DYNAMICRULE_OPEN',
			sid: $('#sid').val(),
			appId: $("#appId").val(),
			processGroupId: $('#processGroupId').val(),
			dwViewId: $("#dwViewId").val()
		},
		id: "dynamicDialog"
	});
}

function saveDynamic(json) {
	if (json.result == "error") {
		var subFrame = document.getElementById("id-awsui-win-frm-2013-frmdynamicDialog");
		subFrame.contentWindow.$.simpleAlert(json.msg, "infoClose");
		return;
	}
	json = json.datas;
	var params = {
		sid: $('#sid').val(),
		cmd: 'CONSOLE_M_DW_DESIGN_DATAGRID_DYNAMICRULE_SAVE',
		appId: $("#appId").val(),
		processGroupId: $('#processGroupId').val(),
		dwViewId: $("#dwViewId").val(),
		rule: escape(JSON.stringify(json))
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

// 管理排序方案
function openColomnOrder() {
	var winSize = autoWinSize();
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: 保存,
			cls: "green",
			handler: function () {
				saveOrders(FrmDialog.win().saveOrders());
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

function buildNewParams(dataParams) {
	var dataMode = datagridNewConfig.getValue();
	if (dataMode == null) {
		return false;
	}
	dataParams.dataMode = dataMode;
}

var datagridNewConfig = {
	typeWithTemplate: {
		"pc": ["card", "timer"],
		"mobile": ["list", "card", "timer"]
	},
	printOutIframeWidth: 300,
	init: function () {
		var json = this.json = dataParams.dataMode;
		this.setValue();
		this.initTemplate();
		//	var defaultMType = json == null ? "list" : (json.mobile == null ? "list" : json.mobile.type)
		//this.tool.changeMode($("[name=mobile][value=" + defaultMType + "]"))
		var defaultPCType = json == null ? "table" : (json.pc == null ? "table" : json.pc.type)
		this.tool.changeMode($("[name=pc][value=" + defaultPCType + "]"));//回显单选
		if (json && json.pc && json.pc.plugin) {  //回显多选
			for (var k in json.pc.plugin) {
				if ($("[name=pc][value=" + k + "]").hasClass("select")) {
					$("[platform=pc][type=" + k + "]").show();
				}
			}
		}
		this.resize();
		this.bindEvent();
	},
	check: {
		isPNum: function (value, fieldN, inputObj) {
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
	},
	resize: function () {
		//datagridNewConfig 和
		var minpcmtabw = 702;
		var mintemplate_style_editor_td = 186;
		var pcmtabw = $("#pcmtab").width();
		if (pcmtabw < 915) {
			this.printOutIframeWidth = 300;
			$(".styleset td").css("padding-left", "23px");
		} else {
			$(".styleset td").css("padding-left", "33px");
			this.printOutIframeWidth = pcmtabw - 915 + 300;
		}
		this.printOutIframeWidth = this.printOutIframeWidth < 400 ? this.printOutIframeWidth : 400;
		var printOutIframeWidth = this.printOutIframeWidth;
		$(".printOutDiv iframe").width(printOutIframeWidth);
		var pcmtabw = pcmtabw < minpcmtabw ? minpcmtabw : pcmtabw;
		var w = pcmtabw - printOutIframeWidth + 48;
		$("#dw_template_stylesetting").width(w);
		var frame = $(".printOutDiv iframe"), offset = $(".printOutDiv").offset();
		$("#dw_template_stylesetting").css({
			height: frame.height() + 4,
			width: w,
			top: offset.top - 3,
			left: offset.left + frame.width() + 2
		});
		if (templateSetting.codeEditor) {
			var eh = $(".template_style_editor_td").height() - 4;
			ew = w * 0.46;
			var ew = ew < mintemplate_style_editor_td ? mintemplate_style_editor_td : ew;
			fixedSelect($("#style_column_select"), w - ew - 204);
			templateSetting.codeEditor.setSize(ew + 'px', eh + 'px');
		}
		for (var i in datagridNewConfig.tempDoms) {
			var editor = datagridNewConfig.tempDoms[i].editor
			if (editor) {
				editor.setSize(w + "px", frame.height() - 40 + 'px');
			}
		}
	},
	setTemplateVal: function (key, val, obj) {
		var dom = this.tempDoms[key];
		if (dom.editor) {
			dom.editor.setValue(val);
		} else if (obj != null) {
			$(obj).val(val);
		} else {
			$("type=[t_" + key + "]").val(val);
		}
		dom.curTemp = val;
	},
	setTemplate: function (key, i) {
		var val = this.getTemplateVal(key);
		var t = this.templates[key][i].template;
		var dom = this.tempDoms[key];
		if ($.trim(val) == "" || $.trim(val) == dom.curTemp) { //如果值没有改变，直接切换模版
			this.setTemplateVal(key, t);
		} else {
			var that = this;
			$.confirm({
				title: 提示,
				content: 此操作会覆盖您修改的模板是否继续 + "？",
				model: true,
				onConfirm: function () {
					that.setTemplateVal(key, t);
				}
			});
		}
	},
	initTemplate: function () {
		this.tempDoms = {};
		for (var s in this.typeWithTemplate) {
			var types = this.typeWithTemplate[s];
			for (var i = 0, size_i = types.length; i < size_i; i++) {
				var type = types[i];
				var key = s + "_" + type;
				var obj = $("textarea[type=t_" + key + "]");
				this.tempDoms[key] = {dom: obj[0]}
				if ($.trim(obj.val()) == "" && this.templates[key] != null) {
					this.setTemplateVal(key, this.templates[key][0].template, obj);
				}
				var btns = [];
				if (this.templates[key]) {
					if (!isReadOnlyAppAuth) {
						for (var j = 0, size_j = this.templates[key].length; j < size_j; j++) {
							var template = this.templates[key][j];
							btns.push("<button style='margin-bottom: 6px; margin-top: 3px;'  onclick=\"datagridNewConfig.setTemplate('" + key + "'," + j + ",this)\" type=\"button\" class=\"button\" >" + template.i18NName + "</button>");
						}
					}
					obj.attr("placeholder", 按键可以最大化按键退出);
					var buttonHtml = "<div id='" + key + "defaultTemplate' class='selDefaultTemplate'>" + btns.join("") + "</div>";
					var printOut = "<div class='printOutDiv'><iframe src=\"../apps/_bpm.platform/dwHtml/console.m.dw.design.templateprintout.htm?type=" + key + "\" height=\"100%\" width=\"100%\" ></iframe></div>";
					var templateHtml = "<table width='100%' style='margin-left:-1px;'><td width='200px'>" + printOut + "</td><td id='" + key + "td'>" + buttonHtml + "</td></tr></table>"
					$(templateHtml).insertBefore(obj);
					obj.appendTo("#" + key + "td");
				}
			}
		}
		// CodeMirror.on(window, "hashchange", function() {
		// 	var theme = location.hash.slice(1);
		// 	if (theme) { input.value = theme; selectTheme(); }
		// });
	},
	buildColumnSelect: function (obj) {
		var template = obj.template, dom = obj.dom;
		var cols = template.match(/<#.+?>/g);
		for (var i = 0, size_i = cols.length; i < size_i; i++) {
			var x = cols[i], dataIndx = x.replace(/(<#)|>/g, "");
			var r = new RegExp(x);
			var value = getGridFieldValue(rowData, dataIndx);
			value = formatColumnValue(rowData, dataIndx, value);
			if (this.useImg) {
				if (getGridFieldValue(rowData, "COLUMNTYPE_" + dataIndx) == "file") {
					value = "<img src='" + value + "' />";
				}
			}
			if (value == null) {
				value = "&nbsp;";
			}
			this.columns[dataIndx] = true; //存储字段
			html = html.replace(r, value);
		}
		return html;
	},
	rebuildAllColumn: function () {
		this.rebuildTempColumn();
		this.rebuildSortColumn();
	},
	rebuildTempColumn: function () {
		var options = [];
		var datas = grid.awsGrid("option").dataModel.data;
		$("#dw_template_select").hide();
		if (datas.length == 0) {
			$("#dw_template_select li").remove();
			return;
		}
		for (var i = 0, size_i = datas.length; i < size_i; i++) {
			var datum = datas[i];
			if (datum.COLUMN_FIELD == "_ID" || datum.COLUMN_FIELD == "_BINDID") {
				continue;
			}
			if (datum.COLUMN_ISHIDDEN == "true" && datum.COLUMN_ISUSEDVALUE == "false") {
				continue;
			}
			options.push("<li ");
			options.push(" value=\"");
			options.push(datum.COLUMN_FIELD);
			options.push("\">");
			options.push(datum.COLUMN_LABEL);
			options.push("</li>");
		}
		$("#dw_template_select ul").html(options.join(""));
	},
	rebuildSortColumn: function (platform, type, dateType) {
		if (!platform) {
			this.rebuildSortColumn("pc", "timer", "DATE");
			this.rebuildSortColumn("mobile", "timer", "DATE");
			this.rebuildSortColumn("pc", "calendar", "DATE");
			this.rebuildSortColumn("mobile", "calendar", "DATE");
			return;
		}
		var obj = $("#" + platform + "_" + type + "_field");
		var val = obj.val();
		if (val == null || $.trim(val) == "") {
			if (type == "timer") {
				val = this.json ? (this.json[platform].type == "timer" ? this.json[platform].field : "") : "";
			} else if (type == "calendar") {
				val = this.json && this.json[platform].plugin && this.json[platform].plugin["calendar"] ? this.json[platform].plugin["calendar"].field : "";
			}
		}
		var options = [];
		var datas = grid.awsGrid("option").dataModel.data;
		for (var i = 0, size_i = datas.length; i < size_i; i++) {
			var datum = datas[i];
			if (datum.COLUMN_FIELD == "_ID" || datum.COLUMN_FIELD == "_BINDID") {
				continue;
			}
			if (datum.COLUMN_ISHIDDEN == "true" && datum.COLUMN_ISUSEDVALUE == "false") {
				continue;
			}
			if (datum.COLUMN_DATATYPE != dateType) {
				continue;
			}
			options.push("<option ");
			options.push(val == datum.COLUMN_FIELD ? "selected" : "");
			options.push(" value=\"");
			options.push(datum.COLUMN_FIELD);
			options.push("\">");
			options.push(datum.COLUMN_LABEL);
			options.push("</option>");
		}
		obj.html(options.join(""));
		obj.customSelect(obj.val());
	},
	bindEvent: function () {
		var that = this;
		$("#pcmtab .tabv").on("click", function () {
			that.tool.changeTab($(this));
		});
		if (!isReadOnlyAppAuth) {
			$(".modeselect").on("click", function () {
				that.tool.changeMode($(this));
			});
			$(".modeselectmult").on("click", function () {
				that.tool.changeMultMode($(this));
			});
		}
		$(window).resize(function () {
			that.resize();
		})
	},
	setValue: function () {
		var json = this.json;
		if (json == null) {
			return;
		}
		for (var j in json) {
			var type = json[j].type;
			if (j == "pc") {  //pc
				var jsonpc = json.pc;
				templateSetting.style.pc[type] = jsonpc.style;
				if (type == "card") { //卡片
					$("#pc_card_width").val(jsonpc.width);
					$("[type=t_pc_card]").val(jsonpc.template);
				} else if (type == "timer") {//时间轴
					$("#pc_timer_field").customSelect(jsonpc.field);
					$("#pc_timer_order").customSelect(jsonpc.order);
					$("[type=t_pc_timer]").val(jsonpc.template);
				} else if (type == "calendar") { //日历
					$("[type=t_pc_calendar]").val(jsonpc.template);
				}
				if (jsonpc.plugin) {
					var plugin = jsonpc.plugin;
					if (plugin.calendar) {
						$("#pc_calendar_field").customSelect(plugin.calendar.field);
						$("#pc_calendar_monIsFirst").check("option", "checked", plugin.calendar.monIsFirst);
						$("div[name=" + j + "][value=calendar].modeselectmult").addClass("select");
					}
				}
			} else if (j == "mobile") { //移动
				var jsonMobile = json.mobile;
				templateSetting.style.mobile[type] = jsonMobile.style;
				if (type == "list") { //列表
					$("[type=t_mobile_list]").val(jsonMobile.template);
				} else if (type == "card") {//卡片
					$("#mobile_card_width").val(jsonMobile.width);
					$("[type=t_mobile_card]").val(jsonMobile.template);
				} else if (type == "timer") {//时间轴
					$("#mobile_timer_field").customSelect(jsonMobile.field);
					$("#mobile_timer_order").customSelect(jsonMobile.order);
					$("[type=t_mobile_timer]").val(jsonMobile.template);
				} else if (type == "calendar") { //日历
					$("[type=t_mobile_calendar]").val(jsonMobile.template);
				}
				if (jsonMobile.plugin) {
					var plugin = jsonMobile.plugin;
					if (plugin.calendar) {
						$("#mobile_calendar_field").customSelect(plugin.calendar.field);
						$("#mobile_calendar_monIsFirst").check("option", "checked", plugin.calendar.monIsFirst);
						$("div[name=" + j + "][value=calendar].modeselectmult").addClass("select");
					}
				}
			}
			$("div[name=" + j + "].modeselect").removeClass("select");
			$("div[name=" + j + "][value=" + type + "].modeselect").addClass("select");
			if (isReadOnlyAppAuth) {
				$('td[name=modeSelectTd]').children().addClass('disabled');
				$('td[name=modeSelectTd]').find('.select').removeClass('disabled');
			}
		}
	},
	getTemplateVal: function (type) {
		var val = "";
		if (this.tempDoms[type] && this.tempDoms[type].editor) {
			val = this.tempDoms[type].editor.getValue();
			console.log(val);
		} else {
			val = $("[type=t_" + type + "]").val();
		}
		return val;
	},
	getValue: function () {
		var json = {pc: {}, mobile: {}};
		$(".modeselect.select").each(function () {
			json[$(this).attr("name")].type = $(this).attr("value");
		})
		$(".modeselectmult.select").each(function () {
			var mode = json[$(this).attr("name")];
			if (!mode.plugin) {
				mode.plugin = {}
			}
			mode.plugin[$(this).attr("value")] = {}
		})
		for (var j in json) {
			var type = json[j].type;
			if (j == "pc") {  //pc
				var jsonpc = json.pc;
				jsonpc.style = templateSetting.style.pc[type];
				if (type == "card") { //卡片
					jsonpc.width = $("#pc_card_width").val();
					if (!this.check.isPNum(jsonpc.width, "[" + 宽度 + "]", $("#pc_card_width"))) {
						return;
					}
					jsonpc.template = this.getTemplateVal("pc_card");
				} else if (type == "timer") {//时间轴
					jsonpc.field = $("#pc_timer_field").val();
					if (jsonpc.field == "") {
						$.simpleAlert("[PC-" + 排序字段 + "]" + 不允许为空, "info", 2000);
						return;
					}
					jsonpc.order = $("#pc_timer_order").val();
					jsonpc.template = this.getTemplateVal("pc_timer");
				} else if (type == "calendar") { //日历
					jsonpc.template = this.getTemplateVal("pc_calendar");
				}
				if (jsonpc.plugin) {
					var plugin = jsonpc.plugin;
					if (plugin.calendar) {
						plugin.calendar.monIsFirst = $("#pc_calendar_monIsFirst").prop("checked");
						plugin.calendar.field = $("#pc_calendar_field").val();
						if (plugin.calendar.field == "") {
							$.simpleAlert("[PC-" + 日历 + "-" + 关联字段 + "]" + 不允许为空, "info", 2000);
							return;
						}
					}
				}
			} else if (j == "mobile") { //移动
				var jsonMobile = json.mobile;
				jsonMobile.style = templateSetting.style.mobile[type];
				if (type == "list") { //列表
					jsonMobile.template = this.getTemplateVal("mobile_list");
				} else if (type == "card") {//卡片
					jsonMobile.width = $("#mobile_card_width").val();
					if (!this.check.isPNum(jsonMobile.width, "[" + 宽度 + "]", $("#mobile_card_width"))) {
						return;
					}
					jsonMobile.template = this.getTemplateVal("mobile_card");
				} else if (type == "timer") {//时间轴
					jsonMobile.field = $("#mobile_timer_field").val();
					if (jsonMobile.field == "") {
						$.simpleAlert("[" + 移动端 + "-" + 排序字段 + "]" + 不允许为空, "info", 2000);
						return;
					}
					jsonMobile.order = $("#mobile_timer_order").val();
					jsonMobile.template = this.getTemplateVal("mobile_timer");
				} else if (type == "calendar") { //日历
					jsonMobile.template = this.getTemplateVal("mobile_calendar");
				}
				if (jsonMobile.plugin) {
					var plugin = jsonMobile.plugin;
					if (plugin.calendar) {
						plugin.calendar.monIsFirst = $("#mobile_calendar_monIsFirst").prop("checked");
						plugin.calendar.field = $("#mobile_calendar_field").val();
						if (plugin.calendar.field == "") {
							$.simpleAlert("[" + 移动端 + "-" + 日历 + "-" + 关联字段 + "]" + 不允许为空, "info", 2000);
							return;
						}
					}
				}
			}
		}
		return json;
	},
	//grid属性隐藏
	tableParamSH: function (platform, type) {
		if (!this.dontNeedRemote && type == "table") {
			// 表格初始默认不用重复执行（grid会有bug）
			this.dontNeedRemote = true;
			return;
		}
		var allhideColumn = ["COLUMN_FONTCOLOR", "COLUMN_ALIGN", "COLUMN_SHOWRULE_UPCONF", "COLUMN_ISCOUNT", "COLUMN_TABLEHEADSORT"];
		var mobilehide = ["COLUMN_BEHAVIOR", "COLUMN_EXPORT", "COLUMN_BEHAVIORTARGET"];
		var option = grid.awsGrid("option");
		var hideshowColumn = function (columns, show, name) {
			var CM = option.colModel;
			for (var i = 0, size_i = CM.length; i < size_i; i++) {
				var o = CM[i];
				for (var j = 0, size_j = columns.length; j < size_j; j++) {
					var column = columns[j];
					if (o.dataIndx == "COLUMN_FIELD") {
						o.title = name;
					}
					if (o.dataIndx == column) {
						o.hidden = !show;
					}
				}
			}
		}
		var hideshowBtn = function (show) {
			setTimeout(function () {
				if (show) {
					var data = grid.awsGrid("option").dataModel.data;
					if (data.length > 1) {
						$("#batchSetting").show();
					} else {
						$("#batchSetting").hide();
					}
					$("#multiHeaderSet").show();
					$("#colomnOrder").show();
					$("#dynamicRule").show();
				} else {
					$("#batchSetting").hide();
					$("#multiHeaderSet").hide();
					//$("#colomnOrder").hide();//移动端排序方案不隐藏
					$("#dynamicRule").hide();
				}
			}, 1)
		}
		if (platform == "pc") {
			hideshowColumn(mobilehide, true);
			$("#behavior").parent().show();
			$("#behaviorMobile").parent().hide();
			$("#behavior").show();
			$("#behaviorMobile").hide();
			$("#behaviortargetTr").show();
		} else {
			hideshowColumn(mobilehide, false);
			$("#behavior").parent().hide();
			$("#behaviorMobile").parent().show();
			$("#behavior").hide();
			$("#behaviorMobile").show();
			$("#behaviortargetTr").hide();
		}
		if (platform == "pc" && (type == "table" || type == "card")) {
			$("#selectTbodyTrs").show();
		} else {
			$("#selectTbodyTrs").hide();
		}
		var btnShow = false;
		if (type == "table") {
			hideshowColumn(allhideColumn, true, 列名);
			btnShow = true;
			$("#dynamicRule").show();
			$("#lineParams").text(行属性);
			$("#colParams").text(列属性);
		} else {
			hideshowColumn(allhideColumn, false, 字段名);
			$("#batchSetting").hide();
			$("#dynamicRule").hide();
			$("#multiHeaderSet").hide();
			if (type == "card") {
				$("#lineParams").text(卡片属性);
			} else if (type == "list") {
				$("#lineParams").text(列表属性);
			} else if (type == "timer") {
				$("#lineParams").text(时间轴属性);
			}
			$("#colParams").text(字段属性);
		}
		if (this.dontNeedRemote) {
			option.dataModel.dontRemote = true;
		}
		var baseWidth = grid.width();
		grid.awsGrid("option", option);
		this.dontNeedRemote = true;
		grid.width(baseWidth);
		grid.awsGrid("refresh");
		hideshowBtn(btnShow);
	},
	tool: {
		changeTab: function (obj) {
			if (obj.hasClass("st")) {
				return;
			} else {
				$("#pcmtab .tabv").removeClass("st");
				obj.addClass("st");
				this.tabHideShow(obj);
			}
			if (isReadOnlyAppAuth) {
				setTimeout(function () {
					//dw日历
					if ($("#mobile_timer_field").length > 0) {
						var vv = $("#mobile_timer_field option:selected").html();
						$("#mobile_timer_field").prev().html(vv);
					}
					if ($("#pc_timer_field").length > 0) {
						var pv = $("#pc_timer_field option:selected").html();
						$("#pc_timer_field").prev().html(pv);
					}
					if ($("#mobile_calendar_field").length > 0) {
						var cc = $("#mobile_calendar_field option:selected").html();
						$("#mobile_calendar_field").prev().html(cc);
					}
				}, 100);
			}
		},
		tabHideShow: function (obj) {
			$("[tabv=true]").hide();
			var type = obj.attr("value");
			$("#tab_" + type).show();
			this.modeHideShow(type, $("div[name=" + obj.attr("value") + "].modeselect.select").attr("value"));
			$("div[name=" + type + "].modeselectmult.select").each(function () {
				var divM = $("div[name=" + type + "][value=" + $(this).attr("value") + "].modeselectmult");
				var selMode = $("[platform=" + type + "][type=" + $(this).attr("value") + "]");
				divM.addClass("select")
				selMode.show();
			});
			templateSetting.closeParamShow();
		},
		changeMode: function (obj) {
			var p = obj.attr("name");
			$("div[name=" + p + "].modeselect").removeClass("select");
			obj.addClass("select");
			this.modeHideShow(p, obj.attr("value"));
			templateSetting.closeParamShow();
		},
		changeMultMode: function (obj) {
			var p = obj.attr("name");
			var divM = $("div[name=" + p + "][value=" + obj.attr("value") + "].modeselectmult");
			var selMode = $("[platform=" + p + "][type=" + obj.attr("value") + "]");
			if (divM.hasClass("select")) {
				divM.removeClass("select")
				selMode.hide();
			} else {
				divM.addClass("select")
				selMode.show();
			}
			templateSetting.closeParamShow();
		},
		findPrevDataIndx: function (field, line, view, curMap, curIndx) {
			for (var i = curIndx != null ? curIndx : (curMap.length - 1); i > 0; i--) {
				var m = curMap[i];
				if (typeof m == "object" && m.nodeValue.toLowerCase() == "dataindx") { //如果是dataIndx的Object
					var curMapTo6 = curMap[i + 6];
					if (curMapTo6 != null && typeof curMapTo6 == "object" && curMapTo6.nodeValue.replace(/"|'/g, "") == field) { //第六个索引就是字段
						return {
							line: line,
							beginIndx: curMap[i + 4],
							endIndx: curMap[i + 5]
						}
					}
				}
			}
			if (line == 0) {
				return;
			}
			return this.findPrevDataIndx(field, line - 1, view, view[line - 1].measure.map);//去上一层
		},
		modeHideShow: function (p, type) {
			$("[platform][mult!=true]").hide(); //隐藏非多选
			$("[platform!=" + p + "][mult=true]").hide(); //隐藏非本终端的多选
			var pt = $("[platform=" + p + "][type=" + type + "]");
			pt.show();
			var tempDom = datagridNewConfig.tempDoms[p + "_" + type];
			if (tempDom != null && !tempDom.editor) {
				var that = this;
				var editor = CodeMirror.fromTextArea(tempDom.dom, {
					lineNumbers: true,
					styleActiveLine: true,
					matchBrackets: true,
					theme: "3024-night",
					mode: {name: "text/dwcolumn", option: {}},
					extraKeys: {
						"F11": function (cm) {
							cm.setOption("fullScreen", !cm.getOption("fullScreen"));
						},
						"Esc": function (cm) {
							if (cm.getOption("fullScreen")) cm.setOption("fullScreen", false);
						},
						"Ctrl-S": function (cm) {
							saveHandel();
						},
						"Cmd-S": function (cm) {
							saveHandel();
						}
						//"Ctrl-Space": "autocomplete"
					}
				});
				editor.setSize($("#pcmtab").width() - datagridNewConfig.printOutIframeWidth + 48 + "px", $(".printOutDiv iframe").height() - 40 + 'px');
				tempDom.editor = editor;
				if (isReadOnlyAppAuth) {
					editor.setOption("readOnly", true);
				} else {
					editor.on("change", function (e) {
						var iframe = pt.find("iframe").get(0);
						iframe.contentWindow.template.refreshTemplate(editor.getValue(), p, type);
					});
					editor.on("cursorActivity", function (a) {
						if ($("#dw_template_select li").length == 0) {
							return true;
						}
						var pos = a.getCursor();
						if (pos.ch == 0 && pos.line == 0) {
							return;
						}
						if (a.display.view[pos.line].measure == null) {
							return;
						}
						var map = a.display.view[pos.line].measure.map;
						//console.log(map)
						//console.log(a.display.view[pos.line].line.text.length)
						var textobj = null, beginIndx = -1, endIndx = -1, mapIndx = -1;
						//先找到text
						for (var i = map.length - 1; i > 0; i--) {
							var m = map[i];
							if (typeof m != "object") {
								if (m < pos.ch) { //如果找到比选中的pos小的
									beginIndx = m;
									mapIndx = i;
									endIndx = map[i + 1];
									textobj = map[i + 2];
									break;
								}
							}
						}
						if (textobj == null) {
							return;
						}
						var text = textobj.data;
						//如果是#开头
						if (/^\[#.*\]$/.test(text)) {
							var field = text.replace("[#", "").replace("]", "");
							var p = $(textobj).parent();
							var offset = p.offset();
							var height = p.height();
							$("#dw_template_select").css({
								"display": "block",
								"top": offset.top + height,
								"left": offset.left
							})
							$("#dw_template_select li").removeClass("select");
							$("#dw_template_select li[value=" + field + "]").addClass("select");
							$("#dw_template_select li").off("click").on("click", function (evt) {
								var column = $(this).attr("value");
								//替换
								editor.replaceRange("[#" + column + "]", {line: pos.line, ch: beginIndx}, {line: pos.line, ch: endIndx});
								//找到最接近的dataIndx
								var dataIndxPos = that.findPrevDataIndx(field, pos.line, a.display.view, map, mapIndx);
								if (dataIndxPos) {
									editor.replaceRange("\"" + column + "\"", {line: dataIndxPos.line, ch: dataIndxPos.beginIndx}, {line: dataIndxPos.line, ch: dataIndxPos.endIndx});
								}
								$("#dw_template_select").hide();
								evt.stopPropagation();
								return false;
							})
						} else {
							$("#dw_template_select").hide();
						}
					});
				}
				/*
				  doc.replaceSelection("","") 	替换选中的文字，可以根据光标位置插入
				 */
			}
			datagridNewConfig.tableParamSH(p, type);
		},
		openRule: function (platform) {
			var dataIndx = $("#" + platform + "_timer_field").val();
			var datas = grid.awsGrid("option").dataModel.data;
			var rowIndx = 0;
			for (var i = 0, size_i = datas.length; i < size_i; i++) {
				var datum = datas[i];
				if (datum.COLUMN_FIELD == dataIndx) {
					rowIndx = i;
					break;
				}
			}
			openConfiguration(rowIndx, 'COLUMN_SHOWRULE_CONF', false)
		}
	}
}
var templateSetting = {
	winParams: {},
	style: {pc: {}, mobile: {}},
	clsPrefix: "DW-CU-",
	openSetting: function (obj) {
		var win = obj.win, type = obj.type, dataIndx = obj.dataIndx, styleName = obj.styleName, styleAllName = obj.styleAllName, style = obj.style;
		this.winParams[type] = obj;
		var styleParams = this.tool.parseStyle(style);
		if (styleName != null) {
			//回填
			var key = this.tool.findStyleKey(styleParams, styleName); //key 不是最终样式key ，以styleAllName 为主，避免样式代码更改造成不同步
			if (key != styleAllName) { //如果样式不同，则替换样式
				styleParams[styleAllName] = styleParams[key];
				delete styleParams[key];
				key = styleAllName;
			}
		}
		obj.styleParams = obj.initialStyleParams = styleParams;
		this.initParamShow(type);
	},
	changeEditor: function () {
		var type = this.curType;
		var obj = this.winParams[type];
		this.getParams();
		var value = this.codeEditor.getValue();
		if (obj.styleAllName == null || obj.styleAllName == "" || obj.styleAllName.indexOf(this.clsPrefix) == -1) {
			obj.styleAllName = obj.styleAllName == null ? (this.clsPrefix + this.tool.generatingUniqueKey()) : (obj.styleAllName + this.clsPrefix + this.tool.generatingUniqueKey());
		}
		obj.styleParams[obj.styleAllName] = this.tool.parseCssBlockStyle(value);
		this.refreshStyle();
		this.setParamValue();
	},
	clearDomParam: function () {
		$("#style_font_weight").check("option", "checked", false)
		$("#style_font_size").val("");
		$("#style_font_color").val("");
		colorSelect.changeColor("#fff", $("#style_font_color"));
		$("#style_background").val("");
		colorSelect.changeColor("#fff", $("#style_background"));
		$("#style_column_width").val("");
	},
	setParamValue: function () {
		var type = this.curType;
		if (this.stopSet) {
			return;
		}
		this.clearDomParam();
		var obj = this.winParams[type];
		var cssStyle = obj.styleParams[obj.styleAllName];
		//初始化
		if (cssStyle == null) {
			return;
		}
		if (cssStyle["font-weight"] == "bold") {
			$("#style_font_weight").check("option", "checked", true)
		}
		if (cssStyle["font-size"]) {
			$("#style_font_size").val(cssStyle["font-size"].replace(/px$/, ""));
		}
		if (cssStyle["color"]) {
			$("#style_font_color").val(cssStyle["color"]);
			colorSelect.changeColor(cssStyle["color"], $("#style_font_color"));
			$("#style_background").val(cssStyle["background-color"]);
			colorSelect.changeColor(cssStyle["background-color"], $("#style_background"));
		}
		if (cssStyle["width"]) {
			$("#style_column_width").val(cssStyle["width"].replace(/px$/, ""));
		}
	},
	initParamShow: function (type) {
		var that = this;
		this.curType = type;
		var obj = this.winParams[type];
		$("#template_style_ctitletext").html(this.tool.findDataIndxLabel(obj.dataIndx) + "(" + obj.dataIndx + ")");
		this.setParamValue();
		var td = $("#" + type + "td"), offset = td.offset();
		$("#dw_template_stylesetting").css({
			height: td.height() - 1,
			width: td.width() - 3,
			top: offset.top - 1,
			left: offset.left
		});
		$("#dw_template_stylesetting").show();
		var eh = $(".template_style_editor_td").height() - 4;
		var ew = $(".template_style_editor_td").width() - 4;
		if (this.codeEditor == null) {
			//颜色
			colorSelect.init({
				target: $("#style_font_color"),
				setValue: function (val) {
					that.changeState();
				}
			});
			colorSelect.init({
				target: $("#style_background"),
				setValue: function (val) {
					that.changeState();
				}
			});
			// 按钮
			$("#template_style_reset").click(function () {
				that.clearDomParam();
				$("#style_column_select").customSelect("AWS_DW_UNSET");
				that.refreshStyle(true);
				that.codeEditor.setValue("");
				that.changeColumn($("#style_column_select"));
			});
			$("#template_style_close").click(function () {
				that.closeParamShow();
			});
			// 初始化字段
			this.tool.rebuildTempColumn();
			//所有联动元素
			$("#style_column_select").on("change", function () {
				that.changeColumn($(this));
			});
			$("#dw_template_stylesetting [name=change_style_input]").on("input", function () {
				that.changeState();
			});
			$("#dw_template_stylesetting [name=change_style_checkbox]").on("ifClicked", function () {
				that.changeState(true);
			});
			//title事件
			$("#template_style_ctitleDiv").mouseover(function () {
				that.titleHover("over");
			}).mouseout(function () {
				that.titleHover("out");
			});
			//codemirror
			this.codeEditor = CodeMirror.fromTextArea($("#template_style_editor").get(0), {
				lineNumbers: true,
				placeholder: 样式列表,
				theme: "3024-night",
				mode: "text/css",
				extraKeys: {
					"F11": function (cm) {
						cm.setOption("fullScreen", !cm.getOption("fullScreen"));
					},
					"Esc": function (cm) {
						if (cm.getOption("fullScreen")) cm.setOption("fullScreen", false);
					}
				}
			});
			if (isReadOnlyAppAuth) {
				this.codeEditor.setOption("readOnly", true);
			}
			this.codeEditor.on("change", function (e) {
				that.changeEditor();
			});
		}
		this.codeEditor.setSize(ew + 'px', eh + 'px');
		fixedSelect($("#style_column_select"), $(".style_content_table").width() - ew - 199);
		this.codeEditor.setValue(this.tool.generatingCssByStyle(obj.styleParams[obj.styleAllName], ""));
		$("#style_column_select").customSelect(obj.dataIndx);
		if ($("#pc_timer_field").length > 0 && isReadOnlyAppAuth) {
			var vv = $("#style_column_select option[value=" + obj.dataIndx + "]").html();
			$("#style_column_select").prev().html(vv);
		}
	},
	closeParamShow: function () {
		$("#dw_template_stylesetting").hide();
	},
	changeState: function (clickCheckBox) {
		var type = this.curType;
		var obj = this.winParams[type];
		this.getParams(clickCheckBox);
		this.refreshStyle();
		//codemirror - style
		this.stopSet = true;
		this.codeEditor.setValue(this.tool.generatingCssByStyle(obj.styleParams[obj.styleAllName], ""));
		this.stopSet = false;
	},
	getParams: function (clickCheckBox) {
		var type = this.curType;
		var params = {}, obj = this.winParams[type];
		var willDelAttr = [];
		if ($("#style_column_width").val() != "") {
			params.width = this.tool.defaultPX($("#style_column_width").val());
		} else {
			willDelAttr.push("width");
		}
		if ($("#style_font_size").val() != "") {
			params["font-size"] = this.tool.defaultPX($("#style_font_size").val());
		} else {
			willDelAttr.push("font-size");
		}
		if ($("#style_font_color").val() != "") {
			params["color"] = $("#style_font_color").val();
		} else {
			willDelAttr.push("color");
		}
		if ($("#style_background").val() != "") {
			params["background-color"] = $("#style_background").val();
		} else {
			willDelAttr.push("background-color");
		}
		//clickCheckBox 防止checkbox得change事件强行触发
		if (clickCheckBox && !$("#style_font_weight").prop("checked") || !clickCheckBox && $("#style_font_weight").prop("checked")) {
			params["font-weight"] = "bold";
		} else {
			params["font-weight"] = "normal";
		}
		if (obj.styleName == null) {
			obj.styleName = this.clsPrefix + this.tool.generatingUniqueKey();
			obj.styleAllName += "." + obj.styleName;
		}
		if (!obj.styleParams[obj.styleAllName]) {
			obj.styleParams[obj.styleAllName] = {};
		}
		$.extend(obj.styleParams[obj.styleAllName], params);
		for (var i = 0, size_i = willDelAttr.length; i < size_i; i++) {
			var x = willDelAttr[i];
			this.tool.deleteAttr(obj.styleParams[obj.styleAllName], x);
		}
	},
	refreshStyle: function (del) {
		var type = this.curType;
		var obj = this.winParams[type];
		if (del) {
			this.tool.deleteAttr(obj.styleParams, obj.styleAllName);
		}
		var typearry = type.split("_");
		var styleHtml = this.style[typearry[0]][typearry[1]] = this.tool.generatingHtmlByStyle(obj.styleParams);
		//模板更新
		var pt = $("[platform=" + typearry[0] + "][type=" + typearry[1] + "]");
		var value = obj.win.template.refreshCustomStyle(styleHtml, obj.styleName, obj.dom, del);
		//codemirror
		if (value != null) {
			datagridNewConfig.tempDoms[type].editor.setValue(value);
		}
	},
	titleHover: function (state) {
		var type = this.curType;
		var obj = this.winParams[type];
		obj.win.template.focusHover(type, obj.dom, state);
	},
	changeColumn: function (fieldO) {
		var type = this.curType;
		var obj = this.winParams[type];
		obj.dataIndx = fieldO.val();
		obj.dom = obj.win.template.changeColumn(type, obj.dom, obj.dataIndx);
		$("#template_style_ctitletext").html(this.tool.findDataIndxLabel(obj.dataIndx) + "(" + obj.dataIndx + ")");
		//title事件
		// var that = this;
		// $("#template_style_ctitleDiv").off("mouseover").off("mouseout");
		// $("#template_style_ctitleDiv").mouseover(function () {
		// 	that.titleHover(type, "over");
		// }).mouseout(function () {
		// 	that.titleHover(type, "out");
		//});
	},
	tool: {
		deleteAttr: function (param, attr) {
			if (param[attr]) {
				delete param[attr];
			}
		},
		rebuildTempColumn: function () {
			var options = ["<option value=AWS_DW_UNSET>" + 隐藏字段 + "</option>"];
			var datas = grid.awsGrid("option").dataModel.data;
			for (var i = 0, size_i = datas.length; i < size_i; i++) {
				var datum = datas[i];
				if (datum.COLUMN_FIELD == "_ID" || datum.COLUMN_FIELD == "_BINDID") {
					continue;
				}
				if (datum.COLUMN_ISHIDDEN == "true" && datum.COLUMN_ISUSEDVALUE == "false") {
					continue;
				}
				options.push("<option ");
				options.push(" value=\"");
				options.push(datum.COLUMN_FIELD);
				options.push("\">");
				options.push(datum.COLUMN_LABEL);
				options.push("</option>");
			}
			$("#style_column_select").html(options.join(""));
		},
		findDataIndxLabel: function (dataIndx) {
			var datas = grid.awsGrid("option").dataModel.data;
			if (datas != null) {
				for (var i = 0, size_i = datas.length; i < size_i; i++) {
					var datum = datas[i];
					if (datum.COLUMN_FIELD == dataIndx) {
						return datum.COLUMN_LABEL;
					}
				}
			}
			return "<span style=color:red></span>";
		},
		defaultPX: function (val) {
			if (/^[\d\.]+$/g.test(val)) {
				return val + "px";
			}
		},
		parseStyle: function (styleHtml) {
			var styleParams = {};
			//解析style
			var mode = styleHtml.split("}");
			for (var i = 0, size_i = mode.length; i < size_i; i++) {
				var x = mode[i];
				var xs = x.split("{");
				if (xs.length == 2) {
					styleParams[$.trim(xs[0])] = this.parseCssBlockStyle(xs[1]);
				}
			}
			return styleParams;
		},
		parseCssBlockStyle: function (cssBlock) {
			var styleObj = {};
			var styleArr = cssBlock.split(";");
			for (var j = 0, size_j = styleArr.length; j < size_j; j++) {
				var s = styleArr[j].split(":");
				if (s.length == 2) {
					styleObj[$.trim(s[0])] = $.trim(s[1]);
				}
			}
			return styleObj;
		},
		findStyleKey: function (styleParams, style) {
			for (var k in styleParams) {
				if (k.indexOf(style) > -1) {
					return k;
				}
			}
		},
		generatingCssByStyle: function (cssParams, placeholder) {
			var html = [];
			for (var i in cssParams) {
				html.push(placeholder + i + " : " + cssParams[i] + ";\n");
			}
			return html.join("");
		},
		generatingHtmlByStyle: function (styleParams) {
			var html = [];
			for (var k in styleParams) {
				html.push(k + "{\n");
				html.push(this.generatingCssByStyle(styleParams[k], "\t"));
				html.push("}\n");
			}
			return html.join("");
		},
		generatingUniqueKey: function () {
			return (new Date()).getTime();
		}
	}
}
function sqlfullEvent(sqlObj) {
	sqlObj.on("blur",function () {
		alert("dd");
		compareSQL();
	});
}
function test2() {
	var arrg = ffff.split("#");
	var jsonarr = []
	for (var i = 0, size_i = arrg.length; i < size_i; i++) {
		var arrgElement = $.trim(arrg[i]);
		var jsono = {};
		if (arrgElement == "") {
			continue;
		}
		var block = arrgElement.split("\n\n");
		jsono.title = block[0];
		var members = block[1].split("\n");
		var ms = [];
		for (var j = 0, size_j = members.length; j < size_j; j++) {
			var member = $.trim(members[j]);
			if (member == "") {
				continue;
			}
			ms.push(member);
		}
		jsono.member = ms;
		jsonarr.push(jsono);
	}
	console.log(JSON.stringify(jsonarr));
}

var colorSelect = {
	colorDatas:
		[{"title": "f44336", "member": ["ffebee", "ffcdd2", "ef9a9a", "e57373", "ef5350", "f44336", "e53935", "d32f2f", "c62828", "b71c1c"]}, {"title": "e91e63", "member": ["fce4ec", "f8bbd0", "f48fb1", "f06292", "ec407a", "e91e63", "d81b60", "c2185b", "ad1457", "880e4f"]}, {"title": "9c27b0", "member": ["f3e5f5", "e1bee7", "ce93d8", "ba68c8", "ab47bc", "9c27b0", "8e24aa", "7b1fa2", "6a1b9a", "4a148c"]},
			{"title": "673ab7", "member": ["ede7f6", "d1c4e9", "b39ddb", "9575cd", "7e57c2", "673ab7", "5e35b1", "512da8", "4527a0", "311b92"]}, {"title": "3f51b5", "member": ["e8eaf6", "c5cae9", "9fa8da", "7986cb", "5c6bc0", "3f51b5", "3949ab", "303f9f", "283593", "1a237e"]}, {"title": "2196f3", "member": ["e3f2fd", "bbdefb", "90caf9", "64b5f6", "42a5f5", "2196f3", "1e88e5", "1976d2", "1565c0", "0d47a1"]},
			{"title": "03a9f4", "member": ["e1f5fe", "b3e5fc", "81d4fa", "4fc3f7", "29b6f6", "03a9f4", "039be5", "0288d1", "0277bd", "01579b"]}, {"title": "00bcd4", "member": ["e0f7fa", "b2ebf2", "80deea", "4dd0e1", "26c6da", "00bcd4", "00acc1", "0097a7", "00838f", "006064"]}, {"title": "009688", "member": ["e0f2f1", "b2dfdb", "80cbc4", "4db6ac", "26a69a", "009688", "00897b", "00796b", "00695c", "004d40"]},
			{"title": "4caf50", "member": ["e8f5e9", "c8e6c9", "a5d6a7", "81c784", "66bb6a", "4caf50", "43a047", "388e3c", "2e7d32", "1b5e20"]}, {"title": "8bc34a", "member": ["f1f8e9", "dcedc8", "c5e1a5", "aed581", "9ccc65", "8bc34a", "7cb342", "689f38", "558b2f", "33691e"]}, {"title": "cddc39", "member": ["f9fbe7", "f0f4c3", "e6ee9c", "dce775", "d4e157", "cddc39", "c0ca33", "fbc02d", "f9a825", "f57f17"]},
			{"title": "ffeb3b", "member": ["fffde7", "fff9c4", "fff59d", "fff176", "ffee58", "ffeb3b", "fdd835", "fbc02d", "f9a825", "f57f17"]}, {"title": "ff9800", "member": ["fff3e0", "ffe0b2", "ffcc80", "ffb74d", "ffa726", "ff9800", "fb8c00", "f57c00", "ef6c00", "e65100"]}, {"title": "ff5722", "member": ["fbe9e7", "ffccbc", "ffab91", "ff8a65", "ff7043", "ff5722", "f4511e", "e64a19", "d84315", "bf360c"]},
			{"title": "795548", "member": ["efebe9", "d7ccc8", "bcaaa4", "a1887f", "8d6e63", "795548", "6d4c41", "5d4037", "4e342e", "3e2723"]}, {"title": "9e9e9e", "member": ["fafafa", "f5f5f5", "eeeeee", "e0e0e0", "bdbdbd", "9e9e9e", "757575", "616161", "424242", "212121"]}, {"title": "607d8b", "member": ["eceff1", "cfd8dc", "b0bec5", "90a4ae", "78909c", "607d8b", "546e7a", "455a64", "37474f", "263238"]}],
	option: {},
	init: function (opt) {
		$.extend(this.option, opt);
		$(opt.target).data("colorConfig", opt);
		this.changeColor(this.option.target.val());
		if ($("#colorSelect .colorBlock").length == 0) {
			var html = [];
			for (var i = 0, size_i = this.colorDatas.length; i < size_i; i++) {
				var colorDatum = this.colorDatas[i];
				html.push("<div name=\"colors\" class=\"colorBlock\" style=\"background-color: #" + colorDatum.title + "\">");
				html.push("<div class=\"mbar\">");
				html.push("<div class=\"mbarc\">");
				for (var j = colorDatum.member.length - 1; j > -1; j--) {
					var memberElement = colorDatum.member[j];
					html.push("<div class=\"members\" value=\"#" + memberElement + "\" style=\"background-color: #" + memberElement + "\"/>");
				}
				html.push("<div class=\"members\" value=\"#" + colorDatum.title + "\" style=\"background-color: #" + colorDatum.title + "\"/>");
				html.push("</div>");
				html.push("</div>");
				html.push("</div>");
			}
			$("<div id='color-mask'/>").insertAfter($("#colorSelect "));
			$("#colorSelect ").html(html.join(""));
			this.initBindEvent();
		}
		this.bindEvent();
	},
	initBindEvent: function () {
		var that = this;
		$("#colorSelect  .colorBlock").on("mouseover", function () {
			var mbar = $(this).find(".mbar");
			//var mbarc = $(this).find(".mbarc");
			mbar.show();
			var delay = 1000;
			// mbar.css("animation", "colorHeight  " + (delay / 1000) + "s ease-out 1");
			// mbarc.css("animation", "colorHeight2  " + (delay / 1000) + "s ease-out 1");
			// setTimeout(function () {
			// 	mbar.css("height", "244px");
			// 	mbarc.css("top", "1px");
			// }, delay);
		}).on("mouseout", function () {
			var mbar = $(this).find(".mbar");
			mbar.hide();
			// mbar.css({
			// 	"animation": "none",
			// 	"height": 24
			// });
			// mbarc.css("top", "-218px");
			//$(this).find(".mbar").hide();
			// $(this).find(".mbar").css({
			// 	"animation": "none",
			// 	"height": 20
			// });
		});
		$("#colorSelect  .members").on("click", function () {
			that.setValue($(this));
		});
		$("#color-mask").on("click", function () {
			that.closeColor();
			return true;
		});
	},
	closeColor: function () {
		$("#colorSelect ").hide();
		$("#color-mask").hide();
	},
	bindEvent: function () {
		var that = this, target = this.option.target;
		$(target).off("input").on("input", function () {
			that.changeColor($(this).val(), target);
		});
		$(target).off("click").on("click", function () {
			that.openColor($(this));
		});
	},
	openColor: function (obj) {
		var opt = obj.data("colorConfig"), target = $(opt.target), offset = target.offset();
		this.option = opt;//open时仍然配置重新赋值，初始化的步骤已执行完毕
		$("#colorSelect").css({
			top: offset.top + target.outerHeight(),
			left: offset.left
		});
		$("#colorSelect").show();
		$("#color-mask").show();
	},
	setValue: function (obj) {
		var colorval = obj.attr("value");
		//open时仍然保存当前对象
		this.option.target.val(colorval);
		this.changeColor(colorval);
		if (this.option.setValue) {
			this.option.setValue(colorval);
		}
	},
	changeColor: function (val, target) {
		target = target ? target : this.option.target;
		$(target).css("background-color", "#fff");
		$(target).css("color", "#444");
		$(target).css("background-color", val);
		if ($(target).css("backgroundColor") != null) {
			$(target).css("color", this.tool.reverseColorRgb($(target).css("backgroundColor").toUpperCase()));
		}
	},
	tool: {
		reverseColorHex: function (text) {
			return this.colorHex(this.reverseColorRgb(this.colorRgb(text)));
		},
		reverseColorRgb: function (text) {
			text = text.replace("RGB(", "").replace(")", "");
			var rgbarr = text.split(",");
			var min = 255 - rgbarr[0];
			//需求只是文字能看清
			min = min < 164 && min > 90 ? 14 : min;
			rgbarr[0] = min
			rgbarr[1] = min
			rgbarr[2] = min
			// for (var i = 0, size_i = rgbarr.length; i < size_i; i++) {
			// 	var numbers = rgbarr[i];
			// 	if (i == 3 || i == 2) {
			// 		break;
			// 	}
			// 	rgbarr[i] = 255 - parseInt(numbers, 10);
			// }
			return "RGB(" + rgbarr.join(",") + ")";
		},
		reg: /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/,//十六进制颜色值的正则表达式
		/*RGB颜色转换为16进制*/
		colorHex: function (text) {
			var that = text;
			if (/^(rgb|RGB)/.test(that)) {
				var aColor = that.replace(/(?:\(|\)|rgb|RGB)*/g, "").split(",");
				var strHex = "#";
				for (var i = 0; i < aColor.length; i++) {
					var hex = Number(aColor[i]).toString(16);
					if (hex === "0") {
						hex += hex;
					}
					strHex += hex;
				}
				if (strHex.length !== 7) {
					strHex = that;
				}
				return strHex;
			} else if (this.reg.test(that)) {
				var aNum = that.replace(/#/, "").split("");
				if (aNum.length === 6) {
					return that;
				} else if (aNum.length === 3) {
					var numHex = "#";
					for (var i = 0; i < aNum.length; i += 1) {
						numHex += (aNum[i] + aNum[i]);
					}
					return numHex;
				}
			} else {
				return that;
			}
		},
		/*16进制颜色转为RGB格式*/
		colorRgb: function (text) {
			var sColor = text.toLowerCase();
			if (sColor && this.reg.test(sColor)) {
				if (sColor.length === 4) {
					var sColorNew = "#";
					for (var i = 1; i < 4; i += 1) {
						sColorNew += sColor.slice(i, i + 1).concat(sColor.slice(i, i + 1));
					}
					sColor = sColorNew;
				}
				//处理六位的颜色值
				var sColorChange = [];
				for (var i = 1; i < 7; i += 2) {
					sColorChange.push(parseInt("0x" + sColor.slice(i, i + 2)));
				}
				return "RGB(" + sColorChange.join(",") + ")";
			} else {
				return sColor;
			}
		}
	}
}
