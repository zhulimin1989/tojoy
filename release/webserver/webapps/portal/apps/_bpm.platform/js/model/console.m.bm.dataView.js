function createModelCategory(){
	var options = {
		title : "提示",
		content:"请输入模型分类名称:</br><input id='model_category_input' style='width:100%' value= ''/>",
		onConfirm : function(){
			var text = $('#model_category_input').val();
			if(text.indexOf(' ')!=-1){
				awsui_alert('提示','不允许输入空格等特殊字符');
				return false;
				}else{
					createCategory(text);
			}
		}
	};
	$.confirm(options);
	return false;
}
// 新建分类
function createCategory(categoryName) {
	if (categoryName == '') {
		awsui_alert('提示','模型分类名称不允许为空！');
		return false;
	}
	awsui.ajax.request({
		url : '../ajax',
		method : 'POST',
		data : {
			sid : document.getElementById('sid').value,
			cmd : "CONSOLE_M_CATEGORY_CREATE",
			categoryName : categoryName
		},// end params
		failure : function(response, options) {
			awsui_alert('操作失败','操作失败！可能是网络超时！');
			return false;
		},// end failure block
		success : function(response, options) {
			if(response == 'ajax_fail'){
				awsui_alert('错误','【'+categoryName+'】模型分类已存在');
				return false;
			}
			//刷新部门树
			refreshTree();
		}// end success block
	});
}
function refreshTree(){
	var bmnvWin= parent.document.getElementById('bm_navigation').contentWindow;
	bmnvWin.refreshBMTree();
}

