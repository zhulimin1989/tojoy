var selectName="";
var selectTitle="";
$(document).ready(function() {
	parent.refreshAddButton(addtoolbar);
	xmlDic.checkOne();
	xmlDic.checkAll();
	// var opt = {
	// 	callback: function () {
	// 		license("batch");
	// 	},
	// 	filter : {
	// 		isAdvMode : true,
	// 		addressSetting : {
	// 			range : "department",
	// 			delimiter : " ",
	// 			choiceType : "multiple",
	// 			filterClass : "com.actionsoft.bpms.commons.model.AppTeamsMemberFilter"
	// 		},
	// 		sourceField : "UID",
	// 		targetField : "licenseAddr"
	// 	},
	// 	isClearData : false
	// };
	// $('#licenseAddr').address(opt);
	// var f = function(){
	// 	$(".dlg-button").prepend("<div class='dlg-info'><span style='font-size: 16px;font-weight: bold;color: #3383da;'>仅显示当前用户所在的开发小组中的用户</span></div>");
	// }
	// $('#batchLicense').click(function(){
	// 	var cks = $("#tableData .awsui-checkbox:checked");
	// 	if(cks.length == 0){
	// 		$.simpleAlert("请选择字典模型");
	// 	} else {
	// 		$('#licenseAddr').next().click(); // 批量授权
	// 		f();
	// 	}
	// 	return false;
	// });
	// opt = {
	// 	callback: function () {
	// 		$.confirm({
	// 		    title:"提示",
	// 		    content : "确认要移交权限吗",
	// 		    model:true,
	// 		    onConfirm:function(){
	// 		    	license("transfer");
	// 		    }
	// 		});
	// 	},
	// 	filter : {
	// 		isAdvMode : true,
	// 		addressSetting : {
	// 			range : "department",
	// 			delimiter : " ",
	// 			choiceType : "single",
	// 			filterClass : "com.actionsoft.bpms.commons.model.AppTeamsMemberFilter"
	// 		},
	// 		sourceField : "UID",
	// 		targetField : "transferAddr"
	// 	},
	// 	isClearData : false
	// };
	// $('#transferAddr').address(opt);
	// $('#transfer').click(function(){
	// 	$('.addr').val("");
	// 	var cks = $("#tableData .awsui-checkbox:checked");
	// 	if(cks.length == 0){
	// 		$.simpleAlert("请选择字典模型");
	// 	} else {
	// 		$('#transferAddr').next().click(); // 授权移交
	// 		f();
	// 	}
	// 	return false;
	// });
	if(parent.subAdminPower){ // 派生管理员隐藏工具栏
		$(".awsui-toolbar").hide();
	}
});
//批量授权 、授权移交
function license(type){
	var target = type == "batch" ? $('#licenseAddr').val() : $('#transferAddr').val();
	var cmd = type == "batch" ? 'CONSOLE_M_LICENSE_BATCH': 'CONSOLE_M_LICENSE_TRANSFER'
	var cks = $("#tableData .awsui-checkbox:checked");
	var ids = "";
	cks.each(function(i, checkbox){
		ids += $(checkbox).attr("value") + ":" + ($(checkbox).attr("isdic")=="true") + " ";
	});
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		data : {
			sid : $("#sid").val(),
			cmd : cmd,
			type : 'dict',
			modelId : ids.trim(),
			target : target,
			appId : frmMain.appId.value
		},
		success : function(r) {
			$('.addr').val("");
			if(type == "transfer"){
				parent.refreshBMTree();
				window.location.reload();
			}
		}
	});
}
function showRemoveBtn(){
	$("#delete").show();
	$("#add").css("margin-right","0px");
}
function hideRemoveBtn(){
	$("#delete").hide();
	$("#add").css("margin-right","10px");
}
var xmlDic = {
	checkOne : function() {
		$("#tableData .awsui-checkbox").on("ifChecked", function() {
			var length = $("#tableData .awsui-checkbox").length - 1;
			if (length == -1)
				return;
			$(".check-group").prop("checked", true);
			$(".check-group").check("update");
			$("#tableData .awsui-checkbox").each(function(i, v) {
				if (!$(v).prop("checked")) {
					$(".check-group").prop("checked", false);
					$(".check-group").check("update");
				}
			});
			showRemoveBtn();
		});
		$("#tableData .awsui-checkbox").on("ifUnchecked", function() {
			var length = $("#tableData .awsui-checkbox").length - 1;
			if (length == -1)
				return;
			$(".check-group").prop("checked", false);
			$(".check-group").check("update");
			if($("table .awsui-checkbox:checked").length == 0){
				hideRemoveBtn();
			}
		});
	},
	checkAll : function() {
		$(".check-group").on("ifChecked", function() {
			$("#tableData .awsui-checkbox").check("option", "checked", true);
			showRemoveBtn();
		});
		$(".check-group").on("ifUnchecked", function() {
			$("#tableData .awsui-checkbox").check("option", "checked", false);
			hideRemoveBtn();
		});
	},
	selectChecked : function(form) {
		var x = "";
		var y="";
		$("#tableData .awsui-checkbox").each(function(i, v) {
			if (v.checked) {
				if($(v).attr("isDic")=="true"){
					x = (x + " " + v.value);
				}else{
					y= (y + " " + v.value);
				}
				selectName=(selectName + " " + $(v).attr("xmlName"));
				selectTitle= v.value.replace(".xml",'');
			}
		});
		if (selectTitle != '') {
			var arr = selectTitle.split(' ');
			arr.shift();
			selectTitle = arr.join(' ');
		}
		if (x != '') {
			var arr = x.split(' ');
			arr.shift();
			x = arr.join(' ');
		}
		if (selectName != '') {
			var arr = selectName.split(' ');
			arr.shift();
			selectName = arr.join(' ');
		}
		if (y != '') {
			var arr = y.split(' ');
			arr.shift();
			y = arr.join(' ');
		}
		var json={};
		json.cd=y;
		json.xd=x;
		return awsui.encode(json);
	}
};
function createXML() {
	var appId = frmMain.appId.value;
	var categoryName = frmMain.categoryName.value;
	parent.processCreateModel('XD', categoryName, appId);
}

