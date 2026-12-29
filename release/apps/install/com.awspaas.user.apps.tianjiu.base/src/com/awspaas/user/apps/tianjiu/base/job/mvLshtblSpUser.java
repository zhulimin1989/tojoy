package com.awspaas.user.apps.tianjiu.base.job;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;

public class mvLshtblSpUser implements IJob {

	@Override
	public void execute(JobExecutionContext jobExecutionContext) throws JobExecutionException {
		String strMvSql = "select PROCESSINSTID,TARGET from VIEW_EU_LSHT_SPR ORDER BY PROCESSINSTID";
		List<RowMap> lsMvData = DBSql.getMaps(strMvSql, new Object[] {});
		if (lsMvData == null || lsMvData.isEmpty()) {
			return;
		}
		// 按流程实例分组并按出现顺序去重，确保每组第一条审批人记录不会丢失
		Map<String, LinkedHashSet<String>> sprMap = new LinkedHashMap<String, LinkedHashSet<String>>();
		for (RowMap rmMvData : lsMvData) {
			String strBindId = rmMvData.getString("PROCESSINSTID");
			String strUser = rmMvData.getString("TARGET");
			if (UtilString.isEmpty(strBindId) || UtilString.isEmpty(strUser)) {
				continue;
			}
			strBindId = strBindId.trim();
			strUser = strUser.trim();
			if (strBindId.isEmpty() || strUser.isEmpty()) {
				continue;
			}
			LinkedHashSet<String> users = sprMap.get(strBindId);
			if (users == null) {
				users = new LinkedHashSet<String>();
				sprMap.put(strBindId, users);
			}
			users.add(strUser);
		}
		for (Map.Entry<String, LinkedHashSet<String>> entry : sprMap.entrySet()) {
			StringBuilder strSpr = new StringBuilder();
			for (String user : entry.getValue()) {
				if (strSpr.length() > 0) {
					strSpr.append(",");
				}
				strSpr.append(user);
			}
			String strUpdSql = "update BO_TJ_HTSQJL set HTSPRS=? where BINDID=?";
			DBSql.update(strUpdSql, new Object[] { strSpr.toString(), entry.getKey() });
		}
	}
}
