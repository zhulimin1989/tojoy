var timeout_ImportCheck ;
var logId ;
$(document).ready(function(){
	//屏幕自适应
	renderAutoScreen();
	//导出
	exportEvent();
	//导出-对话框下一步按钮点击事件
	exportNextEvent();
	//导入
	importEvent();
	//导入-对话框下一步按钮点击事件
	importNextEvent();
	//初始化高亮
	initCodeMirror("mycode");
	//渲染左侧日志列表
	initLeftLogList();
	//左侧日志列表点击事件
	logListClickEvent();
	$(".orgimp_downloadlog").css("cursor","default");
	//默认显示第一行数据
	$('#logListTable tr:eq(0)').click();
	
});
/*************************导出功能*****************************/
/**导出按钮点击事件*/
function exportEvent(){
	$("#expbtn").unbind('click').bind('click',function(e){
		//默认显示第一个div内容
		$("#exportdlg_title_tit").text("导出");
		$("#exportdlg_title_info").text("选择导出的文件类型");
		$("#exportstep_1").show();
		$("#exportstep_2").hide();
		$("#exportstep_3").hide();
		$("#export_next").show();
		$("#export_download").hide();
//		$("#export_close").hide();
		//删除缓存的高亮显示,解决多次点击导出按钮还显示之前的内容
		$("#exportdlg").find(".CodeMirror").remove();
		$("#exportdlg").dialog();
		$("#exportdept").check("option","checked", true);
	});
}

