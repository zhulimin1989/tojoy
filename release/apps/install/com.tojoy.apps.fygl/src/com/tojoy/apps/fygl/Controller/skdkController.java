package com.tojoy.apps.fygl.Controller;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;
import net.sf.json.JSONArray;
import net.sf.json.JSONObject;

@Controller
public class skdkController {

    /**
     * 业务到款的确认收入处理
     *
     * @param uc
     * @param dkdata
     * @return 业务到款的确认收入处理
     * @author 张志东
     */
    @Mapping("com.tojoy.apps.fygl.skdk.dkysdcreat")
    public String dkysdcreat(UserContext uc, String dkdata) {
        ResponseObject ro = ResponseObject.newOkResponse();
        JSONArray jsaData = JSONArray.fromObject(dkdata);
        JSONObject jsoData = null;
        String strDkbhs = "";
        try {
            // 创建一个流程实例
            String title = uc.getUserName() + "发起的确认收入";
            ProcessInstance processInstance = SDK.getProcessAPI()
                    .createProcessInstance("obj_54e815acd1a04da7ac1605157c5729be", uc.getUID(), title);
            TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
            SDK.getProcessAPI().setTrash(processInstance.getId(), false);
            SDK.getTaskAPI().setTrash(taskInst.getId(), false);
            int iLoopCnt = 1;
            // 收款应收单主表
            BO boFkysM = new BO();
            // 收款信息
            List<BO> lsSkSData = new ArrayList<>();
            for (Object element : jsaData) {
                jsoData = null;
                jsoData = JSONObject.fromObject(element);
                String strDkbh = jsoData.getString("dkbh");
                strDkbhs = strDkbhs + strDkbh;
                strDkbhs = strDkbhs + "|";
                BO boDkqr = SDK.getBOAPI().query("BO_TJ_XMDKSJ").addQuery("DKBH=", strDkbh).detail();

                if (iLoopCnt == 1) {
                    // 经办人
                    boFkysM.set("JBR", uc.getUID());
                    String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='" + uc.getUID() + "'";
                    String strDeptId = DBSql.getString(strDeptSql);
                    String strPathName = SDK.getRuleAPI().executeAtScript("@departmentPathName(org," + strDeptId + ")");
                    // 经办人部门
                    boFkysM.set("JBRBM", strPathName);
                    // 单据编号
                    // 结算方式
                    // 事由
                    // 合同单号
                    if (boDkqr.get("HTBH") == null) {
                        boFkysM.set("HTBH", "NO-HT");
                    } else {
                        if (UtilString.isEmpty(boDkqr.getString("HTBH"))) {
                            boFkysM.set("HTBH", "NO-HT");
                        } else {
                            boFkysM.set("HTBH", boDkqr.getString("HTBH"));
                        }
                    }
                    // 付款单位
                    if (boDkqr.get("KHID") == null) {
                        boFkysM.set("FKDW", "到款未认款客户");
                        boFkysM.set("FKDW_PK", "DKWRKKH"); // 付款单位PK
                    } else {
                        if (UtilString.isEmpty(boDkqr.getString("KHID"))) {
                            boFkysM.set("FKDW", "到款未认款客户");
                            boFkysM.set("FKDW_PK", "DKWRKKH"); // 付款单位PK
                        } else {
                            boFkysM.set("FKDW", boDkqr.getString("KHNM"));
                            boFkysM.set("FKDW_PK", boDkqr.getString("KHID")); // 付款单位PK
                        }
                    }
                    boFkysM.set("FKDWZH", ""); // 银行账号

                    boFkysM.set("SKDW", boDkqr.getString("DZDW")); // 收款单位
                    boFkysM.set("SKDW_PK", boDkqr.getString("DZDW_PK")); // 收款单位PK
                    // 收款金额合计
                    // 销售方名称
                    // 购买方名称
                    // 发票金额合计
                    boFkysM.set("ZDFL", "1"); // 制单分类
                }
                // 调用NCC接口同步确认到款数据
                iLoopCnt++;
                // 收款信息
                BO boSkSData = new BO();
                boSkSData.set("DKBH", strDkbh); // 对款编号
//				boSkSData.set("YWZL", "1"); // 业务种类(1:收款|2:退款)
                // 收款金额
                boSkSData.set("SKJE", boDkqr.getString("KDJE"));
                // 累计确认收入金额
                boSkSData.set("LJQRSRJE", boDkqr.getString("LJQRSRJE"));
                lsSkSData.add(boSkSData);
            }
            boFkysM.set("DKBH", strDkbhs); // 对款编号
            boFkysM.set("DJLX", "YS");
            SDK.getBOAPI().create("BO_TJ_YC_SKYS_M", boFkysM, processInstance, uc);
            SDK.getBOAPI().create("BO_TJ_YC_YS_S", lsSkSData, processInstance, uc);

            JSONObject joUrl = new JSONObject();
            JSONArray jsaUrl = new JSONArray();
            String url = SDK.getFormAPI().getFormURL("", uc.getSessionId(), processInstance.getId(), taskInst.getId(),
                    1, "", "", "");
            joUrl.put("formUrl", url);
            jsaUrl.add(joUrl);

            ro.ok("确认收入后台逻辑处理成功");
            ro.setData(jsaUrl);
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }

    /**
     * 业务到款表的确认到款处理
     *
     * @param uc
     * @param dkdata
     * @return 业务到款表的确认到款处理
     * @author 张志东
     */
    @Mapping("com.tojoy.apps.fygl.skdk.dkskdcreat")
    public String dkskdcreat(UserContext uc, String dkdata) {
        ResponseObject ro = ResponseObject.newOkResponse();
        JSONArray jsaData = JSONArray.fromObject(dkdata);
        JSONObject jsoData = null;
        String strDkbhs = "";
        try {
            // 创建一个流程实例
            String title = uc.getUserName() + "发起的确认到款";
            ProcessInstance processInstance = SDK.getProcessAPI()
                    .createProcessInstance("obj_8f2106936d39432294085140bd98ab19", uc.getUID(), title);
            TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
            SDK.getProcessAPI().setTrash(processInstance.getId(), false);
            SDK.getTaskAPI().setTrash(taskInst.getId(), false);

            int iLoopCnt = 1;
            // 收款应收单主表
            BO boFkysM = new BO();
            // 收款信息
            List<BO> lsSkSData = new ArrayList<>();
            BigDecimal bdDkHj = new BigDecimal("0.00");
            for (Object element : jsaData) {
                jsoData = null;
                jsoData = JSONObject.fromObject(element);
                String strDkbh = jsoData.getString("dkbh");
                strDkbhs = strDkbhs + strDkbh;
                strDkbhs = strDkbhs + "|";
                BO boDkqr = SDK.getBOAPI().query("BO_TJ_XMDKSJ").addQuery("DKBH=", strDkbh).detail();

                if (iLoopCnt == 1) {
                    boFkysM.set("JBR", uc.getUID()); // 经办人
                    String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='" + uc.getUID() + "'";
                    String strDeptId = DBSql.getString(strDeptSql);
                    String strPathName = SDK.getRuleAPI().executeAtScript("@departmentPathName(org," + strDeptId + ")");
                    boFkysM.set("JBRBM", strPathName); // 经办人部门
                    // 单据编号
                    // 结算方式
                    // 事由
                    // 合同单号
                    if (boDkqr.get("HTBH") == null) {
                        boFkysM.set("HTBH", "NO-HT");
                    } else {
                        if (UtilString.isEmpty(boDkqr.getString("HTBH"))) {
                            boFkysM.set("HTBH", "NO-HT");
                        } else {
                            boFkysM.set("HTBH", boDkqr.getString("HTBH"));
                        }
                    }
                    // 付款单位
                    if (boDkqr.get("KHID") == null) {
                        boFkysM.set("FKDW", "到款未认款客户");
                        boFkysM.set("FKDW_PK", "DKWRKKH"); // 付款单位PK
                    } else {
                        if (UtilString.isEmpty(boDkqr.getString("KHID"))) {
                            boFkysM.set("FKDW", "到款未认款客户");
                            boFkysM.set("FKDW_PK", "DKWRKKH"); // 付款单位PK
                        } else {
                            boFkysM.set("FKDW", boDkqr.getString("KHNM"));
                            boFkysM.set("FKDW_PK", boDkqr.getString("KHID")); // 付款单位PK
                        }
                    }
                    boFkysM.set("FKDWZH", ""); // 银行账号

                    boFkysM.set("SKDW", boDkqr.getString("DZDW")); // 收款单位
                    boFkysM.set("SKDW_PK", boDkqr.getString("DZDW_PK")); // 收款单位PK
                    // 销售方名称
                    // 购买方名称
                    // 发票金额合计
                    boFkysM.set("ZDFL", "1"); // 制单分类

                }
                // 调用NCC接口同步确认到款数据
                iLoopCnt++;
                // 收款信息
                BO boSkSData = new BO();
                BigDecimal bdTmpDk = new BigDecimal(boDkqr.getString("KDJE"));
                boSkSData.set("DKBH", strDkbh); // 对款编号
                bdDkHj = bdDkHj.add(bdTmpDk);
                // 金额
                boSkSData.set("SKJE", boDkqr.getString("KDJE"));
                lsSkSData.add(boSkSData);
            }
            // 收款金额合计
            boFkysM.set("SKJEHJ", bdDkHj);
            // 对款编号
            boFkysM.set("DKBH", strDkbhs);
            boFkysM.set("DJLX", "SK");
            SDK.getBOAPI().create("BO_TJ_YC_SKYS_M", boFkysM, processInstance, uc);
            SDK.getBOAPI().create("BO_TJ_YC_SK_S", lsSkSData, processInstance, uc);
            JSONObject joUrl = new JSONObject();
            JSONArray jsaUrl = new JSONArray();
            String url = SDK.getFormAPI().getFormURL("", uc.getSessionId(), processInstance.getId(), taskInst.getId(),
                    1, "", "", "");
            joUrl.put("formUrl", url);
            jsaUrl.add(joUrl);
            ro.ok("确认到款后台逻辑处理成功");
            ro.setData(jsaUrl);
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }

    /**
     * 收款手工制单
     *
     * @param uc
     * @param skdata
     * @return 收款手工制单
     * @author 张志东
     */
    @Mapping("com.tojoy.apps.fygl.skdk.sgskzd")
    public String sgskzd(UserContext uc, String skdata) {
        ResponseObject ro = ResponseObject.newOkResponse();
        try {
            // 创建一个流程实例
            String title = uc.getUserName() + "发起的收款制单";
            ProcessInstance processInstance = SDK.getProcessAPI()
                    .createProcessInstance("obj_6344af1946854725b80cc5582f583550", uc.getUID(), title);
            TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
            SDK.getProcessAPI().setTrash(processInstance.getId(), false);
            SDK.getTaskAPI().setTrash(taskInst.getId(), false);
            BO boFkysM = new BO();
            boFkysM.set("DJLX", "SK");
            SDK.getBOAPI().create("BO_TJ_YC_SKYS_M", boFkysM, processInstance, uc);
            JSONObject joUrl = new JSONObject();
            JSONArray jsaUrl = new JSONArray();
            String url = SDK.getFormAPI().getFormURL("", uc.getSessionId(), processInstance.getId(), taskInst.getId(),
                    1, "", "", "");
            joUrl.put("formUrl", url);
            jsaUrl.add(joUrl);
            ro.ok("收款手工制单处理成功");
            ro.setData(jsaUrl);
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }

    /**
     * 应收手工制单
     *
     * @param uc
     * @param skpk
     * @return
     * @author 张志东
     */
    @Mapping("com.tojoy.apps.fygl.skdk.sgyszd")
    public String sgyszd(UserContext uc, String skpk) {
        ResponseObject ro = ResponseObject.newOkResponse();
        try {
            // 创建一个流程实例
            String title = uc.getUserName() + "发起的收款制单";
            ProcessInstance processInstance = SDK.getProcessAPI()
                    .createProcessInstance("obj_49d4c3c97a714484a1fff25272e976fc", uc.getUID(), title);
            TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
            SDK.getProcessAPI().setTrash(processInstance.getId(), false);
            SDK.getTaskAPI().setTrash(taskInst.getId(), false);

            if (UtilString.isNotEmpty(skpk)) {
                BO boSkM = SDK.getBOAPI().query("BO_TJ_YC_SKYS_M").detailByBindId(skpk);
                BO boSkMNew = new BO();
                boSkMNew.set("JSFS", boSkM.getString("JSFS")); // 结算方式
                boSkMNew.set("HTDH", boSkM.getString("HTDH")); // 合同单号
                boSkMNew.set("FKDW", boSkM.getString("FKDW")); // 付款单位
                boSkMNew.set("FKDW_PK", boSkM.getString("FKDW_PK")); // 付款单位PK
                boSkMNew.set("FKDWZH", boSkM.getString("FKDWZH")); // 银行账号
                boSkMNew.set("SKDW", boSkM.getString("SKDW")); // 收款单位
                boSkMNew.set("SKDW_PK", boSkM.getString("SKDW_PK")); // 收款单位PK
                String strDkbhs = "";
                List<BO> lsSks = SDK.getBOAPI().query("BO_TJ_YC_SK_S").addQuery("BINDID=", skpk).list();
                List<BO> lsYss = new ArrayList<>();
                for (BO boYss : lsSks) {
                    BO boYssTmp = new BO();
                    // 对款编号
                    boYssTmp.set("DKBH", boYss.getId());
                    strDkbhs = strDkbhs + boYss.getId();
                    strDkbhs = strDkbhs + "|";
                    List<BO> lsYslj = SDK.getBOAPI().query("BO_TJ_YC_YS_S").addQuery("DKBH=", boYss.getId())
                            .orderByCreated().desc().list();
                    String strLjqrsrje = "0";
                    if (!lsYslj.isEmpty()) {
                        strLjqrsrje = lsYslj.get(0).getString("LJQRSRJE");
                    }
                    boYssTmp.set("SKJE", boYss.getString("SKJE")); // 收款金额
                    boYssTmp.set("LJQRSRJE", strLjqrsrje); // 累计确认收入金额
                    lsYss.add(boYssTmp);
                }
                boSkMNew.set("DKBH", strDkbhs); // 对款编号
                boSkMNew.set("DJLX", "YS");
                SDK.getBOAPI().create("BO_TJ_YC_SKYS_M", boSkMNew, processInstance, uc);
                SDK.getBOAPI().create("BO_TJ_YC_YS_S", lsYss, processInstance, uc);
            }

            JSONObject joUrl = new JSONObject();
            JSONArray jsaUrl = new JSONArray();
            String url = SDK.getFormAPI().getFormURL("", uc.getSessionId(), processInstance.getId(), taskInst.getId(),
                    1, "", "", "");
            joUrl.put("formUrl", url);
            jsaUrl.add(joUrl);
            ro.ok("应收手工制单处理成功");
            ro.setData(jsaUrl);
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }
}
