$(document).ready(function () {
	var html = getGroupHtml(orderRule, true);
	$("#groupTable").append(html);
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		$('.button').remove();
	}
	resetpn();
	initSelect();
	bindtr();
});

function bindtr() {
	$(".ttr").off("click.sel").on("click.sel", function () {
		$(".ttr").removeClass("select");
		$(this).addClass("select");
	});
}

function groupAdd(obj) {
	var html = getGroupHtml();
	$("#groupTable").append(html);
	resetpn();
	initSelect();
	bindtr();
}

function groupRemove(obj) {
	var i = $(obj).parent().parent().parent().find("td:first").text();
	$.confirm({
		title: 提示,
		content: 确定删除第 + "[ " + i + " ]" + 条方案的配置 + "？",
		model: true,
		onConfirm: function () {
			$(obj).parent().parent().parent().remove();
			resetpn();
			refreshNum();
		}
	});
}

function objAddtr(obj) {
	var html = getOrderHtml(null, true);
	$(obj).parent().parent().parent().append(html);
	initSelect();
}

function objRemovetr(obj) {
	$(obj).parent().parent().remove();
}

function getGroupHtml(rule, isReady) {
	if (isReady && rule.length == 0) {
		return "";
	}
	rule = rule ? rule : [];
	var i = 0;
	var html = "";
	do {
		var num = isReady ? i + 1 : $(".ttr").length + 1;
		var name = "";
		var id = "";
		var orderText = "";
		var isText = false;
		if (rule[i] != null) {
			name = rule[i].name;
			id = rule[i].id;
			orderText = rule[i].orderText
			if (null != orderText && "" != orderText) {
				isText = true;
			}
		}
		html += "<tr class=\"ttr\">" +
			"<td align=\"center\">" + num + "</td>" +
			"<td align=\"center\"><span class=\"required\"></span><input name=\"name\" value=\"" + name + "\" class=\"awsui-textbox name\"/><input type=\"hidden\" name=\"id\" value=\"" + id + "\"/></td>" +
			"<td align=\"center\">" +
			"  <div class=\"maxDiv\">" +
			"<table width='100%' name=\"ruleTable\" border='0' cellpadding=\"0\" cellspacing=\"3\" " + (isText ? "style=\"display:none;\"" : "") + ">" +
			"<tr>" +
			"     <td class=\"tdcolumn1\" >" + 字段名 + "</td>" +
			"     <td class=\"tdcolumn2\" >" + 排序方式 + "</td>";
		if(!(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth)){
			html += "<td class='tdcolumn3'><span style='cursor:pointer;' onclick='objAddtr(this)'><img src='../commons/img/add1_16.png'></span><span style='cursor:pointer;margin-left: 4px;' onclick='edit(this)' title='" + 输入排序子句 + "'><img src='../commons/img/edit.png'></span></td>" +
			"</tr>";
		}
		html += getOrderHtml(rule[i]);
		html += "</table>" +
			"<table width='100%' name=\"ruleText\" border='0' cellpadding=\"0\" cellspacing=\"0\" " + (!isText ? "style=\"display:none;\"" : "") + ">" +
			"<tr>" +
			"     <td  colspan=\"2\" style=\"padding-left: 9px;\">" +
			"			<span class=\"required\"><textarea   style=\"width:100%;height:50px;resize:none;outline:none;\"  placeholder=\"" + 输入排序子句 + "，" + 例 + "：NAME DESC,TIME DESC\" >" + orderText + "</textarea></span></td>" +
			"     <td width=\"15%\" ><span style=\"cursor:pointer;margin-left:12px;\" title=\"" + 选择排序列 + "\" onclick=\"choose(this)\"><img src=\"../commons/img/deploy_16.png\"></span></td>" +
			"</tr></table>" +
			"</div></td>";
		if (!(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth)) {
			
			html += "<td class=\"std\">" +
			"      <span onclick=\"prevGroup(this)\"> <img src=\"../apps/_bpm.platform/img/model/navup.gif\" align=\"bottom\" border=\"0\" awsui-qtip=\"" + 上移一个位置 + "\"></span>" +
			"      <span onclick=\"nextGroup(this)\"> <img src=\"../apps/_bpm.platform/img/model/navdown.gif\" align=\"bottom\" border=\"0\" awsui-qtip=\"" + 下移一个位置 + "\"></span>" +
			"      <div><button class=\"button red\" type=\"button\" onclick=\"groupRemove(this)\">" + 删除 + "</button></div>" +
			"</td></tr>";
		}
		i++;
	} while (i < rule.length);
	return html;
}

function getOrderHtml(rule, isBtn) {
	rule = rule ? rule : {};
	var rlist = rule.orderList;
	rlist = rlist ? rlist : [];
	var i = 0;
	var html = "";
	do {
		var order = rlist[i];
		html += "<tr name=\"orderList\">" +
			"<td ><select class=\"awsui-select awsui-select-nofit column\" >";
		html += getColumnOption(order);
		html += "</select></td>" +
			"<td align=\"center\"><select class=\"awsui-select awsui-select-nofit order\" >";
		html += getOrderOption(order);
		html += "</select></td>" +
			"<td>";
		if (i != 0 || isBtn) {
			html += "<span style=\"cursor:pointer;\" onclick=\"objRemovetr(this)\"> <img src=\"../commons/img/delete1_16.png\"></span>";
		}
		html += "</td></tr>";
		i++;
	} while (i < rlist.length);
	return html;
}

