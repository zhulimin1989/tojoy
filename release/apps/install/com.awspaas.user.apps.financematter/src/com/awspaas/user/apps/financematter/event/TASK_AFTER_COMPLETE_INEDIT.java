package com.awspaas.user.apps.financematter.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;

import java.util.List;
import java.util.Map;

public class TASK_AFTER_COMPLETE_INEDIT extends ExecuteListener {
    public String getDescription() {
        return "提报的差旅补助字段信息再编辑";
    }

    public String getProvider() {
        return "ZZD";
    }

    public String getVersion() {
        return "1.0";
    }

    @Override
    public void execute(ProcessExecutionContext ctx) throws Exception {
        String strBInid = ctx.getProcessInstance().getId();
        Map<String, Object> map1 = null;
        String zbSql = "SELECT TB_USERID,DECLARATION_NO FROM BO_EU_TRAVEL_REPORTED WHERE BINDID='" + strBInid + "'";
        List<RowMap> lsData = DBSql.getMaps(zbSql, new Object[0]);
        String strTbUser = lsData.get(0).getString("TB_USERID");
        String strTbNo = lsData.get(0).getString("DECLARATION_NO");
        String sql = "SELECT ID,CCR_USERID FROM BO_EU_TRAVEL_SUBSIDY WHERE BINDID='" + strBInid + "'";
        List<RowMap> list1 = DBSql.getMaps(sql, map1);
        for (int i = 0; i < list1.size(); i++) {
            String strID = ((RowMap) list1.get(i)).getString("ID");
            String strUserId = ((RowMap) list1.get(i)).getString("CCR_USERID");
            String SZ_DEPT_LV0 = "";
            String SZ_DEPT_LV1 = "";
            String SZ_DEPT_LV2 = "";
            String strSzFullCd = "";
            if (strUserId.length() > 0) {
                String deptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='" + strUserId + "'";
                String strDeptId = DBSql.getString(deptSql);
                strSzFullCd = SDK.getRuleAPI().executeAtScript("@departmentPathName(org," + strDeptId + ")");
                strSzFullCd = strSzFullCd.substring(0, strSzFullCd.length() - 1);
                int l = 1;
                String[] strlist0 = strSzFullCd.split("/");
                for (String str0 : strlist0) {
                    if (l == 1) {
                        if (!UtilString.isEmpty(str0)) {
                            SZ_DEPT_LV0 = str0;
                        } else {
                            break;
                        }
                    }
                    if (l == 2) {
                        if (!UtilString.isEmpty(str0)) {
                            SZ_DEPT_LV1 = str0;
                        } else {
                            break;
                        }
                    }
                    if (l == 3) {
                        if (!UtilString.isEmpty(str0)) {
                            SZ_DEPT_LV2 = str0;
                        } else {
                            break;
                        }
                    }
                    if (l > 3) {
                        break;
                    }
                    l++;
                }
            }
            String updSql = "UPDATE BO_EU_TRAVEL_SUBSIDY SET SZ_DEPT_LV0='" + SZ_DEPT_LV0 + "',SZ_DEPT_LV1='"
                    + SZ_DEPT_LV1 + "',SZ_DEPT_FULL_CD='" + strSzFullCd + "',FYGS_GROUP='" + SZ_DEPT_LV0
                    + "',FYGS_DEPT_LV1='" + SZ_DEPT_LV1 + "',FYGS_DEPT_LV2='" + SZ_DEPT_LV2 + "',TB_USERID='"
                    + strTbUser + "',DECLARATION_NO='" + strTbNo + "' WHERE ID='" + strID + "'";
            // System.err.println("提报的差旅补助字段信息再编辑" + updSql);
            DBSql.update(updSql);
        }
    }
}
