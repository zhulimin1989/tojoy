package com.awspaas.user.apps.tjapmgt.controller;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.formfile.model.delegate.FormFile;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.RequestParams;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.server.fs.DCContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.alibaba.fastjson.JSONObject;
import com.awspaas.user.apps.tjapmgt.util.publicBaseUtil;
import dm.jdbc.util.StringUtil;


@Controller
public class DataToQXController {

    //发票校验
    @Mapping("com.awspaas.user.apps.fundingplan.FpVal")
    public String FpVai(UserContext me, String BINDID, String ssid) throws Exception {

        ResponseObject ro = ResponseObject.newOkResponse();
        String ID = DBSql.getString("select  ID  from  BO_EU_APMGT_DGM  where bindid='" + BINDID + "'");
        String fk = "";
        String sk = "";

        // 附件
        List<FormFile> lsFF = SDK.getBOAPI().getFiles(ID, "FP");
        if (!lsFF.isEmpty()) {
            for (int m = 0; m < lsFF.size(); m++) {
                FormFile iform = lsFF.get(m);
                DCContext dccFile = SDK.getBOAPI().getFileDCContext(iform);
                String getDownloadURL = "http://bpm.tjos.com:8088/r" + dccFile.getDownloadURL().substring(1);
                getDownloadURL = getDownloadURL.replace("sid=null", "sid=" + me.getSessionId());
                System.out.println("dccFile.getDownloadURL().substring(1)11111111111111111111111111111111111111111111111:" + getDownloadURL);
                String fpAmount = publicBaseUtil.fpAmount(getDownloadURL);
                JSONObject rootObj = JSONObject.parseObject(fpAmount);
                JSONObject dataObj = rootObj.getJSONObject("data");
                String FPID = dataObj.getString("fphm");

                String cyjg = dataObj.getString("cyjg");
                System.out.println("cyjg11111111111111111111111111111111111111111111111:" + cyjg);
                String fpje1 = dataObj.getString("fpje");
                //付款方
                String gmfmc = dataObj.getString("gmfmc");
                String gmfsbh = dataObj.getString("gmfsbh");
                //收款方
                String xhfmc = dataObj.getString("xhfmc");
                String xhfsbh = dataObj.getString("xhfsbh");

                //备注
                String bz = dataObj.getString("bz");

                if (cyjg.equals("0001")) {
                    DBSql.update("update BO_EU_APMGT_DGM set PAYMENT_UNIT_PK='',PAYMENT_UNIT='',PAYEE='',COLLECTION_ACCOUNT='',PAYMENT_ACCOUNT='',PAYEE_PK=''  where  bindid='" + BINDID + "'  ");
                    String PAYEE = DBSql.getString("select  DEPARTMENTNAME  from  BO_TJ_TJFRDW_DA  where  UNIFIED_CD ='" + gmfsbh + "' ");
                    String COLLECTION_ACCOUNT = DBSql.getString("select  GYSACCTNO  from  VIEW_TJ_SKGYS_DA  where  UNIFIED_CD ='" + xhfsbh + "' ");
                    String state = DBSql.getString("select  COUNT(GYSACCTNO)  from  VIEW_EU_CUST_SUPPLIER  where  UNIFIED_CD ='" + xhfsbh + "' ");
                    String PAYMENT_ACCOUNT = DBSql.getString("select  ACCTNO  from  BO_TJ_TJFRDW_DA  where  UNIFIED_CD ='" + gmfsbh + "' ");


                    if (PAYEE == null || PAYEE.isEmpty()) {
                        ro.err("发票ID：" + FPID + " " + "付款方不是天九法人单位！");
                        break;
                    }


                    if (fk != null && !fk.isEmpty()) {
                        if (!gmfmc.equals(fk)) {
                            ro.err("发票ID：" + FPID + " " + "付款方有误！");
                            break;
                        }
                    } else {

                        fk = gmfmc;
                    }

                    if (sk != null && !sk.isEmpty()) {
                        if (!xhfmc.equals(sk)) {
                            ro.err("发票ID：" + FPID + " " + "收款方有误！");
                            break;
                        }
                    } else {
                        if (state.equals("0")) {
                            ro.err("发票ID：" + FPID + " " + "客商信息不存在请NCC维护客商后再上传！");
                            break;
                        } else {
                            sk = gmfmc;
                        }
                    }


//			           DBSql.update("update BO_EU_APMGT_DGM set PAYMENT_UNIT_PK='"+gmfsbh+"',PAYMENT_UNIT='"+gmfmc+"',PAYEE='"+xhfmc+"',COLLECTION_ACCOUNT='"+COLLECTION_ACCOUNT+"',PAYMENT_ACCOUNT='"+PAYMENT_ACCOUNT+"',PAYEE_PK='"+xhfsbh+"'  where  bindid='"+BINDID+"'  ");

                } else {
                    String ts = DBSql.getString("select  SM  from  BO_EU_FPTS  where FHM='" + cyjg + "'");
                    ro.err("发票ID：" + FPID + " " + ts);
                    break;
                }


//			           BO boSjfkjl = new BO();
//				        boSjfkjl.set("FPID", FPID);
//				        boSjfkjl.set("FPJE", fpje1);
//				        boSjfkjl.set("PAYMENT_UNIT", gmfmc);
//				        boSjfkjl.set("PAYMENT_UNIT_ID", gmfsbh);
//				        boSjfkjl.set("PAYEE", xhfmc);
//				        boSjfkjl.set("PAYEE_ID", xhfsbh);
//				        boSjfkjl.set("BZ", bz);
//				        SDK.getBOAPI().createDataBO("BO_EU_FPTZ", boSjfkjl, me);
//			        if(cyjg.equals("SSS")){
//			        	String PAYEE=DBSql.getString("select  GYSNM  from  VIEW_TJ_SKGYS_DA  where  UNIFIED_CD ='"+xhfsbh+"' ");
//			        	String COLLECTION_ACCOUNT=DBSql.getString("select  GYSACCTNO  from  VIEW_TJ_SKGYS_DA  where  UNIFIED_CD ='"+xhfsbh+"' ");
//			        	String PAYMENT_ACCOUNT=DBSql.getString("select  KHHNM  from  VIEW_TJ_SKGYS_DA  where  UNIFIED_CD ='"+xhfsbh+"' ");
//			        	DBSql.update("update  set PAYMENT_UNIT_PK='"+gmfsbh+"',PAYMENT_UNIT='"+gmfmc+"',PAYEE='"+PAYEE+"',COLLECTION_ACCOUNT='"+COLLECTION_ACCOUNT+"',PAYMENT_ACCOUNT='"+PAYMENT_ACCOUNT+"',PAYEE_PK='"+xhfmc+"'  where  bindid='"+BINDID+"'  ");
//
//			        }


            }
        }

        return ro.toString();
    }