/**导出-对话框下一步按钮点击事件*/
var timeout_ExportProgressBar ;
function exportNextEvent(){
	var exportType = "" ;
	$("input[name=exportradio]").on("ifChanged",function(){
		if($(this).prop("checked")){
			exportType = $(this).val() ;
		}
	});
	$("#export_next").unbind('click').bind('click',function(e){
		 if(exportType!=""){
			//导出excel文件方法
			exportExcFile(exportType);
			$("#exportdlg_title_tit").text("下载");
			$("#exportdlg_title_info").text("点击下载按钮下载到本地");
			$("#exportstep_1").hide();
			$("#exportstep_3").hide();
			$("#exportstep_2").show();
			//初始化高亮显示
			initCodeMirror("exportmsg");
			$(this).hide();
			$("#export_download").show();
//			$("#export_close").show();
			$("#export_download").find("span").removeClass("green").addClass("grayBtn");
			$("#export_download").removeAttr("href");
		}else{
			$.simpleAlert("请选择导出类型","warning",1000);
			return false;
		}
	});
}
/**导出excel文件*/
function exportExcFile(exportType){
	console.log("导出前BPMInstanceName--->"+BPMInstanceName);
	awsui.ajax.request({
	    url : "./jd",
	    method : "POST",
	    data : {
		    	sid : sid,
		    	type : exportType ,
		    	BPMInstanceName: BPMInstanceName,
		    	cmd : "com.actionsoft.apps.addons.orgimp_exportfile"
	    },
	    ok : function(r) {
	    	logId =  r.data.logId;
			BPMInstanceName = r.data.BPMInstanceName ;
	    	console.log("导出后--->"+BPMInstanceName);
	    	progressBarEvent(BPMInstanceName);
	    },
	    err:function(r){
	    	 $.simpleAlert("server exception");
	    }
	});
}
//渲染进度条
function progressBarEvent(){
	console.log("进度条方法开始时,BPMInstanceName--->"+BPMInstanceName,";logId-->"+logId);
	setTimeout(
		awsui.ajax.request({
			url : "./jd",
			method : "POST",
			data : {
				sid : sid,
				logId : logId,
				BPMInstanceName:BPMInstanceName,
				cmd : "com.actionsoft.apps.addons.orgimp_getprogressdata"
			},
			ok : function(r) {
				var data = r.data.progress;
				var result = r.data.resultExport ;
				var downloadUrl = r.data.downloadUrl ;
				BPMInstanceName = r.data.BPMInstanceName ;
				console.log("进度条方法ok--->"+BPMInstanceName);
				exportEditor.setValue(result);
				if(data!=0){
					var tmp = (data/100).toFixed(2);
					var overplus = tmp*100+"%";
					$("#progressviewRatio").css("width",overplus);
				}
				$("#export_progress").text(data+"%");
				var timeout_ExportProgressBar = setTimeout(progressBarEvent, 1000);	// 隔1m加载一次
				if(data==100){
					clearTimeout(timeout_ExportProgressBar);
					$("#export_download").show();
					$("#export_download").find("span").removeClass("grayBtn").addClass("green");
					$("#export_download").attr("href",downloadUrl);
					getLogList();
				}
			},
			err:function(r){
				$.simpleAlert("server exception");
			}
		}),1000
	);

}
/*************************导入功能*****************************/
/**导入按钮点击事件*/
function importEvent(){
	$("#impbtn").unbind('click').bind('click',function(e){
		$("#importdlg_title_tit").text("导入");
		$("#importdlg_title_info").text("提供导入文件的模板，提升导入成功率");
		$("#importstep_2").hide();
		$("#importstep_3").hide();
		$("#importstep_4").hide();
		$("#importstep_1").show();
		$("#importdlgbutton").show();
		$("#importdlgbutton_back").hide();
		$("#importdlgbutton_continue").hide();
		$("#importdlgbutton_closed").hide();
		//删除缓存的高亮显示,解决多次点击导入按钮还显示之前的内容
		$("#importdlg").find(".CodeMirror").remove();
		$("#importdlg").dialog();
		$("#importdept").check("option","checked", true);
		//导入-下载EXCEL模板按钮点击事件
		importDownloadEvent("1");//首次弹出对话框，默认导入部门。
	});
}
/**下载EXCEL模板点击事件*/
function importDownloadEvent(importType){
	getExcelFileUrl(importType);
	$("input[name=importradio]").on("ifChanged",function(){
		if($(this).prop("checked")){
			importType = $(this).val() ;
			//获取模板链接
			if(importType!=""){
				getExcelFileUrl(importType);
			}else{
				$.simpleAlert("请选择导入类型","warning",1000);
				return false;
			}
		}
	});
}
/**获取模板链接*/
function getExcelFileUrl(importType){
	console.log("获取模板链接开始时,BPMInstanceName--->"+BPMInstanceName);
	awsui.ajax.request({
	    url : "./jd",
	    method : "POST",
	    data : {
		    	sid : sid,
		    	type : importType ,
				BPMInstanceName:BPMInstanceName,
		    	cmd : "com.actionsoft.apps.addons.orgimp_exceltmpurl"
	    },
	    ok : function(r) {
	       var url = r.data.url;
			BPMInstanceName = r.data.BPMInstanceName ;
			console.log("获取模板链接OK,BPMInstanceName--->"+BPMInstanceName);
	       $("#import_download_excel").attr("href",url);
	    },
	    err:function(r){
	        $.simpleAlert("获取模板链接失败","error",1000);
	    }
	});
}
/**导入-对话框下一步按钮点击事件*/
function importNextEvent(){
	var importType = "" ;
	$("input[name=importradio]").on("ifChanged",function(){
		if($(this).prop("checked")){
			importType = $(this).val() ;
		}
	});
	$("#import_next").unbind('click').bind('click',function(e){
		if(importType!=""){
			$("#importdlg_title_tit").text("上传");
			$("#importdlg_title_info").text("选择本地的EXCEL文件上传");
			$("#importstep_1").hide();
			$("#importstep_3").hide();
			$("#importstep_4").hide();
			$("#importstep_2").show();
			$("#importdlgbutton").hide();
			$("#importdlgbutton_back").show();
			$("#importdlgbutton_closed").hide();
			//上传excel文件
			importUploadEvent(importType);
			//上一步
			importBackEvent(importType);
		}else{
			$.simpleAlert("请选择导入类型");
			return false;
		}
	});
}
function importBackEvent(importType){
	$("#import_back").unbind('click').bind('click',function(e){
		//点击上一步之后，直接关闭对话框遮罩问题
		$.mask("close") ;
		$("#importdlg_title_tit").text("导入");
		$("#importdlg_title_info").text("提供导入文件的模板，提升导入成功率");
		$("#importstep_2").hide();
		$("#importstep_3").hide();
		$("#importstep_4").hide();
		$("#importstep_1").show();
		$("#importdlgbutton").show();
		$("#importdlgbutton_back").hide();
		$("#importdlgbutton_closed").hide();
		//删除缓存的高亮显示,解决多次点击导入按钮还显示之前的内容
		$("#importdlg").find(".CodeMirror").remove();
		$("#importdlg").dialog();
		$("input[name=importradio][value="+importType+"]").check("option","checked", true);
		//导入-下载EXCEL模板按钮点击事件
		importDownloadEvent(importType);//点击上一步回到第一步骤，下载excel模板的链接对应选中的类型
	});
}
/**导入-对话框上传EXCEL文件按钮点击事件*/
function importUploadEvent(importType){
	var fileValue = "" ;
	if(importType=="1"){
		fileValue = "departmentfile";
	}else if(importType=="2"){
		fileValue = "rolefile";
	}else if(importType=="3"){
		fileValue = "userfile";
	}else{
		fileValue = "permissionfile";
	}
	$("#import_upload").upfile({
	    sid:sid,
	    appId:appId,
	    groupValue:"uploadfile",
	    fileValue:fileValue,
	    filesToFilter : [["Document (*.xls;*.xlsx;)", "*.xls;*.xlsx;"]],
	    repositoryName:"myfile",
	    numLimit:1,
	    add: function(e, data) {
	    },
	    done:function(e, data){
	    	//同一次导入反复上一步上传excle文件，先关闭上一次的mask，再创建
	    	$.mask("close");
	    	$.mask();
	    	var filename = data['files'][0].name;
	    	$("#importdlg_title_tit").text("校验");
			$("#importdlg_title_info").text("上传并校验本地文件");
			$("#importstep_1").hide();
			$("#importstep_2").hide();
			$("#importstep_4").hide();
			$("#importstep_3").show();
			//初始化高亮
			$("#checkmsg").parent().css("top","15px");
			initCodeMirror("checkmsg");
			//校验excel文件
			checkExcelEvent(fileValue,filename);
			$("#importdlgbutton").hide();
			$("#importdlgbutton_back").hide();
			$("#importdlgbutton_closed").hide();
			$("#importdlgbutton_continue").show();
			//继续导入按钮
			importContinueEvent(fileValue,filename);
			//上一步按钮
			importBack2Sec(importType);
			//终止导入
			importStopEvent();
			
	    }
	});
}
/**继续导入按钮*/
function importContinueEvent(fileValue,filename){
	$("#import_continue").unbind('click').bind('click',function(e){
		$("#import_continue").attr("disabled", "true");
		$("#import_continue").addClass("disable");
		$("#importdlg_title_tit").text("导入");
		$("#importdlg_title_info").text("选择本地的Excel文件导入到组织结构");
		$("#importstep_1").hide();
		$("#importstep_2").hide();
		$("#importstep_3").hide();
		$("#importstep_4").show();
		//初始化高亮
		initCodeMirror("importmsg");
		//执行导入
		executeImportEvent(fileValue);
		$("#importdlgbutton").hide();
		$("#importdlgbutton_back").hide();
		//点击关闭按钮事件
		closedEvent();
	});
}
/**上一步按钮*/
function importBack2Sec(importType){
	$("#import_back2").unbind('click').bind('click',function(e){
		$("#importdlg_title_tit").text("上传");
		$("#importdlg_title_info").text("选择本地的Excel文件上传");
		$("#importstep_1").hide();
		$("#importstep_3").hide();
		$("#importstep_4").hide();
		//删除缓存的高亮显示,解决多次点击导入按钮还显示之前的内容
		$("#importdlg").find(".CodeMirror").remove();
		$("#importstep_2").show();
		$("#importdlgbutton").hide();
		$("#importdlgbutton_back").show();
		$("#importdlgbutton_closed").hide();
		$("#importdlgbutton_continue").hide();
		//上传excel文件
		importUploadEvent(importType);
		//上一步
		importBackEvent(importType);
	});
}
/**终止导入*/
function importStopEvent(){
	$("#import_stop").unbind('click').bind('click',function(e){
		awsui.ajax.request({
		    url : "./jd",
		    method : "POST",
		    data : {
			    	sid : sid,
			    	logId : logId,
			    	BPMInstanceName:BPMInstanceName,
			    	cmd : "com.actionsoft.apps.addons.orgimp_stop"
		    },
		    ok : function(r) {
		    	var result = r.data.result ;
		    	BPMInstanceName = r.data.BPMInstanceName ;
		    	if(result=="ok"){
		    		$.simpleAlert("终止导入成功,正在回滚数据...","loading",2000);
		    	}
		    },
		    err:function(r){
		        $.simpleAlert("终止导入失败","error",1000);
		    }
		});
	});
}
/**校验excel文件*/
function checkExcelEvent(fileValue,filename){
	console.log("校验excel文件开始时,BPMInstanceName--->"+BPMInstanceName);
	awsui.ajax.request({
	    url : "./jd",
	    method : "POST",
	    data : {
		    	sid : sid,
		    	filename : filename,
		    	fileValue : fileValue ,
		    	BPMInstanceName:BPMInstanceName,
		    	cmd : "com.actionsoft.apps.addons.orgimp_checkexcel"
	    },
	    ok : function(r) {
	    	var result = r.data.result ;
	    	logId = r.data.logId ;
	    	BPMInstanceName = r.data.BPMInstanceName ;
			console.log("校验excel文件OK,BPMInstanceName--->"+BPMInstanceName,",logId->"+logId);
	    	getCheckPorgress();
	    },
	    err:function(r){
	    	$.simpleAlert("校验excel文件失败","error",1000);
	    }
	});
}
function getCheckPorgress(){
	console.log("getCheckPorgress开始时,BPMInstanceName--->"+BPMInstanceName,",logId->"+logId);
	awsui.ajax.request({
	    url : "./jd",
	    method : "POST",
	    data : {
		    	sid : sid,
		    	logId : logId ,
		    	BPMInstanceName:BPMInstanceName,
		    	cmd : "com.actionsoft.apps.addons.orgimp_getCheckPorgress"
	    },
	    ok : function(r) {
	    	var result = r.data.result ;
	    	var obj = result;//bug49794 awsui.decode(result);
	    	var validMsg = obj.validMsg;
	    	var validDataSize = obj.validDataSize ;
	    	BPMInstanceName=r.data.BPMInstanceName ;
	    	var progress = r.data.progress ;
			console.log("getCheckPorgress 返回OK,BPMInstanceName--->"+BPMInstanceName,",logId->"+logId);
//	    	console.log("validDataSize----->>>"+validDataSize);
//	    	console.log("progress----->>>"+progress);
	    	checkEditor.setValue(validMsg);
	    	timeout_ImportCheck = setTimeout(getCheckPorgress, 1000);	// 隔1m加载一次
	    	if(progress==100){
	    		if(validDataSize>0){
	    			//校验完成后，上一步、继续导入可点击，终止导入不可点击
	    		    $("#import_back2,#import_continue").removeAttr("disabled");
	    		    $("#import_back2,#import_continue").removeClass("disable");
	    			$("#import_stop").attr("disabled", "true");
	    			$("#import_stop").addClass("disable");
	    		}else{
	    			$("#import_continue").attr("disabled", "true");
	    			$("#import_continue").addClass("disable");
	    			$("#import_stop").attr("disabled", "true");
	    			$("#import_stop").addClass("disable");
	    			$("#import_back2").removeAttr("disabled");
		    	    $("#import_back2").removeClass("disable");
	    		}
	    		clearTimeout(timeout_ImportCheck);
	    	}else{
	    		//校验时所有按钮（上一步、继续导入、终止导入）都不可点击
	    		$("#import_back2,#import_continue,#import_stop").attr("disabled", "true");
    			$("#import_back2,#import_continue,#import_stop").addClass("disable");
	    	}
	    },
	    err:function(r){
	    	 $.simpleAlert("获取校验excel文件结果失败","error",1000);
	    }
	});
}
/**执行导入*/
function executeImportEvent(fileValue){
	console.log("执行导入开始时,BPMInstanceName--->"+BPMInstanceName,",logId->"+logId);
	awsui.ajax.request({
	    url : "./jd",
	    method : "POST",
	    data : {
		    	sid : sid,
		    	logId : logId ,
		    	fileValue : fileValue ,
		    	BPMInstanceName: BPMInstanceName,
		    	cmd : "com.actionsoft.apps.addons.orgimp_executeImportEvent"
	    },
	    ok : function(r) {
	    	var result = r.data.result ;
	    	BPMInstanceName = r.data.BPMInstanceName ;
			console.log("执行导入OK,BPMInstanceName--->"+BPMInstanceName,",logId->"+logId);
	    	if(result=="ok"){
	    		//获取进度条数据和导入信息
	    		getImportInfoEvent(fileValue);
	    	}
	    },
	    err:function(r){
	        $.simpleAlert("执行导入操作失败","error",1000);
	    }
	});
}
/**获取数据*/
function getImportInfoEvent(fileValue){
	console.log("获取数据开始时,BPMInstanceName--->"+BPMInstanceName,",logId->"+logId);
	awsui.ajax.request({
	    url : "./jd",
	    method : "POST",
	    data : {
		    	sid : sid,
		    	logId : logId ,
		    	fileValue : fileValue ,
		    	BPMInstanceName:BPMInstanceName,
		    	cmd : "com.actionsoft.apps.addons.orgimp_getImportInfoEvent"
	    },
	    ok : function(r) {
	    	var result = r.data.result ;
	    	importEditor.setValue(result);
	    	var progress = r.data.progress ;
	    	BPMInstanceName = r.data.BPMInstanceName ;
			console.log("获取数据OK,BPMInstanceName--->"+BPMInstanceName,",logId->"+logId);
//	    	console.log("执行导入--->"+progress);
	    	if(progress!=0){
	    		if(progress<0){
	    			progress =10;
				}
			   var tmp = (progress/100).toFixed(2);
			   var overplus = tmp*100+"%";
			   $("#improgressviewRatio").css("width",overplus);
		   }
		   $("#import_progress").text(progress+"%");
		   var timeout_ImportProgressBar = setTimeout(getImportInfoEvent, 1000);	// 隔1m加载一次
		   if(progress==100){
			   //导入完毕之后，显示关闭按钮
			   $.simpleAlert("close");
			   $("#importdlgbutton_continue").hide();
			   $("#importdlgbutton_closed").show();
			   clearTimeout(timeout_ImportProgressBar);
			   getLogList();
		   }else{
			   if(progress>1){
				   //导入过程中，上一步和继续导入按钮不可点击，终止导入可点击
				   $("#importdlgbutton_continue").show();
				   $("#importdlgbutton_closed").hide();
				   $("#import_stop").removeAttr("disabled");
				   $("#import_stop").removeClass("disable");
				   $("#import_back2,#import_continue").attr("disabled", "true");
				   $("#import_back2,#import_continue").addClass("disable");
				   //终止导入
				   importStopEvent();
			   }
		   }
	    },
	    err:function(r){
	    	 $.simpleAlert("获取导入数据日志信息失败","error",1000);
	    }
	});
}
/**点击关闭按钮事件*/
function closedEvent(){
	$("#import_closed").unbind('click').bind('click',function(e){
		$("#importdlg").dialog("close");
		$.mask("close");
	});
}
/******************************左侧日志列表****************************************/
/**获取日志列表*/
function getLogList(){
	awsui.ajax.request({
	    url : "./jd",
	    method : "POST",
	    data : {
		    	sid : sid,
		    	cmd : "com.actionsoft.apps.addons.orgimp_getloglist"
	    },
	    ok : function(r) {
	    	list = r.data.list ;
	    	//删除缓存的高亮显示,解决多次点击导入按钮还显示之前的内容
	    	$("#info").find(".CodeMirror").remove();
	    	//初始化高亮
	    	initCodeMirror("mycode");
	    	initLeftLogList() ;
	    	logListClickEvent() ;
	    	//默认显示第一行数据
	    	$('#logListTable tr:eq(0)').click();
	    },
	    err:function(r){
	    	 $.simpleAlert("获取导入数据日志信息失败","error",1000);
	    }
	});
}
/**左侧日志列表*/
function initLeftLogList(){
	$("#logListTable").empty();
	if(list !=null && list.length>0){
		for(var i = 0 ; i<list.length ; i++){
			var model = list[i] ; 
			if(model != null){
				var id = model['id'];
				var user = model['optUser'] ;
				var ip = model['ip'];
				var start = model['startTime'];
				var end = model['endTime'];
				var opType = model['opType'];
				var time = model['startDate'];
				var remark = model['remark'];
				var logUrl = model['logFile'];
				var logDownload = model['logDownload'] ;
				var tr_ = $('<tr></tr>');
				var td_time = $('<td>'+time+'</td>');
				var td_img = $('<td></td>');
				var img = "";
				if(opType=="1"){//导出
					img = $('<img src="../apps/com.actionsoft.apps.addons.orgimp/img/point_green.png"/>');
				}else{
					img = $('<img src="../apps/com.actionsoft.apps.addons.orgimp/img/point_red.png"/>');
				}
				td_img.append(img);
				var td_remark = $('<td>'+remark+'</td>');
				if(i==0){
					tr_.addClass("current");
				}
				tr_.attr("filepath",logUrl);
				tr_.attr("logDownload",logDownload);
				tr_.attr("user",user);
				tr_.attr("ip",ip);
				tr_.attr("start",start);
				tr_.attr("end",end);
				tr_.append(td_time).append(td_img).append(td_remark);
				$("#logListTable").append(tr_);
			}
		}
	}
}

