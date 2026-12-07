function saveVueDesignerProperties(propertyType, propertyJson, elementId) {
    if(typeof(isSave) != "undefined"){
        isSave = false;
    }
    var processProperties = JSON.parse(JSON.stringify(propertyJson.pagePropertiesData));
    if (propertyType == "process") {//流程属性
        if (processProperties.notifyConfig) {
            var notifyConfig = processProperties.notifyConfig;
            if (notifyConfig.taskReminder) {
                var taskReminder = notifyConfig.taskReminder;
                for (var i = 0; i < taskReminder.length; i++) {
                    if ("mail" == taskReminder[i].notifyType) {
                        processProperties.mailNotifyTemplate = taskReminder[i].templateId;
                    } else if ("message" == taskReminder[i].notifyType) {
                        processProperties.shortMessageNotifyTemplate = taskReminder[i].templateId;
                    }
                }
            }
        }
        if (processProperties.extendAttribute) {
            var extendAttribute = processProperties.extendAttribute;
            processProperties.IOBD = extendAttribute.iobdVal;
            processProperties.IOR = extendAttribute.iorVal;
            processProperties.IOS = extendAttribute.iosVal;
            processProperties.IOC = extendAttribute.iocVal;
            var extendPropertyStr = "";
            var extendProperty = extendAttribute.extendProperty;
            if (typeof (extendProperty) != "undefined" && extendProperty.length > 0) {
                extendPropertyStr = BASE64.encoder(JSON.stringify(extendProperty));
            }
            processProperties.extendProperty = extendPropertyStr;
            delete processProperties.extendAttribute;
        }

        if (processProperties.cancelProcessExclusiveActivities) {
            var cancelProcessExclusiveActivities = processProperties.cancelProcessExclusiveActivities;
            var cancelProcessExclusiveActivitiesStr = "";
            for (var i = 0; i < cancelProcessExclusiveActivities.length; i++) {
                cancelProcessExclusiveActivitiesStr += cancelProcessExclusiveActivities[i].value + ",";
            }
            if (cancelProcessExclusiveActivitiesStr.length > 0) {
                cancelProcessExclusiveActivitiesStr = cancelProcessExclusiveActivitiesStr.substr(0, cancelProcessExclusiveActivitiesStr.length - 1);
            }
            processProperties.cancelProcessExclusiveActivities = cancelProcessExclusiveActivitiesStr;
            processProperties.checkedUserTaskIdsInput = cancelProcessExclusiveActivitiesStr;
        }
        if (processProperties.defaultInstanceTitle != "") {
            processProperties.isQuickStart = true;
        }

        if (processProperties.isWariningTimeDurationComplex) {
            var wariningTimeDurationText = "";
            var durationWarningDays = processProperties.durationWarningDays;
            var durationWarningHours = processProperties.durationWarningHours;
            var durationWarningMinutes = processProperties.durationWarningMinutes;
            var durationWarningSeconds = processProperties.durationWarningSeconds;
            var durationWarningMilliseconds = processProperties.durationWarningMilliseconds;
            wariningTimeDurationText = durationWarningDays + "Days," + durationWarningHours + "Hours," + durationWarningMinutes + "Minutes," + durationWarningSeconds + "Seconds," + durationWarningMilliseconds + "Milliseconds";
            processProperties.wariningTimeDurationText = wariningTimeDurationText;
            var workDay = processProperties.WORKDAY;
            var wariningTimeDuration = ((parseInt(durationWarningDays) * workDay) + parseInt(durationWarningHours)) * 3600000 + parseInt(durationWarningMinutes) * 60000 + parseInt(durationWarningSeconds) * 1000 + parseInt(durationWarningMilliseconds);
            processProperties.wariningTimeDuration = wariningTimeDuration + "";
        } else {
            processProperties.wariningTimeDurationText = "";
            processProperties.wariningTimeDuration = "0";
        }
        delete processProperties.durationWarningDays;
        delete processProperties.durationWarningHours;
        delete processProperties.durationWarningMinutes;
        delete processProperties.durationWarningSeconds;
        delete processProperties.durationWarningMilliseconds;

        if (processProperties.isTimeDurationComplex) {
            var timeDurationText = "";
            var durationDays = processProperties.durationDays;
            var durationHours = processProperties.durationHours;
            var durationMinutes = processProperties.durationMinutes;
            var durationSeconds = processProperties.durationSeconds;
            var durationMilliseconds = processProperties.durationMilliseconds;
            timeDurationText = durationDays + "Days," + durationHours + "Hours," + durationMinutes + "Minutes," + durationSeconds + "Seconds," + durationMilliseconds + "Milliseconds";
            processProperties.timeDurationText = timeDurationText;
            var workDay = processProperties.WORKDAY;
            var timeDuration = ((parseInt(durationDays) * workDay) + parseInt(durationHours)) * 3600000 + parseInt(durationMinutes) * 60000 + parseInt(durationSeconds) * 1000 + parseInt(durationMilliseconds);
            processProperties.timeDuration = timeDuration + "";
        } else {
            processProperties.timeDurationText = "";
            processProperties.timeDuration = "0";
        }
        delete processProperties.durationDays;
        delete processProperties.durationHours;
        delete processProperties.durationMinutes;
        delete processProperties.durationSeconds;
        delete processProperties.durationMilliseconds;
        delete processProperties.WORKDAY;
        processProperties.managed = processProperties.isManaged?"true":"false";
        processProperties.tplApp = processProperties.tplApp + "";
        Model.define.processProperties = JSON.stringify(processProperties);
        process.title = processProperties.processName;
        categoryName = processProperties.categoryName;
        setProcessPoolName(processProperties.processName);
        isSave = false;
        return true;
    } else if (propertyType == "userTask") {
        var routeConfigJson = processProperties.routeConfigJson;
        for (let attrName in routeConfigJson) {
            processProperties.routeTxt[attrName] = routeConfigJson[attrName];
        }
        delete processProperties.routeConfigJson;
        if (processProperties.customExtButtons && processProperties.customExtButtons.length > 0) {
            processProperties.customExtButtons = JSON.stringify(processProperties.customExtButtons);
        } else {
            processProperties.customExtButtons = "";
        }
        var dynamicJumpNums = "";
        if (processProperties.dynamicJumpNums.length > 0) {
            dynamicJumpNums = processProperties.dynamicJumpNums.join(",");
        }
        processProperties.dynamicJumpNums = dynamicJumpNums;
        var dynamicBehaviorType = [];
        if (processProperties.isReadToDo) {//阅办
            dynamicBehaviorType.push("0");
        }
        if (processProperties.isCounterSign) {//会签
            dynamicBehaviorType.push("1");
        }
        if (processProperties.isAddSign) {//加签
            dynamicBehaviorType.push("2");
        }
        if (processProperties.isSynergy) {//协同
            dynamicBehaviorType.push("3");
        }
        if (processProperties.isJoinUser) {//补签
            dynamicBehaviorType.push("4");
        }
        if(dynamicBehaviorType.length == 0){
            processProperties.isDynamicTask = false;
        }else {
            processProperties.isDynamicTask = true;
        }
        processProperties.dynamicBehaviorType = dynamicBehaviorType.length == 0 ? "" : " " + dynamicBehaviorType.join(" ");
        if (processProperties.printFormMaxTimes == "") {
            processProperties.printFormMaxTimes = -1;
        }
        if (processProperties.loopCardinality == "") {
            processProperties.loopCardinality = -1;
        }
        processProperties.commentModels.forEach(item => {
            var targetDefId = "";
            if (typeof (item.endNodeId) != "undefined" && item.endNodeId.length > 0) {
                targetDefId += item.endNodeId.join(",");
            }
            if (typeof (item.targetNodeId) != "undefined" && item.targetNodeId != '' && item.actionType == 'JUMP_TO_SPECIFY_USERTASK') {
                targetDefId += "%" + item.targetNodeId;
            } else if (typeof (item.targetNodeId) != "undefined" && item.targetNodeId != '') {
                targetDefId += item.targetNodeId;
            }
            if (typeof (item.parallelGatewayId) != "undefined" && item.parallelGatewayId.length > 0) {
                item.parallelGatewayId.forEach(parallelItem => {
                    targetDefId += "|" + parallelItem;
                })
            }
            if (typeof (item.parentNodeId) != "undefined" && item.parentNodeId != '') {
                targetDefId += item.parentNodeId;
            }
            item.targetDefId = targetDefId;
        });
        var commentsLibFilter = processProperties.commentsLibFilter.length > 0 ? processProperties.commentsLibFilter.join() : "";
        processProperties.commentsLibFilter = commentsLibFilter;
        if (processProperties.notifyConfig) {
            var notifyConfig = processProperties.notifyConfig;
            if (notifyConfig.taskReminder) {
                var taskReminder = notifyConfig.taskReminder;
                var taskReceived = [];
                for (var i = 0; i < taskReminder.length; i++) {
                    if ("mail" == taskReminder[i].notifyType) {
                        processProperties.mailNotifyTemplate = taskReminder[i].templateId;
                        taskReceived.push(taskReminder[i]);
                    } else if ("message" == taskReminder[i].notifyType) {
                        processProperties.shortMessageNotifyTemplate = taskReminder[i].templateId;
                        taskReceived.push(taskReminder[i]);
                    } else if ("feishu" == taskReminder[i].notifyType) {
                        taskReceived.push(taskReminder[i]);
                    } else {
                        taskReceived.push(taskReminder[i]);
                    }
                }
                processProperties.notifyConfig.taskReceived = taskReceived;
                processProperties.emailNotifyType = 2;
                if (taskReceived.length > 0) {
                    processProperties.isReminderTask = true;
                }
            }
        } else {
            processProperties.notifyConfig.taskReceived = [];
        }

        if (processProperties.ccNotifyConfig) {
            var notifyConfig = processProperties.ccNotifyConfig;
            if (notifyConfig.taskReminder) {
                var taskReminder = notifyConfig.taskReminder;
                var taskCC = [];
                for (var i = 0; i < taskReminder.length; i++) {
                    if ("mail" == taskReminder[i].notifyType) {
                        taskCC.push(taskReminder[i]);
                    } else if ("message" == taskReminder[i].notifyType) {
                        taskCC.push(taskReminder[i]);
                    } else if ("feishu" == taskReminder[i].notifyType) {
                        taskCC.push(taskReminder[i]);
                    } else {
                        taskCC.push(taskReminder[i]);
                    }
                }
                processProperties.notifyConfig.taskCC = taskCC;
            }
        } else {
            processProperties.notifyConfig.taskCC = [];
        }

        if (processProperties.isWariningTimeDurationComplex) {
            var wariningTimeDurationText = "";
            var durationWarningDays = processProperties.durationWarningDays;
            var durationWarningHours = processProperties.durationWarningHours;
            var durationWarningMinutes = processProperties.durationWarningMinutes;
            var durationWarningSeconds = processProperties.durationWarningSeconds;
            var durationWarningMilliseconds = processProperties.durationWarningMilliseconds;
            wariningTimeDurationText = durationWarningDays + "Days," + durationWarningHours + "Hours," + durationWarningMinutes + "Minutes," + durationWarningSeconds + "Seconds," + durationWarningMilliseconds + "Milliseconds";
            processProperties.wariningTimeDurationText = wariningTimeDurationText;
            var workDay = processProperties.WORKDAY;
            var wariningTimeDuration = ((parseInt(durationWarningDays) * workDay) + parseInt(durationWarningHours)) * 3600000 + parseInt(durationWarningMinutes) * 60000 + parseInt(durationWarningSeconds) * 1000 + parseInt(durationWarningMilliseconds);
            processProperties.wariningTimeDuration = wariningTimeDuration + "";
        } else {
            processProperties.wariningTimeDurationText = "";
            processProperties.wariningTimeDuration = "0";
        }
        delete processProperties.durationWarningDays;
        delete processProperties.durationWarningHours;
        delete processProperties.durationWarningMinutes;
        delete processProperties.durationWarningSeconds;
        delete processProperties.durationWarningMilliseconds;

        if (processProperties.isTimeDurationComplex) {
            var timeDurationText = "";
            var durationDays = processProperties.durationDays;
            var durationHours = processProperties.durationHours;
            var durationMinutes = processProperties.durationMinutes;
            var durationSeconds = processProperties.durationSeconds;
            var durationMilliseconds = processProperties.durationMilliseconds;
            timeDurationText = durationDays + "Days," + durationHours + "Hours," + durationMinutes + "Minutes," + durationSeconds + "Seconds," + durationMilliseconds + "Milliseconds";
            processProperties.timeDurationText = timeDurationText;
            var workDay = processProperties.WORKDAY;
            var timeDuration = ((parseInt(durationDays) * workDay) + parseInt(durationHours)) * 3600000 + parseInt(durationMinutes) * 60000 + parseInt(durationSeconds) * 1000 + parseInt(durationMilliseconds);
            processProperties.timeDuration = timeDuration + "";
        } else {
            processProperties.timeDurationText = "";
            processProperties.timeDuration = "0";
        }
        delete processProperties.durationDays;
        delete processProperties.durationHours;
        delete processProperties.durationMinutes;
        delete processProperties.durationSeconds;
        delete processProperties.durationMilliseconds;
        delete processProperties.WORKDAY;

        if (processProperties.extendAttribute) {
            var extendAttribute = processProperties.extendAttribute;
            processProperties.IOBD = extendAttribute.iobdVal;
            processProperties.IOR = extendAttribute.iorVal;
            processProperties.IOS = extendAttribute.iosVal;
            processProperties.IOC = extendAttribute.iocVal;
            var extendPropertyStr = "";
            var extendProperty = extendAttribute.extendProperty;
            if (typeof (extendProperty) != "undefined" && extendProperty.length > 0) {
                extendPropertyStr = BASE64.encoder(JSON.stringify(extendProperty));
            }
            processProperties.extendProperty = extendPropertyStr;
            delete processProperties.extendAttribute;
        }
        processProperties.notifyPolicys.forEach(item => {
            if (item.range && item.range.length > 0 && item.messagePolicy == -2) {
                var rangeStr = item.range.join(",");
                item.range = rangeStr;
            } else {
                item.range = "";
            }
            if (item.userRange && item.userRange.length > 0 && item.messagePolicy == -1) {
                item.range = item.userRange;
            } else {
                if (item.messagePolicy == -1) {
                    item.range = "";
                }
            }
            if (item.messagePolicy == -1) {
                item.rangeType = "Users";
            } else if (item.messagePolicy == -2) {
                item.rangeType = "Tasks";
            } else {
                item.rangeType = item.messagePolicy;
            }
        });

        processProperties.monitorings.forEach(item => {
            if (item.duration == "" && item.durationAtValue != "") {
                item.duration = item.durationAtValue;
            }
            var tiggerCron = "";
            if (item.calcType == 3) {
                if (item.frequency == "day") {
                    tiggerCron += 0 + ":" + item.time;
                } else if (item.frequency == "week") {
                    tiggerCron += 1 + ":" + item.weekDays.join(",") + ":" + item.time;
                } else if (item.frequency == "month") {
                    tiggerCron += 2 + ":" + item.monthDays.join(",") + ":" + item.time;
                } else if (item.frequency == "season") {
                    tiggerCron += 3 + ":" + item.month + ":" + item.day + ":" + item.time;
                } else if (item.frequency == "year") {
                    tiggerCron += 4 + ":" + item.month + ":" + item.day + ":" + item.time;
                }
                item.tiggerCron = tiggerCron;
            } else {
                item.tiggerCron = "";
            }
            if (item.notifyConfig && item.notifyConfig.taskReminder && item.notifyConfig.taskReminder.length > 0) {
                item.mailTemplate = JSON.stringify(item.notifyConfig.taskReminder);
            } else {
                item.mailTemplate = "";
            }
        });
        var operatingAuthorizationArray = [];
        var formImpExps = [];
        processProperties.formSets.forEach(item => {
            var operatingAuthorization = {};
            var boPropertyAarray = [];
            var mainFormID = item.formId;
            operatingAuthorization["mainFormID"] = mainFormID;
            var formSaveHistoryProperty = {};
            var formSetHistoryKeyField = {};
            item.boPropertys.forEach(boProperty => {
                boProperty.boPropertyModelList.forEach(boPropertyModel => {
                    boPropertyModel.isModify = !boPropertyModel.isModify;
                    boPropertyModel.modify = !boPropertyModel.modify;
                    boPropertyModel.isDisplay = !boPropertyModel.isDisplay;
                    boPropertyModel.display = !boPropertyModel.display;
                    boPropertyModel.isACSetting = !boPropertyModel.isACSetting;
                    boPropertyModel.aCSetting = !boPropertyModel.aCSetting;
                    if (boPropertyModel.isFormSaveHistory) {
                        if (formSaveHistoryProperty.hasOwnProperty(boPropertyModel.boDefId)) {
                            var boObj = formSaveHistoryProperty[boPropertyModel.boDefId];
                            boObj[boPropertyModel.boItemId] = boPropertyModel.fieldName;
                        } else {
                            formSaveHistoryProperty[boPropertyModel.boDefId] = {};
                            formSaveHistoryProperty[boPropertyModel.boDefId][boPropertyModel.boItemId] = boPropertyModel.fieldName;
                        }
                    }
                    boPropertyAarray.push(boPropertyModel);
                });
                if (boProperty.formSetHistoryKeyField && boProperty.formSetHistoryKeyField != "") {
                    formSetHistoryKeyField[boProperty.boDefId] = boProperty.formSetHistoryKeyField;
                }
                if (boProperty.isMastFormBoDefId) {//主表
                    var data = {};
                    data["isFormDataSnapshot"] = boProperty.isFormDataSnapshot;
                    data["isFormDataModify"] = boProperty.isFormDataModify;
                    data["isEditSecurity"] = boProperty.isEditSecurity;
                    data["isSaveRequired"] = boProperty.isSaveRequired;
                    data["isFormDataSnapshotList"] = boProperty.isFormDataSnapshotList;
                    operatingAuthorization[mainFormID] = data;
                } else {//子表
                    var data = {};
                    data["isFIRefBtn"] = boProperty.isFIRefBtn;
                    data["isFormDataRemove"] = boProperty.isFormDataRemove;
                    data["isFormDataAdd"] = boProperty.isFormDataAdd;
                    data["isFISaveMainWhenAdded"] = boProperty.isFISaveMainWhenAdded;
                    operatingAuthorization[boProperty.formItemModelId] = data;
                    var formImportExpItem = {"id":"","exchangeType":"Excel"};
                    var formExportExpItem = {"id":"","exchangeType":"Excel"};
                    if(boProperty.gridBoImport){
                        formImportExpItem["actionType"] = "Import";
                        formImportExpItem["sourceId"] = boProperty.formItemModelId;
                        formImpExps.push(formImportExpItem);
                    }
                    if(boProperty.gridBoExport){
                        formExportExpItem["actionType"] = "Export";
                        formExportExpItem["sourceId"] = boProperty.formItemModelId;
                        formImpExps.push(formExportExpItem);
                    }
                }
            });
            operatingAuthorizationArray.push(operatingAuthorization);
            item.boPropertys = boPropertyAarray;
            item.historyConfig.selectField = formSaveHistoryProperty;
            item.historyConfig.keyField = formSetHistoryKeyField;
            if (JSON.stringify(item.historyConfig.selectField) != "{}") {
                item.historyConfig = JSON.stringify(item.historyConfig);
            } else {
                item.historyConfig = "";
            }
            if (item.copyConfig && item.copyConfig.selectField.length > 0) {
                var selectFieldObj = {};
                var index = 0;
                item.copyConfig.selectField.forEach((selectItem) => {
                    selectItem.boPropertyModelList.forEach(boPropertyModelItem => {
                        if (!boPropertyModelItem.isCopyField) {
                            var boItemObj = boPropertyModelItem.id + ";" + boPropertyModelItem.boItemId + ";" + boPropertyModelItem.boDefId + ";" + boPropertyModelItem.fieldName;
                            selectFieldObj[index + ""] = boItemObj;
                            index++;
                        }
                    });
                });
                item.copyConfig.selectField = selectFieldObj;
            } else {
                item.copyConfig.selectField = {};
            }
            if (item.copyConfig && item.copyConfig.fixForm.length > 0) {
                var selectFieldObj = {};
                item.copyConfig.fixForm.forEach((selectItem, index) => {
                    var boItemObj = selectItem.id + ";" + selectItem.boDefId + ";" + selectItem.title + ";" + selectItem.createDate;
                    selectFieldObj[index + ""] = boItemObj;
                });
                item.copyConfig.fixForm = selectFieldObj;
            } else {
                item.copyConfig.fixForm = {};
            }
            if ("singleTmp" == item.copyConfig.copyFormType) {
                item.copyConfig.fixForm = {};
            }
            if (item.boPropertys.length != Object.keys(item.copyConfig.selectField).length) {
                item.copyConfig.isAllowCopy = true;
            }
            item.copyConfig = JSON.stringify(item.copyConfig);
        });
        processProperties.operatingAuthorization = operatingAuthorizationArray;
        processProperties.formImpExps = formImpExps;
        if (processProperties.printConfig.printCommentControl && processProperties.printConfig.printCommentControl != "") {
            var printCommentControlArray = processProperties.printConfig.printCommentControl;
            processProperties.printConfig.printCommentControl = printCommentControlArray.join("|");
        }

        if (processProperties.routeTxt.ignoreOptions && processProperties.routeTxt.ignoreOptions.length > 0) {
            processProperties.routeTxt.ignoreOptions = processProperties.routeTxt.ignoreOptions.join(",");
        } else {
            processProperties.routeTxt.ignoreOptions = "";
        }

        /*        if (processProperties.operatingAuthorization && processProperties.operatingAuthorization.length > 0) {
                    var operatingAuthObjArray = [];
                    processProperties.operatingAuthorization.forEach(item =>{
                        var operatingAuthObj = {};
                        operatingAuthObj["mainFormID"] = item.mainFormID;
                        item.children.forEach(childItem =>{
                            if(item.mainFormID == childItem.boDefId){//主表和子表属性放在一起了，存的时候要分开
                                operatingAuthObj[childItem.boDefId] = {"isFormDataModify": childItem.isFormDataModify, "isFormDataSnapshot": childItem.isFormDataSnapshot, "isSaveRequired": childItem.isSaveRequired, "isEditSecurity": childItem.isEditSecurity,"isFormDataSnapshotList":isFormDataSnapshotList.isFormDataSnapshotList};
                            }else {
                                operatingAuthObj[childItem.boDefId] = {"isFormDataAdd": childItem.isFormDataAdd, "isFormDataRemove": childItem.isFormDataRemove, "isFIRefBtn": childItem.isFIRefBtn, "isFISaveMainWhenAdded": childItem.isFISaveMainWhenAdded};
                            }
                        })
                        operatingAuthObjArray.push(operatingAuthObj);
                    });
                    processProperties.operatingAuthorization = operatingAuthObjArray;
                } else {
                    processProperties.operatingAuthorization = [];
                };*/
        processProperties.isKmsBtn = processProperties.isKmsBtn ? "true" : "false";
        processProperties.transferRestriction = processProperties.transferRestriction.length > 0 ? processProperties.transferRestriction.join(" ") : "";
        processProperties.addConfigObj
        var adhocAddressSetting = {
            "filter": {
                "addressSetting": {
                    "rootDetpId": "",
                    "range": "department|role|team",
                    "layerFrom": "",
                    "layerTo": "",
                    "isDisplayMap": false,
                    "isDisplayOtherMap": false,
                    "isDepartment": true,
                    "isRole": true,
                    "isTeam": true,
                    "isPosition": false,
                    "filterClass": "",
                    "sourceDataClass": ""
                }
            },
            "forRange": "adr_cc|adr_del|adr_sign|adr_team"
        };
        if (processProperties.adhocAddressConfig && typeof (processProperties.adhocAddressConfig.forRange) != "undefined" && processProperties.adhocAddressConfig.forRange != "") {
            adhocAddressSetting.filter = processProperties.adhocAddressConfig.filter;
            adhocAddressSetting.forRange = processProperties.adhocAddressConfig.forRange;
        }
        if (processProperties.delAdrSetting) {
            adhocAddressSetting.delAdrSetting = processProperties.delAdrSetting;
        }
        if (processProperties.signAdrSetting) {
            adhocAddressSetting.signAdrSetting = processProperties.signAdrSetting;
        }
        if (processProperties.teamAdrSetting) {
            adhocAddressSetting.teamAdrSetting = processProperties.teamAdrSetting;
        }
        if (processProperties.reissueAdrSetting) {
            adhocAddressSetting.reissueAdrSetting = processProperties.reissueAdrSetting;
        }
        if (processProperties.ccAdrSetting) {
            adhocAddressSetting.ccAdrSetting = processProperties.ccAdrSetting;
        }
        processProperties.addressConfig = BASE64.encoder(JSON.stringify(adhocAddressSetting));
        if (processProperties.routeTxt.addressSetting) {
            if (routeConfigJson.routeType && "com.actionsoft.bpms.commons.performer.impl.user.DynamicUsers" == routeConfigJson.routeType && !routeConfigJson.isEnableAddressSetting) {
                processProperties.routeTxt.addressSetting = {};
            } else {
                var routeAddressSetting = JSON.parse(JSON.stringify(processProperties.routeTxt.addressSetting.filter.addressSetting));
                routeAddressSetting.readonly = processProperties.routeTxt.addressSetting.filter.readonly;
                processProperties.routeTxt.addressSetting = routeAddressSetting;
            }
        }
        if (processProperties.addmoveAdrSetting) {
            var addmoveAdrSetObj = {};
            addmoveAdrSetObj.range = processProperties.addmoveAdrSetting.filter.addressSetting.range;
            addmoveAdrSetObj.rootDetpId = processProperties.addmoveAdrSetting.filter.addressSetting.rootDetpId;
            addmoveAdrSetObj.isDisplayMap = processProperties.addmoveAdrSetting.filter.addressSetting.isDisplayMap;
            addmoveAdrSetObj.layerFrom = processProperties.addmoveAdrSetting.filter.addressSetting.layerFrom;
            addmoveAdrSetObj.layerTo = processProperties.addmoveAdrSetting.filter.addressSetting.layerTo;
            addmoveAdrSetObj.filterClass = processProperties.addmoveAdrSetting.filter.addressSetting.filterClass;
            addmoveAdrSetObj.sourceDataClass = processProperties.addmoveAdrSetting.filter.addressSetting.sourceDataClass;
            addmoveAdrSetObj.readonly = processProperties.addmoveAdrSetting.filter.readonly;
            if (processProperties.addressSetting) {
                processProperties.routeTxt.addressSetting.addmoveAdrSetting = addmoveAdrSetObj;
            }
        }
        setShapeOrderIndex(elementId,processProperties.no);
        isSave = false;
    } else if (propertyType == "scriptTask" || propertyType == "serviceTask") {
        if (processProperties.extendAttribute) {
            var extendAttribute = processProperties.extendAttribute;
            processProperties.IOBD = extendAttribute.iobdVal;
            processProperties.IOR = extendAttribute.iorVal;
            processProperties.IOS = extendAttribute.iosVal;
            processProperties.IOC = extendAttribute.iocVal;
            var extendPropertyStr = "";
            var extendProperty = extendAttribute.extendProperty;
            if (typeof (extendProperty) != "undefined" && extendProperty.length > 0) {
                extendPropertyStr = BASE64.encoder(JSON.stringify(extendProperty));
            }
            processProperties.extendProperty = extendPropertyStr;
            delete processProperties.extendAttribute;
        }
        if (propertyType == "scriptTask") {
            processProperties.script = BASE64.encoder(processProperties.script)
        }
        isSave = false;
    } else if (propertyType == "exclusiveGateway" || propertyType == "inclusiveGateway" || propertyType == "complexGateway") {
        var node = Model.getShapeById(elementId);
        BPMNBiz.setDefaultLine(node.id, processProperties.defaultSequenceFlow)
    } else if (propertyType == "callActivityCallingProcess") {
        if (processProperties.extension.createUser != "" && processProperties.extension.createUser.indexOf("@") == -1) {
            var createUserArray = processProperties.extension.createUser.split(" ");
            if (processProperties.extension.seperator == " ") {
                processProperties.extension.loopArray = processProperties.extension.createUser;
            } else if (processProperties.extension.seperator == ",") {
                processProperties.extension.loopArray = createUserArray.join(",");
            } else if (processProperties.extension.seperator == ";") {
                processProperties.extension.loopArray = createUserArray.join(";");
            } else if (processProperties.extension.seperator == "json") {
                var createUserJsonArray = [];
                createUserArray.forEach(item => {
                    createUserJsonArray.push(item);
                })
                processProperties.extension.loopArray = JSON.stringify(createUserJsonArray);
            }
            processProperties.extension.arrayTarget = "createUser";
        }
    }
    try {
        var node = Model.getShapeById(elementId);
        if (propertyType == BPMN_TYPE_EXCLUSIVE_GATEWAY && node.bpmnName == BPMN_TYPE_USER_TASK) {
            //人工节点隐形网关默认分支及线顺序配置，不用保存数据
        } else {
            initAwsProperties(elementId);
            awsProperties.value = escape(JSON.stringify(processProperties));
            if (parent.currentNode != undefined) {
                node = parent.currentNode;
            }
            //获取选中的节点图形
            var dataAttrs = node.dataAttributes;
            if (dataAttrs.length == 0) {
                Designer.addDataAttribute(awsProperties);
            } else {
                //压入撤销 重做栈
                Designer.updateDataAttributeById(node.id, awsProperties);
            }
            //获取该节点的所有aws属性
            for (var i = 0; i < dataAttrs.length; i++) {
                var attr = dataAttrs[i];
                var name = attr.name;
                if (name == "AWSProperties") {
                    attr = awsProperties;
                    if (node.name == "userTask") {
                        setShapeText(node.id, processProperties.name);// 设置节点名称
                    }
                    break;
                }
            }
        }
    } catch (e) {
        console.log(e)
    }
    try {
        jQuery("#bussess").val(escape(processProperties));
    } catch (e) {
    }
    return false;
}

