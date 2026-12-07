//初始化方法
$(function(){
	$('.nonepanel').show();
	$("#returnMobileButton").off('click').on('click', function() {
		//window.location.href = window.location.href;
		window.location.href = "./w?sid="+$("#sid").val()+"&cmd=com.actionsoft.apps.workbench_mobile_h5_home_page";
	});
	$("#delegationBtn").off('click').on('click', function () {
		window.location.href = "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.workbench_mobile_h5_delegation_save";
	});
	mui('.mui-tab-item').off('tap').on('tap', 'button', function (e) {
		window.location.href = "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.workbench_mobile_h5_delegation_save";
	});
	getDelegationList();//遍历委托数据
});
//遍历委托列表
function getDelegationList() {
	if(delegationArray && delegationArray.length>0){
		$('.nodata').hide();
		$('#delegationMenu').show();
		for(var i=0;i<delegationArray.length;i++){
			var delegation = delegationArray[i];
			var _item = $('<li class="mui-table-view-cell mui-media" style="padding-right: 15px" delegationName="' + delegation.delegateUser + '" delegationId = "' + delegation.id + '" applicantUser = "' + delegation.applicantUser + '" isActive="' + delegation.isActive + '"></li>');
			var _delete = $('<div class="mui-slider-right mui-disabled"><a class="mui-btn mui-btn-red">删除</a></div>');
			var _item_body = $('<div class="mui-media-body mui-slider-handle"></div>');
			var _item_body_title = $('<p style="white-space: normal;margin-bottom: 5px;font-size:15px;color:#333;" class="mui-ellipsis title unread"><span class="usertitle">代理人：</span><span>' + delegation.delegateUserWW + '</span><span class="fr orage" style="color:#999;">' + delegation.isActive + '</span></p>');
			if(delegation.isActive == "有效"){
				_delete = $('<div class="mui-slider-left mui-disabled"><a class="mui-btn mui-btn-yellow">编辑</a></div><div class="mui-slider-right mui-disabled"><a class="mui-btn mui-btn-red">删除</a></div>');
				_item_body_title = $('<p style="white-space: normal;margin-bottom: 5px;font-size:15px;color:#333;" class="mui-ellipsis title unread"><span class="usertitle">代理人：</span><span>' + delegation.delegateUserWW + '</span><span class="fr orage" style="color:#333;">' + delegation.isActive + '</span></p>');
			}
			var _item_body_content = $('<span class="from-text cls_date">开始于：' + delegation.beginTimeAlias + ' </span><span class="time cls_date">有效期至：' + delegation.endTimeAlias + '</span>');
			_delete.appendTo(_item);
			_item_body.append(_item_body_title).append(_item_body_content);
			_item.append(_item_body);
			$("#delegationMenu").append(_item);
			//单击
			_item.off("tap").on("tap",function(){
				var delegationId = $(this).attr("delegationId");
				var isActive = $(this).attr("isActive");
				var delegationName = $(this).attr("delegationName");
				if(isActive == "有效")
					window.location.href = "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.workbench_mobile_h5_delegation_modifypage&delegationId=" + delegationId + "&delegationName=" + delegationName;
			});
		}
		var btnArray = ['确认', '取消'];
		//左滑删除
		$('#delegationMenu').on('slideleft', '.mui-table-view-cell', function(event) {
			var elem = this;
			mui.confirm('确认删除该条记录？', '提示', btnArray, function(e) {
				if (e.index == 0) {
					var delegationId = $(elem).attr("delegationId");
					if(!delegationId) {
						$.simpleAlert("请选择一条记录数据", "info", 2000);
						return false;
					}
					awsui.ajax.request({
				        type: "POST",
				        url: "./jd",
				        dataType: "json",
				        data: {
				            cmd: "com.actionsoft.apps.workbench_delegation_remove",
				            sid: $("#sid").val(),
				            ids: delegationId
				        },
				        success: function (data) {
				        		elem.parentNode.removeChild(elem);
				        },
				        error:function(data){
				        		$.simpleAlert(data, "info", 2000);
				        }
				    });
				} else {
					setTimeout(function () {
						mui.swipeoutClose(elem);
					}, 0);
				}
			});
		}).on('slideright', '.mui-table-view-cell', function(event) {
			var elem = this;
			mui.confirm('确认编辑该条记录？', '提示', btnArray, function(e) {
				if (e.index == 0) {
					mui.swipeoutClose(elem);
					var delegationId = $(elem).attr("delegationId");
					var isActive = $(elem).attr("isActive");
					var delegationName = $(elem).attr("delegationName");
					if(isActive == "有效")
						$('.nonepanel').hide();
					$("#delegateiframe").attr('src', "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.workbench_mobile_h5_delegation_modifypage&delegationId=" + delegationId + "&delegationName=" + delegationName);
					// window.location.href = "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.workbench_mobile_h5_delegation_modifypage&delegationId=" + delegationId + "&delegationName=" + delegationName;
				} else {
					setTimeout(function() {
						mui.swipeoutClose(elem);
					}, 0);
				}
			});
		});
	} else {
		$('.nodata').show();
		$('#delegationMenu').hide();
	}
	
}
//获取委托状态
function getDelegationState(endTime) {
	var currentTime = getCurrent("yyyy-MM-dd HH:mm:ss");
	var current = stringToDate(currentTime, "yyyy-MM-dd HH:mm:ss");
	endTime = endTime.split("|")[0];
	var end = stringToDate(endTime + " 23:59:59", "yyyy-MM-dd HH:mm:ss");
	if (end.getTime() < current.getTime()) {
		return "失效";
	}
	return "有效";
}

$(document).ready(function () {
	$('.delegatelist').css('max-height', (window.innerHeight - 74) + "px");
	resizeDiv();
	$(window).off("resize.main").on("resize.main", function () {
		resizeDiv();
	});
})
var resizeDiv = function () {
	$('.save_delegate').css("width", window.innerWidth + 'px');
	$('.delegate-frame').css('height', window.innerHeight + 'px');
};