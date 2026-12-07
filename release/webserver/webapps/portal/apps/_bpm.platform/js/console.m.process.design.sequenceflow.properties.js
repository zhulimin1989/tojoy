//hul表单字段UI统一select编辑回填数据
var opt = {
	templateResult: formatState,
	templateSelection: templateSelection
}
jQuery(function () {
	try {
		initShowSql();
		//页面高度
		var fullHeight = parent.jQuery("#properties_frame").height();
		var toolbarHeight = $("#item_tool").height();
		//ifram高度显示区域高度
		jQuery("#showPage").css('height', (fullHeight - toolbarHeight - 12));
		initCon(opt);
		try {
			if (parent.isReadOnlyAppAuth) {
				$(".delicon").remove();
			}
		} catch (e) {
		}
		if ($('#conditionList').children("tbody").children("tr").length == 0) {
			addConditionGroup();
		} else {
			$('#conditionList').find('input[type="checkbox"]').check('option', 'checked', false);//所有不选中
		}
		$('#conditionList').find('input[type="checkbox"][id="chkgroup1"]').check('option', 'checked', true);//选中第一个
		//isDisUpDownBtn();
		setTimeout(function () {
			$("select[name^='resourceSet']").each(function () {
				var titleText = $(this).next().find(".field-text").text();
				$(this).next().find(".select2-selection--single").attr("title", titleText);
			})
		}, 200);
	} catch (e) {
		$("#propertiesMaker").hide();
		throw e;
	}
	$("#propertiesMaker").hide();
});

//初始化条件 被选中
function initCon() {
	//首先初始化界面
	for (var i = 0; i < jaConditionItems.length; i++) {
		var item = jaConditionItems[i];
		var groupId = item.group;
		if (groupId == "") {
			groupId = "group1";
		}
		var index = item.index;
		var trId = "tr" + groupId;
		var chkId = "chk" + groupId;
		if ($("#" + trId).length == 0) {//如果组不存在，添加组
			addConditionGroup(parseInt(groupId.substr('group'.length)));
		}
		//在组里添加条件
		doAddConditionItem(parseInt(index) + 1, trId, groupId, item);
	}
	//然后初始化数据
	var formInputArray = jQuery("#frmMain select[name^=resourceSet]");
	var compar = jQuery("#frmMain select[name^=compareType]");
	for (var i = 0; i < formInputArray.length; i++) {
		var scopeVal = jQuery("#_contextScope" + i).val();
		var itemTitleVal = jQuery("#_itemTitle" + i).val();
		var itemNameVal = jQuery("#_itemName" + i).val();
		var compareValue = jQuery("#_compareValue" + i).val();
		var resourceSet = jQuery("#_resourceSet" + i).val();
		//console.log("scopeVal",scopeVal,"--","itemTitleVal",itemTitleVal,"--","itemNameVal",itemNameVal,"--","compareValue",compareValue,"--","resourceSet",resourceSet);
		var val = resourceSet + "|" + itemNameVal + "|" + scopeVal + "|" + itemTitleVal;
		if (scopeVal == "AT_SCRIPT") {//@公式
			//console.log("//@公式");
			jQuery("#resourceSet" + i).val(-999);
			//下拉列表选中
			var input = $("<span class='required' style='margin-left: 20px;'><span class='at_panel'><input  id='at_" + i + "' style='width: 406px;' name='at_" + i + "' class='awsui-input' placeholder='" + 请输入条件不能换行 + "'></span></span>");
			if (jQuery("#at_" + i).length == 0) {
				jQuery("#" + i + "_div").append(input);
				input.off("keydown").on("keydown", function (event) {
					if (event.keyCode == 13) {
						return false;
					} else {
						return true;
					}
				});
			}
			jQuery("#at_" + i).val(resourceSet);
			// jQuery("#at_" + i).next().show();
			hiddenCom(i);
		} else if (scopeVal.indexOf('USER_COMMENT') > -1) {
			if (compareValue == '' || compareValue == resourceSet) {
				compareValue = itemNameVal;
			}
			val = resourceSet + "|" + compareValue + "|" + scopeVal + "|" + itemTitleVal;
			hideC(i);
			setSelectVal("#resourceSet" + i, val);
		} else {
			setSelectVal("#resourceSet" + i, val);
			showC(i);
			$("#compareValue" + i).val(compareValue);
			initFormulaEditor(compareValue, window["compareValue" + i + "_Codemirror"])
		}
		var type = $("#resourceSet" + i).find("option:selected").attr("type");
		var grid = $("#resourceSet" + i).find("option:selected").attr("grid");
		$("#comdiv_" + i).html("");
		var compareTypeHtml = getSelectHtml(val, i, type, grid);
		$("#comdiv_" + i).html(compareTypeHtml);
	}
	$("select").select2(opt);
	for (var i = 0; i < compar.length; i++) {
		var scopeVal = jQuery("#_contextScope" + i).val();
		if (scopeVal != "AT_SCRIPT") {
			var v2 = jQuery("#_compareType" + i).val();
			jQuery("#compareType" + i).val(v2).trigger("change");
		}
	}
}

//将值赋给select，如果select中没有该值，拼一个option进去，显示已删除字样
function setSelectVal(selector, val) {
	var len = $(selector + " option").length;
	var isFind = false;
	$(selector + " option").each(function () {
		if ($(this).val() == val) {
			isFind = true;
			return;
		}
	});
	if (isFind) {
		jQuery(selector).val(val).trigger("change");
	} else {
		//console.log(val);
		var text = "";
		var condition = val.split("|");
		if (val.indexOf("USER_COMMENT") > -1) {
			text = 审核菜单 + "：" + val.split("|")[1];
		} else if (val.indexOf("PROCESS_VAR") > -1) {
			text = 流程变量 + "：" + val.split("|")[1];
		} else if (val.indexOf("BO_DATA") > -1) {
			text = 业务参数 + "：" + condition[0] + ":" + condition[1];
		}
		$("<option value=''>[" + 已删除 + "]" + text + "</option>").appendTo($(selector));
		$(selector + " option:last").attr("selected", true);
	}
}

