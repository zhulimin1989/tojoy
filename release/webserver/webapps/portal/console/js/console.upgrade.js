var versiondata = [];
var prefix = typeof(homePageId) == "string" ? "CONSOLE" : "COE";//升级程序共用，需要使用不同的cmd

$(document).ready(function() {
	initPlatformVersionAction();
	initUIComponentDate('installDate',"");
	initUIComponentDate('degradeDate',"");
});

function initPlatformVersionAction() {
	if ($("#version-img").length > 0 && isPaaSCloud) {
		$("#version-img").css("cursor", "printer");
		$("#onceinstalled").on("ifClicked",function(){
			if($("#onceinstalled").prop("checked")){
				$("#installDateTd").show();
			}else{
				$("#installDateTd").hide();
			}
		});
		
		$("#oncedegrade").on("ifClicked",function(){
			if($("#oncedegrade").prop("checked")){
				$("#degradeDateTd").show();
			}else{
				$("#degradeDateTd").hide();
			}
		});
		
		checkPlatformVersion(false, true);
		$("#version-img").off("click").on("click", function() {
			checkPlatformVersion(false, true);
			$("#gridDiv").show();
			$("#detailDiv").hide();
			$("#degradeDiv").hide();
			$("#versionListDiv").popbox({
				target:$("#version-img"),
				width:460,
				height:230
			});
		});
	}
}



function checkPlatformVersion(isPreviewPatch, isAuto) {
	$("#versionlistTr").hide();
	$("#versionlistTr").hide();
	$("#noVersionTr").hide();
	if(!isPreviewPatch){
		$("#ispreviewpatch").check("uncheck");
	}
	$("#oncedegrade").check("uncheck");
	$("#onceinstalled").check("uncheck");
	$("#installDate").val("");
	$("#degradeDate").val("");
	$("#noVersionTr").hide();
	//界面初始化的时候调用一次不查询预览版的请求
	awsui.ajax.request({
		type : "POST",
		url : "../r/jd",
		dataType : "json",
		alert : false,
		data : {
			sid: $("#sid").val(),
			cmd: prefix == "CONSOLE" ? prefix + '_ADMIN_CHECK_PLATFORM_VERSION' : 'com.actionsoft.apps.coe.pal_admin_platform_version_check',
			isPreviewPatch: isPreviewPatch
		},
		success : function(r) {
			if (r.result == "ok") {
				$("#version-img").attr("src",r.firstVersionShow);
				$("#nowVersion").html(r.nowVersion);
				if(r.data.length>0){
					$("#versionlistTr").show();
					$("#versionListTable").empty();
					versiondata = r.data;
					$("#version-img").attr("src",r.firstVersionShow);
					$("#version-img").show();
					for(var i=0;i<versiondata.length;i++){
						var data = versiondata[i];
						var num =i+1;
						if(data.opstate!='upgraded' && data.opstate!='deplanning'){
							$("#versionListTable").append("<tr><td>"+data.versionid+"</td><td align='center'>"+data.releasetypestr+"</td><td align='center'>"+data.opstatestr+"</td><td align='center'><a style='color:#666;' href='javascript:void(0)' onclick=\"showVersionDetail("+i+");return false;\">" + 详情 + "</a></td></tr>");
						}else{
							if(data.isdegrade=='1' && data.showdegrade==true){
								$("#versionListTable").append("<tr><td>"+data.versionid+"</td><td align='center'>"+data.releasetypestr+"</td><td align='center'>"+data.opstatestr+"</td><td align='center'><a style='color:#666;' href='javascript:void(0)' onclick=\"showUpgradeDetail("+i+");return false;\">" + 降级 + "</a></td></tr>");
							}else{
								$("#versionListTable").append("<tr><td>"+data.versionid+"</td><td align='center'>"+data.releasetypestr+"</td><td align='center'>"+data.opstatestr+"</td><td align='center'><a style='color:#666;' href='javascript:void(0)' onclick=\"showUpgradeDetail("+i+");return false;\">" + 不能降级 + "</a></td></tr>");
							}
						}
					}
				}else{
					$("#noVersionTr").show();
				}
			} else {
				if (isAuto == false) {
					$.simpleAlert(r.msg, r.result);
				}
			}
		}
	});
}

