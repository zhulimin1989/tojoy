package com.awspaas.user.apps.tjapmgt.webservice;

import com.actionsoft.apps.resource.plugin.profile.DCPluginProfile;
import com.actionsoft.bpms.api.common.ApiUtils;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.HandlerType;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.server.bind.annotation.Param;
import com.actionsoft.bpms.server.fs.DCContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.ProcessExecuteQuery;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.ByteArrayInputStream;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 聂超妹 BPM-旅途管家对接接口
 */
@Controller(type = HandlerType.OPENAPI, apiName = "BpmSyncApi", desc = "财务中台数据接口API")
public class BpmSyncApiDeclare {

    private static final Logger log = LoggerFactory.getLogger(BpmSyncApiDeclare.class);

    private static final String PARTNER_ACCESS_KEY = "LTGJ";
    private static final String PARTNER_SECRET = "xR07DhKH9sP2k7aGz8mQ5wE1rT6yU";

    // ====================== 业务线接口（极简）======================
    @Mapping(value = "BpmSyncApi.queryYWX")
    public String queryYWX(
            @Param(value = "startTime", required = true) String startTime,
            @Param(value = "stopTime", required = true) String stopTime,
            @Param(value = "pageIndex", required = true) String pageIndex,
            @Param(value = "pageSize", required = true) String pageSize,
            @Param(value = "system", required = true) String system,
            @Param(value = "access_key", required = true) String accessKey,
            @Param(value = "timestamp", required = true) String timestamp,
            @Param(value = "sig", required = true) String sig,
            @Param(value = "sig_method", required = true) String sigMethod,
            @Param(value = "format", required = true) String format
    ) {
        Map<String, Object> args = new HashMap<>();
        args.put("accessKey", accessKey);
        args.put("timestamp", timestamp);
        args.put("sigMethod", sigMethod);
        args.put("format", format);
        args.put("sig", sig);
        args.put("cmd", "BpmSyncApi.queryYWX");
        args.put("startTime", startTime);
        args.put("stopTime", stopTime);
        args.put("pageIndex", pageIndex);
        args.put("pageSize", pageSize);
        args.put("system", system);
        return execute(args,
                "BO_EU_YWXWH a", "YWXFW=1",
                "ID,YWX, SSJTID AS SSJT, SSJT AS SSJTID, YWXFW"
        );
    }

    // ====================== 预算科目和业务类型接口（极简）======================
    @Mapping(value = "BpmSyncApi.queryYSKM")
    public String queryYSKM(
            @Param(value = "startTime", required = true) String startTime,
            @Param(value = "stopTime", required = true) String stopTime,
            @Param(value = "pageIndex", required = true) String pageIndex,
            @Param(value = "pageSize", required = true) String pageSize,
            @Param(value = "system", required = true) String system,
            @Param(value = "access_key", required = true) String accessKey,
            @Param(value = "timestamp", required = true) String timestamp,
            @Param(value = "sig", required = true) String sig,
            @Param(value = "sig_method", required = true) String sigMethod,
            @Param(value = "format", required = true) String format
    ) {
        Map<String, Object> args = new HashMap<>();
        args.put("accessKey", accessKey);
        args.put("timestamp", timestamp);
        args.put("sigMethod", sigMethod);
        args.put("format", format);
        args.put("sig", sig);
        args.put("cmd", "BpmSyncApi.queryYSKM");
        args.put("startTime", startTime);
        args.put("stopTime", stopTime);
        args.put("pageIndex", pageIndex);
        args.put("pageSize", pageSize);
        args.put("system", system);
        return execute(args,
                "BO_TJ_XJLLXM_DA a", "closed=0 and  SFQY='1'  and XL_LV3_NM<>'业务退款' and (XL_LV2_PK like '%LC%' or XL_LV2_PK like '%SZ%')",
                "XL_LV2_NM as yskm_nm,XL_LV3_NM as ywlx_nm,XL_LV2_PK as yskm_cd,XL_LV3_PK as ywlx_cd, closed"
        );
    }

    // ====================== 项目名称接口（极简）======================
    @Mapping(value = "BpmSyncApi.queryXMMC")
    public String queryXMMC(
            @Param(value = "startTime", required = true) String startTime,
            @Param(value = "stopTime", required = true) String stopTime,
            @Param(value = "pageIndex", required = true) String pageIndex,
            @Param(value = "pageSize", required = true) String pageSize,
            @Param(value = "system", required = true) String system,
            @Param(value = "access_key", required = true) String accessKey,
            @Param(value = "timestamp", required = true) String timestamp,
            @Param(value = "sig", required = true) String sig,
            @Param(value = "sig_method", required = true) String sigMethod,
            @Param(value = "format", required = true) String format
    ) {
        Map<String, Object> args = new HashMap<>();
        args.put("accessKey", accessKey);
        args.put("timestamp", timestamp);
        args.put("sigMethod", sigMethod);
        args.put("format", format);
        args.put("sig", sig);
        args.put("cmd", "BpmSyncApi.queryXMMC");
        args.put("startTime", startTime);
        args.put("stopTime", stopTime);
        args.put("pageIndex", pageIndex);
        args.put("pageSize", pageSize);
        args.put("system", system);
        return execute(args,
                "VIEW_TJ_FYXM_DA a", "closed=0",
                "PRJNM1,PRJNM2,PRJNM3,PRJPK as prjcd3,PRJPK2 as prjcd2,PRJPK1 as prjcd1,PRJTYPE, closed"
        );
    }

    // ====================== 用途接口（极简）======================
    @Mapping(value = "BpmSyncApi.queryYT")
    public String queryYT(
            @Param(value = "startTime", required = true) String startTime,
            @Param(value = "stopTime", required = true) String stopTime,
            @Param(value = "pageIndex", required = true) String pageIndex,
            @Param(value = "pageSize", required = true) String pageSize,
            @Param(value = "system", required = true) String system,
            @Param(value = "access_key", required = true) String accessKey,
            @Param(value = "timestamp", required = true) String timestamp,
            @Param(value = "sig", required = true) String sig,
            @Param(value = "sig_method", required = true) String sigMethod,
            @Param(value = "format", required = true) String format
    ) {
        Map<String, Object> args = new HashMap<>();
        args.put("accessKey", accessKey);
        args.put("timestamp", timestamp);
        args.put("sigMethod", sigMethod);
        args.put("format", format);
        args.put("sig", sig);
        args.put("cmd", "BpmSyncApi.queryYT");
        args.put("startTime", startTime);
        args.put("stopTime", stopTime);
        args.put("pageIndex", pageIndex);
        args.put("pageSize", pageSize);
        args.put("system", system);
        return execute(args,
                "BO_TJ_FKYWYT_DA a", "closed=0",
                "DA_ID as ytcode,FKYWYT_NM as ytname, closed"
        );
    }

    // ====================== 核算部门接口（极简）======================
    @Mapping(value = "BpmSyncApi.queryHSBM")
    public String queryHSBM(
            @Param(value = "startTime", required = true) String startTime,
            @Param(value = "stopTime", required = true) String stopTime,
            @Param(value = "pageIndex", required = true) String pageIndex,
            @Param(value = "pageSize", required = true) String pageSize,
            @Param(value = "system", required = true) String system,
            @Param(value = "access_key", required = true) String accessKey,
            @Param(value = "timestamp", required = true) String timestamp,
            @Param(value = "sig", required = true) String sig,
            @Param(value = "sig_method", required = true) String sigMethod,
            @Param(value = "format", required = true) String format
    ) {
        Map<String, Object> args = new HashMap<>();
        args.put("accessKey", accessKey);
        args.put("timestamp", timestamp);
        args.put("sigMethod", sigMethod);
        args.put("format", format);
        args.put("sig", sig);
        args.put("cmd", "BpmSyncApi.queryHSBM");
        args.put("startTime", startTime);
        args.put("stopTime", stopTime);
        args.put("pageIndex", pageIndex);
        args.put("pageSize", pageSize);
        args.put("system", system);
        return execute(args,
                "BO_TJ_TJFRBM_DA a left join BO_TJ_TJFRBM_DA pbm on a.PARENT_ID=pbm.dept_id  and pbm.closed=0  " +
                        " left join (select UNIFIED_CD, departmentname,row_number() over(partition by UNIFIED_CD order by 1) as rn from BO_TJ_TJFRDW_DA) org on org.UNIFIED_CD=a.pk_org and org.rn=1 ", " a.closed=0",
                "a.UNIFIED_CD as deptid,a.DEPARTMENTNAME as deptname,pbm.UNIFIED_CD as parentid,pbm.DEPARTMENTNAME as parentname,a.PK_ORG,org.departmentname as orgname, a.closed"
        );
    }

    // ====================== 银行账号接口（极简 无时间、无线页）======================
    @Mapping(value = "BpmSyncApi.queryYHZH")
    public String queryYHZH(
            @Param(value = "code", required = true) String code,
            @Param(value = "system", required = true) String system,
            @Param(value = "access_key", required = true) String accessKey,
            @Param(value = "timestamp", required = true) String timestamp,
            @Param(value = "sig", required = true) String sig,
            @Param(value = "sig_method", required = true) String sigMethod,
            @Param(value = "format", required = true) String format
    ) {
        Map<String, Object> args = new HashMap<>();
        args.put("accessKey", accessKey);
        args.put("timestamp", timestamp);
        args.put("sigMethod", sigMethod);
        args.put("format", format);
        args.put("sig", sig);
        args.put("cmd", "BpmSyncApi.queryYHZH");
        args.put("code", code);
        args.put("system", system);
        return execute(args, "VIEW_TJ_HT_DANM a",
                "closed=0 and skzh is not null AND UNIFIED_CD = '" + escapeSqlLiteral(code) + "'",
                "distinct QSF as name,UNIFIED_CD as code,skzh as accnum,KHHNM,CLOSED"
        );
    }

