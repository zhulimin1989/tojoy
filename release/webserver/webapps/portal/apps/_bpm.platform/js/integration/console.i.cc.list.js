/**
 * add by zhangmeng
 * 2013-12-14
 * @type Number
 */
$(function(){
	var windowHei = $(window).height();
	$("#ccList").height(function(){
	    return windowHei-40;
	});
	loadCCList(false);
	searchAppName();
	$("#searchServiceName").buttonedit({
		onClick: function(){
			param["name"] = $("#searchServiceName").val();
			param["serviceId"] = $("#searchServiceId").val();
			param["appId"] = $("#searchAppId").val();
			loadCCList();
		}
	});
	$("#searchServiceName").on("input",function(){
		param["name"] = $("#searchServiceName").val();
		param["serviceId"] = $("#searchServiceId").val();
		param["appId"] = $("#searchAppId").val();
		loadCCList();
	});
	// 事件
	$("#appName").keyup(searchAppName);
	$("#refresh").click(loadCCList);
	$("#add").click(openAddDialog);
	$("#addDirect").click(createDirect);
	$("#SearchServiceType").click(loadServiceList);
	initAppList();
	var optType = parent.optType;
	if (optType == 'mainPageEnter' || parent.targetAppId != "") {
		parent.targetAppId = "";
		$("#add").click();
	}
});

function formatState(state) { // select2的前缀实现方法
    if (!state.id) {
        return state.label;
    }
    var $state = $(
        '<span>' + state.imgs +state.label+ '</span>'
    );
    return $state;
};

function initAppList(){
	awsui.ajax.request({
		url : './jd',
		type : 'post',
		dataType:"json",
		data : {
		  sid : sid,
		  cmd : 'CONSOLE_I_CC_GET_APPS',
		  purpose : "query1"
		},
		success : function(r) {
			$.each(r,function(index,obj){
				obj.text=obj.label;
			});
		  var options = {
		            placeholder: '请选择一个应用',
		            data: r,
		            height:21,
		            allowClear : true,
		            templateResult: formatState
		    };
			$( "#SearchAppType").select2(options);
			$('#SearchAppType').on('select2:select', function(e) {
				selApp(this,e.params.data.id);
			});
		}
	});
}

//服务开启关闭事件
function changeStatus(status,obj,id){
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		data : {
			sid : sid,
			cmd : 'CONSOLE_I_CC_SERVICE_SWITCH',
			id : id
		},
		success : function(r) {
			if(awsui.ajax.ok(r)){
				if(status == 'on'){
					//$(obj).attr("class","box-icon off");
                    $(obj).empty().append("<span><i class='awsui-iconfont' style='font-size:17px;color:#868686;cursor:pointer;'>&#58967;</i></span>");
					$(obj).attr("title","点击启动服务");
					$(obj).attr("onclick","changeStatus('off',this,\""+id+"\")");
				}else{
					//$(obj).attr("class","box-icon start");
                    $(obj).empty().append("<span><i class='awsui-iconfont' style='font-size:17px;color:#63d966;cursor:pointer;'>&#58968;</i></span>");
					$(obj).attr("title","点击关闭服务");
					$(obj).attr("onclick","changeStatus('on',this,\""+id+"\")");
				}
			}
		}
	})
}

/**
 * 删除grid记录
 * @return {Boolean}
 */
function btnRemoveHandle(id) {
	 awsui.MessageBox.confirm("提示", "确定要删除所选吗？", function() {
		 awsui.ajax.request({
				url : './jd',
				method : 'POST',
				data : {
					sid : sid,
					cmd : 'CONSOLE_I_CC_DESIGN_DELETE',
					idLists : id
				},
				success : function(r) {
					$.simpleAlert(r.msg, r.result,1000, {model : true});
					loadCCList();
				}
		 });
	 })
	
}

function getFilter(){
	return "";
}

