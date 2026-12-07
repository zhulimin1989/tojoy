// ------------------ 图像上传处理 Start -------------------------------   
$(document).ready(function() {
	// Grab some information about the preview pane
    $preview = $('#preview-pane'), $pcnt = $('#preview-pane .preview-container'), $pimg = $('#preview-pane .preview-container img'), xsize = $pcnt.width(), ysize = $pcnt.height();
    $pcnt2 = $('#preview-pane .preview-container2'), $pimg2 = $('#preview-pane .preview-container2 img');
	$('#userPhotoImage,#userPhotoPreview,#userPhotoPreview2').attr('src', "../apps/com.actionsoft.apps.entaddress/img/defalut-portrait.png");//初始化头像
    // 禁用裁切按钮
    $('#crop').attr('disabled', 'disabled').addClass('gray');
    $("#crop").unbind('click');
    $('#userPhotoImage').Jcrop({
        onChange : updatePreview,
        onSelect : updatePreview,
        aspectRatio : 1,
        boxWidth: 200,
        boxHeight: 200
    }, function() {
        // Use the API to get the real image size
        var bounds = this.getBounds();
        boundx = bounds[0];
        boundy = bounds[1];
        // Store the API in the jcrop_api variable
        jcrop_api = this;
        // Move the preview into the jcrop container for css positioning
       // $preview.appendTo(jcrop_api.ui.holder);
       // $('#jcrop-botton').appendTo(jcrop_api.ui.holder);
    });
	// 初始化剪裁控件
	function updatePreview(c) {
	    if (parseInt(c.w) > 0) {
	        var rx = xsize / c.w;
	        var ry = ysize / c.h;
	        $pimg.css({
	            width : Math.round(rx * boundx) + 'px',
	            height : Math.round(ry * boundy) + 'px',
	            marginLeft : '-' + Math.round(rx * c.x) + 'px',
	            marginTop : '-' + Math.round(ry * c.y) + 'px'
	        });
	        $pimg.attr('x', Math.round(rx * c.x)).attr('y', Math.round(ry * c.y)).attr('ratio', rx);
	        
	        $pimg2.css({
                width : Math.round(rx * boundx) + 'px',
                height : Math.round(ry * boundy) + 'px',
                marginLeft : '-' + Math.round(rx * c.x) + 'px',
                marginTop : '-' + Math.round(ry * c.y) + 'px'
            });
            $pimg2.attr('x', Math.round(rx * c.x)).attr('y', Math.round(ry * c.y)).attr('ratio', rx);
	    }
	};
	// 关闭上传图片窗口
	$('#closeUserPortrait').click(function(e) {
		$('#uploadUserPortraitDailog').dialog('close');
		$('#unitAddressMessage-dlg').show();
		e.stopPropagation();	// 阻止事件冒泡
	});
});
// 初始化剪裁控件
// Create variables (in this scope) to hold the API and image size
var jcrop_api, boundx, boundy,
// Grab some information about the preview pane
$preview, $pcnt, $pimg, xsize, ysize;
// 初始化upload组件
function openUploadLogoDialog(uid, uniqueId, logo) {
	$('#unitAddressMessage-dlg').hide();
    $('#uploadUserPortraitDailog').dialog({// 打开Dialog
	   // title: "上传头像", 
	    draggable: false,
	    onClose:function(){
		    $('#unitAddressMessage-dlg').show();
			return true;
	    }
    });
    if(logo == '') {
		logo = "../apps/com.actionsoft.apps.entaddress/img/defalut-portrait.png";
        $('.userimgdiv').css("border",'1px dashed rgb(137, 137, 137)');
        // 禁用裁切按钮
        $('#crop').attr('disabled', 'disabled').addClass('gray');
        $('#crop').css("height","22px");
        $('#crop').css("line-height","22px");
        $("#crop").unbind('click');
    } else {
        // 点击剪裁图片，会对图片进行剪裁并保存// 打开Dialog
        $("#crop").unbind('click').click(function(){
            cutImage(uid);
        });
    }
    changeImage(logo);
    // DC相关参数
    var groupValue = uid;
    var fileValue = uniqueId;
    var fileName = '';
    // 上传为临时文件
    $('#uploadImage').upfile({
        sid: sid,
        appId: sysAppId,
        groupValue: uid,
        fileValue: uniqueId,
        repositoryName : "!photo-",
		filesToFilter: [["Images (*.jpg; *.jpeg; *.gif; *.png;)", "*.jpg; *.jpeg; *.gif; *.png; "]],
        done : function(e, data) {
            if (data['result']['data']['result'] == 'ok') {
                var url = data['result']['data']['data']['attrs']['url'] + '&t=' + new Date().getTime();
                changeImage(url);
                // 启用裁切按钮
                $('#crop').removeAttr('disabled').removeClass('gray');
                // 点击剪裁图片，会对图片进行剪裁并保存
                $("#crop").unbind('click').click(function(){
                    cutImage(uid);
                });
            } else {
                $.simpleAlert(data['result']['data']['msg'], data['result']['data']['result']);
            }
        }
    });
 }
// 更换图片
function changeImage(imageURL) {
    jcrop_api.setImage(imageURL, function(obj) {
        // Use the API to get the real image size
        var bounds = jcrop_api.getBounds();
        boundx = bounds[0];
        boundy = bounds[1];
        $pimg.css({
            width : boundx + 'px',
            height : boundy + 'px',
            marginLeft : '0',
            marginTop : '0'
        });
        $pimg.attr('x', 0).attr('y', 0).attr('ratio', 1);
        $pimg2.attr('x', 0).attr('y', 0).attr('ratio', 1);
        $('#userPhotoPreview').attr('src', imageURL);
        $('#userPhotoPreview2').attr('src', imageURL);
    });
}
// 裁切头像
function cutImage(uid) {
    var widgetSize = jcrop_api.tellScaled();
    var x = $pimg.attr('x') == undefined ? 0 : $pimg.attr('x');
    var y = $pimg.attr('y') == undefined ? 0 : $pimg.attr('y');
    var ratio = $pimg.attr('ratio') == undefined ? 1 : $pimg.attr('ratio');
    var url = './jd?sid='+sid+'&cmd=CLIENT_ORG_USER_PHOTO_CUT';
    awsui.ajax.post(url, {uid: uid, x: x, y: y, w: 120, h: 120, ratio: ratio}, 
        function(responseObject){
            var url = responseObject['data']['url'] + '&t=' + new Date().getTime();
			$.simpleAlert(头像保存成功, 'ok');
			$("#userPhotoImage").attr("src", url);
			$("#userPicture").attr("src", url);
			$('#historyRecordsContainer').children().first().attr('src', url);
    }, 'json');
}
// ------------------ 图像上传处理 End -------------------------------   