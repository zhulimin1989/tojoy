/**
 * @param 初始化CodeMirror
 * editor 实例
 */
//设置基本配置
var opt = {
	theme: "aws-formula",	//设置主题
	foldGutter: true,
	gutters: ["CodeMirror-linenumbers", "CodeMirror-foldgutter"],
	matchBrackets: true,	//括号匹配
	mode: {name: "awsAt"},  //提示语言
	defaultTable: [1, 2, 3],
	autofocus: false,
	lineWrapping: true,
	autoCloseBrackets: true,
	width: $(".awsui-tab-content-item").width, //宽
	height: 100, //高
};
//初始化编辑器
var editor = CodeMirror.fromTextArea(document.getElementById("editCode"), opt);
//绑定事件自动提示
editor.on("keyup", function (cm, event) {
	//所有的字母和'@'和删除按钮在键按下之后都将触发自动完成 删除：event.keyCode == 8
	if (!cm.state.completionActive && ((event.keyCode >= 65 && event.keyCode <= 90) || event.keyCode == 50)) {
		CodeMirror.commands.autocomplete(cm, null, {completeSingle: false});
	}
	if (event.keyCode == 8) {
		$("li,span").tooltip().closeAll();
	}
});
editor.on("change", function (cm, event) {
	
	document.getElementById("editCode").value = cm.getValue();
	indx2 = 0;
	showFormulaImg = false;
	changeTextImgType(cm.getValue());

});
//初始化渲染编辑器值
var editorValue = editor.getValue();
if (editorValue) {
	getCacheFormulaLableMap(editorValue);
	initFormulaEditor(editorValue, editor);
}
//更改初始化高度
editor.setSize(opt.width, opt.height);
//禁用回车换行事件
editor.setOption("isSupportReturn", false);

var functionTree;
var sourceTree;
var allSourceTree;

//当前数据源绑定事件
function addPopboxTreeNode(treeObj, node){
	var nodeObj = treeObj.getNodeById(node.attr("tbindex"));
	var type = nodeObj.type;
	if (type !== undefined && type != "") {
		var $this = $(node);
		if (type == 'RoleGroup' && nodeObj.pid == 'AWS_NODE_RT_ID_Role') {
			return false;
		}
		if ("CALCRULE" === type) {
			$this.find("span.tree-items-title").off("click").on("click", function () {
				$(".tree-items.current").removeClass("current");
				editor.replaceSelection(nodeObj.key);
				editor.focus();
			})
		} else if("DmnModelVar" === type || "DmnDecisionVar" === type){
			$this.find("span.tree-items-title").off("click").on("click", function () {
				$(".tree-items.current").removeClass("current");
				addTextMarker(nodeObj.id, nodeObj.name, '', type, nodeObj.clickVal);
			})
		} else if ("Company" === type || "Department" === type || "User" === type || "Role" === type || "Team" === type || "common_field" === type || "var" === type || "ccVar" === type || clickList === null || clickList.length === 0) {
			$this.find("span.tree-items-title").off("click").on("click", function () {
				$(".tree-items.current").removeClass("current");
				addTextMarker(nodeObj.id, nodeObj.name, 'form', type, nodeObj.clickVal);
				bindWWOpenData();
			})
		} else if (clickList.length === 1) {
			$this.find("span.tree-items-title").off("click").on("click", function () {
				$(".tree-items.current").removeClass("current");
				switch (clickList[0]) {
					case "form":
						addTextMarker(nodeObj.id, nodeObj.name, 'form', type, nodeObj.clickVal);
						break;
					case "$[]":
						addTextMarker(nodeObj.id, nodeObj.name, '$$btn', type, nodeObj.clickVal);
						break;
					case "param":
						addTextMarker(nodeObj.id, nodeObj.name, 'param', type, nodeObj.clickVal);
						break;
				}
			})
		} else {
			$this.find("span.tree-items-title").popBox({
				delay: 0,
				position:'bottom-right',
				content: function () {
					var oo = $(this);
					return renderMemberList(nodeObj.id, nodeObj.name, type);
				}
			});
		}
	}
}

