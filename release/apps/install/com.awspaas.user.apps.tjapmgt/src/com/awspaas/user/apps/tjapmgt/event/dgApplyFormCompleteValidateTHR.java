package com.awspaas.user.apps.tjapmgt.event;

import java.math.BigDecimal;
import java.util.List;

import org.apache.commons.lang3.math.NumberUtils;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.formfile.model.delegate.FormFile;
import com.actionsoft.bpms.server.fs.DCContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.BOQueryAPI;
import com.alibaba.fastjson.JSONObject;
import com.awspaas.user.apps.tjapmgt.util.publicBaseUtil;

public class dgApplyFormCompleteValidateTHR extends InterruptListener implements InterruptListenerInterface {
    @Override
    public String getDescription() {
        return "对公付款申请经办人提交时，进行流程表单办理前校验";
    }

    @Override
    public String getProvider() {
        return "梁雪冬";
    }

    @Override
    public String getVersion() {
        return "4.0";
    }

    @Override
    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        System.out.println("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH:对公付款申请经办人提交时，进行流程表单办理前校验！");
        BO boFkbx = ctx.getBO("BO_EU_APMGT_DGM");
        //1:收票   2:退票
        String  REIMBURSEMENT_TYPE=boFkbx.getString("REIMBURSEMENT_TYPE");
        //报销合计
        String  TOTAL_REIMBURSEMENT=boFkbx.getString("TOTAL_REIMBURSEMENT");
        //付款单位
        String  PAYMENT_UNIT=boFkbx.getString("PAYMENT_UNIT");
        //收款单位
        String  PAYEE=boFkbx.getString("PAYEE");
        
        double  TOTAL=NumberUtils.toDouble(TOTAL_REIMBURSEMENT,0.0);
        double  fpTOTAL=0.0;
        
        
        // 附件
        List<FormFile> lsFF = SDK.getBOAPI().getFiles(boFkbx.getId(), "FP");
        if (lsFF.size() > 0) {
            for (int m = 0; m < lsFF.size(); m++) {
                FormFile iform = lsFF.get(m);
                DCContext dccFile = SDK.getBOAPI().getFileDCContext(iform);
                String getDownloadURL="http://bpm.tjos.com:8088/r"+dccFile.getDownloadURL().substring(1);
                getDownloadURL=getDownloadURL.replace("sid=null", "sid="+ctx.getUserContext().getSessionId());
               String  fpAmount= publicBaseUtil.fpAmount(getDownloadURL);
               JSONObject rootObj = JSONObject.parseObject(fpAmount);
		        JSONObject dataObj = rootObj.getJSONObject("data");
		        String FPID = dataObj.getString("fphm");
		        
		        String cyjg = dataObj.getString("cyjg");
		        System.out.println("cyjg11111111111111111111111111111111111111111111111:"+cyjg);
		        String fpje1 = dataObj.getString("fpje");
		        //付款方
		        String gmfmc = dataObj.getString("gmfmc");
		        String gmfsbh = dataObj.getString("gmfsbh");
		        //收款方
		        String xhfmc = dataObj.getString("xhfmc");
		        String xhfsbh = dataObj.getString("xhfsbh");
		        
		        //备注
		        String bz = dataObj.getString("bz");
		        
		        if(cyjg.equals("0001")){
		        	if(REIMBURSEMENT_TYPE.equals("1")){
		        		if(!publicBaseUtil.NumberCheck(fpje1)){
		        			throw new BPMNError("收票时不能是红字发票!");	
		        		}
		        	}
		        	if(REIMBURSEMENT_TYPE.equals("2")){
		        		if(publicBaseUtil.NumberCheck(fpje1)){
		        			throw new BPMNError("退票时只能上传红字发票!");	
		        		}
		        	}
		        	
		        	if(!gmfmc.equals(PAYMENT_UNIT)){
		        		
		        		throw new BPMNError("付款单位与发票不符！");	
		        	}
		        	
		        	if(!xhfmc.equals(PAYEE)){
		        		
		        		throw new BPMNError("收款单位与发票不符!");	
		        	}
		        	
		        	
//		        	 try {
//		                 // 1. 转换为整数 (如果是小数，使用 Double.parseDouble)
//		        		 Double num1 = Double.parseDouble(TOTAL_REIMBURSEMENT);
//		        		 Double num2 = Double.parseDouble(fpje1);
//
//		                 // 2. 进行数值比较
//		                 if (num1 < num2) {
//		                     
//		                 }
//		             } catch (NumberFormatException e) {
//		            	 throw new BPMNError("报销金额合计必须小于等于发票金额合计!");	
//		             }
		        	
		        	fpTOTAL=fpTOTAL+NumberUtils.toDouble(fpje1,0.0);
			           BO boSjfkjl = new BO();
				        boSjfkjl.set("FPID", FPID);
				        boSjfkjl.set("FPJE", fpje1);
				        boSjfkjl.set("PAYMENT_UNIT", gmfmc);
				        boSjfkjl.set("PAYMENT_UNIT_ID", gmfsbh);
				        boSjfkjl.set("PAYEE", xhfmc);
				        boSjfkjl.set("PAYEE_ID", xhfsbh);
				        boSjfkjl.set("BZ", bz);
				        SDK.getBOAPI().createDataBO("BO_EU_FPTZ", boSjfkjl, ctx.getUserContext());
		        }else{
		        	
		        	String  ts=DBSql.getString("select  SM  from  BO_EU_FPTS  where FHM='"+cyjg+"'");
		        	throw new BPMNError(ts);	
		        }
		        
            }
        }
        
