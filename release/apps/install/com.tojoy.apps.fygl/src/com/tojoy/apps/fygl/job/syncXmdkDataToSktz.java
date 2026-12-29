package com.tojoy.apps.fygl.job;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import java.math.BigDecimal;
import java.sql.Connection;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;

public class syncXmdkDataToSktz implements IJob {

    public String getDescription() {
        return "每天的23点30分定时将项目到款表和收款单数据同步更新到收款台账表";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    @Override
    public void execute(JobExecutionContext jobExecutionContext) throws JobExecutionException {
        UserContext uc = UserContext.fromUID("admin");
        // 同步收款台账表中不存在的项目到款数据
        String strSlq1 = "SELECT BB_DATE,DKDWLB,DKBH,SB_DATE,XMBH,XMMC,DZDW,DZ_YEAR,DZ_DATE,HKKHNM,HKFS,HKZH,KDJE,YTK_DATE,"
                + "SJTK_DATE,TKJE,ZZDKJE,DK_DATE,KHID,KHNM,XMNM_LV1,XMNM_LV2,XMNM_LV3,KXXZ,DKLB,WKBH,QKJN_DATE,LYQYP,LYQUC,"
                + "LYQUA,SSQY,YGSSJT,YGSSSYB,YGSSGS,YGSSZJLTD,YGSSZJTD,YGSSJLTD,CYZXM,CYZGZDW,LJQJS_DATE,XMJSBL,YJSJE,HTBH,"
                + "DDBH FROM BO_TJ_XMDKSJ A WHERE NOT EXISTS (SELECT DKBH FROM BO_TJ_XMSKTZ B WHERE B.DKBH=A.DKBH)";
        List<RowMap> lsXmdkData1 = DBSql.getMaps(strSlq1, new Object[]{});
        BigDecimal bdZero = BigDecimal.ZERO;
        BigDecimal bdToFs = new BigDecimal("-1");
        if (lsXmdkData1 != null && !lsXmdkData1.isEmpty()) {
            List<BO> lsSktz = new ArrayList<>();
            for (RowMap rmXmdk : lsXmdkData1) {
                if (rmXmdk == null) {
                    continue;
                }
                BigDecimal bdTkje = dec(rmXmdk.get("TKJE"));
                BO boSktz = sktzDataEdit(rmXmdk);
                lsSktz.add(boSktz);
                if (bdTkje.compareTo(bdZero) > 0) {
                    // 退款数据使用独立BO，避免覆盖正常到款记录
                    BO boRefund = sktzDataEdit(rmXmdk);
                    boRefund.set("DATA_SRC", "6");
                    boRefund.set("KD_TK_JE", bdTkje.multiply(bdToFs));
                    lsSktz.add(boRefund);
                }
            }
            if (!lsSktz.isEmpty()) {
                SDK.getBOAPI().createDataBO("BO_TJ_XMSKTZ", lsSktz, uc);
            }
        }
        // 获取查询用的开始结束日期
        SimpleDateFormat dfRqgsh = new SimpleDateFormat("yyyy-MM-dd 00:00:00");
        Calendar nowDate = Calendar.getInstance();
        Date dKsDate = nowDate.getTime();
        String strKsrq = dfRqgsh.format(dKsDate);
        nowDate.add(Calendar.DATE, 1);
        Date dJsDate = nowDate.getTime();
        String strJsrq = dfRqgsh.format(dJsDate);

        String strSlq2 = "SELECT BB_DATE,DKDWLB,DKBH,SB_DATE,XMBH,XMMC,DZDW,DZ_YEAR,DZ_DATE,HKKHNM,HKFS,HKZH,KDJE,YTK_DATE,"
                + "SJTK_DATE,TKJE,ZZDKJE,DK_DATE,KHID,KHNM,XMNM_LV1,XMNM_LV2,XMNM_LV3,KXXZ,DKLB,WKBH,QKJN_DATE,LYQYP,LYQUC,"
                + "LYQUA,SSQY,YGSSJT,YGSSSYB,YGSSGS,YGSSZJLTD,YGSSZJTD,YGSSJLTD,CYZXM,CYZGZDW,LJQJS_DATE,XMJSBL,YJSJE,HTBH,"
                + "DDBH FROM BO_TJ_XMDKSJ A WHERE EXISTS (SELECT DKBH FROM BO_TJ_XMSKTZ B WHERE B.DKBH=A.DKBH) "
                + " AND UPDATEDATE>=TO_DATE(?,'yyyy-mm-dd hh24:mi:ss') AND UPDATEDATE<TO_DATE(?,'yyyy-mm-dd hh24:mi:ss')";
        List<RowMap> lsXmdkData2 = DBSql.getMaps(strSlq2, new Object[]{strKsrq, strJsrq});
        if (lsXmdkData2 != null && !lsXmdkData2.isEmpty()) {
            Connection conn = null;
            boolean oldAutoCommit = true;
            try {
                conn = DBSql.open();
                oldAutoCommit = conn.getAutoCommit();
                conn.setAutoCommit(false);
                List<BO> lsSktz = new ArrayList<BO>();
                for (RowMap rmXmdk : lsXmdkData2) {
                    if (rmXmdk == null) {
                        continue;
                    }
                    String strDkbh = rmXmdk.getString("DKBH");
                    DBSql.update(conn, "DELETE FROM BO_TJ_XMSKTZ WHERE DKBH=?", new Object[]{strDkbh});
                    BigDecimal bdTkje = dec(rmXmdk.get("TKJE"));
                    BO boSktz = sktzDataEdit(rmXmdk);
                    lsSktz.add(boSktz);
                    if (bdTkje.compareTo(bdZero) > 0) {
                        // 退款数据使用独立BO，避免覆盖正常到款记录
                        BO boRefund = sktzDataEdit(rmXmdk);
                        boRefund.set("DATA_SRC", "6");
                        boRefund.set("KD_TK_JE", bdTkje.multiply(bdToFs));
                        lsSktz.add(boRefund);
                    }
                }
                if (!lsSktz.isEmpty()) {
                    SDK.getBOAPI().createDataBO("BO_TJ_XMSKTZ", lsSktz, uc, conn);
                }
                conn.commit();
            } catch (Exception ex) {
                if (conn != null) {
                    try {
                        conn.rollback();
                    } catch (Exception ignore) {
                    }
                }
                throw new JobExecutionException("同步项目到款数据到收款台账失败: " + ex.getMessage(), ex);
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

    /**
     * 收款台账BO对象编辑
     *
     * @param rmXmdk
     * @return
     */
    private static BO sktzDataEdit(RowMap rmXmdk) {
        BO boSktz = new BO();
        // 到款数据
        // 数据来源
        boSktz.set("DATA_SRC", rmXmdk.get("DATA_SRC"));
        // 创建日期
        boSktz.set("BB_DATE", rmXmdk.get("BB_DATE"));
        // 到款单位类别
        boSktz.set("DKDWLB", rmXmdk.get("DKDWLB"));
        // 对款编号
        boSktz.set("DKBH", rmXmdk.get("DKBH"));
        // 上报日期
        boSktz.set("SB_DATE", rmXmdk.get("SB_DATE"));
        // 项目名称
        boSktz.set("XMMC", rmXmdk.get("XMMC"));
        // 到帐单位
        boSktz.set("DZDW", rmXmdk.get("DZDW"));
        // 到帐年份
        boSktz.set("DZ_YEAR", rmXmdk.get("DZ_YEAR"));
        // 到帐日期
        boSktz.set("DZ_DATE", rmXmdk.get("DZ_DATE"));
        // 汇款人名称
        boSktz.set("HKKHNM", rmXmdk.get("HKKHNM"));
        // 汇款方式
        boSktz.set("HKFS", rmXmdk.get("HKFS"));
        // 汇款账号
        boSktz.set("HKZH", rmXmdk.get("HKZH"));
        // 到(退)款金额
        boSktz.set("KD_TK_JE", rmXmdk.get("KDJE"));
        // 预退款时间
        boSktz.set("YTK_DATE", rmXmdk.get("YTK_DATE"));
        // 实际退款时间
        boSktz.set("SJTK_DATE", rmXmdk.get("SJTK_DATE"));
        // 最终到款金额
        boSktz.set("ZZDKJE", rmXmdk.get("ZZDKJE"));
        // 认款日期
        boSktz.set("DK_DATE", rmXmdk.get("DK_DATE"));
        // 客户ID
        boSktz.set("KHID", rmXmdk.get("KHID"));
        // 客户姓名
        boSktz.set("KHNM", rmXmdk.get("KHNM"));
        // 项目名称（一级）
        boSktz.set("XMNM_LV1", rmXmdk.get("XMNM_LV1"));
        // 项目名称（二级）
        boSktz.set("XMNM_LV2", rmXmdk.get("XMNM_LV2"));
        // 项目名称（三级）
        boSktz.set("XMNM_LV3", rmXmdk.get("XMNM_LV3"));
        // 款项性质
        boSktz.set("KXXZ", rmXmdk.get("KXXZ"));
        // 到款类别
        boSktz.set("DKLB", rmXmdk.get("DKLB"));
        // 尾款对应的定金对款编号
        boSktz.set("WKBH", rmXmdk.get("WKBH"));
        // 全款缴纳时间
        boSktz.set("QKJN_DATE", rmXmdk.get("QKJN_DATE"));
        // 联营区域（省份）
        boSktz.set("LYQYP", rmXmdk.get("LYQYP"));
        // 联营区域（地市）
        boSktz.set("LYQUC", rmXmdk.get("LYQUC"));
        // 联营区域（区县）
        boSktz.set("LYQUA", rmXmdk.get("LYQUA"));
        // 所属区域
        boSktz.set("SSQY", rmXmdk.get("SSQY"));
        // 员工所属集团
        boSktz.set("YGSSJT", rmXmdk.get("YGSSJT"));
        // 所属事业部
        boSktz.set("YGSSSYB", rmXmdk.get("YGSSSYB"));
        // 所属公司
        boSktz.set("YGSSGS", rmXmdk.get("YGSSGS"));
        // 所属总经理团队
        boSktz.set("YGSSZJLTD", rmXmdk.get("YGSSZJLTD"));
        // 所属总监团队
        boSktz.set("YGSSZJTD", rmXmdk.get("YGSSZJTD"));
        // 所属经理团队
        boSktz.set("YGSSJLTD", rmXmdk.get("YGSSJLTD"));
        // 服秘姓名
        boSktz.set("CYZXM", rmXmdk.get("CYZXM"));
        // 发工资单位
        boSktz.set("CYZGZDW", rmXmdk.get("CYZGZDW"));
        // 冷静期结束时间
        boSktz.set("LJQJS_DATE", rmXmdk.get("LJQJS_DATE"));
        // 项目结算比例
        boSktz.set("XMJSBL", rmXmdk.get("XMJSBL"));
        // 应结算金额
        boSktz.set("YJSJE", rmXmdk.get("YJSJE"));
        // 合同编号
        boSktz.set("HTBH", rmXmdk.get("HTBH"));
        // 订单编号
        boSktz.set("DDBH", rmXmdk.get("DDBH"));
        // 收款回写
        String strSkhxSql = "select XMMC_PK from BO_TJ_YC_SK_S where DKBH=? and ROWNUM=1";
        String strXmPk = DBSql.getString(strSkhxSql, new Object[]{rmXmdk.get("DKBH")});
        if (strXmPk != null && strXmPk.trim().length() > 0) {
            String strSkhxXmSql = "select XM_LV1_NM,XM_LV2_NM,XM_LV3_NM from BO_TJ_JTXM_DA where XM_LV3_PK=? and ROWNUM=1";
            RowMap rmSkhxXm = DBSql.getMap(strSkhxXmSql, new Object[]{strXmPk});
            if (rmSkhxXm != null) {
                // 项目名称一级（收款单回写）
                boSktz.set("HX_XMNM_LV1", rmSkhxXm.get("XM_LV1_NM"));
                // 项目名称二级（收款单回写）
                boSktz.set("HX_XMNM_LV2", rmSkhxXm.get("XM_LV2_NM"));
                // 项目名称三级（收款单回写）
                boSktz.set("HX_XMNM_LV3", rmSkhxXm.get("XM_LV3_NM"));
            }
        }
        return boSktz;
    }

    private static BigDecimal dec(Object value) {
        if (value == null) {
            return BigDecimal.ZERO;
        }
        String text = String.valueOf(value).trim();
        if (text.isEmpty()) {
            return BigDecimal.ZERO;
        }
        try {
            return new BigDecimal(text);
        } catch (Exception ex) {
            return BigDecimal.ZERO;
        }
    }
}
