/**全局扩展方法**/


//生成uuid
$(function() {
	Utils.newId = function() {
		var newuuid = new UUID();
		return "obj_" + newuuid;
	};

	$(".ico_dock_collapse").unbind("click").bind("click", function() {
		$(".dock_view").hide();
		$(".dock_buttons").children().removeClass("selected");
		if (Dock.currentView == "history") {
			Dock.closeHistory();
		}
		Dock.currentView = "";
		//AWS增加的内容
		//强制显示导航小窗口
		$(".dock_view_navigator").show();
	});

});

var myMessage;

function putMessage(mes){
	var model={
		chartId:"",
		updateTime:"",
		definitionId:"",
		versionId:"",
		remark:"",
		messages:[],
		userIds:[],
		userNames:""
	};
	//首先检查myMessage是否存放了动作信息
	if(mes){
		var mesArray=[];
		var ids=[];
		mesArray.push(mes);
		ids.push(user);
		model.chartId=process.processDefId;
		model.definitionId=process.processDefId;
		model.versionId=process.processDefId;
		model.messages=mesArray;
		model.userNames=currentUserName;
		model.userIds=ids;
	}
	if(myMessage){
		var m=myMessage.messages;
		var newArray=[];
		for (var i=0; i < m.length; i++) {
			var item=m[i];
		   newArray.push(item);
		};
		if(mes){
			newArray.push(mes);
		}
		myMessage.messages=newArray;
	}else{
		myMessage=model;
	}
}


//获取选中图形数组
function getSelectedArray(id) {
	var selected = [];
	var shape = Model.getShapeById(id);
	if (shape) {
		selected.push(shape);
	}
	return selected;
}
//获取选中图形数组
function putShapeToArray(shape) {
	var selected = [];
	if (shape) {
		selected.push(shape);
	}
	return selected;
}

//运行时刻检查所选图形是否包含不能创建的类型
function checkSeletedNodeType() {
	if (Designer.status == "running") {
		var selecteds = Utils.getSelected();
		for (var i = 0; i < selecteds.length; i++) {
			var task = selecteds[i];
			if (task.groupName == "task" || task.name == "callActivityCallingProcess" || task.name == "transaction") {
				return true;
			}
		}
	}
	return false;
}

//运行时刻初始化Dashboard的时候判断是否包含不能创建的类型
function initRunningDashboard(board) {
	//判断一下设计器当前配置所支持的类型
	board.children().hide();
	if (BPMNSupport == "level0") {//如果level0时，出现在level1中和level2中的图形过滤掉
		initBPMNLevel0(board, true);
		initBPMNLevel1(board, false);
		initBPMNLevel2(board, false);
	} else if (BPMNSupport == "level1") {//如果level1时，出现在level2中的图形过滤掉
		initBPMNLevel0(board, true);
		initBPMNLevel1(board, true);
		initBPMNLevel2(board, false);
	} else if (BPMNSupport == "level2") {//如果level1时，出现在level2中的图形过滤掉
		initBPMNLevel0(board, true);
		initBPMNLevel1(board, true);
		initBPMNLevel2(board, true);
	}

	//判断运行时刻是否支持
	if (Designer.status == "running") {
		board.children(".dashboard_box[shapename='userTask']").hide();
		board.children(".dashboard_box[shapename='callActivityCallingProcess']").hide();
		board.children(".dashboard_box[shapename='transaction']").hide();
	} else {
		board.children(".dashboard_box[shapename='userTask']").show();
		board.children(".dashboard_box[shapename='callActivityCallingProcess']").show();
		board.children(".dashboard_box[shapename='transaction']").show();
	}
}

//运行时刻初始化左侧图形面板的时候判断是否包含不能创建的类型
function checkRunningTimeShape(shape) {
	//判断一下设计器当前配置所支持的类型
	var support = "";
	if (BPMNSupport == "level0") {//如果level0时，出现在level1中和level2中的图形过滤掉
		support = BPMNLevel0;
	} else if (BPMNSupport == "level1") {//如果level1时，出现在level2中的图形过滤掉
		support = BPMNLevel0 + "," + BPMNLevel1;
	} else if (BPMNSupport == "level2") {//如果level1时，出现在level2中的图形过滤掉
		support = BPMNLevel0 + "," + BPMNLevel1 + "," + BPMNLevel2;
	}
	if (support.indexOf(shape.name) == -1 && shape.name.indexOf('serviceTask')==-1) {
		return true;
	}

	//判断运行时刻是否支持
	if (Designer.status == "running") {
		if (shape.groupName == "task" || shape.groupName == "serviceTask" || shape.name == "callActivityCallingProcess" || shape.name == "transaction") {
            try {
                //删除人工任务图标
                $("#dom_userTask").parent().remove();
            } catch (e) {
            }
            try {
                //删除事务块图标
                $("#dom_transaction").parent().parent().remove();
            } catch (e) {
            }
		    return true;
		}
	}
	if (shape.name.indexOf('serviceTask') != -1) {
		return false;
	}
	return false;
}

