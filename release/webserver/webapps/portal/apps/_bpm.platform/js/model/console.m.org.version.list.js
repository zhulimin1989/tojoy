$(function () {
	orgVersionListPage.init();
});
var orgVersionListPage = {
	init: function () {
		if (!$("#releaseBtn").is(":visible")) {
			$(".description").hide();
		}
		$(".description").scopedNotifications({
			type: 'warning',
			content: '注意：请在非工作时间发布正式版本'
		});
		var desch = $(".description").is(":visible") ? ($(".description").outerHeight() - 5) : 6;
		$(".contentDiv").height($(window).height() - $(".awsui-toolbar").outerHeight() - desch);
		this.buildTable();
	},
	buildTable: function () {
		$("#content").html(this.buildHtml());
	},
	buildHtml: function () {
		var html = [];
		//正式版，设计版在前
		for (var i = 0, size_i = datas.length; i < size_i; i++) {
			var datum = datas[i];
			if (datum.orderIndex == 0 || datum.orderIndex == -1) {
				html.push(this.getTr(datum));
			} else {
				continue;
			}
		}
		for (var i = 0, size_i = datas.length; i < size_i; i++) {
			var datum = datas[i];
			if (datum.orderIndex == 0 || datum.orderIndex == -1) {
				continue;
			}
			html.push(this.getTr(datum));
		}
		return html.join("");
	},
	getTr: function (datum) {
		var html = [];
		var versionNo = datum.versionNo;
		html.push("<tr id='", datum.id, "' versionno = '", versionNo, "'>");
		var versionhtml = "";
		if (datum.versionNo != "-1" && datum.versionNo != "0") {
			versionhtml = "<div class=\"cls_no\">" + versionNo + ".0</div>"
		}
		var state = datum.versionState, stateCls = "", stateDateStr;
		if (state == 0) {
			state = "正式版";
			stateCls = "release";
			stateDateStr = "启用时间";
		}
		if (state == 1) {
			state = "设计版";
			stateCls = "design";
			stateDateStr = "完成时间";
		}
		if (state == 2) {
			state = "历史版";
			stateDateStr = "归档时间";
		}
		var operation = datum.versionNo == "0" ? "" : "<i class=\"awsui-iconfont\" style='cursor:pointer;' onclick='orgVersionListPage.del(this)'>&#xe626;</i>"
		html.push("<td  style=\"text-align: left;width:23%;padding-left:17px;\"><div class=\"cls_state ", stateCls, "\">", state, "</div>", versionhtml, "</td>");
		html.push("<td  style=\"text-align: left;width:32%;\"><div class=\"cls_date\"><div class=\"cls_date_title\">创建时间</div><div class=\"cls_date_time\">", datum.createDate == null || datum.createDate == "" ? "-" : datum.createDate, "</div></div></td>");
		html.push("<td  style=\"text-align: left;width:32%;\"><div class=\"cls_date\"><div class=\"cls_date_title\">", stateDateStr, "</div><div class=\"cls_date_time\">", datum.archiveDate == null || datum.archiveDate == "" ? "-" : datum.archiveDate, "</div></div></td>");
		html.push("<td  style=\"text-align: left;width:12%;\"><div class=\"cls_opt\">", operation, "</div></td>");
		html.push("</tr>");
		return html.join("")
	},
	del: function (obj) {
		var that = this;
		if (this.deling) {
			return;
		}
		this.deling = true;
		var $tr = $(obj).parent().parent().parent();
		var id = $tr.attr("id");
		var versionNo = $tr.attr("versionno");
		var isChangeRelease = function () {
			if (versionNo == "-1") {
				parent.versionManager.changeVersion({
					version: "release"
				});
			}
		}
		var versionMsg = "";
		if (versionNo == "0") {
		} else if (versionNo == "-1") {
			versionMsg = "[设计版]";
		} else {
			versionMsg = "[历史版" + versionNo + ".0]";
		}
		$.confirm({
			title: "提示",
			content: "确定删除" + versionMsg + "？",
			model: true,
			onConfirm: function () {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					dataType: "JSON",
					alert: false,
					data: {
						sid: parent.sessionId,
						cmd: "CONSOLE_M_ORG_DELETE_VERSION",
						id: id
					},
					success: function (ro) {
						that.deling = false;
						if (ro.result == "ok") {
							$tr.remove();
							$.simpleAlert("删除成功", "ok", 2000, {
								mode: true,
								callback: isChangeRelease
							});
						} else {
							$.simpleAlert(ro.msg, ro.result);
						}
					}
				});
			},
			onCancel: function () {
				this.onClose();
			},
			onClose: function () {
				that.deling = false;
			}
		});
	},
	release: function () {
		$.confirm({
			title: "提示",
			content: "确定发布设计版" + "？",
			model: true,
			secondaryConfirm: true,
			secondaryConfirmInfo: "建议在非工作时间执行此操作",
			onConfirm: function () {
				parent.versionManager.releaseDesign();
			}
		});
	},
	createDesign: function () {
		var confirmSet = {
			title: "提示",
			model: true,
			onConfirm: function () {
				parent.versionManager.createDesign();
			}
		};
		var content = "该操作将以当前正式版组织数据克隆一个完整副本，";
		if (parent.$(".awsui-iconfont.changeVersion.release").is(":visible")) {
			content += "此操作将<span style='color:red'>覆盖当前设计版[" + parent.$("#designCreateDate").val() + "]的数据</span>";
			confirmSet.secondaryConfirm = true;
			confirmSet.secondaryConfirmInfo = "确定执行此操作";
		} else {
			content += "确定执行此操作？";
		}
		confirmSet.content = content;
		$.confirm(confirmSet);
	}
}