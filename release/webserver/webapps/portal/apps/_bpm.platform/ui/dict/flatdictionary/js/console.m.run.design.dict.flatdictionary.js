/**
 * UI平板数据字典 运行
 * @author zhangmeng
 */
var group1ValueCB;
$(document).ready(function() {
	if (fuzzySearch == 1) {
		group1ValueCB = $("#group1Value").combobox({//支持检索
			multiple : false,
			source : fuzzySearchResult,
			listHeight : 250,
			width:'100%',
			select : function(val, v) {
				var group1Value = v.value;
				//
				awsui.ajax.request({
					url : './w',
					method : 'POST',
					data : {
						sid : frmMain.sid.value,
						cmd : 'CLIENT_UI_FLATDICTIONARY_CHANGE',
						config : escape(awsui.encode(config)),
						boItemName : frmMain.targetBoItemName.value,
						grid : '',
						group1Value : group1Value,
						boItemValue : frmMain.boItemValue.value
					},
					success : function(val) {
						$("#groupList").html("");
						$("#groupList").html(val);
					}
				});
			}
		});
	}
});
//回填字段 val回填字段值
function selectValue(obj, val) {
	var boItemDefName = config.boItemDefName;
	if(config.mapping.isFullPath === true){//回填全路径
		if(config.display.source2 == ""){//两层
			val = $(obj).siblings("legend").text() + config.mapping.fullPathDelimiter + val;
		}else{//三层
			val = group1ValueCB.getValue() + config.mapping.fullPathDelimiter + $(obj).siblings("legend").text() + config.mapping.fullPathDelimiter + val;
		}
	}
	
	var targetName = frmMain.targetBoItemName.value;
	parent.document.getElementById(targetName).value = val;
	parent.document.getElementById(targetName + "_DISPLAY").value = obj.innerText;
	if (parent.executeDynamicRule) {
		parent.executeDynamicRule(targetName, val);
	}
	var isMobile = parent.$("#isMobile").val();
	if (isMobile == true || isMobile == "true") {
		var f = getFiled();
		parent.$('#' + f + '_div').hide();
		parent.$('#aws-form-container').show();
	} else {
		if (config.isGrid) {
			var json = {};
			json[boItemDefName] = val;
			json[boItemDefName + "_DISPLAYVALUE"] = obj.innerText;
			var boItemDefName = config.title;
			parent["flatRowdata"](json, config);// 调用在grid的editor那注册的函数进行赋值
		}
		try {
			parent.FrmDialog.close();
			parent.$("#popbox_" + targetName).popbox("close");
		} catch (e) {
		}
	}
}

function getFiled() {
	var id = parent.$("iframe[id$='_ifm']").attr("id");
	if (id.indexOf("_ifm") > -1) {
		id = id.substring(0, id.indexOf("_ifm"));
	}
	return id;
}

//普通下拉框 检索
function group1Change() {
	awsui.ajax.request({
		url : './w',
		method : 'POST',
		data : {
			sid : frmMain.sid.value,
			cmd : 'CLIENT_UI_FLATDICTIONARY_CHANGE',
			config : escape(awsui.encode(config)),
			boItemName : frmMain.targetBoItemName.value,
			grid : '',
			group1Value : frmMain.group1Value.value,
			boItemValue : frmMain.boItemValue.value
		},
		success : function(val) {
			$("#groupList").html("");
			$("#groupList").html(val);
		}
	});
}
