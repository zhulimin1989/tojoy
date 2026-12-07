$(document).ready(function(){
	//处理方式
	initFields();
})

//初始化字段列表
function initFields(){
	$("li").css("cursor","pointer"); //光标样式
	$("li").mouseover(function(){
		  $(this).css("background-color","#ddd");
		});
	$("li").mouseout(function(){
		$(this).css("background-color","white");
	});
	$("li").on("click",function(){
		var space = $("#formula").val().lastIndexOf(" ") == $("#formula").val().length - 1 ?"":" ";
		$("#formula").val($("#formula").val() + space + $(this).attr("value") + " ");
	});
	$(".sign").on("click",function(){
		var space = $("#formula").val().lastIndexOf(" ") == $("#formula").val().length - 1 ?"":" ";
		$("#formula").val($("#formula").val() + space + $(this).html() + " ");
	});
}

//校验公式
function validateFormula(formula){
	var leftBrackCount = countSubstr(formula,"a",false);
	var rightBrackCount = countSubstr(formula,"b",false);
	
	var sign = "+-*/%";
	var start = formula.trim().substr(0,1);
	var end = formula.trim().substr(formula.trim().length-1,1);
	var flag = false;
	var message;
	if(sign.indexOf(start) >=0 ||sign.indexOf(end) >= 0){
		message = "首尾位置异常";
	}else{
		flag =  true;
	}
	if(!flag) {
		$.simpleAlert(message, "error", 2000);
	}
	return flag;
}

//  判断substr字符串在str中出现的次数  isIgnore是否忽略大小写!
function countSubstr(str,substr,isIgnore){
    var count;
    var reg="";
    if(isIgnore==true){
        reg="/"+substr+"/gi";
    }else{
        reg="/"+substr+"/g";
    }
        reg=eval(reg);
    if(str.match(reg)==null){
        count=0;
    }else{
        count=str.match(reg).length;
    }
    return count;
}