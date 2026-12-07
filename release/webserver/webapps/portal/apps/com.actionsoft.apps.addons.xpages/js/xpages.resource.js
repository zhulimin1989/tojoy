$(document).ready(function(){
	//初始化注册方法
	initResRegister();
});

function initResRegister(){
	getResData("");
	
	$(".resource-nav-panel").find(".tabitem").off("click").on("click", function () {
		var name=$(this).attr("name");
		getResData(name);
		setResActiveNav($(this));
	});
	
}
//获取资源数据
function getResData(categoryName){
	var params = {
			categoryName: categoryName
		};
		var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_get_res_by_category';
		awsui.ajax.post(url, params, function (responseObject) {
			if (responseObject['result'] == 'ok') {
				var resList = responseObject["data"]["resList"];
				renderResListElement(resList);
			} else {
				$.simpleAlert(responseObject['msg'], responseObject['result']);
			}
		}, 'json');
}

//渲染资源元素
function renderResListElement(resList){
	$("#resource-manage-panel").empty();
	var tableStr = "";
	$("#resource-manage-panel").append("<div class='resmsg-list'></div>");
	var tablestr = "";
	if (resList.length != 0) {
		for (var i = 0; i < resList.length; i++) {
			var messageinfo = resList[i];
			tablestr += '<div class="each-resource-item" style="display: block;" rowid="'+messageinfo["id"]+'">';
			tablestr += '<div class=" each-resource-item-top" title="">';
			tablestr += '	<img class="vtgqbQa" style="visibility: hidden;">';
			tablestr += '</div>';
			tablestr += '<div class="file-name">';
			tablestr += '	<a class="lpq5dAp" href="javascript:void(0);">'+messageinfo["name"]+'</a>';
			tablestr += '</div>';
			tablestr += '</div>';
		}
	} else {
		tablestr+='<div class="cwshow-content-iframe-panel" style="text-align:center;">';
		tablestr+='<img class="apps-no-record-img" src="../apps/com.actionsoft.apps.addons.xpages/img/xpages-no-config.png" width="100" height="100">';
		tablestr+='<div class="apps-no-record-txt">暂无资源</div>';
		tablestr+='</div>';
	}
	$(".resmsg-list").append(tablestr);
	
	$(".each-resource-item").off("click").on("click",function(){
		var resId=$(this).attr("rowid");
		getResInfo("2",resId);
	});
    //设置高度
	try {
		var heightF = $(window).height() - $(".resmsg-list").offset().top;
		$(".resmsg-list").css("height",heightF+"px");
	} catch (e) {
	}
	 
	
}

//左侧导航active
function setResActiveNav(obj) {
	//渲染左侧导航样式
	$(".xpages-navigate-group-header").removeClass("active");
	$(obj).addClass("active");
}


function showAddResDlg() {
	var resId=getUUID();
	$("#importFlag").val("0");
	$("#resId").val(resId);
	
	$("#resForm")[0].reset();
	$("#res-manage-dlg").dialog({
		title: "资源添加", model: true, draggable: true, width: 500, height: 400,
		buttons: [{
					text:"导入",
					cls:"red btnleftalign resimpbtn",
					handler:function(){
					   
				   }
		},{
			text: "保存", cls: "blue", handler: function () {
				 var importFlag=$("#importFlag").val();
			     if(importFlag=="1"){
			    	 resId=$("#resId").val();
			     }
			     saveResInfo(resId,"1");
			}
		}, {
				text: "关闭", handler: function () {
				   $("#res-manage-dlg").dialog("close");
			   }
		}
		]
	});
	$(".awsui-dialog .dlg-content").css("margin", "0px");
	$(".awsui-dialog .dlg-content").css("border", "none");
	$(".awsui-dialog .dlg-title").css("margin-bottom", "5px");
	
}


/**
 * type  1新建 导入
 * type  2 另存为
 */
function saveResInfo(resId,type){
	if(type=="2"){
		resId=$("#resId").val();
	}
   var name=$("#resName").val();
   if(!name){
		$.simpleAlert('[名称]不允许为空', "info", 2000);
		return false;
   }
   var categoryName=$("#resCategoryName").val();
   if(!categoryName){
		$.simpleAlert('[分类]不允许为空', "info", 2000);
		return false;
   }
   var desc=$("#resDesc").val();
   var sort="1";
    
   var importFlag=$("#importFlag").val();
   var params = {
		id: resId,
		name: name,
		categoryName: categoryName,
		desc: desc,
		sort: sort
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_create_and_import_res';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			var resList = responseObject["data"]["resList"];
			renderResListElement(resList);
			$("#res-manage-dlg").dialog("close");
			$.simpleAlert("保存成功","ok");
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
	
	
}


/**
 * type 1 修改时读取详情 
 * type 2 查看时读取详情
 * type 3 另存为
 * @param {Object} type
 */
function getResInfo(type,id){
	var params = {
		id: id
	};
	var url = './jd?sid=' + sid + '&cmd=com.actionsoft.apps.addons.xpages_get_res_info';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			var resInfo = responseObject["data"]["resInfo"];
			if(type=="1"){
				//修改时
				 
			}else if(type=="2"){
				//详情
				renderRightResInfo(resInfo);
			}else if(type=="3"){
				 
			}
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function renderRightResInfo(){
	$(".resource-itemdetail-panel").empty();
	var detailStr="";
	detailStr+="<ul>";
	detailStr+="<li>";
	detailStr+="<div>banner.png</div>";
	detailStr+="</li>";
	detailStr+="<li>";
	detailStr+="<div>banner.png</div>";
	detailStr+="</li>";
	detailStr+="</ul>";
	$(".resource-itemdetail-panel").append(detailStr);
}