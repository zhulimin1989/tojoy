//总行数
var sumData = "";
// 分页-当前页码
var pageNO = 1;
var pageNumGlobal = "";
//分页-总页数
$(document).ready(function() {
	//分页
	pagination.loadPagination(parent.currentpage);
	pageNO=parent.currentpage+1;
	parent.currentpage = 0;
});
var pagination = {
	loadPagination : function(currentpage) {
		$("#Pagination").pagination(sumData, {
			pageLimit:limit,
			showItem : 8,
			ellipseCount : 2,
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
		parent.$("#deleteButton").hide();
		$(".check-group").prop("checked", false);
		$(".check-group").check("update");
		//是否刷新分页插件；（注意：当点击不同的导航栏选项 ，分页不会自动刷新变化总页数）
		WorklistDataEvent.searchData(parent.owner, parent.title, parent.searchTimeStart, parent.searchTimeEnd, start, false);
	}
}; 