var appId;
var id;
var pid;
var time=2000;
var equipmentpagesize=20;//每页显示的条数
var equipmentcount;//总数
var equipmentpagenow = 0;//当前页
// 分页-总页数
var pageNumGlobal = 0;
var optionsAC;
$(document).ready(function() {
	
	//初始化搜索框
    Equipment.init();
    //加载全部数据
    Equipment.loadAdvanceSearchPage_(0,"",-1,-1,"",-1,0,"","",0,equipmentpagesize);
	//点击事件
	Equipment.AllBtnClickEvent();
	
    $(window).resize(function() {
        //计算高度和宽度
        $('#mainDiv').width($(window).width()).height($(window).height());
        $('#listDiv').width($('#mainDiv').width() - 24).height($("#mainDiv").height()-102);
        $('#tableDiv').width($('#listDiv').width()-10).height($('#listDiv').height()-12);
        $('#equip_detailDiv').width($(window).width()).height($(window).height());
        $('#maintable').width($(window).width()-2).height($(window).height()-66);
        var fullHeight = $(window).height() - 10;
        var topHeight = $(".toolbar-tab-box").height();
        //设置显示区域高度
        var cha = fullHeight - topHeight;
        $("#toolbar-area").height(cha-80);
    });
    $(window).trigger('resize');
    
    //初始化tab
    var tabs = $("li[name=toolbartab]");
    tabs.bind("click", function(event,appId) {
    	if(!appId){
    		appId=$("#appId").val();
    	}
        var toolbarId = jQuery(this).attr("toolbarId");
        tabs.attr("class", "tab-normal").removeAttr("active");
        $(this).attr({
            "class" : "tab-active",
            "active" : "true"
        });
        $(".toolbar-items-container").hide();
        $("#" + toolbarId).show();
        var warnId = "";
        if($("#tz").val()!=""&&$("#tz").val()!="/"){
        	var json=$("#tz").val();
	    	json=awsui.decode(json);
	    	warnId=json.warnId;
        }
        //请求ajax
        $.ajax({
            type : "POST",
            url : './w?sid=' + encodeURIComponent($('#sid').val()) + '&cmd=CONSOLE_BYOD_MDM_EQUIPMENT_LIST_TAB_PAGE',
            data : "appId="+appId+"&tabId=" + toolbarId+"&warnId=" + warnId,
            success : function(msg) {
                $("#" + toolbarId).html(msg);
                if(toolbarId == 'toolbar-basicinfo'){
	        		$(window).resize(function() {
				      	$("#toolbar-basicinfo").width($("#toolbar-area").width()-5).height($("#toolbar-area").height()-5);
				     });
				    $(window).trigger('resize');
                }else if(toolbarId == 'toolbar-applist'){//应用列表
	          		$(window).resize(function() {
				      $("#toolbar-applist").width($("#toolbar-area").width()-30).height($("#toolbar-area").height());
				    });
				    $(window).trigger('resize');
				    var applist = $("#applist_div").text();
				    applist = applist.replace( /^\s+|\s+$/g, "" );
				    if(applist=="没有安装应用"){
				    	$("#deleteappdiv").css("display","none");
				    }
                }else if (toolbarId == 'toolbar-historyevent') {//历史事件
	            	$(window).resize(function() {
				      	$("#toolbar-historyevent").width($("#toolbar-area").width()-18).height($("#toolbar-area").height());
				      	$("#mainDiv_historyevent").width($("#toolbar-area").width()-25).height($("#toolbar-area").height()-10);
				      	$("#listDiv_historyevent").width($("#toolbar-area").width()-25).height($("#toolbar-area").height()-63);
					});
					$(window).trigger('resize');
                }else if(toolbarId == 'toolbar-policy'){//策略配置
                	
                }
            }
        });
       return false;
    });
    
	//高级查询－权限组选项	    
    optionsAC = {
		arrow:true,
		width:152,
		height:26,
		autoHeight:false,
		menuMaxHeight:230,
		multiple:true,
		placeholder:"请选择权限组",
		seperator:",",
		editable : false,
		selectVal:""
	};
	optionsAC.data = array;
	//高级查询－使用者和权限组切换
	var options = {
	    showtextflag:true,
	    color : '#009933',
	    secondaryColor : '#009933',
	    jackColor : '#ffffff',
	    onColor : '#fff',
	    offColor : '#fff',
	    className : 'switchery',
	    disabled : false,
	    disabledOpacity : 0.5,
	    speed : '0.1s',
	    ontext : "使用者",
	    offtext : "权限组",
	    swwidth : 68,
	    swheight : 20,
	    fontSize:12,
	    change : function() {
	         var checkedval = $(".userorpolicyswitch").prop("checked");
	         if(checkedval){
	         	$("#org").show();
	         	$("#policy").hide();
	         	//$("#awsui-address-organization")的宽度
                 $("#awsui-address-organization").css("width","164px");
	         }else{
	         	$("#org").hide();
	         	$("#policy").show();
	         	policycombobox = $("#policycombobox").combobox(optionsAC);
	         	$("#policycombobox_Tip").css("width","171px");
	         }
	     }
	};
	var checkswitch = $(".userorpolicyswitch").switchButton(options);
	checkswitch.changeStatus(true);
    if($("#tz").val()!=""&&$("#tz").val()!="/"){
    	$("#tz").val(unescape($("#tz").val()))
    	var json=$("#tz").val();
    	json = JSON.parse(json);
    	var appId=json.appId;
    	var type=json.name;
    	var appName=unescape(json.appName);
    	if(type=="index"){
    		Equipment.showDetail(appId,appName,true,false,undefined,undefined,'toolbarOverview');
    	}else{
    		Equipment.showDetail(appId,appName,true,false,undefined,undefined,'toolbarInfo');
    	}
    }
});
var PageUtil={
	//检查离职人员设备加载分页功能
	loadCloseUserPage:function(equipmentpagenow,isclosed){
		pageNumGlobal =  Math.ceil(equipmentcount / equipmentpagesize);
		$("#Pagination").pagination(equipmentcount, {
		    pageLimit:equipmentpagesize,
		    showItem:5,
		    ellipseCount:0,
		    currentPage:equipmentpagenow,
		    linkTo:"javascript:void(0);",
		    callback:function(pageNum, start, dom){
		        equipmentpagenow = pageNum > pageNumGlobal ? 0 : pageNum-1;
			  	Equipment.loadCloseUserPage_(isclosed,start,equipmentpagenow,equipmentpagesize);//
		    }
		});
	},
	//高级查询加载分页功能
	loadAdvanceSearchPage:function(equipmentpagenow,UID,select_devicetype,select_ostype,select_devicemodel,select_devicestatus,unregistered,organizationId,policypermissionid,equipmentpagesize){
	pageNumGlobal =  Math.ceil(equipmentcount / equipmentpagesize);
		$("#Pagination").pagination(equipmentcount, {
		    pageLimit:equipmentpagesize,
		    showItem:5,
		    ellipseCount:0,
		    currentPage:equipmentpagenow,
		    linkTo:"javascript:void(0);",
		    callback:function(pageNum, start, dom){
		        equipmentpagenow = pageNum > pageNumGlobal ? 0 : pageNum-1;
			  	Equipment.loadAdvanceSearchPage_(equipmentpagenow,UID,select_devicetype,select_ostype,select_devicemodel,select_devicestatus,unregistered,organizationId,policypermissionid, start,equipmentpagesize);
		    }
		});
	}
};
var Equipment = {
	init:function(){
		//初始化搜索框
		Equipment.searcherLlistener("searchText",function(id,v){
			Equipment.showDetail(id,v,true,false);
		});
		Equipment.searcherLlistener("searchText2",function(id,v){
			Equipment.showDetail(id,v,false,false);
	    });
		$("ul[id^=ui-id-]").css("zIndex",9999);
	},
	searcherLlistener:function(id,callback){
		jQuery( "#"+id).combobox({
			listHeight:220,
			source: "./w?sid="+sid+"&cmd=CONSOLE_BYOD_MDM_EQUIPMENT_DEVICENAMES",
			multiple:false,
			valueField : "id",
			select: function( event, ui ){
				callback(ui.data.id,ui.data.text);
			},
			response: function( event, ui ) {
				var count=ui.content.length;
				if(count==1){
					var apid=ui.content[0].id;
					var apName=ui.content[0].value;
					callback(apid,apName);
				}
			}
		});
		//注册回车事件
		jQuery("#"+id).bind("keypress",function(event){
			if(event.keyCode==13){
				return false;
			}
			Equipment.serarchInstalledApp();
		});
	},
	AllBtnClickEvent:function(){
		// 高级查询图标点击事件
		Equipment.checkMask();
	    $("#select_user").buttonedit({
	        superior: false,
	        onLiveSearch: function(e) {
	        	$("#searchReset").trigger("click"); 
	        	Equipment.advancedSelect();
	        },
	        onSuperior: function(e) {
	            $('#advancedselectDiv').show();
	            $('#advancedselectDiv').click(function(e1){
	                e1.stopPropagation();   // 阻止事件冒泡
	            });
	        }
	    });
    	//高级查询-组织结构控件点击事件
		$("#organization").address({
		    filter:{
		    	 "addressSetting": {
			        "range": "department",//all:左侧全部显示(部门，角色，团队)；department:仅显示部门； role:仅显示角色；team:仅显示团队
			        "delimiter": ",",
			        "choiceType": "single",//single:单选; multiple:多选
			        "leafType": "user"//叶子节点类型,user:用户; dept:部门
		    	},
			    "sourceField": "USERID,USERNAME",
			    "targetField": "organizationId,organization"//回填字段 targetField应与sourceField个数相匹配
		    },//过滤规则定义，具体定义见下方参数说明
		    valueType:0,//0:aliasname; 1:uid; 2:username
		    inDialog:false//是否在dialog内部
		});
        $("#awsui-address-organization").css("width","164px");
        // 高级查询 --确定按钮点击事件
		$("#searchOk").click(function() {
			 $("#select_user").val("");
			Equipment.advancedSelect();
			$('#advancedselectDiv').hide();
		});
		//高级查询-重置按钮点击事件
		$("#searchReset").click(function() {
			$("#select_devicemodel").val("");
			$("#organization").val("").trigger("change");
			$("#organizationId").val("");
			$("#select_devicetype").val("-1");
			$("#select_devicetype").customSelect("-1");
			$("#select_ostype").val('-1');
			$("#select_ostype").customSelect('-1');
			$("#select_devicestatus").val('-1');
			$("#select_devicestatus").customSelect('-1');
			$("#awsui-address-organization").find()
			//重置权限组
			policycombobox = $("#policycombobox").combobox(optionsAC);
			$("#policycombobox").remove();
			if($("#policycombobox_Tip").length>0){
				$("#policycombobox_Tip").remove();
				var combobox = $('<input type="text" id="policycombobox" class="awsui-combobox" style="width:171px;height: 25px;">');
				$("#policy").append(combobox);
				policycombobox = $("#policycombobox").combobox(optionsAC);
				$("#policycombobox_Tip").css("width","171px");
			}
		});
		//检查离职人员设备按钮点击事件
		$("#isCLosedUserDevice").click(function() {
			var state = $(this).attr("state");
			if(state==0){
				$(this).attr("state","1");
				$(this).text("显示全部设备");
				Equipment.closedUserDeviceSelect(equipmentpagenow);
			}else{
				$(this).attr("state","0");
				$(this).text("检查离职人员设备");
				$("#searchReset").trigger('click');
				Equipment.loadAdvanceSearchPage_(0,"",-1,-1,"",-1,0,"","",0,equipmentpagesize);//加载全部数据
			}
		});
	},
	//显示设备详细信息 appId实际为deviceId, 参数命名不当
    showDetail : function(appId,appName,isAnimate,appStore,isShowDetail,mesCount,tabId) {
        $('#mainDiv').hide();
        $('#equip_detailDiv').show();
        $("#searchText2").val("");
        if(isAnimate){
        	$($('#equip_detailDiv')[0]).effect('slide', {}, 500);
			$($('#mainDiv')[0]).hide();
			$("#_awsui_combobox_display_value_searchText2").val("");
        }
        $("#tit").text(appName);
        $("#appId").val(appId);
        // 默认加载概览tab
        if(tabId){
			$("#"+tabId).trigger('click',[appId]);      	
        }else{
        	$('li[toolbarId=toolbar-basicinfo]').trigger('click',[appId]);
        }
        $('#equip_detailDiv').css("zIndex",9998);
        setTimeout(function(){
        	$("#searchText_menu").css("display","none");
        },10);
    },
    //返回显示设备列表/tz不为空时返回警告列表
    showList : function() {
        $('#equip_detailDiv').hide();
        $('#mainDiv').show();
        $($('#mainDiv')[0]).effect('slide', {}, 500);
      //  $("#select_user").val("");
//        Equipment.loadAdvanceSearchPage_(0,"",-1,-1,"",-1,"",1,equipmentpagesize);//加载全部数据
        if($("#tz").val()!=""&&$("#tz").val()!="/"){
	    	var json=$("#tz").val();
	    	json=awsui.decode(json);
	    	var appId=json.appId;
	    	var type=json.name;
	    	var appName=unescape(json.appName);
	    	if(type=="index"){
    			var obj=$(parent.$("div[tit='obj_fead799c3a08838560a233464bfd0482'] .content-left-item-children div").get(2));
				parent.content.redirect(obj.attr("tit"),obj.attr("ptit"),obj);
	    	}
	    }
    },	
    //详细信息页面搜索设备
	serarchInstalledApp:function(mykey){
		var key=jQuery("#searchText").val();
		if(mykey){
			key=mykey;
		}
		jQuery("#tableDiv table tr").each(function(i){
			var tr=jQuery(this);
			var appName=jQuery(this).children(".list.name").text();
			appName=appName.toLocaleLowerCase();
			key=key.toLocaleLowerCase();
			if(appName.indexOf(key)>-1){
				tr.show();
			}else{
				tr.hide();
			}
		});
	},
	//设备列表操作方法
	appOperate:function(UID,select_devicetype,select_ostype,warningId,select_devicestatus,organizationId,deviceId,opeType,start,equipmentpagenow){
		var mes="";
		if(opeType==0){
			mes="禁用";
		}else if(opeType==1){
			mes="启用";
		}else if(opeType==2){
			mes="锁屏";
		}else if(opeType==3){
			mes="数据擦除";
		}else if(opeType==4){
			mes="注销";
		}
		var params={};
		params.sid=sid;
		params.cmd="CONSOLE_BYOD_MDM_EQUIPMENT_OPERATE";
		params.deviceId=deviceId;
		params.opeType=opeType;
		params.warningId=warningId;
		BYODUtil.doAjax(params,function(r){
			var data=r.data;
			var result=r.result;
			var status=data.status;
			if(status=="ok"){
				$.simpleAlert(mes+"成功",result,time);
				if(opeType!=4){
					$("#toolbarOverview").click();
					if(opeType==2){
						$.simpleAlert("锁屏命令已加入到发送队列中","ok",1000);
					}else if(opeType==3){
						$.simpleAlert("数据擦除命令已加入到发送队列中","ok",1000);
					}
				}else{
					//操作完成之后分页显示返回列表页面
					$('#equip_detailDiv').hide();
			        $('#mainDiv').show();
			        $($('#mainDiv')[0]).effect('slide', {}, 500);
			        $("#select_user").val("");
				}
				//检查离职人员设备按钮点击事件
				var state = $("#isCLosedUserDevice").attr("state");
				if(state==0){
					Equipment.advancedSelect();
				}else{
					Equipment.closedUserDeviceSelect(equipmentpagenow);
				}
				
			}else{
				$.simpleAlert(data.error, result, time);
			}
		},"json","./jd");
	},
	//刷新grid
	refreshDetial:function(appId,isShowAlert){
		$('li[toolbarId=toolbar-overview]').trigger('click',[appId]);
		if(isShowAlert){
			$.simpleAlert("应用信息已刷新", "info", time);
		}
	},
	//数据擦除
	dataErasure:function(UID,select_devicetype,select_ostype,warningId,select_devicestatus,organizationId,deviceId,appName,start,equipmentpagenow){
		var options = {
			title : "提示",
			content:"确定数据擦除吗？",
			onConfirm:function(){
	        	Equipment.appOperate(UID,select_devicetype,select_ostype,warningId,select_devicestatus,organizationId,deviceId,3,start,equipmentpagenow);
	        }
		};
		$.confirm(options);
	},
	//锁屏
	lockScreen:function(UID,select_devicetype,select_ostype,warningId,select_devicestatus,organizationId,deviceId,start,equipmentpagenow){
		var options = {
			title : "提示",
			content:"确定锁屏吗？",
			onConfirm:function(){
	        	Equipment.appOperate(UID,select_devicetype,select_ostype,warningId,select_devicestatus,organizationId,deviceId,2,start,equipmentpagenow);
	        }
		};
		$.confirm(options);
	},
	//禁用
	forbidden:function(UID,select_devicetype,select_ostype,warningId,select_devicestatus,organizationId,deviceId,start,equipmentpagenow){
		var options = {
			title : "提示",
			content:"确定禁用吗？",
			onConfirm:function(){
	        	Equipment.appOperate(UID,select_devicetype,select_ostype,warningId,select_devicestatus,organizationId,deviceId,0,start,equipmentpagenow);
	        }
		};
		$.confirm(options);
	},
	//启用
	start:function(UID,select_devicetype,select_ostype,warningId,select_devicestatus,organizationId,deviceId,start,equipmentpagenow){
		var options = {
			title : "提示",
			content:"确定启用吗？",
			onConfirm:function(){
	        	Equipment.appOperate(UID,select_devicetype,select_ostype,warningId,select_devicestatus,organizationId,deviceId,1,start,equipmentpagenow);
	        }
		};
		$.confirm(options);
	},
	//高级搜索加载列表首页
	advancedSelect:function(){
		var UID = encodeURIComponent($("#select_user").val());
		var select_devicetype= $("#select_devicetype").val();
		var select_ostype=$("#select_ostype").val();
		var select_devicemodel = encodeURIComponent($("#select_devicemodel").val());
		var select_devicestatus=$("#select_devicestatus").val();
		var select_unregstatus=$("#select_unregstatus").val();
		var organizationId=$("#organizationId").val();
		var policypermissionid = "";
		if(typeof(policycombobox)!="undefined"){
			policypermissionid = policycombobox.getValue();
		}
		var params={};
		params.sid=sid;
		params.cmd="CONSOLE_BYOD_MDM_EQUIPMENT_LIST_ADVANCEDSEARCH";
		params.unregistered=select_unregstatus;
		params.equipmentpagenow=0;
		params.uid=UID;
		params.select_devicetype=select_devicetype;
		params.select_ostype=select_ostype;
		params.select_devicemodel=select_devicemodel;
		params.select_devicestatus=select_devicestatus;
		params.organizationId=organizationId;
		params.policypermissionid=policypermissionid;
		params.startNum=0;
		params.pageSize=equipmentpagesize;
		BYODUtil.doAjax(params,function(data){
			var data = eval("("+data+")");
			equipmentcount = data.data.equipmentcount;
			$("#innerTable").html(data.data.htmlstr);
            if($("#innerTable").find("tr").length>0) {
                $("#innerTable").height(0);
            }else{
                $("#innerTable").css("height","100%");
                $(".awsui-message-page").height(300);
            }
			PageUtil.loadAdvanceSearchPage(equipmentpagenow,UID,select_devicetype,select_ostype,select_devicemodel,select_devicestatus,select_unregstatus,organizationId,policypermissionid,equipmentpagesize);
		});
	},
	//检查离职人员设备首页
	closedUserDeviceSelect:function(equipmentpagenow){
		var params={};
		params.sid=sid;
		params.uid="";
		params.select_devicetype=-1;
		params.select_ostype=-1;
		params.select_devicestatus=-1;
		params.organizationId="";
		params.isclose = 1;
		params.startNum=0;
		params.equipmentpagenow=equipmentpagenow;
		params.pageSize=equipmentpagesize;
		params.cmd="CONSOLE_BYOD_MDM_EQUIPMENT_LIST_CLOSEDUSERDEVICESEARCH";
		BYODUtil.doAjax(params,function(data){
			var data = eval( "(" +data+")");
			equipmentcount = data.data.equipmentcount;
			$("#innerTable").html(data.data.htmlstr);
            if($("#innerTable").find("tr").length>0) {
                $("#innerTable").height(0);
            }else{
                $("#innerTable").css("height","100%");
                $(".awsui-message-page").height(300);
            }
			PageUtil.loadCloseUserPage(equipmentpagenow,1);//离职状态为1
		});
	},
	/*-------------分页相关----------------*/
	//查询离职人员设备-分页
	loadCloseUserPage_:function(isclose,start,equipmentpagenow,equipmentpagesize){
		var params={};
		params.sid=sid;
		params.uid="";
		params.select_devicetype=-1;
		params.select_ostype=-1;
		params.select_devicestatus=-1;
		params.organizationId="";
		params.isclose=1;
		params.startNum=start;
		params.equipmentpagenow=equipmentpagenow;
		params.pageSize=equipmentpagesize;
		params.cmd="CONSOLE_BYOD_MDM_EQUIPMENT_LIST_CLOSEDUSERDEVICESEARCH";
		BYODUtil.doAjax(params,function(r){
			$("#equipmentpagenow").attr("value",equipmentpagenow);
			equipmentpagenow = $("#equipmentpagenow").val();
			var data=r.data;
			$("#innerTable").html(data.htmlstr);
            if($("#innerTable").find("tr").length>0) {
                $("#innerTable").height(0);
            }else{
                $("#innerTable").css("height","100%");
                $(".awsui-message-page").height(300);
            }
			BYODUtil.changeTableColor("innerTable");
			$("#tableDiv").css("height",$("#listDiv").height()-60);
			PageUtil.loadCloseUserPage(equipmentpagenow);
		},"json","./jd");
	},
	//高级查询-分页
	loadAdvanceSearchPage_:function(equipmentpagenow,UID,select_devicetype,select_ostype,select_devicemodel,select_devicestatus,unregistered,organizationId,policypermissionid,start,equipmentpagesize){
		var params={};
		params.sid=sid;
		params.equipmentpagenow=equipmentpagenow;
		params.uid=UID;
		params.select_devicetype=select_devicetype;
		params.select_ostype=select_ostype;
		params.select_devicemodel=select_devicemodel;
		params.select_devicestatus=select_devicestatus;
		params.organizationId=organizationId;
		params.policypermissionid=policypermissionid;
		params.startNum=start;
		params.unregistered=unregistered;
		params.pageSize=equipmentpagesize;
		params.cmd="CONSOLE_BYOD_MDM_EQUIPMENT_LIST_ADVANCEDSEARCH";
		BYODUtil.doAjax(params,function(r){
			$("#equipmentpagenow").attr("value",equipmentpagenow);
			equipmentpagenow = $("#equipmentpagenow").val();
			var data=r.data;
			equipmentcount = data.equipmentcount;
			$("#innerTable").html(data.htmlstr);
            if($("#innerTable").find("tr").length>0) {
                $("#innerTable").height(0);
            }else{
                $("#innerTable").css("height","100%");
                $(".awsui-message-page").height(300);
            }
			BYODUtil.changeTableColor("innerTable");
			$(window).resize(function() {
			         $('#tableDiv').width($(window).width()-32).height($(window).height()-157);
			 });
			$(window).trigger('resize');
			PageUtil.loadAdvanceSearchPage(equipmentpagenow,UID,select_devicetype,select_ostype,select_devicemodel,select_devicestatus,unregistered,organizationId,policypermissionid,equipmentpagesize);
		},"json","./jd");
	},
	//注销设备
	deleteDevice:function(UID,select_devicetype,select_ostype,select_devicemodel,select_devicestatus,organizationId,deviceId,start,equipmentpagenow){
		var options = {
			title : "提示",
			content:"注销前请确保设备上的数据已被擦除，否则存在信息泄露风险，您确定注销吗？",
			onConfirm:function(){
	        	Equipment.appOperate(UID,select_devicetype,select_ostype,select_devicemodel,select_devicestatus,organizationId,deviceId,4,start,equipmentpagenow);
	        }
		};
		$.confirm(options);
	},
	//删除设备列表中的应用弹出框
	deleteApp:function(deviceId,osType){
		var selectedItems = [];
			$('.app-selected').each(function(){
				if($(this).prop('checked')){
					  selectedItems.push($(this).parent().parent().attr('rowid'));
				}
			});
			if(selectedItems.toString()==""){
				$.simpleAlert( "请选择应用","info",2000);
				return false;
			}
			var options = {
			title : "提示",
			content:"确定删除吗？",
			onConfirm:function(){
	        	Equipment.deleteAppfromDevicelist(deviceId,selectedItems.toString(),osType);
	        }
		};
		$.confirm(options);
	},
	//删除设备列表中的应用方法
	deleteAppfromDevicelist:function(deviceId,selectedItems,osType){
		var url = './jd?sid=' + sid + '&cmd=CONSOLE_BYOD_MDM_EQUIPMENTLIST_DELETE_APPFROMDEVICELIST&t='+Math.random();
		awsui.ajax.post(url, {deviceId:deviceId,selectedItems:selectedItems,osType:osType}, function(responseObject) {
			if(responseObject['result'] == 'ok'){
				$('li[toolbarId=toolbar-applist]').trigger('click',[deviceId]);
			   $.simpleAlert( responseObject['msg'],"ok",2000);
			}else{
				$.simpleAlert( responseObject['msg'],responseObject['result'],2000);
			}
		}, 'json');
	},
	
	checkMask:function(){
		if($("#window-mask").length<=0){
		    // 隐藏搜索框
			$(document).unbind("click").bind("click",function(event) {
				if (event.target.className.indexOf("button blue") > -1||event.target.className.indexOf("button  last") > -1||event.target.className.indexOf("dlg-close") > -1||event.target.className.indexOf("window-mask")> -1)
					return;
				$("#advancedselectDiv").hide();
			});
		}
	},
	checkThisRow:function(obj){
		var rowid=$(obj).attr("rowid");
		var val = $(obj).find('.app-selected').prop('checked');
	    $(obj).find('.app-selected').prop('checked',!val);
	},
	checkThisApp:function(id){
		var val = $("#"+id).prop('checked');
		$("#"+id).prop('checked',!val);
	},
	installpolicy:function(policyId,deviceId,deviceType,flag){
		var url = './jd?sid=' + sid + '&cmd=CONSOLE_BYOD_MDM_EQUIPMENTLIST_POLICY_INSTALL&t='+Math.random();
		awsui.ajax.post(url, {policyId:policyId,deviceId:deviceId,deviceType:deviceType,flag:flag}, function(responseObject) {
			if(responseObject['result'] == 'ok'){
			   $.simpleAlert( responseObject['msg'],"ok",2000);
			}else{
				$.simpleAlert( responseObject['msg'],responseObject['result'],2000);
			}
		}, 'json');
	}
};
String.prototype.replaceAll = function(reallyDo, replaceWith, ignoreCase) {
    if (!RegExp.prototype.isPrototypeOf(reallyDo)) {
        return this.replace(new RegExp(reallyDo, (ignoreCase ? "gi": "g")), replaceWith);
    } else {
        return this.replace(reallyDo, replaceWith);
    }
};
