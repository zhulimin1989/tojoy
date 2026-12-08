package com.tojoy.apps.fygl.at;

import java.util.Map;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;

public class getReviewerForYhs extends AbstExpression {
	public String getDescription() {
		return "根据我方单位获取系统已经配置的法人单位条线的审批人";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	public getReviewerForYhs(ExpressionContext atContext, String expressionValue) {
		super(atContext, expressionValue);
		// TODO Auto-generated constructor stub
	}

	@Override
	public String execute(String arg0) throws AWSExpressionException {
		String strRole = getParameter(arg0, 1); // 角色
		String strCustomer = getParameter(arg0, 2); // 我方单位名称

		String strSpr = "admin";
		String strSql = "select CWBP,CWJH,CWYZ,CWDA,CWCN,CWKJ from BO_TJ_REVIEWER_FR where FRDW_NM=TRIM('" + strCustomer
				+ "')";
		Map<String, Object> mapSpr = DBSql.getMap(strSql, new Object[] {});
		if (null != mapSpr) {
//			String strCwg = mapSpr.get("CWBP").toString();
//			String strCwfzr = mapSpr.get("CWJH").toString();
//			String strYzgly = mapSpr.get("CWYZ").toString();
//			String strDagly = mapSpr.get("CWDA").toString();
//			String strCwCn = mapSpr.get("CWCN").toString();
			String strCwKj = mapSpr.get("CWKJ").toString();
			// 财务会计
			if ("6".equals(strRole)) {
				strSpr = strCwKj;
			}
		}

		return strSpr;
	}

}
