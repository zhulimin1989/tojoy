package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.Map;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.dw.exec.event.ideimport.DataWindowValidateImport;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.UtilString;
import com.tojoy.apps.fygl.util.ImportValidateUtils;

public class gzcbDataValidateEvent extends DataWindowValidateImport {
    private static final String AMOUNT_FIELDS[] = {
            "GZCB_FLD7", "GZCB_FLD8", "GZCB_FLD9", "GZCB_FLD10", "GZCB_FLD11", "GZCB_FLD12",
            "GZCB_FLD13", "GZCB_FLD14", "GZCB_FLD15", "GZCB_FLD16", "GZCB_FLD17", "GZCB_FLD18",
            "GZCB_FLD19", "GZCB_FLD20", "GZCB_FLD25" };
    private static final BigDecimal ZERO = new BigDecimal("0.00");

    public String getDescription() {
        return "工资成本数据导入校验事件";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    @Override
    public BO excute(UserContext me, BO bo, String boName, Map<String, String> errorMsg, String type, Map<String, Object> extendParams) {
        String strUid = me.getUID();
        ImportValidateUtils.checkFrdwAndDept(bo, "GZCB_FLD1", "GZCB_FLD3", errorMsg);
        if (UtilString.isEmpty(bo.get("GZCB_FLD26")) || "0".equals(bo.get("GZCB_FLD26"))) {
            errorMsg.put("GZCB_FLD26", "所属年度为空！");
        }
        ImportValidateUtils.checkPartTimeDept(strUid, bo, "GZCB_FLD27", errorMsg);
        if (UtilString.isEmpty(bo.get("GZCB_FLD28"))) {
            errorMsg.put("GZCB_FLD28", "备注为空！");
        } else {
            if (!"工资".equals(bo.get("GZCB_FLD28")) && !"年终奖".equals(bo.get("GZCB_FLD28"))) {
                errorMsg.put("GZCB_FLD28", "备注的导入内容须为工资或年终奖！");
            }
        }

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
            errorMsg.put("GZCB_FLD9", "应发工资不能为0！");
            return bo;
        }

        BigDecimal gdgz = vals[0];//GZCB_FLD7 固定工资
        BigDecimal jj = vals[1];//GZCB_FLD8 奖金等
        BigDecimal yfgz = vals[2];//GZCB_FLD9 应发工资
        BigDecimal db = vals[3];//GZCB_FLD10 大病
        BigDecimal yl = vals[4];//GZCB_FLD11 养老
        BigDecimal sy = vals[5];//GZCB_FLD12 失业
        BigDecimal qtbx = vals[6];//GZCB_FLD13 其他保险
        BigDecimal ggj = vals[7];//GZCB_FLD14 公积金
        BigDecimal kkhj = vals[8];//GZCB_FLD15 扣款合计
        BigDecimal sqgz = vals[9];//GZCB_FLD16 税前工资
        BigDecimal grsds = vals[10];//GZCB_FLD17 个人所得税
        BigDecimal wlgz = vals[11];//GZCB_FLD18 未领工资
        BigDecimal qtkk = vals[12];//GZCB_FLD19 其他扣款
        BigDecimal sfgz = vals[13];//GZCB_FLD20 实发工资
        BigDecimal yjtc = vals[14];//GZCB_FLD25 业绩提成

        if ((gdgz.add(yjtc).add(jj)).compareTo(yfgz) != 0) {
            errorMsg.put("GZCB_FLD9", "公式校验失败。校验公式：应发工资=固定工资+业绩提成+奖金等。");
        }
        if ((db.add(yl).add(sy).add(qtbx).add(ggj)).compareTo(kkhj) != 0) {
            errorMsg.put("GZCB_FLD15", "公式校验失败。校验公式：扣款合计=大病+养老+失业+其他保险+公积金。");
        }
        if ((kkhj.add(sqgz)).compareTo(yfgz) != 0) {
            errorMsg.put("GZCB_FLD16", "公式校验失败。校验公式：税前工资=应发工资-扣款合计。");
        }
        if ((sfgz.add(grsds).add(wlgz).add(qtkk)).compareTo(sqgz) != 0) {
            errorMsg.put("GZCB_FLD20", "公式校验失败。校验公式：实发工资=税前工资-个人所得税-未领工资-其他扣款。");
        }
        return bo;
    }
}
