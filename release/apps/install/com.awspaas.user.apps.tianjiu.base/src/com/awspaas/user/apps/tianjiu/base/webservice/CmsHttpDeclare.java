package com.awspaas.user.apps.tianjiu.base.webservice;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.formfile.model.delegate.FormFile;
import com.actionsoft.bpms.server.SSOUtil;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.HandlerType;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.server.bind.annotation.Param;
import com.actionsoft.bpms.server.fs.DCContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.actionsoft.sdk.local.api.cc.RDSAPI;
import com.awspaas.user.apps.tianjiu.base.util.tianjiuBaseConst;
import net.sf.json.JSONArray;
import net.sf.json.JSONObject;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collection;
import java.util.Date;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Controller(type = HandlerType.OPENAPI, apiName = "CmsApiForHttp", desc = "合约管理系统查询API")
public class CmsHttpDeclare {

    private static final int DEFAULT_PAGE_SIZE = 200;
    private static final int MAX_PAGE_SIZE = 500;
    private static final int IN_CHUNK_SIZE = 500;

    private static int parsePageIndex(String pageIndex) {
        try {
            int v = Integer.parseInt(pageIndex);
            return v < 1 ? 1 : v;
        } catch (Exception e) {
            return 1;
        }
    }

    private static int parsePageSize(String pageSize) {
        try {
            int v = Integer.parseInt(pageSize);
            if (v < 1) {
                return DEFAULT_PAGE_SIZE;
            }
            return v > MAX_PAGE_SIZE ? MAX_PAGE_SIZE : v;
        } catch (Exception e) {
            return DEFAULT_PAGE_SIZE;
        }
    }

    private static void addIfNotEmpty(Set<String> set, String value) {
        if (UtilString.isNotEmpty(value)) {
            set.add(value);
        }
    }

    /**
     * 追加 IN 条件（超过1000个值时按块拆分为 OR），使用 ? 占位符防止SQL注入
     */
    private static void appendInClause(StringBuilder sql, List<Object> params, String column, Collection<String> values) {
        List<String> list = new ArrayList<String>(values);
        if (list.isEmpty()) {
            return;
        }
        sql.append(" AND (");
        for (int start = 0; start < list.size(); start += IN_CHUNK_SIZE) {
            if (start > 0) {
                sql.append(" OR ");
            }
            int end = Math.min(list.size(), start + IN_CHUNK_SIZE);
            sql.append(column).append(" IN (");
            for (int i = start; i < end; i++) {
                if (i > start) {
                    sql.append(",");
                }
                sql.append("?");
                params.add(list.get(i));
            }
            sql.append(")");
        }
        sql.append(") ");
    }

    private static void appendDualInClause(StringBuilder sql, List<Object> params, String column1, String column2,
                                           Collection<String> values) {
        List<String> list = new ArrayList<String>(values);
        if (list.isEmpty()) {
            return;
        }
        sql.append(" AND (");
        for (int start = 0; start < list.size(); start += IN_CHUNK_SIZE) {
            if (start > 0) {
                sql.append(" OR ");
            }
            int end = Math.min(list.size(), start + IN_CHUNK_SIZE);
            sql.append("(").append(column1).append(" IN (");
            for (int i = start; i < end; i++) {
                if (i > start) {
                    sql.append(",");
                }
                sql.append("?");
                params.add(list.get(i));
            }
            sql.append(") OR ").append(column2).append(" IN (");
            for (int i = start; i < end; i++) {
                if (i > start) {
                    sql.append(",");
                }
                sql.append("?");
                params.add(list.get(i));
            }
            sql.append("))");
        }
        sql.append(") ");
    }

    private static List<String> splitValues(String value) {
        List<String> result = new ArrayList<String>();
        if (UtilString.isEmpty(value)) {
            return result;
        }
        String[] arr = value.split(",");
        for (String s : arr) {
            if (s != null && s.trim().length() > 0) {
                result.add(s.trim());
            }
        }
        return result;
    }

