$(document).ready(function() {
		    var appofdevicepagenow = 1;
		    var appofdevicepagesize=10;//每页显示的条数
		    $("#Pagination").pagination(appofdevicecount, {
			    pageLimit:10,
			    showItem:5,
			    ellipseCount:0,
			    linkTo:"javascript:void(0);",
			    callback:function(pageNum, start, dom){
			        appofdevicepagenow=pageNum+1;
				  	AppOfDevice.loadDataAll(start,appofdevicepagesize);//加载全部数据
			    }
			});
		});
		var appofdevicecount;
		var AppOfDevice = {
			loadDataAll:function (start,appofdevicepagesize){
				var params={};
				params.sid=sid;
				params.appId=appId;
				params.start=start;
				params.appofdevicepagesize=appofdevicepagesize;
				params.cmd="CONSOLE_BYOD_MAM_APPOFDEVICE_LIST_GRIDEDATA_PAGE";
				BYODUtil.doAjax(params,function(r){
						var data=r.data;
						$("table[name='appofdevice']").children().remove();
						$("table[name='appofdevice']").html(data.html);
						BYODUtil.changeTableColor("innerTable");
						$("#tableDiv").css("height",$("#listDiv").height()-60);
				},"json","./jd");
			}
		};
