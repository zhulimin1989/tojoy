/**
 * mapping配置
 * autor kongdb
 */
var inMappingUI;
var outMappingUI;
var _line = "_line_";
var dragTmp = "";
var imgUrl = "../commons/img/arrow_right.gif";
var resultImg = "<img src='" + imgUrl + "'>";
var lines = new Array();
var setting = {dblClickToExpand : true, opDefDblClick : true};
var connectStyle = {};
var isReadOnlyAppAuth = false;
try {
	if (parent.parent.isReadOnlyAppAuth) {
		isReadOnlyAppAuth = true;
	}
} catch (e) {
}
//定义数组的contains方法
Array.prototype.contains = function(item) {
	for (var i = 0, l = this.length; i < l; i++) {
		if (this[i] == item) {
			return true;
		}
	}
	return false;
};
// --------------combobox树搜索扩展--------------
function getParentData(data,dataItem){
	var result = "";
	for(var i = 0, l = data.length; i < l; i++){
		if(dataItem.pid==data[i].id){
			result = data[i];
		}
	}
	return result;
}
function getDatasByName(data,value) {
	var result = [];
	value = value.toLowerCase();
	if(value==""){
		return data;
	}
	for (var i = 0, l = data.length; i < l; i++) {
		if (value!=""&&data[i].name.toLowerCase().indexOf(value)==0) {
			var parentData = getParentData(data,data[i]);
			if(parentData!="" && !result.contains(parentData))
			{
				result.push(parentData);
			}
			result.push(data[i]);
		}
	}
	return result;
}

function hasMapping(list) {
	return list != null && list.length > 0;
}

$(function(){
	if (isReadOnlyAppAuth) {
		$("#clearBt,.arrow-right").remove();
	}
	 jsPlumb.ready(function() {
		var inMapping,outMapping,inputParams,outputParams,inputMapping,outputMapping;
		inMapping = options.inMapping || [];
		outMapping = options.outMapping || [];
		inputParams = options.inputParams || [];
		outputParams = options.outputParams || [];
		inputMapping = options.inputMapping || [];
		outputMapping = options.outputMapping || [];

		// 没有输入映射
		var canIn = true, canOut = true;
		if (!hasMapping(inputParams)) {
			$("#toolbar-inMapping").hide();
			$("li[toolbarId=toolbar-inMapping]").hide();
			canIn = false;
		}

		// 没有输出映射
		if (!hasMapping(outputMapping)) {
			 $("#toolbar-outMapping").hide();
			 $("li[toolbarId=toolbar-outMapping]").hide();
			 canOut = false;
		}
		var tt = 当前服务不需要输入输出参数配置;
		if(options.mappingRemote == true){
			tt = "AWS" + 远程子流程暂不支持映射请参考文档通过事件实现数据对接;
		}
		if (!canIn && !canOut) {
			var noDataHtml = "";
			noDataHtml += '<div class="awsui-message-page">';
			noDataHtml += '	<div class="content">';
			noDataHtml += '	  <span class="icon" message-type="no_data"></span>';
			noDataHtml += '	  <span class="title">' + tt + '</span>';
			noDataHtml += '	</div>';
			noDataHtml += '</div>';
			var wW = $(window).width();
			var wH = $(window).height();
			$("#toolbar-area").prepend("<div id='noMappingMsg' style='width:" + wW + "px;height:" + wH + "px;'>" + noDataHtml + "</div>");
			awsuiMessagePage();
			//$("#toolbar-area").prepend("<div id='noMappingMsg' style='margin-top:120px;text-align: center;'>" + tt + "</div>");

			$(".arrow-right").hide();
		}else{
			$("#noMappingMsg").remove();
		}

		$("#toolbar-area").height(parent.$("#toolbar-area").height()-30);
		inMappingUI = new mappingUI("inMappingFromTree","inMappingToTree","toolbar-inMapping","inDragContainer","inFunctions");
		inMappingUI.load(inputMapping,inputParams,inMapping);
		 if (!isReadOnlyAppAuth) {
			 initFunction();
			 $(function () {
				 define(inMappingUI);
			 });
		 }
		outMappingUI = new mappingUI("outMappingFromTree","outMappingToTree","toolbar-outMapping","outDragContainer","outFunctions");
		$("#toolbar-outMapping").css("display","block");
		outMappingUI.load(outputParams,outputMapping,outMapping);
		 if (!isReadOnlyAppAuth) {
			 $(function () {
				 define(outMappingUI);
			 });
		 }
		$("#toolbar-outMapping").css("display", "none");
		if (!canIn && canOut) {
			$("li[toolbarId=toolbar-outMapping]").click();
		}
	    $("#toolbar-area").attr("tabindex",0);
		$("#toolbar-area").focus();
		$("#clearBt").click(function() {
			 var tt = $("#toolbar-outMapping");
			 var ui = tt.css("display") == "none" || tt.css("display") == null ?  inMappingUI : outMappingUI;
			 ui.jsplubmInst.deleteEveryConnection();
			 $.simpleAlert(连接已清空请保存生效, "info");
		});
	 });
});

