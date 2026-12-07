 var warningpagesize=20;//每页显示的条数
 var warningcount;
 var warningpagenow = 0;//当前页
var pageNumGlobal = 0;// 分页-总页数
var isUpdate = false;
var trustedservernum = 0;//可信服务器通用名称ｉｎｄｅｘ
var policyId = "";
$(document).ready(function() {
    $(window).resize(function() {
        $('#mainDiv').height($(window).height()-10);
        $('#contentDiv').height($('#mainDiv').height());
        $('#navDiv').height($('#contentDiv').height()-18);
        $('#listContentDiv').height($('#contentDiv').height()-12);
        $('#listContentDiv').width($('#contentDiv').width() - $('#navDiv').width() - 48);
        if(navIndex == '2'){
            $('#listDiv').height($('#listContentDiv').height()-115);
             $('#listContentDiv').width($('#contentDiv').width() - $('#navDiv').width() - 44);
        }else if(navIndex == '3'){
            $('#listDiv').height($('#listContentDiv').height()-130);
             $('#listContentDiv').width($('#contentDiv').width() - $('#navDiv').width() - 49);
        }
    });
    $(window).trigger('resize');

    //绑定导航click
    $('#navDiv div').bind('click', function() {
        var paramObj = {};
        paramObj.navIndex = $(this).attr('navIndex');
        paramObj.mesPage=1;
        var src = './w?sid=' + encodeURIComponent($('#sid').val()) + '&cmd=CONSOLE_BYOD_MDM_SAFETY_WARNING' + '&param=' + encodeURIComponent(awsui.encode(paramObj));
        window.location.href = src;
        
    });
    //初始化导航选中状态
    $('#navDiv div').each(function(){
        if($(this).attr('navIndex')==navIndex){
            $(this).addClass('active').siblings().removeClass('active');
        }
    });
	setTimeout(function(){
		if($("div[class='nav active']").attr('navIndex')==2){
    		var appIdAndlogId=$("#appIdandLogId").val();
    		if(appIdAndlogId){
    			$("#errorinfo").remove();
    			$("#imcenter").remove();
    			SafetyWarning.setRead(appIdAndlogId);    			
    		}
	     }	
	},500);
	
	//添加隔行变色
	BYODUtil.changeTableColor("innerTable");
	BYODUtil.changeTableColor("innerTableInfo");
	$("body").css("height",$("#mainDiv").height());
	//设备状态下拉框改变事件
	$('#select_devicestatus').on("change",function(){
        SafetyWarning.searchJob();
    });
    //警告类型下拉框改变事件
    $('#select_warningtype').on("change",function(){
        SafetyWarning.searchJob();
    });
    //事件状态下拉框改变事件
    $('#select_eventStatus').on("change",function(){
        SafetyWarning.searchJob();
    });
    SafetyWarning.loadSearchPage_(-1,-1,-1,1,0,warningpagesize);
   
    /**策略配置部分**/
  	strategyConfiguration.loadpolicylist();
    //添加按钮事件
    strategyConfiguration.add();
    //搜索
    strategyConfiguration.search();
    //Tab页签
	strategyConfiguration.easyTabInit("easy-tab","easy-content");
	strategyConfiguration.initcascade();
	//密码
	strategyConfiguration.initpwdtab();
	
	//Number Box
	//strategyConfiguration.initNum();
	//是否修改
	strategyConfiguration.changeValue();
});
var PageUtil={
	//查询警告列表加载分页功能
	loadSearchPage:function(deviceStatus,warningType,eventStatus,warningpagenow){
		pageNumGlobal =  Math.ceil(warningcount / warningpagesize);
		$("#Pagination").pagination(warningcount, {
		    pageLimit:warningpagesize,
		    showItem:5,
		    ellipseCount:0,
		    currentPage:warningpagenow,
		    linkTo:"javascript:void(0);",
		    callback:function(pageNum, start, dom){
		       warningpagenow = pageNum > pageNumGlobal ? 0 : pageNum-1;
			  	SafetyWarning.loadSearchPage_(deviceStatus,warningType,eventStatus,start,warningpagenow,warningpagesize);
		    }
		});
	}
};
var SafetyWarning = {
	skip:function(i,appId,appName,warnId,type){
		if (i == 1) {
			if (type == undefined) {
				type = "tz";
			}
			var obj = {};
			obj.name = type;
			obj.appId = appId;
			obj.appName = escape(appName);
			obj.warnId = warnId;
			var js = JSON.stringify(obj);
			parent.$("div[tit=obj_0dbec2b0de7444d38a5df06fd11d82a8]").attr("param", js);
			var obj=$(parent.$("div[tit='obj_fead799c3a08838560a233464bfd0482'] .content-left-item-children div").get(i));
			parent.content.redirect(obj.attr("tit"),obj.attr("ptit"),obj,true);
		} else {
			var obj=$(parent.$("div[tit='obj_fead799c3a08838560a233464bfd0482'] .content-left-item-children div").get(i));
			parent.content.redirect(obj.attr("tit"),obj.attr("ptit"),obj);
		}
	},
	//跳转到应用安装界面
	skipAppInstall:function(){
		SafetyWarning.skip(2);
	},
	//查看和管理应用授权许可
	viewAndManageApplicationLicense:function(){
		SafetyWarning.skip(7);
	},
	searchJob:function (){
   		var select_devicestatus = $("#select_devicestatus").val();
		var select_warningtype =$("#select_warningtype").val();
   		var select_eventStatus=$("#select_eventStatus").val(); 
   		var params={};
		params.sid=sid;
		params.deviceStatus=select_devicestatus;
		params.warningType=select_warningtype;
		params.eventStatus=select_eventStatus;
		params.startNum=1;
		params.warningpagenow=0;
		params.pageSize=warningpagesize;
		params.cmd="CONSOLE_BYOD_MDM_WARNING_LIST_SEARCH";
		BYODUtil.doAjax(params,function(data){
			var data = eval( "(" +data+")");
			warningcount = data.data.warningcount;
			$("#innerTable").html(data.data.htmlstr);
			
			if ($(".awsui-message-page").length<=0){
				$("#innerTable").height(0);
			}else{
				$(".awsui-message-page").height(300);
			}
			PageUtil.loadSearchPage(select_devicestatus,select_warningtype,select_eventStatus,warningpagenow);
		});
	},
	appOperate:function(deviceStatus,warningType,eventStatus,deviceId,opeType,warningId,start,warningpagenow){
		var mes="";
		if(opeType==0){
			mes="禁用";
		}else if(opeType==1){
			mes="启用";
		}else if(opeType==2){
			mes="锁屏";
		}else if(opeType==3){
			mes="数据擦除";
		}else if(opeType==4){
			mes="注销";
		}
		var params={};
		params.sid=sid;
		params.cmd="CONSOLE_BYOD_MDM_EQUIPMENT_OPERATE";
		params.deviceId=deviceId;
		params.opeType=opeType;
		params.warningId=warningId;
		BYODUtil.doAjax(params,function(r){
			var data=r.data;
			var result=r.result;
			var status=data.status;
			if(status=="ok"){
				if(opeType==2){
					$.simpleAlert("锁屏命令已加入到发送队列中","ok",1000);
				}else if(opeType==3){
					$.simpleAlert("数据擦除命令已加入到发送队列中","ok",1000);
				}else{
					$.simpleAlert(mes+"成功",result,time);
				}
				SafetyWarning.loadSearchPage_(deviceStatus,warningType,eventStatus,start,warningpagenow,warningpagesize);
			}else{
				//if(data.error){
				$.simpleAlert(data.desc, result, time);
				//}
			}
		},"json","./jd");
	},

	//数据擦除
	dataErasure:function(deviceStatus,warningType,eventStatus,deviceId,appName,warningId,start,warningpagenow){
		$("#textMes").html(appName+"确定擦除吗？");
		$("#confirmDialog").dialog({
			buttons:[
					{text:'确定',cls:"blue",handler:function(){ 
						SafetyWarning.appOperate(deviceStatus,warningType,eventStatus,deviceId,3,warningId,start,warningpagenow);
						$("#confirmDialog").dialog("close");
					}},
					{text:'取消',handler:function(){
						$("#confirmDialog").dialog("close");
					}}
				],
				buttonAlign:"center"
		});
	},
	//锁屏
	lockScreen:function(deviceStatus,warningType,eventStatus,deviceId,appName,warningId,start,warningpagenow){
		$("#textMes").html(appName+"确定锁屏吗？");
		$("#confirmDialog").dialog({
			buttons:[
					{text:'确定',cls:"blue",handler:function(){ 
						SafetyWarning.appOperate(deviceStatus,warningType,eventStatus,deviceId,2,warningId,start,warningpagenow);
						$("#confirmDialog").dialog("close");
					}},
					{text:'取消',handler:function(){
						$("#confirmDialog").dialog("close");
					}}
				],
				buttonAlign:"center"
		});
	},
	//禁用
		forbidden:function(deviceStatus,warningType,eventStatus,deviceId,appName,warningId,start,warningpagenow){
		$("#textMes").html(appName+"确定禁用吗？");
		$("#confirmDialog").dialog({
			buttons:[
					{text:'确定',cls:"blue",handler:function(){ 
						SafetyWarning.appOperate(deviceStatus,warningType,eventStatus,deviceId,0,warningId,start,warningpagenow);
						$("#confirmDialog").dialog("close");
					}},
					{text:'取消',handler:function(){
						$("#confirmDialog").dialog("close");
					}}
				],
				buttonAlign:"center"
		});
	},
	//启用
	start:function(deviceStatus,warningType,eventStatus,deviceId,appName,warningId,start,warningpagenow){
		$("#textMes").html(appName+"确定启用吗？");
		$("#confirmDialog").dialog({
			buttons:[
					{text:'确定',cls:"blue",handler:function(){ 
						SafetyWarning.appOperate(deviceStatus,warningType,eventStatus,deviceId,1,warningId,start,warningpagenow);
						$("#confirmDialog").dialog("close");
					}},
					{text:'取消',handler:function(){
						$("#confirmDialog").dialog("close");
					}}
				],
				buttonAlign:"center"
		});
	},
	//注销
	deleteDevice:function(deviceStatus,warningType,eventStatus,deviceId,appName,warningId,start,warningpagenow){
		$("#textMes").html(appName+"确定注销吗？");
		$("#confirmDialog").dialog({
			buttons:[
					{text:'确定',cls:"blue",handler:function(){ 
						SafetyWarning.appOperate(deviceStatus,warningType,eventStatus,deviceId,4,warningId,start,warningpagenow);
						$("#confirmDialog").dialog("close");
					}},
					{text:'取消',handler:function(){
						$("#confirmDialog").dialog("close"); 
					}}
				],
				buttonAlign:"center"
		});
		//loadSearchPage_(deviceStatus,warningType,eventStatus,warningpagenow);
	},
	//查询警告列表-分页
	loadSearchPage_:function(deviceStatus,warningType,eventStatus,start,warningpagenow,warningpagesize){
		var params={};
		params.sid=sid;
		params.deviceStatus=deviceStatus;
		params.warningType=warningType;
		params.eventStatus=eventStatus;
		params.startNum=start;
		params.warningpagenow=warningpagenow;
		params.pageSize=warningpagesize;
		params.cmd="CONSOLE_BYOD_MDM_WARNING_LIST_SEARCH";
		BYODUtil.doAjax(params,function(r){
			$("#warningpagenow").attr("value",warningpagenow);
			warningpagenow = $("#warningpagenow").val();
			var data=r.data;
			warningcount = data.warningcount;
			$("#innerTable").html(data.htmlstr);
            $(".awsui-message-page").height(300);
            if ($(".awsui-message-page").length<=0){
                $("#innerTable").height(0);
			}
			PageUtil.loadSearchPage(deviceStatus,warningType,eventStatus,warningpagenow);
			BYODUtil.changeTableColor("innerTable");
			$("#tableDiv").css("height",$("#listDiv").height()-60);
		},"json","./jd");
	}
};
//策略配置页签中事件

