package com.awspaas.user.apps.tjapmgt.event;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.alipay.sofa.common.profile.StringUtil;
import com.awspaas.user.apps.tjapmgt.util.baseUtil;
import com.awspaas.user.apps.tjapmgt.util.publicBaseUtil;

/**
 * @author zhulimin
 * @date 2026-12-10 17:15:00
 * @description 员工付款与报销流程结束后：
 * 1. 旅途管家回调记录
 * 2. 回写执行数
 * 3. 合同支付时，全量汇总已结束付款/冲销，回写对应合同并记一条支付流水
 */
public class ygApplyCompletedAfterTH extends ExecuteListener {

    private static final String PAY_MAIN = "BO_EU_APMGT_YGM";
    private static final String OLD_CONTRACT = "BO_TJ_HTSQJL";
    private static final String NEW_CONTRACT = "BO_EU_TJHTGLP_SPD";
    private static final String OLD_PAY_RECORD = "BO_TJ_SJFKJL";
    private static final String NEW_PAY_RECORD = "BO_EU_TJHTGLS_ZFR";
    private static final String PAY_TYPE_REFUND = "2";

    public String getDescription() {
        return "员工付款与报销完成后回写执行数、合同金额和支付流水";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "4.1";
    }

    public void execute(ProcessExecutionContext ctx) throws Exception {
        String processState = ctx.getProcessInstance().getControlState();
        String processBindId = ctx.getProcessInstance().getId();
        BO payment = ctx.getBO(PAY_MAIN);
        if (payment == null || !"end".equals(processState)) {
            return;
        }
        // 旅途管家单据状态回调：同一单据号只插一条待发送记录。
        insertCallbackRecord(payment);
        if (PAY_TYPE_REFUND.equals(payment.getString("PAYMENT_TYPE"))) {
            DBSql.update("update " + PAY_MAIN + " set PAYMENT_DATE=SYSDATE where BINDID='"
                    + sql(processBindId) + "'");
        }
        baseUtil.hxzxsYG(processBindId, payment);

        if (isContractPayment(payment.getString("SFHTZF"))) {
            writeBackContract(payment);
            writeNextMonthBudget(processBindId, payment);
            String apvBindId = payment.getString("APV_BINDID");
            if (StringUtil.isEmpty(apvBindId)) {
                apvBindId = processBindId;
            }
            baseUtil.htEHYtb(payment.getString("CONTRACT_NUMBER"), apvBindId);
        }
        publicBaseUtil pb = new publicBaseUtil();
        pb.htEHYtb(processBindId);
    }

    /**
     * 旅途管家单据状态回调：同一单据号只插一条待发送记录。  add by zhulimin
     */
    private void insertCallbackRecord(BO payment) {
        //
        String callbackUrl = payment.get("CALLBACKNOTIFYURL") == null ? null : payment.getString("CALLBACKNOTIFYURL");
        if (StringUtil.isEmpty(callbackUrl)) return;
        // 单据编号
        String djbh = payment.getString("DOCUMENT_NUMBER");
        if (StringUtil.isEmpty(djbh)) return;
        List<BO> recordList = SDK.getBOAPI().query("BO_EU_CALLBACK_RECORD").addQuery("DJBH = ", djbh).list();
        if (recordList != null && !recordList.isEmpty()) return;
        BO callbackBO = new BO();
        callbackBO.set("PROCESS_ID", payment.getBindId());
        callbackBO.set("DJBH", djbh);
        callbackBO.set("DJZT", "1");
        callbackBO.set("BUSINESSEXTRAPARAM", payment.getString("BUSINESSEXTRAPARAM"));
        callbackBO.set("CALLBACK_URL", callbackUrl);
        callbackBO.set("STATUS", "0");
        callbackBO.set("RETRY_COUNT", 0);
        callbackBO.set("ERROR_MSG", "");
        callbackBO.set("CREATEDATE", new Date());
        SDK.getBOAPI().createDataBO("BO_EU_CALLBACK_RECORD", callbackBO, null);
    }