//封装mappingUI
function mappingUI(mappingFromTree, mappingToTree, toolbarID, dragContainer, functions) {
	this.mappingFromTree = mappingFromTree;
	this.mappingToTree = mappingToTree;
	this.toolbarID = toolbarID;
	this.dragContainer = dragContainer;
	this.functions = functions;
	var connectorPaintStyle = {
            strokeWidth: 2,
            stroke: "#61B7CF",
            joinstyle: "round",
            outlineStroke: "white",
            outlineWidth: 2
        },
        connectorHoverStyle = {
            strokeWidth: 3,
            stroke: "#1e8151",
            outlineWidth: 5,
            outlineStroke: "white"
        },
        endpointHoverStyle = {
            fill: "#1e8151",
            stroke: "#1e8151"
        },
        endpointStyle = {
            stroke: "#7AB02C",
            fill: "#7AB02C",
            radius: 4,
            strokeWidth: 1
        };
	var ConnectionOverlaysData = [];
	if (!isReadOnlyAppAuth) {
		ConnectionOverlaysData = [["Arrow", {
			location: 1,
			id: "arrow",
			width: 12,
			length: 12
		}],
			["Label", {
				label: "X", id: "label", cssClass: "aLabel",
				events: {
					click: function (x, e) {
						that.deleteConnection(x.component);
					}
				}
			}]]
	}
	this.jsplubmInst = jsPlumb.getInstance({
        DragOptions:{cursor:'pointer'},
        Anchors: [ "Right","Left"],//连接点的默认位置、
        PaintStyle : connectorPaintStyle,
		HoverPaintStyle : connectorHoverStyle,
		EndpointStyle : endpointStyle,
		EndpointHoverStyle : endpointHoverStyle,
		MaxConnections : 1,
		ConnectionOverlays: ConnectionOverlaysData//连接覆盖图
    });
	var that = this.jsplubmInst;
	this.jsplubmInst.setContainer(document.getElementById(toolbarID));
	if (!isReadOnlyAppAuth) {
		this.jsplubmInst.bind('dblclick', function (connection, e) {
			that.deleteConnection(connection);
		});
		this.jsplubmInst.bind("click", function (connection, e) {
			removeSelectedCss();
		});
	} else {
		this.jsplubmInst.importDefaults({
			ConnectionsDetachable: false
		})
	}

 	$('.leftTree,.rightTree').scroll(
            function(){
            	that.repaintEverything();
            }
    )
}

// ie/firefox下隐藏切换后不显示连线
function tabClickCallback(id) {
	if (id.indexOf("in") != -1) {
		inMappingUI.jsplubmInst.repaintEverything();
	} else {
		outMappingUI.jsplubmInst.repaintEverything();
	}
}

mappingUI.prototype.load = function(fromTreeData, toTreeData, mappingData) {
	if (fromTreeData.length < 1) {
		$("#"+this.mappingFromTree).css({"border":"none","background":"none"});
	}
	if (toTreeData.length < 1) {
		$("#"+this.mappingToTree).css({"border":"none","background":"none"});
	}
	var that = this;
	setting.event = {
		beforeExpand : function(node) {
			var tt = $("#tree_ul_" + node.id);
			var expand = tt.css("display") == "none" || tt.css("display") == null;
			expCollaps(that, that.mappingFromTreeObj, expand, node, tt, true);
		},
		afterExpand:function(){
			expCollapsAfter(that);
		},
		afterCollapse : function(){
			this.afterExpand();
		}
	}
	setting.dataModel = {
		data : fromTreeData
	};

	this.fromTreeData = fromTreeData;
	this.toTreeData = toTreeData;
	this.mappingFromTreeObj = awsui.tree.init($("#" + this.mappingFromTree), setting);
	setting.event = {
			beforeExpand : function(node) {
				var tt = $("#tree_ul_" + node.id);
				var expand = tt.css("display") == "none" || tt.css("display") == null;
				expCollaps(that, that.mappingToTreeObj, expand, node, tt, false);
			},
			afterExpand:function(){
				expCollapsAfter(that);
			},
			afterCollapse : function(){
				this.afterExpand();
			}
		}
	setting.dataModel = {
		showLine : false,
		data : toTreeData
	};
	this.mappingToTreeObj = awsui.tree.init($("#" + this.mappingToTree), setting);
	changeAID(this);

	$("#" + this.dragContainer).width($("#toolbar-area").width() - 2 * $(".leftTree").width() -1);//包含滚动条宽度
	for (var i = 0, l = mappingData.length; i < l; i++) {
		var panels = mappingData[i].panels;
		if (panels != "" && panels != null) {
			drawAllPanels(panels, this);
		}
		drawAllLines(mappingData[i].lines, this);
	}
	if (isReadOnlyAppAuth) {
		$(".jtk-endpoint-anchor input").attr("disabled", "disabled");
		$(".jtk-endpoint-anchor img").remove();
	}

}

