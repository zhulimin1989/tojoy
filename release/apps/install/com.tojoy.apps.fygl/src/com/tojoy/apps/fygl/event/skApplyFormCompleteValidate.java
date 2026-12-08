package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.BOQueryAPI;
import com.alipay.sofa.common.profile.StringUtil;

public class skApplyFormCompleteValidate extends InterruptListener implements InterruptListenerInterface {
    @Override
    public String getDescription() {
        return "收款制单提交时，进行流程表单办理前校验";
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
    	
    	
   
        String bindId =ctx.getProcessInstance().getId();
        
		String sql="SELECT * from  BO_TJ_YC_SK_S  WHERE bindid='"+bindId+"'";
        List<RowMap> dataList = DBSql.getMaps(sql);
        if  (dataList != null && dataList.size() > 0) {
			 for (RowMap rowMap : dataList) {
				 
				 String BUSINESS_TYPE=rowMap.getString("XJLMXXM");
				  String BUSINESS_TYPE_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_NM='"+BUSINESS_TYPE+"'";
	               
				  int BUSINESS_TYPE_iCkCnt = DBSql.getInt(BUSINESS_TYPE_Sql, "BM_CNT");
	                if (BUSINESS_TYPE_iCkCnt == 0) {
	                    throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
	                }
				 
			 }
		}
        
        
        return true;
    }
}