function showVersionDetail(id){
	var record = versiondata[id];
	$("#gridDiv").hide();
	$("#detailDiv").show();
	$("#installTable").hide();
	$("#planningtable").hide();
	$("#preparedata").hide();
	$("#versionidTd").html(record.versionid);
	$("#filesizeTd").html(record.filesize+"MB");
	$("#releasedateTd").html(record.releasedate);
	$("#updatecontentTd").html(record.updatecontent);
	$("#downloadTd").html("<button id='downloading' onclick='downloadFile("+id+")' type='button' class='button blue' style='display:none;margin:0px;float:right;'>" + 下载 + "</button><button id='preparedata'  type='button' class='button blue disable' style='display:none;margin:0px;float:right;' disabled='disabled'>" + 下载 + "</button><button id='cancelDownload' type='button' class='button blue' style='margin:0px;float:right;display:none;' onclick='cancelDownload("+id+")'>" + 取消 + "</button><button type='button' class='button blue' style='margin:0px;float:right;display:none;' id='downloaded'>" + 已下载 + "</button>");
	$("#downloadState").hide();
	if(record.opstate != ''){
		if(record.opstate=='downloading'){
			$("#downloadState").show();
			$("#downloading").hide();
			$("#downloaded").hide();
			$("#percent").show();
			$("#downloadTd").show();
			if(record.complete == true){
				$("#cancelDownload").show();
			}else{
				$("#preparedata").show();
			}
		}else{
			$("#downloading").hide();
			$("#downloaded").hide();
			$("#cancelDownload").hide();
			if(record.opstate=='downloaded'){
				$("#planningtable").hide();
				$("#installTable").show();
				$("#downloaded").hide();
				$("#cancelInstallDiv").hide();
				$("#installDateTd").show();
			}else if(record.opstate=='planning'){
				$("#downloadTd").hide();
				$("#planningtable").show();
				$("#cancelInstallDiv").show();
				$("#installTable").hide();
				$("#planningmessage").html(record.planmsg);
			}
		}
	}else{
		$("#downloadTd").show();
		$("#planningtable").hide();
		$("#cancelInstallDiv").hide();
		$("#installTable").hide();
		$("#downloading").show();
		$("#downloadState").show();
		$("#percent").hide();
		
	}
	$("#versionidStr").val(record.versionid);
}

function showUpgradeDetail(id){
	var record = versiondata[id];
	$("#gridDiv").hide();
	$("#detailDiv").hide();
	$("#degradeDiv").show();
	$("#degradeTable").hide();
	$("#plandegradetable").hide();
	$("#upVersionid").html(record.versionid);
	$("#upgradeDate").html(record.opdate);
	$("#versionType").html(record.releasetype=='1'?正式版:预览版);
	$("#idDegrade").html(record.isdegrade=='1'?是:否);
	if(record.opstate == 'deplanning'){
		$("#degradeTable").hide();
		$("#plandegradetable").show();
		$("#plandegrademessage").html(record.planmsg);
		$("#cancelDegradetDiv").show();
	}else if(record.opstate == 'upgraded' && record.isdegrade=='1'){
		$("#degradeTable").show();
		$("#plandegradetable").hide();
		$("#cancelDegradetDiv").hide();
		$("#degradeDateTd").show();
	}else{
		$("#degradeTable").hide();
		$("#plandegradetable").hide();
		$("#cancelDegradetDiv").hide();
	}
	$("#versionidStr").val(record.versionid);
}

