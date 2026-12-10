package com.awspaas.user.apps.tjapmgt.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

public class getBMIDbyCreatuser extends AbstExpression {
    public String getDescription() {
        return "获取当前流程的经办人部门ID";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public getBMIDbyCreatuser(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
        // TODO Auto-generated constructor stub
    }
    @Override
    public String execute(String expression) throws AWSExpressionException {
        String strDeptid = getParameter(expression, 1); // 流程ID
        

        //通过代码查找部门负责人：输入参数：员工id 经办部门id 。 判断是该员工的主职还是兼职，主职从主职表里找直接领导，兼职从兼职表里找直接领导
        String bmid=DBSql.getString("SELECT CREATEUSERDEPTID from  WFC_PROCESS  WHERE  ID='"+strDeptid+"'");


        return bmid;
    }
}
