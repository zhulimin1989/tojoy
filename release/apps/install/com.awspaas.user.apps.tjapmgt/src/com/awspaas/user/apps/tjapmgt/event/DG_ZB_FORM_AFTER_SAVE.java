package com.awspaas.user.apps.tjapmgt.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;

public class DG_ZB_FORM_AFTER_SAVE extends ExecuteListener {
    @Override
    public void execute(ProcessExecutionContext pec) throws Exception {
        // 原实现为开发期测试代码（改写 REMARKS 并抛出测试冲销提示），会阻断正式流程保存。
        // 正式冲销校验逻辑尚未实现，此处保留监听器注册占位。
    }

    public String getDescription()
    {
      return "冲销校验";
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
