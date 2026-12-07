//引入js
if (window.navigator.userAgent.indexOf('DingTalk') > -1) {//钉钉jsapi
	document.write('<script type="text/javascript" src="https://g.alicdn.com/dingding/dingtalk-jsapi/2.7.13/dingtalk.open.js"></script>');//钉钉
}
var groupDatas;
//var sortType=0;//默认按照流程名称排序
$(document).ready(function () {
	groupDatas = $("#data").text();
	if (typeof (groupDatas) != "undefined" && groupDatas != null && groupDatas != "") {
		groupDatas = jQuery.parseJSON(groupDatas);
	}

	initProcessGroup(groupDatas);
	initSidebar(groupDatas);
	resizeSidebar();
	//编辑
	$("#group_edit").off('click').on('click', function (e) {
		editGroup();
	});
	saveGroup();
	//取消流程归类操作
	cancel();
	//取消编辑分类
	cancelEditGroup(groupDatas);
	//图标选择器
	initIconPicker();
	//已选择N条流程
	initSelectedLen(0);
	//定位
	groupLocation();


	$("input[name='radiosort']").on("ifChanged",function(){
		if(sortType!=$(this).val()){
			sortType = $(this).val();
			//切换排序类型后，重新加载数据
			awsui.ajax.request({
				url: "./jd",
				method: "POST",
				data: {
					sid: sid,
					cmd: "com.actionsoft.apps.workbench_startup_manage_change_sort",
					sortType:sortType//排序方式
				},
				ok: function (r) {
					groupDatas = r.data.data;
					$("#data").text(JSON.stringify(groupDatas));
					initProcessGroup(groupDatas);
					var container = $("#sidebar_grouplist");
                    container.empty();
                    renderData(container, null, groupDatas, false);
                    initSelectedLen(0);
                    groupLocation();
                    initIconPicker();
                    hideEditButtons();
                    addGroup();
				},
				err: function (r) {
					alert("server exception!");
				}
			});
		}

	});
	if(sortType==1){
		$("#sortByCustom").check("check");
	}else{
		$("#sortByName").check("check");
	}

});

/**
 * 取消编辑分类
 * @param groupDatas
 */
function cancelEditGroup(groupDatas) {
	$("#group_edit_cancel").off('click').on('click', function () {
	    //获取最新分类数据
        groupDatas = $("#data").text();
        if (typeof (groupDatas) != "undefined" && groupDatas != null && groupDatas != "") {
            groupDatas = jQuery.parseJSON(groupDatas);
        }
		initProcessGroup(groupDatas);
		initSidebar(groupDatas);
		resizeSidebar();
		//编辑
		$("#group_edit").off('click').on('click', function () {
			editGroup();
		});
		saveGroup();
		//取消编辑分类
		cancelEditGroup(groupDatas);
		//图标选择器
		initIconPicker();
		//已选择N条流程
		initSelectedLen(0);
		//定位
		groupLocation();
		initIconPicker();
		hideEditButtons();
	});
}

/**
 * 侧边栏-取消流程归类操作
 */
function cancel() {
	$("#sidebar_cancel").off('click').on('click', function (e) {
		$("#pgroupContainer").find(".processCheckbox").each(function (index, ele) {
			$(ele).prop("checked",false);
		});
		initSelectedLen(0);
		processGroupUtil.initBox($(".sidebar_groupbox"), {width: "92%", height: 70, background: "#ffffff"});
		$(".sidebar_groupbox").find(".icon-position").remove();
		hideEditButtons();
	})
}

function hideEditButtons() {
	$(".sidebar_selectednum").text(0);
	$(".sidebar_save").css("padding", "0px");
	$(".sidebar_title").hide();
	$(".groupTip,#group_edit").show();
	$(".groupTip").text(流程分类);
	$(".sidebar_save").hide();
	//取消编辑分类后左侧流程可选择
	$("input[type=checkbox]").attr("disabled",false);
	
	//不可拖动排序
}

/**
 * 定位分类
 */
