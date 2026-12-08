package com.tojoy.apps.fygl.at;

import java.text.SimpleDateFormat;
import java.util.Date;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.exception.AWSExpressionException;

public class getyyyymmdd extends AbstExpression {
    public String getDescription() {
        return "获取年月日";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public getyyyymmdd(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
    	
    	Date date=new Date();
    	SimpleDateFormat  sdf = new SimpleDateFormat("yyyyMMdd");
        return sdf.format(date);
    }
}