function expCollapsAfter(myUI, tree, expand, node, tt, leftTreeEvt) {
	myUI.jsplubmInst.repaintEverything();
}

function expCollaps(myUI, tree, expand, node, tt, leftTreeEvt) {
	var aa = tree.getNodeIdsByPid(node.id);
	var cs = myUI.jsplubmInst.getAllConnections();
	$.each(cs, function(i, o) {
			if(leftTreeEvt){
				if (o.sourceId.indexOf(myUI.mappingFromTree) > -1) { //如果连线出自左边树
					var idLeftNode = $("a#" + o.sourceId).attr("tbindex");
					if ($.inArray(idLeftNode, aa) != -1) { // 如果连线在collapse节点的子节点
						if (expand) {// 展开
							if(o.targetId.indexOf(myUI.mappingToTree) == -1 || $("a#" + o.targetId).is(':visible')){
								o.setVisible(true);
								$.each(o.endpoints, function(i, x) {
									x.setVisible(true);
								});
							}
						}else{// 折叠
							o.setVisible(false);
							$.each(o.endpoints, function(i, x){
								x.setVisible(false);
							});
						}
					}
				}
			}else{
				if (o.targetId.indexOf(myUI.mappingToTree) > -1) {
					var idRightNode = $("a#" + o.targetId).attr("tbindex");
					if ($.inArray(idRightNode, aa) != -1) {
						if (expand) {// 展开
							if (o.sourceId.indexOf(myUI.mappingFromTree) == -1 || $("a#" + o.sourceId).is(':visible')) {
								o.setVisible(true);
								$.each(o.endpoints, function(i, x) {
									x.setVisible(true);
								});
							}
						}else{// 折叠
							o.setVisible(false);
							$.each(o.endpoints, function(i, x){
								x.setVisible(false);
							});
						}
					}
				}
			}
	});
}

function autoMapping(leftNode, myUI, leftTree, toTreeData) {
	var fromTree = leftTree ? myUI.mappingFromTreeObj : myUI.mappingToTreeObj;
	var fromNode = fromTree.getNodeDomById(leftNode.id);
	 var source = fromNode.attr("id");
	 var filter = {};
	 filter[leftTree ? "source" : "target"] = source;
	 var c = myUI.jsplubmInst.getConnections(filter, true);
	 if (c && c.length > 0) {
		 return;
	 }

	 var p = leftNode.metaItem.path;
	 if (p.lastIndexOf('/') != -1) {
	 		p = p.substring(p.lastIndexOf('/'));
	 }

	 var find = false;
	 var toTree = leftTree ? myUI.mappingToTreeObj : myUI.mappingFromTreeObj;
	 $.each(toTreeData, function(i, rNode){
		 var rightNode = toTree.getNodeDomById(rNode.id);
		 var targetId = rightNode.attr("id");
		 var r = rNode.metaItem.path;
		 if (r.substring(r.length - p.length) == p) {
			 var filter ={};
			 filter[leftTree ? "target" : "source"] = targetId;
			 var c = myUI.jsplubmInst.getConnections(filter, true);
			 if (c && c.length > 0) {
				 return true;
			 }
			 if (leftTree) {
				doConnect(fromNode, rightNode, myUI);
			} else {
				doConnect(rightNode, fromNode, myUI);
			}
			find = true;
			return false;
		}
	 });
	 return find;
}

