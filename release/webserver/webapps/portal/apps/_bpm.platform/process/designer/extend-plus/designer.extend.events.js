/** 该js中存放重写designer.events.js的相关方法*/

// 存放多泳池时泳池的 key uuid value map(存放task类  activity类 信息)
var processMap = new HashMap();
//存放网关连线的orderindex
var linkerOrderindexs = new HashMap();
/**
 * 连接线创建后
 */
Designer.events.addEventListener("linkerCreated", function (linker) {
	OutLinkerOrderIndexOpt.putLinderOrderIndexToMap(linker);
	//如果连线连接的图形是textAnnotation，则把该连线设置为直线类型，虚线样式
	if (linker.to.id) {
		for (var shapeId in Model.define.elements) {
			var shape = Model.getShapeById(shapeId);
			if (shape.name == "textAnnotation" && linker.to.id == shape.id) {
				setTextAnnotationFromLineStyle(linker);
			}
		}
	}
	if (linker.from.id) {
		for (var shapeId in Model.define.elements) {
			var shape = Model.getShapeById(shapeId);
			if (shape.name == "textAnnotation" && linker.from.id == shape.id) {
				setTextAnnotationFromLineStyle(linker);
			}
		}
	}
	if ($(".shape_box.linker_box .shape_canvas").length >= 2 && $(".shape_box.linker_box .shape_canvas").length%2==0) {
		if(parent.guide) {
			intro('#bar_save','点击保存','18','#designer_layout','');
		}
	}
});
/**
 * 图形创建时
 */