    /**
     * 供应商信息查询接口
     *
     * @param start_date 开始时间
     * @param end_date   结束时间
     * @return
     */
    @Mapping(value = "CmsApiForHttp.getSupplierData")
    public String getSupplierData(@Param(value = "start_date", desc = "开始时间", required = false) String start_date,
                                  @Param(value = "end_date", desc = "结束时间", required = false) String end_date,
                                  @Param(value = "pageIndex", desc = "页码(从1开始)", required = false) String pageIndex,
                                  @Param(value = "pageSize", desc = "每页条数(最大500)", required = false) String pageSize) {
        JSONObject jsonObj = new JSONObject();
        JSONArray jsonArr = new JSONArray();
        JSONObject rtnJsonObj = new JSONObject();
        String str = "select ID,field0012,field0013,field0014,field0015,field0016,field0017,field0018,field0019,field0020,field0021,field0022,field0023,field0024,field0025,field0026,field0027,field0028,field0029,field0040 from formmain_9753 ";
        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
        try {
            RDSAPI rds = SDK.getCCAPI().getRDSAPI(tianjiuBaseConst.OARDSAPIID);

            if (UtilString.isEmpty(start_date) || UtilString.isEmpty(end_date)) {
                // 避免日期为空时全表扫描
                return "{\"result\":{},\"issuccess\":false,\"msg\":\"输入参数设置错误!\"}";
            }
            if (sdf.parse(end_date).before(sdf.parse(start_date))) {
                return "{\"result\":{},\"issuccess\":false,\"msg\":\"输入参数设置错误!\"}";
            }

            int pi = parsePageIndex(pageIndex);
            int ps = parsePageSize(pageSize);
            int offset = (pi - 1) * ps;

            String baseSql = str + "where start_date >= CONVERT(datetime,?,20) and start_date <= CONVERT(datetime,?,20)";
            String pagedSql = "select * from (select t.*, ROW_NUMBER() OVER (ORDER BY t.ID) as RN from (" + baseSql
                    + ") t) p where p.RN > ? and p.RN <= ?";
            List<RowMap> lsData = rds.getMaps(pagedSql, new Object[]{start_date, end_date, offset, offset + ps});

            if (lsData != null) {
                for (int i = 0; i < lsData.size(); i++) {
                    RowMap rm = lsData.get(i);
                    if (rm == null) {
                        continue;
                    }
                    jsonObj = new JSONObject();
                    jsonObj.put("pk_supplier", rm.getString("ID")); // 供应商主键
                    jsonObj.put("supplier_professional_category", rm.getString("field0012")); // 供应商专业类别
                    jsonObj.put("company_name", rm.getString("field0013")); // 单位名称
                    jsonObj.put("legal_representative", rm.getString("field0014")); // 法定代表人
                    jsonObj.put("registered_address", rm.getString("field0015")); // 注册地址
                    jsonObj.put("registered_capital", rm.getString("field0016")); // 注册资本金
                    jsonObj.put("qualification_level", rm.getString("field0017")); // 资质等级
                    jsonObj.put("bank_deposit", rm.getString("field0018")); // 开户银行
                    jsonObj.put("account_number", rm.getString("field0019")); // 账号
                    jsonObj.put("business_scope", rm.getString("field0020")); // 经营范围
                    jsonObj.put("total_employees", rm.getString("field0021")); // 员工总人数
                    jsonObj.put("senior_management", rm.getString("field0022")); // 高层管理人员
                    jsonObj.put("supervisory_engineering_staff", rm.getString("field0023")); // 技术管理人员
                    jsonObj.put("project_manager", rm.getString("field0024")); // 项目经理
                    jsonObj.put("contact_name", rm.getString("field0025")); // 联系人姓名
                    jsonObj.put("mobile", rm.getString("field0026")); // 手机号
                    jsonObj.put("telephone", rm.getString("field0027")); // 固定电话
                    jsonObj.put("business_address", rm.getString("field0028")); // 经营地址
                    jsonObj.put("website", rm.getString("field0029")); // 网址
                    jsonObj.put("unified_social_credit_code", rm.getString("field0040")); // 统一社会信用代码
                    jsonArr.add(jsonObj);
                }
            }
            rtnJsonObj.put("result", jsonArr);
            rtnJsonObj.put("issuccess", "true");
            rtnJsonObj.put("msg", "信息查询成功!");
        } catch (Exception ex) {
            return "{\"result\":{},\"issuccess\":false,\"msg\":\"信息查询失败!" + ex.getMessage() + "\"}";
        }

        JSONObject jsonObject = JSONObject.fromObject(rtnJsonObj);
        return jsonObject.toString();
    }