function initEmptyTip(trId) {
	var tr = $('#conditionList').children("tbody").find("#" + trId);
	var empty_item_tip = tr.find('#item_body_' + trId).html();
	var itemlength = tr.find(".conditionItemTd").length;
	if ($.trim(empty_item_tip) == "" || itemlength == 0) {
		$("#condition_item_table" + trId).hide();
		$("#emptyTip" + trId).show();
		//tr.find("div[conditionItems='true']").html("<div id='emptyTip' style='width:100%;text-align:center;position: relative;top: 50%;'>" + 流程连线操作说明勾选左侧复选框 + "</div>");
	}
	isDisUpDownBtn();
}

//添加条件操作
function addConditionItem() {
	var trId = getTrGroupId();
	if (trId == "") {
		$.simpleAlert(请选择一个组, "info");
		return;
	}
	var groupId = $("#" + trId).find("input[type='checkbox']").val();
	var ciSize = jQuery('#ciSize').val();
	var addIndex = parseInt(ciSize) + 1;
	jQuery('#ciSize').val(addIndex);
	doAddConditionItem(addIndex, trId, groupId);
}

function doAddConditionItem(addIndex, trId, groupId, itemJson) {
	var sb = createCon(addIndex, groupId, itemJson);
	//$("#" + trId).find("#emptyTip").remove();
	$("#" + trId).find("#emptyTip" + trId).hide();
	$("#condition_item_table" + trId).show();
	jQuery("#" + trId).find('#item_body_' + trId).append(sb);
	//address_Init((addIndex - 1),itemJson);
	total++;
	var tmpCompareObj = $('#compareValue' + (addIndex - 1));
	var contextData = {};
	contextData.data = [];
	contextData.appId = parent.$("#appId").val();
	contextData.processDefId = parent.$("#processDefId").val();
	var options = {
		sid: $("#sid").val(),
		inDialog: true,
		defaultValue: tmpCompareObj.val(),
		contextData: contextData,
		targetWindow: parent,
		id: tmpCompareObj.attr("id")
	}
	tmpCompareObj.awsFormula(options);
	$("select").select2(opt);
	$("#itemTr" + addIndex).show();//#54129
}

//删除条件值
function deleteCon(index) {
	$.confirm({
		title: 提示,
		content: 确定要删除吗,
		onConfirm: function () {
			var trId = "tr" + jQuery("div[name='" + index + "_tr']").find("#group" + index).val();
			var divParent = jQuery("div[name='" + index + "_tr']").parent();
			jQuery("div[name='" + index + "_tr']").parent().parent().parent().remove();
			divParent.remove();
			initEmptyTip(trId);
		}
	});
}

//添加一组
function addConditionGroup(trCountTemp) {
	var trCount = 1;
	if (trCountTemp) {
		trCount = trCountTemp;
	} else {
		//取最大trCount
		var trArray = $('#conditionList').children("tbody").children('tr');
		for (var i = 0; i < trArray.length; i++) {
			var trId = $(trArray[i]).attr('id');
			trCount = parseInt(trId.substr('trgroup'.length)) + 1;
		}
	}
	var trId = 'trgroup' + trCount;
	var chkId = 'chkgroup' + trCount;
	var chkValue = 'group' + trCount;
	//空值提示
	var empty_item_tip = "<div id='emptyTip" + trId + "' name='emptyTip' style='width:100%;text-align:center;position: relative;top: 50%; display: none;color: #c6c6c6;font-size: 12px;'>" + 流程连线操作说明勾选左侧复选框 + "</div>";
	//表头
	var conditionItemTable = "<table name='condition_table' width='100%' border='0' cellpadding='0' cellspacing='0' id='condition_item_table" + trId + "' style='display: none'> " +
		"<thead>" +
		"        <tr>" +
		"<th class='item_title' style='padding-left:12px;width:220px;'>表达式</th>" +
		"<th class='item_title' style='width: 160px;padding-left: 10px;'></th>" +
		"<th class='item_title' style='width: 250px;    padding-left: 10px;' ></th>" +
		"<th class='item_title' style='width: 50px'></th>" +
		"</tr>" +
		"</thead>" +
		"    <tbody name='item_body' id='item_body_" + trId + "' > " +
		"    </tbody> " +
		"</table>";
	var groupTr = '';
	groupTr += '<tr id="' + trId + '" class="itemTr">';
	groupTr += '	<td height="260" width="100%" vertical-align="middle" colspan="2">';//valign="top"
	groupTr += '		<table width="100%" border="0" cellpadding="0" cellspacing="0">';
	groupTr += '			<tbody>';
	groupTr += '				<tr>';
	groupTr += '					<td colspan="2" style="font-weight:bold;font-size:16px:" align="center">';
	groupTr += '						<div class="orTextDiv" id="orTextDiv' + trId + '" name="orTextDiv"><div id="orTextDivFont"><span id="orText">' + 或者 + '</span></div>';
	groupTr += '							<div id="item_local_' + chkId + '"  class="item-local" name="item_local_move">';//<img src="../apps/_bpm.platform/img/model/navup.gif" title="' + 上移一个位置 + '" align="bottom" border="0">
	groupTr += '								<div id="upBtnDiv"><a id="upBtn" href="#" trId="' + trId + '" onclick="upGroup($(this).attr(\'trId\'));return false;"><i class="awsui-iconfont" style="color: #5FB878;" title="' + 上移一个位置 + '">&#xe70f;</i></a></div>';
	groupTr += '								<div id="downBtnDiv"><a id="downBtn" href="#" trId="' + trId + '" onclick="downGroup($(this).attr(\'trId\'));return false;"><i class="awsui-iconfont" style="color: #5FB878;" title="' + 下移一个位置 + '">&#xe707;</i></a></div>';
	groupTr += '							</div>';
	groupTr += '						</div>';
	groupTr += '					</td>';
	groupTr += '				</tr>';
	groupTr += '				<tr>';
	groupTr += '					<td style="width: 10%">';//<img src="../apps/_bpm.platform/img/model/wf_flex_design_step_rule.png" width="66" height="295" />
	groupTr += '						<div id="group_item_left"><div id="item_left_font"><div id="item_left_font_and">AND</div></div>';
	groupTr += '							<div id="item_left_check">';
	groupTr += '								<input type="checkbox" id="' + chkId + '" value="' + chkValue + '" trId="' + trId + '" class="awsui-checkbox"/>';
	groupTr += '							</div>';
	groupTr += '						</div>';
	groupTr += '					</td>';
	groupTr += '					<td valign="top" width="90%">';
	groupTr += '						<div  id="group_item_right" conditionItems="true">';
	groupTr += '' + conditionItemTable + '';
	groupTr += '' + empty_item_tip + '';
	groupTr += '						</div>';
	groupTr += '					</td>';
	groupTr += '				</tr>';
	groupTr += '			</tbody>';
	groupTr += '		</table>';
	groupTr += '	</td>';
	groupTr += '</tr>';
	$('#conditionList').children("tbody").append(groupTr);
	registEvent(chkId);
	initEmptyTip(trId);
	setUpDownBtn();
}

