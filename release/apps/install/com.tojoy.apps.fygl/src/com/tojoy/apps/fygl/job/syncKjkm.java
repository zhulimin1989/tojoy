package com.tojoy.apps.fygl.job;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import java.util.Map;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.actionsoft.sdk.local.api.cc.RDSAPI;

public class syncKjkm implements IJob {

    public String getDescription() {
        return "定时从NCC系统同步现金流量表明细项目、项目名称档案数据";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    @Override
    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        SimpleDateFormat df2 = new SimpleDateFormat("yyyy-MM-dd 23:59:59");
        String beginDate = "";
        String endDate = "";

        String sql_date = "select BEGIN_DATE,END_DATE FROM BO_EU_START";
        Map<String, Object> map_date = DBSql.getMap(sql_date, new Object[]{});
        if (map_date != null) {
            // 手工执行
            beginDate = (String) map_date.get("BEGIN_DATE");
            endDate = (String) map_date.get("END_DATE");
        } else {
            // 系统定时执行
            Calendar calendar = Calendar.getInstance();
            // 得到前一天
            calendar.add(Calendar.DATE, -1);
            Date dateTmp = calendar.getTime();
            SimpleDateFormat df = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
            beginDate = df.format(dateTmp);

            Calendar nowDate = Calendar.getInstance();
            // 当天日期
            Date nDate = nowDate.getTime();
            endDate = df2.format(nDate);
        }
        // 现金流量项目档案
        syncXjllxmDa(beginDate, endDate);
        // 天九集团项目档案
        syncJtxmDa(beginDate, endDate);
    }

