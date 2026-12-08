package com.awspaas.user.apps.tianjiu.base.job;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import java.util.List;

public class mvLshtblSpUser implements IJob {

	@Override
	public void execute(JobExecutionContext jobExecutionContext) throws JobExecutionException {
		String strMvSql = "select PROCESSINSTID,TARGET from VIEW_EU_LSHT_SPR ORDER BY PROCESSINSTID";
		List<RowMap> lsMvData = DBSql.getMaps(strMvSql, new Object[] {});
		if (lsMvData.size() > 0) {
			String strOldBindId = "";
			String strSpr = "";
			for (RowMap rmMvData : lsMvData) {
				String strBindId = rmMvData.getString("PROCESSINSTID");
				String strUser = rmMvData.getString("TARGET");
				if (UtilString.isEmpty(strOldBindId) || strOldBindId.equals(strBindId)) {
					strOldBindId = strBindId;
					strSpr = strSpr + strUser;
					strSpr = strSpr + ",";
				} else {
					//strSpr = strSpr.substring(0, strSpr.length() - 1);
					String strUpdSql = "update BO_TJ_HTSQJL set HTSPRS='" + strSpr + "' where BINDID='" + strOldBindId
							+ "'";
					DBSql.update(strUpdSql);
					strSpr = "";
					strOldBindId = strBindId;
				}
			}
			//strSpr = strSpr.substring(0, strSpr.length() - 1);
			String strUpdSql = "update BO_TJ_HTSQJL set HTSPRS='" + strSpr + "' where BINDID='" + strOldBindId + "'";
			DBSql.update(strUpdSql);
		}
	}
}