Designer.events.addEventListener("create", function (shape) {
	//如果是泳池，让第一个泳池的名称是流程名称
	setPoolName(shape);
	//如果是人工节点
	if (shape.name == "userTask") {
		var userTasks = getTasksList("userTask");
		if (userTasks.length == 0) {
            var ajaxSid = "";
            try {
                ajaxSid = parent.$("[name='sid']").val()
            } catch (e) {
                ajaxSid = $("#sid").val()
            }
			//路由方案是流程申请人，一个“提交”审核菜单
			//var attrVal = "%7B%22customUniqueId%22%3A%22%22%2C%22refRoleId1s%22%3A%22%22%2C%22commentPosition%22%3A0%2C%22monitorings%22%3A%5B%5D%2C%22ignoreTask%22%3Afalse%2C%22formSets%22%3A%5B%5D%2C%22wariningTimeDurationText%22%3A%22%22%2C%22performerOwner%22%3A%22%22%2C%22shortMessageNotify%22%3Afalse%2C%22formToKMSOption%22%3A%22%7B%5C%22cardName%5C%22%3A%5C%22%5C%22%2C%5C%22cardCreateUser%5C%22%3A%5C%22@uid%5C%22%2C%5C%22dimensionIdJsonArray%5C%22%3A%5B%5D%2C%5C%22option%5C%22%3A%5C%22none%5C%22%7D%22%2C%22supplyComment%22%3Atrue%2C%22extendProperty%22%3A%22%22%2C%22isForCompensation%22%3Afalse%2C%22addressConfig%22%3A%22eyJmaWx0ZXIiOnsicmVhZG9ubHkiOmZhbHNlLCJhZGRyZXNzU2V0dGluZyI6eyJyb290RGV0cElkIjoiIiwibGF5ZXJGcm9tIjoiIiwibGF5ZXJUbyI6IiIsImlzRGlzcGxheU1hcCI6ZmFsc2UsImlzRGlzcGxheU90aGVyTWFwIjpmYWxzZSwicmFuZ2UiOiJkZXBhcnRtZW50fHJvbGV8dGVhbSIsImZpbHRlckNsYXNzIjoiIn19LCJmb3JSYW5nZSI6ImFkcl9jY3xhZHJfZGVsfGFkcl9zaWdufGFkcl90ZWFtIn0%3D%22%2C%22id%22%3A%22obj_c83aef0106300001d67e4200100617b6%22%2C%22processDefId%22%3A%22obj_29ff3524a41142d988b957523a1cb16d%22%2C%22dynamicJump%22%3Afalse%2C%22commentsLib%22%3Afalse%2C%22humanPerformerName%22%3A%22%u8D26%u6237%2F%u4E0E%u6D41%u7A0B%u7533%u8BF7%u4EBA%u76F8%u5173%22%2C%22incoming%22%3A%5B%7B%22processElemenetType%22%3A%22sequenceFlow%22%2C%22conditionItem%22%3A%5B%5D%2C%22processDefinition%22%3A%7B%7D%2C%22name%22%3A%22%22%2C%22orderIndex%22%3A1%2C%22id%22%3A%22obj_c779693d08e00001559310a810501dd0%22%2C%22processDefId%22%3A%22obj_29ff3524a41142d988b957523a1cb16d%22%2C%22compensateSQL%22%3A%22%22%7D%5D%2C%22opinionOption%22%3A0%2C%22shareOpinion%22%3Atrue%2C%22branchGatewayType%22%3A%22Parallel%22%2C%22CCTask%22%3Afalse%2C%22ccTaskButtonLabel%22%3A%22%u4F20%u9605%22%2C%22rendering%22%3A%22%22%2C%22potentialOwnerName%22%3A%22%22%2C%22timeDuration%22%3A0%2C%22transferRestriction%22%3A%22%22%2C%22completeButtonLabel%22%3A%22%u529E%u7406%22%2C%22delegateTaskButtonLabel%22%3A%22%u8F6C%u529E%22%2C%22commentModels%22%3A%5B%7B%22backToAll%22%3Afalse%2C%22back%22%3Afalse%2C%22compensateSQL%22%3A%22%22%2C%22actionType%22%3A%22%22%2C%22default%22%3Atrue%2C%22defaultMsg%22%3A%22%22%2C%22targetDefId%22%3A%22%22%2C%22validateForm%22%3Afalse%2C%22remindClazz%22%3A%22%22%2C%22orderIndex%22%3A1%2C%22id%22%3A%22obj_4cbacc051822442d90db0b70a6291395%22%2C%22actionName%22%3A%22%u63D0%u4EA4%22%2C%22remindType%22%3A%22%22%7D%5D%2C%22potentialOwnerId%22%3A%22obj_35c26ad9f87947b4801600dcdd072b13%22%2C%22delegateTask%22%3Afalse%2C%22routeClazzName%22%3A%22com.actionsoft.bpms.commons.performer.impl.user.ProcessCreater%22%2C%22executionListeners%22%3A%5B%5D%2C%22routeTxt%22%3A%7B%22multiSelectDisabledCheckBox%22%3Afalse%2C%22includeSelf%22%3Atrue%2C%22isUp%22%3Atrue%2C%22isSupportMap%22%3Atrue%2C%22customRuleVal%22%3A%22%22%2C%22ignoreOptionVal%22%3A%22auto%22%2C%22routeType%22%3A%22com.actionsoft.bpms.commons.performer.impl.user.ProcessCreater%22%2C%22isHistoryRoute%22%3Afalse%2C%22userOrderPolicy%22%3A%22none%22%2C%22option%22%3A%22target%22%2C%22multiSelect%22%3Atrue%2C%22ignoreOptions%22%3A%22%22%7D%2C%22name%22%3A%22%u4EBA%u5DE5%u4EFB%u52A1%22%2C%22refRoleId1%22%3A%22%22%2C%22incomingGatewayType%22%3A%22Parallel%22%2C%22dynamicBehaviorType%22%3A%22 2%22%2C%22formImpExps%22%3A%5B%5D%2C%22humanPerformerId%22%3A%22obj_2bd3494ae5c54309b7f2ea452921790b%22%2C%22notifyPolicys%22%3A%5B%5D%2C%22hiddenFormToolbar%22%3Afalse%2C%22routeJSONObject%22%3A%7B%22multiSelectDisabledCheckBox%22%3Afalse%2C%22includeSelf%22%3Atrue%2C%22isUp%22%3Atrue%2C%22isSupportMap%22%3Atrue%2C%22customRuleVal%22%3A%22%22%2C%22ignoreOptionVal%22%3A%22auto%22%2C%22routeType%22%3A%22com.actionsoft.bpms.commons.performer.impl.user.ProcessCreater%22%2C%22isHistoryRoute%22%3Afalse%2C%22userOrderPolicy%22%3A%22none%22%2C%22option%22%3A%22target%22%2C%22multiSelect%22%3Atrue%2C%22ignoreOptions%22%3A%22%22%7D%2C%22emailNotifyType%22%3A0%2C%22multiSelect%22%3Atrue%2C%22defaultSequenceFlow%22%3A%22%22%2C%22no%22%3A1%2C%22outgoing%22%3A%5B%7B%22processElemenetType%22%3A%22sequenceFlow%22%2C%22conditionItem%22%3A%5B%5D%2C%22processDefinition%22%3A%7B%22%24ref%22%3A%22%24.incoming%5B0%5D.processDefinition%22%7D%2C%22name%22%3A%22%22%2C%22orderIndex%22%3A2%2C%22id%22%3A%22obj_c83aef6bade0000189bf75d846eb64b0%22%2C%22processDefId%22%3A%22obj_29ff3524a41142d988b957523a1cb16d%22%2C%22compensateSQL%22%3A%22%22%7D%5D%2C%22wariningTimeDuration%22%3A0%2C%22printConfig%22%3A%22%7B%5C%22printCommentControl%5C%22%3A%5C%22%5C%22%2C%5C%22printTemplateFormDefId%5C%22%3A%5C%22%5C%22%2C%5C%22optionName%5C%22%3A%5C%22%u65E0%5C%22%2C%5C%22printPageSize%5C%22%3A%5C%22%5C%22%7D%22%2C%22loopCardinality%22%3A1%2C%22historyRoute%22%3Afalse%2C%22sequential%22%3A-1%2C%22IOBD%22%3A%22%22%2C%22supplyUnusualTransfer%22%3Afalse%2C%22printForm%22%3Afalse%2C%22processElemenetType%22%3A%22userTask%22%2C%22humanPerformer%22%3A%7B%22name%22%3A%22%u8D26%u6237%2F%u4E0E%u6D41%u7A0B%u7533%u8BF7%u4EBA%u76F8%u5173%22%2C%22resourceAssignmentExpressionModel%22%3A%7B%22formalExpression%22%3A%22%22%7D%2C%22id%22%3A%22obj_2bd3494ae5c54309b7f2ea452921790b%22%7D%2C%22routeRef%22%3A%22%22%2C%22IOC%22%3A%22%22%2C%22routeType%22%3A0%2C%22potentialOwnerModel%22%3A%7B%22name%22%3A%22%22%2C%22id%22%3A%22obj_35c26ad9f87947b4801600dcdd072b13%22%7D%2C%22printFormMaxTimes%22%3A-1%2C%22buttons%22%3A%5B%5D%2C%22refActivityDefId%22%3A%22%22%2C%22traceOpinion%22%3Atrue%2C%22commentsLibFilter%22%3A%22%22%2C%22dynamicJumpNums%22%3A%22%22%2C%22processDefinition%22%3A%7B%22%24ref%22%3A%22%24.incoming%5B0%5D.processDefinition%22%7D%2C%22claimTask%22%3Afalse%2C%22commentsCycleCoverRule%22%3A%22%22%2C%22emailNotifyTemplate%22%3A%22%22%2C%22implementation%22%3A%22%22%2C%22dwAppSchemaPolicy%22%3A%22%22%2C%22transferRestrictionType%22%3A0%2C%22notifyMessageTpl%22%3A%22%22%2C%22timeDurationText%22%3A%22%22%2C%22IOS%22%3A%22%22%2C%22IOR%22%3A%22%22%2C%22commentsStyle%22%3A%22%22%2C%22dynamicTask%22%3Afalse%2C%22multiSelectDisabledCheckBox%22%3Afalse%2C%22roleIds%22%3A%22%22%2C%22completionCondition%22%3A1.0%2C%22teamId%22%3A%22%22%2C%22operatingAuthorization%22%3A%22%5B%5D%22%2C%22analysisType%22%3A0%2C%22batchComplete%22%3Afalse%7D";
			//路由方案是流程申请人，一个“提交”审核菜单，一个“作废”审核菜单，动作是自然结束
			var attrVal = "%7B%22name%22%3A%22%u4EBA%u5DE5%u4EFB%u52A1%22%2C%22no%22%3A%221%22%2C%22isTraceOpinion%22%3Atrue%2C%22completeButtonLabel%22%3A%22%u529E%u7406%22%2C%22customUniqueId%22%3A%22%22%2C%22isCCTask%22%3Afalse%2C%22ccTaskButtonLabel%22%3A%22%u4F20%u9605%22%2C%22isBatchComplete%22%3Afalse%2C%22isDelegateTask%22%3Afalse%2C%22delegateTaskButtonLabel%22%3A%22%u8F6C%u529E%22%2C%22isSupplyUnusualTransfer%22%3Afalse%2C%22emailNotifyType%22%3A%220%22%2C%22emailNotifyTemplate%22%3A%22%22%2C%22isShortMessageNotify%22%3Afalse%2C%22notifyMessageTpl%22%3A%22%22%2C%22isPrintForm%22%3Afalse%2C%22printFormMaxTimes%22%3A%22-1%22%2C%22isSupplyComment%22%3Atrue%2C%22commentPosition%22%3A%220%22%2C%22opinionOption%22%3A%220%22%2C%22compensateSQL_0%22%3A%22%22%2C%22compensateSQL_1%22%3A%22%22%2C%22isCommentsLib%22%3Afalse%2C%22_awsui_combobox_value_commentsLibFilterCombox%22%3A%22%22%2C%22commentsLibFilterCombox%22%3A%22%22%2C%22commentsLibFilter%22%3A%22%22%2C%22commentsCycleCoverRule%22%3A%22%22%2C%22commentsStyle%22%3A%22%22%2C%22isDynamicTask%22%3Afalse%2C%22isIgnoreTask%22%3Afalse%2C%22isDynamicJump%22%3Afalse%2C%22dynamicJumpInput%22%3A%22%22%2C%22sequentials%22%3A%22-1%22%2C%22isShareOpinion%22%3Atrue%2C%22completionCondition%22%3A%221.0%22%2C%22isClaimTask%22%3Afalse%2C%22formToKMSOption%22%3A%7B%22dimensionIdJsonArray%22%3A%5B%5D%2C%22option%22%3A%22none%22%2C%22cardName%22%3A%22%22%2C%22cardCreateUser%22%3A%22@uid%22%7D%2C%22department%22%3A%22true%22%2C%22role%22%3A%22true%22%2C%22team%22%3A%22true%22%2C%22isDisplayMap%22%3Afalse%2C%22isDisplayOtherMap%22%3Afalse%2C%22readonly%22%3A%22false%22%2C%22rootDetpId%22%3A%22%22%2C%22layerFrom%22%3A%22%22%2C%22layerTo%22%3A%22%22%2C%22filterClass%22%3A%22%22%2C%22adr_cc%22%3A%22true%22%2C%22adr_del%22%3A%22true%22%2C%22adr_sign%22%3A%22true%22%2C%22adr_team%22%3A%22true%22%2C%22notifyPolicys%22%3A%5B%5D%2C%22executionListeners%22%3A%5B%5D%2C%22formImpExps%22%3A%5B%5D%2C%22buttons%22%3A%5B%5D%2C%22processVersion%22%3A%220%22%2C%22routeType%22%3A%22%22%2C%22transferRestriction%22%3A%22%22%2C%22dynamicBehaviorType%22%3A%22%20%22%2C%22emailTemplateNo%22%3A%22%22%2C%22sequential%22%3A%22-1%22%2C%22timeDuration%22%3A%220%22%2C%22timeDurationText%22%3A%22%22%2C%22wariningTimeDuration%22%3A%220%22%2C%22wariningTimeDurationText%22%3A%22%22%2C%22transferRestrictionType%22%3A%220%22%2C%22routeTxt%22%3A%7B%22routeType%22%3A%22com.actionsoft.bpms.commons.performer.impl.user.ProcessCreater%22%2C%22option%22%3A%22target%22%2C%22isUp%22%3Atrue%2C%22isSupportMap%22%3Atrue%2C%22isHistoryRoute%22%3Atrue%2C%22includeSelf%22%3Atrue%2C%22multiSelect%22%3Atrue%2C%22userOrderPolicy%22%3A%22none%22%2C%22multiSelectDisabledCheckBox%22%3Afalse%2C%22ignoreOptions%22%3A%22%22%2C%22ignoreOptionVal%22%3A%22auto%22%2C%22customRuleVal%22%3A%22%22%7D%2C%22index%22%3A%22%22%2C%22rendering%22%3A%22%22%2C%22loopCardinality%22%3A%221%22%2C%22dwAppSchemaPolicy%22%3A%22%22%2C%22formSets%22%3A%5B%5D%2C%22commentModels%22%3A%5B%7B%22isBackToAll%22%3Afalse%2C%22backToAll%22%3Afalse%2C%22back%22%3Afalse%2C%22compensateSQL%22%3A%22%22%2C%22isValidateForm%22%3Atrue%2C%22actionType%22%3A%22%22%2C%22isBack%22%3Afalse%2C%22isDefault%22%3Atrue%2C%22defaultMsg%22%3A%22%22%2C%22targetDefId%22%3A%22%22%2C%22validateForm%22%3Atrue%2C%22remindClazz%22%3A%22%22%2C%22orderIndex%22%3A1%2C%22id%22%3A%22obj_4cbacc051822442d90db0b70a6291395%22%2C%22actionName%22%3A%22%u63D0%u4EA4%22%2C%22remindType%22%3A%22%22%7D%2C%7B%22isBackToAll%22%3Afalse%2C%22backToAll%22%3Afalse%2C%22back%22%3Afalse%2C%22compensateSQL%22%3A%22%22%2C%22isValidateForm%22%3Atrue%2C%22actionType%22%3A%22END_EVENT%22%2C%22isBack%22%3Afalse%2C%22isDefault%22%3Afalse%2C%22defaultMsg%22%3A%22%22%2C%22targetDefId%22%3A%22%22%2C%22validateForm%22%3Atrue%2C%22remindClazz%22%3A%22%22%2C%22orderIndex%22%3A2%2C%22id%22%3A%22obj_f6f91ab5f5fe4b658278bba38a004a1c%22%2C%22actionName%22%3A%22%u4F5C%u5E9F%22%2C%22remindType%22%3A%22%22%7D%5D%2C%22extendProperty%22%3A%22%22%2C%22operatingAuthorization%22%3A%5B%5D%2C%22printConfig%22%3A%7B%22printTemplateFormDefId%22%3A%22%22%2C%22optionName%22%3A%22%u65E0%22%2C%22printCommentControl%22%3A%22%22%2C%22printPageSize%22%3A%22%22%7D%2C%22addressConfig%22%3A%22eyJmaWx0ZXIiOnsicmVhZG9ubHkiOmZhbHNlLCJhZGRyZXNzU2V0dGluZyI6eyJyb290RGV0cElkIjoiIiwibGF5ZXJGcm9tIjoiIiwibGF5ZXJUbyI6IiIsImlzRGlzcGxheU1hcCI6ZmFsc2UsImlzRGlzcGxheU90aGVyTWFwIjpmYWxzZSwicmFuZ2UiOiJkZXBhcnRtZW50fHJvbGV8dGVhbSIsImZpbHRlckNsYXNzIjoiIn19LCJmb3JSYW5nZSI6ImFkcl9jY3xhZHJfZGVsfGFkcl9zaWdufGFkcl90ZWFtIn0%3D%22%2C%22isHiddenFormToolbar%22%3Afalse%2C%22monitorings%22%3A%5B%5D%2C%22humanPerformerId%22%3A%22obj_2bd3494ae5c54309b7f2ea452921790b%22%2C%22potentialOwnerId%22%3A%22obj_35c26ad9f87947b4801600dcdd072b13%22%2C%22humanPerformer%22%3A%7B%22id%22%3A%22obj_2bd3494ae5c54309b7f2ea452921790b%22%2C%22name%22%3A%22%u8D26%u6237/%u4E0E%u6D41%u7A0B%u7533%u8BF7%u4EBA%u76F8%u5173%22%2C%22resourceAssignmentExpressionModel%22%3A%7B%22formalExpression%22%3A%22%22%7D%7D%2C%22potentialOwnerModel%22%3A%7B%22id%22%3A%22obj_35c26ad9f87947b4801600dcdd072b13%22%2C%22name%22%3A%22%22%7D%2C%22incomingGatewayType%22%3A%22Parallel%22%2C%22branchGatewayType%22%3A%22Parallel%22%2C%22IOBD%22%3A%22%22%2C%22IOR%22%3A%22%22%2C%22IOS%22%3A%22%22%2C%22IOC%22%3A%22%22%2C%22dynamicJumpNums%22%3A%22%22%7D";
			if (isSetProcessParamDefault) {
				awsui.ajax.request({
                    url: (typeof production !== "undefined" && production === false ? axiosBaseUrl : "./") + 'jd',
					method: 'POST',
					dataType: "JSON",
					data: {
						sid: ajaxSid,
						cmd: "CONSOLE_M_PROCESS_USERTASK_ACTIVEAPP_FIRSTNODE_INITDEFAULTPROPERTY",
						awsPropertiesJson: attrVal
					},
					success: function (rs) {
						attrVal = rs.data.awsProperties;
						dataAttrs = shape.dataAttributes;
						//获取该节点的所有aws属性
						for (var i = 0; i < dataAttrs.length; i++) {
							var attr = dataAttrs[i];
							var name = attr.name;
							if (name == "AWSProperties") {
								attr.value = attrVal;
								break;
							}
						}
					}
				});
			} else {
				dataAttrs = shape.dataAttributes;
				//获取该节点的所有aws属性
				for (var i = 0; i < dataAttrs.length; i++) {
					var attr = dataAttrs[i];
					var name = attr.name;
					if (name == "AWSProperties") {
						attr.value = attrVal;
						break;
					}
				}
			}
		}else{
             var max=0;
             var maxIndex=0;
			for (let i = 0; i < userTasks.length; i++) {
				if(max<userTasks[i].props.zindex){
                   max=userTasks[i].props.zindex;
					maxIndex=i;
				}
			}
			lastFormDefFun(shape,userTasks[maxIndex]);
		}
	}
});
/**
 * 图形创建后
 */
