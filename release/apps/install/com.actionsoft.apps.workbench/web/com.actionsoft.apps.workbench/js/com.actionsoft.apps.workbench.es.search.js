$(function(){
	if(isManagerUser){
		$("#resetButton").show();
	}
	fullsearch.search();
});
var count = 0;
var fullsearch = {
	rowsPerPage: 10,
	from: 0,
    searchText: '',
    search: function () {
        fullsearch.searchText = $.trim(searchWords);
        // 检索关键词
        if (fullsearch.searchText == '') {
            $.simpleAlert('请输入检索关键词', 'info');
            return false;
        }
        // 清空列表
        $('#fullsearchListOl').empty();
        fullsearch.firstSearchFlag = true;
        // 重置分页
        fullsearch.curPage = 0;
        fullsearch.doSearch(true);
    },
    doSearch: function (firstSearchFlag) {
        $('#pagination button').hide();
		$('#pagination img,#pagination span').hide();
		var skinFlag;
		if (parent) {
			if (parent.parent) {
				if (parent.parent.parent) {
					skinFlag = parent.parent.parent.skinFlag;
				}
			}
		}
		if (skinFlag == "mportal3") {
			parent.parent.$.simpleAlert("正在搜索...", "loading");
		} else {
			$.simpleAlert("正在搜索...", "loading");
		}
        // 全文检索开始
        awsui.ajax.request({
            url: "./jd",
            method: "POST",
            data: {
                sid: sid,
                cmd: "com.actionsoft.apps.workbench_fullsearch_list_json",
				from: fullsearch.from,
                rowsPerPage: fullsearch.rowsPerPage,
                searchText: encodeURIComponent(fullsearch.searchText)
            },
            success: function (responseObject) {
				if (skinFlag == "mportal3") {
					parent.parent.$.simpleAlert("close");
				} else {
					$.simpleAlert("close");
				}
				if (firstSearchFlag) {
            		$("#result-list tbody").empty();
					$('#result-list').show();
					$('.no-taskinstance').hide();
            	}
                var hasNextPage = responseObject.data.data.hasNextPage;
                $('#pagination img,#pagination span').hide();
                if (hasNextPage === true) {//如果还有下一页，则显示“加载更多”按钮
                    $('#pagination button').show();
                    $('#pagination img,#pagination span').hide();
                } else {
                    $('#pagination span').text('已经显示全部结果').show();
                }
				fullsearch.from = responseObject.data.data.from;
                var datas = responseObject.data.data.dataList;
                if (datas.length == 0) {
                    if (firstSearchFlag) {
                        $('#pagination button').hide();
                        $('#pagination img,#pagination span').hide();
                        $('#result-list').hide();
                        $('.no-taskinstance').show();
                    }
                } else {
                	var trHtml = "";
                	for(var i = 0 ;i < datas.length;i++){
                		var index = datas[i].index + count;
                		var taskInstId = datas[i].taskInstId;
                		var title = datas[i].title;
                		var beginTime = datas[i].beginTime;
						var processOwnerName = datas[i].processOwnerName == undefined ? "" : datas[i].processOwnerName;
						var processDeptName = datas[i].processDeptName == undefined ? "" : datas[i].processDeptName;
                		var url = datas[i].url;
                		trHtml += "<tr>";
                		trHtml += "<td>"+index+"</td>";
                		trHtml += "<td><a target='_blank' href='"+url+"'>"+title+"</a></td>";
                		trHtml += "<td class=\"monospaced center\">"+beginTime+"</td>";
                		trHtml += "<td class=\"monospaced center\" >"+processOwnerName+"</td>";
                		trHtml += "<td>"+processDeptName+"</td>";
                		trHtml += "</tr>";
                	}
                	count += datas.length;
                    $("#result-list tbody").append(trHtml);
                }
            }
        });
    }
};
//重新初始化索引
function resetIndes(){
	var options = {
		title : "确认",
		content:"该操作将耗时较长，避免工作时间操作",
		onConfirm: function(){
			awsui.ajax.request({
	            url: "./jd",
	            method: "POST",
	            loading: true,
	            data: {
	                sid: sid,
	                cmd: "com.actionsoft.apps.workbench_fullsearch_resetindex"
	            },
	            success: function (responseObject) {
	            	$.simpleAlert("初始化成功");
	            	fullsearch.search();
	            }
			});
		},
		onCancel : function(){
			
		}
	};
	$.confirm(options);
}