function initSourceTree(){
	var settingEvent = {
		beforeExpand: sourceExpand,
	};
	var setting = { //标准
		showIcon:true,
		dataModel:{
			data:sourceData
		},
		event: settingEvent,
		showTitle: true
	};
	sourceTree = awsui.tree.init($("#sourceTree"), setting);
	if (!showProcessVar) {
		$("#tree_li_relateprocessvars").hide();
	}
	$("#tree_li_AWS_NODE_RT_ID_Org_SEARCH,#tree_li_AWS_NODE_RT_ID_Role_SEARCH,#tree_li_AWS_NODE_RT_ID_Team_SEARCH").hide();
	//循环绑定Popbox事件
	$("#sourceTree").find("li a").each(function () {
		addPopboxTreeNode(sourceTree, $(this));
	});
}

function sourceExpand(treeNode, callback) {
	if (!sourceTree.exsitsChildren(treeNode.id)) {
		var id = treeNode.id;
		var appId = treeNode.appId;
		var formDefId = "", clickType = "";
		var processDefId = "";
		var param1 = id;
		var param2 = "";
		var param3 = "";
		if (treeNode.requestType == 'relate_bo') {
			formDefId = treeNode.formDefId;
			processDefId = treeNode.processDefId;
			param1 = treeNode.boDefIds;
		} else if (treeNode.requestType == "Company" || treeNode.requestType == "Team") {
			param1 = treeNode.param1;
			param2 = treeNode.param2;
			param3 = id;
		} else if (treeNode.type == 'RoleGroup' || treeNode.type == 'Role' || treeNode.type == 'Team' || treeNode.type == 'Department') {
			param1 = treeNode.param1;
			param2 = treeNode.param2;
			param3 = id;
			treeNode.requestType = treeNode.type;
		}
		if (treeNode.clickType) {
			clickType = treeNode.clickType;
		}
		if (!treeNode.requestType) {
			return false;
		}
		var dataModel = {
			url: "./jd",
			method: "POST",
			params: {
				sid: sid,
				cmd: 'CLIENT_M_FORMULA_EDITOR_GET_TREEDATA_AJAX',
				appId: appId,
				requestType: treeNode.requestType,
				param1: param1,
				param2: param2,
				param3: param3,
				processDefId: processDefId,
				formDefId: formDefId,
				boIdList: boIdList,
				pid: id,
				clickType: clickType
			}
		};
		sourceTree.loadChildrenNode(dataModel, treeNode, callback);
		var childNode1 = sourceTree.getData(dataModel);
		var treeChildData = childNode1.treeData;
		var processVarsData = childNode1.processVarsData;
		if (processVarsData) {
			$("#tree_li_relateprocessvars").show();
			var obj = {id: "relateprocessvars", data: processVarsData};
			sourceTree.refreshNode(obj);
		}
		handleWebChatShow(treeChildData)
		sourceTree.buildChilren(treeChildData, treeNode);
		$("#sourceTree").find("li a").each(function () {
			addPopboxTreeNode(sourceTree, $(this));
		});
		bindWWOpenData();
	}
}

//控制所有BO数据源展示
if(showAllBoData){
	$(".showAllBO").removeClass("hidden");
	function initAllSourceTree(){
		var settingEvent = {
			beforeExpand: expand,
		};
		var setting = { //标准
			showIcon: true,
			event: settingEvent,
			dataModel: {
				data: allSourceData
			}
		};
		allSourceTree = awsui.tree.init($("#allSourceTree"), setting);
		bindWWOpenData();
		//循环绑定Popbox事件
		$("#allSourceTree").find("li a").each(function () {
			var nodeObj = allSourceTree.getNodeById($(this).attr("tbindex"));
			var type = nodeObj.type;
			if (type !== undefined && type != "") {
				if (clickList === null || clickList.length === 0) {
					$(this).off("click").on("click", function () {
						addTextMarker(nodeObj.id, nodeObj.name, 'form', type);
					})
				} else {
					var clickStr = clickList.join("-");
					if (clickStr.indexOf("form") > -1 && clickStr.indexOf("param") > -1) {
						$(this).popBox({
							delay: 0,
							position: 'bottom-right',
							content: function () {
								return '<button type="button" id="' + nodeObj.id + '" name="' + nodeObj.name + '" value="form" data_type="' + type + '" class="awsui-btn awsui-btn-blue clickBtn" onclick="btnAddTExtMarker(this)">取值</button><button type="button" id="' + nodeObj.id + '" name="' + nodeObj.name + '" value="param" data_type="' + type + '" class="awsui-btn awsui-btn-blue clickBtn" onclick="btnAddTExtMarker(this)">取参</button>';
							}
						});
					} else if (clickStr.indexOf("param") > -1) {
						$(this).off("click").on("click", function () {
							addTextMarker(nodeObj.id, nodeObj.name, 'param', type);
						})
					} else {
						$(this).off("click").on("click", function () {
							addTextMarker(nodeObj.id, nodeObj.name, 'form', type);
						})
					}
				}
			} else {
				alert(nodeObj.name);
				$(this).attr("awsui-qtip", "text:'" + nodeObj.name + "'");
			}
		});
	}
	initAllSourceTree();
}
if ((sourceData === null || sourceData.length === 1) && !showAllBoData) {
	$("#option_field,.option_field").addClass("hidden");
	var descWidth = $("#option_desc").width();
	$("#option_function,.option_field").css({"width": window.innerWidth - descWidth - 30});
} else if (sourceData === null || sourceData.length === 1) {
	$(".showBo").addClass("hidden");
}else{
	initSourceTree();
}
initFunctionTree();


