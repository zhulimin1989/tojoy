var num = 0;
var initFun = function(data){
	//是否为客户，商机，联系人
	var formDefId = $("#formDefId").val();
	if((formDefId=="663adcc0-0428-415c-88b3-37e8056cd091" )||( formDefId=="b5d21cb4-1667-4733-b066-7471c3c776f5" ) ||(  formDefId=="e8a3a058-ff52-49c7-92fa-56b6ffd3a0ca")||formDefId!="004a8eb8-b98e-497e-a442-0dc0d08d4cab" ||( formDefId=="7d10b92a-27b3-48b6-b986-ade17eaba7ae")||( formDefId=="686394a3-98be-482d-8281-80826bd60676" )||( formDefId=="c2842036-143e-407a-86de-bb374696d8d0" )&& (formDefId!="26a6115c-3145-4247-b1b3-266377c47398" && formDefId!="5147c2b7-e79e-405a-8d0b-80947abcec48" && formDefId!="8306c1a6-1fdd-423d-9d48-098245343a57" )){
		$("#creatStreamPlan").hide();
	}
	var isMobile = $("#isMobile").val()=="true"
	if(isMobile){
        openStream(true,$("#streamContent_input"),$("#content_input").parent());  //不开启自定义
    }
	var isCreate = $("#isCreate").val();//表单是否已保存
	var streamReadonly = $("#streamReadonly").val();//组件是否允许编辑
	var networkIsActive = $("#networkIsActive").val();
	if($("#processInstIsEnd").val()=="true"){
		$("#stream_input").hide();
	}
	if ($("#isMobile").val()=="true") {
		//var secretkey = baseContent.secretkey;
		//alert(secretkey);
		mui.init();
		//mui.plusReady(function(){临时处理
			//var self = plus.webview.currentWebview();
		    var boId = $("#boId").val();//self.boId;
		    var cno = "";//self.cno;
		    if(boId){
		    	$("#boId").val(boId);
		    }

		    //初始化参数
			streamParam = window.streamParam = {};
			streamParam['dynamic'] = {start: 0, limit: 10, curCounts: 0, pageCount: 0};
			streamParam['networkIsActive'] = networkIsActive;
		    if(!networkIsActive || isCreate=="true"){
		    	if(isMobile){
					$("#stream,.network-dynamic-panel").hide();
					$("#stream_input").hide();
					$("#content").parent().hide();
					return ;
				}else{

					$(".network-publish-popbox,.network-dynamic-panel").hide();
					return ;
				}
		    }
			if($("#processInstIsEnd").val()!="true"){
				$("#aws-form-container").after("<br/><br/>");
			}
			baseContent = data.baseContent;
			baseContent.boId = $("#boId").val();//表单BO
			baseContent.boItemId = $("#streamBoItemId").val();//组件ID
			streamParam['configContent'] = data.baseContent;//配置信息
			srcObjectStreamContent = data.srcObjectContent;//关联对象信息
		    srcObjectStreamContent = srcObjectStreamContent==undefined||srcObjectStreamContent==""?"":awsui.encode(srcObjectStreamContent);//关联对象信息
			var isActiveStream = baseContent.isActiveStream;//组件状态
			sourceId = baseContent.sourceId;//对象编号
			if(cno!="")
			sourceId = cno;
			sourceId = sourceId==undefined||sourceId==""?$("#boId").val():sourceId;
			$(".network-publish-popbox,.network-dynamic-panel").fadeIn();
			if(!isActiveStream  || sourceId=="" || isCreate=="true"){
				if(isMobile){

					$("#stream,.network-dynamic-panel").hide();
					$("#content").parent().hide();
					return ;
				}else{
					$(".network-publish-popbox,.network-dynamic-panel").hide();
					$("#stream_input").hide();
					return ;
				}

			}else if(streamReadonly=="true"){
		    	$(".network-publish-popbox").hide();//隐藏发布组件
				$("#stream_input").hide();
		    }

			streamParam['sourceId'] = sourceId;
			var channelTypeData = baseContent.channelType;//频道类型
			var channelType = channelTypeData == "" || channelTypeData == undefined || channelTypeData == null ? "电话 拜访 记录" : channelTypeData;
			var _select = $("#dynamicStreamTeam");
			_select.empty();
			if (channelType) {
				var channelTypeList = channelType.split(" ");
				var len = channelTypeList.length;
				if (len > 0) {
					for (var i = 0; i < len; i++) {
						var type = channelTypeList[i];
						var _option = $('<option value="' + type + '">' + type + '</option>');
						_option.appendTo(_select);
					}
				}
			}
			var defaultTipTitle = baseContent.defaultTipTitle==undefined||baseContent.defaultTipTitle==""?"跟大家说点什么":baseContent.defaultTipTitle;//默认提示语
			//$("#streamContent").attr("title",defaultTipTitle).attr("placeholder",defaultTipTitle);
			$("#streamContent").attr("placeholder",defaultTipTitle);
//			$("#streamContent").attr("placeholder","添加销售记录，共享文件");
			if ($("#isMobile").val()=="false") {
				$('#streamContent').atSomeone({ sid: $("#sid").val() });
			}
			var streamTags = window.streamTags = $("#networkStreamTags").superInput({maxLength: 5});
		    if(networkIsActive){
		    	initDynamicMsg(sourceId);//初始化信息流信息
		    }
		    //图片预览  注册插件

				/*$ ("a[rel=fancyboxgroup]").fancybox({
				'transitionIn' : 'none',
				'transitionOut' : 'none',
				'titlePosition' : 'over',
				'showNavArrows' : 'true',
				'titleFormat' : function(title, currentArray, currentIndex, currentOpts) {
					return '<span id="fancybox-title-over">Image ' + (currentIndex + 1) + ' / ' + currentArray.length + (title.length ? ' &nbsp; ' + title : '') + '</span>';
				}


			});*/
		    // 动态--链接
		    $('.network-publish-icon.link').unbind('click').click(function(e) {
		        var attachementPanel = $('.network-stream-link');
		        if (attachementPanel.css('display') == 'none') {
		            attachementPanel.show();
		            $(this).addClass('checked');
		        } else {
		            attachementPanel.hide();
		            $(this).removeClass('checked');
		        }
		    });
		    // 动态--标签
		    $('.network-publish-icon.tags').unbind('click').click(function(e) {
		        var attachementPanel = $('.network-stream-tags');
		        if (attachementPanel.css('display') == 'none') {
		            attachementPanel.show();
		            $(this).addClass('checked');
		        } else {
		            attachementPanel.hide();
		            $(this).removeClass('checked');
		        }
		    });
		    if(networkIsActive == true || networkIsActive == "true") {
		    	 // 提醒人
		    	if ($("#isMobile").val()=="false") {
			    $("#notifier").userinput({
			        superbox: $("#notifierDiv"),
			        target: $("#notifierDiv"),
			        initData: '',
			        listHeight: 120,
			        multiple: true,
			        add: function(label, value) {
			        	$(".awsui-supertext-items ").parent().css("margin-left","30px");
			        	$('#notifier').val('');
			        },
			        del: function(label, value) {
			        	$(".awsui-supertext-items ").parent().css("margin-left","30px");
			        	$('#notifier').val('');
			        },
			        source: "./w?sid="+$("#sid").val()+"&cmd=com.actionsoft.apps.network_load_userlist"
			    });
		    	}
			    $(".awsui-supertext-items ").parent().css("margin-left","30px");
		    	bindLocation();//定位
		    }
			//});
	}else{

		 //初始化参数
		streamParam = window.streamParam = {};
		streamParam['dynamic'] = {start: 0, limit: 10, curCounts: 0, pageCount: 0};

		streamParam['networkIsActive'] = networkIsActive;
	    if(!networkIsActive || isCreate=="true"){
	    	$(".network-publish-popbox,.network-dynamic-panel").hide();
	    	return ;
	    }
		baseContent = data.baseContent;
		baseContent.boId = $("#boId").val();//表单BO
		baseContent.boItemId = $("#streamBoItemId").val();//组件ID
		streamParam['configContent'] = data.baseContent;//配置信息
		srcObjectStreamContent = data.srcObjectContent;//关联对象信息
	    srcObjectStreamContent = srcObjectStreamContent==undefined||srcObjectStreamContent==""?"":awsui.encode(srcObjectStreamContent);//关联对象信息
		var isActiveStream = baseContent.isActiveStream;//组件状态
		sourceId = baseContent.sourceId;//对象编号
		sourceId = sourceId==undefined||sourceId==""?$("#boId").val():sourceId;
		$(".network-publish-popbox,.network-dynamic-panel").fadeIn();
		if(!isActiveStream  || sourceId=="" || isCreate=="true"){
	    	$(".network-publish-popbox,.network-dynamic-panel").hide();
	    	return ;
		}else if(streamReadonly=="true"){
	    	$(".network-publish-popbox").hide();//隐藏发布组件
	    }
		streamParam['sourceId'] = sourceId;
		var channelTypeData = baseContent.channelType;//频道类型
		var channelType = channelTypeData == "" || channelTypeData == undefined || channelTypeData == null ? "电话 拜访 记录" : channelTypeData;
		var _select = $("#dynamicStreamTeam");
		_select.empty();
		if (channelType) {
			var channelTypeList = channelType.split(" ");
			var len = channelTypeList.length;
			if (len > 0) {
				for (var i = 0; i < len; i++) {
					var type = channelTypeList[i];
					var _option = $('<option value="' + type + '">' + type + '</option>');
					_option.appendTo(_select);
				}
			}
		}
		var defaultTipTitle = baseContent.defaultTipTitle==undefined||baseContent.defaultTipTitle==""?"跟大家说点什么":baseContent.defaultTipTitle;//默认提示语
		$("#streamContent").attr("title",defaultTipTitle).attr("placeholder",defaultTipTitle);
		if ($("#isMobile").val()=="false") {
			$('#streamContent').atSomeone({ sid: $("#sid").val() });
		}
		var streamTags = window.streamTags = $("#networkStreamTags").superInput({maxLength: 5});
	    if(networkIsActive){
	    	initDynamicMsg(sourceId);//初始化信息流信息
	    }
	    //图片预览  注册插件
		/*$("a[rel=fancyboxgroup]").fancybox({
			'transitionIn' : 'none',
			'transitionOut' : 'none',
			'titlePosition' : 'over',
			'showNavArrows' : 'true',
			'titleFormat' : function(title, currentArray, currentIndex, currentOpts) {
				return '<span id="fancybox-title-over">Image ' + (currentIndex + 1) + ' / ' + currentArray.length + (title.length ? ' &nbsp; ' + title : '') + '</span>';
			}
		}); */
	    // 动态--链接
	    $('.network-publish-icon.link').unbind('click').click(function(e) {
	        var attachementPanel = $('.network-stream-link');
	        if (attachementPanel.css('display') == 'none') {
	            attachementPanel.show();
	            $(this).addClass('checked');
	        } else {
	            attachementPanel.hide();
	            $(this).removeClass('checked');
	        }
	    });
	    // 动态--标签
	    $('.network-publish-icon.tags').unbind('click').click(function(e) {
	        var attachementPanel = $('.network-stream-tags');
	        if (attachementPanel.css('display') == 'none') {
	            attachementPanel.show();
	            $(this).addClass('checked');
	        } else {
	            attachementPanel.hide();
	            $(this).removeClass('checked');
	        }
	    });
	    if(networkIsActive == true || networkIsActive == "true") {
	    	 // 提醒人
	    	if ($("#isMobile").val()=="false") {
		    $("#notifier").userinput({
		        superbox: $("#notifierDiv"),
		        target: $("#notifierDiv"),
		        initData: '',
		        listHeight: 120,
		        multiple: true,
		        add: function(label, value) {
		        	$(".awsui-supertext-items ").parent().css("margin-left","30px");
		        	$('#notifier').val('');
		        },
		        del: function(label, value) {
		        	$(".awsui-supertext-items ").parent().css("margin-left","30px");
		        	$('#notifier').val('');
		        },
		        source: "./w?sid="+$("#sid").val()+"&cmd=com.actionsoft.apps.network_load_userlist"
		    });
	    	}
		    $(".awsui-supertext-items ").parent().css("margin-left","30px");

	    }
	}
	 if(networkIsActive == true || networkIsActive == "true") {
		 bindAttentionUpload();//上传图片
    	 publicNetworkStream();	// 发布信息流
	 }
};



