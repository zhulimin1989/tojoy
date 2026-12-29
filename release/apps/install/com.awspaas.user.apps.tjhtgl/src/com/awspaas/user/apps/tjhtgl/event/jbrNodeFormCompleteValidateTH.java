package com.awspaas.user.apps.tjhtgl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.awspaas.user.apps.tjhtgl.util.tjhtglUtil;
import com.actionsoft.sdk.local.SDK;
import java.math.BigDecimal;
import java.util.List;

public class jbrNodeFormCompleteValidateTH extends InterruptListener implements InterruptListenerInterface {

    public jbrNodeFormCompleteValidateTH() {
    }

    public String getDescription() {
        return "经办人提交时进行流程表单办理前校验";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "3.0";
    }

    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        BO boHtzb = ctx.getBO("BO_EU_TJHTGLP_SPD");
        if (boHtzb == null) {
            throw new BPMNError("合同主表数据不存在！");
        }
        //审核单位PK
        String REV_COMP_PK = boHtzb.getString("REV_COMP_PK");
        //获取bindId
        String bindId = ctx.getProcessInstance().getId();
        //审核单位
        String REV_COMP = boHtzb.getString("REV_COMP");
        int revCompCount = DBSql.getInt("SELECT COUNT(*) FROM BO_EU_TJHTGLS_QSF where bindid=? and CUST_NM=?", new Object[]{bindId, REV_COMP});
        if (revCompCount < 1) {
            throw new BPMNError("请填写履约方！");
        } else {
            revCompCount = DBSql.getInt("SELECT COUNT(*) FROM BO_EU_TJHTGLS_QSF where bindid=?", new Object[]{bindId});
            if (revCompCount < 2) {
                throw new BPMNError("请填写履约方！");
            } else {
                BigDecimal bdHtamt = tjhtglUtil.toBigDecimal(boHtzb.get("CON_AMT"));
                String CON_TYPE_NM = boHtzb.getString("CON_TYPE_NM");
                if (CON_TYPE_NM == null) {
                    CON_TYPE_NM = "";
                }
                String JBRBMNM = boHtzb.getString("JBRBMNM");
                if (JBRBMNM == null) {
                    JBRBMNM = "";
                }
                String APPLY_TYPE = boHtzb.getString("APPLY_TYPE");
                String YWX = boHtzb.getString("YWX");
                String dictSql = "SELECT * FROM BO_EU_TJHTGLS_QSF WHERE bindid='" + bindId + "' and (JE IS NULL OR DKM IS NULL )";
                List<RowMap> dictRowMaps = DBSql.getMaps(dictSql, new Object[0]);
                if (dictRowMaps != null && dictRowMaps.size() > 0) {
                    if (CON_TYPE_NM.indexOf("收款业务-锦上收入") != -1 || CON_TYPE_NM.equals("收款业务-电商收入") || CON_TYPE_NM.equals("收款业务-健康收入") || CON_TYPE_NM.equals("收款业务-康旅收入")) {
                        throw new BPMNError("金额,对款码不能为空！");
                    }
                    if ("专机运营".equals(YWX) && CON_TYPE_NM.equals("收款业务-通航收入")) {
                        throw new BPMNError("金额,对款码不能为空！");
                    }
                }

                String SFFHTJH = boHtzb.getString("SFFHTJH");
                String type = "";
                if (CON_TYPE_NM.indexOf(",") != -1) {
                    throw new BPMNError("业务类型只能选择一个，请确认业务类型！");
                } else {
                    if (CON_TYPE_NM.indexOf("付款业务") != -1) {
                        if (JBRBMNM.indexOf("企服总部") != -1) {
                            throw new BPMNError("财务中台-企服合同-付款业务已经停止使用，请转到BIP填报、审批！");
                        }
                        type = "付款方";
                    } else if (CON_TYPE_NM.indexOf("收款合同") != -1) {
                        type = "收款方";
                    } else {
                        type = "非资金";
                    }
                    if (!UtilString.isEmpty(boHtzb.get("CON_NM")) && CON_TYPE_NM.indexOf("保密") == -1) {
                        BigDecimal var20 = tjhtglUtil.toBigDecimal(boHtzb.get("ZFPHJ_AMT"));
                    }

                    BO enterpriseBo1 = (BO)SDK.getBOAPI().query("BO_EU_TJHTGLS_QSF").bindId(bindId).detail();
                    String NumenterpriseBo1 = DBSql.getString("select  count(*)  from BO_EU_TJHTGLS_QSF where bindid='" + bindId + "'");
                    BO enterpriseBo2 = (BO)SDK.getBOAPI().query("BO_EU_TJHTGLS_ZFP").bindId(bindId).detail();
                    BO enterpriseBo3 = (BO)SDK.getBOAPI().query("BO_EU_TJHTGLS_SKP").bindId(bindId).detail();
                    String CON_NM = boHtzb.getString("CON_NM");
                    if (CON_NM == null) {
                        CON_NM = "";
                    }
                    String ORIG_FILE = boHtzb.getString("ORIG_FILE");
                    if (ORIG_FILE == null) {
                        ORIG_FILE = "";
                    }
                    if (ORIG_FILE.indexOf("&") == -1 && ORIG_FILE.indexOf("?") == -1) {
                        System.out.println("CON_NM:" + CON_NM + CON_NM.isEmpty() + "  ORIG_FILE:" + ORIG_FILE + ORIG_FILE.isEmpty() + " enterpriseBo1:" + enterpriseBo1 + " enterpriseBo2:" + enterpriseBo2 + " enterpriseBo3:" + enterpriseBo3);
                        if (!"2".equals(APPLY_TYPE)) {
                            if ((enterpriseBo1 == null || CON_NM.isEmpty() || ORIG_FILE.isEmpty() || enterpriseBo2 == null) && (enterpriseBo2 != null || bdHtamt.compareTo(BigDecimal.ZERO) != 0 || !"0".equals(boHtzb.getString("IS_KAIKOU")) || !"0".equals(boHtzb.getString("SFFHTJH"))) && enterpriseBo2 == null && enterpriseBo3 == null && CON_TYPE_NM.indexOf("开发项目类") == -1) {
                                CON_TYPE_NM.indexOf("保密");
                            }

                            if ((enterpriseBo1 == null || CON_NM.isEmpty() || ORIG_FILE.isEmpty()) && "0".equals(SFFHTJH)) {
                                throw new BPMNError("合同信息未填写！");
                            }
                        }

                        if (!UtilString.isEmpty(boHtzb.get("CON_NM")) && enterpriseBo1 != null && !"2".equals(APPLY_TYPE)) {
                            int hyCount = DBSql.getInt("select count(*) from BO_EU_TJHTGLS_QSF where bindid=? and CUST_CODE=?", new Object[]{bindId, REV_COMP_PK});
                            if (type.equals("付款方") && !"2".equals(APPLY_TYPE)) {
                                String REV_COMP_sql = DBSql.getString("select  count(*)  from BO_EU_TJHTGLS_QSF where bindid='" + bindId + "' and CUST_CODE in (select PAYEE_PK from BO_EU_TJHTGLS_ZFP where  bindid='" + bindId + "')  and   F_QXDCQ97K='收款方' ");
                                if (!REV_COMP_sql.equals("0") || !"0".equals(boHtzb.getString("IS_KAIKOU")) || bdHtamt.compareTo(BigDecimal.ZERO) != 0) {
                                    REV_COMP_sql.equals("0");
                                }
                            }

                            if (!type.equals("非资金") && !"2".equals(APPLY_TYPE)) {
                                String REV_COMP_sql = "";
                                if (type.equals("付款方")) {
                                    REV_COMP_sql = DBSql.getString("select  count(*)  from BO_EU_TJHTGLS_ZFP where bindid='" + bindId + "' and PAYEE_PK in (select CUST_CODE from BO_EU_TJHTGLS_QSF where  bindid='" + bindId + "')");
                                }

                                if (type.equals("收款方")) {
                                    REV_COMP_sql = DBSql.getString("select  count(*)  from BO_EU_TJHTGLS_SKP where bindid='" + bindId + "' and PAYEE_PK in (select CUST_CODE from BO_EU_TJHTGLS_QSF where  bindid='" + bindId + "')");
                                }

                                if ((!REV_COMP_sql.equals("0") || !"0".equals(boHtzb.getString("IS_KAIKOU")) || bdHtamt.compareTo(BigDecimal.ZERO) != 0) && REV_COMP_sql.equals("0")) {
                                    CON_TYPE_NM.indexOf("开发项目类");
                                }
                            }
                        }

                        System.out.println("com.awspaas.user.apps.tjhtgl.event.jbrNodeFormCompleteValidate_enterpriseBo3:" + enterpriseBo3 + " CON_NM:" + CON_NM + " ORIG_FILE:" + ORIG_FILE + " NumenterpriseBo1:" + NumenterpriseBo1);
                        if (enterpriseBo3 != null || !CON_NM.isEmpty() || !ORIG_FILE.isEmpty()) {
                            if ((NumenterpriseBo1.equals("1") || NumenterpriseBo1.equals("0")) && "0".equals(SFFHTJH)) {
                                throw new BPMNError("缺少履约方！");
                            }

                            String REV_COMP_sql = DBSql.getString("select  count(*)  from BO_EU_TJHTGLS_QSF where bindid='" + bindId + "' and CUST_NM='" + REV_COMP + "'");
                            if (REV_COMP_sql.equals("0") && !CON_TYPE_NM.equals("联营模板协议") && "0".equals(SFFHTJH)) {
                                throw new BPMNError("签署方漏填业务单元单位！");
                            }
                        }

                        if (!UtilString.isEmpty(CON_NM)) {
                            String strSy = CON_NM;
                            String strMgzfSql = "select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0";
                            List<RowMap> lsMgzf = DBSql.getMaps(strMgzfSql, new Object[0]);
                            String strMgzfMsg = "";

                            for(RowMap rmMgzf : lsMgzf) {
                                String strMgzf = rmMgzf.getString("MINGANWZ");
                                if (strSy.indexOf(strMgzf) != -1) {
                                    strMgzfMsg = strMgzfMsg + strMgzf;
                                    strMgzfMsg = strMgzfMsg + "、";
                                }
                            }

                            if (strMgzfMsg.length() > 0) {
                                strMgzfMsg = strMgzfMsg.substring(0, strMgzfMsg.length() - 1);
                                strMgzfMsg = "合同名称字段包含“" + strMgzfMsg + "”等敏感文字，删除后再提交！";
                                throw new BPMNError(strMgzfMsg);
                            }
                        }

                        String KEY_CLAUSES = boHtzb.getString("KEY_CLAUSES");
                        if (!UtilString.isEmpty(KEY_CLAUSES)) {
                            String strSy = KEY_CLAUSES;
                            String strMgzfSql = "select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0";
                            List<RowMap> lsMgzf = DBSql.getMaps(strMgzfSql, new Object[0]);
                            String strMgzfMsg = "";

                            for(RowMap rmMgzf : lsMgzf) {
                                String strMgzf = rmMgzf.getString("MINGANWZ");
                                if (strSy.indexOf(strMgzf) != -1) {
                                    strMgzfMsg = strMgzfMsg + strMgzf;
                                    strMgzfMsg = strMgzfMsg + "、";
                                }
                            }

                            if (strMgzfMsg.length() > 0) {
                                strMgzfMsg = strMgzfMsg.substring(0, strMgzfMsg.length() - 1);
                                strMgzfMsg = "关键条款字段包含“" + strMgzfMsg + "”等敏感文字，删除后再提交！";
                                throw new BPMNError(strMgzfMsg);
                            }
                        }

                        dictSql = "select PAYEE_PK from BO_EU_TJHTGLS_ZFP where bindid='" + bindId + "'";
                        dictRowMaps = DBSql.getMaps(dictSql, new Object[0]);
                        if (dictRowMaps != null && dictRowMaps.size() > 0) {
                            for(RowMap boData : dictRowMaps) {
                                String FK_WHERE = boData.getString("FK_WHERE");
                                if (!UtilString.isEmpty(FK_WHERE)) {
                                    String strSy = FK_WHERE;
                                    String strMgzfSql = "select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0";
                                    List<RowMap> lsMgzf = DBSql.getMaps(strMgzfSql, new Object[0]);
                                    String strMgzfMsg = "";

                                    for(RowMap rmMgzf : lsMgzf) {
                                        String strMgzf = rmMgzf.getString("MINGANWZ");
                                        if (strSy.indexOf(strMgzf) != -1) {
                                            strMgzfMsg = strMgzfMsg + strMgzf;
                                            strMgzfMsg = strMgzfMsg + "、";
                                        }
                                    }

                                    if (strMgzfMsg.length() > 0) {
                                        strMgzfMsg = strMgzfMsg.substring(0, strMgzfMsg.length() - 1);
                                        strMgzfMsg = "付款条件字段包含“" + strMgzfMsg + "”等敏感文字，删除后再提交！";
                                        throw new BPMNError(strMgzfMsg);
                                    }
                                }
                            }
                        }

                        BigDecimal bdZfphjamt = tjhtglUtil.toBigDecimal(DBSql.getString("select  NVL(ZFPHJ_AMT , 0) from   BO_EU_TJHTGLP_SPD  where  bindid=?", new Object[]{bindId}));
                        BigDecimal occurredAmt = tjhtglUtil.toBigDecimal(DBSql.getString("select  NVL(OCCURRED_AMT , 0) from   BO_EU_TJHTGLP_SPD  where  bindid=?", new Object[]{bindId}));
                        BigDecimal kyye = bdZfphjamt.subtract(occurredAmt);
                        DBSql.update("update BO_EU_TJHTGLP_SPD set KYYE=? where  bindid=?", new Object[]{tjhtglUtil.amountToString(kyye), bindId});
                        if (!UtilString.isEmpty(boHtzb.get("CON_CATEGORY")) && !UtilString.isEmpty(boHtzb.get("REV_COMP_PK")) && !UtilString.isEmpty(boHtzb.get("REV_COMP_JC")) && !UtilString.isEmpty(boHtzb.get("REV_COMP_JCID")) && !UtilString.isEmpty(boHtzb.get("RESP_DEPT"))) {
                            return true;
                        } else {
                            throw new BPMNError("合同和支付审批单的流程驱动用字段为空，请使用谷歌或者edge浏览器，或联系管理员确认！");
                        }
                    } else {
                        throw new BPMNError("合同附件不能包含特殊字符，请修改名称后重新上传！");
                    }
                }
            }
        }
    }

}
