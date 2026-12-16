package com.awspaas.user.apps.tjhtgl.service;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.servicetask.ServiceDelegate;
import com.actionsoft.bpms.util.DBSql;
import com.awspaas.user.apps.tjhtgl.Const.tjhtglConst;
import com.awspaas.user.apps.tjhtgl.event.htSecurityLabelThread;

public class addHtSecurityLabel extends ServiceDelegate {

    @Override
    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        BO boHt = ctx.getBO("BO_EU_TJHTGLP_SPD");
        String strApplyType = boHt.getString("APPLY_TYPE");
        String strDjbh = "";
        if ("0".equals(strApplyType)) {
            strDjbh = boHt.getString("MA_CON_NO");
        } else {
            strDjbh = boHt.getString("CON_NO");
        }
        String strFileId = boHt.getString("ORIG_FILE");
        String strId = boHt.getString("ID");
        String strWfcSql = "SELECT ID FROM WFC_FORMFILES WHERE BOID='" + strId + "' AND BOFIELDNAME='ORIG_FILE'";
        String strWfcFileId = DBSql.getString(strWfcSql);
        if (strWfcFileId.length() < 3) {
            return true;
        }
        String strFilePath = tjhtglConst.TJHT_FILE_PATH + "/" + strWfcFileId.substring(strWfcFileId.length() - 3) + "/"
                + strWfcFileId + "/ILE/ORIG_FILE/" + strFileId;
        String strClPath = strFilePath.replaceAll("/", "\\\\");
        // 自定义电子合同添加防伪条码线程
        htSecurityLabelThread runnable = new htSecurityLabelThread(strClPath, strDjbh);
        Thread thread = new Thread(runnable, "电子合同添加防伪条码子线程");
        thread.start();
        // 睡9秒
        Thread.sleep(5000L);
        // 停止线程
        runnable.stopThread(true);
        return true;
    }

}
