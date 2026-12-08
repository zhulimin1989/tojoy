package com.awspaas.user.apps.financematter.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;

import java.util.List;
import java.util.Map;

public class TASK_AFTER_COMPLETE_FBTXFMX extends ExecuteListener {
    public String getDescription() {
        return "分贝通消费明细提报信息提交时，更新费用所属人的部门信息";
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
        Map<String, Object> mapFbt = null;
        String strFbtSql = "SELECT ID,EMPLOYEE_CD FROM BO_EU_FENBEITONG_DETAIL WHERE BINDID='" + strBInid + "'";
        List<RowMap> listFbt = DBSql.getMaps(strFbtSql, mapFbt);
        for (int i = 0; i < listFbt.size(); i++) {
            String strId = ((RowMap) listFbt.get(i)).getString("ID");
            String strEmpCd = ((RowMap) listFbt.get(i)).getString("EMPLOYEE_CD");
            String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERNO='" + strEmpCd + "'";
            String strDeptId = DBSql.getString(strDeptSql);
            String strPathName = SDK.getRuleAPI().executeAtScript("@departmentPathName(org," + strDeptId + ")");
            String[] strlist = strPathName.split("/");
            String strDept1 = "";
            String strDept2 = "";
            String strDept3 = "";
            String strDept4 = "";
            String strDept5 = "";
            for (int j = 0; j < strlist.length; j++) {
                if (j == 0 && UtilString.isNotEmpty(strlist[j])) {
                    strDept1 = strlist[j];
                }
                if (j == 1 && UtilString.isNotEmpty(strlist[j])) {
                    strDept2 = strlist[j];
                }
                if (j == 2 && UtilString.isNotEmpty(strlist[j])) {
                    strDept3 = strlist[j];
                }
                if (j == 3 && UtilString.isNotEmpty(strlist[j])) {
                    strDept4 = strlist[j];
                }
                if (j == 4 && UtilString.isNotEmpty(strlist[j])) {
                    strDept5 = strlist[j];
                }
            }
            String updSql = "UPDATE BO_EU_FENBEITONG_DETAIL SET DEPT1='" + strDept1 + "',DEPT2='" + strDept2
                    + "',DEPT3='" + strDept3 + "',DEPT4='" + strDept4 + "',DEPT5='" + strDept5 + "' WHERE ID='" + strId
                    + "'";
            DBSql.update(updSql);
        }
    }
}