//搜索
function seacher(val,type){
	var tree ;
	var allData ;
	var showAllData ;
	if(type == "function"){
		tree = functionTree;
		allData = $.extend(true, [],atExpressionData);
	}else if(type == ""){//添加其他搜索项
		// tree = fieldTree;
		// allData = $.extend(true, [],sourceData);
	}
	if(val == ""){
		//重新渲染tree
		tree.refresh({data:allData});
		//添加函数鼠标移上去展示详情介绍功能
		addTipOfTreeNode(tree);
		return ;
	}
	var datas = allData,queryDatas = [],queryDatasCache = [];
	var pushFindResult = function(cache){
		var savePNode = {}; // 需要保留的pid
		// 倒序追溯 寻找需要保留的父节点
		for (var i =   cache.length - 1; i > -1; i--) {
			var data = cache[i].data,isRight =cache[i].isRight,extendP =cache[i].extendP ;
			if(extendP){ //父节点继承的不用追溯
				continue;
			}
			if(isRight){
				savePNode[data.pid] = true;
			}else{
				if(savePNode[data.id]){ //如果是父节点需要保留
					savePNode[data.pid] = true; //父节点的父节点也需要保留
					cache[i].isRight = true;
				}
			}
		}
	}
	var savePNode = {}; // 需要保留的pid
	for (var i  in datas) {
		var data = datas[i],value = data.value,name = data.name,id = data.id,pid = data.pid,obj = {data:data};
		if(id!=undefined) {
			if (savePNode[data.pid]) { //如果findParentCascadeSub
				obj.isRight = true;
				obj.extendP = true; //标识是通过父节点继承的
				//记录id，能够对子节点进行判定
				savePNode[data.id] = true;
				var tmpdata = obj.data.name.substring(0, data.name.indexOf("("));
				if (tmpdata.toLowerCase().indexOf(val.toLowerCase()) > -1) {
					var index = tmpdata.toLowerCase().indexOf(val.toLowerCase());
					var  len = val.length;
					obj.data.name = tmpdata.substring(0, index) + "<span class='awsui-search-highlight'>" + tmpdata.substring(index, len + index) + "</span>" + obj.data.name.substring(len + index, obj.data.name.length);
				}
			} else {
				var tmpdata = obj.data.name.substring(0, data.name.indexOf("("));
				if (tmpdata.toLowerCase().indexOf(val.toLowerCase()) > -1) {
					var index = tmpdata.toLowerCase().indexOf(val.toLowerCase());
					var  len = val.length;
					obj.isRight = true;
					//记录id，能够对子节点进行判定
					savePNode[data.id] = true;
					obj.data.name = obj.data.name.substring(0, index) + "<span class='awsui-search-highlight'>" + obj.data.name.substring(index, len + index) + "</span>" + obj.data.name.substring(len + index, obj.data.name.length);
				} else {
					obj.isRight = false;
				}
			}
			queryDatasCache.push(obj);
		}
	}
	pushFindResult(queryDatasCache);
	var firstChild;
	var findFirst = false;
	for (var i  in queryDatasCache) {
		var data = queryDatasCache[i].data,isRight =queryDatasCache[i].isRight;
		if(isRight){
			if(firstChild){
				if(!findFirst){
					if(data.pid == firstChild.id){
						//如果是子节点
						firstChild = data;
					}else{
						findFirst = true;
					}
				}
			}else{
				firstChild = data;
			}
			queryDatas.push(data);
		}
	}
	//重新渲染tree
	tree.refresh({data:queryDatas});
	//添加函数鼠标移上去展示详情介绍功能
	addTipOfTreeNode(tree);
	//展开第一个节点
	if(firstChild){
		tree.expandNodes(tree.getNodeDomById(firstChild.id),true,true,true);
	}
}

