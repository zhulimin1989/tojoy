package com.awspaas.user.apps.tianjiu.base.job;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import java.util.List;

public class mvHistoryZfToHt implements IJob {
    @Override
    public void execute(JobExecutionContext jobExecutionContext) throws JobExecutionException {
        String strCshHtZfSql = "UPDATE BO_TJ_HTSQJL set OCCURRED_AMT=0,INVOICE_AMT=0,ZFKZJE=0,KPKZJE=0";
        DBSql.update(strCshHtZfSql);

        String strQkFkSql = "DELETE FROM BO_TJ_SJFKJL";
        DBSql.update(strQkFkSql);

        String strFkjlSql = "SELECT SUM(FKLJ) AS FKLJTMP,SUM(BXLJ) AS BXLJTMP,HTDH FROM(" +
                " SELECT " +
                " ( CASE WHEN FKTYPE = '1' THEN FKJEHJ WHEN FKTYPE = '2' THEN FKJEHJ *- 1 END ) AS FKLJ," +
                " ( CASE WHEN YFTYPE = '1' THEN BXJEHJ WHEN YFTYPE = '2' THEN BXJEHJ *- 1 END ) AS BXLJ," +
                " HTDH" +
                " FROM BO_TJ_YC_FKBX_M" +
                " WHERE HTDH IS NOT NULL AND ISEND=1 AND HTDH NOT LIKE '263X%') GROUP BY HTDH";
        List<RowMap> lsFkjl = DBSql.getMaps(strFkjlSql, new Object[]{});
        for (RowMap rmFkjl : lsFkjl) {
            String strHtbh = rmFkjl.getString("HTDH");
            String strFklj = rmFkjl.getString("FKLJTMP");
            String strBxlj = rmFkjl.getString("BXLJTMP");
            String strUpdSql = "UPDATE BO_TJ_HTSQJL set OCCURRED_AMT=" + strFklj + ",INVOICE_AMT=" + strBxlj +
                    " WHERE MA_CON_NO='" + strHtbh + "' or CON_NO='" + strHtbh + "'";
            DBSql.update(strUpdSql);
        }

        String strFkmxSql = "SELECT FKJEHJ,BXJEHJ,HTDH,DJBH FROM BO_TJ_YC_FKBX_M WHERE HTDH IS NOT NULL " +
                " AND ISEND=1 AND HTDH NOT LIKE '263X%'";
        List<RowMap> lsFkmx = DBSql.getMaps(strFkmxSql, new Object[]{});
        for (RowMap rmFkmx : lsFkmx) {
            String strHtdh = rmFkmx.getString("HTDH");
            String strDjbh = rmFkmx.getString("DJBH");
            String strHtjlSql = "SELECT ID,BINDID FROM BO_TJ_HTSQJL WHERE MA_CON_NO='" + strHtdh + "' or CON_NO='" + strHtdh + "'";
            List<RowMap> lsHtmx = DBSql.getMaps(strHtjlSql, new Object[]{});
            for (RowMap rmHtmx : lsHtmx) {
                BO bofkjl = new BO();
                bofkjl.set("DJBH", strDjbh);
                bofkjl.set("FKJEHJ", rmFkmx.getString("FKJEHJ"));
                bofkjl.set("BXJEHJ", rmFkmx.getString("BXJEHJ"));
                SDK.getBOAPI().create("BO_TJ_SJFKJL", bofkjl, rmHtmx.getString("BINDID"), "admin");
            }
        }
    }
}