function searchAppName(){
	var key=jQuery("#appName").val();
	var width = $("#appContent").width();
	awsui.ajax.request({
	    type : "POST",
	    url :  "./w?sid="+sid+"&cmd=CONSOLE_I_CC_GET_APPNAMES"+"&appName="+"" ,
	    data : '',
	    dataType:"json",
	    success : function(r) {
	    	$( "#appName" ).combobox({
	    		multiple : false,
	    		arrow:true,
	    	    listHeight:220,
	    	    listWidth : width,
	    	    valueField : 'id',
				source: r,
	    	    select: function( event, ui ){
					$("#searchAppId").val(ui.data.value);
				}
	    	});
	    }
	});
}
/**
 * 获得某个分类下的子项目信息
 */
function getItemByCategory(appid,cid){
var data = null;
	awsui.ajax.request({
		url : './w',
		type : 'post',
		async: false,
		data : {
		  sid : sid,
		  cmd : 'CONSOLE_I_CC_GET_APP_ITMESLIST',
		  appid : appid,
		  cid:cid
		},
		error : function(XMLHttpRequest, textStatus, errorThrown) {
			$.simpleAlert('网络有问题请求失败','info',2000,{model:true});
			return false;
		},
		success : function(datas, options) {
			data=datas;
		}
	});
	return eval("("+data+")");
}
/**
 * 获得所有的app信息 json
 */
function getappIdList(purpose){
	var data = null;
	awsui.ajax.request({
		url : './w',
		type : 'post',
		async: false,
		data : {
		  sid : sid,
		  cmd : 'CONSOLE_I_CC_GET_APPS',
		  purpose:purpose
		},
		error : function(XMLHttpRequest, textStatus, errorThrown) {
			$.simpleAlert('网络有问题请求失败','info',2000,{model:true});
			return false;
		},
		success : function(datas, options) {
			data=datas;
		}
	});
	return eval("("+data+")");
}
function loadServiceList(){
	var apphtml="";
	var count = 0
	var itemList = getItemByCategory($("#searchAppId").val(),'');
	apphtml +="<li onclick=selService('服务类型','') >服务类型</li>";
	for(var i = 0 ;i < itemList.length; i++){
		if(typeof(itemList[i].pid) == 'undefined' ){
			var isAutoLogin = "";
			var img = "";
			if(itemList[i].name == '登录连接桥'){
				isAutoLogin  = "onclick=selService(this,'"+itemList[i].id+"') "
				img = "<img src='"+itemList[i].icon+"'  style='width:12px;height:16px;' />&nbsp;";
			}
			apphtml +="<li id='"+itemList[i].id+"' "+isAutoLogin+" >"+img+itemList[i].name ;
			var nodehtml="<ul id='p_"+itemList[i].id+"' style='width:210px;left:-193px;' class='awsui-menu extend-menu' >";
			for(var j = 0 ;j< itemList.length; j++){
				if(typeof(itemList[j].pid) != 'undefined' && itemList[i].id ==itemList[j].pid){
					nodehtml +="<li id='"+itemList[j].id+"' onclick=selService(this,'"+itemList[j].id+"') ><img src='"+itemList[j].icon+"'  style='width:12px;height:16px;'/>&nbsp;"+itemList[j].name+"</li>";
					count++;
				}
			}
			if(count > 0){
				apphtml+="  <span class='awsui-right-arrow'></span>";
				count = 0;
			}
			nodehtml += "</ul>";
			apphtml+=nodehtml;
			apphtml += "</li>";
		}
	}
	
	$("#serviceList").html(apphtml);
	$("#serviceList").menu({
		target:$("#SearchServiceType")
	})
}
function selApp(object,id){
	if(object == '应用类型'){
		$("#apType").html("应用类型");
	}else{
		$("#apType").html(object.innerHTML);
	}
	$("#searchAppId").val(id);
	var  name = $("#searchServiceName").val();
	var  serviceId = $("#searchServiceId").val();
	var  searchAppId = $("#searchAppId").val();
	param["name"] = name;
	param["serviceId"] = serviceId;
	param["appId"] = searchAppId;
	loadCCList();
	if(serviceId != '' && searchAppId != ''){
		$("#adds").attr("awsui-qtip","text:'新建"+$("#serviceName").val()+"',position:'bottom'");
		$("#adds").show();
	}else{
		$("#adds").hide();
	}
}
var param={};
function selService(object,id){
	$("#p_"+object.id).hide();
	$("#serviceList").menu("close")
	if(object == '服务类型'){
		$("#SearchServiceType").html("<span class='icon icon-menu'></span><span class='title' >服务类型</span></span>");
	}else{
		$("#SearchServiceType").html(object.innerHTML);
	}
	
	$("#searchServiceId").val(id);
	$("#serviceName").val(object.innerText);
	var  name = $("#searchServiceName").val();
	var  serviceId = $("#searchServiceId").val();
	var  searchAppId = $("#searchAppId").val();
	param["name"] = name;
	param["serviceId"] = serviceId;
	param["appId"] = searchAppId;
	loadCCList();
	if(serviceId != '' && searchAppId != ''){
		$("#adds").attr("awsui-qtip","text:'新建"+object.innerText+"',position:'bottom'");
		$("#adds").show();
	}else{
		$("#adds").hide();
	}
}