Designer.events.addEventListener("created", function (shape) {
	if (Designer.status == "demo" && !demoCreatedTiped) {
		UI.showStartStep("created", $("#" + shape.id));
		demoCreatedTiped = true;
	}
	//定义元素颜色
	if (shape) {
		ExtColorUtil.setShapeLineStyle(shape);
		ExtColorUtil.setShapeFillStyle(shape);
	}
	//OrderIndexOpt.putOrderIndexToMap(shape); //给task类 和 activity类的元素设置orderindex //modified by wangshibao 20160316 创建图形时已经调用该方法，无需重复调用
	//如果图形是textAnnotation，则把该图形的入线设置为直线类型，虚线样式
	if (shape.name == "textAnnotation") {
		var shapes = Model.define.elements;
		for (var shapeId in Model.define.elements) {
			var linker = Model.getShapeById(shapeId);
			if (linker.name == "linker" && linker.to.id == shape.id) {
				setTextAnnotationFromLineStyle(linker);
			}
		}
	}
	if (shape.name == "exclusiveGateway") {
		shape.defaultLine = "";
		var dataAttrs = shape.dataAttributes;
		//获取该节点的所有aws属性
		for (var i = 0; i < dataAttrs.length; i++) {
			var attr = dataAttrs[i];
			var name = attr.name;
			if (name == "AWSProperties") {
				var attrVal = unescape(attr.value);
				if ($.trim(attrVal).length > 0) {
					attrVal = JSON.parse(attrVal);
					attrVal["defaultSequenceFlow"] = "";
					attr.value = escape(JSON.stringify(attrVal));
					Designer.updateDataAttribute(attr);
					break;
				}
			}
		}
		Model.update(shape);
	}
	if(parent.guide) {
		if (shape.name == "startEvent") {
			intro('#dom_userTask','拖拽人工任务到画布上','15','#dom_startEvent','');
		} else if (shape.name == "userTask") {
			intro('#dom_endEvent','拖拽结束节点到画布','16','#dom_userTask','');
		} else if(shape.name == "endEvent") {
			intro('#designer_layout','连接它们','17','#dom_endEvent','<img src="../commons/img/connect-process.gif" height="100px"/>');
		}
	}
});
function intro(el,title,step,obj,introTxt) {
	setTimeout(function(){
		introJs().refresh().setOptions({
			hidePrev:true,
			exitOnEsc: false,/* 是否使用键盘Esc退出 */
			exitOnOverlayClick: false,/* 是否允许点击空白处退出 */
			showStepNumbers: false,/* 是否显示说明的数据步骤*/
			keyboardNavigation: false,/* 是否允许键盘来操作 */
			showBullets:false,
			showProgress: false,
			steps: [
				{
					title: title,
					element: el,
					intro: introTxt+'<div class="introjs-stepnumber" style="margin-top:-10px;">第'+ step +'步（共37步）</div>',
					tooltipClass: step=='17'?'intro-default-tooltip intro-no-tooltext intro-step17-tooltip':'intro-default-tooltip intro-no-tooltext',
					highlightClass: 'intro-dialog-default-highlight',
					position: 'bottom'
				}
			]
		}).onbeforechange((targetElement) => {
			$(obj).removeClass('animate-pulse intro-pointer-events');
			$(el).addClass('animate-pulse intro-pointer-events');
			if (el == '#designer_layout') {
				$(el).addClass('intro-step17');
			} else if(el == '#bar_save') {
				$("#designer").css('z-index','0');
			}
		}).start();
	},10);
}
function setTextAnnotationFromLineStyle(linker) {
	//如果连线连接的图形是textAnnotation，则把该连线设置为直线类型，虚线样式
	Designer.setLinkerTypeById(linker.id, "normal");
	var style = {};
	style.lineStyle = "dot";
	style.beginArrowStyle = "none";
	style.endArrowStyle = "none";
	Designer.setLineStyleById(linker.id, style);
}

