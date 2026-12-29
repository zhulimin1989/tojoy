package com.awspaas.user.apps.tjapmgt.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;

public class getDWFZR  extends AbstExpression {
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

    @Override
    public String execute(String expression) throws AWSExpressionException {
        //通过代码查找单位负责人：输入参数：部门id 。 从当前经办部门往上找到部门层级为一级的部门，过一级部门的负责人（增加一个表，这个表里的部门不找一级找二级，例如健康小屋）
        String strUid = getParameter(expression, 1); // 流程创建人的uid
        String strDeptPathid = getParameter(expression, 2); // 流程经办部门的id全路径
        String strDeptid = getParameter(expression, 3); // 流程经办部门的id

        String dwfzr = "";
        String deptid = strDeptid;
        String dwfzrGH = "";
        int loopCount = 0;
        while (loopCount < 10) {
            loopCount++;
            if (UtilString.isEmpty(deptid)) {
                break;
            }

            String bmcjSql = "select ext4,departmentname from orgdepartment where closed=0 and id=?";
            RowMap deptData = DBSql.getMap(bmcjSql, new Object[]{deptid});
            if (deptData == null) {
                break;
            }
            String dept_hierarchy_level_id = deptData.getString("ext4");

            // 判断最后一位是不是 /
            if (strDeptPathid != null && strDeptPathid.endsWith("/")) {
                // 截取 0 ~ 倒数第二位
                strDeptPathid = strDeptPathid.substring(0, strDeptPathid.length() - 1);
            }
            String pathId = strDeptPathid == null ? "" : strDeptPathid;
            String chkSql = "select * from BO_EU_OTHERDEPART where instr(?,DEPARTMENTID)>0" +
                    " and SUBSTR(?, -LENGTH(departmentid)) <>departmentid";
            RowMap rmCkData = DBSql.getMap(chkSql, new Object[]{pathId, pathId});//判断是否是特殊部门表里的部门，特殊部门单位负责人不取一级 取二级

            String level = "1";
            if (rmCkData != null) {
                String bmcj = rmCkData.getString("bmcj");
                if (UtilString.isNotEmpty(bmcj)) {
                    level = bmcj;
                }
            }
            if ("11".equals(dept_hierarchy_level_id)) {
                level = "11";
            }
            if (UtilString.isNotEmpty(dept_hierarchy_level_id) && level.equals(dept_hierarchy_level_id)) {
                String bmfzrSql = "select ext2 from orgdepartment where closed=0 and id=?";
                String bmfzr = DBSql.getString(bmfzrSql, new Object[]{deptid});
                String prefix = "";
                if (bmfzr != null && bmfzr.contains("TJ")) {
                    prefix = "TJ";
                } else if (bmfzr != null && bmfzr.contains("XN")) {
                    prefix = "XN";
                } else if (bmfzr != null && bmfzr.contains("JZ")) {
                    prefix = "JZ";
                }
                if (!prefix.isEmpty()) {
                    int start = bmfzr.indexOf(prefix);
                    if (start >= 0) {
                        int end = Math.min(bmfzr.length(), start + 8);
                        dwfzrGH = bmfzr.substring(start, end);
                    }
                }

                if (UtilString.isNotEmpty(dwfzrGH)) {
                    String dwfzridSql = "select userid from orguser where userno=? and closed=0";
                    String dwfzrid = DBSql.getString(dwfzridSql, new Object[]{dwfzrGH});
                    if (UtilString.isNotEmpty(dwfzrid)) {
                        dwfzr = dwfzrid;
                    }
                }
                break;
            } else {
                String bmSql = "select parentdepartmentid from orgdepartment where closed=0 and id=?";
                deptid = DBSql.getString(bmSql, new Object[]{deptid});
            }
        }
        dwfzr = removeConfiguredExcludedUsers(dwfzr);
        return dwfzr;
    }

    private String removeConfiguredExcludedUsers(String value) {
        if (value == null || value.isEmpty()) {
            return "";
        }
        String configured = System.getProperty("tjapmgt.dwfzr.excludeUsers");
        if (configured == null || configured.trim().isEmpty()) {
            configured = System.getenv("TJAPMGT_DWFZR_EXCLUDEUSERS");
        }
        if (configured == null || configured.trim().isEmpty()) {
            return value;
        }
        String result = value;
        for (String excluded : configured.split(",")) {
            if (excluded != null && !excluded.trim().isEmpty()) {
                result = result.replace(excluded.trim(), "");
            }
        }
        return result;
    }
}
