package com.awspaas.user.apps.tianjiu.base.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;

import java.math.BigDecimal;
import java.util.List;

public class getPassedFlgByHtbl extends AbstExpression {
	public String getDescription() {
		return "按配置的财务决策权限和合同办理审批规则判断是否经办当前审批节点";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	public getPassedFlgByHtbl(ExpressionContext atContext, String expressionValue) {
		super(atContext, expressionValue);
		// TODO Auto-generated constructor stub
	}

	@Override
	public String execute(String expression) throws AWSExpressionException {
		String strSlId = getParameter(expression, 1); // 流程实例ID
		String strJcwd = getParameter(expression, 2); // 决策功能块
		String strSpNode = getParameter(expression, 3); // 审批节点

		String strHtSql = "select RESP_DEPT,CON_TYPE_ID,PRJ_CODE,CON_AMT from BO_TJ_HTSQJL where BINDID='" + strSlId
				+ "'";
		RowMap rmHt = DBSql.getMap(strHtSql, new Object[] {});
		String strDeptPath = rmHt.getString("RESP_DEPT");
		String[] arrDepPathId;
		arrDepPathId = strDeptPath.split("/");
		String strJtId = arrDepPathId[0];
		String strYjId = arrDepPathId[1];

		String strHtfl = rmHt.getString("CON_TYPE_ID");
		String strGzSql = "select HTXMPK,GZYWXBM,HTBLSP_NODE from BO_EU_HTBLGZ where GZJTNO='" + strJtId
				+ "' and HTFLPK='" + strHtfl + "' and HTBLSP_NODE='" + strSpNode + "'";
		List<RowMap> lsGz = DBSql.getMaps(strGzSql, new Object[] {});
		if (lsGz.size() > 0) {
			boolean isPassedFlg = false;
			String strXmpk = "";
			if (!UtilString.isEmpty(rmHt.get("PRJ_CODE"))) {
				strXmpk = rmHt.getString("PRJ_CODE");
			}
			for (RowMap rmGz : lsGz) {
				if (!UtilString.isEmpty(rmGz.get("HTXMPK")) && !UtilString.isEmpty(rmGz.get("GZYWXBM"))) {
					if (strXmpk.equals(rmGz.get("HTXMPK")) && strYjId.equals(rmGz.get("GZYWXBM"))) {
						isPassedFlg = true;
					}
				} else {
					if (!UtilString.isEmpty(rmGz.get("HTXMPK"))) {
						if (strXmpk.equals(rmGz.get("HTXMPK"))) {
							isPassedFlg = true;
						}
					}
					if (!UtilString.isEmpty(rmGz.get("GZYWXBM"))) {
						if (strYjId.equals(rmGz.get("GZYWXBM"))) {
							isPassedFlg = true;
						}
					}
				}
			}
			if (isPassedFlg) {
				String strConAmt = rmHt.getString("CON_AMT");
				// JCWD01:集团|JCWD02:部门
				String strJcSql = "";
				if ("JCWD01".equals(strJcwd)) {
					strJcSql = "select D.JCJE from BO_EU_CWJCQX_M M,BO_EU_CWJCQX_D D "
							+ " where D.JCWD='JCWD01' and M.JCJTNO='" + strJtId + "' and M.JCGNMK='ZTGN001'";
				} else {
					strJcSql = "select D.JCJE from BO_EU_CWJCQX_M M,BO_EU_CWJCQX_D D "
							+ " where D.JCWD='JCWD02' and M.JCJTNO='" + strJtId
							+ "' and M.JCGNMK='ZTGN001' and JCBMNO='" + strYjId + "'";
				}
				String strJcje = DBSql.getString(strJcSql);
				if (UtilString.isNotEmpty(strJcje)) {
					BigDecimal bdJcje = new BigDecimal(strJcje);
					BigDecimal bdConAmt = new BigDecimal(strConAmt);
					if (bdConAmt.compareTo(bdJcje) >= 0) {
						return "1";
					}
				}
			}
		}
		return "0";
	}

}