function goBack(){
	$("#detailDiv").hide();
	$("#degradeDiv").hide();
	checkPlatformVersion($('#ispreviewpatch').prop('checked'), true);
	$("#gridDiv").show();
}
function downloadFile(id){
	var record = versiondata[id];
	$("#downloading").hide();
	$("#preparedata").show();
	$("#downloaded").hide();
	$("#cancelDownload").hide();
	var intId = self.setInterval(function() {
		awsui.ajax.request({
			type : "POST",
			url : "../r/jd",
			dataType : "json",
			alert : false,
			data : {
				sid: $("#sid").val(),
				cmd: prefix == "CONSOLE" ? prefix + '_ADMIN_DOWNLOAD_PLATFORM_VERSION' : 'com.actionsoft.apps.coe.pal_admin_platform_version_download',
				url: record.url,
				filesize: record.filesize,
				versionid: record.versionid,
				md5digest: record.md5digest,
				isdegrade: record.isdegrade,
				releasetype: record.releasetype
			},
			ok : function(r) {
				if(r.data.data.state=='success'){
					if(r.data.removeCache=='remove'){
						window.clearInterval(intId);
					}
					$("#downloading").hide();
					$("#downloaded").hide();
					$("#cancelDownload").hide();
					$('.version_mask').css('width', '0%');
					$('.version_result').html('');
					if(record.md5digest.toLowerCase()==r.data.data.title){
						$("#downloadState").hide();
						$("#installTable").show();
						$("#downloadTd").hide();
						$.simpleAlert(record.versionid+".zip" + 升级包下载成功, "ok");
					}else{
						$("#downloading").show();
						$("#downloaded").hide();
						$("#preparedata").hide();
						if(r.data.data.order != 'stop'){
							$.simpleAlert(record.versionid+".zip " + 升级包校验未通过请重新下载, "info");
						}
					}
				}else{
					if(r.data.data.complete==true){
						var versionId = $("#versionidStr").val();
						if(versionId == r.data.data.objectId){
							$("#downloadState").show();
							$("#percent").show();
							$("#preparedata").hide();
							$("#cancelDownload").show();
							var percent = (r.data.data.nowNum / r.data.data.total) * 100;
							$('.version_mask').css('width', percent + '%');
							$('.version_result').html(Math.floor(percent) + '%');
						}
					}else{
						$('.version_result').html(准备数据);
					}
				}
			},
			err : function(r){
				window.clearInterval(intId);
				$("#preparedata").hide();
				$("#downloading").show();
				$("#downloaded").hide();
				$("#cancelDownload").hide();
				$('.version_mask').css('width', '0%');
				$('.version_result').html('');
				$.simpleAlert(版本+record.versionid+下载失败, "info");
			}
		});
	}, 1000);
	
}


function cancelDownload(id){
	var record = versiondata[id];
	$("#preparedata").show();
	$("#downloaded").hide();
	$("#cancelDownload").hide();
	awsui.ajax.request({
		type : "POST",
		url : "../r/jd",
		dataType : "json",
		alert : false,
		data : {
			sid: $("#sid").val(),
			cmd: prefix == "CONSOLE" ? prefix + '_ADMIN_CANCEL_DOWNLOAD_PLATFORM_VERSION' : 'com.actionsoft.apps.coe.pal_admin_platform_version_cancel',
			versionid: record.versionid
		},
		ok : function(r) {
			if(r.result=='ok'){
				$('.version_mask').css('width', '0%');
				$('.version_result').html('');
				setTimeout(function () {
					$("#preparedata").hide();
					$("#downloading").show();
				}, 1000);
			}
		},
		err : function(r){
			$.simpleAlert(r.msg, r.result);
		}
	});
	
}

function installPatch(){
	var state = '1';
	if($("#onceinstalled").prop("checked")){
		state = '2';
	}else{
		if($("#installDate").val()==''){
			$.simpleAlert(计划升级时必须选择升级时间, "info");
			return false;
		}
	}
	var options = {
		title : 提示,
		content:升级操作会重启平台确定升级,
		model:false,
		secondaryConfirm: true, //是否支持二次确认
		secondaryConfirmInfo:是确定, //二次确认时checkbox后的信息
		onConfirm:function(){
			awsui.ajax.request({
				type : "POST",
				url : "../r/jd",
				dataType : "json",
				alert : false,
				data : {
					sid: $("#sid").val(),
					cmd: prefix == "CONSOLE" ? prefix + '_ADMIN_CHANGE_UPGRADE_STATE' : 'com.actionsoft.apps.coe.pal_admin_upgrade_sataus_change',
					op: 'planning',
					plandate: $("#installDate").val(),
					state: state,
					versionid: $("#versionidStr").val()
				},
				ok : function(r) {
					if(r.result=='ok'){
						$("#installTable").hide();
						$("#planningtable").show();
						$("#planningmessage").html(r.data.message);
						if(state=='1'){
							$("#cancelInstallDiv").show();
						}else{
							$("#cancelInstallDiv").hide();
						}
					}else{
						$.simpleAlert(r.msg, "info");
					}
				},
				err : function(r){
					$.simpleAlert(r.msg, r.result);
				}
			});
		}
	};
	$.confirm(options);
}


