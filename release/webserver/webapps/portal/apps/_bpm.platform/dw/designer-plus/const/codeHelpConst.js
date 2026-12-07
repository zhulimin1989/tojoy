(() => {
	const feedback = {
		id: "1",
		category: "反馈",
		content: [
			{
				title: "消息提示",
				desc: "this.feedback.msg({type:\"info\",message:\"提示\"})<br/>" +
					"<pre>功能:<br>" +
					"   提示一条信息。<br>" +
					"参数:<br>" +
					"   message:提示内容<br>" +
					"   type:类型（info，success，warning，error）<br>",
				insertCode: `this.feedback.msg("这是一条消息","info");`
			},
			{
				title: "确定框提示",
				desc: "",
				insertCode: `this.feedback.msgBox({
\ttitle:"标题",
\tmessage:"消息",
\tok:()=>{
    \tthis.feedback.info("⭐I‘m OK⭐");
\t},
\tcancel:()=>{
    \tthis.feedback.warning("⭐you're  cool🍉");
\t}
})`
			},
			{
				title: "对话框交互",
				desc: "",
				insertCode: `this.feedback.dialog({
    title: "测试标题3333",
    extendParams: {width: "500px"},
    contextRender: ({h, resolve}) => {
        return [
            h("span", () => "分配人员："),
            h(resolve("AwsuiButton"), {onClick: e => alert(231)}, () => "调用平台UI按钮示例")
        ]
    },
    buttons: [{
        text: "关闭此按钮", click: () => {
            alert("点击此按钮就关闭");
            DWApi.behavior.closeDialog()
        }, type: "danger"
    }]
}) `
			},
			{
				title: "侧边栏交互",
				desc: "",
				insertCode: `this.feedback.drawer({
    extendParams:{size:"70%",position:"right",style:{height:"100%",minWidth:'80%'}},
    contextRender: ({h, resolve}) => {
        return [
            h("span","分配人员222："),
            h(resolve("AwsuiButton"), {onClick: e => alert(231)}, ()=>"按钮示例333")
        ]
    }
})`
			},
			/*	{
					title: "横幅提示",
					desc: "",
					insertCode: `this.feedback.bannerMsg([{
	  extendParams: {type: "success", center: true, closable: true},
	  contextRender: ({h, resolve}) => {
		return [
		  h("span", {innerText: "这是一个测试"}),
		  h(resolve("AwsuiButton"), {onClick: e => alert(231)}, () => "按钮示例")
		]
	  },
	}, {
	  extendParams: {type: "warning", closable: false},
	  html: "支持HTML<br>可以支持"
	}, {
	  extendParams: {type: "error", center: true, closable: true},
	  message: "普通<div>文本</div>"
	}])`
				} */
		]
	}
	const adv = {
		id: "last9357",
		category: "高级",
		content: [{
			title: "远程请求数据",
			desc: "",
			insertCode: `DWApi.api.awsuiaxios.post({
	  url: "jd",
	  data: {
		cmd: 'com.actionsoft.apps.helloworld',
		p1: "hello",
		p2: "world",
	  }
	}).then((r)=>{
	 console.log("获取到的数据：",r)
	});`
		},
			// 			{
			// 				title: "获取当前设备环境状态",
			// 				desc: "",
			// 				insertCode: `//判断是否为mobile
			// DWApi.api.getDeviceInfo().device == "mobile"
			// //判断是否为chrome浏览器
			// DWApi.api.getDeviceInfo().entry.isChrome == true`
			// 			},
			{
				title: "加载公共JS",
				desc: "动态引入一个JS文件",
				insertCode: `this.tools.loadJS("js文件路径",()=>{console.log("加载完成")});`
			}, {
				title: "加载公共CSS",
				desc: "动态引入一个CSS文件",
				insertCode: `this.tools.loadCSS("css文件路径",()=>{console.log("加载完成")});`
			}
		]
	}
	const getRow = {
		title: "获取行数据",
		insertCode: "eventContext.clickContext.row",
		desc: "获取当前行的数据"
	}
	const openForm = {
		title: "打开表单",
		insertCode: "this.behavior.openForm(option);",
		desc: "this.behavior.openForm(option)<br>功能：<br>打开表单。<br>参数：<br>option：详细请看示例"
	}
	const openUrl = {
		title: "打开指定URL",
		insertCode: "this.behavior.openUrl(option);",
		desc: "this.behavior.openUrl(option)<br>功能：<br>打开一个URL。<br>参数：<br>option：详细请看示例"
	}
	const openDialogDateAndSelectExampleInfo = {
		title: "日期和选择框示例",
		insertCode: `const {ref} = DWApi.api.Vue;
const dateValue = ref(new Date());
const selectValue = ref("");

this.feedback.dialog({
    title: "UI",
    extendParams: {width: "500px"},
    contextRender: ({h, resolve}) => {
        return [
            h(resolve("ElDatePicker"), {
                    modelValue: dateValue.value,
                    'onUpdate:modelValue': value => dateValue.value = value,
              }),
              h("br"),
              h("span",{innerText:"日期的值"+dateValue.value}),
              h(resolve("AwsuiSelect"), {
                   options : [{
              			label : "显示1",
              			value : "1",
              		},{
              			label : "显示2",
              			value : "2",
              		},{
              			label : "显示3",
              			value : "3",
              		}],
                    modelValue: selectValue.value,
                    'onUpdate:modelValue': value => selectValue.value = value,
              }),
              h("span",{innerText:"select的值："+selectValue.value}),
        ]
    },
    buttons: [{
        text: "关闭此按钮", click: () => {
            alert("日期的值："+dateValue.value);
            alert("select的值："+selectValue.value);
            DWApi.behavior.closeDialog()
        }, type: "danger"
    }]
})`,
		desc: ""
	}
	const openFormAndOpenUrlExampleInfo = {
		title: "打开URL示例",
		insertCode: `const sid = this.sid;
	  this.behavior.openUrl({
		url : "./w",
		data : {
			sid,
			cmd : "com.xxx.cmd", //平台某个请求
			processDefId : "obj_b066b66968ff401e8f9087a907d41b2b",
			processGroupId : "obj_c988478cd1f00001a4341fe01ea0df20",
			title : "新建",
		},
		targetConfig : {
		 type : "side",
		 width : '90%',
		 title : '新建',
		}
	  });
	  `,
		desc: "通过侧边栏打开URL的一个示例"
	}
	const openFormAndOpenUrlConfigInfo = {
		title: "表单及URL参数",
		insertCode: `{
	//url地址
    url: string;
    //数据JSON
    data?: any;
    //传输类型，默认post提交方式
    type?: "post" | "get" | undefined;
    //展示方式配置
    targetConfig?: {
              //打开方式
              type?:
                  "side"  //侧边栏
                  | "dialog" //弹出层
                  | "blankwin" //弹出新窗口
                  | "inner"//内嵌下方
                  | "tab"//页签
              //宽度（侧边栏、弹出层有效），需要加单位 px/%
              width?: string;
              //高度（内嵌下方、弹出层有效），需要加单位 px/%
              height?: string;
              //标题（页签、弹出层、弹出新窗口有效）
              title?: string;
              //页面加载后事件
              onload?: () => void;
     };
    //rowData数据，必须存在BINDID属性及值
    rowData?: any;
    //打开为，为空时打开URL
    openType?:
        "open" //常规表单
        | "readOnly" //只读表单
        | "modify" //修改表单
        | string | undefined; //打开URL
}`,
		desc: "打开表单及URL方法中option的参数说明"
	}
	const btnRule = {
		codeHelpInfo: [
			feedback, {
				id: "2",
				category: "功能方法",
				content: [
					{
						title: "获取选中数据",
						insertCode: "this.grid().getCheckedData();",
						desc: "this.grid().getCheckedData(isAll)（表格有效）<br>功能：<br>获取所选择行的数据。<br>参数：<br>isAll：是否所有页选中数据<br>返回类型：数组"
					},
					openForm,
					openUrl,
					{
						title: "新建数据",
						insertCode: "this.data.addData();",
						desc: ""
					}, {
						title: "删除数据",
						insertCode: "this.data.removeData(ids,bindIds,callback,errorCallBack);",
						desc: "this.data.removeData(ids,bindIds,callback,errorCallBack)<br>参数：<br>ids：要删除的数据的ID数组<br>bindIds：要删除的数据的BINDID数组<br>callback：删除成功的回调方法<br>errorCallBack：删除失败的回调方法<br>功能：<br>删除指定的数据。"
					}, {
						title: "刷新数据",
						insertCode: "this.data.refreshData();",
						desc: ""
					}, {
						title: "设置行样式",
						insertCode: "this.grid().setRowStyle(rowPageIndx,style);",
						desc: "this.grid().setRowStyle(rowPageIndx,style)（表格有效）<br>参数：<br>rowPageIndx：当前页的行数<br>参数：<br>style：json格式样式表"
					}, {
						title: "设置单元格样式",
						insertCode: "this.grid().setCellStyle(rowPageIndx,field,style);",
						desc: "this.grid().setCellStyle(rowPageIndx,field,style)（表格有效）<br>参数：<br>rowPageIndx：当前页的行数<br>参数：<br>field：列名称（大写）<br>style：json格式样式表"
					}
				]
			},
			adv,
			{
				id: "3",
				category: "示例",
				content: [openFormAndOpenUrlExampleInfo, openFormAndOpenUrlConfigInfo,openDialogDateAndSelectExampleInfo]
			}
		],
		placeholder: "请在此填写JavaScript脚本",
	}
	const javaScriptReady = {
		placeholder: "请在此填写JavaScript脚本",
		codeHelpInfo: [
			feedback,
			{
				id: "12",
				category: "扩展配置",
				content: [
					{
						title: "设置查询条件宽度",
						insertCode: `eventContext.setting.searcher = {
  leftWidth : 120,    //左侧宽度
  rightWidth : 163   //右侧宽度
}`
					},
					{
						title: "根据条件个性化字段",
						insertCode: `eventContext.setting.event = {
  buildCustomData : (params)=>{
    for(const item of params.data){
      if(item["NAME"] == "123"){
        item["NAME"+"_SHOW_RULE_SUFFIX"] = "这是更改了显示数据的123"
        Object.assign(this.tools.getRowStyle(item),{background:"red"}); // 设置该行的样式（仅PC表格有效）
        Object.assign(this.tools.getCellStyle(item,"NAME"),{color:"green"}); // 设置该行的列样式（仅PC表格有效）
        //让某个虚拟字段显示html
        item["XUNEIZIDUAN"+"_SHOW_CONFIG"] = {type:"html"};
        item["XUNEIZIDUAN"] = "<button type='button'>一个按钮</button>";
      }
    }
  }
}`
					}
				]
			},
			adv,
		]
	}
	const treeSql = {
		placeholder: "请在此填写JavaScript脚本",
		codeHelpInfo: [
			feedback,
			adv,
			{
				id: "example",
				category: "示例",
				content: [{
					title: "查询组和标题数据",
					desc: "",
					insertCode: `
   const {instance, DWApi, data, treeNode, treeConfig} = eventContext;
   if(treeNode.level > 2){
     //子节点无特殊需求可以直接返回
     return true;
   }
   const array = new Array();//条件组织多个
   //默认数据
   let field =  treeConfig.conditioncolumn;
   const Compare = '=',valtype = '文本',value = data.value;
   if(treeNode.level == '1'){
   //root节点是组名称一个组可能有多个事件配置多个事件加强以第一个为准
     field = 'NAME';//需要指出新的条件
   }
   if(treeNode.level == '2'){
     //如果需要查询必须写查询方法，此节点是标题名称
     //此处无特殊需求可以不做处理
   }
   array.push({
      'Field' : field,
      'Type' : valtype,
      'Compare' : Compare,
      'ConditionValue' : value,
    });
   this.searcherCondition.tree.qk = array;
   this.data.refreshData();
   return false;`,
				}]
			}
		],
	}
	const clickRule = {
		codeHelpInfo: [
			feedback, {
				id: "2",
				category: "功能方法",
				content: [
					getRow,
					openForm,
					openUrl,
				]
			},
			adv,
			{
				id: "3",
				category: "示例",
				content: [openFormAndOpenUrlExampleInfo, openFormAndOpenUrlConfigInfo]
			}
		],
		placeholder: "请在此填写JavaScript脚本",
	}
	const importCssAndJs = {
		placeholder: "说明：1、在portal/apps目录下找到相应APPID文件夹，并放入要调用的文件。\n          2、按照Menu中的示例格式进行调用。",
		codeHelpInfo: [
			{
				id: "1",
				category: "示例",
				content: [{
					title: "引入JS",
					insertCode: "&lt;script type='text/javascript' src='../apps/com.actionsoft.apps.***/js/***.js'&gt;&lt;/script&gt;",
					desc: ""
				}, {
					title: "引入CSS",
					insertCode: "<link type='text/css' rel='stylesheet' href='../apps/com.actionsoft.apps.***/css/***.css'/>",
					desc: ""
				}, {
					title: "自定义Grid参数配置",
					insertCode: "&lt;script type='text/javascript'&gt;\n\tDWgrid().customGridSetting = function(setting){\n\t\tsetting.numberCell = {show: false}  //隐藏序号\n\t\tif(setting.columnModel[0].dataIndx == '$fx1'){\n\t\t\tsetting.columnModel[0].hidden = true; //隐藏checkBox注翻页记忆选中功能因此会失效\n\t\t}\n\t\tsetting.dataModel.sorting = 'remote'; //表头排序使用远程排序请根据需要使用\n\t}\n&lt;/script&gt;",
					desc: "请参照 PQGrid API：<br><br><a href='https://paramquery.com/api#option-numberCell' target='_blank' style='color:blue;'>PQGrid官方API</a><br><br>PS：<span style='color:red'>非程序猿请谨慎修改</span>"
				}]
			}
		]
	}
	const showVirtualRule = {
		codeHelpInfo: [
			{
				id: "basicMethod",
				category: "基本方法",
				content: [{
					title: "核心调用函数",
					desc: "必须添加方法<br/>" +
						"customShowRule(string[] dataIndxs,function executeFunction, string dataIndx);<br/>" +
						"dataIndxs:依据字段名数组<br/>" +
						"executeFunction:执行方法函数<br/>" +
						"（提供ui.rowIndx,ui.rowData,返回影响字段名的值）<br/>" +
						"dataIndx:影响字段名",
					insertCode: "customShowRule([],function(ui) {\n\n return ;\n}, '');"
				}, {
					title: "弹出信息",
					desc: "$.simpleAlert(messageInfo,msgType,timeNumber,callback)<br/>" +
						"功能:<br/>" +
						"此方法会弹出一个提示框。<br/>" +
						"参数:<br/>" +
						"messageInfo:信息内容<br/>" +
						"msgType:类型（info，warning，error）<br/>" +
						"temeNumber:持续时间（毫秒）<br/>" +
						"callback:窗口关闭后的回调函数<br/>" +
						"<span style='color: red'>备注:视图加载后JavaScript事件需加入延迟显示</span>",
					insertCode: "setTimeout(function(){$.simpleAlert('提示信息内容','info',2000);},1);"
				}]
			},
			{
				id: "extensionMethod",
				category: "扩展方法",
				content: [{
					title: "设置整行样式",
					desc: "setStyleByRow(rowIndx, style);<br/>" +
						"rowIndx:行索引<br/>" +
						"style:json对象，参数<br/>" +
						"bgColor:背景色,<br/>" +
						"color:字体颜色,<br/>" +
						"fontSize:字体大小,<br/>" +
						"align:对齐方式<br/>" +
						"说明:style为空时是默认颜色,空串时是不设置样式",
					insertCode: "setStyleByRow(ui.rowIndx, {\n    bgColor:null,\n    color:null,\n    fontSize:null,\n    align:null\n});"
				}, {
					title: "设置单元格样式",
					desc: "setStyleByCell(dataIndx,rowIndx, style);<br/>" +
						"dataIndx:字段名<br/>" +
						"rowIndx:行索引<br/>" +
						"style:json对象，参数<br/>" +
						"bgColor:背景色,<br/>" +
						"color:字体颜色,<br/>" +
						"fontSize:字体大小,<br/>" +
						"align:对齐方式<br/>" +
						"说明:style为空时是默认颜色,空串时是不设置样式",
					insertCode: "setStyleByCell('',ui.rowIndx, {\n    bgColor:null,\n    color:null,\n    fontSize:null,\n    align:null\n});"
				}, {
					title: "获得原数据",
					desc: "getDefaultValue(rowIndx, dataIndx);<br/>" +
						"rowIndx:行索引<br/>" +
						"dataIndx:列名称",
					insertCode: "getDefaultValue(ui.rowIndx, '');"
				}]
			}, {
				id: "example",
				category: "示例",
				content: [{
					title: "设置单元格颜色",
					desc: "",
					insertCode: "customShowRule(['NAME'], function(ui) {\n" +
						"    var rowData = ui.rowData;\n" +
						"    if (rowData['NAME'] == '9') { //如果此行name字段的值为9则让行的NUM字段单元格设置为红色\n" +
						"           setStyleByCell('NUM', ui.rowIndx, {\n" +
						"               bgColor:'red',\n" +
						"               color:'blue'\n" +
						"          });\n" +
						"    }\n" +
						"     var numstr = getDefaultValue(ui.rowIndx, 'NUM');\n" +
						"    return numstr + 'ni';   //返回字段结果\n" +
						"}, 'NUM');\n"
				}, {
					title: "设置整行的颜色",
					desc: "",
					insertCode: "customShowRule(['NUM'], function(ui) {\n" +
						" var rowData = ui.rowData;\n" +
						" //NUM字段大于200小于1000时设置整个行的样式\n" +
						"   if (parseInt(rowData['NUM'], 10) > 200 && parseInt(rowData['NUM'], 10) < 1000) {\n" +
						"      setStyleByRow(ui.rowIndx, {\n" +
						"           bgColor:#fff,\n" +
						"           color:blue\n" +
						"      });\n" +
						"       return rowData['NUM'] + 你您你;\n" +
						"  } else if (parseInt(rowData['NUM'], 10) > 1000) {\n" +
						"     setStyleByRow(ui.rowIndx, {\n" +
						"           bgColor:#fff,\n" +
						"           color:red,\n" +
						"          fontSize:16px\n" +
						"       });\n" +
						"       return rowData['NUM'] + 你您你1000+;\n" +
						" } else {\n" +
						"  //NUM字段默认情况\n" +
						"       setStyleByRow(ui.rowIndx);\n" +
						"        return getDefaultValue(ui.rowIndx, 'DATATIME');\n" +
						"   }\n" +
						" return rowData['NUM'] + 我我我; //返回datatime的值\n" +
						"}, 'DATATIME');"
				}]
			}],
		placeholder: "注:必须添加方法(可点击右侧核心调用函数添加)\n" +
			"customShowRule(string[] dataIndxs,function executeFunction,string dataIndx);\n" +
			"dataIndxs:依据字段名数组\n" +
			"executeFunction :执行方法函数\n" +
			"     （提供ui.rowIndx,ui.rowData,返回影响字段名的值）\n" +
			"dataIndx :影响字段名",
	}
	const showRule = {
		codeHelpInfo: [
			{
				id: "basicMethod",
				category: "基本方法",
				content: [{
					title: "核心调用函数",
					desc: "必须添加方法<br/>" +
						"customShowRule(string[] dataIndxs,function executeFunction, string dataIndx);<br/>" +
						"dataIndxs:依据字段名数组<br/>" +
						"executeFunction:执行方法函数<br/>" +
						"（提供ui.rowIndx,ui.rowData,返回影响字段名的值）<br/>" +
						"dataIndx:影响字段名",
					insertCode: "customShowRule([],function(ui) {\n\n return ;\n}, '');"
				}, {
					title: "弹出信息",
					desc: "$.simpleAlert(messageInfo,msgType,timeNumber,callback)<br/>" +
						"功能:<br/>" +
						"此方法会弹出一个提示框。<br/>" +
						"参数:<br/>" +
						"messageInfo:信息内容<br/>" +
						"msgType:类型（info，warning，error）<br/>" +
						"temeNumber:持续时间（毫秒）<br/>" +
						"callback:窗口关闭后的回调函数<br/>" +
						"<span style='color: red'>备注:视图加载后JavaScript事件需加入延迟显示</span>",
					insertCode: "setTimeout(function(){$.simpleAlert('提示信息内容','info',2000);},1);"
				}]
			},
			{
				id: "extensionMethod",
				category: "扩展方法",
				content: [{
					title: "设置整行样式",
					desc: "setStyleByRow(rowIndx, style);<br/>" +
						"rowIndx:行索引<br/>" +
						"style:json对象，参数<br/>" +
						"bgColor:背景色,<br/>" +
						"color:字体颜色,<br/>" +
						"fontSize:字体大小,<br/>" +
						"align:对齐方式<br/>" +
						"说明:style为空时是默认颜色,空串时是不设置样式",
					insertCode: "setStyleByRow(ui.rowIndx, {\n    bgColor:null,\n    color:null,\n    fontSize:null,\n    align:null\n});"
				}, {
					title: "设置单元格样式",
					desc: "setStyleByCell(dataIndx,rowIndx, style);<br/>" +
						"dataIndx:字段名<br/>" +
						"rowIndx:行索引<br/>" +
						"style:json对象，参数<br/>" +
						"bgColor:背景色,<br/>" +
						"color:字体颜色,<br/>" +
						"fontSize:字体大小,<br/>" +
						"align:对齐方式<br/>" +
						"说明:style为空时是默认颜色,空串时是不设置样式",
					insertCode: "setStyleByCell('',ui.rowIndx, {\n    bgColor:null,\n    color:null,\n    fontSize:null,\n    align:null\n});"
				}, {
					title: "获得原数据",
					desc: "getDefaultValue(rowIndx, dataIndx);<br/>" +
						"rowIndx:行索引<br/>" +
						"dataIndx:列名称",
					insertCode: "getDefaultValue(ui.rowIndx, '');"
				}]
			}, {
				id: "example",
				category: "示例",
				content: [{
					title: "设置单元格颜色",
					desc: "",
					insertCode: "customShowRule(['NAME'], function(ui) {\n" +
						"    var rowData = ui.rowData;\n" +
						"    if (rowData['NAME'] == '9') { //如果此行name字段的值为9则让行的NUM字段单元格设置为红色\n" +
						"           setStyleByCell('NUM', ui.rowIndx, {\n" +
						"               bgColor:'red',\n" +
						"               color:'blue'\n" +
						"          });\n" +
						"    }\n" +
						"     var numstr = getDefaultValue(ui.rowIndx, 'NUM');\n" +
						"    return numstr + 'ni';   //返回字段结果\n" +
						"}, 'NUM');\n"
				}, {
					title: "设置整行的颜色",
					desc: "",
					insertCode: "customShowRule(['NUM'], function(ui) {\n" +
						" var rowData = ui.rowData;\n" +
						" //NUM字段大于200小于1000时设置整个行的样式\n" +
						"   if (parseInt(rowData['NUM'], 10) > 200 && parseInt(rowData['NUM'], 10) < 1000) {\n" +
						"      setStyleByRow(ui.rowIndx, {\n" +
						"           bgColor:#fff,\n" +
						"           color:blue\n" +
						"      });\n" +
						"       return rowData['NUM'] + 你您你;\n" +
						"  } else if (parseInt(rowData['NUM'], 10) > 1000) {\n" +
						"     setStyleByRow(ui.rowIndx, {\n" +
						"           bgColor:#fff,\n" +
						"           color:red,\n" +
						"          fontSize:16px\n" +
						"       });\n" +
						"       return rowData['NUM'] + 你您你1000+;\n" +
						" } else {\n" +
						"  //NUM字段默认情况\n" +
						"       setStyleByRow(ui.rowIndx);\n" +
						"        return getDefaultValue(ui.rowIndx, 'DATATIME');\n" +
						"   }\n" +
						" return rowData['NUM'] + 我我我; //返回datatime的值\n" +
						"}, 'DATATIME');"
				}]
			}],
		placeholder: "注:必须添加方法(可点击右侧核心调用函数添加)\n" +
			"customShowRule(string[] dataIndxs,function executeFunction,string dataIndx);\n" +
			"dataIndxs:依据字段名数组\n" +
			"executeFunction :执行方法函数\n" +
			"     （提供ui.rowIndx,ui.rowData,返回影响字段名的值）\n" +
			"dataIndx :影响字段名",
	}
	const tempPingBi = {
		codeHelpInfo: null,
		placeholder: "",
	}
	window.codeHelpConst = {
		btnRule,
		javaScriptReady,
		treeSql,
		clickRule,
		importCssAndJs: tempPingBi,
		showVirtualRule: tempPingBi,
		showRule: tempPingBi,
	}
	//演示一个示例暂时屏蔽
	// const config = {
	// 	filter: {
	// 		addressType: "user",//固定值
	// 		isAdvMode: true,//固定值
	// 		addressSetting: {
	// 			range: "department|position|role|team",//固定值
	// 			delimiter: " ",//分隔符，根据实际情况使用，通常是空格，可以是半角逗号，竖线
	// 			choiceType: "single",//single：单选；multiple：多选
	// 			leafType: "user"//叶子节点类型，现在固定为user
	// 		},
	// 		sourceField: "UID",//固定值
	// 		targetField: "address",//固定值
	// 		deptTargetField: ""//留空
	// 	},
	// 	separator: " "//分隔符和上面的delimiter一致
	// }
	// const testConfig = {
	// 	data: {
	// 		value: "zhf",
	// 		address: JSON.stringify(config),
	// 		sid: settingParam.sessionId,
	// 		appId: "",
	// 		addressDomId: "address",
	// 		formData: "",
	// 		cmd: "CLIENT_AWSUI_ADDRESSBOOK",
	// 	},
	// 	title: "人员",
	// 	height: 556,
	// 	disabled: false,//是否禁用
	// 	readonly: false,//是否只读
	// 	maxRowNumber: false,//设置是否一行显示，如果一行展示，选多后不会挤高度，否则自适应选择的内容撑高
	// }
	//
	//
	// this.behavior.openDialog({
	// 	title: "测试dialog标题",
	// 	extendParams: {width: "500px"},
	// 	contextRender: ({h, resolve}) => {
	// 		return [
	// 			h(resolve("AwsuiAddress"),
	// 				{
	// 					propsOptions: testConfig,
	// 					modelValue: "admin",
	// 					'onUpdate:modelValue': value => alert("设置的值：" + value),
	// 				}
	// 			),
	// 			h(resolve("AwsuiButton"), {onClick: e => alert(231)}, "按钮示例")
	// 		]
	// 	},
	// 	buttons: [{text: "测试按钮3123", click: () => alert("点击此按钮就关闭");this.behavior.closeDialog(), type: "danger"}]
	// })
	// "AWSUI.Button",
	// 	"AWSUI.Rating",
	// 	"AWSUI.Stream",
	// 	"AWSUI.RelatedProcessTask",
	// 	"AWSUI.FieldTable",
	// 	"AWSUI.BOAC",
	// 	"AWSUI.AWSCachet",
	// 	"AWSUI.MobileGetBarCode",
	// 	"AWSUI.MobileLocation",
	// "AWSUI.LogoPhoto",
	// 	"AWSUI.XCode",
	//支持点击规则、修改规则、显示规则的组件
	window.DWGridRules = {
		clickRuleType: new Set(["AWSUI.Text", "AWSUI.Textarea", "AWSUI.Number", "AWSUI.Currency", "AWSUI.ComboBox", "AWSUI.RadioGroups", "AWSUI.CheckboxGroups", "AWSUI.Date", "AWSUI.Time", "AWSUI.DateTime", "AWSUI.GridDictionary", "AWSUI.FlatDictionary", "AWSUI.TreeDictionary", "AWSUI.Address", "AWSUI.AddressUser", "AWSUI.AddressDepartment", "AWSUI.AddressCompany", "AWSUI.AddressRole", "AWSUI.AddressPosition", "AWSUI.AddressTeam", "AWSUI.AddressSelector", "AWSUI.SwitchButton", "AWSUI.Team", "AWSUI.Rating",  "AWSUI.AddressSelector", "AWSUI.ProcessDefScope", "AWSUI.BizNo","AWSUI.IDCard","AWSUI.Link","AWSUI.Mail","AWSUI.Phone", "noEditRule"]),
		editRuleType: new Set(["AWSUI.Text", "AWSUI.Textarea", "AWSUI.Number", "AWSUI.Currency", "AWSUI.ComboBox", "AWSUI.RadioGroups", "AWSUI.CheckboxGroups", "AWSUI.Date", "AWSUI.Time", "AWSUI.DateTime", "AWSUI.GridDictionary", "AWSUI.FlatDictionary", "AWSUI.TreeDictionary", "AWSUI.Address", "AWSUI.AddressUser", "AWSUI.AddressDepartment", "AWSUI.AddressCompany", "AWSUI.AddressRole", "AWSUI.AddressPosition", "AWSUI.AddressTeam", "AWSUI.AddressSelector", "AWSUI.File", "AWSUI.HTMLEditor","AWSUI.IDCard","AWSUI.Link","AWSUI.Mail","AWSUI.Phone",]),
		showRuleType: new Set(["AWSUI.Text", "AWSUI.Textarea", "AWSUI.Number", "AWSUI.Currency", "AWSUI.ComboBox", "AWSUI.RadioGroups", "AWSUI.CheckboxGroups", "AWSUI.Date", "AWSUI.Time", "AWSUI.DateTime", "AWSUI.GridDictionary", "AWSUI.FlatDictionary", "AWSUI.TreeDictionary", "AWSUI.Address", "AWSUI.AddressUser", "AWSUI.AddressDepartment", "AWSUI.AddressCompany", "AWSUI.AddressRole", "AWSUI.AddressPosition", "AWSUI.AddressTeam", "AWSUI.AddressSelector", "AWSUI.SwitchButton", "AWSUI.Team", "AWSUI.Rating", "AWSUI.AddressSelector", "AWSUI.ProcessDefScope", "AWSUI.BizNo", "AWSUI.IDCard","AWSUI.Link","AWSUI.Mail","AWSUI.Phone","noEditRule"]),
	}
})();