    /**
     * 现金流量项目档案
     *
     * @param beginDate 开始日期
     * @param endDate   结束日期
     */
    private void syncXjllxmDa(String beginDate, String endDate) {
        // NC系统数据库服务
        RDSAPI rdsapi = SDK.getCCAPI().getRDSAPI("e47e6044-0828-4a40-9d55-e306f41cec9a");

        String strLv3Sql = "SELECT d.pk_defdoc AS DA_ID,NVL(pd.pk_defdoc,1) AS PARENT_ID,d.name AS SZXMZZ,d.def1 AS UNIFIED_CD,"
                + " d.modifiedtime AS VERSION_DATE,d.enablestate AS CLOSED,d.mnecode AS MNECODE,bs.code as DJJZBS,  cbxt.NAME AS CBXT"
                + " FROM bd_defdoc d" + " LEFT JOIN bd_defdoclist l ON d.pk_defdoclist = l.pk_defdoclist"
                + " LEFT JOIN bd_defdoc pd ON pd.pk_defdoc = d.pid "
                + " LEFT JOIN bd_defdoc cbxt ON cbxt.pk_defdoc=d.def4 "
                + " LEFT JOIN bd_defdoc bs ON bs.pk_defdoc=d.def3 "
                + " WHERE l.code='GL0004' AND d.def2='3'"
                + " AND ((" + " TO_DATE(d.modifiedtime,'yyyy/mm/dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy/mm/dd hh24:mi:ss')" + " AND TO_DATE(d.modifiedtime,'yyyy/mm/dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy/mm/dd hh24:mi:ss')" + " ) OR ("
                + " TO_DATE(d.creationtime,'yyyy/mm/dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy/mm/dd hh24:mi:ss')" + " AND TO_DATE(d.creationtime,'yyyy/mm/dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy/mm/dd hh24:mi:ss')" + " ))";
        List<RowMap> lsLv3Data = rdsapi.getMaps(strLv3Sql);

        String strLv2Sql = "SELECT d.pk_defdoc AS DA_ID,NVL(pd.pk_defdoc,1) AS PARENT_ID,d.name AS SZXMZZ,d.def1 AS UNIFIED_CD,"
                + " d.modifiedtime AS VERSION_DATE,d.enablestate AS CLOSED,d.mnecode AS MNECODE" + " FROM bd_defdoc d"
                + " LEFT JOIN bd_defdoclist l ON d.pk_defdoclist = l.pk_defdoclist"
                + " LEFT JOIN bd_defdoc pd ON pd.pk_defdoc = d.pid" + " WHERE l.code='GL0004' AND d.def2='2'";
        List<RowMap> lsLv2Data = rdsapi.getMaps(strLv2Sql);

        String strLv1Sql = "SELECT d.pk_defdoc AS DA_ID,NVL(pd.pk_defdoc,1) AS PARENT_ID,d.name AS SZXMZZ,d.def1 AS UNIFIED_CD,"
                + " d.modifiedtime AS VERSION_DATE,d.enablestate AS CLOSED,d.mnecode AS MNECODE" + " FROM bd_defdoc d"
                + " LEFT JOIN bd_defdoclist l ON d.pk_defdoclist = l.pk_defdoclist"
                + " LEFT JOIN bd_defdoc pd ON pd.pk_defdoc = d.pid" + " WHERE l.code='GL0004' AND d.def2='1'";
        List<RowMap> lsLv1Data = rdsapi.getMaps(strLv1Sql);
        if (!lsLv3Data.isEmpty()) {
            String strUnfiedCd = "";
            for (RowMap rmData : lsLv3Data) {
                if (null != rmData.get("UNIFIED_CD")) {
                    strUnfiedCd = rmData.getString("UNIFIED_CD");
                } else {
                    LogAPI.getLogger(rmData.getString("SZXMZZ") + "的统一码为空！");
                }
                BO boXlxm = new BO();
                // 收支标识
                boXlxm.set("SZBS", rmData.getString("MNECODE"));
                // 版本日期
                boXlxm.set("VERSION_DATE", rmData.get("VERSION_DATE"));
                // 是否注销
                if ("2".equals(rmData.getString("CLOSED"))) {
                    boXlxm.set("CLOSED", "0");
                } else {
                    boXlxm.set("CLOSED", "1");
                }
                // 三级现金流量项目
                boXlxm.set("XL_LV3_NM", rmData.getString("SZXMZZ"));
                // 三级项目PK
                boXlxm.set("XL_LV3_PK", rmData.getString("UNIFIED_CD"));
                // 三级项目编码
                boXlxm.set("XL_LV3_CD", rmData.getString("DA_ID"));
                // 成本性态
                boXlxm.set("CBXT", rmData.getString("CBXT"));
                // 单据加载标识
                boXlxm.set("DJJZBS", rmData.getString("DJJZBS"));

                String str3Pcd = rmData.getString("PARENT_ID");
                for (RowMap rm2 : lsLv2Data) {
                    if (str3Pcd.equals(rm2.getString("DA_ID"))) {
                        // 二级现金流量项目
                        boXlxm.set("XL_LV2_NM", rm2.getString("SZXMZZ"));
                        // 二级项目PK
                        boXlxm.set("XL_LV2_PK", rm2.getString("UNIFIED_CD"));
                        // 二级项目编码
                        boXlxm.set("XL_LV2_CD", rm2.getString("DA_ID"));
                        String str2Pcd = rm2.getString("PARENT_ID");
                        for (RowMap rm1 : lsLv1Data) {
                            if (str2Pcd.equals(rm1.getString("DA_ID"))) {
                                // 一级现金流量项目
                                boXlxm.set("XL_LV1_NM", rm1.getString("SZXMZZ"));
                                // 一级项目PK
                                boXlxm.set("XL_LV1_PK", rm1.getString("UNIFIED_CD"));
                                // 一级项目编码
                                boXlxm.set("XL_LV1_CD", rm1.getString("DA_ID"));
                                break;
                            }
                        }
                        break;
                    }
                }
                BO boQueryData = SDK.getBOAPI().query("BO_TJ_XJLLXM_DA").addQuery("XL_LV3_PK=", strUnfiedCd)
                        .detail();
                if (null != boQueryData) {
                    boXlxm.setId(boQueryData.getId());
                    SDK.getBOAPI().update("BO_TJ_XJLLXM_DA", boXlxm);
                } else {
                    SDK.getBOAPI().createDataBO("BO_TJ_XJLLXM_DA", boXlxm, null);
                }
            }
        }
    }

