package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import org.quartz.JobExecutionException;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fygl.util.YsBaseUtil;
import com.tojoy.apps.fygl.util.baseUtil;
import com.tojoy.apps.fygl.util.publicBaseUtil;

public class fkywFkBxDgProcessAfterCompleted extends ExecuteListener {

    @Override
    public String getDescription() {
        return "付款与报销审批流完成后，回写付款记录到对应的合同、生成现金流支付台账数据";
    }

    @Override
    public String getProvider() {
        return "张志东";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    @Override
    public void execute(ProcessExecutionContext ctx) throws Exception {
        String strState = ctx.getProcessInstance().getControlState();
        String bid = ctx.getProcessInstance().getId();
        if ("end".equals(strState)) {
            BO boFkbxM = ctx.getBO("BO_TJ_YC_FKBX_M");
            String strHtdh = boFkbxM.getString("HTDH");
            String strFkdjbh = boFkbxM.getString("DJBH");
            String strFkje = boFkbxM.getString("FKJEHJ");
            String strCxje = boFkbxM.getString("BXJEHJ");
            BigDecimal bdHtyf = BigDecimal.ZERO;
            BigDecimal bdHtKp = BigDecimal.ZERO;
            BigDecimal bdTmp1 = BigDecimal.ZERO;
            BigDecimal bdTmp2 = BigDecimal.ZERO;

            String strHistHtjlSql = "SELECT ID,BINDID,OCCURRED_AMT,INVOICE_AMT FROM BO_TJ_HTSQJL WHERE MA_CON_NO='"
                    + strHtdh + "' or CON_NO='" + strHtdh + "'";
            List<RowMap> lsHistHtmx = DBSql.getMaps(strHistHtjlSql, new Object[]{});
            if (lsHistHtmx.size() > 0) {
                int iLoop = 0;
                for (RowMap rmHistHtmx : lsHistHtmx) {
                    if (iLoop == 0) {
                        bdHtyf = new BigDecimal(rmHistHtmx.getString("OCCURRED_AMT"));
                        bdHtKp = new BigDecimal(rmHistHtmx.getString("INVOICE_AMT"));
                    }
                    BO boSjfkjl = new BO();
                    boSjfkjl.set("DJBH", strFkdjbh);
                    boSjfkjl.set("FKJEHJ", strFkje);
                    boSjfkjl.set("BXJEHJ", strCxje);
                    SDK.getBOAPI().create("BO_TJ_SJFKJL", boSjfkjl, rmHistHtmx.getString("BINDID"), "admin");
                    iLoop++;
                }
                if ("1".equals(boFkbxM.get("FKTYPE"))) {
                    bdTmp1 = bdHtyf.add(new BigDecimal(strFkje));
                }
                if ("2".equals(boFkbxM.get("FKTYPE"))) {
                    bdTmp1 = bdHtyf.subtract(new BigDecimal(strFkje));
                }
                if ("1".equals(boFkbxM.get("YFTYPE"))) {
                    bdTmp2 = bdHtKp.add(new BigDecimal(strCxje));
                }
                if ("2".equals(boFkbxM.get("YFTYPE"))) {
                    bdTmp2 = bdHtKp.subtract(new BigDecimal(strCxje));
                }
                String strUpdSql = "UPDATE BO_TJ_HTSQJL set OCCURRED_AMT=" + bdTmp1 + ",INVOICE_AMT=" + bdTmp2 +
                        " WHERE MA_CON_NO='" + strHtdh + "' or CON_NO='" + strHtdh + "'";
                DBSql.update(strUpdSql);
            }

            bdHtyf = BigDecimal.ZERO;
            bdHtKp = BigDecimal.ZERO;
            bdTmp1 = BigDecimal.ZERO;
            bdTmp2 = BigDecimal.ZERO;
            String strHtjlSql = "SELECT ID,BINDID,OCCURRED_AMT,INVOICE_AMT,UNINVOICED_AMT FROM BO_EU_TJHTGLP_SPD WHERE MA_CON_NO='"
                    + strHtdh + "'";
            List<RowMap> lsHtmx = DBSql.getMaps(strHtjlSql, new Object[]{});
            if (!lsHtmx.isEmpty()) {
                int iLoop = 0;
                for (RowMap rmHtmx : lsHtmx) {
                    if (iLoop == 0) {
                        bdHtyf = new BigDecimal(rmHtmx.getString("OCCURRED_AMT"));
                        bdHtKp = new BigDecimal(rmHtmx.getString("INVOICE_AMT"));
                    }
                    BO boZfr = new BO();
                    boZfr.set("DJBH", strFkdjbh);
                    boZfr.set("FKJEHJ", strFkje);
                    boZfr.set("BXJEHJ", strCxje);
                    boZfr.set("FK_DATE", boFkbxM.getString("PAYMENT_DATE"));
                    SDK.getBOAPI().create("BO_EU_APMGT_DGM", boZfr, rmHtmx.getString("BINDID"), "admin");
                    iLoop++;
                }
                if ("1".equals(boFkbxM.get("FKTYPE"))) {
                    bdTmp1 = bdHtyf.add(new BigDecimal(strFkje));
                }
                if ("2".equals(boFkbxM.get("FKTYPE"))) {
                    bdTmp1 = bdHtyf.subtract(new BigDecimal(strFkje));
                }
                if ("1".equals(boFkbxM.get("YFTYPE"))) {
                    bdTmp2 = bdHtKp.add(new BigDecimal(strCxje));
                }
                if ("2".equals(boFkbxM.get("YFTYPE"))) {
                    bdTmp2 = bdHtKp.subtract(new BigDecimal(strCxje));
                }
                BigDecimal bdYcje = bdTmp1.subtract(bdTmp2);
                String strUpdSql = "UPDATE BO_EU_TJHTGLP_SPD set OCCURRED_AMT=" + bdTmp1 + ",INVOICE_AMT=" + bdTmp2 +
                        ",UNINVOICED_AMT=" + bdYcje + " WHERE MA_CON_NO='" + strHtdh + "'";
                DBSql.update(strUpdSql);
            }

            execute(bid);


            baseUtil.YSDGywxOld(bid);
            YsBaseUtil.sumYSJt();
            String sql = " SELECT * from  BO_EU_YS_YWXTB_M  WHERE ISEND='1' ";
            List<RowMap> dataList1 = DBSql.getMaps(sql);

            if (dataList1 != null && dataList1.size() > 0) {
                for (RowMap rowMap1 : dataList1) {
                    bid = rowMap1.getString("BINDID");

                    try {
                        publicBaseUtil.saveAfterZX(bid, "BO_EU_YS_YWXTB_Z");
                    } catch (Exception e) {
                        // TODO Auto-generated catch block
                        e.printStackTrace();
                    }
                }
            }

        }


        //准备回写执行数

        //			//遍历付款
        //		    BO  boFkbhxM = ctx.getBO("BO_TJ_YC_FKBX_M");
        //		    //业务线
        //		    String YWX=boFkbhxM.getString("YWX");
        //		    String SSJT=boFkbhxM.getString("SSJT");
        //		    String REIMBURSEMENT_TYPE=boFkbhxM.getString("FKTYPE");
        //		    String zf="+";
        //		    if(REIMBURSEMENT_TYPE.equals("1")){
        //		    	zf="+";
        //		    }else{
        //		    	zf="-";
        //		    }
        //		    SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM");
        //		    Date date = new Date();
        //		    String  SSYF=sdf.format(date);
        //		    String  BINDID =ctx.getProcessInstance().getId();
        //		    String  bindid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+YWX+"' and SSYF='"+SSYF+"' and isend='1' ");
        //			String sql="SELECT * from  BO_TJ_YC_FK_S   WHERE BINDID ='"+BINDID+"' and XJLMXXM in (select ZBMC  from   BO_EU_TBMBMX)";
        //		    List<RowMap> dataList = DBSql.getMaps(sql);
        //		    String  YF=baseUtil.mounthP();
        //		    if  (dataList != null && dataList.size() > 0) {
        //				 for (RowMap rowMap : dataList) {
        //					 String BUSINESS_TYPE_PK=rowMap.getString("XJLMXXM_PK");
        //					 //明细金额
        //					 String DETAILED_AMOUNT=rowMap.getString("FKMXJE");
        //					 //指标名称
        //					 String zbmc=rowMap.getString("XJLMXXM");
        //					 //内部结算款   内部借款
        //					 if(BUSINESS_TYPE_PK.equals("SZ250102")||BUSINESS_TYPE_PK.equals("SZ250101")){
        //
        //						 String SKZBMC="";
        //						 if(BUSINESS_TYPE_PK.equals("SZ250102")){
        //							 SKZBMC="内部结算到款";
        //						 }else{
        //							 SKZBMC="内部利息收入";
        //						 }
        //						 String FKZBMC="";
        //						 if(BUSINESS_TYPE_PK.equals("SZ250102")){
        //							 FKZBMC="内部结算支出";
        //						 }else{
        //							 FKZBMC="内部利息支出";
        //						 }
        //						 //收款
        //						 String PAYEE_PK=rowMap.getString("PAYEE_PK");
        //						 //付款
        //						 String PAYMENT_UNIT_PK=rowMap.getString("PAYMENT_UNIT_PK");
        //
        //						 String  SK_UNIFIED_CD=DBSql.getString("select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYEE_PK+"'  and JTNM is not null  and  CLOSED='0') and parentdepartmentid <>'0'");
        //						 String  FK_UNIFIED_CD=DBSql.getString("select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYMENT_UNIT_PK+"'  and JTNM is not null  and  CLOSED='0') and parentdepartmentid <>'0'");
        //
        //						 String  sk_ywx="";
        //						 String  fk_ywx="";
        //
        //						 if(!SK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")&&!SK_UNIFIED_CD.equals("7e004371-dbf1-4129-a685-140d50924720")){
        //							 //天九总部
        //							 if(SK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
        //								 sk_ywx="财务管理中心";
        //							 }else if(SK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
        //								 sk_ywx="康老板集团事务";
        //							 }else if(SK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
        //								 sk_ywx="康旅集团事务";
        //							 }else if(SK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
        //								 sk_ywx="锦上集团事务";
        //							 }else if(SK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
        //								 sk_ywx="数科集团事务";
        //							 }
        //							 String skbid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+sk_ywx+"' and SSYF='"+SSYF+"' and LCZT='1' ");
        //							 DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"   where bindid='"+skbid+"' and ZBMC='"+SKZBMC+"'");
        //
        //							 baseUtil.saveAfterZXHX(skbid);
        //							 baseUtil.sumJt(SK_UNIFIED_CD,SSYF);
        //						 }
        //						 if(!FK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")&&!FK_UNIFIED_CD.equals("7e004371-dbf1-4129-a685-140d50924720")){
        //
        //							 //天九总部
        //							 if(SK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
        //								 fk_ywx="财务管理中心";
        //							 }else if(SK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
        //								 fk_ywx="康老板集团事务";
        //							 }else if(SK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
        //								 fk_ywx="康旅集团事务";
        //							 }else if(SK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
        //								 fk_ywx="锦上集团事务";
        //							 }else if(SK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
        //								 fk_ywx="数科集团事务";
        //							 }else if(SK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")){
        //								 fk_ywx="通航集团事务";
        //							 }
        //							 String fkbid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+fk_ywx+"' and SSYF='"+SSYF+"' and LCZT='1' ");
        //							 DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'");
        ////							 String jtbid=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+SK_UNIFIED_CD+"' and SSYF='"+SSYF+"' and LCZT='1' ");
        ////							 DBSql.update("update  BO_EU_JTTB_Z  set  "+YF+"='"+YF+"+"+DETAILED_AMOUNT+"'   where bindid='"+jtbid+"' and ZBMC='"+FKZBMC+"'");
        //							 baseUtil.saveAfterZXHX(fkbid);
        //							 baseUtil.sumJt(FK_UNIFIED_CD,SSYF);
        //						 }
        //
        //					 }
        //					 DBSql.update("update   BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where ZBMC='"+zbmc+"' and bindid='"+bindid+"'");
        //				 }
        //			}
        //		     baseUtil.saveAfterZXHX(bindid);
        //			 baseUtil.sumJt(SSJT,SSYF);
    }

    public void execute(String bid) throws JobExecutionException {

        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM");
        Date date = new Date();
        String SSYF = sdf.format(date);
        System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:" + "旧对公业务线回写补偿开始");
        //旧对公业务线回写补偿
        String oldDg = "select  * from  BO_TJ_YC_FKBX_M  where   TO_CHAR(UPDATEDATE,'YYYY-MM') = TO_CHAR(SYSDATE,'YYYY-MM')	 AND JBRBM  NOT  LIKE '%通航城市%'  and JBRBM  NOT  LIKE '%企服总部%' and bindid='" + bid + "'";
        List<RowMap> dataList = DBSql.getMaps(oldDg);
        //准备回写执行数
        if (dataList != null && dataList.size() > 0) {
            for (RowMap rowMap : dataList) {
                String processInstId = rowMap.getString("BINDID");
                //遍历付款
                BO boFkbhxM = SDK.getBOAPI().getByProcess("BO_TJ_YC_FKBX_M", processInstId);
                //业务线
                String REIMBURSEMENT_TYPE = boFkbhxM.getString("FKTYPE");
                //付款单位
                String PAYMENT_UNIT = boFkbhxM.getString("FKDW");
                String zf = "+";
                if (REIMBURSEMENT_TYPE.equals("1")) {
                    zf = "+";
                } else {
                    zf = "-";
                }
                String BINDID = processInstId;
                String bindid = DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='人力资源中心' and SSYF='" + SSYF + "' and isend='1' ");
                String sql = "SELECT * from  BO_TJ_YC_FK_S   WHERE BINDID ='" + BINDID + "' and XJLMXXM in (select ZBMC  from   BO_EU_TBMBMX)   or   XJLMXXM = '内部结算款' ";
                List<RowMap> dataList1 = DBSql.getMaps(sql);
                String YF = baseUtil.mounthP();
                if (dataList1 != null && dataList1.size() > 0) {
                    for (RowMap rowMap1 : dataList1) {
                        //明细金额
                        String DETAILED_AMOUNT = rowMap1.getString("FKMXJE");
                        //指标名称
                        String zbmc = rowMap1.getString("XJLMXXM");
                        if (PAYMENT_UNIT.indexOf("有限合伙") != -1 || zbmc.equals("本年工资") || zbmc.equals("以前年度工资") || zbmc.equals("本年年终奖") || zbmc.equals("以前年度年终奖") || zbmc.equals("奖金及补贴") || zbmc.equals("养老保险") || zbmc.equals("医疗保险") || zbmc.equals("失业保险") || zbmc.equals("工伤保险") || zbmc.equals("工伤保险") || zbmc.equals("生育保险") || zbmc.equals("其他社保") || zbmc.equals("住房公积金")) {

                        } else {
                            DBSql.update("update   BO_EU_YWXTB_Z  set  " + YF + "=" + YF + zf + DETAILED_AMOUNT + "  where ZBMC='" + zbmc + "' and bindid='" + bindid + "'  and  BM like '2.2%'");
                        }
                    }
                }
                try {
                    baseUtil.saveAfterZXHX(bindid);
                } catch (Exception e) {
                    // TODO Auto-generated catch block
                    System.out.println("SumYwxProcessPassJob_Exception:" + e.getMessage());
                }

            }
        }
    }

}
