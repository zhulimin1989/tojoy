var scheduleLogGrid;
$(document).ready(function() {
    initScheduleGrid();
    scheduleLogGrid.on("awsgridcellclick", function(evt, ui) {
    });
})
function initScheduleGrid() {
    var obj = {
        width : 776,
        height : 418,
        topVisible : true,
        title : '任务：' + title + '的日志列表',
        bottomVisible : false,
        flexHeight : false, // 与height互斥 默认false
        wrap : false, // 单元格内容超出后内容隐藏显示
        sortable : false,
        scrollModel : {
            horizontal : false
        }
    };
    obj.colModel = [{
        title : '日',
        align : 'center',
        width : 60,
        sortable : true,
        dataIndx : 'day',
        render:function(ui){
            var rowData = ui.rowData, dataIndx = ui.dataIndx;
            var val = rowData[dataIndx];
            return "<span style='font-size:16px;font-weight:bold;'>" + val + "</span>";
        }
    }, {
        title : '记录时间',
        align : 'center',
        width : 140,
        sortable : true,
        dataIndx : 'rdate'
    }, {
        title : '日志类型',
        sortable : true,
        align : 'center',
        dataIndx : 'type',
        width : 120
    }, {
        id : 'info',
        sortable : true,
        title : '详细日志',
        width : 390,
        render : function(ui){
        	var v = ui.rowData[ui.dataIndx];
        	return "<div awsui-qtip = '" + v + "'>" + v + "</div>";
        },
        dataIndx : 'info'
    }];
    obj.dataModel = {
        location : "remote",
        sorting : "remote",
        paging : "remote",
        dataType : "JSON",
        method : "GET",
        curPage : 1, // 当前页
        rPP : 50, // 页数
        sortDir : "up", // 排序规则
        filterIndx : "",
        filterValue : "",
        getUrl : function() {
            return {
                url : "./jd",
                data : 'sid=' + frmMain.sid.value + '&cmd=CONSOLE_I_JOB_SCHEDULE_LOGJSON&schedules=' + schedules
            };
        },
        getData : function(dataJSON) {
            return {
                data : dataJSON.data.root
            };
        }
    };
    scheduleLogGrid = $("#gridPanel").awsGrid(obj);
}