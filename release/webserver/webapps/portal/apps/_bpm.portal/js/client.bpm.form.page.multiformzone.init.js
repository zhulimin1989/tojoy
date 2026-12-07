/*!
 * =====================================================
 * AWS多表单运行时初始化文件，提供表单自定义多表单样式的机制
 * v1.0 (http://www.actionsoft.com.cn)
 * =====================================================
 */
$(function () {
	if (window.multiFormZoneMenuCustom) {
		window.multiFormZoneMenuCustom.init();
	} else {
		if (window.multiFormZoneMenuBar && multiFormZoneMenuBar.init) {
			multiFormZoneMenuBar.init(document.getElementById("multiFormZoneMenuBar"));
		}
	}
});
