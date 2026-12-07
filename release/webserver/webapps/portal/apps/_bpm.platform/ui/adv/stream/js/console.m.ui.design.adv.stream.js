/**
 * 信息流组件
 * author ZZ
 * 2014-12-06
 */
$(document).ready(function() {
	//初始化参数
	var streamParam = window.streamParam = {};
	streamParam['networkId'] = "";
	streamParam['networkTeamId'] = "";
	streamParam['networkIsActive'] = networkIsActive;//工作网络运行状态
	UIConfig.initConfigJson();
	if(!networkIsActive){
		$.simpleAlert('请先安装工作网络应用或启动工作网络应用', 'warning');
		return false;
	}else{
		initNetworkAndTeam();//初始化工作网络和小组
		initNetworkData();//渲染工作网络
	}
	initAt();
	parent.$("#DisplayFrame").height(document.body.scrollHeight + 32);
  });

function initAt() {
	$('.awsui-at').each(function () {
		var objId = $(this).attr("id");
		var contextData = {};
		var formulaData = [];
		formulaData.push("BO_" + parent.parent.boDefId);
		contextData.data = formulaData;
        try {
            contextData.appId = parent.parent.$("#appId").val();
        } catch (e) {
            contextData.appId = parent.parent.settingParam.appId;
        }
		var options = {
			height: 28,
			sid: sid,
			inDialog: true,
			defaultValue: $(this).val(),
			contextData: contextData,
			targetWindow: parent.parent.parent,
			id: objId
		}
		$(this).awsFormula(options);
	});
}
//初始化工作网络和小组数据
function initNetworkAndTeam() {
	$.ajax({
	    type: 'POST',
	    async: false,
	    url: './jd?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.network_load_networkandteamdata',
	    data: {},
	    success: function(data){
		      	streamParam['networkList'] = data['data']['networkList'];//工作网络信息集
		      	streamParam['netWorkGroupList'] = data['data']['networkGroupList'];//小组信息集
	  		},
	  	error:function(e){
	  		awsui.MessageBox.alert("提示", data['msg']);
	  	}
	});
}
//初始化工作网络
function initNetworkData(){
	var _select = $("#defaultNetworkBtn");
	_select.find("option").remove();
	_select.empty();
	_select.append('<option value = "">请选择工作网络</option>');
	var networkList = streamParam['networkList']==undefined?"":streamParam['networkList'];
	if(networkList){
		var len = networkList.length;
		if(len>0){
			for(var i = 0;i<len;i++){
				var network = networkList[i];
				var _option = $('<option value = "'+network['id']+'">'+network['networkName']+'</option>');
				_option.appendTo(_select);
			}
		}
	}
	var networkId = streamParam['networcCheckId'];
	if(networkId!=""){
		_select.val(networkId);//默认选中第一个
	}
	streamParam['networkId'] = _select.val();
	initNetworkTeamData();
	_select.change(function (e){
		var networkId = _select.val();
		streamParam['networkId'] = networkId;
		initNetworkTeamData();
	});
}
//初始化小组
function initNetworkTeamData(){
	var networkId = streamParam['networkId'];
	var _select = $("#defaultTeamBtn");
	_select.find("option").remove();
	_select.empty();
	if(networkId==undefined || networkId==""){
		_select.append('<option value = "">请选择小组</option>');
		return false;
	}
	var networkTeamList = streamParam['netWorkGroupList'][networkId];
	if(networkTeamList){
		var len = networkTeamList.length;
		if(len>0){
			for(var i = 0;i<len;i++){
				var team = networkTeamList[i];
				var _option = $('<option value = "'+team['id']+'">'+team['teamName']+'</option>');
				_option.appendTo(_select);
			}
		}
	}
	$("#defaultTeamBtn option").eq(0).attr('selected', 'true');
	streamParam['networkTeamId'] = _select.val();
	_select.change(function (e){
		streamParam['networkTeamId'] = _select.val();
	});
}
/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	//获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson : function() {
	    //数据源JSON
		var data = {};
		data.networkId = streamParam['networkId'];
		data.networkTeamId = streamParam['networkTeamId'];
		data.sourceId = streamParam['sourceId'] = $("#sourceId").val();//对象编号
		data.sourceType = streamParam['sourceType'] = $("#sourceType").val();//业务对象
		var chanelTypes = streamParam['channelType'] = $("#channelType").val();//频道类型
		if(typeof(chanelTypes)!="undefined"&&chanelTypes!=null&&chanelTypes!=""){
			chanelTypes = chanelTypes.split(" ");
			if(chanelTypes.length>5){
				$.simpleAlert('频道类型不允许超过5个', 'warning',1000);
				return false;
			}else{
				data.channelType = streamParam['channelType'] = $("#channelType").val();
			}
		}else{
			data.channelType = streamParam['channelType'] = $("#channelType").val();
		}
		data.parentSourceId = streamParam['parentSourceId'] = $("#parentSourceId").val();//父级对象
		data.sourceDeptId = streamParam['sourceDeptId'] = $("#sourceDeptId").val();//部门所属
		data.defaultTipTitle = streamParam['defaultTipTitle'] = $("#defaultTipTitle").val();//默认提示
		data.secretkey = $("#secretkey").val();//地图秘钥
		var secretkey =  $("#secretkey").val();//地图秘钥
		/*if(!secretkey){
			$.simpleAlert('百度秘钥不能为空', 'info');
			return false;
		}*/
		//对象属性
		var srcObjectContent = {};
		srcObjectContent.srcObjIcon  =  $("#srcObjIcon").val();//对象Icon
		srcObjectContent.srcObjType =  $("#srcObjType").val();//对象类型
		srcObjectContent.srcObjTitle =  $("#srcObjTitle").val();//对象标题
		srcObjectContent.srcObjUrl =  $("#srcObjUrl").val();//对象URL
		//srcObjectContent.srcObjTarget =  $("#srcObjTarget").val();//打开方式
		data.srcObjectContent = streamParam['srcObjectContent'] = srcObjectContent;//关联对象
		data.createAfterAslp = streamParam['createAfterAslp'] = $("#createAfterAslp").val();//创建后事件
		data.deleteAfterAslp = streamParam['deleteAfterAslp'] = $("#deleteAfterAslp").val();//删除事件
		if(!data.sourceType){
			$.simpleAlert('业务对象不允许为空', 'info');
			$("#simplealert").css('top',200);
			return false;
		}

		return awsui.encode(data);
	},
	//初始化UI组件设置界面
	initConfigJson : function() {
			this.initForm();
	},
	//初始化配置
	initForm : function() {
		console.log(componentSetting);
		streamParam['networcCheckId'] = componentSetting.networkId;//默认工作网络
		streamParam['networcTeamCheckId'] = componentSetting.networkTeamId;//默认小组
		var sourceId = streamParam['sourceId'] =  componentSetting.sourceId;//对象编号
		var sourceType = streamParam['sourceType']= componentSetting.sourceType;//业务对象
		var channelType = streamParam['channelType']= componentSetting.channelType;//频道类型
		var parentSourceId = streamParam['parentSourceId']= componentSetting.parentSourceId;//父级对象
		var sourceDeptId = streamParam['sourceDeptId']= componentSetting.sourceDeptId;//部门所属
		var srcObjectContent = streamParam['srcObjectContent']= componentSetting.srcObjectContent;//关联对象
		var defaultTipTitle = streamParam['defaultTipTitle']= componentSetting.defaultTipTitle;//默认提示
		var secretkey = streamParam['secretkey']= componentSetting.secretkey;//地图秘钥
		var createAfterAslp = streamParam['createAfterAslp']= componentSetting.createAfterAslp;//保存时事件
		var deleteAfterAslp = streamParam['deleteAfterAslp']= componentSetting.deleteAfterAslp;//删除时事件
		if(srcObjectContent){
			var srcObjIcon = srcObjectContent.srcObjIcon;//对象Icon
			var srcObjType = srcObjectContent.srcObjType;//对象类型
			var srcObjTitle = srcObjectContent.srcObjTitle;//对象标题
			var srcObjUrl = srcObjectContent.srcObjUrl;//对象URL
			//var srcObjTarget = srcObjectContent.srcObjTarget;//打开方式
			$("#srcObjIcon").val(srcObjIcon);
			$("#srcObjType").val(srcObjType);
			$("#srcObjTitle").val(srcObjTitle);
			$("#srcObjUrl").val(srcObjUrl);
			//$("#srcObjTarget").val(srcObjTarget);
		}
		var channelTypeData = channelType=="" || channelType==undefined || channelType==null ? "电话 拜访 记录" : channelType;//频道类型
		$("#sourceId").val(sourceId);
		$("#sourceType").val(sourceType);
		$("#channelType").val(channelTypeData);
		$("#parentSourceId").val(parentSourceId);
		$("#sourceDeptId").val(sourceDeptId);
		$("#defaultTipTitle").val(defaultTipTitle);
		$("#secretkey").val(secretkey);
		$("#createAfterAslp").val(createAfterAslp);
		$("#deleteAfterAslp").val(deleteAfterAslp);
	} ,
	//被动级联配置
	isSetCascade:function(val){

	 }
};
