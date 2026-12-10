package com.awspaas.user.apps.tjapmgt.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ListenerConst;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.BPMNError;

public class DGFORM_AFTER_SAVE extends ExecuteListener {
    @Override
    public void execute(ProcessExecutionContext pec) throws Exception {
        //流程实例id
        String bindId = pec.getProcessInstance().getId();
        //记录ID
        String boId = pec.getParameterOfString(ListenerConst.FORM_EVENT_PARAM_BOID);
        //表单ID
        String formId = pec.getParameterOfString(ListenerConst.FORM_EVENT_PARAM_FORMID);
        //BO表名
        String boName = pec.getParameterOfString(ListenerConst.FORM_EVENT_PARAM_BONAME);
        
        
        String APPKEY=DBSql.getString(" select  APPKEY  from  BO_EU_FP_MS   ");
        String APPSECRET=DBSql.getString(" select  APPSECRET  from  BO_EU_FP_MS   ");
        String body="{\"appKey\":\""+APPKEY+"\", \"appSecret\":\""+APPSECRET+"\"}";
        

        throw new BPMNError("warning", "测试冲销提示！");
    }

    public String getDescription()
    {
      return "发票校验";
    }

    public String getProvider()
    {
      return "梁雪冬";
    }

    public String getVersion()
    {
      return "1.0";
    }
}
