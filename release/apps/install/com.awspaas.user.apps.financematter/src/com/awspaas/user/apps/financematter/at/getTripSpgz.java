package com.awspaas.user.apps.financematter.at;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

import java.util.List;

public class getTripSpgz extends AbstExpression {
    public String getDescription() {
        return "根据流程实例和节点信息获取是否经过当前审批节点";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getTripSpgz(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        String strBindId = getParameter(s, 1);
        String strNodeId = getParameter(s, 2);
        String strLb = getParameter(s, 3);
        String strRtnVal = "0";
        String strBoMid = "";
        String strBoSid = "";
        if ("1".equals(strLb)) {
            strBoMid = "BO_EU_BIZTRIPAPP"; // 出差申请
        } else {
            strBoMid = "BO_EU_BIZCARSAPP"; // 用车申请
        }
        BO boMData = SDK.getBOAPI().query(strBoMid).addQuery("BINDID=", strBindId).detail();
        String strDefId = boMData.getProcessDefId();
        String strDepPathId = boMData.getString("APPDEPT_ID");
        String strCjUser = boMData.getCreateUser();
        String[] arrDept;
        arrDept = strDepPathId.split("/");
        String strJtid = "";
        String strYjDwid = "";
        for (int i = 0; i < arrDept.length; i++) {
            if (i == 0) {
                strJtid = arrDept[i];
            }
            if (i == 1) {
                strYjDwid = arrDept[i];
            }
        }
        // obj_eb84af2d0cab469bad3847ec300f0ae8:出差申请|obj_bfdcd98a3bc64cc18464623efb879093:用车申请
        List<BO> lsRuleData = SDK.getBOAPI().query("BO_EU_CLSPGZ").addQuery("PROCESS_DEFID=", strDefId)
                .addQuery("GROUP_ID=", strJtid).list();
        for (BO boRule : lsRuleData) {
            String strSpecial = boRule.getString("IS_SPECIAL");
            if ("0".equals(strSpecial)) {
                String strRulepzjg = "";
                // 直属上级
                if ("1".equals(strNodeId)) {
                    strRulepzjg = boRule.getString("IS_APPLY_SJ");
                }
                // 单位负责人
                if ("2".equals(strNodeId)) {
                    strRulepzjg = boRule.getString("IS_APPLY_ZX");
                }
                // 分管领导
                if ("3".equals(strNodeId)) {
                    strRulepzjg = boRule.getString("IS_APPLY_FG");
                }
                // CEO
                if ("4".equals(strNodeId)) {
                    strRulepzjg = boRule.getString("IS_APPLY_CEO");
                    // 通航集团
                    if ("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb".equals(strJtid)) {
                        String strZssjSql = "SELECT ISMANAGER FROM ORGUSER WHERE USERID='" + strCjUser + "'";
                        int iIsglz = DBSql.getInt(strZssjSql, "ISMANAGER");
                        if (iIsglz == 1) {
                            strRulepzjg = "1";
                        }
                    }
                }
                // 总裁
                if ("5".equals(strNodeId)) {
                    strRulepzjg = boRule.getString("IS_APPLY_ZC");
                }
                // 董事长
                if ("6".equals(strNodeId)) {
                    strRulepzjg = boRule.getString("IS_APPLY_DS");
                }
                if ("1".equals(strRulepzjg)) {
                    strRtnVal = "1";
                }
                break;
            } else {
                String strDeptid = boRule.getString("UNIT_LV1");
                if (strYjDwid.equals(strDeptid)) {
                    String strRulepzjg = "";
                    // 直属上级
                    if ("1".equals(strNodeId)) {
                        strRulepzjg = boRule.getString("IS_APPLY_SJ");
                    }
                    // 单位负责人
                    if ("2".equals(strNodeId)) {
                        strRulepzjg = boRule.getString("IS_APPLY_ZX");
                    }
                    // 分管领导
                    if ("3".equals(strNodeId)) {
                        strRulepzjg = boRule.getString("IS_APPLY_FG");
                    }
                    // CEO
                    if ("4".equals(strNodeId)) {
                        strRulepzjg = boRule.getString("IS_APPLY_CEO");
                    }
                    // 总裁
                    if ("5".equals(strNodeId)) {
                        strRulepzjg = boRule.getString("IS_APPLY_ZC");
                    }
                    // 董事长
                    if ("6".equals(strNodeId)) {
                        strRulepzjg = boRule.getString("IS_APPLY_DS");
                    }
                    if ("1".equals(strRulepzjg)) {
                        strRtnVal = "1";
                    }
                    break;
                }
            }
        }
        return strRtnVal;
    }
}