function pre_page() {
	$("#te_current_page").val($("#pre_page").val());
	loadCCList();
}
function next_page() {
	$("#te_current_page").val($("#next_page").val());
	loadCCList();
}

function loadCCList(search) {
	var start = $("#te_current_page").val();
	var page_size = $("#page_size").val();
	awsui.ajax.request({
		url : './jd',
		loading : true,
		method : 'POST',
		data : {
			sid : sid,
			cmd : 'CONSOLE_I_CC_SERVICE_GRIDDATA',
			start : start,
			limit : page_size,
			service : '',
			filter : awsui.encode(param)
		},
		success : function(r) {
			if(r.ccTotals==0){
				$("#innerTableNoData").show();
				$("#ccList").hide();
			}else{
				$("#innerTableNoData").hide();
				$("#ccList").show();
			}
			initCCHtml(r.data);
			var datas = r.pager;
			$("#page_size").val(datas.page_size);
			$("#current_page").val(datas.current_page);
			$("#span-current-page").text(datas.current_page);
			$("#te_current_page").text(datas.current_page);
			$("#total_page").val(datas.total_page);
			$("#span-total-page").text(datas.total_page);
			$("#next_page").val(datas.next_page);
			$("#pre_page").val(datas.pre_page);
			// 判断是否第一页 ,是 显示数字1为红色,反之为灰色
			if (datas.is_first.toString() != "true") {
				$("#click_pre_page").attr("onclick", "pre_page()");
				$("#click_pre_page").css("cursor", "pointer");
				$("#click_pre_page").attr("title", "上一页");
				$("#click_pre_page").find("span").eq(0).css("border-color","transparent #000 transparent transparent");
				$("#click_pre_page").bind({
					mouseover : function() {
						$("#click_pre_page").css("border", "1px solid red");
						$("#click_pre_page").css("color", "red");
					},
					mouseout : function() {
						$("#click_pre_page").css("border", "1px solid #d9d9d9");
						$("#click_pre_page").css("color", "#c0c1be");
					}
				});
			} else {
				$("#click_pre_page").removeAttr("onclick");
				$("#click_pre_page").css("cursor", "default");
				$("#click_pre_page").removeAttr("awsui-qtip");
				$("#click_pre_page").removeAttr("title");
				$("#click_pre_page").unbind("mouseover");
				$("#click_pre_page").unbind("mouseout");
				$("#click_pre_page").css("border", "1px solid #d9d9d9");
				$("#click_pre_page").css("color", "#c0c1be");
				$("#click_pre_page").find("span").eq(0).css("border-color"," transparent #979494 transparent transparent");
			}
			// 判断是否最后一页,显示数字是灰色,反之红色
			if (datas.is_last.toString() != "true") {
				$("#click_next_page").attr("onclick", "next_page()");
				$("#click_next_page").css("cursor", "pointer");
				$("#click_next_page").css("color", "");
				$("#click_next_page").find("span").eq(0).css("border-color","transparent  transparent transparent #000");
				$("#click_next_page").bind({
					mouseover : function() {
						$("#click_next_page").css("border", "1px solid red");
						$("#click_next_page").css("color", "red");
					},
					mouseout : function() {
						$("#click_next_page").css("border", "1px solid #d9d9d9");
						$("#click_next_page").css("color", "");
					}
				});
			} else {
				$("#click_next_page").removeAttr("onclick");
				$("#click_next_page").css("cursor", "default");
				$("#click_next_page").unbind("mouseover");
				$("#click_next_page").unbind("mouseout");
				$("#click_next_page").css("border", "1px solid #d9d9d9");
				$("#click_next_page").css("color", "#c0c1be");
				$("#click_next_page").find("span").eq(0).css("border-color"," transparent  transparent transparent #979494");
			}
		}
	})
}

