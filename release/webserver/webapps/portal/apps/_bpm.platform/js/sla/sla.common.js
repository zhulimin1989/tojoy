var charts2Connect = {};

var attr = {};
function initAlarmEvt(){
	$("#evt-list-header td").click(function(){
		if($(this).hasClass("evt-current")){
			return;
		}
		$("#evt-list-header td").addClass("font-style").removeClass("evt-current");
		$(this).addClass("evt-current").removeClass("font-style");
		var type = "alarm_evt_" + NAV_NOW + ":" + $("#evt-list-header .evt-current").attr("typeId");
		attr.lev = type;
		if (NAV_NOW == 'Realtime') {
			type = "alarm_evt_" + $(".evt-tb .evt-current").attr("typeId");
			attr.lev = $(".evt-tb .evt-current").attr("typeId");
		}
		
		var o = {
		    url : "./jd",
		    method : "POST",
		    data : {
		    	type : type,
		    	sid : $("#sid").val(),
				cmd : 'CONSOLE_SLA_JSON_MVCRESOURCE'
		    },
		    ok : function(r) {
		    	setAlarmEvent(r, $("#evt-list"));
		    }
		};
		ajaxReq(o);
	});
}

function setAlarmEvent(r, jq){
	r.data.push("<tr style='border-bottom: 0;'><td colspan='2' align='right'><span style='background-color: #009688;' class=\"evt-type evt-type-more\" onclick='$(\"#nav_warn\").click();return false;'>更多</span></td></tr>");
	jq.html(r.data.join(''));
}

function setConnect(objAll, group) {
	var initReady = true;
	var obj = {};
	$.each(group, function(index, value) {
		if (objAll[value] == null) {
			initReady = false;
			return false;
		} else {
			obj[value] = objAll[value];
		}
	});
	if (!initReady) {
		return;
	}

	for ( var key in obj) {
		if (obj.hasOwnProperty(key)) {
			var from = obj[key];
			var connectTarget = [];
			for ( var at in obj) {
				if (obj.hasOwnProperty(at) && key != at) {
					connectTarget.push(obj[at]);
				}
			}
			from.connect(connectTarget);
		}
	}
}

function initEvt() {
	$("[typeId='err']").removeClass("evt-current").click();
}

function ftTimesTip(c, unit) {
	return c + "/" + unit;
}

function openStactTraceInfo(info){
	if ($.isArray(info)) {
		info = info.join("\n");
	}
	$.simpleAlert(info, "info", "no");
}

function changeCluster(o){
	reloadHome();
}

function reloadHome(){
	var url = "./w?cmd=CONSOLE_SLA_HOME&sid=" + $("#sid").val();
	var inst = $("#SEL-InstId").val();
	if (inst != null && inst != "") {
		url += "&BPMInstanceName=" + encodeURIComponent(inst);
	}
	url += "&menu=" + NAV_NOW;
	window.location = url;
}

function ajaxReq(o){
	var inst = $("#SEL-InstId").val();
	if (inst != null && inst != "" && (o.data.BPMInstanceName == null || o.data.BPMInstanceName == "")) {
		o.data.BPMInstanceName = inst;
	}
	awsui.ajax.request(o);
}

function openDetail(id, that){
	$(that).find(".noreadStyle").removeClass("noreadStyle");
	var dlg = FrmDialog.open({
	   title : "详细说明",
	   width : $(window).width() * 0.7,
	   height : 560,
	   model: true,
	   url : "./w?sid="+$("#sid").val()+"&cmd=CONSOLE_SLA_ALARM&id="+id+"&type=",
	   data : {},
	   id : "SLAId"
	 });
}

function initNav(){
	$("#nav").height($(document).height() - 12);
	$(".nav-margin,.nav_type2").addClass("font-style");
	$("#"+NAV_NOW).addClass("nav-hover").find(".nav-margin").removeClass("font-style");
	$(".nav_type2").hover(function(){
		$(this).addClass("nav-hover").removeClass("font-style");
	},function(){
		if ($(this).attr("id") == NAV_NOW) {
			return;
		}
		$(this).removeClass("nav-hover").addClass("font-style");
	});

	var actFun = function() {
		var v = $("#nav-div").is(':visible');
		$("#nav").css("z-index", v ? 0 : 10000);
		$("#nav-div").css("top", v ? -1000 : 0);
		$("#nav-div")[v ? "hide" : "show"]();
	};
	$("#hover-handler").click(actFun);
	$("#hover-handler").hover(actFun, function() {
	});
	$("#nav-div").hover(function() {
	}, function() {
		actFun();
	});
	$(".nav_type1").hover(function(){
		$(this).addClass("nav-hover").find(".nav-margin").removeClass("font-style");
	},function(){
		if ($(this).attr("id") == NAV_NOW) {
			return;
		}
		$(this).removeClass("nav-hover").find(".nav-margin").addClass("font-style");
	});
	$(".nav_type1,.nav_type2").click(function() {
		var url = "./w?cmd=CONSOLE_SLA_HOME&sid=" + $("#sid").val() + "&menu=" + $(this).attr("id") + "&attr=" + encodeURIComponent(awsui.encode(attr));
		window.location = url;
	});
}

function reqFullscreen(that) {
	if (document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement) {
		$.simpleAlert(当前已为全屏状态 + "。", "info", 2000);
		return;
	}
	if (document.documentElement.requestFullscreen) {
		document.documentElement.requestFullscreen();
	} else if (document.documentElement.msRequestFullscreen) {
		document.documentElement.msRequestFullscreen();
	} else if (document.documentElement.mozRequestFullScreen) {
		document.documentElement.mozRequestFullScreen();
	} else if (document.documentElement.webkitRequestFullscreen) {
		document.documentElement.webkitRequestFullscreen(Element.ALLOW_KEYBOARD_INPUT);
	} else {
		$.simpleAlert(当前已为全屏状态 + "。", "info", 2000);
		return;
	}
}

function jqEscapDot(s){
	return s.replace(/\./,"\\.");
}