$('#function_tree_searcherInput').keyup(function (event) {
	seacher($("#function_tree_searcherInput").val(), "function");
});
$("#bo_searcherInput").keyup(function (event) {
	if (event.keyCode != "13") { //keyCode=13是回车键
		event.stopPropagation();
	} else {
		boSeacher($("#bo_searcherInput").val());
	}
});
var orgTree;
function boSeacher(keyVal) {
	var searchd = false;
	$("#no-contents").hide();
	$(".highLight_top").each(function () {
		var parentObj = $(this).parent();
		var title = $(this).html() + parentObj.find(".awsui-search-highlight").html() + parentObj.find(".highLight_last").html();
		parentObj.html(title);
	});
	if ($.trim(keyVal) == "") {
		$("#sourceTree li").show();
		$("#no-contents,#tree_li_AWS_NODE_RT_ID_Org_SEARCH,#tree_li_AWS_NODE_RT_ID_Role_SEARCH,#tree_li_AWS_NODE_RT_ID_Team_SEARCH").hide();
	} else {
		$("#sourceTree li[main]").each(function () {
			var nodeId = $(this).attr("id");
			if (nodeId == "tree_li_relate_bo") {
				var boshow = false;
				$(this).find("#tree_ul_relate_bo li[level=1]").each(function () {
					var f = commonShow($(this), keyVal);
					if (f) {
						boshow = true;
					}
				});
				if (boshow) {
					searchd = true;
					$("#tree_li_relate_bo").show();
				} else {
					$("#tree_li_relate_bo").hide();
				}
			} else if (nodeId == 'tree_li_AWS_NODE_RT_ID_Org') {
				$(this).hide();
			} else if (nodeId == 'tree_li_AWS_NODE_RT_ID_Role') {
				$(this).hide();
			} else if (nodeId == 'tree_li_AWS_NODE_RT_ID_Team') {
				$(this).hide();
			} else if (nodeId == 'tree_li_AWS_NODE_RT_ID_Org_SEARCH' || nodeId == 'tree_li_AWS_NODE_RT_ID_Role_SEARCH' || nodeId == 'tree_li_AWS_NODE_RT_ID_Team_SEARCH') {
				$(this).hide();
			} else {
				var searchd1 = commonShow($(this), keyVal);
				if (searchd1) {
					searchd = true;
				}
			}
		});
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			async: false,
			data: {
				sid: sid,
				keyWord: keyVal,
				cmd: 'CLIENT_M_FORMULA_EDITOR_GET_BO_DATA_SEARCH'
			},
			ok: function (r) {
				var data = r.data.data;
				var teamdata = r.data.teamdata;
				var roledata = r.data.roledata;
				var roleArraySec = r.data.roleArraySec;
				var teamArraySec = r.data.teamArraySec;
				if (data && data.length > 0) {
					sourceTree.refreshNode({
						id: "AWS_NODE_RT_ID_Org_SEARCH",
						data: data
					});
					$("#tree_li_AWS_NODE_RT_ID_Org_SEARCH").show();
					searchd = true;
					$("#tree_ul_AWS_NODE_RT_ID_Org_SEARCH").find("li a").each(function () {
						addPopboxTreeNode(sourceTree, $(this));
					});
				}
				if (teamArraySec && teamArraySec.length > 0) {
					sourceTree.refreshNode({
						id: "AWS_NODE_RT_ID_Team_SEARCH",
						data: teamArraySec
					});
					for (var n = 0; n < teamArraySec.length; n++) {
						var obj1 = teamArraySec[n];
						var child1 = teamdata[obj1.id];
						if (child1) {
							sourceTree.refreshNode({
								id: obj1.id,
								data: child1
							});
						}
					}
					$("#tree_li_AWS_NODE_RT_ID_Team_SEARCH").show();
					searchd = true;
					//循环绑定Popbox事件
					$("#tree_ul_AWS_NODE_RT_ID_Team_SEARCH").find("li a").each(function () {
						addPopboxTreeNode(sourceTree, $(this));
					});
				}
				if (roleArraySec && roleArraySec.length > 0) {
					sourceTree.refreshNode({
						id: "AWS_NODE_RT_ID_Role_SEARCH",
						data: roleArraySec
					});
					for (var i = 0; i < roleArraySec.length; i++) {
						var obj = roleArraySec[i];
						var child = roledata[obj.id];
						if (child) {
							sourceTree.refreshNode({
								id: obj.id,
								data: child
							});
						}
					}
					$("#tree_li_AWS_NODE_RT_ID_Role_SEARCH").show();
					searchd = true;
					$("#tree_ul_AWS_NODE_RT_ID_Role_SEARCH").find("li a").each(function () {
						addPopboxTreeNode(sourceTree, $(this));
					});
				}
			}
		});
		if (!searchd) {
			$("#no-contents").show();
		}
	}
}

