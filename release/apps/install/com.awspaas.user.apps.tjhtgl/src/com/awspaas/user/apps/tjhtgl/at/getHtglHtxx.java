package com.awspaas.user.apps.tjhtgl.at;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

public class getHtglHtxx extends AbstExpression {
    public String getDescription() {
        return "合同名称 合同子表 还有审批文件 都不为空 过归档节点 否则不过";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public getHtglHtxx(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        //流程实例ID
    	String strBindId = getParameter(s, 1);
    	String state ="FALSE";

        //获取主表信息
        BO boHtandZfSqd = SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").detailByBindId(strBindId);
        //合同名称
        String CON_NM = boHtandZfSqd.getString("CON_NM");
        //审批文件
        String ORIG_FILE = boHtandZfSqd.getString("ORIG_FILE");
        //获取合同子表
        BO boHtzb = SDK.getBOAPI().query("BO_EU_TJHTGLS_QSF").detailByBindId(strBindId);
        
        if(!CON_NM.isEmpty()&&!ORIG_FILE.isEmpty()&&boHtzb!=null){
        	state="TRUE";
        }
        
        System.out.println("com.awspaas.user.apps.tjhtgl.at.getHtglHtxx  boHtandZfSqd:"+boHtandZfSqd+" CON_NM:"+CON_NM+" ORIG_FILE:"+ORIG_FILE+" boHtzb:"+boHtzb);
     

        return state;
    }
}
