package com.awspaas.user.apps.tjapmgt.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;

public class DGFORM_AFTER_SAVE extends ExecuteListener {
    @Override
    public void execute(ProcessExecutionContext pec) throws Exception {
        // 原实现仅包含开发期“测试冲销提示”中断及未使用的发票密钥读取，正式逻辑尚未实现。
        // 保留监听器注册占位但不阻断表单保存。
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