    /**
     * 合同信息查询接口
     *
     * @param contractno       合同编号
     * @param contract_type    合同分类
     * @param ifmoney          有无金额
     * @param payment_received 收付款
     * @param approval_status  合同审批状态
     * @param start_date       开始时间
     * @param end_date         结束时间
     * @return
     */
    @Mapping(value = "CmsApiForHttp.getContractInfo")
    public String getContractInfo(@Param(value = "contractno", desc = "合同编号", required = false) String contractno,
                                  @Param(value = "contract_type", desc = "合同分类", required = false) String contract_type,
                                  @Param(value = "ifmoney", desc = "有无金额", required = false) String ifmoney,
                                  @Param(value = "payment_received", desc = "收付款", required = false) String payment_received,
                                  @Param(value = "approval_status", desc = "合同审批状态", required = false) String approval_status,
                                  @Param(value = "start_date", desc = "开始时间", required = false) String start_date,
                                  @Param(value = "end_date", desc = "结束时间", required = false) String end_date,
                                  @Param(value = "pageIndex", desc = "页码(从1开始)", required = false) String pageIndex,
                                  @Param(value = "pageSize", desc = "每页条数(最大500)", required = false) String pageSize) {
        JSONObject jsonObj = new JSONObject();
        JSONArray jsonArr = new JSONArray();
        JSONObject jsParties = new JSONObject();
        JSONArray jsonPartArr = new JSONArray();
        JSONObject rtnJsonObj = new JSONObject();
        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");

        String str = "SELECT m.CONTRACTNO,m.USERID,TO_CHAR(m.APPLYDATE,'YYYY-MM-DD') AS APPLYDATE,m.HTFL,m.PROCESSDEFID,m.CONTRACTNAME,"
                + "m.IFMONEY,m.SHOUORFU,m.AMOUNT,m.PAYTYPE,m.FYZFDWMC,m.FYZFBMMC,m.JBRID,m.HTFS,m.YNLX,m.MEMO,"
                + "m.YSCDDW,m.YSCDBM,m.COST_BEARING_COMPANY_NM,TO_CHAR(m.BEGINDATE,'YYYY-MM-DD') AS BEGINDATE,"
                + "TO_CHAR(m.ENDDATE,'YYYY-MM-DD') AS ENDDATE,m.KEYWORD,m.PRO_NAME_1,m.PRO_NAME_2,m.PRO_NAME2_ID,m.PRO_NAME_3,"
                + "m.SSGS,m.SSYWTD,m.SSYXRY,m.LYQY,m.LYQYDS,m.LYQYQX,m.QYJJE,m.FQYJJE,m.JSBL,m.GQBL,m.BINDID "
                + "FROM BO_EU_HT_MAIN m WHERE m.IFLAST = '1'";
        try {
            List<Object> params = new ArrayList<Object>();
            // 合同编号
            if (!UtilString.isEmpty(contractno)) {
                List<String> values = splitValues(contractno);
                if (values.isEmpty()) {
                    return "{\"result\":{},\"issuccess\":false,\"msg\":\"输入参数设置错误!\"}";
                }
                StringBuilder sbIn = new StringBuilder();
                appendInClause(sbIn, params, "m.CONTRACTNO", values);
                str = str + sbIn.toString();
            }

            // 合同分类
            if (!UtilString.isEmpty(contract_type)) {
                List<String> values = splitValues(contract_type);
                if (values.isEmpty()) {
                    return "{\"result\":{},\"issuccess\":false,\"msg\":\"输入参数设置错误!\"}";
                }
                StringBuilder sbIn = new StringBuilder();
                appendInClause(sbIn, params, "m.PROCESSDEFID", values);
                str = str + sbIn.toString();
            }

            // 有无金额
            if (!UtilString.isEmpty(ifmoney)) {
                str = str + " AND m.IFMONEY = ?";
                params.add(ifmoney);
            }

            // 收付款
            if (!UtilString.isEmpty(payment_received)) {
                str = str + " AND m.SHOUORFU = ?";
                params.add(payment_received);
            }

            // 开始时间、结束时间
            if (!UtilString.isEmpty(start_date) && !UtilString.isEmpty(end_date)) {
                if (sdf.parse(end_date).before(sdf.parse(start_date))) {
                    return "{\"result\":{},\"issuccess\":false,\"msg\":\"输入参数设置错误!\"}";
                }
                str = str + " AND m.APPLYDATE >= TO_DATE(?, 'YYYY-MM-DD HH24:mi:ss')";
                params.add(start_date);
                str = str + " AND m.APPLYDATE <= TO_DATE(?, 'YYYY-MM-DD HH24:mi:ss')";
                params.add(end_date);
            } else if (!UtilString.isEmpty(start_date) && UtilString.isEmpty(end_date)) {
                return "{\"result\":{},\"issuccess\":false,\"msg\":\"输入参数设置错误!\"}";
            } else if (UtilString.isEmpty(start_date) && !UtilString.isEmpty(end_date)) {
                return "{\"result\":{},\"issuccess\":false,\"msg\":\"输入参数设置错误!\"}";
            }

            // 合同审批状态（在SQL中先过滤，保证分页结果完整）
            if (!UtilString.isEmpty(approval_status)) {
                String statusExpr = "NVL((SELECT MAX(t.STATUS) FROM BO_EU_HTTZ_MAIN t WHERE t.HTDLBINDID = m.BINDID), '')";
                if ("1".equals(approval_status)) {
                    str = str + " AND " + statusExpr + " = ''";
                } else if ("3".equals(approval_status)) {
                    str = str + " AND " + statusExpr + " = '10'";
                } else if ("2".equals(approval_status)) {
                    str = str + " AND " + statusExpr + " NOT IN ('', '10')";
                } else {
                    rtnJsonObj.put("result", jsonArr);
                    rtnJsonObj.put("issuccess", "true");
                    rtnJsonObj.put("msg", "信息查询成功!");
                    return JSONObject.fromObject(rtnJsonObj).toString();
                }
            }

            int pi = parsePageIndex(pageIndex);
            int ps = parsePageSize(pageSize);
            int offset = (pi - 1) * ps;
            int maxRow = offset + ps;
            String pagedSql = "SELECT * FROM (SELECT t.*, ROWNUM AS RN FROM (" + str
                    + " ORDER BY m.CONTRACTNO, m.BINDID) t WHERE ROWNUM <= ?) WHERE RN > ?";
            List<Object> queryParams = new ArrayList<Object>(params);
            queryParams.add(maxRow);
            queryParams.add(offset);
            List<RowMap> lsData = DBSql.getMaps(pagedSql, queryParams.toArray());

            if (lsData != null && !lsData.isEmpty()) {
                // 批量收集关联主键，消除逐行查询(N+1)
                Set<String> depIds = new LinkedHashSet<String>();
                Set<String> xmIds = new LinkedHashSet<String>();
                Set<String> bindIds = new LinkedHashSet<String>();
                for (RowMap rm : lsData) {
                    if (rm == null) {
                        continue;
                    }
                    addIfNotEmpty(depIds, rm.getString("FYZFDWMC"));
                    addIfNotEmpty(depIds, rm.getString("FYZFBMMC"));
                    addIfNotEmpty(depIds, rm.getString("YSCDDW"));
                    addIfNotEmpty(depIds, rm.getString("YSCDBM"));
                    addIfNotEmpty(depIds, rm.getString("COST_BEARING_COMPANY_NM"));
                    addIfNotEmpty(depIds, rm.getString("SSGS"));
                    addIfNotEmpty(depIds, rm.getString("SSYWTD"));
                    addIfNotEmpty(xmIds, rm.getString("PRO_NAME_1"));
                    addIfNotEmpty(xmIds, rm.getString("PRO_NAME_3"));
                    addIfNotEmpty(bindIds, rm.getString("BINDID"));
                }

                Map<String, String> depNameMap = new LinkedHashMap<String, String>();
                if (!depIds.isEmpty()) {
                    StringBuilder sqlDep = new StringBuilder("SELECT ID, DEPARTMENTNAME FROM ORGDEPARTMENT WHERE 1=1");
                    List<Object> depParams = new ArrayList<Object>();
                    appendInClause(sqlDep, depParams, "ID", depIds);
                    List<RowMap> lsDep = DBSql.getMaps(sqlDep.toString(), depParams.toArray());
                    if (lsDep != null) {
                        for (RowMap rm : lsDep) {
                            depNameMap.put(rm.getString("ID"), rm.getString("DEPARTMENTNAME"));
                        }
                    }
                }

                Map<String, String> xmNameMap = new LinkedHashMap<String, String>();
                if (!xmIds.isEmpty()) {
                    StringBuilder sqlXm = new StringBuilder("SELECT XMID, XMNAME FROM BO_EU_HT_XM WHERE 1=1");
                    List<Object> xmParams = new ArrayList<Object>();
                    appendInClause(sqlXm, xmParams, "XMID", xmIds);
                    List<RowMap> lsXm = DBSql.getMaps(sqlXm.toString(), xmParams.toArray());
                    if (lsXm != null) {
                        for (RowMap rm : lsXm) {
                            xmNameMap.put(rm.getString("XMID"), rm.getString("XMNAME"));
                        }
                    }
                }

                Map<String, String> statusMap = new LinkedHashMap<String, String>();
                if (!bindIds.isEmpty()) {
                    StringBuilder sqlTz = new StringBuilder(
                            "SELECT HTDLBINDID, STATUS FROM BO_EU_HTTZ_MAIN WHERE 1=1");
                    List<Object> tzParams = new ArrayList<Object>();
                    appendInClause(sqlTz, tzParams, "HTDLBINDID", bindIds);
                    List<RowMap> lsTz = DBSql.getMaps(sqlTz.toString(), tzParams.toArray());
                    if (lsTz != null) {
                        for (RowMap rm : lsTz) {
                            String bindId = rm.getString("HTDLBINDID");
                            String status = rm.getString("STATUS");
                            if (!statusMap.containsKey(bindId)) {
                                statusMap.put(bindId, status);
                            } else if ("10".equals(status)) {
                                statusMap.put(bindId, status);
                            }
                        }
                    }
                }

                Map<String, List<RowMap>> partiesMap = new LinkedHashMap<String, List<RowMap>>();
                if (!bindIds.isEmpty()) {
                    StringBuilder sqlPart = new StringBuilder(
                            "SELECT BINDID, ID, MAIN_NAME, HTDFLX, CUSTNAME, CORPORATION, SOCIALCODE, BANK, BANK_ACCOUNT "
                                    + "FROM BO_EU_CONTRACT_CUST_INFO WHERE 1=1");
                    List<Object> partParams = new ArrayList<Object>();
                    appendInClause(sqlPart, partParams, "BINDID", bindIds);
                    List<RowMap> lsPartData = DBSql.getMaps(sqlPart.toString(), partParams.toArray());
                    if (lsPartData != null) {
                        for (RowMap rm : lsPartData) {
                            String bindId = rm.getString("BINDID");
                            List<RowMap> list = partiesMap.get(bindId);
                            if (list == null) {
                                list = new ArrayList<RowMap>();
                                partiesMap.put(bindId, list);
                            }
                            list.add(rm);
                        }
                    }
                }

                for (int i = 0; i < lsData.size(); i++) {
                    RowMap rmHt = lsData.get(i);
                    if (rmHt == null) {
                        continue;
                    }
                    jsonObj = new JSONObject();
                    jsonObj.put("bindid", rmHt.getString("BINDID")); // 合同记录主键
                    jsonObj.put("contractno", rmHt.getString("CONTRACTNO")); // 合同编号
                    jsonObj.put("applicant", rmHt.getString("USERID")); // 申请人
                    jsonObj.put("application_date", rmHt.getString("APPLYDATE")); // 申请日期
                    jsonObj.put("contract_type", rmHt.getString("PROCESSDEFID")); // 合同分类
                    jsonObj.put("contract_type_name", rmHt.getString("HTFL")); // 合同分类名称
                    jsonObj.put("contract_name", rmHt.getString("CONTRACTNAME")); // 合同名称
                    jsonObj.put("ifmoney", rmHt.getString("IFMONEY")); // 有无金额
                    jsonObj.put("payment_received", rmHt.getString("SHOUORFU")); // 收付款
                    jsonObj.put("amount", rmHt.getString("AMOUNT")); // 合同总金额(元)
                    jsonObj.put("settlement_method", rmHt.getString("PAYTYPE")); // 结算方式
                    String strFyzfdw = rmHt.getString("FYZFDWMC");
                    jsonObj.put("pk_review_group", strFyzfdw); // 合同审核集团主键
                    jsonObj.put("review_group", depNameMap.get(strFyzfdw)); // 合同审核集团
                    String strFyzfbm = rmHt.getString("FYZFBMMC");
                    jsonObj.put("pk_review_department", strFyzfbm); // 合同审核部门主键
                    jsonObj.put("review_department", depNameMap.get(strFyzfbm)); // 合同审核部门
                    jsonObj.put("operator", rmHt.getString("JBRID")); // 经办人
                    jsonObj.put("contract_copies", rmHt.getString("HTFS")); // 合同份数
                    jsonObj.put("seal_type", rmHt.getString("YNLX")); // 合同用印类型
                    jsonObj.put("comments", rmHt.getString("MEMO")); // 备注
                    String yscddw = rmHt.getString("YSCDDW");
                    jsonObj.put("pk_budget_unit", yscddw); // 预算承担单位主键
                    jsonObj.put("budget_unit", depNameMap.get(yscddw)); // 预算承担单位
                    String yscdbm = rmHt.getString("YSCDBM");
                    jsonObj.put("pk_budget_department", yscdbm); // 预算承担部门主键
                    jsonObj.put("budget_department", depNameMap.get(yscdbm)); // 预算承担部门
                    String costGroup = rmHt.getString("COST_BEARING_COMPANY_NM");
                    jsonObj.put("pk_cost_group", costGroup); // 收/付款单位主键
                    jsonObj.put("cost_group", depNameMap.get(costGroup)); // 收/付款单位
                    jsonObj.put("effective_start", rmHt.getString("BEGINDATE")); // 协议有效起始日
                    jsonObj.put("effective_end", rmHt.getString("ENDDATE")); // 协议有效截止日
                    jsonObj.put("key_clauses", rmHt.getString("KEYWORD")); // 关键条款
                    String pro1 = rmHt.getString("PRO_NAME_1");
                    jsonObj.put("pk_project_level1_name", pro1); // 项目名称(一级)主键
                    jsonObj.put("project_level1_name", xmNameMap.get(pro1)); // 项目名称(一级)
                    jsonObj.put("pk_project_level2_name", rmHt.getString("PRO_NAME2_ID")); // 项目名称(二级)主键
                    jsonObj.put("project_level2_name", rmHt.getString("PRO_NAME_2")); // 项目名称(二级)
                    String pro3 = rmHt.getString("PRO_NAME_3");
                    jsonObj.put("pk_project_level3_name", pro3); // 项目名称(三级)主键
                    jsonObj.put("project_level3_name", xmNameMap.get(pro3)); // 项目名称(三级)
                    String ssgs = rmHt.getString("SSGS");
                    jsonObj.put("pk_performance_company", ssgs); // 业绩所属公司主键
                    jsonObj.put("performance_company", depNameMap.get(ssgs)); // 业绩所属公司
                    String ssywtd = rmHt.getString("SSYWTD");
                    jsonObj.put("pk_business_team", ssywtd); // 所属业务团队主键
                    jsonObj.put("business_team", depNameMap.get(ssywtd)); // 所属业务团队
                    jsonObj.put("business_personnel", rmHt.getString("SSYXRY")); // 所属业务人员
                    jsonObj.put("associated_province", rmHt.getString("LYQY")); // 联营区域(省)
                    jsonObj.put("associated_city", rmHt.getString("LYQYDS")); // 联营区域(市)
                    jsonObj.put("associated_county", rmHt.getString("LYQYQX")); // 联营区域(县)
                    jsonObj.put("platform_service_cost", rmHt.getString("QYJJE")); // 平台服务费
                    jsonObj.put("nonequity_operating_expenses", rmHt.getString("FQYJJE")); // 非权益金类运营费
                    jsonObj.put("settlement_proportion", rmHt.getString("JSBL")); // 服务费结算比例
                    jsonObj.put("equity_ratio", rmHt.getString("GQBL")); // 股权协议-股权比例
                    String strStatus = statusMap.get(rmHt.getString("BINDID"));
                    String tmpStatus = "";
                    if (UtilString.isEmpty(strStatus)) {
                        jsonObj.put("approval_status", "1"); // 合同审批状态
                        tmpStatus = "1";
                    } else if (("10").equals(strStatus)) {
                        jsonObj.put("approval_status", "3"); // 合同审批状态
                        tmpStatus = "3";
                    } else {
                        jsonObj.put("approval_status", "2"); // 合同审批状态
                        tmpStatus = "2";
                    }

                    jsonPartArr = new JSONArray();
                    List<RowMap> lsPartData = partiesMap.get(rmHt.getString("BINDID"));
                    if (lsPartData != null) {
                        for (int j = 0; j < lsPartData.size(); j++) {
                            RowMap rmParty = lsPartData.get(j);
                            jsParties = new JSONObject();
                            jsParties.put("pk_contract_party", rmParty.getString("ID")); // 合同方主键
                            jsParties.put("contract_party", rmParty.getString("MAIN_NAME")); // 合同方
                            jsParties.put("contract_party_type", rmParty.getString("HTDFLX")); // 合同方类型
                            jsParties.put("contract_party_name", rmParty.getString("CUSTNAME")); // 单位名称或个人
                            jsParties.put("legal_person_name", rmParty.getString("CORPORATION")); // 法人姓名
                            jsParties.put("unified_social_credit_code", rmParty.getString("SOCIALCODE")); // 统一社会信用代码
                            jsParties.put("bank_deposit", rmParty.getString("BANK")); // 开户行
                            jsParties.put("account_number", rmParty.getString("BANK_ACCOUNT")); // 银行账号
                            jsonPartArr.add(jsParties);
                        }
                    }
                    jsonObj.put("contract_party_info", jsonPartArr); // 合同方信息列表

                    // 合同审批状态（SQL已过滤，这里保留二次校验）
                    if (!UtilString.isEmpty(approval_status)) {
                        if (tmpStatus.equals(approval_status)) {
                            jsonArr.add(jsonObj);
                        }
                    } else {
                        jsonArr.add(jsonObj);
                    }
                }
            }
            rtnJsonObj.put("result", jsonArr);
            rtnJsonObj.put("issuccess", "true");
            rtnJsonObj.put("msg", "信息查询成功!");
        } catch (Exception ex) {
            return "{\"result\":{},\"issuccess\":false,\"msg\":\"信息查询失败!" + ex.getMessage() + "\"}";
        }
        JSONObject jsonObject = JSONObject.fromObject(rtnJsonObj);
        return jsonObject.toString();
    }