function initCCHtml(ccArr) {
	$("#ccList").text('');
	var html = "";
	for (var i = 0; i < ccArr.length; i++) {
		var rowData = ccArr[i];
		html += "<li style='height:140px;'>";
		html += "<div  class='li div' style='height: 130px;border:1px solid rgb(221, 223, 220);position: relative;' >";
		html += "	<div style='width:60%;float:left;'>";
		html += "		<div style='width:100%;height:75px;margin-left: 50px;'>";
        // html += "			<img style='float: left;margin-top:-5px;' src='" + rowData["ioc"] + "'>";
        html +="                   <i class='awsui-iconfont' style='float: left;margin-top:-5px;color:#01c595;font-size: 64px;'>"+rowData["ioc"]+"</i>" ;
        html += "			<div style='margin:15px 0px 0px 70px'>";
		html += "				<a href='#' " + rowData["operate"] + " awsui-qtip=\""+rowData["tit"]+"\" style='font-size:24px;line-height:30px;' attrId = '"+rowData["attrid"]+"' >" + rowData["name"] + "</a>&nbsp;";
		html += "				<font style='font-size:14px;line-height:30px;color:rgb(114, 114, 114);'>(" + rowData["type"] + ")</font>";
		html += "				<h4 style='color:rgb(172, 171, 166);margin-top: 10px;font-weight: inherit;'>" + rowData["id"] + "</h4>";
		html += "			</div>";

		html += "		</div>";
		html += "	</div>";
        html += "	<div style='height: 39px;position: absolute;top: 75px;left: 120px;right:10px;overflow: hidden;text-overflow: hidden;' class='li-content'>" + rowData["desc"] + "</div>";
		html += "	<div  style='width:40%;float: right;'>";
		html += "		<div style='float: right;'>";
		html += "			<div style='margin-top: 10px;margin-right: 0px;float: right;'>" + rowData["status"] + "&nbsp;";
		html += "				<a class='' href='javascript:void(0)' onclick='btnRemoveHandle(\"" + rowData["id"] + "\")' ><span title='删除' style='margin-right: 10px;'><i class='awsui-iconfont' style='font-size: 17px;color:#49c521;'>&#58918;</i></span></a>";
		html += "			</div>";
		html += "			<div style='margin: 110px 10px 5px 0px;color: rgb(143, 142, 140);''>";
		html += "				<font>" + rowData["appName"] + "(" + rowData["appId"] + ")</font>";
		html += "			</div>";
		html += "		</div> ";
		html += "	</div>";
		html += "</div>";
		html += "</li>";
	}
	$("#ccList").append(html);
	$(".li-content").dotdotdot();
}

