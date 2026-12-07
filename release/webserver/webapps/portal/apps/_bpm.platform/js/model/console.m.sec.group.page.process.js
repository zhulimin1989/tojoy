var orgTree;
var awsTreeNode;
$(document).ready(function(){
	//初始化toolbar
	initToolBar();
	//授权
	$("#btnSave").click(function() {
		execMyCommand(document.frmMain, 'CONSOLE_M_SEC_GROUP_PROCESS_SAVE');
	});
	//刷新
	$("#btnRefresh").click(function() {
		execMyCommand(document.frmMain, 'CONSOLE_M_SEC_GROUP_PROCESS_OPEN');
	});
	//全部选中
	$("#btnSelectAll").click(function() {
		selectList(document.frmMain, 'checked');
	});
	//全部不选
	$("#btnSelectNone").click(function() {
		selectList(document.frmMain, '');
	});
	//流程树面板自适应窗口大小
//	resizeTreePanel();
	
	var setting = {//可选中
			autoHeight:true,
			checkbox:true,
			dblClickToExpand:true,
			event:{
				afterExpand: function (node) {
					if (!isSuperMaster) {
						$("input[type=checkbox]").addClass("disable").attr("disabled", "disabled");
					}
				},
				afterLoad: function () {//tree加载完成后执行
					if (!isSuperMaster) {
						$("input[type=checkbox]").addClass("disable").attr("disabled", "disabled");
					}
				}
				
			}
	};
	setting.dataModel = {
		data:bpaTreeData
	};
	awsTreeNode = awsui.tree.init($("#processtree"), setting);
	$("#processtree").css("overflow","hidden");
 });
function initToolBar() {
	if (isSuperMaster) {
		$('#btnSave').attr("style", "display:");
	}
}

function execMyCommand(form, mycmd) {
	form.cmd.value = mycmd;
	if (mycmd == 'CONSOLE_M_SEC_GROUP_PROCESS_SAVE') {
		form.securityList.value = selectChecked(form);
		awsui.ajax.request({
			type : "POST",
			url : "./jd",
			data : {
				sid : frmMain.sid.value,
				cmd : mycmd,
				securityList : form.securityList.value,
				groupId : form.groupId.value
			},
			alert : false,
			dataType : "json",
			success : function(r) {
				if (r.result == "ok") {
					$.simpleAlert(r.msg, r.result, 2000);
				} else {
					$.simpleAlert(r.msg, "info", 2000, {
						callback : function() {
							location.href = encodeURI("./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_MOBILEAPP_OPEN&groupId=" + form.groupId.value);
						}
					});
				}
			}
		});
	} else {
		$.simpleAlert('已刷新', "info", 1000, {
			model : true,
			callback : function() {
//				form.target = "_self";
//				form.submit();
//				disableAll(form);
			}
		});
	}
}
function selectChecked(form) {
	var x = "";
	for (var i = 0; i < form.elements.length; i++) {
		if ((true == form.elements[i].checked) && (form.elements[i].type == 'checkbox')) {
			x = (x + " " + form.elements[i].value);
		}
	}
	return x;
}
function selectList(form, checkflag) {
	for (var i = 0; i < form.elements.length; i++) {
		if (!form.elements[i].disabled)
			form.elements[i].checked = checkflag;
	}
}

function resizeTreePanel() {
	$(window).resize(function() {
		var winHeight = $(window).height();
		$("#processtreepanel").height(winHeight-62);
		$("#processpanel").height(winHeight-58);
	});
	$(window).trigger('resize');
}