function commonShow(obj, key) {
	var sflag = false;
	var boshowFlag = false;
	var li_indx = obj.attr("li_index");
	var botitle = obj.find(".tree-items-title[id=tree_span_" + li_indx + "]").html();
	if (botitle.toLowerCase().indexOf(key.toLowerCase()) > -1) {
		var index = botitle.toLowerCase().indexOf(key.toLowerCase());
		var len = key.length;
		botitle = "<span class='highLight_top'>" + botitle.substring(0, index) + "</span><span class='awsui-search-highlight'>" + botitle.substring(index, len + index) + "</span><span class='highLight_last'>" + botitle.substring(len + index, botitle.length) + "</span>";
		obj.find(".tree-items-title[id=tree_span_" + li_indx + "]").html(botitle);
		obj.show();
		sflag = true;
		boshowFlag = true;
	}
	var showFlag = false;
	obj.find("ul[tit] li").each(function () {
		var title = $(this).find(".tree-items-title").html();
		if (title.toLowerCase().indexOf(key.toLowerCase()) > -1) {
			showFlag = true;
			var index = title.toLowerCase().indexOf(key.toLowerCase());
			var len = key.length;
			title = "<span class='highLight_top'>" + title.substring(0, index) + "</span><span class='awsui-search-highlight'>" + title.substring(index, len + index) + "</span><span class='highLight_last'>" + title.substring(len + index, title.length) + "</span>";
			$(this).find(".tree-items-title").html(title);
			$(this).show();
		} else {
			$(this).hide();
		}
		if (boshowFlag) {
			$(this).show();
		}
	});
	if (showFlag) {
		obj.show();
		sflag = true;
	} else {
		obj.hide();
	}
	return sflag;
}

String.prototype.replaceAll  = function(s1,s2){
	return this.replace(new RegExp(s1,"gm"),s2);
}

$("#addStr").popBox({
	delay: 0,
	position:'left',
	content: function () {
		var btn = '<button type="button" id="DH" name="" value="\," class="awsui-btn awsui-btn-blue" onclick="strBtn(this)">,</button>'
		btn += '<button type="button" id="ZKH" name="" value="\(" class="awsui-btn awsui-btn-blue" onclick="strBtn(this)">(</button>'
		btn += '<button type="button" id="YKH" name="" value="\)" class="awsui-btn awsui-btn-blue" onclick="strBtn(this)">)</button>'
		btn += '<button type="button" id="XHX" name="" value="\\" class="awsui-btn awsui-btn-blue" onclick="strBtn(this)">\\</button>'
		return btn;
	}
});

function strBtn(a) {
	var $this = $(a);
	addTextMarker("\\"+$this[0].value, $this[0].value,null, "BOITEMNAME");
	$this.parents(".awsui-popBox").popbox("close");
	$("#addStr").click();
}


//初始化窗口
$(function(){
	var h = window.innerHeight;
	var hh = h - $("#formContext").height() - 47;
	$("#option_field,#option_function,#option_desc").height(hh);
	$("#functionTree,#sourceTree,#allSourceTree").height(hh - 45);
	$("#option_desc .treecontainer").height(hh - 4);
	$("#expressionFrm").height(h - 42);
	$("#expressionFrm").width(window.innerWidth);
});

//AT公式树绑定点击事件
function mouseDown(nodeObj){
	if (nodeObj.type !== undefined && nodeObj.type != "") { editor.replaceSelection(nodeObj.key); editor.focus(); enterSwitch(nodeObj.key);}
}

//树节点绑定数据和事件
function initFunctionTree(){
	var settingEvent = {
		onClick : mouseDown
	};
	var setting = { //标准
		showIcon:true,
		event:settingEvent,
		dataModel:{
			data:atExpressionData
		}
	};
	functionTree = awsui.tree.init($("#functionTree"), setting);
	
	//添加函数鼠标移上去展示详情介绍功能
	addTipOfTreeNode(functionTree);
	
	var map = {}
	for (var i = 0; i < atExpressionData.length; i++) {
		// 将数据转为keys对象
		if (atExpressionData[i].desc !== undefined && atExpressionData[i].desc != "") {
			map[atExpressionData[i].key.replace(/\(.*?\)/g, "") + ""] = atExpressionData[i].desc;
		}
	}
	editor.setOption("atKeywords", map);
}