    /**
     * 下载合同附件
     *
     * @param account
     * @param ip
     * @param contractno
     * @return
     */
    @Mapping(value = "CmsApiForHttp.downloadAttachment")
    public String downloadAttachment(@Param(value = "account", required = true, desc = "账户名") String account,
                                     @Param(value = "ip", required = true, desc = "ip地址") String ip,
                                     @Param(value = "contractno", desc = "合同编号", required = true) String contractno,
                                     @Param(value = "version", desc = "版本号", required = true) String version) {
        JSONObject tmpJsonObj = new JSONObject();
        JSONObject rtnJsonObj = new JSONObject();
        SSOUtil ssoUtil = new SSOUtil();
        try {
            String sid = ssoUtil.registerClientSessionNoPassword(account, "cn", ip, "pc");
            List<BO> lsHttz = SDK.getBOAPI().query("BO_EU_HT_MAIN").addQuery("BINDID = ", version).addQuery("IFXN = ", "0")
                    .addQuery("CONTRACTNO = ", contractno).list();
            for (int i = 0; i < lsHttz.size(); ) {
                tmpJsonObj = new JSONObject();
                BO tmpBo = lsHttz.get(i);
                List<FormFile> lsFF = SDK.getBOAPI().getFiles(tmpBo.getId(), "FILES");
                FormFile iform = lsFF.get(0);
                DCContext dcc = SDK.getBOAPI().getFileDCContext(iform);

                dcc.setSession(UserContext.fromSessionId(sid));
                String idcPath = dcc.getDownloadURL();
                tmpJsonObj.put("filename", tmpBo.getString("FILES"));
                tmpJsonObj.put("url", tianjiuBaseConst.WEBSERVER + idcPath.substring(1));
                break;
            }
            rtnJsonObj.put("data", tmpJsonObj);
            rtnJsonObj.put("issuccess", "true");
            rtnJsonObj.put("msg", "信息查询成功!");
        } catch (Exception ex) {
            tmpJsonObj.put("filename", "");
            tmpJsonObj.put("url", "");
            rtnJsonObj.put("data", tmpJsonObj);
            rtnJsonObj.put("issuccess", "false");
            rtnJsonObj.put("msg", ex.getMessage());
        }
        JSONObject jsonObject = JSONObject.fromObject(rtnJsonObj);
        return jsonObject.toString();
    }

