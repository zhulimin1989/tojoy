$(document).ready(function(){
		 $("#jaibreak").check("disable");
		 $("#root").check("disable");
		 $("#password").check("disable");
		 $("#exceptionlogin").check("disable");
		 $("#autolockselect").attr("disabled","disabled");
		
		$('#jaibreak').attr('checked',jaibreak );
		$("#jaibreak").switchbutton({
			classes: 'ui-switchbutton-ios5'
		}).change(function(){
			var checked = $(this).prop("checked");
		});
		
		$('#root').attr('checked', root);
		$("#root").switchbutton({
			classes: 'ui-switchbutton-ios5'
		}).change(function(){
			var checked = $(this).prop("checked");
		});
	
		
		$('#password').attr('checked', password);
		$("#password").switchbutton({
			classes: 'ui-switchbutton-ios5'
		}).change(function(){
			var checked = $(this).prop("checked");
		});
		
		$('#exceptionlogin').attr('checked', exceptionlogin);
		$("#exceptionlogin").switchbutton({
			classes: 'ui-switchbutton-ios5'
		}).change(function(){
			var checked = $(this).prop("checked");
		});
	});