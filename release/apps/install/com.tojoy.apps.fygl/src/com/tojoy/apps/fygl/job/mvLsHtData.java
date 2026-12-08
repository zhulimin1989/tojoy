package com.tojoy.apps.fygl.job;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;

public class mvLsHtData implements IJob {
	public String getDescription() {
		return "将合同台账数据从BO_EU_HTTZ_MAIN表迁移到BO_TJ_HTSQJL表";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	@Override
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
		System.err.println("历史合同数据迁移========开始");
		try {
//			String strLsSql = "select ID,JBRID,CONTRACTNO,SHOUORFU,TOTAL_PAY,CONTRACTNAME,AMOUNT "
//					+ " from BO_EU_HTTZ_MAIN where IFLAST='1' and CONTRACTNO not in(select CON_NO from BO_TJ_HTSQJL)";
			String strLsSql = "select HT.ID,HT.JBRID,HT.CONTRACTNO,HT.SHOUORFU,HT.TOTAL_PAY,HT.CONTRACTNAME,HT.AMOUNT "
					+ " from BO_EU_HT_MAIN HT,WFC_PROCESS where HT.BINDID=WFC_PROCESS.ID and HT.CONTRACTNO "
					+ " not in (select CON_NO from BO_TJ_HTSQJL) and HT.IFLAST='1' and HT.ISEND='1' "
					+ " and WFC_PROCESS.CONTROLSTATE='end'";
			List<RowMap> lsBoLsZb = DBSql.getMaps(strLsSql, new Object[] {});
			List<BO> lsLsTmp = new ArrayList<>();
			SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			for (RowMap lsZb : lsBoLsZb) {
				BO boXbZb = new BO();
				String strBindId = lsZb.getString("ID");
				String srJbrId = lsZb.getString("JBRID");
				boXbZb.set("OPERATOR", srJbrId); // 经办人

				// 经办人部门
				String strJbrBmSql = "select DEPARTMENTID from ORGUSER where USERID='" + srJbrId + "'";
				String strJbrBm = DBSql.getString(strJbrBmSql);
				String strDeptPath = SDK.getRuleAPI().executeAtScript("@departmentPathId(org," + strJbrBm + ")");
				String strDeptPathNm = SDK.getRuleAPI().executeAtScript("@departmentPathName(org," + strJbrBm + ")");
				boXbZb.set("RESP_DEPT", strDeptPath);
				boXbZb.set("JBRBMNM", strDeptPathNm);
				String strConNo = lsZb.getString("CONTRACTNO");
				boXbZb.set("MA_CON_NO", ""); // 主合同编号CONTRACTNO
				boXbZb.set("CON_NO", strConNo); // 合同编号
				if (UtilString.isNotEmpty(strConNo)) {
					String strY = strConNo.substring(3, 7);
					String strM = strConNo.substring(7, 9);
					String strD = strConNo.substring(9, 11);
					String SignDt = strY + "-" + strM + "-" + strD + " 00:00:00";
					boXbZb.set("SIGN_DT", sdf.parse(SignDt));
				} else {
					boXbZb.set("SIGN_DT", sdf.parse("2022-12-30 00:00:00"));
				}

				// SHOUORFU
				if ("0".equals(lsZb.getString("SHOUORFU"))) {
					boXbZb.set("CON_TYPE_NM", "付款合同"); // 合同分类
					boXbZb.set("CON_CATEGORY", "0"); // 合同类别
					boXbZb.set("CON_TYPE_ID", "d0842e8f-c447-4206-ae07-c779fbb65a79"); // 合同分类ID
					boXbZb.set("CON_TYPE_LVL1", "d0842e8f-c447-4206-ae07-c779fbb65a79"); // 合同分类一级
					boXbZb.set("OCCURRED_AMT", lsZb.getString("TOTAL_PAY")); // 已付、已收金额
				}
				if ("1".equals(lsZb.getString("SHOUORFU"))) {
					boXbZb.set("CON_TYPE_NM", "收款合同"); // 合同分类
					boXbZb.set("CON_CATEGORY", "1"); // 合同类别
					boXbZb.set("CON_TYPE_ID", "1c817779-afbd-4757-aa8d-e79e2e211bea"); // 合同分类ID
					boXbZb.set("CON_TYPE_LVL1", "1c817779-afbd-4757-aa8d-e79e2e211bea"); // 合同分类一级
				}
				if ("2".equals(lsZb.getString("SHOUORFU"))) {
					boXbZb.set("CON_TYPE_NM", "开发项目合同"); // 合同分类
					boXbZb.set("CON_CATEGORY", "2"); // 合同类别
					boXbZb.set("CON_TYPE_ID", "094bba1e-e6ca-4fa2-b8f5-a3dd2a5ecf46"); // 合同分类ID
					boXbZb.set("CON_TYPE_LVL1", "094bba1e-e6ca-4fa2-b8f5-a3dd2a5ecf46"); // 合同分类一级
				}
				if ("3".equals(lsZb.getString("SHOUORFU"))) {
					boXbZb.set("CON_TYPE_NM", "框架合同"); // 合同分类
					boXbZb.set("CON_CATEGORY", "3"); // 合同类别
					boXbZb.set("CON_TYPE_ID", "963af319-2ad1-4873-bfe4-e06d68b81136"); // 合同分类ID
					boXbZb.set("CON_TYPE_LVL1", "963af319-2ad1-4873-bfe4-e06d68b81136"); // 合同分类一级
				}
				boXbZb.set("APV_ST", "审批完成"); // 审批状态
				boXbZb.set("CON_ST", "有效"); // 合同状态

				boXbZb.set("CON_NM", lsZb.getString("CONTRACTNAME")); // 合同名称
				boXbZb.set("CON_AMT", lsZb.getString("AMOUNT")); // 合同金额
				// boXbZb.set("KEY_CLAUSES", lsZb.getString("KEYWORD")); // 关键条款

				String strLsQsfSql = "SELECT CUSTNAME FROM BO_EU_CONTRACT_CUST_INFO WHERE BINDID='" + strBindId + "'";
				Map<String, Object> mapLsQsf = null;
				List<RowMap> lsLsQsf = DBSql.getMaps(strLsQsfSql, mapLsQsf);
				String strLsQsf = "";
				for (RowMap rmData : lsLsQsf) {
					strLsQsf = strLsQsf + rmData.getString("CUSTNAME");
					strLsQsf = strLsQsf + "|";
				}
				if (strLsQsf.length() > 0) {
					boXbZb.set("CON_PTY", strLsQsf.substring(0, strLsQsf.length() - 1)); // 签约方
				}
				lsLsTmp.add(boXbZb);
			}
			if (lsLsTmp.size() > 0) {
				UserContext uc = UserContext.fromUID("admin");
				SDK.getBOAPI().createDataBO("BO_TJ_HTSQJL", lsLsTmp, uc);
			}
			System.err.println("历史合同数据迁移========结束");
		} catch (Exception ex) {
			LogAPI.getLogger(this.getClass()).error("历史合同迁移异常", ex);
		}
	}