    /**
     * 支付状态返回接口
     *
     * @param bindid
     * @return
     */
    @Mapping(value = "CmsApiForHttp.setPaymentStatus")
    public String setPaymentStatus(
            @Param(value = "processinstid", required = true, desc = "流程实例ID") String processinstid,
            @Param(value = "paymentStatusCode", required = true, desc = "付款状态编码") String paymentStatusCode,
            @Param(value = "paymentStatusMessage", required = true, desc = "付款状态详细") String paymentStatusMessage) {
        JSONObject rtnJsonObj = new JSONObject();
        String previousStatus = null;
        boolean claimed = false;
        boolean adjustmentApplied = false;
        boolean taskCompleted = false;
        try {
            if (UtilString.isEmpty(processinstid)) {
                rtnJsonObj.put("issuccess", "false");
                rtnJsonObj.put("msg", "流程实例ID不能为空");
                return rtnJsonObj.toString();
            }
            // 仅取当前活动任务，并按固定顺序确定唯一任务，避免命中历史任务
            String sqlCurrentTask = "SELECT ID, ACTIVITYDEFID FROM WFC_TASK WHERE PROCESSINSTID=? "
                    + "AND CONTROLSTATE='active' AND TASKSTATE='1' ORDER BY BEGIN_TIME DESC, ID DESC";
            List<RowMap> lsTask = DBSql.getMaps(sqlCurrentTask, new Object[]{processinstid});
            String taskInstId = "";
            String activityDefId = "";
            if (lsTask != null && !lsTask.isEmpty()) {
                RowMap rmTask = lsTask.get(0);
                taskInstId = rmTask.getString("ID");
                activityDefId = rmTask.getString("ACTIVITYDEFID");
            }
            previousStatus = DBSql.getString(
                    "SELECT RETURNZT FROM BO_EU_PMT_APRV_BILL WHERE BINDID=?", new Object[]{processinstid});

            if (UtilString.isEmpty(taskInstId)) {
                // 幂等：同一状态重复回调且任务已流转，直接返回成功
                if (UtilString.isNotEmpty(paymentStatusCode) && paymentStatusCode.equals(previousStatus)) {
                    rtnJsonObj.put("issuccess", "true");
                    rtnJsonObj.put("msg", "支付状态已处理,无需重复提交!");
                    return rtnJsonObj.toString();
                }
                rtnJsonObj.put("issuccess", "false");
                rtnJsonObj.put("msg", "当前任务不在银企直连节点,不允许提交,请联系工作流引擎管理员确认");
                return rtnJsonObj.toString();
            }
            if (!tianjiuBaseConst.PAYMENT_ACTIVITYDEFID.equals(activityDefId)) {
                rtnJsonObj.put("issuccess", "false");
                rtnJsonObj.put("msg", "当前任务不在银企直连节点,不允许提交,请联系工作流引擎管理员确认");
                return rtnJsonObj.toString();
            }
            TaskInstance taskInstance = SDK.getTaskAPI().getInstanceById(taskInstId);
            if (taskInstance == null) {
                rtnJsonObj.put("issuccess", "false");
                rtnJsonObj.put("msg", "未找到该任务实例,不允许提交,请联系工作流引擎管理员确认");
                return rtnJsonObj.toString();
            }

            boolean alreadyProcessed = UtilString.isNotEmpty(paymentStatusCode)
                    && paymentStatusCode.equals(previousStatus);
            BigDecimal dgxTotalPay = null;
            String contractNo = null;
            // 金额校验与计算提前到 completeTask 之前，避免任务已完成但金额计算失败
            if ("4".equals(paymentStatusCode) && !alreadyProcessed) {
                String strSum = DBSql.getString(
                        "SELECT SUM(PMT_SHARE_AMT) FROM BO_EU_PMT_APRV_DETAIL WHERE BINDID=? GROUP BY BINDID",
                        new Object[]{processinstid});
                BO pmtBO = SDK.getBOAPI().getByProcess("BO_EU_PMT_APRV_BILL", processinstid);
                if (pmtBO == null) {
                    rtnJsonObj.put("issuccess", "false");
                    rtnJsonObj.put("msg", "未找到付款申请单数据,不允许提交");
                    return rtnJsonObj.toString();
                }
                contractNo = pmtBO.getString("CONTRACTNO");
                String tzTotalPay = DBSql.getString(
                        "SELECT TOTAL_PAY FROM BO_EU_HTTZ_MAIN WHERE IFLAST='1' AND CONTRACTNO=?",
                        new Object[]{contractNo});
                if (UtilString.isEmpty(strSum) || UtilString.isEmpty(tzTotalPay)) {
                    rtnJsonObj.put("issuccess", "false");
                    rtnJsonObj.put("msg", "付款明细金额或合同调整单付款金额为空,无法提交");
                    return rtnJsonObj.toString();
                }
                BigDecimal bgTotalPaymentAmount = new BigDecimal(strSum);
                BigDecimal bdTotalPay = new BigDecimal(tzTotalPay);
                dgxTotalPay = bdTotalPay.subtract(bgTotalPaymentAmount);
            }

            // 原子条件更新实现幂等：仅首次写入目标状态时返回受影响行数
            if (!alreadyProcessed && UtilString.isNotEmpty(paymentStatusCode)) {
                int updated = DBSql.update(
                        "UPDATE BO_EU_PMT_APRV_BILL SET RETURNZT=? WHERE BINDID=? AND (RETURNZT IS NULL OR RETURNZT<>?)",
                        new Object[]{paymentStatusCode, processinstid, paymentStatusCode});
                claimed = updated > 0;
            }

            if ("3".equals(paymentStatusCode)) {
                SDK.getProcessAPI().setVariable(processinstid, "FLOWDIRECTION", "0");
            } else {
                SDK.getProcessAPI().setVariable(processinstid, "FLOWDIRECTION", "1");
            }
            // 首次处理状态4时先完成金额回冲，再提交任务；失败可恢复状态标记后重试
            if ("4".equals(paymentStatusCode) && claimed && !adjustmentApplied) {
                DBSql.update("UPDATE BO_EU_HT_MAIN SET TOTAL_PAY=? WHERE IFLAST='1' AND CONTRACTNO=?",
                        new Object[]{dgxTotalPay, contractNo});
                DBSql.update("UPDATE BO_EU_HTTZ_MAIN SET TOTAL_PAY=? WHERE IFLAST='1' AND CONTRACTNO=?",
                        new Object[]{dgxTotalPay, contractNo});
                adjustmentApplied = true;
            }
            // 当前任务实例提交给系统自动流转
            SDK.getTaskAPI().completeTask(taskInstId, "admin");
            taskCompleted = true;
            if ("4".equals(paymentStatusCode)) {
                SDK.getTaskAPI().commitComment(taskInstId, "admin", "退回", "收款单位、收款银行、收款账户有误,请联系NC系统管理员确认",
                        true);
                LogAPI.getLogger(this.getClass()).info(paymentStatusMessage);
            }
            rtnJsonObj.put("issuccess", "true");
            rtnJsonObj.put("msg", "支付状态返回接口调用成功!");
        } catch (Exception ex) {
            // 尚未完成流转且金额未回冲时，恢复原状态标记，保证可安全重试
            if (claimed && !taskCompleted && !adjustmentApplied) {
                try {
                    if (UtilString.isEmpty(previousStatus)) {
                        DBSql.update("UPDATE BO_EU_PMT_APRV_BILL SET RETURNZT=NULL WHERE BINDID=?",
                                new Object[]{processinstid});
                    } else {
                        DBSql.update("UPDATE BO_EU_PMT_APRV_BILL SET RETURNZT=? WHERE BINDID=?",
                                new Object[]{previousStatus, processinstid});
                    }
                } catch (Exception restoreEx) {
                    LogAPI.getLogger(this.getClass()).error("恢复付款状态标记异常, processinstid=" + processinstid, restoreEx);
                }
            }
            rtnJsonObj.put("issuccess", "false");
            rtnJsonObj.put("msg", ex.getMessage());
        }
        return rtnJsonObj.toString();
    }

