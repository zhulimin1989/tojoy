$(document).ready(function () {
	UIConfig.initConfigJson();
	parent.$("#DisplayFrame").height($("#frmMain").height() + 50);
});
var taskData = []; // 记录任务列表数据
var count = 1;  // 行号
var UIConfig = {
	initConfigJson: function () {
		var data = [];
		$.each(processList, function (k) {
			data.push({
				id: k,
				text: processList[k]
			});
		});
		$("#processDefId").select2({
			width: '99.7%',
			data: data
		});
		$("#processDefId").on("change", function () {
			loadTaskList();
		});

		$("#processDefId").val(componentSetting.processDefId).trigger("change");
		if(componentSetting.taskList) {
			$.each(componentSetting.taskList, function (i, taskNode) {
				addRow(taskNode);
			});
			$("#overCol").val(componentSetting.overCol);
			$("#curCol").val(componentSetting.curCol);
			$("#notStartCol").val(componentSetting.notStartCol);
			$("#overFontCol").val(componentSetting.overFontCol);
			$("#curFontCol").val(componentSetting.curFontCol);
			$("#notStartFontCol").val(componentSetting.notStartFontCol);
			$("#showMaxNum").val(componentSetting.showMaxNum);
		}
	},
	getConfigJson: function () {
        var data = {};
		var reg = /^[1-9]\d*$/;
		data.showMaxNum = $("#showMaxNum").val();
		if (data.showMaxNum == "") {
			$.simpleAlert("[最大显示个数]不允许为空", "error");
			return;
		} else if (!reg.test(data.showMaxNum)) {
			$.simpleAlert("[最大显示个数]必须为正整数", "error");
			return;
		}
        //验证数据格式是否正确
        data.processDefId = $("#processDefId").val();
        if (!data.processDefId) {
            $.simpleAlert("流程定义不允许为空", "error");
            return;
        }
		data.taskList = [];
		var taskJson = {}; // 去重
		$('#taskTbody tr').each(function (i, tr) {
			var selectData = $(tr).find("select").select2("data");
			var taskDefId = [];
			var taskDefName = [];
			$.each(selectData,function(j,selectItem){
				if (taskJson[selectItem.id]) {
					data.error = "任务节点不允许重复";
					return;
				}
				taskJson[selectItem.id] = 1;
				taskDefId.push(selectItem.id);
				taskDefName.push(selectItem.text);
			});
			if (data.error) {
				return;
			} else if (taskDefId.toString()) {
				data.taskList.push({
					taskDefId: taskDefId.toString(),
					taskDefName: taskDefName.toString(),
					taskName: $(tr).find(".taskName").val()
				});
			} else {
				data.error = "任务节点不允许为空";
			}
		});
		if (data.error) {
			$.simpleAlert(data.error, "error");
			return;
		}
		data.overCol = $('#overCol').val();
		data.curCol = $('#curCol').val();
		data.notStartCol = $("#notStartCol").val();
		data.overFontCol = $('#overFontCol').val();
		data.curFontCol = $('#curFontCol').val();
		data.notStartFontCol = $("#notStartFontCol").val();
		return awsui.encode(data);
	}
}

// 异步加载任务节点列表
function loadTaskList() {
	var processDefId = $("#processDefId").val();
	if (processDefId) {
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			async: false,
			data: {
				sid: sid,
				cmd: 'CLIENT_UI_PROCESS_MILESTONE_TASKLIST',
				processDefId: processDefId
			},
			success: function (r) {
				taskData = r;
				$("select[id^=task]").each(function (i, select) {
					$(select).html("").select2({
						width: '90%',
						data: taskData
					});
				});
			}
		});
	}
}

function addRow(taskNode) {
	var tr_id = "tr_" + count;
	var select_id = "task_" + count;
	var input_id = "taskName_" + count;
	var trHtml = "<tr id='" + tr_id + "'>"
		+ "<td class='select'><span class='required'><select id='" + select_id + "' class='taskSelect'></span></td>"
		+ "<td class='inp'><input id='" + input_id + "' class='taskName txt' type='text' style='width: 100%;' placeholder='里程碑名称'/></td> "
		+ "<td class='icon'><img title='删除' src='../commons/img/delete2_16.png' style='cursor: pointer;' onclick='deleteRow(\"" + tr_id + "\")'></td></tr>";
	$('#taskTbody').append(trHtml);
	$("#" + select_id).select2({
		width: '90%',
		multiple : true,
		closeOnSelect : false,
		data: taskData
	});
	$("#" + select_id).on("change", function () { // 清空name
		$("#" + input_id).val("");
	});
	if (taskNode) {
		$("#" + select_id).val(taskNode.taskDefId.split(",")).trigger("change");
		$("#" + input_id).val(taskNode.taskName);
	}
	parent.$("#DisplayFrame").height($("#frmMain").height() + 50);
	count++;
}

// 删除行
function deleteRow(id) {
	$("#" + id).remove();
	parent.$("#DisplayFrame").height($("#frmMain").height() + 50);
}