function groupLocation() {
	$(".pmanage_processname").each(function (index, ele) {
		var groupid = $(ele).parent().parent().attr("customgroupid");
		$(ele).off('click').on('click', function (e) {
			var selectedLen = 0;
			$("#pgroupContainer").find(".processCheckbox").each(function (index, ele) {
				if ($(ele).prop("checked")) {
					selectedLen++;
				}
			});
			//选择了流程，再点击流程分类box不触发定位操作
			if (selectedLen == 0) {
				$("#" + groupid).focus();
			}
		});
	});
}

/**
 * 选择左侧流程
 */
function initSelectedLen(selectedLen) {
	$("#pgroupContainer").find(".processCheckbox").each(function (index, ele) {
		var groupid = $(ele).attr("customgroupid");
		$(ele).change(function(event) {
			if ($(ele).prop("checked")) {
				$(ele).prop("checked",true);
			}else {
				$(ele).prop("checked",false);
			}
			var processLen = $(".processCheckbox[customgroupid="+groupid+"]").length;
			selectedLen = $(".processCheckbox[customgroupid="+groupid+"][type='checkbox']:checked").length;
			if(processLen>selectedLen){
				$(".groupCheckbox[id="+groupid+"]").prop("checked",false);
			}else if(processLen==selectedLen){
				$(".groupCheckbox[id="+groupid+"]").prop("checked",true);
			}
			selectedLen = $(".processCheckbox[type='checkbox']:checked").length;
			resultLen(selectedLen);
		});
	});
	selectedLen = $(".processCheckbox[type='checkbox']:checked").length;
	resultLen(selectedLen);
	return selectedLen;
}
function resultLen(selectedLen) {
	$(".sidebar_selectednum").text(selectedLen);
	if (selectedLen > 0) {
		processGroupUtil.initBox($(".sidebar_groupbox"), {width: "92%", height: 70, background: "#ffffff", isClickSelected: true, onClick: changeBtnClass});
		$(".sidebar_save").css("padding", "0px").show();
		$(".sidebar_title").show();
		$(".groupTip,#group_edit,#group_edit_save,#group_edit_cancel").hide();
		$("#sidebar_save,#sidebar_cancel").show();
		var selectedGroup = $("#sidebar_grouplist").find(".awsui-public-box-icon").parent().attr("customGroupId");//被选中的流程分类
		if ((selectedGroup == "" || typeof (selectedGroup) == "undefined")) {
			$("#sidebar_save").removeClass("awsui-btn-blue");
			$("#sidebar_save,#sidebar_cancel").addClass("awsui-btn-disabled");
		}
		$(window).resize(function () {
			var winH = $(window).height();
			$("#sidebar_content").height(winH);
			$(".sidebar_grouplist").height(winH - 100);
			
		});
		$(window).trigger('resize');
	} else {
		//左侧没有选中流程时，流程分类box不能是可选状态
		processGroupUtil.initBox($(".sidebar_groupbox"), {width: "92%", height: 70, background: "#ffffff"});
		$(".sidebar_save").css("padding", "0px");
		$(".sidebar_title").hide();
		$(".groupTip,#group_edit").show();
		$("#sidebar_save,#sidebar_cancel").hide();
		resizeSidebar();
	}
}
/**
 * 可编辑操作
 */
function editGroup() {
	
	//流程分类改为编辑分类
	$(".groupTip").text(编辑分类);
	//编辑分类时，重新初始化box不可选
	processGroupUtil.initBox($(".sidebar_groupbox"), {width: "92%", height: 70});
	
	//编辑分类时，初始化box的删除和排序按钮,最后一个addbox不可删除和排序
	groupBoxToolsEvent();
	
	sortItem();
	//编辑分类时，分类名称的input样式为可编辑样式
	$(".awsui-input").each(function (index, ele) {
		var target = $(ele);
		target.removeClass("input_none_border");
		target.addClass("input_dashed_border");
		target.mousedown(function () {
			$(".delete_tool,.sort_tool").hide();
			$(this).removeClass("input_none_border");
			$(this).addClass("input_dashed_border");
			$(this).removeAttr("readonly");
		});
		target.blur(function () {
			$(this).addClass("input_none_border");
			$(this).removeClass("input_dashed_border");
			$(this).attr("readonly");
		});
		//冒泡
		target.off('click').on('click', function (e) {
			e.preventDefault();
			e.stopPropagation();
		});
	});
	//编辑分类时，不可选择左侧流程进行流程分类操作
	$("input[type=checkbox]").attr("disabled",true);
	//显示保存、取消操作按钮
	$(".sidebar_save").css("padding", "0px 0px").show();
	$("#sidebar_save,#sidebar_cancel").hide();
	$("#group_edit_save,#group_edit_cancel").show();
	//编辑分类时，隐藏编辑按钮
	$("#group_edit").hide();
	//高度自适应
	var winH = $(window).height();
	$(".sidebar_grouplist").height(winH - 100);
}

