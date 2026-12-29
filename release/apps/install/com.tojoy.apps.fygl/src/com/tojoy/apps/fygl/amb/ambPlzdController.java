package com.tojoy.apps.fygl.amb;

import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

import java.util.List;

@Controller
public class ambPlzdController {

    @Mapping("com.tojoy.apps.fygl.amb.ambPlzd")
    public String ambPlzd(UserContext uc, String BINDID, String dept, String month) {
        ResponseObject ro = ResponseObject.newOkResponse();
        ProcessInstance processInst = null;
        String strUid = uc == null ? null : uc.getUID();
        try {
            processInst = SDK.getProcessAPI().createProcessInstance("obj_521150b973114577bf8f335055a631b4", strUid, month + dept + "阿米巴经营报表");
            // 从默认的开始事件启动流程
            List<TaskInstance> tasks = SDK.getProcessAPI().start(processInst, null).fetchActiveTasks();
            if (tasks == null || tasks.isEmpty()) {
                throw new IllegalStateException("阿米巴流程启动失败：未获取到首环节任务");
            }
            SDK.getBOAPI().query("BO_TJ_AMB").bindId(BINDID).copyTo("BO_TJ_AMB", processInst).addNewData("AMBSTATE", "1").exec();
            SDK.getBOAPI().query("BO_TJ_AMB_TOTAL").bindId(BINDID).copyTo("BO_TJ_AMB_TOTAL", processInst).addNewData("AMBSTATE", "1").exec();
            String sql1 = "update BO_TJ_AMB m set DEPTUSER=(select d.DEPTUSER from BO_ACT_DEPTUSER d where d.DEPT=m.AMB_FLD2),DEPTNUM=(select d.NUM from BO_ACT_DEPTUSER d where d.DEPT=m.AMB_FLD2) where m.BINDID=?";
            DBSql.update(sql1, new Object[]{processInst.getId()});
            String sql2 = "update BO_TJ_AMB_TOTAL m set DEPTUSER=(select d.DEPTUSER from BO_ACT_DEPTUSER d where d.DEPT=m.AMB_FLD2),DEPTNUM=(select d.NUM from BO_ACT_DEPTUSER d where d.DEPT=m.AMB_FLD2) where m.BINDID=?";
            DBSql.update(sql2, new Object[]{processInst.getId()});
            ro.ok("阿米巴流程发起成功");
        } catch (Exception e) {
            rollbackCreated(processInst, strUid);
            ro.err(e.getMessage());
        }
        return ro.toString();
    }

    /**
     * 启动失败时清理本次已复制的业务数据及流程实例，避免产生孤儿数据。
     */
    private void rollbackCreated(ProcessInstance processInst, String uid) {
        if (processInst == null || processInst.getId() == null) {
            return;
        }
        String procId = processInst.getId();
        try {
            SDK.getBOAPI().removeByBindId("BO_TJ_AMB", procId);
        } catch (Exception ignore) {
        }
        try {
            SDK.getBOAPI().removeByBindId("BO_TJ_AMB_TOTAL", procId);
        } catch (Exception ignore) {
        }
        try {
            SDK.getProcessAPI().deleteById(procId, uid);
        } catch (Exception ignore) {
        }
    }

}
