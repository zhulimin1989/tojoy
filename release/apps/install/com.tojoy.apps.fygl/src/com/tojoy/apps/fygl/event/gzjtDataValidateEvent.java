package com.tojoy.apps.fygl.event;

import java.util.Map;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.dw.exec.event.ideimport.DataWindowValidateImport;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;

public class gzjtDataValidateEvent extends DataWindowValidateImport {

	public String getDescription() {
		return "工资计提数据导入校验事件";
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
		if (UtilString.isEmpty(bo.get("GZJT_FLD1"))) {
			errorMsg.put("GZJT_FLD1", "核算法人单位在档案中不存在！");
		} else {
			String strCkSql0 = "select UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
					+ bo.getString("GZJT_FLD1")
					+ "' group by UNIFIED_CD";
			strUnifiedCd = DBSql.getString(strCkSql0);
			if (UtilString.isEmpty(strUnifiedCd)) {
				errorMsg.put("GZJT_FLD1", "核算法人单位在档案中不存在！");
			} else {
				if (UtilString.isEmpty(bo.get("GZJT_FLD3"))) {
					errorMsg.put("GZJT_FLD3", "核算部门在部门档案中不存在！");
				} else {
					String strBm3 = bo.getString("GZJT_FLD3"); // 二级部门
					String strChkSql3 = "select COUNT(ID) AS HSBM from BO_TJ_TJFRBM_DA where PARENT_ID!='1' and CLOSED=0 and PK_ORG='"
							+ strUnifiedCd
							+ "' and DEPARTMENTNAME='"
							+ strBm3 + "'";
					int iXmcnt3 = DBSql.getInt(strChkSql3, "HSBM");
					if (iXmcnt3 == 0) {
						errorMsg.put("GZJT_FLD3", "核算部门在部门档案中不存在！");
					}
				}
			}
		}
//		if (UtilString.isEmpty(bo.get("GZJT_FLD18"))) {
//			errorMsg.put("GZJT_FLD18", "合同编号为空！");
//		} else {
//			String strHtCkSql = "SELECT COUNT(CON_NO) AS HTCNT FROM BO_TJ_HTSQJL WHERE CON_NO='" + bo.getString("GZJT_FLD18") + "'";
//			int iHtCk = DBSql.getInt(strHtCkSql, "HTCNT");
//			if (iHtCk == 0) {
//				errorMsg.put("GZJT_FLD18", "合同编号不存在！");
//			}
//		}
		if (!UtilString.isEmpty(bo.get("GZJT_FLD20"))) {
			String strBm = bo.getString("GZJT_FLD20");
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
						errorMsg.put("GZJT_FLD20", "兼任身份部门不存在！");
					}
				}
				if (iCnt > 1) {
					String strChkSql = "SELECT ID,PARENTDEPARTMENTID FROM ORGDEPARTMENT WHERE DEPARTMENTNAME='"
							+ strTmpBm + "' AND PARENTDEPARTMENTID='" + strPid + "'";
					RowMap rmBmData = DBSql.getMap(strChkSql, new Object[]{});
					if (UtilString.isEmpty(rmBmData.get("ID"))) {
						errorMsg.put("GZJT_FLD20", "兼任身份部门不存在！");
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
				errorMsg.put("GZJT_FLD20", "兼任身份部门不存在！");
			}
		}
		return bo;
	}

}