//给树节点增加tip
function addTipOfTreeNode(treeObj) {
	$("#functionTree").find("ul li a").mouseover(function(){//jquery的mouseover事件
		var nodeObj = treeObj.getNodeById($(this).attr("tbindex"));
		if (nodeObj.desc !== undefined && nodeObj.desc != "") {
			var curNode = $(this).find("span:last");
			var text = nodeObj.desc;
			//获取简介并展示
			var atStr = nodeObj.name.split("(")[0];
			$("#functionName").html('<span class="descColor">' + atStr + '</span>');
			
			text = text.replaceAll(atStr, '<span class="descColor">'+atStr+'</span>')
			$("#functionDesc").html(text);
			$("#fromAppDesc").html("由 " + nodeObj.appName + " 提供");
		}
	});
}
//AT公式树 end

function renderMemberList(id, name, type){
	var btnListHtml ="";
	for (var i = 0;i < clickList.length;i++){
		switch (clickList[i]){
			case "form":
				// language=HTML
				btnListHtml += '<button type="button" id="'+id+'" name="'+name+'" value="form" data_type="'+type+'" class="awsui-btn awsui-btn-blue clickBtn" onclick="btnAddTExtMarker(this)">取值</button>';
				break;
			case "$[]":
				btnListHtml += '<button type="button" id="'+id+'" name="'+name+'" value="$$btn" data_type="'+type+'" class="awsui-btn awsui-btn-blue clickBtn" onclick="btnAddTExtMarker(this)">$[引用]</button>';
				break;
			case "param":
				btnListHtml += '<button type="button" id="'+id+'" name="'+name+'" value="param" data_type="'+type+'" class="awsui-btn awsui-btn-blue clickBtn" onclick="btnAddTExtMarker(this)">取参</button>';
				break;
		}
	}
	return btnListHtml;
}

function btnAddTExtMarker(a){
	var $this = $(a);
	var id = $this[0].id;
	var name = $this[0].name;
	var btnType = $this[0].value;
	var dataType = $this.attr('data_type');
	addTextMarker(id, name, btnType, dataType)
	$this.parents(".awsui-popBox").popbox("close");
}


//添加文字标签
function addTextMarker(id, name, btnType, type, clickVal) {
	if ("common_field" === type) {
		name = name.split("(")[0];
		id = "%_" + id.split(".")[0] + "_%";
	} else if ("DmnModelVar" === type){
		id = '@dmn(' + id + ',*decisionKey,true,*paramKey1,*paramVal1,*paramKey2,*paramVal2,...)';
	} else if ("var" === type) {
		id = '@processVar(' + name + ')';
		type = "common_field";
	} else if ("ccVar" === type) {
		id = '@env(' + name + ',valueOf)';
		type = "ccVar";
	} else if (clickVal !== undefined && clickVal !== null) {
		if (clickVal.indexOf("#") > -1) {
			name = "#[" + name + "]";
			type = "target";
		} else if (clickVal.indexOf("$") > -1) {
			name = "$[" + name + "]";
			type = "source";
		} else {
			formulaLabelMap[clickVal] = name
		}
		id = clickVal;
	}else{
		switch (btnType){
			case "form":
				name = name.split("(")[0];
				id = '@form(' + id.replace(".", ",") + ')';
				break;
			case "$$btn":
				name = "$[" + name.split("(")[0] + "]";
				id = '$[' + id.split(".")[1] + "]";
				break;
			case "param":
				name = name.split("(")[0];
				id = id.replace(".", ",");
				type += "_PARAM"
				break;
		}
	}
	
	//获取当前光标位置
	var cur = editor.getCursor();
	//插入选中的自定义标签文本
	editor.replaceSelection(id);
	
	//获取插入标签文本后的光标位置
	from = cur;
	to = editor.getCursor();
	editor.markText(from, to, {
		handleMouseEvents: !0,
		atomic: !0,
		replacedWith: createSpan(id, name, type)
	});
	CodeMirror.signal(editor.doc.cm, "endCompletion", editor.doc.cm);
	initFormulaEditor(editor.getValue(), editor);
	editor.setCursor(to.line, to.ch);
	editor.focus();
}

