/**
 * add by zhangmeng 2013-12-10 CC工具条
 */
// ---------------------------列表框架-------------------------------------------------------------
/**
 * save data
 */
var ignorePropList = "id,appId,type,name,group,desc,debug,managed";

function checkInput(ids, names) {
	for (var i = 0; i < ids.length; i++) {
		var id = ids[i];
		id = id.replace(/\./g, "\\.");
		var v = $("#" + id).val();
		if (v == null || v.length == 0) {
			$.simpleAlert("[" + names[i] + "]" + "不允许为空", "info", 1500, {
				model : true
			});
			return false;
		}
	}
	return true;
}

function saveCC(win, callback){
	if (win.isValid && !win.isValid()) {
		return false;
	}
	
	var profile = win.getProfile();
	if (profile == null || profile == '' || profile === false) {
		return false;
	}
	
	var id = win.$("#id").val();
	var newTit = win.$("#name").val();
	awsui.ajax.request({
		url : './jd',
		loading : true,
		async : false,
		data : {
			sid : sid,
			cmd : 'CONSOLE_I_CC_DESIGN_SAVE',
			id : id,
			appId : win.$("#appId").val(),
			type : win.$("#type").val(),
			name : newTit,
			profile : profile,
			group : win.$("#group").val(),
			desc : win.$("#desc").val(),
			debug : win.$("#debug").prop("checked"),
			isManaged : win.$("#managed").prop("checked")
		},
		success : function(r) {
			if (callback) {
				callback(r);
			}
			ccTabs.setTitle(id, newTit);
		}
	});
}

function loadAppType() {
	awsui.ajax.request({
		url : './w',
		async : false,
		method : "POST",
		data : {
			sid : sid,
			cmd : 'CONSOLE_I_CC_GET_APPS',
			purpose : 'add'
		}
	});
	$("#menu-contextmenu").menu({
		target : $("#searchType")
	})
}

function getFormData(context, filter) {
	var inputs = context.find('input[type!=button][type!=reset][type!=submit][type!=image],select,textarea');
	var json = {};
	if (!inputs) {
		return json;
	}
	for (var i = inputs.length - 1; i >= 0; i--) {
		var input = $(inputs[i]);
		var type = input.attr('type');
		if (type) {
			type = type.toLowerCase();
		}
		if (input.length == 0) {
			continue;
		}
		var tagName = input.get(0).tagName;
		var id = input.attr('id');
		var name = input.attr('name');
		var value = "";
		if (filter != null && ("," + filter + ",").indexOf("," + name + ",") != -1) {
			continue;
		}
		if (tagName == 'INPUT' && type) {
			switch (type) {
			case 'checkbox':
				jQuery("input[name='" + name + "']")
						.each(
								function(index, element) {
									var separator = $(element)
											.attr("separator");
									if (separator == undefined) {
										separator = ",";
									}
									if ($(element).attr("stype") != undefined
											&& $(element).attr("stype") == "int") {
										if ($(element).prop("checked") == true) {
											value += "1";
										} else {
											value += "0";
										}
										value += separator;
									} else if ($(element).attr("stype") != undefined
											&& $(element).attr("stype") == "boolean") {
										if ($(element).prop("checked") == true) {
											value += "true";
										} else {
											value += "false";
										}
										value += separator;
									} else if ($(element).attr("stype") != undefined
											&& $(element).attr("stype") == "custom") {
										var customval = $(element).attr(
												"customval");
										if (customval) {
											var temp = customval.split("|");
											if (temp.length == 2) {
												if ($(element).prop("checked") == true) {
													value += temp[0];
												} else {
													value += temp[1];
												}
												value += separator;
											}
										}
									} else {
										if ($(element).prop("checked") == true) {
											value += $(element).val()
													+ separator;
										}
									}
								});
				if (value.length > 0) {
					value = value.substring(0, value.length - 1);
				}
				break;
			case 'radio':
				jQuery("input[name='" + name + "']").each(
						function(index, element) {
							if ($(element).prop("checked") == true) {
								value += $(element).val();
							}
						});
				break;
			default:
				value = input.val();
			}
		} else {
			// 非input输入标签，如：select,textarea
			value = input.val();
		}
		if (value == "undefined") {
			value = "";
		}
		json[name || id] = value;
	}
	return json;
}

//展开,隐藏div
function showtab(tab,img){
	var tabObj = $("#"+tab);
	var imgObj = $("#"+img);
	if(tabObj.is(":hidden")){
		tabObj.show();    //如果元素为隐藏,则将它显现
		imgObj.attr("src","../apps/_bpm.platform/img/integration/cc_show.png");
	}else{
		tabObj.hide();     //如果元素为显现,则将其隐藏
		imgObj.attr("src","../apps/_bpm.platform/img/integration/cc_hide.png");
	}
}