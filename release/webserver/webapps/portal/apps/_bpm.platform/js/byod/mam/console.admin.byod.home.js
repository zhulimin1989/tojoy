$(function() {
	//layout
	var options = {
		head : {
			target : "#headerDiv",
			height : "33px"
		},
		left : {
			target : "#navDiv",
			closable : false
		},
		right : {
			target : "#contentDiv"
		}
	};
	$(window).layout(options);
	MAMHome.liclick();
	$('#navDiv ul li:first').trigger('click');
}); 


var MAMHome = {
    //导航li的click事件
    liclick : function() {
        $("ul li").click(function(event, obj,t) {
            var li = $(this);
            if (obj) {
                li = obj;
            }
            if(t==undefined&&(li.attr("cmd")=="CONSOLE_BYOD_MAM_APPLICATION_LIST")){
            	li.attr('param','');
            }
            li.addClass('active').siblings().removeClass('active');
             $("ul li div").each(function(){
				$(this).html("");             	
             });
             $("#"+li.attr("cmd")).html("<img src='../commons/img/forward_16.png'></img>");
            var src = './w?sid=' + encodeURIComponent($('#sid').val()) + '&cmd=' + li.attr('cmd') + '&param=' + encodeURIComponent(li.attr('param'));
            $('#contentFrame').attr('src', src);
        });
        $(window).trigger("resize.layout");
    }
};
