package com.tojoy.apps.fygl.job;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.actionsoft.sdk.local.api.cc.RDSAPI;

public class syncFrGysCust implements IJob {
    public String getDescription() {
        return "定时从NCC系统同步供应商、客户数据";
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
        SimpleDateFormat df = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
        Calendar calendar = Calendar.getInstance();
        calendar.add(Calendar.DATE, -1); // 得到前一天
        Date dateTmp = calendar.getTime();
        String beginDate = df.format(dateTmp);
        Calendar nowDate = Calendar.getInstance();
        Date nDate = nowDate.getTime(); // 当天日期
        String endDate = df2.format(nDate);

        String sql_date = "select BEGIN_DATE,END_DATE FROM BO_EU_START";
        Map<String, Object> map_date = DBSql.getMap(sql_date, new Object[]{});
        if (map_date != null) {
            // 手工执行
            String strBegin = map_date.get("BEGIN_DATE") == null ? "" : String.valueOf(map_date.get("BEGIN_DATE")).trim();
            String strEnd = map_date.get("END_DATE") == null ? "" : String.valueOf(map_date.get("END_DATE")).trim();
            if (!strBegin.isEmpty()) {
                beginDate = strBegin;
            }
            if (!strEnd.isEmpty()) {
                endDate = strEnd;
            }
        }
        // 同步供应商数据
        getGysData(beginDate, endDate);
        // 同步客户数据
        getCustData(beginDate, endDate);
    }

    /**
     * 从NCC系统读取供应商信息
     *
     * @param beginDate 开始日期
     * @param endDate   结束日期
     */
    private void getGysData(String beginDate, String endDate) {
        String strSql = "SELECT DISTINCT s.taxpayerid AS UNIFIED_CD,s.enablestate AS CLOSED,s.name AS GYSNM,ba.accnum AS GYSACCTNO,bk.name AS KHHNM,s.supprop AS SUPPROP"
                + " FROM bd_supplier s"
                + " LEFT JOIN bd_custbank cb ON s.pk_supplier = cb.pk_cust AND nvl( cb.dr, 0 ) = 0 AND cb.accclass = 3"
                + " LEFT JOIN bd_bankaccsub sub ON sub.pk_bankaccsub = cb.pk_bankaccsub"
                + " LEFT JOIN bd_bankaccbas ba ON ba.pk_bankaccbas = sub.pk_bankaccbas AND cb.pk_bankaccbas = ba.pk_bankaccbas"
                + " LEFT JOIN bd_bankdoc bk ON bk.pk_bankdoc = ba.pk_bankdoc" + " WHERE nvl( s.dr, 0 ) = 0" + " AND (("
                + " TO_DATE(s.modifiedtime,'yyyy/mm/dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy/mm/dd hh24:mi:ss')" + " AND TO_DATE(s.modifiedtime,'yyyy/mm/dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy/mm/dd hh24:mi:ss')" + " ) OR ("
                + " TO_DATE(s.creationtime,'yyyy/mm/dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy/mm/dd hh24:mi:ss')" + " AND TO_DATE(s.creationtime,'yyyy/mm/dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy/mm/dd hh24:mi:ss')"
                + " ) OR ("
                + " TO_DATE(ba.creationtime,'yyyy/mm/dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy/mm/dd hh24:mi:ss')" + " AND TO_DATE(ba.creationtime,'yyyy/mm/dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy/mm/dd hh24:mi:ss')"
                + " ) OR ("
                + " TO_DATE(ba.modifiedtime,'yyyy/mm/dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy/mm/dd hh24:mi:ss')" + " AND TO_DATE(ba.modifiedtime,'yyyy/mm/dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy/mm/dd hh24:mi:ss')"
                + " ) OR ("
                + " TO_DATE(bk.creationtime,'yyyy/mm/dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy/mm/dd hh24:mi:ss')" + " AND TO_DATE(bk.creationtime,'yyyy/mm/dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy/mm/dd hh24:mi:ss')"
                + " ) OR ("
                + " TO_DATE(bk.modifiedtime,'yyyy/mm/dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy/mm/dd hh24:mi:ss')" + " AND TO_DATE(bk.modifiedtime,'yyyy/mm/dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy/mm/dd hh24:mi:ss')"
                + " ))";
        // NC系统数据库服务
        RDSAPI rdsapi = SDK.getCCAPI().getRDSAPI("e47e6044-0828-4a40-9d55-e306f41cec9a");
        if (rdsapi == null) {
            LogAPI.getLogger(this.getClass()).error("供应商同步未取得NCC数据库服务");
            return;
        }
        List<RowMap> lsData = rdsapi.getMaps(strSql, new Object[]{});
        // 内部法人单位
        String strNbfrSql = "select DEPARTMENTNAME from BO_TJ_TJFRDW_DA";
        List<RowMap> lsNbfr = DBSql.getMaps(strNbfrSql, new Object[]{});
        if (lsData != null && !lsData.isEmpty()) {
            String strVd = SDK.getRuleAPI().executeAtScript("@datetime");
            Set<String> nbfrNames = new HashSet<String>();
            if (lsNbfr != null) {
                for (RowMap rmNbfr : lsNbfr) {
                    if (rmNbfr != null && rmNbfr.getString("DEPARTMENTNAME") != null) {
                        nbfrNames.add(rmNbfr.getString("DEPARTMENTNAME").trim());
                    }
                }
            }
            for (RowMap rmData : lsData) {
                if (rmData == null) {
                    continue;
                }
                String strUnfiedCd = rmData.get("UNIFIED_CD") == null ? "" : String.valueOf(rmData.get("UNIFIED_CD")).trim();
                if (strUnfiedCd.isEmpty()) {
                    LogAPI.getLogger(this.getClass()).warn(rmData.get("GYSNM") + "的统一码为空！");
                    continue;
                }
                String strGysNm = rmData.get("GYSNM") == null ? "" : String.valueOf(rmData.get("GYSNM")).trim();
                BO boDaata = new BO();
                if (strGysNm.isEmpty() || !nbfrNames.contains(strGysNm)) {
                    boDaata.set("UNIFIED_CD", strUnfiedCd); // 统一编码
                    boDaata.set("VERSION_DATE", strVd); // 版本日期
                    // 是否注销
                    if ("2".equals(rmData.getString("CLOSED"))) {
                        boDaata.set("CLOSED", "0");
                    } else {
                        boDaata.set("CLOSED", "1");
                    }
                    boDaata.set("GYSNM", rmData.get("GYSNM")); // 供应商
                    boDaata.set("GYSACCTNO", rmData.get("GYSACCTNO")); // 银行账号
                    boDaata.set("KHHNM", rmData.get("KHHNM")); // 开户行名称
                    boDaata.set("SUPPROP", rmData.get("SUPPROP")); // 供应商类型
                    BO boQueryData = new BO();
                    if (null == rmData.get("GYSACCTNO")) {
                        boQueryData = SDK.getBOAPI().query("BO_TJ_GYS_DA").addQuery("UNIFIED_CD=", strUnfiedCd)
                                .detail();
                    } else {
                        boQueryData = SDK.getBOAPI().query("BO_TJ_GYS_DA").addQuery("UNIFIED_CD=", strUnfiedCd)
                                .addQuery("GYSACCTNO=", rmData.get("GYSACCTNO")).detail();
                    }

                    if (boQueryData == null) {
                        SDK.getBOAPI().createDataBO("BO_TJ_GYS_DA", boDaata, null);
                    } else {
                        boDaata.setId(boQueryData.getId());
                        SDK.getBOAPI().update("BO_TJ_GYS_DA", boDaata);
                    }
                }
            }
        }
    }

