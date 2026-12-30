package com.tojoy.apps.fygl.Controller;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.ProcessExecuteQuery;
import com.tojoy.apps.fygl.util.BPMDeptUtils;
import com.tojoy.apps.fygl.util.OrgUserUtils;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

@Controller
public class fkExcelController {

    private static final String PROC_DEF_ID = "obj_6078c19f550143a19e936e40ca95f464";
    private static final String CLAIM_PREFIX = "处理中:";
    private static final int LOOKUP_CHUNK_SIZE = 500;

    private static final String SQL_CONTRACT = "select ID,ZFKZJE, KPKZJE,ZFPHJ_AMT as CON_AMT from(select * from  VIEW_EU_FKHTCD_INFO "
            + " where NVL(MA_CON_NO,SPDH)=?  ORDER BY createdate desc) WHERE ROWNUM = 1";
    private static final String SQL_SUPPLIER_BY_ACCOUNT = "select UNIFIED_CD,GYSACCTNO from VIEW_TJ_SKGYS_DA "
            + "where GYSNM=? and GYSACCTNO=? order by UNIFIED_CD, GYSACCTNO";
    private static final String SQL_SUPPLIER_COUNT = "select count(*) CNT from VIEW_TJ_SKGYS_DA where GYSNM=?";
    private static final String SQL_LEGAL_BY_FKDW = "select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA "
            + "where DEPARTMENTNAME=? and NVL(CLOSED,0)=0 order by UNIFIED_CD";
    private static final String SQL_DEFAULT_ACCOUNT = "select DISTINCT ACCTNO from BO_TJ_TJFRDW_DA "
            + "where DEPARTMENTNAME=? and nvl(DEF,'~')='Y' and NVL(CLOSED,0)=0 order by ACCTNO";

