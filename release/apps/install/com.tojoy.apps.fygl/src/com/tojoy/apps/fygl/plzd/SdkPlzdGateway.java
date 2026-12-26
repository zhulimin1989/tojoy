package com.tojoy.apps.fygl.plzd;

import java.sql.Connection;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.ORGAPI;
import com.tojoy.apps.fygl.util.OrgApiProvider;
import com.tojoy.apps.fygl.util.fyglUtil;

/**
 * {@link PlzdGateway} 的 AWS PaaS 实现，封装 DBSql / SDK 调用。
 */
public class SdkPlzdGateway implements PlzdGateway, OrgApiProvider {

	/** 列表创建 BO 时每批行数，避免单批过大 */
	private static final int BO_CREATE_CHUNK_SIZE = 200;
	/** 批量归档每批 BINDID 数，避免 Oracle IN 超过 1000 项及单语句过大 */
	private static final int ARCHIVE_CHUNK_SIZE = 500;

	@Override
	public ORGAPI getOrgAPI() {
		return SDK.getORGAPI();
	}

	/** 流程句柄：流程实例 + 首环节任务 */
	private static final class ProcessHandle {
		final ProcessInstance processInstance;
		final TaskInstance task;

		ProcessHandle(ProcessInstance processInstance, TaskInstance task) {
			this.processInstance = processInstance;
			this.task = task;
		}
	}

	@Override
	public List<RowMap> queryMaps(String sql, Object... params) {
		return DBSql.getMaps(sql, params);
	}

	@Override
	public RowMap queryMap(String sql, Object... params) {
		return DBSql.getMap(sql, params);
	}

	@Override
	public String queryString(String sql, Object... params) {
		return DBSql.getString(sql, params);
	}

	@Override
	public int update(String sql, Object... params) {
		return DBSql.update(sql, params);
	}

	@Override
	public int updateIn(String sqlPrefix, List<Object> prefixParams, String inColumn, List<String> inValues) {
		if (inValues == null || inValues.isEmpty()) {
			return 0;
		}
		StringBuilder sql = new StringBuilder(sqlPrefix);
		sql.append(" and ").append(inColumn).append(" in (");
		List<Object> args = new ArrayList<Object>();
		if (prefixParams != null) {
			args.addAll(prefixParams);
		}
		for (int i = 0; i < inValues.size(); i++) {
			if (i > 0) {
				sql.append(',');
			}
			sql.append('?');
			args.add(inValues.get(i));
		}
		sql.append(')');
		return DBSql.update(sql.toString(), args.toArray());
	}

	@Override
	public String sqlSet(String sql) {
		return SDK.getRuleAPI().executeAtScript("@sqlSet(" + sql + ",|)");
	}

	@Override
	public String departmentPathName(String deptId) {
		return SDK.getRuleAPI().executeAtScript("@departmentPathName(org," + deptId + ")");
	}

	@Override
	public String nextDjb() {
		return SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
	}

	@Override
	public String getJzbmidByBmqlj(String strBm, String uid) {
		try {
			return fyglUtil.getJzbmidByBmqlj(strBm, uid);
		} catch (Exception ex) {
			throw new BPMNError("fygl", "兼职部门路径[" + strBm + "]未找到对应的组织部门");
		}
	}

	@Override
	public Object startProcess(String defId, String uid, String jzbmId, String title) {
		ProcessInstance processInstance;
		if (UtilString.isEmpty(jzbmId)) {
			processInstance = SDK.getProcessAPI().createProcessInstance(defId, uid, title);
		} else {
			processInstance = SDK.getProcessAPI().createProcessInstance(defId, uid, jzbmId, null, title, null);
		}
		TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
		SDK.getProcessAPI().setTrash(processInstance.getId(), false);
		SDK.getTaskAPI().setTrash(taskInst.getId(), false);
		return new ProcessHandle(processInstance, taskInst);
	}

	@Override
	public void completeTask(Object processHandle, String userId) {
		ProcessHandle handle = (ProcessHandle) processHandle;
		SDK.getTaskAPI().completeTask(handle.task.getId(), userId);
	}

	@Override
	public void setProcessVariable(Object processHandle, String name, String value) {
		ProcessHandle handle = (ProcessHandle) processHandle;
		SDK.getProcessAPI().setVariable(handle.processInstance, name, value);
	}

	@Override
	public String getFormUrl(Object processHandle, String sid) {
		ProcessHandle handle = (ProcessHandle) processHandle;
		return SDK.getFormAPI().getFormURL("", sid, handle.processInstance.getId(), handle.task.getId(), 1, "", "", "");
	}

