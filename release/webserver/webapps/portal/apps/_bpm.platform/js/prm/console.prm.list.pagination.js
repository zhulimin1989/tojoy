//总行数
var sumData = "";
var pagination = {
	loadPagination : function(currentpage) {
		$("#Pagination").pagination(sumData, {
			pageLimit:limit,//每页显示的条数
			showItem : 8,//显示分页按钮的数量
			ellipseCount : 2,//当页数多时，是否显示更多的标志
			ellipseText:"...",
			prevText:parent.上一页,
			nextText:parent.下一页,
			linkTo : "javascript:void(0)",
			currentPage : currentpage,
			showIfSinglePage : true,
			prevShowAlways:true,
			nextShowAlways:true,
			showIfSinglePage:true,
			loadFirstPage:false,
			callback : function(pageNum,start) {
				pageNO = pageNum;
				pagination.taskPagination(start);
			}
		});
	},
	//展示下一页、上一页数据请求数据
	taskPagination : function(start) {
		//是否刷新分页插件；（注意：当点击不同的导航栏选项 ，分页不会自动刷新变化总页数）
		InstListSearch(start) ;
	}
}; 