/**
 * 设置选中形状文本编辑
 */
function setShapeText(elementId, newText) {
    var shape = Model.getShapeById(elementId);
    if (shape) {
        if (newText != shape.text) {
            shape.text = newText;
            Designer.painter.renderShape(shape);
            Model.update(shape);
        }
        $(".text_canvas[forshape=" + shape.id + "]").show();
    }
}

function initAwsProperties(elementId) {
    var node = Model.getShapeById(elementId);
    if (node == undefined && parent.currentNode != undefined) {
        node = parent.currentNode;
    }
    if (node) {
        dataAttrs = node.dataAttributes;
        for (var i = 0; i < dataAttrs.length; i++) {
            var attr = dataAttrs[i];
            var name = attr.name;
            if (name == "AWSProperties") {
                awsProperties = attr;
                break;
            }
        }
    }
    if (!awsProperties) {
        awsProperties = {name: "AWSProperties", type: "string", value: "", category: "default"};
    }
}

function getCurrentProcessTaskInfo() {
	var nodes = Model.define.elements;
	var processAllFormList = [];//所有表单的列表
	var config = {"appId": settingParam.appId, "formId": ""};
	var processStateAddOptionList = [];//审核菜单，流程，任务回收
	var result = {};
	var userTaskCommentModelList = [];
	var userTaskOption = {};
	userTaskOption["text"] = "任务回收";
	var userTaskNodeList = [];
	var userEndEventNodeList = [];
	var customButtonList = [];
	var processCustomButtonObj = {"text": "流程", children: []};
	var formCustomButtonObj = {"text": "表单", children: []};
	var processButtonRef = [];
	customButtonList.push(processCustomButtonObj);
	customButtonList.push(formCustomButtonObj);
	for (var shapeId in nodes) {
		var node = Model.getShapeById(shapeId);
		if (node && 'userTask' == node.bpmnName) {
			var userTaskNode = {};
			userTaskNode["id"] = "TAKEBACK_" + node.id;
			userTaskNode["text"] = "(收回)" + node.title;
			userTaskNode["iconFontCode"] = "&#xe6fa;";
			userTaskNode["iconFontColor"] = "#D9422F";
			userTaskNode["orderIndex"] = node.orderIndex;
			userTaskNodeList.push(userTaskNode);
			for (var i = 0; i < node.dataAttributes.length; i++) {
				var attr = node.dataAttributes[i];
				var name = attr.name;
				if (name == "AWSProperties") {
					var userTaskProperties = attr.value;
					var properties = JSON.parse(unescape(userTaskProperties));
					if (properties.customExtButtons) {
						var customButtons = JSON.parse(properties.customExtButtons);
						for (var button of customButtons) {
							var customBut = {};
							customBut.id = "process|" + node.id + "|" + button.id;
							customBut.text = node.title + "." + button.text;
							if (button.op && button.op.action == "triggerAuto") {
								customBut.disabled = false;
								if (button.op.config.dataTriggerId) {
									var buttonRef = {};
									buttonRef.triggerId = button.op.config.dataTriggerId;
									buttonRef.id = "process|" + node.id + "|" + button.id;
									processButtonRef.push(buttonRef);
								}
							} else {
								customBut.disabled = true;
							}
							processCustomButtonObj.children.push(customBut);
						}
					}
					if (properties.commentModels.length > 0) {
						properties.commentModels.forEach(item => {
							var menuItem = {};
							menuItem["iconFontCode"] = "&#xe86f;";
							menuItem["iconFontColor"] = "#009688";
							menuItem["text"] = node.title + "(" + item.actionName + ")";
							menuItem["id"] = "MENU|" + node.id + "|" + item.id;
							userTaskCommentModelList.push(menuItem);
						});
					}
					if (properties.formSets.length > 0) {
						properties.formSets.forEach(item => {
							if (processAllFormList.indexOf(item.formId) == -1) {
								processAllFormList.push(item.formId);
							}
						})
					}
				}
			}
		} else if (node && 'endEvent' == node.bpmnName) {
			var userEndEventNode = {};
			userEndEventNode["id"] = node.id;
			userEndEventNode["text"] = node.title;
			userEndEventNode["iconFontCode"] = "&#xe793;";
			userEndEventNode["iconFontColor"] = "#009688";
			userEndEventNodeList.push(userEndEventNode);
		}
	}
	userTaskNodeList.sort(compare("orderIndex", true))
	userTaskOption["children"] = userTaskNodeList;
	var menuOption = {};
	menuOption["text"] = "审核菜单";
	menuOption["children"] = userTaskCommentModelList;
	processStateAddOptionList.push(menuOption);
	var processOption = {};
	processOption["text"] = "流程";
	var processChildrenList = [];
	var processOption1 = {};
	processOption1["id"] = "PROCESS_CANCEL";
	processOption1["text"] = "流程被撤销";
	processOption1["iconFontCode"] = "&#xe793;";
	processOption1["iconFontColor"] = "#D9422F";
	processChildrenList.push(processOption1);
	var processOption2 = {};
	processOption2["id"] = "PROCESS_DELETE";
	processOption2["text"] = "流程被作废";
	processOption2["iconFontCode"] = "&#xe793;";
	processOption2["iconFontColor"] = "#D9422F";
	processChildrenList.push(processOption2);
	var processOption3 = {};
	processOption3["id"] = "PROCESS_STOP";
	processOption3["text"] = "流程被终止";
	processOption3["iconFontCode"] = "&#xe793;";
	processOption3["iconFontColor"] = "#D9422F";
	processChildrenList.push(processOption3);
	userEndEventNodeList.forEach(item => {
		processChildrenList.push(item);
	})
	processOption["children"] = processChildrenList;
	processStateAddOptionList.push(processOption);
	processStateAddOptionList.push(userTaskOption);
	config.formId = processAllFormList.join(",");
	config["processDefId"] = process.processDefId;
	var dataTriggerStr = "";
	var processVars = [];
	if (typeof (Model.define.processProperties) != "undefined") {
		var processPropertiesObj = {};
		if (typeof Model.define.processProperties == "string") {
			processPropertiesObj = JSON.parse(Model.define.processProperties);
		} else {
			processPropertiesObj = Model.define.processProperties;
		}
		processVars = processPropertiesObj.processVars;
		config["processVars"] = processVars;
		if (processPropertiesObj.dataTrigger) {
			if (typeof processPropertiesObj.dataTrigger == "string") {
				dataTriggerStr = processPropertiesObj.dataTrigger;
			} else {
				dataTriggerStr = JSON.stringify(processPropertiesObj.dataTrigger);
			}
		}
	}
	$.post({
		url: (typeof production !== "undefined" && production === false ? axiosBaseUrl : "./") + "jd",
		dataType: 'json',
		data: {
			sid: $("#sid").val(),
			cmd: "CONSOLE_M_PROCESS_DATATRIGGER",
			processDefId: process.processDefId,
			dataTrigger: dataTriggerStr,
			formIds: config.formId,
			processButtonRef: JSON.stringify(processButtonRef),
		},
		async: false,
		success: function (r) {
			if (r.result == "ok") {
				result["originData"] = r.data.dataTrigger;
				result["uid"] = r.data.currentUid;
				result["userName"] = r.data.currentUserName;
				config["dataTriggerNotifyTplList"] = r.data.dataTriggerNotifyTplList;
				config["templateDataTrigger"] = r.data.templateDataTrigger;
				config["env"] = "process";
				if (r.data.formButtonConfig) {
					formCustomButtonObj.children = r.data.formButtonConfig;
				}
			}
		}
	});
	result["config"] = config;
	config.customButtonList = customButtonList;
	var taskInfo = {"processStateAddOptions": processStateAddOptionList};
	result["taskInfo"] = taskInfo;
	return result;
}

