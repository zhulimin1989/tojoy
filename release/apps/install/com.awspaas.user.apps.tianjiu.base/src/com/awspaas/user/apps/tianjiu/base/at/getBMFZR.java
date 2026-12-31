package com.awspaas.user.apps.tianjiu.base.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;

public class getBMFZR extends AbstExpression {

    public String getDescription() {
        return "获取当前流程的部门负责人/直属上级";
    }

    public String getProvider() {
        return "聂超妹";
    }

    public String getVersion() {
        return "1.0";
    }

    public getBMFZR(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String expression) throws AWSExpressionException {
        // 流程创建人的uid
        String strUid = getParameter(expression, 1);
        // 流程经办部门的id
        String strDeptid = getParameter(expression, 2);
        //通过代码查找部门负责人：输入参数：员工id 经办部门id 。 判断是该员工的主职还是兼职，主职从主职表里找直接领导，兼职从兼职表里找直接领导
        String bmfzr;
        String zzSql = "select distinct reportto from orguser where userid='" + strUid + "' and departmentid='" + strDeptid + "' " +
                " and roleid='03debcc2-ec3a-44bf-a733-6863ad29c5f5' and closed=0";
        bmfzr = DBSql.getString(zzSql);
        if (UtilString.isEmpty(bmfzr)) {
            String jzSql = "select distinct reportto  from orgusermap where userid='" + strUid + "' and departmentid='" + strDeptid + "' " +
                    " and roleid='03debcc2-ec3a-44bf-a733-6863ad29c5f5' and isshow=1";
            bmfzr = DBSql.getString(jzSql);
        }
        if (UtilString.isEmpty(bmfzr)) {
            //如果用流程经办部门没找到直属上级，说明应该是经办人组织架构调整了，从主职表里直接找上级
            String zzSql1 = "select distinct reportto from orguser where userid='" + strUid + "'  " +
                    " and roleid='03debcc2-ec3a-44bf-a733-6863ad29c5f5' and closed=0";
            bmfzr = DBSql.getString(zzSql1);
        }
        return bmfzr;
    }

}
