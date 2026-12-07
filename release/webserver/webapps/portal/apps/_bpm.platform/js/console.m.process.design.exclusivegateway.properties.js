var tree;
var treeData;
//默认网关  默认状态
var processProperties;

$(document).ready(function() {
    initTree();
    var elementProperties = JSON.parse(unescape(extendParamJson));
    processProperties = elementProperties.defaultSequenceFlow;
    if(processProperties == "" || processProperties == undefined){
        $("#defaultSequenceFlow").value = "";
        gateWay_btn(false);
    }else{
        $("#defaultSequenceFlow").value = processProperties;
        gateWay_btn(true);
    }
    select_data(processProperties);
    consolePropertiesListClickEvent.init("#default_gateway_content");
});

function getParam(type) {
	var t = "root";
	if (type) {
		t = type;
	}
	var param = {
		sid : sessionId,
		cmd : "CONSOLE_M_PROCESS_EXCLUSIVEGATEWAY_DATA_JSON",
		processDefId : proId,
		extJson : extendParamJson,
		elementId : elementId,
		type : t
	};
	return param;
}

function beforeDrag(treeNode) {
	if (treeNode.id == 0) {
		return false;
	}
	return true;
}

function beforeDrop(target, source, sort) {
	var point = sort;
	if (target.id == source.id) {//自己拖拽到自己
		$.simpleAlert(位置无效, "info", 2000);
		return false;
	}
	if (!sort) {
		$.simpleAlert(位置无效, "info", 2000);
		return false;
	}
	var treeNode = tree.getRootNode()[0];
	var str = "";
	return target ? target.drop !== false : true;

}

function onDrop(target, source, sort) {
	//获取树的数据源
	if (!treeData) {
		treeData = tree.config.data;
	}
	//调整数据源的位置及orderIndex和name;
	var sourceIndex,
	    targetIndex;
	for (var i = 0; i < treeData.length; i++) {
		if (treeData[i] == source)
			sourceIndex = i;
		if (treeData[i] == target)
			targetIndex = i;
	}

	if (sourceIndex < targetIndex) {
		var j = sourceIndex;
		var end = targetIndex + 1;
		if (sort == "above") {
			end = targetIndex;
		}
		for (var i = j + 1; i < end; i++) {
			var temp = treeData[j];
			var tempOrderIndex = treeData[i].orderIndex;
			treeData[j] = treeData[i];
			treeData[j].orderIndex = temp.orderIndex;
			treeData[i] = temp;
			treeData[i].orderIndex = tempOrderIndex;
			treeData[i].name = i + "." + treeData[i].name.substring(treeData[i].name.indexOf(如果 + "["));
			treeData[j].name = j + "." + treeData[j].name.substring(treeData[j].name.indexOf(如果 + "["));
			parent.BPMNBiz.setLinkerOrderIndex(treeData[i].id, treeData[i].orderIndex);
			parent.BPMNBiz.setLinkerOrderIndex(treeData[j].id, treeData[j].orderIndex);
			j++;
		}
	} else {
		var j = sourceIndex;
		var end = targetIndex;
		if (sort == "above") {
			end = targetIndex - 1;
		}
		for (var i = sourceIndex - 1; i > targetIndex; i--) {
			var temp = treeData[j];
			var tempOrderIndex = treeData[i].orderIndex;
			treeData[j] = treeData[i];
			treeData[j].orderIndex = temp.orderIndex;
			treeData[i] = temp;
			treeData[i].orderIndex = tempOrderIndex;
			treeData[i].name = i + "." + treeData[i].name.substring(treeData[i].name.indexOf(如果 + "["));
			treeData[j].name = j + "." + treeData[j].name.substring(treeData[j].name.indexOf(如果 + "["));
			parent.BPMNBiz.setLinkerOrderIndex(treeData[i].id, treeData[i].orderIndex);
			parent.BPMNBiz.setLinkerOrderIndex(treeData[j].id, treeData[j].orderIndex);
			j--;
		}
	}

	tree.config.data = treeData;
	tree.refresh({
		id : "AWS_ExclusiveGateway_Root",
		data : treeData
	});
}

function setOrderIndexByOutGoing(outgoing, uuid, orderIndex) {
	for (var i = 0; i < outgoing.length; i++) {
		var obj = outgoing[i];
		if (obj.id == uuid) {
			obj.orderIndex = parseInt(orderIndex);
			break;
		}
	}
}

function setOrderIndexByArray(array, uuid, orderIndex) {
	for (var i = 0; i < array.length; i++) {
		var obj = array[i];
		if (obj.uuid == uuid) {
			obj.orderIndex = parseInt(orderIndex);
			break;
		}
	}
}

function getAllChildrenNodes(treeNode, result, targetNode, source) {
	if (treeNode.open != undefined) {
		var childrenNodes = tree.getChildrenByPid(treeNode.id);
		var tmpData = [];
		$("ul li[li_index]").each(function(j) {
			var nodeId = $(this).attr("li_index");
			for (var i = 0; i < childrenNodes.length; i++) {
				var node = childrenNodes[i];
				if (node.id == nodeId) {
					tmpData.push(node);
				}
			};
		});
		childrenNodes = tmpData;
		if (childrenNodes) {
			for (var i = 0; i < childrenNodes.length; i++) {
				if (childrenNodes[i]) {
					if (i == childrenNodes.length - 1) {
						result += childrenNodes[i].id + "-" + childrenNodes[i].orderIndex + '-' + (i + 1) + '-' + $("#sequenceflow" + childrenNodes[i].id).val();
					} else {
						result += childrenNodes[i].id + "-" + childrenNodes[i].orderIndex + '-' + (i + 1) + '-' + $("#sequenceflow" + childrenNodes[i].id).val() + '|';
					}
				}
			}
		}
	}
	return result;
}

