package com.tojoy.apps.fundingplan.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.util.DBSql;

public class YSApplyBeforeLoad extends ExecuteListener
{
  public String getDescription()
  {
    return "年度经营天九集团更新数据";
  }

  public String getProvider()
  {
    return "梁雪冬";
  }

  public String getVersion()
  {
    return "1.0";
  }

  public void execute(ProcessExecutionContext ctx) throws Exception
  {
	    String  bindId =ctx.getProcessInstance().getId();
		String  s1=DBSql.getString("select  NVL( SUM(JEW) , 0)     FROM BO_EU_NDJYHZS_TJJT  WHERE  BINDID='"+bindId+"'");   
        if(s1.equals("0")){
        	String  bind =DBSql.getString("select  BID  from  BO_EU_NDJYHZM_TJJT  where  bindid='"+bindId+"'   ");
        	   
 		   DBSql.update("update BO_EU_NDJYHZS_TJJT zz  set  zz.JEW= (select  sum(jz.JEW)  from  BO_EU_NDJYHZ_JT jz  where  zz.BM=jz.bm  and  jz.bindid  in  "+bind+"  ) where  BINDID='"+bindId+"'");
 		   DBSql.update("UPDATE BO_EU_NDJYHZS_TJJT  SET JEW = (SELECT  SUM(JEW) FROM BO_EU_NDJYHZS_TJJT  WHERE  BINDID='"+bindId+"' AND  BM like '2.8.%' ) WHERE BM='2.8' and bindid='"+bindId+"'");
 		   DBSql.update("UPDATE BO_EU_NDJYHZS_TJJT  SET JEW = (SELECT  SUM(JEW) FROM BO_EU_NDJYHZS_TJJT  WHERE  BINDID='"+bindId+"' AND  BM like '2.8.%' ) WHERE BM='2.8' and bindid='"+bindId+"'");
// 		   DBSql.update("UPDATE BO_EU_NDJYHZS_TJJT  SET JEW = (SELECT  SUM(JEW) FROM BO_EU_NDJYHZS_TJJT  WHERE  BINDID='"+bindId+"' AND  BM in ('2.1','2.2','2.3','2.4','2.9','2.10') ) -  (SELECT  SUM(JEW) FROM BO_EU_NDJYHZS_TJJT  WHERE  BINDID='"+bindId+"' AND  BM in ('2.5','2.6','2.7','2.8','2.11') )  WHERE BM='2.12' and bindid='"+bindId+"'");
 		   DBSql.update("UPDATE BO_EU_NDJYHZS_TJJT  SET JEW = NVL((SELECT  SUM(JEW) FROM BO_EU_NDJYHZS_TJJT  WHERE  BINDID='"+bindId+"' AND  BM in ('3.1') ) , 0) * 0.3  WHERE BM='2.2' and bindid='"+bindId+"'");
           
 		   
		   DBSql.update("UPDATE BO_EU_NDJYHZS_TJJT  SET JEW = (SELECT  SUM(JEW) FROM BO_EU_NDJYHZS_TJJT  WHERE  BINDID='"+bindId+"' AND  BM like '2.8.%' ) WHERE BM='2.8' and bindid='"+bindId+"'");
//		   DBSql.update("UPDATE BO_EU_NDJYHZS_TJJT  SET JEW = (SELECT  SUM(JEW) FROM BO_EU_NDJYHZS_TJJT  WHERE  BINDID='"+bindId+"' AND  BM in ('2.1','2.2','2.3','2.4','2.9','2.10') ) -  (SELECT  SUM(JEW) FROM BO_EU_NDJYHZS_TJJT  WHERE  BINDID='"+bindId+"' AND  BM in ('2.5','2.6','2.7','2.8','2.11') )  WHERE BM='2.12' and bindid='"+bindId+"'");
		   DBSql.update("UPDATE BO_EU_NDJYHZS_TJJT  SET JEW = NVL((SELECT  SUM(JEW) FROM BO_EU_NDJYHZS_TJJT  WHERE  BINDID='"+bindId+"' AND  BM in ('3.1') ) , 0) * 0.3  WHERE BM='2.2' and bindid='"+bindId+"'");
		   DBSql.update("UPDATE BO_EU_NDJYHZS_TJJT  SET NDYSHJ = NVL(JEW, 0) + NVL(YSTZJ, 0) WHERE (JEW IS NOT NULL OR YSTZJ IS NOT NULL) and bindid='"+bindId+"'");
        }
  }
  
  
}