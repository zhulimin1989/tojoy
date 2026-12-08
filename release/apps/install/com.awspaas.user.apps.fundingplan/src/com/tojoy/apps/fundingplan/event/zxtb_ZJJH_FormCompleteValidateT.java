  package com.tojoy.apps.fundingplan.event;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.BPMNError;

public class zxtb_ZJJH_FormCompleteValidateT extends InterruptListener implements InterruptListenerInterface {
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
        return "2.0";
    }

    public boolean execute(ProcessExecutionContext ctx) throws Exception {
    

      //获取bindId 
    	 BO boHtzb = ctx.getBO("BO_EU_YWXTB_MT");
		   String SSYF = boHtzb.getString("SSYF");  // 获取月份
	        
		   String bindId = ctx.getProcessInstance().getId();
		   String SSJT=boHtzb.getString("SSJT");
		   String YWX=boHtzb.getString("TBZX");
		   String SZLX =DBSql.getString(" select  SZLX  from  BO_EU_YWXTB_MT  where  bindid='"+bindId+"'");
		 //获取bindId 
		   String sql="SELECT COUNT(*) FROM BO_EU_YWXTB_MT WHERE SSYF like '"+SSYF+"%' and  SSJT='"+SSJT+"'  and TBZX='"+YWX+"' and bindId<>'"+bindId+"'   ";
			String  state=DBSql.getString(sql);
			
			System.out.println("com.awspaas.user.apps.fundingplan.zxtbhz_sql:"+sql);
			if(!state.equals("0")){
				throw new BPMNError("该业务线资金使用月（"+SSYF+"）资金计划已经提报");
			}
			
			
	        
			  String dictSql = "select * from BO_EU_XJLR_ZJT where bindid='"+bindId+"'";
		      List<RowMap> dictRowMaps = DBSql.getMaps(dictSql);
		      if  (dictRowMaps != null && dictRowMaps.size() > 0) {
		      for (RowMap boData : dictRowMaps) {
		    	  //项目名称
		          String XMMC = boData.getString("YSZJKM");
		          String xmmc =DBSql.getString("SELECT COUNT(*) FROM BO_TJ_XJLLXM_DA WHERE XL_LV2_NM='"+XMMC+"'  and (SFQY='1'or SFQY='2' ) and ( XL_LV2_PK like 'SZ%'OR XL_LV2_PK like 'LR%' )");
		          if(xmmc.equals("0")){
		        	  throw new BPMNError("预算和资金科目:"+XMMC+"  错误 ，请查证后再提交！");
		          }
		 
		      }
		     }
		       dictSql = "select * from BO_EU_XJZC_XJT where bindid='"+bindId+"'";
		       dictRowMaps = DBSql.getMaps(dictSql);
		      if  (dictRowMaps != null && dictRowMaps.size() > 0) {
		    	  for (RowMap boData : dictRowMaps) {
		    		  //项目名称
		    		  String XMMC = boData.getString("YSZJKM");
		    		  String xmmc =DBSql.getString("SELECT COUNT(*) FROM BO_TJ_XJLLXM_DA WHERE XL_LV2_NM='"+XMMC+"'  and (SFQY='1'or SFQY='2' ) and ( XL_LV2_PK like 'LC%'OR XL_LV2_PK like 'LR%' )");
		    		  if(xmmc.equals("0")){
		    			  throw new BPMNError("预算和资金科目:"+XMMC+"  错误 ，请查证后再提交！");
		    		  }
		    		  
		    	  }
		      }
	
        return true;
    }
    
  
}