    /**
     * 查看付款附件参考信息
     *
     * @param account
     * @param ip
     * @param contractno
     * @param version
     * @return
     */
    @Mapping(value = "CmsApiForHttp.paymentAttachment")
    public String paymentAttachment(@Param(value = "account", required = true, desc = "账户名") String account,
                                    @Param(value = "ip", required = true, desc = "ip地址") String ip,
                                    @Param(value = "contractno", desc = "合同编号", required = true) String contractno,
                                    @Param(value = "version", desc = "版本号", required = true) String version) {
        JSONArray jsonArr = new JSONArray();
        JSONObject tmpJsonObj = new JSONObject();
        JSONObject tmpJsonObj1 = new JSONObject();
        JSONObject rtnJsonObj = new JSONObject();
        SSOUtil ssoUtil = new SSOUtil();
        try {
            String sid = ssoUtil.registerClientSessionNoPassword(account, "cn", ip, "pc");
            List<BO> lsFkInfo = SDK.getBOAPI().query("BO_EU_PMT_APRV_BILL").addQuery("BINDID = ", version).list();
            for (int i = 0; i < lsFkInfo.size(); i++) {
                tmpJsonObj = new JSONObject();
                BO tmpBo = lsFkInfo.get(i);
                List<FormFile> lsFF = SDK.getBOAPI().getFiles(tmpBo.getId(), "INVOICE_ATTACHMENT");
                if (lsFF.size() > 0) {
                    for (int m = 0; m < lsFF.size(); m++) {
                        FormFile iform = lsFF.get(m);
                        DCContext dcc = SDK.getBOAPI().getFileDCContext(iform);

                        dcc.setSession(UserContext.fromSessionId(sid));
                        String idcPath = dcc.getDownloadURL();
                        tmpJsonObj.put("filename", iform.getFileName());
                        tmpJsonObj.put("url", tianjiuBaseConst.WEBSERVER + idcPath.substring(1));
                        jsonArr.add(tmpJsonObj);
                    }
                }
            }

            List<BO> lsHt = SDK.getBOAPI().query("BO_EU_HT_MAIN").addQuery("CONTRACTNO = ", contractno)
                    .addQuery("IFLAST = ", "1").list();
            for (int j = 0; j < lsHt.size(); j++) {
                tmpJsonObj1 = new JSONObject();
                BO tmpBo1 = lsHt.get(j);
                List<FormFile> lsFF1 = SDK.getBOAPI().getFiles(tmpBo1.getId(), "HTSMJ");
                if (lsFF1.size() > 0) {
                    FormFile iform1 = lsFF1.get(0);
                    DCContext dcc1 = SDK.getBOAPI().getFileDCContext(iform1);

                    dcc1.setSession(UserContext.fromSessionId(sid));
                    String idcPath1 = dcc1.getDownloadURL();
                    tmpJsonObj1.put("filename", tmpBo1.getString("FILES"));
                    tmpJsonObj1.put("url", tianjiuBaseConst.WEBSERVER + idcPath1.substring(1));
                    jsonArr.add(tmpJsonObj1);
                }
            }

            rtnJsonObj.put("data", jsonArr);
            rtnJsonObj.put("issuccess", "true");
            rtnJsonObj.put("msg", "信息查询成功!");
        } catch (Exception ex) {
            tmpJsonObj.put("filename", "");
            tmpJsonObj.put("url", "");
            rtnJsonObj.put("data", jsonArr);
            rtnJsonObj.put("issuccess", "false");
            rtnJsonObj.put("msg", ex.getMessage());
        }
        JSONObject jsonObject = JSONObject.fromObject(rtnJsonObj);
        return jsonObject.toString();
    }
}
