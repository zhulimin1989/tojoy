var resourceId ,resourceType = "xpages.linkquickly.ac";
$(document).ready(function(){
    renderSelect2Event(navData);
    resetParams();

    var opt1 = {
        width : 287,
        multiple : false,
        tags:false,
        data : [
			{id: "_blank", text: 新窗口, value: "_blank"},
			{id: "mainframe", text: 主窗口, value: "mainframe"}
        ]
    };
    $("#linkTarget").select2(opt1);

    $("#linkType").val("0");
    /!*自定义链接授权*!/
    $("#mylinkAC").unbind('click').bind('click',function(){
        //var text = $("#select2-linkName-container").text();
        resourceId = $("#link_id").val();
        openLinkQAC(resourceId,resourceType);
    });
    if (typeof (linkInfo)!="undefined"&&linkInfo!=null) {
        if(linkInfo.id==undefined){
            $("#link_id").val(Math.uuidFast().toLowerCase());
        }else{
            $("#link_id").val(linkInfo.id);
        }

        $("#navId").val(linkInfo.ext1);
        $("#linkName").val(linkInfo.ext1).trigger("change");
        $("#select2-linkName-container").text(linkInfo.linkName);
        if (linkInfo.linkType=="0") {
            $("#linkUrlTr").hide();
            $("#linkQuicklyACtr").hide();
        }else{
            //管理员可以授权非导航的链接
            if(isAdmin=="1"){
                $("#linkQuicklyACtr").show();
            }

            $("#linkUrlTr").show();
            $("#linkUrl").val(linkInfo.linkUrl);
        }
        if (typeof (linkInfo.linkTarget)!="undefined"&&linkInfo.linkTarget!=null) {
            $("#linkTarget").val(linkInfo.linkTarget).trigger("change");
        }
        $("#linkType").val(linkInfo.linkType);
        $("#linkIconUrl").val(linkInfo.iconUrl);
    }
});
//打开AC授权窗口
function openLinkQAC (resourceId,resourceType){
    var dlg = parent.top.FrmDialog.open({
        title : "授权",
        width : 700,
        height : 330,
        url : "./w",
        id:"mylinkquickly",
        data : {
            sid : sid,
            cmd : "CLIENT_COMMON_AC_ACTION_OPEN",
            resourceId : resourceId,
            resourceType : resourceType
        },
        buttons : [{
            text : '添加',
            cls : "blue",
            handler : function() {
                dlg.win().saveAC();
            }
        }, {
            text : '关闭',
            handler : function() {
                dlg.close();
            }
        }]
    });

}
/*渲染select2组件 tags:是否可编辑；minimumResultsForSearch：Infinity隐藏搜索框*/
function renderSelect2Event(data){
    var opt = {
        width : 287,
        multiple : false,
        tags:true,
        placeholder:"",
        data : data
    };
    $("#linkName").select2(opt);
    //选择之后回填
    renderSelect2SelectedEvent($("#linkName"));
}
function renderSelect2SelectedEvent(obj){
    obj.on("select2:select", function (evt) {
        var id = evt.params.data.id;
        var url = evt.params.data.url;
        var icon = evt.params.data.icon;
        var text = evt.params.data.text;
        if (text.indexOf("/")>0){
            text = text.substr(text.lastIndexOf("/")+1,text.length);
        }
       // $("#select2-linkName-container").text(text);
        resourceId = id;
        //将url里的sid的值替换为@sid
        if(typeof(url)!="undefined"&&url!="/"){
            if(url.indexOf("sid=")>0){
                var index = url.indexOf("sid=");
                var index2 = url.indexOf("&cmd");
                var subStr = url.slice(index+4,index2);
                url = url.replace(subStr, "@sid");
            }
        }else{
            url = "";
            id="";//url为空说明是自定义链接，如果是自定义，id为空
        }

        if(typeof(icon)=="undefined"){
            icon = "";
        }
        $("#linkIconUrl").val(icon);
        //判断是否是自定义菜单
        var isCustom = evt.params.data.isCustom;
        if(typeof(isCustom)=="undefined"){
            $("#link_isCustom").val(true);
            $("#linkType").val("1");
            //管理员可以授权非导航的链接
            if(isAdmin=="1"){
                $("#linkQuicklyACtr").show();
            }
            $("#linkUrlTr").show();
            $("#linkUrl").val(url);
        }else{
            $("#link_isCustom").val(false);
            $("#linkType").val("0");
            $("#linkQuicklyACtr").hide();
            //导航菜单不显示url字段避免暴露
            $("#linkUrlTr").hide();
        }
        //$("#link_id").val(id);
        $("#navId").val(id);
    });
}

/*
重置参数
 */
function resetParams() {
    $("#link_id").val("");
    $("#navId").val("");
    $("#linkName").val("").trigger("change");
    $("#linkUrl").val("");
    $("#linkTarget").val("_blank").trigger("change");
    $("#linkType").val("0");
    $("#linkIconUrl").val("");
}


