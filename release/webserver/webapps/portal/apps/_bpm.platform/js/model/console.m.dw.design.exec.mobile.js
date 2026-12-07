$(() => {
	DWDesigner.preview.init();
})
Object.assign(DWDesigner, {
	vueMounted() {
	
	},
	refreshGrid() {
		$(".awsui-dw-filter.tabS,.awsui-dw-filter.tabS i").off("tap");
	},
	preview: {
		init() {
			this.initBackground();
			$("body").css("overflow","auto");
			$("body").css("height","calc(100% - 73px)");
			$("#gridBackCanvas").css("min-height",667 + 67 +"px");
			this.changeSize();
			let that = this;
			$("#mobile-preview-px-x, #mobile-preview-px-y").on("input", function () {
				try {
					let px = parseInt($(this).val());
					if(isNaN(px)){
						px = "";
						return;
					}
					$(this).val(px);
					if (px > 200) {
						that.changeSize();
						$(this).css("border-color","");
					}else{
						$(this).css("border-color","red");
					}
				} catch (e) {
				}
			});
			$("#DW-design-frame").append($("#refershDiv"));
			var url = $doExec("getSetingParam").mobileUrl;
			if(url != "" && url != null){
				url = url.replace(/\\$/,"") + "/r/w";
			}else{
				url = window.location.href.substring(0, window.location.href.indexOf("/w") + 2);
			}
			url += "?sid="+sessionId+"&cmd=CLIENT_DW_PORTAL&processGroupId="+processGroupId+"&appId="+$("#appId").val()+"&dwViewId="+dwViewId;
			$(".mobile-preview-right").popBox({
				content:
				`<div id="mobile-preview-qcode-div">
					<div id="mobile-preview-qcode"></div>
					<div class="mobile-preview-qcode-title">扫码测试</div>
					<div class="mobile-preview-qcode-text">请保持您的移动设备与服务器间的<br>网络可正常连接</div>
				</div>`,
				position:'bottom-left',
				callback:function(item){
					$("#mobile-preview-qcode").click(()=>{window.open(url)})
					$("#mobile-preview-qcode").qrcode({
						render : "canvas",    //设置渲染方式
						text :url,    //扫描二维码后显示的内容,可以直接填一个网址，扫描二维码后自动跳向该链接
						width : 150,               //二维码的宽度,string/number
						height : 150              //二维码的高度，string/number
					});
				}
			});
		},
		initBackground(){
			$("body").append("<div id=\"gridBackCanvas\"  ></div>");
			return;
			$("body").append("<canvas id=\"gridBackCanvas\" width=\"2500\" height=\"2500\"></canvas>");
			var canvas = document.getElementById('gridBackCanvas');
			context = canvas.getContext('2d');
			function drawGrid(color, stepx, stepy) {
				context.save()
				context.fillStyle = 'white';
				console.log(context);
				context.fillRect(0, 0, context.canvas.width, context.canvas.height);
				context.lineWidth = 0.5;
				context.strokeStyle = color;
				for (var i = stepx; i < context.canvas.width; i += stepx) {
					context.beginPath();
					context.moveTo(i, 0);
					context.lineTo(i, context.canvas.height);
					context.closePath();
					context.stroke();
				}
				for (var j = stepy; j < context.canvas.height; j += stepy) {
					context.beginPath();
					context.moveTo(0, j);
					context.lineTo(context.canvas.width, j);
					context.closePath();
					context.stroke();
				}
				context.restore();
			}
			drawGrid('#ccc', 20, 20);
		},
		changeSize(obj) {
			let isH = $("#mobile-preview-isH-btn").attr("data") == "h";
			let xy = $("#mobile-preview-phone-btn").val(), x = 100, y = 100;
			let $x = $("#mobile-preview-px-x");
			let $y = $("#mobile-preview-px-y");
			if (xy != "read") {
				xy = xy.split("~")
				x = isH ? xy[1] : xy[0], y = isH ? xy[0] : xy[1];
				$x.prop("readonly", true);
				$y.prop("readonly", true);
				$x.css("border", "none");
				$y.css("border", "none");
			} else {
				x = $x.val(), y = $y.val();
				$x.prop("readonly", false);
				$y.prop("readonly", false);
				$x.css("border", "");
				$y.css("border", "");
			}
			$x.val(x);
			$y.val(y);
			this.changeTo(x, y);
		},
		changeTo(x, y) {
			$("#DW-design-frame").css({
				width: x,
				height: y
			})
			$("#gridBackCanvas").css("min-height",parseInt(y) + 67 +"px");
		},
		changeH(){
			let $h = $("#mobile-preview-isH-btn"),h = $h.attr("data");
			h = h == "h" ? "v" : "h";
			// if(h == "h"){
			// 	$h.parent().css("transform","rotate(-90deg)");
			// }else{
			// 	$h.parent().css("transform","rotate(0deg)");
			// }
			$h.attr("data",h);
			this.changeSize();
		}
	}
});