package com.tojoy.apps.fundingplan.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fundingplan.util.publicBaseUtil;

public class zxtb_ZJJH_SaveAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "业务线执行计算表单中数据";
    }

    @Override
    public String getProvider() {
        return "梁雪冬";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    public void execute(ProcessExecutionContext ctx) throws Exception {
    	//获取bindId 
        String bindId = ctx.getProcessInstance().getId();
        
        //业务线提报明细
//        String YWXTB=DBSql.getString("select  COUNT(*) from  BO_EU_YWXTB_Z where  bindid='"+bindId+"'");
//        if(YWXTB.equals("0")){
//            String  BindId=DBSql.getString("select bindid  from  BO_EU_TBFJMB where JTTBMB='1' ORDER BY CREATEDATE DESC ");
//            SDK.getBOAPI().query("BO_EU_TBMBMX").bindId(BindId).copyTo("BO_EU_YWXTB_Z", bindId).exec();
//        }else{
//
//            DBSql.update("update  BO_EU_ZJYWTB_S S set JE=(select )");
//        	publicBaseUtil.saveAfterZX(bindId,"BO_EU_YWXTB_Z");
//        }    
//     
        //业务线提报明细
        String YWXTB=DBSql.getString("select  COUNT(*) from  BO_EU_YWXTB_M  where  bindid='"+bindId+"'");
        if(YWXTB.equals("0")){
            SDK.getBOAPI().query("BO_EU_YWXTB_MYT").bindId(bindId).copyTo("BO_EU_YWXTB_M", bindId).exec();
        }     
       
    }
  
    
}