//逻辑图
function editorView() {
	$("#cardBorderTabsPanel,#formulaoptioncontainer").hide();
	$("#expressionFrm").show();
	var src = './w?sid=' + sid + '&cmd=CLIENT_M_AT_EDITOR_UI&openType=formula';
	$("#expressionFrm").attr("src", src);
}
//编辑器
function editorCode(){
	$("#cardBorderTabsPanel,#formulaoptioncontainer").show();
	$("#expressionFrm").hide();
}
function expand(treeNode, callback) {
	if (!allSourceTree.exsitsChildren(treeNode.id)) {
		var id = treeNode.id;
		var appId = treeNode.appId;
		var requestType = treeNode.requestType;
		var param1 = "";
		if (requestType == "app") {
		} else if (requestType == "BMCategory") {
			param1 = treeNode.name;
		} else {
			param1 = treeNode.id;
		}
		var dataModel = {
			url: "./jd",
			method: "POST",
			params: {
				sid: sid,
				cmd: 'CLIENT_M_FORMULA_EDITOR_GET_TREEDATA_AJAX',
				appId: appId,
				requestType: requestType,
				param1: param1,
				pid: id
			}
		};
		allSourceTree.loadChildrenNode(dataModel, treeNode, callback);
		var childNode = allSourceTree.getData(dataModel);
		handleWebChatShow(childNode)
		allSourceTree.buildChilren(childNode, treeNode);
		$("#allSourceTree").find("ul li a").each(function () {
			addPopboxTreeNode(allSourceTree, $(this));
		});
		bindWWOpenData();
	}
}


function getVal() {
	return document.getElementById("editCode").value;
}

//aws atformula add awsui-qtip, add by zl 2020-05-28 17:16:04
function addQtip(text, style, attributes) {
	if (text && style && style === "cm-keyword") {
		if (editor.getOption("atKeywords")[text] !== undefined) {
			return ({"awsui-qtip" : "text:'"+editor.getOption("atKeywords")[text]+"', delay: 2000", "key" : text})
		}
	}
	return null;
}

var showFormulaImg = false;//标志是否展示 逻辑图 按钮
var indx2 = 0;

function initDefaultValue(defaultV) {
	if (indx2 > 500) {
		return true;
	}
	++indx2;
	var item = getformulaSelectText(defaultV);
	if (item == "" && defaultV.length > 0) {
		var indx1 = defaultV.indexOf("@");
		if (indx1 == 0) {
			++indx1;
		}
		defaultV = defaultV.substring(indx1, defaultV.length);
	}
	if (item != "") {
		showFormulaImg = true;
		return true;
	}
	defaultV = defaultV.replace(item, "");
	if (defaultV.length > 0 && defaultV.indexOf("@") > -1) {
		initDefaultValue(defaultV);
	} else {
		return true;
	}
}

function getformulaSelectText(obj) {
	var leftSquare = 0;
	// 包含(
	var rightSquare = 0;
	// 包含(
	var at = 0;
	//包含@
	var expression = '';
	var strLine = obj;
	if (hasParam(strLine) == 1) {
		for (var i = 0; i < strLine.length; i++) {
			var c = strLine.substring(i, i + 1);
			if (c == '@') {
				at++;
				if (at == 2 && leftSquare == 0) {//处理@uid+@substring(str1,str2)
					expression = '';
					break;
					return false;
				}
			}
			if (c == ('('))
				leftSquare++;
			if (c == (')'))
				rightSquare++;
			if (leftSquare == rightSquare && c == (')'))
				break;
			if (rightSquare > leftSquare) {//处理 @uid,id)@substring(str1,str2)
				expression = '';
				break;
				return false;
			}
			expression = expression + c;
		}
	}
	if (expression != '') {
		expression += ')';
		//setCursorPosition(obj[0],preAt,preAt+expression.length);
	}
	return expression;
}

function hasParam(exp) {
	if (exp.indexOf("@") > -1 && exp.indexOf("(") > -1) {
		return 1;
	}
	return -1;
}

$(function () {
	showFormulaImg = false;
	changeTextImgType($("#editCode").html());
});

function changeTextImgType(value) {
	if (value.length < 4 || value.indexOf("@") < 0 || value.indexOf("(") < 0 || value.indexOf(")") < 0) {
		$("a[tit=textImg]").hide();
		return false;
	} else {
		// var leftsize = value.split("(").length - 1;
		// var rightsize = value.split(")").length - 1;
		// if (leftsize != rightsize) {
		// 	$("a[tit=textImg]").hide();
		// 	return false;
		// }
	}
	initDefaultValue(value);
	if (showFormulaImg) {
		$("a[tit=textImg]").show();
	} else {
		$("a[tit=textImg]").hide();
	}
}

