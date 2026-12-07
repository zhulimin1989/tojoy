/**
 * 属性页面的公共方法
 * @author zhanghf
 */

jQuery(document).ready(function() {
	//处理隐形网关的选择列表是否可用
	try {
		if (parent.node.inLinkers.length<2) {
			jQuery("#incomingGatewayTypeSelect").attr("disabled", "disabled");
		}
	} catch(e) {	
	}
	try {
		if (parent.node.outLinkers.length<2) {
			jQuery("#branchGatewayTypeSelect").attr("disabled", "disabled");
		}
	} catch(e) {	
	}
});
