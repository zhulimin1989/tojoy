var titles = parent.uiTitles;
var uiIds = parent.uiIds;
var boDataSelectSource = parent.boDataSelectSource;
$(document).ready(function () {
    initSelect();
    initHtml();
	try {
		if (parent.isReadOnlyAppAuth) {
			$("select").attr('disabled', 'disabled');
			$(".addBtn,.deleteBtn").remove();
		}
	} catch (e) {
	}

});

function initSelect() {//初始化下拉列表 随时更新数据
    var opt5 = {
        width: 600,
        multiple: true,
        closeOnSelect: false,
		placeholder: 请选择 + "...",
		data: boDataSelectSource,
		showBOFieldName: true
    };
	$('#itemSel').boMetadataSelect(opt5);
}


function initHtml() {
	if (parent.hiddenFields != '') {
		var uiicon = parent.UIIcon;
		$("#hiddenContent").html('');
		var html = "";
		var fieldArr = parent.hiddenFields.split(',');
		for (var i in fieldArr) {
			var name = fieldArr[i];
			var label = titles[name] + "(" + name + ")";
			if (name != '') {
				var img = "";
				for (var i = 0; i < uiicon.length; i++) {
					if (uiicon[i]["name"] == name) {
						var item = uiicon[i];
						var iconFontCode = item.iconFontCode
						if (iconFontCode.indexOf("&#") == 0) {
							img = "<i class=\"awsui-iconfont field-icon\">" + iconFontCode + "</i>";
						} else if (iconFontCode != "") {
							img = "<img class=\"field-icon\" src='" + iconFontCode + "'></img>";
						}
						break;
					}
				}
				var html = '<div class="hiddenitem" field="' + name + '">' + img + '<span class="labeltitle">' + label + '</span><span class="deleteBtn" onclick="removeHidden(this,\'' + name + '\',\'' + uiIds[name] + '\');return false;"><img src="../commons/img/delete1_16.png"></span></div>';
				$("#hiddenContent").append(html);
			}
		}
	}
}

//添加隐藏字段操作
function addHiddenUI() {
	var data = $("#itemSel").select2("data");
	if (data != null && data.length > 0) {
		for (var i = 0; i < data.length; i++) {
			var da = data[i];
			var name = da.id;
			var id = uiIds[name];
            var labelq = titles[name] + "(" + name + ")";
			if ($("#hiddenContent .hiddenitem[field=" + name + "]").length == 0) {
				var label = titles[name] + "(" + name + ")";
				var img = "";
				var iconFontCode = da.iconFontCode
				if (iconFontCode.indexOf("&#") == 0) {
					img = "<i class=\"awsui-iconfont field-icon\">" + iconFontCode + "</i>";
				} else if (iconFontCode != "") {
					img = "<img class=\"field-icon\" src='" + iconFontCode + "'></img>";
				}
				var html = '<div class="hiddenitem" field="' + name + '">' + img + '<span class="labeltitle">' + label + '</span><span class="deleteBtn" onclick="removeHidden(this,\'' + name + '\',\'' + id + '\');return false;"><img src="../commons/img/delete1_16.png"></span></div>';
				$("#hiddenContent").append(html);
			}
            for (var m = 0; m < boDataSelectSource.length; m++) {
                var obj = boDataSelectSource[m];
                if (obj.id == name) {
                    obj.disabled = true;
                    break;
                }
            }
		}
		$("#itemSel").val('').trigger("change");
        $("#itemSel").empty();
        initSelect();
    }
}

//移除隐藏字段操作
function removeHidden(obj, uititle, id) {
	var arr = parent.hiddenFields.split(',');
	for (var i = 0; i < arr.length; i++) {
		if (arr[i] != '' && arr[i] == uititle) {
			parent.removeHiddenFields += uititle + ',';
		}
	}
	$(obj).parent().remove();
    for (var m = 0; m < boDataSelectSource.length; m++) {
        var obj = boDataSelectSource[m];
        if (obj.id == uititle) {
            obj.disabled = false;
            break;
        }
    }
    $("#itemSel").empty();
    initSelect();
}
