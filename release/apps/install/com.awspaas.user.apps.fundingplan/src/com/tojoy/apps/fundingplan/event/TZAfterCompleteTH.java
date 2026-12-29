package com.tojoy.apps.fundingplan.event;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.tojoy.apps.fundingplan.util.baseUtil;

public class TZAfterCompleteTH extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "调整调剂申请单回写";
    }

    @Override
    public String getProvider() {
        return "梁雪冬";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    public void execute(ProcessExecutionContext ctx) throws Exception {
    	
    	//获取bindId 
        String bindId = ctx.getProcessInstance().getId();    
        
        String strState = ctx.getProcessInstance().getControlState();
        if ("end".equals(strState)) {
        	
            //获取bindId 
          	 BO boHtzb = ctx.getBO("BO_EU_ADJUST");
          	String SSYF = boHtzb.getString("YSQJ") ;
          	String YWX = boHtzb.getString("YWX") ;
          	 //集团
			 String  SSJT = DBSql.getString("select SSJT from   BO_EU_YWXWH  where YWX='"+YWX+"'");
          	
            String THREEBINDID = DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='" + SSYF + "' ORDER BY CREATEDATE DESC");
            //资金集团计划BINDID
            String TWOBINDID = DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='" + SSYF + "'  and  SSJT='" + SSJT + "' ORDER BY CREATEDATE DESC");
            //资金集团计划BINDID
            String ONEBINDID = DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='" + SSYF + "'  and  SSJT='" + SSJT + "'  and TBZX='" + YWX + "' ORDER BY CREATEDATE DESC");

            String dictSql = "select * from BO_EU_ADJUST_C where bindid='" + bindId + "'";
            List<RowMap> dictRowMaps = DBSql.getMaps(dictSql);
            boolean updatedThree = false;
            boolean updatedTwo = false;
            boolean updatedOne = false;
            // 收款信息
            if (dictRowMaps != null && dictRowMaps.size() > 0) {
                for (RowMap boData : dictRowMaps) {
                    String TZJE = baseUtil.normalizeNumber(boData.getString("TZJE"));
                    //业务类型名称
                    String YSZJKM = boData.getString("ZBMC");
                    if (YSZJKM == null) {
                        continue;
                    }
                    if (THREEBINDID != null && !THREEBINDID.isEmpty()) {
                        DBSql.update("update BO_EU_NDJYHZS_TJJT SET YSTZJ=NVL(YSTZJ,0)+" + TZJE + "   where  bindid='" + THREEBINDID + "'  and   ZBMC='" + YSZJKM + "'");
                        DBSql.update("update BO_EU_NDJYHZS_TJJT SET NDYSHJ= NVL(NDYSHJ,0) + " + TZJE + "  where  bindid='" + THREEBINDID + "'   and   ZBMC='" + YSZJKM + "'");
                        updatedThree = true;
                    }
                    if (TWOBINDID != null && !TWOBINDID.isEmpty()) {
                        DBSql.update("update BO_EU_NDJYHZ_JT SET YSTZJ=NVL(YSTZJ,0)+" + TZJE + "    where  bindid='" + TWOBINDID + "'  and   ZBMC='" + YSZJKM + "'");
                        DBSql.update("update BO_EU_NDJYHZ_JT SET NDYSHJ= NVL(NDYSHJ,0) + " + TZJE + "  where  bindid='" + TWOBINDID + "'  and   ZBMC='" + YSZJKM + "'");
                        updatedTwo = true;
                    }
                    if (ONEBINDID != null && !ONEBINDID.isEmpty()) {
                        DBSql.update("update BO_EU_NDJY_S SET YSTZJ=NVL(YSTZJ,0)+" + TZJE + "    where  bindid='" + ONEBINDID + "'  and   ZBMC='" + YSZJKM + "'");
                        DBSql.update("update BO_EU_NDJY_S SET NDYSHJ= NVL(NDYSHJ,0) + " + TZJE + "  where  bindid='" + ONEBINDID + "'  and   ZBMC='" + YSZJKM + "'");
                        updatedOne = true;
                    }
                }
            }
            // 所有明细金额累加完成后，按汇总表各重算一次层级合计（原来在循环内逐行重复全量重算）
            if (updatedThree) {
                baseUtil.hxzxsSumNDDCL(THREEBINDID, "BO_EU_NDJYHZS_TJJT", "YSTZJ");
            }
            if (updatedTwo) {
                baseUtil.hxzxsSumNDDCL(TWOBINDID, "BO_EU_NDJYHZ_JT", "YSTZJ");
            }
            if (updatedOne) {
                baseUtil.hxzxsSumNDDCL(ONEBINDID, "BO_EU_NDJY_S", "YSTZJ");
            }

            }
    }
    
	
    
}
