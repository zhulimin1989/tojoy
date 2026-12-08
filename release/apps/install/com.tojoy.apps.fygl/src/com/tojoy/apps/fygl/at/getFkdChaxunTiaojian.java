package com.tojoy.apps.fygl.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;

public class getFkdChaxunTiaojian extends AbstExpression {
	public String getDescription() {
		return "获取当前登录可以查询的对公级员工的单据信息";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	public getFkdChaxunTiaojian(ExpressionContext atContext, String expressionValue) {
		super(atContext, expressionValue);
		// TODO Auto-generated constructor stub
	}

	@Override
	public String execute(String arg0) throws AWSExpressionException {
		String strUserId = getParameter(arg0, 1); // 当前登录用户
		String strTj = "JBR='" + strUserId + "'";
		// 法人单位审批规则表
		String strCntSql = "select COUNT(FRDW_PK) AS FRDW_PK from BO_TJ_REVIEWER_FR " + " where INSTR(SQ_USER, '"
				+ strUserId + "')>0 or CWBP='" + strUserId + "' or CWJH='" + strUserId + "' or CWCN='" + strUserId
				+ "' or CWKJ='" + strUserId + "'";
		int iCnt = DBSql.getInt(strCntSql, "FRDW_PK");
		if (iCnt > 0) {
			strTj = strTj + " OR ";
			strTj = strTj + "FKDW_PK in (";
			strTj = strTj + "select DISTINCT FRDW_PK from BO_TJ_REVIEWER_FR where INSTR(SQ_USER, '";
			strTj = strTj + strUserId;
			strTj = strTj + "')>0 or CWBP='";
			strTj = strTj + strUserId;
			strTj = strTj + "' or CWJH='";
			strTj = strTj + strUserId;
			strTj = strTj + "' or CWCN='";
			strTj = strTj + strUserId;
			strTj = strTj + "' or CWKJ='";
			strTj = strTj + strUserId;
			strTj = strTj + "')";
		}
		return strTj;
	}

}
