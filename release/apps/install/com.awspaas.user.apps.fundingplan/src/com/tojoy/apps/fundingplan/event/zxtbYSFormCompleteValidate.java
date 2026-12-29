  package com.tojoy.apps.fundingplan.event;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.BPMNError;
import com.tojoy.apps.fundingplan.util.publicBaseUtil;

public class zxtbYSFormCompleteValidate extends InterruptListener implements InterruptListenerInterface {
    @Override
    public String getDescription() {
        return "经办人提交表单时校验";
    }

    @Override
    public String getProvider() {
        return "梁雪冬";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    public boolean execute(ProcessExecutionContext ctx) throws Exception {
    

      //获取bindId 
    	 BO boHtzb = ctx.getBO("BO_EU_YWXTB_MYT");
		   String SSYF = boHtzb.getString("SSYF");  // 获取月份
	        
		   String SSJT=boHtzb.getString("SSJT");
		   String YWX=boHtzb.getString("TBZX");
		 //获取bindId 
	        String bindId = ctx.getProcessInstance().getId();
		   String sql="SELECT COUNT(*) FROM BO_EU_YWXTB_MYT WHERE SSYF like '"+SSYF+"%' and  SSJT='"+SSJT+"' and  TBZX='"+YWX+"' and bindId<>'"+bindId+"'";
			String  state=DBSql.getString(sql);
			
			System.out.println("com.awspaas.user.apps.fundingplan.zxtbhz_sql:"+sql);
			if(!"0".equals(state)){
				throw new BPMNError("该业务线的年度预算已经提报，请不要重复提报！");
			}
//			   String  oldSum=DBSql.getString("select COUNT(*) from BO_EU_TBMBMX  where bindid = (select bindid  from  BO_EU_TBFJMB where JTTBMB='0' ) ");
//		       String  newSum=DBSql.getString("select COUNT(bindid)  FROM BO_EU_YWXTB_Z where bindId='"+bindId+"'");
//               if(!oldSum.equals(newSum)){
//            	   throw new BPMNError("模版指标被修改，请检查模版是否新增误删，还原模版再提报！"); 
//               } 
               DBSql.update("update  BO_EU_YWXTB_MYT   set SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e'     where   TBZX='战略合作中心'  and   SSJT='3fae933b-adcf-4c07-b810-666e79bc937b'  and  bindid='"+bindId+"' ");
        return true;
    }
    
  
}
