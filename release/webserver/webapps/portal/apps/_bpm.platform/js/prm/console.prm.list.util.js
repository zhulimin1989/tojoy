var DM = {
	init : function() {
		$(window).bind("resize.layout", function() {
			var c = $(".item_list").width();
			var d;
			if($(window).height()!=0){
				d = $(window).height();
			}else{
				d = parent.BM_Main_Height;
			}
			//$(".content_layout").width($(window).width());
			//$(".content_layout").height(d-34);
			if (c < 230 * 3) {
				var a = Math.floor((c - 32 * 3 - 20) / 3);
				$(".icon_item").find("img").css({
					width : a,
					height : a
				});
				$(".icon_item").find(".title").width(a + 1)
			} else {
				$(".icon_item").find("img").css({
					width : "198px",
					height : "198px"
				});
				$(".icon_item").find(".title").width(200)
			}
		});
		$(window).trigger("resize.layout");
		
		$(".file_item").on("click", function() {
			
			var a = $(this);
			$(".btn_operation").css("display", "inline-block");
			//$(".item_list").find(".selected").removeClass("selected");
			//a.toggleClass("selected");
			var b = a.attr("img");
			
			$("#thumb_img").attr("src", b);
			$("#thumb_img").attr("title", 点击查看流程图);
			$("#thumb_img").css("cursor","pointer");
			
			$("#file_info_title").text(a.attr("tit"));
			var c = a.attr("tp");
		});
	},
	getSelected : function() {
		return $(".item_list").find(".selected");
	}
};

$(function() {
	DM.init();
	$(document).mouseup(function (e) {
		//锚点、查询区域、DateZone区域、dialog区
		try {
			if ($("#searchDiv").is(":visible") && $(e.target).parents().find(".select2-results__option").length > 0) {
				return;
			}
			var container = $("#searchDiv,.icon-down-arrow2,#window-mask,.awsui-dialog");
			if (!container.is(e.target) && container.has(e.target).length === 0 && $(e.target).closest("#awsui-combobox-list").length == 0) {
				$("#searchDiv").hide();
			}
		} catch (e) {
		}
	});
});

//窗口大小变化
function resizeWin(){
	$('#content_container').height($(window).height() - $('#content_container').offset().top -40);
}

//只读方式打开表单  查看
function openTaskPage(processInstId, taskInstId, openState, boxType, taskOpenType,opType){
	var url = "./jd?sid=" + $("#sid").val() + "&cmd=CONSOLE_PRM_MAIN_TASKINST_OPEN_FORM_PAGE" + "&processInstId=" + processInstId + "&taskInstId=" + taskInstId + "&openState=" + openState+"&opType="+opType;
	awsui.ajax.request({
		type: "POST",
		url: url,
		dataType: "json",
		ok:function(rs){
			var url = rs.data.url;
			var a = document.createElement('a');
			a.setAttribute('href', url);
			a.setAttribute('target', '_blank');
			a.setAttribute('id', taskInstId);
			// 防止反复添加
			if (!document.getElementById(taskInstId)) {
				document.body.appendChild(a);
			}
			if ($.browser.isFirefox) {
				var evt = document.createEvent("MouseEvents");
				evt.initEvent("click", true, true);
				document.getElementById(taskInstId).dispatchEvent(evt);
			} else {
				a.click()
			}
		},
		err:function(){
		}
	});
}

//查看   获取taskInsId
function getTaskInstId(processInstId){
	awsui.ajax.request({
		type: 'POST',
		url: './jd',
		data: {
			processInstId: processInstId,
			cmd: 'CONSOLE_PRM_MAIN_TASKINST_OPEN_FORM_GET_TASKINSID',
			sid: $("#sid").val()
		},
		ok: function(r) {
			var taskInstId = r.data.taskInstId;
			if(taskInstId!=''){
				openTaskPage(processInstId, taskInstId, '2', 1, '','view');
			}else{
				$.simpleAlert(无可查看任务表单 + "!",'info',1000);
			}
		},
		err: function() {
		}
	});
}
