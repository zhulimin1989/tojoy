  package com.awspaas.user.apps.tjhtgl.event;

import java.math.BigDecimal;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;

public class jbrCdWjFormCompleteValidate extends InterruptListener implements InterruptListenerInterface {
    @Override
    public String getDescription() {
        return "经办人提交时进行流程表单办理前校验存档文件";
    }

    @Override
    public String getProvider() {
        return "梁雪冬";
    }

    @Override
    public String getVersion() {
        return "1.0.0";
    }

    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        BO boHtzb = ctx.getBO("BO_EU_TJHTGLP_SPD");
        

        String ORIG_FILE = boHtzb.getString("ARCHIVES_FILE");
        
        if(ORIG_FILE.indexOf("&")!=-1){
        	throw new BPMNError("存档文件附件名称不能包含特殊字符，请修改名称后重新上传！");
        	
        }
      
        return true;
    }
}