function enterSwitch(atKeyWord) {
	var matchReg = /@[0-9a-zA-Z]+\([0-9a-zA-Z,@\*]+\)/;
	var editorValue = editor.getRange(CodeMirror.Pos(0, 0), editor.getCursor("start"));
	if (matchReg.test(atKeyWord)) {
		var curruntAt = editorValue.split("").reverse().join("").split("@")[0].split("").reverse().join('').replace("(", ",").replace(")", "");
		if (curruntAt != null && curruntAt != "") curruntAt = "@" + curruntAt;
		var startValue = editorValue.substring(0, editorValue.length - curruntAt.length -1).replace(/\(/g, ",").replace(/,/g, ")");
		var param = startValue + curruntAt;
		var a = param.split(",");
		var startCh = a[0].length + 1;
		var ranges = []
		for (var j = 1; j < a.length; j++) {
			var endCh = startCh + a[j].length;
			var lineRange = editor.newRange(CodeMirror.Pos(0, startCh), CodeMirror.Pos(0, endCh));
			ranges.push(lineRange);
			if (j === 1) editor.setSelection(CodeMirror.Pos(0, startCh), CodeMirror.Pos(0, endCh), {scroll: false});
			startCh = endCh+1;
		}
		var selection = {"ranges": ranges, primary: 1}
		editor.setOption("selection",selection);
	}
	
}

function getCacheFormulaLableMap(defaultValue){
	var sid = "";
	if ($("#sid").length > 0) {
		sid = $("#sid").val();
	} else if ($("input[name=sid]").length > 0) {
		sid = $("input[name=sid]").val();
	} else if (parent.$ && typeof parent.$ == "function" && parent.$("#sid").length > 0) {
		sid = parent.$("#sid").val();
	}
	if (sid != '') {
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			async: true,
			data: {
				sid: sid,
				contextData: JSON.stringify(null),
				content: JSON.stringify(defaultValue),
				cmd: 'CLIENT_M_FORMULA_EDITOR_PARSE_CONTENT'
			},
			ok: function (r) {
				Object.assign(formulaLabelMap, r.data.formulaLabelMapCache);
			}
		});
	}
}

function handleWebChatShow(treeData, type) {
	if (isYijingWechat) {
		for (var item of treeData) {
			if (type) {
				if ("user" == type) {
					item.name = "<ww-open-data type=\"userName\" style=\"display:inline-block;\" openid=\"" + item.name + "\"></ww-open-data>";
				} else if ("search" == type) {
					if (item.type == "user") {
						var deptPath = item.deptPath;
						var arr = deptPath.split("/");
						var deptPathArr = [];
						for (var i of arr) {
							if (i != "") {
								deptPathArr.push("<ww-open-data type=\"departmentName\" openid=\"" + i + "\"></ww-open-data>");
							}
						}
						var showtextsuffixNew = "(" + item.id + ")" + deptPathArr.join("/");
						if (item.isUserMap && item.isDisplayMapText == "true") {
							showtextsuffixNew += "(兼)"
						}
						if (item.searchShowRoleName) {
							showtextsuffixNew += "<span name='add_ShowRole'  style=\"color: #66BB6A;font-size:12px;\">item.roleName</span>";
						}
						item.showtextsuffix = showtextsuffixNew;
						item.text = "<ww-open-data type=\"userName\" openid=\"" + item.name + "\"></ww-open-data>";
					} else if (item.type == "dept") {
						var showtextsuffix = item.showtextsuffix;
						var arr = showtextsuffix.split("/");
						var showtextsuffixNew = [];
						for (var i of arr) {
							if (i != "") {
								showtextsuffixNew.push("<ww-open-data type=\"departmentName\" openid=\"" + i + "\"></ww-open-data>");
							}
						}
						item.showtextsuffix = showtextsuffixNew.join("/");
						item.text = "<ww-open-data type=\"departmentName\" openid=\"" + item.name + "\"></ww-open-data>";
					}
				}
			} else {
				if (item.type == "User") {
					item.name = "<ww-open-data type=\"userName\" openid=\"" + item.name + "\"></ww-open-data>";
				} else if (item.type == "Department") {
					item.name = "<ww-open-data type=\"departmentName\" openid=\"" + item.name + "\"></ww-open-data>";
				}
			}
		}
	}
}
