/**
 * 过滤,隐藏filed标签拼写
 * @param {} elementName 标签名称
 * @param {} elementValue 标签内容
 */
function dictEditPatchFieldXML(elementName, elementValue){
	if(elementName=='name'||elementName=='nameType'||elementName=="title"){
		if((elementValue==null||elementValue=="")&&elementName=='name'){
			$.simpleAlert(源字段名称不允许为空, "info", 2000);
			return false;
		}
		if((elementValue==null||elementValue=="")&&elementName=='nameType'){
			$.simpleAlert(源字段类型不允许为空, "info", 2000);
			return false;
		}
		if((elementValue==null||elementValue=="")&&elementName=='title'){
			$.simpleAlert(列标题不允许为空, "info", 2000);
			return false;
		}
	}
    if (elementName == 'isHidden' || elementName == 'isFilter') {
        if ('' == elementValue||elementValue==false) {
            return '<' + elementName + '>false</' + elementName + '>';
        }else 
            if (elementValue == undefined) {
                return '<' + elementName + '>false</' + elementName + '>';
            }else {
                return '<' + elementName + '>true</' + elementName + '>';
            }
    }else 
        if (elementName == 'compareType' || elementName == 'UIRef') {
            return '<' + elementName + '>' + elementValue + '</' + elementName + '>';
        }else 
            if (elementValue == '' || elementValue == undefined) {
                return '<' + elementName + '/>';
            }else {
                return '<' + elementName + '>' + elementValue + '</' + elementName + '>';
            }
}
/**
 * 获取xml文件信息
 */
function getFileInfo(){
	//非空校验
	return true;
}
function isNotNull(){
	var index = tabs_.getCurrentTab().attr("index");
	if(index =='base'){
		if(!isNotNullBaseConfig()){
			return false;
		}
	}else if(index == 'gridMapping') {
		if(!isNotNullMappingConfig()){
			return false;
		}
	}else if(index == 'query'){
		if(!isNotNullQueryConfig()){
			return false;
		}
	}else {
		if(!isNotNullBaseConfig()){
			return false;
		}
		if(!isNotNullMappingConfig()){
			return false;
		}
		if(!isNotNullQueryConfig()){
			return false;
		}
	}
	return true;
}
function isNotNullQueryConfig(){
	$queryGrid.awsGrid("quitEditMode");
	var dataM = $queryGrid.awsGrid("option","dataModel");
	var rowIndex = dataM.data.length;
	
	var colIndex = $queryGrid.awsGrid("option","colModel").length;
	var colM = $queryGrid.awsGrid("option","colModel");
    for (var i = 0; i < rowIndex; i++) {
        var record = $queryGrid.awsGrid("getRowData",i);
        for (var j = 1; j < colIndex; j++) {
            var colName = colM[j].dataIndx;//获取列名
            if(colName=='fieldName'){
				if(!validateLengthAndSpace(名称,record[colName])){
					return false;
				}
			}else if(colName=='fieldTitle'){
				if(!validateLengthAndSpace(标题,record[colName])){
					return false;
				}
			}else if(colName=='fieldType'){
				if(!validateLengthAndSpace(类型,record[colName])){
					return false;
				}
			}else if(colName=='compareType'){
				if(!validateLengthAndSpace(表达式,record[colName])){
					return false;
				}
			}else if(colName=='UIName'){
				if(!validateLengthAndSpace(UI名称,record[colName])){
					return false;
				}
			}
			
        }
    }
	return true;
}
/**
 * 获取基本信息数据
 */
function getBaseInfoData(){
	var infoData="";
	var webTags=['dictTitle','dictLineNum','dictSqllocalValue','jsBefore','jsAfter','choiceField','choiceName','choiceSql','dictFromTable','dictTargetTable']
	var xmlTags=['title','line','sql','insert-before-javascript','insert-after-javascript','choice-field','choice-name','choice-sql','fromTable','targetTable']
	var fileInfo = document.getElementById('xmlJs').value;
	try{
		for(var i=0;i<webTags.length;i++){
		if(document.getElementById(webTags[i]).value!=null&&document.getElementById(webTags[i]).value!=''){
			if (xmlTags[i] == 'sql' || xmlTags[i] == 'insert-before-javascript' || xmlTags[i] == 'insert-after-javascript' || xmlTags[i] == 'choice-sql') {
                infoData += '<' + xmlTags[i] + '><![CDATA[' + document.getElementById(webTags[i]).value + ']]></' + xmlTags[i] + '>\n';
            }else if (xmlTags[i] == 'line') {
           		  var tst = /^\d+$/.test(document.getElementById(webTags[i]).value);
            	  if (tst) {
                		infoData += '<' + xmlTags[i] + '>' + document.getElementById(webTags[i]).value + '</' + xmlTags[i] + '>\n';
            	  }else {
            	  		var options = {
							title : 错误,
							content:请输入有效的数字,
							type:"alert"
						};
						$.confirm(options);
                		return false;
            	  }
           }else {
                infoData += '<' + xmlTags[i] + '>' + document.getElementById(webTags[i]).value + '</' + xmlTags[i] + '>\n';
            }
		}
	}
	}catch(e){}
	return infoData;
}

