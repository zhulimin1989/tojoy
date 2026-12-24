package com.tojoy.apps.fygl.event;

import java.util.List;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;

public class clbzCompleteValidate extends InterruptListener implements InterruptListenerInterface {

    @Override
    public String getDescription() {
        return "差旅补助在经办人提交时，进行流程表单办理前校验敏感字";
    }

    @Override
    public String getProvider() {
        return "梁雪冬";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    @Override
    public boolean execute(ProcessExecutionContext ctx) throws Exception {

        //获取bindId
        String bindId = ctx.getProcessInstance().getId();
        String dictSql = "select * from BO_EU_TRAVEL_SUBSIDY where bindid='" + bindId + "'";
        List<RowMap> dictRowMaps = DBSql.getMaps(dictSql);
        if (dictRowMaps != null && dictRowMaps.size() > 0) {
            for (RowMap boData : dictRowMaps) {
                //扣款理由
                String FK_WHERE = boData.getString("CCSY");

                if (!UtilString.isEmpty(FK_WHERE)) {
                    String strSy = FK_WHERE;
                    String strMgzfSql = "select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0";
                    List<RowMap> lsMgzf = DBSql.getMaps(strMgzfSql, new Object[]{});
                    String strMgzfMsg = "";
                    for (RowMap rmMgzf : lsMgzf) {
                        String strMgzf = rmMgzf.getString("MINGANWZ");
                        if (strSy.indexOf(strMgzf) != -1) {
                            strMgzfMsg = strMgzfMsg + strMgzf;
                            strMgzfMsg = strMgzfMsg + "、";
                        }
                    }
                    if (!strMgzfMsg.isEmpty()) {
                        strMgzfMsg = strMgzfMsg.substring(0, strMgzfMsg.length() - 1);
                        strMgzfMsg = "备注字段包含“" + strMgzfMsg + "”等敏感文字，删除后再提交！";
                        throw new BPMNError("dgApplyFormCompleteValidate01", strMgzfMsg);
                    }
                }
            }
        }
        return true;
    }

}
