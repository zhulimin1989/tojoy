package com.tojoy.apps.fundingplan.event;

import java.util.Calendar;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fundingplan.util.YsBaseUtil;
import com.tojoy.apps.fundingplan.util.baseUtil;

public class YSZXTaskAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "執行數回寫回填";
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
        String bid=DBSql.getString("select  BID  FROM  BO_EU_YSZX_YWXTB_M  WHERE  bindid='"+bindId+"'  ");
        DBSql.update("delete  from  BO_EU_YS_YWXTB_Z  where  bindid='"+bid+"'");
        SDK.getBOAPI().query("BO_EU_YSZX_YWXTB_Z").bindId(bindId).copyTo("BO_EU_YS_YWXTB_Z", bid).exec();
        baseUtil.saveAfterZXHX(bid, "BO_EU_YS_YWXTB_Z");
        String    SSJTT =DBSql.getString("select  SSJTT  from  BO_EU_YS_YWXTB_M  where  bindid ='"+bid+"'");
        String    SSYF =DBSql.getString("select  SSYF  from  BO_EU_YS_YWXTB_M  where  bindid ='"+bid+"'");
        bindId=DBSql.getString("select  bindid   from  BO_EU_YS_JTTB_M  where  SSYF ='"+SSYF+"'   and SSJT='"+SSJTT+"'");
        String  bind="(select  bindid  from   BO_EU_YS_YWXTB_M  where  SSYF ='"+SSYF+"'   and SSJTT='"+SSJTT+"')";
        
        
 	   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set ONE=(select NVL(sum(ONE), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
	   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set TWO=(select NVL(sum(TWO), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
	   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set THREE=(select NVL(sum(THREE), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
	   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set FOUR=(select NVL(sum(FOUR), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set FIVE=(select NVL(sum(FIVE), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	   
	   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set SIX=(select NVL(sum(SIX), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set SEVEN=(select NVL(sum(SEVEN), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set EIGHT=(select NVL(sum(EIGHT), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set NINE=(select NVL(sum(NINE), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set TEN=(select NVL(sum(TEN), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set ELEVEN=(select NVL(sum(ELEVEN), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set TWELVE=(select NVL(sum(TWELVE), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	   
	   
	   DBSql.update("update BO_EU_YS_JTTB_Z set  HJ=NVL(ONE,0)+NVL(TWO,0)+NVL(THREE,0)+NVL(FOUR,0)+NVL(FIVE,0)+NVL(SIX,0)+NVL(SEVEN,0)+NVL(EIGHT,0)+NVL(NINE,0)+NVL(TEN,0)+NVL(ELEVEN,0)+NVL(TWELVE,0)  where  BINDID='"+bindId+"'");
        
    }
    

    
    
}




