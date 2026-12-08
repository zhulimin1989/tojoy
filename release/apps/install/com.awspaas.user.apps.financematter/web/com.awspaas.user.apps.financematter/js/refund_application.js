window.onload = function() {
	uiVisible("FormGridTB_e9a2ec27-9604-4061-be63-43ea567d6585_Btn_Save", false);
	uiVisible("FormGridTB_eb3166af-33fe-4444-b32d-fc5d84555b7d_Btn_Save", false);
}

// 查看客户汇款凭证
function BO_EU_REMITTANCE_VOUCHER_cellclick(rowIndx, colIndx, column, dataModel, rowData, data){
	var fieldVal = AWSGrid.getGridAPI("BO_EU_REMITTANCE_VOUCHER").getFieldValue(rowIndx, "PICTURE_PATH");
	window.open(fieldVal);
}

// 查看终止协议附件
function BO_EU_TERMINATION_AGREEMENT_cellclick(rowIndx, colIndx, column, dataModel, rowData, data){
	var fieldVal = AWSGrid.getGridAPI("BO_EU_TERMINATION_AGREEMENT").getFieldValue(rowIndx, "AGREEMENT_PATH");
	window.open(fieldVal);
}

// 查看退款付款凭证
function rfdPmtVoClick(){
	var tmpUrl = ui("RFD_PMT_VO_PATH");
	window.open(tmpUrl);
}
