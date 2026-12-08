package com.awspaas.user.apps.tjapmgt.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.util.DBSql;

public class dgApplyFormAfterCompleteValidateT extends ExecuteListener {
    @Override
    public void execute(ProcessExecutionContext pec) throws Exception {
    	   BO boFkbx = pec.getBO("BO_EU_APMGT_DGM");
    	   //合同号
           String CONTRACT_NUMBER = boFkbx.getString("CONTRACT_NUMBER");
           //单据编号
           String DOCUMENT_NUMBER = boFkbx.getString("DOCUMENT_NUMBER");
           String bindId =pec.getProcessInstance().getId();
           if(CONTRACT_NUMBER==null||CONTRACT_NUMBER.isEmpty()){
        	   DBSql.update("update  BO_EU_APMGT_DGM  set  CONTRACT_NUMBER='"+DOCUMENT_NUMBER+"'  where  bindid='"+bindId+"'");
           }
    }

    public String getDescription()
    {
      return "补充合同号";
    }

    public String getProvider()
    {
      return "梁雪冬";
    }

    public String getVersion()
    {
      return "1.0";
    }
}
