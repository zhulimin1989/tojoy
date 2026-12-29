package com.awspaas.user.apps.fkexcel.event;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.dw.exec.event.ideimport.DataWindowValidateImport;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import org.apache.commons.lang.StringUtils;

public class ExcelDataValidateEvent extends DataWindowValidateImport {

    private static final long CACHE_TTL_MS = 60000L;
    private static final int CACHE_MAX_SIZE = 2000;
    private static final Map<String, CacheEntry> CACHE = new ConcurrentHashMap<String, CacheEntry>();

    private static final Set<String> NO_CONTRACT_YWLX = Collections.unmodifiableSet(new HashSet<String>(Arrays.asList(
            "工资",
            "以前年度工资",
            "年终奖",
            "以前年度年终奖",
            "职工薪酬代扣代缴-个人医疗保险",
            "职工薪酬代扣代缴-个人养老保险",
            "职工薪酬代扣代缴-个人失业保险",
            "职工薪酬代扣代缴-个人其他社保",
            "职工薪酬代扣代缴-个人公积金",
            "职工薪酬代扣代缴-工资个人所得税",
            "员工往来",
            "养老保险",
            "失业保险",
            "工伤保险",
            "医疗保险",
            "其他社保",
            "住房公积金",
            "银行手续费"
    )));

    public String getDescription()
    {
        return "付款业务导入校验事件";
    }

    public String getProvider() {
        return "聂超妹";
    }

    public String getVersion() {
        return "1.0";
    }