function setUIComponentValueNull(){
	$queryGrid.awsGrid("quitEditMode");
	var selections = $queryGrid.awsGrid("getRows");
	if(selections.length<1){
		var options = {
			title : 提示,
			content:请选择数据记录,
			type:"alert"
		};
		$.confirm(options);
		return false;
	}
	for(var i=0;i<selections.length;i++){
			var record=selections[i];
			if(record!=null){
				record['UIRef']='';
			}else {
				var options = {
					title : 提示,
					content:请选择数据记录,
					type:"alert"
				};
				$.confirm(options);
				return false;
			}
	}
}
function openUiComponentConfigDailog(displayType,displaySql){
	if(isUIComponentSetting(displayType)){
		var selectUIs = getUINameofSelects();
		if(selectUIs!=''){
			displayType=displayType+'>'+selectUIs;
		}
		var sid = document.getElementById("sid").value;
		var dicName = document.getElementById("dictName").value;
		
		var datas = {
		    	sid: sid,
		    	cmd: "CONSOLE_M_XMLDICT_UICOMPONMENT_CONFIG",
		    	fileName: dicName,
		    	displayType: displayType,
		    	displaySql : displaySql
		    };
		var displayText = getUIComponentTitle(displayType);
		parent.openWindow(displayText,datas);
	}
}

function getUIComponentTitle(displayType){
	switch(displayType){
		case 'AWSUI.Currency':return 货币;
		case 'AWSUI.RadioGroups':return 单选按纽组;
		case 'AWSUI.CheckboxGroups':return 复选框;
		case 'AWSUI.ComboBox':return 列表;
		case 'AWSUI.GridDictionary':return 数据字典;
		case 'AWSUI.FlatDictionary':return 平板分类选择;
		case 'AWSUI.TreeDictionary':return 树型数据选择;
		case 'AWSUI.Text':return 单行;
		default:return '';
	}
}

function getUINameofSelects(){
	$queryGrid.awsGrid("quitEditMode");
	var selections = $queryGrid.awsGrid("getRows");
	var selectedType = selections[0]['fieldName'];
	var rowIndex;
	$queryGrid.awsGrid("quitEditMode");
	if($queryGrid.awsGrid("getEditData") != null){
		rowIndex = $queryGrid.awsGrid("getEditData").length;
	}
    var selectUI = '';
    for (var i = 0; i < rowIndex; i++) {
        var record = $queryGrid.awsGrid("getRowData",i);
        var uiName = record['UIComponent'];
         if(selectedType==record['fieldName'])
         		continue;
        if(列表==uiName ){
        	selectUI+=record['UIName']+':';
        }
    }
    return selectUI;	
}
function isUIComponentSetting(displayType){
	switch(displayType){
		case 'AWSUI.Currency':return true;
		case 'AWSUI.RadioGroups':return true;
		case 'AWSUI.CheckboxGroups':return true;
		case 'AWSUI.ComboBox':return true;
		case 'AWSUI.GridDictionary':return true;
		case 'AWSUI.FlatDictionary':return true;
		case 'AWSUI.TreeDictionary':return true;
		case 'AWSUI.Text':return true;
		default:return false;
	}
}
function setUIComponnetValue(displaySql){
	$queryGrid.awsGrid("quitEditMode");
	var rowIndx = $queryGrid.awsGrid("getSelectRowIndx");
	var record = $queryGrid.awsGrid("getRowData", rowIndx);
	if(record!=null){
		record['UIRef']=displaySql;
		$queryGrid.awsGrid("refreshDataAndViewLocal");
	}else {
		$.simpleAlert(请选择数据记录, "info", 2000);
		return false;
	}
}