/**
 * 删除前事件
 */
Designer.events.addEventListener("beforeRemove", function (shapes) {
	var temp = {};
	for (var i = 0; i < shapes.length; i++) {
		var shape = shapes[i];
		temp[shape.id] = shape;
	}
	var addIds = []; //添加的图形id，比如删除分隔符，可能会删除分隔符标题栏
	for (var i = 0; i < shapes.length; i++) {
        var ajaxSid = "";
        try {
            ajaxSid = parent.$("[name='sid']").val()
        } catch (e) {
            ajaxSid = $("#sid").val()
        }
		var shape = shapes[i];
		$.ajax({
			url: encodeURI("./w?sid=" + ajaxSid + "&appId=" + $("#appId").val() + "&cmd=CONSOLE_M_PROCESS_CHECK_ELEMENT_INSTANCE&appId=&elementId=" + shape.id),
			data: {
				chartId: chartId
			},
			dataType: "text",
			success: function (data) {
			}
		});
		if (shape.name == "verticalSeparatorBar" && !temp[shape.parent] && addIds.indexOf(shape.id) < 0) {
			delete temp[shape.id];
		} else if (shape.name == "horizontalSeparatorBar" && !temp[shape.parent] && addIds.indexOf(shape.id) < 0) {
			delete temp[shape.id];
		} else if (shape.name == "horizontalSeparator") {
			//删除水平分隔符，查找删除后，是否还存在分隔符，否则把标题栏删掉
			var parent = Model.getShapeById(shape.parent);
			var bar = null;
			var leftCount = 0; //剩下的分隔符数量
			for (var j = 0; j < parent.children.length; j++) {
				var childId = parent.children[j];
				var child = Model.getShapeById(childId);
				if (child.name == "horizontalSeparator" && !temp[childId]) {
					leftCount += 1;
				} else if (child.name == "verticalSeparatorBar") {
					bar = child;
				}
			}
			if (leftCount == 0 && bar != null) {
				//删除后没有剩余的分隔符，并且没有添加过标题栏，则添加进去，一起删除
				temp[bar.id] = bar;
				if (addIds.indexOf(bar.id) < 0) {
					addIds.push(bar.id);
				}
			}
		} else if (shape.name == "verticalSeparator") {
			//删除水平分隔符，查找删除后，是否还存在分隔符，否则把标题栏删掉
			var parent = Model.getShapeById(shape.parent);
			var bar = null;
			var leftCount = 0; //剩下的分隔符数量
			for (var j = 0; j < parent.children.length; j++) {
				var childId = parent.children[j];
				var child = Model.getShapeById(childId);
				if (child.name == "verticalSeparator" && !temp[childId]) {
					leftCount += 1;
				} else if (child.name == "horizontalSeparatorBar") {
					bar = child;
				}
			}
			if (leftCount == 0 && bar != null) {
				//删除后没有剩余的分隔符，并且没有添加过标题栏，则添加进去，一起删除
				temp[bar.id] = bar;
				if (addIds.indexOf(bar.id) < 0) {
					addIds.push(bar.id);
				}
			}
		} else if (shape.name == "classAttribute" || shape.name == "classOperation"
			|| shape.name == "interfaceOperation" || shape.name == "packageAttribute"
			|| shape.name == "fragmentTitle") {
			//删除子图形，同时删除父图形
			if (!temp[shape.parent]) {
				var parent = Model.getShapeById(shape.parent);
				for (var ci = 0; ci < parent.children.length; ci++) {
					var id = parent.children[ci];
					if (!temp[id]) {
						temp[id] = Model.getShapeById(id);
					}
				}
				temp[shape.parent] = Model.getShapeById(shape.parent);
			}
		}
	}
	shapes = [];
	for (var id in temp) {
		shapes.push(temp[id]);
	}
	return shapes;
});
/**
 * 删除后事件
 */