    public BO excute(UserContext me, BO bo, String boName, Map<String, String> errorMsg, String type, Map<String, Object> extendParams)
    {
        if (bo == null) {
            return null;
        }
        String FKDW = bo.getString("FKDW");
        String UNIFIED_CD = "";
        if (StringUtils.isBlank(FKDW)) {
            errorMsg.put("FKDW", "付款单位在财务中台的法人单位中不存在！");
        } else {
            UNIFIED_CD = cachedString("fkdw:" + FKDW,
                    "select distinct UNIFIED_CD from BO_TJ_TJFRDW_DA where  CLOSED=0 and DEPARTMENTNAME=?",
                    "UNIFIED_CD", new Object[]{FKDW});
            if (StringUtils.isBlank(UNIFIED_CD)) {
                errorMsg.put("FKDW", "付款单位在财务中台的法人单位中不存在！");
            }
        }

        String YWLX = bo.getString("YWLX");
        String YSKM = bo.getString("YSKM");
        if (!NO_CONTRACT_YWLX.contains(YWLX)) {
            String HTDH = bo.getString("HTDH");
            String htzf = "";
            if (!StringUtils.isBlank(YSKM)) {
                htzf = cachedString("htzf:" + YSKM,
                        "select htzf from BO_TJ_XJLLXM_DA where XL_LV2_NM=?",
                        "htzf", new Object[]{YSKM});
            }
            if ((StringUtils.isEmpty(htzf) || !"是".equals(htzf)) && StringUtils.isEmpty(HTDH)) {
                // 非合同类预算科目且未填合同单号，无需校验合同
            } else {
                boolean contractExists = false;
                if (!StringUtils.isBlank(HTDH)) {
                    int htdhcount = cachedInt("htdh:" + HTDH,
                            "select COUNT(*) AS htdhcount from VIEW_TJ_HTBGJL  where MA_CON_NO=? or CON_NO=?",
                            "htdhcount", new Object[]{HTDH, HTDH});
                    contractExists = htdhcount > 0;
                }
                if (!contractExists) {
                    errorMsg.put("HTDH", "合同单号在财务中台的合同中不存在！===" + bo.getString("YWZL_HK"));
                }
            }
        }

        String JSFS = bo.getString("JSFS");
        if ((!"银企直联".equals(JSFS)) && (!"网银支付".equals(JSFS)) && (!"报销缓付".equals(JSFS)) && (!"线下已付".equals(JSFS)) && (!"冲销".equals(JSFS))) {
            errorMsg.put("JSFS", "结算方式填写错误！");
        }

        String HSBM = bo.getString("HSBM");
        boolean hsbmExists = false;
        if (!StringUtils.isBlank(UNIFIED_CD) && !StringUtils.isEmpty(HSBM)) {
            int hsbmcount = cachedInt("hsbm:" + UNIFIED_CD + "\u0001" + HSBM,
                    "select COUNT(ID) as hsbmcount from BO_TJ_TJFRBM_DA where  PK_ORG=? and departmentname=? and closed=0 and parent_id<>'1'",
                    "hsbmcount", new Object[]{UNIFIED_CD, HSBM});
            hsbmExists = hsbmcount > 0;
        }
        if (!hsbmExists) {
            errorMsg.put("HSBM", "核算部门在该法人单位下不存在！");
        }

        String YT = bo.getString("YT");
        if (StringUtils.isNotEmpty(YT)) {
            int ytcount = cachedInt("yt:" + YT,
                    "select COUNT(ID) AS ytcount from BO_TJ_FKYWYT_DA  where CLOSED=0 and FKYWYT_NM=?",
                    "ytcount", new Object[]{YT});
            if (ytcount == 0) {
                errorMsg.put("YT", "用途在财务中台的用途档案中不存在！");
            }
        }

        if (StringUtils.isEmpty(YWLX)) {
            errorMsg.put("YWLX", "业务类型在财务中台的业务类型档案中不存在！");
        } else {
            int ywlxcount = cachedInt("ywlx:" + YWLX,
                    "select COUNT(ID) AS ywlxcount from BO_TJ_XJLLXM_DA  where CLOSED=0 and xl_lv3_nm=?",
                    "ywlxcount", new Object[]{YWLX});
            if (ywlxcount == 0) {
                errorMsg.put("YWLX", "业务类型在财务中台的业务类型档案中不存在！");
            }
        }

        String SKDWNM = bo.getString("SKDWNM");
        SupplierAccounts supplierAccounts = loadSupplierAccounts(SKDWNM);
        if (supplierAccounts.accounts.isEmpty()) {
            errorMsg.put("SKDWNM", "收款单位在财务中台的客商中不存在！");
        }

        if (!"银行利息".equals(YWLX)) {
            String skdwzh = bo.getString("SKDWZH");
            if (StringUtils.isBlank(skdwzh)) {
                errorMsg.put("SKDWZH", "收款单位账户不能为空！");
            } else if (!supplierAccounts.accounts.contains(skdwzh)) {
                errorMsg.put("SKDWZH", "收款单位账户在该客商中不存在！");
            }
        }

        String XMMC = bo.getString("XMMC");
        boolean xmmcExists = false;
        if (!StringUtils.isEmpty(XMMC)) {
            int xmmccount = cachedInt("xmmc:" + XMMC,
                    "select COUNT(PRJPK) AS xmmccount from VIEW_TJ_FYXM_DA  where  PRJNM3=?",
                    "xmmccount", new Object[]{XMMC});
            xmmcExists = xmmccount > 0;
        }
        if (!xmmcExists) {
            errorMsg.put("XMMC", "项目名称在财务中台的项目名称档案中不存在！");
        }

        String ywzl = bo.getString("YWZL");
        if (ywzl != null && (!"付款".equals(ywzl)) && (!"收票".equals(ywzl))) {
            errorMsg.put("YWZL", "付款业务种类填写错误！");
        }

        String ywzl_hk = bo.getString("YWZL_HK");
        if (ywzl_hk != null && (!"还款".equals(ywzl_hk)) && (!"退票".equals(ywzl_hk))) {
            errorMsg.put("YWZL_HK", "还款业务种类填写错误！");
        }

        if (StringUtils.isBlank(YSKM)) {
            errorMsg.put("YSKM", "预算科目不能为空！");
        } else {
            int yskmcount = cachedInt("yskm:" + YSKM,
                    "select COUNT(ID) AS ywlxcount from BO_TJ_XJLLXM_DA  where CLOSED=0 and XL_LV2_NM in (?)",
                    "ywlxcount", new Object[]{YSKM});
            if (yskmcount == 0) {
                errorMsg.put("YSKM", "请检查预算科目！");
            }
        }

        if (StringUtils.isBlank(bo.getString("SFQZSP"))) {
            errorMsg.put("SFQZSP", "是否符合前置审批不能为空！");
        }

        if (!StringUtils.isBlank(YSKM) && !StringUtils.isEmpty(YWLX)) {
            int ywlxcount = cachedInt("ywlx_yskm:" + YSKM + "\u0001" + YWLX,
                    "select COUNT(ID) AS ywlxcount from BO_TJ_XJLLXM_DA  where CLOSED=0 and XL_LV2_NM in (?, '合同往来', '非合同往来') and XL_LV3_NM=?",
                    "ywlxcount", new Object[]{YSKM, YWLX});
            if (ywlxcount == 0) {
                errorMsg.put("YWLX", "业务类型必须是在该行预算科目的下级或者是合同往来/非合同往来的下级！");
            }
        }
        return bo;
    }