//原ztree tid不能唯一标识，此处重新定义a标签的id
function changeAID(myUI){
	$("#"+myUI.mappingFromTree).find("a").each(function(){
		var node = myUI.mappingFromTreeObj.getNodeById($(this).attr("tbindex"));
		var id = myUI.mappingFromTree+hex_md5(node.tId);
		$(this).attr("id",id);
	});
	$("#" + myUI.mappingToTree).find("a").each(function() {
		var node = myUI.mappingToTreeObj.getNodeById($(this).attr("tbindex"));
		var id = myUI.mappingToTree + hex_md5(node.tId);
		$(this).attr("id", id);
	});
}
function define(myUI){
	 var xx = $("#" + myUI.mappingFromTree).find("a");
	xx.draggable({
		scrollSensitivity : 40,
		helper : "clone",
		opacity : 0.7,
		scroll : false
	});
	xx.click(function(event) {
		selectedLineCss(myUI, $(this), event);
	}).dblclick(function() {
			var leftNode = myUI.mappingFromTreeObj.getNodeById($(this).attr("tbindex"));
			if (leftNode.pid == null) {// 父节点
				var toData = myUI.toTreeData;
				var rrr = myUI.mappingToTreeObj.getRootNode();
				if (rrr.length > 1) {
					var str = [];
					$.each(rrr, function(i, o){
							str.push("<option value='" + o.id + "'>" + o.name + "</option>");
					});
					$.confirm({
						title : 自动映射子节点到 + "...",
						content : "<select id='maptarget' style='width:100%'>" + str.join('') + "</select>",
						onConfirm:function(){
							var toId = $("#maptarget").val();
							var toTreeData = myUI.mappingToTreeObj.getNodesByPid(toId, null, false);
							var nn = myUI.mappingFromTreeObj.getNodesByPid(leftNode.id, null, false);
							$.each(nn, function(i, node) {
								autoMapping(node, myUI, true, toTreeData);
							});
						}
					});
				}else{
					awsui.MessageBox.confirm(提示, 自动映射该节点下节点吗 + "？", function(btn) {
						var nn = myUI.mappingFromTreeObj.getNodesByPid(leftNode.id, null, false);
						$.each(nn, function(i, node) {
							autoMapping(node, myUI, true, myUI.toTreeData);
						});
					});
				}
				return;
			}
			var find = autoMapping(leftNode, myUI, true, myUI.toTreeData);
			if (find === false) {
				$.simpleAlert(没有满足自动映射的节点, "info");
			}
		});
	 $("#"+myUI.mappingToTree).find("a").droppable({
	 		tolerance:"pointer",
		    hoverClass:"tmpTargetNode_inner",
		    over:function(event, ui){
		    	// 校验是否可以映射
		    	if(ui.draggable[0].tagName != "IMG"){
		    		var leftNode = myUI.mappingFromTreeObj.getNodeById(ui.draggable.attr("tbindex"));
					if (leftNode.canMapping === false) {
						return false;
					}
		    	}
				var rightNode = myUI.mappingToTreeObj.getNodeById($(this).attr("tbindex"));
				 if (rightNode.pid == null) {
					 return;
				 }
				if (rightNode != null  &&  rightNode.canMapping === false) {
					return false;
				}
				$(this).prepend("<img src='../commons/js/jquery/scripts/ui/at/img/e_forward.gif' style='position: absolute;'>");
		 	},
		 	out:function(event, ui){
		 		$(this).find("img").remove();
		 	},
	    	drop:function(event, ui){
	    		// 校验是否可以映射
	    	   	if(ui.draggable[0].tagName != "IMG"){
		    		var leftNode = myUI.mappingFromTreeObj.getNodeById(ui.draggable.attr("tbindex"));
					if (leftNode.canMapping === false) {
						return false;
					}
			   	   	var isP = ui.draggable.is('[parent]');
					if (isP && leftNode.metaItem.contextType == 'BO_DATA') {
						return false;
					}
				}

	    	   	var isP = $(this).is('[parent]');
				var rightNode = myUI.mappingToTreeObj.getNodeById($(this).attr("tbindex"));
				if (isP && rightNode.metaItem.contextType == 'BO_DATA') {
					return false;
				}
				if (rightNode != null  && rightNode.canMapping === false) {
					return false;
				}
				DrawLine(ui.draggable[0].tagName == "IMG" ? ui.draggable.parent() : ui.draggable, $(this), myUI);
	 			$(this).find("img").remove();
	    	}
		 }).click(function(event){
			 selectedLineCss(myUI,$(this),event);
		 });

	  //克隆面板
  $("#"+myUI.dragContainer).droppable({
			  	scope: 'tasks',
			  	hoverClass: 'drophover',
			  	drop: function(event, ui) {
			  		var dragId = getMaxId($(this),myUI)+1;
			  		var draggObj = searchTree.getNodeById(ui.draggable.attr("tbIndex"));
			  		var dragTempId	= draggObj.key;
			  		dragTmp = myUI.dragContainer+hex_md5(dragTempId)+"Temp"+dragId;
			  		var panel = {};
			  		var type;
			  		var value = draggObj.name;
			  		if(dragTempId=='constant'){
			  			type = "constantTemp";
			  			value = "";
			  		}else if(value.indexOf("(")<0){
			  			type = "noScripTemp";
			  		}else{
			  			type = "atScripTemp";
			  		}
		 	 		panel.id = dragTmp;
		 	 		panel._x = (event.offsetX?event.offsetX:ui.helper.offset().left);//firefox 没有event.offsetX
		 	 		panel._y = event.offsetY?event.offsetY:ui.helper.offset().top;
		 	 		panel.type = type;
		 	 		panel.value = value;
		 	 		loadPanel(panel,myUI);
			  	}
			});

	  var panelDropFun = function(){
			var selectedPanel = $("#"+myUI.toolbarID).find(".panelSelected").parents(".draggable");
	  		if(selectedPanel[0]){
				awsui.MessageBox.confirm(提示, 确定要删除选择的公式吗 , function (btn) {
		  			removePanel(selectedPanel[0].id,myUI);
		  		});
		  	}
	  }
  	$("#"+myUI.dragContainer).on("mouseover","div",function(){
  			var initstat = $(this).data("data-init");
			if (initstat === true) {
				return;
			}
  			$(this).data("data-init", true);
  			$(this).bind("dblclick", panelDropFun);
		  	myUI.jsplubmInst.draggable($(this).attr("id"), {
			  	scope: 'inner',
			  	handle:'.atScriptTD',
			  	scroll : true
		  	});
		  	var result = $(this).find(".result");
		  	var resultImg = result.find("img");
		  	resultImg.draggable({
			   helper:'clone',
			   opacity:0.7
		    });
		  	result.click(function(event){
		  		selectedLineCss(myUI,$(this),event);
		  	});
		  	$(this).find(".atScriptTD").click(function(event){
		  		removeSelectedCss();
		  		$(this).addClass("panelSelected");
				$(document).one("click", function () {//对document绑定一个影藏Div方法
		  			$(".panelSelected").removeClass("panelSelected");
				});
				event.stopPropagation();//阻止事件向上冒泡27
	  		});
		    var atParams = $(this).find(".atParams");
		    atParams.each(function(){
		    	$(this).droppable({
		    	    tolerance:"pointer",
			    	hoverClass:"tmpTarget",
			    	over:function(event, ui){
		    			$(this).append("<img src='../commons/js/jquery/scripts/ui/at/img/e_forward.gif' style='left:-14px;margin-top: 3px;'>");
			    	},
			    	out:function(event, ui){
			    		$(this).find("img").remove();
			    	},
			    	drop:function(event, ui){
		    			DrawLine(ui.draggable[0].tagName=="IMG"?ui.draggable.parent():ui.draggable,$(this),myUI);
			    		lines.push({"from":ui.draggable.attr("id"),"to":$(this).attr("id")});
			    		$(this).find("img").remove();
			    	}
		    	}).click(function(event){
		    		selectedLineCss(myUI,$(this),event);
		    	});
		    });
	  });

  	$(document).on("keydown",function(event){
		  	if(event.keyCode==46) {
		  		panelDropFun();
		  	}
		});
}

