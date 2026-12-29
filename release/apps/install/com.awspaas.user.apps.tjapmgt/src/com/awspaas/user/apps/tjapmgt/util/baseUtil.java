package com.awspaas.user.apps.tjapmgt.util;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.text.DecimalFormat;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.quartz.JobExecutionException;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.alipay.sofa.common.profile.StringUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class baseUtil {

    private static final Logger log = LoggerFactory.getLogger(baseUtil.class);

    public static String htEHYtb(String SPDH, String BINDID) {
        ResponseObject ro = ResponseObject.newOkResponse();

        String sqls = "";
        try {

            //合同执行同步事件
            //获取需要执行同步

            sqls = " AND BINDID  in ('" + BINDID + "'  )";
            lshttb(sqls, sqls, BINDID);

        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }

    //回写人力成本及成本费用支出通用执行数
    //回写人力成本及成本费用支出通用执行数
    public static void hxzxsSumNDDCL(String bindId, String table, String yf) {
        if (table == null || table.trim().isEmpty() || bindId == null) {
            return;
        }
        log.info("apps.fundingplan.util.baseUtil.hxzxsSumNDDCL:" + "开始！！！！！！！！！！！！！ ");
        log.info("capps.fundingplan.util.baseUtil.hxzxsSumNDDCL_CWGTX——bindId:" + bindId);
        String bind = escapeSql(bindId);
        String[] cols = {"JEW", "NDYSHJ", "ONEM", "TWOM", "THREEM", "FOURM", "FIVEM", "SIXM",
                "SEVENM", "EIGHTM", "NINEM", "TENM", "ELEVENM", "TWELVEM"};
        String target28 = "BM='2.8' AND BINDID='" + bind + "'";
        String target22 = "BM='2.2' AND BINDID='" + bind + "'";
        String target212 = "BM='2.12' AND BINDID='" + bind + "'";
        String target44 = "BM='4.4' AND BINDID='" + bind + "'";

        // BM=2.8：按 BM like '%2.8.%' 的子项汇总，一次更新全部列（原实现 14 条 SQL）
        DBSql.update("update " + table + " set "
                + buildAggregateSet(table, cols, "SUM({col})", "BINDID='" + bind + "' AND BM LIKE '%2.8.%'")
                + " where " + target28);

        // BM=2.2：按 BM=3.1 对应列 * 0.3 取值，一次更新全部列（原实现 14 条 SQL）
        String setFrom31 = buildSubquerySet(table, cols, "{col}*0.3", "BINDID='" + bind + "' AND BM='3.1'");
        DBSql.update("update " + table + " set " + setFrom31 + " where " + target22);

        // BM=2.8 行的 NDYSHJ 覆盖为 JEW + YSTZJ
        DBSql.update("update " + table + " set NDYSHJ=NVL(JEW, 0)+NVL(YSTZJ, 0) where BINDID='" + bind + "'");

        // 以下等价于原 hxzxsSum 按列循环执行的顺序，合并为 4 条 SQL（原实现 42 条）
        DBSql.update("update " + table + " set " + setFrom31 + " where " + target22);
        DBSql.update("update " + table + " set "
                + buildAggregateDifferenceSet(table, cols,
                        "BINDID='" + bind + "' AND BM IN ('2.1','2.2','2.3','2.4','2.9','2.10')",
                        "BINDID='" + bind + "' AND BM IN ('2.5','2.6','2.7','2.8','2.11')")
                + " where " + target212);
        DBSql.update("update " + table + " set "
                + buildAggregateDifferenceSet(table, cols,
                        "BINDID='" + bind + "' AND BM IN ('2.12','4.3')",
                        "BINDID='" + bind + "' AND BM IN ('4.2')")
                + " where " + target44);

        DBSql.update("update " + table + " set LYSJZX=ONEM+TWOM+THREEM+FOURM+FIVEM+SIXM+SEVENM+EIGHTM+NINEM+TENM+ELEVENM+TWELVEM where BINDID='" + bind + "'");
        DBSql.update("update " + table + " set LYSJZX=(select sum(LYSJZX) from " + table + " where BINDID='" + bind + "' and BM like '%2.8.%' ) where BM='2.8' and BINDID='" + bind + "'");
        DBSql.update("update " + table + " set LYSJZX=(select sum(LYSJZX) from " + table + " where BINDID='" + bind + "' and BM in ('2.1','2.2','2.3','2.4','2.9','2.10'))-(select sum(LYSJZX) from " + table + " where BINDID='" + bind + "' and BM in ('2.5','2.6','2.7','2.8','2.11')) where BM='2.12' and BINDID='" + bind + "'");
        DBSql.update("update " + table + " set LYSJZX=(select LYSJZX*0.3 from " + table + " where BINDID='" + bind + "' and BM='3.1') where BM='2.2' and BINDID='" + bind + "'");
        DBSql.update("update " + table + " set LYSJZX=(select sum(LYSJZX) from " + table + " where BINDID='" + bind + "' and BM in ('2.1','2.2','2.3','2.4','2.9','2.10'))-(select sum(LYSJZX) from " + table + " where BINDID='" + bind + "' and BM in ('2.5','2.6','2.7','2.8','2.11')) where BM='2.12' and BINDID='" + bind + "'");
        DBSql.update("update " + table + " set LYSJZX=(select sum(LYSJZX) from " + table + " where BINDID='" + bind + "' and BM in ('2.12','4.3'))-(select sum(LYSJZX) from " + table + " where BINDID='" + bind + "' and BM in ('4.2')) where BM='4.4' and BINDID='" + bind + "'");

        List<RowMap> dataLists = DBSql.getMaps("select * from " + table + " where bindid=?", new Object[]{bindId});
        if (dataLists != null && !dataLists.isEmpty()) {
            List<String> updateSqls = new java.util.ArrayList<String>();
            for (RowMap rowMaps : dataLists) {
                if (rowMaps == null) {
                    continue;
                }
                //累月实际执行
                BigDecimal LYSJZX = safeDecimal(rowMaps.getString("LYSJZX"));
                //年度预算
                BigDecimal NDYSHJ = safeDecimal(rowMaps.getString("NDYSHJ"));
                //年度预算达成率
                BigDecimal NDYSDC = new BigDecimal("0");
                String ID = rowMaps.getString("ID");
                if (ID == null || ID.trim().isEmpty()) {
                    continue;
                }
                //预算>0 执行/预算   预算=0 空   预算<0 2-执行/预算
                int result = NDYSHJ.compareTo(BigDecimal.ZERO);
                if (result > 0) {
                    NDYSDC = LYSJZX.divide(NDYSHJ, 6, RoundingMode.HALF_UP);
                    NDYSDC = NDYSDC.multiply(new BigDecimal("100")).setScale(6, RoundingMode.HALF_UP);
                } else if (result == 0) {
                    NDYSDC = new BigDecimal("0");
                } else {
                    NDYSDC = LYSJZX.divide(NDYSHJ, 6, RoundingMode.HALF_UP);
                    NDYSDC = new BigDecimal("2").subtract(NDYSDC);
                    NDYSDC = NDYSDC.multiply(new BigDecimal("100")).setScale(6, RoundingMode.HALF_UP);
                }
                updateSqls.add("update " + table + " set NDYSDC=" + NDYSDC.toPlainString()
                        + " where ID='" + escapeSql(ID) + "'");
            }
            for (int from = 0; from < updateSqls.size(); from += 500) {
                int to = Math.min(updateSqls.size(), from + 500);
                DBSql.batch(updateSqls.subList(from, to).toArray(new String[0]));
            }
        }

        if (yf != null && yf.matches("[A-Za-z0-9_]+")) {
            DBSql.update("update " + table + " set DYZX=" + yf + " where bindid='" + bind + "'");
        }
    }

    private static String buildAggregateSet(String table, String[] cols, String aggregateExpr, String sourceWhere) {
        StringBuilder set = new StringBuilder();
        for (int i = 0; i < cols.length; i++) {
            if (i > 0) {
                set.append(',');
            }
            String col = cols[i];
            set.append(col).append("=(select ").append(aggregateExpr.replace("{col}", col))
                    .append(" from ").append(table).append(" where ").append(sourceWhere).append(')');
        }
        return set.toString();
    }

    private static String buildSubquerySet(String table, String[] cols, String valueExpr, String sourceWhere) {
        StringBuilder set = new StringBuilder();
        for (int i = 0; i < cols.length; i++) {
            if (i > 0) {
                set.append(',');
            }
            String col = cols[i];
            set.append(col).append("=(select ").append(valueExpr.replace("{col}", col))
                    .append(" from ").append(table).append(" where ").append(sourceWhere).append(')');
        }
        return set.toString();
    }

    private static String buildAggregateDifferenceSet(String table, String[] cols, String positiveWhere,
                                                      String negativeWhere) {
        StringBuilder set = new StringBuilder();
        for (int i = 0; i < cols.length; i++) {
            if (i > 0) {
                set.append(',');
            }
            String col = cols[i];
            set.append(col).append("=(select sum(").append(col).append(") from ").append(table)
                    .append(" where ").append(positiveWhere).append(")-(select sum(").append(col)
                    .append(") from ").append(table).append(" where ").append(negativeWhere).append(')');
        }
        return set.toString();
    }

    private static String escapeSql(String value) {
        return value == null ? "" : value.replace("'", "''");
    }

    public static void hxzxsSum(String bindid, String table, String zname) {
        DBSql.update("update  " + table + "  set  " + zname + "=(select " + zname + "*0.3 from " + table + "  where BINDID='" + bindid + "' and BM ='3.1' )   where BM='2.2' and BINDID='" + bindid + "' ");
        DBSql.update("update  " + table + "  set  " + zname + "=(select sum(" + zname + ") from " + table + "  where BINDID='" + bindid + "' and BM  in ('2.1','2.2','2.3','2.4','2.9','2.10'))-(select sum(" + zname + ") from " + table + "  where BINDID='" + bindid + "' and BM  in ('2.5','2.6','2.7','2.8','2.11'))   where BM='2.12' and BINDID='" + bindid + "' ");
        DBSql.update("update  " + table + "  set  " + zname + "=(select sum(" + zname + ") from " + table + "  where BINDID='" + bindid + "' and BM  in ('2.12','4.3'))-(select sum(" + zname + ") from " + table + "  where BINDID='" + bindid + "' and BM  in ('4.2'))   where BM='4.4' and BINDID='" + bindid + "' ");
    }

    //回写对公执行数
    public static void hxzxsDG(String BINDID, BO boFkbxM) {
        if (boFkbxM == null) {
            return;
        }
        //付款类型： 1付款   2还款
        String PAYMENT_TYPE = boFkbxM.getString("PAYMENT_TYPE");
        //业务线
        String YWX = boFkbxM.getString("YWX");
        //付款单位
        String PAYMENT_UNIT = boFkbxM.getString("PAYMENT_UNIT");
        //收款单位
        String PAYEE = boFkbxM.getString("PAYEE");

        if ("1".equals(PAYMENT_TYPE) && isFeixiangUnit(PAYMENT_UNIT)) {
            return;
        }
        if ("2".equals(PAYMENT_TYPE) && isFeixiangUnit(PAYEE)) {
            return;
        }


        //集团
        String SSJT = DBSql.getString("SELECT SSJT from BO_EU_YWXWH  where   ywx='" + YWX + "'");

        String SPDH = DBSql.getString("select DOCUMENT_NUMBER from  BO_EU_APMGT_DGM  where  bindid='" + BINDID + "'");


        // 获取当前日期
        LocalDate currentDate = LocalDate.now();

        // 定义格式化模式为 "yyyy-MM"
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMM");

        // 格式化当前日期为年月格式
        String formattedDate = currentDate.format(formatter);

        int currentYear = currentDate.getYear();
        int currentMonth = currentDate.getMonthValue();

        String result;
        if (currentMonth < 3) {
            // 如果当前月份小于3，输出（当前年-1）'03'-'当前年' '02'
            String startYear = String.valueOf(currentYear - 1);
            result = startYear + "03-" + currentYear + "02";
        } else {
            // 如果当前月份大于3，输出'2026' '03'-'2027' '02'
            String startYear = String.valueOf(currentYear);
            String endYear = String.valueOf(currentYear + 1);
            result = startYear + "03-" + endYear + "02";
        }


        DBSql.update("UPDATE BO_EU_APMGT_DGPD t2  set   t2.XL_LV2_NM = ( SELECT t1.XL_LV2_NM FROM BO_TJ_XJLLXM_DA t1 WHERE t1.XL_LV3_NM = t2.BUSINESS_TYPE) WHERE t2.BINDID = '" + BINDID + "' ");
        String ETSql = "select BUSINESS_TYPE,DETAILED_AMOUNT,XL_LV2_NM from  BO_EU_APMGT_DGPD  where bindid='" + BINDID + "'  and   BUSINESS_TYPE not in (select YWLX  from  BO_EU_ZXSBQ)   and PURPOSE <> '计入阿米巴人力成本'";
        //资金计划BINDID
        String ONEBINDID = DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='" + result + "'  and  TBZX='" + YWX + "'");
        //资金集团计划BINDID
        String TWOBINDID = DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='" + result + "'  and  SSJT='" + SSJT + "'");

        //天九集团计划BINDID
        String THREEBINDID = DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='" + result + "'");
        String yf = mounthP();

        if (!StringUtil.isNotEmpty(ONEBINDID) || !StringUtil.isNotEmpty(TWOBINDID) || !StringUtil.isNotEmpty(THREEBINDID)) {
            log.info("回写对公执行数_FALSE_BINDID:{}", BINDID);
            return;
        }

        List<RowMap> dataLists = DBSql.getMaps(ETSql);
        if (dataLists != null && !dataLists.isEmpty()) {
            for (RowMap rowMaps : dataLists) {
                //业务类型二级
                String YSZJKM = rowMaps.getString("XL_LV2_NM");
                //明细人民币金额
                String DETAILED_AMOUNT = rowMaps.getString("DETAILED_AMOUNT");
                if (YSZJKM == null) {
                    continue;
                }

                if (YSZJKM.equals("经营到款")) {
                    YSZJKM = "经营收入";
                }

                if (YSZJKM.equals("内部结算到款")) {
                    YSZJKM = "内部结算收入";
                }
                if (YSZJKM.equals("战略项目到款")) {
                    YSZJKM = "战略项目净到款V3";
                }


                String BUSINESS_TYPE = rowMaps.getString("BUSINESS_TYPE");
                if ("代收代付款-外籍人员增值税".equals(BUSINESS_TYPE)) {
                    YSZJKM = "咨询服务费用";
                }

                if ("代收代付款-外籍人员企业所得税".equals(BUSINESS_TYPE)) {
                    YSZJKM = "咨询服务费用";
                }

                if ("个税代扣代缴-劳务报酬所得".equals(BUSINESS_TYPE)) {
                    YSZJKM = "劳务费";
                }
                if ("个税代扣代缴-离职补偿".equals(BUSINESS_TYPE)) {
                    YSZJKM = "招聘解聘费";
                }

                if ("利息补偿".equals(BUSINESS_TYPE)) {
                    YSZJKM = "财务费用";
                }


                if ("合伙人服务费".equals(BUSINESS_TYPE)) {
                    YSZJKM = "合伙人权益兑付成本";
                }
                String LYSJZXSql = "";
                String DYZXSql = "";
                String yfSql = "";
                BO boFkbxm = new BO();
                if (PAYMENT_TYPE != null && PAYMENT_TYPE.endsWith("1")) {
                    LYSJZXSql = "update  BO_EU_NDJY_S  set LYSJZX =" + "NVL( LYSJZX, 0) +" + StringDivideBy10000(DETAILED_AMOUNT) + " where bindid='" + ONEBINDID + "' and ZBMC='" + YSZJKM + "'";
                    DYZXSql = "update  BO_EU_NDJY_S  set DYZX =" + " NVL( DYZX, 0)+" + StringDivideBy10000(DETAILED_AMOUNT) + " where bindid='" + ONEBINDID + "' and ZBMC='" + YSZJKM + "'";
                    yfSql = "update  BO_EU_NDJY_S  set " + yf + " =NVL(" + yf + ", 0) +" + StringDivideBy10000(DETAILED_AMOUNT) + " where bindid='" + ONEBINDID + "' and ZBMC='" + YSZJKM + "'";
                    boFkbxm.set("JE", StringDivideBy10000(DETAILED_AMOUNT)); //金额
                } else {
                    LYSJZXSql = "update  BO_EU_NDJY_S  set LYSJZX =" + " NVL( LYSJZX, 0)-" + StringDivideBy10000(DETAILED_AMOUNT) + " where bindid='" + ONEBINDID + "' and ZBMC='" + YSZJKM + "'";
                    DYZXSql = "update  BO_EU_NDJY_S  set DYZX =" + " NVL( DYZX, 0)-" + StringDivideBy10000(DETAILED_AMOUNT) + " where bindid='" + ONEBINDID + "' and ZBMC='" + YSZJKM + "'";
                    yfSql = "update  BO_EU_NDJY_S  set " + yf + " =NVL(" + yf + ", 0) -" + StringDivideBy10000(DETAILED_AMOUNT) + " where bindid='" + ONEBINDID + "' and ZBMC='" + YSZJKM + "'";
                    boFkbxm.set("JE", "-" + StringDivideBy10000(DETAILED_AMOUNT)); //金额
                }

                log.info("com.awspaas.user.apps.tjapmgt.util.baseUtil.hxzxsDG_LYSJZXSql:{}", LYSJZXSql);
                log.info("com.awspaas.user.apps.tjapmgt.util.baseUtil.hxzxsDG_DYZXSql:{}", DYZXSql);
                log.info("com.awspaas.user.apps.tjapmgt.util.baseUtil.hxzxsDG_yfSql:{}", yfSql);
                DBSql.update(LYSJZXSql);
                // DBSql.update(DYZXSql);
                DBSql.update(yfSql);

                boFkbxm.set("YWX", YWX); // 业务线
                boFkbxm.set("SSJT", SSJT); // 业务集团

                boFkbxm.set("SSMK", "回写对公执行数"); // 所属月份
                boFkbxm.set("YSZJKM", YSZJKM); //业务类型二级
                boFkbxm.set("SSYF", result); //业务类型二级

                boFkbxm.set("LYSJZXsql", LYSJZXSql); //业务类型二级
                boFkbxm.set("DYZXsql", DYZXSql); //业务类型二级
                boFkbxm.set("yfsql", yfSql); //业务类型二级
                boFkbxm.set("ZXLX", "1"); //业务类型二级
                boFkbxm.set("SPDH", SPDH); //审批单号
                SDK.getBOAPI().createDataBO("BO_EU_ZXS_GC", boFkbxm, null);
            }
            //所有明细累计完成后再统一汇总，避免在明细循环中重复执行大量SQL
            hxzxsSumNDDCL(ONEBINDID, "BO_EU_NDJY_S", yf);
        }

        String bind = DBSql.getString("select  BIND   from  BO_EU_1769762790931  where bindid ='" + TWOBINDID + "' ");
        if (StringUtil.isNotEmpty(bind)) {
            //更新集团数据
            DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in " + bind + " )  where tgt.bindid='" + TWOBINDID + "' ");
            DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in " + bind + " )  where tgt.bindid='" + TWOBINDID + "' ");
            DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt." + yf + " =(select NVL(sum(" + yf + " ), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in " + bind + " )  where tgt.bindid='" + TWOBINDID + "' ");
        }

        hxzxsSumNDDCL(TWOBINDID, "BO_EU_NDJYHZ_JT", yf);
    }

    //回写员工执行数
    public static void hxzxsYG(String BINDID, BO boFkbxM) {
        if (boFkbxM == null) {
            return;
        }
        //付款类型： 1付款   2还款
        String PAYMENT_TYPE = boFkbxM.getString("PAYMENT_TYPE");
        //业务线
        String YWX = boFkbxM.getString("YWX");
        //业务线
        //集团
        String SSJT = boFkbxM.getString("SSJT");


        //付款单位
        String PAYMENT_UNIT = boFkbxM.getString("PAYMENT_UNIT");
        //收款单位
        String PAYEE = boFkbxM.getString("PAYEE");

        if ("1".equals(PAYMENT_TYPE) && isFeixiangUnit(PAYMENT_UNIT)) {
            return;
        }
        if ("2".equals(PAYMENT_TYPE) && isFeixiangUnit(PAYEE)) {
            return;
        }

        // 获取当前日期
        LocalDate currentDate = LocalDate.now();

        // 定义格式化模式为 "yyyy-MM"
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM");

        // 格式化当前日期为年月格式
        String formattedDate = currentDate.format(formatter);

        int currentYear = currentDate.getYear();
        int currentMonth = currentDate.getMonthValue();

        String result;
        if (currentMonth < 3) {
            // 如果当前月份小于3，输出（当前年-1）'03'-'当前年' '02'
            String startYear = String.valueOf(currentYear - 1);
            result = startYear + "03-" + currentYear + "02";
        } else {
            // 如果当前月份大于3，输出'2026' '03'-'2027' '02'
            String startYear = String.valueOf(currentYear);
            String endYear = String.valueOf(currentYear + 1);
            result = startYear + "03-" + endYear + "02";
        }

        String LV2_NM = "UPDATE BO_EU_APMGT_YGPD t2  set   t2.XL_LV2_NM = ( SELECT t1.XL_LV2_NM FROM BO_TJ_XJLLXM_DA t1 WHERE t1.XL_LV3_NM = t2.BUSINESS_TYPE) WHERE t2.BINDID = '" + BINDID + "' ";
        DBSql.update(LV2_NM);

        log.info("com.awspaas.user.apps.tjapmgt.util.baseUtil.hxzxsYG:{}", LV2_NM);
        String ETSql = "select BUSINESS_TYPE,DETAILED_AMOUNT,XL_LV2_NM from  BO_EU_APMGT_YGPD  where bindid='" + BINDID + "'  and  BUSINESS_TYPE not in (select YWLX  from  BO_EU_ZXSBQ)  and PURPOSE <> '计入阿米巴人力成本'";
        //资金计划BINDID
        String ONEBINDID = DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='" + result + "'  and  TBZX='" + YWX + "'");
        //资金集团计划BINDID
        String TWOBINDID = DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='" + result + "'  and  SSJT='" + SSJT + "'");

        //天九集团计划BINDID
        String THREEBINDID = DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='" + result + "'");

        if (!StringUtil.isNotEmpty(ONEBINDID) || !StringUtil.isNotEmpty(TWOBINDID) || !StringUtil.isNotEmpty(THREEBINDID)) {
            log.info("回写员工执行数_FALSE_BINDID:{}", BINDID);
            return;
        }

        String yf = mounthP();
        String SPDH = DBSql.getString("select DOCUMENT_NUMBER from  BO_EU_APMGT_YGM  where  bindid='" + BINDID + "'");
        List<RowMap> dataLists = DBSql.getMaps(ETSql);
        if (dataLists != null && !dataLists.isEmpty()) {
            for (RowMap rowMaps : dataLists) {
                //业务类型二级
                String YSZJKM = rowMaps.getString("XL_LV2_NM");
                //明细人民币金额
                String DETAILED_AMOUNT = rowMaps.getString("DETAILED_AMOUNT");
                if (YSZJKM == null) {
                    continue;
                }

                if (YSZJKM.equals("经营到款")) {
                    YSZJKM = "经营收入";
                }

                if (YSZJKM.equals("内部结算到款")) {
                    YSZJKM = "内部结算收入";
                }
                if (YSZJKM.equals("战略项目到款")) {
                    YSZJKM = "战略项目净到款V3";
                }
                String BUSINESS_TYPE = rowMaps.getString("BUSINESS_TYPE");
                if ("代收代付款-外籍人员增值税".equals(BUSINESS_TYPE)) {
                    YSZJKM = "咨询服务费用";
                }

                if ("代收代付款-外籍人员企业所得税".equals(BUSINESS_TYPE)) {
                    YSZJKM = "咨询服务费用";
                }

                if ("个税代扣代缴-劳务报酬所得".equals(BUSINESS_TYPE)) {
                    YSZJKM = "劳务费";
                }
                if ("个税代扣代缴-离职补偿".equals(BUSINESS_TYPE)) {
                    YSZJKM = "招聘解聘费";
                }

                if ("利息补偿".equals(BUSINESS_TYPE)) {
                    YSZJKM = "财务费用";
                }

                if ("合伙人服务费".equals(BUSINESS_TYPE)) {
                    YSZJKM = "合伙人权益兑付成本";
                }

                String LYSJZXSql = "";
                String DYZXSql = "";
                String yfSql = "";
                BO boFkbxm = new BO();
                if (PAYMENT_TYPE != null && PAYMENT_TYPE.endsWith("1")) {
                    LYSJZXSql = "update  BO_EU_NDJY_S  set LYSJZX =" + "NVL( LYSJZX, 0) +" + StringDivideBy10000(DETAILED_AMOUNT) + " where bindid='" + ONEBINDID + "' and ZBMC='" + YSZJKM + "'";
                    DYZXSql = "update  BO_EU_NDJY_S  set DYZX =" + " NVL( DYZX, 0)+" + StringDivideBy10000(DETAILED_AMOUNT) + " where bindid='" + ONEBINDID + "' and ZBMC='" + YSZJKM + "'";
                    yfSql = "update  BO_EU_NDJY_S  set " + yf + " =NVL(" + yf + ", 0) +" + StringDivideBy10000(DETAILED_AMOUNT) + " where bindid='" + ONEBINDID + "' and ZBMC='" + YSZJKM + "'";
                    boFkbxm.set("JE", StringDivideBy10000(DETAILED_AMOUNT)); //金额
                } else {
                    LYSJZXSql = "update  BO_EU_NDJY_S  set LYSJZX =" + " NVL( LYSJZX, 0)-" + StringDivideBy10000(DETAILED_AMOUNT) + " where bindid='" + ONEBINDID + "' and ZBMC='" + YSZJKM + "'";
                    DYZXSql = "update  BO_EU_NDJY_S  set DYZX =" + " NVL( DYZX, 0)-" + StringDivideBy10000(DETAILED_AMOUNT) + " where bindid='" + ONEBINDID + "' and ZBMC='" + YSZJKM + "'";
                    yfSql = "update  BO_EU_NDJY_S  set " + yf + " =NVL(" + yf + ", 0) -" + StringDivideBy10000(DETAILED_AMOUNT) + " where bindid='" + ONEBINDID + "' and ZBMC='" + YSZJKM + "'";
                    boFkbxm.set("JE", "-" + StringDivideBy10000(DETAILED_AMOUNT)); //金额
                }

                boFkbxm.set("YWX", YWX); // 业务线
                boFkbxm.set("SSJT", SSJT); // 业务集团

                boFkbxm.set("SSMK", "回写员工执行数"); // 所属月份
                boFkbxm.set("YSZJKM", YSZJKM); //业务类型二级
                boFkbxm.set("SSYF", result); //业务类型二级

                boFkbxm.set("LYSJZXsql", LYSJZXSql); //业务类型二级
                boFkbxm.set("DYZXsql", DYZXSql); //业务类型二级
                boFkbxm.set("yfsql", yfSql); //业务类型二级
                boFkbxm.set("ZXLX", "1"); //业务类型二级
                boFkbxm.set("SPDH", SPDH); //业务类型二级
                SDK.getBOAPI().createDataBO("BO_EU_ZXS_GC", boFkbxm, null);

                DBSql.update(LYSJZXSql);
                // DBSql.update(DYZXSql);
                DBSql.update(yfSql);
            }
            //所有明细累计完成后再统一汇总，避免在明细循环中重复执行大量SQL
            hxzxsSumNDDCL(THREEBINDID, "BO_EU_NDJY_S", yf);
        }

        String bind = DBSql.getString("select BIND from BO_EU_1769762790931  where bindid ='" + TWOBINDID + "' ");
        if (StringUtil.isNotEmpty(bind)) {
            //更新集团数据
            DBSql.update("update BO_EU_NDJYHZ_JT tgt set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in " + bind + " )  where tgt.bindid='" + TWOBINDID + "' ");
            DBSql.update("update BO_EU_NDJYHZ_JT tgt set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in " + bind + " )  where tgt.bindid='" + TWOBINDID + "' ");
            DBSql.update("update BO_EU_NDJYHZ_JT tgt set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in " + bind + " )  where tgt.bindid='" + TWOBINDID + "' ");
        }
        hxzxsSumNDDCL(TWOBINDID, "BO_EU_NDJYHZ_JT", yf);
    }

    //金额转万元
    public static String StringDivideBy10000(String value) {
        // 将字符串转换为BigDecimal（空值按0处理，避免格式异常中断流程）
        BigDecimal bigDecimal = safeDecimal(value);

        // 转换为万元（除以10000）
        BigDecimal decimal = bigDecimal.divide(new BigDecimal("10000"));
        // 保留两位小数并四舍五入
        DecimalFormat formatter = new DecimalFormat("0.000000");
        formatter.setRoundingMode(RoundingMode.HALF_UP);
        // 格式化输出结果
        return formatter.format(decimal);
    }

    public static BigDecimal safeDecimal(String value) {
        if (value == null) {
            return BigDecimal.ZERO;
        }
        String trimmed = value.trim();
        if (trimmed.isEmpty() || "null".equalsIgnoreCase(trimmed)) {
            return BigDecimal.ZERO;
        }
        try {
            return new BigDecimal(trimmed);
        } catch (NumberFormatException e) {
            log.error("字符串格式错误，无法转换为BigDecimal: {}", value);
            return BigDecimal.ZERO;
        }
    }

    private static boolean isFeixiangUnit(String unitName) {
        return "海南天九叁号飞享管理咨询中心（有限合伙）".equals(unitName)
                || "海南天九二号飞享管理咨询中心（有限合伙）".equals(unitName)
                || "海南天九一号飞享管理咨询中心（有限合伙）".equals(unitName)
                || "海南天九五号飞享管理咨询中心（有限合伙）".equals(unitName);
    }

    public static void lshttb(String sqls, String sqls1, String BINDID) {
        //执行跟踪的补偿事件

        String sql = "";
        List<RowMap> dataList = null;

        //获取需要补偿的合同
        sql = "SELECT NVL( CON_NO ,MA_CON_NO ) AS HTDH,ID,BINDID  from BO_TJ_HTSQJL  where  BINDID in (SELECT ID FROM  WFC_PROCESS WHERE CONTROLSTATE = 'end' or  CONTROLSTATE = 'active'  ) " + sqls;
        log.info("获取需要补偿的合同:{}", sql);
        dataList = DBSql.getMaps(sql);
        if (dataList != null && !dataList.isEmpty()) {
            for (RowMap rowMap : dataList) {
                String strHtbh = rowMap.getString("HTDH"); //审批单号
                //已付累计金额
                String strJehjSql = DBSql.getString("SELECT NVL(SUM(FKJEHJ), 0) AS FKJEHJ FROM (" +
                        " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
                        " AND M.HTDH = '" + strHtbh + "'" +
                        " GROUP BY M.HTDH" +
                        " UNION ALL" +
                        " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                        " GROUP BY M.CONTRACT_NUMBER )");
                //冲销总额
                String cxJehjSql = DBSql.getString("SELECT NVL(SUM(BXJEHJ), 0) AS BXJEHJ FROM (" +
                        " SELECT SUM( CASE WHEN M.YFTYPE = '1' THEN M.BXJEHJ ELSE ( - 1 * M.BXJEHJ ) END ) AS BXJEHJ" +
                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
                        " AND M.HTDH = '" + strHtbh + "'" +
                        " GROUP BY M.HTDH" +
                        " UNION ALL" +
                        " SELECT SUM( CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE ( - 1 * M.TOTAL_REIMBURSEMENT ) END ) AS BXJEHJ" +
                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                        " GROUP BY M.CONTRACT_NUMBER )");


                String strContractBindId = rowMap.getString("BINDID");
                boolean hasContractBindId = StringUtil.isNotEmpty(strContractBindId);
                String strContractWhere = hasContractBindId ? "BINDID=?" : "ID=?";
                String strContractKey = hasContractBindId ? strContractBindId : rowMap.getString("ID");
                log.info("UpdateExecutionTrackingPassJob: 历史补偿开始        审批单号（strHtbh）：{}   BINDID：{}", strHtbh, strContractKey);

                if (strJehjSql == null || "null".equals(strJehjSql) || strJehjSql.isEmpty()) {
                    strJehjSql = "0";
                }
                if (cxJehjSql == null || "null".equals(cxJehjSql) || cxJehjSql.isEmpty()) {
                    cxJehjSql = "0";
                }
                log.info("获取需要补偿的合同UpdateExecutionTrackingPassJob_strJehjSql:{}", strJehjSql);
                DBSql.update("update  BO_TJ_HTSQJL  set OCCURRED_AMT=? where " + strContractWhere, new Object[]{strJehjSql, strContractKey});
                //冲销总额
                DBSql.update("update  BO_TJ_HTSQJL  set INVOICE_AMT=? where " + strContractWhere, new Object[]{cxJehjSql, strContractKey});
                //已付累计金额
                Double OCCURRED_AMT = Double.parseDouble(strJehjSql);
                //冲销总额
                Double INVOICE_AMT = Double.parseDouble(cxJehjSql);
                //应冲金额
                double UNINVOICED_AMT = OCCURRED_AMT - INVOICE_AMT;
                DBSql.update("update  BO_TJ_HTSQJL  set YSLJ_AMT=? where " + strContractWhere, new Object[]{UNINVOICED_AMT, strContractKey});

                //资金计划金额
                String CON_AMTSql = hasContractBindId
                        ? DBSql.getString("SELECT NVL(SUM(FK_AMT), 0)  from  BO_TJ_FK_PLAN  where BINDID=?", new Object[]{strContractBindId})
                        : "0";
                Double CON_AMT = Double.parseDouble(StringUtil.isNotEmpty(CON_AMTSql) ? CON_AMTSql : "0");
                //可用金额
                double KYYE = CON_AMT - OCCURRED_AMT;
                DBSql.update("update  BO_TJ_HTSQJL  set KYYE=? where " + strContractWhere, new Object[]{KYYE, strContractKey});


                String ETSql = "SELECT CREATEDATE,FKJEHJ,BXJEHJ,DJBH FROM (" +
                        " SELECT M.CREATEDATE,M.FKJEHJ,M.BXJEHJ,M.DJBH" +
                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
                        " AND M.HTDH = '" + strHtbh + "'" +
                        " " +
                        " UNION ALL" +
                        " SELECT  M.CREATEDATE,M.TOTAL_PAYMENT AS FKJEHJ,M.TOTAL_REIMBURSEMENT AS BXJEHJ,M.DOCUMENT_NUMBER AS DJBH" +
                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                        ")";


                List<RowMap> dataLists = DBSql.getMaps(ETSql);
                log.info("获取需要补偿的合同UpdateExecutionTrackingPassJob_dataLists: {}", dataLists);
                if (dataLists != null && !dataLists.isEmpty()) {
                    for (RowMap rowMaps : dataLists) {
                        log.info("获取需要补偿的合同UpdateExecutionTrackingPassJob_DJBH: {}", rowMaps.getString("DJBH"));
                        BO boSjfkjl = new BO();
                        String DJBH = rowMaps.getString("DJBH");
                        String DJBHSTATE = hasContractBindId
                                ? DBSql.getString("SELECT  COUNT(*)  from  BO_TJ_SJFKJL where DJBH=? and BINDID=?", new Object[]{DJBH, strContractBindId})
                                : DBSql.getString("SELECT  COUNT(*)  from  BO_TJ_SJFKJL where DJBH=?", new Object[]{DJBH});
                        if ("0".equals(DJBHSTATE)) {

                            //获取对公付款主表信息
                            boSjfkjl.set("DJBH", rowMaps.getString("DJBH"));
                            boSjfkjl.set("FKJEHJ", rowMaps.getString("FKJEHJ"));
                            boSjfkjl.set("BXJEHJ", rowMaps.getString("BXJEHJ"));


                            SDK.getBOAPI().create("BO_TJ_SJFKJL", boSjfkjl, StringUtil.isNotEmpty(strContractBindId) ? strContractBindId : BINDID, "admin");
                        }
                    }
                }
            }
        }
        log.info("UpdateExecutionTrackingPassJob: 四月份以前旧的流程补偿结束!");


        //获取需要补偿的合同
        sql = "SELECT  SPDH,ID,BINDID  from BO_EU_TJHTGLP_SPD  where  BINDID in (SELECT ID FROM  WFC_PROCESS WHERE CONTROLSTATE = 'end' or  CONTROLSTATE = 'active'  ) " + sqls1;
        log.info("获取需要补偿的合同: {}", sql);
        dataList = DBSql.getMaps(sql);
        if (dataList != null && !dataList.isEmpty()) {
            for (RowMap rowMap : dataList) {
                String strHtbh = rowMap.getString("SPDH"); //审批单号
                //已付累计金额
                String strJehjSql = DBSql.getString("SELECT NVL(SUM(FKJEHJ), 0) AS FKJEHJ FROM (" +
                        " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
                        " AND M.HTDH = '" + strHtbh + "'" +
                        " GROUP BY M.HTDH" +
                        " UNION ALL" +
                        " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                        " GROUP BY M.CONTRACT_NUMBER )");
                //冲销总额
                String cxJehjSql = DBSql.getString("SELECT NVL(SUM(BXJEHJ), 0) AS BXJEHJ FROM (" +
                        " SELECT SUM( CASE WHEN M.YFTYPE = '1' THEN M.BXJEHJ ELSE ( - 1 * M.BXJEHJ ) END ) AS BXJEHJ" +
                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
                        " AND M.HTDH = '" + strHtbh + "'" +
                        " GROUP BY M.HTDH" +
                        " UNION ALL" +
                        " SELECT SUM( CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE ( - 1 * M.TOTAL_REIMBURSEMENT ) END ) AS BXJEHJ" +
                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                        " GROUP BY M.CONTRACT_NUMBER )");


                String strContractBindId = rowMap.getString("BINDID");
                boolean hasContractBindId = StringUtil.isNotEmpty(strContractBindId);
                String strContractWhere = hasContractBindId ? "BINDID=?" : "ID=?";
                String strContractKey = hasContractBindId ? strContractBindId : rowMap.getString("ID");
                log.info("UpdateExecutionTrackingPassJob: 补偿开始        审批单号（strHtbh）：{}   BINDID：{}", strHtbh, strContractKey);

                if (strJehjSql == null || "null".equals(strJehjSql) || strJehjSql.isEmpty()) {
                    strJehjSql = "0";
                }
                if (cxJehjSql == null || "null".equals(cxJehjSql) || cxJehjSql.isEmpty()) {
                    cxJehjSql = "0";
                }
                log.info("获取需要补偿的合同UpdateExecutionTrackingPassJob_strJehjSql: {}", strJehjSql);
                DBSql.update("update  BO_EU_TJHTGLP_SPD  set OCCURRED_AMT=? where " + strContractWhere, new Object[]{strJehjSql, strContractKey});
                //冲销总额
                DBSql.update("update  BO_EU_TJHTGLP_SPD  set INVOICE_AMT=? where " + strContractWhere, new Object[]{cxJehjSql, strContractKey});
                //已付累计金额
                Double OCCURRED_AMT = Double.parseDouble(strJehjSql);
                //冲销总额
                Double INVOICE_AMT = Double.parseDouble(cxJehjSql);
                //应冲金额
                double UNINVOICED_AMT = OCCURRED_AMT - INVOICE_AMT;
                DBSql.update("update  BO_EU_TJHTGLP_SPD  set UNINVOICED_AMT=? where " + strContractWhere, new Object[]{UNINVOICED_AMT, strContractKey});
                //合同金额
                String CON_AMTSql = DBSql.getString("SELECT ZFPHJ_AMT  from  BO_EU_TJHTGLP_SPD  where " + strContractWhere, new Object[]{strContractKey});
                Double CON_AMT = Double.parseDouble(StringUtil.isNotEmpty(CON_AMTSql) ? CON_AMTSql : "0");
                //可用金额
                double KYYE = CON_AMT - OCCURRED_AMT;
                DBSql.update("update  BO_EU_TJHTGLP_SPD  set KYYE=? where " + strContractWhere, new Object[]{KYYE, strContractKey});

                String ETSql = "SELECT CREATEDATE,FKJEHJ,BXJEHJ,DJBH FROM (" +
                        " SELECT M.CREATEDATE,M.FKJEHJ,M.BXJEHJ,M.DJBH" +
                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
                        " AND M.HTDH = '" + strHtbh + "'" +
                        " " +
                        " UNION ALL" +
                        " SELECT  M.CREATEDATE,M.TOTAL_PAYMENT AS FKJEHJ,M.TOTAL_REIMBURSEMENT AS BXJEHJ,M.DOCUMENT_NUMBER AS DJBH" +
                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                        ")";

                List<RowMap> dataLists = DBSql.getMaps(ETSql);
                log.info("获取需要补偿的合同UpdateExecutionTrackingPassJob_dataLists: {}", dataLists);
                if (dataLists != null && !dataLists.isEmpty()) {
                    for (RowMap rowMaps : dataLists) {
                        log.info("获取需要补偿的合同UpdateExecutionTrackingPassJob_DJBH: {}", rowMaps.getString("DJBH"));
                        BO boZfr = new BO();
                        String DJBH = rowMaps.getString("DJBH");
                        String DJBHSTATE = hasContractBindId
                                ? DBSql.getString("SELECT  COUNT(*)  from  BO_EU_TJHTGLS_ZFR where DJBH=? and BINDID=?", new Object[]{DJBH, strContractBindId})
                                : DBSql.getString("SELECT  COUNT(*)  from  BO_EU_TJHTGLS_ZFR where DJBH=?", new Object[]{DJBH});
                        if ("0".equals(DJBHSTATE)) {
                            boZfr.set("DJBH", rowMaps.getString("DJBH"));
                            boZfr.set("FKJEHJ", rowMaps.getString("FKJEHJ"));
                            boZfr.set("BXJEHJ", rowMaps.getString("BXJEHJ"));
                            boZfr.set("FK_DATE", rowMaps.getString("CREATEDATE"));
                            boZfr.set("STATE", "T");
                            SDK.getBOAPI().create("BO_EU_TJHTGLS_ZFR", boZfr, StringUtil.isNotEmpty(strContractBindId) ? strContractBindId : BINDID, "admin");
                        }
                    }
                }
            }
        }
        log.info("UpdateExecutionTrackingPassJob: 四月份开始新的流程补偿结束  ");
    }

    //需要回写的月份
    public static String mounthP() {
        Calendar cal = Calendar.getInstance();
        // Calendar.MONTH返回的值是从0开始计数的，所以需要加1
        int month = cal.get(Calendar.MONTH) + 1;
        if (month == 0) {
            month = 12;
        }
        String Lname = "";
        if (month == 1) {
            Lname = "ONEM";
        }

        if (month == 2) {
            Lname = "TWOM";
        }

        if (month == 3) {
            Lname = "THREEM";
        }

        if (month == 4) {
            Lname = "FOURM";
        }

        if (month == 5) {
            Lname = "FIVEM";
        }

        if (month == 6) {
            Lname = "SIXM";
        }

        if (month == 7) {
            Lname = "SEVENM";
        }

        if (month == 8) {
            Lname = "EIGHTM";
        }

        if (month == 9) {
            Lname = "NINEM";
        }

        if (month == 10) {
            Lname = "TENM";
        }
        if (month == 11) {
            Lname = "ELEVENM";
        }
        if (month == 12) {
            Lname = "TWELVEM";
        }

        return Lname;
    }

    //需要回写的月份
    public static String mounthP(int month) {
        Calendar cal = Calendar.getInstance();
        if (month == 0) {
            month = 12;
        }
        String Lname = "";
        if (month == 1) {
            Lname = "ONEM";
        }

        if (month == 2) {
            Lname = "TWOM";
        }

        if (month == 3) {
            Lname = "THREEM";
        }

        if (month == 4) {
            Lname = "FOURM";
        }

        if (month == 5) {
            Lname = "FIVEM";
        }

        if (month == 6) {
            Lname = "SIXM";
        }

        if (month == 7) {
            Lname = "SEVENM";
        }

        if (month == 8) {
            Lname = "EIGHTM";
        }

        if (month == 9) {
            Lname = "NINEM";
        }

        if (month == 10) {
            Lname = "TENM";
        }
        if (month == 11) {
            Lname = "ELEVENM";
        }
        if (month == 12) {
            Lname = "TWELVEM";
        }

        return Lname;
    }


    public static void saveAfterZXHX(String bindId, String tb) throws Exception {
        BudgetSheet sheet = BudgetSheet.load(tb, bindId, BudgetSheet.MONTH_COLS_M, new String[]{"HJM"});
        if (sheet == null) {
            return;
        }
        // 标准父项=子项汇总块
        sheet.applyStandardBlocks(BudgetSheet.BASE_STANDARD_BLOCKS);
        // 3.4 行 = 正项汇总 - 负项汇总
        sheet.applyFormula("=3.4", BudgetSheet.POS_3_4, BudgetSheet.NEG_3_4, BudgetSheet.MONTH_COLS_M);
        // 2.3 行 = 2.1 行 - 2.2 行（HJM 及 12 个月份列）
        String[] cols23 = {"HJM", "ONEM", "TWOM", "THREEM", "FOURM", "FIVEM", "SIXM", "SEVENM",
                "EIGHTM", "NINEM", "TENM", "ELEVENM", "TWELVEM"};
        sheet.applyFormula("in:2.3", new String[]{"2.1"}, new String[]{"2.2"}, cols23);
        // 所有行 HJM = 12 个月份列之和
        sheet.applyRowSum("HJM", BudgetSheet.MONTH_COLS_M, null);
        // 汇总父级 BM 行清零
        String[] resetCols = {"ONEM", "TWOM", "THREEM", "FOURM", "FIVEM", "SIXM", "SEVENM", "EIGHTM",
                "NINEM", "TENM", "ELEVENM", "TWELVEM", "HJM"};
        sheet.applyZero("in:2,1,3,4", resetCols);
        sheet.flush();
    }


    /**
     * 年度预算表行级内存计算器。
     * 原逻辑按每个预算单元格执行一次 SUM 查询和一次 UPDATE（单次调用约 800+ 条 SQL），
     * 此处一次性加载当前 BINDID 下的预算行，按原有先后顺序在内存中计算，
     * 最后仅对发生变化的目标行按 ID 分批批量回写（每批 500 条），
     * 计算结果、列范围和 NULL 传播语义与原 SQL 保持一致。
     */
    public static class BudgetSheet {
        private static final int BATCH_SIZE = 500;

        public static final String[] MONTH_COLS_M = {"ONEM", "TWOM", "THREEM", "FOURM", "FIVEM", "SIXM",
                "SEVENM", "EIGHTM", "NINEM", "TENM", "ELEVENM", "TWELVEM"};
        public static final String[] MONTH_COLS_PUB = {"ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX",
                "SEVEN", "EIGHT", "NINE", "TEN", "ELEVEN", "TWELVE"};

        public static final String[] POS_3_4 = {"2.2.1.3", "2.2.6.6", "2.2.5.3", "2.2.6.3.3", "2.2.6.3.4"};
        public static final String[] NEG_3_4 = {"2.2.1.3.4.3.8", "2.1.6", "4.2", "4.3"};
        public static final String[] POS_3_10 = {"3.1", "3.5", "3.7", "3.8"};
        public static final String[] NEG_3_10 = {"3.2", "3.3", "3.4", "3.6", "3.9"};
        public static final String[] POS_3_15 = {"3.10", "3.11", "3.12"};
        public static final String[] NEG_3_15 = {"3.13", "3.14"};
        public static final String[] POS_4_4 = {"3.15", "4.1"};
        public static final String[] NEG_4_4 = {"4.2", "4.3"};

    public static final String[] BASE_STANDARD_BLOCKS = {
        "=2.1.3|2.1.3.1",
        "=2.1.4|2.1.4.1,2.1.4.2,2.1.4.3,2.1.4.4,2.1.4.5,2.1.4.6",
        "=2.1.5|2.1.5.1,2.1.5.2",
        "=2.1.6|2.1.6.1,2.1.6.2,2.1.6.3",
        "=2.1.7|2.1.7.1,2.1.7.2,2.1.7.3,2.1.7.4,2.1.7.5,2.1.7.6,2.1.7.7,2.1.7.8,2.1.7.9",
        "=2.1.8.1|2.1.8.1.1,2.1.8.1.2",
        "=2.1.8.2|2.1.8.2.1,2.1.8.2.2",
        "=2.1.8.3|2.1.8.3.1,2.1.8.3.2,2.1.8.3.3",
        "=2.1.8.4|2.1.8.4.1",
        "=2.1.8.5|2.1.8.5.1,2.1.8.5.2,2.1.8.5.3,2.1.8.5.4,2.1.8.5.5,2.1.8.5.6",
        "=2.1.8.6|2.1.8.6.1,2.1.8.6.2,2.1.8.6.3,2.1.8.6.4,2.1.8.6.5,2.1.8.6.6,2.1.8.6.7,2.1.8.6.8,2.1.8.6.9,2.1.8.6.7,2.1.8.6.8,2.1.8.6.9",
        "=2.1.8|2.1.8.1,2.1.8.2,2.1.8.3,2.1.8.4,2.1.8.5,2.1.8.6",
        "=2.1|2.1.1,2.1.2,2.1.3,2.1.4,2.1.5,2.1.6,2.1.7,2.1.8,2.1.9,2.1.7,2.1.8,2.1.9",
        "=2.2.1.1|2.2.1.1.1,2.2.1.1.2",
        "=2.2.1.2|2.2.1.2.1,2.2.1.2.2,2.2.1.2.3,2.2.1.2.4",
        "in:2.2.1.3.1.1|2.2.1.3.1.1.1",
        "in:2.2.1.3.1.2|2.2.1.3.1.2.1,2.2.1.3.1.2.2,2.2.1.3.1.2.3,2.2.1.3.1.2.4,2.2.1.3.1.2.5,2.2.1.3.1.2.6,2.2.1.3.1.2.7,2.2.1.3.1.2.8,2.2.1.3.1.2.9,2.2.1.3.1.2.10,2.2.1.3.1.2.11,2.2.1.3.1.2.12,2.2.1.3.1.2.13,2.2.1.3.1.2.14,2.2.1.3.1.2.15",
        "in:2.2.1.3.1.3|2.2.1.3.1.3.1,2.2.1.3.1.3.2",
        "in:2.2.1.3.1.4|2.2.1.3.1.4.1,2.2.1.3.1.4.2,2.2.1.3.1.4.3,2.2.1.3.1.4.4,2.2.1.3.1.4.5,2.2.1.3.1.4.6,2.2.1.3.1.4.7,2.2.1.3.1.4.8,2.2.1.3.1.4.9,2.2.1.3.1.4.10,2.2.1.3.1.4.11",
        "in:2.2.1.3.1.5|2.2.1.3.1.5.1,2.2.1.3.1.5.2,2.2.1.3.1.5.3,2.2.1.3.1.5.4",
        "in:2.2.1.3.1.6|2.2.1.3.1.6.1,2.2.1.3.1.6.2",
        "in:2.2.1.3.1|2.2.1.3.1.1,2.2.1.3.1.2,2.2.1.3.1.3,2.2.1.3.1.4,2.2.1.3.1.5,2.2.1.3.1.6",
        "in:2.2.1.3.2.1|2.2.1.3.2.1.1",
        "in:2.2.1.3.2.2|2.2.1.3.2.2.1,2.2.1.3.2.2.2,2.2.1.3.2.2.3,2.2.1.3.2.2.4,2.2.1.3.2.2.5,2.2.1.3.2.2.6,2.2.1.3.2.2.7",
        "in:2.2.1.3.2.3|2.2.1.3.2.3.1,2.2.1.3.2.3.2,2.2.1.3.2.3.3",
        "in:2.2.1.3.2.4|2.2.1.3.2.4.1,2.2.1.3.2.4.2",
        "in:2.2.1.3.2|2.2.1.3.2.1,2.2.1.3.2.2,2.2.1.3.2.3,2.2.1.3.2.4",
        "in:2.2.1.3.3.1|2.2.1.3.3.1.1,2.2.1.3.3.1.2,2.2.1.3.3.1.3,2.2.1.3.3.1.4,2.2.1.3.3.1.5,2.2.1.3.3.1.6",
        "in:2.2.1.3.3.2|2.2.1.3.3.2.1",
        "in:2.2.1.3.3.3|2.2.1.3.3.3.1,2.2.1.3.3.3.2,2.2.1.3.3.3.3,2.2.1.3.3.3.4,2.2.1.3.3.3.5,2.2.1.3.3.3.6,2.2.1.3.3.3.7,2.2.1.3.3.3.8",
        "in:2.2.1.3.3.4|2.2.1.3.3.4.1",
        "in:2.2.1.3.3.5|2.2.1.3.3.5.1,2.2.1.3.3.5.2,2.2.1.3.3.5.3,2.2.1.3.3.5.4",
        "in:2.2.1.3.3.6|2.2.1.3.3.6.1,2.2.1.3.3.6.2,2.2.1.3.3.6.3,2.2.1.3.3.6.4",
        "in:2.2.1.3.3.7|2.2.1.3.3.7.1,2.2.1.3.3.7.2,2.2.1.3.3.7.3,2.2.1.3.3.7.4,2.2.1.3.3.7.5,2.2.1.3.3.7.6,2.2.1.3.3.7.7,2.2.1.3.3.7.8,2.2.1.3.3.7.5,2.2.1.3.3.7.6,2.2.1.3.3.7.7,2.2.1.3.3.7.8",
        "in:2.2.1.3.3.8|2.2.1.3.3.8.1,2.2.1.3.3.8.2,2.2.1.3.3.8.3,2.2.1.3.3.8.4,2.2.1.3.3.8.5,2.2.1.3.3.8.6,2.2.1.3.3.8.7,2.2.1.3.3.8.8,2.2.1.3.3.8.9,2.2.1.3.3.8.10,2.2.1.3.3.8.11",
        "in:2.2.1.3.3.9|2.2.1.3.3.9.1,2.2.1.3.3.9.2,2.2.1.3.3.9.3,2.2.1.3.3.9.4,2.2.1.3.3.9.5,2.2.1.3.3.9.6,2.2.1.3.3.9.7,2.2.1.3.3.9.8,2.2.1.3.3.9.9,2.2.1.3.3.9.10,2.2.1.3.3.9.11",
        "in:2.2.1.3.3.10|2.2.1.3.3.10.1,2.2.1.3.3.10.2,2.2.1.3.3.10.3",
        "in:2.2.1.3.3.11|2.2.1.3.3.11.1,2.2.1.3.3.11.2,2.2.1.3.3.11.3",
        "in:2.2.1.3.3.12|2.2.1.3.3.12.1,2.2.1.3.3.12.2,2.2.1.3.3.12.3,2.2.1.3.3.12.4",
        "in:2.2.1.3.3.13|2.2.1.3.3.13.1,2.2.1.3.3.13.2,2.2.1.3.3.13.3,2.2.1.3.3.13.4,2.2.1.3.3.13.5,2.2.1.3.3.13.6,2.2.1.3.3.13.7",
        "in:2.2.1.3.3|2.2.1.3.3.1,2.2.1.3.3.2,2.2.1.3.3.3,2.2.1.3.3.4,2.2.1.3.3.5,2.2.1.3.3.6,2.2.1.3.3.7,2.2.1.3.3.8,2.2.1.3.3.9,2.2.1.3.3.10,2.2.1.3.3.11,2.2.1.3.3.12,2.2.1.3.3.13",
        "in:2.2.1.3.4.1|2.2.1.3.4.1.1,2.2.1.3.4.1.2",
        "in:2.2.1.3.4.2|2.2.1.3.4.2.1,2.2.1.3.4.2.2",
        "in:2.2.1.3.4.3|2.2.1.3.4.3.1,2.2.1.3.4.3.2,2.2.1.3.4.3.3,2.2.1.3.4.3.4,2.2.1.3.4.3.5,2.2.1.3.4.3.6,2.2.1.3.4.3.7,2.2.1.3.4.3.8,2.2.1.3.4.3.9,2.2.1.3.4.3.10,2.2.1.3.4.3.11,2.2.1.3.4.3.12,2.2.1.3.4.3.13",
        "in:2.2.1.3.4|2.2.1.3.4.1,2.2.1.3.4.2,2.2.1.3.4.3,2.2.1.3.4.4,2.2.1.3.4.5,2.2.1.3.4.6,2.2.1.3.4.7",
        "in:2.2.1.3|2.2.1.3.1,2.2.1.3.2,2.2.1.3.3,2.2.1.3.4,2.2.1.3.5,2.2.1.3.6,2.2.1.3.7",
        "in:2.2.1|2.2.1.1,2.2.1.2,2.2.1.3,2.2.1.4,2.2.1.5,2.2.1.6,2.2.1.7",
        "in:2.2.2|2.2.2.1,2.2.2.2,2.2.2.3,2.2.2.4,2.2.2.5,2.2.2.6,2.2.2.7",
        "in:2.2.3|2.2.3.1,2.2.3.2,2.2.3.3,2.2.3.4,2.2.3.5,2.2.3.6,2.2.3.7",
        "in:2.2.4|2.2.4.1,2.2.4.2",
        "in:2.2.5|2.2.5.1,2.2.5.2,2.2.5.3,2.2.5.4,2.2.5.5",
        "in:2.2.6.1|2.2.6.1.1,2.2.6.1.2,2.2.6.1.3",
        "in:2.2.6.2|2.2.6.2.1,2.2.6.2.2,2.2.6.2.3",
        "in:2.2.6.3|2.2.6.3.1,2.2.6.3.2,2.2.6.3.3,2.2.6.3.4",
        "in:2.2.6.4|2.2.6.4.1,2.2.6.4.2,2.2.6.4.3",
        "in:2.2.6.5|2.2.6.5.1,2.2.6.5.2,2.2.6.5.3,2.2.6.5.4,2.2.6.5.5,2.2.6.5.6",
        "in:2.2.6.6|2.2.6.6.1,2.2.6.6.2,2.2.6.6.3,2.2.6.6.4,2.2.6.6.5,2.2.6.6.6,2.2.6.6.7,2.2.6.6.8",
        "in:2.2.6|2.2.6.1,2.2.6.2,2.2.6.3,2.2.6.4,2.2.6.5,2.2.6.6,2.2.6.7,2.2.6.8",
        "in:2.2|2.2.1,2.2.2,2.2.3,2.2.4,2.2.5,2.2.6,2.2.7,2.2.8",
        "in:2|2.1,2.2,2.3,2.4,2.5,2.6,2.7,2.8",
    };

    public static final String[] PUB_STANDARD_BLOCKS = {
        "=2.1.3|2.1.3.1",
        "=2.1.4|2.1.4.1,2.1.4.2,2.1.4.3,2.1.4.4,2.1.4.5,2.1.4.6",
        "=2.1.5|2.1.5.1,2.1.5.2",
        "=2.1.6|2.1.6.1,2.1.6.2,2.1.6.3",
        "=2.1.7|2.1.7.1,2.1.7.2,2.1.7.3,2.1.7.4,2.1.7.5,2.1.7.6,2.1.7.7,2.1.7.8,2.1.7.9",
        "=2.1.8.1|2.1.8.1.1,2.1.8.1.2",
        "=2.1.8.2|2.1.8.2.1,2.1.8.2.2",
        "=2.1.8.3|2.1.8.3.1,2.1.8.3.2,2.1.8.3.3,2.1.8.3.4",
        "=2.1.8.4|2.1.8.4.1",
        "=2.1.8.5|2.1.8.5.1,2.1.8.5.2,2.1.8.5.3,2.1.8.5.4,2.1.8.5.5,2.1.8.5.6",
        "=2.1.8.6|2.1.8.6.1,2.1.8.6.2,2.1.8.6.3,2.1.8.6.4,2.1.8.6.5,2.1.8.6.6,2.1.8.6.7,2.1.8.6.8,2.1.8.6.9,2.1.8.6.7,2.1.8.6.8,2.1.8.6.9",
        "=2.1.8|2.1.8.1,2.1.8.2,2.1.8.3,2.1.8.4,2.1.8.5,2.1.8.6",
        "=2.1|2.1.1,2.1.2,2.1.3,2.1.4,2.1.5,2.1.6,2.1.7,2.1.8,2.1.9,2.1.7,2.1.8,2.1.9",
        "=2.2.1.1|2.2.1.1.1,2.2.1.1.2",
        "=2.2.1.2|2.2.1.2.1,2.2.1.2.2,2.2.1.2.3,2.2.1.2.4",
        "in:2.2.1.3.1.1|2.2.1.3.1.1.1",
        "in:2.2.1.3.1.2|2.2.1.3.1.2.1,2.2.1.3.1.2.2,2.2.1.3.1.2.3,2.2.1.3.1.2.4,2.2.1.3.1.2.5,2.2.1.3.1.2.6,2.2.1.3.1.2.7,2.2.1.3.1.2.8,2.2.1.3.1.2.9,2.2.1.3.1.2.10,2.2.1.3.1.2.11,2.2.1.3.1.2.12,2.2.1.3.1.2.13,2.2.1.3.1.2.14,2.2.1.3.1.2.15",
        "in:2.2.1.3.1.3|2.2.1.3.1.3.1,2.2.1.3.1.3.2",
        "in:2.2.1.3.1.4|2.2.1.3.1.4.1,2.2.1.3.1.4.2,2.2.1.3.1.4.3,2.2.1.3.1.4.4,2.2.1.3.1.4.5,2.2.1.3.1.4.6,2.2.1.3.1.4.7,2.2.1.3.1.4.8,2.2.1.3.1.4.9,2.2.1.3.1.4.10,2.2.1.3.1.4.11",
        "in:2.2.1.3.1.5|2.2.1.3.1.5.1,2.2.1.3.1.5.2,2.2.1.3.1.5.3,2.2.1.3.1.5.4",
        "in:2.2.1.3.1.6|2.2.1.3.1.6.1,2.2.1.3.1.6.2",
        "in:2.2.1.3.1|2.2.1.3.1.1,2.2.1.3.1.2,2.2.1.3.1.3,2.2.1.3.1.4,2.2.1.3.1.5,2.2.1.3.1.6",
        "in:2.2.1.3.2.1|2.2.1.3.2.1.1",
        "in:2.2.1.3.2.2|2.2.1.3.2.2.1,2.2.1.3.2.2.2,2.2.1.3.2.2.3,2.2.1.3.2.2.4,2.2.1.3.2.2.5,2.2.1.3.2.2.6,2.2.1.3.2.2.7",
        "in:2.2.1.3.2.3|2.2.1.3.2.3.1,2.2.1.3.2.3.2,2.2.1.3.2.3.3",
        "in:2.2.1.3.2.4|2.2.1.3.2.4.1,2.2.1.3.2.4.2",
        "in:2.2.1.3.2|2.2.1.3.2.1,2.2.1.3.2.2,2.2.1.3.2.3,2.2.1.3.2.4",
        "in:2.2.1.3.3.1|2.2.1.3.3.1.1,2.2.1.3.3.1.2,2.2.1.3.3.1.3,2.2.1.3.3.1.4,2.2.1.3.3.1.5,2.2.1.3.3.1.6",
        "in:2.2.1.3.3.2|2.2.1.3.3.2.1",
        "in:2.2.1.3.3.3|2.2.1.3.3.3.1,2.2.1.3.3.3.2,2.2.1.3.3.3.3,2.2.1.3.3.3.4,2.2.1.3.3.3.5,2.2.1.3.3.3.6,2.2.1.3.3.3.7,2.2.1.3.3.3.8",
        "in:2.2.1.3.3.4|2.2.1.3.3.4.1",
        "in:2.2.1.3.3.5|2.2.1.3.3.5.1,2.2.1.3.3.5.2,2.2.1.3.3.5.3,2.2.1.3.3.5.4",
        "in:2.2.1.3.3.6|2.2.1.3.3.6.1,2.2.1.3.3.6.2,2.2.1.3.3.6.3,2.2.1.3.3.6.4",
        "in:2.2.1.3.3.7|2.2.1.3.3.7.1,2.2.1.3.3.7.2,2.2.1.3.3.7.3,2.2.1.3.3.7.4,2.2.1.3.3.7.5,2.2.1.3.3.7.6,2.2.1.3.3.7.7,2.2.1.3.3.7.8,2.2.1.3.3.7.5,2.2.1.3.3.7.6,2.2.1.3.3.7.7,2.2.1.3.3.7.8",
        "in:2.2.1.3.3.8|2.2.1.3.3.8.1,2.2.1.3.3.8.2,2.2.1.3.3.8.3,2.2.1.3.3.8.4,2.2.1.3.3.8.5,2.2.1.3.3.8.6,2.2.1.3.3.8.7,2.2.1.3.3.8.8,2.2.1.3.3.8.9,2.2.1.3.3.8.10,2.2.1.3.3.8.11",
        "in:2.2.1.3.3.9|2.2.1.3.3.9.1,2.2.1.3.3.9.2,2.2.1.3.3.9.3,2.2.1.3.3.9.4,2.2.1.3.3.9.5,2.2.1.3.3.9.6,2.2.1.3.3.9.7,2.2.1.3.3.9.8,2.2.1.3.3.9.9,2.2.1.3.3.9.10,2.2.1.3.3.9.11",
        "in:2.2.1.3.3.10|2.2.1.3.3.10.1,2.2.1.3.3.10.2,2.2.1.3.3.10.3",
        "in:2.2.1.3.3.11|2.2.1.3.3.11.1,2.2.1.3.3.11.2,2.2.1.3.3.11.3",
        "in:2.2.1.3.3.12|2.2.1.3.3.12.1,2.2.1.3.3.12.2,2.2.1.3.3.12.3,2.2.1.3.3.12.4",
        "in:2.2.1.3.3.13|2.2.1.3.3.13.1,2.2.1.3.3.13.2,2.2.1.3.3.13.3,2.2.1.3.3.13.4,2.2.1.3.3.13.5,2.2.1.3.3.13.6,2.2.1.3.3.13.7",
        "in:2.2.1.3.3.14|2.2.1.3.3.14.1",
        "in:2.2.1.3.3|2.2.1.3.3.1,2.2.1.3.3.2,2.2.1.3.3.3,2.2.1.3.3.4,2.2.1.3.3.5,2.2.1.3.3.6,2.2.1.3.3.7,2.2.1.3.3.8,2.2.1.3.3.9,2.2.1.3.3.10,2.2.1.3.3.11,2.2.1.3.3.12,2.2.1.3.3.13,2.2.1.3.3.14",
        "in:2.2.1.3.4.1|2.2.1.3.4.1.1,2.2.1.3.4.1.2",
        "in:2.2.1.3.4.2|2.2.1.3.4.2.1,2.2.1.3.4.2.2",
        "in:2.2.1.3.4.3|2.2.1.3.4.3.1,2.2.1.3.4.3.2,2.2.1.3.4.3.3,2.2.1.3.4.3.4,2.2.1.3.4.3.5,2.2.1.3.4.3.6,2.2.1.3.4.3.7,2.2.1.3.4.3.8,2.2.1.3.4.3.9,2.2.1.3.4.3.10,2.2.1.3.4.3.11,2.2.1.3.4.3.12,2.2.1.3.4.3.13",
        "in:2.2.1.3.4|2.2.1.3.4.1,2.2.1.3.4.2,2.2.1.3.4.3,2.2.1.3.4.4,2.2.1.3.4.5,2.2.1.3.4.6,2.2.1.3.4.7",
        "in:2.2.1.3|2.2.1.3.1,2.2.1.3.2,2.2.1.3.3,2.2.1.3.4,2.2.1.3.5,2.2.1.3.6,2.2.1.3.7",
        "in:2.2.1|2.2.1.1,2.2.1.2,2.2.1.3,2.2.1.4,2.2.1.5,2.2.1.6,2.2.1.7",
        "in:2.2.2|2.2.2.1,2.2.2.2,2.2.2.3,2.2.2.4,2.2.2.5,2.2.2.6,2.2.2.7",
        "in:2.2.3|2.2.3.1,2.2.3.2,2.2.3.3,2.2.3.4,2.2.3.5,2.2.3.6,2.2.3.7",
        "in:2.2.4|2.2.4.1,2.2.4.2",
        "in:2.2.5|2.2.5.1,2.2.5.2,2.2.5.3,2.2.5.4,2.2.5.5",
        "in:2.2.6.1|2.2.6.1.1,2.2.6.1.2,2.2.6.1.3",
        "in:2.2.6.2|2.2.6.2.1,2.2.6.2.2,2.2.6.2.3",
        "in:2.2.6.3|2.2.6.3.1,2.2.6.3.2,2.2.6.3.3,2.2.6.3.4",
        "in:2.2.6.4|2.2.6.4.1,2.2.6.4.2,2.2.6.4.3",
        "in:2.2.6.5|2.2.6.5.1,2.2.6.5.2,2.2.6.5.3,2.2.6.5.4,2.2.6.5.5,2.2.6.5.6",
        "in:2.2.6.6|2.2.6.6.1,2.2.6.6.2,2.2.6.6.3,2.2.6.6.4,2.2.6.6.5,2.2.6.6.6,2.2.6.6.7,2.2.6.6.8",
        "in:2.2.6|2.2.6.1,2.2.6.2,2.2.6.3,2.2.6.4,2.2.6.5,2.2.6.6,2.2.6.7,2.2.6.8",
        "in:2.2|2.2.1,2.2.2,2.2.3,2.2.4,2.2.5,2.2.6,2.2.7,2.2.8",
        "in:2|2.1,2.2,2.3,2.4,2.5,2.6,2.7,2.8",
    };


        private final String table;
        private final String bindId;
        private final String[] allCols;
        private final Map<String, Integer> colIndex = new HashMap<String, Integer>();
        private final List<BudgetRow> rows = new ArrayList<BudgetRow>();
        private final Map<String, List<BudgetRow>> rowsByBm = new HashMap<String, List<BudgetRow>>();

        private static class BudgetRow {
            private final String id;
            private final String bm;
            private final BigDecimal[] values;
            private final boolean[] dirty;

            private BudgetRow(String id, String bm, int size) {
                this.id = id;
                this.bm = bm;
                this.values = new BigDecimal[size];
                this.dirty = new boolean[size];
            }
        }

        public BudgetSheet(String table, String bindId, String[] cols, String[] extraCols, List<RowMap> sourceRows) {
            this.table = table == null ? "" : table.trim();
            this.bindId = bindId == null ? "" : bindId;
            int size = cols.length + (extraCols == null ? 0 : extraCols.length);
            this.allCols = new String[size];
            int pos = 0;
            for (String col : cols) {
                this.allCols[pos] = col;
                this.colIndex.put(col, pos);
                pos++;
            }
            if (extraCols != null) {
                for (String col : extraCols) {
                    this.allCols[pos] = col;
                    this.colIndex.put(col, pos);
                    pos++;
                }
            }
            if (sourceRows == null) {
                return;
            }
            for (RowMap source : sourceRows) {
                if (source == null) {
                    continue;
                }
                BudgetRow row = new BudgetRow(source.getString("ID"), source.getString("BM"), size);
                for (int i = 0; i < size; i++) {
                    Object value = source.get(allCols[i]);
                    if (value == null && !source.containsKey(allCols[i])) {
                        value = source.get(allCols[i].toLowerCase());
                    }
                    row.values[i] = toDecimal(value);
                }
                rows.add(row);
                if (row.bm != null) {
                    List<BudgetRow> list = rowsByBm.get(row.bm);
                    if (list == null) {
                        list = new ArrayList<BudgetRow>();
                        rowsByBm.put(row.bm, list);
                    }
                    list.add(row);
                }
            }
        }

        public static BudgetSheet load(String table, String bindId, String[] cols, String[] extraCols) {
            if (table == null || table.trim().isEmpty() || bindId == null || bindId.trim().isEmpty()) {
                return null;
            }
            String tableName = table.trim();
            if (!tableName.matches("[A-Za-z0-9_$.]+")) {
                log.info("apps.fundingplan.util.baseUtil.BudgetSheet: invalid table name ignored: {}", tableName);
                return null;
            }
            StringBuilder sql = new StringBuilder("select ID,BM");
            for (String col : cols) {
                sql.append(',').append(col);
            }
            if (extraCols != null) {
                for (String col : extraCols) {
                    sql.append(',').append(col);
                }
            }
            sql.append(" from ").append(tableName).append(" where BINDID=?");
            List<RowMap> data = DBSql.getMaps(sql.toString(), new Object[]{bindId});
            return new BudgetSheet(tableName, bindId, cols, extraCols, data);
        }

        /**
         * 执行标准父子汇总块，spec 格式："=目标BM|子BM1,子BM2" 或 "in:目标BM1,目标BM2|子BM1,子BM2"。
         */
        public void applyStandardBlocks(String[] specs) {
            if (specs == null) {
                return;
            }
            for (String spec : specs) {
                if (spec == null) {
                    continue;
                }
                int sep = spec.indexOf('|');
                if (sep < 0) {
                    continue;
                }
                String target = spec.substring(0, sep).trim();
                String childText = spec.substring(sep + 1).trim();
                String[] children = childText.isEmpty() ? new String[0] : childText.split(",");
                applyFormula(target, children, null, MONTH_COLS_OF_INSTANCE());
            }
        }

        private String[] monthCols;

        private String[] MONTH_COLS_OF_INSTANCE() {
            if (monthCols == null) {
                monthCols = colIndex.containsKey("ONEM") ? MONTH_COLS_M : MONTH_COLS_PUB;
            }
            return monthCols;
        }

        private int indexOf(String col) {
            Integer idx = colIndex.get(col);
            return idx == null ? -1 : idx.intValue();
        }

        private List<BudgetRow> findRows(String targetSpec) {
            List<BudgetRow> result = new ArrayList<BudgetRow>();
            if (targetSpec == null) {
                return result;
            }
            String spec = targetSpec.trim();
            if (spec.startsWith("=")) {
                List<BudgetRow> list = rowsByBm.get(spec.substring(1).trim());
                if (list != null) {
                    result.addAll(list);
                }
            } else if (spec.startsWith("in:")) {
                Set<String> seen = new HashSet<String>();
                for (String part : spec.substring(3).split(",")) {
                    String bm = part.trim();
                    if (bm.isEmpty() || !seen.add(bm)) {
                        continue;
                    }
                    List<BudgetRow> list = rowsByBm.get(bm);
                    if (list != null) {
                        result.addAll(list);
                    }
                }
            }
            return result;
        }

        private BigDecimal sumBms(String[] bms, int col) {
            if (bms == null || bms.length == 0) {
                return null;
            }
            Set<String> seen = new HashSet<String>();
            BigDecimal sum = null;
            for (String raw : bms) {
                if (raw == null) {
                    continue;
                }
                String bm = raw.trim();
                if (bm.isEmpty() || !seen.add(bm)) {
                    continue;
                }
                List<BudgetRow> list = rowsByBm.get(bm);
                if (list == null) {
                    continue;
                }
                for (BudgetRow row : list) {
                    BigDecimal value = row.values[col];
                    if (value != null) {
                        sum = sum == null ? value : sum.add(value);
                    }
                }
            }
            return sum;
        }

        /**
         * 目标 BM 行的指定列 = 正项 BM 汇总 - 负项 BM 汇总；负项为空时直接取正项汇总。
         * 无数据时 SQL SUM 为 NULL，正负任一方为 NULL 时按 SQL 减法传播为 NULL。
         */
        public void applyFormula(String targetSpec, String[] positiveBms, String[] negativeBms, String[] targetCols) {
            if (targetCols == null || targetCols.length == 0) {
                return;
            }
            List<BudgetRow> targets = findRows(targetSpec);
            if (targets.isEmpty()) {
                return;
            }
            BigDecimal[] newValues = new BigDecimal[targetCols.length];
            for (int i = 0; i < targetCols.length; i++) {
                int col = indexOf(targetCols[i]);
                if (col < 0) {
                    continue;
                }
                BigDecimal positive = sumBms(positiveBms, col);
                if (negativeBms == null || negativeBms.length == 0) {
                    newValues[i] = positive;
                } else {
                    BigDecimal negative = sumBms(negativeBms, col);
                    newValues[i] = (positive == null || negative == null) ? null : positive.subtract(negative);
                }
            }
            for (int i = 0; i < targetCols.length; i++) {
                int col = indexOf(targetCols[i]);
                if (col < 0) {
                    continue;
                }
                for (BudgetRow target : targets) {
                    target.values[col] = newValues[i];
                    target.dirty[col] = true;
                }
            }
        }

        /**
         * 指定行（targetSpec 为 null 表示全部行）的汇总列 = 各月份列之和，任一月份为 NULL 则结果为 NULL。
         */
        public void applyRowSum(String summaryCol, String[] sourceCols, String targetSpec) {
            int summaryIndex = indexOf(summaryCol);
            if (summaryIndex < 0 || sourceCols == null || sourceCols.length == 0) {
                return;
            }
            List<BudgetRow> targets = targetSpec == null ? new ArrayList<BudgetRow>(rows) : findRows(targetSpec);
            if (targets.isEmpty()) {
                return;
            }
            BigDecimal[] newValues = new BigDecimal[targets.size()];
            for (int i = 0; i < targets.size(); i++) {
                BudgetRow row = targets.get(i);
                BigDecimal sum = BigDecimal.ZERO;
                boolean hasNull = false;
                for (String colName : sourceCols) {
                    int col = indexOf(colName);
                    if (col < 0) {
                        continue;
                    }
                    BigDecimal value = row.values[col];
                    if (value == null) {
                        hasNull = true;
                        break;
                    }
                    sum = sum.add(value);
                }
                newValues[i] = hasNull ? null : sum;
            }
            for (int i = 0; i < targets.size(); i++) {
                BudgetRow row = targets.get(i);
                row.values[summaryIndex] = newValues[i];
                row.dirty[summaryIndex] = true;
            }
        }

        public void applyZero(String targetSpec, String[] targetCols) {
            if (targetCols == null || targetCols.length == 0) {
                return;
            }
            List<BudgetRow> targets = findRows(targetSpec);
            if (targets.isEmpty()) {
                return;
            }
            for (String colName : targetCols) {
                int col = indexOf(colName);
                if (col < 0) {
                    continue;
                }
                for (BudgetRow target : targets) {
                    target.values[col] = BigDecimal.ZERO;
                    target.dirty[col] = true;
                }
            }
        }

        public List<String> buildUpdateSqls() {
            List<String> sqls = new ArrayList<String>();
            String bind = escapeSql(bindId);
            for (BudgetRow row : rows) {
                StringBuilder setSql = new StringBuilder();
                for (int i = 0; i < allCols.length; i++) {
                    if (!row.dirty[i]) {
                        continue;
                    }
                    if (setSql.length() > 0) {
                        setSql.append(',');
                    }
                    setSql.append(allCols[i]).append('=').append(toSqlLiteral(row.values[i]));
                }
                if (setSql.length() == 0) {
                    continue;
                }
                boolean hasId = row.id != null && !row.id.trim().isEmpty();
                if (!hasId && (row.bm == null || row.bm.trim().isEmpty())) {
                    continue;
                }
                StringBuilder sql = new StringBuilder("update ").append(table).append(" set ")
                        .append(setSql).append(" where ");
                if (hasId) {
                    sql.append("ID='").append(escapeSql(row.id)).append("' and ");
                }
                sql.append("BINDID='").append(bind).append('\'');
                if (!hasId) {
                    sql.append(" and BM='").append(escapeSql(row.bm)).append('\'');
                }
                sqls.add(sql.toString());
            }
            return sqls;
        }

        public void flush() {
            List<String> sqls = buildUpdateSqls();
            for (int from = 0; from < sqls.size(); from += BATCH_SIZE) {
                int to = Math.min(sqls.size(), from + BATCH_SIZE);
                DBSql.batch(sqls.subList(from, to).toArray(new String[0]));
            }
            if (!sqls.isEmpty()) {
                for (BudgetRow row : rows) {
                    for (int i = 0; i < row.dirty.length; i++) {
                        row.dirty[i] = false;
                    }
                }
            }
        }

        public BigDecimal getValue(String bm, String col) {
            List<BudgetRow> list = rowsByBm.get(bm);
            int idx = indexOf(col);
            if (list == null || list.isEmpty() || idx < 0) {
                return null;
            }
            return list.get(0).values[idx];
        }

        private static String toSqlLiteral(BigDecimal value) {
            return value == null ? "NULL" : value.toPlainString();
        }

        private static BigDecimal toDecimal(Object value) {
            if (value == null) {
                return null;
            }
            if (value instanceof BigDecimal) {
                return (BigDecimal) value;
            }
            String text = String.valueOf(value).trim();
            if (text.isEmpty() || "null".equalsIgnoreCase(text)) {
                return null;
            }
            try {
                return new BigDecimal(text);
            } catch (NumberFormatException e) {
                return null;
            }
        }
    }


    //计算
        public static String sumJt() {
        String sql = " SELECT * from  BO_EU_JTTB_M  WHERE ISEND='1' ";
        List<RowMap> dataList1 = DBSql.getMaps(sql);
        if (dataList1 != null && !dataList1.isEmpty()) {
            for (RowMap rowMap1 : dataList1) {
                String jhid = rowMap1.getString("SSJT");
                //明细金额
                String SSYF = rowMap1.getString("SSYF");
                String bindId = DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ");
                DBSql.update("update BO_EU_JTTB_Z tgt   set ONEM=(select NVL(sum(ONEM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "' and BM<>'0' ");
                DBSql.update("update BO_EU_JTTB_Z tgt   set TWOM=(select NVL(sum(TWOM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "' and BM<>'0' ");
                DBSql.update("update BO_EU_JTTB_Z tgt   set THREEM=(select NVL(sum(THREEM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "' and BM<>'0' ");
                DBSql.update("update BO_EU_JTTB_Z tgt   set FOURM=(select NVL(sum(FOURM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
                DBSql.update("update BO_EU_JTTB_Z tgt   set FIVEM=(select NVL(sum(FIVEM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");

                DBSql.update("update BO_EU_JTTB_Z tgt   set SIXM=(select NVL(sum(SIXM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
                DBSql.update("update BO_EU_JTTB_Z tgt   set SEVENM=(select NVL(sum(SEVENM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
                DBSql.update("update BO_EU_JTTB_Z tgt   set EIGHTM=(select NVL(sum(EIGHTM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
                DBSql.update("update BO_EU_JTTB_Z tgt   set NINEM=(select NVL(sum(NINEM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
                DBSql.update("update BO_EU_JTTB_Z tgt   set TENM=(select NVL(sum(TENM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
                DBSql.update("update BO_EU_JTTB_Z tgt   set ELEVENM=(select NVL(sum(ELEVENM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
                DBSql.update("update BO_EU_JTTB_Z tgt   set TWELVEM=(select NVL(sum(TWELVEM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");


                DBSql.update("update BO_EU_JTTB_Z set  HJM=ONEM+TWOM+THREEM+FOURM+FIVEM+SIXM+SEVENM+EIGHTM+NINEM+TENM+ELEVENM+TWELVEM  where  BINDID='" + bindId + "'");
            }
        }
        return "";
    }

    //计算
    public static String sumJtYS() {
        String sql = " SELECT * from  BO_EU_YS_JTTB_M  WHERE ISEND='1' ";
        List<RowMap> dataList1 = DBSql.getMaps(sql);
        if (dataList1 != null && !dataList1.isEmpty()) {
            for (RowMap rowMap1 : dataList1) {
                String jhid = rowMap1.getString("SSJT");
                //明细金额
                String SSYF = rowMap1.getString("SSYF");
                String bindId = DBSql.getString("select bindid from  BO_EU_YS_JTTB_M where SSJT='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ");
                DBSql.update("update BO_EU_YS_JTTB_Z tgt   set ONEM=(select NVL(sum(ONEM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "' and BM<>'0' ");
                DBSql.update("update BO_EU_YS_JTTB_Z tgt   set TWOM=(select NVL(sum(TWOM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "' and BM<>'0' ");
                DBSql.update("update BO_EU_YS_JTTB_Z tgt   set THREEM=(select NVL(sum(THREEM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "' and BM<>'0' ");
                DBSql.update("update BO_EU_YS_JTTB_Z tgt   set FOURM=(select NVL(sum(FOURM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
                DBSql.update("update BO_EU_YS_JTTB_Z tgt   set FIVEM=(select NVL(sum(FIVEM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");

                DBSql.update("update BO_EU_YS_JTTB_Z tgt   set SIXM=(select NVL(sum(SIXM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
                DBSql.update("update BO_EU_YS_JTTB_Z tgt   set SEVENM=(select NVL(sum(SEVENM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
                DBSql.update("update BO_EU_YS_JTTB_Z tgt   set EIGHTM=(select NVL(sum(EIGHTM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
                DBSql.update("update BO_EU_YS_JTTB_Z tgt   set NINEM=(select NVL(sum(NINEM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
                DBSql.update("update BO_EU_YS_JTTB_Z tgt   set TENM=(select NVL(sum(TENM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
                DBSql.update("update BO_EU_YS_JTTB_Z tgt   set ELEVENM=(select NVL(sum(ELEVENM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
                DBSql.update("update BO_EU_YS_JTTB_Z tgt   set TWELVEM=(select NVL(sum(TWELVEM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='" + jhid + "' and SSYF='" + SSYF + "' and ISEND='1' ) and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");


                DBSql.update("update BO_EU_YS_JTTB_Z set  HJM=ONEM+TWOM+THREEM+FOURM+FIVEM+SIXM+SEVENM+EIGHTM+NINEM+TENM+ELEVENM+TWELVEM  where  BINDID='" + bindId + "'");
            }
        }
        return "";
    }


    //获取需要回写的月份
    public static String GetMounthP(String date) {
        int month = Integer.parseInt(date.substring(5, 7)); // 从索引 5 开始，取 2 个字符
        String Lname = "";
        if (month == 1) {
            Lname = "ONEM";
        }

        if (month == 2) {
            Lname = "TWOM";
        }

        if (month == 3) {
            Lname = "THREEM";
        }

        if (month == 4) {
            Lname = "FOURM";
        }

        if (month == 5) {
            Lname = "FIVEM";
        }

        if (month == 6) {
            Lname = "SIXM";
        }

        if (month == 7) {
            Lname = "SEVENM";
        }

        if (month == 8) {
            Lname = "EIGHTM";
        }

        if (month == 9) {
            Lname = "NINEM";
        }

        if (month == 10) {
            Lname = "TENM";
        }
        if (month == 11) {
            Lname = "ELEVENM";
        }
        if (month == 12) {
            Lname = "TWELVEM";
        }
        return Lname;
    }


    //对公预算执行回写
    public static void YSDGZXywx(String bid) throws JobExecutionException {


        List<RowMap> dataList = null;

        log.info("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:" + "预算对公业务线回写补偿开始");

        //对公业务线回写补偿
        String dDg = "select  * from  BO_EU_APMGT_DGM  where  YWX is not null and bindid = '" + bid + "'";
        dataList = DBSql.getMaps(dDg);

        //准备回写执行数
        if (dataList != null && !dataList.isEmpty()) {
            for (RowMap rowMap : dataList) {
                String processInstId = rowMap.getString("BINDID");
                //遍历付款
                BO boFkbhxM = SDK.getBOAPI().getByProcess("BO_EU_APMGT_DGM", processInstId);
                //业务线
                String YWX = boFkbhxM.getString("YWX");
                String REIMBURSEMENT_TYPE = boFkbhxM.getString("PAYMENT_TYPE");
                //付款时间
                String PAYMENT_DATE = boFkbhxM.getString("PAYMENT_DATE");
                String zf = "+";
                String bm = "";
                if (REIMBURSEMENT_TYPE.equals("1")) {
                    zf = "+";
                    bm = "2.2%";
                } else {
                    bm = "2.1%";
                    zf = "-";
                }
                String BINDID = processInstId;
                String bindid = DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='" + YWX + "' and bindid='" + bid + "' and isend='1' ");
                String sql = "SELECT * from  BO_EU_APMGT_DGPD   WHERE BINDID ='" + BINDID + "' and BUSINESS_TYPE in (select ZBMC  from   BO_EU_TBMBMX)  or   BUSINESS_TYPE = '内部利息收支'   ";
                List<RowMap> dataList1 = DBSql.getMaps(sql);

                //收款
                String PAYEE_PK = boFkbhxM.getString("PAYEE_PK");
                //付款
                String PAYMENT_UNIT_PK = boFkbhxM.getString("PAYMENT_UNIT_PK");
                String YF = baseUtil.GetMounthP(PAYMENT_DATE);
                if (dataList1 != null && !dataList1.isEmpty()) {
                    for (RowMap rowMap1 : dataList1) {
                        //明细金额
                        String DETAILED_AMOUNT = rowMap1.getString("DETAILED_AMOUNT");
                        String SK_UNIFIED_CD = SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select   JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='" + PAYEE_PK + "'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
                        String FK_UNIFIED_CD = SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='" + PAYMENT_UNIT_PK + "'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");

                        //指标名称
                        String zbmc = rowMap1.getString("BUSINESS_TYPE");

                        //内部结算款   内部借款
                        if (zbmc.equals("内部结算款") || zbmc.equals("内部借款") || zbmc.equals("内部利息收支")) {

                            String SKZBMC = "";

                            String FKZBMC = "";
                            if (zbmc.equals("内部结算款")) {
                                SKZBMC = "内部结算到款";
                                FKZBMC = "内部结算支出";
                            }
                            if (zbmc.equals("内部利息收支")) {
                                SKZBMC = "内部利息收入";
                                FKZBMC = "内部利息支出";
                            }
                            if (zbmc.equals("内部借款")) {
                                SKZBMC = "2.1.5.1";
                                FKZBMC = "2.2.4.1";
                            }

                            String sk_ywx = "";
                            String fk_ywx = "";

                            if (!SK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb") && !SK_UNIFIED_CD.equals("7e004371-dbf1-4129-a685-140d50924720")) {
                                //天九总部
                                switch (SK_UNIFIED_CD) {
                                    case "d07454c6-2f05-4e53-ba3b-9f7f88e25d2e":
                                        sk_ywx = "财务管理中心";
                                        break;
                                    case "716ce3c2-a37c-432d-8de6-872220aed5da":
                                        sk_ywx = "康老板集团事务";
                                        break;
                                    case "3c53bcc2-4821-44bb-8573-8e637dbad404":
                                        sk_ywx = "康旅集团事务";
                                        break;
                                    case "e8a64bb4-4922-4016-92cc-87aa51f4e554":
                                        sk_ywx = "锦上集团事务";
                                        break;
                                    case "0f4276d2-c490-4fd0-9146-f3b0311fc98e":
                                        sk_ywx = "数科集团事务";
                                        break;
                                }
                                String skbid = DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='" + sk_ywx + "' and bindid='" + bindid + "' and LCZT='1' ");
                                if (zbmc.equals("内部借款")) {
                                    DBSql.update("update  BO_EU_YWXTB_Z  set  " + YF + "=" + YF + zf + DETAILED_AMOUNT + "  where bindid='" + skbid + "' and BM='" + SKZBMC + "'");
                                } else {
                                    DBSql.update("update  BO_EU_YWXTB_Z  set  " + YF + "=" + YF + zf + DETAILED_AMOUNT + "  where bindid='" + skbid + "' and ZBMC='" + SKZBMC + "'");
                                }
                            }
                            if (!FK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb") && !FK_UNIFIED_CD.equals("7e004371-dbf1-4129-a685-140d50924720")) {
                                //天九总部
                                switch (SK_UNIFIED_CD) {
                                    case "d07454c6-2f05-4e53-ba3b-9f7f88e25d2e":
                                        fk_ywx = "财务管理中心";
                                        break;
                                    case "716ce3c2-a37c-432d-8de6-872220aed5da":
                                        fk_ywx = "康老板集团事务";
                                        break;
                                    case "3c53bcc2-4821-44bb-8573-8e637dbad404":
                                        fk_ywx = "康旅集团事务";
                                        break;
                                    case "e8a64bb4-4922-4016-92cc-87aa51f4e554":
                                        fk_ywx = "锦上集团事务";
                                        break;
                                    case "0f4276d2-c490-4fd0-9146-f3b0311fc98e":
                                        fk_ywx = "数科集团事务";
                                        break;
                                    case "bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb":
                                        fk_ywx = "通航集团事务";
                                        break;
                                }
                                String fkbid = DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='" + fk_ywx + "' and bindid='" + bindid + "' and LCZT='1' ");
                                if (zbmc.equals("内部借款")) {
                                    DBSql.update("update  BO_EU_YWXTB_Z  set  " + YF + "=" + YF + zf + DETAILED_AMOUNT + "  where bindid='" + fkbid + "' and BM='" + FKZBMC + "'");
                                } else {
                                    DBSql.update("update  BO_EU_YWXTB_Z  set  " + YF + "=" + YF + zf + DETAILED_AMOUNT + "  where bindid='" + fkbid + "' and ZBMC='" + FKZBMC + "'");
                                }
                            }

                        } else {
                            String zb = DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='" + zbmc + "' and BM like '2.%'");
                            String updateSql = "";
                            if (!zb.equals("0")) {
                                updateSql = "update   BO_EU_YWXTB_Z  set  " + YF + "=" + YF + zf + DETAILED_AMOUNT + " where ZBMC='" + zbmc + "' and bindid='" + bindid + "' and  BM like '" + bm + "'";
                            } else {
                                updateSql = "update   BO_EU_YWXTB_Z  set  " + YF + "=" + YF + zf + DETAILED_AMOUNT + " where ZBMC='" + zbmc + "' and bindid='" + bindid + "'";
                            }
                            log.info(updateSql);
                            DBSql.update(updateSql);


                        }
                    }
                }


            }

        }

        log.info("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob: {}", "对公业务线汇总计算回写补偿开始");
        String sql = "select  bindid from  BO_EU_TJJTYS_HZ_M where  isend='1'  ";
        List<RowMap> dataList1 = DBSql.getMaps(sql);

        if (dataList1 != null && !dataList1.isEmpty()) {
            for (RowMap rowMap1 : dataList1) {
                String fkbid = rowMap1.getString("bindid");
                try {
                    baseUtil.saveAfterZXHX(fkbid, "");
                } catch (Exception e) {
                    e.printStackTrace();
                }
            }
        }
        log.info("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob: {}", "对公业务线汇总计算回写补偿结束");
    }


    public static void YSyg(String bid) throws JobExecutionException {
        List<RowMap> dataList = null;
        log.info("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob: {}", "员工业务线回写补偿开始");
        //员工业务线回写补偿
        String Yg = "select  * from  BO_EU_APMGT_YGM  where  YWX is not null and bindid  = '" + bid + "' ORDER BY UPDATEDATE DESC ";
        dataList = DBSql.getMaps(Yg);
        //准备回写执行数
        if (dataList != null && !dataList.isEmpty()) {
            for (RowMap rowMap : dataList) {
                String processInstId = rowMap.getString("BINDID");
                //遍历付款
                BO boFkbhxM = SDK.getBOAPI().getByProcess("BO_EU_APMGT_YGM", processInstId);
                //收款
                String PAYEE_PK = boFkbhxM.getString("PAYEE_PK");
                //付款
                String PAYMENT_UNIT_PK = boFkbhxM.getString("PAYMENT_UNIT_PK");
                //业务线
                String YWX = boFkbhxM.getString("YWX");
                String REIMBURSEMENT_TYPE = boFkbhxM.getString("PAYMENT_TYPE");
                String zf = "+";
                String bm = "";
                if (REIMBURSEMENT_TYPE.equals("1")) {
                    zf = "+";
                    bm = "2.2%";
                } else {
                    bm = "2.2%";
                    zf = "-";
                }
                String BINDID = processInstId;
                log.info("BO_EU_APMGT_YGPD_BINDID: {}", BINDID);
                String bindid = DBSql.getString("select  bindid from  BO_EU_YS_YWXTB_M where TBZX='" + YWX + "'  and isend='1'   ORDER BY UPDATEDATE DESC ");
                String sql = "SELECT * from  BO_EU_APMGT_YGPD   WHERE BINDID ='" + BINDID + "' ";
                List<RowMap> dataList1 = DBSql.getMaps(sql);
                String YF = baseUtil.mounthP();
                if (dataList1 != null && !dataList1.isEmpty()) {
                    for (RowMap rowMap1 : dataList1) {
                        //明细金额
                        String DETAILED_AMOUNT = rowMap1.getString("DETAILED_AMOUNT");
                        //指标名称
                        String zbmc = rowMap1.getString("BUSINESS_TYPE");
                        log.info("BUSINESS_TYPE: {}", zbmc);
                        if (zbmc.equals("商品销售收入") || zbmc.equals("提供服务收入") || zbmc.equals("提供租赁服务收入") || zbmc.equals("出行服务预存收") || zbmc.equals("代订机票收入") || zbmc.equals("代订火车票收入") || zbmc.equals("代订住宿收入") || zbmc.equals("代订用车收入") || zbmc.equals("代订服务收入")) {
                            zbmc = "经营性净到款V5";
                        }
                        if (zbmc.equals("资本金") || zbmc.equals("资本溢价")) {
                            zbmc = "战略项目净到款V5";
                        }
                        //内部结算款   内部借款
                        if (zbmc.equals("内部结算款") || zbmc.equals("内部借款")) {
                            String SKZBMC = "";
                            if (PAYEE_PK.equals("91460000MA5TX4AK06") || PAYEE_PK.equals("91110105335497258Y") || PAYMENT_UNIT_PK.equals("91460000MA5TX4AK06")) {
                                if (zbmc.equals("内部结算款")) {
                                    SKZBMC = "内部结算到款";
                                } else {
                                    SKZBMC = "内部利息收入";
                                }
                            }
                            String FKZBMC = "";
                            if (zbmc.equals("内部结算款")) {
                                FKZBMC = "内部结算支出";
                            } else {
                                FKZBMC = "内部利息支出";
                            }
                            if (zbmc.equals("内部借款")) {
//													 SKZBMC="2.1.5.1";
//													 FKZBMC="2.2.4.1";
                            }
                            String SK_UNIFIED_CD = SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select   JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='" + PAYEE_PK + "'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM))");
                            String FK_UNIFIED_CD = SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='" + PAYMENT_UNIT_PK + "'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");

                            String sk_ywx = "";
                            String fk_ywx = "";

                            //天九总部
                            switch (SK_UNIFIED_CD) {
                                case "d07454c6-2f05-4e53-ba3b-9f7f88e25d2e":
                                    sk_ywx = "财务管理中心";
                                    break;
                                case "716ce3c2-a37c-432d-8de6-872220aed5da":
                                    sk_ywx = "康老板集团事务";
                                    break;
                                case "3c53bcc2-4821-44bb-8573-8e637dbad404":
                                    sk_ywx = "康旅集团事务";
                                    break;
                                case "e8a64bb4-4922-4016-92cc-87aa51f4e554":
                                    sk_ywx = "锦上集团事务";
                                    break;
                                case "0f4276d2-c490-4fd0-9146-f3b0311fc98e":
                                    sk_ywx = "数科集团事务";
                                    break;
                            }
                            String skbid = DBSql.getString("select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='" + sk_ywx + "'      ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
                            if (zbmc.equals("内部借款")) {
                                log.info("Open Declaration com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_内部借款:update  BO_EU_YS_YWXTB_Z  set  {}={}{}{}  where bindid='{}' and BM='{}'", YF, YF, zf, DETAILED_AMOUNT, skbid, SKZBMC);
                                DBSql.update("update  BO_EU_YS_YWXTB_Z  set  " + YF + "=" + YF + zf + DETAILED_AMOUNT + "  where bindid='" + skbid + "' and BM='" + SKZBMC + "'");
                            } else {
                                DBSql.update("update  BO_EU_YS_YWXTB_Z  set  " + YF + "=" + YF + zf + DETAILED_AMOUNT + "  where bindid='" + skbid + "' and ZBMC='" + SKZBMC + "'");
                            }
                            try {
                                baseUtil.saveAfterZXHX(skbid, "BO_EU_YS_YWXTB_Z");
                            } catch (Exception e) {
                                log.info("SumYwxProcessPassJob_Exception: {}", e.getMessage());
                            }

                            //天九总部
                            switch (FK_UNIFIED_CD) {
                                case "d07454c6-2f05-4e53-ba3b-9f7f88e25d2e":
                                    fk_ywx = "财务管理中心";
                                    break;
                                case "716ce3c2-a37c-432d-8de6-872220aed5da":
                                    fk_ywx = "康老板集团事务";
                                    break;
                                case "3c53bcc2-4821-44bb-8573-8e637dbad404":
                                    fk_ywx = "康旅集团事务";
                                    break;
                                case "e8a64bb4-4922-4016-92cc-87aa51f4e554":
                                    fk_ywx = "锦上集团事务";
                                    break;
                                case "0f4276d2-c490-4fd0-9146-f3b0311fc98e":
                                    fk_ywx = "数科集团事务";
                                    break;
                                case "bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb":
                                    fk_ywx = "通航集团事务";
                                    break;
                            }
                            String fkbid = DBSql.getString("select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='" + fk_ywx + "'   ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1 ");
                            if (zbmc.equals("内部借款")) {
                                DBSql.update("update  BO_EU_YS_YWXTB_Z  set  " + YF + "=" + YF + zf + DETAILED_AMOUNT + "  where bindid='" + fkbid + "' and BM='" + FKZBMC + "'");

                                log.info("内部借款:update  BO_EU_YS_YWXTB_Z  set  {}={}{}{}  where bindid='{}' and BM='{}'", YF, YF, zf, DETAILED_AMOUNT, fkbid, FKZBMC);
                            } else {
                                DBSql.update("update  BO_EU_YS_YWXTB_Z  set  " + YF + "=" + YF + zf + DETAILED_AMOUNT + "  where bindid='" + fkbid + "' and ZBMC='" + FKZBMC + "'");
                                log.info("非内部借款:update  BO_EU_YS_YWXTB_Z  set  {}={}{}{}  where bindid='{}' and ZBMC='{}'", YF, YF, zf, DETAILED_AMOUNT, fkbid, FKZBMC);
                            }
                            try {
                                baseUtil.saveAfterZXHX(fkbid, "BO_EU_YS_YWXTB_Z");
                            } catch (Exception e) {
                                log.info("SumYwxProcessPassJob_Exception: {}", e.getMessage());
                            }
                        } else {
                            String zb = DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='" + zbmc + "' and BM like '2.%'");
                            log.info("zb:select count(*) from  BO_EU_TBMBMX  where  ZBMC='{}' and BM like '2.%'", zbmc);
                            String updateSql = "";
                            if (!zb.equals("0")) {
                                updateSql = "update BO_EU_YS_YWXTB_Z  set  " + YF + "=" + YF + zf + DETAILED_AMOUNT + " where ZBMC='" + zbmc + "' and bindid='" + bindid + "' and  BM like '" + bm + "'";
                            } else {
                                updateSql = "update BO_EU_YS_YWXTB_Z  set  " + YF + "=" + YF + zf + DETAILED_AMOUNT + " where ZBMC='" + zbmc + "' and bindid='" + bindid + "'";
                            }
                            log.info("updateSql: {}", updateSql);
                            DBSql.update(updateSql);
                            try {
                                baseUtil.saveAfterZXHX(bindid, "BO_EU_YS_YWXTB_Z");
                            } catch (Exception e) {
                                log.info("SumYwxProcessPassJob_Exception: {}", e.getMessage());
                            }
                        }
                    }
                }
            }
        }
        log.info("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob: {}", "员工业务线回写补偿结束");
    }

}