/**左侧日志列表点击事件*/
function logListClickEvent(){
	$("#logListTable tr").unbind('click').bind('click',function(e){
		$(this).addClass("current");
		$(this).siblings().removeClass("current");
		var filepath = $(this).attr("filepath");
		var user = $(this).attr("user");
		var ip = $(this).attr("ip");
		var start = $(this).attr("start");
		var end = $(this).attr("end");
		var logDownload= $(this).attr("logDownload");
		$("#username").text(user);
		$("#ip").text(ip);
		$("#starttime").text(start);
		$("#endtime").text(end);
		if(logDownload!=""){
			$("#downloadlog").attr("href",logDownload);
			$(".orgimp_downloadlog").css("cursor","pointer");
			$(".orgimp_downloadlog").addClass("blue");
		}else{
			$("#downloadlog").attr("href","javascript:void(0)");
			$(".orgimp_downloadlog").css("cursor","default");
			$(".orgimp_downloadlog").removeClass("blue");
		}
		//根据文件路径读取日志信息，显示到右侧板块
		readLog(filepath);
	});
}
/*******************************功能定义*********************************************/
var exportEditor ;
var checkEditor ;
var importEditor ;
var editor ;
/**高亮显示*/
function initCodeMirror(id){
	var obj = $("#"+id);
	var width = obj.parent().width();
	var height = obj.parent().height();
	editor = CodeMirror.fromTextArea(document.getElementById(id), {
		lineNumbers : true,
        matchBrackets : true,
        styleActiveLine : true,
        tabSize : 4,
        mode : {
            name : "javascript",
            globalVars : true
        },
		readOnly : false,
		theme : "night"
	});
	if(id=="checkmsg"){
		checkEditor = editor ;
		checkEditor.setSize(width, height);
	}else if(id=="exportmsg"){
		exportEditor = editor ;
		exportEditor.setSize(width, height);
	}else if(id=="importmsg"){
		importEditor = editor ;
		importEditor.setSize(width, height);
	}else{
		editor.setSize(width, height);
	}
	$(window).resize(function() {
		width = obj.parent().width();
		height = obj.parent().height();
		obj.parent().find(".CodeMirror").width(width);
		obj.parent().find(".CodeMirror").height(height);
	});
	$(window).trigger('resize');
}

/**读取日志信息*/
function readLog(id){
	editor.setValue("");
	var filepath = id;//"E://AmyWork//123.txt";
	awsui.ajax.request({
	    url : "./jd",
	    method : "POST",
	    data : {
			sid : sid,
			type : filepath ,
			BPMInstanceName: BPMInstanceName,
		    cmd : "com.actionsoft.apps.addons.orgimp_readlog"
	    },
	    ok : function(r) {
	       var logmsg = r.data.msg;
			BPMInstanceName = r.data.BPMInstanceName;
	       editor.setValue(logmsg);
	    },
	    err:function(r){
	        $.simpleAlert("server exception!");
	    }
	});
}
/**屏幕自适应*/
function renderAutoScreen(){
	$(window).resize(function() {
		var winWidth = $(window).width();
		var winHeight = $(window).height();
		var orgimpHeight = $(".orgimpcls").height();
		$(".orgimp_content").height(orgimpHeight-46);
		$(".orgimpcontent_right").width(winWidth-267);
	});
	$(window).trigger('resize');
}