function saveProcessDataTrigger(dataTrigger) {
    if (dataTrigger && typeof (Model.define.processProperties) != "undefined") {
		var isString = false;
		var processPropertiesObj = {};
		if (typeof Model.define.processProperties == "string") {
			processPropertiesObj = JSON.parse(Model.define.processProperties);
			isString = true;
		} else {
			processPropertiesObj = Model.define.processProperties;
		}
		//同步触发器上自定义按钮到自定义按钮的属性上
		var customButtonMap = {};
		for (var dataTriggerJ of dataTrigger) {
			if (dataTriggerJ.monitoringTrigges) {
				var monitoringTrigges = dataTriggerJ.monitoringTrigges;
				for (var monitoringTrigger of monitoringTrigges) {
					if (monitoringTrigger.monitoringType && "custombutton" == monitoringTrigger.monitoringType) {
						var monitoringTriggerAction = monitoringTrigger.monitoringTriggerAction;
						for (var buttonId of monitoringTriggerAction) {
							customButtonMap[buttonId] = process.processDefId + "|" + dataTriggerJ.id;
						}
					}
				}
			}
		}
		var nodes = Model.define.elements;
		for (var shapeId in nodes) {
			var node = Model.getShapeById(shapeId);
			if (node && 'userTask' == node.bpmnName) {
				for (var i = 0; i < node.dataAttributes.length; i++) {
					var attr = node.dataAttributes[i];
					var name = attr.name;
					if (name == "AWSProperties") {
						var userTaskProperties = attr.value;
						var properties = JSON.parse(unescape(userTaskProperties));
						if (properties.customExtButtons) {
							var customButtons = JSON.parse(properties.customExtButtons);
							for (var button of customButtons) {
								if (button.op && button.op.action == "triggerAuto") {
									if (button.op.config && button.op.config.dataTriggerId) {
										button.op.config.dataTriggerId = "";
									}
									var buttonId = "process|" + node.id + "|" + button.id;
									if (customButtonMap[buttonId]) {
										if (!button.op.config) {
											button.op.config = {};
										}
										button.op.config.dataTriggerId = customButtonMap[buttonId];
									}
								}
							}
							customButtons = JSON.stringify(customButtons);
							properties.customExtButtons = customButtons;
						}
						properties = escape(JSON.stringify(properties));
						attr.value = properties;
					}
				}
			}
		}
		processPropertiesObj.dataTrigger = JSON.stringify(dataTrigger);
		if (isString) {
			Model.define.processProperties = JSON.stringify(processPropertiesObj);
		} else {
			Model.define.processProperties = processPropertiesObj;
		}
	}
}

