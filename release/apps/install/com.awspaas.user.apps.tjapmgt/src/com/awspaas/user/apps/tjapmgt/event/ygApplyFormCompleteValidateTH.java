package com.awspaas.user.apps.tjapmgt.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.dmn.commons.utils.StringUtil;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.BOQueryAPI;

import java.math.BigDecimal;
import java.util.List;

public class ygApplyFormCompleteValidateTH extends InterruptListener implements InterruptListenerInterface {
    @Override
    public String getDescription() {
        return "员工报销申请经办人提交时，进行流程表单办理前校验";
    }

    @Override
    public String getProvider() {
        return "梁雪冬";
    }

    @Override
    public String getVersion() {
        return "3.0";
    }

    @Override
    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        BO boFkbx = ctx.getBO("BO_EU_APMGT_YGM");
        
        String bindId=ctx.getProcessInstance().getId();
        
       
        if ("冲销".equals(boFkbx.getString("SETTLEMENT_METHOD"))) {
            if (!UtilString.isEmpty(boFkbx.get("PAYMENT_TYPE"))) {
                throw new BPMNError("dgApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
            } else {
            	String sql="SELECT * from  BO_EU_APMGT_YGPD  WHERE bindid='"+bindId+"'";
                List<RowMap> lsDgFkmx = DBSql.getMaps(sql);
                if (lsDgFkmx.size() > 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
                }
            }
        }else{
        	
            //收款账号
            String COLLECTION_ACCOUNT = boFkbx.getString("COLLECTION_ACCOUNT");
            if(COLLECTION_ACCOUNT==null||COLLECTION_ACCOUNT.isEmpty()){
            		throw new BPMNError("收款账号不能为空！");	
            }
        }
        String strFkdwPk = boFkbx.getString("PAYMENT_UNIT_PK");
      		String sql="SELECT * from  BO_EU_APMGT_YGRD  WHERE bindid='"+bindId+"'";
              List<RowMap> dataList = DBSql.getMaps(sql);
              if  (dataList != null && dataList.size() > 0) {
      			 for (RowMap rowMap : dataList) {
      				 
      				 String strHsbmNm = rowMap.getString("ACCOUNT_DEPARTMENT");
      	                String strHsbmPk = rowMap.getString("ACCOUNT_DEPARTMENT_PK");
      	                String strHsbmCkSql = "select COUNT(UNIFIED_CD) AS BM_CNT from BO_TJ_TJFRBM_DA where CLOSED=0 and UNIFIED_CD='"
      	                        + strHsbmPk + "' and PK_ORG='" + strFkdwPk + "'";
      	                int iCkCnt = DBSql.getInt(strHsbmCkSql, "BM_CNT");
      	                if (iCkCnt == 0) {
      	                    throw new BPMNError("dgApplyFormCompleteValidate03", "核算部门" + strHsbmNm + "与付款单位不匹配，请修改后再提交！");
      	                }
      				 String BUSINESS_TYPE=rowMap.getString("BUSINESS_TYPE");
      				  String BUSINESS_TYPE_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_NM='"+BUSINESS_TYPE+"'";
      	                int BUSINESS_TYPE_iCkCnt = DBSql.getInt(BUSINESS_TYPE_Sql, "BM_CNT");
      	                if (BUSINESS_TYPE_iCkCnt == 0) {
      	                    throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
      	                }
      				 String BUSINESS_TYPE_PK=rowMap.getString("BUSINESS_TYPE_PK");
      				  String BUSINESS_TYPE_PK_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_PK='"+BUSINESS_TYPE_PK+"'";
      	                int BUSINESS_TYPE_PK_iCkCnt = DBSql.getInt(BUSINESS_TYPE_PK_Sql, "BM_CNT");
      	                if (BUSINESS_TYPE_PK_iCkCnt == 0) {
      	                	 throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
      	                }
      			   
      				 
      			 }
      		}
              
              
              sql="SELECT * from  BO_EU_APMGT_YGPD  WHERE bindid='"+bindId+"'";
              dataList = DBSql.getMaps(sql);
             if  (dataList != null && dataList.size() > 0) {
             	for (RowMap rowMap : dataList) {
             		
             		
             		String BUSINESS_TYPE=rowMap.getString("BUSINESS_TYPE");
             		String BUSINESS_TYPE_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_NM='"+BUSINESS_TYPE+"'";
             		int BUSINESS_TYPE_iCkCnt = DBSql.getInt(BUSINESS_TYPE_Sql, "BM_CNT");
             		if (BUSINESS_TYPE_iCkCnt == 0) {
             			throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
             		}
             		String BUSINESS_TYPE_PK=rowMap.getString("BUSINESS_TYPE_PK");
             		String BUSINESS_TYPE_PK_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_PK='"+BUSINESS_TYPE_PK+"'";
             		int BUSINESS_TYPE_PK_iCkCnt = DBSql.getInt(BUSINESS_TYPE_PK_Sql, "BM_CNT");
             		if (BUSINESS_TYPE_PK_iCkCnt == 0) {
             			throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
             		}
             		
             		
             	}
             }
        
             //合同支付 1:是 0：否
             String HTZF = boFkbx.getString("SFHTZF");
        //获取对公付款主表合同单ID
        String strHtsqId = boFkbx.getString("CONTRACT_APPLY_ID");
        if(strHtsqId==null||strHtsqId.isEmpty()){
        	if(HTZF.equals("是")){
        		throw new BPMNError("关联合同有误，请重新关联后提交！");	
        	}else{
        	return true;
        	}
        }
   
        //根据合同ID获取合同申请表
        BO boHtsq = SDK.getBOAPI().query("BO_TJ_HTSQJL").addQuery("ID=", strHtsqId).detail();
        //是否开口 0：否  1：是
        String IS_KAIKOU= "";
        //二合一：0 历史单据：1
        String state="";
        
        if(boHtsq != null){
        	IS_KAIKOU=boHtsq.getString("IS_KAIKOU");
        	state="1";	
        }else{
        	boHtsq = (BO)((BOQueryAPI)SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").addQuery("ID=", strHtsqId)).detail();
        	 if(boHtsq != null){
        		 IS_KAIKOU=boHtsq.getString("IS_KAIKOU");
        		 state="0";
        	 }
        }
        
        
        String bindid=boHtsq.getString("BINDID");
        //审核单位PK
        String REV_COMP_PK=boHtsq.getString("REV_COMP_PK");
        
        //付款单位pk
        String PAYMENT_UNIT_PK = boFkbx.getString("PAYMENT_UNIT_PK");
        if(dm.jdbc.util.StringUtil.isEmpty(HTZF)){
        	HTZF="否";
        			
        }
        
   
        

//        if ("冲销".equals(boFkbx.getString("SETTLEMENT_METHOD"))) {
//            if (!UtilString.isEmpty(boFkbx.get("PAYMENT_TYPE"))) {
//                throw new BPMNError("ygApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
//            } else {
//                List<BO> lsYgFkmx = ctx.getBOQuery("BO_EU_APMGT_YGPD").list();
//                if (lsYgFkmx.size() > 0) {
//                    throw new BPMNError("ygApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
//                }
//            }
//        }
//        
        
        
        
        
      //结算方式
        String strJslx = boFkbx.getString("SETTLEMENT_METHOD");
        
        if(state.equals("0")&&HTZF.equals("是")){
        	
        	String  sqlCUST_CODE=DBSql.getString("select count(*)  from   BO_EU_TJHTGLS_QSF  where  bindid='"+bindid+"'  and  CUST_CODE='"+PAYMENT_UNIT_PK+"'");
        	
        	System.out.println("com.awspaas.user.apps.tjapmgt.event.ygApplyFormCompleteValidateTH_sqlCUST_CODE:"+sqlCUST_CODE);
        	if(!REV_COMP_PK.equals(PAYMENT_UNIT_PK)&&sqlCUST_CODE.equals("0")&&HTZF.equals("是")){
        		 throw new BPMNError("付款单位与合同签署方不符！"); 
        	}
            if (!"冲销".equals(strJslx)&&state.equals("0")&&HTZF.equals("是")) {
            	//收款单位
                 String	PAYEE_PK=boFkbx.getString("PAYEE_CARD");
            	 String  sqlPAYEE="select  COUNT(*)  from  BO_EU_TJHTGLS_QSF  where CUST_CODE='"+PAYEE_PK+"'  and bindid='"+boHtsq.getString("BINDID")+"'";
            	 System.out.println("com.awspaas.user.apps.tjapmgt.event.ygApplyFormCompleteValidateTH_sqlPAYEE:"+sqlPAYEE);
                 String  stateo=DBSql.getString(sqlPAYEE);
                 
                 
                 String fklz=DBSql.getString("select  count(1) from  BO_EU_APMGT_YGPD where BUSINESS_TYPE like '%离职补偿%' and bindid='"+bindId+"' ");
                 String cxlz=DBSql.getString("select  count(1) from  BO_EU_APMGT_YGRD where BUSINESS_TYPE like '%离职补偿%' and bindid='"+bindId+"' ");
                 
                 if((!fklz.equals("0")||!cxlz.equals("0"))&&stateo.equals("0")){
                	 throw new BPMNError("PayeeError", "收款单位与合同签署方不符！"); 
                 }
               
            }
        }

        if (!UtilString.isEmpty(boFkbx.get("REMARKS"))) {
            String strSy = boFkbx.getString("REMARKS");
            String strMgzfSql = "select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0";
            List<RowMap> lsMgzf = DBSql.getMaps(strMgzfSql, new Object[]{});
            String strMgzfMsg = "";
            for (RowMap rmMgzf : lsMgzf) {
                String strMgzf = rmMgzf.getString("MINGANWZ");
                if (strSy.indexOf(strMgzf) != -1) {
                    strMgzfMsg = strMgzfMsg + strMgzf;
                    strMgzfMsg = strMgzfMsg + "、";
                }
            }
            if (strMgzfMsg.length() > 0) {
                strMgzfMsg = strMgzfMsg.substring(0, strMgzfMsg.length() - 1);
                strMgzfMsg = "备注字段包含“" + strMgzfMsg + "”等敏感文字，删除后再提交！";
                throw new BPMNError("ygApplyFormCompleteValidate01", strMgzfMsg);
            }
        }

        if ("1".equals(boFkbx.get("YGGZJF"))) {
            String strYgbh = boFkbx.getString("PAYEE_NO");
            String strGzjfSql = "select * from BO_EU_RYFL_EDSY where EDSY_FLD2='" + strYgbh + "'";
            RowMap rmGzjf = DBSql.getMap(strGzjfSql, new Object[]{});
            if (rmGzjf != null) {
                BigDecimal bdSqed = new BigDecimal(boFkbx.getString("TOTAL_PAYMENT")); // 付款金额合计
                BigDecimal bdFfed = new BigDecimal(rmGzjf.getString("EDSY_FLD3")); // 发放额度
                BigDecimal bdZyed = new BigDecimal(rmGzjf.getString("EDSY_FLD4")); // 占用额度
                BigDecimal bdKyed = bdFfed.subtract(bdZyed); // 可用额度
                
                         
                double  TOTAL_PAYMENT=Double.parseDouble(boFkbx.getString("TOTAL_PAYMENT"));// 付款金额合计
                double  EDSY_FLD3=Double.parseDouble(rmGzjf.getString("EDSY_FLD3"));// 发放额度
                double  EDSY_FLD4=Double.parseDouble(rmGzjf.getString("EDSY_FLD4"));// 占用额度
                double  EDSY_FLD6=Double.parseDouble(rmGzjf.getString("EDSY_FLD6"));// 余额
                double  EDSY_FLD8=EDSY_FLD3-TOTAL_PAYMENT-EDSY_FLD4;//本次申请额度
                if (EDSY_FLD8<0) {
                    String strMsg = "工作经费申请额度为" + bdSqed + ",超出剩余可用额度" + EDSY_FLD6 + ",请修改付款金额或工作经费字段后再提交！";
                    throw new BPMNError("ygApplyFormCompleteValidate02", strMsg);
                }
            } else {
                throw new BPMNError("ygApplyFormCompleteValidate02", "您没有可用的工作经费额度，工作经费字段不能选是！");
            }
        }

        //合同单号
        String strHtbh = boFkbx.getString("CONTRACT_NUMBER");
        //合同金额 
        BigDecimal bdHtamt = new BigDecimal(boFkbx.getString("CONTRACT_AMOUNT"));
        
        if(HTZF.equals("是")) {
            // 合同金额校验
        	
        	 String htSql="select distinct CON_CATEGORY from BO_TJ_HTSQJL where MA_CON_NO='" + strHtbh + "' or CON_NO='" + strHtbh + "' ";
             String CON_CATEGORY = DBSql.getString(htSql);
             if(!"1".equals(CON_CATEGORY)) {
                 if (!"冲销".equals(strJslx) && "1".equals(boFkbx.getString("PAYMENT_TYPE"))) {
                     String strJehjSql = "SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
                             " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
                             " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                             " WHERE M.BINDID = P.ID" +
                             " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' ) " +
                             " AND M.HTDH = '" + strHtbh + "'" +
                             " GROUP BY M.HTDH" +
                             " UNION ALL" +
                             " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                             " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                             " WHERE M.BINDID = P.ID" +  
                             " AND ( P.CONTROLSTATE = 'active'  ) " +
                             " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                             " GROUP BY M.CONTRACT_NUMBER )";
                     String strJehjSqlYG = 
                    		 " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                    		 " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
                    		 " WHERE M.BINDID = P.ID" +  
                    		 " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end') " +
                    		 " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                    		 " AND M.BINDID <> '" + bindId + "'" +
                    		 " GROUP BY M.CONTRACT_NUMBER ";
//                     String strJehjSql = "SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
//                    		 " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
//                    		 " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
//                    		 " WHERE M.BINDID = P.ID" +
//                    		 " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' ) AND M.PROCESSDEFID='obj_fd6a8933299e4d4481e7dbd75ed0dadc' " +
//                    		 " AND M.HTDH = '" + strHtbh + "'" +
//                    		 " GROUP BY M.HTDH" +
//                    		 " UNION ALL" +
//                    		 " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
//                    		 " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
//                    		 " WHERE M.BINDID = P.ID" +  
//                    		 " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' ) AND M.PROCESSDEFID  in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9') " +
//                    		 " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
//                    		 " GROUP BY M.CONTRACT_NUMBER )";
                     String strJehj = DBSql.getString(strJehjSql);
                     String strJehjYG = DBSql.getString(strJehjSqlYG);
                     
                     BigDecimal bdFkmx = new BigDecimal("0");
//                     System.out.println("com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidate_strJehj:"+strJehj);
           if(strJehj==null||strJehj.isEmpty()){
        	   bdFkmx=new BigDecimal("0");
           }else{
        	   
        	   bdFkmx = new BigDecimal(strJehj);
           }
           
           
           
//           System.out.println("com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidate_bdFkmx:"+bdFkmx);
//           System.out.println("com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidate_IS_KAIKOU:"+IS_KAIKOU);
//           System.out.println("com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidate_bdHtamt:"+bdHtamt);
           bdFkmx=bdFkmx.add( new BigDecimal(boFkbx.getString("TOTAL_PAYMENT")));
           if(strJehjYG==null||strJehjYG.isEmpty()){
           	//   bdFkmx=new BigDecimal("0");
              }else{
           	   
           	   bdFkmx=bdFkmx.add( new BigDecimal(strJehjYG));
              }
           
            if("0".equals(IS_KAIKOU)){
            	//如果不是是开口合同并且是历史单据校验金额
            	  if (bdHtamt.compareTo(bdFkmx) < 0) {throw new BPMNError("dgApplyFormCompleteValidate02", "付款金额合计超过合同金额，请确认并修改后再提交！");}
            }
            
//            if(state.equals("0")&&IS_KAIKOU.equals("0")){    
//            	//二合一不管开不开口都校验资金计划 
//            if (bdHtamt.compareTo(bdFkmx) < 0) {
//                throw new BPMNError("dgApplyFormCompleteValidate02", "付款金额合计超过合同金额，请确认并修改后再提交！");
//            	      }
//                    }
                
              }
            }
        }
        
//        List<BO> lsYgBx = ctx.getBOQuery("BO_EU_APMGT_YGRD").list();
//        if (lsYgBx.size() > 0) {
//            String strFkdwPk = boFkbx.getString("PAYMENT_UNIT_PK");
//            for (BO boYgBx : lsYgBx) {
//                String strHsbmNm = boYgBx.getString("ACCOUNT_DEPARTMENT");
//                String strHsbmPk = boYgBx.getString("ACCOUNT_DEPARTMENT_PK");
//                String strHsbmCkSql = "select COUNT(UNIFIED_CD) AS BM_CNT from BO_TJ_TJFRBM_DA where CLOSED=0 and UNIFIED_CD='"
//                        + strHsbmPk + "' and PK_ORG='" + strFkdwPk + "'";
//                int iCkCnt = DBSql.getInt(strHsbmCkSql, "BM_CNT");
//                if (iCkCnt == 0) {
//                    throw new BPMNError("ygApplyFormCompleteValidate03", "核算部门" + strHsbmNm + "与付款单位不匹配，请修改后再提交！");
//                }
//            }
//        }

        String TOTAL_PAYMENT=  boFkbx.getString("TOTAL_PAYMENT"); 
        if(!strJslx.equals("冲销")&&(TOTAL_PAYMENT.isEmpty()||TOTAL_PAYMENT.equals("0"))){
       	 throw new BPMNError("无付款金额！");
        }
      
       // DBSql.update("update BO_EU_APMGT_YGM set PAYMENT_ACCOUNT=''  where  bindid='"+bindId+"'");
//        String PAYMENT_UNIT_PK=boFkbx.getString("PAYMENT_UNIT_PK");
        //工作经费
        String YGGZJF=boFkbx.getString("YGGZJF");
        //用途
        String PURPOSE_PK=DBSql.getString("select   count(1)  from BO_EU_APMGT_YGPD    where  PURPOSE_PK= 'YT-LC040408-01'  and  bindid='"+bindId+"'");
        if(!PURPOSE_PK.equals("0")&&YGGZJF.equals("1")){
         	 throw new BPMNError("选择工作经费时不能选择此类用途！");
        }
        
        String PAYMENT_ACCOUNT=SDK.getRuleAPI().executeAtScript("@sqlValue(select ACCTNO from  BO_TJ_TJFRDW_DA  where  DEF='Y'  and UNIFIED_CD='"+PAYMENT_UNIT_PK+"')");
        DBSql.update("update BO_EU_APMGT_YGM  set PAYMENT_ACCOUNT='"+PAYMENT_ACCOUNT+"' where  bindid='"+bindId+"'");
        
        
        
        return true;
    }
}
