package com.awspaas.user.apps.financematter.at;

import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

import java.util.List;

public class getZssjReviewer extends AbstExpression {
    public String getDescription() {
        return "获取差旅申请的直属上级审批用户";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getZssjReviewer(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        String strBindId = getParameter(s, 1); // 流程实例ID
        ProcessInstance piTrip = SDK.getProcessAPI().getInstanceById(strBindId);
        String strCjUser = piTrip.getCreateUser();
        String strCreateUserDeptid = piTrip.getCreateUserDeptId();
        boolean bIsGlz = false;
        String strRtnUser = "";
        String strRoleTmp = "";
        String strIsMagerTmp = "";
        String strSql = "SELECT ISMANAGER,ROLEID FROM ORGUSER WHERE USERID='" + strCjUser
                + "' AND DEPARTMENTID='" + strCreateUserDeptid + "' UNION ALL "
                + "SELECT ISMANAGER,ROLEID FROM ORGUSERMAP WHERE USERID='" + strCjUser
                + "' AND DEPARTMENTID='" + strCreateUserDeptid + "'";
        List<RowMap> lsUserDatas = DBSql.getMaps(strSql, new Object[]{});
        for (RowMap strUserData : lsUserDatas) {
            String strIsMager = strUserData.getString("ISMANAGER");
            String strRoleid = strUserData.getString("ROLEID");
            // ab2d12cd-6f5d-4e66-8cce-5bdfc4c1c94c:单位负责人
            // 1670dada-007a-429b-b32d-7aae5b0b0282:分管领导
            // d05c949c-904f-46f8-b2ff-fc2572b807fd:总裁
            // e098d6ac-797e-4da7-bf8e-f038d46e75b8:CEO
            // b42a9cb7-4997-4afc-ac8f-f79212a7a265:董事长
            if ("1".equals(strIsMager)
                    || "ab2d12cd-6f5d-4e66-8cce-5bdfc4c1c94c".equals(strRoleid)
                    || "1670dada-007a-429b-b32d-7aae5b0b0282".equals(strRoleid)
                    || "d05c949c-904f-46f8-b2ff-fc2572b807fd".equals(strRoleid)
                    || "e098d6ac-797e-4da7-bf8e-f038d46e75b8".equals(strRoleid)
                    || "b42a9cb7-4997-4afc-ac8f-f79212a7a265".equals(strRoleid)) {
                bIsGlz = true;
                if ("1".equals(strIsMager)) {
                    strIsMagerTmp = "1";
                }
                strRoleTmp = strRoleid;
                break;
            }
        }
        if (bIsGlz) {
            if ("1".equals(strIsMagerTmp)) {
                boolean bLoop = true;
                String strDeptId = strCreateUserDeptid;
                do {
                    String strDwfzrSql = "SELECT ORGUSER.USERID FROM ORGUSERMAP,ORGUSER WHERE ORGUSERMAP.USERID=ORGUSER.USERID "
                            + "AND ORGUSERMAP.DEPARTMENTID='" + strDeptId
                            + "' AND ORGUSER.CLOSED=0 AND ORGUSERMAP.ROLEID='ab2d12cd-6f5d-4e66-8cce-5bdfc4c1c94c'";
                    String strDwfzr = DBSql.getString(strDwfzrSql);
                    if (strDwfzr.length() > 0) {
                        strRtnUser = strDwfzr;
                        bLoop = false;
                    } else {
                        String strPidSql = "SELECT PARENTDEPARTMENTID FROM ORGDEPARTMENT WHERE ID='" + strDeptId + "'";
                        strDeptId = DBSql.getString(strPidSql);
                    }
                } while (bLoop);
            } else {
                if ("ab2d12cd-6f5d-4e66-8cce-5bdfc4c1c94c".equals(strRoleTmp)) {
                    boolean bLoop = true;
                    String strDeptId = strCreateUserDeptid;
                    do {
                        String strDwfzrSql = "SELECT ORGUSER.USERID FROM ORGUSERMAP,ORGUSER WHERE ORGUSERMAP.USERID=ORGUSER.USERID "
                                + "AND ORGUSERMAP.DEPARTMENTID='" + strDeptId
                                + "' AND ORGUSER.CLOSED=0 AND ORGUSERMAP.ROLEID='1670dada-007a-429b-b32d-7aae5b0b0282'";
                        String strDwfzr = DBSql.getString(strDwfzrSql);
                        if (strDwfzr.length() > 0) {
                            strRtnUser = strDwfzr;
                            bLoop = false;
                        } else {
                            String strPidSql = "SELECT PARENTDEPARTMENTID FROM ORGDEPARTMENT WHERE ID='" + strDeptId + "'";
                            strDeptId = DBSql.getString(strPidSql);
                        }
                    } while (bLoop);
                }
                if ("1670dada-007a-429b-b32d-7aae5b0b0282".equals(strRoleTmp)) {
                    boolean bLoop = true;
                    String strDeptId = strCreateUserDeptid;
                    do {
                        String strDwfzrSql = "SELECT ORGUSER.USERID FROM ORGUSERMAP,ORGUSER WHERE ORGUSERMAP.USERID=ORGUSER.USERID "
                                + "AND ORGUSERMAP.DEPARTMENTID='" + strDeptId
                                + "' AND ORGUSER.CLOSED=0 AND ORGUSERMAP.ROLEID='d05c949c-904f-46f8-b2ff-fc2572b807fd'";
                        String strDwfzr = DBSql.getString(strDwfzrSql);
                        if (strDwfzr.length() > 0) {
                            strRtnUser = strDwfzr;
                            bLoop = false;
                        } else {
                            String strPidSql = "SELECT PARENTDEPARTMENTID FROM ORGDEPARTMENT WHERE ID='" + strDeptId + "'";
                            strDeptId = DBSql.getString(strPidSql);
                        }
                    } while (bLoop);
                }
                if ("d05c949c-904f-46f8-b2ff-fc2572b807fd".equals(strRoleTmp)) {
                    boolean bLoop = true;
                    String strDeptId = strCreateUserDeptid;
                    do {
                        String strDwfzrSql = "SELECT ORGUSER.USERID FROM ORGUSERMAP,ORGUSER WHERE ORGUSERMAP.USERID=ORGUSER.USERID "
                                + "AND ORGUSERMAP.DEPARTMENTID='" + strDeptId
                                + "' AND ORGUSER.CLOSED=0 AND ORGUSERMAP.ROLEID='e098d6ac-797e-4da7-bf8e-f038d46e75b8'";
                        String strDwfzr = DBSql.getString(strDwfzrSql);
                        if (strDwfzr.length() > 0) {
                            strRtnUser = strDwfzr;
                            bLoop = false;
                        } else {
                            String strPidSql = "SELECT PARENTDEPARTMENTID FROM ORGDEPARTMENT WHERE ID='" + strDeptId + "'";
                            strDeptId = DBSql.getString(strPidSql);
                        }
                    } while (bLoop);
                }
                if ("e098d6ac-797e-4da7-bf8e-f038d46e75b8".equals(strRoleTmp)) {
                    boolean bLoop = true;
                    String strDeptId = strCreateUserDeptid;
                    do {
                        String strDwfzrSql = "SELECT ORGUSER.USERID FROM ORGUSERMAP,ORGUSER WHERE ORGUSERMAP.USERID=ORGUSER.USERID "
                                + "AND ORGUSERMAP.DEPARTMENTID='" + strDeptId
                                + "' AND ORGUSER.CLOSED=0 AND ORGUSERMAP.ROLEID='b42a9cb7-4997-4afc-ac8f-f79212a7a265'";
                        String strDwfzr = DBSql.getString(strDwfzrSql);
                        if (strDwfzr.length() > 0) {
                            strRtnUser = strDwfzr;
                            bLoop = false;
                        } else {
                            String strPidSql = "SELECT PARENTDEPARTMENTID FROM ORGDEPARTMENT WHERE ID='" + strDeptId + "'";
                            strDeptId = DBSql.getString(strPidSql);
                        }
                    } while (bLoop);
                }
                if ("b42a9cb7-4997-4afc-ac8f-f79212a7a265".equals(strRoleTmp)) {
                    strRtnUser = "admin";
                }
            }
        } else {
            boolean bLoop = true;
            String strDeptId = strCreateUserDeptid;
            do {
                String strManagerSql = "SELECT USERID,DEPARTMENTID FROM ORGUSER WHERE DEPARTMENTID='" + strDeptId
                        + "' AND ISMANAGER=1 AND CLOSED=0 UNION ALL "
                        + "SELECT ORGUSER.USERID,ORGUSER.DEPARTMENTID FROM ORGUSERMAP,ORGUSER WHERE ORGUSERMAP.USERID=ORGUSER.USERID "
                        + " AND ORGUSERMAP.DEPARTMENTID='" + strDeptId + "' AND ORGUSERMAP.ISMANAGER=1 AND ORGUSER.CLOSED=0";
                List<RowMap> lsZgClData = DBSql.getMaps(strManagerSql, new Object[]{});
                if (lsZgClData.size() > 0) {
                    for (RowMap strZgData : lsZgClData) {
                        strRtnUser = strZgData.getString("USERID");
                        break;
                    }
                    bLoop = false;
                } else {
                    String strPidSql = "SELECT PARENTDEPARTMENTID FROM ORGDEPARTMENT WHERE ID='" + strDeptId + "'";
                    strDeptId = DBSql.getString(strPidSql);
                }
            } while (bLoop);

        }
        if (strRtnUser.length() == 0) {
            strRtnUser = "admin";
        }
        return strRtnUser;
    }
}