var publicNetworkStream = function() {
	// 发布动态
    $('#dynamicStreamPubBtn').unbind('click').click(function(e) {
    	var address ="";
    	var params = $('#dynamicStreamForm').serialize();
    	var streamType = $('#streamType').val();
    	 // 链接
        var link = $('#dynamicStreamLink').val();
        var content = $('#streamContent').val();
        var streamType = $('#streamType').val();
        params += 'link=' + link + '&content=' + encodeURIComponent(content) + '&streamType=' + streamType;
    	// 通知人
        if ($("#isMobile").val()=="false") {
    	var notifier = $("#notifier").userinput('value');
    	params += '&notifier=' + notifier;
        }
        var tipInfo = '动态内容';
        if ($.trim(link) == '' && $.trim(content) == '') {
            $.simpleAlert('[' + tipInfo + ']不允许为空', 'info');
            return false;
        }
        if (content.length>500) {
            $.simpleAlert('['+tipInfo+']不允许超过500个字符');
            return false;
        }
        var fileArrays = new Array();
        // 附件
        $('.network-stream-attachment').find('.network-pic-item,.network-file-item').each(function(i) {
            var _attachement = {};//　附件对象
            _attachement['fileName'] = $(this).attr('fileName');        //　附件DC名称
            _attachement['fileType'] = $(this).attr('fileType');        //　附件类型
            _attachement['fileUUID'] = $(this).attr('fileUUID');        //　附件UUID
            _attachement['fileSize'] = $(this).attr('fileSize');        // 附件大小
            _attachement['fileActName'] = $(this).attr('fileActName');  // 附件原始名称
            _attachement['createUser'] = $("#uid").val();                           // 创建人
            fileArrays.push(_attachement);
        });
        $.simpleAlert("发布中...", "loading", 30000, {model: true});
    	//$("#dynamicStreamPubBtn").text("发布中...");
        var tags = ""; // 标签
        if(typeof(window.streamTags)!="undefined"){
        	tags = window.streamTags.getData();
        }
        var channelType = $("#dynamicStreamTeam").val();//频道类型
        if ($("#isMobile").val()=="true") {
        	address =$(".network-stream-location-text").html();
        	/*if(channelType=="拜访"){
        	}*/
        }
        var configContent = streamParam['configContent'];//配置信息
        configContent = configContent==undefined||configContent==""?"":awsui.encode(configContent);//配置信息
        var sourceAppId = $("#appId").val();//应用ID
        var attachement = fileArrays.length == 0 ? "" : awsui.encode(fileArrays);//附件
        params += '&tags=' + tags + '&attachement=' + attachement + '&voteContext=""&channelType=' + channelType+ '&address=' + address + '&sourceId=' + sourceId + '&configContent=' + configContent+'&sourceAppId=' + sourceAppId +'&srcObjectContent=' + encodeURIComponent(srcObjectStreamContent);
        var url = './jd?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.network_save_stream';
        $('#dynamicStreamPubBtn').unbind('click');		// 禁用发布按钮
        awsui.ajax.request({
            url : url,
            method : "POST",
            dataType : "json",
            data : params,
            ok : function(responseObject) {
            	// 启用发布按钮
    			publicNetworkStream();	// 发布信息流
    			$("#dynamicStreamPubBtn").text("提交");
    			$.simpleAlert('close');
                if (responseObject['result'] == 'ok') {
                    var dynamicPanel = $('.network-dynamic-panel');
                    dynamicPanel.find('.apps-no-record').remove();
                    streamParam['streamId'] = responseObject['data']['stream']['id'];
                    streamParam['commentType'] = "3";
                    //renderDynamicMsg(dynamicPanel,responseObject['data']['stream'], false, true);
                    dynamicPanel.prepend('<hr style="border: 0; border-bottom: 1px solid #DDDDDD; ">');
                    // 重新定义分页加载参数
                    streamParam['dynamic']['curCounts'] ++;
                    streamParam['dynamic']['start'] ++;
                    streamParam['dynamic']['pageCount'] ++;
                    clearForm(streamType);	// 清除表单数据
                    $("#notifierDiv").find('.close').click();//清空通知人
                    $("#networkStreamTags").find('.close').click();//清空标签信息
                    if(isMobile){
						location = location;
					}else{
						initDynamicMsg(sourceId);//初始化信息流信息
					}
                } else {
                	awsui.MessageBox.alert("提示", responseObject['msg']);
                }
            },
            err:function(responseObject){
            	awsui.MessageBox.alert("提示", responseObject['msg']);
            }
        });
    });

	$('#creatStreamPlan').on("tap",function(e){
		var cno = $("#CNO").val();
		var cname = $("#CNAME").val();
		var text = $("#streamContent").val();
		var type = $("#dynamicStreamTeam").val();
		var url = './jd?sid=' + $("#sid").val() + '&cmd=com.crmpaas.apps.sales_creatStreamPlan';
		awsui.ajax.request({
            url : url,
            method : "POST",
            dataType : "json",
            data : {
				cno:cno,
				cname:cname,
				text:text,
				type:type
			},
            success: function (responseObject) {
				var url = responseObject.url;
				$.openSidebar({
					url : url,
					title : "",
					closeText : "返回",
					width : "80%",
					isMode : false,
					duration : "slow",
					color:"#fff",
					closeCss: {
						width: "25px",
						height: "23px",
						top: "12px",
						left: "10px",
						opacity: 0.8,
					},
					iframeId : "iframeId_viewOppProjectProcess",
					onClose : function(){
						location = location;
					}
				});
				$("#iframeId_viewOppProjectProcess").prepend("<style>::-webkit-scrollbar {width: 0px;}</style>");
				$("#aws-sidebar-zone- .awsui-sidebar-operate").html("&#xe6fa;");
			},err:function(responseObject){
				awsui.MessageBox.alert("提示", responseObject['msg']);
			}
		});
	});

	$('#creatStreamPlan').unbind('click').click(function(e) {
		var cno = $("#CNO").val();
		var cname = $("#CNAME").val();
		var text = $("#streamContent").val();
		var type = $("#dynamicStreamTeam").val();
		var url = './jd?sid=' + $("#sid").val() + '&cmd=com.crmpaas.apps.sales_creatStreamPlan';
		awsui.ajax.request({
            url : url,
            method : "POST",
            dataType : "json",
            data : {
				cno:cno,
				cname:cname,
				text:text,
				type:type
			},
            success: function (responseObject) {
				var url = responseObject.url;
				$.openSidebar({
					url : url,
					title : "",
					closeText : "返回",
					width : "80%",
					isMode : false,
					duration : "slow",
					color:"#fff",
					closeCss: {
						width: "25px",
						height: "23px",
						top: "12px",
						left: "10px",
						opacity: 0.8,
					},
					iframeId : "iframeId_viewOppProjectProcess",
					onClose : function(){
						location = location;
					}

				});
				$("#iframeId_viewOppProjectProcess").prepend("<style>::-webkit-scrollbar {width: 0px;}</style>");
				$("#aws-sidebar-zone- .awsui-sidebar-operate").html("&#xe6fa;");
			},err:function(responseObject){
				awsui.MessageBox.alert("提示", responseObject['msg']);
			}
		});
	});

};
//绑定附件上传组件
function bindAttentionUpload () {
    $("#networkStreamAttachmentAdd").upfile({
        sid :  $("#sid").val(),
        appId : $("#networkAppId").val(),
        groupValue : $("#yearMonth").val(),
        fileValue : $("#uid").val(),
        repositoryName : "!stream-file-",
        numLimit:1,
        sizeLimit: 50 * 1024 * 1024,
        complete : function(e, data) {
            //事件回调函数
        },
        done : function(e, data) {
            $("#messageDialog").dialog("close"); // 关闭消息提示框
            $('.network-stream-attachment').show();
            var url = data['result']['data']['data']['attrs']['url'];                   // 附件URL
            var fileName = data['result']['data']['data']['attrs']['fileName'];         // 附件DC名称
            var fileNameShow = data['result']['data']['data']['attrs']['fileNameShow']; // 附件原始名称
            var fileUUID = data['result']['data']['data']['attrs']['fileUUID'];         // 附件名（UUID）
            var fileSize = data['result']['data']['data']['attrs']['fileSize'];         // 附件大小
            fileNameShow = decodeURI(fileNameShow);     //　文件名转码
            // 文件类型
            var fileType = fileName.substring(fileName.lastIndexOf(".") + 1, fileName.length);
            var picType="bmp,jpg,jpeg,tiff,gif,pcx,tga,exif,fpx,svg,psd,cdr,pcd,dxf,ufo,eps,ai,raw,png";
            var officeFileType = "doc,docx,xls,xlsx,ppt,pptx,txt,";
            var pdfFileType = "pdf";

            var origImgFilePath;
            var thumImgFilePath;
            // 如果是图片或Office文件
            if(picType.indexOf(fileType.toLowerCase())>-1 || officeFileType.indexOf(fileType.toLowerCase() + ",") > -1 || pdfFileType == fileType.toLowerCase()) {
                var origImgFilePath = data['result']['data']['data']['attrs']['origImgFilePath']; // 首页图片
                var thumImgFilePath = data['result']['data']['data']['attrs']['thumImgFilePath']; // 首页缩略图
                if (origImgFilePath == '') origImgFilePath = "../apps/_bpm.platform/ui/adv/stream/img/otherfile.png";
            }
            if (thumImgFilePath != undefined && thumImgFilePath != '') {	// 有缩略图
			if(isMobile){

				var _network_pic_item = $('<div class="network-pic-item" style="padding-left:10px"></div>');
			}else{
				var _network_pic_item = $('<div class="network-pic-item" ></div>');

			}

             if(isMobile){
				 var _network_pic_a=$('<a title="' + fileNameShow + '" name="图片1"></a>');
				 _network_pic_a.attr('target', '_blank');
				_network_pic_a.on("tap",function(){

				window.location.href=origImgFilePath;
				}) ;
			 }else{

				 var _network_pic_a = $('<a class="network-stream-attachment-add-img fancybox" name = "' + fileName + '" title="' + fileNameShow + '" no-awsui-qtip="true" ></a>');
				_network_pic_a.attr('rel', 'gallery1');
			 }

					//var _network_pic = $('<img id = "imgs"></img>');

					var _network_pic = $('<img style="vertical-align: inherit;"></img>');

				if(!isMobile){
					_network_pic_a.attr('href', origImgFilePath);

				}

                var _network_pic_operate = $('<span class="network-attachement-delete-stream" awsui-qtip="删除"></span>');

                _network_pic.attr('src', thumImgFilePath);

                $(".network-stream-attachment-image").append(_network_pic_item);

				    _network_pic_item.append(_network_pic_a).append(_network_pic_operate);
					_network_pic_a.append(_network_pic);


                _network_pic_operate.click(function(e) {	// 删除附件
                	deleteNetworkStreamFile($(this).parent());
                });
                // 设置属性
                _network_pic_item.attr('fileName', fileName).attr('fileType', fileType).attr('fileUUID', fileUUID).attr('fileSize', fileSize).attr('fileActName', fileNameShow);
                $('.fancybox[rel="gallery1"]').fancybox({
                    'transitionIn' : 'none',
                    'transitionOut' : 'none',
                    'titlePosition' : 'over',
                    'showNavArrows' : 'true',
                    titleShow: true,
                    titlePosition: 'inside',
                    'titleFormat' : function(title, currentArray, currentIndex, currentOpts) {
                        return '<span id="fancybox-title-over">Image ' + (currentIndex + 1) + ' / ' + currentArray.length + (title.length ? ' &nbsp; ' + title : '') + '</span>';
                    }
                });
            } else {	// 无缩略图
            	var _network_file_item = $('<div class="network-file-item"></div>');
	    		var _stream_file_operate = $('<span class="network-file-item-operate"></span>');
	    		var _stream_file_icon = $('<span class="filetype ' + fileType + '"></span>');
	    		var _stream_file_delete = $('<img class="del" src="../apps/_bpm.platform/ui/adv/stream/img/delete.png" awsui-qtip="删除"/>');
	    		var _stream_file_name = $('<span class="file-name" title="' + fileNameShow + '" style="width:50%; display:block; float:left; ">' + fileNameShow + '</span>');

	    		$(".network-stream-attachment-file").append(_network_file_item);
	    		_network_file_item.append(_stream_file_icon).append(_stream_file_name).append(_stream_file_operate);
	    		_stream_file_operate.append(_stream_file_delete);

	    		_stream_file_delete.click(function(e) {	// 删除附件
                	deleteNetworkStreamFile($(this).parent().parent());
                });

	    		// 设置属性
	    		_network_file_item.attr('fileName', fileName).attr('fileType', fileType).attr('fileUUID', fileUUID).attr('fileSize', fileSize).attr('fileActName', fileNameShow);

            }
        }
    });
}
//删除附件
function deleteNetworkStreamFile(itemObj){
    var fileArrays = new Array();
    var _attachement = {};  //　附件对象
    _attachement['fileName'] = $(itemObj).attr('fileName');        //　附件DC名称
    _attachement['fileType'] = $(itemObj).attr('fileType');        //　附件类型
    _attachement['fileUUID'] = $(itemObj).attr('fileUUID');        //　附件UUID
    fileArrays.push(_attachement);
    // 移除附件
    $.post('./jd?sid='+$("#sid").val()+'&cmd=com.actionsoft.apps.network_stream_deletefile', {"attachements": awsui.encode(fileArrays)}, function(data) {
        if(data['result'] == 'ok') {
            $("#messageDialog").dialog("close"); // 关闭消息提示框
            // 去除附件名称
            $(itemObj).remove();
            // 没有附件时，隐藏附件区域
            if ($('.network-stream-attachment-image').children().length == 0 && $('.network-stream-attachment-file').children().length == 0) {
                $('.network-stream-attachment-image').parent().hide();
            }
        } else {
            $.simpleAlert(data['msg'], data['result']);
        }
    }, 'json');
}
//清除表单
function clearForm(streamType) {
    // 链接
	$("#streamContent").val('');
    $('#dynamicStreamLink').val('');
    $('.network-stream-link').hide();
    // 标签
    var tagsPanel = $('#dynamicStreamForm').children('.network-stream-tags');
    tagsPanel.hide();
    $('.network-publish-icon.tags').removeClass('checked');
    $('#networkStreamTags').children('div>span').remove();
    $('#dynamicStreamTags').val('');
	clearAttachmentFile(); // 清空附件数据（初始化，已发布后）

	// ## 设置初始状态
    // 附件
    $('.network-stream-attachment-image').empty();  // 清空附件列表
    $('.network-stream-attachment-file').empty();  // 清空附件列表
    $('.network-stream-attachment-image').parent().hide();
    $('.network-publish-icon.attachment').removeClass('checked');
    // 链接
    var attachementPanel = $('#dynamicStreamForm').children('.network-stream-link');
    attachementPanel.hide();
    $('.network-publish-icon.link').removeClass('checked');
    $('#dynamicStreamLink').val('');
}
//清空附件数据（初始化，已发布后）
function clearAttachmentFile(){
    $('.network-stream-attachment-image').empty();
    $('.network-stream-attachment-file').empty();
    $('.network-stream-attachment-image').parent().hide();
}
// 删除所有已上传未发布的附件
function deleteAllAttachmentFile(){
    var fileArrays = new Array();
    // 获取到所有已上传未发布的附件信息，以便进行批量删除操作
    $('.network-stream-attachment-image').find('.network-pic-item').each(function(i) {
        var _attachement = {};//　附件对象
        _attachement['fileName'] = $(this).attr('fileName');        //　附件DC名称
        _attachement['fileType'] = $(this).attr('fileType');        //　附件类型
        _attachement['fileUUID'] = $(this).attr('fileUUID');        //　附件UUID
        fileArrays.push(_attachement);
    });
    $('.network-stream-attachment-file').find('.network-file-item').each(function(i) {
    	var _attachement = {};//　附件对象
    	_attachement['fileName'] = $(this).attr('fileName');        //　附件DC名称
    	_attachement['fileType'] = $(this).attr('fileType');        //　附件类型
    	_attachement['fileUUID'] = $(this).attr('fileUUID');        //　附件UUID
    	fileArrays.push(_attachement);
    });
    if (fileArrays.length == 0) return;
    // 移除附件（批量移除）
    $.post('./jd?sid='+$("#sid").val()+'&cmd=com.actionsoft.apps.network_stream_deletefile', {"attachements": awsui.encode(fileArrays)}, function(data) {
        if(data['result'] == 'ok') {
            $("#messageDialog").dialog("close");//关闭消息提示框
            // 清除页面元素
            $('.network-stream-attachment-image').empty();
            $('.network-stream-attachment-file').empty();
            $('.network-stream-attachment-image').parent().hide();
        } else {
            $.simpleAlert(data['msg'], data['result']);
        }
    }, 'json');
}
//初始化动态列表
//@param type：资源编号
function initDynamicMsg (sourceId) {
	if(sourceId==undefined || sourceId=="")return;
	 streamParam['dynamic']['start'] = 0;
	 streamParam['dynamic']['curCounts'] = 0;
	 var dynamicPanel;
	 var url;
	 var params = {};
     dynamicPanel = $('.network-dynamic-panel');
     url = './jd?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.network_load_stream_by_source';
     params = {"sourceId":sourceId};
	 // 加载信息流
	 loadDynamicMsgMore(dynamicPanel, url, params, true);

	/**/

}
//加载更多动态信息流
var loadDynamicMsgMore = function(dynamicPanel, url, params, isReload) {
    if (params == undefined) params = {};
    params['start'] = streamParam['dynamic']['start'];
    params['limit'] = streamParam['dynamic']['limit'];
    $.simpleAlert("正在加载", "loading", 30000, {model: true});
    awsui.ajax.post(url, params, function(responseObject) {
        $.simpleAlert('close');
        if (isReload) {
            dynamicPanel.empty();
            //dynamicPanel.append('<hr style="border: 0; border-bottom: 1px solid #DDDDDD; "/>');
        }
        if (responseObject['result'] == 'ok') {
            netWorkDynamicList = responseObject['data']['page']['list'];
            var len = netWorkDynamicList.length;
            if(len>0){
            	dynamicPanel.show();//显示信息路面板
                for (var i = 0; i < len; i++) {
                    var netWorkDynamic = netWorkDynamicList[i];
                    streamParam['streamId'] = netWorkDynamic['id'];
                    streamParam['commentType'] = "3";
                    renderDynamicMsg(dynamicPanel, netWorkDynamic);
					if(isMobile){

						 dynamicPanel.append('<hr style="border: 0; border-bottom: 1px solid #e6e6e6;margin-top: 0; "/>');
					}else{
						 dynamicPanel.append('<hr style="border: 0; border-bottom: 1px solid #c8c7cc;margin-top: 0; "/>');
					}

                }
                streamParam['dynamic']['start'] += len;
                streamParam['dynamic']['pageCount'] = responseObject['data']['page']['pageCount'];
                streamParam['dynamic']['curCounts'] += len;
				var count=responseObject['data']['page']['pageCount'];

				$("#count").html(count);
                if (streamParam['dynamic']['curCounts'] < streamParam['dynamic']['pageCount']) {


						/*if(isMobile){

							$(document).unbind('touchmove').one('touchmove',function(){
								var xx = 0
								var top = $(".network-dynamic-item-panel").eq($('.network-dynamic-item-panel').length-1).offset().top
								var height =document.body.scrollHeight;


								if($(window).scrollTop() +$(window).height()>$("body").height()/2){
									if(xx!=1){
									loadDynamicMsgMore(dynamicPanel, url, params, false);
									xx=1
									}
								}

								});
						}else{*/
						if(isMobile){
							_more = $('<div class="awsui-btn" style="height:35px;border:0;line-height:33px;width:100%">加载更多···</div>');

						}else{
						_more = $('<div class="apps-load-more">加载更多</div>');


						}

							dynamicPanel.append(_more);
							_more.click(function(e) {
								this.remove();
							loadDynamicMsgMore(dynamicPanel, url ,params, false);
							});



                }else{
					dynamicPanel.append("<br><br><br>")

				}
            } else {
				if(isMobile){
				var emptyMsg=$("<span style='color: grey;width:  100%;display: inherit;height: 30px;text-align:  center;font-size: 19px;'>暂无跟进信息</span>");
            	dynamicPanel.append(emptyMsg);
				$("#count").html(0);
				}else{
				dynamicPanel.hide();//隐藏信息路面板
            	isOpen=false;
				}

            }
        } else {
            $.simpleAlert(responseObject['msg'], responseObject['result']);
        }
    }, 'json');
};
/**
 * 渲染动态信息
 * parentObj　父元素
 * data 信息流数据
 * isTranspond 是否转发
 * isFirst 是否前置
 */