function removeModelCategory(){
	var delChecked=selectDelChecked().toString();
	if (delChecked==''){
		awsui_alert('提示','请选择您要删除的模型分类。');
		return false;
	}else if(delChecked=='false'){
		awsui_alert('提示','您选择模型分类不可删除。');
		return false;
	}
	var options = {
		title : "提示",
		content:"确认要将选定的分类删除吗？",
		onConfirm : function(){
			awsui.ajax.request({
				url : '../ajax',
				method : 'POST',
				data : {
					sid : document.getElementById('sid').value,
					cmd : "CONSOLE_M_CATEGORY_REMOVE",
					id : delChecked
				},
				failure : function(response, options) {
					awsui_alert('操作失败','操作失败！可能是网络超时！');
					return false;
				},
				success : function(response, options) {
					refreshTree();
				}
			});
		}
	};
	$.confirm(options);
	return false;
}
// 根据状态判断所选取择的模型分组,0:不可删除;1,可以删除
function selectDelChecked() {
	var x = "";
	var y = "";
	var form = frmMain;
	for (var i = 0; i < form.elements.length; i++) {
		if ((true == form.elements[i].checked)
				&& (form.elements[i].type == 'checkbox')) {
			if (form.elements[i].getAttribute('checkDeleteFlags') == '0') {
				x = (x + " " + form.elements[i].getAttribute('categoryName'));
				y=false;//当所选择的模型分类不能删除时,终止遍历,返回false值
				break;
			} else if (form.elements[i].getAttribute('checkDeleteFlags') == '1') {
				y = (y + " " + form.elements[i].value);
			}

		}
	}
	return y;
}
function modifyModelCategory(){
	var id = selectChecked(frmMain);
	if (id == '') {
		awsui_alert('提示','请选择您要修改的模型分类');
		return false;
	}
	var ids = id.trim().split(" ");
	var count = 0;
	for (var i = 0; i < ids.length; i++) {
		if (ids[i].length > 0) {
			++count;
		}
	}
	if (count > 1) {
		awsui_alert('提示','只能选择一个模型分类');
		return false;
	}
	var options = {
		title : "提示",
		content:"请修改模型分类名称:</br><input id='model_category_input' style='width:100%' value= ''/>",
		onConfirm : function(){
			var text = $('#model_category_input').val();
			if(text.indexOf(' ')!=-1){
				awsui_alert('提示','不允许输入空格等特殊字符');
				return false;
			}else{
				modifyCategory(text,id);
			}
			
		}
	};
	$.confirm(options);
	
	return false;

}
// 更改分类名称
function modifyCategory(categoryName, id) {
	if (categoryName == '') {
		awsui_alert('提示','模型分类名称不允许为空！');
		return false;
	}
	if (id == 'root') {
		awsui_alert('提示','业务模型分类不允许修改');
		return false;
	}
	awsui.ajax.request({
		url : '../ajax',
		method : 'POST',
		data : {
			sid : document.getElementById('sid').value,
			cmd : "CONSOLE_M_CATEGORY_MODIFY",
			id : id,
			categoryName : categoryName
		},// end params
		failure : function(response, options) {
			awsui_alert('操作失败','操作失败！可能是网络超时！');
			return false;
		},// end failure block
		success : function(response, options) {
			refreshTree();
		}// end success block
	});
	return false;
}
function trim(str){  //删除左右两端的空格
 return str.replace(/(^\s*)|(\s*$)/g, "");
}
function mergeModelCategory(){
	var selectList = selectChecked(frmMain);
	if (selectList == '') {
		awsui_alert('提示','请选择您要合并的模型分类。');
		return false;
	}
	selectList = trim(selectList);
	if (selectList.indexOf(" ") == -1) {
		awsui_alert('提示', '请至少选定2个要合并的模型分类。');
		return false;
	}
	if (selectList.length > 0) {
		if (selectList.substring(0, 4) == 'root') {
			awsui_alert('提示', '业务模型分类不允许合并。');
			return false;
		}
	}
	var options = {
		title : "提示",
		content:"请输入合并后的新模型分类名称:</br><input id='model_category_input' style='width:100%' value= ''/>",
		onConfirm : function(){
			var text = $('#model_category_input').val();
			if(text.indexOf(' ')!=-1){
				awsui_alert('提示', '不允许输入空格等特殊字符');
				return false;
				}else{
					mergeCategory(text,selectList);
			}
		}
	};
	$.confirm(options);
}
// 合并
function mergeCategory(categoryName, selectList) {
	if (categoryName == '') {
		awsui_alert('提示', '模型分类名称不允许为空！');
		return false;
	}
	awsui.ajax.request({
		url : '../ajax',
		method : 'POST',
		data : {
			sid : document.getElementById('sid').value,
			cmd : "CONSOLE_M_CATEGORY_MERGE",
			id : selectList,
			categoryName : categoryName
		},
		failure : function(response, options) {
			awsui_alert('操作失败', '操作失败！可能是网络超时！');
			return false;
		},
		success : function(response, options) {
			refreshTree();
		}
	});
	return false;
}
function authModelCategory(){
	var id = selectChecked(frmMain);
	if (id == '') {
		awsui_alert('提示', '请选择您要授权的模型分类');
		return false;
	}
	var ids = id.trim().split(" ");
	var count = 0;
	for (var i = 0; i < ids.length; i++) {
		if (ids[i].length > 0) {
			++count;
		}
	}
	if (count > 1) {
		awsui_alert('提示', '只能选择一个模型分类');
		return false;
	}
	openAc(ids, 'SYS_MODEL_CATEGORY');
	return false;
}
// 打开一个分配权限组dialog
function openAc(id, categoryName) {
	FrmDialog.open({
		title : "模型管理员授权",
		width : 750,
		height : 380,
		url : "./w",
		data : {
			sid : $("input[name=sid]").val(),
			cmd : "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId : id,
			resourceType : categoryName
		},
		buttons : [{
					text : '添加',
					cls : "blue",
					handler : function() {
						FrmDialog.win().saveAC();
					}
				}, {
					text : '关闭',
					handler : function() {
						FrmDialog.close();
					}
				}]
	});
}

// 当前拖动对象
var currentMoveObj = null;
var relLeft;
var relTop;

function f_down(obj) {
	if (document.all) {
		document.getElementById("bmDataView").style.cursor = "move";
		currentMoveObj = obj;
		// 让对象捕捉鼠标事件，跟随鼠标做出响应
		currentMoveObj.setCapture();
		currentMoveObj.style.position = "absolute";

		relLeft = event.x - currentMoveObj.style.pixelLeft;
		relTop = event.y - currentMoveObj.style.pixelTop;
	}
}

if (document.all) {
	window.document.attachEvent('onmouseup', function() {
		if (currentMoveObj != null) {
			currentMoveObj.releaseCapture();
			currentMoveObj = null;
		} else {
		}
	});
}

function f_move(obj) {
	if (document.all) {
		if (currentMoveObj != null) {
			currentMoveObj.style.pixelLeft = event.x - relLeft;
			currentMoveObj.style.pixelTop = event.y - relTop;
		}
	}
}
function f_up(obj) {
	if (document.all) {
		document.getElementById("bmDataView").style.cursor = "auto";
	}
}