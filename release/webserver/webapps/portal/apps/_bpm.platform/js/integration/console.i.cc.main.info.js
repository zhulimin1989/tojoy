var sid;
$(document).ready(function () {
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		$(".cc-dbtestbtn,.ccsavebtn,#addRecord,#deleteRecord,.up_File,.delete-box,.resourceviewbtn,.testbtn,.cfapptd a").remove();
	}
	sid = parent.sid;
	initCcInfoEvent();
	registerPanelScroll();
});

function initCcInfoEvent() {
	//保存事件
	$(".ccsavebtn").off("click").on("click", function () {
		saveCCStore();
	});
	//取消事件
	$(".cccancelbtn").off("click").on("click", function () {
		var that = parent;
		var w = $(window.parent.window).width();
		that.$(".awsui-sidebar").animate({
			'right': '-' + w + 'px'
		}, 1000);
		that.$.mask("close");
	});
	//测试事件
	$(".cctestbtn").off("click").on("click", function () {
		testConnect();
	});
}

function saveCCStore() {
	saveCCPage(window, function (r, oid) {
		//保存成功后的事件处理，比如 新建后刷新sidebar页面和列表
		//保存成功后， 新建时 打开tab  修改时直接刷新吧
		var that = parent;
		var rightContentFrames = window.top.$("#frmMain").find(".content-right-content-frames[tit=cc]");
		that = rightContentFrames[0].contentWindow;
		that.loadCcDataList("refresh");
	});
}

function testConnect() {
	awsui.ajax.request({
		url: './jd',
		loading: true,
		method: 'POST',
		data: {
			sid: parent.document.getElementById("sid").value,
			cmd: 'CONSOLE_I_CC_DESIGN_TESTCONNECT',
			type: $("#type").val(),
			id: $("#id").val(),
			profile: getProfile()
		}
	})
}

function registerPanelScroll() {
	var contentH = $(window).height() - $(".cc-info-main-panel").offset().top - $(".cc-info-botton-toolbar").height();
	$(".cc-info-main-panel").height(contentH);
}

function getCcRelationData() {
	$.simpleAlert("正在查询，请稍候...", "loading", 2000);
	var ccId = $("#id").val();
	var params = {"ccId": ccId};
	var url = './jd?sid=' + parent.sid + '&cmd=CONSOLE_I_CC_GET_RELATION&t=' + Math.random();
	awsui.ajax.post(url, params, function (responseObject) {
		$.simpleAlert("close");
		if (responseObject['result'] == 'ok') {
			//ajax请求
			var modelResultList = responseObject.data.modelResultList;
			renderCcRelation(modelResultList);
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function renderCcRelation(modelResultList) {
	var contentH = $(window).height() - $("#ccrelation-tab-content").offset().top;
	$("#ccrelation-tab-content").height(contentH);
	$("#ccrelation-tab-content").empty();
	if (modelResultList.length > 0) {
		var html = "";
		//html += '<ul class="relation-list-header" style="margin-top:10px;"><li class="w10">所属应用</li><li class="w10">模型类型</li><li class="w20">模型名称</li><li class="w20">类型</li><li class="w20">名称</li><li class="w20">描述</li></ul>';
		html += '<ul class="ccrelation-list-header" style="margin-top:10px;"><li class="cc-w100 leftalign">以下列表为关联该连接服务的业务模型：</li></ul>';
		html += '<div class="relation-list" style="height: auto;">';
		for (var i = 0; i < modelResultList.length; i++) {
			var info = modelResultList[i];
			var relationDesc = info["relationDesc"];
			html += '<ul class="ccrelation-list-row" rowid="' + info["id"] + '">';
			html += '<li class="cc-w100 leftalign">' + relationDesc + '</li>';
			html += '</ul>';
		}
		/*
		for (var i = 0; i < modelResultList.length; i++) {
			var info = modelResultList[i];
			html += '<ul class="relation-list-row" rowid="' + info["id"] + '">';
			html += '<li class="w10 centeralign" awsui-qtip="' + info["appid"] + '">' + info["appname"] + '</li>';
			html += '<li class="w10 centeralign">' + info["modeltype"] + '</li>';
			if (info["grouptype"] == "BO") {
				html += '<li class="w20 leftalign" awsui-qtip="' + info["modelname"] + '">' + info["modelname"] + '</li>';
			} else {
				html += '<li class="w20 leftalign">' + info["modelname"] + '</li>';
			}
			html += '<li class="w20 centeralign">' + info["type"] + '</li>';
			html += '<li class="w20 leftalign">' + info["name"] + '</li>';
			html += '<li class="w20 leftalign">' + info["desc"] + '</li>';
			html += '</ul>';
		}
		*/
		html += '</div>';
		$("#ccrelation-tab-content").append(html);
	} else {
		relationNoData();
	}
}

function relationNoData() {
	$("#ccrelation-tab-content").empty();
	var nodatahtml = "";
	nodatahtml += '<div class="awsui-message-page">';
	nodatahtml += '<div class="content">';
	nodatahtml += '<span class="icon" message-type="no_content"></span>';
	nodatahtml += '<span class="title">暂无关联数据</span>';
	nodatahtml += '</div>';
	nodatahtml += '</div>';
	$("#ccrelation-tab-content").append(nodatahtml);
	awsuiMessagePage();
}