function renderDynamicMsg(parentObj, data, isTranspond, isFirst) {

	//解决Bug #40088 ：判断流程是否结束，如果是结束流程则不显示删除按钮 2017-12-27
	var isProcessEnd = $("#processInstIsEnd").val();
    streamParam['streamId'] = data['id'];

    //loadNetworkPraiseCount();//加载动态信息
    // 动态面板
    var _panel = $('<div class="network-dynamic-item-panel" stremId="' + data['id'] + '">');
    var _userPportraitPanel = $('<div class="network-dynamic-user-portrait-panel">');
	if(isMobile){

		 var _userPportrait = $('<img class="network-dynamic-user-portrait" style="width:auto;height:46px;">');
	}else{
		var _userPportrait = $('<img class="network-dynamic-user-portrait" >');
	}

    var userPhoto = data['userPhoto']==""||data['userPhoto']==undefined?"../apps/_bpm.platform/ui/adv/stream/img/client.png":data['userPhoto'];
    _userPportrait.attr('src', userPhoto);
	if(isMobile){
		   var _contentPanel = $('<div class="network-dynamic-content-panel" style="margin:0 5px 0 55px;">');
	}else{
		   var _contentPanel = $('<div class="network-dynamic-content-panel">');
	}


    var _headPanel = $('<div class="network-dynamic-head-panel">');
    var _userNamePanel = $('<span class="network-dynamic-head-title"></span>');
	if(isMobile){
		var _userName = $('<span class="awsui-user-profile" style="font-size:15px;color:#333;font-weight: normal;"></span>');
	}else{
		var _userName = $('<span class="awsui-user-profile"></span>');
	}

    var userName = data['createUserName'];

    if(userName==undefined || userName==""){
    	_userName = $('<span >'+data['createUserId']+'</span>');
    }else{
    	 _userName.text(userName).attr('userId', data['createUserId']);
    }
	if(isMobile){
		 _userNamePanel.append(_userName).append("<span class='awsui-user-profile' style='font-size:12px;color:#4882d2;margin-left:5px;padding:0px 5px;right:auto;background:rgb(233, 243, 255)'># "+data.channelType+"</span>");
	}else{
		_userNamePanel.append(_userName).append("<span class='sourceTypeBack' ># "+data.channelType+"</span>");
	}

    var _operatePanel = $('<div class="network-dynamic-head-operate-layer"></div>');
    var displayVal = "inline-block";
    if(isProcessEnd=="true"){
    	displayVal = "none";
    }
	if(isMobile){
		var _operate = $('<span class="awsui-iconfont" title="删除" style="display:'+displayVal+';font-size:13px;color:#8C8B8B">&#58918;</span>');
	}else{
		var _operate = $('<span class="network-dynamic-head-operate" title="删除" style="display:'+displayVal+'"></span>');
	}

	if(isMobile){
		var _content = $('<div class="network-dynamic-content" style="padding-top:8px;padding-bottom:8px;"></div>');

	}else{
		 var _content = $('<div class="network-dynamic-content"></div>');
	}

    var streamContent = data['streamContent']['content'] == undefined ? '' :  data['streamContent']['content'];
	var _streamContent = $('<div style="font-size:16px;color:#333"></div>');
	var address = data['address'];
	if(address==undefined){
		_streamContent.html(streamContent);
	}else{
		_streamContent.html(streamContent+'</br><li style="font-size:12px;color:#777777;list-style-type:none;">'+address+'</li>');
	}
    _content.append(_streamContent);
    // 链接

    if (data['streamContent']['link'] != undefined && data['streamContent']['link'] != '' && data['streamContent']['link']!='http://link=') {
        var _link = $('<div class="network-dynamic-content-link"></div>');
        var _link_href = $('<a href="' + data['streamContent']['link'] + '" target="_blank">' + (data['streamContent']['linkTitle'] == '' ? data['streamContent']['link'] : data['streamContent']['linkTitle']) + '</a>');
        _link.append(_link_href);
        if (data['streamContent']['linkDescription'] != '') {
            _link.append('<div>' + data['streamContent']['linkDescription'] + '</div>');
        }
        _content.append(_link);
    }
    // 附件
    var streamContentAttachement = data['streamContent']['attachement'];
    var len = streamContentAttachement.length;
    if(len > 0){
        var _stream_attachement_container = $('<div class="network-attachement-container"></div>');
        var _stream_attachement_pic_container = $('<div class="network-attachement-pic-container"></div>');
        var _stream_attachement_file_container = $('<div class="network-attachement-file-container"></div>');
    	_content.append(_stream_attachement_container);
    	_stream_attachement_container.append(_stream_attachement_pic_container).append(_stream_attachement_file_container);
	    for(var k=0; k<len; k++){
	    	var file = streamContentAttachement[k];
	    	var image = file['image'];
	    	var imageThum = file['imageThum'];
	    	if (image != undefined && image != "") {	// 有缩略图
	    		var _stream_content_image_container = $('<div class="network-pic-item"></div>');

				if(isMobile){
					var _stream_content_image_a =$('<a title="' + file['fileActName']+'" name = "图片1""></a>');
					_stream_content_image_a.on("tap",function(){

						window.location.href=image;

					});


				}else{
					var _stream_content_image_a = $('<a class="fancyboxcls" title="' + file['fileActName'] + '" no-awsui-qtip="true" ></a>');

				}
				if(!isMobile){

					_stream_content_image_a.attr('href', image);
				}


		    	var _stream_content_image = $('<img id="imgs" style="border: 1px solid #CCCCCC; " />');






		    	_stream_content_image.attr('src', imageThum);

		    	_stream_content_image_container.bind('mouseenter').bind('mouseenter', function(e){
		    	    var _download = $('<span class="network-attachement-download" title="下载"></span>');
		    	    _download.click(function(e) {	// 下载
		    			window.location.href = $(this).parent().attr('url');
		    	        e.stopPropagation();    // 阻止事件冒泡
		    	    });
		    	   if(!isMobile){ $(this).append(_download);}
		    	    var existMydriverApp= $("#existMydriverApp").val();
		    	    // 转存到个人网盘
		    		if (existMydriverApp) {
		    			var _storage = $('<span class="network-attachement-storage" title="转存到网盘"></span>');
		    			_storage.click(function(e) {	// 下载
			    			var _item = $(this).parent();
		    				var params = {'groupValue': _item.attr('groupValue'), 'fileValue': _item.attr('fileValue'),
		    						'fileName': _item.attr('fileName'), 'fileActName': _item.attr('fileActName'), 'fileSize': _item.attr('fileSize')};
		    				awsui.ajax.post('./jd?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.network_storage_mydriver', params, function(responseObject){
		    					if (responseObject['result'] == 'ok') {
		    						$.simpleAlert(responseObject['msg'], responseObject['result']);
		    					} else {
		    						$.simpleAlert(responseObject['msg'], responseObject['result']);
		    					}
		    				}, 'json');
			    	        e.stopPropagation();    // 阻止事件冒泡
			    	    });
			    	  if(!isMobile){  $(this).append(_storage);}
		    		}
		    	});

		    	_stream_content_image_container.bind('mouseleave').bind('mouseleave', function(e){
	                $(this).find('.network-attachement-download').remove();
	                $(this).find('.network-attachement-storage').remove();
	                e.stopPropagation();    // 阻止事件冒泡
	            });
		    	_stream_attachement_pic_container.append(_stream_content_image_container);

					_stream_content_image_container.append(_stream_content_image_a);
		    	_stream_content_image_a.append(_stream_content_image);


		    	// 设置参数
		    	_stream_content_image_container.attr('url', file['url'])
	    			.attr('groupValue', data['groupValue']).attr('fileValue', data['createUserId'])
	    			.attr('fileName', file['fileName']).attr('fileActName', file['fileActName']).attr('fileSize', file['fileSize']);
	    	} else {	// 无缩略图
	    		var _stream_content_file_container = $('<div class="network-file-item"></div>');
	    		var _stream_file_operate = $('<span class="network-file-item-operate"></span>');
	    		var _stream_file_icon = $('<span class="filetype ' + file['fileType'] + '"></span>');
	    		var _stream_file_download = $('<img class="download" src="../apps/_bpm.platform/ui/adv/stream/img/download.png" title="下载"/>');
	    		var _stream_file_name = $('<span style= "display:-moz-inline-box; display:inline-block; width:250px;" class="file-name" title="' + file['fileActName'] + '">' + file['fileActName'] + '</span>');

    			_stream_attachement_file_container.append(_stream_content_file_container);
	    		_stream_content_file_container.append(_stream_file_icon).append(_stream_file_name).append(_stream_file_operate);
	    		_stream_file_operate.append(_stream_file_download);

	    		// 设置参数
	    		_stream_content_file_container.attr('url', file['url'])
	    			.attr('groupValue', data['groupValue']).attr('fileValue', data['createUserId'])
	    			.attr('fileName', file['fileName']).attr('fileActName', file['fileActName']).attr('fileSize', file['fileSize']);
	    		//下载
	    		_stream_file_name.click(function(e) {	// 下载
	    			window.location.href = $(this).parent().attr('url');
	    		});
	    		_stream_file_download.click(function(e) {	// 下载
	    			window.location.href = $(this).parent().parent().attr('url');
	    		});
	    		 var existMydriverApp= $("#existMydriverApp").val();
	    		// 转存到个人网盘
	    		if (existMydriverApp) {
	    			var _stream_file_storage = $('<img class="storage" src="../apps/_bpm.platform/ui/adv/stream/img/storage.png" title="转存到网盘"/>');
	    			_stream_file_download.before(_stream_file_storage);
	    			_stream_file_name.css('padding-left', '+=25');
	    			_stream_file_storage.click(function(e) {
	    				var _item = $(this).parent().parent();
	    				var params = {'groupValue': _item.attr('groupValue'), 'fileValue': _item.attr('fileValue'),
	    						'fileName': _item.attr('fileName'), 'fileActName': _item.attr('fileActName'), 'fileSize': _item.attr('fileSize')};
	    				awsui.ajax.post('./jd?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.network_storage_mydriver', params, function(responseObject){
	    					if (responseObject['result'] == 'ok') {
	    						$.simpleAlert(responseObject['msg'], responseObject['result']);
	    					} else {
	    						$.simpleAlert(responseObject['msg'], responseObject['result']);
	    					}
	    				}, 'json');
	    			});
	    		}
	    	}
	    }
    }
    // 标签
    var tags = data['streamContent']['tags'];
    if ($.trim(tags) != ''){
        var _tags_panel = $('<div class="network-dynamic-content-tags">' + tags + '</div>');
        _content.append(_tags_panel);
    }
    // footer
	if(isMobile){
		var _timePanel = $('<div class="network-dynamic-footer-panel" style="height:auto;"></div>');
	}else{
		var _timePanel = $('<div class="network-dynamic-footer-panel"></div>');
	}
    if(isMobile){
		 var _time = $('<div style="float:left;width:85%"><span style="color:#7D7B7B;">' + data['createTime'] +'</span></div>');

	}else{

		 var _time = $('<div style="float:left;width:85%"><span style="color:#7D7B7B;">' + data['createTime'] + ' 来自：' + data['deviceType'] + '</span></div>');
	}

	var _icon=$('<div style="float:right;" id="icon1"><span class="awsui-iconfont" style="font-size:20px;color:&#59376;:;color:  #4882D2;">&#59376;</span></div>')
	var _pop=$('<div id="popbox1" class="awsui-popbox" style="margin-left:24%；margin-top:4%；top:auto;left:auto"></div>')
	_timePanel.append(_time);


	if(isMobile){

		_timePanel.append(_icon);
		_timePanel.append(_pop);
	}
	_icon.click(function(e) {
				var nextb = _pop.next().html();
				var a= _pop.css("display");
				if(nextb==undefined){
					_pop.popbox({target:_icon,height:50,hideArrow:true});
					_pop.css("top","auto");
					_pop.css("margin-top","20px");
				}

			e.stopPropagation();
		    });
	//$(document).click("tap").
    // footer
    var _footerPanel = $('<div class="network-dynamic-footer-panel"></div>');
    if (isFirst) $(parentObj).prepend(_panel);
    else $(parentObj).append(_panel);
    if (!isTranspond) {
        _panel.append(_userPportraitPanel);
        _userPportraitPanel.append(_userPportrait);
    }
    _panel.append(_contentPanel);
	var _listlayers=$('<div id="listLayers" class="network-dynamic-reply-list-layer" style="background:#f7f7f7"></div>')
	var _reply_amount = $('<span class="nw-reply-amount" style="float: left; clear: right; display: none; "></span>');
	_listlayers.append(_reply_amount);
	loadNetworkTeamCommentData(_reply_amount, _listlayers);
	var srcObjectContent = data['srcObjectContent'];
    if(srcObjectContent!="" && srcObjectContent!= undefined){
		srcObjectContent = $.parseJSON(data['srcObjectContent']);
		if(srcObjectContent.srcObjType!="" && srcObjectContent.srcObjType!= undefined){
			var _srccontent;
			if(isMobile){
				 _srccontent= $('<div class="network-dynamic-content src-content-panel" style="padding:3px;margin-bottom:8px;"></div>');

			}else{
				 _srccontent = $('<div class="network-dynamic-content src-content-panel"></div>');
			}
			var img = srcObjectContent.srcObjIcon==undefined||srcObjectContent.srcObjIcon==""?"../apps/_bpm.platform/ui/adv/stream/img/custer.png":srcObjectContent.srcObjIcon;
			var _src_icon = $('<span class="src_icon"><img class="src_img" src="'+img+'"/></span>');
			var srcType = srcObjectContent.srcObjType==""?"客户":srcObjectContent.srcObjType;
			var _src_title = $('<span class="src_title">'+srcType+'</span>');
			//if(!isMobile){

				var srcURL = srcObjectContent.srcObjUrl;
				if(srcURL.indexOf("#sid")>-1){
						var sessionId = $("#sid").val();
					if(!sessionId){
						sessionId = sid;
					}
				srcURL = srcURL.replace("#sid",sessionId);//替换Session参数
			//}


			}
			var srcTitle = srcObjectContent.srcObjTitle== ""?"这里是一个链接地址":srcObjectContent.srcObjTitle;
			if(isMobile){
					var _src_url = $('<span id="srcurl" class="src_url" ><a href="'+srcURL+'" target="_blank" style="color: #0A8CD2!important;">'+srcTitle+'</span>');

			}else{
					var _src_url = $('<span class="src_url">'+srcTitle+'</span>');
					_src_url.on("click",function(e){
						$.openSidebar({
							url : srcURL,
							title : "",
							closeText : "返回",
							width : "80%",
							isMode : false,
							duration : "slow",
							color:"#fff",
							closeCss: {
								width: "25px",
								height: "23px",
								top: "12px",
								left: "10px",
								opacity: 0.8,
							},
							iframeId : "iframeId_viewOppProjectProcess"
						});
						$("#iframeId_viewOppProjectProcess").prepend("<style>::-webkit-scrollbar {width: 0px;}</style>");
						$("#aws-sidebar-zone- .awsui-sidebar-operate").html("&#xe6fa;");

					});
			}
			_srccontent.append(_src_icon).append(_src_title).append(_src_url);
			if(isMobile){

				_contentPanel.append(_headPanel).append(_content).append(_srccontent).append(_timePanel).append(_listlayers);
			}else{

				_contentPanel.append(_headPanel).append(_timePanel).append(_content).append(_srccontent).append(_footerPanel);

			}
    	}
    }else{
		if(isMobile){
			_contentPanel.append(_headPanel).append(_content).append(_timePanel).append(_listlayers);;
		}else{
			_contentPanel.append(_headPanel).append(_timePanel).append(_content).append(_footerPanel);
		}

    }
    _headPanel.append(_userNamePanel);
    if (!isTranspond && data['isDelete']) {
        _headPanel.append(_operatePanel);
		if(isMobile){

			 _operatePanel.append(_operate).append("<span class='awsui-iconfont' style='display:"+displayVal+";font-size:12px;color:#8C8B8B;font-weight: normal;'>删除</span>");
		}else{
			 _operatePanel.append(_operate).append("<span class='option-del-span' style='display:"+displayVal+"'>删除</span>");
		}

        _operatePanel.attr('streamId', data['id']);
        _operatePanel.click(function(e) {
        	//移动端关闭地图
        	if ($("#isMobile").val()=="true") {
        		$(".network-stream-location-text").html("");
        		$(".network-stream-location").hide();
        		//$("#map").hide();
        	}
            var _self = $(this);
            var streamId = $(this).attr('streamId');
            var configContent = streamParam['configContent'];//配置信息
            configContent = configContent==undefined||configContent==""?"":awsui.encode(configContent);//配置信息
            awsui.MessageBox.confirm("提示", "确定要删除吗？<br/>删除后将无法找回", function(){
                var url = './jd?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.network_delete_stream';
                awsui.ajax.post(url, {streamId: streamId,configContent:configContent}, function(responseObject) {
                    if (responseObject['result'] == 'ok') {
                        $.simpleAlert('删除成功', responseObject['result']);
//                        initDynamicMsg();   // 初始化动态列表
                        var count = $("#count").html();
						$("#count").html(count-1);
                        // 重新定义分页加载参数
                        streamParam['dynamic']['curCounts'] --;
                        streamParam['dynamic']['start'] --;
                        streamParam['dynamic']['pageCount'] --;

                        if (streamParam['dynamic']['start'] == 0 && streamParam['dynamic']['pageCount'] > 0) {
                        	$(parentObj).children('.apps-load-more').click();
                        }

                        _panel.prev().remove();
                        _panel.remove();

                        if (streamParam['dynamic']['pageCount'] == 0) {
                        	$(parentObj).append("<div class='apps-no-record'>暂无动态信息</div>");
                        }

                        // 处理源转发信息流的转发数（-1）
                        var transpondStreamIds = responseObject['data']['transpondStreamIds'];
                        var len = transpondStreamIds == undefined ? 0 : transpondStreamIds.length;
                        for (var i=0; i<len; i++) {
                        	$(parentObj).find('.network-dynamic-item-panel[stremId="' + transpondStreamIds[i] + '"]').each(function(i) {
                        		var dynamicContent = $(this).children('.network-dynamic-content-panel');
                        		var dynamicFooter = dynamicContent.children('.network-dynamic-footer-panel');
                        		var transpandSpan = dynamicFooter.find('.transpand span');
                        		var _transpand = isNaN(transpandSpan.text() - 0) ? 0 : transpandSpan.text() - 0;
                        		transpandSpan.text(_transpand - 1);
                        	});
                        }

                    } else {
                        $.simpleAlert(responseObject['msg'], responseObject['result']);
                    }
                }, 'json');
            });
            e.stopPropagation();    // 阻止事件冒泡
        });
    }
	if(isMobile){
		 renderDynamicMsgData(data ,_pop,isTranspond); //渲染动态信息数据
	}else{

		renderDynamicMsgData(data ,_footerPanel, isTranspond);
	}

    // 被转发内容
    if (data['originalStream'] != undefined) {
        var _trans = $('<div class="network-dynamic-item-relation"></div>');
        renderDynamicMsg(_trans, data['originalStream'], true);
        _content.after(_trans);
        _trans.find('div[class]').addClass('relation');
    } else if (data['streamId'] != undefined && data['streamId'] != '') {
        var _trans = $('<div class="network-dynamic-item-relation"><div class="network-dynamic-item-panel relation" style="font-weight: bold; padding: 15px 10px; ">转发内容已被删除!</div></div>');
        _content.after(_trans);
    }
}
//渲染动态信息功能
function renderDynamicMsgData(data ,_footerPanel, isTranspond){
	if(isMobile && _footerPanel!=""){
		var a = _footerPanel.parent();
		var popboxid = a.attr("id");
		if(popboxid=="popbox1"){
		_footerPanel=a
		}
	}
	if(isMobile){
			var _footerOperatePanel = $('<div class="network-dynamic-footer-operate-panel" style="float:none"></div>');
	}else{
			var _footerOperatePanel = $('<div class="network-dynamic-footer-operate-panel"></div>');
	}

    var _favorites = data['favoritesSize'];//收藏总数
	if(isMobile){
		 var _footerOperateFavorites = $('<span class="network-dynamic-footer-operate favorites"  style="display:block;float:left;margin-top:14px;height:36px"><i class="ui-icon dynamic-icon collect" style="background-size:22px 22px;width:25px;height:25px"></i><span style="font-size:15px;display:  block;float: right;margin-top: 1px;margin-left: 2px;"> ' + _favorites + '</span></span>');
	}else{
		 var _footerOperateFavorites = $('<span class="network-dynamic-footer-operate favorites" style="margin:0;"><i class="ui-icon dynamic-icon collect"></i><span> ' + _favorites + '</span></span>');
	}

    var isFavorite = true;
    if(data['isFavoritesPost']){//是否已收藏
        if(isMobile){
			_footerOperateFavorites = $('<span class="network-dynamic-footer-operate favorites"  style="display:block;float:left;margin-top:14px;height:36px" id = "'+data['id']+'"><i id="cang" class="ui-icon dynamic-icon collect2" style="background-size:22px 22px;width:25px;height:25px"></i><span style="font-size:15px;color:#139C79;display:  block;float: right;margin-top: 1px;margin-left: 2px;"> ' + _favorites + '</span></span>');
		}else{
			 _footerOperateFavorites = $('<span class="network-dynamic-footer-operate favorites"   style="margin:0;"  id = "'+data['id']+'"><i id="cang2" class="ui-icon dynamic-icon collect2"></i><span style="color:#139C79;"> ' + _favorites + '</span></span>');
		}

        _footerOperateFavorites.css({
            'cursor' : 'default',
            'color' : '#139C79'
        });
        _footerOperateFavorites.unbind("click");
    }else{
        // 收藏
        _footerOperateFavorites.click(function(e) {
        	var isFavoriteActive = $("#favoriteIsActive").val();
        	if(!isFavoriteActive){
        		$.simpleAlert("请先启动我的收藏应用才可以进行收藏","warning",1000);
        		return false;
        	}
        	if (!isFavorite) return;
        	isFavorite = false;	// 禁止多次重复操作
            streamParam['streamId'] = data['id'];
            streamParam['streamType'] = "2";
            saveNetworkTeamCommentData("收藏", "2", "", _footerOperatePanel);//保存收藏信息
            var context = $('<i class="ui-icon dynamic-icon collect2"></i><span>(' + (_favorites + 1) + ')</span>');
            $(this).empty();
            context.appendTo($(this));
            $(this).css({
                'cursor' : 'default',
                'color' : '#139C79'
            });
            e.stopPropagation();	// 阻止事件冒泡
        });
    }
    var _praise = data['praiseSize'];//点赞总数
	if(isMobile){

		var _footerOperatePraise = $('<span class="network-dynamic-footer-operate praise" style="display:block;float:left;margin-top:16px;margin-left:22px;height:34px"><i class="awsui-iconfont" style="font-size:30px;color:#b6b9b9">&#59162;</i><span style="font-size:15px;float:  right;margin-left: 3px;margin-top: -1px;"> ' + _praise + '</span></span>');
	}else{
		var _footerOperatePraise = $('<span class="network-dynamic-footer-operate praise"><i class="ui-icon dynamic-icon praise"></i><span> ' + _praise + '</span></span>');
	}

    if(data['isPraisePost']){//是否点赞
	if(isMobile){

		_footerOperatePraise = $('<span class="network-dynamic-footer-operate praise" style="display:block;float:left;margin-top:16px;margin-left:22px;height:34px" id = "'+data['id']+'"><i class="awsui-iconfont" style="font-size:30px;color:#4882D2;">&#59162;</i> <span style="font-size:15px;color:#4882d2;float:  right;margin-left: 3px;margin-top: -1px;">' + _praise + '</span></span>');
	}else{
		 _footerOperatePraise = $('<span class="network-dynamic-footer-operate praise"  id = "'+data['id']+'"><i class="ui-icon dynamic-icon praise2"></i> <span style="color:#139C79;">' + _praise + '</span></span>');
	}

        _footerOperatePraise.css({
            'color' : '#139C79'
        });
         _footerOperatePraise.unbind("click").bind("click",function (e){
        	var id = $(this).attr('id');
        	removeStreamContextOperateData(id,_footerOperatePanel);//取消点赞
        	e.stopPropagation();	// 阻止事件冒泡
        });
    } else {
        // 点赞
			_footerOperatePraise.unbind("click").bind("click",function(e) {
            streamParam['streamId'] = data['id'];
            streamParam['streamType'] = "1";
            saveNetworkTeamCommentData("点赞", "1", "", _footerOperatePanel);//保存点赞信息
            e.stopPropagation();	// 阻止事件冒泡
        });
    }
    var _replys = data['replysSize'];//回复总数
	if(isMobile){
		var _footerOperateReply = $('<span class="network-dynamic-footer-operate reply" id="pingLun" style="font-size:18px;display:block;float:left;margin-top:14px;height:36px;z-index:99">评论 <span style="font-size:15px">'+ _replys +'</span></span>');
	}else{
		 var _footerOperateReply = $('<span class="network-dynamic-footer-operate reply">评论 <span>'+ _replys +'</span></span>');
	}
    if(_replys>0){
    	_footerOperateReply.css({
            'color' : '#4882d2'
        });
    	_footerOperateReply.children('span').css({
            'color' : '#4882d2'
        });
    }
    var _transpond= data['transpondSize'];//转发总数
    var _footerOperateTranspond = $('<span streamId="' + data['id'] + '" class="network-dynamic-footer-operate transpand" title="转发" style="display:none;">转发 <span>' + _transpond + '</span></span>');
	 _footerOperatePanel.append(_footerOperatePraise).append(_footerOperateReply).append(_footerOperateTranspond).append(_footerOperateFavorites);
	 $(_footerPanel).append(_footerOperatePanel);
	 if (isTranspond) $(_footerPanel).find('.network-dynamic-footer-operate').addClass('relation');
	 if(!isTranspond){
		 // 回复
		  _footerOperateReply.click(function(e) {
			if(isMobile){
				$(_footerPanel).hide();
				if(_footerPanel.attr("id")=="popbox1"){
				streamParam['streamId'] = data['id'];
		        streamParam['commentId'] = "";
		        initReplyPanel($(this).parent().parent().parent());
				}else{
				streamParam['streamId'] = data['id'];
		        streamParam['commentId'] = "";
		        initReplyPanel($(this).parent().parent().parent());

				}

			}else{
				 streamParam['streamId'] = data['id'];
		        streamParam['commentId'] = "";
		        initReplyPanel($(this).parent().parent().parent());
			}

		    });
		  // 转发
		    _footerOperateTranspond.click(function(e) {
		        streamParam['streamId'] = data['id'];
		        streamParam['commentId'] = "";
		        var _self = $(this);
		        var praiseCounts = _self.children('span').text() - 0;
		        $("#transpondCommentContent").val("");
		        var streamId = _self.attr('streamId');
		        openTranspond(streamId);
		    });
	 }else{
		 _footerOperateFavorites.unbind("click");//取消收藏单击事件
	   	 _footerOperatePraise.unbind("click");//取消点赞单击事件
	 }

	//解决Bug #40088 ：判断流程是否结束，如果是结束流程则取消点赞评论收藏事件 2017-12-27
	var isProcessEnd = $("#processInstIsEnd").val();
	if(isProcessEnd=="true"){
		 _footerOperateFavorites.unbind("click");//取消收藏单击事件
	   	 _footerOperatePraise.unbind("click");//取消点赞单击事件
	   	_footerOperateReply.unbind("click");
	}
}
//保存评论信息
function saveNetworkTeamCommentData(commentContent, commentType, teamId, _footerPanel, replyListLayer) {

    if (teamId == undefined) teamId = '';
    var boId = $("#boId").val();
    var sourceType = $("#dynamicStreamTeam").val();
    var params = { 'streamId': streamParam['streamId'], 'commentContent': commentContent, 'commentType': commentType, 'teamId': teamId,'sourceAppId':'_bpm.platform.stream.ui','sourceType':'','sourceId':boId};
    $.post('./jd?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.network_save_streamcomment_source', params, function(responseObject) {
		if (responseObject['result'] == 'ok') {
			if(isMobile){

				initDynamicMsg(sourceId);
			}else{
					var streamOld = responseObject['data']['streamOld'];
					if(_footerPanel != null){
						$(_footerPanel).empty();
						renderDynamicMsgData(streamOld ,_footerPanel,false); // 重新渲染footerPanel
					}

					if (commentType == '3' ) {
						$('#commentContent').val('');
						var streamComment = responseObject['data']['streamComment'];
						if (replyListLayer != undefined && replyListLayer != null && replyListLayer != '')
							renderNetworkStreamComment(streamComment, replyListLayer, true);	// 渲染评论信息
					} else if (commentType == '4') {
						// 处理源转发信息流的转发数（-1）
						var transpondStreamIds = responseObject['data']['transpondStreamIds'];
						var len = transpondStreamIds == undefined ? 0 : transpondStreamIds.length;
						for (var i=0; i<len; i++) {
							$('.network-dynamic-item-panel[stremId="' + transpondStreamIds[i] + '"]').each(function(i) {
								var dynamicContent = $(this).children('.network-dynamic-content-panel');
								var dynamicFooter = dynamicContent.children('.network-dynamic-footer-panel');
								var transpandSpan = dynamicFooter.find('.transpand span');
								var _transpand = isNaN(transpandSpan.text() - 0) ? 0 : transpandSpan.text() - 0;
								transpandSpan.text(_transpand + 1);
							});
						}
						// 是否需要渲染列表
						if (!streamParam['unReloadDynamicMsg']) {
							var dynamicPanel = $('.network-dynamic-panel');
							renderDynamicMsg(dynamicPanel, responseObject['data']['stream'], false, true);
						}
						$.simpleAlert("转发成功", "ok", 1000);
					}
					 $('.network-dynamic-reply-layer').remove();
			}

        } else {
            awsui.MessageBox.alert("提示", responseObject['msg']);
        }
    }, 'json');
}
// 获取动态信息
function getNetworkTeamCommentData(streamId, _footerPanel) {
	$.ajax({
        type: 'POST',
        async: false,
        url: './jd?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.network_get_stream_byid&random='+new Date(),
        data: {"streamId":streamId},
        success: function(responseObject){
            var data = responseObject['data']['streamModel'];
             if (_footerPanel != undefined) {
            	 $(_footerPanel).empty();
             	renderDynamicMsgData(data ,_footerPanel,false); //渲染动态信息数据
             }
            },
        error:function(e){
            awsui.MessageBox.alert("提示", data['msg']);
        }
 });
}
// 加载评论信息
function loadNetworkTeamCommentData(replyAmount, replyLayer, commentList) {
    if (commentList != undefined) {
    	var len = commentList == undefined ? 0 : commentList.length;
        if (len > 0) {
        	replyAmount.show();
            replyAmount.text('共' + len + '条评论');
        } else {
        	replyAmount.hide();
        }
        replyAmount.hide();
        var replyListLayer = $(replyLayer).find('.network-dynamic-reply-list-layer');
        for (var i = 0; i < len; i++) {
			if(isMobile){

				renderNetworkStreamComment(commentList[i], replyLayer);		// 渲染评论信息
			}else{
				renderNetworkStreamComment(commentList[i], replyListLayer);		// 渲染评论信息
			}

        }
    } else {
	    $.ajax({
	        type: 'POST',
	        async: false,
	        url: './jd?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.network_load_streamcommentlist',
	        data: streamParam,
	        success: function(data){
	            if (data['result'] == 'ok') {
	            	commentList = data['data']['commentList'];
	            	var len = commentList == undefined ? 0 : commentList.length;
		            if (len > 0) {
		            	replyAmount.show();
		                replyAmount.text('共' + len + '条评论');
		            } else {
		            	replyAmount.hide();
		            }
		            replyAmount.hide();
		            var replyListLayer = $(replyLayer).find('.network-dynamic-reply-list-layer');
		            for (var i = 0; i < len; i++) {
		                if(isMobile){

							renderNetworkStreamComment(commentList[i], replyLayer);		// 渲染评论信息
						}else{
							renderNetworkStreamComment(commentList[i], replyListLayer);		// 渲染评论信息
						}
		            }
	            } else {
	            	awsui.MessageBox.alert("提示", data['msg']);
	            }
	        },
	        error: function(e){
	            awsui.MessageBox.alert("提示", data['msg']);
	        }
	    });
    }
    return commentList;
}
//渲染评论信息
function renderNetworkStreamComment(comment, replyListLayer, isFirst) {
	if(isMobile){
		var _item_layer = $('<div class="network-dynamic-reply-item" style="margin-left:5px;border:0;padding:0"></div>');

	}else{
		var _item_layer = $('<div class="network-dynamic-reply-item" ></div>');
	}

	var userPhoto = comment['userPhoto']==""||comment['userPhoto']==undefined?"../apps/_bpm.platform/ui/adv/stream/img/client.png":comment['userPhoto'];
    if(isMobile){
		var _item_userPhoto = $('');
	}else{
		var _item_userPhoto = $('<img class="netwowrk-dynamic-reply-user-photo"  src="' + userPhoto + '" title="'+comment['replyUser']+'"/>');
	}
	if(isMobile){
		  var _item_content = $('<div class="network-dynamic-reply-content-panel" style="margin-left:0px;font-size:15px;"></div>');
	}else{
		  var _item_content = $('<div class="network-dynamic-reply-content-panel"></div>');
	}

	if(isMobile){
		 var _item_time = $('<span class="network-dynamic-reply-time" style="float:left;"><span  style="">'+comment['replyUser'] +':</span></span>');
		  var _item_content_span = $('<span class="" style="float:left;margin-left:10px;">' + comment['commentContent'] + '</span>');
	}else{
		 var _item_time = $('<span class="network-dynamic-reply-time"><span  style="color:#4882d2;font-weight:bold">'+comment['replyUser'] +"</span>&nbsp;"+ comment['replyTime']+'</span>');
		  var _item_content_span = $('<span class="network-dynamic-reply-content">' + comment['commentContent'] + '</span>');
	}


    if (isFirst) replyListLayer.prepend(_item_layer);
    else replyListLayer.append(_item_layer);

    var _item_content_del =$('<span class="network-dynamic-head-operate" style="position: absolute; right: 0; top: 8px; " id ="'+comment['id']+'" awsui-qtip="删除"></span>');
    _item_layer.append(_item_userPhoto).append(_item_content);
    if(comment['createUserId']==uid){
    	 _item_layer.append(_item_content_del);
    	 _item_content_del.unbind("click").bind("click",function(e){//删除评论信息
    		 //移动端关闭地图
    		 if ($("#isMobile").val()=="true") {
    			 $(".network-stream-location-text").html("");
    			 $(".network-stream-location").hide();
    			 //$("#map").hide();
    		 }
    	 	var id = $(this).attr('id');
    	 	awsui.MessageBox.confirm("提示", "确定要删除吗？", function() {
    	 		removeStreamContextData(id, replyListLayer);//移除评论信息
	 		}, function() {});
        	e.stopPropagation();	// 阻止事件冒泡
        });
    }
    _item_content.append(_item_userPhoto).append(comment['replyContent']).append(_item_time).append(_item_content_span);
}
// 加载动态信息
function loadNetworkPraiseCount() {
    $.ajax({
        type: 'POST',
        async: false,
        url: './jd?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.network_load_streampraise',
        data: streamParam,
        success: function(data){
            streamParam['favoritesSize'] = data['data']['favoritesSize'];//收藏总数
            streamParam['praiseSize'] = data['data']['praiseSize'];//点赞总数
            streamParam['replysSize'] = data['data']['replysSize'];//回复总数
            //streamParam['transpondSize'] = data['data']['transpondSize'];//转发总数
            streamParam['isPraisePost'] = data['data']['isPraisePost'];//是否已点赞
            streamParam['isFavoritesPost'] = data['data']['isFavoritesPost'];//是否已收藏
            },
        error:function(e){
            awsui.MessageBox.alert("提示", data['msg']);
        }
    });
}

