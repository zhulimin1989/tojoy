package com.tojoy.apps.fundingplan.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.DBSql;

public class jtYsHzSTaskAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "处理小表数据";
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
        

		DBSql.update("delete  from  BO_EU_TJJTYS_HZ_S  where  BM not in ('1','1.1','1.2','3','3.1','3.2','3.3','3.4','3.5','3.6','3.7','3.8','3.9','3.10','3.11','3.12','3.13','3.14','3.15','4','4.1','4.2','4.3','4.4')  and  bindid='"+bindId+"' ");
        
		

	
    }
        

}