/**
 * 渲染主页面数据
 */
function initProcessGroup(groupDatas) {
	$("#pgroupContainer").empty();
	//console.time("Timer4");
	for (var i = 0; i < groupDatas.length; i++) {
		var groupData = groupDatas[i];
		var processData = groupData.datas;
		//遍历流程分组
		var container = $('<div class="container"></div>');
		var full_panel = $('<div class="awsui-panel awsui-size-full awsui-panel-docked awsui-panel-docked-left"></div>');
		var header = $('<div class="awsui-panel-header"></div>');
		var body = $('<div class="awsui-panel-body processListContainer"></div>');
		var header_title = $('<span class="awsui-panel-header-title awsui-ellipsis"></span>');
		var header_checkbox = $('<input id="' + groupData.groupId + '" class="awsui-checkbox groupCheckbox" value="" type="checkbox" >');
		var header_checkbox_label = $('<label class="awsui-checkbox-label" for="' + groupData.groupId + '"></label>');
		var header_checkbox_label_name = $('<span class="groupNameClass">' + groupData.groupName + '</span>');
		var header_checkbox_label_num = $('<span class="groupNumClass pnum"></span>');
		if (typeof (processData) != "undefined" &&processData.length>0) {
			header_checkbox_label_num = $('<span style="color:#999999;font-weight: normal;padding-left: 5px;" class="pnum">(' + processData.length + ')</span>');
			renderData(body, groupData.groupId, processData, true);
		}
		header_checkbox_label.append(header_checkbox_label_name).append(header_checkbox_label_num);
		header_title.append(header_checkbox).append(header_checkbox_label);
		container.append(full_panel.append(header.append(header_title)).append(body));
		if (groupData.groupName != "") {
			$("#pgroupContainer").append(container);
		}
		if(sortType==1) {// 0按名称 1自定义
			processSort(body);
		}
	}
	//console.timeEnd("Timer4");
	//初始化checkbox
	//console.time("initGroup-checkbox");
	//$(".awsui-checkbox").check();
	//console.timeEnd("initGroup-checkbox");
	//全选
	//console.time("Timer5");

	$(".groupCheckbox").each(function (index, ele) {
		var groupId = $(ele).attr("id");
		$(ele).change(function(event) {
			var $checkbox = $(".processCheckbox[customGroupId='" + groupId + "']");
			if (event.target.checked) {
				$checkbox.prop('checked',true);
				initSelectedLen($checkbox.length);
			} else {
				$checkbox.prop('checked',false);
				initSelectedLen(0);
			}
		});
	});
}
function processSort(el){
	el.sortable({
		//axis : false,helper: 'clone',opacity: 0.6,revert: true ,scroll: true,distance: 1,delay: 5,cursor : 'crosshair',
		start: function(event, ui) {},
		stop: function(event, ui) {
			saveProcess();
		}
	});
}
function saveProcess(){
	var result = [];
	$("#pgroupContainer").find(".container").each(function (index, ele) {
		var groupJs = {};
		var target = $(ele);
		var customGroupId = target.find(".groupCheckbox").attr("id");
		var groupName = target.find(".groupNameClass").text();
		var processdata = [];
		target.find(".processListContainer").find(".pmanage_checkbox").each(function (cindex,item) {
			var pJs = {};
			var processDefId = $(item).find("input").attr("id");
			pJs.customGroupId=customGroupId;
			pJs.processDefId = processDefId;
			processdata.push(pJs);
		})
		groupJs.groupName = groupName;
		groupJs.datas=processdata;
		groupJs.groupId=customGroupId;
		groupJs.icon={
			bgcolor:"#3CA772",
			iconFont:"&#xe614;"
		}
		result.push(groupJs);
	});
	//console.log(result);
	awsui.ajax.request({
		url: "./jd",
		method: "POST",
		data: {
			sid: sid,
			cmd: "com.actionsoft.apps.workbench_startup_manage_sort_save",
			datas: JSON.stringify(result)
		},
		ok: function (r) {
			groupDatas = r.data.groupDatas;
			/*$("#data").text(JSON.stringify(groupDatas));
			initProcessGroup(groupDatas);
			var container = $("#sidebar_grouplist");
			container.empty();
			renderData(container, null, groupDatas, false);
			initSelectedLen(0);
			groupLocation();
			initIconPicker();
			hideEditButtons();
			addGroup();*/
		},
		err: function (r) {
			alert("server exception!");
		}
	});
}
/**
 * 初始化流程列表
 * @param container 流程列表容器
 * @param groupId 自定义分组ID 流程分组下的流程数据渲染时使用
 * @param data 数据列表 可能是流程数据可能是侧边栏的流程分组数据
 * @param isCheck true：表示流程数据，前边有checkbox并且圆形icon；false表示侧边栏分组数据无checkbox并且方形icon
 */