    // ====================== 获取经办人有效合同信息======================
    @Mapping(value = "BpmSyncApi.queryHTInfo")
    public String queryHTInfo(
            @Param(value = "jbr", required = true) String jbr,
            @Param(value = "skdw", required = false) String skdw,
            @Param(value = "fkdw", required = false) String fkdw,
            @Param(value = "pageIndex", required = true) String pageIndex,
            @Param(value = "pageSize", required = true) String pageSize,
            @Param(value = "system", required = true) String system,
            @Param(value = "access_key", required = true) String accessKey,
            @Param(value = "timestamp", required = true) String timestamp,
            @Param(value = "sig", required = true) String sig,
            @Param(value = "sig_method", required = true) String sigMethod,
            @Param(value = "format", required = true) String format
    ) {
        Map<String, Object> args = new HashMap<>();
        args.put("accessKey", accessKey);
        args.put("timestamp", timestamp);
        args.put("sigMethod", sigMethod);
        args.put("format", format);
        args.put("sig", sig);
        args.put("cmd", "BpmSyncApi.queryHTInfo");
        args.put("jbr", jbr);
        args.put("skdw", skdw);
        args.put("fkdw", fkdw);
        args.put("pageIndex", pageIndex);
        args.put("pageSize", pageSize);
        args.put("system", system);
        return execute(args,

                // ===================== 这里直接放整条 FROM + LEFT JOIN =====================
                " VIEW_EU_FKHTCD_INFO a " +
                        " LEFT JOIN BO_EU_TJHTGLP_SPD spd ON a.bindid = spd.bindid " +
                        " LEFT JOIN BO_EU_TJHTGLS_QSF qsf ON qsf.bindid = a.bindid AND qsf.cust_code <> spd.rev_comp_pk ",

                // =====================  WHERE 条件 =====================
                " (  a.OPERATOR='" + escapeSqlLiteral(jbr) + "' " +
                        " or exists (select 1 from BO_TJ_FYCZ_GRSQ t  where SQ_KSR<=SYSDATE and SQ_JSR>=SYSDATE and SQ_USER='" + escapeSqlLiteral(jbr) + "' and SQ_DJLX='1'and REGEXP_LIKE(t.DJBH, '(^|,)'||a.MA_CON_NO||'(,|$)'))" +
                        " or exists (select 1 from BO_TJ_FYCZ_GRSQ t  where SQ_KSR<=SYSDATE and SQ_JSR>=SYSDATE and SQ_USER='" + escapeSqlLiteral(jbr) + "' and SQ_DJLX='1'and REGEXP_LIKE(t.DJBH, '(^|,)'||a.spdh||'(,|$)')) )" +
                        //" or (a.MA_CON_NO in (select DJBH from BO_TJ_FYCZ_GRSQ where SQ_KSR<=SYSDATE and SQ_JSR>=SYSDATE and SQ_USER='"+jbr+"' and SQ_DJLX='1') ) " +
                        //" or (a.spdh in (select DJBH from BO_TJ_FYCZ_GRSQ where SQ_KSR<=SYSDATE and SQ_JSR>=SYSDATE and SQ_USER='"+jbr+"'  and SQ_DJLX='1') ))" +
                        " and ENDTIME is NOT NULL ",
                //" AND ( '"+(fkdw==null?"":fkdw)+"' = '' OR spd.rev_comp_pk = '"+fkdw+"') " +
                // " AND ( '"+(skdw==null?"":skdw)+"' = '' OR qsf.CUST_CODE = '"+skdw+"')",

                // ===================== 要查询的字段 =====================
                " spd.id, " +
                        " spd.bindid, " +
                        " a.OPERATOR, " +
                        " spd.JBRBMNM, " +
                        " a.spdh, " +
                        " a.MA_CON_NO, " +
                        " a.con_nm, " +
                        " a.con_amt as con_mat, " +
                        " a.zfkzje, " +
                        " to_char(spd.eff_dt,'yyyy-MM-dd HH24:mi:ss') as eff_dt, " +
                        " to_char(spd.exp_dt,'yyyy-MM-dd HH24:mi:ss') as exp_dt," +
                        " a.con_pty, " +
                        " spd.rev_comp as frdwname, " +
                        " spd.rev_comp_pk as frdwcode, " +
                        " qsf.CUST_NM as custname, " +
                        " qsf.CUST_CODE as custcode "
        );
    }


