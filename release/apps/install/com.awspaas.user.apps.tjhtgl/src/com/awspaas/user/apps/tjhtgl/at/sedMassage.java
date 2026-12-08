package com.awspaas.user.apps.tjhtgl.at;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;
import com.awspaas.user.apps.tjhtgl.util.tjhtglUtil;

public class sedMassage extends AbstExpression {
    public String getDescription() {
        return "根据二合一合同bindid，判断审批单号是否重复如果重复重新生成";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public sedMassage(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
    	String strMacono="";
        String JBRBMNM = getParameter(s, 1);//部门全路径ID
        if(JBRBMNM.indexOf("68448e0b-deb1-4d01-9c1c-6ef9ace939e8")!=-1||JBRBMNM.indexOf("31ee56f4-e38a-4ced-bc55-55f3dd6107f6")!=-1||JBRBMNM.indexOf("dda05d37-6a21-40da-ba41-9ecea361cf8e")!=-1){
        	
        	strMacono="liushengyan  mengkaizhi  luguanlin";
        } 
       if(JBRBMNM.indexOf("供应链中心")!=-1){
        	
        	strMacono="liushengyan  mengkaizhi luguanlin";
        }
        return strMacono;
    }
}