function getAllLines(myUI){
	var lines = new Array();
	var cs = myUI.jsplubmInst.getAllConnections();
	$.each(cs,  function(i, conn){
			lines.push({
				"from" : conn.sourceId,
				"to" : conn.targetId
			});
	});
	return lines;
}
//加载函数面板
function loadPanel(panel,myUI){
	var newDiv = "<div class='draggable uipanel'><table width=100%>";
	if(panel.type=="atScripTemp"){//有参数@公式
		var method = panel.value;
		//@公式参数集
		var methods = method.substring(method.indexOf("(")+1,method.indexOf(")")).split(",");
		//创建公式面板实例
		newDiv += "<tr><td colspan='2' class='atScriptTD'>";
		newDiv += method.substring(0,method.indexOf("("))+"()</td></tr>";
		for(var i=0,l=methods.length;i<l;i++){
			newDiv +="<tr>";
			newDiv += "<td class='atParams' contextType='AT_SCRIPT' ";
			newDiv +="path='"+methods[i]+"'>"+methods[i]+"</td>";
			if(i==0){
				newDiv += "<td rowspan=" + methods.length + " contextType='AT_SCRIPT' ";
				newDiv += "path='result' class='result' value=" + method + ">" + 结果 + resultImg + "</td>";
			}
			newDiv +="</tr>";
		}
		newDiv += "</tr>";
	}else if(panel.type=="constantTemp"){//常量
		newDiv += "<tr><td class='atScriptTD'>" + 自定义常量 + "</td></tr>";
		newDiv += "<tr><td class='result' contextType='AT_SCRIPT' path=''><input type=text value=\"" + panel.value + "\"/>" + resultImg + "</td></tr>";
	}
	else if(panel.type=="ehrScripTemp") {//EHR变量
		newDiv += "<tr><td class='atScriptTD'>EHR" + 变量 + "</td></tr>";
		newDiv += "<tr><td class='result' contextType='AT_SCRIPT' path='' value=\"" + panel.value + "\">" + panel.value + resultImg + "</td></tr>";
	}
	else if(panel.type=="noScripTemp") {//系统常量
		newDiv += "<tr><td class='atScriptTD'>" + 系统常量 + "</td></tr>";
		newDiv += "<tr><td class='result' contextType='AT_SCRIPT' path='' value=\"" + panel.value + "\">" + panel.value + resultImg + "</td></tr>";
	}
	newDiv += "</table></div>";
	newPanel = $(newDiv);
	newPanel.attr("id",panel.id);
	newPanel.attr("type",panel.type);
	newPanel.offset({top:panel._y,left:panel._x});
	newPanel.find("td").each(function(i){
		$(this).attr("id",panel.id+"_"+i);
	});
	newPanel.appendTo("#"+myUI.dragContainer);
	var resultHeight = newPanel.find(".result")[0].offsetHeight;
	var imgHeight = newPanel.find("img")[0].offsetHeight;
	newPanel.find("img").css("top", (resultHeight - imgHeight) / 2 + "px");
}