    private static String cachedString(String key, String sql, String column, Object[] params) {
        Object cached = cacheGet(key);
        if (cached instanceof String) {
            return (String) cached;
        }
        String value = queryFirstString(sql, column, params);
        if (value == null) {
            value = "";
        }
        cachePut(key, value);
        return value;
    }

    private static int cachedInt(String key, String sql, String column, Object[] params) {
        Object cached = cacheGet(key);
        if (cached instanceof Integer) {
            return ((Integer) cached).intValue();
        }
        int value = queryInt(sql, column, params);
        cachePut(key, Integer.valueOf(value));
        return value;
    }

    private static Object rowValue(RowMap row, String column) {
        if (row == null || column == null) {
            return null;
        }
        Object value = row.get(column);
        if (value != null) {
            return value;
        }
        value = row.get(column.toUpperCase());
        if (value != null) {
            return value;
        }
        for (Map.Entry<String, Object> entry : row.entrySet()) {
            if (entry.getKey() != null && entry.getKey().equalsIgnoreCase(column)) {
                return entry.getValue();
            }
        }
        return null;
    }

    private static String rowString(RowMap row, String column) {
        Object value = rowValue(row, column);
        return value == null ? null : String.valueOf(value);
    }

    private static String queryFirstString(String sql, String column, Object[] params) {
        List<RowMap> rows = DBSql.getMaps(sql, params);
        if (rows == null || rows.isEmpty() || rows.get(0) == null) {
            return null;
        }
        return rowString(rows.get(0), column);
    }

    private static int queryInt(String sql, String column, Object[] params) {
        List<RowMap> rows = DBSql.getMaps(sql, params);
        if (rows == null || rows.isEmpty() || rows.get(0) == null) {
            return 0;
        }
        String value = rowString(rows.get(0), column);
        if (value == null) {
            return 0;
        }
        try {
            return Integer.parseInt(value.trim());
        } catch (NumberFormatException e) {
            return 0;
        }
    }

    private static List<String> queryStringList(String sql, String column, Object[] params) {
        List<String> list = new ArrayList<String>();
        List<RowMap> rows = DBSql.getMaps(sql, params);
        if (rows != null) {
            for (RowMap row : rows) {
                if (row == null) {
                    continue;
                }
                String value = rowString(row, column);
                if (value != null) {
                    list.add(value);
                }
            }
        }
        return list;
    }

    private static SupplierAccounts loadSupplierAccounts(String skdwnm) {
        List<String> empty = Collections.emptyList();
        if (StringUtils.isBlank(skdwnm)) {
            return new SupplierAccounts(empty);
        }
        String key = "gys:" + skdwnm;
        Object cached = cacheGet(key);
        if (cached instanceof SupplierAccounts) {
            return (SupplierAccounts) cached;
        }
        List<String> accounts = queryStringList(
                "select UNIFIED_CD,GYSACCTNO from VIEW_TJ_SKGYS_DA where  GYSNM=?",
                "GYSACCTNO", new Object[]{skdwnm});
        SupplierAccounts value = new SupplierAccounts(accounts);
        cachePut(key, value);
        return value;
    }

    private static Object cacheGet(String key) {
        CacheEntry entry = CACHE.get(key);
        if (entry == null) {
            return null;
        }
        if (entry.expireAt < System.currentTimeMillis()) {
            CACHE.remove(key);
            return null;
        }
        return entry.value;
    }

    private static void cachePut(String key, Object value) {
        if (CACHE.size() >= CACHE_MAX_SIZE) {
            CACHE.clear();
        }
        CACHE.put(key, new CacheEntry(value, System.currentTimeMillis() + CACHE_TTL_MS));
    }

    private static final class CacheEntry {
        final Object value;
        final long expireAt;

        CacheEntry(Object value, long expireAt) {
            this.value = value;
            this.expireAt = expireAt;
        }
    }

    private static final class SupplierAccounts {
        final List<String> accounts;

        SupplierAccounts(List<String> accounts) {
            this.accounts = accounts;
        }
    }
}