    //签名修改
    @Mapping("com.awspaas.user.apps.fundingplan.QMXG")
    public String qMChangeS(UserContext me, String BINDID) {

        ResponseObject ro = ResponseObject.newOkResponse();

        String ETSql = "select  *   from  BO_EU_QMTZ where ZT='0' ";
        List<RowMap> dataLists = DBSql.getMaps(ETSql);
        if (dataLists != null && dataLists.size() > 0) {
            for (RowMap rowMaps : dataLists) {
                String id = rowMaps.getString("ID");
                String SPDH = rowMaps.getString("SPDH");
                String JBRBM = rowMaps.getString("JBRBM");
                String DEPTNAME = " 财务BP组";
                String QM = "卢玲";
                if (JBRBM.indexOf("通航") != -1) {
                    QM = "高齐悦";
                    DEPTNAME = " 通航财务组";
                }

                String htid = DBSql.getString("select  bindid from BO_EU_TJHTGLP_SPD  where  SPDH='" + SPDH + "'");
                DBSql.update("update  WFH_COMMENT  SET CREATEUSERNAME='" + QM + "' ,DEPTNAME='" + DEPTNAME + "' WHERE  CREATEUSERNAME='张军'  and   PROCESSINSTID in (select  bindid from BO_EU_TJHTGLP_SPD  where  SPDH='" + SPDH + "')");

                String dgid = DBSql.getString("select  bindid from BO_EU_APMGT_DGM  where  DOCUMENT_NUMBER='" + SPDH + "'");
                DBSql.update("update  WFH_COMMENT  SET CREATEUSERNAME='" + QM + "' ,DEPTNAME='" + DEPTNAME + "' WHERE  CREATEUSERNAME='张军'  and   PROCESSINSTID='" + dgid + "'");

                String ygid = DBSql.getString("select  bindid from BO_EU_APMGT_YGM  where  DOCUMENT_NUMBER='" + SPDH + "'");
                DBSql.update("update  WFH_COMMENT  SET CREATEUSERNAME='" + QM + "' ,DEPTNAME='" + DEPTNAME + "' WHERE  CREATEUSERNAME='张军'  and   PROCESSINSTID='" + ygid + "'");
                DBSql.update("update  BO_EU_QMTZ  SET ZT='1' WHERE  ID='" + id + "'");


            }
        }


        ro.ok("签名修改成功!");
        return ro.toString();
    }


