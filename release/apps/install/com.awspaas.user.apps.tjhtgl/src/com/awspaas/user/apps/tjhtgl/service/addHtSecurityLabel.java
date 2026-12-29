package com.awspaas.user.apps.tjhtgl.service;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.servicetask.ServiceDelegate;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.awspaas.user.apps.tjhtgl.Const.tjhtglConst;
import com.awspaas.user.apps.tjhtgl.event.htSecurityLabelThread;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class addHtSecurityLabel extends ServiceDelegate {

    private static final Logger log = LoggerFactory.getLogger(addHtSecurityLabel.class);

    @Override
    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        BO boHt = ctx.getBO("BO_EU_TJHTGLP_SPD");
        if (boHt == null) {
            log.warn("addHtSecurityLabel: BO_EU_TJHTGLP_SPD 为空，跳过添加防伪条码");
            return true;
        }
        String strApplyType = boHt.getString("APPLY_TYPE");
        String strDjbh = "";
        if ("0".equals(strApplyType)) {
            strDjbh = boHt.getString("MA_CON_NO");
        } else {
            strDjbh = boHt.getString("CON_NO");
        }
        if (UtilString.isEmpty(strDjbh)) {
            strDjbh = boHt.getString("MA_CON_NO");
        }
        String strId = boHt.getString("ID");
        if (UtilString.isEmpty(strId) || UtilString.isEmpty(strDjbh)) {
            log.warn("addHtSecurityLabel: 合同ID或单号为空，跳过添加防伪条码 strId={} strDjbh={}", strId, strDjbh);
            return true;
        }
        String strWfcSql = "SELECT ID FROM WFC_FORMFILES WHERE BOID=? AND BOFIELDNAME='ORIG_FILE'";
        String strWfcFileId = DBSql.getString(strWfcSql, new Object[]{strId});
        if (strWfcFileId == null || strWfcFileId.length() < 3) {
            return true;
        }
        String strFilePath = tjhtglConst.TJHT_FILE_PATH + "/" + strWfcFileId.substring(strWfcFileId.length() - 3) + "/"
                + strWfcFileId + "/ILE/ORIG_FILE/" + strId;
        String strClPath = strFilePath.replaceAll("/", "\\\\");
        // 自定义电子合同添加防伪条码：单次执行并等待完成，避免重复盖章
        boolean ok = htSecurityLabelThread.applyWithTimeout(strClPath, strDjbh, 15000L);
        if (!ok) {
            log.error("addHtSecurityLabel: 添加防伪条码失败 strId={} strDjbh={}", strId, strDjbh);
        }
        return true;
    }

}