Designer.events.addEventListener("removed", function (event) {
	var shapes = event.shapes;
	var range = event.range;
	var changedIds = event.changedIds;
	var changed = [];
	var relatedParent = [];
	for (var i = 0; i < shapes.length; i++) {
		var shape = shapes[i];
		if (shape.name == "verticalLane" && range.indexOf(shape.parent) < 0 && relatedParent.indexOf(shape.parent) < 0) {
			//删除泳道，而且不删除所在的泳池
			relatedParent.push(shape.parent);
		} else if (shape.name == "horizontalLane" && range.indexOf(shape.parent) < 0 && relatedParent.indexOf(shape.parent) < 0) {
			relatedParent.push(shape.parent);
		} else if (shape.name == "verticalSeparatorBar" && range.indexOf(shape.parent) < 0) {
			var parent = Model.getShapeById(shape.parent);
			parent.props.w -= shape.props.w;
			parent.props.x += shape.props.w;
			Designer.painter.renderShape(parent);
			if (changedIds.indexOf(shape.parent) < 0) {
				changedIds.push(shape.parent);
				changed.push(parent);
			}
		} else if (shape.name == "horizontalSeparatorBar" && range.indexOf(shape.parent) < 0) {
			var parent = Model.getShapeById(shape.parent);
			parent.props.y += shape.props.h;
			parent.props.h -= shape.props.h;
			Designer.painter.renderShape(parent);
			if (changedIds.indexOf(shape.parent) < 0) {
				changedIds.push(shape.parent);
				changed.push(parent);
			}
		} else if (shape.name == "horizontalSeparator" && range.indexOf(shape.parent) < 0 && relatedParent.indexOf(shape.parent) < 0) {
			relatedParent.push(shape.parent);
		} else if (shape.name == "verticalSeparator" && range.indexOf(shape.parent) < 0 && relatedParent.indexOf(shape.parent) < 0) {
			relatedParent.push(shape.parent);
		}
	}
	for (var index = 0; index < relatedParent.length; index++) {
		var parentId = relatedParent[index];
		var parent = Model.getShapeById(parentId);
		if (parent.name == "verticalPool") {
			//计算泳道宽度
			var w = 0;
			var laneCount = 0;
			for (var i = 0; i < parent.children.length; i++) {
				var childId = parent.children[i];
				var child = Model.getShapeById(childId);
				if (child.name == "verticalLane") {
					laneCount++;
					w += child.props.w;
				} else if (child.name == "verticalSeparatorBar") {
					w += child.props.w;
				}
			}
			if (laneCount > 0) {
				parent.props.w = w;
				Designer.painter.renderShape(parent);
				if (changedIds.indexOf(parentId) < 0) {
					changedIds.push(parentId);
					changed.push(parent);
				}
				var childrenChanged = Utils.rangeChildren(parent);
				changed = changed.concat(childrenChanged);
			}
		} else if (parent.name == "horizontalPool") {
			//计算泳道高度
			var h = 0;
			var laneCount = 0;
			for (var i = 0; i < parent.children.length; i++) {
				var childId = parent.children[i];
				var child = Model.getShapeById(childId);
				if (child.name == "horizontalLane") {
					laneCount++;
					h += child.props.h;
				} else if (child.name == "horizontalSeparatorBar") {
					h += child.props.h;
				}
			}
			if (laneCount > 0) {
				parent.props.h = h;
				Designer.painter.renderShape(parent);
				if (changedIds.indexOf(parentId) < 0) {
					changedIds.push(parentId);
					changed.push(parent);
				}
				var childrenChanged = Utils.rangeChildren(parent);
				changed = changed.concat(childrenChanged);
			}
		}
	}
	//AWS增加的内容
	OutLinkerOrderIndexOpt.removeLinderOrderIndexToMap(shapes); //移除元素之后更新 线的orderindex
	return changed;
});
var OrderIndexOpt = {
	putOrderIndexToMap: function (node) {
		if (node.name != "linker") {
			if (node.name.indexOf("Task") > -1 || node.name.indexOf("Activity") > -1) {
				//老的取AWSProperties，新添加的在最大index基础上加1
				var ind = -1;
				try {
					var AWSPropertiesJO = JSON.parse(unescape(Designer.getNodeDataAttrByName(node.id, "AWSProperties").value));
					ind = AWSPropertiesJO.no;
					ind = parseInt(ind);
				} catch (e) {
				}
				if (ind === -1) {
					ind = OrderIndexOpt.getMaxOrderIndex() + 1;
				}
				Model.define.elements[node.id].orderIndex = ind;
				node.orderIndex = ind;
				Model.persistence.elements[node.id].orderIndex = ind;//添加后给shape的orderindex赋值
			}
		}
	},
	getMaxOrderIndex: function () {
		var maxOrderIndex = -1;
		var nodes = getALLTasksListAndActivity();
		for (var i = 0; i < nodes.length; i++) {
			var node = nodes[i];
			if (maxOrderIndex < node.orderIndex) {
				maxOrderIndex = node.orderIndex;
			}
		}
		return maxOrderIndex;
	}
};
var OutLinkerOrderIndexOpt = {
	init: function () {
		//初始化目前画布上存在的连线
		var linkerArray = OutLinkerOrderIndexOpt.getCavasAllLinkers();
		for (var i = 0; i < linkerArray.length; i++) {
			linkerOrderindexs.put(linkerArray[i].id, linkerArray[i]);
		}
	},
	compareOrderIndex : function (obj1, obj2) {
		var val1 = obj1.orderIndex;
		var val2 = obj2.orderIndex;
		if (val1 < val2) {
			return -1;
		} else if (val1 > val2) {
			return 1;
		} else {
			return 0;
		}
	},
	getCavasAllLinkers: function () {
		//返回所有线的数组
		var linkers = [];
		for (var shapeId in Model.define.elements) {
			var node = Model.getShapeById(shapeId);
			if (node.name == "linker") {
				linkers.push(node);
			}
		}
		return linkers;
	},
	putLinderOrderIndexToMap: function (node) {
		linkerOrderindexs.put(node.id, node);
		var ind = OutLinkerOrderIndexOpt.getLinkerOrderIndexsMapSize(); //添加后给Linder的orderindex赋值
		try {
			Model.define.elements[node.id].orderIndex = ind;
			node.orderIndex = ind;
			Model.persistence.elements[node.id].orderIndex = ind;//添加后给shape的orderindex赋值
		} catch (e) {
		}
	},
	removeLinderOrderIndexToMap: function (nodes) {
		for (var i = 0; i < nodes.length; i++) {
			var node = nodes[i];
			if (node.name == "linker") {
				linkerOrderindexs.remove(node.id);
				OutLinkerOrderIndexOpt.modifyLinkerRemoveAfterOrderIndex();
			}
		}
	},
	getLinkerOrderIndexsMap: function () {
		return linkerOrderindexs;
	},
	getLinkerOrderIndexsMapSize: function () {
		return linkerOrderindexs.size();
	},
	modifyLinkerRemoveAfterOrderIndex: function () {
		//重新取linker，因为可能排序改变顺序了
		var array = OutLinkerOrderIndexOpt.getCavasAllLinkers();
		//按orderIndex排序，否则删除重新排序的时候线的顺序会乱
		array.sort(OutLinkerOrderIndexOpt.compareOrderIndex);
		for (var i = 0; i < array.length; i++) {
			var node = array[i];
			var ind = i + 1;
			try {
				Model.define.elements[node.id].orderIndex = ind;
				Model.persistence.elements[node.id].orderIndex = ind;//添加后给shape的orderindex赋值
			} catch (e) {
			}
		}
	}
};
/**
 * 分组图形改变后事件
 */