function initTree() {
	$.ajax({
		type : "POST",
		dataType : "JSON",
		async : false,
		url : "./w",
		data : getParam(),
		success : function(datas) {
			var setting = {
				event : {
					// onClick:AppDevelop.clickNode,
					beforeExpand : loadData,
					beforeDrag : beforeDrag,
					beforeDrop : beforeDrop,
					onDrop : onDrop
				},
				sort : true,
				dblClickToExpand : true,
				animate : true,
				animateTime : 300,
				sort : true,
				dataModel : {
					data : datas
				}
			};
			tree = awsui.tree.init($("#exclusivegateway"), setting);
		}
	});
}

function loadData(treeNode) {
	//如果是父节点并且存在子节点执行加载
	if (treeNode.open != null && !tree.exsitsChildren(treeNode.id)) {
		var dataModel = {
			url : "./w",
			params : getParam('getChildren'),
			method : "POST",
			dataType : "JSON"
		};
		var data = tree.getData(dataModel);
		tree.buildChilren(data, treeNode);
	}
}

function loadRootData(treeNode) {
	var dataModel = {
		url : "./w",
		params : getParam('getChildren'),
		method : "POST",
		dataType : "JSON"
	};
	var data = tree.getData(dataModel);
	tree.buildChilren(data, treeNode, "reload");
}

// 展开根下节点
function treeExpand() {
	var currentnode = tree.getRootNode();
	id = currentnode[0].id;
	var treeItem = tree.config.treeObj.find("[tbindex='" + id + "']");
	tree.expandNode(treeItem);
}

// function changeDefaultSequence() {
// 	var elementId = jQuery("#elementId").val();
// 	var defaultSequenceFlow = jQuery("#defaultSequenceFlow").val();
// 	parent.BPMNBiz.setDefaultLine(elementId, defaultSequenceFlow);
// 	setDefaultLineStyle();
// }

//默认网关开关 初始化
function gateWay_btn(flag){
    var gateWayOpt = {
        showtextflag : false,
        color : '#82b1ec',//开背景色
        onBtnColor: "#1a73e8",
        onColor: "#1a73e8",
        secondaryColor : '#bdc1c6',//关背景色
        swwidth : 30,//宽度
        swheight : 12,//高度
        change: function () {
            if ($("#default_gateway").prop("checked") == true) {
                $("#gateWayDiv").show();
                var defaultId = $("#defaultSequenceFlow option:first").val();
                select_data(defaultId);
                $("#defaultSequenceFlow").val(defaultId);
                var eleId = $("#elementId").val();
                parent.BPMNBiz.setDefaultLine(eleId, defaultId);   //去除 网关默认 横线
                setDefaultLineStyle();
            } else {
                $("#gateWayDiv").hide();
                $("#defaultSequenceFlow").val("");
                var vid = $("#defaultSequenceFlow").val();
                var eleId = $("#elementId").val();
                parent.BPMNBiz.setDefaultLine(eleId, vid);   //去除 网关默认 横线
                setDefaultLineStyle();
            }
        }
    };
    var default_gateway = $("#default_gateway").switchButton(gateWayOpt);
    if(flag){
        $("#gateWayDiv").show();
    }
    default_gateway.changeStatus(flag);
}

function select_data(vid) {
    var defaultName = "无";
    var result = selectOption2Arr("defaultSequenceFlow",defaultName,vid);
    var gateWayData = result.data;
    defaultName = result.btnName;
	if (typeof parent.isReadOnlyAppAuth != 'undefined' && parent.isReadOnlyAppAuth) {
		gateWayData = [];
	}
    $("#gateWayDiv").downSelect([ // 每行对应的按钮列表
        {
            btnId: "gateWayOption_new",
            name: defaultName,
            type: "radio",//单选类型的
            width:"100%",
            active: true,
            popbox: {
                width: 300,
                dataList: gateWayData
            },
            callback: function (btnId, item) {
                $("#"+btnId).find(".console-menu-btn-txt").text(item.find('.title').text());
                var vid = item.find('.title').parent().parent().attr("id");
                $("#defaultSequenceFlow").val(vid);
                parent.BPMNBiz.setDefaultLine($("#elementId").val(), vid);  //添加 网关默认 横线
                setDefaultLineStyle();
            }
        }
    ]);
    $("#gateWayOption_new").css("max-width",'80%');
}

/**
 * select的option选项转换为Array
 * @param id select的id
 * @param btnName popbox按钮显示内容（select被选中的选项的内容）
 * @param processProperties 默认网关的ID
 */
function selectOption2Arr(id,btnName,processProperties){
    var arr = new Array(); //定义数组
    $("#"+id+" option").each(function(){ //遍历全部option
        var json = {};
        var val = $(this).val();
        var txt = $(this).text(); //获取option的内容
        json.name = txt;
        json.id=val;
        if(processProperties == val){
            json.active = true;
            btnName = txt;
        }
        arr.push(json);
    });
    return {data:arr,btnName:btnName};
}