    /*TOTAL_REIMBURSEMENT  报销合计
     * CONTRACT_APPLY_ID   合同单ID
     *
     * */
    @Mapping("com.awspaas.user.apps.tjapmgt.CheckBX")
    public String getDaList(String TOTAL_REIMBURSEMENT, String CONTRACT_APPLY_ID, String BINDID) {
        ResponseObject ro = ResponseObject.newOkResponse();

        if (!StringUtil.isEmpty(CONTRACT_APPLY_ID)) {
            //根据合同ID获取合同申请表
            BO boHtsq = SDK.getBOAPI().query("BO_TJ_HTSQJL").addQuery("ID=", CONTRACT_APPLY_ID).detail();
            if (boHtsq == null) {
                boHtsq = SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").addQuery("ID=", CONTRACT_APPLY_ID).detail();
            }

            //报销合计
            Double bdKplj = Double.parseDouble(TOTAL_REIMBURSEMENT);

            //已付累计金额
            Double bdHtyf = Double.parseDouble(boHtsq.getString("ZFPHJ_AMT"));
            //已收票金额
            Double bdHtKp = Double.parseDouble(boHtsq.getString("INVOICE_AMT"));
            //获取流转中的该合同的预冲销金额
            String SbdTmp1 = DBSql.getString("select sum(TOTAL_REIMBURSEMENT) from  BO_EU_APMGT_DGM  WHERE  ID='" + CONTRACT_APPLY_ID + "'  and  bindid <> '" + BINDID + "'");
            if (SbdTmp1 == null || SbdTmp1.equals("")) {
                SbdTmp1 = "0.00";
            }
            Double bdTmp1 = Double.parseDouble(SbdTmp1);
            //已收票金额
            Double bdTmp2 = bdHtKp + bdKplj;
            //剩余冲销金额
            Double bdTmp3 = 0.00;

            bdTmp3 = bdTmp2 + bdTmp1;
            System.out.println("com.awspaas.user.apps.tjapmgt.controller.DataToQXController  bdTmp3:" + bdTmp3 + "  bdHtyf:" + bdHtyf);
            if (bdTmp3 > bdHtyf) {
                ro.put("res", "F");
            } else {
                ro.put("res", "T");
            }
            System.out.println(">>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>");
            System.out.println(bdTmp3 > bdHtyf);
        }
        return ro.toString();
    }

    /*
     *重复合同提醒
     * */
    @Mapping("com.awspaas.user.apps.tjapmgt.CheckCOPY")
    public String CheckCOPY(String BINDID) {
        ResponseObject ro = ResponseObject.newOkResponse();

        //根据BINDID获取合同申请表
        BO boHtsq = SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").bindId(BINDID).detail();
        //付款总额
        double ZFPHJAMT = Double.parseDouble(boHtsq.getString("ZFPHJ_AMT"));
        //价格区间
        double YJ = ZFPHJAMT * 0.2;
        double ZFPHJAMT1 = ZFPHJAMT + YJ;
        double ZFPHJAMT2 = ZFPHJAMT - YJ;
        //合同数据库
        String dictSql = " SELECT DISTINCT BINDID from  BO_EU_TJHTGLP_SPD  where  BINDID<>'" + BINDID + "'  and  bindid in ( SELECT ID FROM  WFC_PROCESS WHERE CONTROLSTATE = 'end' or  CONTROLSTATE = 'active'    )  ";

        System.err.println("com.awspaas.user.apps.tjapmgt.controller.DataToQXController_dictSql:" + dictSql);
        List<RowMap> dictRowMaps = DBSql.getMaps(dictSql);

        if (dictRowMaps != null && dictRowMaps.size() > 0) {
            for (RowMap boData : dictRowMaps) {
                String bindid = boData.getString("BINDID");

            }
        }


        return ro.toString();
    }


