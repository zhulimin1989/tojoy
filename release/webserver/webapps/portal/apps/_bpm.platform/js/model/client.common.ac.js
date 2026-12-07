var addressTree; // 树
var isReadOnlyAppAuth = false;
var checkboxFlage = true;
try {
	if (parent.isReadOnlyAppAuth) {
		isReadOnlyAppAuth = true;
		checkboxFlage = false;
	}
} catch (e) {
}
handleWebChatShow(datas);
var treeSetting = { // 树形配置
	dataModel: {
		data: datas
	},
	checkbox: checkboxFlage,
	dblClickToExpand: true,
	autoHeight: true,
	showTitle: true,
	event: {
		beforeExpand: function (node) {
            loadNodes(node, addressTree);
		},
		onCheck: checkACType,
		onClick: function (node) {
			$("input[id='ckb_" + node.id + "']").click();
		},
		checkChange: function (node, checked) {
			if (isReadOnlyAppAuth) {
				return false;
			}
			var chs = addressTree.getNodeIdsByPid(node.id);
			if (node.type != "team") {
				$.each(chs, function (i, cNode) {
					//addressTree.toggleCheck($.escapeSelector(cNode), checked);//这行会引起 54558  54502 这俩问题。 对比2019-8-9
					if (addressTree.isChecked($.escapeSelector(cNode)) == false) {
						addressTree.toggleNodeUI($.escapeSelector(cNode), checked);
					}
				});
			}
			if (!checked && addressTree.getCheckedNodes().length == 0 && $("#search").select2("data").length == 0) {
				$("#acType").hide();
			}
			return false;
		}
	}
};
$(function () {
	try {
		if (isReadOnlyAppAuth) {
			$(".awsui-iconfont.del").remove();
		}
	} catch (e) {
	}
	try {
		var obj = $("#id-awsui-win-frm-2013-frm", parent.window.document).parent();
		if (obj.prev().html() == "共享群组" || obj.prev().html() == "Shared Group") {
			$("#id-awsui-win-frm-2013-frm", parent.window.document).css({
				minHeight: window.innerHeight + "px",
				overflow: "hidden"
			});
			if (obj.height() < 298) {
				$("#id-awsui-win-frm-2013-frm", parent.window.document).parent().css({
					overflow: "hidden",
					overflowY: "auto"
				});
			}
		}
	} catch (e) {
	}
	if (ACAddress) { // ac地址簿
		$("#mainDiv").parent().css("width", "100%");
		$("#rangeDiv").parent().hide();
	}
	var height = $(window).height();
	if(parent.$ != null){
		pc = parent.$("div[id*=id-awsui-win-frm-2013] .dlg-content");
		pc.css("border-width", "0px");
		height = pc.height();
	}
	$("#mainDiv").height(height - 5);
	$("#nav_tab").width($("#mainDiv").width() - 20);
	$("#main_content").height(height - 50);
	$("#rangeDiv").height(height - 5);
	$("#acDiv").height(height - 50);
	var marginHeight = (height - 50 - 138) / 2;
	$("#emptyAC").css("margin", marginHeight + "px auto");
	$("#acType").outerWidth($("#rangeDiv").outerWidth());
	if ($("#acDiv li").length == 0) {
		$("#acDiv").hide();
		$("#emptyAC").show();
	}
	addressTree = awsui.tree.init($("#addressTree"), treeSetting);
	bindWWOpenData();
	if (assignmentTypesList.indexOf("role") < 0) {
		$("#roleGroup").hide();
	}
	//showPosition 0 显示岗位  1 不显示岗位
	if (showPosition == "1") {
		$("#positionGroup").hide();
	}
	if (assignmentTypesList.indexOf("team") < 0) {
		$("#teamGroup").hide();
	}
	$("#nav_tab a").on("click", function () {
		if ($(this).attr("tit") != undefined) {
			var type = $(this).attr("tit");
			if (window.isDingDingDaRuntime && (type == "position" || type == "role" || type == "team")) {
				// 调用vue版本的组件
				try {
					parent.parent.$doExec("openUpgrade", "sec");
					return;
				} catch (e) {
				}
				try {
					parent.$doExec("openUpgrade", "sec");
					return;
				} catch (e) {
				}
				try {
					parent.parent.openUpgradeService("sec");
					return;
				} catch (e) {
				}
				try {
					parent.openUpgradeService("sec");
					return;
				} catch (e) {
				}
				try {
					openUpgradeService("权限组", true);
					return;
				} catch (e) {
				}
			}
			if (type != $("#addressTree").attr("groupType")) {
				changeGroupAddress(type);
			}
		}
	});
	$("#nav_tab a:first").click();
	// 初始化搜索框
	var selectLang = {
		en: "en",
		cn: "zh-CN",
		big5: "zh-TW"
	};
	var language = selectLang[lang];
	var searchOpt = {
		language: language,
		width: $("#main_content").width() + 5,
		multiple: true,
		dropdownCssClass: "awsui-select2-dropdown-height",
		dropdownCss: {
			'width': $("#mainDiv").outerWidth() + 5 + "px",
			'margin-left': '-1px'
		},
		closeOnSelect: false,
		placeholder: 请输入查询条件,
		templateResult: templateResult,
		ajax: {
			url: './jd?sid=' + sid + '&cmd=CLIENT_COMMON_AC_SEARCH',
			dataType: 'json',
			delay: 250,
			data: function (params) {
				var query = {
					companyId: companyId,
					type: $("#addressTree").attr("groupType"),
					keyWord: params.term,// 搜索框内输入的内容
					page: params.page || 1,// 第几页，分页
					limit: 12,// 每页显示多少行
					resourceType: resourceType,
					invoke: invoke,
					showPosition: showPosition
				};
				return query;
			},
			processResults: function (data, params) {
				if (data.data.list.length == 0) {
					$(".select2-results").hide();
					$(".awsui-select2-dropdown-height").append($("#emptyResult")).css("border-top", "1px solid #D9D9D9");
					$("#emptyResult").show();
					$("#keyWord").html(params.term);
				} else {
					$(".awsui-select2-dropdown-height").css("border-top", "none");
					$(".select2-results").show();
					$("#emptyResult").hide();
				}
				params.page = params.page || 1;
				var list = data.data.list;
				handleWebChatShow(list,"search");
				setTimeout(function(){
					bindWWOpenData();
				},200);
				return {
					results: list,
					pagination: {
						more: params.page < data.data.totalPageNum
					}
				};
			}
		},
		minimumInputLength: 1
	};
	$("#search").select2(searchOpt);
	$(".select2").width($(".select2").width() - 1).css("margin-left", "1px");
	$(".select2-search__field").on("blur", function () {
		$("#emptyResult").hide();
		$(".awsui-select2-dropdown-height").css("border-top", "none");
	});
	$(".select2-search__field").on("focus", function () {
		$(".select2-results").show();
	});
	$("#search").on("change", function (e) {
		checkACType();
	});
	$('#searchMore').off('keyup').on('keyup', function (event) {
		if (event.keyCode == "13") {
			if ($('#searchMore').val() == "") {
				return;
			}
			awsui.ajax.request({
				url: "./jd",
				type: "POST",
				dataType: "json",
				data: {
					sid: sid,
					cmd: "CLIENT_AWSUI_ADDRESS_SEARCH_MORE_COMPANY",
					config: "",
					appId: "",
					keyWord: $('#searchMore').val(),// 搜索框内输入的内容
					limit: 50,// 每页显示多少行
					isAC: true
				},
				success: function (r) {
					var newTreeData = r.data.treeData;
					addressTree.refresh(treeSetting.dataModel);
					for (var i = 0; i < newTreeData.length; i++) {
						var newNode = newTreeData[i];
						addressTree.addNodeByTarget(newNode, "_9999999999_", "before");
						addressTree.initIcon(newNode);
					}
					addressTree.initEvent();
					addressTree.initStyles();
					console.log(treeData)
				}
			});
		}
	});
});

