$(function(){
	init();
});

function init(){
	//$("#storetype").customSelect(convert(properties["storetype"]));
	$("#storepwd").val(convert(properties["storepwd"]));
	$("#storefile").text(convert(properties["storefile"]));
	if (id != "") {
		$(".delete-box").on("click", removefile);
		//$(".up_File").on("click", upfile);
		upfile();
	} else {
		$(".up_File").on("click", function () {
			$.simpleAlert("请先保存配置", "info");
		});
		$(".delete-box").on("click", function () {
			$.simpleAlert("请先保存配置", "info");
		});
	}
	
	if (id == "" || properties["storefile"] == null || properties["storefile"] == "") {
		$(".delete-box").addClass("disable");
	}
	if (id == "") {
		$(".up_File").addClass("disable");
	}
	var storetypeDatas = [];
	var JKS = {id: "JKS", text: "JKS"};
	var PKCS12 = {id: "PKCS12", text: "PKCS12"};
	var JCEKS = {id: "JCEKS", text: "JCEKS"};
	storetypeDatas.push(JKS);
	storetypeDatas.push(PKCS12);
	storetypeDatas.push(JCEKS);
	var opt = {
		width: "100%",
		placeholder: "请选择...",
		data: storetypeDatas
	};
	var storetypeSelect2 = $("#storetype").select2(opt);
	$("#storetype").val(convert(properties["storetype"])).trigger("change");
}

function getProfile() {
	var cf = {
		storetype : $("#storetype").val(),
		storepwd : $("#storepwd").val(),
		storefile : $("#storefile").text()
	};
	return awsui.encode(cf);
}

function removefile(){
	if ($(".delete-box").hasClass("disable")) {
		return;
	}
	var file = $("#storefile").text();
	if (file == "") {
		return;
	}
	$.confirm({
		title : "提示",
		content:"确定要删除吗？",
		onConfirm: function(){
			awsui.ajax.r({
				 type : "POST",
				url : "./jd",
				data : {
					cmd : "CONSOLE_I_CC_REMOVE_KEYSTORE",
					sid : parent.sid,
					id : id
				},
				success : function(r) {
					if (awsui.ajax.ok(r)) {
						$("#storefile").text("");
						$(".delete-box").addClass("disable");
					}
				}
			});
		}
	});
}

function upfile(){
	$(".up_File").upfile({
        sid : parent.sid,
        appId : $("#appId").val(),
        groupValue : "keystore",
        fileValue : id,
        numLimit : 1,
        sizeLimit : 2 * 1024 * 1024,
        filesToFilter : [ [ "证书类型 (*.jks; *.p12;*.pfx;*.jceks)", "*.jks; *.p12;*.pfx;*.jceks" ] ],
        repositoryName : "cc",
        saveFile : function(fileName, fileSize, boItemName, boId, groupValue, fileValue, repositoryName) {
        	$("#storefile").text(fileName);
        	$(".delete-box").removeClass("disable");
        }
    });
}

function isValid(){
	if (!checkInput(["name"], ["名称"])) {
		return false;
	}
	return true;
}

function convert(v) {
	return v == null ? "" : v;
}