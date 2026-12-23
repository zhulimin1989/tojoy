package com.awspaas.user.apps.tjhtgl.at;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;
import com.awspaas.user.apps.tjhtgl.util.tjhtglUtil;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

/**
 * 合同台账查询权限 AT 公式。返回一段可直接拼进 WHERE 的条件。
 * 数据窗口 / 字典用法：@getHtglSelqxRule(@uid())，作用在 VIEW_EU_TJHTGLP_SPD。
 * 视图里的 REV_COMP 来自台账 REV_COMP_PK（统一社会信用代码），历史表 BO_TJ_HTSQJL 也是代码。
 * 可见范围是下列条件的并集：本人经办、法人规则表授权的业务单位、合同查询权限表配置的维度。
 */
public class getHtglSelqxRule extends AbstExpression {

    /**
     * 合同查询权限配置表。
     */
    private static final String BO_SELSQ = "BO_EU_TJHTGL_SELSQ";

    public String getDescription() {
        return "获取配置的合同查询权限并返回可以查询的合同和支付数据";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.1";
    }

    public getHtglSelqxRule(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    /**
     * 按登录人拼台账 WHERE。查全部时返回 1=1；否则本人经办 OR 法人单位 OR 权限配置。
     */
    public String execute(String s) throws AWSExpressionException {
        System.out.println("111111111111111111111111111111111");
        String userId = this.getParameter(s, 1);
        if (UtilString.isEmpty(userId)) return "1 = 0";

        String selQx = getHtSelQx(userId);
        if ("SELALL".equals(selQx)) return "1 = 1";

        List<String> parts = new ArrayList<>();
        parts.add("OPERATOR='" + sql(userId) + "'");
        String frdwWhere = getFrdwCxtj(userId);
        if (frdwWhere.length() > 0) {
            parts.add(frdwWhere);
        }
        if (selQx.length() > 0) {
            parts.add(selQx);
        }
        return "(" + joinOr(parts) + ")";
    }

    /**
     * 法人规则：账套法人规则表审批人/授权人，或财务审核人表各财务岗/授权人。
     * 取出的 ZTFRNPK / FRDW_PK 对应视图 REV_COMP（信用代码）；单位名称一并放入 IN，兼容历史名称值。
     * SQ_USER / SQUSER 是逗号名单，用两侧补逗号的 INSTR，避免 li 命中 liuxiuming。
     */
    private String getFrdwCxtj(String userId) {
        String uid = sql(userId);
        String inUser = "','||'" + uid + "'||','";
        String frgzSql = "SELECT ZTFRNPK, ZTFRNM FROM ("
                + " SELECT M.ZTFRNPK, M.ZTFRNM"
                + " FROM BO_EU_ZTFRGZ_M M, BO_EU_ZTFRGZ_D D"
                + " WHERE M.BINDID = D.BINDID"
                + " AND (D.SPUSRR = '" + uid + "'"
                + " OR INSTR(','||NVL(M.SQUSER,'')||',', " + inUser + ") > 0)"
                + " UNION ALL"
                + " SELECT F.FRDW_PK AS ZTFRNPK, F.FRDW_NM AS ZTFRNM"
                + " FROM BO_TJ_REVIEWER_FR F"
                + " WHERE F.CWBP = '" + uid + "'"
                + " OR F.CWJH = '" + uid + "'"
                + " OR F.CWYZ = '" + uid + "'"
                + " OR F.CWDA = '" + uid + "'"
                + " OR F.CWCN = '" + uid + "'"
                + " OR F.CWKJ = '" + uid + "'"
                + " OR INSTR(','||NVL(F.SQ_USER,'')||',', " + inUser + ") > 0"
                + ")";
        List<RowMap> rows = DBSql.getMaps(frgzSql, new Object[0]);
        if (rows == null || rows.isEmpty()) {
            return "";
        }
        Set<String> revComp = new LinkedHashSet<>();
        for (RowMap row : rows) {
            addCsv(revComp, row.getString("ZTFRNPK"));
            addCsv(revComp, row.getString("ZTFRNM"));
        }
        return inClause(revComp, "REV_COMP");
    }

    /**
     * 读 BO_EU_TJHTGL_SELSQ。任一行为「查询全部」则整人放行。
     * 多行、多选字段都是并集：审核单位（代码+名称）、归属部门、单据分类、三级项目。
     * 多选字典以逗号分隔，先拆开再一次拼 IN，避免循环里重复叠加 OR。
     */
    private String getHtSelQx(String userId) {
        List<BO> rows = SDK.getBOAPI().query(BO_SELSQ).addQuery("USERID=", userId).list();
        if (rows == null || rows.isEmpty()) {
            return "";
        }
        Set<String> revComp = new LinkedHashSet<String>();
        Set<String> ownership = new LinkedHashSet<String>();
        Set<String> conType = new LinkedHashSet<String>();
        Set<String> prjNm = new LinkedHashSet<String>();
        for (BO row : rows) {
            if ("1".equals(nvl(row.getString("ISSELALL")))) {
                return "SELALL";
            }
            addCsv(revComp, row.getString("REV_COMP"));
            addCsv(revComp, row.getString("HSDW_NM"));
            addCsv(ownership, row.getString("OWNERSHIP"));
            addCsv(conType, row.getString("CON_TYPE_NM"));
            addCsv(prjNm, row.getString("PRJ_NM_LVL3"));
        }
        List<String> parts = new ArrayList<>();
        String rev = inClause(revComp, "REV_COMP");
        if (rev.length() > 0) {
            parts.add(rev);
        }
        String own = inClause(ownership, "OWNERSHIP");
        if (own.length() > 0) {
            parts.add(own);
        }
        String type = inClause(conType, "CON_TYPE_NM");
        if (type.length() > 0) {
            parts.add(type);
        }
        String prj = inClause(prjNm, "PRJ_NM_LVL3");
        if (prj.length() > 0) {
            parts.add(prj);
        }
        if (parts.isEmpty()) {
            return "";
        }
        return "(" + joinOr(parts) + ")";
    }

    /**
     * 把逗号多选拆成独立值，去空白、去重后写入目标集合。单引号按 SQL 转义。
     */
    private static void addCsv(Set<String> target, String raw) {
        if (raw == null) {
            return;
        }
        String text = raw.trim();
        if (text.length() == 0) {
            return;
        }
        String[] items = text.split(",");
        for (int i = 0; i < items.length; i++) {
            String item = items[i].trim();
            if (item.length() == 0) {
                continue;
            }
            target.add(sql(item));
        }
    }

    /**
     * 生成 field IN (...)，超过 1000 个由工具方法拆成多个 IN 用 OR 连接。
     */
    private static String inClause(Set<String> values, String field) {
        if (values == null || values.isEmpty()) {
            return "";
        }
        List<String> list = new ArrayList<String>(values);
        String sqlIn = tjhtglUtil.getOracleSQLIn(list, 1000, field);
        if (UtilString.isEmpty(sqlIn)) {
            return "";
        }
        return "(" + sqlIn + ")";
    }

    /**
     * 用 OR 连接非空条件片段。
     */
    private static String joinOr(List<String> parts) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < parts.size(); i++) {
            String part = parts.get(i);
            if (part == null || part.length() == 0) {
                continue;
            }
            if (sb.length() > 0) {
                sb.append(" OR ");
            }
            sb.append(part);
        }
        return sb.toString();
    }

    /**
     * SQL 字符串转义。
     */
    private static String sql(String value) {
        if (value == null) {
            return "";
        }
        return value.replace("'", "''");
    }

    /**
     * null 转空串。
     */
    private static String nvl(String value) {
        return value == null ? "" : value;
    }
}
