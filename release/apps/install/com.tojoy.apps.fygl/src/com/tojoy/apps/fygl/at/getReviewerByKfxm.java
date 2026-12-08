package com.tojoy.apps.fygl.at;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

public class getReviewerByKfxm extends AbstExpression{
	public String getDescription() {
		return "根据开发项目的项目编码获取已经配置的行政单位条线的审批人";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	public getReviewerByKfxm(ExpressionContext atContext, String expressionValue) {
		super(atContext, expressionValue);
		// TODO Auto-generated constructor stub
	}

	@Override
	public String execute(String arg0) throws AWSExpressionException {
		String strSpr = "";
		// 角色（1：财务官、2：项目PMO）
		String strRole = getParameter(arg0, 1);
		// 项目编码
		String strPrjoCd = getParameter(arg0, 2);

		String strDeptSql = "select  PRJ.PROJECTOWNERSHIPSUBGROUPID  from BO_EU_PROJECT PRJ left join BO_EU_SUBPROJECT SUB on PRJ.PROJECTID=SUB.PROJECTID where  SUB.SUBPROJECTID='"+strPrjoCd+"'";
		String strDeptId = DBSql.getString(strDeptSql);
		BO boXzdwgz = SDK.getBOAPI().query("BO_TJ_REVIEWER_XZ").addQuery("XZDW_PK=", strDeptId).detail();
		// 财务官
		if ("1".equals(strRole)) {
			strSpr = boXzdwgz.getString("CWBP");
		}
		// 项目PMO
		if ("2".equals(strRole)) {
			strSpr = boXzdwgz.getString("XMPMO");
		}
		return strSpr;
	}

}