    @Mapping("com.awspaas.user.apps.fkexcel.controller.fkExcelController")
    public String gsdrPlzd(UserContext uc, String zdType, String data) {
        ResponseObject ro = ResponseObject.newOkResponse();
        String strUid = uc == null ? null : uc.getUID();
        String claimToken = null;
        try {
            final TypeConfig type = TypeConfig.of(zdType);
            if (isBlank(strUid)) {
                throw new BizException("当前登录用户信息为空，无法发起批量制单");
            }

            // 原子占位：先锁定本用户本次类型下的待办，避免并发重复制单。
            claimToken = CLAIM_PREFIX + UUID.randomUUID().toString();
            int claimed = DBSql.update(buildClaimSql(type),
                    new Object[]{claimToken, strUid, type.fkTypeName, type.bxTypeName});
            if (claimed <= 0) {
                ro.ok("当前无单可制单（" + type.fkTypeName + "/" + type.bxTypeName + "待办为0条或均处于处理中）");
                return ro.toString();
            }

            List<RowMap> claimedRows = DBSql.getMaps(buildFetchClaimedSql(type),
                    new Object[]{strUid, claimToken, type.fkTypeName, type.bxTypeName});
            if (claimedRows == null || claimedRows.isEmpty()) {
                safeReleaseClaim(claimToken, strUid);
                claimToken = null;
                throw new BizException("待办数据已被其他请求处理，请刷新列表后重试");
            }

            // 第一阶段：全量校验、预加载主数据（所有校验在任何流程/BO创建之前完成）。
            List<ParsedRow> parsedRows = new ArrayList<ParsedRow>();
            Set<String> ytValues = new LinkedHashSet<String>();
            Set<String> ywlxValues = new LinkedHashSet<String>();
            Set<String> xmmcValues = new LinkedHashSet<String>();
            Set<String> fkdwValues = new LinkedHashSet<String>();
            Set<String> htdhValues = new LinkedHashSet<String>();
            Set<String> supplierKeys = new LinkedHashSet<String>();
            int rowNo = 0;
            for (RowMap row : claimedRows) {
                rowNo++;
                ParsedRow pr = parseRow(row, rowNo, type);
                parsedRows.add(pr);
                fkdwValues.add(pr.fkdw);
                htdhValues.add(pr.htdh);
                supplierKeys.add(pr.skdwnm + "\u0001" + pr.skdwzh);
                if (pr.isFk) {
                    ytValues.add(pr.yt);
                    ywlxValues.add(pr.ywlx);
                    xmmcValues.add(pr.xmmc);
                }
                if (pr.isBx) {
                    ywlxValues.add(pr.ywlx);
                    xmmcValues.add(pr.xmmc);
                }
            }
            Map<String, HeadArchive> headArchives = loadHeadArchives(fkdwValues);
            Map<String, RowMap> contracts = loadContracts(htdhValues);
            Map<String, SupplierInfo> suppliers = loadSuppliers(supplierKeys);
            Map<String, String> ytPks = loadArchiveLookup("付款用途", "select FKYWYT_NM NAME, DA_ID PK "
                    + "from BO_TJ_FKYWYT_DA where NVL(CLOSED,0)=0 and FKYWYT_NM in (%s)", ytValues);
            Map<String, String> ywlxPks = loadArchiveLookup("项目类型", "select XL_LV3_NM NAME, XL_LV3_PK PK "
                    + "from BO_TJ_XJLLXM_DA where NVL(CLOSED,0)=0 and SFQY='1' and XL_LV3_NM in (%s)", ywlxValues);
            Map<String, String> xmmcPks = loadArchiveLookup("项目名称", "select PRJNM3 NAME, PRJPK PK "
                    + "from VIEW_TJ_FYXM_DA where NVL(CLOSED,0)=0 and PRJNM3 in (%s)", xmmcValues);
            Map<String, RowMap> hsbmDepts = loadHsbmDepts(parsedRows, headArchives);

            String deptPath = OrgUserUtils.findDeptPath(strUid);
            if (deptPath == null) {
                deptPath = "";
            }

            // 第二阶段：组装分组、主表与明细 BO，不产生任何流程/BO 副作用。
            Map<String, GroupData> groups = new LinkedHashMap<String, GroupData>();
            int totalFkCount = 0;
            int totalBxCount = 0;
            BigDecimal totalFkAmount = BigDecimal.ZERO; 
            BigDecimal totalBxAmount = BigDecimal.ZERO; 
            for (ParsedRow pr : parsedRows) {
                String groupKey = pr.fkdw + "\u0001" + pr.skdwnm + "\u0001" + pr.skdwzh + "\u0001"
                        + pr.htdh + "\u0001" + pr.jsfs + "\u0001" + pr.createUser;
                GroupData g = groups.get(groupKey);
                if (g == null) {
                    HeadArchive ha = headArchives.get(pr.fkdw);
                    RowMap contract = contracts.get(pr.htdh);
                    SupplierInfo supplier = suppliers.get(pr.skdwnm + "\u0001" + pr.skdwzh);
                    g = new GroupData();
                    g.fkdw = pr.fkdw;
                    g.mainBo = new BO();
                    g.mainBo.set("JBR", pr.createUser);
                    g.mainBo.set("JBRBM", deptPath);
                    g.mainBo.set("JSFS", pr.jsfs);
                    g.mainBo.set("HTDH", pr.htdh);
                    g.mainBo.set("HTJE", contract.getString("CON_AMT"));
                    g.mainBo.set("HTSQID", contract.getString("ID"));
                    g.mainBo.set("SKDW", pr.skdwnm);
                    g.mainBo.set("SKDW_PK", supplier.unifiedCd);
                    g.mainBo.set("SKDWZH", pr.skdwzh);
                    g.mainBo.set("FKDW", pr.fkdw);
                    g.mainBo.set("FKDW_PK", ha.fkdwPk);
                    g.mainBo.set("FKDWZH", ha.fkdwAcct);
                    g.mainBo.set("HSBM", ha.hsbmName);
                    g.mainBo.set("HSBM_PK", ha.hsbmPk);
                    groups.put(groupKey, g);
                }
                if (g.firstMemo == null) {
                    g.firstMemo = pr.memo;
                }

                if (pr.isFk) {
                    BO boFks = new BO();
                    boFks.set("FKYT", pr.yt);
                    boFks.set("FKYT_PK", ytPks.get(pr.yt));
                    boFks.set("XJLMXXM", pr.ywlx);
                    boFks.set("XJLMXXM_PK", ywlxPks.get(pr.ywlx));
                    boFks.set("XMMC", pr.xmmc);
                    boFks.set("XMMC_PK", xmmcPks.get(pr.xmmc));
                    boFks.set("FKMXJE", pr.amount);
                    g.fks.add(boFks);
                    g.fkTotal = g.fkTotal.add(pr.amount);
                    g.mainBo.set("FKTYPE", type.zdType);
                    totalFkCount++;
                    totalFkAmount = totalFkAmount.add(pr.amount);
                }
                if (pr.isBx) {
                    BO boBxs = new BO();
                    boBxs.set("FZLRMXXM", pr.ywlx);
                    boBxs.set("FZLRMXXM_PK", ywlxPks.get(pr.ywlx));
                    boBxs.set("XMMC", pr.xmmc);
                    boBxs.set("XMMC_PK", xmmcPks.get(pr.xmmc));
                    boBxs.set("BXMXJE", pr.amount);
                    RowMap cxHsbm = hsbmDepts.get(headArchives.get(pr.fkdw).fkdwPk + "\u0001" + pr.hsbm);
                    BPMDeptUtils.setAccountDepartment(boBxs, cxHsbm);
                    g.bxs.add(boBxs);
                    g.bxTotal = g.bxTotal.add(pr.amount);
                    g.mainBo.set("YFTYPE", type.zdType);
                    totalBxCount++;
                    totalBxAmount = totalBxAmount.add(pr.amount);
                }
            }

            final String finalUid = strUid;
            final String finalToken = claimToken;
            for (GroupData g : groups.values()) {
                g.mainBo.set("FKJEHJ", g.fkTotal);
                g.mainBo.set("BXJEHJ", g.bxTotal);
                g.mainBo.set("FKSY", g.firstMemo);
                g.mainBo.set("DJBZMSG", g.firstMemo);
            }

            // 第三阶段：创建流程与 BO；任意失败按已创建流程逆序补偿删除，并释放占位。
            List<String> createdProcIds = new ArrayList<String>();
            try {
                // 续租并校验占位仍然有效，防止制单耗时超过30分钟被回收后重复制单
                renewClaim(finalToken, finalUid, type, parsedRows.size());
                for (GroupData g : groups.values()) {
                    renewClaim(finalToken, finalUid, type, parsedRows.size());
                    String title = "对公付款导入批量制单-" + g.fkdw;
                    ProcessInstance processInstance = SDK.getProcessAPI().createProcessInstance(
                            PROC_DEF_ID, finalUid, title);
                    if (processInstance == null || isBlank(processInstance.getId())) {
                        throw new BizException("流程创建失败：未返回流程实例ID");
                    }
                    String procId = processInstance.getId();
                    createdProcIds.add(procId);
                    ProcessExecuteQuery query = SDK.getProcessAPI().start(processInstance);
                    if (query == null) {
                        throw new BizException("流程启动失败：未返回执行结果");
                    }
                    List<TaskInstance> tasks = query.fetchActiveTasks();
                    if (tasks == null || tasks.isEmpty()) {
                        throw new BizException("流程启动失败：未生成待办任务");
                    }
                    TaskInstance taskInst = (TaskInstance) tasks.get(0);
                    SDK.getProcessAPI().setTrash(procId, false);
                    SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                    SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", g.mainBo, processInstance, uc);
                    if (!g.fks.isEmpty()) {
                        SDK.getBOAPI().create("BO_TJ_YC_FK_S", g.fks, processInstance, uc);
                    }
                    if (!g.bxs.isEmpty()) {
                        SDK.getBOAPI().create("BO_TJ_YC_BX_S", g.bxs, processInstance, uc);
                    }
                }

                // 创建流程期间再次续租，确保最终完成更新不会因占位过期而失败
                renewClaim(finalToken, finalUid, type, parsedRows.size());

                // 隐藏历史上已制单但可见标记未更新的同类数据（仅限当前用户、当前类型、已完成）。
                DBSql.update(buildHideDoneSql(type),
                        new Object[]{finalUid, type.fkTypeName, type.bxTypeName});

                // 最后一次数据库写操作：仅把本次占位成功的行标记完成。
                int updated = DBSql.update(buildFinishSql(type),
                        new Object[]{finalUid, finalToken, type.fkTypeName, type.bxTypeName});
                if (updated != parsedRows.size()) {
                    throw new BizException("待办数据状态已发生变化（预期更新" + parsedRows.size()
                            + "条，实际更新" + updated + "条），本次制单已撤销，请刷新后重试");
                }
                claimToken = null; // 已原子完成，不再释放
            } catch (Exception e) {
                compensateCreated(createdProcIds, finalUid);
                throw e;
            }

            String msg = "对公付款业务批量制单成功：共生成" + groups.size() + "张单据（付款明细" + totalFkCount
                    + "条，金额合计" + totalFkAmount.toPlainString() + "；报销明细" + totalBxCount
                    + "条，金额合计" + totalBxAmount.toPlainString() + "）";
            ro.ok(msg);
        } catch (BizException e) {
            safeReleaseClaim(claimToken, strUid);
            ro.err(e.getMessage());
        } catch (Exception e) {
            safeReleaseClaim(claimToken, strUid);
            e.printStackTrace();
            String m = e.getMessage();
            if (m == null || m.trim().isEmpty()) {
                ro.err("系统处理异常，请稍后重试或联系管理员");
            } else {
                ro.err("批量制单失败：" + m);
            }
        }

        return ro.toString();
    }