// 切换分类
function changeGroupAddress(type) {
	$.simpleAlert("正在加载...", "loading");
	$("input[name=acTypeNameOpt]:checked").check("option", "checked", false);
	$("#acType").hide();
	awsui.ajax.request({
		url: "./jd",
		type: "POST",
		dataType: "json",
		data: {
			sid: sid,
			cmd: "CLIENT_COMMON_AC_GROUP",
			groupType: type,
			resourceType: resourceType,
			companyId: companyId,
			invoke: invoke,
			showPosition: showPosition
		},
		success: function (data) {
			treeSetting.dataModel = {
				data: data
			};
			$("#addressTree").empty();
			addressTree = awsui.tree.init($("#addressTree"), treeSetting);
			$("#addressTree").attr("groupType", type);
			$.simpleAlert("close");
		}
	});
}

// 加载下级节点
function loadNodes(treeNode, tree) {
	var tit = $("#nav_tab").find(".active").attr("tit");
	var roleType = "";
	//0 显示岗位  1 不显示岗位
	if (showPosition == "0" && tit == "role") {
		roleType = "0";
	} else if (showPosition == "0" && tit == "position") {
		roleType = "1";
	}
	if (treeNode.open === false && !tree.exsitsChildren(treeNode.id) && !addressTree.isChecked($.escapeSelector(treeNode.id))) {
		var dataModel = {
			url: "./jd?sid=" + sid,
			method: "POST",
			dataType: "json",
			params: {
				type: treeNode.type,
				pid: treeNode.id,
				invoke: invoke,
				assignmentType: assignmentType,
				resourceType: resourceType,
				nodeid: treeNode.name,
				roleType: roleType,
				cmd: "CLIENT_COMMON_AC_SUBDATA"
			}
		};
		//tree.loadChildrenNode(dataModel,treeNode);
		var childNode = tree.getData(dataModel);
		handleWebChatShow(childNode)
		tree.buildChilren(childNode, treeNode);
		bindWWOpenData();
		//tree.getAsyncData(dataModel, treeNode.id);
	}
}

