package com.tojoy.apps.fygl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.dw.exec.event.ideimport.DataWindowValidateImport;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;

import java.util.Map;

public class ftjsExcelDataValidate extends DataWindowValidateImport {


    public String getDescription() {
        return "经营分摊结算导入校验事件";
    }

    public String getProvider() {
        return "聂超妹";
    }

    public String getVersion() {
        return "1.0";
    }

    @Override
    public BO excute(UserContext userContext, BO bo, String boName, Map<String, String> errorMsg, String type, Map<String, Object> extendParams) {

        if("BO_TJ_FTJS_M".equals(boName)){//表头
            //表头结入方单位
            String JRFDW = bo.getString("JRFDW");
            String jrfSql = "select COUNT(UNIFIED_CD) AS JRFDWCOUNT from BO_TJ_TJFRDW_DA where CLOSED=0 and  DEPARTMENTNAME='" + JRFDW + "'";
            int JRFDWCOUNT = DBSql.getInt(jrfSql, "JRFDWCOUNT");
            if (JRFDWCOUNT == 0) {
                errorMsg.put("JRFDW", "结入方在法人单位中不存在！");
            }

            //表头结入方部门
            if (!UtilString.isEmpty(bo.get("JRFBM"))) {
                String jrfBm = bo.getString("JRFBM");
                jrfBm = jrfBm.replace("\\s*", "");
                String[] arrBms = jrfBm.split("/");
                int iCnt = 0;
                String strJrfBmid = "";
                String strPid = "";
                for (String strTmpBm : arrBms) {
                    if (iCnt == 0) {
                        String strChkSql = "SELECT ID FROM ORGDEPARTMENT WHERE DEPARTMENTNAME='" + strTmpBm + "'";
                        strPid = DBSql.getString(strChkSql);
                        if (strPid.length() == 0) {
                            errorMsg.put("JRFBM", "结入方部门不存在！");
                            break;
                        }
                    }
                    if (iCnt > 0) {
                        String strChkSql = "SELECT ID,PARENTDEPARTMENTID FROM ORGDEPARTMENT WHERE DEPARTMENTNAME='"
                                + strTmpBm + "' AND PARENTDEPARTMENTID='" + strPid + "'";
                        RowMap rmBmData = DBSql.getMap(strChkSql, new Object[]{});
                        if (UtilString.isEmpty(rmBmData.get("ID"))) {
                            errorMsg.put("JRFBM", "结入方部门不存在！");
                            break;
                        } else {
                            strJrfBmid = rmBmData.getString("ID");
                            strPid = rmBmData.getString("ID");
                        }
                    }
                    iCnt++;
                }
//            String strJzSql = "SELECT COUNT(ID) AS JZCNT FROM ORGUSERMAP WHERE DEPARTMENTID='" + strJzbmid + "' AND USERID='" + strUid + "'";
//            int iJzCnt = DBSql.getInt(strJzSql, "JZCNT");
//            if (iJzCnt == 0) {
//                errorMsg.put("JRFBM", "兼任身份部门不存在！");
//            }

            }


            //表头结入方业务线
            if (!UtilString.isEmpty(bo.get("JRYWX"))) {
                String JRYWX = bo.getString("JRYWX");
                String strChkSql ="select count(ywx) as YWXCOUNT from BO_EU_YWXWH where ywx='"+JRYWX+"'";
                int YWXCOUNT = DBSql.getInt(strChkSql, "YWXCOUNT");
                if (YWXCOUNT == 0) {
                    errorMsg.put("JRYWX", "结入方业务线不存在！");
                }
            }

            //表头结入方业务类型
            if (!UtilString.isEmpty(bo.get("JRYWLX"))) {
                String JRYWLX = bo.getString("JRYWLX");
                String ywlxSql = "select COUNT(XL_LV3_PK) AS JRYWLXCOUNT  from BO_TJ_XJLLXM_DA where CLOSED=0 and  SFQY='1' and XL_LV3_NM='" + JRYWLX + "'";
                int JRYWLXCOUNT = DBSql.getInt(ywlxSql, "JRYWLXCOUNT");
                if (JRYWLXCOUNT == 0) {
                    errorMsg.put("JRYWLX", "结入方业务类型不存在！");
                }
            }

            return bo;
        }else if("BO_TJ_FTJS_MX".equals(boName)){//表体
            //表体结出方单位
            String JCFDW = bo.getString("JCFDW");
            String jcfSql = "select COUNT(UNIFIED_CD) AS JCFDWCOUNT from BO_TJ_TJFRDW_DA where CLOSED=0 and  DEPARTMENTNAME='" + JCFDW + "'";
            int JCFDWCOUNT = DBSql.getInt(jcfSql, "JCFDWCOUNT");
            if (JCFDWCOUNT == 0) {
                errorMsg.put("JRFDW", "结出方在法人单位中不存在！");
            }

            //表体结出方业务线
            if (!UtilString.isEmpty(bo.get("JRYWX"))) {
                String JRYWX = bo.getString("JRYWX");
                String strChkSql ="select count(ywx) as YWXCOUNT from BO_EU_YWXWH where ywx='"+JRYWX+"'";
                int YWXCOUNT = DBSql.getInt(strChkSql, "YWXCOUNT");
                if (YWXCOUNT == 0) {
                    errorMsg.put("JRYWX", "表体结出方业务线不存在！");
                }
            }

            //表体业务类型
            String FTYWLX = bo.getString("FTYWLX");
            String ywlxSql = "select COUNT(XL_LV3_PK) AS FTYWLXCOUNT  from BO_TJ_XJLLXM_DA where CLOSED=0 and  SFQY='1' and (INSTR(XL_LV3_PK,'LC')>0 or INSTR(XL_LV3_PK,'SZ')>0) and XL_LV3_NM='" + FTYWLX + "'";
            int FTYWLXCOUNT = DBSql.getInt(ywlxSql, "FTYWLXCOUNT");
            if (FTYWLXCOUNT == 0) {
                errorMsg.put("FTYWLX", "业务类型不存在！");
            }

            //表体项目名称
            String FTXMM = bo.getString("FTXMM");
            String xmmcSql = "select COUNT(XM_LV3_PK) AS FTXMMCOUNT from BO_TJ_JTXM_DA where CLOSED=0 and XM_LV3_NM='" + FTXMM + "'";
            int FTXMMCOUNT = DBSql.getInt(xmmcSql, "FTXMMCOUNT");
            if (FTXMMCOUNT == 0) {
                errorMsg.put("FTXMM", "项目名称不存在！");
            }

            //表体结出方部门
            if (!UtilString.isEmpty(bo.get("JCFBM"))) {
                String jcfBm = bo.getString("JCFBM");
                jcfBm = jcfBm.replace("\\s*", "");
                String[] arrBms = jcfBm.split("/");
                int iCnt = 0;
                String strJcfBmid = "";
                String strPid = "";
                for (String strTmpBm : arrBms) {
                    if (iCnt == 0) {
                        String strChkSql = "SELECT ID FROM ORGDEPARTMENT WHERE DEPARTMENTNAME='" + strTmpBm + "'";
                        strPid = DBSql.getString(strChkSql);
                        if (strPid.length() == 0) {
                            errorMsg.put("JCFBM", "结出方部门不存在！");
                            break;
                        }
                    }
                    if (iCnt > 0) {
                        String strChkSql = "SELECT ID,PARENTDEPARTMENTID FROM ORGDEPARTMENT WHERE DEPARTMENTNAME='"
                                + strTmpBm + "' AND PARENTDEPARTMENTID='" + strPid + "'";
                        RowMap rmBmData = DBSql.getMap(strChkSql, new Object[]{});
                        if (UtilString.isEmpty(rmBmData.get("ID"))) {
                            errorMsg.put("JCFBM", "结出方部门不存在！");
                            break;
                        } else {
                            strJcfBmid = rmBmData.getString("ID");
                            strPid = rmBmData.getString("ID");
                        }
                    }
                    iCnt++;
                }
            }



            return bo;
        }

        return bo;
    }
}
