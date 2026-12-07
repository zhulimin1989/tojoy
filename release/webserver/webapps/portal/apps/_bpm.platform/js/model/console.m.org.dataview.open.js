/**
 * add by zhangmeng
 */
$(document).ready(function() {
	 $( "#slider" ).slider({
      range: "max",
      min: 50,
      max: 300,
      value: 100,
      slide: function( event, ui ) {
			$("#amount").val(ui.value + '%');
			var size = ui.value;;
			document.getElementById("ImgSize").value =size;
			frmMain.cmd.value = "CONSOLE_M_ORG_DATA_VIEW";
			frmMain.rootNodeType.value = rootNodeType;
			frmMain.id.value = nodeId;
			frmMain.width.value = size;
			var h = parseInt(parseInt(size)/2);
			var h2 = parseInt(parseInt(size)/10);
			frmMain.height.value = h%2==0?h:(h+1);
			frmMain.margin.value = h2%2==0?h2:(h2+1);
			frmMain.vHeight.value = h2%2==0?h2:(h2+1);
			frmMain.target = "DataViewFrame";
			frmMain.submit();
      }
    });
	$("#CenterPanel").height($(window).height()-$("#NorthPanel").height()-7);
	DataViewFrame.location = encodeURI("./w?sid=" + sessionId
			+ "&cmd=CONSOLE_M_ORG_DATA_VIEW&rootNodeType=" + rootNodeType
			+ "&id=" + nodeId + "&width=100&height=50&margin=10&vHeight=10");

});

function execChangeScale(form, scale) {
	var s = scale.split("|");
	form.cmd.value = "CONSOLE_M_ORG_DATA_VIEW";
	form.rootNodeType.value = rootNodeType;
	form.id.value = nodeId;
	form.width.value = s[0];
	form.height.value = s[1];
	form.margin.value = s[2];
	form.vHeight.value = s[3];
	form.target = "DataViewFrame";
	form.submit();
}
