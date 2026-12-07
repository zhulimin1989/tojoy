var pageNumRecord=0;
var pageSize=50;
$(function() {
	var setting = { 
		checkbox : true,
		autoHeight : true,
		checkChildrens : false,
		dataModel : {
			data : data
		}
	};
	treeObject = awsui.tree.init($("#metric_tree"), setting);
	initNav();
	//加载指标事件
	$('#evt-type td').click(function(){
		 $('#evt-type td').removeClass("evt-tb-sel").addClass("font-style");
		 $(this).removeClass("font-style").addClass("evt-tb-sel");
	 });
	if (attr.lev != "" && attr.lev != null) {
		var id = 0;
		$("#evt-type").find("td").eq(id).click();
	}
	
	$("#listdiv").height($(document).height() - $("#Pagination").height() - $("#ftr").height() - 60);
	var sf = function(){
		$('#searchDiv').show(); 
		$('#searchDiv').offset({top:$("#sbt").offset().top + 40,left:$("#sbt").offset().left -  $("#stable").width()});	
	};
	$("#sbt").hover(sf, function(){});
	$("#timeType").select2({width : '100%'});
	$(document).click(function(e){
		if($('#searchDiv').is(':visible') && (!$.contains( $("#searchDiv")[0], e.target) && !$.contains( $("#sbt")[0], e.target))){
			$('#searchDiv').hide(); 
		}
	});
	$("#intCode").select2({width : '100%'});
	$("#intName").select2({width : '100%'});
	searchAlarm(true);
});

function changeCluster(o){
	searchAlarm();
}

function initPagination(c){
    $("#Pagination").empty();
    $("#Pagination").pagination(c, {
        pageLimit:pageSize,
        showItem:10,
        currentPage:pageNumRecord,
        ellipseCount:0,
        linkTo:"#",
        prevText:"上一页",
        nextText:"下一页",
        ellipseText:"...",
        prevShowAlways:true,
        nextShowAlways:true,
        showIfSinglePage:true,
        loadFirstPage:false,
        showDisplay:true,
        display:"显示 {0} 到 {1} 条， 共 {2} 条",
        callback:function(pageNum, start, dom){
            pageNumRecord = pageNum - 1;
            $("#start").val(start);
            $("#limit").val(pageSize);
            searchAlarm(false, true);
        }
    });
}

function searchAlarm(init, ui){
	if (ui !== true) {
		$("#start").val(1);
		$("#limit").val(pageSize);
		pageNumRecord = 0;
	}
	var property ={};
	property["appid"] = $('#appid').val();
	property["detail"] = $('#detail').val();
	property["resource"] = $('#resource').val();
	property["evtLevel"] = $('#evt-type .evt-tb-sel').attr("typeId");
	property["timeType"] = $('#timeType').val();
	property["searchMtricId"] = getCheckedMetricTree(treeObject);
	property["instId"] = $('#SEL-InstId').val();
    property["start"] = $('#start').val();
    property["limit"] = $('#limit').val();
    property["intCode"] = $('#intCode').val();
    property["intName"] = $('#intName').val();
    if (property["limit"] == null || property["limit"] == '') {
		property["limit"] = pageSize;
	}
	awsui.ajax.request({
		url:'./jd',
		method:'POST',
		data:{
			sid:$("#sid").val(),
			cmd:'CONSOLE_SLA_JSON_ALARMLOG',
			property:awsui.encode(property)
		},
		success:function(r){
			var trs = "";
			var data = r.data.data;
			var th = "<tr id='alarm_header'><td class='selectall' width='30px;'>序号</td> <td width='23%'>告警名称</td><td width='18%'>指标</td><td width='75px'>实例</td><td>应用Id</td><td width='75px'>值</td><td width='145px'>发生时间</td></tr>";
			if (data == '') {
				trs += "<tr ><td colspan='5' align='center'>暂无</td></tr>";
			}else{
				for (var i = 0; i < data.length; i++) {
					trs += "<tr><td>" + (i + 1) + "</td><td style='cursor: pointer;' onclick=\"openDetail('" + data[i].id + "',this);return false;\">" +data[i].alarmName + "</td><td>" +  data[i].metric + "</td><td nowrap>" + data[i].instName + "</td><td nowrap>" + data[i].appId + "</td><td class='monospaced'>" + data[i].takeValue + "</td><td>" +data[i].eventTime+ "</td></tr>";
				}
			}
			$("#tab_metrics").html(th+trs);
			initPagination(r.data.count,0);
			if (init !== true) {
				$.simpleAlert("请求成功", "info", 1000);				
			}
		}
	});
}

function getCheckedMetricTree(treeObj){
	var nodes = treeObj.getCheckedNodes();
	var result = [];
	//获取节点名称/可以拿数据源中已有的任何数据
	for(var i = 0;i < nodes.length; i++){
		result.push(nodes[i].mid);
	}
	//去掉重复项
	var data = [];
	var obj = {};
	for(var i = 0; i < result.length; i++){
		obj[result[i]] = result[i];
	}
	for(key in obj){
		if(obj.hasOwnProperty(key)){
			data.push(key);
		}
	}
	return data.join(",");
}