    private static String buildClaimSql(TypeConfig type) {
        return "update BO_EU_FKBXDR set ZDFLAG=?, UPDATEDATE=sysdate where CREATEUSER=? and CREATEDATE<=sysdate"
                + " and ((ZDFLAG is null or (ZDFLAG<>'是' and ZDFLAG not like '处理中%'))"
                + " or (ZDFLAG like '处理中%' and (UPDATEDATE is null or UPDATEDATE < sysdate - 30/1440)))"
                + " and " + type.typeConditionSql();
    }

    private static String buildFetchClaimedSql(TypeConfig type) {
        return "select ID,FKDW,SKDWNM,SKDWZH,HTDH,JSFS,CREATEUSER,HSBM,YT,YWLX,XMMC,MONEY,MEMO,YWZL,YWZL_HK"
                + " from BO_EU_FKBXDR where CREATEUSER=? and ZDFLAG=? and CREATEDATE<=sysdate and "
                + type.typeConditionSql() + " order by CREATEDATE, ID";
    }

    private static String buildFinishSql(TypeConfig type) {
        return "update BO_EU_FKBXDR set ZDFLAG='是', ISVISIBLE='否', UPDATEDATE=sysdate"
                + " where CREATEUSER=? and ZDFLAG=? and CREATEDATE<=sysdate and " + type.typeConditionSql();
    }