function initBPMNLevel0(board, isShow) {
	var arr = BPMNLevel0.split(",");
	for (var i=0; i < arr.length; i++) {
		initBoardShapeVisible(board, arr[i], isShow);
	};
}

function initBPMNLevel1(board, isShow) {
	var arr = BPMNLevel1.split(",");
	for (var i=0; i < arr.length; i++) {
		initBoardShapeVisible(board, arr[i], isShow);
	};
}

function initBPMNLevel2(board, isShow) {
	var arr = BPMNLevel2.split(",");
	for (var i=0; i < arr.length; i++) {
		initBoardShapeVisible(board, arr[i], isShow);
	};
}

function initBoardShapeVisible(board, shapeName, isShow) {
	if (isShow) {
		board.children(".dashboard_box[shapename='" + shapeName + "']").show();
	} else {
		board.children(".dashboard_box[shapename='" + shapeName + "']").hide();
	}
}
// 切换主题
function changeTheme(themeName) {
	if(typeof (Model.define.processProperties) != "undefined"){
		var isString = false;
		var processPropertiesObj = {};
		if (typeof Model.define.processProperties == "string") {
			processPropertiesObj = JSON.parse(Model.define.processProperties);
			isString = true;
		} else {
			processPropertiesObj = Model.define.processProperties;
		}
		var oldTheme = processPropertiesObj.theme;
		processPropertiesObj.theme = themeName;
		if (isString) {
			Model.define.processProperties = JSON.stringify(processPropertiesObj);
		} else {
			Model.define.processProperties = processPropertiesObj;
		}
		const scriptNodes = document.querySelectorAll('script');
		[].forEach.call(scriptNodes, function (js) {
			// do whatever
			if (js.src && js.src.indexOf("theme/designer.extend.userdefine." + oldTheme + ".js") > -1) {
				// console.log("before", js);
				// js.src = "../apps/_bpm.platform/process/designer/theme/designer.extend.userdefine." + themeName + ".js";
				// console.log("end", js)
				js.remove();
			}
		});
		var script = document.createElement("script");
		script.type = "text/javascript";
		script.src = "../apps/_bpm.platform/process/designer/theme/designer.extend.userdefine." + themeName + ".js";
		document.body.appendChild(script);
        script.onload = function (e) {
            // if (e.readystate == "complete") {
            //console.log("script")
            //整个js执行完成了
            const scriptNodesTemp = document.querySelectorAll('script');
            [].forEach.call(scriptNodesTemp, function (js) {
                // do whatever
                if ((js.src && js.src.indexOf("bpmn.js") > -1) || (js.src && js.src.indexOf("schema.js") > -1)) {
                    //console.log("before", js);
                    // js.src = "../apps/_bpm.platform/process/designer/theme/designer.extend.userdefine." + themeName + ".js";
                    // console.log("end", js)
                    js.remove();
                }
            });
            var schemaScript = document.createElement("script");
            schemaScript.type = "text/javascript";
            schemaScript.src = "../apps/_bpm.platform/js/designer/scripts/diagraming/schema/schema.js";
            document.body.appendChild(schemaScript);
            schemaScript.onload = function (e) {
                var bpmnSript= document.createElement("script");
                bpmnSript.type = "text/javascript";
                bpmnSript.src = "../apps/_bpm.platform/js/designer/scripts/diagraming/schema/categories/bpmn.js";
                document.body.appendChild(bpmnSript);
                bpmnSript.onload = function (e) {
                    if (role != "viewer") {
                        Schema.init(true)
                    }
                    Schema.initMarkers();
                    Designer.initialize.initShapes();
                    for (var shapeId in Model.define.elements) {
                        var node = Model.getShapeById(shapeId);
                         try {
                             if (node && node.name == 'userTask') {
                                 if (node.path && node.path.length > 2) {
                                     if (node.path[1] && node.path[1].lineStyle && node.path[1].lineStyle.lineColor) {
                                         node.path[1].lineStyle.lineColor = userTaskLineColor + "";
                                     }
                                 }
                             }
                         } catch (e) {
                         }
                        try {
                            Schema.initShapeFunctions(node);
                        } catch (e) {
                        }
                        Designer.painter.renderShape(node);
                    }
                    BPMNBiz.saveDesigner();
                }
            }
            // }
        }
	}
}