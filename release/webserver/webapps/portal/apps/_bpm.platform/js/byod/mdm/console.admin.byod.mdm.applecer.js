var iscert=false;//判断是否已有证书
$(document).ready(function(){
	
	//删除
	$("#delete-cer").off('click').on('click', function(e){
		deleteCer();
		return false;
	});
	
	//判断是否已有证书页面
	if(iscert=="true"){
		$(".cerinfo").show();
		$(".cer-div").hide();
		result = awsui.decode(result);
		var subject = result.data.data.subject;
		var issuer = result.data.data.issuer;
		var fromDate = result.data.data.fromDate;
		var toDate = result.data.data.toDate;
		var fingerprint = result.data.data.fingerprint;
		$("#certopics").text(subject);
		$("#certheissuerinfo").text(issuer);
		$("#ceravailabilitydate").text(fromDate);
		$("#cerexpirationdate").text(toDate);
		$("#cerfingerprint").text(fingerprint);
		$("#cerappleid").text(appleId);
		//判断是否是创建
		if(isCreate=="true"){
			$("#upload-newcer").hide();
			$("#renew-cer").show();
		}else{
			$("#upload-newcer").show();
			$("#renew-cer").hide();
		}
		if(expires < 0){
			$("#expireWarning").text("警告：MDM推送通知服务证书已过期！");
			$("#certDiv").addClass("expire-warning");
		} else if(expires <= 30){
			$("#certDiv").addClass("expire-warning");
			$("#expireWarning").text("警告：MDM推送通知服务证书即将于"+expires+"天后过期!");
		}
	}else{
		$(".cerinfo").hide();
		$(".cer-div").show();
	}
	//创建新证书按钮
	$("#create-cer").off('click').on('click', function(e){
		//wizard首页（创建新证书时创建页面显示）
		$("#create-new-cer-firstitem").addClass("awsui-wizard-content-item");
		$("#create-new-cer-first").show();
		$("#renew-cer-first").hide();
		//wizard弹出之前，生成APN_PLIST.xml文件
		createAPN_PLIST("");
		createNewCer();
	});
	//上传已有证书按钮
	$("#upload-newcer,#upload-cer").off('click').on('click', function(e){
		//wizard首页（上传已有证书时创建页面不显示）
		$("#create-new-cer-firstitem").removeClass("awsui-wizard-content-item");
		$("#create-new-cer-first").hide();
		uploadCer();
		return false;
	});
	//续订
	$("#renew-cer").off('click').on('click', function(e){
		//wizard首页（创建新证书时创建页面显示）
		$("#create-new-cer-firstitem").addClass("awsui-wizard-content-item");
		$("#create-new-cer-first").hide();
		$("#renew-cer-first").show();
		//wizard弹出之前，生成APN_PLIST.xml文件
		createAPN_PLIST("xd");
		reNewCer();
		return false;
	});
	//上传文件
	uploadfile();
});	

//生成APN_PLIST.xml文件
function createAPN_PLIST(xd){
	$("#apnplist").attr("href","");
	var url ='./w?sid=' + sid + '&cmd=CONSOLE_BYOD_MDM_CERTIFICATE_CREATEPLIST';
	var params={
		xd:xd
	};
	awsui.ajax.post(url, params, function(responseObject) {
			if(responseObject.result=="ok"){
				var url = responseObject.data.data;
				if(xd=="xd"){
					$("#apnplistxd").attr("href",url);
				}else{
					$("#apnplist").attr("href",url);
				}
				
			}
	},'json');
}