	@Override
	public BO queryBoDetail(String boName, String field, String value) {
		return SDK.getBOAPI().query(boName).addQuery(field + "=", value).detail();
	}

	@Override
	public void createBoByProcess(String boName, BO bo, Object processHandle, Object uc) {
		ProcessHandle handle = (ProcessHandle) processHandle;
		SDK.getBOAPI().create(boName, bo, handle.processInstance, (UserContext) uc);
	}

	@Override
	public void createBoListByProcess(String boName, List<BO> list, Object processHandle, Object uc) {
		ProcessHandle handle = (ProcessHandle) processHandle;
		SDK.getBOAPI().create(boName, list, handle.processInstance, (UserContext) uc);
	}

	@Override
	public void createStandaloneBo(String boName, BO bo, String bindId, String user) {
		SDK.getBOAPI().create(boName, bo, bindId, user);
	}

	@Override
	public void createStandaloneBoList(String boName, List<BO> list, String bindId, String user) {
		if (list == null || list.isEmpty()) {
			return;
		}
		for (int from = 0; from < list.size(); from += BO_CREATE_CHUNK_SIZE) {
			int to = Math.min(list.size(), from + BO_CREATE_CHUNK_SIZE);
			SDK.getBOAPI().create(boName, list.subList(from, to), bindId, user);
		}
	}

	@Override
	public void archiveAndRemove(String boName, String tzName, String bindId) {
		archiveAndRemoveBatch(boName, tzName, Collections.singletonList(bindId));
	}

	@Override
	public void archiveAndRemoveBatch(String boName, String tzName, List<String> bindIds) {
		if (bindIds == null || bindIds.isEmpty()) {
			return;
		}
		List<String> cols = archiveColumns(boName, tzName);
		String colList = join(cols, ",");
		Connection conn = null;
		boolean oldAutoCommit = true;
		try {
			conn = DBSql.open();
			oldAutoCommit = conn.getAutoCommit();
			conn.setAutoCommit(false);
			for (int from = 0; from < bindIds.size(); from += ARCHIVE_CHUNK_SIZE) {
				List<String> chunk = bindIds.subList(from, Math.min(bindIds.size(), from + ARCHIVE_CHUNK_SIZE));
				String ph = placeholders(chunk.size());
				Object[] args = chunk.toArray();
				// 源表与台账表列结构一致，按 BINDID 分块复制再删除，避免逐条 BOAPI query/copy/remove
				DBSql.update(conn, "insert into " + tzName + " (" + colList + ") select " + colList + " from " + boName + " where BINDID in (" + ph + ")", args);
				DBSql.update(conn, "delete from " + boName + " where BINDID in (" + ph + ")", args);
			}
			conn.commit();
		} catch (Exception ex) {
			if (conn != null) {
				try {
					conn.rollback();
				} catch (Exception ignore) {
				}
			}
			if (ex instanceof RuntimeException) {
				throw (RuntimeException) ex;
			}
			throw new RuntimeException("归档失败[" + boName + "->" + tzName + "]: " + ex.getMessage(), ex);
		} finally {
			if (conn != null) {
				try {
					conn.setAutoCommit(oldAutoCommit);
				} catch (Exception ignore) {
				}
				try {
					DBSql.close(conn);
				} catch (Exception ignore) {
				}
			}
		}
	}

	/** 查询源表和台账表的公共列（保持源表列顺序），兼容后续 BO 新增字段 */
	private List<String> archiveColumns(String boName, String tzName) {
		List<RowMap> rows = DBSql.getMaps("select COLUMN_NAME from USER_TAB_COLUMNS where TABLE_NAME=? "
				+ "and COLUMN_NAME in (select COLUMN_NAME from USER_TAB_COLUMNS where TABLE_NAME=?) order by COLUMN_ID",
				boName.toUpperCase(), tzName.toUpperCase());
		if (rows == null || rows.isEmpty()) {
			throw new RuntimeException("归档失败：源表与台账表共同字段为空[" + boName + "->" + tzName + "]");
		}
		List<String> cols = new ArrayList<String>(rows.size());
		for (RowMap r : rows) {
			cols.add(r.getString("COLUMN_NAME"));
		}
		return cols;
	}

	private static String join(List<String> list, String sep) {
		StringBuilder sb = new StringBuilder();
		for (int i = 0; i < list.size(); i++) {
			if (i > 0) {
				sb.append(sep);
			}
			sb.append(list.get(i));
		}
		return sb.toString();
	}

	private static String placeholders(int n) {
		StringBuilder sb = new StringBuilder();
		for (int i = 0; i < n; i++) {
			if (i > 0) {
				sb.append(',');
			}
			sb.append('?');
		}
		return sb.toString();
	}
}
