package com.tojoy.apps.fundingplan.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.DBSql;

public class KGJSSaveAfter_CWGTX extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "控股服务结算保存后计算功能";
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
        String  jtsw= DBSql.getString("select JSJE from  BO_EU_KJGJS_S  where YWX='集团事务' and  bindid='"+bindId+"'");
        DBSql.update("update  BO_EU_KJGJS_S   set JSJE= "+jtsw+" * JSBLS  where  bindid='"+bindId+"'"); 
     
       
    }
    
}