var options;
//创建新证书方法
function createNewCer(){
	var pwd = getUUID();
	$("#cer-file").val("");
	$("#appleid").val("");
	 options = {
		width:820,
		animate:true,
		height:390,
		items:[
			{title:"创建证书",des:""},//访问苹果官网创建MDM推送通知服务证书
			{title:"上传证书",des:""},
			//{title:"设置证书密码",des:""},
			{title:"完成",des:""}
		],
		onNext:function(options){
			if(options.currentStep == 1){
				var filename = $("#cer-file").val();
				if(filename.trim()==""){
					$.simpleAlert("[推送通知服务证书]不允许为空", "info", 2000, {
					model : true
				});
		  		return false;
				}
			    var appleId = $("#appleid").val();
			    createP12(pwd,filename,appleId,"create");
			}
			return true;
		},
		onPrev:function(options){
			return true;
		},
		onFinish:function(options){
			var filename = $("#cer-file").val();
			var appleid = $("#appleid").val();
			var flag = "create";
			var xd = "0";
			var url ='./w?sid=' + sid + '&cmd=CONSOLE_BYOD_MDM_CERTIFICATE_MANAGEMENT_SAVE';
			var params={
				filename:filename,
		    	appleid:appleid,
		    	pwd:pwd,
		    	flag:flag,
		    	xd:xd
		    };
			awsui.ajax.post(url, params, function(responseObject) {
				if(responseObject.result=="ok"){
					$("#wizard-dig").dialog("close");
					$(".cer-div").hide();
					$(".cerinfo").show();
					$("#upload-newcer").hide();
					$("#renew-cer").show();
					var subject = cerdata.subject;
					var issuer = cerdata.issuer;
					var fromDate = cerdata.fromDate;
					var toDate = cerdata.toDate;
					var fingerprint = cerdata.fingerprint;
					$("#certopics").text(subject);
					$("#certheissuerinfo").text(issuer);
					$("#ceravailabilitydate").text(fromDate);
					$("#cerexpirationdate").text(toDate);
					$("#cerfingerprint").text(fingerprint);
					$("#cerappleid").text(appleid);
				}
			},'json');
			return true;
		}
	};
	$("#awsui-wizard").wizard("destroy");
	$("#awsui-wizard").wizard(options);
	$("#wizard-dig").dialog();
}	
//续订
function reNewCer(){
	var pwd = getUUID();
	$("#cer-file").val("");
	$("#appleidspan").text(appleId);
	$("#appleid").val(appleId);
	//$("#cer-repwd").val(pwd);
	//$("#cer-pwd").val(pwd);
	 options = {
		width:820,
		animate:true,
		height:390,
		items:[
			{title:"更新证书",des:""},//访问苹果官网更新MDM推送通知服务证书
			{title:"上传证书",des:""},
			//{title:"设置证书密码",des:""},
			{title:"完成",des:""}
		],
		onNext:function(options){
			if(options.currentStep == 1){
				var filename = $("#cer-file").val();
				if(filename.trim()==""){
					$.simpleAlert("[推送通知服务证书]不允许为空", "info", 2000, {
						model : true
					});
			  		return false;
				}
			    var appleId = $("#appleid").val();
			    createP12(pwd,filename,appleId,"xd");
		   }
			return true;
		},
		onPrev:function(options){
			return true;
		},
		onFinish:function(options){
			var filename = $("#cer-file").val();
			var appleid = $("#appleid").val();
			var flag = "create";
			var xd = "1";
			var url ='./w?sid=' + sid + '&cmd=CONSOLE_BYOD_MDM_CERTIFICATE_MANAGEMENT_SAVE';
			var params={
				filename:filename,
		    	appleid:appleid,
		    	pwd:pwd,
		    	flag:flag,
		    	xd:xd
		    };
			awsui.ajax.post(url, params, function(responseObject) {
				if(responseObject.result=="ok"){
					$("#wizard-dig").dialog("close");
					$(".cer-div").hide();
					$(".cerinfo").show();
					$("#upload-newcer").hide();
					$("#renew-cer").show();
					var subject = cerdata.subject;
					var issuer = cerdata.issuer;
					var fromDate = cerdata.fromDate;
					var toDate = cerdata.toDate;
					var fingerprint = cerdata.fingerprint;
					$("#certopics").text(subject);
					$("#certheissuerinfo").text(issuer);
					$("#ceravailabilitydate").text(fromDate);
					$("#cerexpirationdate").text(toDate);
					$("#cerfingerprint").text(fingerprint);
					$("#cerappleid").text(appleid);
				}
			},'json');
			return true;
		}
	};
	$("#awsui-wizard").wizard("destroy");
	$("#awsui-wizard").wizard(options);
	$("#wizard-dig").dialog();
}
//上传已有证书
function uploadCer(){
	var pwd = getUUID();
	 options = {
		width:820,
		animate:true,
		height:500,
		items:[
			{title:"上传证书",des:"请上传您已有的推送通知服务证书"},
			//{title:"设置证书密码",des:"请设置APNS证书密码"},
			{title:"完成",des:""}
		],
		onNext:function(options){
			if(options.currentStep == 0){
				var filename = $("#cer-file").val();
				if(filename.trim()==""){
					$.simpleAlert("[推送通知服务证书]不允许为空", "info", 2000, {
					model : true
				});
		  		return false;
				}
			   var appleId = $("#appleid").val();
			   createP12(pwd,filename,appleId,"upload");
		   }
			return true;
		},
		onPrev:function(options){
			return true;
		},
		onFinish:function(options){
			var filename = $("#cer-file").val();//上传的证书名称
			var appleid = $("#appleid").val(); //填写的AppleId
			var flag = "upload";                      //　　　标记：上传已有证书
			var xd = "0";//是否续订　１是　０否　传参给loadConfig
			var url ='./w?sid=' + sid + '&cmd=CONSOLE_BYOD_MDM_CERTIFICATE_MANAGEMENT_SAVE';
			var params={
				filename:filename,
		    	appleid:appleid,
		    	pwd:pwd,
		    	flag:flag,
		    	xd:xd
		    };
			awsui.ajax.post(url, params, function(responseObject) {
				if(responseObject.result=="ok"){
					$("#wizard-dig").dialog("close");
					$(".cer-div").hide();
					$(".cerinfo").show();
					$("#upload-newcer").show();
					$("#renew-cer").hide();
					var subject = cerdata.subject;
					var issuer = cerdata.issuer;
					var fromDate = cerdata.fromDate;
					var toDate = cerdata.toDate;
					var fingerprint = cerdata.fingerprint;
					$("#certopics").text(subject);
					$("#certheissuerinfo").text(issuer);
					$("#ceravailabilitydate").text(fromDate);
					$("#cerexpirationdate").text(toDate);
					$("#cerfingerprint").text(fingerprint);
					$("#cerappleid").text(appleid);
				}
			},'json');
			return true;
		}
	};
	$("#awsui-wizard").wizard("destroy");
	$("#awsui-wizard").wizard(options);
	$("#wizard-dig").dialog();
}

