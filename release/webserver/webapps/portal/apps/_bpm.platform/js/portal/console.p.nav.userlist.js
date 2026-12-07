$(document).ready(function() {
	if ($("#userListTab").find("tr").length == 0) {
		$("#no-userlist").show();
		$("#userListTab").hide();
	} else {
		$("#no-userlist").hide();
	}
	
	var ContentH = $(window).height() - $("#moreui").height();
	$("#userListTab").css("height", ContentH + "px");
	if(end){
		$("#moreui").hide();
	}else{
		$("#moreui").click(function(){
			awsui.ajax.request({
				type : "POST",
				url : "./jd",
				dataType : "json",
				data : {
					cmd : "CONSOLE_M_ORG_USERMODEL_MODEL_USER_List",
					sid : $('input[name="sid"]').val(),
					modelid : $('input[name="modelid"]').val(),
					start : start
				},
				ok : function(r) {
					start = r.data.start;
					var end = r.data.end;
					if (end) {
						$("#moreui").hide();
					}
					$("#users").append(r.data.userlist);
				}
			});
		});
	}
});