    /**
     * 一张付款单只回写一个合同体系：先旧合同，没有再走新合同。
     * 旧合同号现在只用于查询和变更选择，与新合同互斥，不双写。
     */
    private void writeBackContract(BO payment) {
        String documentNo = payment.getString("DOCUMENT_NUMBER");
        String contractApplyId = payment.getString("CONTRACT_APPLY_ID");
        if (StringUtil.isEmpty(documentNo) || StringUtil.isEmpty(contractApplyId)) {
            return;
        }

        BO oldContract = queryById(OLD_CONTRACT, contractApplyId);
        if (oldContract != null) {
            String contractNo = nvl(DBSql.getString(
                    "SELECT NVL(CON_NO, MA_CON_NO) AS HTDH FROM " + OLD_CONTRACT
                            + " WHERE ID='" + sql(contractApplyId) + "'"));
            if (StringUtil.isEmpty(contractNo) || hasPayRecord(OLD_PAY_RECORD, documentNo)) {
                return;
            }
            AmountSum sum = sumEndedAmount(contractNo, false);
            BigDecimal planAmt = toDecimal(DBSql.getString(
                    "SELECT SUM(FK_AMT) FROM BO_TJ_FK_PLAN WHERE BINDID='"
                            + sql(oldContract.getBindId()) + "'"));
            updateContract(OLD_CONTRACT, oldContract.getId(), sum.paid, sum.reimbursed,
                    "YSLJ_AMT", planAmt);
            createPayRecord(OLD_PAY_RECORD, payment, oldContract);
            return;
        }

        BO newContract = queryById(NEW_CONTRACT, contractApplyId);
        if (newContract == null || hasPayRecord(NEW_PAY_RECORD, documentNo)) {
            return;
        }
        String contractNo = nvl(DBSql.getString(
                "SELECT SPDH FROM " + NEW_CONTRACT + " WHERE ID='" + sql(contractApplyId) + "'"));
        if (StringUtil.isEmpty(contractNo)) {
            return;
        }
        AmountSum sum = sumEndedAmount(contractNo, true);
        BigDecimal contractAmt = toDecimal(newContract.getString("CON_AMT"));
        if (contractAmt.compareTo(BigDecimal.ZERO) == 0) {
            contractAmt = toDecimal(DBSql.getString(
                    "SELECT CON_AMT FROM " + NEW_CONTRACT + " WHERE ID='"
                            + sql(newContract.getId()) + "'"));
        }
        updateContract(NEW_CONTRACT, newContract.getId(), sum.paid, sum.reimbursed,
                "UNINVOICED_AMT", contractAmt);
        createPayRecord(NEW_PAY_RECORD, payment, newContract);
    }

    /**
     * 已结束流程全量重算。类型 1 为正，其它为负。
     * 旧合同只含旧付款+对公（当时还没有员工付款）；新合同额外含员工付款。
     */
    private AmountSum sumEndedAmount(String contractNo, boolean includeEmployeePay) {
        String no = sql(contractNo);
        String paidSql = "SELECT NVL(SUM(AMT), 0) FROM ("
                + " SELECT SUM(CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE (-1 * M.FKJEHJ) END) AS AMT"
                + " FROM BO_TJ_YC_FKBX_M M, WFC_PROCESS P"
                + " WHERE M.BINDID = P.ID AND P.CONTROLSTATE = 'end'"
                + " AND M.PROCESSDEFID IN ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')"
                + " AND M.HTDH = '" + no + "'"
                + " UNION ALL"
                + " SELECT SUM(CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE (-1 * M.TOTAL_PAYMENT) END)"
                + " FROM BO_EU_APMGT_DGM M, WFC_PROCESS P"
                + " WHERE M.BINDID = P.ID AND P.CONTROLSTATE = 'end'"
                + " AND M.CONTRACT_NUMBER = '" + no + "'"
                + employeePayUnion(no, true, includeEmployeePay)
                + ")";
        String reimbursedSql = "SELECT NVL(SUM(AMT), 0) FROM ("
                + " SELECT SUM(CASE WHEN M.YFTYPE = '1' THEN M.BXJEHJ ELSE (-1 * M.BXJEHJ) END) AS AMT"
                + " FROM BO_TJ_YC_FKBX_M M, WFC_PROCESS P"
                + " WHERE M.BINDID = P.ID AND P.CONTROLSTATE = 'end'"
                + " AND M.PROCESSDEFID IN ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')"
                + " AND M.HTDH = '" + no + "'"
                + " UNION ALL"
                + " SELECT SUM(CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE (-1 * M.TOTAL_REIMBURSEMENT) END)"
                + " FROM BO_EU_APMGT_DGM M, WFC_PROCESS P"
                + " WHERE M.BINDID = P.ID AND P.CONTROLSTATE = 'end'"
                + " AND M.CONTRACT_NUMBER = '" + no + "'"
                + employeePayUnion(no, false, includeEmployeePay)
                + ")";
        AmountSum sum = new AmountSum();
        sum.paid = toDecimal(DBSql.getString(paidSql));
        sum.reimbursed = toDecimal(DBSql.getString(reimbursedSql));
        return sum;
    }

