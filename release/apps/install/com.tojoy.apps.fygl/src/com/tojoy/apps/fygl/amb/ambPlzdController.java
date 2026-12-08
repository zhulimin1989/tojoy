package com.tojoy.apps.fygl.amb;

import com.actionsoft.bpms.bo.engine.BO;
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
    public String ambPlzd(UserContext uc, String BINDID,String dept,String month) {
        ResponseObject ro = ResponseObject.newOkResponse();
        try {
            System.out.println("11111BINDID"+BINDID);
            String strUid = uc.getUID();
            System.out.println("222222strUid"+strUid);
            ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance("obj_521150b973114577bf8f335055a631b4", strUid, month+dept+"阿米巴经营报表");
            System.out.println("333333processInst"+processInst.getId());
            // 从默认的开始事件启动流程
            List<TaskInstance> tasks = SDK.getProcessAPI().start(processInst, null).fetchActiveTasks();
            System.out.println("4444444tasks"+tasks.get(0));

            SDK.getBOAPI().query("BO_TJ_AMB").bindId(BINDID).copyTo("BO_TJ_AMB", processInst).addNewData("AMBSTATE", "1").exec();
            System.out.println("5555BO_TJ_AMB");
            SDK.getBOAPI().query("BO_TJ_AMB_TOTAL").bindId(BINDID).copyTo("BO_TJ_AMB_TOTAL", processInst).addNewData("AMBSTATE", "1").exec();
            System.out.println("6666BO_TJ_AMB_TOTAL");

            String sql1="update BO_TJ_AMB m set DEPTUSER=(select d.DEPTUSER from BO_ACT_DEPTUSER d where d.DEPT=m.AMB_FLD2),DEPTNUM=(select d.NUM from BO_ACT_DEPTUSER d where d.DEPT=m.AMB_FLD2) where m.BINDID='"+processInst.getId()+"'";
            DBSql.update(sql1);
            String sql2="update BO_TJ_AMB_TOTAL m set DEPTUSER=(select d.DEPTUSER from BO_ACT_DEPTUSER d where d.DEPT=m.AMB_FLD2),DEPTNUM=(select d.NUM from BO_ACT_DEPTUSER d where d.DEPT=m.AMB_FLD2) where m.BINDID='"+processInst.getId()+"'";
            DBSql.update(sql2);
            TaskInstance task = tasks.get(0);
            ro.ok("阿米巴流程发起成功");
        } catch (Exception e)
        {
            System.out.println("7777Exception"+e.getMessage());
            ro.err(e.getMessage());
        }
        return ro.toString();
    }
}
