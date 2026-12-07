const DWExtend = {
	isShowUpdate: (instance) => {
		return true;
	},
	msg: `<div style="font-size:13px;color:#5c7ca9;padding-top:4px;padding-bottom:2px;">本次视图模型更新有以下优化：</div>
<div style="padding-bottom: 10px;line-height: 20px;color:#505458;font-size:12px;">1.交互体验的升级，更高效，更便捷<br>
2.提示更加友好<br>
3.更前沿的技术语言<br>
4.界面风格清晰更易用<br></div>
<div style="font-size:13px;color:#5c7ca9;padding-top:4px;padding-bottom:2px;">以下暂不支持：</div>
<div style="padding-bottom: 10px;line-height: 20px;color:#505458;font-size:12px;">引入外部JS或CSS、显示规则自定义事件、修改规则自定义事件、事件中的Java格式化界面元素</div>

<div style="font-size:13px;color:#5c7ca9;padding-top:4px;padding-bottom:2px;">以下需要使用新版重新配置：</div>
<div style="padding-bottom: 10px;line-height: 20px;color:#505458;font-size:12px;">脚本、点击规则自定义事件、导航树JS事件、按钮自定义事件<br>
交互模式（包括移动端）中的列表、时间轴、卡片模板</div>
<div style="font-size:13px;color:#5c7ca9;padding-top:4px;padding-bottom:2px;">升级提示：</div>
<div style="padding-bottom: 10px;line-height: 20px;color:#505458;font-size:12px;">1.如果视图配置过于复杂可以进行另存为操作，用于备份<br>
2.升级后，点保存配置生效<br>
3.旧版本将停止维护，不再增加新功能</div>`,
	update: (instance) => {
		instance.$confirm(DWExtend.msg, "升级到新版", {
			confirmButtonText: "升级",
			cancelButtonText: "取消",
			showClose: false,
			dangerouslyUseHTMLString: true, //为true，message就会被当作HTML片段处理。
			distinguishCancelAndClose: true,
			closeOnClickModal: false
		}).then(() => {
			const {appId, processGroupId} = instance.dwSetting;
			const sid = instance.$store.state.sessionId;
			let url = "./w?sid=" + sid;
			url += "&cmd=CONSOLE_M_DW_DESIGNER_CONFIG_OPEN";
			url += "&appId=" + appId;
			url += "&processGroupId=" + processGroupId;
			url += "&toUpdate=true";
			try {
				window.location.replace(url);
			} catch (e) {
				try {
					window.location.replace(url);
				} catch (e) {
					try {
						window.location.href = url;
					} catch (e) {
//
					}
				}
			}
		}).catch(() => {
		});
	}
}