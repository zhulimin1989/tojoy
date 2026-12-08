package com.tojoy.apps.fundingplan.event;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.tojoy.apps.fundingplan.util.baseUtil;

public class YSZXSaveAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "业务线提报计算表单中数据";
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
        
     
        
        //publicBaseUtil.saveAfterZX(bindId,"BO_EU_YSZX_YWXTB_Z");      
        baseUtil.saveAfterZXHX(bindId,"BO_EU_YSZX_YWXTB_Z");      
     
       
    }
    public static String mounthP(String dateString){
  	  
        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM");
        String newDateString="";
        
        try {
            // 将字符串转换为日期
            Date date = sdf.parse(dateString);
            
            // 使用Calendar来增加月份
            Calendar calendar = Calendar.getInstance();
            calendar.setTime(date);
            calendar.add(Calendar.MONTH, 1); // 增加1个月
            
            // 将增加月份后的日期转换回字符串
             newDateString = sdf.format(calendar.getTime());
            System.out.println("新的日期字符串: " + newDateString);
            
        } catch (Exception e) {
            e.printStackTrace();
        }
		return newDateString;
    }
    
}