//获取所有panel中id最大值
 function getMaxId(obj,myUI){
	var idArray = new Array();
	obj.children(".draggable").each(function(i){
		var panelId = $(this).attr("id");
		idArray.push(Number(panelId.substr(panelId.length-1,1)));
	});
	if(idArray.length==0)
	return 0;
	return Math.max.apply(Math,idArray);
}
//删除面板和连线
function removePanel(panelId,myUI){
	if($("#"+panelId)[0]){
		$("#"+panelId).remove();
		var lines = getPanelLines(panelId,myUI);
		for(var i=0,l=lines.length;i<l;i++){
			removeLine(lines[i],myUI);
		}
	}
}
function getLineIdByLine(line){
	return line.from+_line+line.to;
}
//查询面板所有连线
function getPanelLines(panelId,myUI){
	 var lines = getAllLines(myUI);
	 var panelLines = new Array();
	 for(var i=0,l=lines.length;i<l;i++){
	 	var lineId = getLineIdByLine(lines[i]);
	 	if(lineId.indexOf(panelId)>-1)
	 	panelLines.push(lines[i]);
	 };
	return panelLines;
}

//删除一根连线
function removeLine(line, myUI) {
	$.each(myUI.jsplubmInst.getConnections({
		source : line.from,
		target : line.to
	}), function(x, conn) {
		myUI.jsplubmInst.deleteConnection(conn);
	});
}

//加载所有面板
function drawAllPanels(panels,myUI){
	for(var i=0,l=panels.length;i<l;i++){
 		try{
 			if(typeof(panels[i])=='object'){//受ext影响，所以加此判断
 				if($("#"+panels[i].id)[0]){//不重复绘制panel
	 				continue;
	 			}
 				loadPanel(panels[i],myUI);
 			}
 		}catch(e){
 			continue;
 		}
	}
}
//加载所有连线
function drawAllLines(lines,myUI){
	for(var i=0,l=lines.length;i<l;i++){
		var leftNode = $("#"+lines[i].from);
		var rightNode = $("#"+lines[i].to);
		try{
			if(typeof(lines[i])=='object')
			DrawLine(leftNode,rightNode,myUI);
		}catch(e){
			continue;
		}
	};
}

function DrawLine(leftNode,rightNode,myUI){
	//不能重复画线
	var lines = getAllLines(myUI);
	for(var i=0,l=lines.length;i<l;i++){
		if (rightNode[0].id == lines[i].to) {
			$.simpleAlert(不允许重复映射, "info");
			return false;
		}
	}

	doConnect(leftNode, rightNode, myUI);
 }

