  package com.awspaas.user.apps.tjhtgl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.exception.BPMNError;

public class htDqFormCompleteValidate extends InterruptListener implements InterruptListenerInterface {
    @Override
    public String getDescription() {
        return "经办人提交时进行电签校验";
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
    	 BO boHtzb = ctx.getBO("BO_EU_TJHTGLP_SPD");
        //使用事件上下文，直接判断 审核菜单是不是电签
        Boolean c1 = ctx.isChoiceActionMenu("电签");
        
         if(c1){
        	//存档文件
             String ARCHIVES_FILE = boHtzb.getString("ARCHIVES_FILE");
            //电签平台
             String DQPT = boHtzb.getString("DQPT"); 
             if(ARCHIVES_FILE.isEmpty()){
                throw new BPMNError("电签合同请上传存档文件！");
             }
             if(DQPT.isEmpty()){
                 throw new BPMNError("电签合同请填写电签平台！");
              }
         }
      
        return true;
    }
}
