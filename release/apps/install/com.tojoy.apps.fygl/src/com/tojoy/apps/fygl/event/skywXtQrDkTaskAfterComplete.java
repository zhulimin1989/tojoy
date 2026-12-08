package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;

public class skywXtQrDkTaskAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "业务到款表进行到款确认，经办人提交单据触发";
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
        BO boSkYs = ctx.getBO("BO_TJ_YC_SKYS_M");
        String strHtno = "";
        if (boSkYs.get("HTDH") != null) {
            strHtno = boSkYs.getString("HTDH");
        }

        List<BO> lsboSks = ctx.getBOQuery("BO_TJ_YC_SK_S").list();
        for (BO boSks : lsboSks) {
            String strDkbh = boSks.getString("DKBH");
//            String strDsSql = "SELECT DATA_SRC FROM BO_TJ_XMDKSJ WHERE DKBH='" + strDkbh + "'";
//            String strDs = DBSql.getString(strDsSql);
//            String strUpdSql = "";
//            if ("1".equals(strDs)) {
//                strUpdSql = "UPDATE BO_TJ_XMDKSJ SET SFQRDK='已确认',BGRLZT='是' where DKBH='" + strDkbh + "'";
//            } else {
//                strUpdSql = "UPDATE BO_TJ_XMDKSJ SET SFQRDK='已确认',BGRLZT='否' where DKBH='" + strDkbh + "'";
//            }
//            DBSql.update(strUpdSql);
            // 回写合同
            if (UtilString.isNotEmpty(strHtno)) {
                String strHtSql = "SELECT ID,BINDID,YSLJ_AMT FROM VIEW_TJ_HTBGJL WHERE MA_CON_NO='" + strHtno + "'";
                RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
                if (null != rmHt) {
                    // String strId = rmHt.getString("ID");
                    String strBindId = rmHt.getString("BINDID");

                    // 到款记录回写到对应合同申请记录中
                    BO boHtdkjl = new BO();
                    BO boDkb = SDK.getBOAPI().query("BO_TJ_XMDKSJ").addQuery("DKBH=", strDkbh).detail();
                    boHtdkjl.set("DKNO", strDkbh); // 到款编号
                    boHtdkjl.set("DKDW", boDkb.getString("DZDW")); // 到款单位
                    boHtdkjl.set("DKDWID", boDkb.getString("DZDW_PK")); // 到款单位ID
                    boHtdkjl.set("DKAMT", boSks.getString("SKJE")); // 到款金额
                    SDK.getBOAPI().create("BO_TJ_HTDKJL", boHtdkjl, strBindId, "admin");

                    BigDecimal bdYslj = new BigDecimal(rmHt.getString("YSLJ_AMT"));
                    BigDecimal bdDkje = new BigDecimal(boSks.getString("SKJE"));
                    BigDecimal bdYsTmp = new BigDecimal("0.00");
                    bdYsTmp = bdYslj.add(bdDkje);
                    SDK.getBOAPI().updateByBindId("BO_TJ_HTSQJL", strBindId, "YSLJ_AMT", bdYsTmp);
                }
            }
        }
    }

}