    /**
     * 天九集团项目档案
     *
     * @param beginDate 开始日期
     * @param endDate   结束日期
     */
    private void syncJtxmDa(String beginDate, String endDate) {
        // NC系统数据库服务
        RDSAPI rdsapi = SDK.getCCAPI().getRDSAPI("e47e6044-0828-4a40-9d55-e306f41cec9a");
        String strLv3Sql = "SELECT d.pk_defdoc AS DA_ID,NVL(pd.pk_defdoc,1) AS PARENT_ID,d.name AS SSXM,d.def1 AS UNIFIED_CD,"
                + " d.modifiedtime AS VERSION_DATE,d.enablestate AS CLOSED" + " FROM bd_defdoc d"
                + " LEFT JOIN bd_defdoclist l ON d.pk_defdoclist = l.pk_defdoclist"
                + " LEFT JOIN bd_defdoc pd ON pd.pk_defdoc = d.pid" + " WHERE l.code = 'GL0003' AND d.def2='3'"
                + " AND ((" + " TO_DATE(d.modifiedtime,'yyyy/mm/dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy/mm/dd hh24:mi:ss')" + " AND TO_DATE(d.modifiedtime,'yyyy/mm/dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy/mm/dd hh24:mi:ss')" + " ) OR ("
                + " TO_DATE(d.creationtime,'yyyy/mm/dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy/mm/dd hh24:mi:ss')" + " AND TO_DATE(d.creationtime,'yyyy/mm/dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy/mm/dd hh24:mi:ss')" + " ))" + " ORDER BY pd.pk_defdoc desc";
        List<RowMap> lsLv3Data = rdsapi.getMaps(strLv3Sql, new Object[]{});

        String strLv2Sql = "SELECT d.pk_defdoc AS DA_ID,NVL(pd.pk_defdoc,1) AS PARENT_ID,d.name AS SSXM,d.def1 AS UNIFIED_CD,"
                + " d.modifiedtime AS VERSION_DATE,d.enablestate AS CLOSED" + " FROM bd_defdoc d"
                + " LEFT JOIN bd_defdoclist l ON d.pk_defdoclist = l.pk_defdoclist"
                + " LEFT JOIN bd_defdoc pd ON pd.pk_defdoc = d.pid" + " WHERE l.code = 'GL0003' AND d.def2='2'"
                + " ORDER BY pd.pk_defdoc desc";
        List<RowMap> lsLv2Data = rdsapi.getMaps(strLv2Sql);

        String strLv1Sql = "SELECT d.pk_defdoc AS DA_ID,NVL(pd.pk_defdoc,1) AS PARENT_ID,d.name AS SSXM,d.def1 AS UNIFIED_CD,"
                + " d.modifiedtime AS VERSION_DATE,d.enablestate AS CLOSED" + " FROM bd_defdoc d"
                + " LEFT JOIN bd_defdoclist l ON d.pk_defdoclist = l.pk_defdoclist"
                + " LEFT JOIN bd_defdoc pd ON pd.pk_defdoc = d.pid" + " WHERE l.code = 'GL0003' AND d.def2='1'"
                + " ORDER BY pd.pk_defdoc desc";
        List<RowMap> lsLv1Data = rdsapi.getMaps(strLv1Sql);
        if (!lsLv3Data.isEmpty()) {
            String strUnfiedCd = "";
            for (RowMap rmData : lsLv3Data) {
                if (null != rmData.get("UNIFIED_CD")) {
                    strUnfiedCd = rmData.getString("UNIFIED_CD");
                } else {
                    LogAPI.getLogger(rmData.getString("SZXMZZ") + "的统一码为空！");
                }
                BO boJtxm = new BO();
                // 版本日期
                boJtxm.set("VERSION_DATE", rmData.get("VERSION_DATE"));
                // 是否注销
                if ("2".equals(rmData.getString("CLOSED"))) {
                    boJtxm.set("CLOSED", "0");
                } else {
                    boJtxm.set("CLOSED", "1");
                }
                // 三级项目名称
                boJtxm.set("XM_LV3_NM", rmData.getString("SSXM"));
                // 三级项目PK
                boJtxm.set("XM_LV3_PK", rmData.getString("UNIFIED_CD"));
                // 三级项目编码
                boJtxm.set("XM_LV3_CD", rmData.getString("DA_ID"));
                String str3Pcd = rmData.getString("PARENT_ID");
                for (RowMap rm2 : lsLv2Data) {
                    if (str3Pcd.equals(rm2.getString("DA_ID"))) {
                        // 二级项目名称
                        boJtxm.set("XM_LV2_NM", rm2.getString("SSXM"));
                        // 二级项目PK
                        boJtxm.set("XM_LV2_PK", rm2.getString("UNIFIED_CD"));
                        // 二级项目编码
                        boJtxm.set("XM_LV2_CD", rm2.getString("DA_ID"));
                        String str2Pcd = rm2.getString("PARENT_ID");
                        for (RowMap rm1 : lsLv1Data) {
                            if (str2Pcd.equals(rm1.getString("DA_ID"))) {
                                // 一级项目名称
                                boJtxm.set("XM_LV1_NM", rm1.getString("SSXM"));
                                // 一级项目PK
                                boJtxm.set("XM_LV1_PK", rm1.getString("UNIFIED_CD"));
                                // 一级项目编码
                                boJtxm.set("XM_LV1_CD", rm1.getString("DA_ID"));
                                break;
                            }
                        }
                        break;
                    }
                }
                BO boQueryData = SDK.getBOAPI().query("BO_TJ_JTXM_DA").addQuery("XM_LV3_PK=", strUnfiedCd).detail();
                if (null != boQueryData) {
                    boJtxm.setId(boQueryData.getId());
                    SDK.getBOAPI().update("BO_TJ_JTXM_DA", boJtxm);
                } else {
                    SDK.getBOAPI().createDataBO("BO_TJ_JTXM_DA", boJtxm, null);
                }
            }
        }
    }
}