function degradePatch(){
	var state = '1';
	if($("#oncedegrade").prop("checked")){
		state = '2';
	}else{
		if($("#degradeDate").val()==''){
			$.simpleAlert(计划降级时必须选择降级时间, "info");
			return false;
		}
	}
	var options = {
		title : 提示,
		content:降级操作会重启平台确定降级,
		model:false,
		secondaryConfirm: true, //是否支持二次确认
		secondaryConfirmInfo:是确定, //二次确认时checkbox后的信息
		onConfirm:function(){
			awsui.ajax.request({
				type : "POST",
				url : "../r/jd",
				dataType : "json",
				alert : false,
				data : {
					sid: $("#sid").val(),
					cmd: prefix == "CONSOLE" ? prefix + '_ADMIN_CHANGE_UPGRADE_STATE' : 'com.actionsoft.apps.coe.pal_admin_upgrade_sataus_change',
					op: 'deplanning',
					plandate: $("#degradeDate").val(),
					state: state,
					versionid: $("#versionidStr").val()
				},
				ok : function(r) {
					if(r.result=='ok'){
						$("#degradeTable").hide();
						$("#plandegradetable").show();
						$("#plandegrademessage").html(r.data.message);
						if(state=='1'){
							$("#cancelDegradetDiv").show();
						}else{
							$("#cancelDegradetDiv").hide();
						}
					}else{
						$.simpleAlert(计划或立即降级失败请重试, "info");
					}
				},
				err : function(r){
					$.simpleAlert(r.msg, r.result);
				}
			});
		}
	};
	$.confirm(options);
}


function cancelInstallPatch(){
	$("#installDate").val("");
	$("#onceinstalled").check("uncheck");
	awsui.ajax.request({
		type : "POST",
		url : "../r/jd",
		dataType : "json",
		alert : false,
		data : {
			sid: $("#sid").val(),
			cmd: prefix == "CONSOLE" ? prefix + '_ADMIN_CHANGE_UPGRADE_STATE' : 'com.actionsoft.apps.coe.pal_admin_upgrade_sataus_change',
			op: 'planning',
			plandate: '',
			state: '0',
			versionid: $("#versionidStr").val()
		},
		ok : function(r) {
			if(r.result=='ok'){
				$("#planningtable").hide();
				$("#installTable").show();
				$("#downloaded").hide();
				$("#cancelInstallDiv").hide();
			}else{
				$.simpleAlert(取消计划升级失败请重试, "info");
			}
		},
		err : function(r){
			$.simpleAlert(r.msg, r.result);
		}
	});
}

function cancelDegradetPatch(){
	$("#degradeDate").val("");
	$("#oncedegrade").check("uncheck");
	awsui.ajax.request({
		type : "POST",
		url : "../r/jd",
		dataType : "json",
		alert : false,
		data : {
			sid: $("#sid").val(),
			cmd: prefix == "CONSOLE" ? prefix + '_ADMIN_CHANGE_UPGRADE_STATE' : 'com.actionsoft.apps.coe.pal_admin_upgrade_sataus_change',
			op: 'deplanning',
			plandate: '',
			state: '0',
			versionid: $("#versionidStr").val()
		},
		ok : function(r) {
			if(r.result=='ok'){
				$("#plandegradetable").hide();
				$("#degradeTable").show();
				$("#cancelDegradetDiv").hide();
			}else{
				$.simpleAlert(取消计划降级失败请重试, "info");
			}
		},
		err : function(r){
			$.simpleAlert(r.msg, r.result);
		}
	});
}


function initUIComponentDate(boItemName, config) {// 日期
	if ($("#" + boItemName).attr("type") == 'hidden') {
		return;
	}
	var isMobile = $("#isMobile").val();
	if (isMobile == "false" || isMobile == undefined || isMobile == false) {
		var date = new Date();
		date.setDate(date.getDate()+1);
		$("#" + boItemName).datepicker({ minDate: date });
	}
}
