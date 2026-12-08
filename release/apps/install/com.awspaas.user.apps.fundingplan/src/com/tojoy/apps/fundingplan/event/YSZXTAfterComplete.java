package com.tojoy.apps.fundingplan.event;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.List;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fundingplan.util.YsBaseUtil;

public class YSZXTAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "预算加载前加载上一个月的数据";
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
    	
  	  
  	  // 获取当前时间
        Date currentDate = new Date();
        // 定义日期格式
        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
        // 格式化日期获取上一个月时间
        String formattedDate = mounthP(sdf.format(currentDate));
        String M=YsBaseUtil.mounthPS(formattedDate);
        DBSql.update("update");
   	 //获取bindId 
        String bindId = ctx.getProcessInstance().getId();                         
    

    	
        DBSql.update("delete  from  BO_EU_YS_JTTB_S  where  bindid='"+bindId+"' ");
        
        SDK.getBOAPI().query("BO_EU_YS_JTTB_Z").bindId(bindId).copyTo("BO_EU_YS_JTTB_S", bindId).exec();
		DBSql.update("delete  from  BO_EU_YS_JTTB_S  where  BM not in ('1','1.1','1.2','3','3.1','3.2','3.3','3.4','3.5','3.6','3.7','3.8','3.9','3.10','3.11','3.12','3.13','3.14','3.15','4','4.1','4.2','4.3','4.4')   ");
        
		
		DBSql.update("delete  from  BO_EU_TJJTYS_HZ_S  where  bindid='"+bindId+"' ");
		
		SDK.getBOAPI().query("BO_EU_TJJTYS_HZ").bindId(bindId).copyTo("BO_EU_TJJTYS_HZ_S", bindId).exec();
		DBSql.update("delete  from  BO_EU_TJJTYS_HZ_S  where  BM not in ('1','1.1','1.2','3','3.1','3.2','3.3','3.4','3.5','3.6','3.7','3.8','3.9','3.10','3.11','3.12','3.13','3.14','3.15','4','4.1','4.2','4.3','4.4')   ");
		
		
		
		//万元补偿事件
		
				String sql="SELECT * from  BO_EU_TJJTYS_HZ_S   WHERE BINDID ='"+bindId+"' and  TJHJ is not null";
				
				System.out.println("com.tojoy.apps.fundingplan.event.jtYsHzSTaskAfterComplete_sql:"+sql);
				
				System.out.println("指标名称:"+sql);
		        List<RowMap> dataList = DBSql.getMaps(sql);
		        if  (dataList != null && dataList.size() > 0) {
					 for (RowMap rowMap : dataList) {
						 String TJHJ=rowMap.getString("TJHJ");
						 String BM=rowMap.getString("BM");
						 if(TJHJ==null||TJHJ.isEmpty()){
							 TJHJ="0.00";
						 }
						 double yuan=Double.parseDouble(TJHJ);
						 int wanYuan = (int) Math.round(yuan / 10000.0); // 转换为万元并四舍五入
						 System.out.println("com.tojoy.apps.fundingplan.event.jtYsHzSTaskAfterComplete:"+"update   BO_EU_TJJTYS_HZ_S    SET TJHJW='"+wanYuan+"'  where BM='"+BM+"' and BINDID ='"+bindId+"'");
						 DBSql.update("update   BO_EU_TJJTYS_HZ_S    SET TJHJW='"+wanYuan+"'  where BM='"+BM+"' and BINDID ='"+bindId+"'");
					 }
    }
		
  
    }
    
    
	//根据所传的字符串转化为日期 月份减1
	public static String mounthP(String dateString){
		  
		   SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM");
		   String newDateString ="";   
		      try {
		          // 将字符串转换为日期
		          Date date = sdf.parse(dateString);
		          
		          // 使用Calendar来增加月份
		          Calendar calendar = Calendar.getInstance();
		          calendar.setTime(date);
		          calendar.add(Calendar.MONTH, -1); //减少1个月
		          
		          // 将增加月份后的日期转换回字符串
		           newDateString = sdf.format(calendar.getTime());
		          System.out.println("新的日期字符串: " + newDateString);
		     
		      } catch (Exception e) {
		          e.printStackTrace();
		      }
		return newDateString;
	}
	
    
}