function renderData(container, groupId, data, isCheck) {
	container.empty();
	var len = data.length;
	for (var p = 0; p < len; p++) {
		var model = data[p];
		var icon = model.icon;
		var iconfont = "";
		if (typeof (icon)!="undefined") {
			iconfont = icon.iconFont;
		}
		
		var box = $('<div class="awsui-layout-box awsui-public-box"></div>');
		var box_main = $('<div class="awsui-public-box-main"></div>');
		var box_icon_container = $('<div class="pmanage_iconfont" bgcolor="' + icon.bgcolor + '" ifont="' + icon.iconFont + '"></div>');
		var box_iconfont = $('<i class="awsui-iconfont iconfont_size_14">' + iconfont + '</i>');
		var box_name = $('<div class="pmanage_processname"></div>');
		var box_delete_tool = $('<div class="delete_tool"></div>');
		var box_delete_tool_i = $('<i class="awsui-iconfont iconfont_size_14">&#xe626;</i>');
		var box_sort_tool = $('<div class="sort_tool"></div>');
		var box_sort_tool_i = $('<i class="awsui-iconfont iconfont_size_14">&#xe785;</i>');
		//流程分组列表在侧边栏不显示checkbox和显示方形icon
		if (isCheck) {
			var box_checkbox_container = $('<div class="pmanage_checkbox"></div>');
			var box_checkbox = $('<input id="' + model.processDefId + '" customGroupId="' + groupId + '" processName="' + model.processNameOfVersion + '" url="' + model.url + '" helpUrl="' + model.helpUrl + '" class="awsui-checkbox processCheckbox" value="" type="checkbox" >');
			box_name.html('<label class="awsui-checkbox-label" for="' + model.processDefId + '">' + model.processNameOfVersion + '</label>');
			box_icon_container.addClass("process_radius");
			box_icon_container.addClass("change_iconpicker");
			box_icon_container.css("background-color", (typeof (icon.bgcolor) == "undefined") ? "#4A90E2" : icon.bgcolor);
			box_checkbox_container.append(box_checkbox);
			box_main.append(box_checkbox_container);
		} else {
			box.attr("customGroupId", model.groupId);
			//侧边栏的流程分组box点击后边可以显示对勾表示选中
			box.addClass("sidebar_groupbox");
			box_iconfont = $('<i class="awsui-iconfont iconfont_size_14">' + iconfont + '</i>');
			box_icon_container.css("background-color", (typeof (icon.bgcolor) == "undefined") ? "#3CA772" : icon.bgcolor);
			box_icon_container.addClass("pgroup_radius");
			var box_name_input = $('<input  type="text" maxlength="14" class="awsui-input input_none_border" readonly value="' + processGroupUtil.replaceHtml(model.groupName)  + '" placeholder="请输入分组名称">');
			box_name.append(box_name_input);
			box_main.append(box_delete_tool.append(box_delete_tool_i)).append(box_sort_tool.append(box_sort_tool_i));
			if (model.groupName ==defaultGroupName) {
				box_delete_tool.hide();
				box_sort_tool.hide();
			}else{
				box.addClass("sidebar_groupbox_needsave");
				box_icon_container.addClass("change_iconpicker");
			}
		}
		box_main.append(box_icon_container.append(box_iconfont)).append(box_name);
		box.append(box_main);
		if (model.groupName != "") {
			container.append(box);
		}
	}
	//初始化流程box
	processGroupUtil.initBox($(".awsui-public-box"), {width: '26%', height: 70});
	processGroupUtil.initBox($(".sidebar_groupbox"), {width: "92%", height: 70, background: "#ffffff", onClick: changeBtnClass});
}

