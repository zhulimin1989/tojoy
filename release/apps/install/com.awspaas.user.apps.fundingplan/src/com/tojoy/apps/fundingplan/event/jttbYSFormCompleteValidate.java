  package com.tojoy.apps.fundingplan.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.BPMNError;

public class jttbYSFormCompleteValidate extends InterruptListener implements InterruptListenerInterface {
    @Override
    public String getDescription() {
        return "天九集团月度执行数汇总提交表单时校验";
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
        //使用事件上下文，直接判断 审核菜单是不是电签
        Boolean c1 = ctx.isChoiceActionMenu("作废");
        if(c1){
        	return true;
        }
      
      //获取bindId 
    	 BO boHtzb = ctx.getBO("BO_EU_TJJTYS_HZ_M");
		   String SSYF = boHtzb.getString("YSZXY");  // 获取月份
	        
		   String SSJT=boHtzb.getString("SSJT");
		 //获取bindId 
	        String bindId = ctx.getProcessInstance().getId();
	        
	        
	        String ProcessDef=ctx.getProcessDef().getId();
	        String msg="";
		    String sql="";
			
//		    if(ProcessDef.equals("obj_6b51d0aac2da478e9221dc44c2ed4f7d")){
//	        	   msg="请不要重复提报！";
//	        	   SSYF = boHtzb.getString("SSYF");  // 获取月份
//			      sql="SELECT COUNT(*) FROM BO_EU_NDJYHZM_TJJT WHERE SSYF like '"+SSYF+"%' and  SSJT='"+SSJT+"'  and bindId<>'"+bindId+"' and  PROCESSDEFID='obj_6b51d0aac2da478e9221dc44c2ed4f7d' and  bindid in (SELECT ID  from  WFC_PROCESS  where ( CONTROLSTATE='END' or CONTROLSTATE='active') and  PROCESSDEFID='obj_6b51d0aac2da478e9221dc44c2ed4f7d'  ) ";
//	           }else{
//	        	   msg="请不要重复提报！";
//	        	   SSYF = boHtzb.getString("YSZXY");  // 获取月份
//	        	   sql="SELECT COUNT(*) FROM BO_EU_NDJYHZM_TJJT WHERE YSZXY = '"+SSYF+"' and  SSJT='"+SSJT+"'  and bindId<>'"+bindId+"'  and   PROCESSDEFID='obj_aa9fde910a5a46dfa24de3f6e4c9bf6e' and  bindid in (SELECT ID  from  WFC_PROCESS  where ( CONTROLSTATE='END' or CONTROLSTATE='active') and  PROCESSDEFID='obj_aa9fde910a5a46dfa24de3f6e4c9bf6e'  )";
//	           }
		    
		    sql="SELECT COUNT(*) FROM BO_EU_TJJTYS_HZ_M   WHERE YSZXY = '"+SSYF+"' and  SSJT='"+SSJT+"'  and bindId<>'"+bindId+"'  and   PROCESSDEFID='obj_aa9fde910a5a46dfa24de3f6e4c9bf6e' and  bindid in (SELECT ID  from  WFC_PROCESS  where ( CONTROLSTATE='END' or CONTROLSTATE='active') and  PROCESSDEFID='obj_aa9fde910a5a46dfa24de3f6e4c9bf6e'  )";
		    
		    String  state=DBSql.getString(sql);
			
			System.out.println("com.awspaas.user.apps.fundingplan.zxtbhz_sql:"+sql);
			if(!state.equals("0")){
				throw new BPMNError(msg);
			}
              
	
			//万元补偿事件
			
//			 sql="SELECT * from  BO_EU_TJJTYS_HZ_S   WHERE BINDID ='"+bindId+"' and  TJHJ is not null";
//			
//			System.out.println("com.tojoy.apps.fundingplan.event.jtYsHzSTaskAfterComplete_sql:"+sql);
//			
//			System.out.println("指标名称:"+sql);
//	        List<RowMap> dataList = DBSql.getMaps(sql);
//	        if  (dataList != null && dataList.size() > 0) {
//				 for (RowMap rowMap : dataList) {
//					 String TJHJ=rowMap.getString("HJ");
//					 String BM=rowMap.getString("BM");
//					 if(TJHJ==null||TJHJ.isEmpty()){
//						 TJHJ="0.00";
//					 }
//					 double yuan=Double.parseDouble(TJHJ);
//					 int wanYuan = (int) Math.round(yuan / 10000.0); // 转换为万元并四舍五入
//					 System.out.println("com.tojoy.apps.fundingplan.event.jtYsHzSTaskAfterComplete:"+"update   BO_EU_TJJTYS_HZ_S    SET TJHJW='"+wanYuan+"'  where BM='"+BM+"' and BINDID ='"+bindId+"'");
//					 DBSql.update("update   BO_EU_TJJTYS_HZ_S    SET TJHJW='"+wanYuan+"'  where BM='"+BM+"' and BINDID ='"+bindId+"'");
//				 }
//	        }
        return true;
    }
    
  
}
