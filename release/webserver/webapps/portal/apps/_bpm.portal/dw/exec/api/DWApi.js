/**
 * 平台API配置方法如果需要使用，取消注释
 * @type {{DWApi: {event: {}}}}
 */
window.DW_Portal_Config = {
	DWApi: {
		searcher : {
			/**
			 * 查询条件的标签文字宽度，默认120px
			 */
			leftWidth : undefined,
			/**
			 * 查询条件的组件宽度，默认283px
			 */
			rightWidth : undefined
		},
		event: {
			/**
			 * 自定义构建模板接口
			 * @param params {rowModels：模板描述，rowData：此行数据，instance：组件实例，DWApi：数据窗口API对象}
			 * return 更改后的rowModels描述
			 */
			// buildCustomTemplate(params) {
			// 	if (params.DWApi.view.model.id == "obj_aa6b4dffc3bf47bd8a31f81aa56b3936") { //如果命中视图ID
			// 		if (params.rowData["NAME"] == "237") {//如果此行数据列NANE的值为237
			// 			params.rowModels[0].style = {background: "#e8f5e9"};//则使此行背景色变一个绿色
			// 			return params.rowModels; // 最后要return params.rowModels生效；
			// 		}
			// 	}
			// },
			/**
			 * 自定义构建vxegrid配置接口,api参照 https://xuliangzhan_admin.gitee.io/vxe-table/v4/grid/api
			 * @param params {gridOption：grid配置，instance：组件实例，DWApi：数据窗口API对象}
			 *
			 */
			// buildCustomGrid(params) {
			// 	if (params.DWApi.view.model.id == "obj_5d8136f1a8bc4dd9a9bd6ceb9944ce21") { //如果命中视图ID
			// 		params.gridOption.showHeader = false; //隐藏标题头
			// 	}
			// },
			/**
			 * 自定义构建数据配置接口
			 * @param params {gridOption：grid配置（如果存在），data：全部数据，instance：组件实例，DWApi：数据窗口API对象}
			 *
			 */
			// buildCustomData(params) {
			// 	if (params.DWApi.view.model.id == "obj_5d8136f1a8bc4dd9a9bd6ceb9944ce21") { //如果命中视图ID
			// 		if(data[0].WORKTYPE == '996') {data[0].WORKTYPE = '犯法'}
			// 	}
			// },
			/**
			 * 新增数据前事件
			 * @param params {instance：组件实例，DWApi：数据窗口API对象}
			 *
			 */
			// beforeAddData(params) {
			// 	if (params.DWApi.view.model.id == "obj_aa6b4dffc3bf47bd8a31f81aa56b3936") { //如果命中视图ID
			//       // 执行相应逻辑
			
			// 	}
			// },
			/**
			 * 删除数据前事件
			 * @data 请求后端删除前的数据
			 * @param params {instance：组件实例，DWApi：数据窗口API对象}
			 *
			 */
			// buildParamsBeforeDelete(data, params) {
			// 	if (params.DWApi.view.model.id == "obj_aa6b4dffc3bf47bd8a31f81aa56b3936") { //如果命中视图ID
			// 		const {proxy: $this} = params.instance;
			// 		$this.$message({
			// 			type: "info",
			// 			message: "此视图不允许删除"
			// 		})
			// 		return false; //阻止删除
			// 	}
			// },
			/**
			 * 渲染前事件
			 * @dataViewModel  dataView配置
			 * @param params {instance：组件实例，DWApi：数据窗口API对象，asyncCallback 同步处理事件（注意return true时才需要调用此方法）}
			 *
			 */
			// dataViewBeforeLoad(params) {
			// 	if (params.DWApi.view.model.id == "obj_aa6b4dffc3bf47bd8a31f81aa56b3936") { //如果命中视图ID
			// 	}
			// },
		}
	},
}