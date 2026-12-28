package com.tojoy.apps.fygl.event;

import java.util.List;

import com.actionsoft.bpms.bo.design.model.BOItemModel;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.FormGridFilterListener;
import com.actionsoft.bpms.bpmn.engine.listener.FormGridRowLookAndFeel;
import com.actionsoft.bpms.bpmn.engine.listener.ListenerConst;
import com.actionsoft.bpms.form.design.model.FormItemModel;

public class jgYstbFormGridFilter extends FormGridFilterListener {

    @Override
    public String getDescription() {
        return "设置子经管预算编报表行的样式";
    }

    @Override
    public String getProvider() {
        return "张志东";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    @Override
    public FormGridRowLookAndFeel acceptRowData(ProcessExecutionContext context, List<BOItemModel> boItemList,
                                                BO boData) {
        boolean bIsMob = context.getUserContext().isMobileClient();
        String tableName = context.getParameterOfString(ListenerConst.FORM_EVENT_PARAM_BONAME);
        if (tableName.equals("BO_TJ_JG_YSBM")) {
            // 创建一个对象
            FormGridRowLookAndFeel diyLookAndFeel = new FormGridRowLookAndFeel();
            String strIsRoot = boData.getString("ISROOT");
            if ("1".equals(strIsRoot)) {
                diyLookAndFeel.setCellCSS("style='background-color:silver;font-weight: bold'");
            }
            String strIsEdit = boData.getString("ISEDIT");
            if ("0".equals(strIsEdit) && "0".equals(strIsRoot)) {
                diyLookAndFeel.setCellCSS("style='background-color:gainsboro;font-weight: bold'");
            }
            if (bIsMob && !("1").equals(boData.getString("ISMOBILE"))) {
                // 不显示这条数据
                diyLookAndFeel.setDisplay(false);
            }
            // 处理好之后，将该对象返回
            return diyLookAndFeel;
        }
        return null;
    }

    @Override
    public String getCustomeTableHeaderHtml(ProcessExecutionContext arg0, FormItemModel arg1, List<String> arg2) {
        return null;
    }

    @Override
    public String orderByStatement(ProcessExecutionContext arg0) {
        return null;
    }

}
