package com.awspaas.user.apps.financematter.controller;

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
import com.actionsoft.sdk.local.SDK;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;

import java.util.List;
import java.util.Map;

@Controller
public class subsidyController {
    @Mapping("com.awspaas.user.apps.financematter_ItineraryCheck")
    public String ItineraryCheck(UserContext ctx, RequestParams params) {
        ResponseObject ro = ResponseObject.newOkResponse();

        String bindId = params.get("BINDID");
        String sql = "SELECT CCR_USERID,CF_DATE,FC_DATE FROM BO_EU_TRAVEL_SUBSIDY WHERE	BINDID = '" + bindId + "'";
        Map<String, Object> map1 = null;
        String rtnUser = "";
        List<RowMap> list1 = DBSql.getMaps(sql, map1);
        System.out.println("明细数据大小" + list1.size());
        if (list1.size() == 0) {
            ro.put("info", "1");
            ro.put("msg", "请将行程数据录入完整,并点击差旅补助明细表的保存按钮,保存数据后再提交！");
            return ro.toString();
        }
        for (int i = 0; i < list1.size(); i++) {
            String ccr_userid = ((RowMap) list1.get(i)).getString("CCR_USERID");
            String cf_date = ((RowMap) list1.get(i)).getString("CF_DATE");
            if (cf_date.length() > 0) {
                cf_date = cf_date.substring(0, 19);
            }
            String fc_date = ((RowMap) list1.get(i)).getString("FC_DATE");
            if (fc_date.length() > 0) {
                fc_date = fc_date.substring(0, 19);
            }
            // 是否与已经提交过的差旅日期重复
            String ckSql = "SELECT USERNAME FROM ( SELECT CCR_USERID FROM BO_EU_TRAVEL_SUBSIDY "
                    + " WHERE CCR_USERID = '" + ccr_userid + "'" + " AND BINDID!='" + bindId + "'" + " AND (("
                    + " CF_DATE BETWEEN to_date( '" + cf_date + "', 'yyyy-MM-dd HH24:mi:ss' )" + " AND to_date( '"
                    + fc_date + "', 'yyyy-MM-dd HH24:mi:ss' ))" + " OR (FC_DATE BETWEEN to_date( '" + cf_date
                    + "', 'yyyy-MM-dd HH24:mi:ss' )" + " AND to_date( '" + fc_date + "', 'yyyy-MM-dd HH24:mi:ss' ))"
                    + ")) TMP,ORGUSER WHERE TMP.CCR_USERID = ORGUSER.USERID";
            System.out.println("ckSql" + ckSql);
            Map<String, Object> map2 = null;
            List<RowMap> list2 = DBSql.getMaps(ckSql, map2);
            for (int j = 0; j < list2.size(); j++) {
                String username = ((RowMap) list2.get(j)).getString("USERNAME");
                if (!rtnUser.contains(username)) {
                    rtnUser = rtnUser + username;
                    rtnUser = rtnUser + ";";
                }
            }
            // 本次提交差旅中日否有重叠日期校验
            String ckSql2 = "SELECT count(USERNAME) AS CNT FROM ( SELECT CCR_USERID FROM BO_EU_TRAVEL_SUBSIDY "
                    + " WHERE CCR_USERID = '" + ccr_userid + "'" + " AND BINDID='" + bindId + "'" + " AND (("
                    + " CF_DATE BETWEEN to_date( '" + cf_date + "', 'yyyy-MM-dd HH24:mi:ss' )" + " AND to_date( '"
                    + fc_date + "', 'yyyy-MM-dd HH24:mi:ss' ))" + " OR (FC_DATE BETWEEN to_date( '" + cf_date
                    + "', 'yyyy-MM-dd HH24:mi:ss' )" + " AND to_date( '" + fc_date + "', 'yyyy-MM-dd HH24:mi:ss' ))"
                    + ")) TMP,ORGUSER WHERE TMP.CCR_USERID = ORGUSER.USERID";
            System.out.println("ckSql2" + ckSql2);
            Map<String, Object> map3 = null;
            List<RowMap> list3 = DBSql.getMaps(ckSql2, map3);
            int cnt = Integer.valueOf(((RowMap) list3.get(0)).getString("CNT"));
            if (cnt > 1) {
                String ckSql3 = "SELECT USERNAME FROM ( SELECT CCR_USERID FROM BO_EU_TRAVEL_SUBSIDY "
                        + " WHERE CCR_USERID = '" + ccr_userid + "'" + " AND BINDID='" + bindId + "'" + " AND (("
                        + " CF_DATE BETWEEN to_date( '" + cf_date + "', 'yyyy-MM-dd HH24:mi:ss' )" + " AND to_date( '"
                        + fc_date + "', 'yyyy-MM-dd HH24:mi:ss' ))" + " OR (FC_DATE BETWEEN to_date( '" + cf_date
                        + "', 'yyyy-MM-dd HH24:mi:ss' )" + " AND to_date( '" + fc_date + "', 'yyyy-MM-dd HH24:mi:ss' ))"
                        + ")) TMP,ORGUSER WHERE TMP.CCR_USERID = ORGUSER.USERID";
                System.out.println("ckSql3" + ckSql3);
                Map<String, Object> map4 = null;
                List<RowMap> list4 = DBSql.getMaps(ckSql3, map4);
                for (int l = 0; l < list4.size(); l++) {
                    String username2 = ((RowMap) list4.get(l)).getString("USERNAME");
                    if (!rtnUser.contains(username2)) {
                        rtnUser = rtnUser + username2;
                        rtnUser = rtnUser + ";";
                    }
                }
            }
        }
        System.err.println("rtnUser=" + rtnUser);
        if (rtnUser.length() > 0) {
            ro.put("info", "1");
            ro.put("msg", rtnUser.substring(0, rtnUser.length() - 1) + "行程日期重叠不允许提报！");
        } else {

            ro.put("info", "0");
            ro.put("msg", "行程日期校验通过允许提报！");
        }
        return ro.toString();
    }

