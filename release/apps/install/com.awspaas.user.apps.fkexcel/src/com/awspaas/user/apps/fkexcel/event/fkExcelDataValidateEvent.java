package com.awspaas.user.apps.fkexcel.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.dw.exec.event.ideimport.DataWindowValidateImport;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import java.math.BigDecimal;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

public class fkExcelDataValidateEvent extends DataWindowValidateImport
{
    public String getDescription()
    {
        return "付款业务导入校验事件";
    }

    public String getProvider() {
        return "聂超妹";
    }

    public String getVersion() {
        return "1.0";
    }

    public BO excute(UserContext me, BO bo, String boName, Map<String, String> errorMsg, String type, Map<String, Object> extendParams) {
        String FKDW = bo.getString("FKDW");
        String fkdwChkSql = "select distinct UNIFIED_CD from BO_TJ_TJFRDW_DA where  CLOSED=0 and DEPARTMENTNAME='" + FKDW + "'";
        String UNIFIED_CD = DBSql.getString(fkdwChkSql, "UNIFIED_CD");
        if ((UNIFIED_CD == null) || ("".equals(UNIFIED_CD))) {
            errorMsg.put("FKDW", "付款单位在财务中台的法人单位中不存在！");
        }

        String SKDWNM = bo.getString("SKDWNM");
        String skdwChkSql = "select COUNT(UNIFIED_CD) AS skdwcount from VIEW_TJ_SKGYS_DA where  GYSNM='" + SKDWNM + "'";
        int skdwcount = DBSql.getInt(skdwChkSql, "skdwcount");
        if (skdwcount == 0) {
            errorMsg.put("SKDWNM", "收款单位在财务中台的客商中不存在！");
        }

        String strGysSql = "select UNIFIED_CD,GYSACCTNO from VIEW_TJ_SKGYS_DA where  GYSNM='" + SKDWNM + "'";
        List rmGYSs = DBSql.getMaps(strGysSql, new Object[0]);

        if ((bo.get("SKDWZH") != null) && (!"".equals(bo.getString("SKDWZH")))) {
            String SKYGZH = bo.getString("SKDWZH");
            boolean flag = false;
            Iterator var18 = rmGYSs.iterator();

            while (var18.hasNext()) {
                RowMap rmGYS = (RowMap)var18.next();
                if (SKYGZH.equals(rmGYS.getString("GYSACCTNO"))) {
                    flag = true;
                }
            }

            if (!flag) {
                errorMsg.put("SKDWZH", "收款单位账户在该客商中不存在！");
            }
        }

        String SKYGZH = bo.getString("HTDH");
        String htdhChkSql = "select COUNT(*) AS htdhcount from VIEW_TJ_HTBGJL  where MA_CON_NO='" + SKYGZH + "' or CON_NO='" + SKYGZH + "'";
        int htdhcount = DBSql.getInt(htdhChkSql, "htdhcount");
        if (htdhcount == 0) {
            errorMsg.put("HTDH", "合同单号在财务中台的合同中不存在！");
        }

        String JSFS = bo.getString("JSFS");
        if ((!"银企直联".equals(JSFS)) && (!"网银支付".equals(JSFS)) && (!"报销缓付".equals(JSFS)) && (!"线下已付".equals(JSFS)) && (!"冲销".equals(JSFS))) {
            errorMsg.put("JSFS", "结算方式填写错误！");
        }

        String HSBM = bo.getString("HSBM");
        String hsbmSql = "select COUNT(ID) as hsbmcount from BO_TJ_TJFRBM_DA where  PK_ORG='" + UNIFIED_CD + "' and departmentname='" + HSBM + "' and closed=0 and parent_id<>'1'";
        int hsbmcount = DBSql.getInt(hsbmSql, "hsbmcount");
        if (hsbmcount == 0) {
            errorMsg.put("HSBM", "核算部门在该法人单位下不存在！");
        }

        String YT = bo.getString("YT");

        if ((YT != null) && (!"".equals(YT))) {
            String YWLX = "select COUNT(ID) AS ytcount from BO_TJ_FKYWYT_DA  where CLOSED=0 and FKYWYT_NM='" + YT + "'";
            int ytcount = DBSql.getInt(YWLX, "ytcount");
            if (ytcount == 0) {
                errorMsg.put("YT", "用途在财务中台的用途档案中不存在！");
            }
        }

        String YWLX = bo.getString("YWLX");
        String ywlxChkSql = "select COUNT(ID) AS ywlxcount from BO_TJ_XJLLXM_DA  where CLOSED=0 and xl_lv3_nm='" + YWLX + "'";
        int ywlxcount = DBSql.getInt(ywlxChkSql, "ywlxcount");
        if (ywlxcount == 0) {
            errorMsg.put("YWLX", "业务类型在财务中台的业务类型档案中不存在！");
        }

        String XMMC = bo.getString("XMMC");
        String xmmcChkSql = "select COUNT(PRJPK) AS xmmccount from VIEW_TJ_FYXM_DA  where  PRJNM3='" + XMMC + "'";
        int xmmccount = DBSql.getInt(xmmcChkSql, "xmmccount");
        if (xmmccount == 0) {
            errorMsg.put("XMMC", "项目名称在财务中台的项目名称档案中不存在！");
        }

        String ywzl = bo.getString("YWZL");
        if ((!"付款".equals(ywzl)) && (!"收票".equals(ywzl))) {
            errorMsg.put("YWZL", "付款业务种类填写错误！");
        }

        String ywzl_hk = bo.getString("YWZL_HK");
        if ((!"还款".equals(ywzl_hk)) && (!"退票".equals(ywzl_hk))) {
            errorMsg.put("YWZL_HK", "还款业务种类填写错误！");
        }

        BigDecimal MONEY = new BigDecimal(bo.getString("MONEY"));
        if ((MONEY.compareTo(BigDecimal.ZERO) == 0) || (MONEY.compareTo(BigDecimal.ZERO) < 0)) {
            errorMsg.put("MONEY", "金额不能为负数！");
        }

        return bo;
    }
}