    private static String buildHideDoneSql(TypeConfig type) {
        return "update BO_EU_FKBXDR set ISVISIBLE='否' where CREATEUSER=?"
                + " and nvl(ISVISIBLE,'~')<>'否' and ZDFLAG='是' and CREATEDATE<=sysdate and "
                + type.typeConditionSql();
    }

    /**
     * 续租当前占位（刷新UPDATEDATE）并校验占位行数未变化；行数不一致说明占位已过期被回收或被其他请求抢占。
     */
    private static void renewClaim(String token, String uid, TypeConfig type, int expectedCount) throws BizException {
        int renewed = DBSql.update("update BO_EU_FKBXDR set UPDATEDATE=sysdate where CREATEUSER=? and ZDFLAG=? and "
                + type.typeConditionSql(), new Object[]{uid, token, type.fkTypeName, type.bxTypeName});
        if (renewed != expectedCount) {
            throw new BizException("待办数据占位已失效（预期" + expectedCount + "条，实际" + renewed
                    + "条），本次制单已撤销，请刷新后重试");
        }
    }

    private static void safeReleaseClaim(String token, String uid) {
        if (token == null) {
            return;
        }
        try {
            DBSql.update("update BO_EU_FKBXDR set ZDFLAG=null, UPDATEDATE=sysdate where CREATEUSER=? and ZDFLAG=?",
                    new Object[]{uid, token});
        } catch (Exception ignore) {
            // 释放失败不能覆盖原始业务错误，过期占位可由下次提交的30分钟超时规则回收。
        }
    }

    private static void compensateCreated(List<String> createdProcIds, String uid) {
        for (int i = createdProcIds.size() - 1; i >= 0; i--) {
            String procId = createdProcIds.get(i);
            try {
                SDK.getBOAPI().removeByBindId("BO_TJ_YC_BX_S", procId);
            } catch (Exception ignore) {
            }
            try {
                SDK.getBOAPI().removeByBindId("BO_TJ_YC_FK_S", procId);
            } catch (Exception ignore) {
            }
            try {
                SDK.getBOAPI().removeByBindId("BO_TJ_YC_FKBX_M", procId);
            } catch (Exception ignore) {
            }
            try {
                SDK.getProcessAPI().deleteById(procId, uid);
            } catch (Exception ignore) {
            }
        }
    }

