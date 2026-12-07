var tempValue = {}; //暂存已勾选的数据，翻页使用
var boItemName = "";
$(document).ready(function() {
	boItemName = frmMain.boItemName.value;
	var values = parent.$("#" + boItemName).val().split(" ");
	for (var i = 0; i < values.length; i++) {
		if (values[i]) {
			tempValue[values[i]] = true;
		}
	}
	var isMobile=parent.$("#isMobile").val();
	if(isMobile=="true"||isMobile==true){
		$("#container").width(450);
	}
	var options = {
		bottom : {
			target : "#bottom"
		},
		right : {
			target : "#center"
		}
	};
	$("#container").layout(options);
	initPage(num);
	$("#filterSearcher").buttonedit({
		onClick: function (e) {
			var searcherTitle = $("#filterSearcher").val();
			var searcherProcessId = frmMain.group.value;
			var temp = "^^^";
			if (searcherTitle.trim() != "") {
				temp += $("#filterSearcher").val();
			}
			if (searcherProcessId != "") {
				temp += "~~~" + frmMain.group.value;
			}
			frmMain.condition.value = temp;
			searcher(1);
		}
	});
	$('#filterSearcher').keydown(function (e) {
		if (e.keyCode == 13) {
			$(this).next().click();
		}
	});
	$("#group").on("change", function () {
		doSeacher();
	});
	$("#content").height($(window).height() - $("#topContent").height() - $("#contentHead").height() - 50);
	//手机适配
	var isMobile = parent.$("#isMobile").val();
	if (isMobile == "true" || isMobile == true) {
		var css = {
			top: 1,
			right: 10
		};
		$(".awsui-buttonedit-search").css(css);
	}
	if (frmMain.versionId.value != "") {
		$("#group").parents("td").prev().hide();
		$("#group").parents("td").hide();
	}
	var opt = {}
	$("#group").select2(opt);
});
function getValue(){
	var value = "";
	var bindId = "";
	for (var i = 0; i < frmMain.elements.length; i++) {
		if (frmMain.elements[i].type == "checkbox") {
			try {
				var flag=$(frmMain.elements[i]).prop("checked");
				if(flag){
					value += $(frmMain.elements[i]).val() + " ";
					bindId = $(frmMain.elements[i]).attr("bindId");
				}
			} catch (e) {
			}
		}
	}
	for(var o in tempValue){
		if(value.indexOf(o) < 0 ){
			value += o + " ";
		}
	}
	if(value.length > 0){
		value = value.substring(0, value.length-1);
	}
	parent.$("#" + boItemName).attr("bindId", bindId);
	parent.$("#" + boItemName).val(value).trigger("change");
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		data: {
			sid: frmMain.sid.value,
			cmd: 'CLIENT_UI_RELATEDPROCESSTASK_LIST_DATA',
			value: value
		},
		success: function (r) {
			var iframe = parent.$("#AWS_RELEATE_TASK_" + boItemName);
			iframe.contents().find("#dataList").html(r.data.data);
			var isMobile = parent.$("#isMobile").val();
			if (parent.onTaskSelectedEvent) {
				parent.onTaskSelectedEvent(frmMain.boName.value, boItemName, r.data.jsonArrayVal);
			}
			if (isMobile == "false" || isMobile == false || isMobile == undefined) {
				iframe.height(iframe.contents().find("form").height());
				parent.FrmDialog.close();
			}
		}
	});
}
function doSeacher(){
	var gruop=frmMain.group.value;
	var condtion = "^^^";
	if(gruop != ""){
		condtion="~~~"+gruop;
	}
	frmMain.condition.value=condtion;
	searcher(1);
}

function searcher(pager) {
	$.simpleAlert("正在查询数据...", "loading");
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		data: {
			sid: frmMain.sid.value,
			cmd: 'CLIENT_UI_RELATEDPROCESSTASK_OPEN',
			boItemName: boItemName,
			boId: frmMain.boId.value,
			condition: frmMain.condition.value,
			versionId: frmMain.versionId.value,
			ccTask: frmMain.ccTask.value,
			pager: pager
		},
		success: function (r) {
			$("#contentList").html("").html(r.data.html);
			num = r.data.num;
			initPage(num);
			$(".awsui-checkbox").check();
			$.simpleAlert("close");
		}
	});
}
function initPage(num) {
	$("#Pagination").pagination(num, {// 分页
		pageLimit: 10,
		showItem : 4,
		ellipseCount : 1,
		showIfSinglePage : true,
		callback : function(pageNum, dom) {
			$.simpleAlert("正在查询数据...", "loading");
			$("#contentList").html("");
			awsui.ajax.request({
				url: './jd',
				method: 'POST',
				data: {
					sid: frmMain.sid.value,
					cmd: 'CLIENT_UI_RELATEDPROCESSTASK_OPEN',
					boItemName: boItemName,
					versionId: frmMain.versionId.value,
					ccTask: frmMain.ccTask.value,
					boId: "",
					condition: frmMain.condition.value,
					pager: pageNum
				},
				success: function (r) {
					$("#contentList").html(r.data.html);
					$(".awsui-checkbox").check();
					doCheck();
					$.simpleAlert("close");
				}
			});
		}
	});
	doCheck();
}

function doCheck(){ //把表单已经选中的任务，在列表中置为选中状态
	var values = parent.$("#" + boItemName).val().split(" ");
	for (var i = 0; i < values.length; i++) {
		$(".awsui-checkbox[value='"+values[i]+"']").check("option", "checked", true);
	}
	for(var o in tempValue){
		$(".awsui-checkbox[value='"+o+"']").check("option", "checked", true);
	}
	$(".awsui-checkbox").on("ifClicked", function() {
		var flag = $(this).prop("checked");
		if(flag){
			delete tempValue[$(this).attr("value")];
		} else {
			tempValue[$(this).attr("value")] = true;
		}
	});
}
function closeMenu() {
	$("#contextMenu1").menu("close");
}