// 添加ac数据
function saveAC() {
	var nodes = addressTree.getCheckedNodes();
	var selectData = $("#search").select2("data");
	if (nodes.length == 0 && selectData.length == 0) {
		$.simpleAlert(请选择要授权对象);
		return;
	}
	var types = $("input[name=acTypeNameOpt]:checked");
	if (types.length == 0) {
		$.simpleAlert(请选择授权类型);
		return;
	}
	var json = {};
	for (var i = 0, size_i = nodes.length; i < size_i; i++) {
		var node = nodes[i];
		json[node.id] = node.type;
	}
	for (var i = 0, size_i = selectData.length; i < size_i; i++) {
		var item = selectData[i];
		json[item.id] = item.type;
	}
	var arr = [];
	for (var k in json) {
		var node = nodes[i];
		$.each(types, function () {
			var item = {
				acTypeNameOpt: $(this).val(),
				assignmentType: json[k],
				assignmentId: k
			};
			arr.push(item);
		});
	}
	$.simpleAlert("正在授权，请稍候...", "loading");
	awsui.ajax.request({
		url: "./jd",
		type: "POST",
		dataType: "json",
		data: {
			sid: sid,
			cmd: "CLIENT_COMMON_AC_ADD",
			resourceType: resourceType,
			resourceId: resourceId,
			permissionType: permissionType,
			accessMode: accessMode,
			acList: awsui.encode(arr)
		},
		success: function (r) {
			$("input[name=acTypeNameOpt]:checked").check("option", "checked", false);
			$("#acDiv").html(r.data.acList);
			$("#addressTree input:checked").click();
			checkACType();
			$("#search").val("").trigger("change");
			if ($("#acDiv li").length != 0 && $("#emptyAC").is(":visible")) {
				$("#acDiv").show();
				$("#emptyAC").hide();
			}
			$.simpleAlert("close");
			changeACAfter(r.data);
			bindWWOpenData();
		}
	});
}