function compare(property, desc) {
    return function (a, b) {
        var value1 = a[property];
        var value2 = b[property];
        if (desc == true) {
            // 升序排列
            return value1 - value2;
        } else {
            // 降序排列
            return value2 - value1;
        }
    }
}

function openFormModelTab(obj) {
    var formDefId = obj.id;
    try {
        if (obj) {
            obj.id = "AWS_NODE_FM_ID_" + obj.id;
        }
        parent.$("#bm_navigation").get(0).contentWindow.createViewTabs(obj);
    } catch (e) {
        $.post({
            url: (typeof production !== "undefined" && production === false ? axiosBaseUrl : "./") + "jd",
            dataType: 'json',
            data: {
                sid: $("#sid").val(),
                cmd: "CONSOLE_M_PROCESS_FORM_MODEL_VERSION",
                formDefId: formDefId
            },
            success: function (r) {
                if (r.result == "ok") {
                    if (r.data.version != "" && r.data.version == 2) {
                        parent.openFormCardPlus(formDefId, r.data.name, 'iconBMForm', true, r.data.appId, r.data.categoryName)
                    } else if (r.data.version != "" && r.data.version == 1) {
                        parent.openFormCard(formDefId, r.data.name, 'iconBMForm', true, r.data.appId, r.data.categoryName)
                    }
                }
            }
        });
    }
}

