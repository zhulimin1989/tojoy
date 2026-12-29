package com.tojoy.apps.fundingplan.event;
import com.actionsoft.bpms.dw.design.event.DataWindowBeforeLoadEventInterface;
import com.actionsoft.bpms.dw.exec.component.DataView;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.tojoy.apps.fundingplan.util.ZJJHSyncUtil;

/**
 * 视图加载前的触发器
 *
 * @return 格式化好的sql语句 说明： 1.必须实现类 com.actionsoft.bpms.dw.design.event.DataWindowBeforeLoadEventInterface 2.此示例实现的是 : admin用户不能查看此视图
 */
public class ZJJHDataWindowBeforeLoadEvent implements DataWindowBeforeLoadEventInterface {
  public boolean excute(UserContext me, DataView view) {
	    
       ZJJHSyncUtil.sync();
       
       
       
      
      
      
    return true;
  }
}