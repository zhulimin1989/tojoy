package com.tojoy.apps.fygl.dw;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.dw.exec.event.ideimport.DataWindowBeforeImport;
import com.actionsoft.bpms.dw.exec.imp.model.ImportModel;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSException;
import com.actionsoft.sdk.local.SDK;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

public class abmRlcbtzImportBeforeEvent extends DataWindowBeforeImport {
    @Override
    public String getDescription() {
        return "人力成本导入前，合算需要计算的字段";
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
    public boolean excute(UserContext me, String processDefId, String formDefId, List<ImportModel> importModels, String type, Map<String, Object> extendParams) throws AWSException {
        for (ImportModel impData : importModels) {
            BO boAmb = new BO();
            boAmb = impData.getBo();
            //工资（含预留，实发） 固定工资+福利费+绩效工资+本月发预留1-本月预留1
            BigDecimal bGzTmp = new BigDecimal("0.00");
            // 固定工资
            BigDecimal bGdgz = new BigDecimal("0.00");
            if (!UtilString.isEmpty(impData.getBo().get("RLCBTZ_FLD11"))) {
                bGdgz = new BigDecimal(impData.getBo().getString("RLCBTZ_FLD11"));
            }
            // 福利费
            BigDecimal bFlf = new BigDecimal("0.00");
            if (!UtilString.isEmpty(impData.getBo().get("RLCBTZ_FLD12"))) {
                bGdgz = new BigDecimal(impData.getBo().getString("RLCBTZ_FLD12"));
            }
            // 绩效工资
            BigDecimal bJxgz = new BigDecimal("0.00");
            if (!UtilString.isEmpty(impData.getBo().get("RLCBTZ_FLD13"))) {
                bJxgz = new BigDecimal(impData.getBo().getString("RLCBTZ_FLD13"));
            }
            // 本月预留1
            BigDecimal bByyl1 = new BigDecimal("0.00");
            if (!UtilString.isEmpty(impData.getBo().get("RLCBTZ_FLD22"))) {
                bByyl1 = new BigDecimal(impData.getBo().getString("RLCBTZ_FLD22"));
            }
            // 本月发预留1
            BigDecimal bByfyl1 = new BigDecimal("0.00");
            if (!UtilString.isEmpty(impData.getBo().get("RLCBTZ_FLD23"))) {
                bJxgz = new BigDecimal(impData.getBo().getString("RLCBTZ_FLD23"));
            }
            bGzTmp = bGzTmp.add(bGdgz);
            bGzTmp = bGzTmp.add(bFlf);
            bGzTmp = bGzTmp.add(bJxgz);
            bGzTmp = bGzTmp.add(bByfyl1);
            bGzTmp = bGzTmp.subtract(bByyl1);
            boAmb.set("RLCBTZ_FLD35", bGzTmp);

            // 业务提成（含预留，实发） 业务提成+本月发预留2-本月预留2
            BigDecimal bYwtcTmp = new BigDecimal("0.00");
            // 业务提成
            BigDecimal bYwtc = new BigDecimal("0.00");
            if (!UtilString.isEmpty(impData.getBo().get("RLCBTZ_FLD16"))) {
                bYwtc = new BigDecimal(impData.getBo().getString("RLCBTZ_FLD16"));
            }
            // 本月发预留2
            BigDecimal bByfyl2 = new BigDecimal("0.00");
            if (!UtilString.isEmpty(impData.getBo().get("RLCBTZ_FLD27"))) {
                bByfyl2 = new BigDecimal(impData.getBo().getString("RLCBTZ_FLD27"));
            }
            // 本月预留2
            BigDecimal bByyl2 = new BigDecimal("0.00");
            if (!UtilString.isEmpty(impData.getBo().get("RLCBTZ_FLD26"))) {
                bByyl2 = new BigDecimal(impData.getBo().getString("RLCBTZ_FLD26"));
            }
            bYwtcTmp = bYwtcTmp.add(bYwtc);
            bYwtcTmp = bYwtcTmp.add(bByfyl2);
            bYwtcTmp = bYwtcTmp.subtract(bByyl2);
            boAmb.set("RLCBTZ_FLD36", bYwtcTmp);

            // 其他奖金及补贴（含预留，实发）
            boAmb.set("RLCBTZ_FLD37", impData.getBo().get("RLCBTZ_FLD17"));
            // 公积金
            BigDecimal bGjjTmp = new BigDecimal("0.00");
            if (!UtilString.isEmpty(impData.getBo().get("RLCBTZ_FLD14"))) {
                bGjjTmp = new BigDecimal(impData.getBo().getString("RLCBTZ_FLD14"));
            }
            boAmb.set("RLCBTZ_FLD38", bGjjTmp);
            // 社保
            BigDecimal bSbTmp = new BigDecimal("0.00");
            if (!UtilString.isEmpty(impData.getBo().get("RLCBTZ_FLD15"))) {
                bSbTmp = new BigDecimal(impData.getBo().getString("RLCBTZ_FLD15"));
            }
            boAmb.set("RLCBTZ_FLD39", bSbTmp);
            // 年终奖16薪 年终奖（年度绩效奖励）+本月发预留3-本月预留3
            BigDecimal bNzjTmp = new BigDecimal("0.00");
            // 年终奖（年度绩效奖励）
            BigDecimal bNzj = new BigDecimal("0.00");
            if (!UtilString.isEmpty(impData.getBo().get("RLCBTZ_FLD18"))) {
                bNzj = new BigDecimal(impData.getBo().getString("RLCBTZ_FLD18"));
            }
            // 本月发预留3
            BigDecimal bByfyl3 = new BigDecimal("0.00");
            if (!UtilString.isEmpty(impData.getBo().get("RLCBTZ_FLD31"))) {
                bByfyl3 = new BigDecimal(impData.getBo().getString("RLCBTZ_FLD31"));
            }
            // 本月预留3
            BigDecimal bByyl3 = new BigDecimal("0.00");
            if (!UtilString.isEmpty(impData.getBo().get("RLCBTZ_FLD30"))) {
                bByyl3 = new BigDecimal(impData.getBo().getString("RLCBTZ_FLD30"));
            }
            bNzjTmp = bNzjTmp.add(bNzj);
            bNzjTmp = bNzjTmp.add(bByfyl3);
            bNzjTmp = bNzjTmp.subtract(bByyl3);
            boAmb.set("RLCBTZ_FLD40", bNzjTmp);
            // 人力成本合计 工资（含预留，实发）+业务提成（含预留，实发）+公积金+社保+年终奖16薪
            BigDecimal bRlcbhjTmp = new BigDecimal("0.00");
            bRlcbhjTmp = bRlcbhjTmp.add(bGzTmp);
            bRlcbhjTmp = bRlcbhjTmp.add(bYwtcTmp);
            bRlcbhjTmp = bRlcbhjTmp.add(bGjjTmp);
            bRlcbhjTmp = bRlcbhjTmp.add(bSbTmp);
            bRlcbhjTmp = bRlcbhjTmp.add(bNzjTmp);
            boAmb.set("RLCBTZ_FLD41", bRlcbhjTmp);
            impData.setBo(boAmb);
        }
        return true;
    }
}
