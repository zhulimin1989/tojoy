package com.tojoy.apps.fygl.at;

import java.util.List;
import java.util.Map;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;

public class getFyczUser extends AbstExpression {
	public String getDescription() {
		return "获取当前登录录用户可以处理哪些用户的费用申请";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	public getFyczUser(ExpressionContext atContext, String expressionValue) {
		super(atContext, expressionValue);
		// TODO Auto-generated constructor stub
	}

	@Override
	public String execute(String arg0) throws AWSExpressionException {
		String strUserId = getParameter(arg0, 1);
		String strJylx = getParameter(arg0, 2);
		String strDxUser = "OPERATOR ='" + strUserId + "'";
		Map<String, Object> mData = null;
		String sql = "select DJBH from BO_TJ_FYCZ_GRSQ " + " where SQ_KSR<=SYSDATE and SQ_JSR>=SYSDATE and SQ_USER='"
				+ strUserId + "' and SQ_DJLX='" + strJylx + "'";
		List<RowMap> lsData = DBSql.getMaps(sql, mData);
		if (lsData.size() > 0) {
			String strWhere = "";
			for (RowMap rmData : lsData) {
				String strSqUser = rmData.getString("DJBH");
				String[] strlist;
				strlist = strSqUser.split(",");
				for (String strTmp : strlist) {
					strWhere = strWhere + "'";
					strWhere = strWhere + strTmp;
					strWhere = strWhere + "'";
					strWhere = strWhere + ",";
				}
			}

			if (strWhere.length() > 0) {
				strWhere = strWhere.substring(0, strWhere.length() - 1);
				strDxUser = strDxUser + " OR NVL(NVL(MA_CON_NO, CON_NO),SPDH) IN(";
				strDxUser = strDxUser + strWhere;
				strDxUser = strDxUser + ")";
			}
		}
		strDxUser = strDxUser + "";
		System.out.println("com.tojoy.apps.fygl.at.getFyczUser:"+strDxUser);
		return strDxUser;
	}
}