function doConnect(leftNode, rightNode, myUI){
	var conn = myUI.jsplubmInst.connect({
		source : leftNode.attr("id"),
		target : rightNode.attr("id")
	}, connectStyle);

	if (leftNode.attr("id").indexOf(myUI.mappingFromTree) > -1) { // 类型或者长度不匹配，红色提示
		var node = myUI.mappingFromTreeObj.getNodeById(leftNode.attr("tbindex"));
		if (rightNode.attr("id").indexOf(myUI.mappingToTree) > -1) {
			var t = myUI.mappingToTreeObj.getNodeById(rightNode.attr("tbindex"));
			if (node.dataType != t.dataType || node.dataLength != t.dataLength) {
				conn.endpoints[1].setPaintStyle({ fill : "red" });
			}
		}
	}
}

 // 找出映射最终的输出线
 function getEndLines(myUI){
 	var lines = getAllLines(myUI);
 	var EndLines = new Array();
 	for(var i=0,l=lines.length;i<l;i++){
 		if(lines[i].to.indexOf(myUI.mappingToTree)>-1)
 			EndLines.push(lines[i]);
 	}
 	return EndLines;
 }
 //找出当前选中元素相关的所有连线
 function getLinesByAID(myUI,curObj){
	var lines = getAllLines(myUI);
 	var curLines = new Array();
 	for(var i=0,l=lines.length;i<l;i++){
 		if(lines[i].from.indexOf(curObj.attr("id"))>-1||lines[i].to.indexOf(curObj.attr("id"))>-1)
 			curLines.push(lines[i]);
 	}
 	return curLines;
 }
 //清除所有选中元素样式
function removeSelectedCss(){
	$(".curSelectedNode").removeClass("curSelectedNode");
	$(".lineSelected").removeClass("lineSelected");
	$(".panelSelected").removeClass("panelSelected");
}

function selectedLineCss(myUI,curObj,e){
	removeSelectedCss();
	 var curLines = getLinesByAID(myUI,curObj);
	 for(var i=0,l=curLines.length;i<l;i++){
		var line = curLines[i];
		$("#"+line.from).addClass("curSelectedNode").removeClass("current");
		$("#"+line.to).addClass("curSelectedNode").removeClass("current");
		$("#"+getLineIdByLine(line)).addClass("lineSelected");
	 }
	 $(document).one("click", function () {
		 removeSelectedCss();
	 });
	 e.stopPropagation();//阻止事件向上冒泡27
}
 //迭代找出除输出线以外的连线和@公式
 function getLinesToPanels(lines,panels,panelId,myUI){
 	var paneLines = getPanelLines(panelId,myUI);
 	var panel = {};
 	var panelDoc = $("#"+panelId)[0];
 	panel.id = panelId;
 	panel._x = panelDoc.offsetLeft;
 	panel._y = panelDoc.offsetTop;
 	panel.type = $(panelDoc).attr("type");
 	panel.value = $(panelDoc).find(".result").attr("value")||$(panelDoc).find(".result input").val();
 	panels.push(panel);
 	for(var i=0,l=paneLines.length;i<l;i++){
 		if(paneLines[i].to.indexOf(panelId)>-1){
 			lines.push(paneLines[i]);
 			var pid = paneLines[i].from;
 			if(pid.indexOf("_")>-1)
 				pid=pid.substring(0,pid.indexOf("_"));
 			if(pid.indexOf(myUI.mappingFromTree)==-1){
 				var panelsAndLines = getLinesToPanels(lines,panels,pid,myUI);
 				lines.concat(panelsAndLines.lines);
 				panels.concat(panelsAndLines.panels);
 			}
 		}
 	}
 	return {"lines":lines,"panels":panels};
 }
 //获取当前页面上的映射关系数据
 function getCurrentMappings(myUI){
	//取坐标信息需要让元素可视
 	$("#"+myUI.toolbarID).css("display","block");
 	var endLines = getEndLines(myUI);
 	var mappings = [];
 	for(var i=0,l=endLines.length;i<l;i++){
 		var mapping = {};
 		var lines = [];
 		var formatLines = [];
 		var panels = [];
 		if(endLines[i].from.indexOf(myUI.mappingFromTree)==-1){
 			//@公式映射 自下而上的方式组装mapping对象
 			var panelId = endLines[i].from.substring(0,endLines[i].from.indexOf("_"));
 			var panelsAndLines = getLinesToPanels(lines,panels,panelId,myUI);
 			lines.concat(panelsAndLines.lines);
 			panels.concat(panelsAndLines.panels);
 		}
 		lines.push(endLines[i]);
 		for(var k=0,le=lines.length;k<le;k++){
 			formatLines.push(formatLine(lines[k],myUI));
 		}
 		mapping.endNodeId = endLines[i].to;
 		mapping.lines = formatLines;
 		mapping.panels = panels;
 		mappings.push(mapping);
 	}
 	return mappings;
 }
 //将线格式化成可存储结构
 function formatLine(myLine,myUI){
	var line = {};
	line.from = myLine.from;
	line.to = myLine.to;
	var fromNode = $("#"+line.from);
	var toNode = $("#"+line.to);
	var lineSource = {};
	if(line.from.indexOf(myUI.mappingFromTree)>-1){
		fromNode = $("a#"+line.from);
		var node = myUI.mappingFromTreeObj.getNodeById(fromNode.attr("tbindex"));
		lineSource = node.metaItem;
	}else{
		fromNode = $("td#"+line.from);
		lineSource.path = fromNode.attr("path");
		lineSource.contextType = fromNode.attr("contextType");
	}
	var lineTarget = {};
	if(line.to.indexOf(myUI.mappingToTree)>-1){
		toNode = $("a#"+line.to);
		var node = myUI.mappingToTreeObj.getNodeById(toNode.attr("tbindex"));
		lineTarget = node.metaItem;
	}else{
		toNode = $("td#"+line.to);
		lineTarget.path = toNode.attr("path");
		lineTarget.contextType = toNode.attr("contextType");
	}
	line.source = lineSource;
	line.target = lineTarget;
	return line;
 }