/**
 * 选择了流程，点击分类改变确定按钮的样式
 */
function changeBtnClass() {
	var selectedGroup = $("#sidebar_grouplist").find(".awsui-public-box-icon").parent().attr("customGroupId");//被选中的流程分类
	if ((selectedGroup == "" || typeof (selectedGroup) == "undefined")) {
		$("#sidebar_save").removeClass("awsui-btn-blue");
		$("#sidebar_save,#sidebar_cancel").addClass("awsui-btn-disabled");
	} else {
		$("#sidebar_save").addClass("awsui-btn-blue");
		$("#sidebar_save,#sidebar_cancel").removeClass("awsui-btn-disabled");
	}
}

/**
 * 初始化box的tool事件
 */
function groupBoxToolsEvent() {
	//注意侧边栏渲染会在页面新增加一个div
	$("#sidebar_grouplist").find(".sidebar_groupbox").each(function (index, ele) {
		var target = $(ele);
		if (target.hasClass("sidebar_groupbox_needsave")&&!target.hasClass("addbox")) {
			hoverEvent(target);
			deleteGroup(target);
		}
	});
}

function hoverEvent(target) {
	target.hover(function (e) {
		if (target.find(".pmanage_processname").find("input").val() == defaultGroupName) {
			//target.find(".sort_tool").show();
		} else {
			target.find(".delete_tool,.sort_tool").show();
		}
	}, function (e) {
		target.find(".delete_tool,.sort_tool").hide();
	});
}

/**
 * 删除分类
 * @param target
 */
function deleteGroup(target) {
	target.find(".delete_tool").off('click').on('click', function (e) {
		var deleteGroupId = target.attr("customGroupId");
		var options = {
			title: 提示,
			content: 删除后该分类下的流程添加至未分类,
			onConfirm: function () {
				awsui.ajax.request({
					url: "./jd",
					method: "POST",
					data: {
						sid: sid,
						cmd: "com.actionsoft.apps.workbench_startup_manage_groupdelete",
						deleteGroupId: deleteGroupId
					},
					ok: function (r) {
						//console.time("initGroup");
						groupDatas = r.data.groupDatas;
						initProcessGroup(groupDatas);
					//	console.timeEnd("initGroup");
						var container = $("#sidebar_grouplist");
						container.empty();
					//	console.time("renderData");
						renderData(container, null, groupDatas, false);
					//	console.timeEnd("renderData");
					//	console.time("selectLen");
						initSelectedLen(0);
					//	console.timeEnd("selectLen");
						groupLocation();
						initIconPicker();
					//	console.time("hideEditButtons");
						hideEditButtons();
					//	console.timeEnd("hideEditButtons");
						//确定删除后追加input输入框
						addGroup();
					},
					err: function (r) {
						alert("server exception!");
					}
				});
			},
			onCancel: function () {
			}
		};
		$.confirm(options);
		e.preventDefault();
		e.stopPropagation();
	})
}

/**
 * 拖动排序（该事件在pageslide.js里调用）
 */
function sortItem() {
	$("#sidebar_grouplist").sortable();
}

/**
 * 初始化侧边栏
 */
function initSidebar(groupDatas) {
	//$(".sidebar_btn").pageslide({ direction: "left", modal: true });
	renderSidebarContent(groupDatas);
}

/**
 * 渲染侧边栏内容
 */
