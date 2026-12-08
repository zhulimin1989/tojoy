  package com.awspaas.user.apps.tjhtgl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.bpmn.engine.listener.ListenerConst;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.BPMNError;

public class jbrNodeFormBeforeRemove extends InterruptListener implements InterruptListenerInterface {
    @Override
    public String getDescription() {
        return "子表删除前事件，已经发生资金往来的资金计划不允许删除";
    }

    @Override
    public String getProvider() {
        return "梁雪冬";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    public boolean execute(ProcessExecutionContext param) throws Exception {
    	
    	  BO boHtzb = param.getBO("BO_EU_TJHTGLP_SPD");
    	  //申请类型
          String SQLX = boHtzb.getString("SQLX");
         // 单据编号
          String MA_CON_NO = boHtzb.getString("MA_CON_NO");
          System.out.println("jbrNodeFormBeforeRemove_SQLX:"+SQLX);
          //BO表名
          String boName = param.getParameterOfString(ListenerConst.FORM_EVENT_PARAM_BONAME);
          
          System.out.println("jbrNodeFormBeforeRemove_boName:"+boName);
    	if(SQLX.equals("变更")&&boName.equals("BO_EU_TJHTGLS_ZFP")){
       //即将被删除的记录，可用与校验该数据是否存在依赖关系，是否可被删除等
        BO bo = (BO) param.getParameter(ListenerConst.FORM_EVENT_PARAM_REMOVED_BO);
        
        String  PAYEE_PK=bo.getString("PAYEE_PK");
        System.out.println("jbrNodeFormBeforeRemove_PAYEE_PK:"+PAYEE_PK);
        String  bl=DBSql.getString("select count(*)  from  BO_EU_APMGT_DGM where PAYEE_PK='"+PAYEE_PK+"' and  CONTRACT_NUMBER='"+MA_CON_NO+"'");
        System.out.println("jbrNodeFormBeforeRemove_bl:"+bl);
        if(!bl.equals("0")){
        	//throw new BPMNError("0314","数据被使用，不能进行删除操作");
        	throw new BPMNError("数据已被引用，不能进行删除操作");
        }
        
    	}
      
        return true;
    }
}
