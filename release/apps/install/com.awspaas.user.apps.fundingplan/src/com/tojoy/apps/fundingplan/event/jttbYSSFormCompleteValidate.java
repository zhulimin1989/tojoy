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

public class jttbYSSFormCompleteValidate extends InterruptListener implements InterruptListenerInterface {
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
    	 BO boHtzb = ctx.getBO("BO_EU_YS_JTTB_M");
		 String SSYF = boHtzb.getString("SSYF");  // 获取月份
	        
		   String SSJT=boHtzb.getString("SSJT");
		   String YWX=boHtzb.getString("TBZX");
		 //获取bindId 
	        String bindId = ctx.getProcessInstance().getId();
	        String ProcessDef=ctx.getProcessDef().getId();
	        String msg="";
		   String sql="";
		           if(ProcessDef.equals("obj_7ba2ba36619c4598906413a2678ef285")){
		        	   msg="请不要重复提报！";
		        	   SSYF = boHtzb.getString("SSYF");  // 获取月份
				      sql="SELECT COUNT(*) FROM BO_EU_YS_JTTB_M WHERE SSYF like '"+SSYF+"%' and  SSJT='"+SSJT+"'  and bindId<>'"+bindId+"'  and  PROCESSDEFID='obj_7ba2ba36619c4598906413a2678ef285' and  bindid in (SELECT ID  from  WFC_PROCESS  where ( CONTROLSTATE='END' or CONTROLSTATE='active') and  PROCESSDEFID='obj_7ba2ba36619c4598906413a2678ef285' )";
		           }else{
		        	   msg="请不要重复提报！";
		        	   SSYF = boHtzb.getString("YSZXY");  // 获取月份
		        	   sql="SELECT COUNT(*) FROM BO_EU_YS_JTTB_M WHERE YSZXY = '"+SSYF+"' and  SSJT='"+SSJT+"'  and bindId<>'"+bindId+"' and PROCESSDEFID='obj_652b443245de44e29f26829b444eec59' and  bindid in (SELECT ID  from  WFC_PROCESS  where ( CONTROLSTATE='END' or CONTROLSTATE='active') and  PROCESSDEFID='obj_652b443245de44e29f26829b444eec59') ";
		           }
				   String  state=DBSql.getString(sql);
			
			System.out.println("com.awspaas.user.apps.fundingplan.zxtbhz_sql:"+sql);
			if(!state.equals("0")){
				throw new BPMNError(msg);
			}
			   String  oldSum=DBSql.getString("select COUNT(*) from BO_EU_TBMBMX  where bindid = (select bindid  from  BO_EU_TBFJMB where JTTBMB='0' ) ");
		       String  newSum=DBSql.getString("select COUNT(bindid)  FROM BO_EU_YS_JTTB_Z where bindId='"+bindId+"'");
               if(!oldSum.equals(newSum)){
            	   throw new BPMNError("模版指标被修改，请检查模版是否新增误删，还原模版再提报！"); 
               } 
	
        return true;
    }
    
  
}
