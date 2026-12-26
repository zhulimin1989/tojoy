package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.Map;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.dw.exec.event.ideimport.DataWindowValidateImport;
import com.actionsoft.bpms.server.UserContext;
import com.tojoy.apps.fygl.util.ImportValidateUtils;

public class gjcbDataValidateEvent extends DataWindowValidateImport {
    private static final String AMOUNT_FIELDS[] = { "GJCB_FLD8", "GJCB_FLD9", "GJCB_FLD10", "GJCB_FLD11" };
    private static final BigDecimal ZERO = new BigDecimal("0.00");

    public String getDescription() {
        return "公积金成本数据导入校验事件";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    @Override
    public BO excute(UserContext me, BO bo, String boName, Map<String, String> errorMsg, String type,
                     Map<String, Object> extendParams) {
        String strUid = me.getUID();
        ImportValidateUtils.checkFrdwAndDept(bo, "GJCB_FLD1", "GJCB_FLD3", errorMsg);
        ImportValidateUtils.checkPartTimeDept(strUid, bo, "GJCB_FLD17", errorMsg);

        BigDecimal[] vals = new BigDecimal[AMOUNT_FIELDS.length];
        boolean amountError = false;
        for (int i = 0; i < AMOUNT_FIELDS.length; i++) {
            BigDecimal v = ImportValidateUtils.parseAmount(bo, AMOUNT_FIELDS[i], errorMsg);
            if (v == null) {
                amountError = true;
                v = ZERO;
            }
            vals[i] = v;
        }
        if (amountError) {
            return bo;
        }
        boolean allZero = true;
        for (int i = 0; i < vals.length; i++) {
            if (vals[i].signum() != 0) {
                allZero = false;
                break;
            }
        }
        if (allZero) {
            errorMsg.put("GJCB_FLD11", "公积金合计不能为0！");
            return bo;
        }
        BigDecimal gjjqy = vals[0];//GJCB_FLD8 公积金企业
        BigDecimal gjjgr = vals[1];//GJCB_FLD9 公积金个人
        BigDecimal qtys = vals[2];//GJCB_FLD10 其他应收
        BigDecimal gjjhj = vals[3];//GJCB_FLD11 公积金合计
        if ((gjjqy.add(gjjgr).add(qtys)).compareTo(gjjhj) != 0) {
            errorMsg.put("GJCB_FLD11", "公式校验失败。校验公式：公积金合计=公积金企业+公积金个人+其他应收。");
        }
        return bo;
    }
}
