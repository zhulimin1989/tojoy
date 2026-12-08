package com.tojoy.apps.fundingplan.event;
import com.actionsoft.bpms.dw.design.event.DataWindowBeforeLoadEventInterface;
import com.actionsoft.bpms.dw.exec.component.DataView;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;

/**
 * 视图加载前的触发器
 *
 * @return 格式化好的sql语句 说明： 1.必须实现类 com.actionsoft.bpms.dw.design.event.DataWindowBeforeLoadEventInterface 2.此示例实现的是 : admin用户不能查看此视图
 */
public class ZJJHDataWindowBeforeLoadEvent implements DataWindowBeforeLoadEventInterface {
  public boolean excute(UserContext me, DataView view) {
	    
       DBSql.update("delete  from  BO_EU_ZJJHYWXTB_M");
       DBSql.update("INSERT INTO BO_EU_ZJJHYWXTB_M  SELECT * FROM BO_EU_YWXTB_M");
       DBSql.update("update  BO_EU_ZJJHYWXTB_M   set SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e'     where   TBZX='战略合作中心'  and   SSJT='3fae933b-adcf-4c07-b810-666e79bc937b' ");
       
       
       
      
      
      
    return true;
  }
}