        if(TOTAL>fpTOTAL){
        	throw new BPMNError("冲销金额合计>发票金额合计，请检查冲销明细以及是否少传了发票。");	
        }
        
        
        //结算方式
        String strJslx = boFkbx.getString("SETTLEMENT_METHOD");
        String bindId =ctx.getProcessInstance().getId();
        if ("冲销".equals(strJslx)) {
            if (!UtilString.isEmpty(boFkbx.get("PAYMENT_TYPE"))) {
                throw new BPMNError("dgApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
            } else {
            	 String  cxsql="SELECT * from  BO_EU_APMGT_DGPD  WHERE bindid='"+bindId+"'";
                List<RowMap> lsDgFkmx = DBSql.getMaps(cxsql);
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
        
    System.out.println("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH:准备校验核算部门！");
        
        String strFkdwPk = boFkbx.getString("PAYMENT_UNIT_PK");
		String sql="SELECT * from  BO_EU_APMGT_DGRD  WHERE bindid='"+bindId+"'";
	    System.out.println("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——sql:"+sql);
        List<RowMap> dataList = DBSql.getMaps(sql);
        if  (dataList != null && dataList.size() > 0) {
			 for (RowMap rowMap : dataList) {
				 
				 String strHsbmNm = rowMap.getString("ACCOUNT_DEPARTMENT");
	                String strHsbmPk = rowMap.getString("ACCOUNT_DEPARTMENT_PK");
	                String strHsbmCkSql = "select COUNT(UNIFIED_CD) AS BM_CNT from BO_TJ_TJFRBM_DA where CLOSED=0 and UNIFIED_CD='"
	                        + strHsbmPk + "' and PK_ORG='" + strFkdwPk + "'";
	                System.out.println("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——strHsbmCkSql:"+strHsbmCkSql);
	                int iCkCnt = DBSql.getInt(strHsbmCkSql, "BM_CNT");
	                if (iCkCnt == 0) {
	                    throw new BPMNError("dgApplyFormCompleteValidate03", "核算部门" + strHsbmNm + "与付款单位不匹配，请修改后再提交！");
	                }
				 String BUSINESS_TYPE=rowMap.getString("BUSINESS_TYPE");
				  String BUSINESS_TYPE_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_NM='"+BUSINESS_TYPE+"'";
	               
	                System.out.println("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——BUSINESS_TYPE_Sql:"+BUSINESS_TYPE_Sql);
				  int BUSINESS_TYPE_iCkCnt = DBSql.getInt(BUSINESS_TYPE_Sql, "BM_CNT");
	                if (BUSINESS_TYPE_iCkCnt == 0) {
	                    throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
	                }
				 String BUSINESS_TYPE_PK=rowMap.getString("BUSINESS_TYPE_PK");
				  String BUSINESS_TYPE_PK_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_PK='"+BUSINESS_TYPE_PK+"'";
				  System.out.println("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——BUSINESS_TYPE_PK_Sql:"+BUSINESS_TYPE_PK_Sql);
	                int BUSINESS_TYPE_PK_iCkCnt = DBSql.getInt(BUSINESS_TYPE_PK_Sql, "BM_CNT");
	                if (BUSINESS_TYPE_PK_iCkCnt == 0) {
	                	 throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
	                }
			   
				 
			 }
		}
        
        
        sql="SELECT * from  BO_EU_APMGT_DGPD  WHERE bindid='"+bindId+"'";
        System.out.println("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——sql付款:"+sql);

         dataList = DBSql.getMaps(sql);
        if  (dataList != null && dataList.size() > 0) {
        	for (RowMap rowMap : dataList) {
        		
        		String BUSINESS_TYPE=rowMap.getString("BUSINESS_TYPE");
        		String BUSINESS_TYPE_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_NM='"+BUSINESS_TYPE+"'";
                System.out.println("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——BUSINESS_TYPE_Sql付款:"+BUSINESS_TYPE_Sql);

        		int BUSINESS_TYPE_iCkCnt = DBSql.getInt(BUSINESS_TYPE_Sql, "BM_CNT");
        		if (BUSINESS_TYPE_iCkCnt == 0) {
        			throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
        		}
        		String BUSINESS_TYPE_PK=rowMap.getString("BUSINESS_TYPE_PK");
        		String BUSINESS_TYPE_PK_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_PK='"+BUSINESS_TYPE_PK+"'";
        		
                System.out.println("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——BUSINESS_TYPE_PK_Sql付款:"+BUSINESS_TYPE_PK_Sql);

        		int BUSINESS_TYPE_PK_iCkCnt = DBSql.getInt(BUSINESS_TYPE_PK_Sql, "BM_CNT");
        		if (BUSINESS_TYPE_PK_iCkCnt == 0) {
        			throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
        		}
        		
        		
        	}
        }
        
        //经办人部门全路径 
        String OPERATOR_DEPARTMENT = boFkbx.getString("OPERATOR_DEPARTMENT");
        //付款单位pk
        String PAYMENT_UNIT_PK = boFkbx.getString("PAYMENT_UNIT_PK");
//        //付款单位
//        String PAYMENT_UNIT = boFkbx.getString("PAYMENT_UNIT");
        //合同号
        String CONTRACT_NUMBER = boFkbx.getString("CONTRACT_NUMBER");
        
       
        String DGPD=DBSql.getString("select count(*) from BO_EU_APMGT_DGPD  where  bindId='"+bindId+"' ");
        String APMGT=DBSql.getString("select count(*) from BO_EU_APMGT_DGPD  where  bindId='"+bindId+"' AND  BUSINESS_TYPE_PK IN('LC040508','LC040519','LC040520','LC040521','LC040504','LC040503','LC040502','LC040518','LC040501','LC160106','LC040514','LC040512','LC040511','LC040507','LC040513','LC040517','LC040515','LC150102')  ");
        
        //合同支付 1:是 0：否
        String HTZF = boFkbx.getString("HTZF");
        if(HTZF.equals("是")){
        if(CONTRACT_NUMBER==null||CONTRACT_NUMBER.isEmpty()){
        	if(DGPD.equals("0")||APMGT.equals("0")){
        		throw new BPMNError("请选择合同号！");	
        	}
        }
       }   
        
        String sqljy="select count(*) from BO_TJ_TJFRDW_DA  where  UNIFIED_CD='"+PAYMENT_UNIT_PK+"' "; 
       
        if(OPERATOR_DEPARTMENT.indexOf("企服总部")>-1||OPERATOR_DEPARTMENT.indexOf("平台集团")>-1||OPERATOR_DEPARTMENT.indexOf("网科集团")>-1){
        	sqljy=sqljy+" and UNIFIED_CD in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where JTNM ='企服总部' or JTNM ='平台集团'  or JTNM ='网科集团'  or JTNM ='开发集团' or JTNM ='孵化集团' )";
    	}else{
    		sqljy=sqljy+" and UNIFIED_CD in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where JTNM <>'企服总部' and JTNM <>'平台集团'  and JTNM <>'网科集团' and  JTNM <>'开发集团' and JTNM <>'孵化集团'  )";
    	}
    	
        String  sate=DBSql.getString(sqljy);
        if(sate.equals("0")){
        	throw new BPMNError("当前经办人无该法人单位使用权限！");	
        }
    	

        //获取对公付款主表合同单ID
        String strHtsqId = boFkbx.getString("CONTRACT_APPLY_ID");
        if(strHtsqId==null||strHtsqId.isEmpty()){
        	return true;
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
        
        
        
        if(state.equals("0")&&HTZF.equals("是")){
        	
        	String  sqlCUST_CODE=DBSql.getString("select count(*)  from   BO_EU_TJHTGLS_QSF  where  bindid='"+bindid+"'  and  CUST_CODE='"+PAYMENT_UNIT_PK+"'");
        	 String  sqlPAYEE="select  COUNT(*)  from  BO_EU_TJHTGLS_ZFP  where PAYEE_PK='"+PAYMENT_UNIT_PK+"'  and bindid='"+bindid+"'";
             String  stateo=DBSql.getString(sqlPAYEE);
             
             
        	if(!REV_COMP_PK.equals(PAYMENT_UNIT_PK)&&sqlCUST_CODE.equals("0")&&stateo.equals("0")){
        		 throw new BPMNError("付款单位与合同签署方不符！"); 
        	}
        }
        //合同金额 
        BigDecimal bdHtamt = new BigDecimal(boFkbx.getString("CONTRACT_AMOUNT"));
    
        //合同单号
        String strHtbh = boFkbx.getString("CONTRACT_NUMBER");
        if (!"冲销".equals(strJslx)&&state.equals("0")&&HTZF.equals("是")) {
        	//收款单位
             String	PAYEE_PK=boFkbx.getString("PAYEE_PK");
        	 String  sqlPAYEE="select  COUNT(*)  from  BO_EU_TJHTGLS_QSF  where CUST_CODE='"+PAYEE_PK+"'  and bindid='"+bindid+"'";
             String  stateo=DBSql.getString(sqlPAYEE);
             
        	 String  sqlPAYEE2="select  COUNT(*)  from  BO_EU_TJHTGLS_ZFP  where PAYEE_PK='"+PAYEE_PK+"'  and bindid='"+bindid+"'";
             String  stateo2=DBSql.getString(sqlPAYEE2);
             if(stateo.equals("0")&&stateo2.equals("0")){
            	 throw new BPMNError("PayeeError", "收款单位与合同资金不符！"); 
             }
        }
        
        
        

    
        
        
        
    
//        List<BO> lsYgBx = ctx.getBOQuery("BO_EU_APMGT_DGRD").list();
//        if (lsYgBx.size() > 0) {
//            String strFkdwPk = boFkbx.getString("PAYMENT_UNIT_PK");
//            for (BO boYgBx : lsYgBx) {
//                String strHsbmNm = boYgBx.getString("ACCOUNT_DEPARTMENT");
//                String strHsbmPk = boYgBx.getString("ACCOUNT_DEPARTMENT_PK");
//                String strHsbmCkSql = "select COUNT(UNIFIED_CD) AS BM_CNT from BO_TJ_TJFRBM_DA where CLOSED=0 and UNIFIED_CD='"
//                        + strHsbmPk + "' and PK_ORG='" + strFkdwPk + "'";
//                int iCkCnt = DBSql.getInt(strHsbmCkSql, "BM_CNT");
//                if (iCkCnt == 0) {
//                    throw new BPMNError("dgApplyFormCompleteValidate03", "核算部门" + strHsbmNm + "与付款单位不匹配，请修改后再提交！");
//                }
//            }
//        }

        if ("冲销".equals(strJslx)) {
            if (!UtilString.isEmpty(boFkbx.get("PAYMENT_TYPE"))) {
                throw new BPMNError("dgApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
            } else {
                List<BO> lsDgFkmx = ctx.getBOQuery("BO_EU_APMGT_DGPD").list();
                if (lsDgFkmx.size() > 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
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
                throw new BPMNError("dgApplyFormCompleteValidate01", strMgzfMsg);
            }
        }
        
        if ("1".equals(boFkbx.get("YGGZJF"))) {
            String strYgbh = boFkbx.getString("OPERATOR_NO");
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
                double  EDSY_FLD7=EDSY_FLD4+TOTAL_PAYMENT;//本次累加占用
                double  EDSY_FLD8=EDSY_FLD3-TOTAL_PAYMENT-EDSY_FLD4;//本次申请额度
//                DBSql.update("update  BO_EU_RYFL_EDSY  set  EDSY_FLD4='"+EDSY_FLD7+"'   where EDSY_FLD2='" + strYgbh + "'");
                if (EDSY_FLD8 < 0) {
                    String strMsg = "工作经费申请额度为" + bdSqed + ",超出剩余可用额度" + bdKyed + ",请修改付款金额或工作经费字段后再提交！";
                    throw new BPMNError("dgApplyFormCompleteValidate02", strMsg);
                }
            } else {
                throw new BPMNError("dgApplyFormCompleteValidate02", "您没有可用的工作经费额度，工作经费字段不能选是！");
            }

           
           
           
            
        } else {
            // 合同金额校验
        	
        	 String htSql="select distinct CON_CATEGORY from VIEW_EU_TJHTGLP_SPD where MA_CON_NO='" + strHtbh + "' or CON_NO='" + strHtbh + "' ";
             String CON_CATEGORY = DBSql.getString(htSql);
             if(!"1".equals(CON_CATEGORY)) {
                 if (!"冲销".equals(strJslx) && "1".equals(boFkbx.getString("PAYMENT_TYPE"))) {
                     String strJehjSql = "SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
                             " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
                             " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                             " WHERE M.BINDID = P.ID" +
                             " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' )" +
                             " AND M.HTDH = '" + strHtbh + "'" +
                             " GROUP BY M.HTDH" +
                             " UNION ALL" +
                             " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                             " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                             " WHERE M.BINDID = P.ID" +  
                             " AND ( P.CONTROLSTATE = 'active'  ) " +
                             " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                             " AND M.BINDID <> '" + bindId + "'" +
                             " GROUP BY M.CONTRACT_NUMBER )";
                     String strJehjSqlYG =
                    		 " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                    		 " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
                    		 " WHERE M.BINDID = P.ID" +  
                    		 " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' ) " +
                    		 " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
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
           
           
           if(strJehjYG==null||strJehjYG.isEmpty()){
        	//   bdFkmx=new BigDecimal("0");
           }else{
        	   
        	   bdFkmx=bdFkmx.add( new BigDecimal(strJehjYG));
           }
           
           System.out.println("com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidate_strJehjSql:"+strJehjSql);
           System.out.println("com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidate_strJehj:"+strJehj);
           System.out.println("com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidate_strJehjYG:"+strJehjYG);
           System.out.println("com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidate_bdHtamt:"+bdHtamt);
           bdFkmx=bdFkmx.add( new BigDecimal(boFkbx.getString("TOTAL_PAYMENT")));
         
           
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

//        List<BO> lsYgBx = ctx.getBOQuery("BO_EU_APMGT_DGRD").list();
//        if (lsYgBx.size() > 0) {
//            String strFkdwPk = boFkbx.getString("PAYMENT_UNIT_PK");
//            for (BO boYgBx : lsYgBx) {
//                String strHsbmNm = boYgBx.getString("ACCOUNT_DEPARTMENT");
//                String strHsbmPk = boYgBx.getString("ACCOUNT_DEPARTMENT_PK");
//                String strHsbmCkSql = "select COUNT(UNIFIED_CD) AS BM_CNT from BO_TJ_TJFRBM_DA where CLOSED=0 and UNIFIED_CD='"
//                        + strHsbmPk + "' and PK_ORG='" + strFkdwPk + "'";
//                int iCkCnt = DBSql.getInt(strHsbmCkSql, "BM_CNT");
//                if (iCkCnt == 0) {
//                    throw new BPMNError("dgApplyFormCompleteValidate03", "核算部门" + strHsbmNm + "与付款单位不匹配，请修改后再提交！");
//                }
//            }
//        }
//

     String TOTAL_PAYMENT=  boFkbx.getString("TOTAL_PAYMENT"); 
     if(!strJslx.equals("冲销")&&(TOTAL_PAYMENT.isEmpty()||TOTAL_PAYMENT.equals("0"))){
    	 throw new BPMNError("无付款金额！");
     }
   
     String PAYMENT_ACCOUNT=SDK.getRuleAPI().executeAtScript("@sqlValue(select ACCTNO from  BO_TJ_TJFRDW_DA  where  DEF='Y'  and UNIFIED_CD='"+PAYMENT_UNIT_PK+"')");
     DBSql.update("update BO_EU_APMGT_DGM  set PAYMENT_ACCOUNT='"+PAYMENT_ACCOUNT+"' where  bindid='"+bindId+"'");
     PAYMENT_UNIT=DBSql.getString("select  DEPARTMENTNAME  from  BO_TJ_TJFRDW_DA  where  UNIFIED_CD='"+PAYMENT_UNIT_PK+"'");
     DBSql.update("update BO_EU_APMGT_DGM  set PAYMENT_UNIT='"+PAYMENT_UNIT+"' where  bindid='"+bindId+"'");
        return true;
    }
}