Designer.events.addEventListener("shapeChanged", function (event) {
	var shape = event.shape;
	var changeName = event.name;
	var changed = [];
	if ((shape.name == "choreographyTask" || shape.name == "subChoreography")
		&& (changeName == "callChoreographyGlobal" || changeName == "callChoreography")) {
		for (var i = 0; i < shape.children.length; i++) {
			var childId = shape.children[i];
			var child = Model.getShapeById(childId);
			if (child.name == "participantA") {
				Model.changeShape(child, "callParticipantA");
			} else {
				Model.changeShape(child, "callParticipantB");
			}
			changed.push(child);
		}
	} else if ((shape.name == "callChoreographyGlobal" || shape.name == "callChoreography")
		&& (changeName == "choreographyTask" || changeName == "subChoreography")) {
		for (var i = 0; i < shape.children.length; i++) {
			var childId = shape.children[i];
			var child = Model.getShapeById(childId);
			if (child.name == "callParticipantA") {
				Model.changeShape(child, "participantA");
			} else {
				Model.changeShape(child, "participantB");
			}
			changed.push(child);
		}
	}
	//AWS增加的内容
	//定义元素颜色
	if (shape) {
		ExtColorUtil.setShapeLineStyle(shape, changeName);
		ExtColorUtil.setShapeFillStyle(shape, changeName);
	}
	return changed;
});

