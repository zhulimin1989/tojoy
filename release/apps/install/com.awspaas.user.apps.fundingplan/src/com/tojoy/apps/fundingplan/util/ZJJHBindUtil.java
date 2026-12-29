package com.tojoy.apps.fundingplan.util;

import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

/**
 * 省级编制总表（BO_EU_ZJJHJT_HZ）流程实例创建工具。
 * 通过双重检查 + 同步锁避免并发视图加载时重复创建流程实例，
 * 并在创建后统一返回 processInst.getId()。
 */
public class ZJJHBindUtil {
    private static final Object LOCK = new Object();

    public static String ensureBindId(String tatue) {
        String bindid = DBSql.getString("select  bindid from  BO_EU_ZJJHJT_HZ   where  TATUE='" + tatue + "' ");
        if (bindid != null && !bindid.isEmpty()) {
            return bindid;
        }
        synchronized (LOCK) {
            bindid = DBSql.getString("select  bindid from  BO_EU_ZJJHJT_HZ   where  TATUE='" + tatue + "' ");
            if (bindid != null && !bindid.isEmpty()) {
                return bindid;
            }
            String strTitle = "admin发起的提报流程";
            String strProcessdefid = "obj_bcda5162a8ed438eaa377564b8738f3f";
            String strAccount = "admin";
            ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount, strTitle);
            TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
            SDK.getTaskAPI().setTrash(taskInst.getId(), false);
            SDK.getProcessAPI().setTrash(processInst.getId(), false);
            String newBindId = processInst.getId();
            String templateBindId = DBSql.getString("select bindid  from  BO_EU_TBFJMB   ORDER BY CREATEDATE DESC ");
            if (templateBindId != null && !templateBindId.isEmpty()) {
                SDK.getBOAPI().query("BO_EU_TBMBMX").bindId(templateBindId).copyTo("BO_EU_ZJJHJT_HZ", newBindId).addNewData("TATUE", tatue).exec();
            }
            return newBindId;
        }
    }
}
