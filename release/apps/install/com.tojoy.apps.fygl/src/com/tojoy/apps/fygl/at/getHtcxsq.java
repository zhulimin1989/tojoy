package com.tojoy.apps.fygl.at;

import java.util.List;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.api.LogAPI;

public class getHtcxsq extends AbstExpression {
	public String getDescription() {
		return "根据登录用户返回已经配置的查询授权结果";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	public getHtcxsq(ExpressionContext atContext, String expressionValue) {
		super(atContext, expressionValue);
		// TODO Auto-generated constructor stub
	}

	@Override
	public String execute(String arg0) throws AWSExpressionException {
		String rtnSqcxtj = "";
		String strSqUserid = getParameter(arg0, 1);
		String strSqSql = "select SQTYPE,OWNERSHIP,CON_PTY,CON_TYPE_LVL1,CON_TYPE_LVL2,CON_TYPE_LVL3 "
				+ " from BO_TJ_HTCXSQ where SQUSERID='" + strSqUserid + "'";
		List<RowMap> lsSqData = DBSql.getMaps(strSqSql, new Object[] {});
		if (lsSqData.size() > 0) {
			String strQbSql = "select COUNT(ID) AS QBCNT from BO_TJ_HTCXSQ where SQTYPE='1' AND SQUSERID='"
					+ strSqUserid + "'";
			String strQbCnt = DBSql.getString(strQbSql);
			if ("0".equals(strQbCnt)) {
				String strJkByGs = "";
				String strJkByLv1 = "";
				String strJkByLv2 = "";
				String strJkByLv3 = "";
				String strJkByQs = "";
				String strJk1 = "";
				String strJk2 = "";
				for (RowMap mSqData : lsSqData) {
					String strSqType = mSqData.get("SQTYPE").toString();
					if ("2".equals(strSqType)) {
						if (!UtilString.isEmpty(mSqData.get("OWNERSHIP"))) {
							String strOwnership = mSqData.get("OWNERSHIP").toString();
							String[] arrOS = strOwnership.split(",");
							for (String strGsdw : arrOS) {
								strJkByGs = strJkByGs + "INSTR('" + strGsdw + "',OWNERSHIP)>0";
								strJkByGs = strJkByGs + " OR ";
							}
						}
						if (!UtilString.isEmpty(mSqData.get("CON_TYPE_LVL1"))) {
							String strConTypelvl1 = mSqData.get("CON_TYPE_LVL1").toString();
							String[] arrCtl1 = strConTypelvl1.split(",");
							for (String strFl1 : arrCtl1) {
								strJkByLv1 = strJkByLv1 + "INSTR('" + strFl1 + "',CON_TYPE_LVL1)>0";
								strJkByLv1 = strJkByLv1 + " OR ";
							}
						}
						if (!UtilString.isEmpty(mSqData.get("CON_TYPE_LVL2"))) {
							String strConTypelvl2 = mSqData.get("CON_TYPE_LVL2").toString();
							String[] arrCtl2 = strConTypelvl2.split(",");
							for (String strFl2 : arrCtl2) {
								strJkByLv2 = strJkByLv2 + "INSTR('" + strFl2 + "',CON_TYPE_LVL2)>0";
								strJkByLv2 = strJkByLv2 + " OR ";
							}
						}
						if (!UtilString.isEmpty(mSqData.get("CON_TYPE_LVL3"))) {
							String strConTypelvl3 = mSqData.get("CON_TYPE_LVL3").toString();
							String[] arrCtl3 = strConTypelvl3.split(",");
							for (String strFl3 : arrCtl3) {
								strJkByLv3 = strJkByLv3 + "INSTR('" + strFl3 + "',CON_TYPE_LVL3)>0";
								strJkByLv3 = strJkByLv3 + " OR ";
							}
						}
						if (strJkByGs.length() > 0) {
							strJk1 = strJk1 + "(" + strJkByGs.substring(0, strJkByGs.length() - 3) + ") ";
							if (strJkByLv1.length() > 0) {
								strJk1 = strJk1 + " AND (" + strJkByLv1.substring(0, strJkByLv1.length() - 3) + ") ";
							}
							if (strJkByLv2.length() > 0) {
								strJk1 = strJk1 + " AND (" + strJkByLv2.substring(0, strJkByLv2.length() - 3) + ") ";
							}
							if (strJkByLv3.length() > 0) {
								strJk1 = strJk1 + " AND (" + strJkByLv3.substring(0, strJkByLv3.length() - 3) + ") ";
							}
						} else {
							if (strJkByLv1.length() > 0) {
								strJk1 = strJk1 + " (" + strJkByLv1.substring(0, strJkByLv1.length() - 3) + ") ";
								if (strJkByLv2.length() > 0) {
									strJk1 = strJk1 + " AND (" + strJkByLv2.substring(0, strJkByLv2.length() - 3)
											+ ") ";
								}
								if (strJkByLv3.length() > 0) {
									strJk1 = strJk1 + " AND (" + strJkByLv3.substring(0, strJkByLv3.length() - 3)
											+ ") ";
								}
							} else {
								if (strJkByLv2.length() > 0) {
									strJk1 = strJk1 + "(" + strJkByLv2.substring(0, strJkByLv2.length() - 3) + ") ";
									if (strJkByLv3.length() > 0) {
										strJk1 = strJk1 + " AND (" + strJkByLv3.substring(0, strJkByLv3.length() - 3)
												+ ") ";
									}
								} else {
									if (strJkByLv3.length() > 0) {
										strJk1 = strJk1 + "(" + strJkByLv3.substring(0, strJkByLv3.length() - 3) + ") ";
									}
								}
							}
						}
					} else {
						if (!UtilString.isEmpty(mSqData.get("CON_PTY"))) {
							String strConpty = mSqData.get("CON_PTY").toString();
							String[] arrConpty = strConpty.split(",");
							for (String strQsF : arrConpty) {
								strJkByQs = strJkByQs + "INSTR(CON_PTY,'" + strQsF + "')>0";
								strJkByQs = strJkByQs + " OR ";
							}
						}
						if (!UtilString.isEmpty(mSqData.get("CON_TYPE_LVL1"))) {
							String strConTypelvl1 = mSqData.get("CON_TYPE_LVL1").toString();
							String[] arrCtl1 = strConTypelvl1.split(",");
							for (String strFl1 : arrCtl1) {
								strJkByLv1 = strJkByLv1 + "INSTR('" + strFl1 + "',CON_TYPE_LVL1)>0";
								strJkByLv1 = strJkByLv1 + " OR ";
							}
						}
						if (!UtilString.isEmpty(mSqData.get("CON_TYPE_LVL2"))) {
							String strConTypelvl2 = mSqData.get("CON_TYPE_LVL2").toString();
							String[] arrCtl2 = strConTypelvl2.split(",");
							for (String strFl2 : arrCtl2) {
								strJkByLv2 = strJkByLv2 + "INSTR('" + strFl2 + "',CON_TYPE_LVL2)>0";
								strJkByLv2 = strJkByLv2 + " OR ";
							}
						}
						if (!UtilString.isEmpty(mSqData.get("CON_TYPE_LVL3"))) {
							if (null != mSqData.get("CON_TYPE_LVL3")) {
								String strConTypelvl3 = mSqData.get("CON_TYPE_LVL3").toString();
								String[] arrCtl3 = strConTypelvl3.split(",");
								for (String strFl3 : arrCtl3) {
									strJkByLv3 = strJkByLv3 + "INSTR('" + strFl3 + "',CON_TYPE_LVL3)>0";
									strJkByLv3 = strJkByLv3 + " OR ";
								}
							}
						}
						if (strJkByQs.length() > 0) {
							strJk2 = strJk2 + "(" + strJkByQs.substring(0, strJkByQs.length() - 3) + ") ";
							if (strJkByLv1.length() > 0) {
								strJk2 = strJk2 + " AND (" + strJkByLv1.substring(0, strJkByLv1.length() - 3) + ") ";
							}
							if (strJkByLv2.length() > 0) {
								strJk2 = strJk2 + " AND (" + strJkByLv2.substring(0, strJkByLv2.length() - 3) + ") ";
							}
							if (strJkByLv3.length() > 0) {
								strJk2 = strJk2 + " AND (" + strJkByLv3.substring(0, strJkByLv3.length() - 3) + ") ";
							}
						} else {
							if (strJkByLv1.length() > 0) {
								strJk2 = strJk2 + " (" + strJkByLv1.substring(0, strJkByLv1.length() - 3) + ") ";
								if (strJkByLv2.length() > 0) {
									strJk2 = strJk2 + " AND (" + strJkByLv2.substring(0, strJkByLv2.length() - 3)
											+ ") ";
								}
								if (strJkByLv3.length() > 0) {
									strJk2 = strJk2 + " AND (" + strJkByLv3.substring(0, strJkByLv3.length() - 3)
											+ ") ";
								}
							} else {
								if (strJkByLv2.length() > 0) {
									strJk2 = strJk2 + "(" + strJkByLv2.substring(0, strJkByLv2.length() - 3) + ") ";
									if (strJkByLv3.length() > 0) {
										strJk2 = strJk2 + " AND (" + strJkByLv3.substring(0, strJkByLv3.length() - 3)
												+ ") ";
									}
								} else {
									if (strJkByLv3.length() > 0) {
										strJk2 = strJk2 + "(" + strJkByLv3.substring(0, strJkByLv3.length() - 3) + ") ";
									}
								}
							}
						}
					}
				}
				String strTjTmp = "";
				if (strJk1.length() > 0) {
					strTjTmp = strTjTmp + "(" + strJk1 + ")";
					if (strJk2.length() > 0) {
						strTjTmp = strTjTmp + " OR (" + strJk2 + ")";
					}
				} else {
					if (strJk2.length() > 0) {
						strTjTmp = strTjTmp + "(" + strJk2 + ")";
					}
				}

				rtnSqcxtj = "APV_ST!='草稿' AND OPERATOR='" + strSqUserid + "'";
				if (strTjTmp.length() > 0) {
					rtnSqcxtj = rtnSqcxtj + " OR (" + strTjTmp + ")";
				}
			} else {
				rtnSqcxtj = "APV_ST!='草稿'";
			}
		} else {
			rtnSqcxtj = "APV_ST!='草稿' AND OPERATOR='" + strSqUserid + "'";
		}
		LogAPI.getLogger(this.getClass()).info(strSqUserid + "的合同查询条件" + rtnSqcxtj);
		System.out.println("com.tojoy.apps.fygl.at.getHtcxsq_rtnSqcxtj:"+rtnSqcxtj);
		return rtnSqcxtj;
	}

}