function renderSidebarContent(groupDatas) {
	var container = $("#sidebar_grouplist");
	renderData(container, null, groupDatas, false);
	addGroup();
}

/**
 * 添加分组
 */
function addGroup() {
	var container = $("#sidebar_grouplist");
	if ($(".addbox").length == 0) {
		var box = $('<div customGroupId="' + processGroupUtil.getUUID() + '" class="awsui-layout-box awsui-public-box sidebar_groupbox sidebar_groupbox_needsave addbox"></div>');
		var box_main = $('<div class="awsui-public-box-main"></div>');
		var box_icon_container = $('<div class="pmanage_iconfont" bgcolor="#3CA772" ifont="&#xe614;"></div>');
		var box_iconfont = $('<i class="awsui-iconfont iconfont_size_14">&#xe614;</i>');
		var box_name = $('<div class="pmanage_processname"></div>');
		var box_name_input = $('<input type="text" maxlength="14"  class="awsui-input input_dashed_border" placeholder="'+添加新分类+'">');
		var box_delete_tool = $('<div class="delete_tool"></div>');
		var box_delete_tool_i = $('<i class="awsui-iconfont iconfont_size_14">&#xe626;</i>');
		var box_sort_tool = $('<div class="sort_tool"></div>');
		var box_sort_tool_i = $('<i class="awsui-iconfont iconfont_size_14">&#xe785;</i>');
		box_name.append(box_name_input);
		box_icon_container.css("background-color", "#3CA772");
		box_icon_container.addClass("pgroup_radius");
		box_main.append(box_icon_container.append(box_iconfont)).append(box_name);
		box_main.append(box_delete_tool.append(box_delete_tool_i)).append(box_sort_tool.append(box_sort_tool_i));
		box.append(box_main);
		container.append(box);
		processGroupUtil.initBox(box, {width: '92%', height: 70});
		groupInput(box_name_input);
		//回车保存
		box_name_input.keypress(function (e) {
			if (e.which == 13) {
				saveEvent();
			}
		});
	}
}

/**
 * 侧边栏修改流程分类名称input样式
 * @param target
 */
function groupInput(target) {
	target.mousedown(function () {
		$(".delete_tool,.sort_tool").hide();
		$(this).removeClass("input_none_border");
		$(this).addClass("input_dashed_border");
		$(this).removeAttr("readonly");
	});
	target.focus();
	target.blur(function () {
		$(this).addClass("input_none_border");
		$(this).removeClass("input_dashed_border");
		$(this).attr("readonly");
	});
	//冒泡
	target.off('click').on('click', function (e) {
		e.preventDefault();
		e.stopPropagation();
	});
}

/**
 * 获取最终保存数据
 */
function getGroupSaveDatasEvent() {
	var flag = true;
	var container = $("#sidebar_grouplist");
	var result = {};
	var selectedGroup = container.find(".awsui-public-box-icon").parent().attr("customGroupId");//被选中的流程分类
	var selectedProcessArr = getSelectedProcessDatas();//被选中的流程数组
	if (selectedProcessArr.length > 0 && (selectedGroup == "" || typeof (selectedGroup) == "undefined")) {
		$.simpleAlert(请选择分类, "info");
		return false;
	}
	if (selectedProcessArr.length == 0 && (selectedGroup != "" && typeof (selectedGroup) != "undefined")) {
		$.simpleAlert(请选择流程, "info");
		return false;
	}
	var groupArr = [];
	//遍历侧边栏里现有的所有分类
	container.find(".sidebar_groupbox_needsave").each(function (index, ele) {
		var groupJson = {};
		var target = $(ele);
		var groupId = target.attr("customGroupId") == "" ? processGroupUtil.getUUID() : target.attr("customGroupId");
		var groupName = target.find(".pmanage_processname").find("input").val();
		if ($(".groupTip").is(":visible")&&$(".groupTip").text()==流程分类){
			if (groupId!="ungrouped"&&groupName==""){
				$.simpleAlert(分类名称不能为空,"info");
				flag = false;
				return false;
			}
		}
		
		groupJson.groupId = groupId;
		groupJson.groupName = groupName;
		groupJson.icon = {
			iconFont: target.find(".pmanage_iconfont").attr("ifont"),
			bgcolor: target.find(".pmanage_iconfont").attr("bgcolor")
		};
		groupArr.push(groupJson);
	});
	result.groupArr = groupArr;
	result.selectedGroup = selectedGroup;
	result.selectedProcessArr = selectedProcessArr;
	
	return flag?result:flag;
}


