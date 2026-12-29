package com.tojoy.apps.fygl.dw;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.dw.exec.event.ideimport.DataWindowBeforeImport;
import com.actionsoft.bpms.dw.exec.imp.model.ImportModel;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSException;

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

    private static BigDecimal dec(BO bo, String field) {
        if (bo == null || UtilString.isEmpty(bo.get(field))) {
            return BigDecimal.ZERO;
        }
        try {
            return new BigDecimal(bo.getString(field).trim());
        } catch (RuntimeException ex) {
            return BigDecimal.ZERO;
        }
    }

    @Override
    public boolean excute(UserContext me, String processDefId, String formDefId, List<ImportModel> importModels, String type, Map<String, Object> extendParams) throws AWSException {
        if (importModels == null) {
            return true;
        }
        for (ImportModel impData : importModels) {
            if (impData == null) {
                continue;
            }
            BO boAmb = impData.getBo();
            if (boAmb == null) {
                continue;
            }
            //工资（含预留，实发） 固定工资+福利费+绩效工资+本月发预留1-本月预留1
            BigDecimal bGdgz = dec(boAmb, "RLCBTZ_FLD11"); // 固定工资
            BigDecimal bFlf = dec(boAmb, "RLCBTZ_FLD12"); // 福利费
            BigDecimal bJxgz = dec(boAmb, "RLCBTZ_FLD13"); // 绩效工资
            BigDecimal bByyl1 = dec(boAmb, "RLCBTZ_FLD22"); // 本月预留1
            BigDecimal bByfyl1 = dec(boAmb, "RLCBTZ_FLD23"); // 本月发预留1
            BigDecimal bGzTmp = BigDecimal.ZERO;
            bGzTmp = bGzTmp.add(bGdgz);
            bGzTmp = bGzTmp.add(bFlf);
            bGzTmp = bGzTmp.add(bJxgz);
            bGzTmp = bGzTmp.add(bByfyl1);
            bGzTmp = bGzTmp.subtract(bByyl1);
            boAmb.set("RLCBTZ_FLD35", bGzTmp);

            // 业务提成（含预留，实发） 业务提成+本月发预留2-本月预留2
            BigDecimal bYwtc = dec(boAmb, "RLCBTZ_FLD16"); // 业务提成
            BigDecimal bByfyl2 = dec(boAmb, "RLCBTZ_FLD27"); // 本月发预留2
            BigDecimal bByyl2 = dec(boAmb, "RLCBTZ_FLD26"); // 本月预留2
            BigDecimal bYwtcTmp = BigDecimal.ZERO;
            bYwtcTmp = bYwtcTmp.add(bYwtc);
            bYwtcTmp = bYwtcTmp.add(bByfyl2);
            bYwtcTmp = bYwtcTmp.subtract(bByyl2);
            boAmb.set("RLCBTZ_FLD36", bYwtcTmp);

            // 其他奖金及补贴（含预留，实发）
            boAmb.set("RLCBTZ_FLD37", boAmb.get("RLCBTZ_FLD17"));
            // 公积金
            BigDecimal bGjjTmp = dec(boAmb, "RLCBTZ_FLD14");
            boAmb.set("RLCBTZ_FLD38", bGjjTmp);
            // 社保
            BigDecimal bSbTmp = dec(boAmb, "RLCBTZ_FLD15");
            boAmb.set("RLCBTZ_FLD39", bSbTmp);
            // 年终奖16薪 年终奖（年度绩效奖励）+本月发预留3-本月预留3
            BigDecimal bNzj = dec(boAmb, "RLCBTZ_FLD18"); // 年终奖（年度绩效奖励）
            BigDecimal bByfyl3 = dec(boAmb, "RLCBTZ_FLD31"); // 本月发预留3
            BigDecimal bByyl3 = dec(boAmb, "RLCBTZ_FLD30"); // 本月预留3
            BigDecimal bNzjTmp = BigDecimal.ZERO;
            bNzjTmp = bNzjTmp.add(bNzj);
            bNzjTmp = bNzjTmp.add(bByfyl3);
            bNzjTmp = bNzjTmp.subtract(bByyl3);
            boAmb.set("RLCBTZ_FLD40", bNzjTmp);
            // 人力成本合计 工资（含预留，实发）+业务提成（含预留，实发）+公积金+社保+年终奖16薪
            BigDecimal bRlcbhjTmp = BigDecimal.ZERO;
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