//上传文件。上传到tmp临时目录下
function uploadfile(){
	$("#cer-attachment").upfile({
	    sid: sid,
	    appId: "_bpm.platform",
	    groupValue: "mobile",
	    fileValue: "cert",
	    numLimit : 1,
	    repositoryName: "tmp",
	    add:function(e,data){//操作前回调函数
	    	var name = data.files[0].name;
    	 	var fileIndex = name.match(/\.([^\.]+)$/)[1];
			if (fileIndex!="pem") {
					$.simpleAlert("请上传.pem文件", "info", 2000);
					return false;
			}
		},
	    done : function(e, data) {
	    	if (data['result']['data']['result'] == 'ok') {
	    		$.simpleAlert("上传成功", 'ok', 1000);
		    	var fileName = data['result']['files']['name'];
		    	$("#cer-file").val(decodeURI(fileName));
	    	}
	    }
	});
}

//说明
function APNsInstruction(flag){
	var newWindow=window.open("说明","_blank");
    var imgDiv = "";
    if(flag=='create'){
	  	imgDiv = '<div style="width:100%;"><div style="width:100%;"><img style="width:100%;" src="../apps/_bpm.platform/img/byod/mdm/apple_instruction.jpg"></div></div>';
    }else{
    	imgDiv =  '<div style="width:100%;"><div style="width:100%;"><img style="width:100%;" src="../apps/_bpm.platform/img/byod/mdm/xd.jpg"></div></div>';
    }
    newWindow.document.write(imgDiv);
}

//生成P12文件
var cerdata;
function createP12(pwd,mdmCertPemName,appleId,flag){//flag:create创建　xd续订　upload上传已有证书
	var url ='./w?sid=' + sid + '&cmd=CONSOLE_BYOD_MDM_CERTIFICATE_CREATEP12';
	var params={
    	pwd:pwd,
    	mdmCertPemName:mdmCertPemName,
    	flag:flag
    };
	awsui.ajax.post(url, params, function(responseObject) {
		var data = responseObject.data.data;
		cerdata = data;
		var subject = cerdata.subject;
		var issuer = cerdata.issuer;
		var fromDate = cerdata.fromDate;
		var toDate = cerdata.toDate;
		var fingerprint = cerdata.fingerprint;
		$("#cer-topics").text(subject);
		$("#cer-theissuerinfo").text(issuer);
		$("#cer-availabilitydate").text(fromDate);
		$("#cer-expirationdate").text(toDate);
		$("#cer-fingerprint").text(fingerprint);
		$("#cer-appleid").text(appleId);
	},'json');
}
//删除证书
function deleteCer(){
	$("#textMes").html("重要提示！删除此证书将导致AWS PaaS失去对所有已注册iOS设备的管理。此操作无法撤销，所有已注册的iOS设备必须重新注册才能被管理。您确定删除此证书吗？");
		$("#confirmDialog").dialog({
			title:"提示",
			buttons:[
					{
						text:'确定',
						cls:"blue",
						handler:function(){
							var url ='./w?sid=' + sid + '&cmd=CONSOLE_BYOD_MDM_CERTIFICATE_DELETE';
							var params={};
							awsui.ajax.post(url, params, function(responseObject) {
								if(responseObject.result=="ok"){
									$.simpleAlert("删除成功","ok",1000);
									$(".cerinfo").hide();
									$(".cer-div").show();
								}
							},'json');
							$("#confirmDialog").dialog("close");
						}
					},
					{
						text:'取消',
						handler:function(){
							$("#confirmDialog").dialog("close");
						}
					}
				],
				buttonAlign:"center"
		});
}

function getUUID(){
	uuid=Math.uuidFast().toLowerCase();
	return uuid;
}