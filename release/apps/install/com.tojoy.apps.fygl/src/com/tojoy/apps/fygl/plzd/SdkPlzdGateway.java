package com.tojoy.apps.fygl.plzd;

import java.math.BigDecimal;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.sql.Types;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

import com.actionsoft.bpms.org.model.CompanyModel;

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
	/** 现金流支付台账表名 */
	private static final String XJL_ZFTZ_TABLE = "BO_TJ_XJL_ZFTZ";
	/** 费用查询台账表名 */
	private static final String FYCX_TABLE = "BO_TJ_FYCX";
	/** 费用查询全量切换时表锁等待秒数 */
	private static final int FYCX_TABLE_LOCK_WAIT_SECONDS = 3;
	/** 现金流台账每批提交的单据数 */
	private static final int LEDGER_DOC_CHUNK_SIZE = 50;

	private static final String[] XJL_ZFTZ_SYSTEM_COLUMNS = { "ID", "ORGID", "BINDID", "CREATEDATE", "CREATEUSER",
			"UPDATEDATE", "UPDATEUSER", "PROCESSDEFID", "ISEND" };
	private static final String[] XJL_ZFTZ_BUSINESS_COLUMNS = { "JBR_ID", "JBR", "JBRBM", "DJLX", "DJRQ", "DJBH", "JSFS",
			"HTBH", "ZFSY", "SKDW", "SKYG_ID", "SKYG", "FKDW", "HSBM_LV3", "HSBM_LV2", "HSBM_LV1", "FKJT", "FKJEHJ",
			"FKLX", "FKRQ", "FKYT", "MXJE", "YWLX_LV3", "YWLX_LV2", "YWLX_LV1", "XMMC_LV3", "XMMC_LV2", "XMMC_LV1",
			"CBXT", "REMARKS", "SKZH", "FKDW_PK", "ZXFL", "YWX" };
	private static final String[] XJL_ZFTZ_COLUMNS = concatColumns(XJL_ZFTZ_SYSTEM_COLUMNS, XJL_ZFTZ_BUSINESS_COLUMNS);
	private static final Set<String> XJL_ZFTZ_ALLOWED_BO_FIELDS = new HashSet<String>();
	private static final String XJL_ZFTZ_INSERT_SQL = buildInsertSql(XJL_ZFTZ_TABLE, XJL_ZFTZ_COLUMNS);
	private static final Set<String> XJL_ZFTZ_DATE_COLUMNS = new HashSet<String>(Arrays.asList("DJRQ", "FKRQ"));
	private static final Set<String> XJL_ZFTZ_NUMBER_COLUMNS = new HashSet<String>(Arrays.asList("FKJEHJ", "MXJE"));

	private static final String[] FYCX_COLUMNS = { "ID", "ORGID", "BINDID", "CREATEDATE", "CREATEUSER", "UPDATEDATE",
			"UPDATEUSER", "PROCESSDEFID", "ISEND", "FTYWLX", "FTYWLX1", "FTYWLX2", "JSJE", "ADDUP", "FKJT", "ZXFL" };
	private static final Set<String> FYCX_ALLOWED_BO_FIELDS = new HashSet<String>(
			Arrays.asList("ID", "FTYWLX", "FTYWLX1", "FTYWLX2", "JSJE", "ADDUP", "FKJT", "ZXFL"));
	private static final String FYCX_INSERT_SQL = buildInsertSql(FYCX_TABLE, FYCX_COLUMNS);
	private static final Set<String> FYCX_DATE_COLUMNS = new HashSet<String>(Arrays.asList("CREATEDATE", "UPDATEDATE"));

	static {
		XJL_ZFTZ_ALLOWED_BO_FIELDS.add("ID");
		XJL_ZFTZ_ALLOWED_BO_FIELDS.add("PROCESSDEFID");
		XJL_ZFTZ_ALLOWED_BO_FIELDS.addAll(Arrays.asList(XJL_ZFTZ_BUSINESS_COLUMNS));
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

	// ------------------------------------------------------------------
	// 现金流支付台账写入（BO_TJ_XJL_ZFTZ）：确定性ID + JDBC批量 + 单据级幂等
	// ------------------------------------------------------------------

	private static final class LedgerGroup {
		final List<BO> rows;
		final String bindId;
		final String djbh;

		LedgerGroup(List<BO> rows, String bindId, String djbh) {
			this.rows = rows;
			this.bindId = bindId;
			this.djbh = djbh;
		}
	}

	@Override
	public void insertLedgerGroups(List<List<BO>> groups, List<String> bindIds, String user) {
		if (groups == null || groups.isEmpty()) {
			return;
		}
		Connection conn = null;
		PreparedStatement ps = null;
		boolean oldAutoCommit = true;
		try {
			conn = DBSql.open();
			oldAutoCommit = conn.getAutoCommit();
			conn.setAutoCommit(false);
			String orgId = resolveOrgId(user);
			Timestamp now = new Timestamp(System.currentTimeMillis());
			ps = conn.prepareStatement(XJL_ZFTZ_INSERT_SQL);
			for (int from = 0; from < groups.size(); from += LEDGER_DOC_CHUNK_SIZE) {
				int to = Math.min(groups.size(), from + LEDGER_DOC_CHUNK_SIZE);
				List<LedgerGroup> chunk = collectLedgerGroups(groups, bindIds, from, to);
				if (chunk.isEmpty()) {
					continue;
				}
				Set<String> existing = queryExistingDjbhs(conn, chunk);
				List<LedgerGroup> toInsert = new ArrayList<LedgerGroup>();
				for (LedgerGroup item : chunk) {
					if (!UtilString.isEmpty(item.djbh) && existing.contains(item.djbh)) {
						continue;
					}
					toInsert.add(item);
				}
				if (toInsert.isEmpty()) {
					conn.commit();
					continue;
				}
				try {
					addLedgerBatch(ps, toInsert, user, orgId, now);
					ps.executeBatch();
					clearBatchQuietly(ps);
					conn.commit();
				} catch (Exception ex) {
					rollbackQuietly(conn);
					clearBatchQuietly(ps);
					if (isUniqueViolation(ex)) {
						// 并发或重复单据：拆成单张单据处理，已存在则跳过
						insertLedgerGroupsOneByOne(conn, ps, toInsert, user, orgId, now);
					} else {
						throw ex;
					}
				}
			}
		} catch (Exception ex) {
			rollbackQuietly(conn);
			if (ex instanceof RuntimeException) {
				throw (RuntimeException) ex;
			}
			throw new RuntimeException("写入现金流支付台账失败: " + ex.getMessage(), ex);
		} finally {
			if (ps != null) {
				try {
					ps.close();
				} catch (Exception ignore) {
				}
			}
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

	private static List<LedgerGroup> collectLedgerGroups(List<List<BO>> groups, List<String> bindIds, int from, int to) {
		List<LedgerGroup> chunk = new ArrayList<LedgerGroup>();
		Set<String> seenDjbhs = new HashSet<String>();
		for (int i = from; i < to; i++) {
			List<BO> rows = groups.get(i);
			if (rows == null || rows.isEmpty()) {
				continue;
			}
			String djbh = getBoString(rows.get(0), "DJBH");
			if (!UtilString.isEmpty(djbh) && !seenDjbhs.add(djbh)) {
				continue;
			}
			String bindId = bindIds != null && i < bindIds.size() ? bindIds.get(i) : "";
			chunk.add(new LedgerGroup(rows, bindId, djbh));
		}
		return chunk;
	}

	private static Set<String> queryExistingDjbhs(Connection conn, List<LedgerGroup> chunk) throws SQLException {
		Set<String> result = new HashSet<String>();
		List<String> djBhs = new ArrayList<String>();
		for (LedgerGroup item : chunk) {
			if (!UtilString.isEmpty(item.djbh)) {
				djBhs.add(item.djbh);
			}
		}
		if (djBhs.isEmpty()) {
			return result;
		}
		StringBuilder sql = new StringBuilder("SELECT DJBH FROM ").append(XJL_ZFTZ_TABLE).append(" WHERE DJBH IN (");
		for (int i = 0; i < djBhs.size(); i++) {
			if (i > 0) {
				sql.append(',');
			}
			sql.append('?');
		}
		sql.append(')');
		PreparedStatement ps = null;
		ResultSet rs = null;
		try {
			ps = conn.prepareStatement(sql.toString());
			for (int i = 0; i < djBhs.size(); i++) {
				ps.setString(i + 1, djBhs.get(i));
			}
			rs = ps.executeQuery();
			while (rs.next()) {
				String value = rs.getString(1);
				if (value != null) {
					result.add(value);
				}
			}
		} finally {
			closeQuietly(rs);
			closeQuietly(ps);
		}
		return result;
	}

	private static boolean existsDjbh(Connection conn, String djbh) throws SQLException {
		if (UtilString.isEmpty(djbh)) {
			return false;
		}
		PreparedStatement ps = null;
		ResultSet rs = null;
		try {
			ps = conn.prepareStatement("SELECT 1 FROM " + XJL_ZFTZ_TABLE + " WHERE DJBH = ? AND ROWNUM = 1");
			ps.setString(1, djbh);
			rs = ps.executeQuery();
			return rs.next();
		} finally {
			closeQuietly(rs);
			closeQuietly(ps);
		}
	}

	private void insertLedgerGroupsOneByOne(Connection conn, PreparedStatement ps, List<LedgerGroup> items, String user,
			String orgId, Timestamp now) throws Exception {
		for (LedgerGroup item : items) {
			if (existsDjbh(conn, item.djbh)) {
				conn.commit();
				continue;
			}
			try {
				addLedgerBatch(ps, Collections.singletonList(item), user, orgId, now);
				ps.executeBatch();
				clearBatchQuietly(ps);
				conn.commit();
			} catch (Exception ex) {
				rollbackQuietly(conn);
				clearBatchQuietly(ps);
				if (isUniqueViolation(ex) && existsDjbh(conn, item.djbh)) {
					conn.commit();
					continue;
				}
				throw ex;
			}
		}
	}

	private static void addLedgerBatch(PreparedStatement ps, List<LedgerGroup> items, String user, String orgId,
			Timestamp now) throws SQLException {
		for (LedgerGroup item : items) {
			for (BO bo : item.rows) {
				if (bo == null) {
					continue;
				}
				validateBoFields(bo, XJL_ZFTZ_ALLOWED_BO_FIELDS, XJL_ZFTZ_TABLE);
				bindXjlZftzRow(ps, bo, item.bindId, user, orgId, now);
				ps.addBatch();
			}
		}
	}

	private static void bindXjlZftzRow(PreparedStatement ps, BO bo, String bindId, String user, String orgId,
			Timestamp now) throws SQLException {
		for (int i = 0; i < XJL_ZFTZ_COLUMNS.length; i++) {
			String col = XJL_ZFTZ_COLUMNS[i];
			int idx = i + 1;
			if ("ID".equals(col)) {
				String id = getBoString(bo, "ID");
				if (UtilString.isEmpty(id)) {
					throw new IllegalArgumentException("现金流台账行ID为空，无法写入");
				}
				ps.setString(idx, id);
			} else if ("ORGID".equals(col)) {
				setNullableString(ps, idx, UtilString.isEmpty(orgId) ? null : orgId);
			} else if ("BINDID".equals(col)) {
				setNullableString(ps, idx, UtilString.isEmpty(bindId) ? null : bindId);
			} else if ("CREATEDATE".equals(col) || "UPDATEDATE".equals(col)) {
				ps.setTimestamp(idx, now);
			} else if ("CREATEUSER".equals(col) || "UPDATEUSER".equals(col)) {
				setNullableString(ps, idx, UtilString.isEmpty(user) ? null : user);
			} else if ("PROCESSDEFID".equals(col)) {
				setNullableString(ps, idx, getBoString(bo, "PROCESSDEFID"));
			} else if ("ISEND".equals(col)) {
				ps.setInt(idx, 0);
			} else if (XJL_ZFTZ_DATE_COLUMNS.contains(col)) {
				setNullableTimestamp(ps, idx, bo.get(col));
			} else if (XJL_ZFTZ_NUMBER_COLUMNS.contains(col)) {
				setNullableNumber(ps, idx, bo.get(col));
			} else {
				setNullableString(ps, idx, getBoString(bo, col));
			}
		}
	}

	// ------------------------------------------------------------------
	// 费用查询台账重建（BO_TJ_FYCX）：现有表锁 + JDBC批量短事务切换
	// ------------------------------------------------------------------

	@Override
	public void replaceStandaloneData(String boName, String deleteSql, Object[] deleteParams, List<BO> list,
			String bindId, String user) {
		checkSqlIdentifier(boName);
		Connection conn = null;
		boolean oldAutoCommit = true;
		try {
			conn = DBSql.open();
			oldAutoCommit = conn.getAutoCommit();
			conn.setAutoCommit(false);
			lockTableForRebuild(conn, boName);
			DBSql.update(conn, deleteSql, deleteParams == null ? new Object[] {} : deleteParams);
			if (list != null && !list.isEmpty()) {
				String orgId = resolveOrgId(user);
				Timestamp now = new Timestamp(System.currentTimeMillis());
				batchInsertFycxRows(conn, list, bindId, user, orgId, now);
			}
			conn.commit();
		} catch (Exception ex) {
			rollbackQuietly(conn);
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

	private static void lockTableForRebuild(Connection conn, String table) throws SQLException {
		PreparedStatement ps = null;
		try {
			ps = conn.prepareStatement("LOCK TABLE " + table + " IN SHARE ROW EXCLUSIVE MODE WAIT "
					+ FYCX_TABLE_LOCK_WAIT_SECONDS);
			ps.execute();
		} catch (SQLException ex) {
			if (isLockBusy(ex)) {
				throw new JobLockBusyException("fygl:zftz:fycx");
			}
			throw ex;
		} finally {
			closeQuietly(ps);
		}
	}

	private static boolean isLockBusy(SQLException ex) {
		SQLException cur = ex;
		while (cur != null) {
			int code = cur.getErrorCode();
			if (code == 54 || code == 30006) {
				return true;
			}
			String msg = cur.getMessage();
			if (msg != null && (msg.contains("ORA-00054") || msg.contains("ORA-30006"))) {
				return true;
			}
			cur = cur.getNextException();
		}
		return false;
	}

	private static boolean isUniqueViolation(Throwable ex) {
		Throwable cur = ex;
		while (cur != null) {
			if (cur instanceof SQLException) {
				for (SQLException one = (SQLException) cur; one != null; one = one.getNextException()) {
					int code = one.getErrorCode();
					if (code == 1) {
						return true;
					}
					String msg = one.getMessage();
					if (msg != null && msg.contains("ORA-00001")) {
						return true;
					}
				}
			}
			cur = cur.getCause();
		}
		return false;
	}

	private static void batchInsertFycxRows(Connection conn, List<BO> list, String bindId, String user, String orgId,
			Timestamp now) throws SQLException {
		PreparedStatement ps = null;
		try {
			ps = conn.prepareStatement(FYCX_INSERT_SQL);
			for (BO bo : list) {
				if (bo == null) {
					continue;
				}
				validateBoFields(bo, FYCX_ALLOWED_BO_FIELDS, FYCX_TABLE);
				bindFycxRow(ps, bo, bindId, user, orgId, now);
				ps.addBatch();
			}
			ps.executeBatch();
		} finally {
			closeQuietly(ps);
		}
	}

	private static void bindFycxRow(PreparedStatement ps, BO bo, String bindId, String user, String orgId,
			Timestamp now) throws SQLException {
		for (int i = 0; i < FYCX_COLUMNS.length; i++) {
			String col = FYCX_COLUMNS[i];
			int idx = i + 1;
			if ("ID".equals(col)) {
				String id = getBoString(bo, "ID");
				if (UtilString.isEmpty(id)) {
					id = UUID.randomUUID().toString();
				}
				ps.setString(idx, id);
			} else if ("ORGID".equals(col)) {
				setNullableString(ps, idx, UtilString.isEmpty(orgId) ? null : orgId);
			} else if ("BINDID".equals(col)) {
				setNullableString(ps, idx, UtilString.isEmpty(bindId) ? null : bindId);
			} else if ("CREATEDATE".equals(col) || "UPDATEDATE".equals(col)) {
				ps.setTimestamp(idx, now);
			} else if ("CREATEUSER".equals(col) || "UPDATEUSER".equals(col)) {
				setNullableString(ps, idx, UtilString.isEmpty(user) ? null : user);
			} else if ("PROCESSDEFID".equals(col)) {
				setNullableString(ps, idx, getBoString(bo, "PROCESSDEFID"));
			} else if ("ISEND".equals(col)) {
				ps.setInt(idx, 0);
			} else if ("JSJE".equals(col) || "ADDUP".equals(col)) {
				setNullableString(ps, idx, formatAmountText(bo.get(col)));
			} else {
				setNullableString(ps, idx, getBoString(bo, col));
			}
		}
	}

	// ------------------------------------------------------------------
	// 通用小工具
	// ------------------------------------------------------------------

	private static String getBoString(BO bo, String field) {
		if (bo == null) {
			return null;
		}
		Object value = bo.get(field);
		return value == null ? null : String.valueOf(value);
	}

	private static void validateBoFields(BO bo, Set<String> allowed, String table) {
		Map<String, Object> values = bo.asMap();
		if (values == null || values.isEmpty()) {
			return;
		}
		for (String key : values.keySet()) {
			if (!allowed.contains(key)) {
				throw new RuntimeException("写入[" + table + "]遇到未配置字段[" + key + "]，请先更新SdkPlzdGateway字段映射");
			}
		}
	}

	private static void setNullableString(PreparedStatement ps, int idx, String value) throws SQLException {
		if (value == null) {
			ps.setNull(idx, Types.VARCHAR);
		} else {
			ps.setString(idx, value);
		}
	}

	private static void setNullableTimestamp(PreparedStatement ps, int idx, Object value) throws SQLException {
		Timestamp ts = toTimestamp(value);
		if (ts == null) {
			ps.setNull(idx, Types.TIMESTAMP);
		} else {
			ps.setTimestamp(idx, ts);
		}
	}

	private static void setNullableNumber(PreparedStatement ps, int idx, Object value) throws SQLException {
		if (value == null) {
			ps.setNull(idx, Types.NUMERIC);
			return;
		}
		if (value instanceof BigDecimal) {
			ps.setBigDecimal(idx, (BigDecimal) value);
			return;
		}
		if (value instanceof Number) {
			ps.setBigDecimal(idx, new BigDecimal(value.toString()));
			return;
		}
		String s = String.valueOf(value).trim();
		if (s.isEmpty()) {
			ps.setNull(idx, Types.NUMERIC);
		} else {
			ps.setBigDecimal(idx, new BigDecimal(s));
		}
	}

	private static Timestamp toTimestamp(Object value) {
		if (value == null) {
			return null;
		}
		if (value instanceof Timestamp) {
			return (Timestamp) value;
		}
		if (value instanceof Date) {
			return new Timestamp(((Date) value).getTime());
		}
		String s = String.valueOf(value).trim();
		if (s.isEmpty()) {
			return null;
		}
		String normalized = s.replace('T', ' ').replace('/', '-');
		if (normalized.length() == 10) {
			normalized = normalized + " 00:00:00";
		}
		try {
			return Timestamp.valueOf(normalized);
		} catch (IllegalArgumentException ex) {
			String[] patterns = { "yyyy-MM-dd HH:mm:ss", "yyyy-MM-dd", "yyyy-M-d H:m:s", "yyyy-M-d" };
			for (String pattern : patterns) {
				try {
					SimpleDateFormat format = new SimpleDateFormat(pattern);
					format.setLenient(false);
					Date parsed = format.parse(normalized);
					return new Timestamp(parsed.getTime());
				} catch (ParseException ignore) {
				}
			}
			throw new IllegalArgumentException("无法解析日期值[" + value + "]", ex);
		}
	}

	private static String formatAmountText(Object value) {
		if (value == null) {
			return null;
		}
		if (value instanceof BigDecimal) {
			BigDecimal bd = (BigDecimal) value;
			return bd.stripTrailingZeros().toPlainString();
		}
		return String.valueOf(value);
	}

	private static String resolveOrgId(String user) {
		try {
			if (UtilString.isEmpty(user)) {
				return null;
			}
			CompanyModel company = SDK.getORGAPI().getCompanyByUser(user);
			return company == null ? null : company.getId();
		} catch (Exception ex) {
			return null;
		}
	}

	private static String[] concatColumns(String[] first, String[] second) {
		String[] result = new String[first.length + second.length];
		System.arraycopy(first, 0, result, 0, first.length);
		System.arraycopy(second, 0, result, first.length, second.length);
		return result;
	}

	private static String buildInsertSql(String table, String[] columns) {
		StringBuilder cols = new StringBuilder();
		StringBuilder ph = new StringBuilder();
		for (int i = 0; i < columns.length; i++) {
			if (i > 0) {
				cols.append(',');
				ph.append(',');
			}
			cols.append(columns[i]);
			ph.append('?');
		}
		return "insert into " + table + " (" + cols + ") values (" + ph + ")";
	}

	private static void checkSqlIdentifier(String name) {
		if (name == null || !name.matches("[A-Za-z0-9_]+")) {
			throw new IllegalArgumentException("非法SQL标识符[" + name + "]");
		}
	}

	private static void rollbackQuietly(Connection conn) {
		if (conn != null) {
			try {
				conn.rollback();
			} catch (Exception ignore) {
			}
		}
	}

	private static void clearBatchQuietly(PreparedStatement ps) {
		if (ps != null) {
			try {
				ps.clearBatch();
			} catch (Exception ignore) {
			}
		}
	}

	private static void closeQuietly(ResultSet rs) {
		if (rs != null) {
			try {
				rs.close();
			} catch (Exception ignore) {
			}
		}
	}

	private static void closeQuietly(PreparedStatement ps) {
		if (ps != null) {
			try {
				ps.close();
			} catch (Exception ignore) {
			}
		}
	}
}