function setSequenceFlowLine(elementId, defaultSequenceFlow, lineList) {
    var element = Model.define.elements[elementId];
    element.defaultLine = defaultSequenceFlow;
    Model.update(element);
    setDefaultLineStyle(defaultSequenceFlow, lineList);
}

function setDefaultLineStyle(defaultSequenceFlow, lineList) {
    var style = {};
    style.beginArrowStyle = "none";
    style.endArrowStyle = "solidArrow";
    lineList.forEach(function (lineId) {
        setLineStyle(lineId, style);
    });
    if (defaultSequenceFlow) {
        style.beginArrowStyle = "cross";
        style.endArrowStyle = "solidArrow";
        setLineStyle(defaultSequenceFlow, style);
    }
}

//设置连线样式
function setLineStyle(id, style) {
    Designer.setLineStyleById(id, style);
}

function getALLMessageIntermediateCatchEvent() {
    var messageIntermediateCatchEventNode = [];
    for (var shapeId in Model.define.elements) {
        var node = Model.getShapeById(shapeId);
        if (node.bpmnName) {
            if (node.bpmnName == "messageIntermediateCatchEvent") {
                messageIntermediateCatchEventNode.push({"id": node.id, "name": node.text});
            }
        }
    }
    return messageIntermediateCatchEventNode;
}