// 打开转发dialog
function openTranspond(streamId) {
    // 加载被转发的信息流
    var url  = './jd?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.network_get_stream_detail';
    awsui.ajax.post(url, {streamId: streamId}, function(responseObject) {
    	if (responseObject['result'] == 'ok') {
	        // 被转发的信息流（第一次转发：null，多次转发：此次被转发的信息流）
	        var transpondStream = responseObject['data']['transpondStream'];
	        // 最原始的信息流（第一个转发：被转发的信息流，多次转发：初始发布的信息流）
	        var originalStream = responseObject['data']['originalStream'];
	        var streamContent = $.parseJSON(originalStream['streamContent']);
	        // 源信息流
	        $('.nw-transpond-layer-relate').html('@' + originalStream['createUserId'] + '<' + originalStream['createUserName'] + '>: ' + streamContent['content']);
	        // 转发内容
	        if (transpondStream != null) {
	            streamContent = $.parseJSON(transpondStream['streamContent']);
	            $('#transpondCommentContent').val(' //@' + transpondStream['createUserId'] + '<' + transpondStream['createUserName'] + '>: ' + streamContent['content']).focus();
	        }
	    	var hasDftTeam = false;	// 是否包含默认小组
	        // 转发范围
	        var transpondScope = responseObject['data']['transpondScope'];
	        var _combobox = $('#transpondTeam');
	    	var len = transpondScope == undefined ? 0 : transpondScope.length;
	    	var data = {};
	    	_combobox.find("option").remove();
	    	var _select_default = $('<option value = "">公共</option>');
	    	_select_default.appendTo(_combobox);
	    	for(var i=0; i<len; i++) {
	    		data['label'] = transpondScope[i]['teamName'];
	    		data['value'] = transpondScope[i]['id'];
	    		var _select_option = $('<option value = '+data['value']+'>'+data['label']+'</option>');
	    		_select_option.appendTo(_combobox);
	    		if (teamId == data['value']) hasDftTeam = true;
	    	}
	    	_combobox.show();
	    	if(hasDftTeam){
	    		_combobox.val(teamId);
	    	}

	    	$('#nwTranspondDialog').find('.button.transpond').off('click').on('click', function(e) {
	            streamParam['streamId'] = streamId;
	            streamParam['streamType'] = "4";
	            var commentConent = $("#transpondCommentContent").val();
	            var teamId = $('#transpondTeam').val();
	            saveNetworkTeamCommentData(commentConent, "4", teamId, ""); //保存转发信息
	            $("#nwTranspondDialog").dialog('close');
	        });
    	} else {
    		$.simpleAlert(data['msg'], data['result']);
    	}
    }, 'json');
    // 打开Dialog
    $("#nwTranspondDialog").dialog({
        title : '转发',
        onClose : function() {
        }
    });
    $('#transpondCommentContent').css({"width":"100%"});
}
//初始化回复面板
function initReplyPanel(dynamicItemPanel, datas) {
	if(isMobile){
		var footer_panel = $(dynamicItemPanel.prev());
	}else{
		var footer_panel = $(dynamicItemPanel);
	}
		var reply_layer = footer_panel.nextUntil('.network-dynamic-reply-layer');

	// 防止重复显示
	if (reply_layer.hasClass('network-dynamic-reply-layer')) return;
	else {
		$('.network-dynamic-reply-layer').remove();
	}
    loadNetworkPraiseCount();//加载动态信息
    $('.network-dynamic-panel').find('.network-dynamic-reply-layer').remove();
    var _reply_layer = $('<div class="network-dynamic-reply-layer" style="margin-top:25px"></div>');
    _reply_layer.appendTo(dynamicItemPanel);
    // 回复区域
    var _reply_arrow = $('<div class="awsui-popbox-arrow top" style="right: 130px; top: -21px; display: block; z-index: 1;"></div>');
    _reply_arrow.appendTo(_reply_layer);
    var _reply_arrow_inner = $('<div class="awsui-popbox-arrow-inner top" style="right: 130px; top: -20px; z-index: 1; "></div>');
    _reply_arrow_inner.appendTo(_reply_layer);
    var _reply_eidt_layer = $('<div class="network-dynamic-reply-edit-layer"></div>');
    _reply_eidt_layer.appendTo(_reply_layer);
    var _relpy_edit = $('<textarea id="commentContent" name="commentContent" style="height:45px; width: 100%; border:0; border-bottom: 1px dotted #cccccc;" class="txt awsui-textarea awsui-at-someone"></textarea>');
    _relpy_edit.appendTo(_reply_eidt_layer);
    var _reply_edit_operate_panel = $('<div style="text-align: right; padding: 5px 0;"></div>');
    _reply_edit_operate_panel.appendTo(_reply_eidt_layer);
    var _reply_amount = $('<span class="nw-reply-amount" style="float: left; clear: right; display: none; "></span>');
    _reply_amount.appendTo(_reply_edit_operate_panel);
    var _reply_edit_btn_reply = $('<span class="button blue">评论</span>');
    _reply_edit_btn_reply.appendTo(_reply_edit_operate_panel);
    var _reply_edit_btn_cancel = $('<span class="button" style="margin-right: 0; ">取消</span>');
    _reply_edit_btn_cancel.appendTo(_reply_edit_operate_panel);
    var _reply_list_layer = $('<div class="network-dynamic-reply-list-layer"></div>');
    _reply_list_layer.appendTo(_reply_layer);
      // @用户
      _relpy_edit.atSomeone({ "sid": $("#sid").val() });
    // #话题#（评论不提供话题功能）
    //  _relpy_edit.topic({ sid: sid, networkId: getNetworkId(), teamId: getTeamId() });

    _relpy_edit.focus();
    _reply_edit_btn_reply.click(function(e) {
        var commentContent = _relpy_edit.val();
        var commentType = "3";
        if ($.trim(commentContent) == '') {
            $.simpleAlert('[评论内容]不允许为空');
            _relpy_edit.focus();
            return false;
        }
        if (commentContent.length>500) {
            $.simpleAlert('[评论内容]不允许超过500个字符');
            _relpy_edit.focus();
            return false;
        }
		if(isMobile){
			 saveNetworkTeamCommentData(commentContent, commentType, "", "",footer_panel.next().next() );//保存评论信息
		}else{
			 saveNetworkTeamCommentData(commentContent, commentType, "", "", _reply_list_layer);//保存评论信息
		}

        //$('.network-dynamic-panel').find('.network-dynamic-reply-layer').remove();
        //$('.network-dynamic-reply-layer').remove();
		var _replySpan = footer_panel.find('.network-dynamic-footer-operate-panel').find('.reply span');
		var _reply = isNaN(_replySpan.text() - 0) ? 0 : _replySpan.text() - 0;
		_replySpan.parent().css({
            'color' : '#139C79'
        });
		_replySpan.css({
            'color' : '#139C79'
        });
		_replySpan.text(_reply + 1);
    });
    _reply_edit_btn_cancel.click(function(e) {
        //$('.network-dynamic-panel').find('.network-dynamic-reply-layer').remove();
        $('.network-dynamic-reply-layer').remove();
    });
    streamParam['commentType'] = "3";
    if(!isMobile){
		loadNetworkTeamCommentData(_reply_amount, _reply_layer, datas);	// 加载评论列表
		}
}
// 移除评论信息
function removeStreamContextData(id, _self) {
	$.post('./jd?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.network_delete_streamcomment', {'id':id}, function(data) {
		if (data['result'] == 'ok') {
			$.simpleAlert("删除成功","ok",1000);
			var _replys = streamParam['replysSize'];//评论总数

			// 重新计算评论总数
			var replyLayer = $('.network-dynamic-reply-layer');
			var footerPanel = replyLayer.prev('.network-dynamic-footer-panel');
			var replySpan = footerPanel.find('.network-dynamic-footer-operate.reply span');
			var replaySize = isNaN(replySpan.text() - 0) ? 0 : (replySpan.text() - 0);
			replySpan.text(replaySize - 1);
			replyLayer.remove();
		} else {
			awsui.MessageBox.alert("提示", data['msg']);
		}
	}, 'json');
}
//取消点赞
function removeStreamContextOperateData(id,_footerPanel) {
	$.post('./jd?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.network_delete_streamcommentoperate', {'id':id}, function(data) {
		if (data['result'] == 'ok') {
			//$.simpleAlert("取消成功","ok",1000);
			getNetworkTeamCommentData(id,_footerPanel);//刷新数据
		} else {
			awsui.MessageBox.alert("提示", data['msg']);
		}
	}, 'json');
}
//定位
function bindLocation(){
	$(".location").unbind('click').click(function(e) {
		/*plus.geolocation.getCurrentPosition( function ( p ) {
			console.log(p.coordsType);
			console.log(p.coords.longitude+" "+p.coords.latitude);
			var poiName  = p.address.poiName;
			if(poiName==undefined){
				poiName = "";
			}
			var addressName = p.address.province+p.address.city+p.address.district+p.address.street+poiName;
	        $(".network-stream-location-text").html(addressName);
	        $(".network-stream-location").show();
	        //$("#map").show();
	        setInterval('getPosBaidu()', 1000);
		}, function ( e ) {
			alert( "Geolocation error: " + e.message );
		} ,{provider:'baidu',geocode:true});
		plus.geolocation.getCurrentPosition( function ( p ) {
			console.log(p.coordsType);
			console.log(p.coords.longitude+" "+p.coords.latitude);

		}, function ( e ) {

		} ,{provider:'system'});*/
		signin();
	});
}

