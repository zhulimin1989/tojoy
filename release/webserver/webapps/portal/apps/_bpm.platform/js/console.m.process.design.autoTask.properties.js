//公共方法
document.write('<script type="text/javascript" src="../apps/_bpm.platform/js/console.m.process.design.properties.common.js"></script>');

jQuery(document).ready(function(){
	var fullHeight=parent.jQuery("#properties_frame").height(); //iframe高度显示区域高度
	var topHeight=jQuery(".toolbar-tab-box").height();  //设置显示区域高度
	var cha=fullHeight-topHeight-5;
	jQuery("#toolbar-area").css('height',cha);
	//初始化tab
	var tabs = jQuery("li[name=toolbartab]");
	tabs.bind("click", function(){
		var toolbarId = jQuery(this).attr("toolbarId");
		tabs.attr("class", "tab-normal").removeAttr("active");
		jQuery(this).attr({
			"class": "tab-active",
			"active": "true"
		});
		jQuery(".toolbar-items-container").hide();
		jQuery("#" + toolbarId).show();
		jQuery("#toolbar-area").show();
		if(toolbarId == 'toolbar-extendAttr'){
			//该函数来自console.m.process.design.userTask.prop.extendAttr.js
			initExtendPropertyCombobox();
		}
		if(toolbarId=="toolbar-gateway"){
			initSelect();
		}
		if(window.tabClickCallback){
			tabClickCallback(toolbarId);
		}
	});
	/*$("input[name='strategyType']").check().on("ifChanged", function(){
		if($("#strategyType5").prop("checked")){
			$("#rollbackId").show();
		}
	});*/
	showSetPath();
});
	
	
function initSelect(){
 	$(".awsui-selects").each(function(i){
 		if($(this).data('render')==null){
 			$(this).removeClass('awsui-selects').addClass('awsui-select').customSelect().data('render',true);
		}
	});
}
function setAutoTaskBeforeSave(){
 	var retrytimes=jQuery("#retrytimes").val();
 	var rollbackId=jQuery("#rollbackId").val();
 	var strategyType= "";
	jQuery('input[name=strategyType]').each(function(index, element) {
		if(element.checked){
			strategyType=element.value;
		}
	});
 	var retryPeriod=jQuery("#retryPeriod").val();
	jQuery('#errorStrategyModel').val('{retryPeriod:'+retryPeriod+',retrytimes:'+retrytimes+',rollbackId:"'+rollbackId+'",strategyType:'+strategyType+'}');
}

jQuery(function(){
	if(jQuery('#retrytimes').val()=='0'){
		jQuery('#retryPeriodDiv').hide();
	}
	jQuery('#retrytimes').change(function(){
		if(jQuery('#retrytimes').val()=='0'){
			jQuery('#retryPeriodDiv').hide();
		}else{
			jQuery('#retryPeriodDiv').show();
		}
	});
});

/**
 * 点击策略时判断是否显示路径选择
 * 
 * @param cb
 * @return
 */
function showSetPath(){
	 $("[name='strategyType']").check().on("ifChanged", function(){
		 if($(this).prop('checked')){
			 var type = $(this).attr("value");
	    	jQuery('#StrategyIMG').attr("src","../apps/_bpm.platform/img/model/process.serviceTask.error"+$(this).attr("value")+".png");
			 if (type == '5') {
	    		jQuery('#rollbackId').show();
	    	}else{
	    		jQuery('#rollbackId').hide();
	    		$("#rollbackId").next("span").hide();
	    	}
			 if (type == '6') {
	    		jQuery('#errCode').show();
	    	}else{
	    		jQuery('#errCode').hide();
	    	}
			 $("span.stragetxt").remove();
			 var txt = "";
			 var imgtip = "";
			 if (type == '1') {
				 txt = "<span class='stragetxt' style='left: -232px;top: 68px;'>" + 按历史路径回退至上一节点 + "</span>";
                 imgtip = "单步回退";
			 } else if (type == '2') {
				 txt = "<span class='stragetxt strage_error_txt2' style='left: 424px;top: -28px;display: inherit;'>" + 按历史路径回退至上一人工节点 + "</span>";
                 imgtip = "回退到上个人工任务";
			 } else if (type == '3') {
				 txt = "<span class='stragetxt strage_error_txt3'>" + 继续 + "</span>";
                 imgtip = "忽略";
			 } else if (type == '4') {
				 var sty = "";
				 if (AWS_LANGUAGE != "en") {
					 sty = 'left:-183px;top:-47px';
				 }
				 txt = "<span class='stragetxt strage_error_txt4' style='" + sty + "'>" + 运维人员处理 + "</span>";
                 imgtip = "等待人工干预";
			 } else if (type == '5') {
				 txt = "<span class='stragetxt strage_error_txt5' style='display:inherit; left: 505px; top: -28px;'>" + 回退至指定节点 + "</span>";
                 imgtip = "按路径回退";
                 $("#rollbackId").select2();
			 }
			 jQuery('#StrategyIMG').after(txt);
			 $("#errImgtip").text(imgtip);
		 }
    });
}