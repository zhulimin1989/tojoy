package com.tojoy.apps.fundingplan.event;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;

public class fdFormCompleteValidate extends InterruptListener implements InterruptListenerInterface {
	@Override
	public String getDescription() {
		return "资金计划外支出申请提交前校验";
	}

	@Override
	public String getProvider() {
		return "梁雪冬";
	}

	@Override
	public String getVersion() {
		return "1.0";
	}

	@Override
	public boolean execute(ProcessExecutionContext ctx) throws Exception {
		    List<BO> lsYgBx = ctx.getBOQuery("BO_EU_YDZJJHWC_Z").list();
	        if (lsYgBx.size() > 0) {
	        	for (BO boFkbx : lsYgBx) {
	        		//敏感字段判断
	            if (!UtilString.isEmpty(boFkbx.get("SQYY"))) {
	                String strSy = boFkbx.getString("SQYY");
	                String strMgzfSql = "select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0";
	                List<RowMap> lsMgzf = DBSql.getMaps(strMgzfSql, new Object[]{});
	                String strMgzfMsg = "";
	                for (RowMap rmMgzf : lsMgzf) {
	                    String strMgzf = rmMgzf.getString("MINGANWZ");
	                    if (strSy.indexOf(strMgzf) != -1) {
	                        strMgzfMsg = strMgzfMsg + strMgzf;
	                        strMgzfMsg = strMgzfMsg + "、";
	                    }
	                }
	                if (strMgzfMsg.length() > 0) {
	                    strMgzfMsg = strMgzfMsg.substring(0, strMgzfMsg.length() - 1);
	                    strMgzfMsg = "申请原因字段包含“" + strMgzfMsg + "”等敏感文字，删除后再提交！";
	                    throw new BPMNError(strMgzfMsg);
	                }
	              }
	        	} 
		     }
		return true;
	}

}
