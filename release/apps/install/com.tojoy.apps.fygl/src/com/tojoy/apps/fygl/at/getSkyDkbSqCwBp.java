package com.tojoy.apps.fygl.at;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

public class getSkyDkbSqCwBp extends AbstExpression{
	public String getDescription() {
		return "获取当前登录录用户可以处理哪些到款单位";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	public getSkyDkbSqCwBp(ExpressionContext atContext, String expressionValue) {
		super(atContext, expressionValue);
		// TODO Auto-generated constructor stub
	}

	@Override
	public String execute(String arg0) throws AWSExpressionException {
		String strUserId = getParameter(arg0, 1);
		List<BO> lsboDkdw = SDK.getBOAPI().query("BO_TJ_REVIEWER_FR").addQuery("CWBP=", strUserId).list();
		String strDkdw = "";
		for (BO boDkdw : lsboDkdw) {
			strDkdw = strDkdw + boDkdw.getString("FRDW_NM");
			strDkdw = strDkdw + ",";
		}
		if (strDkdw.length() > 0) {
			String strWhere = "INSTR('" + strDkdw + "',DZDW)>0";
			return strWhere;
		} else {
			return "1=0";
		}
	}

}
