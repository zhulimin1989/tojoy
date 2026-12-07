var itemNameTag = false;
var initSearchDemo = false;
$(function () {
	var isMobile = parent.$("#isMobile").val();
	$(".name_del").on("click", function () {
		$("#search_name_val").html('');
		$("#aws-sidebar-zone-searchDiv").hide();
		$.mask("close");
	});
	
	$(".search_condition_title").on('click',function () {
		if(!initSearchDemo){
			var initHtml = $("#initHideSelectFields").html();
			$(".select_field").html("");
			$(".select_field").html(initHtml);
		}
		$("#edit_cancel").trigger('click');
		$(".select_fields").find('#heightChild').find("#queryName").val("");
		if($(".select_fields").is(":hidden")){
			$(".select_fields").show();
			$("#title_right_tag").html("&#xe718;");
			
		}else {
			$(".edit_select_field").find("select").select2();
			$(".select_fields").hide();
			$("#title_right_tag").html("&#xe623;");
		}
		var conditionHeight = $("#searchTip").height() - $("#searchConditions").height();
		$("#searchViews").height(conditionHeight);
		$("#custom_private").height(conditionHeight - 50);
		if(isMobile == 'true'){
			var opt = {
				width : 145
			};
			$(".select_field").find("select").select2(opt);
		}
	});
	
	$(".save").click(function () {
		saveCondition();
		initSearchDemo = false;
	});
	$(".cancel").click(function () {
		$(".select_fields").hide();
		$("#custom_private").height("auto");
	});
	$("#closeDiv").click(function () {
		$("#aws-sidebar-zone-searchDiv").hide();
		$.mask("close");
	});
	if(shared){
		//点击案例编辑
		window.initConditionOp();
	}else {
		$(".condition_group_mobile").find(".condition_edit_del").css("visibility","hidden");
	}
});
window.initConditionOp = function () {
	$(".condition_edit_mobile").off('click').on('click', function () {
		$(".select_fields").hide();
		//$("#custom_private").height(270);
		var maxHeight = $("#searchDiv").height() - ($("#searchConditions").height()) - 95;
		$("#custom_private").css('max-height', maxHeight + "px");
		$("#custom_private").css('height', maxHeight + "px");
		$("#title_right_tag").html("&#xe623;");
		var id = $(this).attr('id');
		var val = $(this).attr('value');
		var isDict = $("#isDict").val();
		xmlToolMobile.editCondition(id, val, isDict);
	});
	$("#custom_private").find(".condition_del").off('click').on("click", function () {
		$(this).parent().fadeOut(function () {
			var id = $(this).parent().parent().attr("id");
			removeGroup(id);
			$(this).parent().parent().remove();
			//$("#custom_private").find(".condition_group");
		});
	});
}
function closeConItem() {
	$(".select_fields").find("#heightChild").find("#queryName").val("");
	$(".select_fields").hide();
	$("#title_right_tag").html("&#xe623;");
	var maxHeight = $("#searchDiv").height() - ($("#searchConditions").height()) - 95;
	$("#custom_private").css('max-height',maxHeight+"px");
}
function condelSH() {
	var isMobile = parent.$ ? parent.$("#isMobile").val() : false;
	if(isMobile != "true" || isMobile != true){
		//鼠标滑到查询条件上展示删除
		$(".select_field_con").mouseover(function(){
			$(this).find(".select_field_con_del").css("visibility","visible");
		});
		$(".select_field_con").mouseout(function(){
			$(this).find(".select_field_con_del").css("visibility","hidden");
		});
	}else{
	
	}
}

