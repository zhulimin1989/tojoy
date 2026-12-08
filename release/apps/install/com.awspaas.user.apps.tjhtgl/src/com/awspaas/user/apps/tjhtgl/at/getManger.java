package com.awspaas.user.apps.tjhtgl.at;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

public class getManger extends AbstExpression {
    public String getDescription() {
        return "根据角色名称,角色ID获取对应部门负责人";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public getManger(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
    	String strZgUserid="";
        String Bmid = getParameter(s, 1);//部门全路径id
        String roleName = getParameter(s, 2);//角色名称
        String roleId = getParameter(s, 3);//角色代码
        
        String [] str = Bmid.split("/");
        for (int i = 0; i < str.length; i++) {
        	String string1 = str[i];
        	strZgUserid=SDK.getRuleAPI().executeAtScript("")+" "+SDK.getRuleAPI().executeAtScript("")+" "+SDK.getRuleAPI().executeAtScript("")+" "+SDK.getRuleAPI().executeAtScript("");
        }
        

        return strZgUserid;
    }
}
