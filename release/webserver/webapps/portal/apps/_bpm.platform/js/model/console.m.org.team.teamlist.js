$(window).ready(function() {
	initTeamGrid();
	if(teamType == 'private') {
		$('#add').hide();
		$("#refresh").css("border-left", "1px solid #e9e9e9");
		$("#refresh").hover(function () {
			$("#refresh").css("border-left-color", "#68a1e9");
		}, function () {
			$("#refresh").css("border-left-color", "#e9e9e9");
		});
	}
});
var teamGrid;
function initTeamGrid() {
	var Dwith = $(".awsui-toolbar").width();
	var uuidW = 275;
	var opW = (Dwith-60)*0.08;
	if(opW>120){
		opW=120;
	}
	var typeW = (Dwith-60)*0.06;
	if(typeW>120){
		typeW=120;
	}
	var obj = {
		width : "99.7%",
		draggable : false,
		sortable : false,
		numberCellWidth : 30,
		roundCorners : false,
		height : $(document).height() - $(".awsui-toolbar").height() - 12,
		topVisible : false,
		editable : true,
		bottomVisible : true,
		wrap : false, // 单元格内容超出后内容隐藏显示
		scrollModel : {
			horizontal : true
		}

	};

	obj.colModel = [{
		title : "",
		dataIndx : 1,
		checkbox : true,
		cls : 'awsui-checkbox',
		id : "ck_parent",
		resizable : false,
		align : "center",
		editable : false,
		sortable : false,
		width : 30,
		render : function(ui) {
			var rowData = ui.rowData;
			var dataIndx = ui.dataIndx;
			var val = rowData[dataIndx];
			var user = rowData.user;
			var createUser = rowData.createUser;
			var isAdmin = rowData.isAdmin;
			str = "";
			if (val) {
				str = "checked='checked'";
			}
			if (user == createUser || isAdmin) {
				var isCheck = (rowData.selectedRow != null && rowData.selectedRow == true) ? true : false;
				return "<input type='checkbox' " + (isCheck ? "checked=checked":"") +" />";
			} else {
				return "";
			}
		}
	}, {
		title : 群组名称,
		width : (Dwith-60)*0.3,
		dataType : "string",
		editable : false,
		dataIndx: "teamName",
		i18n: {
			sid: $("#sid").val(),
			appId: "_bpm.platform",
			valColumn: "teamNameBase",
			keyColumn: "id", //对应该条数据的ID字段名称
			metadataType: $.awsui.i18nHelp.metadataType.META_TYPE_TEAM_NAME,
			getValue: function (a) {
				return $(a.ele).find("a").html();
			}
		}
	
	}, {
		title : 属性,
		width : typeW,
		align : "center",
		dataType : "string",
		editable : false,
		dataIndx : "teamType",
		render : function(ui) {
			var rowData = ui.rowData;
			var dataIndx = ui.dataIndx;
			var val = rowData[dataIndx];
			if (val == 0) {
				return 公共;
			} else {
				return 私有;
			}
		}
	}, {
		title : 创建人,
		width : opW,
		align : "center",
		dataType : "string",
		editable : false,
		dataIndx : "createUserName"
	}, {
		title : 操作,
		width : opW,
		dataType : "string",
		align : "center",
		editable : false,
		dataIndx : "operatecommand"
	}, {
		title : 排序,
		width : opW,
		align : "center",
		dataType : "string",
		dataIndx : "orderby",
		editable : false,
	}, {
		title : 唯一标识,
		width : uuidW,
		align : "center",
		dataType : "string",
		dataIndx : "uuid",
		editable : true,
		editor : function(ui) {
			var $cell = ui.$cell, data = ui.data,rowIndx = ui.rowIndxPage;
			var idval = data[rowIndx].id;
			$("<input type='text' class='monospaced' sytle='text-align:center;'  readonly=true value='" + idval + "'/>").appendTo($cell);
			$(document).off("selectstart").on("selectstart", "input", function() {
				return true;
			});
		}
	}, {
		title : "",
		hidden : true,
		dataType : "string",
		dataIndx : "id"
	}];
	obj.dataModel = {
		location : "remote",
		sorting : "remote",
		paging : "remote",
		dataType : "JSON",
		method : "POST",
		curPage : 1, // 当前页
		rPP: 50, // 页数
		getUrl : function() {
			return {
				url : "./jd",
				data : 'sid=' + frmMain.sid.value + '&cmd=CONSOLE_M_ORG_TEAM_DATA_JSON&start=' + this.curPage + '&limit=' + this.rPP + '&pid=' + $('#pid').attr('value')
			};
		},
		getData : function(jsonArray) {
			return {
				data : jsonArray.data.data.data,
				totalRecords : jsonArray.data.data.totalRecords,
				curPage : jsonArray.data.data.curPage
			};
		}
	};
	teamGrid = $("#center").awsGrid(obj);

	// 选中行的事件
	teamGrid.awsGrid({
		rowSelect: function (event, ui) {
			var rowIndx = ui.rowIndx, data = ui.dataModel.data;
			var currentPage = ui.dataModel.curPage;
			var newrowIndx = rowIndx - 50 * (currentPage - 1);
			data[newrowIndx][1] = true;
			var id = data[newrowIndx].id;
			var itemId = parent.orgTree.config.treeObj.find("[tbindex='" + id + "']");
			parent.orgTree.config.treeObj.find(".tree-items.current").removeClass("current");
			parent.$("a[tbindex$=" + id + "]").addClass("current");
			teamGrid.awsGrid("refreshCell", {
				rowIndx: newrowIndx,
				dataIndx: 1
			});
			showRemove();
		}
	});
	// 关闭选中行事件
	teamGrid.awsGrid({
		rowUnSelect: function (event, ui) {
			var rowIndx = ui.rowIndx, data = ui.dataModel.data;
			var currentPage = ui.dataModel.curPage;
			var newrowIndx = rowIndx - 50 * (currentPage - 1);
			data[newrowIndx][1] = false;
			teamGrid.awsGrid("refreshCell", {
				rowIndx: newrowIndx,
				dataIndx: 1
			});
			showRemove();
		}
	});

	// 单击单元格事件
	teamGrid.on("awsgridcellclick", function(evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				teamGrid.awsGrid("selection", {
					type : 'row',
					method : 'remove',
					rowIndx : rowIndx
				});
			} else {
				teamGrid.awsGrid("selection", {
					type : 'row',
					method : 'add',
					rowIndx : rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
};
/* 按钮事件结束 */
/**
 * modify by zhangmeng
 */
function refresh() {
	teamGrid.awsGrid("refreshDataAndView");
	$.simpleAlert(数据已刷新, 'info', 2000, {
		model : true
	});
}

function showRemove(){
	var selectionArray = teamGrid.awsGrid("getSelectedRow");
	var num = 0;
	$(selectionArray).each(function(index, dom) {
		if(dom[1]){
			if(dom.user == dom.createUser || dom.isAdmin){
				num++;
			}
		}
		
	});
	if(num>0){
		$('#remove').show();
	}else{
		$('#remove').hide();
	}
}

function contentWinHeight() {
	var w = $(window).height() * 0.7;
	return w > 480 ? w : 480;
}
function addTeam() {
	FrmDialog.open({
		title: 新建群组,
		width: 700,
		height: contentWinHeight(),
		url : "./w",
		id : "addTeam",
		data : {
			sid : frmMain.sid.value,
			cmd : 'CONSOLE_M_ORG_TEAM_OPEN',
			team_id : '',
			opType:'addTeam'
		},
		buttons: [{
			text: 确定,
			cls: "blue",
			handler: function () {
				$("#id-awsui-win-frm-2013-frmaddTeam").contents().find('#AWS_ORG_FORM')[0].contentWindow.saveTeam('');
			}
		}, {
			text: 关闭,
			handler: function () {
				FrmDialog.close();
			}
		}]

	});
}

function removeTeam(form, mycmd) {
	var selectionArray = teamGrid.awsGrid("getSelectedRow");
	if (selectionArray.length > 0) {
		awsui.MessageBox.confirm(提示, 确定要删除吗, function() {
			var selectList = "";
			$(selectionArray).each(function(index, dom) {
				selectList += " " + dom.id;
			});
			if (selectList != '') {
				var arr = selectList.split(' ');
				arr.shift();
				// 去除第一个空格
				selectList = arr.join(' ');
			}
			awsui.ajax.request({
				url : './jd',
				method : 'POST',
				data : {
					sid : form.sid.value,
					cmd : mycmd,
					team_id : selectList
				},
				ok : function(r) {
					parentTree = parent.orgTree;
					var id = "AWS_NODE_RT_ID_Team";
					var node = parentTree.getNodeById(id);
					parent.loadOrgTreeNode(node);
					parent.OrgListZone.location = encodeURI("./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_ORG_TEAM_LIST&pid="+parid);
				}
			});
		});
	} else {
		$.simpleAlert(请选择要删除的记录, "info", 1000, {
			model : true
		});
	}

}

function openGradeSecurity(form, teamId) {
	var dlg = FrmDialog.open({
		title: 共享群组,
		width : 650,
		height: 430,
		url : "./w",
		data : {
			sid : $("input[name=sid]").val(),
			cmd : "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId : teamId,
			resourceType : "platform.shareTeam"
		},
		buttons : [{
			text : 添加,
			cls : "blue",
			handler : function() {
				dlg.win().saveAC();
			}
		}, {
			text : 关闭,
			handler : function() {
				dlg.close();
			}
		}]
	});
}

function execMyCommand2(obj,form, team_id, mycmd, teamName,teamType) {
	var htmlSrc = "./w?sid=" + form.sid.value + "&cmd=" + mycmd + "&team_id=" + team_id+'&opType=updateTeam&teamType='+teamType;
	if (mycmd == 'CONSOLE_M_ORG_TEAM_OPEN') {
		addTeamTab(team_id, teamName, htmlSrc);
	} else if (mycmd == 'CONSOLE_M_ORG_TEAM_MEMBER_LIST') {
		addTeamTab('G_' + team_id, teamName, htmlSrc);
	} else {
		var targetid;
		if(mycmd=='CONSOLE_M_ORG_TEAM_ARRORUP'){ //向上
			targetobj = $($(obj).parent().parent().parent())[0].previousSibling;
			targetid = $(targetobj).find('.monospaced')[0].innerText;
		}else{  //向下移动
			targetobj = $($(obj).parent().parent().parent())[0].nextSibling;
			targetid = $(targetobj).find('.monospaced')[0].innerText;
		}		
		awsui.ajax.request({
			url : './jd',
			method : 'POST',
			dataType : 'json',
			data : {
				sid : form.sid.value,
				cmd : mycmd,
				team_id : team_id,
				pid : teamType,
				targetid : targetid
			},
			ok : function(r) {
					window.location = encodeURI("./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_ORG_TEAM_LIST&pid="+teamType);
					var id = "AWS_NODE_RT_ID_Team";
//					if(pid=='public'){
//						id='AWS_NODE_OT_ID_public';
//					}else if(pid=='private'){
//						id='AWS_NODE_OT_ID_private';
//					}
					var node = parent.orgTree.getNodeById(id);
					parent.loadOrgTreeNode(node);

			}
		});
	}

}

function addTeamTab(team_id, teamName, htmlSrc) {
    if (parent.orgTab.existsTab(team_id)) {
        parent.orgTab.focusTab(team_id);
    }else{
        var setting = {
            item : {
                title : teamName,
                index : team_id
            },
            contextMenu : true,
            contextMenuTarget : "contextMenu1",
            close : true
        };
        if (!parent.orgTab.existsTab(team_id)) {
            $("<iframe index='" + team_id + "' frameborder='0' height='100%' width='100%' class='awsui-layout-iframe' src='" + htmlSrc + "'></iframe>").appendTo(parent.orgTab.tabContentPanel);
        }
        parent.orgTab.addTab(setting);
	}

}
