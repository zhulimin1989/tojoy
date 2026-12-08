package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.Map;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.dw.exec.event.ideimport.DataWindowValidateImport;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;

public class gzcbDataValidateEvent extends DataWindowValidateImport {
    public String getDescription() {
        return "工资成本数据导入校验事件";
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
        if (UtilString.isEmpty(bo.get("GZCB_FLD1"))) {
            errorMsg.put("GZCB_FLD1", "核算法人单位在档案中不存在！");
        } else {
            String strCkSql0 = "select UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                    + bo.getString("GZCB_FLD1")
                    + "' group by UNIFIED_CD";
            strUnifiedCd = DBSql.getString(strCkSql0);
            if (UtilString.isEmpty(strUnifiedCd)) {
                errorMsg.put("GZCB_FLD1", "核算法人单位在档案中不存在！");
            } else {
                if (UtilString.isEmpty(bo.get("GZCB_FLD3"))) {
                    errorMsg.put("GZCB_FLD3", "核算部门在部门档案中不存在！");
                } else {
                    String strBm3 = bo.getString("GZCB_FLD3"); // 二级部门
                    String strChkSql3 = "select COUNT(ID) AS HSBM from BO_TJ_TJFRBM_DA where PARENT_ID!='1' and CLOSED=0 and PK_ORG='"
                            + strUnifiedCd
                            + "' and DEPARTMENTNAME='"
                            + strBm3 + "'";
                    int iXmcnt3 = DBSql.getInt(strChkSql3, "HSBM");
                    if (iXmcnt3 == 0) {
                        errorMsg.put("GZCB_FLD3", "核算部门在部门档案中不存在！");
                    }
                }
            }
        }
//        if (UtilString.isEmpty(bo.get("GZCB_FLD23"))) {
//            errorMsg.put("GZCB_FLD23", "合同编号为空！");
//        } else {
//            String strHtCkSql = "SELECT COUNT(CON_NO) AS HTCNT FROM BO_TJ_HTSQJL WHERE CON_NO='" + bo.getString("GZCB_FLD23") + "'";
//            int iHtCk = DBSql.getInt(strHtCkSql, "HTCNT");
//            if (iHtCk == 0) {
//                errorMsg.put("GZCB_FLD23", "合同编号不存在！");
//            }
//        }
        if (UtilString.isEmpty(bo.get("GZCB_FLD26")) || "0".equals(bo.get("GZCB_FLD26"))) {
            errorMsg.put("GZCB_FLD26", "所属年度为空！");
        }
        if (!UtilString.isEmpty(bo.get("GZCB_FLD27"))) {
            String strBm = bo.getString("GZCB_FLD27");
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
                        errorMsg.put("GZCB_FLD27", "兼任身份部门不存在！");
                    }
                }
                if (iCnt > 1) {
                    String strChkSql = "SELECT ID,PARENTDEPARTMENTID FROM ORGDEPARTMENT WHERE DEPARTMENTNAME='"
                            + strTmpBm + "' AND PARENTDEPARTMENTID='" + strPid + "'";
                    RowMap rmBmData = DBSql.getMap(strChkSql, new Object[]{});
                    if (UtilString.isEmpty(rmBmData.get("ID"))) {
                        errorMsg.put("GZCB_FLD27", "兼任身份部门不存在！");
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
                errorMsg.put("GZCB_FLD27", "兼任身份部门不存在！");
            }
        }
        if (UtilString.isEmpty(bo.get("GZCB_FLD28"))) {
            errorMsg.put("GZCB_FLD28", "备注为空！");
        } else {
            if (!"工资".equals(bo.get("GZCB_FLD28")) && !"年终奖".equals(bo.get("GZCB_FLD28"))) {
                errorMsg.put("GZCB_FLD28", "备注的导入内容须为工资或年终奖！");
            }
        }

        //add by ncm start

        BigDecimal yfgz=bo.get("GZCB_FLD9")!=null?new BigDecimal(bo.getString("GZCB_FLD9")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");;//应发工资
        BigDecimal gdgz=bo.get("GZCB_FLD7")!=null?new BigDecimal(bo.getString("GZCB_FLD7")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");//固定工资
        BigDecimal yjtc=bo.get("GZCB_FLD25")!=null?new BigDecimal(bo.getString("GZCB_FLD25")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");//业绩提成
        BigDecimal jj=bo.get("GZCB_FLD8")!=null?new BigDecimal(bo.getString("GZCB_FLD8")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");//奖金等
        BigDecimal ce=yfgz.subtract(gdgz).subtract(yjtc).subtract(jj);
        if((gdgz.add(yjtc).add(jj)).compareTo(yfgz)!=0){
            errorMsg.put("GZCB_FLD9", "公式校验失败。校验公式：应发工资=固定工资+业绩提成+奖金等。");
        }

        BigDecimal kkhj=bo.get("GZCB_FLD15")!=null?new BigDecimal(bo.getString("GZCB_FLD15")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");//扣款合计
        BigDecimal db=bo.get("GZCB_FLD10")!=null?new BigDecimal(bo.getString("GZCB_FLD10")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");//大病
        BigDecimal yl=bo.get("GZCB_FLD11")!=null?new BigDecimal(bo.getString("GZCB_FLD11")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");//养老
        BigDecimal sy=bo.get("GZCB_FLD12")!=null?new BigDecimal(bo.getString("GZCB_FLD12")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");//失业
        BigDecimal qtbx=bo.get("GZCB_FLD13")!=null?new BigDecimal(bo.getString("GZCB_FLD13")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");//其他保险
        BigDecimal ggj=bo.get("GZCB_FLD14")!=null?new BigDecimal(bo.getString("GZCB_FLD14")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");//公积金
        if((db.add(yl).add(sy).add(qtbx).add(ggj)).compareTo(kkhj)!=0){
            errorMsg.put("GZCB_FLD15", "公式校验失败。校验公式：扣款合计=大病+养老+失业+其他保险+公积金。");
        }

        BigDecimal sqgz=bo.get("GZCB_FLD16")!=null?new BigDecimal(bo.getString("GZCB_FLD16")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");//税前工资
        if((kkhj.add(sqgz)).compareTo(yfgz)!=0){
            errorMsg.put("GZCB_FLD16", "公式校验失败。校验公式：税前工资=应发工资-扣款合计。");
        }

        BigDecimal sfgz=bo.get("GZCB_FLD20")!=null?new BigDecimal(bo.getString("GZCB_FLD20")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");//实发工资
        BigDecimal grsds=bo.get("GZCB_FLD17")!=null?new BigDecimal(bo.getString("GZCB_FLD17")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");//个人所得税
        BigDecimal wlgz=bo.get("GZCB_FLD18")!=null?new BigDecimal(bo.getString("GZCB_FLD18")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");//未领工资
        BigDecimal qtkk=bo.get("GZCB_FLD19")!=null?new BigDecimal(bo.getString("GZCB_FLD19")).setScale(2,BigDecimal.ROUND_HALF_UP):new BigDecimal("0.00");//其他扣款
        if((sfgz.add(grsds).add(wlgz).add(qtkk)).compareTo(sqgz)!=0){
            errorMsg.put("GZCB_FLD20", "公式校验失败。校验公式：实发工资=税前工资-个人所得税-未领工资-其他扣款。");
        }

        //add by ncm end

        return bo;
    }

}
