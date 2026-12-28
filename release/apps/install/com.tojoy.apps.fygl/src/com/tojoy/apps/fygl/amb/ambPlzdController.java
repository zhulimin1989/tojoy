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
        try {
            String strUid = uc.getUID();
            ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance("obj_521150b973114577bf8f335055a631b4", strUid, month + dept + "阿米巴经营报表");
            // 从默认的开始事件启动流程
            List<TaskInstance> tasks = SDK.getProcessAPI().start(processInst, null).fetchActiveTasks();
            SDK.getBOAPI().query("BO_TJ_AMB").bindId(BINDID).copyTo("BO_TJ_AMB", processInst).addNewData("AMBSTATE", "1").exec();
            SDK.getBOAPI().query("BO_TJ_AMB_TOTAL").bindId(BINDID).copyTo("BO_TJ_AMB_TOTAL", processInst).addNewData("AMBSTATE", "1").exec();
            String sql1 = "update BO_TJ_AMB m set DEPTUSER=(select d.DEPTUSER from BO_ACT_DEPTUSER d where d.DEPT=m.AMB_FLD2),DEPTNUM=(select d.NUM from BO_ACT_DEPTUSER d where d.DEPT=m.AMB_FLD2) where m.BINDID='" + processInst.getId() + "'";
            DBSql.update(sql1);
            String sql2 = "update BO_x`TJ_AMB_TOTAL m set DEPTUSER=(select d.DEPTUSER from BO_ACT_DEPTUSER d where d.DEPT=m.AMB_FLD2),DEPTNUM=(select d.NUM from BO_ACT_DEPTUSER d where d.DEPT=m.AMB_FLD2) where m.BINDID='" + processInst.getId() + "'";
            DBSql.update(sql2);
            ro.ok("阿米巴流程发起成功");
        } catch (Exception e) {
            ro.err(e.getMessage());
        }
        return ro.toString();
    }

}
