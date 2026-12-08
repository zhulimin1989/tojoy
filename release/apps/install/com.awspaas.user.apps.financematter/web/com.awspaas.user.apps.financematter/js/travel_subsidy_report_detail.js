/*
参数isTransact为true，表示办理按钮触发的保存动作
其他情况是保存按钮触发的保存动作
*/
function formSave(isTransact){
	var rtn_result = false;
	debugger;
	var cfrq = ui("CF_DATE");
	var fcrq = ui("FC_DATE");
	var rqc = DateDiff(fcrq.substr(0,10),cfrq.substr(0,10));
	var zdje = rqc * 100;
	var ccts = ui("CCTS");
	if (ccts > rqc) {
		alert("录入的出差天数错误，请修改后再保存！", "error", 1500);
		rtn_result = false;
	} else {
		var cbje = ui("SQCBJE");
		if (cbje > zdje) {
			alert("录入的申请差补金额错误，请修改后再保存！", "error", 1500);
			rtn_result = false;
		} else {
			rtn_result = true
		}
	}
	
	
	return rtn_result;
}

function DateDiff(d1,d2){
	var day = 24 * 60 * 60 *1000;
    var dateArr = d1.split("-");
    var checkDate = new Date();
    checkDate.setFullYear(dateArr[0], dateArr[1]-1, dateArr[2]);
    var checkTime = checkDate.getTime();
  
    var dateArr2 = d2.split("-");
    var checkDate2 = new Date();
    checkDate2.setFullYear(dateArr2[0], dateArr2[1]-1, dateArr2[2]);
    var checkTime2 = checkDate2.getTime();
   
    var cha = (checkTime - checkTime2)/day; 
    return Math.round(cha)+1;
 }