    private String employeePayUnion(String escapedContractNo, boolean paid, boolean includeEmployeePay) {
        if (!includeEmployeePay) {
            return "";
        }
        String amountExpr = paid
                ? "CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE (-1 * M.TOTAL_PAYMENT) END"
                : "CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE (-1 * M.TOTAL_REIMBURSEMENT) END";
        return " UNION ALL"
                + " SELECT SUM(" + amountExpr + ")"
                + " FROM BO_EU_APMGT_YGM M, WFC_PROCESS P"
                + " WHERE M.BINDID = P.ID AND P.CONTROLSTATE = 'end'"
                + " AND M.CONTRACT_NUMBER = '" + escapedContractNo + "'";
    }

    private void updateContract(String table, String contractId, BigDecimal paid, BigDecimal reimbursed,
                                String uninvoicedField, BigDecimal baseAmt) {
        if (StringUtil.isEmpty(contractId)) {
            return;
        }
        BigDecimal uninvoiced = paid.subtract(reimbursed);
        BigDecimal available = baseAmt.subtract(paid);
        DBSql.update("update " + table
                + " set OCCURRED_AMT='" + paid.toPlainString()
                + "', INVOICE_AMT='" + reimbursed.toPlainString()
                + "', " + uninvoicedField + "='" + uninvoiced.toPlainString()
                + "', KYYE='" + available.toPlainString()
                + "' where ID='" + sql(contractId) + "'");
    }

    /**
     * 付款类型 2 在插入时写成负数，不再全表扫描改符号。
     */
    private void createPayRecord(String table, BO payment, BO contract) {
        BO record = new BO();
        record.set("DJBH", payment.getString("DOCUMENT_NUMBER"));
        BigDecimal payAmt = toDecimal(payment.getString("TOTAL_PAYMENT"));
        if (PAY_TYPE_REFUND.equals(payment.getString("PAYMENT_TYPE"))) {
            payAmt = payAmt.negate();
        }
        record.set("FKJEHJ", payAmt.toPlainString());
        record.set("BXJEHJ", payment.getString("TOTAL_REIMBURSEMENT"));

        String uid = payment.getString("OPERATOR");
        if (StringUtil.isEmpty(uid)) {
            uid = payment.getString("JBR");
        }
        String contractBindId = contract.getBindId();
        if (StringUtil.isEmpty(contractBindId)) {
            UserContext uc = UserContext.fromUID(uid);
            SDK.getBOAPI().createDataBO(table, record, uc);
        } else {
            SDK.getBOAPI().create(table, record, contractBindId, uid);
        }
    }

