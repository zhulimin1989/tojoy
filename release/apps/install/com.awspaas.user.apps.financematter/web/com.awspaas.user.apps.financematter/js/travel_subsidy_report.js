/*
参数isTransact为true，表示办理按钮触发的保存动作
其他情况是保存按钮触发的保存动作
*/
function formSave(isTransact){
  if (activityDefName == "差旅补助提报") {
	  var rtn_result = false;
	  var instId = $("#processInstId").val();
	  var sid = $("#sid").val();
	  awsui.ajax.request({
	  	  type : "POST",
	  	  url : "./jd?sid="
	  	  	  + sid
	  	  	  + "&cmd=com.awspaas.user.apps.financematter_ItineraryCheck",
	  	  data : {
	  	  	  BINDID : instId
	  	  },
	  	  async : false,
	  	  ok : function(data) {
	  	  	  if (data.data.info == "1") {
	  	  	  	  $.simpleAlert(data.data.msg, "error", 1500);
	  	  	  	  rtn_result = false;
	  	  	  } else {
	  	  	  	  rtn_result = true;
	  	  	  }
	  	  },
	  	  err : function(r) { // 请求处理错误
	  	  	  $.simpleAlert("提交的行程日期校验出错", "error", 1500);
	  	  	  rtn_result = false;
	  	  }
	  });
	  return rtn_result;
  }
}