function setPoolName (shape) {
    //如果是泳池，让第一个泳池的名称是流程名称
    if (shape.name == "verticalPool" || shape.name == "horizontalPool") {
        var pools = getPools();
        if (pools.length == 0) {
            shape.text = shape.title = process.title;
        }
    }
};

function getPools () {
    var pools = [];
    for (var shapeId in Model.define.elements) {
        var node = Model.getShapeById(shapeId);
        if (node.name && node.name != "linker") {
            if (node.name == "verticalPool" || node.name == "horizontalPool") {
                pools.push(node);
            }
        }
    }
    return pools;
};

function getTasksList (filterNames) {
    var filterNode = [];
    var nodes = Model.define.elements;
    if (filterNames == undefined) {
        return getALLTasksList();
    }
    var filterNameArr = [];
    if (filterNames.indexOf(",") > -1) {
        filterNameArr = filterNames.split(",");
    } else {
        filterNameArr = [filterNames];
    }
    for (var shapeId in Model.define.elements) {
        var node = Model.getShapeById(shapeId);
        // var node=nodes[i];
        if (node.name) {
            if (node.name != "linker") {
                for (var i = 0; i < filterNameArr.length; i++) {
                    var nodeName = filterNameArr[i];
                    if (node.name == nodeName) {
                        filterNode.push(node);
                    }
                }
            }
        }
    }
    return filterNode;
};