    /**
     * 从NCC系统读取客户信息
     *
     * @param beginDate 开始日期
     * @param endDate   结束日期
     */
    private void getCustData(String beginDate, String endDate) {
        String strSql = "SELECT DISTINCT c.taxpayerid AS UNIFIED_CD,c.name AS CUSTNM,c.enablestate AS CLOSED,bas.accnum AS CUSTACCTNO,k.name AS KHHNM,c.custprop AS CUSTPROP"
                + " FROM bd_customer c" + " LEFT JOIN bd_custbank cb ON cb.pk_cust = c.pk_customer"
                + " LEFT JOIN bd_bankaccbas bas ON bas.pk_bankaccbas = cb.pk_bankaccbas AND bas.accclass = 1"
                + " LEFT JOIN bd_bankaccsub sub ON sub.pk_bankaccbas = bas.pk_bankaccbas AND sub.pk_bankaccbas = cb.pk_bankaccbas AND sub.pk_bankaccsub = cb.pk_bankaccsub"
                + " LEFT JOIN bd_bankdoc k ON bas.pk_bankdoc = k.pk_bankdoc" + " WHERE nvl( c.dr, 0 ) = 0" + " AND (("
                + " TO_DATE(c.modifiedtime,'yyyy/mm/dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy/mm/dd hh24:mi:ss')" + " AND TO_DATE(c.modifiedtime,'yyyy/mm/dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy/mm/dd hh24:mi:ss')" + " ) OR ("
                + " TO_DATE(c.creationtime,'yyyy/mm/dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy/mm/dd hh24:mi:ss')" + " AND TO_DATE(c.creationtime,'yyyy/mm/dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy/mm/dd hh24:mi:ss')"
                + " ) OR ("
                + " TO_DATE(bas.creationtime,'yyyy/mm/dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy/mm/dd hh24:mi:ss')" + " AND TO_DATE(bas.creationtime,'yyyy/mm/dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy/mm/dd hh24:mi:ss')"
                + " ) OR ("
                + " TO_DATE(bas.modifiedtime,'yyyy/mm/dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy/mm/dd hh24:mi:ss')" + " AND TO_DATE(bas.modifiedtime,'yyyy/mm/dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy/mm/dd hh24:mi:ss')"
                + " ) OR ("
                + " TO_DATE(k.creationtime,'yyyy/mm/dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy/mm/dd hh24:mi:ss')" + " AND TO_DATE(k.creationtime,'yyyy/mm/dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy/mm/dd hh24:mi:ss')"
                + " ) OR ("
                + " TO_DATE(k.modifiedtime,'yyyy/mm/dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy/mm/dd hh24:mi:ss')" + " AND TO_DATE(k.modifiedtime,'yyyy/mm/dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy/mm/dd hh24:mi:ss')"
                + " ))";

        // NC系统数据库服务
        RDSAPI rdsapi = SDK.getCCAPI().getRDSAPI("e47e6044-0828-4a40-9d55-e306f41cec9a");
        if (rdsapi == null) {
            LogAPI.getLogger(this.getClass()).error("客户同步未取得NCC数据库服务");
            return;
        }
        List<RowMap> lsData = rdsapi.getMaps(strSql);
        // 内部法人单位
        String strNbfrSql = "select DISTINCT DEPARTMENTNAME from BO_TJ_TJFRDW_DA";
        List<RowMap> lsNbfr = DBSql.getMaps(strNbfrSql);
        if (lsData != null && !lsData.isEmpty()) {
            String strVd = SDK.getRuleAPI().executeAtScript("@datetime");
            Set<String> nbfrNames = new HashSet<String>();
            if (lsNbfr != null) {
                for (RowMap rmNbfr : lsNbfr) {
                    if (rmNbfr != null && rmNbfr.getString("DEPARTMENTNAME") != null) {
                        nbfrNames.add(rmNbfr.getString("DEPARTMENTNAME").trim());
                    }
                }
            }
            for (RowMap rmData : lsData) {
                if (rmData == null) {
                    continue;
                }
                String strUnfiedCd = rmData.get("UNIFIED_CD") == null ? "" : String.valueOf(rmData.get("UNIFIED_CD")).trim();
                if (strUnfiedCd.isEmpty()) {
                    LogAPI.getLogger(this.getClass()).warn(rmData.get("CUSTNM") + "的统一码为空！");
                    continue;
                }

                String strCustsNm = rmData.get("CUSTNM") == null ? "" : String.valueOf(rmData.get("CUSTNM")).trim();
                BO boDaata = new BO();
                if (strCustsNm.isEmpty() || !nbfrNames.contains(strCustsNm)) {
                    // 统一编码
                    boDaata.set("UNIFIED_CD", strUnfiedCd);
                    // 版本日期
                    boDaata.set("VERSION_DATE", strVd);
                    // 是否注销
                    if ("2".equals(rmData.getString("CLOSED"))) {
                        boDaata.set("CLOSED", "0");
                    } else {
                        boDaata.set("CLOSED", "1");
                    }
                    boDaata.set("CUSTNM", rmData.get("CUSTNM")); // 客户
                    boDaata.set("CUSTACCTNO", rmData.get("CUSTACCTNO")); // 银行账号
                    boDaata.set("KHHNM", rmData.get("KHHNM")); // 开户行名称
                    boDaata.set("CUSTPROP", rmData.get("CUSTPROP")); // 客户类型
                    BO boQueryData = new BO();
                    if (null == rmData.get("CUSTACCTNO")) {
                        boQueryData = SDK.getBOAPI().query("BO_TJ_CUST_DA").addQuery("UNIFIED_CD=", strUnfiedCd)
                                .detail();
                    } else {
                        boQueryData = SDK.getBOAPI().query("BO_TJ_CUST_DA").addQuery("UNIFIED_CD=", strUnfiedCd)
                                .addQuery("CUSTACCTNO=", rmData.get("CUSTACCTNO")).detail();
                    }

                    if (boQueryData == null) {
                        SDK.getBOAPI().createDataBO("BO_TJ_CUST_DA", boDaata, null);
                    } else {
                        boDaata.setId(boQueryData.getId());
                        SDK.getBOAPI().update("BO_TJ_CUST_DA", boDaata);
                    }
                }
            }
        }
    }
}
