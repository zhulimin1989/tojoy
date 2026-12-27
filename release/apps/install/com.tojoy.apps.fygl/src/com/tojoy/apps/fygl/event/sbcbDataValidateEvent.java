package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.Map;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.dw.exec.event.ideimport.DataWindowValidateImport;
import com.actionsoft.bpms.server.UserContext;
import com.tojoy.apps.fygl.util.ImportValidateUtils;

public class sbcbDataValidateEvent extends DataWindowValidateImport {
    private static final String AMOUNT_FIELDS[] = {
            "SBCB_FLD8", "SBCB_FLD9", "SBCB_FLD10", "SBCB_FLD11", "SBCB_FLD12", "SBCB_FLD13",
            "SBCB_FLD14", "SBCB_FLD15", "SBCB_FLD16", "SBCB_FLD17", "SBCB_FLD18", "SBCB_FLD19",
            "SBCB_FLD20" };

    public String getDescription() {
        return "社保成本数据导入校验事件";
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
        ImportValidateUtils.checkFrdwAndDept(bo, "SBCB_FLD1", "SBCB_FLD3", errorMsg);
        ImportValidateUtils.checkPartTimeDept(strUid, bo, "SBCB_FLD26", errorMsg);


        //add by ncm start
        BigDecimal[] vals = new BigDecimal[AMOUNT_FIELDS.length];
        boolean amountError = false;
        for (int i = 0; i < AMOUNT_FIELDS.length; i++) {
            BigDecimal v = ImportValidateUtils.parseAmount(bo, AMOUNT_FIELDS[i], errorMsg);
            if (v == null) {
                amountError = true;
                v = BigDecimal.ZERO; 
            }
            vals[i] = v;
        }

        BigDecimal yldw = vals[0];//SBCB_FLD8 养老单位
        BigDecimal ylgr = vals[1];//SBCB_FLD9 养老个人
        BigDecimal sydw = vals[2];//SBCB_FLD10 失业单位
        BigDecimal sygr = vals[3];//SBCB_FLD11 失业个人
        BigDecimal gsbx = vals[4];//SBCB_FLD12 工伤保险
        BigDecimal yildw = vals[5];//SBCB_FLD13 医疗单位
        BigDecimal yilgr = vals[6];//SBCB_FLD14 医疗个人
        BigDecimal qtbxdw = vals[7];//SBCB_FLD15 其他保险单位
        BigDecimal qtbxgr = vals[8];//SBCB_FLD16 其他保险个人
        BigDecimal qtys = vals[9];//SBCB_FLD17 其他应收
        BigDecimal sbhj = vals[10];//SBCB_FLD18 社保合计
        BigDecimal sbdwhj = vals[11];//SBCB_FLD19 社保单位小计
        BigDecimal sbgrhj = vals[12];//SBCB_FLD20 社保个人小计

        if (!amountError) {
            boolean allZero = true;
            for (int i = 0; i < vals.length; i++) {
                if (vals[i].signum() != 0) {
                    allZero = false;
                    break;
                }
            }
            if (allZero) {
                errorMsg.put("SBCB_FLD18", "社保合计不能为0！");
                return bo;
            }
            if ((yldw.add(ylgr).add(sydw).add(sygr).add(gsbx).add(yildw).add(yilgr).add(qtbxdw).add(qtbxgr).add(qtys)).compareTo(sbhj) != 0) {
                errorMsg.put("SBCB_FLD18", "公式校验失败。校验公式：社保合计=养老单位+养老个人+失业单位+失业个人+工伤保险+医疗单位+医疗个人+其他保险单位+其他保险个人+其他应收。");
            }

            if ((yldw.add(sydw).add(gsbx).add(yildw).add(qtbxdw)).compareTo(sbdwhj) != 0) {
                errorMsg.put("SBCB_FLD19", "公式校验失败。校验公式：社保单位小计=养老单位+失业单位+工伤保险+医疗单位+其他保险单位。");
            }

            if ((ylgr.add(sygr).add(yilgr).add(qtbxgr)).compareTo(sbgrhj) != 0) {
                errorMsg.put("SBCB_FLD20", "公式校验失败。校验公式：社保个人小计=养老个人+失业个人+医疗个人+其他保险个人。");
            }
        }
        //add by ncm end
        
        return bo;
    }


}
