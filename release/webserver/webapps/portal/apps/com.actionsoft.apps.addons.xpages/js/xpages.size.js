function returnAllWidthForDesign(resizeFlag){
	var allWidth = $(".template-design-panel").width();
	if(resizeFlag!=undefined && resizeFlag!=null  && resizeFlag=="resize"){
		allWidth= allWidth-3;
	}else{
			if (hasScrollbarForDesign() && !hasScroll) {   
				hasScroll=true;
				allWidth = allWidth - parseInt(scrollbarWidth())
			} 
	}
	return allWidth;
}

 

function scrollbarWidth () {  

    var w1, w2, outer,inner;
    outer = document.createElement('div');
    inner = document.createElement('div');
    outer.appendChild(inner);
    
    outer.style.display = 'block';
    outer.style.position = 'absolute';
    outer.style.width = '50px';
    outer.style.height = '50px';
    outer.style.overflow = 'hidden';
    
    inner.style.height = '100px';
    inner.style.width = 'auto';
    
    document.body.appendChild(outer);  
    
    w1 = inner.offsetWidth;  
    outer.style.overflow = 'scroll';  

    w2 = inner.offsetWidth;  

    if (w1 === w2) {  
      w2 = outer.clientWidth;  
    }  

    document.body.removeChild(outer);
    return w1 - w2;  
  }
function returnAllWidth1(){
	   var extH=0;
	   if(window.parent.$("#main-frm").length==0){
	     	extH=14;
	   }else{
	   	   extH=10;
	   }
	   var explorerH=0;
	   if(needChargeExplorer()){
		   //如果是ie和火狐另外处理
		   explorerH=5;
	   }

	   var windowWidth=$(window).width()-20;
	   //var clientWidth = $("body").width();
	   var clientWidth = document.documentElement.clientWidth || document.body.clientWidth;
	   //判定可视窗口高度或宽度是否小于实际页面高度或宽度
		if (document.documentElement.clientHeight < document.body.offsetHeight ) {   
			//has scroll
			if(needChargeExplorer()){
				//如果是ie和火狐另外处理
               //$("body").width() 使用body width 减去了页面内边距
				windowWidth=clientWidth-25;
			}else{
				windowWidth=clientWidth-10;
			}
			//alert("B  "+document.documentElement.clientHeight  + "  "+ document.body.offsetHeight);
		}else{
			//no SCROLL
			windowWidth=clientWidth-20;
			//alert("A   " +document.documentElement.clientHeight  + "  "+ document.body.offsetHeight);
		}
		
	var allWidth=windowWidth-parseInt(extH)-parseInt(explorerH);
	return allWidth;
}

function returnAllWidth(resizeFlag){
	//var allWidth = document.body.scrollWidth;
	var allWidth = document.documentElement.clientWidth || document.body.clientWidth;
	//console.log(allWidth);
	//var allWidth = document.body.clientWidth;
	if(resizeFlag!=undefined && resizeFlag!=null  && resizeFlag=="resize"){
		//allWidth = allWidth - parseInt(scrollbarWidth());
		allWidth= allWidth-3;
	}else{
			if (hasScrollbar() && !hasScroll) {   
				hasScroll=true;
				allWidth = allWidth - parseInt(scrollbarWidth())
			}else if(hasScroll){
				hasScroll=true;
				allWidth = allWidth - parseInt(scrollbarWidth())
			}
	}
	//console.log(allWidth);
	return allWidth;
}

function hasScrollbarForDesign() {
	//document.body.scrollHeight > (window.innerHeight || document.documentElement.clientHeight)
    var flag = false;
    if (document.documentElement.clientHeight < document.documentElement.offsetHeight-4){
    	flag = true;
    }
    return flag;
}

function hasScrollbar() {
    return document.body.scrollHeight > (window.innerHeight || document.documentElement.clientHeight);
}