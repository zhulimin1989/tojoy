package com.awspaas.user.apps.tianjiu.base.Controller;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.RequestParams;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.sdk.local.SDK;
import com.awspaas.user.apps.tianjiu.base.util.tianjiuBaseConst;

@Controller
public class jcsjController {

    @Mapping("com.awspaas.user.apps.tianjiu.base.edtbProcessStart")
    public String edtbProcessStart(UserContext ctx, RequestParams params) {
        ResponseObject ro = ResponseObject.newOkResponse();
        try {
            // 创建额度发放提报流程实例
            String title = ctx.getUserName() + "发起的额度发放提报流程";
            ProcessInstance processInstance = SDK.getProcessAPI()
                    .createProcessInstance("obj_ab7a30555b6542a4b103d0df98ef5231", ctx.getUID(), title);
            TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
            SDK.getProcessAPI().setTrash(processInstance.getId(), false);
            SDK.getTaskAPI().setTrash(taskInst.getId(), false);
            String strDepId = ctx.getDepartmentModel().getPathIdOfCache();
            String[] arrDepPathId;
            arrDepPathId = strDepId.split("/");
            String strJtId = arrDepPathId[0];
            BO boRyfl = new BO();
            if ("7e004371-dbf1-4129-a685-140d50924720".equals(strJtId)
                    || "17de9839-fb56-4b8a-adab-4620b0ceef44".equals(strJtId)
                    || "6136e7c5-d76e-474f-8d50-d67e482b2a7d".equals(strJtId)) {
                // 非上市
                boRyfl.set("EDFF_FLD9", tianjiuBaseConst.FL_CS_SHANGSHI); // 温晓静
                boRyfl.set("EDFF_FLD10", tianjiuBaseConst.FL_ZS_SHANGSHI); // 尚春娜
            } else {
                // 上市
                boRyfl.set("EDFF_FLD9", tianjiuBaseConst.FL_CS_FSHANGSHI); // 孙各叶
                boRyfl.set("EDFF_FLD10", tianjiuBaseConst.FL_ZS_FSHANGSHI); // 宋秀杰
            }
            SDK.getBOAPI().create("BO_EU_RYFL_EDFF_M", boRyfl, processInstance, ctx);
            String url = SDK.getFormAPI().getFormURL("", ctx.getSessionId(), processInstance.getId(), taskInst.getId(),
                    1, "", "", "");
            ro.ok("额度发放提报流程发起成功");
            ro.setData(url);
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }
}