    // ======================给BPM推送对公付款与报销单======================
    @Mapping(value = "BpmSyncApi.syncDGM")
    public String syncDGM(
            @Param(value = "data", required = true) String data,
            @Param(value = "access_key", required = true) String accessKey,
            @Param(value = "timestamp", required = true) String timestamp,
            @Param(value = "sig", required = true) String sig,
            @Param(value = "sig_method", required = true) String sigMethod,
            @Param(value = "format", required = true) String format
    ) {

        String processInstanceId = "";
        String bindid = "";
        String jbr = "";
        try {
            log.info("旅途管家接口BpmSyncApi.syncDGM：-------{}", data);
            JSONObject fkbxm = JSONObject.parseObject(data);

            Map<String, Object> args = new HashMap<>();
            args.put("accessKey", accessKey);
            args.put("timestamp", timestamp);
            args.put("sigMethod", sigMethod);
            args.put("format", format);
            args.put("sig", sig);
            args.put("cmd", "BpmSyncApi.syncDGM");
            args.put("data", data);

            // 1. 验签（必须加！）
            String checkResult = checkSign(args);
            if (!"true".equals(checkResult)) {
                return error("签名校验失败");
            }

            JSONArray fkbodys = fkbxm.getJSONArray("fkbodys");
            JSONArray cxbodys = fkbxm.getJSONArray("cxbodys");

            BigDecimal bdFkjehj = BigDecimal.ZERO;
            BigDecimal bdBxjehj = BigDecimal.ZERO;
            BO boDGM = new BO();
            BO boFks = new BO();
            BO boBxs = new BO();
            List<BO> lsFks = new ArrayList<>();
            List<BO> lsBxs = new ArrayList<>();

            // ==================== 【统一非空校验】 ====================
            // 必传字段
            jbr = checkRequired(fkbxm, "jbr", "经办人");
            String strDeptId = "";
            String zzdeptno = "";
            String strPathName = "";
            String jbrSql = "select userid,userno,username from orguser where userid='" + jbr + "'";
            RowMap jbrMap = DBSql.getMap(jbrSql);
            if (jbrMap != null && !jbrMap.isEmpty()) {
                boDGM.set("OPERATOR", jbr);
                boDGM.set("OPERATOR_NO", jbrMap.getString("userno"));

                String strDeptSql = "SELECT d.ID,d.DEPARTMENTNO FROM ORGUSER u left join orgdepartment d on d.id=u.departmentid WHERE u.USERID='" + jbr + "'";
                RowMap zzdeptMap = DBSql.getMap(strDeptSql, new Object[]{});
                if (zzdeptMap != null && !zzdeptMap.isEmpty()) {
                    strDeptId = zzdeptMap.getString("ID");
                    zzdeptno = zzdeptMap.getString("DEPARTMENTNO");
                    strPathName = SDK.getRuleAPI()
                            .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                }

            } else {
                return error("经办人【" + jbr + "】不存在");
            }

            //主职兼职身份适配
            String jbrbmno = fkbxm.getString("initiator_dept");

            if (!StringUtils.isEmpty(jbrbmno)) {
                String jbrbmSql = "select d.id  from orgdepartment d left join orgusermap m on d.id=m.departmentid where m.userid='" + jbr + "' and d.departmentno='" + jbrbmno + "'";
                strDeptId = DBSql.getString(jbrbmSql);
                if (StringUtils.isEmpty(strDeptId) && (!zzdeptno.equals(jbrbmno))) {
                    return error("经办人发起身份【" + jbrbmno + "】不存在");
                }
                strPathName = SDK.getRuleAPI()
                        .executeAtScript("@departmentPathName(org," + strDeptId + ")");
            }

            boDGM.set("OPERATOR_DEPARTMENT", strPathName);

            String jsfs = checkRequired(fkbxm, "jsfs", "结算方式");
            boDGM.set("SETTLEMENT_METHOD", jsfs);

            boDGM.set("REMARKS", fkbxm.getString("remarks"));//20260811增加备注字段


            //String contract_apply_id = checkRequired(fkbxm, "contract_apply_id", "合同申请ID");
            //String apv_bindid = checkRequired(fkbxm, "apv_bindid", "审批单号ID");
            String contract_apply_id = fkbxm.getString("contract_apply_id") != null ? fkbxm.getString("contract_apply_id") : null;
            String apv_bindid = fkbxm.getString("apv_bindid") != null ? fkbxm.getString("apv_bindid") : null;
            if (!StringUtils.isEmpty(apv_bindid)) {
                String htSql = "select m.spdh,m.MA_CON_NO,m.con_nm,m.con_amt,m.ZFPHJ_AMT,m.con_pty,m.CON_TYPE_NM " +
                        " from VIEW_EU_FKHTCD_INFO m where bindid='" + apv_bindid + "'  and m.ENDTIME is NOT NULL";
                RowMap htMap = DBSql.getMap(htSql);
                if (htMap != null && !htMap.isEmpty()) {
                    boDGM.set("CONTRACT_NUMBER", htMap.getString("spdh"));
                    boDGM.set("CONTRACT_AMOUNT", htMap.getString("con_amt"));
                    boDGM.set("CON_NM", htMap.getString("con_nm"));
                    boDGM.set("ZFPHJ_AMT", htMap.getString("ZFPHJ_AMT"));
                    boDGM.set("CON_TYPE_NM", htMap.getString("CON_TYPE_NM"));
                    boDGM.set("CONTRACT_NUMBER_CHILD", htMap.getString("MA_CON_NO"));
                    boDGM.set("CONTRACT_APPLY_ID", contract_apply_id);
                    boDGM.set("APV_BINDID", apv_bindid);
                } else {
                    return error("合同apv_bindid【" + apv_bindid + "】不存在");
                }
            }

            String ywx = checkRequired(fkbxm, "ywx", "业务线");
            String ywxSql = "select YWX,SSJT,SSJTID from BO_EU_YWXWH where ywx='" + ywx + "'";
            RowMap ywxMap = DBSql.getMap(ywxSql);

            if (ywxMap != null && !ywxMap.isEmpty()) {
                boDGM.set("YWX", ywx);
                boDGM.set("FKJT", ywxMap.getString("SSJTID"));
                boDGM.set("SSJT", ywxMap.getString("SSJT"));
            } else {
                return error("业务线【" + ywx + "】不存在");
            }

            String yskm = checkRequired(fkbxm, "yskm", "预算科目");
            String yskmSql = "select XL_LV2_PK,XL_LV2_nm,HTZF from BO_TJ_XJLLXM_DA where XL_LV2_PK='" + yskm + "' and  SFQY='1'";
            RowMap yskmMap = DBSql.getMap(yskmSql);
            if (yskmMap != null && !yskmMap.isEmpty()) {
                boDGM.set("YSKM", yskmMap.getString("XL_LV2_nm"));
                boDGM.set("XL_LV1_CD", yskmMap.getString("XL_LV2_PK"));
                boDGM.set("HTZF", yskmMap.getString("HTZF"));
            } else {
                return error("预算科目【" + yskm + "】不存在");
            }

            String payee = checkRequired(fkbxm, "payee", "收款单位");
            String collection_account = checkRequired(fkbxm, "collection_account", "收款账号");
            String strGysSql = "select UNIFIED_CD,GYSNM,GYSACCTNO from VIEW_TJ_SKGYS_DA where UNIFIED_CD='" +
                    payee + "' and GYSACCTNO='" + collection_account + "'";
            RowMap skdwMap = DBSql.getMap(strGysSql);
            if (skdwMap != null && !skdwMap.isEmpty()) {
                boDGM.set("PAYEE", skdwMap.getString("GYSNM"));
                boDGM.set("PAYEE_PK", skdwMap.getString("UNIFIED_CD"));
                boDGM.set("COLLECTION_ACCOUNT", skdwMap.getString("GYSACCTNO"));
            } else {
                return error("收款单位【" + payee + "】 或收款银行账号【" + collection_account + "】不存在");
            }

            String payment_unit = checkRequired(fkbxm, "payment_unit", "付款单位");
            String strFrSql = "select DISTINCT f.UNIFIED_CD,f.DEPARTMENTNAME,fy.ywx from BO_TJ_TJFRDW_DA f " +
                    " left join BO_EU_FRDW_YWX fy on f.UNIFIED_CD=fy.UNIFIED_CD " +
                    " where f.UNIFIED_CD='" + payment_unit + "' and fy.ywx='" + ywx + "' and f.CLOSED=0";
            RowMap fkdwMap = DBSql.getMap(strFrSql, new Object[]{});

            if (fkdwMap != null && !fkdwMap.isEmpty()) {
                boDGM.set("PAYMENT_UNIT", fkdwMap.getString("DEPARTMENTNAME"));
                boDGM.set("PAYMENT_UNIT_PK", fkdwMap.getString("UNIFIED_CD"));
                String strFkdwZHSql = "select DISTINCT UNIFIED_CD,ACCTNO,KHHNM from BO_TJ_TJFRDW_DA where UNIFIED_CD='" + payment_unit + "' and nvl(DEF,'')='Y' and CLOSED=0";
                RowMap fkdwYHZHMap = DBSql.getMap(strFkdwZHSql, new Object[]{});
                if (fkdwYHZHMap != null && !fkdwYHZHMap.isEmpty()) {
                    boDGM.set("PAYMENT_ACCOUNT", fkdwYHZHMap.getString("ACCTNO"));
                }

            } else {
                return error("付款单位【" + payment_unit + "】不存在");
            }
            String payment_type = fkbxm.getString("payment_type");
            String reimbursement_type = fkbxm.getString("reimbursement_type");
            if (!"冲销".equals(jsfs)) {
                checkRequired(fkbxm, "payment_type", "付款类型");
                if (fkbodys == null || fkbodys.isEmpty()) {
                    return error("付款明细不能为空");
                }
                if (cxbodys != null && !cxbodys.isEmpty()) {
                    checkRequired(fkbxm, "reimbursement_type", "报销类型");
                }
                if (!StringUtils.isEmpty(reimbursement_type)) {
                    if (cxbodys == null || cxbodys.isEmpty()) {
                        return error("冲销明细不能为空");
                    }
                }
            } else {
                if ((!StringUtils.isEmpty(payment_type)) || (fkbodys != null && !fkbodys.isEmpty())) {
                    return error("冲销时不应填写付款类型或付款明细");
                }
                checkRequired(fkbxm, "reimbursement_type", "报销类型");
                if (cxbodys == null || cxbodys.isEmpty()) {
                    return error("冲销明细不能为空");
                }
            }
            boDGM.set("PAYMENT_TYPE", payment_type);
            boDGM.set("REIMBURSEMENT_TYPE", reimbursement_type);

            // 旅途管家字段
            String callbackNotifyUrl = fkbxm.getString("callbackNotifyUrl");
            String callbackMethod = fkbxm.getString("callbackMethod");
            String businessExtraParam = fkbxm.getString("businessExtraParam");
            boDGM.set("CALLBACKNOTIFYURL", callbackNotifyUrl);
            boDGM.set("CALLBACKMETHOD", callbackMethod);
            boDGM.set("BUSINESSEXTRAPARAM", businessExtraParam);

            //付款明细
            if (fkbodys != null && !fkbodys.isEmpty()) {
                for (int i = 0; i < fkbodys.size(); i++) {
                    boFks = new BO();
                    JSONObject dgfkBody = fkbodys.getJSONObject(i);

                    String ywlx = checkRequired(dgfkBody, "ywlx", "业务类型");
                    String ywlxSql = "select XL_LV1_NM,XL_LV2_NM,XL_LV3_NM,XL_LV3_PK from BO_TJ_XJLLXM_DA " +
                            " where SFQY='1' and closed=0 and DJJZBS IN ('1','3','4','8','10','12','13') " +
                            " and XL_LV3_PK='" + ywlx + "' and (XL_LV2_PK='" + yskm + "' or  XL_LV2_PK in('SZ04','SZ05'))  and XL_LV3_NM<>'业务退款'";
                    RowMap ywlxMap = DBSql.getMap(ywlxSql);
                    if (ywlxMap != null && !ywlxMap.isEmpty()) {
                        boFks.set("BUSINESS_TYPE", ywlxMap.getString("XL_LV3_NM"));
                        boFks.set("BUSINESS_TYPE_PK", ywlxMap.getString("XL_LV3_PK"));
                        boFks.set("XL_LV2_NM", ywlxMap.getString("XL_LV2_NM"));
                    } else {
                        return error("业务类型【" + ywlx + "】在预算科目【" + yskm + "】下级不存在");
                    }

                    String xmmc = checkRequired(dgfkBody, "xmmc", "项目名称");
                    String xmmcSql = " select PRJNM1,PRJNM2,PRJNM3,PRJPK,PRJTYPE from VIEW_TJ_FYXM_DA where PRJPK='" + xmmc + "'";
                    RowMap xmmcMap = DBSql.getMap(xmmcSql);
                    if (xmmcMap != null && !xmmcMap.isEmpty()) {
                        boFks.set("ENTRY_NAME", xmmcMap.getString("PRJNM3"));
                        boFks.set("ENTRY_NAME_PK", xmmcMap.getString("PRJPK"));
                    } else {
                        return error("项目名称【" + xmmc + "】不存在");
                    }

                    String yt = checkRequired(dgfkBody, "yt", "用途");
                    String ytSql = " select FKYWYT_NM,DA_ID from BO_TJ_FKYWYT_DA where DA_ID='" + yt + "' and CLOSED=0";
                    RowMap ytMap = DBSql.getMap(ytSql);
                    if (ytMap != null && !ytMap.isEmpty()) {
                        boFks.set("PURPOSE", ytMap.getString("FKYWYT_NM"));
                        boFks.set("PURPOSE_PK", ytMap.getString("DA_ID"));
                    } else {
                        return error("用途【" + yt + "】不存在");
                    }
                    String detailed_amount = checkRequired(dgfkBody, "detailed_amount", "付款明细金额");
                    boFks.set("DETAILED_AMOUNT", new BigDecimal(detailed_amount));

                    lsFks.add(boFks);
                    bdFkjehj = bdFkjehj.add(new BigDecimal(detailed_amount));
                }
            }

            //冲销明细
            if (cxbodys != null && !cxbodys.isEmpty()) {
                for (int i = 0; i < cxbodys.size(); i++) {
                    boBxs = new BO();
                    JSONObject dgcxBody = cxbodys.getJSONObject(i);

                    String ywlx = checkRequired(dgcxBody, "ywlx", "业务类型");
                    String ywlxSql = "select XL_LV1_NM,XL_LV2_NM,XL_LV3_NM,XL_LV3_PK from BO_TJ_XJLLXM_DA " +
                            " where SFQY='1' and closed=0 and DJJZBS IN ('1','3','4','8','10','12','13') " +
                            " and XL_LV3_PK='" + ywlx + "' and (XL_LV2_PK='" + yskm + "' or  XL_LV2_PK in('SZ04','SZ05'))  and XL_LV3_NM<>'业务退款'";
                    RowMap ywlxMap = DBSql.getMap(ywlxSql, new Object[]{});

                    if (ywlxMap != null && !ywlxMap.isEmpty()) {
                        boBxs.set("BUSINESS_TYPE", ywlxMap.getString("XL_LV3_NM"));
                        boBxs.set("BUSINESS_TYPE_PK", ywlxMap.getString("XL_LV3_PK"));
                        boBxs.set("XL_LV2_NM", ywlxMap.getString("XL_LV2_NM"));
                    } else {
                        return error("业务类型【" + ywlx + "】在预算科目【" + yskm + "】下级不存在");
                    }

                    String xmmc = checkRequired(dgcxBody, "xmmc", "项目名称");
                    String xmmcSql = " select PRJNM1,PRJNM2,PRJNM3,PRJPK,PRJTYPE from VIEW_TJ_FYXM_DA where PRJPK='" + xmmc + "'";
                    RowMap xmmcMap = DBSql.getMap(xmmcSql, new Object[]{});

                    if (xmmcMap != null && !xmmcMap.isEmpty()) {
                        boBxs.set("ENTRY_NAME", xmmcMap.getString("PRJNM3"));
                        boBxs.set("ENTRY_NAME_PK", xmmcMap.getString("PRJPK"));
                    } else {
                        return error("项目名称【" + xmmc + "】不存在");
                    }

                    String hsbm = checkRequired(dgcxBody, "hsbm", "核算部门");
                    String hsbmSql = " select DEPARTMENTNAME,UNIFIED_CD from VIEW_EU_CALCDEPT_DG " +
                            " where PARENT_ID<>'1' and PK_ORG='" + payment_unit + "' and UNIFIED_CD='" + hsbm + "'";
                    RowMap hsbmMap = DBSql.getMap(hsbmSql, new Object[]{});

                    if (hsbmMap != null && !hsbmMap.isEmpty()) {
                        boBxs.set("ACCOUNT_DEPARTMENT", hsbmMap.getString("DEPARTMENTNAME"));
                        boBxs.set("ACCOUNT_DEPARTMENT_PK", hsbmMap.getString("UNIFIED_CD"));
                    } else {
                        return error("核算部门【" + hsbmMap + "】不存在");
                    }

                    String detailed_amount = checkRequired(dgcxBody, "detailed_amount", "冲销明细金额");
                    boBxs.set("DETAILED_AMOUNT", new BigDecimal(detailed_amount));

                    log.info("旅途管家接口BpmSyncApi.syncDGM：boBxs.detailed_amount---{}", detailed_amount);

                    lsBxs.add(boBxs);
                    bdBxjehj = bdBxjehj.add(new BigDecimal(detailed_amount));
                    log.info("旅途管家接口BpmSyncApi.syncDGM：bdBxjehj---{}", bdBxjehj);
                }
            }

            boDGM.set("TOTAL_PAYMENT", bdFkjehj);
            boDGM.set("TOTAL_REIMBURSEMENT", bdBxjehj);
            log.info("旅途管家接口BpmSyncApi.syncDGM：---保存单据处理前");

            if (boDGM != null) {
                log.info("旅途管家接口BpmSyncApi.syncDGM：---保存单据处理中");
                String djbh = SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
//                                boFkbxM.set("HTDH", DJBH); // 合同单号
                boDGM.set("DOCUMENT_NUMBER", djbh);
                log.info("旅途管家接口BpmSyncApi.syncDGM单据编号：---{}", djbh);

                UserContext uc = UserContext.fromUID(jbr);
                log.info("旅途管家接口BpmSyncApi.syncDGM UserContext：---{}", uc);
                String title = "【对公付款与报销】" + jbrMap.getString("username") + "的申请" + djbh + "(付款方:" + boDGM.getString("PAYMENT_UNIT") + "-收款方:" + boDGM.getString("PAYEE") + "-付款:" + bdFkjehj + "-报销:" + bdBxjehj + ")";
                log.info("旅途管家接口BpmSyncApi.syncDGM title：---{}", title);
//                ProcessInstance processInstance = SDK.getProcessAPI().createProcessInstance(
//                        "obj_38af3ac728c4486a984d1f07b21f7be9", jbr, title);

                ProcessInstance processInstance = SDK.getProcessAPI().createProcessInstance(
                        "obj_38af3ac728c4486a984d1f07b21f7be9", jbr, strDeptId, null, title, null);
                log.info("旅途管家接口BpmSyncApi.syncDGM processInstance：---{}", processInstance.getId());
                TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks()
                        .get(0);
                log.info("旅途管家接口BpmSyncApi.syncDGM taskInst：---{}", taskInst.getId());
                SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                SDK.getTaskAPI().setTrash(taskInst.getId(), false);

                SDK.getBOAPI().create("BO_EU_APMGT_DGM", boDGM, processInstance, uc);

                bindid = boDGM.getBindId();
                if (!StringUtils.isNotEmpty(bindid)) {
                    bindid = processInstance.getId();
                }
                processInstanceId = processInstance.getId();
                if (!lsFks.isEmpty()) {
                    SDK.getBOAPI().create("BO_EU_APMGT_DGPD", lsFks, processInstance, uc);
                }
                if (!lsBxs.isEmpty()) {
                    SDK.getBOAPI().create("BO_EU_APMGT_DGRD", lsBxs, processInstance, uc);
                }

                log.info("旅途管家接口BpmSyncApi.syncDGM 附件处理前应付管理模块");
                //附件
                JSONArray attachments = fkbxm.getJSONArray("attachments");
                StringBuilder fileNames = new StringBuilder();
                if (attachments != null && !attachments.isEmpty()) {
                    String appId = "com.awspaas.user.apps.tjapmgt";  // 你们BPM固定APPID
                    DCPluginProfile dcProfile = SDK.getDCAPI().getDCProfile(appId, "!form-ui-file-");

                    for (int i = 0; i < attachments.size(); i++) {
                        JSONObject attach = attachments.getJSONObject(i);
                        String fileName = attach.getString("fileName");
                        fileNames.append(fileName).append("@@@@");
                        log.info("旅途管家接口BpmSyncApi.syncDGM 附件处理fileName：{}", fileName);
                        String fileStream = attach.getString("fileStream");
                        log.info("旅途管家接口BpmSyncApi.syncDGM 附件处理fileStream：{}", fileStream);
                        try {
                            // 1. Base64 → 字节数组
                            byte[] byteArray = new sun.misc.BASE64Decoder().decodeBuffer(fileStream);
                            // 2. 组装DC参数
                            JSONObject groupValue = new JSONObject();
                            groupValue.put("processInstId", processInstance.getId());      // BPM会自动赋值
                            groupValue.put("taskInstId", processInstance.getStartTaskInstId());
                            groupValue.put("boId", boDGM.getId());     // 主单据ID
                            groupValue.put("formFileId", "");
                            groupValue.put("boDefId", "278c1174-6409-470a-a216-e55ed9d31dfa"); // 主单据模型ID
                            groupValue.put("boItemName", "ATTACHMENT_NAME"); // ←你的附件字段
                            groupValue.put("remark", "旅途管家附件");

                            // 3. DC上下文
                            DCContext dc = new DCContext(
                                    UserContext.fromUID(jbr),
                                    dcProfile,
                                    appId,
                                    groupValue.toString(),
                                    "ATTACHMENT_NAME",  // ←你的附件字段
                                    fileName
                            );

                            // 4. 上传附件
                            boolean r = SDK.getDCAPI().write(new ByteArrayInputStream(byteArray), dc);

                        } catch (Exception e) {
                            return error("附件上传失败：" + e.getMessage());
                        }
                    }
                    boDGM.set("ATTACHMENT_NAME", fileNames.substring(0, fileNames.length() - 4));
                    SDK.getBOAPI().update("BO_EU_APMGT_DGM", boDGM);
                }

                log.info("旅途管家接口BpmSyncApi.syncDGM 附件处理后");

//                log.info("旅途管家接口BpmSyncApi.syncDGM 发票附件处理前应付管理模块");
//                //附件
//                JSONArray fp = fkbxm.getJSONArray("fp");
//                StringBuffer fpFileNames=new StringBuffer();
//                if (fp != null && fp.size() > 0) {
//                    String appId = "com.awspaas.user.apps.tjapmgt";  // 你们BPM固定APPID
//                    DCPluginProfile dcProfile = SDK.getDCAPI().getDCProfile(appId, "!form-ui-file-");
//
//                    for (int i = 0; i < fp.size(); i++) {
//                        JSONObject fpattach = fp.getJSONObject(i);
//                        String fileName = fpattach.getString("fileName");
//                        fpFileNames.append(fileName+"@@@@");
//                        log.info("旅途管家接口BpmSyncApi.syncDGM 发票附件处理fileName："+fileName);
//                        String fileStream = fpattach.getString("fileStream");
//                        log.info("旅途管家接口BpmSyncApi.syncDGM 发票附件处理fileStream："+fileStream);
//
//                        try {
//                            // 1. Base64 → 字节数组
//                            byte[] byteArray = new sun.misc.BASE64Decoder().decodeBuffer(fileStream);
//
//                            // 2. 组装DC参数
//                            JSONObject groupValue = new JSONObject();
//                            groupValue.put("processInstId", processInstance.getId());      // BPM会自动赋值
//                            groupValue.put("taskInstId", processInstance.getStartTaskInstId());
//                            groupValue.put("boId", boDGM.getId());     // 主单据ID
//                            groupValue.put("formFileId", "");
//                            groupValue.put("boDefId", "278c1174-6409-470a-a216-e55ed9d31dfa"); // 主单据模型ID
//                            groupValue.put("boItemName", "FP"); // ←你的附件字段
//                            groupValue.put("remark", "旅途管家发票附件");
//
//                            // 3. DC上下文
//                            DCContext dc = new DCContext(
//                                    UserContext.fromUID(jbr),
//                                    dcProfile,
//                                    appId,
//                                    groupValue.toString(),
//                                    "FP",  // ←你的附件字段
//                                    fileName
//                            );
//
//                            // 4. 上传附件
//                            boolean r = SDK.getDCAPI().write(new ByteArrayInputStream(byteArray), dc);
//
//                        } catch (Exception e) {
//                            return error("附件上传失败：" + e.getMessage());
//                        }
//                    }
//                    boDGM.set("ATTACHMENT_NAME",fpFileNames.toString().substring(0,fpFileNames.length()-4));
//                    SDK.getBOAPI().update("BO_EU_APMGT_DGM", boDGM);
//                }
//
//                log.info("旅途管家接口BpmSyncApi.syncDGM 附件处理后");

                String uncommit = fkbxm.getString("uncommit");
                if ((StringUtils.isEmpty(uncommit)) || (!"Y".equals(uncommit))) { //uncommit为是否不自动提交标识，如果为空 或者不为Y就自动提交；为Y就不自动提交，传到BPM是保存态

                    log.info("旅途管家接口BpmSyncApi.syncDGM 提交前校验事件开始");
                    try {
                        log.info("旅途管家接口BpmSyncApi.syncDGM 提交前try taskInst.getId():{}boDGM.getId():{}boDGM.getBindId():{}jbr:{}", taskInst.getId(), boDGM.getId(), boDGM.getBindId(), jbr);
                        this.validateTask(taskInst.getId(), boDGM.getId(), boDGM.getBindId());
                    } catch (Exception e) {
                        //如果提交前校验失败就删除已经生成的表单
                        SDK.getBOAPI().removeByBindId("BO_EU_APMGT_DGM", boDGM.getBindId());
                        SDK.getBOAPI().removeByBindId("BO_EU_APMGT_DGPD", boDGM.getBindId());
                        SDK.getBOAPI().removeByBindId("BO_EU_APMGT_DGRD", boDGM.getBindId());
                        SDK.getProcessAPI().deleteById(processInstance.getId(), jbr);
                        return error("提交前校验失败：" + e.getMessage());
                    }

                    log.info("旅途管家接口BpmSyncApi.syncDGM 提交前校验事件结束");

                    log.info("旅途管家接口BpmSyncApi.syncDGM taskInst.getId()：---{}+++jbr:{}", taskInst.getId(), jbr);

                    //自动结束任务
                    // 切换到目标应用
                    boolean sec = SDK.getTaskAPI().commitComment(taskInst.getId(), jbr, "提交", "", true);
                    ProcessExecuteQuery processExecuteQuery = SDK.getTaskAPI().completeTask(taskInst.getId(), jbr);

                    log.info("旅途管家接口BpmSyncApi.syncDGM 提交结果{}", processExecuteQuery);
                }

                // 7. 返回
                Map<String, Object> returnData = new HashMap<>();
                returnData.put("djbh", djbh);
                return success(returnData);
            }

        } catch (Exception e) {
            log.info("旅途管家接口BpmSyncApi.syncDGM 异常：{}", e.getMessage());
            if (StringUtils.isNotEmpty(bindid)) {
                try {
                    SDK.getBOAPI().removeByBindId("BO_EU_APMGT_DGM", bindid);
                    SDK.getBOAPI().removeByBindId("BO_EU_APMGT_DGPD", bindid);
                    SDK.getBOAPI().removeByBindId("BO_EU_APMGT_DGRD", bindid);
                } catch (Exception cleanupEx) {
                    log.info("旅途管家接口BpmSyncApi.syncDGM 回滚表单异常：{}", cleanupEx.getMessage());
                }
            }
            if (StringUtils.isNotEmpty(processInstanceId) && StringUtils.isNotEmpty(jbr)) {
                try {
                    SDK.getProcessAPI().deleteById(processInstanceId, jbr);
                } catch (Exception cleanupEx) {
                    log.info("旅途管家接口BpmSyncApi.syncDGM 回滚流程异常：{}", cleanupEx.getMessage());
                }
            }
            return error("系统异常：" + e.getMessage());
        }
        return null;
    }


