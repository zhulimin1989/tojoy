$(function(){
	init();
	var options = {
			arrow : true,
			width:120,
			height : 30,
			autoHeight:false,
			menuMaxHeight:240
		};
		options.data = resType;
		typeCBB = $("#restype").combobox(options);
		$("#btn_add").click(addRow);
		$(document).delegate(".delete-box", "click", function() {
			$(this).parent().parent().remove();
		});
		
		if (properties["webApi"] !== false) {
			$("#sr1").check("check");
		} else {
			$("#sr2").check("check");
		}
		initSoapVisible();
		$("#sr1").on("ifChanged", function(){
			initSoapVisible();
		});
});

function initSoapVisible(){
	var httpCheck = $("#sr1").prop("checked");
	if(httpCheck){
		$("#st1").text("access_key(访问凭证)");
		$("#st2").text("secret(私钥)");
		$(".ts1").hide();
		$(".umust1,.umust2").addClass("ccrequired");
	}else{
		$("#st1").text("用户名");
		$("#st2").text("密码");
		$(".ts1").show();
		$(".umust1,.umust2").removeClass("ccrequired");
	}
}

function addRow(){
	var o = {
		type : typeCBB.getValue(),
		rule : $("#rule").val(),
		resId : $("#resId").val()
	};
	if (o.type == ""){
		$.simpleAlert("[资源类型]不允为空");
		return;
	}
		if (o.rule == "") {
		$.simpleAlert("[访问规则]不允为空");
		return;
	}
		if (o.resId == "") {
		$.simpleAlert("[资源Id]不允为空");
		return;
	}
	
	insertRow(o);
}

function insertRow(o){
	var s="";
	s+="<tr class='data_tr'>";
	s+="<td>"+ getLabel(o.type, resType) +"</td>";
	s+="<td>" +  getLabel(o.rule, rtype)  + "</td>";
	s+="<td>" + o.resId + "</td>";
	s+="<td align='center'><a class='delete-box' href='#' awsui-qtip='删除' style='margin-right: 0px;'></a></td>";
	s+="</tr>";
	var tr = $(s).appendTo($("#list_tb"));
	tr.data("rules", o);
} 

function getLabel(v, arr) {
	for (var i = 0; i < arr.length; i++) {
		if ($.isArray(arr[i])) {
			if (arr[i][0] == v) {
				return arr[i][1];
			}
		} else {
			if (arr[i].value == v) {
				return arr[i].text;
			}
		}
	}
	return "";
}

function init(){
	var rules = properties.rules;
	if (rules != null && rules.length > 0) {
		for (var i = 0; i < rules.length; i++) {
			insertRow(rules[i]);
		}
	}
	
	$("#ut").val(convert(properties["ut"]));
	$("#ut_pwd").val(convert(properties["ut_pwd"]));
	$("#alias").val(convert(properties["alias"]));
	$("#keypass").val(convert(properties["keypass"]));
	$("#idAdministrator").val(convert(properties["idAdministrator"]));
}

function getProfile() {
	var datas = [];
	$(".data_tr").each(function() {
		datas.push($(this).data("rules"));
	});
	var cf = {
		ut_pwd : $("#ut_pwd").val(),
		ut : $("#ut").val(),
		idAdministrator : $("#idAdministrator").val(),
		alias : $("#alias").val(),
		keypass : $("#keypass").val(),
		webApi:$("#sr1").prop("checked"),
		rules : datas
	};
	if ( $("#name").val()== "") {
		$.simpleAlert("[名称]不允许为空");
		return "";
	};
	if (cf.ut == "" && cf.alias == "") {
		$.simpleAlert("[用户名]或[私钥别名]至少需要一个");
		return "";
	};
	if (cf.ut_pwd == "" && cf.keypass == "") {
		$.simpleAlert("[密码]至少需要一个");
		return "";
	};
	return awsui.encode(cf);
}

function isValid(){
	return true;
}

function convert(v) {
	return v == null ? "" : v;
}