package com.awspaas.user.apps.tjhtgl.Controller;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.RequestParams;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.BOQueryAPI;
import com.awspaas.user.apps.tjhtgl.Const.tjhtglConst;
import com.awspaas.user.apps.tjhtgl.event.htSecurityLabelThreads;
import com.awspaas.user.apps.tjhtgl.util.tjhtglUtil;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import net.sf.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Controller
public class ContractbusinessController {

    private static final Logger log = LoggerFactory.getLogger(ContractbusinessController.class);

    public ContractbusinessController() {
    }

    @Mapping("com.awspaas.user.apps.tjhtgl.htordjCreate")
    public String htordjCreate(UserContext me, RequestParams params) {
        ResponseObject ro = ResponseObject.newOkResponse();
        try {
            String strFormUrl = "http://bpm.tjos.com:8088/r/w?sid=" + me.getSessionId() + "&cmd=CLIENT_BPM_WORKLIST_PROCESSINST_CREATE_AJAX_PREPAGE" + "&processGroupId=obj_d3120e0cec7344cdab02159b80490419" + "&processDefId=obj_8ce3d91e7fbe43a58336a91263618603&isAjax=true";
            JSONObject joUrl = new JSONObject();
            joUrl.put("formUrl", strFormUrl);
            // ro.ok("合同和支付审批新建成功!");
            ro.setData(joUrl);
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }

    @Mapping("com.awspaas.user.apps.tjhtgl.htordBmBuChang")
    public String htordBmBuChang(UserContext me, RequestParams params) {
        ResponseObject ro = ResponseObject.newOkResponse();

        try {
            //合同编号补偿事件
            //获取需要补偿的合同
            String sql = "SELECT * from BO_EU_HTDHBC where STATE='0'";
            System.out.println("获取需要补偿的合同:" + sql);
            List<RowMap> dataList = DBSql.getMaps(sql, new Object[0]);
            if (dataList != null && dataList.size() > 0) {
                for(RowMap rowMap : dataList) {
                    String SPDH = rowMap.getString("OLDBINDID");
                    String BINDID = rowMap.getString("BINDID");
                    BO boHtzb = (BO)((BOQueryAPI)((BOQueryAPI)((BOQueryAPI)SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").addQuery("SPDH=", SPDH)).orderBy("CREATEDATE")).desc()).detail();
                    BO boUpdateData = new BO();
                    //申请类型   0：新建    1：变更合同  2：终止合同  3：变更单据
                    String strApplyType = boHtzb.getString("APPLY_TYPE");
                    //资金计划无合同  1:是   0:否
                    String SFFHTJH = boHtzb.getString("SFFHTJH");
                    //合同名称
                    String CON_NM = boHtzb.getString("CON_NM");
                    //合同文本
                    String ORIG_FILE = boHtzb.getString("ORIG_FILE");
                    //申请类型
                    String SQLX = boHtzb.getString("SQLX");
                    //=======开始处理新建的逻辑=======
                    if ("0".equals(strApplyType) && UtilString.isEmpty(boHtzb.get("MA_CON_NO"))) {
                        String strRcjcid = boHtzb.getString("REV_COMP_JCID");
                        String strFdate = tjhtglUtil.dateToyyyymmdd();
                        String strMacono = "";
                        if (SFFHTJH.equals("0") && !CON_NM.isEmpty() && !ORIG_FILE.isEmpty()) {
                            String strTmpno = SDK.getRuleAPI().executeAtScript("@sequence(" + strRcjcid + "-" + strFdate + ",5,0,1)");
                            strMacono = strRcjcid + "-" + strFdate + "-" + strTmpno;
                            boUpdateData.set("MA_CON_NO", strMacono);
                        }
                    }

                    boUpdateData.setBindId(boHtzb.getBindId());
                    SDK.getBOAPI().updateByBindId("BO_EU_TJHTGLP_SPD", boUpdateData);
                    DBSql.update(" update BO_EU_HTDHBC set STATE='1' where bindid='" + BINDID + "'");
                }
            }
        } catch (Exception ex) {
            ro.err(ex);
        }

        return ro.toString();
    }

    @Mapping("com.awspaas.user.apps.tjhtgl.htordBuChang")
    public String htordBuChang(UserContext me, RequestParams params) {
        ResponseObject ro = ResponseObject.newOkResponse();
        try {
            //条形码补偿事件
            //获取需要补偿的合同
            String sql = "SELECT * from BO_EU_HTEWMBC where STATE='0'";
            log.info("获取需要补偿的合同:{}", sql);
            List<RowMap> dataList = DBSql.getMaps(sql, new Object[0]);
            if (dataList != null && dataList.size() > 0) {
                for(RowMap rowMap : dataList) {
                    String SPDH = rowMap.getString("OLDBINDID");
                    String BINDID = rowMap.getString("BINDID");
                    try {
                        if (UtilString.isEmpty(SPDH)) {
                            log.warn("htordBuChang: OLDBINDID 为空，跳过 BINDID={}", BINDID);
                            continue;
                        }
                        BO boHt = (BO)((BOQueryAPI)((BOQueryAPI)((BOQueryAPI)SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").addQuery("SPDH=", SPDH)).orderBy("CREATEDATE")).desc()).detail();
                        if (boHt == null) {
                            log.warn("htordBuChang: 未找到合同 SPDH={} BINDID={}", SPDH, BINDID);
                            continue;
                        }
                        String strApplyType = boHt.getString("APPLY_TYPE");
                        String strDjbh = "";
                        if ("0".equals(strApplyType)) {
                            strDjbh = boHt.getString("MA_CON_NO");
                        } else {
                            strDjbh = boHt.getString("CON_NO");
                        }

                        if (UtilString.isEmpty(strDjbh)) {
                            strDjbh = boHt.getString("MA_CON_NO");
                        }

                        String strId = boHt.getString("ID");
                        if (UtilString.isEmpty(strId) || UtilString.isEmpty(strDjbh)) {
                            log.warn("htordBuChang: 合同ID或单号为空 SPDH={} BINDID={}", SPDH, BINDID);
                            continue;
                        }
                        String strWfcSql = "select ID from WFC_FORMFILES WHERE BOID=? and BOFIELDNAME='ORIG_FILE'";
                        String strWfcFileId = DBSql.getString(strWfcSql, new Object[]{strId});
                        if (strWfcFileId != null && strWfcFileId.length() > 3) {
                            String strFilePath = "D:/software/AWS/doccenter/com.awspaas.user.apps.tjhtgl/!form-ui-file-//" + strWfcFileId.substring(strWfcFileId.length() - 3) + "/" + strWfcFileId + "/ILE/ORIG_FILE/" + strId;
                            String strClPath = strFilePath.replaceAll("/", "\\\\");
                            // 自定义电子合同添加防伪条码：单次执行并等待完成，仅成功后标记补偿状态
                            boolean ok = htSecurityLabelThreads.applyWithTimeout(strClPath, strDjbh, 15000L);
                            if (ok) {
                                DBSql.update(" update BO_EU_HTEWMBC set STATE='1' where bindid=?", new Object[]{BINDID});
                            } else {
                                log.error("htordBuChang: 添加防伪条码失败，保留待补偿状态 BINDID={} SPDH={}", BINDID, SPDH);
                            }
                        }
                    } catch (Exception rowEx) {
                        log.error("htordBuChang: 处理补偿记录失败 BINDID={} SPDH={}", BINDID, SPDH, rowEx);
                    }
                }
            }
        } catch (Exception ex) {
            ro.err(ex);
        }

        return ro.toString();
    }

    @Mapping("com.awspaas.user.apps.tjhtgl.htordjChange")
    public String htordjChange(UserContext me, RequestParams params) {
        String strChangePk = params.get("ChangePk");
        System.out.println(strChangePk);
        ResponseObject ro = ResponseObject.newOkResponse();
        try {
            ProcessInstance processBgyInst = SDK.getProcessAPI().getInstanceById(strChangePk);
            if ("end".equals(processBgyInst.getControlState())) {
                BO boTjhtgl = (BO)((BOQueryAPI)SDK.getBOAPI().query("VIEW_EU_TJHTGLP_SPD").addQuery("BINDID=", strChangePk)).detail();
                String strProcessDefid = boTjhtgl.getString("PROCESSDEFID");
                String strTitle = me.getUserName() + "发起的" + boTjhtgl.getString("MA_CON_NO") + "的合同和支付审批变更流程";
                String strProcessdefid = "obj_8ce3d91e7fbe43a58336a91263618603";
                String strAccount = me.getUID();
                ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount, strTitle);
                TaskInstance taskInst = (TaskInstance)SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
                SDK.getProcessAPI().setTrash(processInst.getId(), false);
                SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                if ("obj_8ce3d91e7fbe43a58336a91263618603".equals(strProcessDefid)) {
                    SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").bindId(strChangePk).copyTo("BO_EU_TJHTGLP_SPD", processInst).removeMapping("APPLY_TYPE").removeMapping("CON_NO").removeMapping("MEMO_MSG").removeMapping("FILING_LOCALE").removeMapping("OWNERSHIP").removeMapping("CON_PTY").removeMapping("").removeMapping("").removeMapping("").addNewData("APPLY_TYPE", "3").addNewData("SQLX", "变更").exec();
                    // 履约方
                    List<BO> lsQsf = SDK.getBOAPI().query("BO_EU_TJHTGLS_QSF").bindId(strChangePk).list();
                    if (lsQsf.size() > 0) {
                        SDK.getBOAPI().query("BO_EU_TJHTGLS_QSF").bindId(strChangePk).copyTo("BO_EU_TJHTGLS_QSF", processInst).exec();
                    }
                    // 资金计划
                    List<BO> lsZjjh = SDK.getBOAPI().query("BO_EU_TJHTGLS_ZFP").bindId(strChangePk).list();
                    if (lsZjjh.size() > 0) {
                        SDK.getBOAPI().query("BO_EU_TJHTGLS_ZFP").bindId(strChangePk).copyTo("BO_EU_TJHTGLS_ZFP", processInst).exec();
                    }
                    // 执行跟踪(付款记录)
                    List<BO> lsZfr = SDK.getBOAPI().query("BO_EU_TJHTGLS_ZFR").bindId(strChangePk).list();
                    if (lsZfr.size() > 0) {
                        SDK.getBOAPI().query("BO_EU_TJHTGLS_ZFR").bindId(strChangePk).copyTo("BO_EU_TJHTGLS_ZFR", processInst).exec();
                    }
                    // 执行跟踪(变更记录)
                    List<BO> lsBgr = SDK.getBOAPI().query("BO_EU_TJHTGLS_BGR").bindId(strChangePk).list();
                    if (lsBgr.size() > 0) {
                        SDK.getBOAPI().query("BO_EU_TJHTGLS_BGR").bindId(strChangePk).copyTo("BO_EU_TJHTGLS_BGR", processInst).exec();
                    }
                } else {
                    BO boCreateTjht = new BO();
                    boCreateTjht.set("REV_COMP", me.getUID());
                    String strJbrBmnm = SDK.getRuleAPI().executeAtScript("@getCreateUserPathnm(" + processInst.getId() + ")");
                    boCreateTjht.set("JBRBMNM", strJbrBmnm);
                    String strRespDept = SDK.getRuleAPI().executeAtScript("@getCreateUserPathid(" + processInst.getId() + ")");
                    boCreateTjht.set("RESP_DEPT", strRespDept);
                    String strHsbmSql = "SELECT HSDW_NM,HSDW_SHORT_NM,HSDW_SHORT_CD FROM BO_EU_TJHSDW_DA WHERE UNIFIED_CD='" + boTjhtgl.getString("REV_COMP") + "'";
                    RowMap rmHsbm = DBSql.getMap(strHsbmSql, new Object[0]);
                    boCreateTjht.set("REV_COMP", rmHsbm.getString("HSDW_NM"));
                    boCreateTjht.set("REV_COMP_PK", boTjhtgl.getString("REV_COMP"));
                    boCreateTjht.set("REV_COMP_JC", rmHsbm.getString("HSDW_SHORT_NM"));
                    boCreateTjht.set("REV_COMP_JCID", rmHsbm.getString("HSDW_SHORT_CD"));
                    boCreateTjht.set("MA_CON_NO", boTjhtgl.getString("MA_CON_NO"));
                    if (!UtilString.isEmpty(boTjhtgl.get("WORKPLACE"))) {
                        boCreateTjht.set("WORKPLACE", boTjhtgl.getString("WORKPLACE"));
                        boCreateTjht.set("LEASE_ADD", boTjhtgl.getString("LEASE_ADD"));
                        boCreateTjht.set("LEASE_AREA", boTjhtgl.getString("LEASE_AREA"));
                        boCreateTjht.set("LEASE_START", boTjhtgl.getString("LEASE_START"));
                        boCreateTjht.set("LEASE_FINAL", boTjhtgl.getString("LEASE_FINAL"));
                        boCreateTjht.set("RENT_FREE", boTjhtgl.getString("RENT_FREE"));
                        boCreateTjht.set("MLY_RENT", boTjhtgl.getString("MLY_RENT"));
                        boCreateTjht.set("YR_RENT", boTjhtgl.getString("YR_RENT"));
                        boCreateTjht.set("JSFS", boTjhtgl.getString("JSFS"));
                        boCreateTjht.set("PAY_PERIOD", boTjhtgl.getString("PAY_PERIOD"));
                        boCreateTjht.set("LEASE_DEPOSIT", boTjhtgl.getString("LEASE_DEPOSIT"));
                    }

                    if (!UtilString.isEmpty(boTjhtgl.get("CON_NM"))) {
                        boCreateTjht.set("CON_NM", boTjhtgl.getString("CON_NM"));
                        boCreateTjht.set("HTQSFH", 0);
                        boCreateTjht.set("CON_AMT", boTjhtgl.getString("CON_AMT"));
                        boCreateTjht.set("PRJ_NM_LVL1", boTjhtgl.getString("PRJ_NM_LVL1"));
                        boCreateTjht.set("PRJ_NM_LVL2", boTjhtgl.getString("PRJ_NM_LVL2"));
                        boCreateTjht.set("PRJ_NM_LVL3", boTjhtgl.getString("PRJ_NM_LVL3"));
                        boCreateTjht.set("PRJ_CODE", boTjhtgl.getString("PRJ_CODE"));
                        boCreateTjht.set("IS_KAIKOU", 0);
                        boCreateTjht.set("SIG", boTjhtgl.getString("SIG"));
                        boCreateTjht.set("COPIES", boTjhtgl.getString("COPIES"));
                        boCreateTjht.set("OCCURRED_AMT", boTjhtgl.getString("OCCURRED_AMT"));
                        boCreateTjht.set("INVOICE_AMT", boTjhtgl.getString("INVOICE_AMT"));
                        BigDecimal bdOccAmt = tjhtglUtil.toBigDecimal(boTjhtgl.get("OCCURRED_AMT"));
                        BigDecimal bdInvoAmt = tjhtglUtil.toBigDecimal(boTjhtgl.get("INVOICE_AMT"));
                        BigDecimal bdUninAmt = bdOccAmt.subtract(bdInvoAmt);
                        boCreateTjht.set("UNINVOICED_AMT", tjhtglUtil.amountToString(bdUninAmt));
                    }

                    boCreateTjht.set("APPLY_TYPE", "3");
                    boCreateTjht.set("SQLX", "变更");
                    SDK.getBOAPI().create("BO_EU_TJHTGLP_SPD", boCreateTjht, processInst, me);
                    // 履约方
                    List<BO> lsQsf = SDK.getBOAPI().query("BO_TJ_HTQYF").bindId(strChangePk).list();
                    if (lsQsf.size() > 0) {
                        List<BO> lsQsfData = new ArrayList();

                        for(BO boQsfData : lsQsf) {
                            BO boHtqsf = new BO();
                            boHtqsf.set("CUST_NM", boQsfData.getString("CUST_NM"));
                            boHtqsf.set("SIGNER", boQsfData.getString("SIGNER"));
                            boHtqsf.set("CUST_CODE", boQsfData.getString("CUST_CODE"));
                            boHtqsf.set("CUSTSUPPROP", boQsfData.getString("CUSTSUPPROP"));
                            lsQsfData.add(boHtqsf);
                        }

                        SDK.getBOAPI().create("BO_EU_TJHTGLS_QSF", lsQsfData, processInst, me);
                    }

                    // 执行跟踪(付款记录)
                    List<BO> lsZfr = SDK.getBOAPI().query("BO_TJ_SJFKJL").bindId(strChangePk).list();
                    if (!lsZfr.isEmpty()) {
                        List<BO> lsZfrData = new ArrayList<>();
                        for(BO boZfrData : lsZfr) {
                            BO boZfr = new BO();
                            boZfr.set("DJBH", boZfrData.getString("DJBH"));
                            boZfr.set("FKJEHJ", boZfrData.getString("FKJEHJ"));
                            boZfr.set("BXJEHJ", boZfrData.getString("BXJEHJ"));
                            String strFkrqSql = "select ZFRQ from BO_TJ_YC_FKBX_M where DJBH='" + boZfrData.getString("DJBH") + "'";
                            String strFkrq = DBSql.getString(strFkrqSql);
                            boZfr.set("FK_DATE", strFkrq);
                            lsZfrData.add(boZfr);
                        }
                        SDK.getBOAPI().create("BO_EU_TJHTGLS_ZFR", lsZfrData, processInst, me);
                    }

                    // 执行跟踪(变更记录)
                    List<BO> lsBgr = SDK.getBOAPI().query("BO_TJ_HTSQPC").bindId(strChangePk).list();
                    if (!lsBgr.isEmpty()) {
                        List<BO> lsBgrData = new ArrayList();

                        for(BO boBgrData : lsBgr) {
                            BO boBgr = new BO();
                            boBgr.set("CHANGE_DATE", boBgrData.getCreateDate());
                            boBgr.set("OPERATOR", boBgrData.getCreateUser());
                            boBgr.set("MA_CON_NO", boBgrData.getString("MA_CON_NO"));
                            boBgr.set("CON_NO", boBgrData.getString("CON_NO"));
                            boBgr.set("APV_BINDID", boBgrData.getString("APV_BINDID"));
                            lsBgrData.add(boBgr);
                        }

                        SDK.getBOAPI().create("BO_EU_TJHTGLS_BGR", lsBgrData, processInst, me);
                    }
                }

                String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(), 1, "", "", "");
                JSONObject joUrl = new JSONObject();
                joUrl.put("formUrl", strFormUrl);
                ro.ok("合同和支付审批变更发起成功!");
                ro.setData(joUrl);
            } else {
                ro.err("当前单据的流程未结束，不能发起变更流程！");
            }
        } catch (Exception ex) {
            ro.err(ex);
        }

        return ro.toString();
    }


    @Mapping("com.awspaas.user.apps.tjhtgl.htordjCancel")
    public String htordjCancel(UserContext me, RequestParams params) {
        String strChangePk = params.get("ChangePk");
        ResponseObject ro = ResponseObject.newOkResponse();
        try {
            String strNodeSql = "SELECT ACTIVITYDEFID FROM WFC_TASK WHERE CONTROLSTATE='active' AND TASKSTATE!=9 AND PROCESSINSTID='"
                    + strChangePk + "'";
            String strNodeId = DBSql.getString(strNodeSql);
            if (UtilString.isEmpty(strNodeId)) {
                ro.err("选择的单据的流程不在单据填写节点不能作废，请确认！");
            } else {
                int iCxwz = tjhtglConst.TJHT_DJTX_NODES.indexOf(strNodeId);
                if (iCxwz == -1) {
                    ro.err("选择的单据的流程不在单据填写节点不能作废，请确认！");
                } else {
                    ProcessInstance processInst = SDK.getProcessAPI().getInstanceById(strChangePk);
                    SDK.getProcessAPI().delete(processInst, me);
                    ro.ok("合同和支付审批作废发起成功!");
                }
            }
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }
}
