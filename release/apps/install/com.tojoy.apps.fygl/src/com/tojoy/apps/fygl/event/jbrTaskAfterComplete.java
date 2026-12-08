package com.tojoy.apps.fygl.event;

import java.text.SimpleDateFormat;
import java.util.Date;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.sdk.local.SDK;

public class jbrTaskAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "非合同印花税补充单据号";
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
        

    	
    	
    	BO boHtzb = ctx.getBO("BO_TJ_QTYHSSJL");
    	//单位简码
    	String HSDW_SHORT_CD = boHtzb.getString("HSDW_SHORT_CD");
    	Date date=new Date();
    	SimpleDateFormat  sdf = new SimpleDateFormat("yyyyMMdd");
    	//审批单号
    	String YJBH=HSDW_SHORT_CD+sdf.format(date)+SDK.getRuleAPI().executeAtScript("@sequence(@date(),3,0,1)");
    	 BO boUpdateData = new BO();
    	 boUpdateData.set("YJBH", YJBH);
    	 boUpdateData.setBindId(ctx.getProcessInstance().getId());
         SDK.getBOAPI().updateByBindId("BO_TJ_QTYHSSJL", boUpdateData);
    	 
    	
    }
}
