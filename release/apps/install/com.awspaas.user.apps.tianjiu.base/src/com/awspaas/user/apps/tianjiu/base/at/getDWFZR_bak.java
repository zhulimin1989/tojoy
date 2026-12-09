package com.awspaas.user.apps.tianjiu.base.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;

public class getDWFZR_bak extends AbstExpression {

    public String getDescription() {
        return "获取当前流程的单位负责人/中心负责人";
    }

    public String getProvider() {
        return "聂超妹";
    }

    public String getVersion() {
        return "1.0";
    }

    public getDWFZR_bak(ExpressionContext atContext, String expressionValue) {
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
        while (true && loopCount < 10) {
            loopCount++;
            String chkDeptSql = "select " +
                    //03debcc2-ec3a-44bf-a733-6863ad29c5f5的角色是共享员工     ab2d12cd-6f5d-4e66-8cce-5bdfc4c1c94c才是单位负责人
//            		"  (select count(*) from orguser where userid='"+strUid+"' and departmentid='"+strDeptid+"' and roleid='03debcc2-ec3a-44bf-a733-6863ad29c5f5' and closed=0) " +
//            		"+ (select count(*) from orgusermap where userid='"+strUid+"' and departmentid='"+strDeptid+"' and roleid='03debcc2-ec3a-44bf-a733-6863ad29c5f5' and isshow=1 )  " +
                    "  (select count(*) from orguser where userid='" + strUid + "' and departmentid='" + strDeptid + "' and roleid='ab2d12cd-6f5d-4e66-8cce-5bdfc4c1c94c' and closed=0) " +
                    "+ (select count(*) from orgusermap where userid='" + strUid + "' and departmentid='" + strDeptid + "' and roleid='ab2d12cd-6f5d-4e66-8cce-5bdfc4c1c94c' and isshow=1 )  " +
                    "  as totalcount from DUAL";
            //System.out.println("getDWFZR--chkDeptSql:"+chkDeptSql);
            int deptCount = DBSql.getInt(chkDeptSql, "totalcount");
            if (deptCount == 0) {

            }

            if (UtilString.isNotEmpty(deptid)) {

                String bmcjSql = "select ext4,departmentname  from orgdepartment where closed=0 and id='" + deptid + "'";
                //System.out.println("getDWFZR--bmcjSql:"+bmcjSql);
                RowMap deptData = DBSql.getMap(bmcjSql, new Object[0]);
                String dept_hierarchy_level_id = deptData.getString("ext4");
                String deptName = deptData.getString("departmentname");

                // 判断最后一位是不是 /
                if (strDeptPathid.endsWith("/")) {
                    // 截取 0 ~ 倒数第二位
                    strDeptPathid = strDeptPathid.substring(0, strDeptPathid.length() - 1);
                }
                String chkSql = "select * from BO_EU_OTHERDEPART where instr('" + strDeptPathid + "',DEPARTMENTID)>0" +
                        " and SUBSTR('" + strDeptPathid + "', -LENGTH(departmentid)) <>departmentid";
                //System.out.println("getDWFZR--chkSql:"+chkSql);
                RowMap rmCkData = DBSql.getMap(chkSql, new Object[0]);//判断是否是特殊部门表里的部门，特殊部门单位负责人不取一级 取二级

                String level = "1";
                if (rmCkData != null) {
                    level = rmCkData.getString("bmcj");
                }
                if ("11".equals(dept_hierarchy_level_id)) {
                    level = "11";
                }
                //System.out.println("getDWFZR--dept_hierarchy_level_id:"+dept_hierarchy_level_id);
                if (UtilString.isNotEmpty(dept_hierarchy_level_id) && level.equals(dept_hierarchy_level_id)) {
                    String bmfzrSql = "select ext2 from orgdepartment where closed=0 and id='" + deptid + "'";
                    //System.out.println("getDWFZR--bmfzrSql:"+bmfzrSql);

                    String bmfzr = DBSql.getString(bmfzrSql);
                    if (UtilString.isNotEmpty(bmfzr) && bmfzr.contains("TJ")) {
                        dwfzrGH = bmfzr.substring(bmfzr.indexOf("TJ"), bmfzr.indexOf("TJ") + 8);
                    } else if (UtilString.isNotEmpty(bmfzr) && bmfzr.contains("XN")) {
                        dwfzrGH = bmfzr.substring(bmfzr.indexOf("XN"), bmfzr.indexOf("XN") + 8);
                    } else if (UtilString.isNotEmpty(bmfzr) && bmfzr.contains("JZ")) {
                        dwfzrGH = bmfzr.substring(bmfzr.indexOf("JZ"), bmfzr.indexOf("JZ") + 8);
                    }

                    String dwfzridSql = "select userid from orguser where userno='" + dwfzrGH + "' and closed=0";
                    //System.out.println("getDWFZR--dwfzridSql:"+dwfzridSql);
                    String dwfzrid = DBSql.getString(dwfzridSql);

                    if (UtilString.isNotEmpty(dwfzrid)) {
                        dwfzr = dwfzrid;
                        //System.out.println("getDWFZR--dwfzr111:"+dwfzr);
                    }
                    break;
                } else {
                    String bmSql = "select parentdepartmentid from orgdepartment where closed=0 and id='" + deptid + "'";
                    //System.out.println("getDWFZR--else--bmSql:"+bmSql);
                    deptid = DBSql.getString(bmSql);
                }

            }

        }
        return dwfzr;
    }
}
