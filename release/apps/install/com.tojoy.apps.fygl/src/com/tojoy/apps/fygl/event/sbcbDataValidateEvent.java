package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.Map;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.dw.exec.event.ideimport.DataWindowValidateImport;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;

public class sbcbDataValidateEvent extends DataWindowValidateImport {
    public String getDescription() {
        return "社保成本数据导入校验事件";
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
        if (UtilString.isEmpty(bo.get("SBCB_FLD1"))) {
            errorMsg.put("SBCB_FLD1", "核算法人单位在档案中不存在！");
        } else {
            String strCkSql0 = "select UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                    + bo.getString("SBCB_FLD1")
                    + "' group by UNIFIED_CD";
            strUnifiedCd = DBSql.getString(strCkSql0);
            if (UtilString.isEmpty(strUnifiedCd)) {
                errorMsg.put("SBCB_FLD1", "核算法人单位在档案中不存在！");
            } else {
                if (UtilString.isEmpty(bo.get("SBCB_FLD3"))) {
                    errorMsg.put("SBCB_FLD3", "核算部门在部门档案中不存在！");
                } else {
                    String strBm3 = bo.getString("SBCB_FLD3"); // 二级部门
                    String strChkSql3 = "select COUNT(ID) AS HSBM from BO_TJ_TJFRBM_DA where PARENT_ID!='1' and CLOSED=0 and PK_ORG='"
                            + strUnifiedCd
                            + "' and DEPARTMENTNAME='"
                            + strBm3 + "'";
                    int iXmcnt3 = DBSql.getInt(strChkSql3, "HSBM");
                    if (iXmcnt3 == 0) {
                        errorMsg.put("SBCB_FLD3", "核算部门在部门档案中不存在！");
                    }
                }
            }
        }
//        if (UtilString.isEmpty(bo.get("SBCB_FLD24"))) {
//            errorMsg.put("SBCB_FLD24", "合同编号为空！");
//        } else {
//            String strHtCkSql = "SELECT COUNT(CON_NO) AS HTCNT FROM BO_TJ_HTSQJL WHERE CON_NO='" + bo.getString("SBCB_FLD24") + "'";
//            int iHtCk = DBSql.getInt(strHtCkSql, "HTCNT");
//            if (iHtCk == 0) {
//                errorMsg.put("SBCB_FLD24", "合同编号不存在！");
//            }
//        }
        if (!UtilString.isEmpty(bo.get("SBCB_FLD26"))) {
            String strBm = bo.getString("SBCB_FLD26");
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
                        errorMsg.put("SBCB_FLD26", "兼任身份部门不存在！");
                    }
                }
                if (iCnt > 1) {
                    String strChkSql = "SELECT ID,PARENTDEPARTMENTID FROM ORGDEPARTMENT WHERE DEPARTMENTNAME='"
                            + strTmpBm + "' AND PARENTDEPARTMENTID='" + strPid + "'";
                    RowMap rmBmData = DBSql.getMap(strChkSql, new Object[]{});
                    if (UtilString.isEmpty(rmBmData.get("ID"))) {
                        errorMsg.put("SBCB_FLD26", "兼任身份部门不存在！");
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
                errorMsg.put("SBCB_FLD26", "兼任身份部门不存在！");
            }
        }


        //add by ncm start

        BigDecimal yldw=bo.get("SBCB_FLD8")!=null?new BigDecimal(bo.getString("SBCB_FLD8")):new BigDecimal("0.00");//SBCB_FLD8 养老单位
        BigDecimal ylgr=bo.get("SBCB_FLD9")!=null?new BigDecimal(bo.getString("SBCB_FLD9")):new BigDecimal("0.00");//SBCB_FLD9 养老个人
        BigDecimal sydw=bo.get("SBCB_FLD10")!=null?new BigDecimal(bo.getString("SBCB_FLD10")):new BigDecimal("0.00");//SBCB_FLD10 失业单位
        BigDecimal sygr=bo.get("SBCB_FLD11")!=null?new BigDecimal(bo.getString("SBCB_FLD11")):new BigDecimal("0.00");//SBCB_FLD11 失业个人
        BigDecimal gsbx=bo.get("SBCB_FLD12")!=null?new BigDecimal(bo.getString("SBCB_FLD12")):new BigDecimal("0.00");//SBCB_FLD12 工伤保险
        BigDecimal yildw=bo.get("SBCB_FLD13")!=null?new BigDecimal(bo.getString("SBCB_FLD13")):new BigDecimal("0.00");//SBCB_FLD13 医疗单位
        BigDecimal yilgr=bo.get("SBCB_FLD14")!=null?new BigDecimal(bo.getString("SBCB_FLD14")):new BigDecimal("0.00");//SBCB_FLD14 医疗个人
        BigDecimal qtbxdw=bo.get("SBCB_FLD15")!=null?new BigDecimal(bo.getString("SBCB_FLD15")):new BigDecimal("0.00");//SBCB_FLD15 其他保险单位
        BigDecimal qtbxgr=bo.get("SBCB_FLD16")!=null?new BigDecimal(bo.getString("SBCB_FLD16")):new BigDecimal("0.00");//SBCB_FLD16 其他保险个人
        BigDecimal qtys=bo.get("SBCB_FLD17")!=null?new BigDecimal(bo.getString("SBCB_FLD17")):new BigDecimal("0.00");//SBCB_FLD17 其他应收

        BigDecimal sbhj=bo.get("SBCB_FLD18")!=null?new BigDecimal(bo.getString("SBCB_FLD18")):new BigDecimal("0.00");//SBCB_FLD18 社保合计
        BigDecimal sbdwhj=bo.get("SBCB_FLD19")!=null?new BigDecimal(bo.getString("SBCB_FLD19")):new BigDecimal("0.00");//SBCB_FLD19 社保单位小计
        BigDecimal sbgrhj=bo.get("SBCB_FLD20")!=null?new BigDecimal(bo.getString("SBCB_FLD20")):new BigDecimal("0.00");//SBCB_FLD20 社保个人小计

        if( (yldw.add(ylgr).add(sydw).add(sygr).add(gsbx).add(yildw).add(yilgr).add(qtbxdw).add(qtbxgr).add(qtys)).compareTo(sbhj)!=0){
            errorMsg.put("SBCB_FLD18", "公式校验失败。校验公式：社保合计=养老单位+养老个人+失业单位+失业个人+工伤保险+医疗单位+医疗个人+其他保险单位+其他保险个人+其他应收。");
        }

        if( (yldw.add(sydw).add(gsbx).add(yildw).add(qtbxdw)).compareTo(sbdwhj)!=0){
            errorMsg.put("SBCB_FLD19", "公式校验失败。校验公式：社保单位小计=养老单位+失业单位+工伤保险+医疗单位+其他保险单位。");
        }

        if( (ylgr.add(sygr).add(yilgr).add(qtbxgr)).compareTo(sbgrhj)!=0){
            errorMsg.put("SBCB_FLD20", "公式校验失败。校验公式：社保个人小计=养老个人+失业个人+医疗个人+其他保险个人。");
        }
        //add by ncm end

        return bo;
    }

}