// 删除ac数据
function removeAC(del) {
	$.confirm({
		title: 提示,
		content: 确认要移走这个权限吗,
		model: true,
		onConfirm: function () {
			var acId = $(del).parent().attr("id");
			awsui.ajax.request({
				url: "./jd",
				type: "POST",
				dataType: "json",
				data: {
					sid: sid,
					cmd: "CLIENT_COMMON_AC_REMOVE",
					resourceType: resourceType,
					resourceId: resourceId,
					accessMode: accessMode,
					invoke: invoke,
					acId: acId
				},
				success: function (r) {
					if (r.result == "ok") {
						var ul = $(del).parent().parent();
						$(del).parent().remove();
						if (ul.find("li").length == 0) {
							ul.prev().remove();
							if ($("#acDiv li").length == 0) {
								$("#acDiv").hide();
								$("#emptyAC").show();
							}
						}
						changeACAfter(r.data);
					}
				}
			});
		}
	});
}

/**
 * 显示或者隐藏授权类型
 */
function checkACType() {
	if (isReadOnlyAppAuth) {
		return false;
	}
	var val = $("#search").val();
	var nodes = addressTree.getCheckedNodes();
	var nodeLength = addressTree.getCheckedNodes().length;
	var alreadyCheckNodes = $("#acDiv li").length;
	var count = alreadyCheckNodes;
	for(var i = 0;i < nodes.length;i++){
		if($("#acDiv li[assignmentid='"+nodes[i].id+"']").length == 0){
			count ++;
		}
	}
	if (limitUserCount != -1) {
		if (count > limitUserCount) {
			openUpgradeService("limit", true);
			$("#acType").hide();
			$("#rangeSelect").hide();
			return;
		}
	}
	if (val || nodeLength) {
		if ($("#acType").is(":hidden")) {
			$("#acType").show();
			if ($("input[name=acTypeNameOpt]").length == 1) {
				$("input[name=acTypeNameOpt]").check("option", "checked", true);
			}
			$("#rangeTitle").hide();
			$("#rangeSelect").show();
		}
	} else if (val == null || nodeLength != 0) {
		if ($("#acType").is(":visible")) {
			$("input[name=acTypeNameOpt]:checked").check("option", "checked", false);
			$("#acType").hide();
			$("#rangeSelect").hide();
			$("#rangeTitle").show();
		}
	}
}

/**
 *  检测父frame调用，有可能特殊情况，特殊情况添加即可
 */
function changeACAfter(data) {
	try {
		var cg = parent.changeACAfter;
		if (cg) {
			cg(getAcList())
		}
	} catch (e) {
	}
}

/**
 * 获取当前Ac设置的值
 */
function getAcList() {
	var list = [];
	$("#acDiv .typeTitle").each(function () {
		var accessMode = $(this).attr("accessMode");
		var acs = [];
		var assignments = [];
		var acsdoms = $(this).next().find("li[id]");
		if (acsdoms.length > 0) {
			acsdoms.each(function () {
				acs.push($(this).attr("id"));
				assignments.push({
					assignmentId: $(this).attr("assignmentId"),
					assignmentType: $(this).attr("assignmentType")
				});
			})
			list.push({
				name: $(this).text(),
				accessMode: accessMode,
				acs: acs,
				assignments: assignments
			});
		}
	});
	return {
		resourceID: resourceId,
		resourceType: resourceType,
		list: list
	}
}

/**
 * 打开搜索框
 */
function openSearch() {
	$("#nav_tab").hide();
	$("#searchDiv").show().css({
		marginLeft: -1
	});
	$(".select2-selection").click();
}

/**
 * 返回导航
 */
function backToTab() {
	$("#search").val("").trigger("change");
	$("#searchDiv").hide().css("margin-left", "300px");
	$("#nav_tab").show();
}

/**
 * 查询结果样式
 */
