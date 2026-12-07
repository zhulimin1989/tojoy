var isDistWithAppSB;
$(document).ready(function () {
	$("#designframe").css("height", ($(window).height() - $(".template-toolbar-nav").height()) + "px");
	$(".showdesigntemplatelinkbtn").off("click").on("click", function () {
		showTemplateLinkDlg();
	});
	$(".edittemplatebtn").off("click").on("click", function () {
		var rowid = templateId;
		showEditTemplateDlg(rowid);
	});
	$(".design-template-add-cw-icon").off("click").on("click", function () {
		var rowid = templateId;
		var cwId = getUUID();
		var cwSubId = getUUID();
		document.getElementById("designframe").contentWindow.showAddCwDlg(cwId, cwSubId);
	});
	$(".design-preview-btn").off("click").on("click", function () {
		var url = "./w?sid=" + sid + "&cmd=com.actionsoft.apps.addons.xpages_template_preview_page&id=" + templateId;
		window.open(url);
	});
	$(".design-export-btn").off("click").on("click", function () {
		var appId = "com.actionsoft.apps.addons.xpages";
		var params = {
			'repositoryName': '!myfile',
			'groupValue': 'tmp',
			'fileValue': templateId,
			'fileName': templateId + '.json',
			'appId': appId
		};
		window.location.href = './df?sid=' + sid + '&' + $.param(params);
	});
	$(".design-othersave-btn").off("click").on("click", function () {
		var rowid = templateId;
		showOtherSaveTemplateDlg(rowid);
	});
	$(".skins-show").find(".bg").off("click").on("click", function () {
		$(this).siblings().removeClass("active");
		$(this).addClass("active");
	});
	/*
	   //AT公式
	   $(".awsui-at").atFormula({
		   sid: sid
	   });
	   */
	
	//模板随应用分发
	isDistWithAppSB = $("#isDistWithApp").switchButton(
		{
			swwidth: 60,
			ontext: 是,
			offtext: 否,
			change: function () {
				if ($("#isDistWithApp").prop("checked")) {
					$("#relationAppRequired").show();
				} else {
					$("#relationAppRequired").hide();
				}
			}
		}
	);
	$("#relationApp").select2({data: apps});
});


function showTemplateLinkDlg(id) {
	var url = "./w?sid=@sid&cmd=com.actionsoft.apps.addons.xpages_home&id=" + templateId;
	$("#templateLinkValue").val(url);
	$("#template-link-view-dlg").dialog({
		title: 模板链接, model: true, draggable: true, width: 700, height: 130,
		buttons: [{
			text: 复制URL, cls: "blue copylinkbtn", handler: function () {
				//处理复制
				try {
					var clip = new ZeroClipboard($('.copylinkbtn'));
					clip.setText($("#templateLinkValue").val());
					clip.on("copy", function (e) {
						$.simpleAlert(复制成功, 'ok');
					});
					clip.on('error', function (event) {
						$.simpleAlert(您的浏览器无法复制该链接请手动复制, 'warning');
						ZeroClipboard.destroy();
					});
				} catch (e) {
				}
			}
		}, {
			text: 关闭, handler: function () {
				$("#template-link-view-dlg").dialog("close");
			}
		}
		]
	});
	$(".awsui-dialog .dlg-content").css("margin", "0px");
	$(".awsui-dialog .dlg-content").css("border", "none");
	$(".awsui-dialog .dlg-title").css("margin-bottom", "5px");
	//处理复制
	if (myBrowser() == "IE") {
		$(".copylinkbtn").click(function () {
			var t = document.getElementById("templateLinkValue");
			t.select();
			window.clipboardData.setData('text', t.createTextRange().text);
			$.simpleAlert(复制成功, 'ok');
		});
	} else {
		 
	}
}
 
 