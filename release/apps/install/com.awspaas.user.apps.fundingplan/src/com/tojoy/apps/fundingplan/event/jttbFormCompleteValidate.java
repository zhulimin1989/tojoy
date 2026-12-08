  package com.tojoy.apps.fundingplan.event;

import java.util.Calendar;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.BPMNError;
import com.tojoy.apps.fundingplan.util.publicBaseUtil;

public class jttbFormCompleteValidate extends InterruptListener implements InterruptListenerInterface {
    @Override
    public String getDescription() {
        return "经办人提交表单时校验";
    }

    @Override
    public String getProvider() {
        return "梁雪冬";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    public boolean execute(ProcessExecutionContext ctx) throws Exception {
    

		   //获取bindId 
	        String bindId = ctx.getProcessInstance().getId();
	        
			  String dictSql = "select SSYSM,WLSYSM from BO_EU_JTTB_Z where bindid='"+bindId+"'";
		      List<RowMap> dictRowMaps = DBSql.getMaps(dictSql);
		      if  (dictRowMaps != null && dictRowMaps.size() > 0) {
		      for (RowMap boData : dictRowMaps) {
		    	  //所属月份编制说明 
		          String SSYSM = boData.getString("SSYSM");
		          publicBaseUtil.MINGANWZ(SSYSM,"所属月份编制说明");
		          //未来三个月编制说明  
		          String WLSYSM = boData.getString("WLSYSM");
		          publicBaseUtil.MINGANWZ(WLSYSM,"未来三个月编制说明 ");
		      }
		     }
      
        return true;
    }
    
  
}
