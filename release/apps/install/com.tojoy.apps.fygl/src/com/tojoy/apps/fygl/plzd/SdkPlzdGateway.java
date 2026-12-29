package com.tojoy.apps.fygl.plzd;

import java.math.BigDecimal;
import java.sql.CallableStatement;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.Timestamp;
import java.sql.Types;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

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
import com.actionsoft.sdk.local.api.ProcessExecuteQuery;
import com.tojoy.apps.fygl.util.OrgApiProvider;
import com.tojoy.apps.fygl.util.fyglUtil;

/**
 * {@link PlzdGateway} 的 AWS PaaS 实现，封装 DBSql / SDK 调用。
 */
public class SdkPlzdGateway implements PlzdGateway, OrgApiProvider {

	/** 列表创建 BO 时每批行数，避免单批过大 */
	private static final int BO_CREATE_CHUNK_SIZE = 200;
	/** 批量归档每批 BINDID 数，避免 Oracle IN 超过 1000 项及单语句过大 */
	private static final int ARCHIVE_CHUNK_SIZE = 1000;
	/** 报销明细 BO 达到该行数时走 JDBC 批量插入，较平台逐条 BOAPI 创建大幅降低开销 */
	private static final int BX_BATCH_INSERT_MIN_ROWS = 200;
	/** JDBC 批量插入的 JDBC batch 分块大小 */
	private static final int BX_BATCH_INSERT_CHUNK_SIZE = 1000;
	private static final String BX_TABLE = "BO_TJ_YC_BX_S";
	/** 报销明细 BO 中由业务代码设置的列（与 BO_TJ_YC_BX_S 业务字段一致） */
	private static final String[] BX_BUSINESS_COLUMNS = {
			"YWZL", "FZLRMXXM", "XMMC", "BXMXJE", "YGXM", "YGBH", "FZLRMXXM_PK", "XMMC_PK",
			"ACCOUNT_DEPARTMENT", "ACCOUNT_DEPARTMENT_PK", "OLDXMMC", "OLDXMMC_PK", "HSBM_PK",
			"COST_TYPE", "COST_TYPE_PK", "DEPT_EXPENSE_ATTRIBUTE" };
	private static final Set<String> BX_BUSINESS_COLUMN_SET = new HashSet<String>(Arrays.asList(BX_BUSINESS_COLUMNS));
	private static final String BX_INSERT_SQL = buildBxInsertSql();

	/** 数据库锁会话句柄（key -> 持有锁的连接及lockhandle） */
	private final Map<String, DbLockHolder> lockHolders = new ConcurrentHashMap<String, DbLockHolder>();

	private static final class DbLockHolder {
		final Connection connection;
		final String lockHandle;
		final Thread owner;
		int depth = 1;

