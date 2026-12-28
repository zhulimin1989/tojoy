package com.tojoy.apps.fygl.event;

import java.util.List;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;

public class jgYstbFormAfterSave extends ExecuteListener {

    @Override
    public String getDescription() {
        return "经管预算编报子表点击保存按钮保存数据后，按层级合算填报数据更新数据";
    }

    @Override
    public String getProvider() {
        return "张志东";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    @Override
    public void execute(ProcessExecutionContext param) throws Exception {
        String strBindId = param.getProcessInstance().getId();
        // 每次清空以前汇总结果，重新计算
        String strCxjs = "update BO_TJ_JG_YSBM set CARRIER=0 where ISLAST!='1' and BINDID='" + strBindId + "'";
        DBSql.update(strCxjs);

        String strLeafSql = "select SUBJECTPNO from BO_TJ_JG_YSBM where BINDID='" + strBindId
                + "' and ISLAST='1' GROUP BY SUBJECTPNO";
        List<RowMap> lsLeafData = DBSql.getMaps(strLeafSql, new Object[]{});
        StringBuilder strHjFw = new StringBuilder();
        if (!lsLeafData.isEmpty()) {
            for (RowMap rmLeafData : lsLeafData) {
                yujeHj(strBindId, rmLeafData.getString("SUBJECTPNO"));
                strHjFw.append("'");
                strHjFw.append(rmLeafData.getString("SUBJECTPNO"));
                strHjFw.append("',");
            }

            // 循环递归合计子级的预算到上级的预算科目
            boolean bLoop = true;
            do {
                strLeafSql = "";
                if (strHjFw.length() > 0) {
                    strHjFw = new StringBuilder(strHjFw.substring(0, strHjFw.length() - 1));
                }
                strLeafSql = "select SUBJECTPNO from BO_TJ_JG_YSBM where BINDID='" + strBindId + "' and SUBJECTNO in("
                        + strHjFw + ") GROUP BY SUBJECTPNO";
                lsLeafData = DBSql.getMaps(strLeafSql, new Object[]{});
                if (!lsLeafData.isEmpty()) {
                    strHjFw = new StringBuilder();
                    for (RowMap rmLeafData : lsLeafData) {
                        yujeHj(strBindId, rmLeafData.getString("SUBJECTPNO"));
                        strHjFw.append("'");
                        strHjFw.append(rmLeafData.getString("SUBJECTPNO"));
                        strHjFw.append("',");
                    }
                } else {
                    bLoop = false;
                }
            } while (bLoop);
        }
    }

    /**
     * 更新流程实例ID和预算科目编号对应的预算金额
     *
     * @param strBindid
     * @param strPkmNo
     * @author 张志东
     */
    private void yujeHj(String strBindid, String strPkmNo) {
        String strHjSql = "select SUM(CARRIER) AS CARRIER_HJ from BO_TJ_JG_YSBM where BINDID='" + strBindid
                + "' and SUBJECTPNO='" + strPkmNo + "'";
        String strHjYs = DBSql.getString(strHjSql);
        String strHjUSql = "update BO_TJ_JG_YSBM set CARRIER='" + strHjYs + "' where BINDID='" + strBindid
                + "' and SUBJECTNO='" + strPkmNo + "'";
        DBSql.update(strHjUSql);
    }
}
