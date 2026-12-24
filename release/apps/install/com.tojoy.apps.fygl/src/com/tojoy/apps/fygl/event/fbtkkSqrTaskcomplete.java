package com.tojoy.apps.fygl.event;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;

public class fbtkkSqrTaskcomplete extends ExecuteListener implements ExecuteListenerInterface {

	@Override
	public String getDescription() {
		return "申请人提交分贝通扣款申请后，补充更新扣款明细的扣款人员部门信息";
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
		List<BO> lsBoFbt = ctx.getBOQuery("BO_TJ_FBT_MX").list();
		for (BO boData : lsBoFbt) {
			String strId = boData.getString("ID");
			String strEmpCd = boData.getString("EMPLOYEE_CD");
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
			String updSql = "UPDATE BO_TJ_FBT_MX SET DEPT1='" + strDept1 + "',DEPT2='" + strDept2 + "',DEPT3='"
					+ strDept3 + "',DEPT4='" + strDept4 + "',DEPT5='" + strDept5 + "' WHERE ID='" + strId + "'";
			DBSql.update(updSql);
		}
	}

}
