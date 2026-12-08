package com.tojoy.apps.fundingplan.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

import java.util.ArrayList;
import java.util.List;


public class ZJzxtbSaveAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "业务线执行计算项目名称";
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
        String dictSql = "select * from BO_EU_ZJYWTB_S where bindid='"+bindId+"'";
        List<RowMap> dictRowMaps = DBSql.getMaps(dictSql);
		// 收款信息
        if  (dictRowMaps != null && dictRowMaps.size() > 0) {
        	   for (RowMap boData : dictRowMaps) {
        			BO boSkSData = new BO();
        		   String zb5=boData.getString("ZBMC");
        		   
        		   SDK.getRuleAPI().executeAtScript("@sqlValue("+"select  ZB4  from  VIEW_EU_ZJZBMC  where ZB5='"+zb5+"'"+")");
        		   
        		   String zb4=DBSql.getString("select  ZB4  from  VIEW_EU_ZJZBMC  where ZB5='"+zb5+"'");
        		   String zb3=DBSql.getString("select  ZB3  from  VIEW_EU_ZJZBMC  where ZB5='"+zb5+"'");
        		   String zb2=DBSql.getString("select  ZB2  from  VIEW_EU_ZJZBMC  where ZB5='"+zb5+"'");
        		   String zb1=DBSql.getString("select  ZB1  from  VIEW_EU_ZJZBMC  where ZB5='"+zb5+"'");
        		   String ID=boData.getString("ID");
        		   boSkSData.set("ID", ID); 
        		   boSkSData.set("FZBMC", zb4); 
        		   boSkSData.set("THZBMC", zb3); 
        		   boSkSData.set("TZBMC", zb2); 
        		   boSkSData.set("OZBMC", zb1); 
        		   SDK.getBOAPI().update("BO_EU_ZJYWTB_S", boSkSData);
        	   }
        	
        }
        
 
    }
  
    
}
