package com.awspaas.user.apps.tjapmgt.controller;


import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

@Controller
public class DataToQXController {


    /*TOTAL_REIMBURSEMENT  报销合计
     * CONTRACT_APPLY_ID   合同单ID
     * 
     * */
    @Mapping("com.awspaas.user.apps.tjapmgt.CheckBX")
    public String getDaList(String TOTAL_REIMBURSEMENT, String CONTRACT_APPLY_ID, String BINDID) {
        ResponseObject ro = ResponseObject.newOkResponse();
        
        //根据合同ID获取合同申请表
        BO boHtsq = SDK.getBOAPI().query("BO_TJ_HTSQJL").addQuery("ID=", CONTRACT_APPLY_ID).detail();
        if(boHtsq==null){
           boHtsq = SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").addQuery("ID=", CONTRACT_APPLY_ID).detail();
        }
        
        //报销合计
        Double bdKplj = Double.parseDouble(TOTAL_REIMBURSEMENT);
        
        //已付累计金额
        Double bdHtyf = Double.parseDouble(boHtsq.getString("ZFPHJ_AMT"));
        //已收票金额
        Double bdHtKp = Double.parseDouble(boHtsq.getString("INVOICE_AMT"));
        //获取流转中的该合同的预冲销金额
        String  SbdTmp1=DBSql.getString("select sum(TOTAL_REIMBURSEMENT) from  BO_EU_APMGT_DGM  WHERE  ID='"+CONTRACT_APPLY_ID+"'  and  bindid <> '"+BINDID+"'");
        if(SbdTmp1==null||SbdTmp1.equals("")){
        	SbdTmp1="0.00";
        }
        Double bdTmp1 = Double.parseDouble(SbdTmp1);
        //已收票金额
        Double bdTmp2 = bdHtKp+bdKplj;
        //剩余冲销金额
        Double bdTmp3 = 0.00;
        
          bdTmp3=bdTmp2+bdTmp1;
         System.out.println("com.awspaas.user.apps.tjapmgt.controller.DataToQXController  bdTmp3:"+bdTmp3+"  bdHtyf:"+bdHtyf);
        	  if(bdTmp3>bdHtyf){
        	  ro.put("res", "F");
        	  }else{
              ro.put("res", "T");	  
        	  }
        	  System.out.println(">>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>");
        	  System.out.println(bdTmp3>bdHtyf);
        return ro.toString();
    }
    
    /*
     *重复合同提醒 
     * */
    @Mapping("com.awspaas.user.apps.tjapmgt.CheckCOPY")
    public String CheckCOPY(String BINDID) {
    	ResponseObject ro = ResponseObject.newOkResponse();
    	
    	//根据BINDID获取合同申请表
    	BO boHtsq = SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").bindId(BINDID).detail();
        //付款总额
    	double ZFPHJAMT  =   Double.parseDouble(boHtsq.getString("ZFPHJ_AMT"));
    	//价格区间
    	double YJ  = ZFPHJAMT*0.2;
    	double ZFPHJAMT1 =   ZFPHJAMT+YJ;
    	double ZFPHJAMT2 =   ZFPHJAMT-YJ;
    	  //合同数据库
		   String dictSql = " SELECT DISTINCT BINDID from  BO_EU_TJHTGLP_SPD  where  BINDID<>'"+BINDID+"'  and  bindid in ( SELECT ID FROM  WFC_PROCESS WHERE CONTROLSTATE = 'end' or  CONTROLSTATE = 'active'    )  "  ;
     
		   System.err.println("com.awspaas.user.apps.tjapmgt.controller.DataToQXController_dictSql:"+dictSql);
	       List<RowMap> dictRowMaps = DBSql.getMaps(dictSql);
            	
	       if  (dictRowMaps != null && dictRowMaps.size() > 0) {
               for (RowMap boData : dictRowMaps) {
            	   String  bindid=boData.getString("BINDID");
            	   
                  }
              }
    
    	
    	return ro.toString();
    }
   

    

}
