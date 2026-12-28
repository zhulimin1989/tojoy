package com.tojoy.apps.fygl.notification;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ValueListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;

public class htInformRuleUsers extends ValueListener {

    @Override
    public String execute(ProcessExecutionContext ctx) throws Exception {
        BO boHt = ctx.getBO("BO_TJ_HTSQJL");
        String strJt = boHt.getString("RESP_DEPT");

        String[] arrDep = strJt.split("/");
        String strJtId = arrDep[0]; // 集团
        String strRlSql = "select INF_USER,HTFL_LV1_PK,HTFL_LV2_PK,HTFL_LV3_PK,PRJ_CODE from BO_TJ_HT_INF_RL where RL_JT='" + strJtId + "'";
        List<RowMap> lsrmInRL = DBSql.getMaps(strRlSql);
        StringBuilder strInfoUser = new StringBuilder();
        if (!lsrmInRL.isEmpty()) {
            for (RowMap rmInfRl : lsrmInRL) {
                // 合同分类一级非空、合同分类二级非空、合同分类三级非空、项目非空
                if (rmInfRl.get("HTFL_LV1_PK") != null && rmInfRl.get("HTFL_LV2_PK") != null
                        && rmInfRl.get("HTFL_LV3_PK") != null && rmInfRl.get("PRJ_CODE") != null) {
                    if (rmInfRl.get("HTFL_LV1_PK").equals(boHt.get("CON_TYPE_LVL1"))
                            && rmInfRl.get("HTFL_LV2_PK").equals(boHt.get("CON_TYPE_LVL2"))
                            && rmInfRl.get("HTFL_LV3_PK").equals(boHt.get("CON_TYPE_LVL3"))
                            && rmInfRl.get("PRJ_CODE").equals(boHt.get("PRJ_CODE"))) {
                        strInfoUser.append(rmInfRl.getString("INF_USER"));
                        strInfoUser.append(" ");
                    }
                }
                // 合同分类一级非空、合同分类二级非空、合同分类三级非空、项目空
                if (rmInfRl.get("HTFL_LV1_PK") != null && rmInfRl.get("HTFL_LV2_PK") != null
                        && rmInfRl.get("HTFL_LV3_PK") != null && rmInfRl.get("PRJ_CODE") == null) {
                    if (rmInfRl.get("HTFL_LV1_PK").equals(boHt.get("CON_TYPE_LVL1"))
                            && rmInfRl.get("HTFL_LV2_PK").equals(boHt.get("CON_TYPE_LVL2"))
                            && rmInfRl.get("HTFL_LV3_PK").equals(boHt.get("CON_TYPE_LVL3"))) {
                        strInfoUser.append(rmInfRl.getString("INF_USER"));
                        strInfoUser.append(" ");
                    }
                }
                // 合同分类一级非空、合同分类二级非空、合同分类三级空、项目非空
                if (rmInfRl.get("HTFL_LV1_PK") != null && rmInfRl.get("HTFL_LV2_PK") != null
                        && rmInfRl.get("HTFL_LV3_PK") == null && rmInfRl.get("PRJ_CODE") != null) {
                    if (rmInfRl.get("HTFL_LV1_PK").equals(boHt.get("CON_TYPE_LVL1"))
                            && rmInfRl.get("HTFL_LV2_PK").equals(boHt.get("CON_TYPE_LVL2"))
                            && rmInfRl.get("PRJ_CODE").equals(boHt.get("PRJ_CODE"))) {
                        strInfoUser.append(rmInfRl.getString("INF_USER"));
                        strInfoUser.append(" ");
                    }
                }
                // 合同分类一级非空、合同分类二级非空、合同分类三级空、项目空
                if (rmInfRl.get("HTFL_LV1_PK") != null && rmInfRl.get("HTFL_LV2_PK") != null
                        && rmInfRl.get("HTFL_LV3_PK") == null && rmInfRl.get("PRJ_CODE") == null) {
                    if (rmInfRl.get("HTFL_LV1_PK").equals(boHt.get("CON_TYPE_LVL1"))
                            && rmInfRl.get("HTFL_LV2_PK").equals(boHt.get("CON_TYPE_LVL2"))) {
                        strInfoUser.append(rmInfRl.getString("INF_USER"));
                        strInfoUser.append(" ");
                    }
                }
                // 合同分类一级非空、合同分类二级空、合同分类三级空、项目非空
                if (rmInfRl.get("HTFL_LV1_PK") != null && rmInfRl.get("HTFL_LV2_PK") == null
                        && rmInfRl.get("HTFL_LV3_PK") == null && rmInfRl.get("PRJ_CODE") != null) {
                    if (rmInfRl.get("HTFL_LV1_PK").equals(boHt.get("CON_TYPE_LVL1"))
                            && rmInfRl.get("PRJ_CODE").equals(boHt.get("PRJ_CODE"))) {
                        strInfoUser.append(rmInfRl.getString("INF_USER"));
                        strInfoUser.append(" ");
                    }
                }
                // 合同分类一级非空、合同分类二级空、合同分类三级空、项目空
                if (rmInfRl.get("HTFL_LV1_PK") != null && rmInfRl.get("HTFL_LV2_PK") == null
                        && rmInfRl.get("HTFL_LV3_PK") == null && rmInfRl.get("PRJ_CODE") == null) {
                    if (rmInfRl.get("HTFL_LV1_PK").equals(boHt.get("CON_TYPE_LVL1"))) {
                        strInfoUser.append(rmInfRl.getString("INF_USER"));
                        strInfoUser.append(" ");
                    }
                }
                // 合同分类一级空、合同分类二级空、合同分类三级空、项目非空
                if (rmInfRl.get("HTFL_LV1_PK") == null && rmInfRl.get("HTFL_LV2_PK") == null
                        && rmInfRl.get("HTFL_LV3_PK") == null && rmInfRl.get("PRJ_CODE") != null) {
                    if (rmInfRl.get("PRJ_CODE").equals(boHt.get("PRJ_CODE"))) {
                        strInfoUser.append(rmInfRl.getString("INF_USER"));
                        strInfoUser.append(" ");
                    }
                }
            }
        }
        if (strInfoUser.length() > 0) {
            strInfoUser = new StringBuilder(strInfoUser.substring(0, strInfoUser.length() - 1));
        }
        return strInfoUser.toString();
    }

}
