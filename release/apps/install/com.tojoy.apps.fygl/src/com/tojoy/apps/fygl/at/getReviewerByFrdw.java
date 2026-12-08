package com.tojoy.apps.fygl.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;

public class getReviewerByFrdw extends AbstExpression {
	public String getDescription() {
		return "根据支付单位获取系统已经配置的法人单位条线的审批人";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	public getReviewerByFrdw(ExpressionContext atContext, String expressionValue) {
		super(atContext, expressionValue);
		// TODO Auto-generated constructor stub
	}

	@Override
	public String execute(String arg0) throws AWSExpressionException {
		String strRole = getParameter(arg0, 1); // 角色
		String strPkCustomer = getParameter(arg0, 2); // 支付单位主键
		String strSpr = "admin";
		String strSql = "select CWBP,CWJH,CWYZ,CWDA,CWCN,CWKJ,GHZX,ZXSWHHR from BO_TJ_REVIEWER_FR where FRDW_PK='" + strPkCustomer
				+ "'";
		RowMap rmSpr = DBSql.getMap(strSql, new Object[] {});
		if (rmSpr != null) {
			if ("1".equals(strRole)) {
				strSpr = rmSpr.getString("CWBP");
			} else if ("2".equals(strRole)) {
				strSpr = rmSpr.getString("CWJH");
			} else if ("3".equals(strRole)) {
				strSpr = rmSpr.getString("CWYZ");
			} else if ("4".equals(strRole)) {
				strSpr = rmSpr.getString("CWDA");
			} else if ("5".equals(strRole)) {
				strSpr = rmSpr.getString("CWCN");
			} else if ("6".equals(strRole)) {
				strSpr = rmSpr.getString("CWKJ");
			} else if ("7".equals(strRole)) {
				strSpr = rmSpr.getString("GHZX");
			} else if ("8".equals(strRole)) {
				strSpr = rmSpr.getString("ZXSWHHR");
			}
		}
		return strSpr;
	}

}
