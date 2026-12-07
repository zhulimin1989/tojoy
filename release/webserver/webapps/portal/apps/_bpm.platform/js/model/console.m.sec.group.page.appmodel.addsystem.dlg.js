$(document).ready(function() {
	renderNavListPanel();
    $(".awsui-public-box").box({
        width:145,
        height:100,
        multipleSelected:true,
        isClickSelected:true
    });
    if ($(".awsui-public-box").length == 0) {
        $(".systemPanel,#systemSearch,.btn_group").hide();
        $("#no-security").show();
        $(".awsui-message-page").height(300);
    }else{
		//搜索
		$("#systemSearch").buttonedit({
			onLiveSearch: function (e) {
				searchSystemInit(e);
			}
		});
	}
 
});
function searchSystemInit(e) {
    searchSystemOnKeyPress(e);
}
// 注册搜索事件
function searchSystemOnKeyPress(e) {
    if (window.event) {
        key = e.keyCode;
    } else if (e.which) {
        key = e.which;
    }
    if (key == 37 || key == 38 || key == 39 || key == 40) {
        return false;
    }
    var searchValue = $("#systemSearch").val();
    if (searchValue.length >= 1) {//
        var isSearched=false;
        $(".awsui-public-box").each(function (index,ele) {
            $(ele).removeClass("showSearch");
            var title = $(ele).find(".adddlg_systitle").text();
            if(title.indexOf(searchValue)>-1){
                $(ele).addClass("showSearch");
                isSearched=true;
            }
        });
        if (!isSearched) {
            $(".systemPanel,.btn_group").hide();
            $("#no-security").show();
            $(".awsui-message-page").height(300);
        }else{
            $(".systemPanel,.btn_group").show();
            $("#no-security").hide();
            $(".showSearch").siblings().hide();
            $(".showSearch").show();
        }
    } else if (searchValue.length == 0 ) {
        $(".awsui-public-box").each(function (index,ele) {
            $(ele).show();
            $(".systemPanel,.btn_group").show();
            $("#no-security").hide();
        });
    }

}
function renderNavListPanel() {
    var navArrDlg = $("#navArrDlg").text();
    if (navArrDlg!="" && typeof navArrDlg !="undefined"){
        navArrDlg = $.parseJSON(navArrDlg)[0];
    }
    $(".systemPanel").empty();
    var len = navArrDlg.length;
    for (var i=0;i<len;i++) {
        var systemModel = navArrDlg[i];
       // console.log(systemModel);
        var icon_ = systemModel['icon64']==""?"../console/images/logo256.png":systemModel['icon64'];
		var box = $('<div class="awsui-layout-box awsui-public-box"  id="'+systemModel['id']+'"></div>');
		var box_main = $('<div class="awsui-public-box-main"> </div>') ;

		var box_content = $('<div class="awsui-public-box-content"></div>');
		var sys_ = $('<div class="adddlg_sys"></div>');
		var sys_icon = $('<div class="adddlg_sysicon"><img src="'+icon_+'"></div>');
	
		//判断是否是iconFont,兼容历史icon
		var iconFontCode = systemModel['iconFontCode'];
		if (typeof (iconFontCode)!="undefined" && iconFontCode!=""){
			sys_icon =$('<div class="systemNavIcon" style="height:58px;"><i class="awsui-iconfont" style="font-size: 55px;color: '+systemModel['iconFontColor']+';">'+iconFontCode+'</i></div>');

            if($.browser.isIE) {
                box.css("top", "15px");
            }
		}
		var sys_title = $('<div class="adddlg_systitle">'+systemModel['nameI18N']+'</div>');
        var hiddenPanel = $('<div class="hiddenSubDataPanel" style="display: none;" id="hide_'+systemModel['id']+'">'+JSON.stringify(systemModel)+'</div>');
        sys_.append(sys_icon).append(sys_title);
        box.append(box_main.append(box_content.append(sys_).append(hiddenPanel)));
        $(".systemPanel").append(box);
    }
}
function saveAaddsysdlg() {
    var frmAdddlg=document.getElementById("frmAdddlg");
    var sysIdArr = [];
    $(".awsui-public-box").each(function (index,ele) {
        var isSelected = $(this).find(".awsui-public-box-icon").length;
        if (isSelected>0){
            sysIdArr.push($(this).find(".hiddenSubDataPanel").text())  ;
        }
    });
   // console.log(sysIdArr);
    //向父页面添加子系统
    var groupId = frmAdddlg.groupId.value;

    //系统后台
    var rightContentFrames =$("#frmMain",window.parent.document).find("iframe[index='AWS_NODE_SG_ID_"+groupId+"']");

    rightContentFrames.contents().find("#frmMain").find("iframe[index='AWS_Security_Group_Page_1']")[0].contentWindow.renderNavListPanel(sysIdArr);
}
function cancelAddsysdlg() {
    window.top.FrmDialog.close();
}