    public String validateTask(String taskId, String id, String bindId) throws BPMNError {
        // 复制 FORM_COMPLETE_VALIDATE 监听器中的校验逻辑
        // 例如：检查子表记录数、业务数据完整性等
        // 校验失败返回错误信息，成功返回 null
        log.info("旅途管家推送对公付款申请经办人提交时，进行流程表单办理前校验！");

        BO boFkbx = SDK.getBOAPI().get("BO_EU_APMGT_DGM", id);

        //结算方式
        String strJslx = boFkbx.getString("SETTLEMENT_METHOD");
        //String bindId =ctx.getProcessInstance().getId();
        if ("冲销".equals(strJslx)) {
            if (!UtilString.isEmpty(boFkbx.get("PAYMENT_TYPE"))) {
                throw new BPMNError("dgApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
            } else {
                String cxsql = "SELECT * from  BO_EU_APMGT_DGPD  WHERE bindid='" + bindId + "'";
                List<RowMap> lsDgFkmx = DBSql.getMaps(cxsql);
                if (!lsDgFkmx.isEmpty()) {
                    throw new BPMNError("dgApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
                }
            }
        } else {

            //收款账号
            String COLLECTION_ACCOUNT = boFkbx.getString("COLLECTION_ACCOUNT");
            if (COLLECTION_ACCOUNT == null || COLLECTION_ACCOUNT.isEmpty()) {
                throw new BPMNError("收款账号不能为空！");
            }
        }

        log.info("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH:准备校验核算部门！");

        String strFkdwPk = boFkbx.getString("PAYMENT_UNIT_PK");
        String sql = "SELECT * from  BO_EU_APMGT_DGRD  WHERE bindid='" + bindId + "'";
        log.info("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——sql:{}", sql);
        List<RowMap> dataList = DBSql.getMaps(sql);
        if (dataList != null && !dataList.isEmpty()) {
            for (RowMap rowMap : dataList) {
                String strHsbmNm = rowMap.getString("ACCOUNT_DEPARTMENT");
                String strHsbmPk = rowMap.getString("ACCOUNT_DEPARTMENT_PK");
                String strHsbmCkSql = "select COUNT(UNIFIED_CD) AS BM_CNT from BO_TJ_TJFRBM_DA where CLOSED=0 and UNIFIED_CD='"
                        + strHsbmPk + "' and PK_ORG='" + strFkdwPk + "'";
                log.info("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——strHsbmCkSql:{}", strHsbmCkSql);
                int iCkCnt = DBSql.getInt(strHsbmCkSql, "BM_CNT");
                if (iCkCnt == 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "核算部门" + strHsbmNm + "与付款单位不匹配，请修改后再提交！");
                }
                String BUSINESS_TYPE = rowMap.getString("BUSINESS_TYPE");
                String BUSINESS_TYPE_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_NM='" + BUSINESS_TYPE + "'";

                log.info("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——BUSINESS_TYPE_Sql:{}", BUSINESS_TYPE_Sql);
                int BUSINESS_TYPE_iCkCnt = DBSql.getInt(BUSINESS_TYPE_Sql, "BM_CNT");
                if (BUSINESS_TYPE_iCkCnt == 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
                }
                String BUSINESS_TYPE_PK = rowMap.getString("BUSINESS_TYPE_PK");
                String BUSINESS_TYPE_PK_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_PK='" + BUSINESS_TYPE_PK + "'";
                log.info("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——BUSINESS_TYPE_PK_Sql:{}", BUSINESS_TYPE_PK_Sql);
                int BUSINESS_TYPE_PK_iCkCnt = DBSql.getInt(BUSINESS_TYPE_PK_Sql, "BM_CNT");
                if (BUSINESS_TYPE_PK_iCkCnt == 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
                }


            }
        }


        sql = "SELECT * from  BO_EU_APMGT_DGPD  WHERE bindid='" + bindId + "'";
        log.info("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——sql付款:{}", sql);

        dataList = DBSql.getMaps(sql);
        if (dataList != null && !dataList.isEmpty()) {
            for (RowMap rowMap : dataList) {
                String BUSINESS_TYPE = rowMap.getString("BUSINESS_TYPE");
                String BUSINESS_TYPE_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_NM='" + BUSINESS_TYPE + "'";
                log.info("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——BUSINESS_TYPE_Sql付款:{}", BUSINESS_TYPE_Sql);
                int BUSINESS_TYPE_iCkCnt = DBSql.getInt(BUSINESS_TYPE_Sql, "BM_CNT");
                if (BUSINESS_TYPE_iCkCnt == 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
                }
                String BUSINESS_TYPE_PK = rowMap.getString("BUSINESS_TYPE_PK");
                String BUSINESS_TYPE_PK_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_PK='" + BUSINESS_TYPE_PK + "'";

                log.info("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——BUSINESS_TYPE_PK_Sql付款:{}", BUSINESS_TYPE_PK_Sql);
                int BUSINESS_TYPE_PK_iCkCnt = DBSql.getInt(BUSINESS_TYPE_PK_Sql, "BM_CNT");
                if (BUSINESS_TYPE_PK_iCkCnt == 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
                }
            }
        }

        //经办人部门全路径
        String OPERATOR_DEPARTMENT = boFkbx.getString("OPERATOR_DEPARTMENT");
        //付款单位pk
        String PAYMENT_UNIT_PK = boFkbx.getString("PAYMENT_UNIT_PK");
//        //付款单位
//        String PAYMENT_UNIT = boFkbx.getString("PAYMENT_UNIT");
        //合同号
        String CONTRACT_NUMBER = boFkbx.getString("CONTRACT_NUMBER");

        log.info("旅途管家提交前校验：——CONTRACT_NUMBER:{}PAYMENT_UNIT_PK:{}OPERATOR_DEPARTMENT:{}bindId:{}", CONTRACT_NUMBER, PAYMENT_UNIT_PK, OPERATOR_DEPARTMENT, bindId);

        String DGPD = DBSql.getString("select count(*) from BO_EU_APMGT_DGPD  where  bindId='" + bindId + "' ");
        String APMGT = DBSql.getString("select count(*) from BO_EU_APMGT_DGPD  where  bindId='" + bindId + "' AND  BUSINESS_TYPE_PK IN('LC040508','LC040519','LC040520','LC040521','LC040504','LC040503','LC040502','LC040518','LC040501','LC160106','LC040514','LC040512','LC040511','LC040507','LC040513','LC040517','LC040515','LC150102')  ");

        //合同支付 1:是 0：否
        String HTZF = boFkbx.getString("HTZF");
        if (HTZF.equals("是")) {
            if (CONTRACT_NUMBER == null || CONTRACT_NUMBER.isEmpty()) {
                if (DGPD.equals("0") || APMGT.equals("0")) {
                    throw new BPMNError("请选择合同号！");
                }
            }
        }
        String sqljy = "select count(*) from BO_TJ_TJFRDW_DA  where  UNIFIED_CD='" + PAYMENT_UNIT_PK + "' ";
        log.info("旅途管家提交前校验：sqljy:{}", sqljy);
        if (OPERATOR_DEPARTMENT.contains("企服总部") || OPERATOR_DEPARTMENT.contains("平台集团") || OPERATOR_DEPARTMENT.contains("网科集团")) {
            sqljy = sqljy + " and UNIFIED_CD in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where JTNM ='企服总部' or JTNM ='平台集团'  or JTNM ='网科集团'  or JTNM ='开发集团' or JTNM ='孵化集团' )";
        } else {
            sqljy = sqljy + " and UNIFIED_CD in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where JTNM <>'企服总部' and JTNM <>'平台集团'  and JTNM <>'网科集团' and  JTNM <>'开发集团' and JTNM <>'孵化集团'  )";
        }

        String sate = DBSql.getString(sqljy);
        if (sate.equals("0")) {
            throw new BPMNError("当前经办人无该法人单位使用权限！");
        }


        //获取对公付款主表合同单ID
        String strHtsqId = boFkbx.getString("CONTRACT_APPLY_ID");
        if (strHtsqId == null || strHtsqId.isEmpty()) {
            //   return true;
        }
        log.info("旅途管家提交前校验：strHtsqId:{}", strHtsqId);
        //根据合同ID获取合同申请表
        BO boHtsq = SDK.getBOAPI().query("BO_TJ_HTSQJL").addQuery("ID=", strHtsqId).detail();
        //是否开口 0：否  1：是
        String IS_KAIKOU = "";
        //二合一：0 历史单据：1
        String state = "";

        if (boHtsq != null) {
            IS_KAIKOU = boHtsq.getString("IS_KAIKOU");
            state = "1";
        } else {
            boHtsq = (SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").addQuery("ID=", strHtsqId)).detail();
            if (boHtsq != null) {
                IS_KAIKOU = boHtsq.getString("IS_KAIKOU");
                state = "0";
            }
        }
        log.info("旅途管家提交前校验：IS_KAIKOU`:{}state:{}", IS_KAIKOU, state);
        String bindid = "";
        String REV_COMP_PK = "";
        if (boHtsq != null) {
            bindid = boHtsq.getString("BINDID");
            //审核单位PK
            REV_COMP_PK = boHtsq.getString("REV_COMP_PK");
        }

        if (state.equals("0") && HTZF.equals("是")) {

            String sqlCUST_CODE = DBSql.getString("select count(*)  from   BO_EU_TJHTGLS_QSF  where  bindid='" + bindid + "'  and  CUST_CODE='" + PAYMENT_UNIT_PK + "'");
            //String  sqlPAYEE="select  COUNT(*)  from  BO_EU_TJHTGLS_ZFP  where PAYEE_PK='"+PAYMENT_UNIT_PK+"'  and bindid='"+bindid+"'";
            //String  stateo=DBSql.getString(sqlPAYEE);

            log.info("旅途管家提交前校验：sqlCUST_CODE：{}", sqlCUST_CODE);
            if (!REV_COMP_PK.equals(PAYMENT_UNIT_PK) && sqlCUST_CODE.equals("0")) {
                throw new BPMNError("付款单位与合同签署方不符！");
            }
        }
        //合同金额
        BigDecimal bdHtamt = BigDecimal.ZERO;
        if (boFkbx.get("CONTRACT_AMOUNT") != null) {
            bdHtamt = new BigDecimal(boFkbx.getString("CONTRACT_AMOUNT"));
        }


        //合同单号
        String strHtbh = boFkbx.getString("CONTRACT_NUMBER");
        if (!"冲销".equals(strJslx) && state.equals("0") && HTZF.equals("是")) {
            //收款单位
            String PAYEE_PK = boFkbx.getString("PAYEE_PK");
            String sqlPAYEE = "select  COUNT(*)  from  BO_EU_TJHTGLS_QSF  where CUST_CODE='" + PAYEE_PK + "'  and bindid='" + bindid + "'";
            String stateo = DBSql.getString(sqlPAYEE);
            log.info("旅途管家提交前校验：stateo：{}", stateo);
            //String  sqlPAYEE2="select  COUNT(*)  from  BO_EU_TJHTGLS_ZFP  where PAYEE_PK='"+PAYEE_PK+"'  and bindid='"+bindid+"'";
            //String  stateo2=DBSql.getString(sqlPAYEE2);
            if (stateo.equals("0")) {
                throw new BPMNError("PayeeError", "收款单位与合同资金不符！");
            }
        }

//        List<BO> lsYgBx = ctx.getBOQuery("BO_EU_APMGT_DGRD").list();
//        if (lsYgBx.size() > 0) {
//            String strFkdwPk = boFkbx.getString("PAYMENT_UNIT_PK");
//            for (BO boYgBx : lsYgBx) {
//                String strHsbmNm = boYgBx.getString("ACCOUNT_DEPARTMENT");
//                String strHsbmPk = boYgBx.getString("ACCOUNT_DEPARTMENT_PK");
//                String strHsbmCkSql = "select COUNT(UNIFIED_CD) AS BM_CNT from BO_TJ_TJFRBM_DA where CLOSED=0 and UNIFIED_CD='"
//                        + strHsbmPk + "' and PK_ORG='" + strFkdwPk + "'";
//                int iCkCnt = DBSql.getInt(strHsbmCkSql, "BM_CNT");
//                if (iCkCnt == 0) {
//                    throw new BPMNError("dgApplyFormCompleteValidate03", "核算部门" + strHsbmNm + "与付款单位不匹配，请修改后再提交！");
//                }
//            }
//        }

        if ("冲销".equals(strJslx)) {
            if (!UtilString.isEmpty(boFkbx.get("PAYMENT_TYPE"))) {
                throw new BPMNError("dgApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
            } else {
                String cxsql = "SELECT * from  BO_EU_APMGT_DGPD  WHERE bindid='" + bindId + "'";
                List<RowMap> lsDgFkmx = DBSql.getMaps(cxsql);
                if (!lsDgFkmx.isEmpty()) {
                    throw new BPMNError("dgApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
                }
            }
        }

        if (!UtilString.isEmpty(boFkbx.get("REMARKS"))) {
            String strSy = boFkbx.getString("REMARKS");
            String strMgzfSql = "select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0";
            List<RowMap> lsMgzf = DBSql.getMaps(strMgzfSql, new Object[]{});
            StringBuilder strMgzfMsg = new StringBuilder();
            for (RowMap rmMgzf : lsMgzf) {
                String strMgzf = rmMgzf.getString("MINGANWZ");
                if (strSy.contains(strMgzf)) {
                    strMgzfMsg.append(strMgzf);
                    strMgzfMsg.append("、");
                }
            }
            if (strMgzfMsg.length() > 0) {
                strMgzfMsg = new StringBuilder(strMgzfMsg.substring(0, strMgzfMsg.length() - 1));
                strMgzfMsg = new StringBuilder("备注字段包含“" + strMgzfMsg + "”等敏感文字，删除后再提交！");
                throw new BPMNError("dgApplyFormCompleteValidate01", strMgzfMsg.toString());
            }
        }
        log.info("旅途管家提交前校验：YGGZJF：{}", boFkbx.get("YGGZJF"));
        if ("1".equals(boFkbx.get("YGGZJF"))) {
            String strYgbh = boFkbx.getString("OPERATOR_NO");
            String strGzjfSql = "select * from BO_EU_RYFL_EDSY where EDSY_FLD2='" + strYgbh + "'";
            RowMap rmGzjf = DBSql.getMap(strGzjfSql, new Object[]{});
            if (rmGzjf != null) {
                BigDecimal bdSqed = new BigDecimal(boFkbx.getString("TOTAL_PAYMENT")); // 付款金额合计
                BigDecimal bdFfed = new BigDecimal(rmGzjf.getString("EDSY_FLD3")); // 发放额度
                BigDecimal bdZyed = new BigDecimal(rmGzjf.getString("EDSY_FLD4")); // 占用额度
                BigDecimal bdKyed = bdFfed.subtract(bdZyed); // 可用额度


                double TOTAL_PAYMENT = Double.parseDouble(boFkbx.getString("TOTAL_PAYMENT"));// 付款金额合计
                double EDSY_FLD3 = Double.parseDouble(rmGzjf.getString("EDSY_FLD3"));// 发放额度
                double EDSY_FLD4 = Double.parseDouble(rmGzjf.getString("EDSY_FLD4"));// 占用额度
                double EDSY_FLD6 = Double.parseDouble(rmGzjf.getString("EDSY_FLD6"));// 余额
                double EDSY_FLD7 = EDSY_FLD4 + TOTAL_PAYMENT;//本次累加占用
                double EDSY_FLD8 = EDSY_FLD3 - TOTAL_PAYMENT - EDSY_FLD4;//本次申请额度
//                DBSql.update("update  BO_EU_RYFL_EDSY  set  EDSY_FLD4='"+EDSY_FLD7+"'   where EDSY_FLD2='" + strYgbh + "'");
                if (EDSY_FLD8 < 0) {
                    String strMsg = "工作经费申请额度为" + bdSqed + ",超出剩余可用额度" + bdKyed + ",请修改付款金额或工作经费字段后再提交！";
                    throw new BPMNError("dgApplyFormCompleteValidate02", strMsg);
                }
            } else {
                throw new BPMNError("dgApplyFormCompleteValidate02", "您没有可用的工作经费额度，工作经费字段不能选是！");
            }


        } else {
            // 合同金额校验
            log.info("旅途管家提交前校验：进入合同金额校验");
            String htSql = "select distinct CON_CATEGORY from VIEW_EU_TJHTGLP_SPD where id='" + strHtsqId + "' ";
            log.info("旅途管家推送对公付款申请经办人提交校验htSql:{}", htSql);
            String CON_CATEGORY = DBSql.getString(htSql);
            if (!"1".equals(CON_CATEGORY)) {
                if (!"冲销".equals(strJslx) && "1".equals(boFkbx.getString("PAYMENT_TYPE"))) {
                    String strJehjSql = "SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
                            " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
                            " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' )" +
                            " AND M.HTDH = '" + strHtbh + "'" +
                            " GROUP BY M.HTDH" +
                            " UNION ALL" +
                            " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                            " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND ( P.CONTROLSTATE = 'active'  OR P.CONTROLSTATE = 'end' ) " +
                            " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                            " AND M.BINDID <> '" + bindId + "'" +
                            " GROUP BY M.CONTRACT_NUMBER )";

                    log.info("旅途管家合同金额校验strJehjSql:{}", strJehjSql);
                    String strJehjSqlYG =
                            " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                                    " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
                                    " WHERE M.BINDID = P.ID" +
                                    " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' ) " +
                                    " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                                    " GROUP BY M.CONTRACT_NUMBER ";
                    log.info("旅途管家合同金额校验strJehjSqlYG:{}", strJehjSqlYG);
//                     String strJehjSql = "SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
//                    		 " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
//                    		 " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
//                    		 " WHERE M.BINDID = P.ID" +
//                    		 " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' ) AND M.PROCESSDEFID='obj_fd6a8933299e4d4481e7dbd75ed0dadc' " +
//                    		 " AND M.HTDH = '" + strHtbh + "'" +
//                    		 " GROUP BY M.HTDH" +
//                    		 " UNION ALL" +
//                    		 " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
//                    		 " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
//                    		 " WHERE M.BINDID = P.ID" +
//                    		 " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' ) AND M.PROCESSDEFID  in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9') " +
//                    		 " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
//                    		 " GROUP BY M.CONTRACT_NUMBER )";
                    String strJehj = DBSql.getString(strJehjSql);
                    String strJehjYG = DBSql.getString(strJehjSqlYG);

                    BigDecimal bdFkmx = new BigDecimal("0");
//                     log.info("com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidate_strJehj:"+strJehj);
                    if (strJehj == null || strJehj.isEmpty()) {
                        bdFkmx = new BigDecimal("0");
                    } else {
                        bdFkmx = new BigDecimal(strJehj);
                    }

                    if (strJehjYG == null || strJehjYG.isEmpty()) {
                        //   bdFkmx=new BigDecimal("0");
                    } else {
                        bdFkmx = bdFkmx.add(new BigDecimal(strJehjYG));
                    }

                    log.info("com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidate_strJehjSql:{}", strJehjSql);
                    log.info("com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidate_strJehj:{}", strJehj);
                    log.info("com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidate_strJehjYG:{}", strJehjYG);
                    log.info("com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidate_bdHtamt:{}", bdHtamt);

                    bdFkmx = bdFkmx.add(new BigDecimal(boFkbx.getString("TOTAL_PAYMENT")));

                    if ("0".equals(IS_KAIKOU)) {
                        //如果不是是开口合同并且是历史单据校验金额
                        if (bdHtamt.compareTo(bdFkmx) < 0) {
                            throw new BPMNError("dgApplyFormCompleteValidate02", "付款金额合计超过合同金额，请确认并修改后再提交！");
                        }
                    }

//            if(state.equals("0")&&IS_KAIKOU.equals("0")){
//            	//二合一不管开不开口都校验资金计划
//            if (bdHtamt.compareTo(bdFkmx) < 0) {
//                throw new BPMNError("dgApplyFormCompleteValidate02", "付款金额合计超过合同金额，请确认并修改后再提交！");
//            	      }
//                    }

                }
            }
        }

//        List<BO> lsYgBx = ctx.getBOQuery("BO_EU_APMGT_DGRD").list();
//        if (lsYgBx.size() > 0) {
//            String strFkdwPk = boFkbx.getString("PAYMENT_UNIT_PK");
//            for (BO boYgBx : lsYgBx) {
//                String strHsbmNm = boYgBx.getString("ACCOUNT_DEPARTMENT");
//                String strHsbmPk = boYgBx.getString("ACCOUNT_DEPARTMENT_PK");
//                String strHsbmCkSql = "select COUNT(UNIFIED_CD) AS BM_CNT from BO_TJ_TJFRBM_DA where CLOSED=0 and UNIFIED_CD='"
//                        + strHsbmPk + "' and PK_ORG='" + strFkdwPk + "'";
//                int iCkCnt = DBSql.getInt(strHsbmCkSql, "BM_CNT");
//                if (iCkCnt == 0) {
//                    throw new BPMNError("dgApplyFormCompleteValidate03", "核算部门" + strHsbmNm + "与付款单位不匹配，请修改后再提交！");
//                }
//            }
//        }
//

        String TOTAL_PAYMENT = boFkbx.getString("TOTAL_PAYMENT");
        if (!strJslx.equals("冲销") && (TOTAL_PAYMENT.isEmpty() || TOTAL_PAYMENT.equals("0"))) {
            throw new BPMNError("无付款金额！");
        }

        String PAYMENT_ACCOUNT = SDK.getRuleAPI().executeAtScript("@sqlValue(select ACCTNO from  BO_TJ_TJFRDW_DA  where  DEF='Y'  and UNIFIED_CD='" + PAYMENT_UNIT_PK + "')");
        DBSql.update("update BO_EU_APMGT_DGM  set PAYMENT_ACCOUNT='" + PAYMENT_ACCOUNT + "' where  bindid='" + bindId + "'");
        String PAYMENT_UNIT = DBSql.getString("select  DEPARTMENTNAME  from  BO_TJ_TJFRDW_DA  where  UNIFIED_CD='" + PAYMENT_UNIT_PK + "'");
        DBSql.update("update BO_EU_APMGT_DGM  set PAYMENT_UNIT='" + PAYMENT_UNIT + "' where  bindid='" + bindId + "'");
        //return true;
        return null;
    }


    /**
     * 校验必传字段 非空
     */
    private String checkRequired(JSONObject json, String key, String label) throws Exception {
        String value = json.getString(key);
        if (StringUtils.isEmpty(value)) {
            throw new Exception(label + "【" + key + "】不能为空");
        }
        return value;
    }

    /**
     * 校验档案是否存在
     */
    private boolean checkExist(String tableName, String field, String value) {
        String sql = "SELECT COUNT(*) FROM " + tableName + " WHERE " + field + " = ?";
        int cnt = DBSql.getInt(sql, new Object[]{value});
        return cnt > 0;
    }

    // ====================== 【万能统一入口】验签 + 分页 + 查询 ======================
    private String execute(Map<String, Object> args,
                           String tableName, String whereCondition, String selectFields
    ) {
        try {
            String startTime = args.get("startTime") != null ? args.get("startTime").toString() : null;
            String stopTime = args.get("stopTime") != null ? args.get("stopTime").toString() : null;
            String pageIndex = args.get("pageIndex") != null ? args.get("pageIndex").toString() : null;
            String pageSize = args.get("pageSize") != null ? args.get("pageSize").toString() : null;
            String fkdw = args.get("fkdw") != null ? args.get("fkdw").toString() : null;
            String skdw = args.get("skdw") != null ? args.get("skdw").toString() : null;
            String jbr = args.get("jbr") != null ? args.get("jbr").toString() : null;
            String cmd = args.get("cmd") != null ? args.get("cmd").toString() : null;
            // 1. 验签
            if (!"true".equals(checkSign(args))) {
                return error("签名校验失败");
            }
            // 2. 分页参数（空或非法时给默认值，限制最大每页条数，防止一次性拉取过多数据）
            int pageNum = parsePositiveInt(pageIndex, 1);
            int pageSizeInt = parsePositiveInt(pageSize, 100);
            if (pageSizeInt > 100) pageSizeInt = 100;
            if (pageNum > 100000) pageNum = 100000;
            int startRow = (pageNum - 1) * pageSizeInt;
            int endRow = pageNum * pageSizeInt;

            // 3. 拼接WHERE条件（重点：时间为空就不拼！）
            StringBuilder sqlWhere = new StringBuilder();
            sqlWhere.append(" WHERE ").append(whereCondition);

            if ("BpmSyncApi.queryHTInfo".equals(cmd)) {
                if (fkdw != null) {
                    sqlWhere.append("AND  spd.rev_comp_pk = '").append(escapeSqlLiteral(fkdw)).append("'");
                }
                if (skdw != null) {
                    sqlWhere.append("AND  qsf.CUST_CODE = '").append(escapeSqlLiteral(skdw)).append("'");
                }
                if (fkdw == null && skdw == null) {
                    sqlWhere.append(" AND spd.rev_comp_pk IS NOT NULL ");
                    sqlWhere.append(" AND qsf.CUST_CODE IS NOT NULL ");
                }
            }

            // 只有 startTime 不为空才拼接时间范围
            List<Object> params = new ArrayList<>();
            if (startTime != null && !startTime.isEmpty() && stopTime != null && !stopTime.isEmpty()) {
                sqlWhere.append(" AND ( (a.createdate >= to_date(?,'YYYY-MM-DD HH24:MI:SS') AND a.createdate <= to_date(?,'YYYY-MM-DD HH24:MI:SS')) ");
                sqlWhere.append(" OR (a.updatedate >= to_date(?,'YYYY-MM-DD HH24:MI:SS') AND a.updatedate <= to_date(?,'YYYY-MM-DD HH24:MI:SS')) )");
                params.add(startTime);
                params.add(stopTime);
                params.add(startTime);
                params.add(stopTime);
            }

            // 4. 统计总数
            String countSql = "SELECT COUNT(*) FROM " + tableName + sqlWhere;
            int total = DBSql.getInt(countSql, params.toArray());
            log.info("旅途管家查询接口countSql-----{}", countSql);

            // 5. 分页SQL
            String pageSql = "SELECT * FROM (" +
                    "   SELECT t.*, ROWNUM rn FROM (" +
                    "       SELECT " + selectFields + " FROM " + tableName + sqlWhere;
            if (!"BpmSyncApi.queryYHZH".equals(cmd)) {
                pageSql = pageSql + " ORDER BY a.createdate,a.id DESC";
            }
            pageSql = pageSql +
                    "   ) t WHERE ROWNUM <= ?" +
                    ") WHERE rn > ?";
            log.info("旅途管家查询接口pageSql-----{}", pageSql);
            params.add(endRow);
            params.add(startRow);

            // 6. 查询
            List<RowMap> list = DBSql.getMaps(pageSql, params.toArray());

            // 7. 返回
            Map<String, Object> data = new HashMap<>();
            data.put("pageIndex", pageNum);
            data.put("pageSize", pageSizeInt);
            data.put("total", total);
            data.put("list", list);
            return success(data);

        } catch (Exception e) {
            return error("系统异常：" + e.getMessage());
        }
    }

    // ====================== 验签 ======================
    private String checkSign(Map<String, Object> args) {
        String accessKey = args.get("accessKey") != null ? args.get("accessKey").toString() : null;
        String cmd = args.get("cmd") != null ? args.get("cmd").toString() : null;
        String timestamp = args.get("timestamp") != null ? args.get("timestamp").toString() : null;
        String sigMethod = args.get("sigMethod") != null ? args.get("sigMethod").toString() : null;
        String format = args.get("format") != null ? args.get("format").toString() : null;
        String sig = args.get("sig") != null ? args.get("sig").toString() : null;


        String startTime = args.get("startTime") != null ? args.get("startTime").toString() : null;
        String stopTime = args.get("stopTime") != null ? args.get("stopTime").toString() : null;
        String pageIndex = args.get("pageIndex") != null ? args.get("pageIndex").toString() : null;
        String pageSize = args.get("pageSize") != null ? args.get("pageSize").toString() : null;
        String system = args.get("system") != null ? args.get("system").toString() : null;

        String code = args.get("code") != null ? args.get("code").toString() : null;
        String jbr = args.get("jbr") != null ? args.get("jbr").toString() : null;
        String skdw = args.get("skdw") != null ? args.get("skdw").toString() : null;
        String fkdw = args.get("fkdw") != null ? args.get("fkdw").toString() : null;
        String data = args.get("data") != null ? args.get("data").toString() : null;

        if (!PARTNER_ACCESS_KEY.equals(accessKey)) {
            return error("非法调用者");
        }

        Map<String, String> params = new HashMap<>();

        // ======== 只有非null才放入签名参数 ========
        putIfNotNull(params, "startTime", startTime);
        putIfNotNull(params, "stopTime", stopTime);
        putIfNotNull(params, "pageIndex", pageIndex);
        putIfNotNull(params, "pageSize", pageSize);
        putIfNotNull(params, "code", code);
        putIfNotNull(params, "system", system);
        putIfNotNull(params, "jbr", jbr);
        putIfNotNull(params, "skdw", skdw);
        putIfNotNull(params, "fkdw", fkdw);
        putIfNotNull(params, "data", data);

        // 必传项
        params.put("cmd", cmd);
        params.put("access_key", accessKey);
        params.put("timestamp", timestamp);
        putIfNotNull(params, "sig_method", sigMethod);
        putIfNotNull(params, "format", format);

        // 生成签名并对比
        String localSig = ApiUtils.makeSig(params, PARTNER_SECRET, null);
        return localSig.equals(sig) ? "true" : error("签名校验失败");
    }

    private int parsePositiveInt(String value, int defaultValue) {
        if (value == null || value.trim().isEmpty()) {
            return defaultValue;
        }
        try {
            int parsed = Integer.parseInt(value.trim());
            return parsed > 0 ? parsed : defaultValue;
        } catch (NumberFormatException e) {
            return defaultValue;
        }
    }

    private String escapeSqlLiteral(String value) {
        return value == null ? "" : value.replace("'", "''");
    }

    // ======== 工具方法：非 null 才放入 map ========
    private void putIfNotNull(Map<String, String> map, String key, String value) {
        if (value != null && !value.trim().isEmpty()) {
            map.put(key, value);
        }
    }

    // ====================== 统一返回 ======================
    private String success(Map<String, Object> data) {
        Map<String, Object> res = new HashMap<>();
        res.put("code", "200");
        res.put("message", "成功");
        if (data.get("total") != null) {
            res.put("total", data.get("total"));
        }
        if (data.get("pageIndex") != null) {
            res.put("pageIndex", data.get("pageIndex"));
        }
        if (data.get("pageSize") != null) {
            res.put("pageSize", data.get("pageSize"));
        }
        if (data.get("list") != null) {
            res.put("data", data.get("list"));
        }
        if (data.get("djbh") != null) {
            res.put("djbh", data.get("djbh"));
        }
        return JSONObject.toJSONString(res);
    }

    private String error(String msg) {
        Map<String, Object> res = new HashMap<>();
        res.put("code", "-1");
        res.put("message", msg);
        res.put("total", 0);
        res.put("pageIndex", 0);
        res.put("pageSize", 0);
        res.put("data", null);
        return JSONObject.toJSONString(res);
    }
}