var strategyConfiguration = {
	//添加按钮事件
	add:function(){
		$('#addButton').bind('click', function() {
			policyId = getUUID();
			//点击添加显示第一个tab页
			$("#routine").click();
			$("#routinename").removeAttr("readonly","readonly");
			//清除缓存
			strategyConfiguration.resetParams();
			//证书
			strategyConfiguration.certconfig(0);
			//分配范围
			$("#allocationrange").empty();
       		var params={
		    	id:policyId
		    };
    		var url = './w?sid=' + sid + '&cmd=CONSOLE_BYOD_MDM_SAFETYWARNING_STRATEGYCONFIG_SECURITY_PAGE';
			awsui.ajax.post(url, params,function(responseObject) {
				$("#allocationrange").html(responseObject);
				initSecs();
			});
			//分配部分结束
			//弹出框自适应
			//var width = $(window).width()-120;
			var height = $(window).height()-120;
			$("#addStrategyDialog").width(850).height(height);
			$("#content").height(height-110);
			$("#easy-content").height($("#content").height()-35).css("overflow","auto");
			
			$("#addStrategyDialog").dialog({
				buttons:[
					{text:'保存',cls:"blue",handler:function(){ 
						strategyConfiguration.saveStrategyConfig(policyId,"create");
					}},
					{text:'取消',handler:function(){
						$("#addStrategyDialog").dialog("close");
					}}
				],
				buttonAlign:"right"
			});
			return false;
		});
	},
	initNoWifiCfgDiv:function(){
		var wificonfig = $('<div id="wificonfig" class="wificonfigdiv">当前无WIFI网络配置。<a id="confighref" style="color: blue;cursor: pointer;" onclick="strategyConfiguration.wificonfig()">配置一个</a></div>');
		$("#wificfgdiv").append(wificonfig);
	},
	initNoCertCfgDiv:function(){
		var certconfig = $('<div id="certconfig" class="wificonfigdiv">此处添加配置WIFI或者VPN需要的证书。<span id="certconfighref" style="color: blue;cursor: pointer;">添加证书</span></div>');
		$("#certdiv").append(certconfig);
		strategyConfiguration.certconfig(0);
	},
	initNoVpnCfgDiv:function(){
		var vpnconfig = $('<div id="vpnconfig" class="wificonfigdiv">当前无VPN配置。<a id="vpnconfighref" style="color: blue;cursor: pointer;" onclick="strategyConfiguration.vpnconfig()">配置一个</a>(仅支持iOS设备)</div>');
		$("#vpndiv").append(vpnconfig);
	},
	changeValue:function(){
		$("input[name='frmparam_checked']").each(function () {
	  		$(this).on("ifClicked", function() {
				isUpdate = true;
			});
	    });
	    $("input[name='frmparam_nochecked']").each(function () {
	  		$(this).on("ifClicked", function() {
				isUpdate = true;
			});
	    });
	    $(":input").change(function (){ 
			isUpdate = true;
		}); 
	},
	//保存配置文件
	saveStrategyConfig:function(id,flag){
		var isSubmit = true;
		//常规参数
		var routineobj = {};
		var payloadDisplayName = $("#routinename").val();
		var payloadDescription = $("#routinedesc").val();
		if(payloadDisplayName==""){
			$.simpleAlert("名称不允许为空","info",1000);
			isSubmit = false;
		}
		if(payloadDisplayName.length>36){
			$.simpleAlert("名称不允许超过36个字符","info",1000);
			isSubmit = false;
		}
		if(payloadDescription.length>200){
			$.simpleAlert("描述不允许超过200个字符","info",1000);
			isSubmit = false;
		}
		routineobj.payloadDisplayName = payloadDisplayName;
		routineobj.payloadDescription = payloadDescription;
		//限制参数
		var limitobj = {};
		limitobj.allowAppInstallation = $("#crack").prop("checked");
		limitobj.allowCamera = $("#camera").prop("checked");
		limitobj.allowScreenShot = $("#screencapture").prop("checked");
		limitobj.allowVideoConferencing = $("#facetime").prop("checked");
		limitobj.allowGlobalBackgroundFetchWhenRoaming = $("#automaticroaming").prop("checked");
		limitobj.allowAssistant = $("#siri").prop("checked");
		limitobj.allowAssistantWhileLocked = $("#lockedsiri").prop("checked");
		limitobj.allowVoiceDialing = $("#voicedialing").prop("checked");
		limitobj.allowPassbookWhileLocked = $("#passbook").prop("checked");
		limitobj.allowInAppPurchases = $("#buy").prop("checked");
		limitobj.forceITunesStorePasswordEntry = $("#itunespwd").prop("checked");
		limitobj.allowMultiplayerGaming = $("#multiplayergames").prop("checked");
		limitobj.allowAddingGameCenterFriends = $("#gamecenter").prop("checked");
		limitobj.allowYouTube = $("#youtube").prop("checked");
		limitobj.allowiTunes = $("#iTunesStore").prop("checked");
		limitobj.allowSafari = $("#safari").prop("checked");
		limitobj.safariAllowAutoFill = $("#automaticfilling").prop("checked");
		limitobj.safariForceFraudWarning = $("#fraudwarning").prop("checked");
		limitobj.safariAllowJavaScript = $("#startJS").prop("checked");
		limitobj.safariAllowPopups = $("#popupwindow").prop("checked");
		limitobj.safariAcceptCookies =0;// $("#control").children('option:selected').val();
		limitobj.allowCloudBackup = $("#backup").prop("checked");
		limitobj.allowCloudDocumentSync = $("#docsynch").prop("checked");
		limitobj.allowPhotoStream = $("#photostream").prop("checked");
		limitobj.allowSharedStream = $("#sharedphoto").prop("checked");
		limitobj.allowDiagnosticSubmission = $("#senddiagnosticdata").prop("checked");
		limitobj.allowUntrustedTLSPrompt = $("#tls").prop("checked");
		limitobj.forceEncryptedBackup = $("#forcedencryption").prop("checked");
		//密码参数
		var pwdobj = {};
		pwdobj.usepwd = $("#usepwd").prop("checked");
		pwdobj.allowSimple = $("#simpledata").prop("checked");
		pwdobj.requireAlphanumeric = $("#alphanumeric").prop("checked");
		pwdobj.minLength = $("#minpwdlen").val();
		pwdobj.minComplexChars = $("#minimum").val();
		pwdobj.maxPINAgeInDays = $("#pwdvalid").val();
		pwdobj.maxInactivity = $("#autolock").val();
		pwdobj.pinHistory = $("#pwdhistory").val();
		pwdobj.maxGracePeriod = $("#lockgraceperiod").val();
		pwdobj.maxFailedAttempts = $("#maxoffailedattempts").val();
		//wifi参数
		var wifiarray = [];
		$(".wifitable").each(function(index,element){
			var obj = {};
			var index_table = $(this).attr("index");
			var ssid = $("#ssid_"+index_table).val();
			if(ssid==""){
				$.simpleAlert("SSID不允许为空","info",1000);
				isSubmit = false;
			}
			obj.ssid=ssid;
			obj.autoJoin = $("#autoadded_"+index_table).prop("checked");
			obj.hiddenNetwork = $("#hiddennetwork_"+index_table).prop("checked");
			
			//代理
			var proxyType = $("#proxyType_"+index_table).val();
			obj.proxyType = proxyType;
			if(proxyType=="Auto"){
				obj.proxyPACURL = $("#proxyPACURL_"+index_table).val();
			}else if(proxyType=="Manual"){
				obj.proxyServer = $("#proxyServer_"+index_table).val();
				obj.proxyServerPort = $("#proxyServerPort_"+index_table).val();
				obj.proxyUsername = $("#proxyUsername_"+index_table).val();
				obj.proxyPassword = $("#proxyPassword_"+index_table).val();
			}
			var safetyType = $("#safytytype_"+index_table).val();
			obj.safytytype = safetyType;
			//判断安全类型 0无　1/2/3个人级安全　4/5/6企业级安全
			if(safetyType==1||safetyType==2||safetyType==3){
				obj.password = $("#wifipwd_"+index_table).val();
			}else if(safetyType==4||safetyType==5||safetyType==6){
				var accepteaptypes = [];
				$(".accepteaptypes").each(function(i,element){
					if($(this).prop("checked")){
						accepteaptypes.push($(this).val());
					}
				});
				obj.acceptEAPTypes = accepteaptypes;
				obj.eapFastUsePac = $("#eap-fast-use-pac_"+index_table).prop("checked");
				obj.eapFastProvisionPac = $("#eap-fast-yz-pac_"+index_table).prop("checked");
				obj.eapFastProvisionPacAnonymously = $("#eap_nmyz_pac_"+index_table).prop("checked");
				//eap-ttls_选中　则内部身份
				if($("#eap-ttls_"+index_table).prop("checked")){
					obj.ttlsInnerAuthentication = $("#internal-identity_"+index_table).val();
				}
				var uname = $("#username_"+index_table).val();
				obj.userName = $("#username_"+index_table).val();
				if(uname==""){
					$.simpleAlert("用户名不允许为空","info",1000);
					isSubmit = false;
				}
				obj.oneTimeUserPassword = $("#connectionpwd_"+index_table).prop("checked");
				obj.userPassword = $("#eap-pwd_"+index_table).val();
				obj.payloadCertificateUUID = $("#identity-cert_"+index_table).val();
				//TTLS PEAP EAP-FAST　外部身份
				if($("#eap-ttls_"+index_table).prop("checked")||$("#eap-peap_"+index_table).prop("checked")||$("#eap-fast_"+index_table).prop("checked")){
					obj.outerIdentity = $("#external-identity_"+index_table).val();
				}
				//可信的证书保存uuid
				var payloadCertificateAnchorUUID = [];
				var TLSTrustedServerNames = [];
				$(".trustedServerNamesCheckbox").each(function(i,element){
					if($(this).prop("checked")){
						//var uuid = $(this).parent().parent().parent().parent().children(".kxuuid").val();
						payloadCertificateAnchorUUID.push($(this).val());
					}
				});
				//可信任的服务器证书名称
				$("input[name='TLSTrustedServerNames']").each(function(i,element){
					TLSTrustedServerNames.push($(this).val());
				});
				obj.payloadCertificateAnchorUUID = payloadCertificateAnchorUUID;
				obj.TLSTrustedServerNames = TLSTrustedServerNames;
			}
			wifiarray.push(obj);
		});
		//证书参数
		var certarray = [];
		$(".certtable").each(function(index,element){
			var obj = {};
			var index_table = $(this).attr("index");
			obj.displayName = $("#certname_"+index_table).val();
			obj.payloadUUID = $("#uuid_"+index_table).val();
			var password = $("#certpwd_"+index_table).val();
			if(typeof(password)!="undefined"){
				obj.password = password;
			}
			obj.docType = $("#fileIndex_"+index_table).val();
			obj.realFileName = $("#realFileName_"+index_table).val();
			certarray.push(obj);
		});
		//VPN参数
		var vpnarray = [];
		$(".vpntable").each(function(index,element){
			var obj = {};
			var index_table = $(this).attr("index");
			obj.UserDefinedName = $("#UserDefinedName_"+index_table).val();
			var vpnType = $("#VPNType_"+index_table).val();
			obj.vpnType = vpnType;
			obj.commRemoteAddress = $("#commRemoteAddress_"+index_table).val();
			obj.authName = $("#authName_"+index_table).val();
			if(vpnType==1){
				var rsaVal = $("input[name='RSA']:checked").val();
				obj.RSA = rsaVal;
				if(rsaVal=="true"){
					obj.authPassword = $("#authPassword_"+index_table).val();
				}
				obj.sharedSecret = $("#sharedSecret_"+index_table).val();
				obj.overridePrimary = $("#overridePrimary_"+index_table).prop("checked");
			}else if(vpnType==2){
				var rsaVal = $("input[name='RSA']:checked").val();
				obj.RSA = rsaVal;
				if(rsaVal=="true"){
					obj.authPassword = $("#authPassword_"+index_table).val();
				}
				obj.securityLevel = $("#securityLevel_"+index_table).val();
				obj.overridePrimary = $("#overridePrimary_"+index_table).prop("checked");
			}else if(vpnType==3){
				obj.vendorConfig = $("#vendorConfig_"+index_table).val();
				var authenticationMethod = $("#authenticationMethod_"+index_table).val();
				obj.authenticationMethod = authenticationMethod;
				if(authenticationMethod=="Password"){
					obj.authPassword = $("#authPassword_"+index_table).val();
				}else{
					obj.payloadCertificateUUID = $("#payloadCertificateUUID_"+index_table).val();
				}
			}else if(vpnType==4||vpnType==5||vpnType==6){
				var authenticationMethod = $("#authenticationMethod_"+index_table).val();
				obj.authenticationMethod = authenticationMethod;
				if(authenticationMethod=="Password"){
					obj.authPassword = $("#authPassword_"+index_table).val();
				}else{
					obj.payloadCertificateUUID = $("#payloadCertificateUUID_"+index_table).val();
				}
			}
			//代理
			var proxyType = $("#vpnProxyType_"+index_table).val();
			obj.proxyType = proxyType;
			if(proxyType=="2"){
				obj.proxyPACURL = $("#vpnProxyPACURL_"+index_table).val();
			}else if(proxyType=="1"){
				obj.proxyServer = $("#vpnProxyServer_"+index_table).val();
				obj.proxyServerPort = $("#vpnProxyServerPort_"+index_table).val();
				obj.proxyUsername = $("#vpnProxyUsername_"+index_table).val();
				obj.proxyPassword = $("#vpnProxyPassword_"+index_table).val();
			}
			vpnarray.push(obj);
		});
		if(!isSubmit){
			return false;
		}
		//jsonToString()
		var params = {
			routineobj:jsonToString(routineobj),
			limitobj:jsonToString(limitobj),
			pwdobj:jsonToString(pwdobj),
			wifiarray:jsonToString(wifiarray),
			certarray:jsonToString(certarray),
			vpnarray:jsonToString(vpnarray),
			id:id,
			flag:flag,
			isUpdate:isUpdate
		};
		var url ='./w?sid=' + sid + '&cmd=CONSOLE_BYOD_MDM_SAFETYWARNING_STRATEGYCONFIG_SAVE';
		awsui.ajax.post(url, params, function(responseObject) {
			if(responseObject.result=="ok"){
				//$("#addStrategyDialog").dialog("close");
				$.simpleAlert("保存成功","ok",1000);
				isUpdate = false;
				strategyConfiguration.loadpolicylist();
			}else{
				$.simpleAlert(responseObject.msg,responseObject.result,1000);
			}
		
		},'json');	
	},
	search:function(){
		$("#searchText").buttonedit({
			onLiveSearch: function(e) {
				var key = jQuery("#searchText").val();
				jQuery("#policylist tr").each(function(i) {
					var tr = jQuery(this);
					var appName = jQuery(this).children(".straname").text();
					appName = appName.toLocaleLowerCase();
					key = key.toLocaleLowerCase();
					if (appName.indexOf(key) > -1) {
						tr.show();
					} else {
						tr.hide();
					}
				});
				if(jQuery("#policylist tr :visible").length==0){

                    $("#listContentDiv").find(".awsui-message-page").remove();
                    $(".awsui-message-page-wrap").empty();
                    $(".awsui-message-page-wrap").show();
					var html='';
                    var h = $("#listContentDiv").height()- $("#listContentDiv").find(".policytableth").offset().top - $("#listContentDiv").find(".policytableth").height();
                    h = 300;
					html+="<div class='awsui-message-page'><div class='content'><span class='icon' message-type='no_content'></span><span class='title'>无数据</span></div></div>";
					$(".awsui-message-page-wrap").append(html);
                    $(".awsui-message-page-wrap").css("height",h+"px");
					awsuiMessagePage();
				}else{
                    $(".awsui-message-page-wrap").hide();
				}
			}
		});
	},
	//初始化Tab
	easyTabInit:function(tabid,contentid) {
		var oLi = $("#easy-tab li");
		var oUl = $("div.config-panel");
		var oDiv = $("div.config-panel-outer");
		for(var i = 0; i < oLi.length; i++){
			oLi[i].index = i;
			oLi[i].onclick = function (){
				for(var n = 0; n < oLi.length; n++) 
				oLi[n].className="";
				this.className = "current";
				for(var n = 0; n < oUl.length; n++) 
				oUl[n].style.display = "none";
				oUl[this.index].style.display = "block";
				for(var n = 0; n < oDiv.length; n++) {
					if(this.className == "current"){
						oDiv[n].style.display = "none";
				        oDiv[this.index].style.display = "block";
					}
				}
			};
		}
	},
	//初始化wifi中的Tab
	easyWifiTabInit:function(tabid,contentid) {
		var oLi = document.getElementById(tabid).getElementsByTagName("li");
		var oUl = $("#"+contentid).children("div");
		var oDiv = document.getElementById(tabid).getElementsByTagName("div");
		for(var i = 0; i < oLi.length; i++){
			oLi[i].index = i;
			oLi[i].onclick = function (){
				for(var n = 0; n < oLi.length; n++) 
				oLi[n].className="";
				this.className = "current";
				for(var n = 0; n < oUl.length; n++) 
				oUl[n].style.display = "none";
				oUl[this.index].style.display = "block";
				for(var n = 0; n < oDiv.length; n++) {
					if(this.className == "current"){
						oDiv[n].style.display = "none";
				        oDiv[this.index].style.display = "block";
					}
				}
			};
		}
	},
	//限制tab页级联
	initcascade:function(){
		$("#siri").on("ifClicked", function() {
			if($(this).prop("checked")){
				$("#lockedsiri").check("disable");
			}else{
				$("#lockedsiri").check("enable");
			}
		});
		$("#safari").on("ifClicked", function() {
			if($(this).prop("checked")){
				$("#automaticfilling").check("disable");
				$("#fraudwarning").check("disable");
				$("#startJS").check("disable");
				$("#popupwindow").check("disable");
			}else{
				$("#automaticfilling").check("enable");
				$("#fraudwarning").check("enable");
				$("#startJS").check("enable");
				$("#popupwindow").check("enable");
			}
		});
	},
	initpwdtab:function(){
		$("#usepwd").check("option", "checked", false);
		$("#usepwd").on("ifToggled",function(){
			if ($("#usepwd").prop("checked")) {
				$("#showpwdtable").show();
			} else {
				$("#showpwdtable").hide();
			}
		});
	},
	//数字控件
	initNum:function(){
		$("#minpwdlen").numberbox({min:1,max:16,uplength:1});
		$("#minimum").numberbox({min:1,max:4,uplength:1});
		$("#autolock").numberbox({
	        upClick:function(){
	        	var currentval = $("#autolock").val();
	        	if(currentval==5){
	        		$("#autolock").val(10);
	        	}
	        },
	        downClick:function(){
	            var currentval = $("#autolock").val();
	        	if(currentval==10){
	        		$("#autolock").val(6);
	        	}
	        },
	        min:1,
	        max:10
	    });
	    $("#lockgraceperiod").numberbox({min:1,max:4,uplength:1});
	    $("#maxoffailedattempts").numberbox({min:4,max:10,uplength:1});
	    
	},
	//添加证书
	certconfig:function(num){
		$("#certconfighref").upfile({
		    sid: sid,
		    appId: "_bpm.platform",
		    groupValue: "policycert",
		    fileValue: "tmp",
		    numLimit : 1,
		    filesToFilter : [["Document (*.cer; *.p12; *.crt)", "*.cer; *.p12; *.crt;"]],
		    repositoryName: "tmp",
		    done : function(e, data) {
		    	if (data['result']['data']['result'] == 'ok') {
		    		$.simpleAlert("上传成功", 'ok', 1000);
			    	var fileName = data['result']['files']['name'];
			    	var realFileName = fileName;
			    	var fileIndex = fileName.match(/\.([^\.]+)$/)[1];//cer/p12
			    	var fileShowName = decodeURI(fileName);
			    	$("#certname").val(fileShowName);
			    	fileShowName = fileShowName.substring(0,fileShowName.lastIndexOf('.'));
			    	num=num+1;
			    	var uuid = getUUID();
			    	strategyConfiguration.renderCertTable(uuid,num,fileShowName,fileIndex,realFileName);
		    	}
		    }
		});
	},
	//渲染证书tab
	renderCertTable:function(uuid,j,filename,fileIndex,realFileName){
		$("#certconfig").remove();
		var closecertconfigdiv = $('<span id="closecertconfigdiv_'+j+'" name="closecertconfigdiv" style="position: absolute;left: 10px;top: 10px;cursor: pointer;">x</span>');
		var certtab_outer = $('<div id="certouter_'+j+'" style="position: relative;margin-top:10px;"></div>');
		var certtab_outer_table = $('<table class="awsui-ux certtable" index="'+j+'" style="background: #E0DFDF;border-radius: 5px;padding: 35px;"></table>');
		var certtab_outer_table_tr1 = $('<tr></tr>');
		var certtab_outer_table_tr1_td1 = $('<td class="awsui-ux-title">Name</td>');
		var certtab_outer_table_tr1_td2 = $('<td style="text-align: left;"><input style="width:185px;" class="awsui-input" name="certname" id="certname_'+j+'" type="text" value="'+filename+'"/></td>');
		
		var certtab_outer_table_tr2 = $('<tr></tr>');
		var certtab_outer_table_tr2_td1 = $('<td class="awsui-ux-title">Password</td>');
		var certtab_outer_table_tr2_td2 = $('<td style="text-align: left;"><input style="width:185px;" class="awsui-input" id="certpwd_'+j+'" type="password"/></td>');
		
		var certhiddeninput = $('<input type="hidden" id="uuid_'+j+'" class="uuid" name="uuid" value="'+uuid+'">');
		var doctypehiddeninput = $('<input type="hidden" id="fileIndex_'+j+'" class="fileIndex" name="fileIndex" value="'+fileIndex+'">');
		var realfilenamehiddeninput = $('<input type="hidden" id="realFileName_'+j+'" class="realFileName" name="realFileName" value="'+realFileName+'">');
		certtab_outer.append(certtab_outer_table);
		certtab_outer_table.append(certhiddeninput).append(doctypehiddeninput).append(realfilenamehiddeninput).append(certtab_outer_table_tr1);
		certtab_outer_table_tr1.append(certtab_outer_table_tr1_td1).append(certtab_outer_table_tr1_td2);
		
		if(fileIndex=="p12"){
			certtab_outer_table.append(certtab_outer_table_tr2);
			certtab_outer_table_tr2.append(certtab_outer_table_tr2_td1).append(certtab_outer_table_tr2_td2);
		}
		certtab_outer.append(closecertconfigdiv);
		$("#certdiv").append(certtab_outer);
		$("#certconfig").hide();
		if(fileIndex=="p12"){
			//渲染身份证书下拉选项（先添加wifi/vpn，在添加证书）
			strategyConfiguration.renderidentitycert(j,uuid,filename);
		}else{
			//渲染可信的证书div中的证书列表
			strategyConfiguration.renderkxzs2(j,uuid,filename);
		}
		//点击关闭事件
		closecertconfigdiv.bind('click', function() {
			var deluuid_ = $(this).parent().children(".awsui-ux").children(".uuid").val();
			closecertconfigdiv.remove();
			certtab_outer.remove();
			//删除wifi中可信证书div中的相关证书
			$("div.kxzscls").each(function(index,element){
				$(this).find("input[name=uuid]").each(function(idx,element){
					if(deluuid_== $(this).val()){
						$(this).parent().remove();
					}
				});
			});
			var closecertconfigdivstrs =document.getElementsByName("closecertconfigdiv"); 
			if(closecertconfigdivstrs.length==0){
				$("#certconfig").remove();
				$("#certconfighref").remove();
				strategyConfiguration.initNoCertCfgDiv();
				strategyConfiguration.certconfig(j);
			}
		});
		$("#certconfighref").remove();
		//添加新证书
		var addnewcertbutton = $('<span id="certconfighref" style="margin-top:10px;float:left;cursor: pointer;color: blue;" ></span>');
		addnewcertbutton.text("添加新证书");
		$("#certdiv").append(addnewcertbutton);
		//点击添加新配置按钮事件
		strategyConfiguration.certconfig(j);
		//是否修改
		strategyConfiguration.changeValue();
	},
	//将证书添加到可信证书div中：先点击wifi选择企业级，再添加证书的情况下，渲染可信的证书div中的证书列表
	renderkxzs2:function(j,uuid,filename){
		$("div.kxzscls").each(function(index,element){
			var postfix = index+"_"+j;
			var kxzs_table = $('<table class="awsui-ux" style="padding: 0px;"></table>');
			var kxzs_table_tr = $('<tr></tr>');
			var kxzs_table_tr_td = $('<td></td>');
			var kxcerthiddeninput = $('<input type="hidden" id="kxzsuuid_'+postfix+'" class="kxuuid" name="uuid" value="'+uuid+'">');
			var kxzs_check_option = $('<input style="width: 18px;  height: 18px;  margin: 7px;" id="kxzs_checkbox_'+postfix+'" class="trustedServerNamesCheckbox" name="frmparam_nochecked" value="'+uuid+'" type="checkbox"/>');
			var kxzs_check_label = $('<label for="kxzs_checkbox_'+postfix+'" style="font-size: 14px;line-height: 30px;"></label>');
			kxzs_check_label.text(filename);
			kxzs_table.append(kxcerthiddeninput).append(kxzs_table_tr.append(kxzs_table_tr_td.append(kxzs_check_option).append(kxzs_check_label)));
			$(this).append(kxzs_table);
		});
	},
	//渲染身份证书下拉选项（先添加wifi企业级，在添加证书）
	renderidentitycert:function(j,uuid,filename){
		$("select.identitycert").each(function(index,element){
			var option = $('<option value="'+uuid+'">'+filename+'</option>');
			$(this).append(option);
		});
	},
	//点击配置一个链接事件
	wificonfig:function(){
		var num = 0;
		$("#wificonfig").hide();
		$("#addnewcfgbutton").remove();
		//添加新配置
		var addnewcfgbutton = $('<a id="addnewcfgbutton" style="margin-top:10px;float:left;cursor: pointer;color: blue;" "javascript:void(0)" ></a>');
		addnewcfgbutton.text("添加新配置");
		$("#wificfgdiv").append(addnewcfgbutton);
		strategyConfiguration.renderWifiTable(num,addnewcfgbutton);
		//点击添加新配置按钮事件
		$("#addnewcfgbutton").bind('click', function() {
			num=num+1;
			strategyConfiguration.renderWifiTable(num,addnewcfgbutton);
		});
	},
	renderWifiTable:function(i,addnewcfgbutton){
		var closewificonfigdiv = $('<span id="closewificonfigdiv_'+i+'" name="closewificonfigdiv" style="position: absolute;left: 10px;top: 10px;cursor: pointer;">x</span>');
		var _wififrm = $('<form id="wififrm_'+i+'" method="post" style="margin-top:25px;position: relative;" action=""></form>');
		var _wifitable = $('<table id="tablewifi_'+i+'" class="awsui-ux wifitable" index="'+i+'" style="background: #E0DFDF;border-radius: 5px;padding: 35px;"></table>');  
		_wififrm.append(closewificonfigdiv);
		_wififrm.append(_wifitable); 
		var _wifitr0 = $('<tr></tr>');
		var _wifitr0_td0 = $('<td style="text-align: left;width:16%;font-size: 15px;">SSID</td>');
		var _wifitr0_td1=$('<td style="text-align: left;"><span class="required"><input id="ssid_'+i+'" name="ssid" class="awsui-input"　type="text" style="width: 265px;"/></span></td>');         			
		_wifitr0.append(_wifitr0_td0);
		_wifitr0.append(_wifitr0_td1);
		var _wifitr1 = $('<tr style="line-height: 30px;"></tr>');
		var _wifitr1_td0 =$('<td style="text-align: left;"></td>');
		var _wifitr1_td1 =$('<td style="text-align: left;"><input style="width: 18px;  height: 18px;  margin: 7px;"  id="autoadded_'+i+'" name="frmparam_checked" value="" type="checkbox" checked="checked"/><label class="awsui-checkbox-label" for="autoadded_'+i+'" style="font-weight:bold;">自动加入</label><label class="awsui-checkbox-label">自动加入网络目标</label></td>');      			
		_wifitr1.append(_wifitr1_td0);
		_wifitr1.append(_wifitr1_td1);
		var _wifitr2 = $('<tr style="line-height: 30px;"></tr>');
		var _wifitr2_td0 =$('<td style="text-align: left;"></td>');
		var _wifitr2_td1 =$('<td style="text-align: left;"><input style="width: 18px;  height: 18px;  margin: 7px;"  id="hiddennetwork_'+i+'" name="frmparam_checked" value="" type="checkbox" checked="checked"/><label class="awsui-checkbox-label" for="hiddennetwork_'+i+'" style="font-weight:bold;">隐藏网络</label><label class="awsui-checkbox-label">网络未开放或未广播信号时启用此功能</label></td>');
		_wifitr2.append(_wifitr2_td0);
		_wifitr2.append(_wifitr2_td1);
		
		var _wifitr3=$('<tr id="tabletr_'+i+'"></tr>'); 
		var _wifitr3_td0 =$('<td style="text-align: left;font-size: 15px;line-height: 30px;">安全类型</td>');     		
		var _wifitr3_td1 =$('<td style="text-align: left;"></td>');
		var _wifitr3_td1_select = $('<select id="safytytype_'+i+'" name="frmparam_select" style="width:136px;  height: 26px;font-size: 12px;background: #ECEBEB;cursor: pointer;" ></select>');
		var _wifitr3_td1_select_option = $('<option value="0">无</option><option value="1">WEP</option><option value="2">WPA/WPA2</option><option value="3">任一（个人级）</option><option value="4">WEP企业级</option><option value="5">WPA/WPA2企业级</option><option value="6">任一（企业级）</option>');
		var _wifitr3_td1_label = $('<label style="font-size: 12px;line-height: 30px;margin-left: 10px;">连接时使用的无线网络加密类型</label>');
		_wifitr3_td1_select.append(_wifitr3_td1_select_option);
		_wifitr3_td1.append(_wifitr3_td1_select).append(_wifitr3_td1_label);
		_wifitr3.append(_wifitr3_td0);
		_wifitr3.append(_wifitr3_td1);
		
		//增加代理部分
		var _wifitr4 = $('<tr></tr>');
		var _wifitr4_td1 = $('<td style="text-align: left;font-size: 15px;line-height: 30px;">代理</td>');
		var _wifitr4_td2 = $('<td style="text-align: left;"></td>');
		var _wifitr4_td2_select = $('<select id="proxyType_'+i+'" style="width:136px;  height: 26px;  font-size: 12px;  background: #ECEBEB;  cursor: pointer;" name="frmparam_select"></select>');
		var _wifitr4_td2_select_option = $('<option value="None">无</option><option value="Manual">手动</option><option value="Auto">自动</option>');
		var _wifitr4_td2_label = $('<label style="font-size: 12px;line-height: 30px;margin-left: 10px;">用于此wifi连接的代理设置</label>');
		_wifitr4_td2_select.append(_wifitr4_td2_select_option);
		_wifitr4_td2.append(_wifitr4_td2_select).append(_wifitr4_td2_label);
		_wifitr4.append(_wifitr4_td1).append(_wifitr4_td2);
		
		var _wifitr5 = $('<tr></tr>');
		var _wifitr6 = $('<tr></tr>');
		var _wifitr7 = $('<tr></tr>');
		var _wifitr8 = $('<tr></tr>');
		var _wifitr5_td1 = $('<td style="text-align: left;font-size: 14px;">代理服务器URL</td>');
		var _wifitr5_td2 = $('<td style="text-align: left;"><input style="width: 132px;  height: 18px;"  id="proxyPACURL_'+i+'" class="porxyserver" value="" type="text" style="line-height: 20px;"/><label style="font-size: 12px;line-height: 30px;margin-left: 10px;">要从其获取代理设置的服务器</label></td>');
		var _wifitr6_td1 = $('<td style="text-align: left;font-size: 14px;">服务器和端口</td>');
		var _wifitr6_td2 = $('<td style="text-align: left;"><input style="width: 132px;  height: 18px;"  id="proxyServer_'+i+'" class="proxyServer" value="" type="text" style="line-height: 20px;"/>：<input style="width: 50px;  height: 18px;"  id="proxyServerPort_'+i+'" class="proxyServerPort" value="" type="text" style="line-height: 20px;"/><label style="font-size: 12px;line-height: 30px;margin-left: 10px;">要从其获取代理设置的服务器</label></td>');
		var _wifitr7_td1 = $('<td style="text-align: left;font-size: 14px;">鉴定</td>');
		var _wifitr7_td2 = $('<td style="text-align: left;"><input style="width: 132px;  height: 18px;"  id="proxyUsername_'+i+'" class="manualporxyname" value="" type="text" style="line-height: 20px;"/><label style="font-size: 12px;line-height: 30px;margin-left: 10px;">用于连接到代理服务器的用户名称</label></td>');
		var _wifitr8_td1 = $('<td style="text-align: left;font-size: 14px;">密码</td>');
		var _wifitr8_td2 = $('<td style="text-align: left;"><input style="width: 132px;  height: 18px;"  id="proxyPassword_'+i+'" class="manualporxypwd" value="" type="password" style="line-height: 20px;"/><label style="font-size: 12px;line-height: 30px;margin-left: 10px;">连接代理时使用的密码</label></td>');
		
		_wifitr5.append(_wifitr5_td1).append(_wifitr5_td2);		
		_wifitr6.append(_wifitr6_td1).append(_wifitr6_td2);
		_wifitr7.append(_wifitr7_td1).append(_wifitr7_td2);
		_wifitr8.append(_wifitr8_td1).append(_wifitr8_td2);
		
		_wifitable.append(_wifitr0).append(_wifitr1).append(_wifitr2).append(_wifitr4).append(_wifitr3);
		
		addnewcfgbutton.before(_wififrm);
		var pwd = $('<tr id="pwdtr_'+i+'"><td style="text-align: left;font-size: 15px;line-height: 30px;">密码</td><td style="text-align: left;"><input id="wifipwd_'+i+'" name="wifipwd" class="awsui-input" type="password" style="width: 265px;"/><label class="awsui-checkbox-label" style="line-height: 30px;">用于连接此无线网络的密码</label></td></tr>');
		//WEP企业级 //WPA/WPA2企业级 //任一企业级
		/***********************wifi企业级：tab页签start***********************/
		var  enterprise=$('<div id="enterprise_'+i+'" class="enterprise" style="  width: 567px;  margin-left: auto;  margin-right: auto;"></div>');
		var enterprise_easy_outer = $('<div id="enterprise-easy-outer_'+i+'" class="easy-outer-msg"></div>');
		enterprise.append(enterprise_easy_outer);
		var TMenu_04_paner = $('<div class="TMenu_04 dfz_news enterprise-config-panel-outer" style="height: 28px;  background: #E0DFDF;"></div>');
		var enterprise_easy_content = $('<div id="enterprise-easy-content_'+i+'" class="enterprise-easy-content-msg enterprise-config-panel-outer" style=" border-top: 1px solid #AEACAC; margin-top: 10px;"></div>');
		enterprise_easy_outer.append(TMenu_04_paner).append(enterprise_easy_content);
		var tmenu_panner_ul = $('<ul id="enterprise-easy-tab_'+i+'"  class="easy-tab-msg" style="  margin-left: auto;  margin-right: auto;  width: 156px;"></ul>');
		TMenu_04_paner.append(tmenu_panner_ul);
		var tmenu_panner_ul_li = $('<li class="current" id="xy_'+i+'" style="  width: 50px; height: 25px;  line-height: 25px;  border: 1px solid #AEAAAA;">协议</li> <li id="jd_'+i+'" style="  width: 50px; height: 25px;  line-height: 25px;  border: 1px solid #AEAAAA;">鉴定</li><li id="xr_'+i+'" style="  width: 50px; height: 25px;  line-height: 25px;  border: 1px solid #AEAAAA;">信任</li>');
		tmenu_panner_ul.append(tmenu_panner_ul_li);
		var content1 = $('<div style="display:block;" class="enterprise-config-panel enterprise-easy-tab-content"></div>');
		var content2 = $('<div class="enterprise-config-panel enterprise-easy-tab-content"></div>');
		var content3 = $('<div class="enterprise-config-panel enterprise-easy-tab-content"></div>');
		enterprise_easy_content.append(content1).append(content2).append(content3);

		/***********************wifi企业级：协议页签start***********************/
		var content1_outer = $('<div style="width:100%;"></div>');
		content1.append(content1_outer);
		var content1_outer_table = $('<table id="agreement_'+i+'" class="awsui-ux" style="margin-left:-41px;"></table>');
		content1_outer.append(content1_outer_table);
		var content1_outer_table_tr1 = $('<tr></tr>');
		var content1_outer_table_tr2 = $('<tr></tr>');
		var content1_outer_table_tr3 = $('<tr></tr>');
		var content1_outer_table_tr4 = $('<tr></tr>');
		var content1_outer_table_tr5 = $('<tr></tr>');
		var content1_outer_table_tr6 = $('<tr></tr>');
		content1_outer_table.append(content1_outer_table_tr1).append(content1_outer_table_tr2).append(content1_outer_table_tr3).append(content1_outer_table_tr4).append(content1_outer_table_tr5).append(content1_outer_table_tr6);
		var content1_outer_table_tr1_td1 = $('<td class="awsui-ux-title" style="font-size: 14px;">已接受的EAP类型</td>');
		var content1_outer_table_tr1_td2 = $('<td style="width: 25%;text-align: left;"></td>');
		var content1_outer_table_tr1_td3 = $('<td style="text-align: left;"></td>');
		var content1_outer_table_tr1_td4 = $('<td style="text-align: left;"></td>');
		content1_outer_table_tr1.append(content1_outer_table_tr1_td1).append(content1_outer_table_tr1_td2).append(content1_outer_table_tr1_td3).append(content1_outer_table_tr1_td4);
		var content1_outer_table_tr1_td2_content = $('<input style="width: 18px;  height: 18px;  margin: 7px;"  id="eap-tls_'+i+'" class="accepteaptypes" name="frmparam_nochecked" value="13" type="checkbox"/><label class="awsui-checkbox-label" for="eap-tls_'+i+'" style="font-size: 14px;line-height: 30px;">TLS</label>');
		content1_outer_table_tr1_td2.append(content1_outer_table_tr1_td2_content);
		var content1_outer_table_tr1_td3_content = $('<input style="width: 18px;  height: 18px;  margin: 7px;"  id="eap-leap_'+i+'" class="accepteaptypes" name="frmparam_nochecked" value="17" type="checkbox"/><label class="awsui-checkbox-label" for="eap-leap_'+i+'" style="font-size: 14px;line-height: 30px;">LEAP</label>');
		content1_outer_table_tr1_td3.append(content1_outer_table_tr1_td3_content);
		var content1_outer_table_tr1_td4_content = $('<input style="width: 18px;  height: 18px;  margin: 7px;"  id="eap-fast_'+i+'" class="accepteaptypes" name="frmparam_nochecked" value="43" type="checkbox"/><label class="awsui-checkbox-label" for="eap-fast_'+i+'" style="font-size: 14px;line-height: 30px;">EAP-FAST</label>');
		content1_outer_table_tr1_td4.append(content1_outer_table_tr1_td4_content);
		var content1_outer_table_tr2_td1 = $('<td class="awsui-ux-title" style="font-size: 14px;"></td>');
		var content1_outer_table_tr2_td2 = $('<td style="width: 30%;text-align: left;"></td>');
		var content1_outer_table_tr2_td3 = $('<td style="text-align: left;"></td>');
		var content1_outer_table_tr2_td4 = $('<td style="text-align: left;"></td>');
		content1_outer_table_tr2.append(content1_outer_table_tr2_td1).append(content1_outer_table_tr2_td2).append(content1_outer_table_tr2_td3).append(content1_outer_table_tr2_td4);
		var content1_outer_table_tr2_td2_content = $('<input style="width: 18px;  height: 18px;  margin: 7px;"  id="eap-ttls_'+i+'" class="accepteaptypes" name="frmparam_nochecked" value="21" type="checkbox"/><label class="awsui-checkbox-label" for="eap-ttls_'+i+'" style="font-size: 14px;line-height: 30px;">TTLS</label>');
		var content1_outer_table_tr2_td3_content = $('<input style="width: 18px;  height: 18px;  margin: 7px;"  id="eap-peap_'+i+'" class="accepteaptypes" name="frmparam_nochecked" value="25" type="checkbox"/><label class="awsui-checkbox-label" for="eap-peap_'+i+'" style="font-size: 14px;line-height: 30px;">PEAP</label>');
		var content1_outer_table_tr2_td4_content = $('<input style="width: 18px;  height: 18px;  margin: 7px;"  id="eap-sim_'+i+'" class="accepteaptypes" name="frmparam_nochecked" value="18" type="checkbox"/><label class="awsui-checkbox-label" for="eap-sim_'+i+'" style="font-size: 14px;line-height: 30px;">EAP-SIM</label>');
		content1_outer_table_tr2_td2.append(content1_outer_table_tr2_td2_content);
		content1_outer_table_tr2_td3.append(content1_outer_table_tr2_td3_content);
		content1_outer_table_tr2_td4.append(content1_outer_table_tr2_td4_content);
		var content1_outer_table_tr3_td1 = $('<td class="awsui-ux-title" style="font-size: 14px;">EAP-FAST</td>');
		var content1_outer_table_tr3_td2 = $('<td style="text-align: left;"></td>');
		var content1_outer_table_tr2_td3_content = $('<input style="width: 18px;  height: 18px;  margin: 7px;"  id="eap-fast-use-pac_'+i+'" class="eap_fast_use_pac" name="frmparam_nochecked" value="" type="checkbox"/><label class="awsui-checkbox-label" for="eap-fast-use-pac_'+i+'" style="font-size: 14px;line-height: 30px;">使用PAC</label>');
		content1_outer_table_tr3_td2.append(content1_outer_table_tr2_td3_content);
		content1_outer_table_tr3.append(content1_outer_table_tr3_td1).append(content1_outer_table_tr3_td2);
		var content1_outer_table_tr4_td1 = $('<td class="awsui-ux-title" style="font-size: 14px;"></td>');
		var content1_outer_table_tr4_td2 = $('<td style="text-align: left;"></td>');
		var content1_outer_table_tr4_td2_content = $('<input style="width: 18px;  height: 18px;  margin: 7px;"  id="eap-fast-yz-pac_'+i+'" class="eap_fast_yz_pac" name="frmparam_nochecked" value="" type="checkbox"/><label class="awsui-checkbox-label" for="eap-fast-yz-pac_'+i+'" style="font-size: 14px;line-height: 30px;">预置PAC</label>');
		content1_outer_table_tr4_td2.append(content1_outer_table_tr4_td2_content);
		content1_outer_table_tr4.append(content1_outer_table_tr4_td1).append(content1_outer_table_tr4_td2);
		var content1_outer_table_tr5_td1 = $('<td class="awsui-ux-title" style="font-size: 14px;"></td>');
		var content1_outer_table_tr5_td2 = $('<td style="text-align: left;"></td>');
		var content1_outer_table_tr5_td2_content = $('<input style="width: 18px;  height: 18px;  margin: 7px;"  id="eap_nmyz_pac_'+i+'" class="eap_nmyz_pac" name="frmparam_nochecked" value="" type="checkbox"/><label class="awsui-checkbox-label" for="eap_nmyz_pac_'+i+'" style="font-size: 14px;line-height: 30px;">匿名预置PAC</label>');//<span style="font-size: 12px;">保护性访问证书(PAC)的配置</span>
		content1_outer_table_tr5_td2.append(content1_outer_table_tr5_td2_content);
		content1_outer_table_tr5.append(content1_outer_table_tr5_td1).append(content1_outer_table_tr5_td2);
		var content1_outer_table_tr6_td1 = $('<td class="awsui-ux-title" style="font-size: 14px;">内部身份</td>');
		var content1_outer_table_tr6_td2 = $('<td style="text-align: left;"></td>');
		var content1_outer_table_tr6_td2_content = $('<select id="internal-identity_'+i+'" style="width:136px;  height: 26px;  font-size: 12px;  background: #ECEBEB;  cursor: pointer;" name="frmparam_select"></select>');
		var content1_outer_table_tr6_td2_select_option = $('<option value="-1">--</option><option value="PAP">PAP</option><option value="CHAP">CHAP</option><option value="MSCHAP">MSCHAP</option><option value="MSCHAPv2">MSCHAPv2</option>');
		var content1_outer_table_tr6_td2_label = $('<label style="font-size: 12px;line-height: 30px;margin-left: 10px;">鉴定协议(仅用于TTLS)</label>');
		content1_outer_table_tr6_td2_content.append(content1_outer_table_tr6_td2_select_option);
		content1_outer_table_tr6_td2.append(content1_outer_table_tr6_td2_content).append(content1_outer_table_tr6_td2_label);
		content1_outer_table_tr6.append(content1_outer_table_tr6_td1).append(content1_outer_table_tr6_td2);
		
		
		/***********************wifi企业级：鉴定页签start***********************/
		var content2_outer = $('<div style="width:100%;"></div>');
		content2.append(content2_outer);
		var content2_outer_table = $('<table class="awsui-ux" style="margin-left:-41px;"></table>');
		content2_outer.append(content2_outer_table);
		var content2_outer_table_tr1 = $('<tr></tr>');
		var content2_outer_table_tr2 = $('<tr></tr>');
		var content2_outer_table_tr3 = $('<tr></tr>');
		var content2_outer_table_tr4 = $('<tr></tr>');
		var content2_outer_table_tr5 = $('<tr></tr>');
		content2_outer_table.append(content2_outer_table_tr1).append(content2_outer_table_tr2).append(content2_outer_table_tr3).append(content2_outer_table_tr4).append(content2_outer_table_tr5);
		var content2_outer_table_tr1_td1 = $('<td class="awsui-ux-title" style="width:80px;font-size: 14px;">用户名</td>');
		var content2_outer_table_tr1_td2 = $('<td style="text-align: left;"></td>');
		var content2_outer_table_tr1_td3 = $('<td style="text-align: left;"><label>用于连接到无线网络的用户名</label></td>');
		var content2_outer_table_tr1_td2_content = $('<span class="required"><input type="text" style="line-height: 20px;" id="username_'+i+'" class="username" name="username"></span>');
		content2_outer_table_tr1_td2.append(content2_outer_table_tr1_td2_content);
		content2_outer_table_tr1.append(content2_outer_table_tr1_td1).append(content2_outer_table_tr1_td2).append(content2_outer_table_tr1_td3);
		
		var content2_outer_table_tr2_td1 = $('<td class="awsui-ux-title" style="font-size: 14px;"></td>');
		var content2_outer_table_tr2_td2 = $('<td style="text-align: left;"></td>');
		var content2_outer_table_tr2_td2_content = $('<input style="width: 18px;  height: 18px;  margin: 7px;" class="connectionpwd"  id="connectionpwd_'+i+'" name="frmparam_nochecked" value="" type="checkbox"/>');
		var content2_outer_table_tr2_td2_label = $('<label class="awsui-checkbox-label" for="connectionpwd_'+i+'" style="font-size: 14px;line-height: 30px;">使用每次连接密码</label>');
		var content2_outer_table_tr2_td3 = $('<td style="text-align: left;"><label>连接时请求，并与鉴定一同发送</label></td>');
		content2_outer_table_tr2.append(content2_outer_table_tr2_td1).append(content2_outer_table_tr2_td2.append(content2_outer_table_tr2_td2_content).append(content2_outer_table_tr2_td2_label)).append(content2_outer_table_tr2_td3);
		
		var content2_outer_table_tr3_td1 = $('<td class="awsui-ux-title" style="font-size: 14px;">密码</td>');
		var content2_outer_table_tr3_td2 = $('<td style="text-align: left;"></td>');
		var content2_outer_table_tr3_td2_content = $('<input style="width: 132px;  height: 18px;"  id="eap-pwd_'+i+'" class="eap_pwd_user" value="" type="password" style="line-height: 20px;"/>');
		var content2_outer_table_tr3_td3 = $('<td style="text-align: left;"><label>所提供用户名的密码</label></td>');
		content2_outer_table_tr3.append(content2_outer_table_tr3_td1).append(content2_outer_table_tr3_td2.append(content2_outer_table_tr3_td2_content)).append(content2_outer_table_tr3_td3);
		
		var content2_outer_table_tr4_td1 = $('<td class="awsui-ux-title" style="font-size: 14px;">身份证书</td>');
		var content2_outer_table_tr4_td2 = $('<td style="text-align: left;"></td>');
		var content2_outer_table_tr4_td2_select = $('<select class="identitycert" id="identity-cert_'+i+'" style="width:136px;height: 26px;  font-size: 12px;  background: #ECEBEB;  cursor: pointer;" name="frmparam_select"><option value="-1">--</option></select>');
		var content2_outer_table_tr4_td3 = $('<td style="text-align: left;"><label>用于连接到无线网络的证书</label></td>');
		content2_outer_table_tr4.append(content2_outer_table_tr4_td1).append(content2_outer_table_tr4_td2.append(content2_outer_table_tr4_td2_select)).append(content2_outer_table_tr4_td3);
		
		var content2_outer_table_tr5_td1 = $('<td class="awsui-ux-title" style="font-size: 14px;">外部身份</td>');
		var content2_outer_table_tr5_td2 = $('<td style="text-align: left;"><input style="width: 132px;  height: 18px;" class="external_identity"  id="external-identity_'+i+'" name="external-identity" value="" type="text" style="line-height: 20px;"/></td>');
		var content2_outer_table_tr5_td3 = $('<td style="text-align: left;"><label>外部公开身份，(适用于TTLS PEAP和EAP-FAST)</label></td>');
		content2_outer_table_tr5.append(content2_outer_table_tr5_td1).append(content2_outer_table_tr5_td2).append(content2_outer_table_tr5_td3);
		
		/***********************wifi企业级：信任页签start***********************/
		var content3_outer = $('<div style="width:100%;"></div>');
		content3.append(content3_outer);
		var content3_outer_table = $('<table class="awsui-ux" style="margin-left:-41px;"></table>');
		content3_outer.append(content3_outer_table);
		var content3_outer_table_tr1 = $('<tr></tr>');
		var content3_outer_table_tr2 = $('<tr></tr>');
		var content3_outer_table_tr3 = $('<tr></tr>');
		content3_outer_table.append(content3_outer_table_tr1).append(content3_outer_table_tr2).append(content3_outer_table_tr3);
		var content3_outer_table_tr1_td1 = $('<td class="awsui-ux-title" style="  width: 145px;">可信的证书</td>');
		var content3_outer_table_tr1_td2 = $('<td  style="text-align: left;"></td>');
		var content3_outer_table_tr1_td2_content = $('<div class="kxzscls" id="kxzs_'+i+'" name="kxzs" style="min-height:20px;height:auto;border:1px solid #B2B2B5;  background-color: #E0DFDF;"></div>');
		content3_outer_table_tr1_td2.append(content3_outer_table_tr1_td2_content);
		content3_outer_table_tr1.append(content3_outer_table_tr1_td1).append(content3_outer_table_tr1_td2);
		var content3_outer_table_tr2_td1 = $('<td class="awsui-ux-title" style="  width: 145px;">可信的服务器证书的名称</td>');
		var content3_outer_table_tr2_td2 = $('<td  style="text-align: left;"><div id="servergeneralname_'+i+'" name="servergeneralname" style="min-height:20px;height:auto;border:1px solid #B2B2B5;  background-color: #E0DFDF;"></div></td>');
		content3_outer_table_tr2.append(content3_outer_table_tr2_td1).append(content3_outer_table_tr2_td2);
		var content3_outer_table_tr3_td1 = $('<td class="awsui-ux-title" style="  width: 145px;"></td>');
		var content3_outer_table_tr3_td2 = $('<td  style="text-align: left;"><a style="cursor: pointer;" "javascript:void(0)" onclick="strategyConfiguration.addtrustedservernames('+i+');">添加可信的服务器证书名称</a></td>');
		content3_outer_table_tr3.append(content3_outer_table_tr3_td1).append(content3_outer_table_tr3_td2);
		
		/***********************wifi企业级：信任页签显示可信的证书start***********************/
		//将证书名称追加到可信任的证书中
		strategyConfiguration.renderkxzs(content3_outer_table_tr1_td2_content,content2_outer_table_tr4_td2_select);
		
		//点击关闭事件
		closewificonfigdiv.bind('click', function() {
			closewificonfigdiv.remove();
			_wififrm.remove();
			var closewificonfigdivstrs =document.getElementsByName("closewificonfigdiv"); 
			if(closewificonfigdivstrs.length==0){
				$("#wificonfig").remove();
				$("#addnewcfgbutton").hide();
				strategyConfiguration.initNoWifiCfgDiv();
			}
		});
		
		//安全类型
		_wifitr3_td1_select.bind('change',function() {
			safytytype = $(this).children('option:selected').val();
			if (safytytype == 0) {
				pwd.remove();
				enterprise.remove();
			}else if(safytytype == 1|| safytytype == 2 || safytytype == 3){
				enterprise.remove();
				_wifitr3.after(pwd);
			}else if(safytytype == 4 || safytytype == 5 || safytytype == 6){
				//WEP企业级//WPA/WPA2企业级//任一企业级
				pwd.remove();
				_wifitr3.after(enterprise);
				strategyConfiguration.easyWifiTabInit("enterprise-easy-tab_"+i,"enterprise-easy-content_"+i);
			}
		});
		//代理
		_wifitr4_td2_select.bind('change',function(){
			var porxyVal = $(this).val();
			if(porxyVal=="Manual"){
				_wifitr5.remove();
				_wifitr4.after(_wifitr6).after(_wifitr7).after(_wifitr8);
			}else if(porxyVal=="Auto"){
				_wifitr6.remove();
				_wifitr7.remove();
				_wifitr8.remove();
				_wifitr4.after(_wifitr5);
			}else{
				_wifitr5.remove();
				_wifitr6.remove();
				_wifitr7.remove();
				_wifitr8.remove();
			}
		});
		//使用每次连接密码
		content2_outer_table_tr2_td2_content.bind('change',function(){
			if($(this).prop("checked")){
				//密码输入框只读
				content2_outer_table_tr3_td2_content.val("");
				content2_outer_table_tr3_td2_content.attr("readonly","readonly");
			}else{
				content2_outer_table_tr3_td2_content.removeAttr("readonly","readonly");
			}
		});
		//是否修改
		strategyConfiguration.changeValue();
	},
	//	添加可信的服务器通用名称
	addtrustedservernames:function(index){
		++trustedservernum;
		var substr = index+"_"+trustedservernum;
		var trustedserver_table = $('<table class="awsui-ux" style="padding: 0px;"></table>');
		var trustedserver_table_tr = $('<tr></tr>');
		var trustedserver_table_tr_td = $('<td></td>');
		var inputname = $('<input id="servername_'+substr+'" name="TLSTrustedServerNames" style="  width: 225px;  margin-left: 10px;"/>');
		var trustedserver_table_tr_td_close = $('<td><span id="del_'+substr+'" class="delservername" style="float: right;  margin-right: 20px;  cursor: pointer;">x</span></td>');
		trustedserver_table.append(trustedserver_table_tr.append(trustedserver_table_tr_td.append(inputname)).append(trustedserver_table_tr_td_close));
		$("#servergeneralname_"+index).append(trustedserver_table);
		$(".delservername").each(function(){
			$(this).click(function(){
				$(this).parent().parent().parent().remove();
			});
		});
	},
	//先点击证书添加证书之后，再添加wifi选择企业级的情况下，渲染可信的证书div中的证书列表
	renderkxzs:function(content3_outer_table_tr1_td2_content,content2_outer_table_tr4_td2_select){
		$("input[name='certname']").each(function(index,element){
			var kxzs_table = $('<table class="awsui-ux" style="padding: 0px;"></table>');
			var uuid = $(this).parent().parent().parent().parent().children(".uuid").val();
			var fileIndex = $(this).parent().parent().parent().parent().children(".fileIndex").val();
			var certname = $(this).val();
			var kxzs_table_tr = $('<tr></tr>');
			var kxzs_table_tr_td = $('<td></td>');
			var kxcerthiddeninput = $('<input type="hidden" id="kxzsuuid_'+index+'" class="kxuuid" name="uuid" value="'+uuid+'">');
			var kxzs_check_option = $('<input style="width: 18px;  height: 18px;  margin: 7px;" id="kxzs_checkbox_'+index+'" class="trustedServerNamesCheckbox" name="frmparam_nochecked" value="'+uuid+'" type="checkbox"/>');
			var kxzs_check_label = $('<label for="kxzs_checkbox_'+index+'" style="font-size: 14px;line-height: 30px;"></label>');
			kxzs_check_label.text(certname);
			kxzs_table.append(kxcerthiddeninput).append(kxzs_table_tr.append(kxzs_table_tr_td.append(kxzs_check_option).append(kxzs_check_label)));
			if(fileIndex=="p12"){
				var option = $('<option value="'+uuid+'">'+certname+'</option>');
				content2_outer_table_tr4_td2_select.append(option);
			}else{
				content3_outer_table_tr1_td2_content.append(kxzs_table);
			}
		});
	},
	/************************************************vpn模块************************************************/
	vpnconfig:function(){
		var num = 0;
		$("#vpnconfig").hide();
		$("#addnewvpncfgbutton").remove();
		//添加新配置
		var addnewvpncfgbutton = $('<a id="addnewvpncfgbutton" style="margin-top:10px;float:left;cursor: pointer;color: blue;" "javascript:void(0)" ></a>');
		addnewvpncfgbutton.text("添加新vpn配置(仅支持iOS设备)");
		$("#vpndiv").append(addnewvpncfgbutton);
		strategyConfiguration.renderVpnTable(num,addnewvpncfgbutton);
		//点击添加新配置按钮事件
		$("#addnewvpncfgbutton").bind('click', function() {
			num=num+1;
			strategyConfiguration.renderVpnTable(num,addnewvpncfgbutton);
		});
	},
	renderVpnTable:function(i,addnewvpncfgbutton){
		var close_btn = $('<span id="closevpnconfigbtn_'+i+'" name="closevpnconfigbtn" style="position: absolute;left: 10px;top: 10px;cursor: pointer;">x</span>');
		var vpntab_outer = $('<div id="vpnouter_'+i+'" style="position: relative;margin-top:10px;"></div>');
		var vpntab_outer_table = $('<table class="awsui-ux vpntable" index="'+i+'" style="background: #E0DFDF;border-radius: 5px;padding: 35px;"></table>');
		//公共字段：连接名称／连接类型／服务器／账户
		var vpntab_outer_table_tr1 = $('<tr><td style="width:15%;font-size: 15px;text-align: left;">连接名称</td><td style="text-align: left;"><input style="width:185px;" class="awsui-input" name="UserDefinedName" id="UserDefinedName_'+i+'" type="text"/><label style="font-size: 12px;line-height: 30px;margin-left: 10px;">连接的显示名称(显示在设备上)</label></td></tr>');
		var vpntab_outer_table_tr2 = $('<tr><td style="text-align: left;font-size: 15px;line-height: 30px;">连接类型</td></tr>');
		var vpntab_outer_table_tr2_td2 = $('<td style="text-align: left;"></td>');
		var vpntab_outer_table_tr2_select = $('<select id="VPNType_'+i+'" style="width:195px;  height: 26px;  font-size: 12px;  background: #ECEBEB;  cursor: pointer;" name="frmparam_select"><option value="1">L2TP</option><option value="2">PPTP</option><option value="3">Cisco AnyConnect</option><option value="4">F5SSL</option><option value="5">Aruba VIA</option><option value="6">Open VPN</option></select>');
		var vpntab_outer_table_tr2_select_lable = $('<label style="font-size: 12px;line-height: 30px;margin-left: 10px;">此策略所启用的连接类型</label>');
		vpntab_outer_table_tr2_td2.append(vpntab_outer_table_tr2_select).append(vpntab_outer_table_tr2_select_lable);
		vpntab_outer_table_tr2.append(vpntab_outer_table_tr2_td2);
		var vpntab_outer_table_tr3 = $('<tr><td style="text-align: left;font-size: 15px;line-height: 30px;">服务器</td><td style="text-align: left;"><input style="width:185px;" class="awsui-input" name="commRemoteAddress" id="commRemoteAddress_'+i+'" type="text"/><label style="font-size: 12px;line-height: 30px;margin-left: 10px;">服务器的主机名或IP地址</label></td></tr>');
		var vpntab_outer_table_tr4 = $('<tr><td style="font-size: 15px;line-height: 30px;text-align: left;">账户</td><td style="text-align: left;"><input style="width:185px;" class="awsui-input" name="authName" id="authName_'+i+'" type="text"/><label style="font-size: 12px;line-height: 30px;margin-left: 10px;">用于鉴定连接的用户账户</label></td></tr>');
		//L2TP字段
		var vpntab_table_l2tptr1 = $('<tr><td style="font-size: 15px;line-height: 30px;text-align: left;">用户鉴定</td><td style="text-align: left;"><input id="RSA1_'+i+'" name="RSA" value="true" style="width:18px;height:18px;margin:7px 5px 7px 0px;" type="radio" /><label class="awsui-checkbox-label" for="RSA1_'+i+'">密码</label><input id="RSA2_'+i+'" name="RSA" value="false" style="width:18px;height:18px;margin:7px 5px 7px 15px;" type="radio" /><label class="awsui-checkbox-label" for="RSA2_'+i+'">RSA SecurID</label><label style="font-size: 12px;line-height: 30px;margin-left: 33px;">用于连接的鉴定类型</label></td></tr>');
		//var vpntab_table_l2tptr1_td = $('');
	//	var vpntab_table_l2tptr1_td_content = $('');
		//vpntab_table_l2tptr1.append(vpntab_table_l2tptr1_td.append(vpntab_table_l2tptr1_td_content));
		var vpntab_table_l2tptr2_pwd = $('<tr><td style="font-size: 15px;line-height: 30px;text-align: left;">密码</td><td style="text-align: left;"><input style="width:185px;" class="awsui-input" name="authPassword" id="authPassword_'+i+'" type="text"/><label style="font-size: 12px;line-height: 30px;margin-left: 10px;">用于鉴定连接的密码</label></td></tr>');
		var vpntab_table_l2tptr3 = $('<tr><td style="font-size: 15px;line-height: 30px;text-align: left;">共享密钥</td><td style="text-align: left;"><input style="width:185px;" class="awsui-input" name="sharedSecret" id="sharedSecret_'+i+'" type="text"/><label style="font-size: 12px;line-height: 30px;margin-left: 10px;">用于连接的共享密钥</label></td></tr>');
		var vpntab_table_l2tptr4 = $('<tr><td style="font-size: 15px;line-height: 30px;text-align: left;">发送全部流量</td><td style="text-align: left;"><input class="overridePrimary" style="width:18px;height:18px;margin:7px 5px 7px 0px;" id="overridePrimary_'+i+'" name="frmparam_nochecked" value="" type="checkbox" /><label style="font-size: 12px;line-height: 30px;margin-left: 10px;">通过VPN连接来路由所有网络流量</label></td></tr>');
		//PPTP字段
		//用户鉴定同上vpntab_table_l2tptr1
		var vpntab_table_pptptr1 = $('<tr><td style="font-size: 15px;line-height: 30px;text-align: left;">加密级别</td><td style="text-align: left;"><select id="securityLevel_'+i+'" style="width:195px;height: 30px;" name="frmparam_select" class="securityLevel"><option value="0">无</option><option value="1">自动</option><option value="2">最大(128位)</option></select><label style="font-size: 12px;line-height: 30px;margin-left: 10px;">连接所应用的数据加密级别</label></td></tr>');
		//发送全部流量同上vpntab_table_l2tptr4
		//Cisco
		var vpntab_table_ciscotr1 = $('<tr><td style="font-size: 15px;line-height: 30px;text-align: left;">组别</td><td style="text-align: left;"><input style="width:185px;" class="awsui-input" name="vendorConfig" id="vendorConfig_'+i+'" type="text"/><label style="font-size: 12px;line-height: 30px;margin-left: 10px;">用于鉴定连接的组别</label></td></tr>');
		var vpntab_table_ciscotr2 = $('<tr><td style="font-size: 15px;line-height: 30px;text-align: left;">用户鉴定</td></tr>');
		var vpntab_table_ciscotr2_td = $('<td style="text-align: left;"></td>');
		var vpntab_table_ciscotr2_td_select = $('<select id="authenticationMethod_'+i+'" style="width:195px;height: 30px;" name="frmparam_select" class="authenticationMethod"><option value="Password">密码</option><option value="Certificate">证书</option></select>');
		var vpntab_table_ciscotr2_td_lable = $('<label style="font-size: 12px;line-height: 30px;margin-left: 10px;">用于连接的鉴定类型</label>');
		vpntab_table_ciscotr2_td.append(vpntab_table_ciscotr2_td_select).append(vpntab_table_ciscotr2_td_lable);
		vpntab_table_ciscotr2.append(vpntab_table_ciscotr2_td);
		//密码同上vpntab_table_l2tptr2_pwd
		var vpntab_table_ciscotr4 = $('<tr><td style="font-size: 15px;line-height: 30px;text-align: left;">身份证书</td></tr>');
		var vpntab_table_ciscotr4_td = $('<td style="text-align: left;"></td>');
		var vpntab_table_ciscotr4_td_select = $('<select id="payloadCertificateUUID_'+i+'" class="identitycert" style="width:195px;height: 30px;" name="frmparam_select"><option value="-1">--</option></select>');
		var vpntab_table_ciscotr4_td_lable = $('<label style="font-size: 12px;line-height: 30px;margin-left: 10px;">用于鉴定连接的证书</label>');
		vpntab_table_ciscotr4.append(vpntab_table_ciscotr4_td.append(vpntab_table_ciscotr4_td_select).append(vpntab_table_ciscotr4_td_lable));
		//F5SSL/Aruba VIA/OpenVPN
		//用户鉴定同上vpntab_table_ciscotr2
		//密码同上vpntab_table_l2tptr2_pwd
		//身份证书同上vpntab_table_ciscotr4
		
		//增加代理部分
		var vpntab_outer_table_tr5 = $('<tr></tr>');
		var vpntab_outer_table_tr5_td1 = $('<td style="text-align: left;font-size: 15px;line-height: 30px;">代理</td>');
		var vpntab_outer_table_tr5_td2 = $('<td style="text-align: left;"></td>');
		var vpntab_outer_table_tr5_td2_select = $('<select id="vpnProxyType_'+i+'" style="width:195px;  height: 26px;  font-size: 12px;  background: #ECEBEB;  cursor: pointer;" name="frmparam_select"></select>');
		var vpntab_outer_table_tr5_td2_select_option = $('<option value="0">无</option><option value="1">手动</option><option value="2">自动</option>');
		var vpntab_outer_table_tr5_td2_label = $('<label style="font-size: 12px;line-height: 30px;margin-left: 10px;">用于此wifi连接的代理设置</label>');
		vpntab_outer_table_tr5_td2_select.append(vpntab_outer_table_tr5_td2_select_option);
		vpntab_outer_table_tr5_td2.append(vpntab_outer_table_tr5_td2_select).append(vpntab_outer_table_tr5_td2_label);
		vpntab_outer_table_tr5.append(vpntab_outer_table_tr5_td1).append(vpntab_outer_table_tr5_td2);
		
		var vpntab_outer_table_tr6 = $('<tr><td style="text-align: left;font-size: 14px;">代理服务器URL</td><td style="text-align: left;"><input style="width: 132px;  height: 18px;"  id="vpnProxyPACURL_'+i+'" class="porxyserver" value="" type="text" style="line-height: 20px;"/><label style="font-size: 12px;line-height: 30px;margin-left: 10px;">要从其获取代理设置的服务器</label></td></tr>');
		var vpntab_outer_table_tr7 = $('<tr><td style="text-align: left;font-size: 14px;">服务器和端口</td><td style="text-align: left;"><input style="width: 132px;  height: 18px;"  id="vpnProxyServer_'+i+'" class="proxyServer" value="" type="text" style="line-height: 20px;"/>：<input style="width: 50px;  height: 18px;"  id="vpnProxyServerPort_'+i+'" class="proxyServerPort" value="" type="text" style="line-height: 20px;"/><label style="font-size: 12px;line-height: 30px;margin-left: 10px;">要从其获取代理设置的服务器</label></td></tr>');
		var vpntab_outer_table_tr8 = $('<tr><td style="text-align: left;font-size: 14px;">鉴定</td><td style="text-align: left;"><input style="width: 132px;  height: 18px;"  id="vpnProxyUsername_'+i+'" class="manualporxyname" value="" type="text" style="line-height: 20px;"/><label style="font-size: 12px;line-height: 30px;margin-left: 10px;">用于连接到代理服务器的用户名称</label></td></tr>');
		var vpntab_outer_table_tr9 = $('<tr><td style="text-align: left;font-size: 14px;">密码</td><td style="text-align: left;"><input style="width: 132px;  height: 18px;"  id="vpnProxyPassword_'+i+'" class="manualporxypwd" value="" type="password" style="line-height: 20px;"/><label style="font-size: 12px;line-height: 30px;margin-left: 10px;">连接代理时使用的密码</label></td></tr>');
		
		vpntab_outer_table.append(vpntab_outer_table_tr1).append(vpntab_outer_table_tr2).append(vpntab_outer_table_tr3).append(vpntab_outer_table_tr4).append(vpntab_outer_table_tr5);
		vpntab_outer.append(vpntab_outer_table).append(close_btn);
		addnewvpncfgbutton.before(vpntab_outer);
		//RSA(用户鉴定)值为TRUE即密码方式时，则显示密码(vpntab_table_l2tptr2_pwd)字段
		
		
		$("input[name='certname']").each(function(index,element){
			var uuid = $(this).parent().parent().parent().parent().children(".uuid").val();
			var fileIndex = $(this).parent().parent().parent().parent().children(".fileIndex").val();
			var certname = $(this).val();
			if(fileIndex=="p12"){
				var option = $('<option value="'+uuid+'">'+certname+'</option>');
				vpntab_table_ciscotr4_td_select.append(option);
			}
		});
		//后续不同的连接类型，在vpntab_outer_table_tr4这个字段后面添加不同的内容
		//$("#vpndiv").append(vpntab_outer);
		
		
		//点击关闭事件
		close_btn.bind('click', function() {
			close_btn.remove();
			vpntab_outer.remove();
			var close_btnstrs =document.getElementsByName("closevpnconfigbtn"); 
			if(close_btnstrs.length==0){
				$("#vpnconfig").remove();
				$("#addnewvpncfgbutton").hide();
				strategyConfiguration.initNoVpnCfgDiv();
			}
		});
		//连接类型
		vpntab_outer_table_tr2_select.bind('change',function() {
			var vpnType = $(this).val();
			if(vpnType==1){//l2tp
				vpntab_table_pptptr1.remove();
				vpntab_table_l2tptr4.remove();
				vpntab_table_l2tptr1.remove();
				vpntab_table_ciscotr2.remove();
				vpntab_table_l2tptr2_pwd.remove();
				vpntab_outer_table_tr4.after(vpntab_table_l2tptr4).after(vpntab_table_l2tptr3).after(vpntab_table_l2tptr1);
				$("input[name='RSA']").each(function(){
					$(this).removeAttr("checked");
				});
				$("input[name='RSA']").bind('change',function(){
					var rsa = $(this).val();
					if(rsa=="true"){
						vpntab_table_l2tptr1.after(vpntab_table_l2tptr2_pwd);
					}else{
						vpntab_table_l2tptr2_pwd.remove();
					}
				});
				$("input[name='RSA'][value=true]").click();
			}else if(vpnType==2){//pptp
				vpntab_table_l2tptr1.remove();
				vpntab_table_l2tptr3.remove();
				vpntab_table_l2tptr4.remove();
				vpntab_table_ciscotr2.remove();
				vpntab_table_l2tptr2_pwd.remove();
				vpntab_outer_table_tr4.after(vpntab_table_l2tptr4).after(vpntab_table_pptptr1).after(vpntab_table_l2tptr1);
				$("input[name='RSA']").each(function(){
					$(this).removeAttr("checked");
				});
				$("input[name='RSA']").bind('change',function(){
					var rsa = $(this).val();
					if(rsa=="true"){
						vpntab_table_l2tptr1.after(vpntab_table_l2tptr2_pwd);
					}else{
						vpntab_table_l2tptr2_pwd.remove();
					}
				});
				$("input[name='RSA'][value=true]").click();
			}else if(vpnType==3){
				vpntab_table_pptptr1.remove();
				vpntab_table_l2tptr3.remove();
				vpntab_table_l2tptr4.remove();
				vpntab_table_l2tptr1.remove();
				vpntab_table_l2tptr2_pwd.remove();
				vpntab_outer_table_tr4.after(vpntab_table_ciscotr2).after(vpntab_table_ciscotr1);
				//用户鉴定
				vpntab_table_ciscotr2_td_select.bind('change',function(){
					var authenticationMethod = $(this).val();
					if(authenticationMethod=="Password"){
						vpntab_table_ciscotr4.remove();
						vpntab_table_ciscotr2.after(vpntab_table_l2tptr2_pwd);
					}else if(authenticationMethod=="Certificate"){
						vpntab_table_l2tptr2_pwd.remove();
						vpntab_table_ciscotr2.after(vpntab_table_ciscotr4);
					}
				});
				vpntab_table_ciscotr2_td_select.val("Password");
				vpntab_table_ciscotr2_td_select.customSelect("Password");
				vpntab_table_ciscotr2_td_select.change();
			}else if(vpnType==4||vpnType==5||vpnType==6){
				vpntab_table_ciscotr1.remove();
				vpntab_table_pptptr1.remove();
				vpntab_table_l2tptr3.remove();
				vpntab_table_l2tptr4.remove();
				vpntab_table_l2tptr1.remove();
				vpntab_outer_table_tr4.after(vpntab_table_ciscotr2);
				//用户鉴定
				vpntab_table_ciscotr2_td_select.bind('change',function(){
					var authenticationMethod = $(this).val();
					if(authenticationMethod=="Password"){
						vpntab_table_ciscotr4.remove();
						vpntab_table_ciscotr2.after(vpntab_table_l2tptr2_pwd);
					}else if(authenticationMethod=="Certificate"){
						vpntab_table_l2tptr2_pwd.remove();
						vpntab_table_ciscotr2.after(vpntab_table_ciscotr4);
					}
				});
				vpntab_table_ciscotr2_td_select.val("Password");
				vpntab_table_ciscotr2_td_select.customSelect("Password");
				vpntab_table_ciscotr2_td_select.change();
			}
		});
		
		//代理
		vpntab_outer_table_tr5_td2_select.bind('change',function(){
			var proxyType = $(this).val();
			if(proxyType==1){
				vpntab_outer_table_tr6.remove();
				vpntab_outer_table_tr5.after(vpntab_outer_table_tr7).after(vpntab_outer_table_tr8).after(vpntab_outer_table_tr9);
			}else if(proxyType==2){
				vpntab_outer_table_tr7.remove();
				vpntab_outer_table_tr8.remove();
				vpntab_outer_table_tr9.remove();
				vpntab_outer_table_tr5.after(vpntab_outer_table_tr6);
			}else{
				vpntab_outer_table_tr6.remove();
				vpntab_outer_table_tr7.remove();
				vpntab_outer_table_tr8.remove();
				vpntab_outer_table_tr9.remove();
			}
		});
		vpntab_outer_table_tr2_select.change();
		//是否修改
		strategyConfiguration.changeValue();
	},
	stoppolicy:function(id,status){
		if(status==1){
			$("#textMes").html("确定停用吗？");
		}else{
			$("#textMes").html("确定启用吗？");
		}
		$("#confirmDialog").dialog({
			buttons:[
					{text:'确定',cls:"blue",handler:function(){
						var url ='./w?sid=' + sid + '&cmd=CONSOLE_BYOD_MDM_SAFETYWARNING_STRATEGYCONFIG_UPDATESTATUS';
						var params={
							id:id
						};
						awsui.ajax.post(url, params, function(responseObject) {
							if(responseObject.result=="ok"){
								if(status==1){
									$.simpleAlert("停用成功","ok",1000);
								}else{
									$.simpleAlert("启用成功","ok",1000);
								}
								strategyConfiguration.loadpolicylist();
							}
						},'json');	 
						$("#confirmDialog").dialog("close");
					}},
					{text:'取消',handler:function(){
						$("#confirmDialog").dialog("close");
					}}
				],
				buttonAlign:"center"
		});
	},
	//删除配置策略
	deletepolicy:function(id,filename){
		$("#textMes").html("确定删除吗？");
		$("#confirmDialog").dialog({
			buttons:[
					{text:'确定',cls:"blue",handler:function(){ 
						var url ='./w?sid=' + sid + '&cmd=CONSOLE_BYOD_MDM_SAFETYWARNING_STRATEGYCONFIG_DELETE';
						var params={
							id:id,
							filename:filename
						};
						awsui.ajax.post(url, params, function(responseObject) {
							if(responseObject.result=="ok"){
								$.simpleAlert("删除成功","ok",1000);
								strategyConfiguration.loadpolicylist();
							}
						},'json');	 
						$("#confirmDialog").dialog("close");
					}},
					{text:'取消',handler:function(){
						$("#confirmDialog").dialog("close");
					}}
				],
				buttonAlign:"center"
		});
	},
	//加载配置策略列表
	loadpolicylist:function(){
		$("#policylist").empty();
		var url ='./w?sid=' + sid + '&cmd=CONSOLE_BYOD_MDM_SAFETYWARNING_STRATEGYCONFIG_LIST';
		var params={};
		awsui.ajax.post(url, function(responseObject) {
            $("#listContentDiv").find(".awsui-message-page").remove();
            var $table = $("#policylist").parent().parent().parent().parent().parent();
			if (responseObject.data.htmlstr==="无数据") {
                $table.before("<div class='awsui-message-page'><div class='content'><span class='icon' message-type='no_content'><img src='../commons/js/jquery/themes/default/ui/images/messagePage/no_content.png' ></span><span class='title'>"+responseObject.data.htmlstr+"</span></div></div>");
                $table.hide();
               $(".awsui-message-page").height(300);
			}else {
                $("#policylist").html(responseObject.data.htmlstr);
                $table.show();
			}

            $("#searchText").val("");
            $(".awsui-message-page-wrap").hide();

		},'json');	
	},
	/********************************************************编辑********************************************************/
	details:function(id,name){
		//点击添加显示第一个tab页
		$("#routine").click();
		//回显信息
		strategyConfiguration.showDetails(id,name);
		//分配范围
		$("#allocationrange").empty();
   		var params={
	    	id:id
	    };
		var url = './w?sid=' + sid + '&cmd=CONSOLE_BYOD_MDM_SAFETYWARNING_STRATEGYCONFIG_SECURITY_PAGE';
		awsui.ajax.post(url, params,function(responseObject) {
			$("#allocationrange").html(responseObject);
			initSecs();
		});
		//分配
		var height = $(window).height()-120;
		$("#addStrategyDialog").width(850).height(height);
		$("#content").height(height-110);
		$("#easy-content").height($("#content").height()-35).css("overflow","auto");
		
		$("#addStrategyDialog").dialog({
			buttons:[
				{text:'保存',cls:"blue",handler:function(){ 
					strategyConfiguration.saveStrategyConfig(id,"edit");
				}},
				{text:'取消',handler:function(){
					$("#addStrategyDialog").dialog("close");
				}}
			],
			buttonAlign:"right"
		});
	},
	showDetails:function(id,name){
		$("#wificfgdiv").empty();
		$("#certdiv").empty();
		$("#vpndiv").empty();
		var url ='./w?sid=' + sid + '&cmd=CONSOLE_BYOD_MDM_SAFETYWARNING_STRATEGYCONFIG_GETDETAILS';
		var params={
			id:id,
			name:name
		};
		awsui.ajax.post(url,params, function(responseObject) {
			if(responseObject.result=="ok"){
				var data = responseObject.data;
				var wificfgdata = data.wificfgdata;
				var cercfgdata = data.cercfgdata;
				var vpncfgdata = data.vpncfgdata;
				var routinename = $("#routinename");
				routinename.val(data.name);
				routinename.attr("readonly","readonly");
				$("#routinedesc").val(data.desc);
   				$("#crack").check("option", "checked", data.crack);
				$("#camera").check("option", "checked", data.allowCamera);
				$("#screencapture").check("option", "checked", data.allowScreenShot);
				$("#facetime").check("option", "checked", data.allowVideoConferencing);
				$("#automaticroaming").check("option", "checked", data.allowGlobalBackgroundFetchWhenRoaming);
				$("#siri").check("option", "checked", data.allowAssistant);
				$("#lockedsiri").check("option", "checked", data.allowAssistantWhileLocked);
				$("#voicedialing").check("option", "checked", data.allowVoiceDialing);
				$("#passbook").check("option", "checked",data.allowPassbookWhileLocked);
				$("#buy").check("option", "checked", data.allowInAppPurchases);
				$("#itunespwd").check("option", "checked", data.forceITunesStorePasswordEntry);
				$("#multiplayergames").check("option", "checked", data.allowMultiplayerGaming);
				$("#gamecenter").check("option", "checked", data.allowAddingGameCenterFriends);
				$("#youtube").check("option", "checked", data.allowYouTube);
				$("#iTunesStore").check("option", "checked", data.allowiTunes);
				$("#safari").check("option", "checked", data.allowSafari);
				$("#automaticfilling").check("option", "checked", data.safariAllowAutoFill);
				$("#fraudwarning").check("option", "checked", data.safariForceFraudWarning);
				$("#startJS").check("option", "checked", data.safariAllowJavaScript);
				$("#popupwindow").check("option", "checked", data.safariAllowPopups);
				//$('#control').val(data.safariAcceptCookies);
				//$("#control").customSelect(data.safariAcceptCookies);
				$("#backup").check("option", "checked", data.allowCloudBackup);
				$("#docsynch").check("option", "checked", data.allowCloudDocumentSync);
				$("#photostream").check("option", "checked", data.allowPhotoStream);
				$("#sharedphoto").check("option", "checked", data.allowSharedStream);
				$("#senddiagnosticdata").check("option", "checked", data.allowDiagnosticSubmission);
				$("#tls").check("option", "checked", data.allowUntrustedTLSPrompt);
				$("#forcedencryption").check("option", "checked", data.forceEncryptedBackup);
				
				$("#usepwd").check("option", "checked", data.isUsePwdChecked);
				console.log(data);
				if(data.isUsePwdChecked){	
					$("#simpledata").check("option", "checked", data.allowSimple);
					$("#alphanumeric").check("option", "checked", data.requireAlphanumeric);
					$("#minpwdlen").val(data.minLength+"");
					$("#minpwdlen").customSelect(data.minLength+"");
					$("#minimum").val(data.minComplexChars+"");
					$("#minimum").customSelect(data.minComplexChars+"");
					$("#pwdvalid").val(data.maxPINAgeInDays);
					$("#autolock").val(data.maxInactivity+"");
					$("#autolock").customSelect(data.maxInactivity+"");
					$("#pwdhistory").val(data.pinHistory);
					$("#lockgraceperiod").val(data.maxGracePeriod+"");
					$("#lockgraceperiod").customSelect(data.maxGracePeriod+"");
					$("#maxoffailedattempts").val(data.maxFailedAttempts+"");
					$("#maxoffailedattempts").customSelect(data.maxFailedAttempts+"");
				}
				//编辑时渲染证书模块
				if(cercfgdata.length>0){
					for(var cer=0;cer<cercfgdata.length;cer++){
						var cercfg = cercfgdata[cer];
						var uuid = cercfg.payloadUUID;
						var fileShowName = cercfg.payloadDisplayName;
						var fileIndex = cercfg.fileIndex;
						var realFileName = cercfg.realFileName;
						strategyConfiguration.renderCertTable(uuid,cer,fileShowName,fileIndex,realFileName);
						$("#certname_"+cer).val(fileShowName);
						if(fileIndex=="p12"){
							$("#certpwd_"+cer).val(cercfg.password);
						}
					}
				}else{
					strategyConfiguration.initNoCertCfgDiv();
				}
				//编辑时渲染wifi模块
				if(wificfgdata.length>0){
					$("#wificonfig").hide();
					//添加新配置
					var addnewcfgbutton = $('<a id="addnewcfgbutton" style="margin-top:10px;float:left;cursor: pointer;color: blue;" "javascript:void(0)" ></a>');
					addnewcfgbutton.text("添加新配置");
					$("#wificfgdiv").append(addnewcfgbutton);
					var index ;
					for(var i=0;i<wificfgdata.length;i++){
						var wificfg = wificfgdata[i];
						index = i;
						strategyConfiguration.renderWifiTable(i,addnewcfgbutton);
						$("#ssid_"+i).val(wificfg.SSID_STR);
						$("#autoadded_"+i).check("option", "checked", wificfg.autoJoin);
						$("#hiddennetwork_"+i).check("option", "checked", wificfg.HIDDEN_NETWORK);
						
						var safetype = $("#safytytype_"+i);
						safetype.val(wificfg.safetytype+"");
						safetype.customSelect(wificfg.safetytype+"");
						safetype.change();
						if(("password" in wificfg) ){
							$("#wifipwd_"+i).val(wificfg.password);
						}
						
						var proxyType = $("#proxyType_"+i);
						proxyType.val(wificfg.proxyType+"");
						proxyType.customSelect(wificfg.proxyType+"");
						proxyType.change();
						var proxyAuto = wificfg.proxyAuto;
						if(proxyAuto!=null){
							$("#proxyPACURL_"+i).val(wificfg.proxyAuto.proxyPACURL);
						}
						var proxyManual = wificfg.proxyManual;
						if(proxyManual!=null){
							$("#proxyPassword_"+i).val(wificfg.proxyManual.proxyPassword);
							$("#proxyServer_"+i).val(wificfg.proxyManual.proxyServer);
							$("#proxyServerPort_"+i).val(wificfg.proxyManual.proxyServerPort);
							$("#proxyUsername_"+i).val(wificfg.proxyManual.proxyUsername);
						}
						
						if(("acceptEAPTypes" in wificfg) ){
							if(wificfg.acceptEAPTypes.length>0){
								for(var ii=0;ii<wificfg.acceptEAPTypes.length;ii++){
									$("#tablewifi_"+i+" [class='accepteaptypes'][value='"+wificfg.acceptEAPTypes[ii]+"']").prop("checked",true);
								}
							}
						}
						if(("eapFastUsePac" in wificfg) ){
							$("#eap-fast-use-pac_"+i).prop("checked",wificfg.eapFastUsePac);
						}
						if(("eapFastProvisionPac" in wificfg) ){
							$("#eap-fast-yz-pac_"+i).prop("checked",wificfg.eapFastProvisionPac);
						}
						if(("eapFastUsePac" in wificfg) ){
							$("#eap-fast-nmyz-pac_"+i).prop("checked",wificfg.eapFastUsePac);
						}
						if(("ttlsInnerAuthentication" in wificfg) ){
							$("#internal-identity_"+i).val(wificfg.ttlsInnerAuthentication+"");
							$("#internal-identity_"+i).customSelect(wificfg.ttlsInnerAuthentication+"");
						}
						if(("userName" in wificfg) ){
							$("#username_"+i).val(wificfg.userName);
						}
						if(("oneTimeUserPassword" in wificfg) ){
							var connect = $("#connectionpwd_"+i);
							connect.prop("checked",wificfg.oneTimeUserPassword);
							connect.change();
						}
						if(("userPassword" in wificfg) ){
							$("#eap-pwd_"+i).val(wificfg.userPassword);
						}
						if(("payloadCertificateUUID" in wificfg) ){
							$("#identity-cert_"+i).val(wificfg.payloadCertificateUUID);
							$("#identity-cert_"+i).customSelect(wificfg.payloadCertificateUUID);
						}
						if(("outerIdentity" in wificfg) ){
							$("#external-identity_"+i).val(wificfg.outerIdentity);
						}
						if(("payloadCertificateAnchorUUID" in wificfg)){
							if(wificfg.payloadCertificateAnchorUUID.length>0){
								for(var ii=0;ii<wificfg.payloadCertificateAnchorUUID.length;ii++){
									$("#tablewifi_"+i+" [class='trustedServerNamesCheckbox'][value='"+wificfg.payloadCertificateAnchorUUID[ii]+"']").prop("checked",true);
								}
							}
						}
						if(("TLSTrustedServerNames" in wificfg) ){
							if(wificfg.TLSTrustedServerNames.length>0){
								for(var ii=0;ii<wificfg.TLSTrustedServerNames.length;ii++){
									strategyConfiguration.addtrustedservernames(ii);
									$("#servername_"+ii+"_"+trustedservernum).val(wificfg.TLSTrustedServerNames[ii]);
								}
							}
						}
					}
					//点击添加新配置按钮事件
					$("#addnewcfgbutton").bind('click', function() {
						isUpdate = true;
						index=index+1;
						strategyConfiguration.renderWifiTable(index,addnewcfgbutton);
					});
				}else{
					strategyConfiguration.initNoWifiCfgDiv();
				}
				
				//编辑时渲染vpn模块
				if(vpncfgdata.length>0){
					$("#vpnconfig").hide();
					//添加新配置
					var addnewvpncfgbutton = $('<a id="addnewvpncfgbutton" style="margin-top:10px;float:left;cursor: pointer;color: blue;" "javascript:void(0)" ></a>');
					addnewvpncfgbutton.text("添加新配置");
					$("#vpndiv").append(addnewvpncfgbutton);
					var index ;
					for(var i=0;i<vpncfgdata.length;i++){
						index = i;
						var vpncfg = vpncfgdata[i];
						strategyConfiguration.renderVpnTable(i,addnewvpncfgbutton);
						//连接名称
						$("#UserDefinedName_"+i).val(vpncfg.userDefinedName);
						//连接类型
						var vpntype = $("#VPNType_"+i);
						vpntype.val(vpncfg.vpnType+"");
						vpntype.customSelect(vpncfg.vpnType+"");
						vpntype.change();
						//服务器
						$("#commRemoteAddress_"+i).val(vpncfg.commRemoteAddress);
						//账户
						$("#authName_"+i).val(vpncfg.authName);
						//用户鉴定
						$("input[name=RSA][value="+vpncfg.RSA+"]").click();
						//密码
						$("#authPassword_"+i).val(vpncfg.authPassword);
						//共享密钥
						$("#sharedSecret_"+i).val(vpncfg.sharedSecret);
						//发送全部流量
						var over = false;
						if(vpncfg.overridePrimary==1){
							over = true;
						}
						$("#overridePrimary_"+i).prop("checked",over);
						//加密级别
						var securityLevel = $("#securityLevel_"+i);
						securityLevel.val(vpncfg.securityLevel+"");
						securityLevel.customSelect(vpncfg.securityLevel+"");
						securityLevel.change();
						//组别
						$("#vendorConfig_"+i).val(vpncfg.vendorConfig);
						//用户鉴定
						var authenticationMethod = $("#authenticationMethod_"+i);
						authenticationMethod.val(vpncfg.authenticationMethod+"");
						authenticationMethod.customSelect(vpncfg.authenticationMethod+"");
						authenticationMethod.change();
						//身份证书
						var payloadCertificateUUID = $("#payloadCertificateUUID_"+i);
						payloadCertificateUUID.val(vpncfg.payloadCertificateUUID+"");
						payloadCertificateUUID.customSelect(vpncfg.payloadCertificateUUID+"");
						payloadCertificateUUID.change();
						//代理
						var proxyType = $("#vpnProxyType_"+i);
						proxyType.val(vpncfg.proxyType+"");
						proxyType.customSelect(vpncfg.proxyType+"");
						proxyType.change();
						var proxyAuto = vpncfg.vpnProxyAuto;
						if(proxyAuto!=null&&proxyAuto.proxyAutoConfigURLString!=""){
							$("#vpnProxyPACURL_"+i).val(vpncfg.proxyAuto.proxyAutoConfigURLString);
						}
						var proxyManual = vpncfg.vpnProxyManual;
						if(proxyManual!=null){
							if(proxyManual.HTTPProxyPassword!=""&&typeof(proxyManual.HTTPProxyPassword)!="undefined"){
								$("#vpnProxyPassword_"+i).val(vpncfg.proxyManual.HTTPProxyPassword);
							}
							if(proxyManual.proxyAddress!=""&&typeof(proxyManual.proxyAddress)!="undefined"){
								$("#vpnProxyServer_"+i).val(vpncfg.proxyManual.proxyAddress);
							}
							if(proxyManual.port!=""&&typeof(proxyManual.port)!="undefined"){
								$("#vpnProxyServerPort_"+i).val(vpncfg.proxyManual.port);
							}
							if(proxyManual.HTTPProxyUsername!=""&&typeof(proxyManual.HTTPProxyUsername)!="undefined"){
								$("#vpnProxyUsername_"+i).val(vpncfg.proxyManual.HTTPProxyUsername);
							}
						}
					}
					//点击添加新配置按钮事件
					$("#addnewvpncfgbutton").bind('click', function() {
						isUpdate = true;
						index=index+1;
						strategyConfiguration.renderVpnTable(index,addnewvpncfgbutton);
					});
				}else{
					strategyConfiguration.initNoVpnCfgDiv();
				}
			}
		},'json');	
	},
	//清除缓存
	resetParams:function(){
		//清除常规缓存
		$("#routinename").val("");
		$("#routinedesc").val("");
		//清除限制缓存
	    $("input[name='frmparam_checked']").each(function () {
	  		$(this).check("option", "checked",true);
	    });
	    $("input[name='frmparam_nochecked']").each(function () {
	  		$(this).check("option", "checked",false);
	    });
	    //清除密码缓存
	    $("select[name='frmparam_select']").each(function () {
	  		$(this).val("-1");
			$(this).customSelect("-1");
	    });
	   $("#pwdvalid").val("");
	   $("#pwdhistory").val("");
	    //清除WIFI缓存
	    $("#wificfgdiv").empty();
		strategyConfiguration.initNoWifiCfgDiv();
		//清除证书缓存
		$("#certdiv").empty();
		strategyConfiguration.initNoCertCfgDiv();
		//清除vpn缓存
		$("#vpndiv").empty();
		strategyConfiguration.initNoVpnCfgDiv();
	}
};
function jsonToString(obj) {
	var THIS = this;
	switch (typeof(obj)) {
	case 'string':
		return '"' + obj.replace(/(["\\])/g, '\\$1') + '"';
	case 'array':
		return '[' + obj.map(THIS.jsonToString).join(',') + ']';
	case 'object':
		if (obj instanceof Array) {
			var strArr = [];
			var len = obj.length;
			for (var i = 0; i < len; i++) {
				strArr.push(THIS.jsonToString(obj[i]));
			}
			return '[' + strArr.join(',') + ']';
		} else if (obj == null) {
			return 'null';
		} else {
			var string = [];
			for (var property in obj) string.push(THIS.jsonToString(property) + ':' + THIS.jsonToString(obj[property]));
			return '{' + string.join(',') + '}';
		}
	case 'number':
		return obj;
	case 'boolean':
		return '"' + obj + '"';
	case false:
		return obj;
	}
}

function getUUID(){
	uuid=Math.uuidFast().toLowerCase();
	return uuid;
}