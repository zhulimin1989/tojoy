// 初始化剪裁控件
var jcrop_api, boundx, boundy, $preview, $pcnt, $pimg, xsize, ysize;
$(document).ready(function () {
	//样式
	$("#id-awsui-win-frm-2013").css({
		"background": "RGB(1,161,88)",
		"min-height": "300px",
		"border": "1px solid #DDDDDD",
		"padding-bottom": "30px"
	});
	// ------------------ 图像上传处理 Start -------------------------------
	// 上传用户头像
	$('#uploadUserPortraitBtn,.edit-user-info-portrait,#promptUploadPortrait').click(function (e) {
		if ($("#uploadUserPortraitBtn").length == 0) {
			return false;
		}
		$('.awsui-popbox-arrow,.awsui-popbox-arrow-inner').hide();
		$('#editUserInfoPanel').hide().removeClass('show');
		$('#uploadUserPortraitDailog').dialog({draggable: false});
	});
	if (src == '') {
		$('#userPhoto_ui,#userPhotoPreview_ui,#userPhotoPreview2_ui').attr('src', "../commons/img/defultPhoto.png");
		$('.userimgdiv').css("border", '1px dashed rgb(137, 137, 137)');
		// 禁用裁切按钮
		$('#crop_ui').attr('disabled', 'disabled').addClass('gray');
		$('#crop_ui').css("height", "22px");
		$('#crop_ui').css("line-height", "22px");
		$("#crop_ui").unbind('click');
	} else {
		$('#userPhoto_ui').attr('src', src);
		$('#userPhotoPreview_ui').attr('src', src);
		$('#userPhotoPreview2_ui').attr('src', src);
		// 点击剪裁图片，会对图片进行剪裁并保存
		$("#crop_ui").unbind('click').click(function () {
			cutImage();
		});
	}
	// 初始化剪裁控件
	// Create variables (in this scope) to hold the API and image size
	var jcrop_api, boundx, boundy,
		// Grab some information about the preview pane
		$preview = $('#preview-pane_ui'), $pcnt = $('#preview-pane_ui .preview-container');
	//$pcnt.width();
	/// $pcnt.height();
	$pimg = $('#preview-pane_ui .preview-container img'), xsize = $pcnt.width(), ysize = $pcnt.height();
	$pcnt2 = $('#preview-pane_ui .preview-container2'), $pimg2 = $('#preview-pane_ui .preview-container2 img');
//	    console.log(picWidth/picHeight);
	$('#userPhoto_ui').Jcrop({
		onChange: updatePreview,
		onSelect: updatePreview,
		aspectRatio: picWidth / picHeight,
		boxWidth: 200,
		boxHeight: 200
	}, function () {
		var bounds = this.getBounds();
		boundx = bounds[0];
		boundy = bounds[1];
		jcrop_api = this;
	});
	
	function updatePreview(c) {
		if (parseInt(c.w) > 0) {
			var rx = xsize / c.w;
			var ry = ysize / c.h;
			$pimg.css({
				width: Math.round(rx * boundx) + 'px',
				height: Math.round(ry * boundy) + 'px',
				marginLeft: '-' + Math.round(rx * c.x) + 'px',
				marginTop: '-' + Math.round(ry * c.y) + 'px'
			});
			$pimg.attr('x', Math.round(rx * c.x)).attr('y', Math.round(ry * c.y)).attr('ratio', rx);
			$pimg2.css({
				width: Math.round(rx * boundx) + 'px',
				height: Math.round(ry * boundy) + 'px',
				marginLeft: '-' + Math.round(rx * c.x) + 'px',
				marginTop: '-' + Math.round(ry * c.y) + 'px'
			});
			$pimg2.attr('x', Math.round(rx * c.x)).attr('y', Math.round(ry * c.y)).attr('ratio', rx);
		}
	};
	// 上传为临时文件
	$('#uploadImage_ui').upfile({
		sid: frmMain.sid.value,
		appId: appId,
		groupValue: groupValue,
		fileValue: fileValue,
		repositoryName: "!photo-",
		filesToFilter: [["Images (*.jpg; *.jpeg; *.gif; *.png;)", "*.jpg; *.jpeg; *.gif; *.png; "]],
		done: function (e, data) {
			if (data['result']['data']['result'] == 'ok') {
				var url = data['result']['data']['data']['attrs']['url'] + '&t=' + new Date().getTime();
				jcrop_api.setImage(url);
				$('#userPhotoPreview_ui').attr('src', url);
				$('#userPhotoPreview2_ui').attr('src', url);
				// Use the API to get the real image size
				var w = data['result']['data']['data']['attrs']['width'];
				var h = data['result']['data']['data']['attrs']['height'];
				boundx = w;
				boundy = h;
				$pimg.css({
					width: w + 'px',
					height: h + 'px',
					marginLeft: '0',
					marginTop: '0'
				});
				$pimg.attr('x', 0).attr('y', 0).attr('ratio', 1);
				$pimg2.css({
					width: w + 'px',
					height: h + 'px',
					marginLeft: '0',
					marginTop: '0'
				});
				$pimg2.attr('x', 0).attr('y', 0).attr('ratio', 1);
				srcFileName = data['result']['data']['data']['attrs']['fileName'];
				// 启用裁切按钮
				$('#crop_ui').removeAttr('disabled').removeClass('gray');
				// 点击剪裁图片，会对图片进行剪裁并保存
				$("#crop_ui").unbind('click').click(function () {
					cutImage();
				});
			} else {
				$.simpleAlert(data['result']['data']['msg'], data['result']['data']['result'], 2000);
			}
		}
	});
	
	// 裁切头像
	function cutImage() {
		var widgetSize = jcrop_api.tellScaled();
		var size = jcrop_api.getWidgetSize();
//		    var x = $pimg.attr('x') == undefined ? 0 : $pimg.attr('x');
//		    var y = $pimg.attr('y') == undefined ? 0 : $pimg.attr('y');
		var ratio = $pimg.attr('ratio') == undefined ? 1 : $pimg.attr('ratio');
		var showWidth = Math.round(size[0]) == undefined ? 120 : Math.round(size[0]);
		var showHeight = Math.round(size[1]) == undefined ? 150 : Math.round(size[1]);
		var url = './jd?sid=' + frmMain.sid.value + '&cmd=CLIENT_PICTURE_CUT';
		if (widgetSize.w == 0 || widgetSize.h == 0) {
			$.simpleAlert("请裁切图片", 'info', 2000);
			return;
		}
		awsui.ajax.post(url, {
				srcFileName: srcFileName,
				descFileName: destFileName,
				appId: appId,
				groupValue: groupValue,
				fileValue: fileValue,
				repositoryName: '!photo-',
				x: Math.round(widgetSize.x),
				y: Math.round(widgetSize.y),
				w: Math.round(widgetSize.w),
				h: Math.round(widgetSize.h),
				showWidth: showWidth,
				showHeight: showHeight,
				ratio: ratio
			},
			function (ro) {
				if (ro.result == "ok") {
					var url = ro['data']['url'] + '&t=' + new Date().getTime();
					$.simpleAlert("保存成功", 'ok');
//		                if(boName != ""){
//		                	parent.$("."+boName+"_"+boItemName+"_"+groupValue).attr('src', url);
//		                }else{
//		                }
					if (boName && rowIndx) { // ajax子表
						var grid = parent.AWSGrid.getGrid(boName);
						var td = grid.awsGrid("getCell", {rowIndxPage: rowIndx, dataIndx: boItemName});
						td.find("img").attr('src', url);
					} else {
						parent.$('#' + boItemName + '_URL>img').attr('src', url);
						parent.$('#' + boItemName).val(destFileName);
					}
				} else {
					$.simpleAlert(ro.msg, 'warning');
				}
			}, 'json');
	}
	
	// 关闭窗口
	$("#closeUserPortrait").click(function () {
		parent.FrmDialog.close();
	});
	// ------------------ 图像上传处理 End -------------------------------
});