function templateResult(item) {
	var iconJSON = {
		company: "&#xe6ff;",
		department: "&#59318;",
		user: "&#58939;",
		role: "&#59048;",
		team: "&#xe6f9;"
	};
	var str = "<span>";
	if (item.type) {
		var styleStr = "";
		if(item.type == "role"  && item.roleType == "1"){
			//岗位类角色 使用其他颜色
			styleStr = "style='color:#008ed5;'";
		}
		str += "<span class='awsui-iconfont'  "+styleStr+">" + iconJSON[item.type] + "</span>"
	}
	str += item.text;
	if (item.showtextsuffix) {
		str += " <span style='color:#ccc;font-size:12px;'>" + item.showtextsuffix + "</span>";
	}
	str += "</span>";
	return $(str);
}

/**
 * ac地址簿返回值
 */
function getSelectedNode() {
	var nodes = addressTree.getCheckedNodes();
	var arr = [];
	var json = {};
	for (var i in nodes) {
		var node = nodes[i];
		var str = node.id + "|" + node.type + "|" + node.returnname;
		json[node.id] = node.returnname;
		arr.push(str);
	}
	var selectData = $("#search").select2("data");
	for (var i in selectData) {
		var item = selectData[i];
		if (!json[item.id]) {
			var str = item.id + "|" + item.type + "|" + (item.returnname ? item.returnname : item.text);
			arr.push(str);
		}
	}
	if (arr.length == 0) {
		$.simpleAlert("请选择节点", "info", 2000);
		return;
	}
	return arr.join(";");
}
function handleWebChatShow(treeData,type){
	if(isYijingWechat) {
		for (var item of treeData) {
			if(type){
				if("user" == type){
					item.name = "<ww-open-data type=\"userName\" style=\"display:inline-block;\" openid=\"" + item.name + "\"></ww-open-data>";
				}else if("search" == type){
					if (item.type == "user") {
						var deptPath = item.deptPath;
						if(deptPath!=undefined) {
							var arr = deptPath.split("/");
							var deptPathArr = [];
							for (var i of arr) {
								if (i != "") {
									deptPathArr.push("<ww-open-data type=\"departmentName\" openid=\"" + i + "\"></ww-open-data>");
								}
							}
							var showtextsuffixNew = "(" + item.id + ")" + deptPathArr.join("/");
							item.showtextsuffix = showtextsuffixNew;
						}
						item.text = "<ww-open-data type=\"userName\" openid=\"" + item.name + "\"></ww-open-data>";
					} else if (item.type == "department") {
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
			}else {
				if (item.type == "user") {
					item.name = "<ww-open-data type=\"userName\" openid=\"" + item.name + "\"></ww-open-data>";
				} else if (item.type == "department") {
					item.name = "<ww-open-data type=\"departmentName\" openid=\"" + item.name + "\"></ww-open-data>";
				}
			}
		}
	}
}
function handleWebChatShowSingle(type,displayText){
	if(window.isYijingWechat) {
		if("user" == type){
			if(displayText.indexOf("<")==-1) {
				return "<ww-open-data type=\"userName\" openid=\"" + displayText + "\"></ww-open-data>";
			}
		}else if("dept" == type) {
			return "<ww-open-data type=\"departmentName\" openid=\"" + displayText + "\"></ww-open-data>";
		}
	}else{
		return displayText;
	}
}
function bindWWOpenData() {
	if(window.isYijingWechat) {
		// if (window.WWOpenData && window.WWOpenData.bind) {
		// 	console.log("WWOpenData.bind存在");
		// 	window.WWOpenData.bind(document.querySelector('ww-open-data'));
		// } else {
		// 	console.log("WWOpenData.bind不存在");
		// }
		var querySelector = document.querySelectorAll('ww-open-data');
		try {
			if (self.frameElement && self.frameElement.tagName == "IFRAME") {
				top.window.WWOpenData.bindAll(querySelector);
			} else {
				window.WWOpenData.bindAll(querySelector);
			}
		} catch (e) {
			console.log("WWOpenData.bind不存在");
		}
	}
}
