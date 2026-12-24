package com.tojoy.apps.fygl.Controller;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Controller
public class fkExcelController {

    @Mapping("com.awspaas.user.apps.fkexcel.controller.fkExcelController")
    public String gsdrPlzd(UserContext uc, String zdType, String data) {
        ResponseObject ro = ResponseObject.newOkResponse();
        try {
            String strUid = uc.getUID();

            String fktype = "";
            String cxtype = "";
            String dgfkHeadSql = "";
            String updIsVisibleMSql = "";
            if ("1".equals(zdType)) {
                fktype = "付款";
                cxtype = "收票";

                dgfkHeadSql = "select distinct fkdw,skdwnm,skdwzh,htdh,jsfs,CREATEUSER  from BO_EU_FKBXDR  where CREATEUSER='" +
                        strUid + "' " +
                        " and nvl(ZDFLAG,'~')<>'是'" +
                        " and ywzl is not null";

                updIsVisibleMSql = "update BO_EU_FKBXDR set ISVISIBLE='否'  where CREATEUSER='" +
                        strUid + "' and nvl(ISVISIBLE,'~')<>'否'   and CREATEDATE<=sysdate" +
                        " and ywzl is not null";
            } else if ("2".equals(zdType)) {
                fktype = "还款";
                cxtype = "退票";

                dgfkHeadSql = "select distinct fkdw,skdwnm,skdwzh,htdh,jsfs,CREATEUSER  from BO_EU_FKBXDR  where CREATEUSER='" +
                        strUid + "' " +
                        " and nvl(ZDFLAG,'~')<>'是'" +
                        " and ywzl_hk is not null";

                updIsVisibleMSql = "update BO_EU_FKBXDR set ISVISIBLE='否'  where CREATEUSER='" +
                        strUid + "' and nvl(ISVISIBLE,'~')<>'否'   and CREATEDATE<=sysdate" +
                        " and ywzl_hk is not null";
            }

            List<RowMap> dgfkHeads = DBSql.getMaps(dgfkHeadSql, new Object[0]);
            if (dgfkHeads.size() > 0) {
                BigDecimal bdFkjehj = new BigDecimal("0.00");
                BigDecimal bdBxjehj = new BigDecimal("0.00");
                BO boFkbxM = new BO();
                BO boFks = new BO();
                BO boBxs = new BO();
                List lsFks = new ArrayList();
                List lsBxs = new ArrayList();

                for (RowMap dgfkHead : dgfkHeads) {
                    boFkbxM = new BO();
                    lsFks = new ArrayList();
                    lsBxs = new ArrayList();
                    bdFkjehj = new BigDecimal("0.00");
                    bdBxjehj = new BigDecimal("0.00");

                    boFkbxM.set("JBR", dgfkHead.getString("CREATEUSER"));

                    String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='" +
                            dgfkHead.getString("CREATEUSER") + "'";
                    String strDeptId = DBSql.getString(strDeptSql);
                    String strPathName = SDK.getRuleAPI()
                            .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                    boFkbxM.set("JBRBM", strPathName);
                    boFkbxM.set("JSFS", dgfkHead.getString("JSFS"));
                    boFkbxM.set("HTDH", dgfkHead.getString("HTDH"));

//          String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from VIEW_TJ_HTBGJL where MA_CON_NO='" +
//                  dgfkHead.getString("HTDH") + "' or CON_NO='" + dgfkHead.getString("HTDH") + "'";
//          RowMap rmHt = DBSql.getMap(strHtSql, new Object[0]);

                    String strHtSql = "select ID,ZFKZJE, KPKZJE,ZFPHJ_AMT as CON_AMT from(select * from  VIEW_EU_FKHTCD_INFO " +
                            " where NVL(MA_CON_NO,SPDH)='" + dgfkHead.getString("HTDH") + "'  ORDER BY createdate desc) WHERE ROWNUM = 1";
                    RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});

                    boFkbxM.set("HTJE", rmHt.getString("CON_AMT"));
                    boFkbxM.set("ZFPHJ_AMT", rmHt.getString("ZFPHJ_AMT"));
                    boFkbxM.set("HTSQID", rmHt.getString("ID"));
                    boFkbxM.set("SKDW", dgfkHead.getString("SKDWNM"));
                    String strGysSql = "select UNIFIED_CD,GYSACCTNO from VIEW_TJ_SKGYS_DA where GYSNM='" +
                            dgfkHead.getString("SKDWNM") + "' and GYSACCTNO='" + dgfkHead.getString("SKDWZH") + "'";
                    List<RowMap> rmGYSs = DBSql.getMaps(strGysSql, new Object[0]);

                    boFkbxM.set("SKDW_PK", ((RowMap) rmGYSs.get(0)).getString("UNIFIED_CD"));

                    if ((dgfkHead.get("SKDWZH") != null) && (!"".equals(dgfkHead.getString("SKDWZH")))) {
                        String SKYGZH = dgfkHead.getString("SKDWZH");
                        boolean flag = false;
                        for (RowMap rmGYS : rmGYSs) {
                            if (SKYGZH.equals(rmGYS.getString("GYSACCTNO"))) {
                                flag = true;
                            }
                        }
                        if (!flag) {
                            throw new Exception("客商银行账户错误");
                        }
                        boFkbxM.set("SKDWZH", dgfkHead.getString("SKDWZH"));
                    }

                    boFkbxM.set("FKDW", dgfkHead.getString("FKDW"));
                    String strFrSql = "select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='" +
                            dgfkHead.getString("FKDW") + "'";
                    String strFkdwPk = DBSql.getString(strFrSql);
                    boFkbxM.set("FKDW_PK", strFkdwPk);

                    String strFKYHZHSql = "select DISTINCT ACCTNO from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='" +
                            dgfkHead.getString("FKDW") + "'  and nvl(DEF,'~')='Y'";
                    String fKYHZH = DBSql.getString(strFKYHZHSql);
                    boFkbxM.set("FKDWZH", fKYHZH);

                    String strHsbmSql = "select UNIFIED_CD,DEPARTMENTNAME from BO_TJ_TJFRBM_DA where DEPARTMENTNAME like '%综合部' and PK_ORG='" +
                            strFkdwPk + "' and closed=0 and parent_id<>'1' and ROWNUM=1";
                    RowMap rmHsbm = DBSql.getMap(strHsbmSql, new Object[0]);
                    boFkbxM.set("HSBM", rmHsbm.getString("DEPARTMENTNAME"));
                    boFkbxM.set("HSBM_PK", rmHsbm.getString("UNIFIED_CD"));

                    String ywzl = dgfkHead.getString("YWZL");

                    String dgfkBodySql1 = "select  memo,yt,ywlx,xmmc,money from BO_EU_FKBXDR  where fkdw='" +
                            dgfkHead.getString("FKDW") + "' " +
                            " and skdwnm ='" + dgfkHead.getString("SKDWNM") + "' " +
                            " and skdwzh='" + dgfkHead.getString("SKDWZH") + "' " +
                            " and htdh='" + dgfkHead.getString("HTDH") + "' " +
                            " and jsfs='" + dgfkHead.getString("JSFS") + "' " +
                            " and (ywzl ='付款'  or ywzl_hk ='还款')" +
                            " and CREATEUSER='" + strUid + "'" +
                            " and nvl(ZDFLAG,'~')<>'是'";
                    List<RowMap> dgfkBodys1 = DBSql.getMaps(dgfkBodySql1, new Object[0]);
                    String FKYT_PK;
                    if ((dgfkBodys1 != null) && (dgfkBodys1.size() > 0)) {
                        for (RowMap dgfkBody : dgfkBodys1) {
                            boFks = new BO();
                            boFkbxM.set("FKTYPE", zdType);
                            if (boFkbxM.get("FKSY") == null) {
                                boFkbxM.set("FKSY", dgfkBody.getString("MEMO"));
                            }
                            if (boFkbxM.get("DJBZMSG") == null) {
                                boFkbxM.set("DJBZMSG", dgfkBody.getString("MEMO"));
                            }
                            boFks.set("FKYT", dgfkBody.getString("YT"));
                            String ytSql = "select DA_ID from BO_TJ_FKYWYT_DA where FKYWYT_NM='" + dgfkBody.getString("YT") + "'";
                            FKYT_PK = DBSql.getString(ytSql);
                            boFks.set("FKYT_PK", FKYT_PK);

                            boFks.set("XJLMXXM", dgfkBody.getString("YWLX"));
                            String ywlxSql = "select XL_LV3_PK from BO_TJ_XJLLXM_DA where XL_LV3_NM='" + dgfkBody.getString("YWLX") + "'";
                            String XJLMXXM_PK = DBSql.getString(ywlxSql);
                            boFks.set("XJLMXXM_PK", XJLMXXM_PK);

                            boFks.set("XMMC", dgfkBody.getString("XMMC"));
                            String xmmcSql = "select PRJPK from VIEW_TJ_FYXM_DA where PRJNM3='" + dgfkBody.getString("XMMC") + "'";
                            String XMMC_PK = DBSql.getString(xmmcSql);
                            boFks.set("XMMC_PK", XMMC_PK);

                            boFks.set("FKMXJE", Double.valueOf(dgfkBody.getDouble("MONEY")));

                            lsFks.add(boFks);
                            bdFkjehj = bdFkjehj.add(new BigDecimal(dgfkBody.getString("MONEY")));
                        }

                    }

                    String dgcxBodySql1 = "select  memo,yt,ywlx,xmmc,money,hsbm from BO_EU_FKBXDR  where fkdw='" +
                            dgfkHead.getString("FKDW") + "' " +
                            " and skdwnm ='" + dgfkHead.getString("SKDWNM") + "' " +
                            " and skdwzh='" + dgfkHead.getString("SKDWZH") + "' " +
                            " and htdh='" + dgfkHead.getString("HTDH") + "' " +
                            " and jsfs='" + dgfkHead.getString("JSFS") + "' " +
                            " and (ywzl ='收票' or ywzl_hk ='退票')" +
                            " and CREATEUSER='" + strUid + "'" +
                            " and nvl(ZDFLAG,'~')<>'是'";
                    List<RowMap> dgcxBodys1 = DBSql.getMaps(dgcxBodySql1, new Object[0]);
                    if ((dgcxBodys1 != null) && (dgcxBodys1.size() > 0)) {
                        for (RowMap dgcxBody : dgcxBodys1) {
                            boBxs = new BO();
                            boFkbxM.set("YFTYPE", zdType);
                            if (boFkbxM.get("FKSY") == null) {
                                boFkbxM.set("FKSY", dgcxBody.getString("MEMO"));
                            }
                            if (boFkbxM.get("DJBZMSG") == null) {
                                boFkbxM.set("DJBZMSG", dgcxBody.getString("MEMO"));
                            }
                            boBxs.set("FZLRMXXM", dgcxBody.getString("YWLX"));
                            String ywlxSql = "select XL_LV3_PK from BO_TJ_XJLLXM_DA where XL_LV3_NM='" + dgcxBody.getString("YWLX") + "'";
                            String XJLMXXM_PK = DBSql.getString(ywlxSql);
                            boBxs.set("FZLRMXXM_PK", XJLMXXM_PK);

                            boBxs.set("XMMC", dgcxBody.getString("XMMC"));
                            String xmmcSql = "select PRJPK from VIEW_TJ_FYXM_DA where PRJNM3='" + dgcxBody.getString("XMMC") + "'";
                            String XMMC_PK = DBSql.getString(xmmcSql);
                            boBxs.set("XMMC_PK", XMMC_PK);

                            boBxs.set("BXMXJE", Double.valueOf(dgcxBody.getDouble("MONEY")));

                            String cxhsbmSql = "select UNIFIED_CD,DEPARTMENTNAME from BO_TJ_TJFRBM_DA where DEPARTMENTNAME like '" + dgcxBody.getString("HSBM") + "' and PK_ORG='" +
                                    strFkdwPk + "' and closed=0 and parent_id<>'1' and ROWNUM=1";
                            RowMap cxHsbm = DBSql.getMap(cxhsbmSql, new Object[0]);
                            boBxs.set("ACCOUNT_DEPARTMENT", cxHsbm.getString("DEPARTMENTNAME"));
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", cxHsbm.getString("UNIFIED_CD"));

                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(new BigDecimal(dgcxBody.getString("MONEY")));
                        }

                    }

                    boFkbxM.set("FKJEHJ", bdFkjehj);
                    boFkbxM.set("BXJEHJ", bdBxjehj);

                    if (boFkbxM != null) {
                        String title = "对公付款导入批量制单-" + boFkbxM.getString("FKDW");
                        ProcessInstance processInstance = SDK.getProcessAPI().createProcessInstance(
                                "obj_6078c19f550143a19e936e40ca95f464", uc.getUID(), title);
                        TaskInstance taskInst =
                                (TaskInstance) SDK.getProcessAPI().start(processInstance).fetchActiveTasks()
                                        .get(0);
                        SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                        SDK.getTaskAPI().setTrash(taskInst.getId(), false);

                        SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", boFkbxM, processInstance, uc);

                        if (lsFks.size() > 0) {
                            SDK.getBOAPI().create("BO_TJ_YC_FK_S", lsFks, processInstance, uc);
                        }
                        if (lsBxs.size() > 0) {
                            SDK.getBOAPI().create("BO_TJ_YC_BX_S", lsBxs, processInstance, uc);
                        }

                    }

                }

                String updZDFLAGSql = "update BO_EU_FKBXDR set ZDFLAG='是' ,ISVISIBLE='否' where CREATEUSER='" +
                        strUid + "'  " +
                        " and nvl(ZDFLAG,'~')<>'是'";
                DBSql.update(updZDFLAGSql);

                DBSql.update(updIsVisibleMSql);
            }

            ro.ok("对公付款业务批量制单处理成功");
        } catch (Exception e) {
            ro.err(e.getMessage());
        }

        return ro.toString();
    }
}