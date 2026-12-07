var xbus_tree;
var xBusTab;
$(document).ready(function(){
	$(window).layout({
	        left:{
	            target:"#westPanel",
	            title:"导航设计"
	        },
	        right:{
	            target:"#tabList"
	        },
	        separater:{
	            target :"#simple-layout-separater"
	        }
	    });
		
		xBusTab = awsui.tabs.init($("#awsui-tabs"),{contentPanel:$("#awsui-tabs-content")});
		
	 addTab();
	 initXbusTree();
	 if(!isAdmin){//不是管理员
	 	$("#add").css({display:"none"}),
		$("#delete").css({"dispaly": "none"});
		$("#sec").css({"dispaly": "none"});
	 }
});
function addTab(){
			var setting = {
				item:{
					title:"欢迎页",
					index:"welcome"
				},
				close:false
			};
			xBusTab.addTab(setting);
	}
function refresh(){
	$("#xbus_tree").html("");
	initXbusTree();
	 $.simpleAlert("树节点已刷新");
}

function initXbusTree(){
	var url =encodeURI("./w?sid=" + sid + "&cmd=CONSOLE_I_DI_LOADTREE_DATA_JSON");
	awsui.ajax.request({
		url:url,
		type:"POST",
		dataType:"text",
		data:{
			path:"",
			type:"root"
		},
		success:function(xbusData){
			var setting= {
				dblClickToExpand:true,
					event:{
						onClick: mouseDown,
                    beforeExpand: mouseUp
					},
			 		dataModel: {
			 			data: eval("("+xbusData+")")
			 		}
			 	}
			xbus_tree=awsui.tree.init($("#xbus_tree"),setting);
		}
	})
	
}
function mouseDown(treeNode){
	if(treeNode.isXmt){
		 var setting = {
            item: {
                title: treeNode.name,
                index: treeNode.id,
                type: "iframe"
            },
            contextMenu: true,
            contextMenuTarget: "contextMenu1",
            close: true
        };
		if (!xBusTab.existsTab(treeNode.id)) {
			var xmtFileName=treeNode.name;
			if(treeNode.pid&&treeNode.pid!="root"){
				parentNode=xbus_tree.getNodeById(treeNode.pid)
				xmtFileName=parentNode.name+"/"+treeNode.name;
			}
			var tabUrl = encodeURI("./w?sid=" + sid + "&cmd=CONSOLE_I_DI_OPEN&xmtfile=" + xmtFileName);
			;
			if ($("tabList").find(".awsui-layout-iframe[index=" + treeNode.id + "]").length) {
				xBusTab.focusTab(treeNode.id);
				return;
			}
			var html = $("<iframe index='" + treeNode.id + "' frameborder='0' style='height:100%;' width='100%'  class='awsui-layout-iframe' src='" + tabUrl + "'></iframe>").appendTo($("#awsui-tabs-content"));
			xBusTab.addTab(setting);
		}  
	}
}
function mouseUp(treeNode){
    if (treeNode.pid && treeNode.pid == "root") {
        var dataModel = {
            url: "./w?sid=" + sid,
            method: "POST",
            dataType: "text",
            params: {
                path: treeNode.name,
                type: treeNode.id,
                cmd: "CONSOLE_I_DI_LOADTREE_DATA_JSON"
            }
        }
        var childNode = xbus_tree.getData(dataModel);
        xbus_tree.buildChilren(eval(childNode), treeNode);
    }
}
function acSecurity(){
    var selectNode = xbus_tree.getSelectedNode();
    if (selectNode.id == "root") {
        return false;
    }
    var myURL = encodeURI("./w?cmd=CONSOLE_I_DI_DIGEST_QUERY&filepath=" + selectNode.name + "&sid=" + sid);
    awsui.ajax.request({
        url: myURL,
        method: "POST",
        success: function(msg){
            if (msg.indexOf("OK:") != 0) {
                $.simpleAlert("无法处理授权节点，请稍后再试");
                return false;
            }
			
			FrmDialog.open({
				title : "AC授权",
				width : 750,
				height : 380,
				url : "./w",
				data : {
					sid : sid,
					cmd : "CLIENT_COMMON_AC_ACTION_OPEN",
					resourceId : msg.substring(3),
					resourceType : "XBUS_PUBLISH_AC"
				},
				buttons : [{
							text : '添加',
							cls : "blue",
							handler : function() {
								FrmDialog.win().saveAC();
							}
						}, {
							text : '关闭',
							handler : function() {
								FrmDialog.close();
							}
						}]
			});
        },
        failure: function(msg){
           $.simpleAlert(msg);
        }
    })
    
}
/**
 * 添加节点
 */
function add(){
	$("#new-lib").dialog();
}
function quit(){
	$("#new-lib").dialog("close");
}
/**
 * 确定
 */
function ok(){
    var libName = $("#libName").val();
    if(libName==""){
		 $.simpleAlert("[集成库名称]不允许为空","info", 2000,{model:true});
		 return false;
	}
    if(checkSymbols(libName,false)||libName.indexOf("[")>0||libName.indexOf("]")>0){
		 $.simpleAlert("[集成库名称]不允许包含|'\"。、，+*/%^=\\!&:;~`#[]<>$等字符","info", 2000,{model:true});
		return false;
	}
    awsui.ajax.request({
        method: "POST",
        url: "./w",
        data: {
            sid: sid,
            cmd: 'CONSOLE_I_DI_LIB_CREATE',
            libName: libName
        },
         success: function(msg){
            if (msg.indexOf(AJAX_OK) != 0) {
                $.simpleAlert("创建库失败,详细请查看错误日志","info",2000,{model:true});
            }else{
				$("#new-lib").dialog("close");
				$("#xbus_tree").html("");
				initXbusTree();
				$("#libName").val("")
			}
        }
    })
}
/**
 * 
 */
function del(){
    var selectNode = xbus_tree.getSelectedNode();
    if(selectNode==undefined){
    	$.simpleAlert("请先选择要删除的节点","info",2000);
    	return false;
    }
    var filepath = selectNode.name;
    if (selectNode.isXmt) {
        filepath += ".xmt";
    }
	awsui.MessageBox.confirm("提示","确定要删除吗?<br/>删除后选中" + selectNode.name + "后,业务数据也将被删除",function(){
		 awsui.ajax.request({
            method: "POST",
            url: "./w",
            data: {
                sid: sid,
                cmd: 'CONSOLE_I_DI_LIB_REMOVE',
                filepath: filepath
            },
            success: function(msg){
                if (msg.indexOf(AJAX_OK) != 0) {
					$.simpleAlert("删除失败,详细请查看错误日志","info",2000);
                }
                else {
					xBusTab.closeTab(selectNode.id);
					$("#xbus_tree").html("");
					initXbusTree();
                }
            }
        })
		
	})
}