var xmlToolMobile = {
	editCondition :function (id,val,isDict) {
		awsui.ajax.request({
			url: './w',
			method: 'POST',
			dataType: 'json',
			async:false,
			data: {
				sid: frmMain.sid.value,
				cmd: 'CLIENT_UI_XMLDICT_GET_CONDITION',
				uuId: id,
				appId: frmMain.appId.value,
				dictName: frmMain.xmlFile.value,
				boId: frmMain.boId.value,
				isDict: isDict
			},
			success: function (r) {
				var edithtml = r.data;
				$(".condition_edit_item").each(function () {
					var target_id = $(this).attr("id");
					if(id == target_id){
						$(this).html('');
						$(this).prev().hide();
						//添加一个标识
						$(this).addClass("editCurrent");
						//添加案例名称显示框
						var shareHtml = "<div id='heightChild' style='padding-bottom: 5px;'>";
						shareHtml+="<div>";
						shareHtml+="<div style='margin-left: 16px;' id='childView' class='save_act_tip'>";
						shareHtml+="<span class='required'></span>";
						shareHtml+="<input name='queryName' id='queryName' maxlength='25' type='text' class='awsui-input con_content_mobile_input' value='"+val+"' placeholder='"+查询方案名称+"' style='width: 93.4%;'>";
					
					/*<div id="share_check" style="width: 100%;padding-top: 10px;">
							<div style="float: left;font-size: 16px;"><I18N#共享></div>
						<div style="float: right;padding-right: 12px;"><input name='shareState' id="shareState" type='checkbox'/></div>
							</div>*/
						
						shareHtml+="<div id='share_check' style='width: 100%;padding-top: 10px;'><div style='float: left;font-size: 16px;padding-left: 2px;'>共享</div>";
						shareHtml+="<div style='float: right;padding-right: 12px;'><input name='shareStateEdit' id='shareStateEdit' type='checkbox'/></div>";
						//shareHtml+=共享;
						shareHtml+="</div>";
						shareHtml+="</div>";
						shareHtml+="</div>";
						shareHtml+="</div>";
						shareHtml+="<input hidden name='share' id='share'  type='checkbox' checked='checked'>";
						$(this).append(shareHtml);
						//展示滑块
						xmlToolMobile.changeShareState(r.share);
						$(this).append("<div class='edit_select_field' style='height: 115px;max-height: 115px;width: 100%;'>"+edithtml+"</div>");
						//编辑案例保存
						
						var addHtml ="<div>";
						addHtml +="<span id='addContionsEdit'><i style='font-size: 16px;padding-left: 13px;' class='awsui-iconfont'>&#58915;</i>&nbsp;添加条件</span>";
						addHtml +="<div style='float: right;padding-right: 14px;'>";
						addHtml +="<span id='edit_cancel' class='cancel condition_act save_act_tip' style='color:#727272;float: right;padding-left: 10px;font-size: 16px;'>取消</span>";
						addHtml +="<span id='edit_save' class='save condition_act' style='float: left;font-size: 16px;'>保存</span>";
						addHtml +="</div>";
						addHtml +="</div>";
						
						$(this).append(addHtml);
						var opt = {
							width : 145
						};
						$("select").select2(opt);
						$(this).parent().height(200);
						$(".awsui-checkbox").check();
						$("#addContionsEdit").click(function () {// 添加查询条件
							addCondionItem(false);
							return false;
						});
						//编辑保存
						$("#edit_save").click(function () {// 添加查询条件
							var isDict = $("#isDict").val();
							xmlToolMobile.saveEditCondition(isDict);
							//
							if (!itemNameTag) {
								$(".editCurrent").prev().find('.condition_name,.condition_name_mobile').html($(".editCurrent").find("#queryName").val());
								$(".editCurrent").prev().find('.condition_edit_mobile').value = $(".editCurrent").find("#queryName").val();
								$(".editCurrent").prev().show();
								$(".editCurrent").parent().height(30);
								$(".editCurrent").html('');
								$(".editCurrent").parent().css('background', '');
							}
						});
						//编辑取消
						$("#edit_cancel").click(function () {
							$(".editCurrent").prev().show();
							$(".editCurrent").parent().height(30);
							$(".editCurrent").html('');
							$(".editCurrent").parent().css('background', '');
						});
						//更改背景颜色
						$(".editCurrent").parent().css('background', '#fafafa');
						
					}else {
						$(this).html('');
						$(this).prev().show();
						$(this).removeClass('editCurrent');
						$(this).parent().height(30);
						$(this).parent().css('background', '');
					}
				})
			}
		});
		
	},
	saveEditCondition :function (isDict) {
		var data = {};
		itemNameTag = false;
		var conditionItem = [];
		var editItemArr = [];
		var conditionSize = $(".edit_select_field").find("div[name^='num']").length;
		if(conditionSize <= 0 ){
			$.simpleAlert("添加[" + 查询条件 + "]", "info");
			itemNameTag = true;
			return false;
		}
		//获取每个编号
		$(".edit_select_field").find("div[name^='num']").each(function (i,item) {
			var divName = $(item).attr("name");
			var nameIndex = divName.substring(3,divName.length);
			editItemArr.push(nameIndex);
		});
		for (var i = 0; i < conditionSize; i++) {
			var json = {};
			var isContinue = true;
			if ($(".edit_select_field").find("div[name='num" + editItemArr[i] + "']").is(":hidden")) {
				continue;
			}
			var v1 = $(".edit_select_field").find("#resourceSet" + editItemArr[i]).val();
			var v2 = $(".edit_select_field").find("#compareType" + editItemArr[i]).val();
			var v3 = $(".edit_select_field").find("#compareValue" + editItemArr[i]).val();
			if (v1 == "0") {
				$.simpleAlert("[" + 查询条件 + "]" + 不允许为空, "info");
				itemNameTag = true;
				return false;
			}
			if (v3 == "") {
				$.simpleAlert("[" + 值 + "]" + 不允许为空, "info");
				itemNameTag = true;
				return false;
			}
			if (checkSymbols(v3, false, false, false, true)) {
				itemNameTag = true;
				$.simpleAlert("[" + 值 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&;~`#<>$" + 等字符, "info", 2000);
				return;
			}
			json.field = v1;
			json.op = v2;
			json.value = v3;
			json.type = $("#compareValue" + i).attr("sqlType") || 'text';
			if (v1 != undefined) {
				conditionItem.push(json);
			}
		}
		var queryName = $(".condition_edit_item").find("#queryName").val();
		if (queryName == "") {
			$.simpleAlert("[" + 查询方案名称 + "]" + 不允许为空, "info");
			itemNameTag = true;
			return false;
		}
		if (checkSymbols(queryName)) {
			itemNameTag = true;
			$.simpleAlert("[" + 查询方案名称 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, "info", 2000);
			return;
		}
		data.conditions = awsui.encode(conditionItem);
		data.share = $(".condition_edit_item").find("#share").prop("checked");
		data.queryName = queryName;
		$(".editCurrent").find("#queryName").attr('value', queryName);
		$(".editCurrent").attr('value', queryName);
		$(".editCurrent").prev().find(".condition_edit_mobile").attr('value', queryName);
		var uuId = $(".editCurrent").attr("id");
		//var currentName = $(".current").html();
		if (uuId == undefined) {
			uuId = "";
		}
		/*if (queryName != currentName) {
			uuId = "";
		}*/
		awsui.ajax.request({
			url: './jd',
			async:false,
			method: 'POST',
			dataType: "JSON",
			data: {
				sid: frmMain.sid.value,
				cmd: 'CLIENT_UI_XMLDICT_SAVE_CONDITION',
				condition: awsui.encode(data),
				appId: frmMain.appId.value,
				uuId: uuId,
				dictName: frmMain.xmlFile.value,
				isDic: isDict
			},
			success: function (r) {
				if (r.result == "ok" && r.data.name != "") {
					//$("#custom_private").append(r.data.name);
					$(".condition_del").on("click", function () {
						$(this).parent().fadeOut(function () {
							var id = $(this).attr("id");
							removeGroup(id);
							$(this).remove();
						});
					});
					$("#custom_private").find(".condition_name").off("click").on("click", function () {
						//更改长度
						$("#search_left").width(580);
						$("#search_right").width(185);
						$("#search_right").css('background-color', '#E1EEFD');//background-color: #E1EEFD;
						var id = $(this).parent().attr("id");
						var val = $(this).html();
						$(this).addClass("current");
						$("#search_right_content").show();
						$("#search_name_val").html(val + "&nbsp;&nbsp;");
						renderCondition(id, val);
						$("#queryName").val(val);
					});
				}
			}
		});
	},
	
	
	changeShareState:function (isShare) {
	//共享是滑块
	var defaultOn = $("#shareStateEdit").switchButton({
		showtextflag : false,
		color : '#3383da',//开背景色
		secondaryColor : '#b6b6b6',//关背景色
		offColor : '#fff',//关字体颜色
		swwidth : 50,//宽度
		swheight : 20,//高度,
		change : function() {
			if ($("#shareStateEdit").prop("checked")) {
				$("#share").check("option", "checked", true);
				defaultOn.changeStatus(true);
			} else {
				$("#share").check("uncheck");
				defaultOn.changeStatus(false);
			}
		}
	});
	defaultOn.changeStatus(isShare);
}
}
var UIInit = {
	treeDictionaryHelper: {
		bindClose: function (treeDom, columnId, config) {
			treeDom.data("config", config);
			var that = this;
			$("#dict_"+columnId).val($("#"+columnId).val());
			$("#searchTitle").trigger("click");
			treeDom.find(".awsui-item-del").click(function (e) {
				that.removeVal(columnId, config, $(this).attr("val"), this);
				e.stopPropagation();
				return false;
			});
		},
		clearAllVal: function (columnId, config) {
			this.removeVal(columnId, config, null, null, true);
		},
		removeVal: function (columnId, config, delVal, itemDom, clear) {
			var val = $("#" + columnId).val();
			var newVal = "", newDval = "";
			if (!clear) {
				var displayVal = $("#" + columnId + "VAL").val();
				var valarray = val.split(config.separator);
				var displayValarray = displayVal.split(config.separator);
				for (var i = 0, size_i = valarray.length; i < size_i; i++) { //查找delval
					var x = valarray[i];
					if (x == delVal) {
						valarray.splice(i, 1);
						displayValarray.splice(i, 1);
						break;
					}
				}
				newVal = valarray.length > 0 ? valarray.join(config.separator) : "";
				newDval = displayValarray.length > 0 ? displayValarray.join(config.separator) : "";
			}
			$("#" + columnId).val(newVal);
			$("#" + columnId + "VAL").val(newDval);
			$("#dict_" + columnId).val(newDval);
			if (newVal == '') {
				$("#" + columnId).parent().find(".placeholder").show();
			}
			if (config.isGrid) {
				var rowData = AWSGrid.getGrid(config.boDefName).awsGrid("getRowData", {rowIndxPage: config.rowIndxPage});
				rowData[config.boItemDefName + "_DISPLAYVALUE"] = newDval;
				AWSGrid.getGrid(config.boDefName).awsGrid("setEditData", {rowData: rowData, rowIndx: config.rowIndxPage});
			}
			//triggerChangeByBoItemName(columnId, val);
			if (clear) {
				$("#" + columnId + "dicttree").find(".awsui-item").remove();
			} else {
				$(itemDom).parent().remove();
			}
			$("#searchTitle").trigger("click");
		},
		refreshNode: function (boItemName) {
			var treeDom = $("#" + boItemName + "dicttree");
			var config = treeDom.data("config");
			var values = $("#" + boItemName).val();
			if (values == "") {
				return "";
			}
			var dvalues = $("#" + boItemName + "VAL").val();
			var valarr = values.split(config.separator);
			var dvalarr = dvalues.split(config.separator);
			var html = [];
			for (var i = 0, size_i = valarr.length; i < size_i; i++) {
				var val = valarr[i], dval = dvalarr[i];
				html.push("<div class='awsui-item' val='" + val + "'>");
				html.push("<div class='awsui-item-t'>" + dval + "</div>");
				html.push("<div val='" + val + "' class='awsui-item-del awsui-iconfont'>&#xec7b;</div></div>");
			}
			treeDom.find(".awsui-item").remove();
			treeDom.find(".placeholder").hide(); // 隐藏空值提示
			treeDom.append($(html.join("")));
			this.bindClose(treeDom, boItemName, config);
		},
		setVal: function (obj) {
			var val = obj.val, showVal = obj.showVal ? obj.showVal : val, boItemName = obj.boItemName;
			$("#" + boItemName + "VAL").val(showVal);
			$("#" + boItemName).val(val);
			this.refreshNode(boItemName);
		},
		refreshDictNode: function (boItemName) {
			var treeDom = parent.$("#" + boItemName + "dicttree");
			var config = treeDom.data("config");
			var values = parent.$("#" + boItemName).val();
			if (values == "") {
				return "";
			}
			var dvalues = parent.$("#" + boItemName + "VAL").val();
			var valarr = values.split(config.separator);
			var dvalarr = dvalues.split(config.separator);
			var html = [];
			for (var i = 0, size_i = valarr.length; i < size_i; i++) {
				var val = valarr[i], dval = dvalarr[i];
				if(dval == ""){
					dval = val;
				}
				html.push("<div class='awsui-item' val='" + val + "'>");
				html.push("<div class='awsui-item-t'>" + dval + "</div>");
				html.push("<div val='" + val + "' class='awsui-item-del  awsui-iconfont'>&#59134;</div></div>");
			}
			treeDom.find(".awsui-item").remove();
			treeDom.find(".placeholder").hide(); // 隐藏空值提示
			treeDom.append($(html.join("")));
			//this.bindClose(treeDom, boItemName, config);
		}
	}
}