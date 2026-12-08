package com.awspaas.user.apps.tjhtgl.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;
import com.awspaas.user.apps.tjhtgl.Const.tjhtglConst;

public class getHtglCdblRule extends AbstExpression {
    public String getDescription() {
        return "获取配置的合同办理归档字段是否必须录入控制规则";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getHtglCdblRule(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        String strQsfs = getParameter(s, 1);
        String strTaskId = getParameter(s, 2);
        String strRtn = "0";
        String strNodeDefId = SDK.getTaskAPI().getTaskInstance(strTaskId).getActivityDefId();
        if (tjhtglConst.TJHT_YGLGY_NODES.indexOf(strNodeDefId) != -1) {
            if ("1".equals(strQsfs)) {
                strRtn = "1";
            }
        }
        if (tjhtglConst.TJHT_HTGD_JBR_NODES.indexOf(strNodeDefId) != -1) {
            strRtn = "1";
        }
        if (tjhtglConst.TJHT_HTGD_DAGL_NODES.indexOf(strNodeDefId) != -1) {
            strRtn = "1";
        }
        return strRtn;
    }
}