	/**
	 * 复制源文件至目标
	 *
	 * @author 张志东
	 * @param strSInstId
	 * @param strFileNm
	 * @param strJbr
	 * @param strTInstId
	 */
//	private void cpDcFile(String strSInstId, String strFileNm, String strJbr, String strTInstId) {
//		// 获取session会话串
//		SSOUtil ssoUtil = new SSOUtil();
//		String sid = ssoUtil.registerClientSessionNoPassword(strJbr, "cn", fyglConst.AWS_APPLICATION_SERVER_IP, "pc");
//		// 从一个会话串构建UserContext
//		UserContext _uc = UserContext.fromSessionId(sid);
//		// 源文件
//		String sFileValue = "FILES";
//		JSONObject joSData = new JSONObject();
//		joSData.put("boItemName", sFileValue);
//		joSData.put("processInstId", strSInstId);
//		joSData.put("taskInstId", "");
//		joSData.put("boId", "BO_EU_HTTZ_MAIN");
//		joSData.put("boDefId", "b522fee5-9f39-406f-adb6-24ff00d6a4b5");
//		String tGroupValue = joSData.toJSONString();
//		DCPluginProfile dcSProfile = DCProfileManager.getDCProfile(fyglConst.SYS_HT_APP_COE, "!form-ui-file-");
//		DCContext sourceDc = new DCContext(_uc, dcSProfile, fyglConst.SYS_HT_APP_COE, tGroupValue, sFileValue,
//				strFileNm);
//
//		// 目标文件
//		String tFileValue = "ORIG_FILE";
//		JSONObject joTData = new JSONObject();
//		joTData.put("boItemName", tFileValue);
//		joTData.put("processInstId", strTInstId);
//		joTData.put("taskInstId", "");
//		joTData.put("boId", "BO_TJ_HTSQJL");
//		joTData.put("boDefId", "51473b6c-0edf-4e3c-8c1b-332f7d571e15");
//		String sGroupValue = joTData.toJSONString();
//		DCPluginProfile dcTProfile = DCProfileManager.getDCProfile(fyglConst.SYS_FYGL_APP_COE, "!form-ui-file-");
//		DCContext targetDc = new DCContext(_uc, dcTProfile, fyglConst.SYS_FYGL_APP_COE, sGroupValue, tFileValue,
//				strFileNm);
//
//		// 复制源文件至目标
//		SDK.getDCAPI().copyDCFile(sourceDc, targetDc);
//	}
}
