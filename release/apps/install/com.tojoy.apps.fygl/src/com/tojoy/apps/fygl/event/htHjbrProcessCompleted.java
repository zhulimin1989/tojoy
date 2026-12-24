package com.tojoy.apps.fygl.event;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.util.DBSql;

public class htHjbrProcessCompleted extends ExecuteListener {

    @Override
    public String getDescription() {
        return "替换经办人流程完成后，将范围内的申请更新成新的经办人";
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
    public void execute(ProcessExecutionContext ctx) throws Exception {
        BO boHtjbrth = ctx.getBO("BO_TJ_HTJBRTH");
        String strXsqr = boHtjbrth.getString("SQRID");
        String strXsqrDep = boHtjbrth.getString("SQRDEPTID");
        // 1:选择经办人|2:选择合同
        String strThlx = boHtjbrth.getString("THLX");
        String strUserNmSql = "select USERNAME from ORGUSER where USERID='" + strXsqr + "'";
        String strUserNm = DBSql.getString(strUserNmSql);
        if ("1".equals(strThlx)) {
            String strYjbr = boHtjbrth.getString("OPERATOR_OLD");
            String strXjbrSql = "update BO_TJ_HTSQJL set OPERATOR='" + strXsqr + "',RESP_DEPT='" + strXsqrDep
                    + "' where OPERATOR='" + strYjbr + "'";
            DBSql.update(strXjbrSql);

            String updSql1 = "UPDATE BO_EU_HT_MAIN SET JBR='" + strUserNm + "' ,JBRID='" + strXsqr + "' WHERE JBRID = '"
                    + strYjbr + "'";
            DBSql.update(updSql1);
            String updSql2 = "UPDATE BO_EU_HTTZ_MAIN SET JBR='" + strUserNm + "' ,JBRID='" + strXsqr
                    + "' WHERE JBRID = '" + strYjbr + "'";
            DBSql.update(updSql2);
            String updSql3 = "UPDATE BO_EU_TJHTGLP_SPD SET OPERATOR='" + strXsqr + "',RESP_DEPT='" + strXsqrDep
                    + "' WHERE OPERATOR='" + strYjbr + "'";
            DBSql.update(updSql3);
        } else {
            List<BO> lsBoHtthrec = ctx.getBOQuery("BO_TJ_HTTHREC").list();
            for (BO boData : lsBoHtthrec) {
                String strConno = boData.getString("CON_NO");
                String strXjbrSql = "update BO_TJ_HTSQJL set OPERATOR='" + strXsqr + "',RESP_DEPT='" + strXsqrDep
                        + "' where CON_NO='" + strConno + "' OR MA_CON_NO='" + strConno + "'";
                DBSql.update(strXjbrSql);
                String updSql1 = "UPDATE BO_EU_HT_MAIN SET JBR='" + strUserNm + "' ,JBRID='" + strXsqr
                        + "' WHERE CONTRACTNO = '" + strConno + "'";
                DBSql.update(updSql1);
                String updSql2 = "UPDATE BO_EU_HTTZ_MAIN SET JBR='" + strUserNm + "' ,JBRID='" + strXsqr
                        + "' WHERE CONTRACTNO = '" + strConno + "'";
                DBSql.update(updSql2);
                String updSql3 = "UPDATE BO_EU_TJHTGLP_SPD SET OPERATOR='" + strXsqr + "',RESP_DEPT='" + strXsqrDep
                        + "' WHERE MA_CON_NO='" + strConno + "'";
                DBSql.update(updSql3);
            }
        }
    }

}