    /*UserContext     用户实体     复制对公付款流程
     * params         参数
     * */
    @Mapping("com.awspaas.user.apps.tjapmgt.DGhtordjCopy")
    public String dgHtordjCopy(UserContext me, RequestParams params) {
        //bindid
        String strChangePk = params.get("ChangePk");
        System.out.println(strChangePk);
        //当前办理人
        String uid = me.getUID();
        ResponseObject ro = ResponseObject.newOkResponse();
        //经办人
        String ope = params.get("ope");

        if (!ope.equals(uid)) {
            ro.err("请选择经办人为操作人的合同复制！");
            return ro.toString();
        }


        try {

            String strTitle = me.getUserName() + "发起的";
            String strProcessdefid = "obj_38af3ac728c4486a984d1f07b21f7be9";
//    			String strAccount = me.getUID();
//    			  String ID =boTjhtgl.getId();
            ProcessInstance processInst = null;

            processInst = SDK.getProcessAPI().createBOProcessInstance(strProcessdefid, uid, strTitle);

            //流程创建者部门标识  CREATEUSERDEPTID  CREATEUSERROLEID
            String createUserDeptId = DBSql.getString("SELECT createUserDeptId  from  WFC_PROCESS  WHERE id='" + strChangePk + "'");
            //流程创建者角色标识
            String createUserRoleId = DBSql.getString("SELECT createUserRoleId  from  WFC_PROCESS  WHERE id='" + strChangePk + "'");

            String cDeptId = DBSql.getString("SELECT ID  from  orgdepartment  WHERE id='" + createUserDeptId + "'");
            String cRoleId = DBSql.getString("SELECT ID  from  orgrole  WHERE id='" + createUserRoleId + "'");
            String close = DBSql.getString("SELECT CLOSED from  ORGDEPARTMENT  where  ID='" + createUserDeptId + "' ");
            if (cDeptId != null && cRoleId != null && !cDeptId.isEmpty() && !cRoleId.isEmpty() && close.equals("0")) {

                String state = DBSql.getString("SELECT COUNT(*) FROM  VIEW_EU_JZST where userid='" + uid + "'  and ROLEID='" + createUserRoleId + "'  AND DEPARTMENTID='" + createUserDeptId + "'");
                if (state.equals("0")) {
                    ro.err("因组织架构调整,请到【合同业务】-【合同起草身份配置】节点配置新的身份用于流程发起。");
                    return ro.toString();

                }
                //根据部门标识角色标识 创建身份一致的表单数据
                processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, uid, createUserDeptId, createUserRoleId, strTitle, null);
            } else {
                processInst = SDK.getProcessAPI().createBOProcessInstance(strProcessdefid, uid, strTitle);
            }


            TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
            SDK.getProcessAPI().setTrash(processInst.getId(), false);
            SDK.getTaskAPI().setTrash(taskInst.getId(), false);


            SDK.getBOAPI().query("BO_EU_APMGT_DGM").bindId(strChangePk).copyTo("BO_EU_APMGT_DGM", processInst)
                    .removeMapping("QZSPFJ").removeMapping("CALLBACKNOTIFYURL").removeMapping("CALLBACKMETHOD").removeMapping("BUSINESSEXTRAPARAM").removeMapping("ATTACHMENT_NAME").removeMapping("DOCUMENT_NUMBER").removeMapping("PAYMENT_DATE").addNewData("DOCUMENT_NUMBER", SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))")).exec();

            // 对公付款明细
            List<BO> lsZjjh = SDK.getBOAPI().query("BO_EU_APMGT_DGPD").bindId(strChangePk).list();
            if (lsZjjh.size() > 0) {
                SDK.getBOAPI().query("BO_EU_APMGT_DGPD").bindId(strChangePk).copyTo("BO_EU_APMGT_DGPD", processInst).exec();
            }
            // 对公报销冲账明细
            List<BO> lsQsf = SDK.getBOAPI().query("BO_EU_APMGT_DGRD").bindId(strChangePk).list();
            if (lsQsf.size() > 0) {
                SDK.getBOAPI().query("BO_EU_APMGT_DGRD").bindId(strChangePk).copyTo("BO_EU_APMGT_DGRD", processInst).removeMapping("ACCOUNT_DEPARTMENT").removeMapping("ACCOUNT_DEPARTMENT_PK").removeMapping("DEPT_EXPENSE_ATTRIBUTE").exec();
            }
            String BoId = DBSql.getString("select ID from  BO_EU_APMGT_DGM  where  bindid='" + processInst.getId() + "'");
            SDK.getBOAPI().removeFiles(BoId, "ATTACHMENT_NAME");