//编辑配置
function edit(id, type, name, appId) {
	var url = "./w?sid=" + sid + "&cmd=CONSOLE_I_CC_DESIGN_OPEN&operat=edit&id=" + id;
	if (appId != null) {
		url += "&appId=" + appId;
	}
	if (type != null && type != "") {
		url += "&type=" + type;
	}
	if (id == null || id == "") {
		id = "NewCompTab";
	}
	var setting = {
		item : {
			title : name,
			index : id,
			type : "iframe"
		},
		contextMenu : true,
		contextMenuTarget : "contextMenu1",
		close : true
	};
	if (!parent.ccTabs.existsTab(id)) {// 如果tab不存在创建新的tab
		html = $("<iframe index='" + id + "' frameborder='0' height='100%' width='100%' class='awsui-layout-iframe' src='" + url + "'></iframe>").appendTo(parent.ccTabs.tabObj.parent().find(".awsui-tabs-panel"));
		parent.ccTabs.addTab(setting);
	} else {
		parent.ccTabs.focusTab(id);// tab存在则当前tab被激活
	}
}

function createDirect() {
	var appId = $("#searchAppId").val();
	var serviceId = $("#searchServiceId").val();
	var serviceName = $("#serviceName").val();
	addCCs('', appId, serviceId, serviceName);
}

/**
 * CC新建窗口
 */
function openAddDialog() {
	var buttons = [{
			text : '确定',
			cls : "blue",
			handler : function() {
				var appName = parent.$("#appName").val();
				if (appName == '') {
					parent.$.simpleAlert("[应用名称]不允许为空", "info", 2000);
					return;
				}
				var app = getappIdList('add');
				var flags = false;
				for (var i = 0; i < app.length; i++) {
					if (app[i].value == parent.$("#appName").val()) {
						flags = true;
						break;
					}
				}
				if (!flags) {
					parent.$.simpleAlert("请输入正确的应用名称", "info", 2000);
					return
				}
				var t = false;
				for (var i = 0; i < parent.comps.length; i++) {
					var c = parent.$("#divimg_" + parent.comps[i]).attr("class");
					if (typeof(c) != 'undefined') {
						t = true;
					}
				}
				if (!t) {
					parent.$.simpleAlert("请选择定时器类型", "info", 2000);
					return;
				}
	
				var app = parent.$("#appName").val();
				var appid = parent.$("#appId").val();
				var cid = "";
				var itemId = parent.$("#type").val();
				var itemName = parent.$("#itemName").val();
				parent.$("#add-cc-dlg").dialog("close");
				addCCs(cid, appid, itemId, itemName);
			}
		}, {
			text : '取消',
			handler : function() {
				parent.$("#add-cc-dlg").dialog("close")
			}
		}];
		parent.$("#add-cc-dlg").dialog({
			title : '新建',
			height : 500,
			width : 900,
			buttons : buttons
		});
}

function addCCs(categoryId, appId, itmeId, itemName) {
	if(itmeId == 'ws'){
		openDlg(categoryId,appId,itmeId,itemName);
	}else{
		edit('', itmeId, '新建：' + itemName, appId);
	}
}

function openDlg(categoryId, appId, itmeId, itemName) {
	var buttons = [{
		text : '确 定',
		cls : "blue",
		handler : function() {
			var win = FrmDialog.win();
			parent.saveCC(win, function(){
				FrmDialog.close();
				parent.$('#' + parent.serviceid)[0].contentWindow.loadCCList();
			});
		}
	}, {
		text : '取 消',
		handler : function() {
			FrmDialog.close();
		}
	}];
	FrmDialog.open({
		title : "新建" + itemName,
		width : 850,
		height : 480,
		buttons : buttons,
		url : "./w",
		data : {
			sid : sid,
			cmd : 'CONSOLE_I_CC_DESIGN_OPEN',
			id : '',
			appId : appId,
			type : itmeId,
			operat : 'create'
		}
	});
}