    private static ParsedRow parseRow(RowMap row, int rowNo, TypeConfig type) throws BizException {
        ParsedRow pr = new ParsedRow();
        pr.rowNo = rowNo;
        pr.fkdw = required(row, "FKDW", "付款单位", rowNo);
        pr.skdwnm = required(row, "SKDWNM", "收款单位名称", rowNo);
        pr.skdwzh = required(row, "SKDWZH", "收款单位银行账户", rowNo);
        pr.htdh = required(row, "HTDH", "合同编号", rowNo);
        pr.jsfs = required(row, "JSFS", "结算方式", rowNo);
        pr.createUser = required(row, "CREATEUSER", "创建人", rowNo);
        pr.ywlx = required(row, "YWLX", "项目类型", rowNo);
        pr.xmmc = required(row, "XMMC", "项目名称", rowNo);
        pr.memo = trimToEmpty(row.getString("MEMO"));

        boolean fk = type.isFk(row);
        boolean bx = type.isBx(row);
        if (!fk && !bx) {
            throw new BizException("第" + rowNo + "条数据的业务类型与制单类型不匹配（仅支持"
                    + type.fkTypeName + "/" + type.bxTypeName + "）");
        }
        pr.isFk = fk;
        pr.isBx = bx;
        if (fk) {
            pr.yt = required(row, "YT", "付款用途", rowNo);
        }
        if (bx) {
            pr.hsbm = required(row, "HSBM", "核算部门", rowNo);
        }

        Object rawMoney = row.get("MONEY");
        String moneyStr = rawMoney == null ? "" : trimToEmpty(row.getString("MONEY"));
        if (moneyStr.isEmpty()) {
            throw new BizException("第" + rowNo + "条明细金额为空");
        }
        try {
            pr.amount = new BigDecimal(moneyStr);
        } catch (NumberFormatException e) {
            throw new BizException("第" + rowNo + "条明细金额格式不正确：" + moneyStr);
        }
        if (pr.amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new BizException("第" + rowNo + "条明细金额必须大于0：" + moneyStr);
        }
        return pr;
    }

    private static String required(RowMap row, String field, String label, int rowNo) throws BizException {
        String value = trimToEmpty(row.getString(field));
        if (value.isEmpty()) {
            throw new BizException("第" + rowNo + "条数据缺少必填字段：" + label + "(" + field + ")");
        }
        return value;
    }

    private static Map<String, HeadArchive> loadHeadArchives(Set<String> fkdwValues) throws BizException {
        Map<String, HeadArchive> map = new HashMap<String, HeadArchive>();
        for (String fkdw : fkdwValues) {
            List<RowMap> legalRows = DBSql.getMaps(SQL_LEGAL_BY_FKDW, new Object[]{fkdw});
            Set<String> legalPks = distinctValues(legalRows, "UNIFIED_CD");
            if (legalPks.isEmpty()) {
                throw new BizException("付款单位在法人档案中不存在：" + fkdw);
            }
            if (legalPks.size() > 1) {
                throw new BizException("付款单位在法人档案中存在多条记录，请先清理重复档案：" + fkdw);
            }
            String fkdwPk = legalPks.iterator().next();

            List<RowMap> acctRows = DBSql.getMaps(SQL_DEFAULT_ACCOUNT, new Object[]{fkdw});
            Set<String> acctNos = distinctValues(acctRows, "ACCTNO");
            if (acctNos.isEmpty()) {
                throw new BizException("付款单位默认银行账户不存在：" + fkdw);
            }
            if (acctNos.size() > 1) {
                throw new BizException("付款单位存在多个默认银行账户，请先清理：" + fkdw);
            }

            BPMDeptUtils.DeptLookupResult groupRoot = BPMDeptUtils.findGroupRootResultByFrdw(fkdw);
            if (!groupRoot.isFound()) {
                throw new BizException(groupRoot.getErrorMessage());
            }
            RowMap hsbm = groupRoot.getRow();
            HeadArchive ha = new HeadArchive();
            ha.fkdwPk = fkdwPk;
            ha.fkdwAcct = acctNos.iterator().next();
            ha.hsbmName = hsbm.getString("DEPARTMENTNAME");
            ha.hsbmPk = hsbm.getString("ID");
            map.put(fkdw, ha);
        }
        return map;
    }

