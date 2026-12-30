package com.tojoy.apps.fygl.job;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import java.util.Map;

import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.server.UserContext;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.actionsoft.sdk.local.api.cc.RDSAPI;

public class syncFrGsBm implements IJob {
    public String getDescription() {
        return "定时从NCC系统同步法人单位、法人部门";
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
        // 系统定时执行默认区间
        Calendar calendar = Calendar.getInstance();
        calendar.add(Calendar.DATE, -15);
        Date dateTmp = calendar.getTime();
        String beginDate = df.format(dateTmp);
        Calendar nowDate = Calendar.getInstance();
        Date nDate = nowDate.getTime();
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
            System.out.println("法人单位部门同步开始时间BO_EU_START  dBegin:" + beginDate);
            System.out.println("法人单位部门同步结束时间BO_EU_START  dEnd:" + endDate);
        } else {
            System.out.println("法人单位部门同步开始时间nowDate  dBegin:" + beginDate);
            System.out.println("法人单位部门同步结束时间nowDate  dEnd:" + endDate);
        }
        // 同步法人单位
        getFrYwdyData(beginDate, endDate);
        // 同步法人单位部门
        getFrDeptData(beginDate, endDate);
    }

    /**
     * 从NCC系统读取非上市主体的天九法人单位
     *
     * @param beginDate
     * @param endDate
     * @author 张志东
     */
    private void getFrYwdyData(String beginDate, String endDate) {
        // AND bas.accattribute = 0
        String strSql = "SELECT DISTINCT o.organizationcode AS UNIFIED_CD,o.pk_org AS DEPT_ID,fo.pk_org AS PARENT_ID,o.name AS DEPARTMENTNAME,bas.enablestate AS CLOSED,"
                + " o.MODIFIEDTIME AS MODIFIEDTIME,o.tel AS TEL,ad.detailinfo AS ADDRESS,c.legalbodycode AS LEGAL_PERSON,bas.accnum AS ACCTNO,k.name AS KHHNM,bas.def1"
                + " FROM org_orgs o" + " LEFT JOIN bd_bankaccbas bas ON bas.financeorg = o.pk_org "
                + " LEFT JOIN bd_bankdoc k ON bas.pk_bankdoc = k.pk_bankdoc"
                + " LEFT JOIN bd_address ad ON ad.pk_address = o.address"
                + " LEFT JOIN org_corp c ON o.pk_org = c.pk_corp"
                + " LEFT JOIN org_orgs fo ON fo.pk_org = o.pk_fatherorg"
                + " WHERE bas.accclass = 2 and fo.pk_org IS NOT NULL "
                + " AND ((" + " TO_DATE(o.modifiedtime,'yyyy-mm-dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy-mm-dd hh24:mi:ss')" + " AND TO_DATE(o.modifiedtime,'yyyy-mm-dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy-mm-dd hh24:mi:ss')" + " ) OR ("
                + " TO_DATE(o.creationtime,'yyyy-mm-dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy-mm-dd hh24:mi:ss')" + " AND TO_DATE(o.creationtime,'yyyy-mm-dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy-mm-dd hh24:mi:ss')" + " ))";
        // NC系统数据库服务
        RDSAPI rdsapi = SDK.getCCAPI().getRDSAPI("e47e6044-0828-4a40-9d55-e306f41cec9a");
        if (rdsapi == null) {
            LogAPI.getLogger(this.getClass()).error("法人单位同步未取得NCC数据库服务");
            return;
        }
        List<RowMap> lsData = rdsapi.getMaps(strSql);
        if (lsData != null && !lsData.isEmpty()) {
            System.out.println("法人单位部门同步开始时间lsData：" + lsData.get(0));
            for (RowMap rmData : lsData) {
                if (rmData == null) {
                    continue;
                }
                String strUnfiedCd = rmData.get("UNIFIED_CD") == null ? "" : String.valueOf(rmData.get("UNIFIED_CD")).trim();
                if (strUnfiedCd.isEmpty()) {
                    LogAPI.getLogger(this.getClass()).warn(rmData.get("DEPARTMENTNAME") + "的统一社会信息代码为空！");
                    continue;
                }
                BO boDaata = new BO();
                boDaata.set("DEPT_ID", rmData.get("DEPT_ID")); // 部门ID
                boDaata.set("PARENT_ID", rmData.get("PARENT_ID")); // 上级部门ID
                boDaata.set("DEPARTMENTNAME", rmData.get("DEPARTMENTNAME")); // 部门名称
                // 是否注销
                if ("2".equals(rmData.getString("CLOSED"))) {
                    boDaata.set("CLOSED", "0");
                } else {
                    boDaata.set("CLOSED", "1");
                }
                boDaata.set("VERSION_DATE", rmData.get("MODIFIEDTIME")); // 版本日期
                boDaata.set("UNIFIED_CD", strUnfiedCd); // 统一编码
                boDaata.set("TEL", rmData.get("TEL")); // 电话
                boDaata.set("ADDRESS", rmData.get("ADDRESS")); // 地址
                boDaata.set("LEGAL_PERSON", rmData.get("LEGAL_PERSON")); // 法人代表
                boDaata.set("ACCTNO", rmData.get("ACCTNO")); // 银行账号
                boDaata.set("KHHNM", rmData.get("KHHNM")); // 开户行
                boDaata.set("DEF", rmData.get("def1")); // 是否默认
                BO boQueryData;
                if (null == rmData.get("ACCTNO")) {
                    boQueryData = SDK.getBOAPI().query("BO_TJ_TJFRDW_DA").addQuery("UNIFIED_CD=", strUnfiedCd).detail();
                } else {
                    boQueryData = SDK.getBOAPI().query("BO_TJ_TJFRDW_DA").addQuery("UNIFIED_CD=", strUnfiedCd)
                            .addQuery("ACCTNO=", rmData.get("ACCTNO")).detail();
                }

                if (boQueryData == null) {
                    SDK.getBOAPI().createDataBO("BO_TJ_TJFRDW_DA", boDaata, null);
                } else {
                    boDaata.setId(boQueryData.getId());
                    SDK.getBOAPI().update("BO_TJ_TJFRDW_DA", boDaata);
                }
            }
        }
    }

    /**
     * 从NCC系统读取法人单位部门信息
     *
     * @param beginDate
     * @param endDate
     * @author 张志东
     */
    private void getFrDeptData(String beginDate, String endDate) {
        String strSql = "SELECT DISTINCT d.pk_dept AS DEPT_ID,translate( d.pk_fatherorg, '~', '1' ) AS PARENT_ID,d.name AS DEPARTMENTNAME,o.organizationcode AS PK_ORG,d.MODIFIEDTIME,d.enablestate AS CLOSED,d.code AS UNIFIED_CD "
                + " FROM org_dept d LEFT JOIN org_dept pd ON pd.pk_dept = d.pk_fatherorg LEFT JOIN org_orgs o ON o.pk_org = d.pk_org "
                + " WHERE NVL( d.dr, 0 ) = 0 " + " AND (("
                + " TO_DATE(d.modifiedtime,'yyyy-mm-dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy-mm-dd hh24:mi:ss')" + " AND TO_DATE(d.modifiedtime,'yyyy-mm-dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy-mm-dd hh24:mi:ss')" + " ) OR ("
                + " TO_DATE(d.creationtime,'yyyy-mm-dd hh24:mi:ss') >= To_date('" + beginDate
                + "','yyyy-mm-dd hh24:mi:ss')" + " AND TO_DATE(d.creationtime,'yyyy-mm-dd hh24:mi:ss') <= To_date('"
                + endDate + "','yyyy-mm-dd hh24:mi:ss')" + " ))";
        // NC系统数据库服务
        RDSAPI rdsapi = SDK.getCCAPI().getRDSAPI("e47e6044-0828-4a40-9d55-e306f41cec9a");
        if (rdsapi == null) {
            LogAPI.getLogger(this.getClass()).error("法人部门同步未取得NCC数据库服务");
            return;
        }
        List<RowMap> lsData = rdsapi.getMaps(strSql, new Object[]{});
        if (lsData != null && !lsData.isEmpty()) {
            UserContext uc = UserContext.fromUID("admin");
            for (RowMap rmData : lsData) {
                if (rmData == null) {
                    continue;
                }
                String strUnfiedCd = rmData.get("UNIFIED_CD") == null ? "" : String.valueOf(rmData.get("UNIFIED_CD")).trim();
                if (strUnfiedCd.isEmpty()) {
                    LogAPI.getLogger(this.getClass()).warn(rmData.get("DEPT_ID") + "的统一码为空！");
                    continue;
                }
                BO boDaata = new BO();
                boDaata.set("DEPT_ID", rmData.get("DEPT_ID")); // 部门ID
                boDaata.set("PARENT_ID", rmData.get("PARENT_ID")); // 上级部门ID
                boDaata.set("DEPARTMENTNAME", rmData.get("DEPARTMENTNAME")); // 部门名称
                boDaata.set("PK_ORG", rmData.get("PK_ORG")); // 所属业务单元
                boDaata.set("VERSION_DATE", rmData.get("MODIFIEDTIME")); // 版本日期
                // 是否注销
                if ("2".equals(rmData.getString("CLOSED"))) {
                    boDaata.set("CLOSED", "0");
                } else {
                    boDaata.set("CLOSED", "1");
                }
                boDaata.set("UNIFIED_CD", strUnfiedCd); // 统一编码
                BO boQueryData = SDK.getBOAPI().query("BO_TJ_TJFRBM_DA").addQuery("UNIFIED_CD=", strUnfiedCd).detail();
                if (boQueryData == null) {
                    ProcessInstance processInstance = SDK.getProcessAPI().createShortProcessInstance("obj_83c89a2586f74a1f9be6679391fff1f3");
                    SDK.getBOAPI().create("BO_TJ_TJFRBM_DA", boDaata, processInstance, uc);
                    //SDK.getBOAPI().createDataBO("BO_TJ_TJFRBM_DA", boDaata, null);
                } else {
                    boDaata.setId(boQueryData.getId());
                    SDK.getBOAPI().update("BO_TJ_TJFRBM_DA", boDaata);
                }
            }
            // 全量回填上级部门名称，放在循环外只执行一次
            DBSql.update("UPDATE BO_TJ_TJFRBM_DA t1 SET PARENT_DEPT = (select     MAX(DEPARTMENTNAME) from BO_TJ_TJFRBM_DA t2 where t1.PARENT_ID=t2.DEPT_ID) WHERE EXISTS (SELECT 1 FROM BO_TJ_TJFRBM_DA t2 where t1.PARENT_ID=t2.DEPT_ID)");
        }
    }
}