function isUnSave() {
    if(typeof(isSave) != "undefined"){
        return !isSave;
    }else {
        return false;
    }
}

function setShapeOrderIndex(shapeId, orderIndex) {
    var shape = Model.getShapeById(shapeId);
    Model.define.elements[shape.id].orderIndex = orderIndex;
    shape.orderIndex = orderIndex;
    Model.persistence.elements[shape.id].orderIndex = orderIndex;//添加后给shape的orderindex赋值
}

function getCurrentProcessFormIds() {
    var formIds = [];
    var nodes = Model.define.elements;
    for (var shapeId in nodes) {
        var node = Model.getShapeById(shapeId);
        if (node && 'userTask' == node.bpmnName) {
            for (var i = 0; i < node.dataAttributes.length; i++) {
                var attr = node.dataAttributes[i];
                var name = attr.name;
                if (name == "AWSProperties") {
                    var userTaskProperties = attr.value;
                    var properties = JSON.parse(unescape(userTaskProperties));
                    properties.formSets.forEach(item => {
                        if (formIds.indexOf(item.formId) == -1) {
                            formIds.push(item.formId);
                        }
                    })
                }
            }
        }
    }
    return formIds;
}


function setProcessPoolName(processName){
    var pools = BPMNBiz.getPools();
    if (pools.length == 1) {
        var pool = pools[0];
        setShapeText(pool.id, processName)
    }
}