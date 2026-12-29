package com.tojoy.apps.fundingplan.util;

import com.actionsoft.bpms.util.DBSql;

/**
 * 定时汇总任务幂等标记工具。
 * 通过标记表 BO_EU_FP_JOB_MARK 记录 JOBNAME + BINDID + PERIOD 是否已处理，
 * 避免定时任务重复执行时对累计金额重复累加。
 * 标记表不可用（如无建表权限）时自动降级为原有行为，不影响主流程。
 */
public class JobMarkUtil {
    private static final String TABLE = "BO_EU_FP_JOB_MARK";
    private static volatile Boolean tableReady = null;

    private static boolean ensureTable() {
        if (tableReady != null) {
            return tableReady.booleanValue();
        }
        synchronized (JobMarkUtil.class) {
            if (tableReady != null) {
                return tableReady.booleanValue();
            }
            try {
                DBSql.update("create table " + TABLE + " (JOBNAME VARCHAR2(64), BINDID VARCHAR2(64), PERIOD VARCHAR2(32), CREATEDATE DATE, CONSTRAINT PK_BO_EU_FP_JOB_MARK PRIMARY KEY (JOBNAME, BINDID, PERIOD))");
            } catch (Exception e) {
                // 表已存在或当前账号无建表权限，后续通过查询确认可用性
            }
            try {
                DBSql.getString("select count(*) from " + TABLE + " where 1=0");
                tableReady = Boolean.TRUE;
            } catch (Exception e) {
                tableReady = Boolean.FALSE;
                System.out.println("JobMarkUtil: 标记表 " + TABLE + " 不可用，任务按原方式执行:" + e.getMessage());
            }
            return tableReady.booleanValue();
        }
    }

    public static boolean isProcessed(String jobName, String bindId, String period) {
        if (bindId == null || bindId.isEmpty()) {
            return false;
        }
        if (!ensureTable()) {
            return false;
        }
        try {
            String v = DBSql.getString("select count(*) from " + TABLE + " where JOBNAME='" + esc(jobName) + "' and BINDID='" + esc(bindId) + "' and PERIOD='" + esc(period) + "'");
            return v != null && !"0".equals(v.trim());
        } catch (Exception e) {
            System.out.println("JobMarkUtil.isProcessed 异常:" + e.getMessage());
            return false;
        }
    }

    public static void markProcessed(String jobName, String bindId, String period) {
        if (bindId == null || bindId.isEmpty()) {
            return;
        }
        if (!ensureTable()) {
            return;
        }
        try {
            String v = DBSql.getString("select count(*) from " + TABLE + " where JOBNAME='" + esc(jobName) + "' and BINDID='" + esc(bindId) + "' and PERIOD='" + esc(period) + "'");
            if (v != null && !"0".equals(v.trim())) {
                return;
            }
            DBSql.update("insert into " + TABLE + " (JOBNAME, BINDID, PERIOD, CREATEDATE) values ('" + esc(jobName) + "', '" + esc(bindId) + "', '" + esc(period) + "', SYSDATE)");
        } catch (Exception e) {
            System.out.println("JobMarkUtil.markProcessed 异常:" + e.getMessage());
        }
    }

    private static String esc(String s) {
        return s == null ? "" : s.replace("'", "''");
    }
}
