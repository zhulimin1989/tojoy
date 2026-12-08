package com.tojoy.apps.fygl.job;

import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

public class sumFYCXData implements IJob {
	public String getDescription() {
		return "费用查询";
	}

	public String getProvider() {
		return "梁雪冬";
	}

	public String getVersion() {
		return "1.0";
	}

	@Override
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
        
		
		DBSql.update(" DELETE  from  BO_TJ_FYCX");
		String strMvSql = "SELECT YWLX_LV1,YWLX_LV2,YWLX_LV3,FKJT,SUM(MXJE) AS JSJE  from  BO_TJ_XJL_ZFTZ  WHERE TO_CHAR(FKRQ, 'YYYY-MM') = TO_CHAR(SYSDATE, 'YYYY-MM')  GROUP BY YWLX_LV1,YWLX_LV2,YWLX_LV3,FKJT  ";
		List<RowMap> lsrmMv = DBSql.getMaps(strMvSql, new Object[] {});
		if (lsrmMv.size() > 0) {
			for (RowMap rmMv : lsrmMv) {
				//业务类型一级
				String FTYWLX = rmMv.getString("YWLX_LV1");
				//业务类型二级
				String FTYWLX1 = rmMv.getString("YWLX_LV2");
				//业务类型三级
				String FTYWLX2 = rmMv.getString("YWLX_LV3");
				//本月累计发生
				String JSJE = rmMv.getString("JSJE");
				//付款集团
				String FKJT = rmMv.getString("FKJT");
				//4-X月累计发生
				String ADDUP=DBSql.getString("SELECT SUM(MXJE) AS JSJE,YWLX_LV1,YWLX_LV2,YWLX_LV3 ,FKJT from  BO_TJ_XJL_ZFTZ  WHERE  YWLX_LV1='"+FTYWLX+"' and YWLX_LV2='"+FTYWLX1+"' and YWLX_LV3='"+FTYWLX2+"' and  FKRQ > TO_DATE('2024-03-31', 'YYYY-MM-DD') AND FKRQ < TO_DATE('2025-05-01', 'YYYY-MM-DD')  GROUP BY YWLX_LV1,YWLX_LV2,YWLX_LV3,FKJT  ");
				BO boXjl = new BO();
				String ZXFL=DBSql.getString("SELECT  ZXFL  from  BO_TJ_XJLLXM_DA  where  XL_LV3_NM='"+FTYWLX2+"'");
				
				boXjl.set("FTYWLX", FTYWLX);
				boXjl.set("FTYWLX1", FTYWLX1);
				boXjl.set("FTYWLX2", FTYWLX2);
				boXjl.set("JSJE", JSJE);
				boXjl.set("ADDUP", ADDUP);
				boXjl.set("FKJT", FKJT);
				boXjl.set("ZXFL", ZXFL);
				SDK.getBOAPI().create("BO_TJ_FYCX", boXjl, rmMv.getString("BINDID"), "admin");
			}
		}
	}

}
