package com.tojoy.apps.fygl.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;
import com.tojoy.apps.fygl.Const.fyglConst;

public class getFxyxhhBranch extends AbstExpression {
	public String getDescription() {
		return "判断是否满足走特殊流程分支";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	public getFxyxhhBranch(ExpressionContext atContext, String expressionValue) {
		super(atContext, expressionValue);
		// TODO Auto-generated constructor stub
	}

	@Override
	public String execute(String arg0) throws AWSExpressionException {
		String strBindid = getParameter(arg0, 1); // 流程实例ID
		String strBusiType = getParameter(arg0, 2); // 合同或报销冲账分类（1:合同、非合同支出计划；2:报销、冲帐报）
		String strProcessType = getParameter(arg0, 3); // 特殊流程分类(1:海南天九号;2:通航城市公司;3:共聚共赢;4:国际)
		String strRtnFlg = "";
		// 海南天九号
		if ("1".equals(strProcessType)) {
			if ("1".equals(strBusiType)) {
				// 合同、非合同支出计划
				String strHtSql = "select COUNT(BINDID) AS BIND_CNT from BO_TJ_HTQYF where HTSHDW='1' and CUST_NM in ("
						+ fyglConst.TJH_YXHH_GLF + ") and BINDID='" + strBindid + "'";
				int iHtCnt = DBSql.getInt(strHtSql, "BIND_CNT");
				if (iHtCnt > 0) {
					strRtnFlg = "1";
				} else {
					strRtnFlg = "0";
				}
			} else {
				// 报销、冲帐报
				String strZfSql = "select COUNT(BINDID) AS BIND_CNT from BO_TJ_YC_FKBX_M where FKDW in ("
						+ fyglConst.TJH_YXHH_GLF + ") and BINDID='" + strBindid + "'";
				int iHtCnt = DBSql.getInt(strZfSql, "BIND_CNT");
				if (iHtCnt > 0) {
					strRtnFlg = "1";
				} else {
					strRtnFlg = "0";
				}
			}
		}

		// 通航城市公司
		if ("2".equals(strProcessType)) {
			if ("1".equals(strBusiType)) {
				// 合同、非合同支出计划
				String strHtSql = "select COUNT(BINDID) AS BIND_CNT from BO_TJ_HTQYF where HTSHDW='1' and CUST_NM in ("
						+ fyglConst.TH_CSGS_GLF + ") and BINDID='" + strBindid + "'";
				int iHtCnt = DBSql.getInt(strHtSql, "BIND_CNT");
				if (iHtCnt > 0) {
					strRtnFlg = "2";
				} else {
					strRtnFlg = "0";
				}
			} else {
				// 报销、冲帐报
				String strZfSql = "select COUNT(BINDID) AS BIND_CNT from BO_TJ_YC_FKBX_M where FKDW in ("
						+ fyglConst.TH_CSGS_GLF + ") and BINDID='" + strBindid + "'";
				int iHtCnt = DBSql.getInt(strZfSql, "BIND_CNT");
				if (iHtCnt > 0) {
					strRtnFlg = "2";
				} else {
					strRtnFlg = "0";
				}
			}
		}
		
		// 共聚共赢
		if ("3".equals(strProcessType)) {
			if ("1".equals(strBusiType)) {
				// 合同、非合同支出计划
				String strHtSql = "select COUNT(BINDID) AS BIND_CNT from BO_TJ_HTQYF where HTSHDW='1' and CUST_NM in ("
						+ fyglConst.GJ_GY_GLF + ") and BINDID='" + strBindid + "'";
				int iHtCnt = DBSql.getInt(strHtSql, "BIND_CNT");
				if (iHtCnt > 0) {
					strRtnFlg = "3";
				} else {
					strRtnFlg = "0";
				}
			} else {
				// 报销、冲帐报
				String strZfSql = "select COUNT(BINDID) AS BIND_CNT from BO_TJ_YC_FKBX_M where FKDW in ("
						+ fyglConst.GJ_GY_GLF + ") and BINDID='" + strBindid + "'";
				int iHtCnt = DBSql.getInt(strZfSql, "BIND_CNT");
				if (iHtCnt > 0) {
					strRtnFlg = "3";
				} else {
					strRtnFlg = "0";
				}
			}
		}
		// 国际
		if ("4".equals(strProcessType)) {
			if ("2".equals(strBusiType)) {
				// 报销、冲帐报
				String strZfSql = "select COUNT(BINDID) AS BIND_CNT from BO_TJ_YC_FKBX_M where FKDW in ("
						+ fyglConst.GJJT_NAMES + ") and BINDID='" + strBindid + "'";
				int iHtCnt = DBSql.getInt(strZfSql, "BIND_CNT");
				if (iHtCnt > 0) {
					strRtnFlg = "4";
				} else {
					strRtnFlg = "0";
				}
			}
		}
		return strRtnFlg;
	}

}
