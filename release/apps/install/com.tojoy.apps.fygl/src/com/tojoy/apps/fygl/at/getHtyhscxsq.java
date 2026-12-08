package com.tojoy.apps.fygl.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.exception.AWSExpressionException;

public class getHtyhscxsq extends AbstExpression{
	public String getDescription() {
		return "根据登录用户返回已经配置合同印花税的查询授权结果";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	public getHtyhscxsq(ExpressionContext atContext, String expressionValue) {
		super(atContext, expressionValue);
		// TODO Auto-generated constructor stub
	}

	@Override
	public String execute(String arg0) throws AWSExpressionException {
		String strSqUserid = getParameter(arg0, 1);
		String rtnSqcxtj = "EXISTS(select FRDW_PK from BO_TJ_REVIEWER_FR FR where FR.FRDW_PK=VIEW_TJ_HTYHS.PK_CUST and FR.CWBP='"
				+ strSqUserid + "') and IS_YIJIAO=0";
		return rtnSqcxtj;
	}

}
