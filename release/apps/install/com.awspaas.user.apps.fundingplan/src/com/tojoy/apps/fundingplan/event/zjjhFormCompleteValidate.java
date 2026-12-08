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

public class zjjhFormCompleteValidate extends InterruptListener implements InterruptListenerInterface {
    @Override
    public String getDescription() {
        return "经办人提交表单时校验子表字段数据校验";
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
	        
	        String SZLX =DBSql.getString(" select  SZLX  from  BO_EU_YWXTB_M  where  bindid='"+bindId+"'");
	        
			  String dictSql = "select * from BO_EU_ZJYWTB_S where bindid='"+bindId+"'";
		      List<RowMap> dictRowMaps = DBSql.getMaps(dictSql);
		      if  (dictRowMaps != null && dictRowMaps.size() > 0) {
		      for (RowMap boData : dictRowMaps) {
		    	  //项目名称
		          String XMMC = boData.getString("XMMC");
		          String xmmc =DBSql.getString("SELECT COUNT(*) FROM VIEW_TJ_FYXM_DA WHERE PRJNM3='"+XMMC+"'");
		          if(xmmc.equals("0")){
		        	  throw new BPMNError("项目名称:"+XMMC+"  错误 ，请查证后再提交！");
		          }
		          //指标名称
		          String ZBMC = boData.getString("ZBMC");
		          String zbmc =DBSql.getString("SELECT COUNT(*) FROM BO_EU_TBMBMX WHERE ZBMC='"+ZBMC+"' and  SZLX='"+SZLX+"'");
		          if(zbmc.equals("0")){
		        	  throw new BPMNError("指标名称:"+ZBMC+"  错误 ，请查证后再提交！");
		          }
		        //收支时间
		          String SZSJ = boData.getString("SZSJ");
		          if(!SZSJ.equals("16号前")&&!SZSJ.equals("16号后")){
		        	  throw new BPMNError("收支时间:"+SZSJ+"  错误 ，请查证后再提交！");
		          }
		 
		      }
		     }
      
        return true;
    }
    
  
}