/**
 * 选中流程归类确定按钮、编辑流程分类保存按钮
 */
function saveGroup() {
	$("#sidebar_save,#group_edit_save").off('click').on('click', function (e) {
		saveEvent();
		e.preventDefault();
		e.stopPropagation();
	});
}

function saveEvent() {
	var data = getGroupSaveDatasEvent();
	if (data) {
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			data: {
				sid: sid,
				cmd: "com.actionsoft.apps.workbench_startup_manage_groupsave",
				datas: JSON.stringify(data)
			},
			ok: function (r) {
				groupDatas = r.data.groupDatas;
                $("#data").text(JSON.stringify(groupDatas));
				initProcessGroup(groupDatas);
				var container = $("#sidebar_grouplist");
				container.empty();
				renderData(container, null, groupDatas, false);
				initSelectedLen(0);
				groupLocation();
				initIconPicker();
				hideEditButtons();
				addGroup();
			},
			err: function (r) {
				alert("server exception!");
			}
		});
	}
}

function getSelectedProcessDatas() {
	var process = [];
	$("#pgroupContainer").find(".processCheckbox").each(function (index, ele) {
		if ($(ele).prop("checked")) {
			var json = {};
			json.processDefId = $(ele).attr("id");
			json.customGroupId = $(ele).attr("customGroupId");
			process.push(json);
		}
	});
	return process;
}
/**
 * 计算侧边栏高度
 */
function resizeSidebar() {
	
	$(window).resize(function () {
		var winH = $(window).height();
		$("#sidebar_content").height(winH);
		$(".sidebar_grouplist").height(winH - 48);
		
	});
	$(window).trigger('resize');
}

/**
 * 初始化图标选择器
 */
function initIconPicker() {
	$('.change_iconpicker').each(function (index, ele) {
		$(ele).iconPicker({
			height: 300,
			type: 'background', //type为background时，改变图标背景颜色; type为icon时,改变图标颜色,默认为icon;
			background:$(ele).attr("bgcolor"), //选中的背景色
			icon:$(ele).attr("ifont"), //默认选中的字体图标
			iconList: iconfontArray, //需要展示的字体库图标数组，数组结构参照：icon.array.js文档，如：var iconfontArray = [["公司", ""],["主页", "&#xe601;"]]
			callback: function (item, options) { //点击图标回调函数 改变图标和图标颜色
				item.find(".awsui-iconfont").html(options.icon);
				item.find(".awsui-iconfont").css("color", options.color);
				//保存图标icon信息
				item.attr("bgcolor", options.background);
				item.attr("ifont", options.icon);//
				//item.attr("ifont",(options.icon).substring(2,options.icon.length));
				var iconJS = {};
				iconJS.bgcolor = options.background;
				iconJS.iconFont = options.icon;
				var customGroupId = "";
				var processDefId = "";
				if (item.parent().find("input[type=checkbox]").length > 0) {
					customGroupId = item.parent().find("input[type=checkbox]").attr("customGroupId");
					processDefId = item.parent().find("input[type=checkbox]").attr("id");
				} else {
					customGroupId = item.parent().parent().attr("customGroupId");
				}
				saveEditIconInfo(customGroupId, processDefId, JSON.stringify(iconJS));
			}
		});
	});
}

/**
 * 保存icon
 * @param customGroupId
 * @param processDefId
 * @param iconJS
 * @param
 */
function saveEditIconInfo(customGroupId, processDefId, iconJS) {
	awsui.ajax.request({
		url: "./jd",
		method: "POST",
		data: {
			sid: sid,
			cmd: "com.actionsoft.apps.workbench_startup_manage_iconsave",
			customGroupId: customGroupId,
			processDefId: processDefId,
			datas: iconJS
		},
		ok: function (r) {
		},
		err: function (r) {
		}
	});
}


