package com.awspaas.user.apps.tianjiu.base.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;

public class getDWFZR extends AbstExpression {

    private static final int MAX_PARENT_WALK = 10;
    private static final int WORK_NO_LENGTH = 8;
    private static final String DEFAULT_LEVEL = "1";
    private static final String LEVEL_11 = "11";
    private static final String[] WORK_NO_PREFIXES = {"TJ", "XN", "JZ"};

    public String getDescription() {
        return "获取当前流程的单位负责人/中心负责人";
    }

    public String getProvider() {
        return "聂超妹";
    }

    public String getVersion() {
        return "1.0";
    }

    public getDWFZR(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    /**
     * 从经办部门往上找到目标层级（默认一级；特殊部门表按 BMCJ；层级 11 按 11），
     * 再取该部门 EXT2 负责人工号对应的 userid。
     */
    @Override
    public String execute(String expression) throws AWSExpressionException {
        // 通过代码查找单位负责人：输入参数：部门id 。从当前经办部门往上找到部门层级为一级的部门，取一级部门的负责人（增加一个表，这个表里的部门不找一级找二级，例如健康小屋）
        String strUid = getParameter(expression, 1); // 流程创建人的uid
        String strDeptPathid = getParameter(expression, 2); // 流程经办部门的id全路径
        String strDeptid = getParameter(expression, 3); // 流程经办部门的id

        String dwfzr = "";
        String deptid = strDeptid;
        String dwfzrGH = "";
        String level = resolveTargetLevel(trimDeptPath(strDeptPathid));
        int loopCount = 0;
        while (loopCount < MAX_PARENT_WALK && UtilString.isNotEmpty(deptid)) {
            loopCount++;
            String bmcjSql = "select EXT2,EXT4,PARENTDEPARTMENTID from ORGDEPARTMENT where CLOSED=0 and ID='"
                    + deptid + "'";
            RowMap deptData = DBSql.getMap(bmcjSql, new Object[0]);
            if (deptData == null) break;
            String dept_hierarchy_level_id = deptData.getString("EXT4");
            if (LEVEL_11.equals(dept_hierarchy_level_id)) {
                level = LEVEL_11;
            }
            if (UtilString.isNotEmpty(dept_hierarchy_level_id) && level.equals(dept_hierarchy_level_id)) {
                String bmfzr = deptData.getString("EXT2");
                dwfzrGH = extractWorkNo(bmfzr);
                String dwfzrid = findUserIdByWorkNo(dwfzrGH);
                if (UtilString.isNotEmpty(dwfzrid)) {
                    dwfzr = dwfzrid;
                }
                break;
            }
            deptid = deptData.getString("PARENTDEPARTMENTID");
        }
        return dwfzr;
    }

    /**
     * 去掉部门全路径末尾的 /。
     */
    private static String trimDeptPath(String strDeptPathid) {
        if (UtilString.isEmpty(strDeptPathid)) {
            return "";
        }
        if (strDeptPathid.endsWith("/")) {
            return strDeptPathid.substring(0, strDeptPathid.length() - 1);
        }
        return strDeptPathid;
    }

    /**
     * 路径落在 BO_EU_OTHERDEPART 时用表里的 BMCJ（如健康小屋取二级），否则取一级。
     */
    private static String resolveTargetLevel(String strDeptPathid) {
        if (UtilString.isEmpty(strDeptPathid)) {
            return DEFAULT_LEVEL;
        }
        String chkSql = "select BMCJ from BO_EU_OTHERDEPART where instr('" + strDeptPathid + "',DEPARTMENTID)>0"
                + " and SUBSTR('" + strDeptPathid + "', -LENGTH(departmentid)) <>departmentid";
        RowMap rmCkData = DBSql.getMap(chkSql, new Object[0]);
        if (rmCkData == null) {
            return DEFAULT_LEVEL;
        }
        String level = rmCkData.getString("BMCJ");
        return UtilString.isEmpty(level) ? DEFAULT_LEVEL : level;
    }

    /**
     * 从部门 EXT2 中截取 TJ/XN/JZ 开头的 8 位工号。
     */
    private static String extractWorkNo(String bmfzr) {
        if (UtilString.isEmpty(bmfzr)) {
            return "";
        }
        for (int i = 0; i < WORK_NO_PREFIXES.length; i++) {
            String prefix = WORK_NO_PREFIXES[i];
            int index = bmfzr.indexOf(prefix);
            if (index >= 0 && index + WORK_NO_LENGTH <= bmfzr.length()) {
                return bmfzr.substring(index, index + WORK_NO_LENGTH);
            }
        }
        return "";
    }

    /**
     * 按工号取未关闭用户的 USERID。
     */
    private static String findUserIdByWorkNo(String dwfzrGH) {
        if (UtilString.isEmpty(dwfzrGH)) {
            return "";
        }
        String dwfzrid = DBSql.getString("select userid from orguser where userno='" + dwfzrGH + "' and closed=0");
        return UtilString.isEmpty(dwfzrid) ? "" : dwfzrid;
    }
}
