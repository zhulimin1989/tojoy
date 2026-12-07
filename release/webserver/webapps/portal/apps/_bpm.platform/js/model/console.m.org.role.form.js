/**
 * add by zhangmeng
 * 角色
 */
//保存
function saveRole() {
	if (frmMain.groupName.value.trim().length < 1) {
		$.simpleAlert(所属分类不允许为空, "info", 1000, {
			model: true
		});
		return false;
	}
	if (orgCheckSymbols(frmMain.groupName.value, false)) {
		$.simpleAlert(所属分类不允许包含特殊符号 + "<br/>" + 不能包含 + "|?'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
			model: true
		});
		return false;
	}
	if (orgCheckSymbols(frmMain.roleName.value, false)) {
		$.simpleAlert(角色名称不允许包含特殊符号 + "<br/>" + 不能包含 + "|?'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
			model: true
		});
		return false;
	}
	if (frmMain.roleName.value.trim().trim().length < 1) {
		$.simpleAlert(角色名称不允许为空, "info", 1000, {
			model: true
		});
		return false;
	}
	if(!orgExtendParams.saveValidata()){
		return false;
	}
	var members = getRelationRoleValue();
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		data: {
			sid: frmMain.sid.value,
			cmd: 'CONSOLE_M_ORG_ROLE_SAVE',
			role_id: frmMain.role_id.value == 0 ? "" : frmMain.role_id.value,
			roleName: frmMain.roleName.value,
			groupName: frmMain.groupName.value,
			roleNo: frmMain.roleNo.value,
			roleDesc : frmMain.roleDesc.value,
			t1 : frmMain.extend1.value,
			t2 : frmMain.extend2.value,
			t3 : frmMain.extend3.value,
			t4 : frmMain.extend4.value,
			t5 : frmMain.extend5.value,
			roleType: frmMain.roleType.value,
			members: members,
			
		},
		success: function (r) {
			//$.simpleAlert(r.msg, r.result, 2000,{model:true});
			//如果是新增，重新定位页面至新增页面
			if (awsui.ajax.ok(r)) {
				if (frmMain.role_id.value == '') {
					//添加树节点
					var parentTree = parent.parent.parent.orgTree;
					parentTree.addNode(r.data.data, parentTree.getNodeDomById('AWS_NODE_RT_ID_Org'), function () {
						parentTree.initStyles();
						parentTree.initIcon(r.data.data);
					});
					parentTree.initEvent();
					//刷新树节点
					role_id = parent.parent.frmMain.role_id.value;
					groupName = parent.parent.frmMain.groupName.value;
					//刷新角色列表
					parent.parent.parent.OrgListZone.location = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_ROLE_LIST&groupName=" + frmMain.groupName.value);
					parent.parent.closeRole();
				} else {
					$("#UpdateDate").val(r.data.updateDate);
					//刷新树节点
					var parentTree = parent.parent.orgTree;
					var rid = "AWS_NODE_OR_ID_" + frmMain.role_id.value;
					var node = parentTree.getNodeById(rid);
					var roleNode = parentTree.getNodeById("AWS_NODE_RT_ID_Role");
					parent.parent.orgTab.setTitle("AWS_NODE_OR_ID_" + frmMain.role_id.value, frmMain.roleName.value);
					parent.parent.loadOrgTreeNode(roleNode);
					//刷新角色列表
					parent.parent.OrgListZone.location = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_ROLE_LIST&groupName=" + frmMain.groupName.value);
				}
			}
		}
	});
	return false;
	//保存动作发送ajax请求后退出
}

//改变角色
function changeRole() {
	if (frmMain.groupNames.value == 可选择 + '...') {
		frmMain.groupName.value = 未分类;
	} else {
		frmMain.groupName.value = frmMain.groupNames.value;
	}
}

