package com.awspaas.user.apps.tianjiu.base.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;

public class getSpuserByZtfrgz extends AbstExpression {
	public String getDescription() {
		return "按配置的法人单位规则获取当前节点的审批人";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	public getSpuserByZtfrgz(ExpressionContext atContext, String expressionValue) {
		super(atContext, expressionValue);
		// TODO Auto-generated constructor stub
	}

	@Override
	public String execute(String expression) throws AWSExpressionException {
		String strFrdw = getParameter(expression, 1); // 法人单位
		String strSpwd = getParameter(expression, 2); // 审批维度
		String strJs = getParameter(expression, 3); // 角色
		String strSprSql = "select D.SPUSRR from BO_EU_ZTFRGZ_M M,BO_EU_ZTFRGZ_D D "
				+ " where M.bindid=D.bindid and M.ZTFRNM='" + strFrdw + "' and D.SPWD='" + strSpwd + "' and D.SPJSNO='"
				+ strJs + "'";
		String strSpr = DBSql.getString(strSprSql);
		if (UtilString.isNotEmpty(strSpr)) {
			return strSpr;
		} else {
			return "admin";
		}
	}
}