function removeXML() {
	execMyCommand(frmMain, 'CONSOLE_M_XMLDICT_EDIT_REMOVE');
}

function execMyCommand(data, mycmd) {
	if (mycmd == 'CONSOLE_M_XMLDICT_EDIT_REMOVE') {
		if (data.cd == "" &&data.xd == "") {
			$.simpleAlert("请选中要删除的字典模型", "info", 2000, {
				model : false
			});
			return false;
		} else {
			var options = {
				title : "提示",
				content: "确定要删除吗？",
				onConfirm : function() {
					$.simpleAlert("正在提交数据，请稍候...", "loading", 30000, {
						model : false
					});
					var myURL = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=" + mycmd + '&categoryName=' + frmMain.categoryName.value + '&fileNames=' + JSON.stringify(data)+"&appId="+frmMain.appId.value );
					awsui.ajax.request({
						url : myURL,
						dataType:'json',
						method : 'POST',
						loading : true,
						success : function(response) {
							parent.refreshLastList();
							parent.parent.closeModelTab(selectName);
							parent.parent.closeModelTab(selectTitle);
							dictApp.refreshCurrentList();
						}
					});
				}
			};
			$.confirm(options);
			return false;
		}
	}
}
function updateDictTitleName(newName,modelId,appId,processGroupId){
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "json",
		data: {
			sid: $("#sid").val(),
			cmd: 'CONSOLE_UPDATE_MODEL_NAME',
			requestType:"BMDIC",
			modelId:modelId,
			newName:newName,
			appId:appId,
			processGroupId:processGroupId
		},
		ok: function (r) {
			if (r.result == 'ok') {
				$.simpleAlert("close");
				$.simpleAlert("保存成功", 'ok');
				dictApp.refreshCurrentList();
			}
		},
		err: function () {
			$.simpleAlert("close");
			enableAll();
		}
	});
}

