package com.awspaas.user.apps.tjapmgt.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
             
public class dgApplyFormAfterCompleteValidateTH extends ExecuteListener {
    @Override
    public void execute(ProcessExecutionContext pec) throws Exception {
    	   BO boFkbx = pec.getBO("BO_EU_APMGT_DGM");
    	   
    	   String bindId =pec.getProcessInstance().getId();
    	   //付款单位pk
           String PAYMENT_UNIT_PK = boFkbx.getString("PAYMENT_UNIT_PK");

    	   
    	   //合同号
    	     String PAYMENT_ACCOUNT=SDK.getRuleAPI().executeAtScript("@sqlValue(select ACCTNO from  BO_TJ_TJFRDW_DA  where  DEF='Y'  and UNIFIED_CD='"+PAYMENT_UNIT_PK+"')");
    	     DBSql.update("update BO_EU_APMGT_DGM  set PAYMENT_ACCOUNT='"+PAYMENT_ACCOUNT+"' where  bindid='"+bindId+"'");
    	     String  PAYMENT_UNIT=DBSql.getString("select  DEPARTMENTNAME  from  BO_TJ_TJFRDW_DA  where  UNIFIED_CD='"+PAYMENT_UNIT_PK+"'");
    	     DBSql.update("update BO_EU_APMGT_DGM  set PAYMENT_UNIT='"+PAYMENT_UNIT+"' where  bindid='"+bindId+"'");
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