    private static Map<String, RowMap> loadContracts(Set<String> htdhValues) throws BizException {
        Map<String, RowMap> map = new HashMap<String, RowMap>();
        for (String htdh : htdhValues) {
            RowMap rmHt = DBSql.getMap(SQL_CONTRACT, new Object[]{htdh});
            if (rmHt == null) {
                throw new BizException("合同不存在：" + htdh);
            }
            if (isBlank(rmHt.getString("ID"))) {
                throw new BizException("合同信息不完整（缺少合同ID）：" + htdh);
            }
            map.put(htdh, rmHt);
        }
        return map;
    }

    private static Map<String, SupplierInfo> loadSuppliers(Set<String> supplierKeys) throws BizException {
        Map<String, SupplierInfo> map = new HashMap<String, SupplierInfo>();
        for (String key : supplierKeys) {
            int sep = key.indexOf('\u0001');
            String skdwnm = key.substring(0, sep);
            String skdwzh = key.substring(sep + 1);
            List<RowMap> rows = DBSql.getMaps(SQL_SUPPLIER_BY_ACCOUNT, new Object[]{skdwnm, skdwzh});
            if (rows == null || rows.isEmpty()) {
                List<RowMap> cntRows = DBSql.getMaps(SQL_SUPPLIER_COUNT, new Object[]{skdwnm});
                int cnt = 0;
                if (cntRows != null && !cntRows.isEmpty()) {
                    try {
                        cnt = Integer.parseInt(trimToEmpty(cntRows.get(0).getString("CNT")));
                    } catch (NumberFormatException ignore) {
                        cnt = 0;
                    }
                }
                if (cnt > 0) {
                    throw new BizException("客商银行账户错误：客商[" + skdwnm + "]不存在账户[" + skdwzh + "]");
                }
                throw new BizException("客商供应商不存在：" + skdwnm);
            }
            Set<String> unifiedCds = new HashSet<String>();
            for (RowMap row : rows) {
                if (!skdwzh.equals(trimToEmpty(row.getString("GYSACCTNO")))) {
                    throw new BizException("客商银行账户错误：客商[" + skdwnm + "]账户[" + skdwzh + "]不匹配");
                }
                String cd = trimToEmpty(row.getString("UNIFIED_CD"));
                if (!cd.isEmpty()) {
                    unifiedCds.add(cd);
                }
            }
            if (unifiedCds.isEmpty()) {
                throw new BizException("客商供应商档案缺少统一社会信用代码/客商PK：" + skdwnm);
            }
            if (unifiedCds.size() > 1) {
                throw new BizException("客商档案存在多条重名同账户记录，无法确定唯一客商PK："
                        + skdwnm + "/" + skdwzh);
            }
            SupplierInfo info = new SupplierInfo();
            info.unifiedCd = unifiedCds.iterator().next();
            map.put(key, info);
        }
        return map;
    }

    private static Map<String, String> loadArchiveLookup(String label, String sqlTemplate, Set<String> values)
            throws BizException {
        Map<String, String> result = new HashMap<String, String>();
        if (values.isEmpty()) {
            return result;
        }
        List<String> all = new ArrayList<String>(values);
        Map<String, Set<String>> foundPks = new HashMap<String, Set<String>>();
        for (int start = 0; start < all.size(); start += LOOKUP_CHUNK_SIZE) {
            int end = Math.min(all.size(), start + LOOKUP_CHUNK_SIZE);
            List<String> chunk = all.subList(start, end);
            StringBuilder placeholders = new StringBuilder();
            Object[] params = new Object[chunk.size()];
            for (int i = 0; i < chunk.size(); i++) {
                if (i > 0) {
                    placeholders.append(',');
                }
                placeholders.append('?');
                params[i] = chunk.get(i);
            }
            String sql = String.format(sqlTemplate, placeholders.toString());
            List<RowMap> rows = DBSql.getMaps(sql, params);
            if (rows == null) {
                continue;
            }
            for (RowMap row : rows) {
                String name = trimToEmpty(row.getString("NAME"));
                String pk = trimToEmpty(row.getString("PK"));
                if (name.isEmpty() || pk.isEmpty()) {
                    continue;
                }
                Set<String> pks = foundPks.get(name);
                if (pks == null) {
                    pks = new HashSet<String>();
                    foundPks.put(name, pks);
                }
                pks.add(pk);
            }
        }
        for (String value : all) {
            Set<String> pks = foundPks.get(value);
            if (pks == null) {
                throw new BizException(label + "在档案中不存在：" + value);
            }
            if (pks.size() > 1) {
                throw new BizException(label + "存在多条重名档案，无法确定唯一PK：" + value);
            }
            result.put(value, pks.iterator().next());
        }
        return result;
    }

