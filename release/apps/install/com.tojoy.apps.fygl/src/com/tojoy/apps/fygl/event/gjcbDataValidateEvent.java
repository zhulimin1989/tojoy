package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.Map;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.dw.exec.event.ideimport.DataWindowValidateImport;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;

public class gjcbDataValidateEvent extends DataWindowValidateImport {

    public String getDescription() {
        return "公积金成本数据导入校验事件";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    @Override
    public BO excute(UserContext me, BO bo, String boName, Map<String, String> errorMsg, String type,
                     Map<String, Object> extendParams) {
        String strUid = me.getUID();
        String strUnifiedCd = "";
        if (UtilString.isEmpty(bo.get("GJCB_FLD1"))) {
            errorMsg.put("GJCB_FLD1", "核算法人单位在档案中不存在！");
        } else {
            String strCkSql0 = "select UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                    + bo.getString("GJCB_FLD1")
                    + "' group by UNIFIED_CD";
            strUnifiedCd = DBSql.getString(strCkSql0);
            if (UtilString.isEmpty(strUnifiedCd)) {
                errorMsg.put("GJCB_FLD1", "核算法人单位在档案中不存在！");
            } else {
                if (UtilString.isEmpty(bo.get("GJCB_FLD3"))) {
                    errorMsg.put("GJCB_FLD3", "核算部门在部门档案中不存在！");
                } else {
                    String strBm3 = bo.getString("GJCB_FLD3"); // 二级部门
                    String strChkSql3 = "select COUNT(ID) AS HSBM from BO_TJ_TJFRBM_DA where PARENT_ID!='1' and CLOSED=0 and PK_ORG='"
                            + strUnifiedCd
                            + "' and DEPARTMENTNAME='"
                            + strBm3 + "'";
                    int iXmcnt3 = DBSql.getInt(strChkSql3, "HSBM");
                    if (iXmcnt3 == 0) {
                        errorMsg.put("GJCB_FLD3", "核算部门在部门档案中不存在！");
                    }
                }
            }
        }
//        if (UtilString.isEmpty(bo.get("GJCB_FLD15"))) {
//            errorMsg.put("GJCB_FLD15", "合同编号为空！");
//        } else {
//            String strHtCkSql = "SELECT COUNT(CON_NO) AS HTCNT FROM BO_TJ_HTSQJL WHERE CON_NO='" + bo.getString("GJCB_FLD15") + "'";
//            int iHtCk = DBSql.getInt(strHtCkSql, "HTCNT");
//            if (iHtCk == 0) {
//                errorMsg.put("GJCB_FLD15", "合同编号不存在！");
//            }
//        }
        if (!UtilString.isEmpty(bo.get("GJCB_FLD17"))) {
            String strBm = bo.getString("GJCB_FLD17");
            strBm = strBm.replace("\\s*", "");
            String[] arrBms = strBm.split("/");
            int iCnt = 0;
            String strJzbmid = "";
            String strPid = "";
            for (String strTmpBm : arrBms) {
                if (iCnt == 1) {
                    String strChkSql = "SELECT ID FROM ORGDEPARTMENT WHERE DEPARTMENTNAME='" + strTmpBm + "'";
                    strPid = DBSql.getString(strChkSql);
                    if (strPid.length() == 0) {
                        errorMsg.put("GJCB_FLD17", "兼任身份部门不存在！");
                    }
                }
                if (iCnt > 1) {
                    String strChkSql = "SELECT ID,PARENTDEPARTMENTID FROM ORGDEPARTMENT WHERE DEPARTMENTNAME='"
                            + strTmpBm + "' AND PARENTDEPARTMENTID='" + strPid + "'";
                    RowMap rmBmData = DBSql.getMap(strChkSql, new Object[]{});
                    if (UtilString.isEmpty(rmBmData.get("ID"))) {
                        errorMsg.put("GJCB_FLD17", "兼任身份部门不存在！");
                    } else {
                        strJzbmid = rmBmData.getString("ID");
                        strPid = rmBmData.getString("ID");
                    }
                }
                iCnt++;
            }
            String strJzSql = "SELECT COUNT(ID) AS JZCNT FROM ORGUSERMAP WHERE DEPARTMENTID='" + strJzbmid + "' AND USERID='" + strUid + "'";
            int iJzCnt = DBSql.getInt(strJzSql, "JZCNT");
            if (iJzCnt == 0) {
                errorMsg.put("GJCB_FLD17", "兼任身份部门不存在！");
            }
        }

        //add by ncm start
        BigDecimal gjjqy=bo.get("GJCB_FLD8")!=null?new BigDecimal(bo.getString("GJCB_FLD8")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");//GJCB_FLD8 公积金企业
        BigDecimal gjjgr=bo.get("GJCB_FLD9")!=null?new BigDecimal(bo.getString("GJCB_FLD9")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");//GJCB_FLD9 公积金个人
        BigDecimal qtys=bo.get("GJCB_FLD10")!=null?new BigDecimal(bo.getString("GJCB_FLD10")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");//GJCB_FLD10 其他应收

        BigDecimal gjjhj=bo.get("GJCB_FLD11")!=null?new BigDecimal(bo.getString("GJCB_FLD11")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");//GJCB_FLD11 公积金合计
        if((gjjqy.add(gjjgr).add(qtys)).compareTo(gjjhj)!=0){
            errorMsg.put("GJCB_FLD11", "公式校验失败。校验公式：公积金合计=公积金企业+公积金个人+其他应收。");
        }

        //add by ncm end

        return bo;
    }

}
