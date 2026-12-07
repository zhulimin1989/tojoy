$(document).ready(function () {
	
	//装载完毕的菜单等功能
	//判断是否有导出列信息
	if ($("#dwExportHideNames").find("input[type='check']").length > 1) {
		$("#dwExportInfo").find("a").show();
	} else {
		$("#dwExportInfo").find("a").hide();
	}
});

function matchValue(str0, str1, str2) {
	str0 += "";
	if (str0.length == 0) {
		return '';
	}
	var str1Length = str1.length;
	var indexof = str0.indexOf(str1);
	var lastIndexof = str0.lastIndexOf(str2);
	if ((lastIndexof > indexof) && (indexof != -1)) {
		var tmpStr = str0.substring(indexof + str1Length, lastIndexof);
		return tmpStr;
	}
	return "";
}

function changeView(dwViewId) {
	try {
		changeSelected(dwViewId);
	} catch (e) {
	}
	var urlParamStr = "";
	for (var key in urlParam) {
		var val = typeof urlParam[key] == "string" ? urlParam[key] : JSON.stringify(urlParam[key]);
		urlParamStr += "&" + key + "=" + val;
	}
	if(urlParam && urlParam.st){
		if(urlParam.st.kc){
			urlParamStr += "&condition="+JSON.stringify(urlCondition);
		}
	}
	var url = encodeURI("./w?sid=" + sessionId + "&cmd=CLIENT_DW_PORTAL&processGroupName=" + processGroupName + "&processGroupId=" + processGroupId + "&dwViewId=" + dwViewId + urlParamStr);
	window.location = url;
	return false;
}

// 下拉列表
var type = 0;

function loadClick() {
	var tb2 = document.getElementById("tab2");
	var con = document.getElementById("DataWindow_Center_TabContainer");
	var dia = document.getElementById("dia");
	var tabClientWidth = tb2.clientWidth;
	//请选择
	//var r=WebForm_GetElementPosition(tb2);
	var top = con.offsetTop;
	var left = 0;
	if (dojo.isIE) {
		if (left > con.offsetLeft) {
			left = con.offsetLeft - 35;
		} else {
			left = con.offsetLeft;
		}
	} else {
		left = con.offsetLeft - 50;
	}
	var totalwidth = document.body.clientWidth;
	var html = document.getElementById("bottomDiv").innerHTML;
	if (viewType.indexOf("LayoutC") > -1) {
		dia.style.top = top + 58;
	} else {
		dia.style.top = top + 54;
	}
	if (viewType.indexOf("LayoutB") > -1) {//导航树布局
		if (dojo.isIE) {
			dia.style.left = totalwidth - left + 33;
		} else {
			dia.style.left = totalwidth - left;
		}
	} else {
		if (dojo.isIE) {
			dia.style.left = totalwidth - (left + 150 + 22);
		} else {
			dia.style.left = totalwidth - (left + 150 + 70);
		}
	}
	dia.innerHTML = html;
	divClientWidth = 150;
	if (tabClientWidth < divClientWidth) {
		document.getElementById("tab2").style.marginLeft = divClientWidth - tabClientWidth + 10;
	}
	dia.style.display = "";
}

//关闭下拉列表
function closeSelect() {
	try {
		var dia = document.getElementById("dia");
		if (dia != undefined) {
			if (dia.style.display == "") {
				dia.style.display = "none";
			}
		}
	} catch (e) {
	}
}