    private static Map<String, RowMap> loadHsbmDepts(List<ParsedRow> parsedRows,
                                                     Map<String, HeadArchive> headArchives) throws BizException {
        Map<String, RowMap> map = new HashMap<String, RowMap>();
        for (ParsedRow pr : parsedRows) {
            if (!pr.isBx) {
                continue;
            }
            String fkdwPk = headArchives.get(pr.fkdw).fkdwPk;
            String key = fkdwPk + "\u0001" + pr.hsbm;
            if (map.containsKey(key)) {
                continue;
            }
            BPMDeptUtils.DeptLookupResult deptResult = BPMDeptUtils.findDeptResultByFrdw(pr.fkdw, pr.hsbm);
            if (!deptResult.isFound()) {
                throw new BizException("第" + pr.rowNo + "条报销明细核算部门校验失败：" + deptResult.getErrorMessage());
            }
            map.put(key, deptResult.getRow());
        }
        return map;
    }

    private static Set<String> distinctValues(List<RowMap> rows, String column) {
        Set<String> out = new HashSet<String>();
        if (rows != null) {
            for (RowMap row : rows) {
                String v = trimToEmpty(row.getString(column));
                if (!v.isEmpty()) {
                    out.add(v);
                }
            }
        }
        return out;
    }

    private static boolean isBlank(String s) {
        return s == null || s.trim().isEmpty();
    }

    private static String trimToEmpty(String s) {
        return s == null ? "" : s.trim();
    }

    private static final class TypeConfig {
        final String zdType;
        final String fkTypeName;
        final String bxTypeName;
        final boolean useHkColumn;

        private TypeConfig(String zdType, String fkTypeName, String bxTypeName, boolean useHkColumn) {
            this.zdType = zdType;
            this.fkTypeName = fkTypeName;
            this.bxTypeName = bxTypeName;
            this.useHkColumn = useHkColumn;
        }

        static TypeConfig of(String zdType) throws BizException {
            if ("1".equals(zdType)) {
                return new TypeConfig("1", "付款", "收票", false);
            }
            if ("2".equals(zdType)) {
                return new TypeConfig("2", "还款", "退票", true);
            }
            throw new BizException("参数[zdType]不合法：仅支持1（付款/收票）或2（还款/退票）");
        }

        boolean isFk(RowMap row) {
            String v = useHkColumn ? row.getString("YWZL_HK") : row.getString("YWZL");
            return fkTypeName.equals(v);
        }

        boolean isBx(RowMap row) {
            String v = useHkColumn ? row.getString("YWZL_HK") : row.getString("YWZL");
            return bxTypeName.equals(v);
        }

        String typeConditionSql() {
            if (useHkColumn) {
                return "(ywzl_hk=? or ywzl_hk=?)";
            }
            return "(ywzl=? or ywzl=?)";
        }
    }

    private static final class BizException extends Exception {
        private static final long serialVersionUID = 1L;

        BizException(String message) {
            super(message);
        }
    }

    private static final class ParsedRow {
        int rowNo;
        String fkdw;
        String skdwnm;
        String skdwzh;
        String htdh;
        String jsfs;
        String createUser;
        String memo;
        String yt;
        String ywlx;
        String xmmc;
        String hsbm;
        boolean isFk;
        boolean isBx;
        BigDecimal amount;
    }

    private static final class HeadArchive {
        String fkdwPk;
        String fkdwAcct;
        String hsbmName;
        String hsbmPk;
    }

    private static final class SupplierInfo {
        String unifiedCd;
    }

    private static final class GroupData {
        String fkdw;
        String firstMemo;
        BO mainBo;
        List<BO> fks = new ArrayList<BO>();
        List<BO> bxs = new ArrayList<BO>();
        BigDecimal fkTotal = BigDecimal.ZERO; 
        BigDecimal bxTotal = BigDecimal.ZERO; 
    }
}
