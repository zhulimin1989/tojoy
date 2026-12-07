var jndiW = 0;
var gridKeyProps = [];
$(function() {
	changeNewMode();
	$(de("#cf.mode")).change(changeNewMode);
	initprops();
	var width = $("#diyGrid").parent().width();
	buildGrid("diyGrid", gridData, {
		height: 142, width: width
	}, gridKeyProps);
	$(de("#cf.clazz")).change(describe);
	$(de("#cf.app")).change(describe);
	describe();
	var jmsW = "100%";
	var selectopt = {
		placeholder: "请选择应用",
		data: cfapplist,
		width: jmsW,
	}
	$(de("#cf.app")).select2(selectopt);
	$(de("#cf.app")).val(cfappSelectVal).trigger("change");
	var selectopt = {
		data: cfmodelist,
		width: jmsW,
	}
	$(de("#cf.mode")).select2(selectopt);
	$(de("#cf.mode")).val(cfmodeSelectVal).trigger("change");
	
});

function initprops(){
	if(!isJNDI()){
		describe();
	}
}

function isJNDI(){
	var md = $(de("#cf.mode")).val();
	if (md == "jndi") {
		return true;
	}
	return false;
}

function describe(){
	var clz = $(de("#cf.clazz")).val();
	if (clz == null || clz == "") {
		return;
	}
	
	awsui.ajax.request({
		url : "./jd",
		method : "POST",
		data : {
			sid : parent.sid,
			cmd : "CONSOLE_I_CC_JMS_CF_DESCRIBE",
			appId : $(de("#cf.app")).val(),
			clazz : clz
		},
		ok : function(r) {
			var props = r.data.props;
			gridKeyProps.length = 0;
			$.each(props, function(i, o) {
				gridKeyProps.push(o);
			});
			$.simpleAlert("成功提取属性：" + props.length);
		}
	});
}

function changeNewMode() {
	if (isJNDI()) {
		$(de("#cf.cc.tr,#cf.binding.tr")).show();
		$(de("#cf.clazz.tr,#cf.app.tr")).hide();
		$(".cfcctr,.cfbindingtr").show();
		$(".cfclazztr,.cfapptr").hide();
		var scrollBarW = scrollbarWidth();
		var w = "100%";
		var selectopt = {
			data: jndilist,
			width: w,
		}
		$(de("#cf.cc")).select2(selectopt);
		$(de("#cf.cc")).val(jndiSelectVal).trigger("change");
		
	} else {
		$(de("#cf.cc.tr,#cf.binding.tr")).hide();
		$(de("#cf.clazz.tr,#cf.app.tr")).show();
		$(".cfcctr,.cfbindingtr").hide();
		$(".cfclazztr,.cfapptr").show();
	}
}

function de(s){
	return s.replace(/\./g,"\\.");
}

function getProfile() {
	var json = getFormData($("#frmMain"), ignorePropList);
	json.diyData = getDiyData();
	return awsui.encode(json);
}

function getVal(id) {
	return $(de("#" + id)).val();
}

// 校验方法
function isValid(){
	if(!isJNDI()){
		var clz = $(de("#cf.clazz")).val();
		if (clz == null || clz == "") {
			$.simpleAlert("[工厂类]" + "不允许为空", "info", 1500, {model : true});
			return false;
		}
	}else{
		var jndi = getVal("cf.cc");
		var name = getVal("cf.binding");
		if (jndi == null || jndi == "") {
			$.simpleAlert("[JNDI连接]" + "不允许为空", "info", 1500, {model : true});
			return false;
		}
		if (name == null || name == "") {
			$.simpleAlert("[JNDI名称]" + "不允许为空", "info", 1500, {model : true});
			return false;
		}
	}
	return true;
}