package com.tojoy.apps.fundingplan.job;

import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSAPIException;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;

public class StartProcessPassJob implements IJob {
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
//		
//		    String param = SDK.getJobAPI().getJobParameter(arg0);
//		    System.out.println("流程复活开始执行");
//		    String targetActivityId=DBSql.getString("SELECT ACTIVITYDEFID FROM  WFh_TASK  WHERE PROCESSINSTID='"+param+"' AND CONTROLSTATE='cancel'");
//		    String uid=DBSql.getString("SELECT TARGET FROM  WFh_TASK  WHERE PROCESSINSTID='"+param+"' AND CONTROLSTATE='cancel'");
//		    String targetUID=DBSql.getString("SELECT TARGET FROM  WFh_TASK  WHERE PROCESSINSTID='"+param+"' AND CONTROLSTATE='cancel'");
//		    
//		    TaskInstance taskInstance = SDK.getProcessAPI().reactivateById(param, targetActivityId, false, "admin", targetUID, "测试APi2");    System.out.println("流程复活执行结果->" + taskInstance.getId());
//		
//		
////		SDK.getTaskAPI().setTrash("98c6643e-a165-495e-94fd-1021b5d82654", false);
////		SDK.getProcessAPI().setTrash("b5128667-0118-48f4-becc-2c4771a5b2a7", false);
//		//SDK.getTaskAPI().createUserTaskInstance("b5128667-0118-48f4-becc-2c4771a5b2a7", "98c6643e-a165-495e-94fd-1021b5d82654", "wangxiaojing", "obj_ca66b9bfe97000014577d5d617e01708", "wangxiaojing", "(37.财务稽核)【对公付款与报销】王小静的申请ZF202412270027(付款方:天九共享控股集团有限公司-收款方:北京康老板健康管理有限公司-付款:1200000.00-报销:0.00)");
////    
////		SDK.getTaskAPI().jumpActivity("98c6643e-a165-495e-94fd-1021b5d82654", "wangxiaojing", "obj_ca66b9bfe97000014577d5d617e01708");
//		
////		SDK.getProcessAPI().start(SDK.getProcessAPI().getInstanceById("b5128667-0118-48f4-becc-2c4771a5b2a7"));
//		
//
//		
//		
//		//流程补偿事件
////		
////		String sql="SELECT * from  new_tableBF s,WFH_TASK ck  WHERE s.ID=ck.PROCESSINSTID   AND ck.PROCESSGROUPID in ('obj_02366318e012405bab67e27d997f71fe','obj_eac59c8f7cf24adea90c3261f67fc900','obj_252e7bdab9274165bf770e05fffc01fb','obj_1f0adb20bcb44297a179bf023e64fb00','obj_3c42a436b5f44a28b05d6cf5ac8df81c')  AND s.CONTROLSTATE='active'  ";
////		
////		
////		System.out.println("获取需要终止的审批单:"+sql);
////        List<RowMap> dataList = DBSql.getMaps(sql);
////        if  (dataList != null && dataList.size() > 0) {
////			 for (RowMap rowMap : dataList) {
////				 String processInstId=rowMap.getString("id");
////				 String odg=DBSql.getString("select  count(*)  from  BO_TJ_YC_FKBX_M where bindid='"+processInstId+"' and DJBH in (select SPDH  from  BO_EU_NOEND_PROCESS)");
////				 String  dg=DBSql.getString("select  count(*)  from  BO_EU_APMGT_DGM where bindid='"+processInstId+"' and DOCUMENT_NUMBER in (select SPDH  from  BO_EU_NOEND_PROCESS)");
////				 String  yg=DBSql.getString("select  count(*)  from  BO_EU_APMGT_YGM where bindid='"+processInstId+"' and DOCUMENT_NUMBER in (select SPDH  from  BO_EU_NOEND_PROCESS)");
////				 if(odg.equals("0")&&dg.equals("0")&&yg.equals("0")){
////					 try {
////						 /**
////							 * 通过id流程复活，重新激活已结束的流程实例。
////							 * 
////							 * @param processInstId 流程实例ID
////							 * @param targetActivityId 激活的目标节点，如果指定为null或空串，流程重新执行
////							 * @param isClearHistory 是否清空历史处理过程
////							 * @param uid 操作者，一个合法的AWS账户名
////							 * @param targetUID 如果目标节点是人工任务，需指定任务的参与者
////							 * @param reactivateReason 激活流程的原因
////							 * @return 复活的任务实例对象
////							 * @see ProcessReactivateCompensationListener
////							 * @throws AWSAPIException 系统异常
////							 * @throws BPMNError 业务异常
////							 */
////						 SDK.getProcessAPI().reactivateById(processInstId, "obj_462ac4d64d5a4696ade03d440e5d51f0", false, "liangxuedong", "liangxuedong", "");
////						 
////					} catch (Exception e) {
////						// TODO: handle exception
////						System.out.println("EndprocessPassJob_processInstId:"+processInstId);
////					}
////				 
////				 }
////				 
////			 }
////		}
	}
}