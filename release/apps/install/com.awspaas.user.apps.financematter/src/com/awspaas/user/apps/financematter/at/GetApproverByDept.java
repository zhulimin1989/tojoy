package com.awspaas.user.apps.financematter.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;

import java.util.List;
import java.util.Map;

public class GetApproverByDept extends AbstExpression {
    public GetApproverByDept(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    public static String getApprover(String deptID, String roleCode, String strJbr) {
        // String strDept0 = "";
        String strDept1 = "";
        String strDept2 = "";
        String[] strlist;
        strlist = deptID.split("/");
        if (strlist.length == 1) {
            strDept2 = strlist[0];

            String strPIdSql1 = "SELECT PARENTDEPARTMENTID FROM ORGDEPARTMENT WHERE ID = '" + strDept2 + "'";
            strDept1 = DBSql.getString(strPIdSql1);
            // String strPIdSql0 = "SELECT PARENTDEPARTMENTID FROM ORGDEPARTMENT WHERE ID =
            // '" + strDept1 + "'";
            // strDept0 = DBSql.getString(strPIdSql0);
        } else {
            int i = 0;
            for (String strDep : strlist) {
                if (i == 0) {
                    // strDept0 = strDep;
                } else if (i == 1) {
                    strDept1 = strDep;
                } else if (i == 2) {
                    strDept2 = strDep;
                } else {
                    break;
                }
                i++;
            }
        }

        String strApprover = "";
        Map<String, Object> mapDirector = null;
        List<RowMap> lsDirector = null;

        if (("GWZJLD").equals(roleCode)) {
            // 直属领导(二级部门为单位)
            String strSql = "";
            /*
             * 优先查找经办人的汇报人 汇报人为空的情况下，按金字塔形状自下而上的查找配置的小红人
             */
            String strHbrSql = "SELECT REPORTTO,DEPARTMENTID FROM ORGUSER WHERE USERID='" + strJbr + "'";
            Map<String, Object> mapHbr = DBSql.getMap(strHbrSql, new Object[]{});
            String strHbr = "";
            if (null != mapHbr.get("REPORTTO")) {
                strHbr = mapHbr.get("REPORTTO").toString();
            }
            String strJbrDeptId = mapHbr.get("DEPARTMENTID").toString();
            if (UtilString.isNotEmpty(strHbr)) {
                strApprover += strHbr;
            } else {
                boolean bZjldLoop = true;
                String strZjldDep = strJbrDeptId;
                do {
                    strSql = "";
                    strSql += "SELECT USERID FROM ORGUSER WHERE ISMANAGER = '1' AND DEPARTMENTID='" + strZjldDep + "' ";
                    strSql += " UNION ALL ";
                    strSql += "SELECT USERID FROM ORGUSERMAP WHERE ISMANAGER = '1' AND DEPARTMENTID='" + strZjldDep
                            + "'";
                    // System.out.println("strSql:"+strSql);
                    lsDirector = DBSql.getMaps(strSql, mapDirector);
                    if (lsDirector.size() > 0) {
                        bZjldLoop = false;
                        for (int j = 0; j < lsDirector.size(); j++) {
                            if (j == 0) {
                                strApprover += ((RowMap) lsDirector.get(j)).getString("USERID");
                            } else {
                                strApprover += " " + ((RowMap) lsDirector.get(j)).getString("USERID");
                            }
                        }
                    } else {
                        String strParenSql = "SELECT PARENTDEPARTMENTID FROM ORGDEPARTMENT WHERE ID='" + strZjldDep
                                + "'";
                        strZjldDep = DBSql.getString(strParenSql);
                    }
                } while (bZjldLoop);
                // 退出循环条件，查到小红人即退出，不在继续查找
            }
        } else if (("GWJJLD").equals(roleCode)) {
            String strSql = "";
            // 间接领导(一级部门为单位)GW006
            strSql += "SELECT USERID FROM ORGUSER WHERE ISMANAGER = '1' AND DEPARTMENTID='" + strDept1 + "' ";
            strSql += " UNION ALL ";
            strSql += "SELECT USERID FROM ORGUSERMAP WHERE ISMANAGER = '1' AND DEPARTMENTID='" + strDept1 + "'";

            lsDirector = DBSql.getMaps(strSql, mapDirector);
            if (lsDirector.size() > 0) {
                for (int j = 0; j < lsDirector.size(); j++) {
                    if (j == 0) {
                        strApprover += ((RowMap) lsDirector.get(j)).getString("USERID");
                    } else {
                        strApprover += " " + ((RowMap) lsDirector.get(j)).getString("USERID");
                    }
                }
            }
        } else {
            String strSql = "SELECT ORGUSERMAP.USERID AS USERID FROM ORGROLE,ORGUSERMAP WHERE ORGROLE.ID = ORGUSERMAP.ROLEID AND ORGUSERMAP.DEPARTMENTID = '"
                    + strDept1 + "' AND ORGROLE.ROLENO = '" + roleCode + "'";

            lsDirector = DBSql.getMaps(strSql, mapDirector);
            if (lsDirector.size() > 0) {
                for (int j = 0; j < lsDirector.size(); j++) {
                    if (j == 0) {
                        strApprover += ((RowMap) lsDirector.get(j)).getString("USERID");
                    } else {
                        strApprover += " " + ((RowMap) lsDirector.get(j)).getString("USERID");
                    }
                }
            }
        }

        if (UtilString.isEmpty(strApprover)) {
            strApprover = "admin";
        }
        return strApprover;
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        String deptID = getParameter(s, 1);
        String roleCode = getParameter(s, 2);
        String strJbr = getParameter(s, 3); // 经办人
        String ApproverByDept = "";
        // 部门管理者获取
        ApproverByDept = getApprover(deptID, roleCode, strJbr);

        if (!UtilString.isEmpty(ApproverByDept)) {
            return ApproverByDept;
        } else {
            return "admin";
        }
    }
}
