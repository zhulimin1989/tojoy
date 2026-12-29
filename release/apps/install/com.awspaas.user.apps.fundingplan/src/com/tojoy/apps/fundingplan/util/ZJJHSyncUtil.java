package com.tojoy.apps.fundingplan.util;

import com.actionsoft.bpms.util.DBSql;

/**
 * 同步模板快照表 BO_EU_ZJJHYWXTB_M。
 * 原实现在每次视图加载/任务执行时分三条语句 delete/insert/update，
 * 中间会出现空表窗口并且并发时可能互相干扰。
 * 这里改为单个 PL/SQL 匿名块原子执行，并在 JVM 内同步串行化。
 */
public class ZJJHSyncUtil {
    private static final Object LOCK = new Object();

    public static void sync() {
        synchronized (LOCK) {
            DBSql.update("begin "
                    + "delete from BO_EU_ZJJHYWXTB_M; "
                    + "insert into BO_EU_ZJJHYWXTB_M select * from BO_EU_YWXTB_M; "
                    + "update BO_EU_ZJJHYWXTB_M set SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e' where TBZX='战略合作中心' and SSJT='3fae933b-adcf-4c07-b810-666e79bc937b'; "
                    + "end;");
        }
    }
}
