var logSize = 1000;
var ccId;
var totalCcSize;

function getCcLogData(id) {
	ccId = id;
	loadCcLogData(0, logSize);
}

function loadCcLogData(start, size, moreFlag) {
	if (moreFlag == undefined && moreFlag == null) {
		$.simpleAlert("正在加载，请稍候...", "loading", 2000);
	}
	var url = './jd?sid=' + sid + '&cmd=CONSOLE_I_CC_LOGJSON&t=' + Math.random();
	var params = {
		"start": start,
		"size": size,
		"ccId": ccId
	};
	awsui.ajax.post(url, params, function (responseObject) {
		if (moreFlag == undefined && moreFlag == null) {
			$.simpleAlert("close");
		}
		if (responseObject['result'] == 'ok') {
			//ajax请求
			var logList = responseObject["data"]["root"];
			totalCcSize = responseObject["data"]["totalRecords"];
			if (logList.length > 0) {
				renderCCLogData(logList, start, size);
			} else {
				if ($("#cclog-tab-content").find(".service-timeline-item").length > 0) {
					if ($("#cclog-tab-content").find(".ccloglist_load_more").length > 0) {
						$("#cclog-tab-content").find(".ccloglist_load_more").unbind("mouseenter");
						$("#cclog-tab-content").find(".ccloglist_load_more").addClass("ccloglist_showall_cls").html("已显示全部");
						$("#cclog-tab-content").find(".ccloglist_showall_cls").removeClass("ccloglist_load_more");
					}
				} else {
					ccLogNoData();
				}
			}
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function ccLogNoData() {
	$("#cclog-tab-content").empty();
	var nodatahtml = "";
	nodatahtml += '<div class="awsui-message-page">';
	nodatahtml += '<div class="content">';
	nodatahtml += '<span class="icon" message-type="no_content"></span>';
	nodatahtml += '<span class="title">无数据</span>';
	nodatahtml += '</div>';
	nodatahtml += '</div>';
	$("#cclog-tab-content").append(nodatahtml);
	var logContentHeight = $(window).height() - $("#cclog-tab-content").offset().top;
	$("#cclog-tab-content").css("height", logContentHeight + "px");
	awsuiMessagePage();
}

function renderCCLogData(logList, start, size) {
	if ((start == undefined || start == "" || start == "0") && logList.length == 0) {
		ccLogNoData();
	}
	//$(".cclog-list-panel").empty();
	var html = "";
	html += '<ul style="padding-left:20px;">';
	if (logList.length > 0) {
		for (var i = 0; i < logList.length; i++) {
			var logInfo = logList[i];
			var info = logInfo.info;
			var info = logInfo.info;
			var rdate = logInfo.rdate;
			var type = logInfo.type;
			var status = logInfo.status;
			var name = logInfo.ccName;
			var translateTriggerRule = logInfo.translateTriggerRule;
			var instName = logInfo.instName;
			var ccType = logInfo.ccType;
			html += '<li class="service-timeline-item">';
			html += '	<i class="service-timeline-axis">';
			if (status != "7" && status != "9") {
				html += '	 <i class="awsui-iconfont logokicon">&#xe6d5;</i>';
			} else {
				html += '	 <i class="awsui-iconfont logerroricon">&#xe6d5;</i>';
			}
			html += '	</i> ';
			html += '	<div class="service-timeline-content service-text">';
			html += '	 <h3 class="service-timeline-title">' + rdate + '  CC：' + name + '<div class="translate-trigger-rule-cls">' + ccType + '</div> ';
			if (instName != "") {
				html += '	 <div class="instname-cls">' + instName + '</div>';
			}
			html += '	 </h3>';
			info = htmlEscape(info);
			html += '      <p style="font-size:11px;" class="cclogdesc">' + info + '</p> ';
			html += '    </div>';
			html += '</li>';
		}
	}
	html += '</ul>';
	//加载更多
	if ($(".ccloglist_load_more").length == 0) {
		$("#cclog-tab-content").append(html);
		var loadMoreHtml = "<div class='ccloglist_load_more'>加载更多</div>";
		$("#cclog-tab-content").append(loadMoreHtml);
		//load more event
		$(".ccloglist_load_more").mouseenter(function () {
			//hover时loading效果
			$(".ccloglist_load_more").html("<img src='../commons/img/waiting.gif' style='width:24px;'>");
			setTimeout(function () {
				start = start + size;
				loadCcLogData(start, size, "1");
			}, 1000);
		});
	} else {
		$("#cclog-tab-content").find(".ccloglist_load_more").html("加载更多");
		$(".ccloglist_load_more").before(html);
	}
	var logContentHeight = $(window).height() - $("#cclog-tab-content").offset().top;
	$("#cclog-tab-content").css("height", logContentHeight + "px");
	$('.service-timeline-item a').each(function () {
		var thisHref = $(this).attr('href');
		if (thisHref != undefined) {
			$(this).attr('target', "_blank");
		}
	});
}
