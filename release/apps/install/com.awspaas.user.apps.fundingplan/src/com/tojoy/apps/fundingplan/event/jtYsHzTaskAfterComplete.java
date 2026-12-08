package com.tojoy.apps.fundingplan.event;

import java.util.List;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

public class jtYsHzTaskAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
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
        

		DBSql.update("delete  from  BO_EU_YS_JTTB_S  where  BM not in ('1','1.1','1.2','3','3.1','3.2','3.3','3.4','3.5','3.6','3.7','3.8','3.9','3.10','3.11','3.12','3.13','3.14','3.15','4','4.1','4.2','4.3','4.4')  and  bindid='"+bindId+"' ");
		//万元补偿事件
		
		String sql="SELECT * from  BO_EU_TJJTYS_HZ_S   WHERE BINDID ='"+bindId+"' and  TJHJ is not null";
		
		System.out.println("com.tojoy.apps.fundingplan.event.jtYsHzSTaskAfterComplete_sql:"+sql);
		
		System.out.println("指标名称:"+sql);
        List<RowMap> dataList = DBSql.getMaps(sql);
        if  (dataList != null && dataList.size() > 0) {
			 for (RowMap rowMap : dataList) {
				 String TJHJ=rowMap.getString("TJHJ");
				 String BM=rowMap.getString("BM");
				 
				 double yuan=Double.parseDouble(TJHJ);
				 int wanYuan = (int) Math.round(yuan / 10000.0); // 转换为万元并四舍五入
				 System.out.println("com.tojoy.apps.fundingplan.event.jtYsHzSTaskAfterComplete:"+"update   BO_EU_TJJTYS_HZ_S    SET TJHJW='"+wanYuan+"'  where BM='"+BM+"' and BINDID ='"+bindId+"'");
				 DBSql.update("update   BO_EU_TJJTYS_HZ_S    SET TJHJW='"+wanYuan+"'  where BM='"+BM+"' and BINDID ='"+bindId+"'");
			 }
		}
        
         sql="SELECT * from  BO_EU_YS_JTTB_S   WHERE BINDID ='"+bindId+"' and  HJ is not null";
        
        System.out.println("com.tojoy.apps.fundingplan.event.jtYsHzSTaskAfterComplete_sql:"+sql);
        
        System.out.println("指标名称:"+sql);
        dataList = DBSql.getMaps(sql);
        if  (dataList != null && dataList.size() > 0) {
        	for (RowMap rowMap : dataList) {
        		String TJHJ=rowMap.getString("HJ");
        		String BM=rowMap.getString("BM");
        		 if(TJHJ==null||TJHJ.isEmpty()){
					 TJHJ="0.00";
				 }
        		double yuan=Double.parseDouble(TJHJ);
        		int wanYuan = (int) Math.round(yuan / 10000.0); // 转换为万元并四舍五入
        		System.out.println("com.tojoy.apps.fundingplan.event.jtYsHzSTaskAfterComplete:"+"update   BO_EU_YS_JTTB_S    SET TJHJW='"+wanYuan+"'  where BM='"+BM+"' and BINDID ='"+bindId+"'");
        		DBSql.update("update   BO_EU_YS_JTTB_S    SET TJHJW='"+wanYuan+"'  where BM='"+BM+"' and BINDID ='"+bindId+"'");
        	}
        }
    }
        

}