            String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
                    1, "", "", "");
            JSONObject joUrl = new JSONObject();
            joUrl.put("formUrl", strFormUrl);
            ro.ok("对公支付复制发起成功!");
            ro.setData(joUrl);
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }

    /*UserContext     用户实体     复制员工付款流程
     * params         参数
     * */
    @Mapping("com.awspaas.user.apps.tjapmgt.YGhtordjCopy")
    public String ygHtordjCopy(UserContext me, RequestParams params) {
        //bindid
        String strChangePk = params.get("ChangePk");
        System.out.println(strChangePk);
        //当前办理人
        String uid = me.getUID();
        ResponseObject ro = ResponseObject.newOkResponse();
        //经办人
        String ope = params.get("ope");

        if (!ope.equals(uid)) {
            ro.err("请选择经办人为操作人的合同复制！");
            return ro.toString();
        }


        try {

            String strTitle = me.getUserName() + "发起的";
            String strProcessdefid = "obj_340259ded6614f5599bdd153b61ec11d";
//    			String strAccount = me.getUID();
//    			  String ID =boTjhtgl.getId();
            ProcessInstance processInst = null;

            processInst = SDK.getProcessAPI().createBOProcessInstance(strProcessdefid, uid, strTitle);

            //流程创建者部门标识  CREATEUSERDEPTID  CREATEUSERROLEID
            String createUserDeptId = DBSql.getString("SELECT createUserDeptId  from  WFC_PROCESS  WHERE id='" + strChangePk + "'");
            //流程创建者角色标识
            String createUserRoleId = DBSql.getString("SELECT createUserRoleId  from  WFC_PROCESS  WHERE id='" + strChangePk + "'");

            String cDeptId = DBSql.getString("SELECT ID  from  orgdepartment  WHERE id='" + createUserDeptId + "'");
            String cRoleId = DBSql.getString("SELECT ID  from  orgrole  WHERE id='" + createUserRoleId + "'");
            String close = DBSql.getString("SELECT CLOSED from  ORGDEPARTMENT  where  ID='" + createUserDeptId + "' ");
            if (cDeptId != null && cRoleId != null && !cDeptId.isEmpty() && !cRoleId.isEmpty() && close.equals("0")) {

                String state = DBSql.getString("SELECT COUNT(*) FROM  VIEW_EU_JZST where userid='" + uid + "'  and ROLEID='" + createUserRoleId + "'  AND DEPARTMENTID='" + createUserDeptId + "'");
                if (state.equals("0")) {
                    ro.err("因组织架构调整,请到【合同业务】-【合同起草身份配置】节点配置新的身份用于流程发起。");
                    return ro.toString();

                }
                //根据部门标识角色标识 创建身份一致的表单数据
                processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, uid, createUserDeptId, createUserRoleId, strTitle, null);
            } else {
                processInst = SDK.getProcessAPI().createBOProcessInstance(strProcessdefid, uid, strTitle);
            }


            TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
            SDK.getProcessAPI().setTrash(processInst.getId(), false);
            SDK.getTaskAPI().setTrash(taskInst.getId(), false);


            SDK.getBOAPI().query("BO_EU_APMGT_YGM").bindId(strChangePk).copyTo("BO_EU_APMGT_YGM", processInst)
                    .removeMapping("QZSPFJ").removeMapping("CALLBACKNOTIFYURL").removeMapping("CALLBACKMETHOD").removeMapping("BUSINESSEXTRAPARAM").removeMapping("ATTACHMENT_NAME").removeMapping("DOCUMENT_NUMBER").removeMapping("PAYMENT_DATE").addNewData("DOCUMENT_NUMBER", SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))")).exec();

            // 员工付款明细
            List<BO> lsZjjh = SDK.getBOAPI().query("BO_EU_APMGT_YGPD").bindId(strChangePk).list();
            if (lsZjjh.size() > 0) {
                SDK.getBOAPI().query("BO_EU_APMGT_YGPD").bindId(strChangePk).copyTo("BO_EU_APMGT_YGPD", processInst).exec();
            }
            // 员工报销冲账明细
            List<BO> lsQsf = SDK.getBOAPI().query("BO_EU_APMGT_YGRD").bindId(strChangePk).list();
            if (lsQsf.size() > 0) {
                SDK.getBOAPI().query("BO_EU_APMGT_YGRD").bindId(strChangePk).copyTo("BO_EU_APMGT_YGRD", processInst).removeMapping("ACCOUNT_DEPARTMENT").removeMapping("ACCOUNT_DEPARTMENT_PK").removeMapping("DEPT_EXPENSE_ATTRIBUTE").exec();
            }
            String BoId = DBSql.getString("select ID from  BO_EU_APMGT_YGM  where  bindid='" + processInst.getId() + "'");
            SDK.getBOAPI().removeFiles(BoId, "ATTACHMENT_NAME");

            String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
                    1, "", "", "");
            JSONObject joUrl = new JSONObject();
            joUrl.put("formUrl", strFormUrl);
            ro.ok("员工支付复制发起成功!");
            ro.setData(joUrl);
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }


}