function isDisUpDownBtn() {
	//当只有一个的时候不展示上下移动的箭头
	var length = $('#conditionList').find('input[type="checkbox"][id^="chkgroup"]').length;
	if (length <= 1) {
		$("#downBtnDiv").hide();
	} else {
		$("#downBtnDiv").show();
	}
}

function registEvent(chkId) {
	$('#' + chkId).check();
	$('#conditionList').find('input[type="checkbox"][id!=' + chkId + ']').check('option', 'checked', false);
	$('#' + chkId).check("option", "checked", true);
	$('#' + chkId).off("ifChanged").on('ifChanged', function () {
		if ($('#' + chkId).prop('checked')) {
			$('#conditionList').find('input[type="checkbox"][id!=' + chkId + ']').check('option', 'checked', false);
			//$("#item_local_"+chkId).show();
			if ($('#' + chkId).val() != "group1") {
				$('#btnRemove').show();
			}
		} else {
			$('#btnRemove').hide();
			//$("#item_local_"+chkId).hide();
		}
	});
	$('#' + chkId).trigger("ifChanged");
}

function registEventAll() {
	$('#conditionList').children("tbody").find("input[type='checkbox']").each(function () {
		var chk = $(this);
		var chkId = chk.attr("id");
		registEvent(chkId);
	});
}

function setUpDownBtn() {
	var firstSelector = "tr:first-child";
	var lastSelector = "tr:last-child";
	var listTbody = $('#conditionList').children("tbody");
	listTbody.children(firstSelector).find("span[id='orText']").hide();
	//第一个隐藏上边框
	$(".orTextDiv").css('border-top', "1px solid #D8D8D8");
	$("#orTextDivtrgroup1").css('border-top', "none");
	if (listTbody.children("tr").length == 1) {
		listTbody.children(firstSelector).find("a[id='upBtn']").hide();
		listTbody.children(firstSelector).find("a[id='downBtn']").hide();
	} else {
		//先将所有的按钮显示
		listTbody.children("tr").find("span[id='orText']").show();
		listTbody.children("tr").find("a[id='upBtn']").show();
		listTbody.children("tr").find("a[id='downBtn']").show();
		listTbody.children("tr").find("a[id='upBtn']").parent().css("right", "30px");
		//“或者”的文字
		listTbody.children(firstSelector).find("span[id='orText']").hide();
		//然后处理第一个和最后一个
		listTbody.children(firstSelector).find("a[id='upBtn']").hide();
		listTbody.children(firstSelector).find("a[id='downBtn']").show();
		listTbody.children(lastSelector).find("a[id='upBtn']").show();
		listTbody.children(lastSelector).find("a[id='upBtn']").parent().css("right", "4px");
		listTbody.children(lastSelector).find("a[id='downBtn']").hide();
	}
	$('#btnRemove').hide();
	registEventAll();
}

// 扩展jQuery实例函数
jQuery.fn.extend({
	/**
	 * 交换任意两个jQuery对象的位置
	 * @param another
	 */
	swap: function (another, flag) {
		var me = this;
		var meTrId = me.attr("id");
		var meMoveId = me.find("div[name='item_local_move']").attr("id");
		var anotherTrId = another.attr("id");
		var anotherMoveId = another.find("div[name='item_local_move']").attr("id");
		//交换ID
		me.attr("id", anotherTrId);
		me.find("a[id$='Btn']").attr("trId", anotherTrId);
		me.find("table[name='condition_table']").attr("id", "condition_item_table" + anotherTrId + "");
		me.find("tbody[name='item_body']").attr("id", "item_body_" + anotherTrId + "");
		me.find("div[name='orTextDiv']").attr("id", "orTextDiv" + anotherTrId + "");
		me.find("div[name='emptyTip']").attr("id", "emptyTip" + anotherTrId + "");
		me.find("div[name='item_local_move']").attr("id", anotherMoveId);
		another.attr("id", meTrId);
		another.find("a[id$='Btn']").attr("trId", meTrId);
		another.find("table[name='condition_table']").attr("id", "condition_item_table" + meTrId + "");
		another.find("tbody[name='item_body']").attr("id", "item_body_" + meTrId + "");
		another.find("div[name='orTextDiv']").attr("id", "orTextDiv" + meTrId + "");
		another.find("div[name='emptyTip']").attr("id", "emptyTip" + meTrId + "");
		another.find("div[name='item_local_move']").attr("id", meMoveId);
		//交换分组排序
		var meGroupOrderIndex = me.find("input[name^='groupOrderIndex']").val();
		var anotherGroupOrderIndex = another.find("input[name^='groupOrderIndex']").val();
		me.find("input[name^='groupOrderIndex']").val(anotherGroupOrderIndex);
		another.find("input[name^='groupOrderIndex']").val(meGroupOrderIndex);
		//交换分组信息
		var meGroup = me.find("input[name^='group']").val();
		var anotherGroup = another.find("input[name^='group']").val();
		me.find("input[name^='group']").val(anotherGroup);
		another.find("input[name^='group']").val(meGroup);
		//交换checkbox信息
		var meChkVal = me.find("input[type='checkbox']").val();
		var anotherChkVal = another.find("input[type='checkbox']").val();
		var meChkId = me.find("input[type='checkbox']").attr("id");
		var anotherChkId = another.find("input[type='checkbox']").attr("id");
		me.find("input[type='checkbox']").val(anotherChkVal);
		me.find("input[type='checkbox']").attr("trid", anotherTrId);
		me.find("input[type='checkbox']").attr("id", anotherChkId);
		another.find("input[type='checkbox']").val(meChkVal);
		another.find("input[type='checkbox']").attr("trid", meTrId);
		another.find("input[type='checkbox']").attr("id", meChkId);
		//交换checkbox信息结束
		var cloneMe = me.clone();
		if (flag == "up") {
			another.before(me);
		} else {
			another.after(me);
		}
		return this;
	}
});