function getColumnOption(order) {
	var value = ""
	if (order != null) {
		value = order.field;
	}
	var columns = parent.grid.awsGrid("option").dataModel.data;
	var html = "";
	for (var i = 0; i < columns.length; i++) {
		var field = columns[i].COLUMN_FIELD;
		if (columns[i].HANDLETYPE == 2 || columns[i].HANDLETYPE == 3) {
			continue;
		}
		if (columns[i].HANDLETYPE == 1) {
			field = field.replace(/^_/, "");
		}
		html += "<option value=\"" + field + "\" " + (field == value ? "selected" : "") + ">" + columns[i].COLUMN_LABEL + "</option>";
	}
	return html;
}

function getOrderOption(order) {
	var value = ""
	if (order != null) {
		value = order.sort;
	}
	return "<option value=\"ASC\" " + ("ASC" == value ? "selected" : "") + ">" + 升序 + "</option><option value=\"DESC\"" + ("DESC" == value ? "selected" : "") + ">" + 降序 + "</option>";
}

function initSelect() {
	$("select").customSelect();
}

function refreshNum() {
	$(".ttr").each(function (i) {
		$(this).find("td:first").text(i + 1);
	});
}

function resetpn() {
	var size = $(".std").length;
	$(".std").each(function (i) {
		if (size == 1) {
			$(this).find("span").hide();
		} else if (size > 1) {
			var down = $(this).find("span").eq(1);
			var up = $(this).find("span").eq(0);
			if (i == 0) {
				down.removeClass("sLeft").addClass("sRight");
				down.show();
				up.hide();
			} else if (i == size - 1) {
				up.removeClass("sLeft").addClass("sRight");
				up.show();
				down.hide();
			} else {
				up.removeClass("sRight").addClass("sLeft");
				down.removeClass("sLeft").addClass("sRight");
				down.show();
				up.show();
			}
		}
	});
}

function prevGroup(obj) {
	var tr = $(obj).parent().parent();
	var preo = tr.prev();
	if (preo.length != 0) {
		posScroll(preo, 1);
		preo.insertAfter($(tr));
	}
	resetpn();
	refreshNum();
}

function nextGroup(obj) {
	var tr = $(obj).parent().parent();
	var nexto = tr.next();
	if (nexto.length != 0) {
		posScroll(nexto, 0);
		nexto.insertBefore(tr);
	}
	resetpn();
	refreshNum();
}

function posScroll($obj, type) {
	var sh = $(window).height() - $("#groupTable tr:first").height(), st = $("body").scrollTop(), ot = $obj.offset().top, oh = $obj.height();
	if (type == 0) {
		if (ot - st + oh > sh) {
			$("body").scrollTop($("body").scrollTop() + oh - (sh - (ot - st)));
		}
	} else {
		if (st > ot) {
			$("body").scrollTop($("body").scrollTop() - (st - ot));
		}
	}
}

function saveOrders() {
	var jsonGroupArray = [];
	var isOk = true;
	var isRepeat = {};
	$(".ttr").each(function (i) {
		var objGroup = {};
		var name = $(this).find("input[name=name]").val();
		if (name == "") {
			isOk = false;
			$.simpleAlert(AWS_DW_order_第 + (i + 1) + AWS_DW_order_条 + "[" + 方案名称 + "]" + 不允许为空, "info", 2000);
			return false;
		}
		if (isRepeat[name]) {
			isOk = false;
			$.simpleAlert(AWS_DW_order_第 + (i + 1) + AWS_DW_order_条 + "[" + 方案名称 + "]" + 与 + AWS_DW_order_第 + isRepeat[name] + AWS_DW_order_条 + "[" + 方案名称 + "]" + 重复, "info", 2000);
			return false;
		} else {
			isRepeat[name] = (i + 1);
		}
		if (/["'~\!@#\$%\^&\*\(\)\+\-=`\{\}\[\]:\|<>\?,\.\/;\\ ]/g.test(name)) {
			isOk = false;
			$.simpleAlert(AWS_DW_order_第 + (i + 1) + AWS_DW_order_条 + "[" + 方案名称 + "]" + 不允许使用特殊符号, "info", 2000);
			return false;
		}
		objGroup.name = name;
		objGroup.id = $(this).find("input[name=id]").val();
		var jsonArray = [];
		if ($(this).find("table[name=ruleTable]").is(":visible")) {
			$(this).find("tr[name=orderList]").each(function (i) {
				var obj = {};
				obj.field = $(this).find(".column").val();
				obj.sort = $(this).find(".order").val();
				jsonArray.push(obj);
			});
			objGroup.orderList = jsonArray;
		} else {
			objGroup.orderText = $(this).find("textarea").val();
			if (objGroup.orderText == "") {
				isOk = false;
				$.simpleAlert(AWS_DW_order_第 + (i + 1) + AWS_DW_order_条 + "[" + 方案规则 + "]" + 不允许为空, "info", 2000);
				return false;
			}
		}
		jsonGroupArray.push(objGroup);
	});
	if (isOk) {
		return jsonGroupArray;
	}
	return false;
}

function edit(obj) {
	var tr = $(obj).parent().parent().parent().parent().parent();
	tr.find("table[name=ruleTable]").hide();
	tr.find("table[name=ruleText]").show();
}

function choose(obj) {
	var tr = $(obj).parent().parent().parent().parent().parent();
	tr.find("table[name=ruleTable]").show();
	tr.find("table[name=ruleText]").hide();
}
