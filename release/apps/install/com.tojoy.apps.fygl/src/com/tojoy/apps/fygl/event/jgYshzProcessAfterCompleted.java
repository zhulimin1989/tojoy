package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.sdk.local.SDK;

public class jgYshzProcessAfterCompleted extends ExecuteListener {

    @Override
    public String getDescription() {
        return "经管预算编报流程完成后，将填报数据整理插入到预算汇总表";
    }

    @Override
    public String getProvider() {
        return "张志东";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    private BigDecimal dec(String value) {
        try {
            return com.tojoy.apps.fygl.util.AmountUtils.dec(value);
        } catch (Exception e) {
            return BigDecimal.ZERO;
        }
    }

    @Override
    public void execute(ProcessExecutionContext ctx) throws Exception {
        BO boYstbm = ctx.getBO("BO_TJ_JG_YSM"); // 经营预算编报主表
        String strBindId = ctx.getProcessInstance().getId();
        String strYear = boYstbm.getString("YEAR"); // 年度
        // 天九总部|智慧企服本部|开发板块|平台集团|网科集团|通航集团|电商集团|数科集团|锦上公司
        String strYsdept = boYstbm.getString("YSDEPT"); // 集团
        String sProcDefId = "obj_99c044a13f464471b14e2866da9e92b5";
        String strDate = SDK.getRuleAPI().executeAtScript("@date()");
        // 经营预算汇总表
        List<BO> lsJgyss = SDK.getBOAPI().query("BO_TJ_JG_YSS").addQuery("YEAR=", strYear).orderBy("LVNO").asc().list();
        if (lsJgyss != null && !lsJgyss.isEmpty()) {
            for (BO boJbyss : lsJgyss) {
                if (boJbyss == null) {
                    continue;
                }
                String strId = boJbyss.getId();
                String strSubjectno = boJbyss.getString("SUBJECTNO");

                BO boYsbm = SDK.getBOAPI().query("BO_TJ_JG_YSBM").addQuery("BINDID=", strBindId)
                        .addQuery("SUBJECTNO=", strSubjectno).detail();
                if (boYsbm == null) {
                    continue;
                }

                BigDecimal bdTmp1 = BigDecimal.ZERO;
                BigDecimal bdTmp2 = BigDecimal.ZERO;
                BigDecimal bdTmp3 = BigDecimal.ZERO;
                BigDecimal bdTmp4 = BigDecimal.ZERO;
                BigDecimal bdTmp5 = BigDecimal.ZERO;
                BigDecimal bdTmp7 = BigDecimal.ZERO;
                BigDecimal bdTmp6 = BigDecimal.ZERO;
                BigDecimal bdTmp8 = BigDecimal.ZERO;
                BigDecimal bdTmp9 = BigDecimal.ZERO;
                BigDecimal bdTmp10 = BigDecimal.ZERO;
                BigDecimal bdTmp11 = BigDecimal.ZERO;
                BigDecimal bdTmp12 = BigDecimal.ZERO;

                BO boyss = new BO();
                boyss.setId(strId);
                if ("天九总部".equals(strYsdept)) {
                    boyss.set("CARRIER1", boYsbm.getString("CARRIER"));
                    bdTmp1 = dec(boYsbm.getString("CARRIER"));
                    bdTmp12 = bdTmp12.add(bdTmp1);
                    BigDecimal bdYtmp12 = dec(boJbyss.getString("CARRIER12")); // 天九集团
                    bdYtmp12 = bdYtmp12.add(bdTmp12);
                    boyss.set("CARRIER12", bdYtmp12);
                } else if ("智慧企服本部".equals(strYsdept)) {
                    boyss.set("CARRIER2", boYsbm.getString("CARRIER"));
                    bdTmp2 = dec(boYsbm.getString("CARRIER"));
                    bdTmp6 = bdTmp6.add(bdTmp2);
                    bdTmp12 = bdTmp12.add(bdTmp6);
                    BigDecimal bdYtmp6 = dec(boJbyss.getString("CARRIER6")); // 智慧企服总况
                    bdYtmp6 = bdYtmp6.add(bdTmp6);
                    BigDecimal bdYtmp12 = dec(boJbyss.getString("CARRIER12")); // 天九集团
                    bdYtmp12 = bdYtmp12.add(bdTmp12);
                    boyss.set("CARRIER6", bdYtmp6);
                    boyss.set("CARRIER12", bdYtmp12);
                } else if ("开发板块".equals(strYsdept)) {
                    boyss.set("CARRIER3", boYsbm.getString("CARRIER"));
                    bdTmp3 = dec(boYsbm.getString("CARRIER"));
                    bdTmp6 = bdTmp6.add(bdTmp3);
                    bdTmp12 = bdTmp12.add(bdTmp6);
                    BigDecimal bdYtmp6 = dec(boJbyss.getString("CARRIER6")); // 智慧企服总况
                    bdYtmp6 = bdYtmp6.add(bdTmp6);
                    BigDecimal bdYtmp12 = dec(boJbyss.getString("CARRIER12")); // 天九集团
                    bdYtmp12 = bdYtmp12.add(bdTmp12);
                    boyss.set("CARRIER6", bdYtmp6);
                    boyss.set("CARRIER12", bdYtmp12);
                } else if ("平台集团".equals(strYsdept)) {
                    boyss.set("CARRIER4", boYsbm.getString("CARRIER"));
                    bdTmp4 = dec(boYsbm.getString("CARRIER"));
                    bdTmp6 = bdTmp6.add(bdTmp4);
                    bdTmp12 = bdTmp12.add(bdTmp6);
                    BigDecimal bdYtmp6 = dec(boJbyss.getString("CARRIER6")); // 智慧企服总况
                    bdYtmp6 = bdYtmp6.add(bdTmp6);
                    BigDecimal bdYtmp12 = dec(boJbyss.getString("CARRIER12")); // 天九集团
                    bdYtmp12 = bdYtmp12.add(bdTmp12);
                    boyss.set("CARRIER6", bdYtmp6);
                    boyss.set("CARRIER12", bdYtmp12);
                } else if ("网科集团".equals(strYsdept)) {
                    boyss.set("CARRIER5", boYsbm.getString("CARRIER"));
                    bdTmp5 = dec(boYsbm.getString("CARRIER"));
                    bdTmp6 = bdTmp6.add(bdTmp5);
                    bdTmp12 = bdTmp12.add(bdTmp6);
                    BigDecimal bdYtmp6 = dec(boJbyss.getString("CARRIER6")); // 智慧企服总况
                    bdYtmp6 = bdYtmp6.add(bdTmp6);
                    BigDecimal bdYtmp12 = dec(boJbyss.getString("CARRIER12")); // 天九集团
                    bdYtmp12 = bdYtmp12.add(bdTmp12);
                    boyss.set("CARRIER6", bdYtmp6);
                    boyss.set("CARRIER12", bdYtmp12);
                } else if ("通航集团".equals(strYsdept)) {
                    boyss.set("CARRIER7", boYsbm.getString("CARRIER"));
                    bdTmp7 = dec(boYsbm.getString("CARRIER"));
                    bdTmp11 = bdTmp11.add(bdTmp7);
                    bdTmp12 = bdTmp12.add(bdTmp11);
                    BigDecimal bdYtmp11 = dec(boJbyss.getString("CARRIER11")); // 企消板块总况
                    bdYtmp11 = bdYtmp11.add(bdTmp11);
                    BigDecimal bdYtmp12 = dec(boJbyss.getString("CARRIER12")); // 天九集团
                    bdYtmp12 = bdYtmp12.add(bdTmp12);
                    boyss.set("CARRIER11", bdYtmp11);
                    boyss.set("CARRIER12", bdYtmp12);
                } else if ("电商集团".equals(strYsdept)) {
                    boyss.set("CARRIER8", boYsbm.getString("CARRIER"));
                    bdTmp8 = dec(boYsbm.getString("CARRIER"));
                    bdTmp11 = bdTmp11.add(bdTmp8);
                    bdTmp12 = bdTmp12.add(bdTmp11);
                    BigDecimal bdYtmp11 = dec(boJbyss.getString("CARRIER11")); // 企消板块总况
                    bdYtmp11 = bdYtmp11.add(bdTmp11);
                    BigDecimal bdYtmp12 = dec(boJbyss.getString("CARRIER12")); // 天九集团
                    bdYtmp12 = bdYtmp12.add(bdTmp12);
                    boyss.set("CARRIER11", bdYtmp11);
                    boyss.set("CARRIER12", bdYtmp12);
                } else if ("数科集团".equals(strYsdept)) {
                    boyss.set("CARRIER9", boYsbm.getString("CARRIER"));
                    bdTmp9 = dec(boYsbm.getString("CARRIER"));
                    bdTmp11 = bdTmp11.add(bdTmp9);
                    bdTmp12 = bdTmp12.add(bdTmp11);
                    BigDecimal bdYtmp11 = dec(boJbyss.getString("CARRIER11")); // 企消板块总况
                    bdYtmp11 = bdYtmp11.add(bdTmp11);
                    BigDecimal bdYtmp12 = dec(boJbyss.getString("CARRIER12")); // 天九集团
                    bdYtmp12 = bdYtmp12.add(bdTmp12);
                    boyss.set("CARRIER11", bdYtmp11);
                    boyss.set("CARRIER12", bdYtmp12);
                } else {
                    boyss.set("CARRIER10", boYsbm.getString("CARRIER"));
                    bdTmp10 = dec(boYsbm.getString("CARRIER"));
                    bdTmp11 = bdTmp11.add(bdTmp10);
                    bdTmp12 = bdTmp12.add(bdTmp11);
                    BigDecimal bdYtmp11 = dec(boJbyss.getString("CARRIER11")); // 企消板块总况
                    bdYtmp11 = bdYtmp11.add(bdTmp11);
                    BigDecimal bdYtmp12 = dec(boJbyss.getString("CARRIER12")); // 天九集团
                    bdYtmp12 = bdYtmp12.add(bdTmp12);
                    boyss.set("CARRIER11", bdYtmp11);
                    boyss.set("CARRIER12", bdYtmp12);
                }
                SDK.getBOAPI().update("BO_TJ_JG_YSS", boyss);
            }
        } else {
            ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(sProcDefId, "admin", "预算汇总数据创建");
            SDK.getProcessAPI().setTrash(processInst.getId(), false);
            List<BO> lsJgystb = ctx.getBOQuery("BO_TJ_JG_YSBM").orderBy("LVNO").asc().list();
            if (lsJgystb == null) {
                lsJgystb = new ArrayList<BO>();
            }
            List<BO> lsYssData = new ArrayList<>();
            for (BO boJbystb : lsJgystb) {
                if (boJbystb == null) {
                    continue;
                }
                BO boyss = new BO();
                boyss.set("YEAR", strYear);
                boyss.set("VERNO", strDate);
                boyss.set("SUBJECTNO", boJbystb.getString("SUBJECTNO"));
                boyss.set("SUBJECTNAME", boJbystb.getString("SUBJECTNAME"));
                boyss.set("ISEDIT", boJbystb.getString("ISEDIT"));
                boyss.set("LVNO", boJbystb.getString("LVNO"));
                boyss.set("ISROOT", boJbystb.getString("ISROOT"));
                boyss.set("ISLAST", boJbystb.getString("ISLAST"));
                boyss.set("ISMOBILE", boJbystb.getString("ISMOBILE"));
                // 天九总部|智慧企服本部|开发板块|平台集团|网科集团|通航集团|电商集团|数科集团|锦上公司
                if ("天九总部".equals(strYsdept)) {
                    boyss.set("CARRIER1", boJbystb.getString("CARRIER"));
                } else if ("智慧企服本部".equals(strYsdept)) {
                    boyss.set("CARRIER2", boJbystb.getString("CARRIER"));
                    // 智慧企服总况
                    boyss.set("CARRIER6", boJbystb.getString("CARRIER"));
                } else if ("开发板块".equals(strYsdept)) {
                    boyss.set("CARRIER3", boJbystb.getString("CARRIER"));
                    // 智慧企服总况
                    boyss.set("CARRIER6", boJbystb.getString("CARRIER"));
                } else if ("平台集团".equals(strYsdept)) {
                    boyss.set("CARRIER4", boJbystb.getString("CARRIER"));
                    // 智慧企服总况
                    boyss.set("CARRIER6", boJbystb.getString("CARRIER"));
                } else if ("网科集团".equals(strYsdept)) {
                    boyss.set("CARRIER5", boJbystb.getString("CARRIER"));
                    // 智慧企服总况
                    boyss.set("CARRIER6", boJbystb.getString("CARRIER"));
                } else if ("通航集团".equals(strYsdept)) {
                    boyss.set("CARRIER7", boJbystb.getString("CARRIER"));
                    // 企消板块总况
                    boyss.set("CARRIER11", boJbystb.getString("CARRIER"));
                } else if ("电商集团".equals(strYsdept)) {
                    boyss.set("CARRIER8", boJbystb.getString("CARRIER"));
                    // 企消板块总况
                    boyss.set("CARRIER11", boJbystb.getString("CARRIER"));
                } else if ("数科集团".equals(strYsdept)) {
                    boyss.set("CARRIER9", boJbystb.getString("CARRIER"));
                    // 企消板块总况
                    boyss.set("CARRIER11", boJbystb.getString("CARRIER"));
                } else {
                    boyss.set("CARRIER10", boJbystb.getString("CARRIER"));
                    // 企消板块总况
                    boyss.set("CARRIER11", boJbystb.getString("CARRIER"));
                }
                // 天九集团
                boyss.set("CARRIER12", boJbystb.getString("CARRIER"));
                lsYssData.add(boyss);
            }
            UserContext uc = UserContext.fromUID("admin");
            SDK.getBOAPI().create("BO_TJ_JG_YSS", lsYssData, processInst, uc);
        }
    }

}