function upGroup(selector) {
	var tr = $('#conditionList').children("tbody").find("#" + selector);
	var prevTr = tr.prev();
	var listTbody = $('#conditionList').children("tbody");
	tr.swap(prevTr, "up");
	setUpDownBtn();
}

function downGroup(selector) {
	var tr = $('#conditionList').children("tbody").find("#" + selector);
	var nextTr = tr.next();
	tr.swap(nextTr, "down");
	setUpDownBtn();
}

function removeConditionGroup() {
	var groupId;
	$("#conditionList").find("input[type='checkbox'][id!='chkgroup1']").each(function () {
		if (this.checked) {
			groupId = $(this).attr("trId");
			return;
		}
	});
	if (groupId == "") {
		return;
	}
	$.confirm({
		title: 提示,
		content: 确定要删除吗,
		onConfirm: function () {
			jQuery("#" + groupId).remove();
			setUpDownBtn();
		}
	});
	return false;
}

function getTrGroupId() {
	var val = "";
	$("#conditionList").find("input[type='checkbox']").each(function () {
		if (this.checked) {
			val = $(this).attr("trId");
			return;
		}
	});
	return val;
}

/**
 * 地址簿初始化
 */
function address_Init(index,itemJson) {
	var stepTogetherUserData = null;
	try {
		stepTogetherUserData = {value: itemJson.compareValue}
	} catch (e) {
	}
	var options = {
		filter: {
			addressType: "user",
			isAdvMode: true,
			addressSetting: {
				range: "department|position|role|team",
				choiceType: "multiple",
				leafType: "user"
			},
			sourceField: "UID,UID",
			isLiveSearch: false, //现在必须是false
			allowAnyValue: true
		}
	};
	addressAtFx.init({
		addressSet: options,
		sid: $("#sid").val(),
		target: $("#item_compare_value" + index), //页面上的一个div的jquery对象
		inputId: "compareValue" + index,  //对应数据框的id
		data: stepTogetherUserData //初始数据，默认是空 格式 {value:JSON.parse(jQuery("#_compareValue" + i).val())}
	});
	//addressAtFx.setVal($("#item_compare_value" + index), {});
}

function createCon(addIndex, groupId, itemJson) {
	var sb = "";
	sb += "<tr id='itemTr" + addIndex + "' style='display: none;'><td colspan='4' class='conditionItemTd'><div class='conditionItem'>";
	sb += "<div name='" + (addIndex - 1) + "_tr'>";
	sb += "<div class='tddiv' id='expval_" + (addIndex - 1) + "' style='width:210px;' ><div id='" + (addIndex - 1) + "_div' >";
	sb += "<span class='required'><select class='awsui-selects' style='width:210px;' id='resourceSet" + (addIndex - 1) + "' name='resourceSet" + (addIndex - 1) + "' onchange='getChangeValue(this," + (addIndex - 1) + ")' >";
	sb += options;
	sb += "</select></span>";
	sb += "</div>";
	sb += "</div>";
	sb += "<div class='tddiv' id='comdiv_" + (addIndex - 1) + "' style='width:150px;' >";
	sb += "<span class='required'><select class='awsui-selects' name='compareType" + (addIndex - 1) + "' id='compareType" + (addIndex - 1) + "' style='width:150px;'>";
	sb += "<option value=''>" + 请选择 + "...</option>";
	sb += "</select></span>";
	sb += "</div>";
	var width = "248px";
	if ($.browser.msie) {
		width = "240px";
	}
	//<input type='txt'  class='txt awsui-at awsui-input' style='width:230px;' placeholder='请输入@公式/值' title='" +如果判断空请输入空+ "' id='compareValue" + (addIndex - 1) + "' name='compareValue" + (addIndex - 1) + "' value=''/>
	/*sb += "<div class='tddiv' id='comvaldiv_" + (addIndex - 1) + "' style='width:245px;height: 28px;' ><span class='required' style='float: left'></span>" +
		"<div style='float: left;width: 270px;' id='item_compare_value" + (addIndex - 1) + "'></div>" +
		"</div>";*/
	sb += "<div class='tddiv required mandatory' id='comvaldiv_" + (addIndex - 1) + "' style='width:245px;' ><input class='txt awsui-at' style='width:230px;' id='compareValue" + (addIndex - 1) + "' name='compareValue" + (addIndex - 1) + "' value=''/></span></div>";
	sb += "<div class='tddiv tddivdel'><span id='span_" + (addIndex - 1) + "' class='delicon' onclick='deleteCon(" + (addIndex - 1) + ");'><i class='awsui-iconfont rangeDel'>&#58918;</i></span></div>";
	//sb+="<td align='left'>&nbsp;</td>";
	var _contextScope = "";
	var _itemTitle = "";
	var _itemName = "";
	var _resourceSet = "";
	var _compareType = "";
	var _compareValue = "";
	if (itemJson) {
		_contextScope = itemJson.contextScope;
		_itemTitle = itemJson.itemTitle;
		_itemName = itemJson.itemName;
		_resourceSet = itemJson.resourceSet;
		_compareType = itemJson.compareType;
		_compareValue = itemJson.compareValue;
	}
	var groupOrderIndex = groupId.substring(5);
	sb += "<input name='_contextScope" + (addIndex - 1) + "' type='hidden' id='_contextScope" + (addIndex - 1) + "' value='" + _contextScope + "'/>";
	sb += "<input name='_itemTitle" + (addIndex - 1) + "' type='hidden' id='_itemTitle" + (addIndex - 1) + "' value='" + _itemTitle + "'/>";
	sb += "<input name='_itemName" + (addIndex - 1) + "' type='hidden' id='_itemName" + (addIndex - 1) + "' value='" + _itemName + "'/>";
	sb += "<input name='_resourceSet" + (addIndex - 1) + "' type='hidden' id='_resourceSet" + (addIndex - 1) + "' value='" + unHtml(_resourceSet) + "'/>";
	sb += "<input name='_compareType" + (addIndex - 1) + "' type='hidden' id='_compareType" + (addIndex - 1) + "' value='" + _compareType + "'/>";
	sb += "<input name='_compareValue" + (addIndex - 1) + "' type='hidden' id='_compareValue" + (addIndex - 1) + "' value='" + _compareValue + "'/>";
	sb += "<input name='group" + (addIndex - 1) + "' type='hidden' id='group" + (addIndex - 1) + "' value='" + groupId + "'/>";
	sb += "<input name='groupOrderIndex" + (addIndex - 1) + "' type='hidden' id='groupOrderIndex" + (addIndex - 1) + "' value='" + groupOrderIndex + "'/>";
	sb += "</div>";
	sb += "</div></td></tr>";
	return sb;
}

