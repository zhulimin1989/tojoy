 var intervalProcess;
 $(function(){
	 $("#logfs").change(function() {
		var fn = $(this).val();
		var ll = fn.lastIndexOf('_');
		changeFile(fn.substring(0, ll), fn.substring(ll + 1));
	});
 });
function startIntervalProcess(timer){
	intervalProcess=setInterval("updateLogViewer()", timer);
} 
function rebootIntervalProcess(timer){
	clearInterval(intervalProcess);
	intervalProcess=setInterval("updateLogViewer()", timer);
} 
function stopIntervalProcess(){
	clearInterval(intervalProcess);
}
function updateLogViewer(){
		frmMain.cmd.value='CONSOLE_LOG_RT_FILE';
 		frmMain.target="pageFrame";
 	  frmMain.submit();
 }
function changeSort(obj){
 	frmMain.sort.value=obj.value;
 	updateLogViewer();
 }
function changeMode(obj){
 	if(obj.value=='无'){
 		clearInterval(intervalProcess);
 	 }else{
 			startIntervalProcess(obj.value);
 		}
 }
 function changeNum(obj){
 	frmMain.pageSize.value=obj.value;
 	updateLogViewer()
 }
 function changeFile(file, type){
    frmMain.file.value = file;
	updateMe();
	// parent.awsTabs_.setTitle("rtQTab_" + type, file);
}
 function changeInstId(){
    frmMain.file.value="";
    updateMe();
 }
 function updateMe(){
    frmMain.cmd.value='CONSOLE_LOG_RT';
	frmMain.target="_self";
    frmMain.submit();
 }
 function downLogs(){
     $("#doDownLogs").hide();
     $("#logs").show();
     awsui.ajax.request({
        url : "./jd",
        method : "POST",
        data : {
            sid:$("#sid").val(),
            cmd:"CONSOLE_LOG_GEN_ZIP"
        },
        ok : function(r) {
             $("#logs").attr("href",r.data.url);
             $("#logs").text("logs.zip");
             $("#doDownLogs").show();
        }
    });
 }