//定位最新
function signin(){
	getBaiduLocation(signinCallback);
}
function signinCallback(response) {
	var map = new BMap.Map("allmap");
	var point = new BMap.Point(response.point.lng,response.point.lat);
	var gc = new BMap.Geocoder();
	gc.getLocation(point, function(rs) {
		var addComp = rs.addressComponents;
		var mapAddress = addComp.province+addComp.city + addComp.district+ addComp.street + addComp.streetNumber;
		$(".network-stream-location-text").html(mapAddress);
	    $(".network-stream-location").show();
	});

}
//开始定位
function getBaiduLocation(callback){
	var geolocation = new BMap.Geolocation();
	geolocation.getCurrentPosition(function(r) {
	    if (this.getStatus() == BMAP_STATUS_SUCCESS) {
	        var mk = new BMap.Marker(r.point);
	        latitude = r.point.lat;
	        longitude = r.point.lng;
	        callback(r);
	    } else {
		    switch (this.getStatus()) {
		    case 2:
		        alert('位置结果未知 获取位置失败.');
		        break;
		    case 3:
		        alert('导航结果未知 获取位置失败..');
		        break;
		    case 4:
		        alert('非法密钥 获取位置失败.');
		        break;
		    case 5:
		        alert('对不起,非法请求位置  获取位置失败.');
		        break;
		    case 6:
		        alert('对不起,当前 没有权限 获取位置失败.');
		        break;
		    case 7:
		        alert('对不起,服务不可用 获取位置失败.');
		        break;
		    case 8:
		        alert('对不起,请求超时 获取位置失败.');
		        break;
		    }
		}
	});
}
//切换跟进方式
function changetype(){
		var channelType = $("#dynamicStreamTeam").val();//频道类型
        if ($("#isMobile").val()=="true") {
        	$(".network-stream-location").show();
        	/*if(channelType=="拜访"){
        	}else{
        		$(".network-stream-location-text").html("");
    	        $(".network-stream-location").hide();
        	}*/
        }
}

