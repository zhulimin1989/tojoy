package com.tojoy.apps.fygl.at;

import java.util.List;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;

public class getNotification extends AbstExpression {
    public String getDescription() {
        return "根据登录用户返回已经配置的人力成本台账查询条件";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getNotification(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
//        String strSqUserid = getParameter(s, 1); // 授权用户
//        String strJt = boHt.getString("RESP_DEPT");
//
//		String[] arrDep = strJt.split("/");
//		String strJtId = arrDep[0]; // 集团
//		String strRlSql = "select INF_USER,HTFL_LV1_PK,HTFL_LV2_PK,HTFL_LV3_PK,PRJ_CODE "
//				+ " from BO_TJ_HT_INF_RL where RL_JT='" + strJtId + "'";
//		List<RowMap> lsrmInRL = DBSql.getMaps(strRlSql, new Object[] {});
//
//		String strInfoUser = "";
//		if (lsrmInRL.size() > 0) {
//			for (RowMap rmInfRl : lsrmInRL) {
//				// 合同分类一级非空、合同分类二级非空、合同分类三级非空、项目非空
//				if (rmInfRl.get("HTFL_LV1_PK") != null && rmInfRl.get("HTFL_LV2_PK") != null
//						&& rmInfRl.get("HTFL_LV3_PK") != null && rmInfRl.get("PRJ_CODE") != null) {
//					if (rmInfRl.get("HTFL_LV1_PK").equals(boHt.get("CON_TYPE_LVL1"))
//							&& rmInfRl.get("HTFL_LV2_PK").equals(boHt.get("CON_TYPE_LVL2"))
//							&& rmInfRl.get("HTFL_LV3_PK").equals(boHt.get("CON_TYPE_LVL3"))
//							&& rmInfRl.get("PRJ_CODE").equals(boHt.get("PRJ_CODE"))) {
//						strInfoUser = strInfoUser + rmInfRl.getString("INF_USER");
//						strInfoUser = strInfoUser + " ";
//					}
//				}
//				// 合同分类一级非空、合同分类二级非空、合同分类三级非空、项目空
//				if (rmInfRl.get("HTFL_LV1_PK") != null && rmInfRl.get("HTFL_LV2_PK") != null
//						&& rmInfRl.get("HTFL_LV3_PK") != null && rmInfRl.get("PRJ_CODE") == null) {
//					if (rmInfRl.get("HTFL_LV1_PK").equals(boHt.get("CON_TYPE_LVL1"))
//							&& rmInfRl.get("HTFL_LV2_PK").equals(boHt.get("CON_TYPE_LVL2"))
//							&& rmInfRl.get("HTFL_LV3_PK").equals(boHt.get("CON_TYPE_LVL3"))) {
//						strInfoUser = strInfoUser + rmInfRl.getString("INF_USER");
//						strInfoUser = strInfoUser + " ";
//					}
//				}
//				// 合同分类一级非空、合同分类二级非空、合同分类三级空、项目非空
//				if (rmInfRl.get("HTFL_LV1_PK") != null && rmInfRl.get("HTFL_LV2_PK") != null
//						&& rmInfRl.get("HTFL_LV3_PK") == null && rmInfRl.get("PRJ_CODE") != null) {
//					if (rmInfRl.get("HTFL_LV1_PK").equals(boHt.get("CON_TYPE_LVL1"))
//							&& rmInfRl.get("HTFL_LV2_PK").equals(boHt.get("CON_TYPE_LVL2"))
//							&& rmInfRl.get("PRJ_CODE").equals(boHt.get("PRJ_CODE"))) {
//						strInfoUser = strInfoUser + rmInfRl.getString("INF_USER");
//						strInfoUser = strInfoUser + " ";
//					}
//				}
//				// 合同分类一级非空、合同分类二级非空、合同分类三级空、项目空
//				if (rmInfRl.get("HTFL_LV1_PK") != null && rmInfRl.get("HTFL_LV2_PK") != null
//						&& rmInfRl.get("HTFL_LV3_PK") == null && rmInfRl.get("PRJ_CODE") == null) {
//					if (rmInfRl.get("HTFL_LV1_PK").equals(boHt.get("CON_TYPE_LVL1"))
//							&& rmInfRl.get("HTFL_LV2_PK").equals(boHt.get("CON_TYPE_LVL2"))) {
//						strInfoUser = strInfoUser + rmInfRl.getString("INF_USER");
//						strInfoUser = strInfoUser + " ";
//					}
//				}
//				// 合同分类一级非空、合同分类二级空、合同分类三级空、项目非空
//				if (rmInfRl.get("HTFL_LV1_PK") != null && rmInfRl.get("HTFL_LV2_PK") == null
//						&& rmInfRl.get("HTFL_LV3_PK") == null && rmInfRl.get("PRJ_CODE") != null) {
//					if (rmInfRl.get("HTFL_LV1_PK").equals(boHt.get("CON_TYPE_LVL1"))
//							&& rmInfRl.get("PRJ_CODE").equals(boHt.get("PRJ_CODE"))) {
//						strInfoUser = strInfoUser + rmInfRl.getString("INF_USER");
//						strInfoUser = strInfoUser + " ";
//					}
//				}
//				// 合同分类一级非空、合同分类二级空、合同分类三级空、项目空
//				if (rmInfRl.get("HTFL_LV1_PK") != null && rmInfRl.get("HTFL_LV2_PK") == null
//						&& rmInfRl.get("HTFL_LV3_PK") == null && rmInfRl.get("PRJ_CODE") == null) {
//					if (rmInfRl.get("HTFL_LV1_PK").equals(boHt.get("CON_TYPE_LVL1"))) {
//						strInfoUser = strInfoUser + rmInfRl.getString("INF_USER");
//						strInfoUser = strInfoUser + " ";
//					}
//				}
//				// 合同分类一级空、合同分类二级空、合同分类三级空、项目非空
//				if (rmInfRl.get("HTFL_LV1_PK") == null && rmInfRl.get("HTFL_LV2_PK") == null
//						&& rmInfRl.get("HTFL_LV3_PK") == null && rmInfRl.get("PRJ_CODE") != null) {
//					if (rmInfRl.get("PRJ_CODE").equals(boHt.get("PRJ_CODE"))) {
//						strInfoUser = strInfoUser + rmInfRl.getString("INF_USER");
//						strInfoUser = strInfoUser + " ";
//					}
//				}
//			}
//		}
//
//		if (strInfoUser.length() > 0) {
//			strInfoUser = strInfoUser.substring(0, strInfoUser.length() - 1);
//		}

		return "";
	
    }
}