		DbLockHolder(Connection connection, String lockHandle) {
			this.connection = connection;
			this.lockHandle = lockHandle;
			this.owner = Thread.currentThread();
		}
	}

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
		try {
			ProcessExecuteQuery started = SDK.getProcessAPI().start(processInstance);
			List<TaskInstance> activeTasks = started == null ? null : started.fetchActiveTasks();
			if (activeTasks == null || activeTasks.isEmpty()) {
				throw new BPMNError("fygl", "流程启动后未找到首环节待办任务");
			}
			TaskInstance taskInst = activeTasks.get(0);
			SDK.getProcessAPI().setTrash(processInstance.getId(), false);
			SDK.getTaskAPI().setTrash(taskInst.getId(), false);
			return new ProcessHandle(processInstance, taskInst);
		} catch (RuntimeException ex) {
			// 启动/取待办失败时清理已创建的流程实例，避免产生孤儿流程
			if (processInstance != null) {
				try {
					SDK.getProcessAPI().deleteById(processInstance.getId(), uid);
				} catch (Exception ignore) {
				}
			}
			throw ex;
		}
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
		if (list == null || list.isEmpty()) {
			return;
		}
		ProcessHandle handle = (ProcessHandle) processHandle;
		if (BX_TABLE.equals(boName) && list.size() >= BX_BATCH_INSERT_MIN_ROWS) {
			batchInsertBxRows(list, handle, uc);
			return;
		}
		SDK.getBOAPI().create(boName, list, handle.processInstance, (UserContext) uc);
	}

	/**
	 * 报销明细 BO 走 JDBC 批量插入，替代平台逐条 BOAPI 创建的高开销路径。
	 * 事务保持在同一连接内，失败整体回滚；字段与平台创建结果保持一致。
	 */
	private void batchInsertBxRows(List<BO> list, ProcessHandle handle, Object uc) {
		ProcessInstance pi = handle.processInstance;
		String processId = pi.getId();
		String orgId = pi.getCreateUserOrgId();
		String processDefId = pi.getProcessDefId();
		UserContext userContext = uc == null ? null : (UserContext) uc;
		String userId = userContext == null ? pi.getCreateUser() : userContext.getUID();
		Timestamp now = new Timestamp(System.currentTimeMillis());
		Connection conn = null;
		boolean oldAutoCommit = true;
		try {
			conn = DBSql.open();
			oldAutoCommit = conn.getAutoCommit();
			conn.setAutoCommit(false);
			executeBxBatchInsert(conn, list, processId, orgId, userId, processDefId, now);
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
			throw new RuntimeException("批量创建报销明细BO失败: " + ex.getMessage(), ex);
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

	/** 在当前连接事务内执行报销明细批量插入，供正式路径与单元测试共用 */
	static void executeBxBatchInsert(Connection conn, List<BO> list, String processId, String orgId,
			String userId, String processDefId, Timestamp now) throws Exception {
		PreparedStatement ps = null;
		try {
			ps = conn.prepareStatement(BX_INSERT_SQL);
			int pending = 0;
			for (BO bo : list) {
				if (bo == null) {
					throw new RuntimeException("批量创建报销明细BO失败：存在空BO对象");
				}
				validateBxBoFields(bo);
				int idx = 1;
				ps.setString(idx++, UUID.randomUUID().toString());
				ps.setString(idx++, orgId);
				ps.setString(idx++, processId);
				ps.setTimestamp(idx++, now);
				ps.setString(idx++, userId);
				ps.setTimestamp(idx++, now);
				ps.setString(idx++, userId);
				ps.setString(idx++, processDefId);
				ps.setInt(idx++, 0);
				for (int i = 0; i < BX_BUSINESS_COLUMNS.length; i++) {
					String col = BX_BUSINESS_COLUMNS[i];
					Object value = bo.get(col);
					if (value == null) {
						ps.setNull(idx++, "BXMXJE".equals(col) ? Types.NUMERIC : Types.VARCHAR);
					} else if ("BXMXJE".equals(col)) {
						if (value instanceof BigDecimal) {
							ps.setBigDecimal(idx++, (BigDecimal) value);
						} else {
							ps.setBigDecimal(idx++, new BigDecimal(String.valueOf(value).trim()));
						}
					} else {
						ps.setString(idx++, String.valueOf(value));
					}
				}
				ps.addBatch();
				pending++;
				if (pending >= BX_BATCH_INSERT_CHUNK_SIZE) {
					ps.executeBatch();
					pending = 0;
				}
			}
			if (pending > 0) {
				ps.executeBatch();
			}
		} finally {
			if (ps != null) {
				try {
					ps.close();
				} catch (Exception ignore) {
				}
			}
		}
	}

	/** 防止 BO 后续新增字段时被批量插入静默丢弃，字段未配置时直接报错 */
	private static void validateBxBoFields(BO bo) {
		Map<String, Object> values = bo.asMap();
		if (values == null || values.isEmpty()) {
			return;
		}
		for (String key : values.keySet()) {
			if (!BX_BUSINESS_COLUMN_SET.contains(key)) {
				throw new RuntimeException("批量创建报销明细BO遇到未配置字段[" + key + "]，请先更新SdkPlzdGateway字段映射");
			}
		}
	}

	private static String buildBxInsertSql() {
		StringBuilder cols = new StringBuilder("ID,ORGID,BINDID,CREATEDATE,CREATEUSER,UPDATEDATE,UPDATEUSER,PROCESSDEFID,ISEND");
		StringBuilder ph = new StringBuilder("?,?,?,?,?,?,?,?,?");
		for (int i = 0; i < BX_BUSINESS_COLUMNS.length; i++) {
			cols.append(',').append(BX_BUSINESS_COLUMNS[i]);
			ph.append(",?");
		}
		return "insert into " + BX_TABLE + " (" + cols + ") values (" + ph + ")";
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

	@Override
	public boolean tryLock(String key, long timeoutSeconds) {
		if (UtilString.isEmpty(key)) {
			return true;
		}
		DbLockHolder existing = lockHolders.get(key);
		if (existing != null && existing.owner == Thread.currentThread()) {
			synchronized (existing) {
				existing.depth++;
			}
			return true;
		}
		Connection conn = null;
		try {
			conn = DBSql.open();
			CallableStatement alloc = conn.prepareCall("BEGIN DBMS_LOCK.ALLOCATE_UNIQUE(?, ?); END;");
			String lockHandle;
			try {
				alloc.setString(1, key);
				alloc.registerOutParameter(2, Types.VARCHAR);
				alloc.execute();
				lockHandle = alloc.getString(2);
			} finally {
				try {
					alloc.close();
				} catch (Exception ignore) {
				}
			}
			int timeout = (int) Math.min(Integer.MAX_VALUE, Math.max(0L, timeoutSeconds));
			CallableStatement req = conn.prepareCall("{? = call DBMS_LOCK.REQUEST(?, ?, ?)}");
			int rc;
			try {
				req.registerOutParameter(1, Types.INTEGER);
				req.setString(2, lockHandle);
				req.setInt(3, 6);
				req.setInt(4, timeout);
				req.execute();
				rc = req.getInt(1);
			} finally {
				try {
					req.close();
				} catch (Exception ignore) {
				}
			}
			if (rc != 0) {
				try {
					conn.close();
				} catch (Exception ignore) {
				}
				return false;
			}
			DbLockHolder holder = new DbLockHolder(conn, lockHandle);
			DbLockHolder prev = lockHolders.putIfAbsent(key, holder);
			if (prev != null) {
				releaseDbLock(holder);
				return false;
			}
			return true;
		} catch (Throwable ex) {
			if (conn != null) {
				try {
					conn.close();
				} catch (Exception ignore) {
				}
			}
			// 数据库锁不可用时退回单JVM锁，保证至少实例内串行
			return PlzdLocalLock.tryLock(key, timeoutSeconds);
		}
	}

	@Override
	public void unlock(String key) {
		if (UtilString.isEmpty(key)) {
			return;
		}
		DbLockHolder holder = lockHolders.get(key);
		if (holder != null && holder.owner == Thread.currentThread()) {
			boolean release = false;
			synchronized (holder) {
				holder.depth--;
				if (holder.depth <= 0) {
					release = true;
				}
			}
			if (release) {
				lockHolders.remove(key, holder);
				releaseDbLock(holder);
			}
			return;
		}
		PlzdLocalLock.unlock(key);
	}

	private void releaseDbLock(DbLockHolder holder) {
		if (holder == null) {
			return;
		}
		try {
			CallableStatement rel = holder.connection.prepareCall("{? = call DBMS_LOCK.RELEASE(?)}");
			try {
				rel.registerOutParameter(1, Types.INTEGER);
				rel.setString(2, holder.lockHandle);
				rel.execute();
			} finally {
				try {
					rel.close();
				} catch (Exception ignore) {
				}
			}
		} catch (Exception ignore) {
		} finally {
			try {
				holder.connection.close();
			} catch (Exception ignore) {
			}
		}
	}

	@Override
	public boolean cleanupProcess(Object processHandle, String userId) {
		if (!(processHandle instanceof ProcessHandle)) {
			return true;
		}
		ProcessHandle handle = (ProcessHandle) processHandle;
		String processId = handle.processInstance == null ? null : handle.processInstance.getId();
		if (UtilString.isEmpty(processId)) {
			return true;
		}
		boolean cleaned = true;
		String[] boNames = { "BO_TJ_YC_FKBX_M", "BO_TJ_YC_FK_S", "BO_TJ_YC_BX_S", "BO_TJ_YGWLMX" };
		for (String boName : boNames) {
			try {
				SDK.getBOAPI().removeByBindId(boName, processId);
			} catch (Exception ex) {
				cleaned = false;
			}
		}
		try {
			SDK.getProcessAPI().deleteById(processId, userId);
		} catch (Exception ex) {
			cleaned = false;
		}
		return cleaned;
	}

	@Override
	public void replaceStandaloneData(String boName, String deleteSql, Object[] deleteParams, List<BO> list,
			String bindId, String user) {
		Connection conn = null;
		boolean oldAutoCommit = true;
		try {
			conn = DBSql.open();
			oldAutoCommit = conn.getAutoCommit();
			conn.setAutoCommit(false);
			DBSql.update(conn, deleteSql, deleteParams == null ? new Object[] {} : deleteParams);
			if (list != null) {
				for (BO bo : list) {
					if (bo != null) {
						SDK.getBOAPI().create(boName, bo, bindId, user, conn);
					}
				}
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
			throw new RuntimeException("重建数据失败[" + boName + "]: " + ex.getMessage(), ex);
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

	@Override
	public void createStandaloneGroups(String boName, List<List<BO>> groups, List<String> bindIds, String user) {
		if (groups == null || groups.isEmpty()) {
			return;
		}
		Connection conn = null;
		boolean oldAutoCommit = true;
		try {
			conn = DBSql.open();
			oldAutoCommit = conn.getAutoCommit();
			conn.setAutoCommit(false);
			for (int i = 0; i < groups.size(); i++) {
				List<BO> list = groups.get(i);
				if (list == null || list.isEmpty()) {
					continue;
				}
				String bindId = bindIds != null && i < bindIds.size() ? bindIds.get(i) : "";
				for (BO bo : list) {
					if (bo != null) {
						SDK.getBOAPI().create(boName, bo, bindId, user, conn);
					}
				}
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
			throw new RuntimeException("批量创建分组数据失败[" + boName + "]: " + ex.getMessage(), ex);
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
}