    @Mapping("com.awspaas.user.apps.financematter_startTravelSubsidy")
    public String startTravelSubsidy(UserContext uc, String trpara) {
        ResponseObject ro = ResponseObject.newOkResponse();
        String strTitle = "【" + uc.getUserName() + "】差旅补助提报申请";
        try {
            ProcessInstance processInstance = SDK.getProcessAPI()
                    .createBOProcessInstance("obj_52f481f45d8e48a3b5e32ac832c94e44", uc.getUID(), strTitle);
            TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
            SDK.getProcessAPI().setTrash(processInstance.getId(), false);
            SDK.getTaskAPI().setTrash(taskInst.getId(), false);

            BO boTravel = new BO();
            SDK.getBOAPI().create("BO_EU_TRAVEL_REPORTED", boTravel, processInstance, uc);
            String url = SDK.getFormAPI().getFormURL("", uc.getSessionId(), processInstance.getId(), taskInst.getId(), 1,
                    "", "", "");
            ro.ok("差旅补助提报申请流程发起成功");
            ro.setData(url);
        } catch (Exception ex) {
            ro.err(ex);

        }
        return ro.toString();
    }

    /**
     * 分贝通消费明细提报申请流程发起
     *
     * @param uc
     * @return
     */
    @Mapping("com.awspaas.user.apps.financematter_startFbtxfApply")
    public String startFbtxfApply(UserContext uc, String trpara) {
        ResponseObject ro = ResponseObject.newOkResponse();
        String strTitle = "【" + uc.getUserName() + "】分贝通消费明细提报申请";
        try {
            ProcessInstance processInstance = SDK.getProcessAPI()
                    .createBOProcessInstance("obj_cfb0358ea9f246119d39d48076dd89b1", uc.getUID(), strTitle);
            TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
            SDK.getProcessAPI().setTrash(processInstance.getId(), false);
            SDK.getTaskAPI().setTrash(taskInst.getId(), false);

            BO boTravel = new BO();
            SDK.getBOAPI().create("BO_EU_FENBEITONG_BILL", boTravel, processInstance, uc);
            String url = SDK.getFormAPI().getFormURL("", uc.getSessionId(), processInstance.getId(), taskInst.getId(), 1,
                    "", "", "");

            ro.ok("分贝通消费明细提报申请流程发起成功");
            ro.setData(url);
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }

    /**
     * 更新商务账单确认状态为已确认
     *
     * @param uc
     * @param OBJID
     */
    @Mapping("com.awspaas.user.apps.financematter.businessbill_status")
    public String updateBusinessBillConfirmSt(UserContext uc, String OBJID) {
        ResponseObject ro = ResponseObject.newOkResponse();
        String strUserId = uc.getUID();
        try {
            JSONArray jsonArray = JSONArray.parseArray(OBJID);
            for (int i = 0; i < jsonArray.size(); i++) {
                JSONObject json1 = JSONObject.parseObject(JSONObject.toJSONString(jsonArray.get(i)));
                String strId = json1.getString("id");
                String strUpdSql = "UPDATE BO_EU_BUSINESS_BILL SET BBFIELD107='已确认',BBFIELD108='" + strUserId
                        + "' WHERE ID='" + strId + "'";
                DBSql.update(strUpdSql);
            }
            ro.put("info", "ok");
            return ro.toString();
        } catch (Exception ex) {
            ro.put("info", "error");
            return ro.toString();
        }
    }

    /**
     * 更新分贝券账单确认状态为已确认
     *
     * @param uc
     * @param OBJID
     */
    @Mapping("com.awspaas.user.apps.financematter.fenbeiquanbill_status")
    public String updateFenbitongBusinessBillConfirmSt(UserContext uc, String OBJID) {
        ResponseObject ro = ResponseObject.newOkResponse();
        String strUserId = uc.getUID();
        try {
            JSONArray jsonArray = JSONArray.parseArray(OBJID);
            for (int i = 0; i < jsonArray.size(); i++) {
                JSONObject json1 = JSONObject.parseObject(JSONObject.toJSONString(jsonArray.get(i)));
                String strId = json1.getString("id");
                String strUpdSql = "UPDATE BO_EU_FENBEIQUAN_BILL SET FBFIELD30='已确认',FBFIELD31='" + strUserId
                        + "' WHERE FBFIELD29 IS NOT NULL AND ID='" + strId + "'";
                DBSql.update(strUpdSql);
            }
            ro.put("info", "ok");
            return ro.toString();
        } catch (Exception ex) {
            ro.put("info", "error");
            return ro.toString();
        }
    }

    /**
     * 将导入的状态为未确认的数据的支付单位进行同步更新
     *
     * @param uc
     * @return
     */
    @Mapping("com.awspaas.user.apps.financematter.businessbill_updatepayer")
    public String synchronizationPayer(UserContext uc) {
        ResponseObject ro = ResponseObject.newOkResponse();
        try {
            // 支付单位更新
            String updSql = "UPDATE BO_EU_BUSINESS_BILL SET BO_EU_BUSINESS_BILL.BBFIELD89=("
                    + "SELECT BO_EU_EMPLOYEE_LR.EMPLR_FIELD12 FROM BO_EU_EMPLOYEE_LR "
                    + "WHERE BO_EU_EMPLOYEE_LR.EMPLR_FIELD2=BO_EU_BUSINESS_BILL.BBFIELD20) "
                    + "WHERE BBFIELD107!='已确认'";
            DBSql.update(updSql);

            /**
             * 确认人更新
             */
            // 支付单位授权结果集
            String strZfdwSql = "SELECT RULEUSERID,RULEDEPT FROM FBT_BILL_AUTHORIZATION_RULE WHERE RULETYPE='2'";
            Map<String, Object> mapZfdw = null;
            List<RowMap> lsZfdw = DBSql.getMaps(strZfdwSql, mapZfdw);

            // 行政架构授权结果集
            String strXzdwSql = "SELECT RULEUSERID,RULEDEPT FROM FBT_BILL_AUTHORIZATION_RULE WHERE RULETYPE='1'";
            Map<String, Object> mapXzdw = null;
            List<RowMap> lsXzdw = DBSql.getMaps(strXzdwSql, mapXzdw);

            String strSelSql = "SELECT ID,BBFIELD22,BBFIELD89 FROM BO_EU_BUSINESS_BILL WHERE BBFIELD107!='已确认'";
            Map<String, Object> mapBill = null;
            List<RowMap> lsBill = DBSql.getMaps(strSelSql, mapBill);
            for (int i = 0; i < lsBill.size(); i++) {
                String strId = lsBill.get(i).getString("ID");
                // 支付单位
                String strBbfield89 = lsBill.get(i).getString("BBFIELD89");

                boolean bIszfFlg = false;
                for (int m = 0; m < lsZfdw.size(); m++) {
                    String strZfRuledept = lsZfdw.get(m).getString("RULEDEPT");
                    if (strBbfield89.indexOf(strZfRuledept) != -1) {
                        bIszfFlg = true;
                        String strZfRuleuserid = lsZfdw.get(m).getString("RULEUSERID");
                        String strUpdQrrSql = "UPDATE BO_EU_BUSINESS_BILL SET BBFIELD108='" + strZfRuleuserid
                                + "' WHERE ID='" + strId + "'";
                        DBSql.update(strUpdQrrSql);
                    }
                }
                // 旅客/使用人层级部门
                String strBbfield22 = lsBill.get(i).getString("BBFIELD22");
                if (!bIszfFlg) {
                    for (int n = 0; n < lsXzdw.size(); n++) {
                        String strXzRuledept = lsXzdw.get(n).getString("RULEDEPT");
                        if (strBbfield22.indexOf(strXzRuledept) != -1) {
                            String strXzRuleuserid = lsXzdw.get(n).getString("RULEUSERID");
                            String strUpdQrrSql = "UPDATE BO_EU_BUSINESS_BILL SET BBFIELD108='" + strXzRuleuserid
                                    + "' WHERE ID='" + strId + "'";
                            DBSql.update(strUpdQrrSql);
                        }
                    }
                }

            }
            ro.put("info", "ok");
            ro.put("msg", "支付单位同步成功！");
            return ro.toString();
        } catch (Exception ex) {
            ro.put("info", "error");
            ro.put("msg", "支付单位同步失败！");
            return ro.toString();
        }
    }

    @Mapping("com.awspaas.user.apps.financematter.businessbill_getreviewer")
    public String getBusinessbillReviewer(UserContext uc, String XzDept, String ZfDept) {
        ResponseObject ro = ResponseObject.newOkResponse();
        try {
            // 支付单位授权结果集
            String strZfdwSql = "SELECT RULEUSERID,RULEDEPT FROM FBT_BILL_AUTHORIZATION_RULE WHERE RULETYPE='2'";
            Map<String, Object> mapZfdw = null;
            List<RowMap> lsZfdw = DBSql.getMaps(strZfdwSql, mapZfdw);
            boolean bIszfFlg = false;
            for (int m = 0; m < lsZfdw.size(); m++) {
                String strZfRuledept = lsZfdw.get(m).getString("RULEDEPT");
                if (ZfDept.indexOf(strZfRuledept) != -1) {
                    bIszfFlg = true;
                    String strZfRuleuserid = lsZfdw.get(m).getString("RULEUSERID");
                    ro.put("reviewer", strZfRuleuserid);
                    ro.put("msg", "支付确认获取成功！");
                    return ro.toString();
                }
            }

            // 行政架构授权结果集
            String strXzdwSql = "SELECT RULEUSERID,RULEDEPT FROM FBT_BILL_AUTHORIZATION_RULE WHERE RULETYPE='1'";
            Map<String, Object> mapXzdw = null;
            List<RowMap> lsXzdw = DBSql.getMaps(strXzdwSql, mapXzdw);
            if (!bIszfFlg) {
                for (int n = 0; n < lsXzdw.size(); n++) {
                    String strXzRuledept = lsXzdw.get(n).getString("RULEDEPT");
                    if (XzDept.indexOf(strXzRuledept) != -1) {
                        String strXzRuleuserid = lsXzdw.get(n).getString("RULEUSERID");
                        ro.put("reviewer", strXzRuleuserid);
                        ro.put("msg", "支付确认获取成功！");
                        return ro.toString();
                    }
                }
            }
        } catch (Exception ex) {
            ro.put("reviewer", "");
            ro.put("msg", ex);
            return ro.toString();
        }
        return ro.toString();
    }
}
