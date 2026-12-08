package com.tojoy.apps.fygl.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;

public class getDjcxQx extends AbstExpression{
	public String getDescription() {
		return "获取当前登录录用户的单据查询权限";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	public getDjcxQx(ExpressionContext atContext, String expressionValue) {
		super(atContext, expressionValue);
		// TODO Auto-generated constructor stub
	}

	@Override
	public String execute(String arg0) throws AWSExpressionException {
		String strUserId = getParameter(arg0, 1);
		String strCxtj = "OPERATOR='" + strUserId + "'";
		String strCxsqSql = "select SQ_DJLX from BO_TJ_DJCXSQ where SQ_USER='" + strUserId + "'";
		String strSqDjlx = DBSql.getString(strCxsqSql);
		if (UtilString.isNotEmpty(strSqDjlx)) {
			strCxtj = "1=1";
		}
		return strCxtj;
	}

}
