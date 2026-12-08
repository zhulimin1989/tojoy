package com.awspaas.user.apps.tianjiu.base.job;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.org.dao.OrgDaoFactory;
import com.actionsoft.bpms.org.model.UserModel;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import java.util.List;

public class UpdateUserPassJob implements IJob {
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
		String defaultPassword = DBSql.getString("SELECT DEFAULT_PASSWORD FROM DEFAULT_PASSWORD");

		List<RowMap> userList = DBSql.getMaps("SELECT * FROM ORGUSER WHERE CLOSED = '0' and userid != 'admin'",
				new Object[0]);
		for (RowMap rowMap : userList) {
			UserModel um = SDK.getORGAPI().getUser(rowMap.getString("USERID"));
			String password = OrgDaoFactory.createUser().getPassword(rowMap.getString("USERID"), defaultPassword);
			DBSql.update("UPDATE ORGUSER SET PASSWORD = '" + password + "' WHERE USERID = '" + um.getUID() + "'");
		}
		SDK.getORGAPI().reloadUser();
	}
}