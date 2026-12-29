package com.tojoy.apps.fundingplan.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fundingplan.util.publicBaseUtil;

public class ZJTaskAfter extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "加载数据库数据";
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
        String  bindId = ctx.getProcessInstance().getId();                         
        String  BindId=DBSql.getString("select bindid  from  BO_EU_TBFJMB where JTTBMB='1' ORDER BY CREATEDATE DESC ");
        String  s=DBSql.getString("select count(*) from  BO_EU_YWXTB_Z where bindid='"+bindId+"'"); 
        if("0".equals(s)){
        SDK.getBOAPI().query("BO_EU_TBMBMX").bindId(BindId).copyTo("BO_EU_YWXTB_Z", bindId).exec();
        
        }
        
        //获取bindId 
      	 BO boHtzb = ctx.getBO("BO_EU_YWXTB_M");
      	 //收支类型
         String  SZLX=boHtzb.getString("SZLX");
         String BM="";
         if("到款".equals(SZLX)){
        	 BM="2.1";
         }else{
        	 BM="2.2";
        	 
         }
         
         
         
      DBSql.update("update   BO_EU_YWXTB_Z z  set HJ=(select   SUM(JE)  from  BO_EU_ZJYWTB_S s where  z.ZBMC=s.ZBMC  and s.bindid=z.bindid and s.BM  like '"+BM+"%')  where  z.bindid='"+bindId+"' ");
     
      
      
      publicBaseUtil.saveAfterZX(bindId,"BO_EU_YWXTB_Z");
    
    }
    
}
