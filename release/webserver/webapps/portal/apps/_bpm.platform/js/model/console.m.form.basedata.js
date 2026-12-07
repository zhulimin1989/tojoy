var wUnit;
var hUnit;
try {
	if (parent.isReadOnlyAppAuth) {
		document.write('<script type="text/javascript" src="../apps/_bpm.platform/js/model/console.m.model.detail.readonly.js"><\/script>');
	}
} catch (e) {
}

$(document).ready(function(){
	try {
		if (parent.isReadOnlyAppAuth) {
			$("input").attr('disabled', 'disabled');
		}
	} catch (e) {
	}
	var opt={};
	//添加返回uid的配置
	opt.showUid=true;
	initBasicInfo();
	var h=parent.$("iframe[id*='frmbasicInfo']").height()+1;
	$("#container").height(h);
	var w=$("#formTitle").width();
	if ($.browser.isFirefox) {
		$("#formTitle").css("width", '101%');
	}
	var sid=$('input[name="sid"]').val();
	var formURL=$('#formUrl').val();
	//渲染@公式
	$('#formUrl').atFormula({
		sid : sid
	});
	$('#formUrl').on("keyup",function(){
		var val=$(this).val();
		if(val==""){
			$("#urlHeightTr").hide();
		} else {
			$("#urlHeightTr").show();
		}
	});
	if (formURL == "") {
		$('#urlHeightTr').hide();
	} else {
		$('#urlHeightTr').show();
	}
	var currentObj = $('<pre>').hide().appendTo(document.body);
	$(currentObj).html($("#createUser").val()).css('font', "normal 13px ");
	var width = currentObj.width();
	currentObj.remove();
	$('#createUserText').width(width + 10);
	$("#processAdministrator").width(jQuery('#createUserText').parent().parent().width() - $('#createUserText').width());
	$("#processAdministrator").css("margin-left", "-4px");
	$("#createUserText").next().css("border-left", "none");
	$("#processMangeRole").width(jQuery('#createUserText').parent().parent().width() + 4);
	$("#processMangeRole").css("margin-top", "4px");
});

function styleChangeFun() {
	parent.isSave = false;
	parent.updateStyle = true;
}

//获取移除后的数字
function removeUnit(size){
	var newSize = size;
	if (size != "") {
		newSize = parseInt(size);
	}
	return newSize;
}

//获取单位
function getUnit(size){
	var unit="px";
	if(size!=""){
		var newSize = parseInt(size);
		unit = size.substring((new String(newSize).length), size.length);
	}
	if(unit==""){
		unit="px";
	}
	return unit;
}

/**
 *初始化基本信息
 */
function initBasicInfo(){
	var dom = parent.editor.dom, divElm, data;
	divElm = parent.editor.dom.get("aws-form-container");//parent.editor.dom.getParent(parent.editor.selection.getStart(), 'div');
	if (!divElm) {
		return;
	}
	$("#width").val(removeUnit(dom.getStyle(divElm, 'width')));
	$("#wUnit").val(getUnit(dom.getStyle(divElm, 'width')));
	wUnit = getUnit(dom.getStyle(divElm, 'width'));
	$("#height").val(removeUnit(dom.getStyle(divElm, 'height')));
	$("#hUnit").val(getUnit(dom.getStyle(divElm, 'height')));
	hUnit = getUnit(dom.getStyle(divElm, 'height'));
	$("#paddingLeft").val(removeUnit(dom.getStyle(divElm, 'padding-left')));
	//$("#plUnit").val(getUnit(dom.getStyle(divElm, 'padding-left')));
	$("#paddingTop").val(removeUnit(dom.getStyle(divElm, 'padding-top')));
	//$("#ptUnit").val(getUnit(dom.getStyle(divElm, 'padding-top')));
	$("#paddingRight").val(removeUnit(dom.getStyle(divElm, 'padding-right')));
	//$("#prUnit").val(getUnit(dom.getStyle(divElm, 'padding-right')));
	$("#paddingBottom").val(removeUnit(dom.getStyle(divElm, 'padding-bottom')));
	//$("#pbUnit").val(getUnit(dom.getStyle(divElm, 'padding-bottom')));
	$("#marginLeft").val(removeUnit(dom.getStyle(divElm, 'margin-left')));
	//$("#mlUnit").val(getUnit(dom.getStyle(divElm, 'margin-left')));
	$("#marginTop").val(removeUnit(dom.getStyle(divElm, 'margin-top')));
	//$("#mtUnit").val(getUnit(dom.getStyle(divElm, 'margin-top')));
	$("#marginRight").val(removeUnit(dom.getStyle(divElm, 'margin-right')));
	//$("#mrUnit").val(getUnit(dom.getStyle(divElm, 'margin-right')));
	$("#marginBottom").val(removeUnit(dom.getStyle(divElm, 'margin-bottom')));
	//$("#mbUnit").val(getUnit(dom.getStyle(divElm, 'margin-bottom')));
}

/**
 *设置编辑值
 */
function setEditorValue(){
	parent.editor.focus();
	if ($("#hUnit").val() != hUnit || $("#wUnit").val() != wUnit) {
		parent.isSave = false;
		parent.updateStyle = true;
	}
	var dom = parent.editor.dom, divElm, data;
	divElm = parent.editor.dom.getParent(parent.editor.selection.getStart(), 'div');
	if (!divElm) {
		return;
	}
	parent.editor.undoManager.transact(function () {
		parent.editor.dom.setAttrib('aws-form-container', 'style', '');
		var css = {};
		css = {
			width: $("#width").val()+$("#wUnit").val(),
			height: $("#height").val()+$("#hUnit").val(),
			paddingLeft: $("#paddingLeft").val()+"px",
			paddingRight:$("#paddingRight").val()+"px",
			paddingTop:$("#paddingTop").val()+"px",
			paddingBottom:$("#paddingBottom").val()+"px",
			marginLeft:$("#marginLeft").val()+"px",
			marginRight:$("#marginRight").val()+"px",
			marginTop:$("#marginTop").val()+"px",
			marginBottom:$("#marginBottom").val()+"px"
		};
		parent.editor.dom.setStyles(divElm, css);
	});
	// parent.saveForm(false);
}
