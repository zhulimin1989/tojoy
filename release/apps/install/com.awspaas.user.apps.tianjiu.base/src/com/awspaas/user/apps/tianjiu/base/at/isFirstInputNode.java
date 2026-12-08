package com.awspaas.user.apps.tianjiu.base.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;
import com.awspaas.user.apps.tianjiu.base.util.tianjiuBaseConst;

public class isFirstInputNode extends AbstExpression {
    public String getDescription() {
        return "判断当前节点是否为首次经过经办人制单";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public isFirstInputNode(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        String strTaskInstId = getParameter(s, 1); // 流程实例ID
        String strScopeid = SDK.getTaskAPI().getTaskInstance(strTaskInstId).getScopeId();
        String strRtn = "0";
        if (tianjiuBaseConst.BPM_TASK_SCOPEID.equals(strScopeid)) {
            strRtn = "1";
        }
        return strRtn;
    }
}
