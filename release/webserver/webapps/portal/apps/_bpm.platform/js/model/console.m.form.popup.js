//<!--

actionsoftPopupXoffset = 10;
// 可调整
actionsoftPopupYoffset = 10;
// 可调整

var actionsoftPopupNav, actionsoftPopupOld, iex = (document.all), actionsoftPopupYYY = -1000;
if (navigator.appName == "Netscape") {
	//(document.layers) ? actionsoftPopupNav = true : actionsoftPopupOld = true;
}

if (!actionsoftPopupOld) {
	try{
		var actionsoftPopupSkn = (actionsoftPopupNav) ? document.actionsoftPopupWin : actionsoftPopupWin.style;
		if (actionsoftPopupNav)
			document.captureEvents(Event.MOUSEMOVE);
		document.onmousemove = get_mouse;
	}catch(e){}
}

function popupShow(msg) {
	if (msg == '')
		return false;
	var content = "<table width=280 border=0 cellspacing=0 cellpadding=0><tr><td><img src='../apps/_bpm.platform/img/model/arror1.gif' width=62 height=21></td></tr><tr><td align=left valign=top><table width=100% border=3 cellpadding=0 cellspacing=0 bordercolor=AEC6D3 bgcolor=FFFFFF" + "><tr><td valign=top align=left><table border=3 width=100% height=100% cellpadding=1 bordercolor=FFFFFF><tr><td>" + msg + "</tr></td></table></td></tr></table></td></tr></table>";
	if (actionsoftPopupOld) {
		return;
	} else {
		actionsoftPopupYYY = actionsoftPopupYoffset;
		if (actionsoftPopupNav) {
			actionsoftPopupSkn.document.write(content);
			actionsoftPopupSkn.document.close();
			actionsoftPopupSkn.visibility = "visible"
		}
			document.all("actionsoftPopupWin").innerHTML = content;
			actionsoftPopupSkn.visibility = "visible"
		get_mouse();
	}
}

function get_mouse(e) {
	if (actionsoftPopupSkn.visibility == "visible") {
		var x = (actionsoftPopupNav) ? e.pageX : event.x + document.body.scrollLeft;
		actionsoftPopupSkn.left = x + actionsoftPopupXoffset;
		var y = (actionsoftPopupNav) ? e.pageY : event.y + document.body.scrollTop;
		actionsoftPopupSkn.top = y + actionsoftPopupYYY;
	}
}

function popupKill() {
	if (!actionsoftPopupOld) {
		actionsoftPopupYYY = -1000;
		actionsoftPopupSkn.visibility = "hidden";
	}
}

//-->