function execMyCommand(frmMain, mycmd) {
	frmMain.cmd.value = mycmd;
	frmMain.target = "_parent";
	frmMain.t1.value = frmMain.lookAndFeel.value.substring(0, frmMain.lookAndFeel.value.indexOf("|"));
	frmMain.t2.value = frmMain.lookAndFeel.value.substring(frmMain.lookAndFeel.value.indexOf("|") + 1, frmMain.lookAndFeel.value.lastIndexOf("|"));
	frmMain.t3.value = frmMain.lookAndFeel.value.substring(frmMain.lookAndFeel.value.lastIndexOf("|") + 1);
	disableAll(frmMain);
	frmMain.submit();
	return false;
}

//角色类型相关事件
function initRoleType(){
	//角色类型类型
	var width = $("input[name=roleNo]").outerWidth();
	var selectOpt ={
		width: width
	};
	$("#roleType").select2(selectOpt);
	$('#roleType').on('select2:select', function (evt) {
		var val = evt.params.data.id;
		if(val=="1"){
			$(".positionShowCls").show();
		}else{
			$(".positionShowCls").hide();
		}
		resizeRoleType();
		rebuildExtend(val);
	});
	$("#roleType").val(roleType).trigger("change");
	rebuildExtend(roleType);
	//新建时不显示关联角色？
	if (frmMain.role_id.value.length != 0) {
		if(roleType=="1"){
			$(".positionShowCls").show();
		}else{
			$(".positionShowCls").hide();
		}
		
	}
	
	$("#relateRole").off("click").on("click",function(){
		openRoleWin();
	});
	
}

function resizeRoleType() {
	var width = $("input[name=roleNo]").outerWidth();
	var opt = {
		width: width
	};
	$("#roleType").select2(opt);
}

function rebuildExtend(val) {
	$("#orgExtend").empty();
	if (val == "1") {
		orgExtendParams.init({
			target: $("#orgExtend"),
			params: orgExtendParamsForPosition
		})
	} else {
		orgExtendParams.init({
			target: $("#orgExtend"),
			params: orgExtendParamsForRole
		})
	}
}


// 打开角色
function openRoleWin() {
	try {
		parent.parent.disableAll();
	} catch (e) {
	}
	var dHeight = frmMain.role_id.value.length == 0 ? 520 : 600;
	var dWidth = frmMain.role_id.value.length == 0 ? 320 : 400;
	var winWidth = frmMain.role_id.value.length == 0 ? 220 : 295;
	var html = "<div id='settingRole' title='" + 选择角色 + "' style='width:"
		+ dHeight
		+ "px;height:"
		+ dWidth
		+ "px;display:none;'><div id='content' class='dlg-content' style='height:"
		+ winWidth
		+ "px;'>"
		+ "<iframe name='roleDialog' id='roleDialog'  frameborder=0 style='width:100%;height:100%;'   src=''></iframe></div></div>";
	$("#displayArea").append(html);
	url = './w?sid=' + frmMain.sid.value
		+ '&cmd=CONSOLE_M_ORG_ROLES_SELECT&isMultiple=true&roleType=0';
	$("#roleDialog").attr("src", url);
	
	$("#settingRole").dialog({
				title: 选择角色,
				buttons: [
					{
						text: 确定,
						cls:"blue",
						handler: function () {
							selectPositionRole();
							return false;
						}
					},
					{
						text: 关闭,
						handler: function () {
							try {
								parent.parent.enableAll();
							} catch (e) {
							}
							$("#settingRole").dialog("close");
						}
					}],
				onClose: function () {
					try {
						parent.parent.enableAll();
					} catch (e) {
					}
				}
			});
}

/**
 * 选择关联角色后处理
 */