function getInMappings(){
	return getCurrentMappings(inMappingUI);
 }

function getOutMappings(){
	return getCurrentMappings(outMappingUI);
 }

//给树节点增加tip
 function addTipOfTreeNode(treeObj,node){
	var nodeObj = treeObj.getNodeById(node.attr("tbindex"));
	if(nodeObj.desc !== undefined && nodeObj.desc!=""){
		var curNode = node.find("span:last");
		curNode.attr("awsui-qtip","text:'"+nodeObj.name+"</br>"+nodeObj.desc+"'");
	}
 }

 /*8进制加密*/
 function EnEight(){
     var monyer = new Array();
     var i,s;
     for(i=0;i<txt.value.length;i++)
         monyer+="\\"+txt.value.charCodeAt(i).toString(8);
     txt.value=monyer;
 }
 //jquery选择符特殊字符.、/、$转义
 function convert(str){
	if (str == null) {
		return "";
	}
	str = str.replace(/\./g,"\\.");
	str = str.replace(/\//g,"\\/");
	str = str.replace(/\$/g,"\\$");
	return str;
 }

 var searchTree;
 function initFunction(){
 	var func = $(".functions");
 	func.height($("#toolbar-area").height());
 	  $(".arrow-right").click(function(event){
 		  if (func.is(':visible')) {
			func.hide();
			return;
		}
 		 func.show();
 	 	   var data = [
 			   {id: "const", name: 常量, open: true, iconFont: "&#xe795;"},
 			   {id: "autoConst", pid: "const", name: 自定义常量, key: "constant", icon: "../commons/img/variable_16.png"}
  	       ];
 		   setting = {
 			    showLine : false,
 				dataModel : {
 					data : data
 				}
 			};
 		   var tree = func.find(".tree");
 		   if (searchTree !== undefined) {
 			   searchTree.destroy();
 		   }
 		   searchTree = awsui.tree.init(tree,setting);
 		   tree.find("ul li a").each(function() {
 				addTipOfTreeNode(searchTree, $(this));
 			});
 			// 扩展模糊搜索功能
 			var lastvalue = "";
 	 		func.find(".tree_search").on({
 	 			keyup:function(){
 		 			//输入框中值没改变不重新检索
 		 			if(lastvalue == $(this).val()) return;
 		 			var results = getDatasByName(data,$(this).val());
 					setting.dataModel = {
 						data:results
 				   	};

 				   	if(results.length>1){
 				   		searchTree.destroy();
 				   		searchTree = awsui.tree.init(tree,setting);
 				   		tree.find("ul li a").each(function(){
 							addTipOfTreeNode(searchTree,$(this));
 						});
 		 			}
 				},
 				keydown:function(){
 	 				lastvalue =$(this).val();
 				}
 			 });
 	 		tree.on("mouseover","ul li a",function(){
 				$(this).draggable({
 					scope: "tasks",
 				    helper:'clone',
 				    opacity:0.7,
 				    revert:'invalid',
 				    scroll:false
 				});
 	 		});
 	  });
 }