    /**
     * 合同支付时回写下月集团经营汇总执行数。
     * 按二级指标汇总本次付款明细后累加到 LYSJZX；还款（付款类型 2）按负数冲减。
     * 指标映射一次性加载，避免逐行查询。
     */
    private void writeNextMonthBudget(String processBindId, BO payment) {
        Calendar calendar = Calendar.getInstance();
        calendar.add(Calendar.MONTH, 1);
        String nextMonth = new SimpleDateFormat("yyyyMM").format(calendar.getTime());
        String ssjt = payment.getString("SSJT") == null ? "" : payment.getString("SSJT");
        List<RowMap> dataList = DBSql.getMaps(
                "SELECT DETAILED_AMOUNT, BUSINESS_TYPE FROM BO_EU_APMGT_YGPD WHERE BINDID=?",
                new Object[]{processBindId});
        if (dataList == null || dataList.isEmpty()) {
            return;
        }
        Map<String, String> level2ByLevel3 = new HashMap<String, String>();
        List<RowMap> mappingList = DBSql.getMaps(
                "SELECT XL_LV3_NM, XL_LV2_NM FROM BO_TJ_XJLLXM_DA");
        if (mappingList != null) {
            for (RowMap mapping : mappingList) {
                if (mapping == null) {
                    continue;
                }
                String level3 = nvl(mapping.getString("XL_LV3_NM"));
                String level2 = nvl(mapping.getString("XL_LV2_NM"));
                if (!level3.isEmpty() && !level2.isEmpty() && !level2ByLevel3.containsKey(level3)) {
                    level2ByLevel3.put(level3, level2);
                }
            }
        }
        boolean refund = PAY_TYPE_REFUND.equals(payment.getString("PAYMENT_TYPE"));
        Map<String, BigDecimal> amountBySubject = new LinkedHashMap<String, BigDecimal>();
        for (RowMap rowMap : dataList) {
            if (rowMap == null) {
                continue;
            }
            String zbmc = nvl(rowMap.getString("BUSINESS_TYPE"));
            if (zbmc.isEmpty()) {
                continue;
            }
            String yszjkm = nvl(level2ByLevel3.get(zbmc));
            if (yszjkm.isEmpty()) {
                continue;
            }
            BigDecimal amount = toDecimal(rowMap.getString("DETAILED_AMOUNT"));
            if (amount.compareTo(BigDecimal.ZERO) == 0) {
                continue;
            }
            if (refund) {
                amount = amount.negate();
            }
            BigDecimal total = amountBySubject.get(yszjkm);
            amountBySubject.put(yszjkm, total == null ? amount : total.add(amount));
        }
        for (Map.Entry<String, BigDecimal> entry : amountBySubject.entrySet()) {
            if (entry.getValue().compareTo(BigDecimal.ZERO) == 0) {
                continue;
            }
            DBSql.update(
                    "update BO_EU_NDJYHZ_JT set LYSJZX=NVL(LYSJZX,0)+? where YSZJKM=?"
                            + " and bindid in (select bindid from BO_EU_1769762790931 where SSYF=? and SSJT=? and isend='1')",
                    new Object[]{entry.getValue().toPlainString(), entry.getKey(), nextMonth, ssjt});
        }
    }

    private boolean isContractPayment(String htzf) {
        return "是".equals(htzf) || "1".equals(htzf);
    }

    private boolean hasPayRecord(String table, String documentNo) {
        int count = DBSql.getInt(
                "select COUNT(DJBH) AS DJCNT from " + table + " where DJBH='" + sql(documentNo) + "'",
                "DJCNT");
        return count > 0;
    }

    private BO queryById(String table, String id) {
        return SDK.getBOAPI().query(table).addQuery("ID=", id).detail();
    }

    private static BigDecimal toDecimal(String value) {
        if (StringUtil.isEmpty(value) || "null".equalsIgnoreCase(value.trim())) {
            return BigDecimal.ZERO;
        }
        try {
            return new BigDecimal(value.trim());
        } catch (NumberFormatException ex) {
            return BigDecimal.ZERO;
        }
    }

    private static String nvl(String value) {
        if (StringUtil.isEmpty(value) || "null".equalsIgnoreCase(value.trim())) {
            return "";
        }
        return value.trim();
    }

    private static String sql(String value) {
        if (value == null) {
            return "";
        }
        return value.replace("'", "''");
    }

    private static class AmountSum {
        private BigDecimal paid = BigDecimal.ZERO;
        private BigDecimal reimbursed = BigDecimal.ZERO;
    }

}
