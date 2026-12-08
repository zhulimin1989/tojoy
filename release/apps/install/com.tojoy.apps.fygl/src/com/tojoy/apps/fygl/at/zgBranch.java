package com.tojoy.apps.fygl.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;

public class zgBranch extends AbstExpression{
	public String getDescription() {
		return "判断当前合同是否需要经过专岗审批";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	public zgBranch(ExpressionContext atContext, String expressionValue) {
		super(atContext, expressionValue);
		// TODO Auto-generated constructor stub
	}

	@Override
	public String execute(String arg0) throws AWSExpressionException {
		String strHtflId = getParameter(arg0, 1);
		String strZgSql = "select SP_POST_TYPE from BO_TJ_HTFL where CON_TYPE_ID='" + strHtflId + "'";
		String strIsZg = DBSql.getString(strZgSql);
		if (UtilString.isNotEmpty(strIsZg)) {
			return "1";
		} else {
			return "0";
		}
	}

}