function unHtml(str, reg) {
    return str ? str.replace(reg
        || /[&<">'](?:(amp|lt|quot|gt|#39|nbsp|#\d+);)?/g,
        function (a, b) {
            if (b) {
                return a;
            } else {
                return {
                    '<': '&lt;',
                    '&': '&amp;',
                    '"': '&quot;',
                    '>': '&gt;',
                    "'": '&#39;'
                }[a]
            }

        }) : '';
}

//初始化高级选项
function initShowSql() {
	var sql = jQuery("#sql");
	var sqlspan = jQuery('#sqlspan');
	var advancedOptionsImg = jQuery("#advancedOptionsImg");
	if (sql.val() != "") {
		sqlspan.css('display', '');
		advancedOptionsImg.attr('src', "../commons/img/down16.png");
	} else {
		sqlspan.css('display', 'none');
		advancedOptionsImg.attr('src', "../commons/img/up16.png");
	}
}

//显示高级选项
function changeShowSql() {
	var sqlspan = jQuery('#sqlspan');
	var sql = jQuery("#sql");
	var advancedOptionsImg = jQuery("#advancedOptionsImg");
	if (sqlspan.css('display') == "none") {
		sqlspan.css('display', '');
		advancedOptionsImg.attr('src', "../commons/img/down16.png");
	} else {
		sqlspan.css('display', 'none');
		advancedOptionsImg.attr('src', "../commons/img/up16.png");
		sql.val('');
	}
}

//得到线的json串
function getJsonSequenceStr(elementId, elementName, orderIndex, sql) {
	var json = "";
	var header = "";
	var end = "";
	var sequenceFlow = {};
	sequenceFlow.id = elementId;
	sequenceFlow.name = elementName;
	sequenceFlow.compensateSQL = BASE64.encoder(sql);
	sequenceFlow.orderIndex = orderIndex;
	sequenceFlow.id = elementId;
	var condition;
	var val = "";
	var atVal = "";
	var conditionItems = [];
	var $itemTrList = $('#conditionList').children("tbody").children('tr');
	var itemGroup = "";
	var i = 0;
	var isValid = true;
	$itemTrList.each(function () {
		var $itemTr = $(this);
		var $conditionItems = $itemTr.find(".conditionItem");
		$conditionItems.each(function () {
			var $conditionItem = $(this);
			var v1 = $conditionItem.find("select[id^='resourceSet']").val();
			var v2 = $conditionItem.find("select[id^='compareType']").val();
			var v3 = $conditionItem.find("input[id^='compareValue']").val();
			var group = $conditionItem.find("input[id^='group']").val();
			if (group != itemGroup) {//分组改变时，将分组排序处理一下
				itemGroup = group;
				i += 1;
			}
			var groupOrderIndex = i;
			if (v1 == "") {
				$.simpleAlert("[" + 表达式 + "]" + 不允许为空, "info");
				isValid = false;
				return false;
			}
			if (v3 != "") {
				if (v3.indexOf('"') > -1) {
					$.simpleAlert("[" + 值 + "]" + 不允许包含英文双引号, "info");
					isValid = false;
					return false;
				}
			}
			if (v1.indexOf('USER_COMMENT') == -1 && v1 != "-999" && (v2 != "isnull" && v2 != "isnotnull") && (v2 != "*isnull" && v2 != "*isnotnull") && v3 == "") {
				$.simpleAlert("[" + 值 + "]" + 不允许为空, "info");
				isValid = false;
				return false;
			}
			if (v1 == "-999") {//@公式
				atVal = $conditionItem.find("input[id^='at']").val();//jQuery("#at_" + i).val();
				if (atVal == "") {
					$.simpleAlert("[" + 自定义条件 + "]" + 不允许为空, "info");
					isValid = false;
					return false;
				}
				if (atVal.indexOf("\n") > -1) {
					$.simpleAlert("[" + 自定义条件 + "]" + 不允许出现换行, "info");
					isValid = false;
					return false;
				}
				v2 = 0;
				v3 = "";
				val = atVal + "|~|~AT_SCRIPT|~" + atVal + "|~" + v2 + "|~" + v3;
			} else {
			    if(typeof(v1) !="undefined" && v1 != ''){
                    v1 = v1.replaceAll("|","|~");
                }
			    if(typeof(v2) !="undefined" && v2 != ''){
                    v2 = v2.replaceAll("|","|~");
                }
			    if(typeof(v3) !="undefined" && v3 != ''){
                    v3 = v3.replaceAll("|","|~");
                }
				val = v1 + "|~" + v2 + "|~" + v3;
			}
			val += "|~" + group + "|~" + groupOrderIndex;
			conditionItems.push(getConditionJson(val));
		});
	});
	if (isValid == false) {
		return false;
	}
	sequenceFlow.conditionItem = conditionItems;
	return awsui.encode(sequenceFlow);
}

function getConditionJson(value) {
	var condition = [];
	var json = "";
	if (value.indexOf("|~") > -1) {
		condition = value.split("|~");
	}
	if (condition[3] == undefined) {
		condition[3] = "";
	}
	if (condition[4] == undefined) {
		condition[4] = "";
	}
	if (condition[5] == undefined) {
		condition[5] = "";
	}
	var resourceSet = condition[0];
	var itemName = condition[1];
	var contextScope = condition[2];
	var itemTitle = condition[3];
	var compareType = condition[4];
	var compareValue = condition[5];
	var group = condition[6];
	var groupOrderIndex = condition[7];
	if (contextScope == 'USER_COMMENT') {//审核菜单时，重新处理一下值
		compareValue = itemName;
		itemName = resourceSet;
	}
	if (contextScope.indexOf('AT_SCRIPT') > -1) {
		compareValue = itemTitle;
	}
	var conditionItem = {};
	conditionItem.resourceSet = resourceSet;
	conditionItem.itemName = itemName;
	conditionItem.contextScope = contextScope;
	conditionItem.itemTitle = itemTitle;
	conditionItem.compareType = compareType;
	conditionItem.compareValue = compareValue;
	conditionItem.group = group;
	conditionItem.groupOrderIndex = groupOrderIndex;
	return conditionItem;
}

// 获取自定义条件change的值
function getChangeValue(obj, index) {
	var val = obj.value;
	if (val == "") {
		return;
	}
	var type = $(obj).find("option:selected").attr("type");
	var grid = $(obj).find("option:selected").attr("grid");
	var at = jQuery("#at_" + index);
	at.css("width", "412");//设置宽度
	at.next().css("width", "412");//设置宽度
	$("#comdiv_" + index).html("");
	var compareTypeHtml = "<span class='required'>" + getSelectHtml(val, index, type, grid) + "</span>";
	$("#comdiv_" + index).html(compareTypeHtml);
	if (val == -999) {
		var input = $("<span class='required' style='margin-left: 20px;'><span class='at_panel'><input id='at_" + index + "' name='at_" + index + "'  style='width: 412px  !important;margin-left: 0px;display: none' class='txt awsui-input' placeholder='" + 请输入条件不能换行 + "'></span></span>");
		if (at.length == 0) {
			jQuery("#" + index + "_div").append(input);
			input.off("keydown").on("keydown", function (event) {
				if (event.keyCode == 13) {
					return false;
				} else {
					return true;
				}
			});
		} else {
			at.next().show();
		}
		if (at.length == 0) {
			jQuery("#at_" + index).val('');
			//清空@
		}
		hiddenCom(index);
	} else if (val.indexOf('USER_COMMENT') > -1) {
		hideC(index);
		if (at.length > 0) {
			at.hide();
			at.next().hide();
			showCom(index);
			jQuery("#comvaldiv_" + index).hide();
		}
	} else {
		if (at.length > 0) {
			at.next().hide();
			showCom(index);
		}
		showC(index);
	}
	$("select").select2(opt);
}

function showC(index) {
	jQuery('#judgediv_' + index).text(判断);
	jQuery('#valdiv_' + index).text(值);
	jQuery("#compareValue" + index).next().show();
	jQuery("#compareType" + index).show();
	jQuery('#comvaldiv_' + index).show();
	//jQuery('#atId' + index).show();
}

function hideC(index) {
	jQuery('#compareValue' + index).next().hide();
	jQuery('#valdiv_' + index).text("");
	jQuery('#comvaldiv_' + index).hide();
	//jQuery('#atId' + index).hide();
}

//隐藏 "判断和值"
function hiddenCom(index) {
	initAt("at_" + index);
	jQuery("#judgediv_" + index).hide();
	jQuery("#valdiv_" + index).hide();
	jQuery("#comdiv_" + index).hide();
	jQuery("#comvaldiv_" + index).hide();
	jQuery("#compareValue" + index).next().hide();
	jQuery("#expval_" + index).css("width", "645");
	jQuery("#at_" + index).parent("div").css("width", "650");
	jQuery("#at_" + index).css("width", "412");
	jQuery("#at_" + index).next().css("width", "412")
	jQuery("#expdiv_" + index).css("width", "500");
	jQuery("#at_" + index).parent().prev().show();
}

//显示判断和值
function showCom(index) {
	jQuery("#judgediv_" + index).show();
	jQuery("#valdiv_" + index).show();
	jQuery("#comdiv_" + index).show();
	jQuery("#comvaldiv_" + index).show();
	jQuery("#compareValue" + index).next().show();
	//jQuery('#atId' + index).show();
	jQuery("#expval_" + index).css("width", "210");
	jQuery("#at_" + index).parent("div").css("width", "210");
	jQuery("#at_" + index).next().css("width", "210")
	jQuery("#at_" + index).css("width", "210");
	jQuery("#expdiv_" + index).css("width", "210");
	jQuery("#at_" + index).parent().prev().hide();
}

//初始化@公式
function initAt(id) {
	if (!window[id + "_Codemirror"]) {
		var contextData = {};
		contextData.data = [];
		contextData.appId = parent.$("#appId").val();
		contextData.processDefId = parent.$("#processDefId").val();
		var options = {
			width: 100,
			sid: sessionId,
			inDialog: true,
			defaultValue: $("#" + id).val(),
			contextData: contextData,
			targetWindow: parent,
			id: id
		}
		$("#" + id).awsFormula(options);
	}
}

function changeCompareDom(obj, index, type, grid) {
	var val = obj.value;
	if (val == "select" || val == "unselect") {
		return;
	}
	if (val.indexOf("isnull") > -1 || val.indexOf("isnotnull") > -1) {
		$("#comvaldiv_" + index).hide();
	} else {
		$("#comvaldiv_" + index).show();
	}
}

function getSelectHtml(resourceSetVal, index, type, grid) {
	var sb = "";
	var isnullCondition = false;
	if (type == "date") {
		isnullCondition = true;
	}
	sb += "<span class='required'><select class='awsui-selects' onchange='changeCompareDom(this," + index + ")' name='compareType" + (index) + "' id='compareType" + (index) + "' style='width:150px;'>";
	if (type == "number" || type == "string" || type == "date") {
		sb += "<option value='='>" + 等于 + "</option>";
	}
	if (type == "number" || type == "date") {
		sb += "<option value='>'>" + 大于 + "</option>";
		sb += "<option value='<'>" + 小于 + "</option>";
		sb += "<option value='>='>" + 大于等于 + "</option>";
		sb += "<option value='<='>" + 小于等于 + "</option>";
	}
	if (type == "number" || type == "string" || type == "date") {
		sb += "<option value='<>'>" + 不等于 + "</option>";
	}
	if (type == "string") {
		sb += "<option value='like'>" + 包含 + "</option>";
		sb += "<option value='notlike'>" + 不包含 + "</option>";
		if (resourceSetVal.indexOf("|UPOSITION") > -1 || resourceSetVal.indexOf("|UEXTEND") > -1 || resourceSetVal.indexOf("|BO_DATA") > -1 || resourceSetVal.indexOf("|PROCESS_VAR") > -1) {
			isnullCondition = true;
		}
	}
	if (isnullCondition) {
		sb += "<option value='isnull'>" + 为空 + "</option>";
		sb += "<option value='isnotnull'>" + 不为空 + "</option>";
	}
	//适用于BO数据源子表记录
	//数值
	//字符串（区分大小写）
	//日期
	var isnullGridCondition = false;
	if (grid == "true" && type == "date") {
		isnullGridCondition = true;
	}
	if (grid == "true" && (type == "number" || type == "string" || type == "date")) {
		sb += "<option value='*='>" + 全部等于 + "</option>";
	}
	if (grid == "true" && (type == "number" || type == "date")) {
		sb += "<option value='*>'>" + 全部大于 + "</option>";
		sb += "<option value='*<'>" + 全部小于 + "</option>";
		sb += "<option value='*>='>" + 全部大于等于 + "</option>";
		sb += "<option value='*<='>" + 全部小于等于 + "</option>";
	}
	if (grid == "true" && (type == "number" || type == "string" || type == "date")) {
		sb += "<option value='*<>'>" + 全部不等于 + "</option>";
	}
	if (grid == "true" && (type == "string")) {
		sb += "<option value='*like'>" + 全部包含 + "</option>";
		sb += "<option value='*notlike'>" + 全部不包含 + "</option>";
		isnullGridCondition = true;
	}
	if (isnullGridCondition) {
		sb += "<option value='*isnull'>" + 全部为空 + "</option>";
		sb += "<option value='*isnotnull'>" + 全部不为空 + "</option>";
	}
	if (type == "comment") {
		sb += "<option value='select'>" + 选中 + "</option>";
		sb += "<option value='unselect'>" + 未选中 + "</option>";
	}
	sb += "</select></span>";
	return sb;
}

//hul表单字段UI统一select编辑展示数据,state参数为单个option对象
function formatState(state, opt) { // select2的前缀实现方法
	var showBOFieldName = opt.showBOFieldName;
	var USER_COMMENT;
	var PROCESS_INST_DATA;
	var TASK_INST_DATA;
	var custom;
	var PROCESS_VAR;
	if (state.id != "" && state.id != undefined) {
		USER_COMMENT = state.id.indexOf("USER_COMMENT");
		PROCESS_VAR = state.id.indexOf("PROCESS_VAR");
		PROCESS_INST_DATA = state.id.indexOf("PROCESS_INST_DATA");
		TASK_INST_DATA = state.id.indexOf("TASK_INST_DATA");
		custom = state.id.indexOf("-999");
	}
	if (!state.id || (state.id != undefined && state.id.indexOf("BO_DATA") == -1 && USER_COMMENT < 0 && PROCESS_INST_DATA < 0 && TASK_INST_DATA < 0 && custom < 0 && PROCESS_VAR < 0)) {
		return state.text;
	}
	var text = state.text;
	if (USER_COMMENT < 0 || PROCESS_INST_DATA < 0 || TASK_INST_DATA < 0 || custom < 0 || PROCESS_VAR < 0) {
		if (opt.renderData) {
			state = opt.renderData(state, false);
		}
		if (showBOFieldName) {
			var tmpid = state.id;
			if (state.fieldName) {
				tmpid = state.fieldName;
			}
			text += '(' + tmpid + ")";
		}
	}
	var $item = $(state.element);
	var img = "";
	var iconFontCode = state.iconFontCode;
	var iconFontColor = state.iconFontColor;
	if (!iconFontCode) {
		var iconFontCodeTmp = $item.attr("iconFontCode");
		var iconFontColorTmp = $item.attr("iconFontColor");
		if (iconFontCodeTmp) {
			if (iconFontCodeTmp.indexOf("icon&#-") == 0) {
				iconFontCode = iconFontCodeTmp.replace("icon&#-", "&#");
			} else {
				iconFontCode = iconFontCodeTmp;
			}
		}
		if (iconFontColorTmp) {
			iconFontColor = iconFontColorTmp;
		}
	}
	if (!iconFontCode) {
		iconFontCode = "";
	}
	if (iconFontCode.indexOf("&#") == 0) {
		if (iconFontColor && iconFontColor != '') {
			img = "<i class=\"awsui-iconfont field-icon\" style='color:" + iconFontColor + "'>" + iconFontCode + "</i>";
			if (USER_COMMENT >= 0) {
				img = "<i class=\"awsui-iconfont field-icon\" style='font-size:14px;color:" + iconFontColor + "'>" + iconFontCode + "</i>";
			}
		} else {
			img = "<i class=\"awsui-iconfont field-icon\">" + iconFontCode + "</i>";
		}
	} else if (iconFontCode != "") {
		img = "<img class=\"field-icon\" src='" + iconFontCode + "'></img>";
	}
	var $state;
	if (USER_COMMENT < 0 && PROCESS_INST_DATA < 0 && TASK_INST_DATA < 0 && custom < 0 && PROCESS_VAR < 0) {
		var columnType = state.columnType;
		if (!columnType && state.element) {
			var $item = $(state.element);
			var tmpColumnType = $item.attr("type");
			if (tmpColumnType) {
				columnType = tmpColumnType;
			}
		}
		var columnLabel = "";
		if (columnType == "number") {
			columnLabel = "数值";
		} else if (columnType == "date") {
			columnLabel = "日期";
		} else if (columnType == "string") {
			columnLabel = "文本";
		}
		if (columnLabel != "") {
			columnLabel = "<span class='format_type'>" + columnLabel + "</span>";
		}
		var wstr = "";
		if ($item.length > 0) {
			var otherW = 59;
			if ($.browser.isFirefox || $.browser.isIE) {
				otherW = 66;
			}
			var targetW = null;
			if (!state.id || (state.id != undefined && state.id.indexOf("BO_DATA") != -1)) {
				targetW = state.element.parentElement.parentElement.nextElementSibling.offsetWidth;
			}
			if (targetW != null) {
				var width = targetW - otherW;
				if (width < 10) {
					width = 10;
				}
				wstr = "width:" + width + "px";
			}
		}
		return $("<span class='bometa-select-item' style='" + wstr + "'>" + img + "<span class='field-text'>" + text + "</span></span><span>" + columnLabel + "</span>");
	}
	return $("<span class='bometa-select-item' style='" + wstr + "'>" + img + "<span class='field-text'>" + text + "</span></span>");
}

//hul表单字段UI统一select编辑回填数据
function templateSelection(state, opt) {
	opt.showAfterIcon = true;
	var USER_COMMENT;
	var PROCESS_INST_DATA;
	var TASK_INST_DATA;
	var custom;
	var PROCESS_VAR;
	if (state.id != "" && state.id != undefined) {
		USER_COMMENT = state.id.indexOf("USER_COMMENT");
		PROCESS_VAR = state.id.indexOf("PROCESS_VAR");
		PROCESS_INST_DATA = state.id.indexOf("PROCESS_INST_DATA");
		TASK_INST_DATA = state.id.indexOf("TASK_INST_DATA");
		custom = state.id.indexOf("-999");
	}
	if (!state.id || (state.id != undefined && state.id.indexOf("BO_DATA") == -1 && USER_COMMENT < 0 && PROCESS_INST_DATA < 0 && TASK_INST_DATA < 0 && custom < 0 && PROCESS_VAR < 0)) {
		return state.text;
	}
	var text = state.text;
	if (USER_COMMENT < 0 || PROCESS_INST_DATA < 0 || TASK_INST_DATA < 0 || custom < 0 || PROCESS_VAR < 0) {
		var showBOFieldName = opt.showBOFieldName;
		var tmpid = state.id;
		if (state.fieldName) {
			tmpid = state.fieldName;
		}
		if (showBOFieldName) {
			if (state.boName && state.boTitle) {
				text = state.boTitle + "." + text + "(" + state.boName + "." + tmpid + ")";
			} else {
				text += '(' + tmpid + ")";
			}
		} else {
			if (state.boTitle) {
				text = state.boTitle + "." + text;
			}
		}
	}
	var img = "";
	var iconFontCode = state.iconFontCode;
	var iconFontColor = state.iconFontColor;
	if (!iconFontCode && state.element) {
		var $item = $(state.element);
		var iconFontCodeTmp = $item.attr("iconFontCode");
		var iconFontColorTmp = $item.attr("iconFontColor");
		if (iconFontCodeTmp) {
			if (iconFontCodeTmp.indexOf("icon&#-") == 0) {
				iconFontCode = iconFontCodeTmp.replace("icon&#-", "&#");
			} else {
				iconFontCode = iconFontCodeTmp;
			}
		}
		if (iconFontColorTmp) {
			iconFontColor = iconFontColorTmp;
		}
	}
	if (!iconFontCode) {
		iconFontCode = "";
	}
	if (iconFontCode.indexOf("&#") == 0) {
		if (iconFontColor && iconFontColor != '') {
			img = "<i class=\"awsui-iconfont field-icon\" style='color:" + iconFontColor + "'>" + iconFontCode + "</i>";
			if (USER_COMMENT >= 0) {
				img = "<i class=\"awsui-iconfont field-icon\" style='font-size:14px;color:" + iconFontColor + "'>" + iconFontCode + "</i>";
			}
		} else {
			img = "<i class=\"awsui-iconfont field-icon\">" + iconFontCode + "</i>";
		}
	} else if (iconFontCode != "") {
		img = "<img class=\"field-icon\" src='" + iconFontCode + "'></img>";
	}
	var afterIcon = "";
	if (USER_COMMENT < 0 && PROCESS_INST_DATA < 0 && TASK_INST_DATA < 0 && custom < 0 && PROCESS_VAR < 0) {
		if (opt.showAfterIcon) {
			var columnType = state.columnType;
			if (!columnType && state.element && state.id.indexOf("BO_DATA") != -1) {
				var $item = $(state.element);
				var tmpColumnType = $item.attr("type");
				if (tmpColumnType) {
					columnType = tmpColumnType;
				}
			}
			if (columnType == "number") {
				afterIcon = "<i class=\"awsui-iconfont field-aftericon number\">&#xe870;</i>";
			} else if (columnType == "date") {
				afterIcon = "<i class=\"awsui-iconfont field-aftericon date\">&#xe872;</i>";
			} else if (columnType == "string") {
				afterIcon = "<i class=\"awsui-iconfont field-aftericon text\">&#xe876;</i>";
			}
		}
		return $(img + "<span class='field-text'>" + text + "</span>" + afterIcon);
	}
	return $(img + "<span class='field-text'>" + text + "</span>" + afterIcon);
}