/*$(function() {
    var $sidebar   = $("#sidebar"),
        $window    = $(window),
        offset     = $sidebar.offset(),
        topPadding = 15;

    $window.scroll(function() {
        if ($window.scrollTop() > offset.top) {
            $sidebar.stop().animate({
                marginTop: $window.scrollTop() - offset.top + topPadding
            });
        } else {
            $sidebar.stop().animate({
                marginTop: 0
            });
        }
    });

});*/


/**弹框组件开启方法
*flag 是否开启跟进自定义弹框组件。
 *tags 传入页面获取焦点需转移的input或textreat框$对象
 *tab  传入固定在底部的导航栏$对象
*/

function openStream(flag,tagS,tab,abc){

    $("#ActionsoftCommentZone").height($("#ActionsoftCommentZone").height()+40); //拉高意见框

	function bodyScroll(event){
        event.preventDefault();
	}


	if(flag && typeof(tagS)!="undefined" && typeof(tab)!="undefined"){
		$("#contentN").parent().hide();
		    tagS.unbind().on("focus",function(){
			tab.hide();
			$("#contentN").parent().show();
			$("#contentN textarea[id=streamContent]").focus();

		});

		tagS.onblur = function(){
		$("#contentN").parent().style.position = "fixed";
		document.removeEventListener("touchmove",handleScroll);
		}

		$('body').on("tap",function(e) {

			var target = $(e.target);

			if(!target.is('.awsui-popbox awsui-pop') && !target.is('.network-dynamic-footer-operate-panel')  && !target.is('#pingLun') && !target.is('.network-dynamic-footer-operate favorites') && !target.is('#cang') && !target.is('#cang2') ){
				$(".awsui-popbox awsui-pop").hide();

			}


		// 如果#overlay或者#btn下面还有子元素，可使用
		// !target.is('#btn *') && !target.is('#overlay *')
		if(!target.is('#contentN') && !target.is('#dynamicStreamPubBtn') && !target.is('#streamContent') && !target.is('#dynamicStreamTeamLayer') && !target.is('#dynamicStreamTeam') && !target.is('#networkStreamAttachmentAdd')) {
		   if ($('#contentN').is(':visible')) {
				$("#streamContent").blur();
				tagS.val($("#streamContent").val());
				$("#contentN").parent().hide();
				tab.show();
		   }
		}

		});
	}else{

		$("#stream_input").remove();
		$("#contentN").parent().css("margin-bottom","0px");
		$("#contentN").parent().hide();
		tagS.unbind().on("focus",function(){
			tab.hide();
			$("#contentN").parent().show();
			$("#contentN textarea[id=streamContent]").focus();

		});

		tagS.onblur = function(){
		$("#contentN").parent().style.position = "fixed";
		document.removeEventListener("touchmove",handleScroll);
		}

		$('body').unbind("tap").on("tap",function(e) {

			var target = $(e.target);

			if(!target.is('.awsui-popbox awsui-pop') && !target.is('.network-dynamic-footer-operate-panel')  && !target.is('#pingLun') && !target.is('.network-dynamic-footer-operate favorites') && !target.is('#cang') && !target.is('#cang2') ){
                $(".awsui-popbox awsui-pop").hide();

            }


			// 如果#overlay或者#btn下面还有子元素，可使用
			// !target.is('#btn *') && !target.is('#overlay *')
			if(!target.is('#contentN') && !target.is('#dynamicStreamPubBtn') && !target.is('#streamContent') && !target.is('#dynamicStreamTeamLayer') && !target.is('#dynamicStreamTeam') && !target.is('#networkStreamAttachmentAdd')) {
			   if ($('#contentN').is(':visible')) {
					$("#streamContent").blur();
					tagS.val($("#streamContent").val());
					$("#contentN").parent().hide();
					tab.show();
			   }
			}

		});

	}
}