function getALLTasksList () {
    var filterNode = [];
    for (var shapeId in Model.define.elements) {
        var node = Model.getShapeById(shapeId);
        if (node.bpmnName) {
            if (node.bpmnName != "linker") {
                if (node.bpmnName.indexOf("Task") > -1) {
                    filterNode.push(node);
                }
            }
        }
    }
    return filterNode;
};

function getALLTasksListAndActivity () {
    var filterNode = [];
    for (var shapeId in Model.define.elements) {
        var node = Model.getShapeById(shapeId);
        if (node.bpmnName) {
            if (node.name != "linker") {
                if (node.bpmnName.indexOf("Task") > -1 || node.bpmnName.indexOf("Activity") > -1) {
                    filterNode.push(node);
                }
            }
        }
    }
    return filterNode;
};

function lastFormDefFun(shape,maxShape){
    if(shape.name=="userTask"){
        var maxFormDefId="";
        var maxShapeDataAttributes=	maxShape.dataAttributes;
        for (let i = 0; i < maxShapeDataAttributes.length; i++) {
            if(maxShapeDataAttributes[i].name=="AWSProperties"){
                maxFormDefId=maxShapeDataAttributes[i].value;
                break;
            }
        }
        var dataAttributes=	shape.dataAttributes;
        for (let i = 0; i < dataAttributes.length; i++) {
            if(dataAttributes[i].name=="AWSProperties"){
                dataAttributes[i].value=maxFormDefId
                break;
            }
        }
    }
};

/**
 * vue设计器选择变化后
 */
Designer.events.addEventListener("vueDesignerSelectChanged", function(selectedLength){
    if(typeof(selectedLength) ==='object' && selectedLength.isInitSelect){
        UI.update(selectedLength.isInitSelect);
        Dock.update();
    }else{
        UI.update(false);
        Dock.update();
    }
});
