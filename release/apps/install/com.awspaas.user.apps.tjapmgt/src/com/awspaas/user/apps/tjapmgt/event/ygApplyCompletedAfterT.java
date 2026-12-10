package com.awspaas.user.apps.tjapmgt.event;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.awspaas.user.apps.tjapmgt.util.YsBaseUtil;
import com.awspaas.user.apps.tjapmgt.util.baseUtil;
import com.awspaas.user.apps.tjapmgt.util.publicBaseUtil;

public class ygApplyCompletedAfterT extends ExecuteListener
{
  public String getDescription()
  {
    return "回写执行数";
  }

  public String getProvider()
  {
    return "梁雪冬";
  }

  public String getVersion()
  {
    return "1.0";
  }

  public void execute(ProcessExecutionContext ctx) throws Exception{
    
    
    //准备回写执行数
    
	//遍历付款
//    BO  boFkbhxM = ctx.getBO("BO_EU_APMGT_YGM");
//    String  BINDID =ctx.getProcessInstance().getId();
//    //业务线
//    String YWX=boFkbhxM.getString("YWX");
//    String SSJT=boFkbhxM.getString("SSJT");
//    String REIMBURSEMENT_TYPE=boFkbhxM.getString("PAYMENT_TYPE");
//    String zf="+";
//    if(REIMBURSEMENT_TYPE.equals("1")){
//    	zf="+";
//    }else{
//    	zf="-";
//    }
//    SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM");
//    Date date = new Date();
//    String  SSYF=sdf.format(date);
//    
//    String  bindid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+YWX+"' and SSYF='"+SSYF+"' and LCZT='1' ");
//    String  bindidYS=DBSql.getString("select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"' and SSYF='"+SSYF+"' and LCZT='1' ");
//	String sql="SELECT * from  BO_EU_APMGT_YGPD   WHERE BINDID ='"+BINDID+"' and BUSINESS_TYPE in (select ZBMC  from   BO_EU_TBMBMX)";
//    List<RowMap> dataList = DBSql.getMaps(sql);
//    String  YF=baseUtil.mounthP();
//    if  (dataList != null && dataList.size() > 0) {
//		 for (RowMap rowMap : dataList) {
//			 //明细金额
//			 String DETAILED_AMOUNT=rowMap.getString("DETAILED_AMOUNT");
//			 //指标名称
//			 String zbmc=rowMap.getString("BUSINESS_TYPE");
//			 if(zbmc.equals("商品销售收入")||zbmc.equals("提供服务收入")||zbmc.equals("提供租赁服务收入")||zbmc.equals("出行服务预存收款")||zbmc.equals("代订机票收入")||zbmc.equals("代订火车票收入")||zbmc.equals("代订住宿收入")||zbmc.equals("代订用车收入")||zbmc.equals("代订服务收入")||zbmc.equals("出行服务款")){
//				 zbmc="经营性净到款V5"; 
//			 }
//			 if(zbmc.equals("资本金")||zbmc.equals("资本溢价")){
//				 zbmc="经营性净到款V5"; 
//				 
//			 }
//			//付款
//			 String PAYMENT_UNIT=rowMap.getString("PAYMENT_UNIT");
//  			 if(PAYMENT_UNIT.indexOf("有限合伙")!=-1||zbmc.equals("本年工资")||zbmc.equals("以前年度工资")||zbmc.equals("本年年终奖")||zbmc.equals("以前年度年终奖")||zbmc.equals("奖金及补贴")||zbmc.equals("养老保险")||zbmc.equals("医疗保险")||zbmc.equals("失业保险")||zbmc.equals("工伤保险")||zbmc.equals("工伤保险")||zbmc.equals("生育保险")||zbmc.equals("其他社保")||zbmc.equals("住房公积金")){
//  				 
//  			 }else{
//			 DBSql.update("update   BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where ZBMC='"+zbmc+"' and bindid='"+bindid+"'");
//			 DBSql.update("update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where ZBMC='"+zbmc+"' and bindid='"+bindidYS+"'");
//  			 } 
//  		}
//	}
//     baseUtil.saveAfterZXHX(bindid,"BO_EU_YWXTB_Z"); 
//     baseUtil.saveAfterZXHX(bindidYS,"BO_EU_YS_YWXTB_Z"); 
//	 baseUtil.sumJt();
//	 baseUtil.sumJtYS();
//	 
//	  baseUtil.YSyg(bindid);
//  	  YsBaseUtil.sumYSJt();
//   	  sql=" SELECT * from  BO_EU_YS_YWXTB_M  WHERE ISEND='1' ";
//		    List<RowMap> dataList1 = DBSql.getMaps(sql);
//		    
//		    if  (dataList1 != null && dataList1.size() > 0) {
//				 for (RowMap rowMap1 : dataList1) {
//					 String bid=rowMap1.getString("BINDID"); 
//					 
//					 try {
//						publicBaseUtil.saveAfterZX(bid,"BO_EU_YS_YWXTB_Z");
//					} catch (Exception e) {
//						// TODO Auto-generated catch block
//						e.printStackTrace();
//					}
//				    }
//				 }
//    
    
  }
}