function selectPositionRole() {
	var roleDialogIframe = $("#roleDialog")[0].contentWindow;
	var selectNodes = roleDialogIframe.roleTree.getCheckedNodes();
 	if (selectNodes.length > 0) {
 		var oldRelateRoles = "";
		$(".relation_role_ul").find(".valueli").each(function(i,ele){
			oldRelateRoles += $(ele).attr("rowid")+",";
		});
		var repeatName = "";
		var msg = "";
 		var list =[];
		for (var i = 0; i < selectNodes.length; i++) {
			var selectNode = selectNodes[i];
			var name = selectNode.groupName + "/" + selectNode.name;
			var id = selectNode.id;
			var roleId = id.replace("Role_","");
			var role_id = frmMain.role_id.value == 0 ? "" : frmMain.role_id.value;
			if (selectNode.iconFont && (selectNode.iconFont.code == "&#xec78;" || selectNode.iconFont.code == "&#59048;")) {
				 //关联时需要判断  1，不能关联自己 2，不能重复关联
				if (role_id == roleId) {
					msg = "不能自己关联自己";
				}else{
					if (oldRelateRoles.indexOf(roleId) > -1) {
						repeatName += name + ",";
					} else {
						var eachj = {id: id, roleId: roleId, name: name};
						list.push(eachj);
					}
				}
			}
		}
		$("#settingRole").dialog("close");
		if(repeatName.length > 0){
			if (msg != "") {
				msg += "<br/>";
			}
			msg += "已关联过角色：" + repeatName + "不能重复关联";
		}
		if (msg != "") {
			$.simpleAlert(msg, "warning");
		}
		renderRelationRoleEle(list);
	} else {
		$.simpleAlert("请选择一个角色", "info");
	}
}

function renderRelationRoleEle(list){
	if (list.length > 0) {
		var index = 1;
		for (var i = 0; i < list.length; i++) {
			var html = "";
			if ($(".relation_role_ul").length >= 50) {
				$.simpleAlert("关联角色不能超过50个", "warning");
				break;
			}
			var info = list[i];
			var name = info.name;
			var id = info.id;
			var roleId = info.roleId;
			html += "<ul class='relation_role_ul' rowid='" + id + "'>";
			html += "  <li class='relation_role_li labelli' style='width:120px;padding-left:24px;'>关联角色<div class='roleindex' style='display:inline-block;'>" + index + "</div></li>";
			html += "  <li class='relation_role_li valueli' rowid='" + id + "' style='width:auto;position:relative;'>";
			html += "    <input class='awsui-input namecls' type='text'  readonly value='" + name + "'>";
			html += "    <input class='awsui-input idcls' type='hidden' value='" + id + "'>";
			html += "    <i class='awsui-iconfont roledel'  style='position:absolute;display:none;cursor:pointer;color:red;right:3px;top:0px;'>&#xe626;</i>";
			html += "  </li>";
			html += "</ul>";
			$(".relationRolesPanel").append(html);
			index++;
		}
		//input 宽度
		//var valuewidth= $(".relation_role_ul").width()-120-20;
		var valuewidth = $("input[name=groupName]").width() + 10;
		$(".valueli").css("width", valuewidth + "px");
		if (!readonly) {
			$('.relation_role_ul').mouseenter(function (event) {
				$(this).find(".roledel").show();
				$(this).find(".namecls").css("padding", "4px 20px 4px 6px");
			}).mouseleave(function (event) {
				$(this).find(".roledel").hide();
				$(this).find(".namecls").css("padding", "4px 6px");
			});
		}
		
		$(".roledel").off("click").on("click", function () {
			//var id = $(this).parent().attr("rowid");
			$(this).parents(".relation_role_ul").remove();
			resetRelateRoleIndex();
		});
		resetRelateRoleIndex();
	}
}

function resetRelateRoleIndex(){
	$(".relation_role_ul").find(".roleindex").each(function(i,ele){
		$(ele).text(i+1);
	});
	//已经有关联角色的岗位类型不允许修改
	var width = $("input[name=roleNo]").outerWidth();
	var opt ={
		width: width
	};
	var  disabled = false;
	if($(".relation_role_ul").find(".roleindex").length>0){
		disabled = true;
 	}else{
		disabled = false;
	}
	$("#roleType").select2($.extend({}, opt, {disabled:disabled}));
	
}

function getRelationRoleValue(){
	var ids = "";
	$('.relation_role_ul').each(function(i,ele){
		var id = $(ele).find('.idcls').val();
		ids += id+",";
	});
	return ids;
}

function CloseRoleWin() {
	$("#settingRole").dialog("close");
}