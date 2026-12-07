$(function() {
	/* 绑定出发事件 */
	jQuery("#navigationInterval").unbind("click").bind("click", function() {
		var disp = jQuery(".navigationDatepickerDivAws").css("display");
		if (disp == "none") {
			datepickerStartClick = false;
			jQuery("#datepickerStart").addClass("inputSelect");
			jQuery("#datepickerEnd").removeClass("inputSelect");
			var offset = jQuery(this).offset();
			jQuery("div.navigationDatepickerDivAws").css("left", $("#processSearchTable").width() - $(".navigationDatepickerDivAws").width());
			//jQuery("div.navigationDatepickerDivAws").css("left",offset.left + jQuery(this).width() - jQuery(".navigationDatepickerDivAws").width() + config.showLeft);
			// jQuery("div.navigationDatepickerDivAws").css("top", 135);
			jQuery("div.navigationDatepickerDivAws").css("top",jQuery(this).height() + offset.top);
			//TODO 显示日期设置选择位置
			//setDatepickerGroupPosition();
			jQuery(".navigationDatepickerDivAws").show();
			//改变图标
			jQuery("#navigationInterval").find(".report-navigation-time-interval-downarrow").removeClass("report-navigation-icon-downarrow-black-down").addClass("report-navigation-icon-downarrow-black-up");
			setDivTimeOutColse(".navigationDatepickerDivAws");
		} else {
			jQuery(".navigationDatepickerDivAws").hide();
			jQuery("#navigationInterval").find(".report-navigation-time-interval-downarrow").addClass("report-navigation-icon-downarrow-black-down").removeClass("report-navigation-icon-downarrow-black-up");
		}
	});
});