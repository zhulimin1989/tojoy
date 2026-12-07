$(document).ready(function() {
    renderProcessListPanel();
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
		$("#processdlgSearch").buttonedit({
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
    var searchValue = $("#processdlgSearch").val();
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
function renderProcessListPanel() {
    var navArrDlg = $("#appsArrDlg").text();
    if (navArrDlg!="" && typeof navArrDlg !="undefined"){
        navArrDlg = $.parseJSON(navArrDlg);
    }
    $(".systemPanel").empty();
    var len = navArrDlg.length;
    for (var i=0;i<len;i++) {
        var systemModel = navArrDlg[i];
       // console.log(systemModel);
        var icon_ = systemModel['icon96']==""?"../console/images/logo256.png":systemModel['icon96'];
		var box = $('<div class="awsui-layout-box awsui-public-box"  id="'+systemModel['appId']+'"></div>');
		var box_main = $('<div class="awsui-public-box-main"> </div>') ;

		var box_content = $('<div class="awsui-public-box-content"></div>');
		var sys_ = $('<div class="adddlg_sys"></div>');
		var sys_icon = $('<div class="adddlg_sysicon"><img src="'+icon_+'"></div>');
	
		//判断是否是iconFont,兼容历史icon
		var iconFontCode = systemModel['iconFontCode'];
		if (typeof (iconFontCode)!="undefined" && iconFontCode!=""){
			sys_icon =$('<div class="systemNavIcon"><i class="awsui-iconfont" style="font-size: 55px;color: '+systemModel['iconFontColor']+';">'+iconFontCode+'</i></div>');
		}
	
		var sys_title = $('<div class="adddlg_systitle">'+systemModel['appName']+'</div>');
        var hiddenPanel = $('<div class="hiddenSubDataPanel" style="display: none;" id="hide_'+systemModel['appId']+'">'+JSON.stringify(systemModel)+'</div>');
        sys_.append(sys_icon).append(sys_title);
        box.append(box_main.append(box_content.append(sys_).append(hiddenPanel)));
        $(".systemPanel").append(box);
    }
}
function saveAddAppsdlg() {
    var frmAdddlg=document.getElementById("frmPAdddlg");
    var sysIdArr = [];
    $(".awsui-public-box").each(function (index,ele) {
        var isSelected = $(this).find(".awsui-public-box-icon").length;
        if (isSelected>0){
            sysIdArr.push($(this).find(".hiddenSubDataPanel").text())  ;
        }
    });
    //向父页面添加应用
    var groupId = frmAdddlg.groupId.value;
	
	//系统后台
    var rightContentFrames = $("#frmMain",window.parent.document).find("iframe[index='AWS_NODE_SG_ID_"+groupId+"']");

    rightContentFrames.contents().find("#frmMain").find("iframe[index='AWS_Security_Group_Page_3']")[0].contentWindow.renderProcessListPanel(sysIdArr);

}
function cancelAddsysdlg() {
    window.top.FrmDialog.close();
}