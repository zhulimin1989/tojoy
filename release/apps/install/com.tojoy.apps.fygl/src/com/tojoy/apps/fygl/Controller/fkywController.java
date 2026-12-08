package com.tojoy.apps.fygl.Controller;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import net.sf.json.JSONArray;
import net.sf.json.JSONObject;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilDate;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fygl.util.fyglUtil;

@Controller
public class fkywController {


    /**
     * 费用查询同步台账
     *
     * @param uc
     * @param jkdata
     * @return
     * @author 梁雪冬
     */
    @Mapping("com.tojoy.apps.fygl.fkyw.ReshFYTZH")
    public String ReshFYTZH(UserContext uc, String djBindId) {
        ResponseObject ro = ResponseObject.newOkResponse();

        // ReshTZH( uc,  djBindId);
        try {





            DBSql.update(" DELETE  from  BO_TJ_FYCX");
            String strMvSql = "SELECT  YWLX_LV3,FKJT,SUM(MXJE) AS JSJE   from  BO_TJ_XJL_ZFTZ    GROUP BY YWLX_LV3,FKJT  ";
            List<RowMap> lsrmMv = DBSql.getMaps(strMvSql, new Object[] {});
            if (lsrmMv.size() > 0) {
                for (RowMap rmMv : lsrmMv) {
                    //业务类型三级
                    String FTYWLX3 = rmMv.getString("YWLX_LV3");
                    //付款集团
                    String FKJT = rmMv.getString("FKJT");
                    //业务类型一级
                    String FTYWLX = DBSql.getString("SELECT YWLX_LV1   from  BO_TJ_XJL_ZFTZ  WHERE  YWLX_LV3='"+FTYWLX3+"' and FKJT='"+FKJT+"'");
                    //业务类型二级
                    String FTYWLX1 = DBSql.getString("SELECT YWLX_LV2   from  BO_TJ_XJL_ZFTZ  WHERE  YWLX_LV3='"+FTYWLX3+"' and FKJT='"+FKJT+"'");
                    //4-X月累计发生
                    String ADDUP=DBSql.getString("SELECT SUM(MXJE) AS JSJE  from  BO_TJ_XJL_ZFTZ  WHERE  YWLX_LV3='"+FTYWLX3+"' and FKJT='"+FKJT+"'   and  FKRQ > TO_DATE('2024-03-31', 'YYYY-MM-DD') AND FKRQ < TO_DATE('2025-05-01', 'YYYY-MM-DD')    ");
                    BO boXjl = new BO();
                    String ZXFL=DBSql.getString("SELECT  ZXFL  from  BO_TJ_XJLLXM_DA  where  XL_LV3_NM='"+FTYWLX3+"'");
                    //本月累计发生
                    String JSJE = DBSql.getString("SELECT SUM(MXJE) AS JSJE  from  BO_TJ_XJL_ZFTZ  WHERE  YWLX_LV3='"+FTYWLX3+"' and FKJT='"+FKJT+"'   and  TO_CHAR(FKRQ, 'YYYY-MM') = TO_CHAR(SYSDATE, 'YYYY-MM')    ");
                    //ZXFL="4" 其他专项
                    if(ZXFL==null||ZXFL.isEmpty()){
                        ZXFL="4";
                    }
                    boXjl.set("ZXFL", ZXFL);
                    boXjl.set("FTYWLX", FTYWLX);
                    boXjl.set("FTYWLX1", FTYWLX1);
                    boXjl.set("FTYWLX2", FTYWLX3);
                    boXjl.set("JSJE", JSJE);
                    boXjl.set("ADDUP", ADDUP);
                    boXjl.set("FKJT", FKJT);
                    SDK.getBOAPI().create("BO_TJ_FYCX", boXjl, rmMv.getString("BINDID"), "admin");
                }
            }

        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }
    /**
     * 现金流支付台账同步
     *
     * @param uc
     * @param jkdata
     * @return
     * @author 梁雪冬
     */
    @Mapping("com.tojoy.apps.fygl.fkyw.ReshTZH")
    public String ReshTZH(UserContext uc, String djBindId) {
        ResponseObject ro = ResponseObject.newOkResponse();
        try {

            String strMvSql = "SELECT * FROM (" +
                    " SELECT DISTINCT MX.ID,M.BINDID,M.PROCESSDEFID,M.CREATEDATE,M.JBR,M.JBRBM," +
                    " M.HTDH,M.SKDW,M.SKYG,M.DJBH,M.JSFS,M.FKSY,M.FKDW,M.HSBM,M.HSBM_PK," +
                    " M.FKJEHJ,M.FKTYPE,M.FKDW_PK,M.ZFRQ,MX.FKYT,MX.FKMXJE,MX.XJLMXXM," +
                    " MX.XJLMXXM_PK,MX.XMMC,MX.XMMC_PK,M.YWX" +
                    " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS WP,BO_TJ_YC_FK_S MX" +
                    " WHERE M.BINDID = WP.ID" +
                    " AND M.BINDID = MX.BINDID" +
                    " AND WP.CONTROLSTATE = 'end'" +
//                    " AND (M.PROCESSDEFID = 'obj_fd6a8933299e4d4481e7dbd75ed0dadc'   OR M.PROCESSDEFID = 'obj_6078c19f550143a19e936e40ca95f464' " +
//                    " OR M.PROCESSDEFID = 'obj_e01618d9927f4978a5d03501f43ab0fa'" +
//                    " OR M.PROCESSDEFID = 'obj_96282a6b77f04fb79ad725dd04f43b3a'" +
//                    " OR M.PROCESSDEFID  in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')    " +
//                    " OR m.PROCESSDEFID = 'obj_6078c19f550143a19e936e40ca95f464')" +
                    " AND M.JSFS != '冲销' UNION ALL" +
                    " SELECT DISTINCT MX.ID,M.BINDID,M.PROCESSDEFID,M.CREATEDATE,M.OPERATOR AS JBR," +
                    " M.OPERATOR_DEPARTMENT AS JBRBM,M.CONTRACT_NUMBER AS HTDH,M.PAYEE AS SKDW," +
                    " NULL AS SKYG,M.DOCUMENT_NUMBER AS DJBH,M.SETTLEMENT_METHOD AS JSFS," +
                    " M.ABSTRACT AS FKSY,M.PAYMENT_UNIT AS FKDW,NULL AS HSBM,NULL AS HSBM_PK," +
                    " M.TOTAL_PAYMENT AS FKJEHJ,M.PAYMENT_TYPE AS FKTYPE,M.PAYMENT_UNIT_PK AS FKDW_PK," +
                    " M.PAYMENT_DATE AS ZFRQ,MX.PURPOSE AS FKYT,MX.DETAILED_AMOUNT AS FKMXJE," +
                    " MX.BUSINESS_TYPE AS XJLMXXM,MX.BUSINESS_TYPE_PK AS XJLMXXM_PK," +
                    " MX.ENTRY_NAME AS XMMC,MX.ENTRY_NAME_PK AS XMMC_PK,M.YWX" +
                    " FROM BO_EU_APMGT_DGM M,WFC_PROCESS WP,BO_EU_APMGT_DGPD MX" +
                    " WHERE M.BINDID = WP.ID AND M.BINDID = MX.BINDID AND WP.CONTROLSTATE = 'end'" +
                    " AND M.SETTLEMENT_METHOD != '冲销' UNION ALL" +
                    " SELECT DISTINCT MX.ID,M.BINDID,M.PROCESSDEFID,M.CREATEDATE,M.OPERATOR AS JBR," +
                    " M.OPERATOR_DEPARTMENT AS JBRBM,NULL AS HTDH,NULL AS SKDW,M.PAYEE AS SKYG," +
                    " M.DOCUMENT_NUMBER AS DJBH,M.SETTLEMENT_METHOD AS JSFS,M.ABSTRACT AS FKSY," +
                    " M.PAYMENT_UNIT AS FKDW,NULL AS HSBM,NULL AS HSBM_PK,M.TOTAL_PAYMENT AS FKJEHJ," +
                    " M.PAYMENT_TYPE AS FKTYPE,M.PAYMENT_UNIT_PK AS FKDW_PK,M.PAYMENT_DATE AS ZFRQ," +
                    " MX.PURPOSE AS FKYT,MX.DETAILED_AMOUNT AS FKMXJE,MX.BUSINESS_TYPE AS XJLMXXM," +
                    " MX.BUSINESS_TYPE_PK AS XJLMXXM_PK,MX.ENTRY_NAME AS XMMC,MX.ENTRY_NAME_PK AS XMMC_PK,M.YWX" +
                    " FROM BO_EU_APMGT_YGM M,WFC_PROCESS WP,BO_EU_APMGT_YGPD MX " +
                    " WHERE M.BINDID = WP.ID AND M.BINDID = MX.BINDID AND WP.CONTROLSTATE = 'end'" +
                    " AND M.SETTLEMENT_METHOD != '冲销' )" +
                    " WHERE DJBH NOT IN (SELECT DJBH FROM BO_TJ_XJL_ZFTZ)";
//            String strMvSql = "SELECT * FROM (" +
//            		" SELECT DISTINCT MX.ID,M.BINDID,M.PROCESSDEFID,M.CREATEDATE,M.JBR,M.JBRBM," +
//            		" M.HTDH,M.SKDW,M.SKYG,M.DJBH,M.JSFS,M.FKSY,M.FKDW,M.HSBM,M.HSBM_PK," +
//            		" M.FKJEHJ,M.FKTYPE,M.FKDW_PK,M.ZFRQ,MX.FKYT,MX.FKMXJE,MX.XJLMXXM," +
//            		" MX.XJLMXXM_PK,MX.XMMC,MX.XMMC_PK,M.YWX" +
//            		" FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS WP,BO_TJ_YC_FK_S MX" +
//            		" WHERE M.BINDID = WP.ID" +
//            		" AND M.BINDID = MX.BINDID" +
//            		" AND WP.CONTROLSTATE = 'end'" +
//            		" AND (M.PROCESSDEFID = 'obj_fd6a8933299e4d4481e7dbd75ed0dadc'   OR M.PROCESSDEFID = 'obj_6078c19f550143a19e936e40ca95f464' " +
//            		" OR M.PROCESSDEFID = 'obj_e01618d9927f4978a5d03501f43ab0fa'" +
//            		" OR M.PROCESSDEFID = 'obj_96282a6b77f04fb79ad725dd04f43b3a'" +
//            		" OR M.PROCESSDEFID  in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')    " +
//            		" OR m.PROCESSDEFID = 'obj_6078c19f550143a19e936e40ca95f464')" +
//            		" AND M.JSFS != '冲销' UNION ALL" +
//            		" SELECT DISTINCT MX.ID,M.BINDID,M.PROCESSDEFID,M.CREATEDATE,M.OPERATOR AS JBR," +
//            		" M.OPERATOR_DEPARTMENT AS JBRBM,M.CONTRACT_NUMBER AS HTDH,M.PAYEE AS SKDW," +
//            		" NULL AS SKYG,M.DOCUMENT_NUMBER AS DJBH,M.SETTLEMENT_METHOD AS JSFS," +
//            		" M.ABSTRACT AS FKSY,M.PAYMENT_UNIT AS FKDW,NULL AS HSBM,NULL AS HSBM_PK," +
//            		" M.TOTAL_PAYMENT AS FKJEHJ,M.PAYMENT_TYPE AS FKTYPE,M.PAYMENT_UNIT_PK AS FKDW_PK," +
//            		" M.PAYMENT_DATE AS ZFRQ,MX.PURPOSE AS FKYT,MX.DETAILED_AMOUNT AS FKMXJE," +
//            		" MX.BUSINESS_TYPE AS XJLMXXM,MX.BUSINESS_TYPE_PK AS XJLMXXM_PK," +
//            		" MX.ENTRY_NAME AS XMMC,MX.ENTRY_NAME_PK AS XMMC_PK,M.YWX" +
//            		" FROM BO_EU_APMGT_DGM M,WFC_PROCESS WP,BO_EU_APMGT_DGPD MX" +
//            		" WHERE M.BINDID = WP.ID AND M.BINDID = MX.BINDID AND WP.CONTROLSTATE = 'end'" +
//            		" AND M.SETTLEMENT_METHOD != '冲销' UNION ALL" +
//            		" SELECT DISTINCT MX.ID,M.BINDID,M.PROCESSDEFID,M.CREATEDATE,M.OPERATOR AS JBR," +
//            		" M.OPERATOR_DEPARTMENT AS JBRBM,NULL AS HTDH,NULL AS SKDW,M.PAYEE AS SKYG," +
//            		" M.DOCUMENT_NUMBER AS DJBH,M.SETTLEMENT_METHOD AS JSFS,M.ABSTRACT AS FKSY," +
//            		" M.PAYMENT_UNIT AS FKDW,NULL AS HSBM,NULL AS HSBM_PK,M.TOTAL_PAYMENT AS FKJEHJ," +
//            		" M.PAYMENT_TYPE AS FKTYPE,M.PAYMENT_UNIT_PK AS FKDW_PK,M.PAYMENT_DATE AS ZFRQ," +
//            		" MX.PURPOSE AS FKYT,MX.DETAILED_AMOUNT AS FKMXJE,MX.BUSINESS_TYPE AS XJLMXXM," +
//            		" MX.BUSINESS_TYPE_PK AS XJLMXXM_PK,MX.ENTRY_NAME AS XMMC,MX.ENTRY_NAME_PK AS XMMC_PK,M.YWX" +
//            		" FROM BO_EU_APMGT_YGM M,WFC_PROCESS WP,BO_EU_APMGT_YGPD MX " +
//            		" WHERE M.BINDID = WP.ID AND M.BINDID = MX.BINDID AND WP.CONTROLSTATE = 'end'" +
//            		" AND M.SETTLEMENT_METHOD != '冲销' )" +
//            		" WHERE DJBH NOT IN (SELECT DJBH FROM BO_TJ_XJL_ZFTZ)";
            List<RowMap> lsrmMv = DBSql.getMaps(strMvSql, new Object[] {});
            if (lsrmMv.size() > 0) {
                for (RowMap rmMv : lsrmMv) {
                    String strJsfs = rmMv.getString("JSFS");
                    String strDefId = rmMv.getString("PROCESSDEFID");
                    BO boXjl = new BO();
                    // 经办人账号
                    boXjl.set("JBR_ID", rmMv.getString("JBR"));
                    // 经办人
                    String strNmSql = "select USERNAME from ORGUSER where USERID='" + rmMv.getString("JBR") + "'";
                    String strJbr = DBSql.getString(strNmSql);
                    boXjl.set("JBR", strJbr);
                    // 经办人部门
                    boXjl.set("JBRBM", rmMv.getString("JBRBM"));
                    // 业务线
                    boXjl.set("YWX", rmMv.getString("YWX"));

                    if (!UtilString.isEmpty(rmMv.get("SKDW"))) {
                        // 单据类型
                        boXjl.set("DJLX", "对公付款");
                        // 合同单号
                        boXjl.set("HTBH", rmMv.getString("HTDH"));
                        // 收款单位
                        boXjl.set("SKDW", rmMv.getString("SKDW"));
                    } else {
                        boXjl.set("DJLX", "员工借款");
                        // 收款员工
                        boXjl.set("SKYG", rmMv.getString("SKYG"));
                    }
                    // 单据日期
                    boXjl.set("DJRQ", rmMv.getString("CREATEDATE"));
                    // 单据编号
                    boXjl.set("DJBH", rmMv.getString("DJBH"));
                    // 结算方式
                    boXjl.set("JSFS", strJsfs);
                    // 事由
                    boXjl.set("ZFSY", rmMv.getString("FKSY"));
                    // 付款单位
                    boXjl.set("FKDW", rmMv.getString("FKDW"));

                    // 核算部门三级
                    boXjl.set("HSBM_LV3", rmMv.getString("HSBM"));
                    // 核算部门二级
                    String strHsSql1 = "select PARENT_ID from BO_TJ_TJFRBM_DA where UNIFIED_CD='"
                            + rmMv.getString("HSBM_PK") + "'";
                    String strPid = DBSql.getString(strHsSql1);
                    String strHsSql2 = "select DEPARTMENTNAME,PARENT_ID from BO_TJ_TJFRBM_DA where DEPT_ID='" + strPid
                            + "'";
                    RowMap rmHs2 = DBSql.getMap(strHsSql2, new Object[] {});
                    if (rmHs2 != null) {
                        boXjl.set("HSBM_LV2", rmHs2.getString("DEPARTMENTNAME"));
                        // 核算部门一级
                        String strPid1 = rmHs2.getString("PARENT_ID");
                        String strHsSql3 = "select DEPARTMENTNAME from BO_TJ_TJFRBM_DA where DEPT_ID='" + strPid1 + "'";
                        String strHsbmLv1 = DBSql.getString(strHsSql3);
                        boXjl.set("HSBM_LV1", strHsbmLv1);
                    }

                    // 付款集团
                    String strJtSql = "select JTNM from BO_TJ_TJFRDW_DA where UNIFIED_CD='" + rmMv.getString("FKDW_PK")
                            + "'";
                    String strJt = DBSql.getString(strJtSql);
                    boXjl.set("FKJT", strJt);

                    // 付款类型
                    if ("1".equals(rmMv.getString("FKTYPE"))) {
                        boXjl.set("FKLX", "付款");
                        // 明细金额
                        boXjl.set("MXJE", rmMv.getString("FKMXJE"));
                        // 付款金额合计
                        boXjl.set("FKJEHJ", rmMv.getString("FKJEHJ"));
                    } else {
                        boXjl.set("FKLX", "还款");
                        BigDecimal mul=new BigDecimal(-1);

                        // 明细金额
                        BigDecimal FKMXJE=new BigDecimal(rmMv.getString("FKMXJE"));
                        boXjl.set("MXJE", FKMXJE.multiply(mul));

                        // 付款金额合计
                        BigDecimal FKJEHJ=new BigDecimal(rmMv.getString("FKJEHJ"));
                        boXjl.set("FKJEHJ", FKJEHJ.multiply(mul));
                    }
                    // 付款日期
                    boXjl.set("FKRQ", rmMv.getString("ZFRQ"));

                    // 用途
                    boXjl.set("FKYT", rmMv.getString("FKYT"));

                    // 业务类型三级
                    boXjl.set("YWLX_LV3", rmMv.getString("XJLMXXM"));

                    String ZXFL=DBSql.getString("SELECT  ZXFL  from  BO_TJ_XJLLXM_DA  where  XL_LV3_NM='"+rmMv.getString("XJLMXXM")+"'");
                    //ZXFL="4" 其他专项
                    if(ZXFL==null||ZXFL.isEmpty()){
                        ZXFL="4";
                    }
                    boXjl.set("ZXFL", ZXFL);

                    String strYwLv3Pk = rmMv.getString("XJLMXXM_PK");
                    String strYwLvSql = "select XL_LV1_NM,XL_LV2_NM,CBXT from BO_TJ_XJLLXM_DA where XL_LV3_PK='"
                            + strYwLv3Pk + "'";
                    RowMap rmLvYw = DBSql.getMap(strYwLvSql, new Object[] {});
                    if (rmLvYw != null) {
                        // 业务类型二级
                        boXjl.set("YWLX_LV2", rmLvYw.getString("XL_LV2_NM"));
                        // 业务类型一级
                        boXjl.set("YWLX_LV1", rmLvYw.getString("XL_LV1_NM"));
                        // 成本性态
                        boXjl.set("CBXT", rmLvYw.getString("CBXT"));
                    }

                    // 项目名称三级
                    boXjl.set("XMMC_LV3", rmMv.getString("XMMC"));

                    String strXmLv3Pk = rmMv.getString("XMMC_PK");
                    String strXmLvSql = " select PRJNM1,PRJNM2,PRJNM3,PRJPK,PRJTYPE from VIEW_TJ_FYXM_DA where PRJPK='" + strXmLv3Pk
                            + "'";
                    RowMap rmLvXm = DBSql.getMap(strXmLvSql, new Object[] {});
                    if (rmLvXm != null) {
                        // 项目名称二级
                        boXjl.set("XMMC_LV2", rmLvXm.getString("PRJNM2"));
                        // 项目名称一级
                        boXjl.set("XMMC_LV1", rmLvXm.getString("PRJNM1"));
                    }
                    SDK.getBOAPI().create("BO_TJ_XJL_ZFTZ", boXjl, rmMv.getString("BINDID"), "admin");
                }
            }
            ReshFYTZH( uc,  djBindId);
            ro.setData("同步成功！");
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }
    /**
     * 获取当前单据是否包含员工往来业务
     *
     * @param uc
     * @param jkdata
     * @return
     * @author 张志东
     */
    @Mapping("com.tojoy.apps.fygl.fkyw.IsDgYgwl")
    public String IsDgYgwl(UserContext uc, String djBindId) {
        ResponseObject ro = ResponseObject.newOkResponse();
        // System.out.println(djBindId);
        String strSql = "select count(ID) AS YGWLCNT from BO_TJ_YC_BX_S where FZLRMXXM='员工往来' and BINDID='" + djBindId
                + "'";
        String formUrl = "";
        try {
            String strWlcnt = DBSql.getString(strSql);
            if ("0".equals(strWlcnt)) {
                formUrl = "0";
            } else {
                formUrl = "1";
            }
            // ro.ok("获取当前单据是否包含员工往来业务后台逻辑处理成功");
            ro.setData(formUrl);
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }

    /**
     * 发起历史借款的冲销单据
     *
     * @param uc
     * @param jkdata
     * @return
     * @author 张志东
     */
    @Mapping("com.tojoy.apps.fygl.fkyw.lsdatacx")
    public String lsdatacx(UserContext uc, String jkdata) {
        ResponseObject ro = ResponseObject.newOkResponse();
        JSONArray jsaData = JSONArray.fromObject(jkdata);
        JSONObject jsoData = null;
        try {
            // 创建一个流程实例
            String title = uc.getUserName() + "发起的历史借款冲销审批";
            ProcessInstance processInstance = SDK.getProcessAPI()
                    .createProcessInstance("obj_d17385dfb16c4783889739d6cf319a0f", uc.getUID(), title);
            TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
            SDK.getProcessAPI().setTrash(processInstance.getId(), false);
            SDK.getTaskAPI().setTrash(taskInst.getId(), false);
            int iLoopCnt = 1;
            List<BO> lsCxData = new ArrayList<>();
            BigDecimal bdCxTmpje = new BigDecimal("0.00");
            BO boFkbxm = new BO();
            for (Object element : jsaData) {
                jsoData = null;
                jsoData = JSONObject.fromObject(element);
                String strDjbh = jsoData.getString("jkbh");
                BO boJkData = SDK.getBOAPI().query("BO_TJ_DCLSJK").addQuery("DJBH=", strDjbh).detail();
                SDK.getProcessAPI().setVariable(processInstance, "lsdjbh", strDjbh);
                if (iLoopCnt == 1) {
                    // 付款业务主表
                    boFkbxm.set("JBR", uc.getUID());
                    String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='" + uc.getUID() + "'";
                    String strDeptId = DBSql.getString(strDeptSql);
                    String strPathName = SDK.getRuleAPI().executeAtScript("@departmentPathName(org," + strDeptId + ")");
                    boFkbxm.set("JBRBM", strPathName); // 经办人部门
//                    if (boJkData.get("HTBH") == null) {
//                        boFkbxm.set("HTDH", boJkData.getString("DJBH")); // 合同单号
//                        boFkbxm.set("HTJE", "0"); // 合同金额
//                    } else {
//                        boFkbxm.set("HTDH", boJkData.getString("HTBH")); // 合同单号
//                        boFkbxm.set("HTJE", boJkData.getString("HTJE")); // 合同金额
//                    }
                    boFkbxm.set("FKDW", boJkData.getString("FKDW")); // 付款单位
                    boFkbxm.set("SKDW", boJkData.getString("SKDW")); // 收款单位
                    boFkbxm.set("FKDW_PK", boJkData.getString("FKDW_PK")); // 付款单位PK
                    boFkbxm.set("SKDW_PK", boJkData.getString("SKDW_PK")); // 收款单位PK
                    boFkbxm.set("YFTYPE", "1"); // 应付业务种类

                }
                // BO_TJ_YC_BX_S
                BO boBx = new BO();
//				boBx.set("YWZL", "1"); // 业务种类
                boBx.set("BXMXJE", boJkData.getString("WCYE")); // 报销明细金额
                BigDecimal bdTmpje = new BigDecimal(boJkData.getString("WCYE"));
                bdCxTmpje = bdCxTmpje.add(bdTmpje);
                lsCxData.add(boBx);
                iLoopCnt++;
            }
            boFkbxm.set("BXJEHJ", bdCxTmpje); // 报销金额合计
            SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", boFkbxm, processInstance, uc);
            SDK.getBOAPI().create("BO_TJ_YC_BX_S", lsCxData, processInstance, uc);
            JSONObject joUrl = new JSONObject();
            JSONArray jsaUrl = new JSONArray();
            String url = SDK.getFormAPI().getFormURL("", uc.getSessionId(), processInstance.getId(), taskInst.getId(),
                    1, "", "", "");
            joUrl.put("formUrl", url);
            jsaUrl.add(joUrl);
            ro.ok("历史借款的冲销单据发起成功");
            ro.setData(jsaUrl);
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }

    /**
     * 工资报销批量制单
     *
     * @param uc
     * @param inParams
     * @return
     */
    @Mapping("com.tojoy.apps.fygl.fkyw.gzcbPlzd")
    public String gzcbPlzd(UserContext uc, String inParams) {
        ResponseObject ro = ResponseObject.newOkResponse();
//        System.out.println("工资报销批量制单勾选:" + inParams);
        try {

            String dept=uc.getDepartmentModel().getPathNameI18NOfCache();
            String strUid = uc.getUID();
            String sql0="select GZCB_FLD1 from  BO_TJ_GZCB  where GZCB_FLD24=0 and CREATEUSER='" + strUid + "' ";
            String sql="";
            String ts="";
            String fkdw="GZCB_FLD1";
            String UNIFIED="DEPARTMENTNAME";
            System.out.println("com.tojoy.apps.fygl.fkyw.rlcbHsPlzd_dept:"+dept);
            if(!dept.isEmpty()){
                if(dept.indexOf("企服总部")>-1||dept.indexOf("平台集团")>-1||dept.indexOf("网科集团")>-1){
                    sql="and "+fkdw+" in (select "+UNIFIED+"  from  BO_TJ_TJFRDW_DA  where JTNM <>'企服总部' and JTNM <>'平台集团'  and JTNM <>'网科集团' and  JTNM <>'开发集团' and JTNM <>'孵化集团'  )";
                    ts="为非上市法人单位";
                }else{
                    sql="and "+fkdw+" in (select "+UNIFIED+"  from  BO_TJ_TJFRDW_DA  where JTNM ='企服总部' or JTNM ='平台集团'  or JTNM ='网科集团'  or JTNM ='开发集团' or JTNM ='孵化集团' )";
                    ts="为上市法人单位";
                }
            }
            System.out.println("com.tojoy.apps.fygl.fkyw.rlcbHsPlzd_frdw:"+sql0+sql);
            //法人单位
            String  frdw= SDK.getRuleAPI().executeAtScript("@sqlSet("+sql0+sql+",|)");
            System.out.println("com.tojoy.apps.fygl.fkyw.rlcbHsPlzd_frdw:"+frdw);
            if(!frdw.isEmpty()){

                // DBSql.update("DELETE  FROM BO_TJ_GZCB WHERE  GZCB_FLD24=0 and CREATEUSER='" + strUid + "' ");
                ro.err("不允许发起非本组织制单！！！！");
                return ro.toString();
            }


            BigDecimal bdZero = new BigDecimal("0.00");
            BigDecimal bdToFs = new BigDecimal("-1");
            String strYgwlDatas = "";
            List<String> lsZbDatas = new ArrayList<String>();
            String strBm = "";
//            String[] arrInData = inParams.split(",");
//            List<String> lsIndata = new ArrayList<String>();
//            for (String strSlId : arrInData) {
//                lsIndata.add(strSlId);
//            }
//            String strCxtj = fyglUtil.getOracleSQLIn(lsIndata, lsIndata.size(), "BINDID");
            /**员工往来数据是否导入校验**/
//            String strYgwlCheckSql = "select GZCB_FLD1,GZCB_FLD5 from BO_TJ_GZCB where GZCB_FLD24=0 and GZCB_FLD19>0 and CREATEUSER='"
//                    + strUid + "'";
            String strYgwlCheckSql = "select GZCB_FLD1,GZCB_FLD5,sum(GZCB_FLD19) as QTKKHJ from BO_TJ_GZCB where GZCB_FLD24=0  and CREATEUSER='"
                    + strUid + "' group by GZCB_FLD1,GZCB_FLD5";
            List<RowMap> lsCheckData = DBSql.getMaps(strYgwlCheckSql, new Object[]{});
            for (RowMap checkData : lsCheckData) {
                String strCkFld1 = checkData.getString("GZCB_FLD1");//核算单位
                String strCkFld2 = checkData.getString("GZCB_FLD5");//所属月份
                BigDecimal  QTKKHJ=checkData.get("QTKKHJ")!=null?new BigDecimal(checkData.getString("QTKKHJ")):new BigDecimal("0.00");//其他扣款合计
                // 其他扣款大于0的情况下，获取工资员工往来数据
//                String strYgSql = "SELECT COUNT(YGWL_FLD1) AS YGWL_CNT from BO_TJ_GZCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
//                        + strUid + "' and YGWL_FLD1='" + strCkFld1 + "' and YGWL_FLD2='" + strCkFld2 + "'";
//                int iCzCnt = DBSql.getInt(strYgSql, "YGWL_CNT");
//                if (iCzCnt == 0) {
//                    String strMsg = strCkFld1 + "的员工往来数据未导入，导入后再制单";
//                    ro.err(strMsg);
//                    return ro.toString();
//                }

                String strYgSql = "SELECT nvl(sum(YGWL_FLD5),0) AS YGWLHJJE from BO_TJ_GZCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                        + strUid + "' and YGWL_FLD1='" + strCkFld1 + "' and YGWL_FLD2='" + strCkFld2 + "'";
                BigDecimal YGWLHJJE=!"".equals(DBSql.getString(strYgSql))?new BigDecimal(DBSql.getString(strYgSql)):new BigDecimal("0.00");
                if(QTKKHJ.compareTo(YGWLHJJE)!=0){
                    String strMsg = strCkFld1 + "的员工往来金额合计不等于其他扣款合计";
                    ro.err(strMsg);
                    return ro.toString();
                }

            }
            /** 工资成本 **/
            String strSql1 = "select BINDID,CREATEUSER,GZCB_FLD1,GZCB_FLD2,GZCB_FLD3,GZCB_FLD4,GZCB_FLD5,"
                    + "GZCB_FLD6,GZCB_FLD7,GZCB_FLD8,GZCB_FLD9,GZCB_FLD10,GZCB_FLD11,"
                    + "GZCB_FLD12,GZCB_FLD13,GZCB_FLD14,GZCB_FLD15,GZCB_FLD16,GZCB_FLD17,"
                    + "GZCB_FLD18,GZCB_FLD19,GZCB_FLD20,GZCB_FLD21,GZCB_FLD22,GZCB_FLD23,"
                    + "GZCB_FLD24,GZCB_FLD26,GZCB_FLD27,GZCB_FLD28 "
                    + " from BO_TJ_GZCB where GZCB_FLD24=0 and CREATEUSER='" + strUid
                    + "' ORDER BY GZCB_FLD1,GZCB_FLD4,GZCB_FLD2,GZCB_FLD3,GZCB_FLD26";
            System.out.println("工资报销批量制单SQL:" + strSql1);
            List<RowMap> lsGzcb = DBSql.getMaps(strSql1, new Object[]{});
            String strHsbm = "";
            String strHsbmPk = "";
            String strBxHsbmSql = "";
            if (lsGzcb.size() > 0) {
                BigDecimal bdFkjehj = new BigDecimal("0.00");
                BigDecimal bdBxjehj = new BigDecimal("0.00");
                String oldFrdw = "";
                String oldSsyf = "";
                String strTmpUser = "";
                BO boFkbxM = new BO();
                BO boFks = new BO();
                BO boBxs = new BO();
                List<BO> lsFks = new ArrayList<BO>();
                List<BO> lsBxs = new ArrayList<BO>();
                List<BO> lsYgwl = new ArrayList<BO>();

                BigDecimal bdGzDb = new BigDecimal("0.00"); // 大病
                BigDecimal bdGzYl = new BigDecimal("0.00"); // 养老
                BigDecimal bdGzSy = new BigDecimal("0.00"); // 失业
                BigDecimal bdGzQt = new BigDecimal("0.00"); // 其他保险
                BigDecimal bdGzGjj = new BigDecimal("0.00"); // 公积金
                BigDecimal bdGzSds = new BigDecimal("0.00"); // 个人所得税
                BigDecimal bdGzYgwl = new BigDecimal("0.00"); // 其他扣款（包括未领工资、其他应收员工及其他扣款等）
                BigDecimal bdGzSf = new BigDecimal("0.00"); // 实发工资
                BigDecimal bdTznYg = new BigDecimal("0.00"); // 本年度实发工资
                BigDecimal bdYznYg = new BigDecimal("0.00"); // 以前年度实发工资
                BigDecimal bdTznJj = new BigDecimal("0.00"); // 年终奖
                BigDecimal bdYznJj = new BigDecimal("0.00"); // 年终奖

                for (RowMap rmGzcb : lsGzcb) {
                    if (UtilString.isEmpty(oldFrdw) || oldFrdw.equals(rmGzcb.get("GZCB_FLD1"))) {
                        // 实发工资
                        String strGzSf = "0.00";
                        int iYear = UtilDate.getYear(new Date());
                        String strMm = UtilDate.monthFormat(new Date());
                        if ("01".equals(strMm)) {
                            iYear = iYear - 1;
                        }
                        int iSsnd = rmGzcb.getInt("GZCB_FLD26"); // 所属年度
                        if (iYear == iSsnd) {
                            /* 报销冲账明细 */

                            // 应发工资
                            BigDecimal bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD9"))) {
                                bdTmpbx = new BigDecimal(rmGzcb.getString("GZCB_FLD9"));
                                boBxs = new BO();
                                if ("工资".equals(rmGzcb.getString("GZCB_FLD28"))) {
                                    boBxs.set("FZLRMXXM", "工资"); // 业务类型
                                    boBxs.set("FZLRMXXM_PK", "LC3201"); // 业务类型PK
                                } else {
                                    boBxs.set("FZLRMXXM", "年终奖"); // 业务类型
                                    boBxs.set("FZLRMXXM_PK", "LC3202"); // 业务类型PK
                                }
                                boBxs.set("XMMC", "无"); // 项目名称
                                boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                boBxs.set("BXMXJE", rmGzcb.getString("GZCB_FLD9")); // 明细金额

                                strHsbm = rmGzcb.getString("GZCB_FLD3");
                                strBxHsbmSql = "select BM.UNIFIED_CD from BO_TJ_TJFRDW_DA DW,BO_TJ_TJFRBM_DA BM "
                                        + " where DW.UNIFIED_CD=BM.PK_ORG and DW.DEPARTMENTNAME='"
                                        + rmGzcb.get("GZCB_FLD1")
                                        + "' and BM.DEPARTMENTNAME='"
                                        + strHsbm
                                        + "' group by BM.UNIFIED_CD";
                                strHsbmPk = DBSql.getString(strBxHsbmSql);

                                boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                                boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK

                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }


                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD20"))) {
                                strGzSf = rmGzcb.getString("GZCB_FLD20");
                                if ("工资".equals(rmGzcb.getString("GZCB_FLD28"))) {
                                    bdTznYg = bdTznYg.add(new BigDecimal(strGzSf));
                                } else {
                                    bdTznJj = bdTznJj.add(new BigDecimal(strGzSf));
                                }
                                bdFkjehj = bdFkjehj.add(new BigDecimal(strGzSf));
                            }
                        } else {
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD20"))) {
                                strGzSf = rmGzcb.getString("GZCB_FLD20");
                                if ("工资".equals(rmGzcb.getString("GZCB_FLD28"))) {
                                    bdYznYg = bdYznYg.add(new BigDecimal(strGzSf));
                                } else {
                                    bdYznJj = bdYznJj.add(new BigDecimal(strGzSf));
                                }
                                bdFkjehj = bdFkjehj.add(new BigDecimal(strGzSf));
                            }

                        }

                        // 大病
                        String strGzDb = "0.00";
                        if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD10"))) {
                            strGzDb = rmGzcb.getString("GZCB_FLD10");
                        }
                        bdGzDb = bdGzDb.add(new BigDecimal(strGzDb));
                        // 养老
                        String strGzYl = "0.00";
                        if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD11"))) {
                            strGzYl = rmGzcb.getString("GZCB_FLD11");
                        }
                        bdGzYl = bdGzYl.add(new BigDecimal(strGzYl));
                        // 失业
                        String strGzSy = "0.00";
                        if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD12"))) {
                            strGzSy = rmGzcb.getString("GZCB_FLD12");
                        }
                        bdGzSy = bdGzSy.add(new BigDecimal(strGzSy));
                        // 其他保险
                        String strGzQt = "0.00";
                        if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD13"))) {
                            strGzQt = rmGzcb.getString("GZCB_FLD13");
                        }
                        bdGzQt = bdGzQt.add(new BigDecimal(strGzQt));
                        // 公积金
                        String strGzGjj = "0.00";
                        if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD14"))) {
                            strGzGjj = rmGzcb.getString("GZCB_FLD14");
                        }
                        bdGzGjj = bdGzGjj.add(new BigDecimal(strGzGjj));
                        // 个人所得税
                        String strGzSds = "0.00";
                        if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD17"))) {
                            strGzSds = rmGzcb.getString("GZCB_FLD17");
                        }
                        bdGzSds = bdGzSds.add(new BigDecimal(strGzSds));
                        // 其他扣款（包括未领工资、其他应收员工及其他扣款等）
                        String strGzYgwl = "0.00";
                        if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD19"))) {
                            strGzYgwl = rmGzcb.getString("GZCB_FLD19");
                        }
                        bdGzYgwl = bdGzYgwl.add(new BigDecimal(strGzYgwl));

                        if (UtilString.isEmpty(oldFrdw)) {
                            oldFrdw = rmGzcb.getString("GZCB_FLD1");
                            oldSsyf = rmGzcb.getString("GZCB_FLD5");
                            strBm = rmGzcb.getString("GZCB_FLD27");
                            /* 付款业务主表 */
                            boFkbxM = new BO();
                            boFkbxM.set("JBR", rmGzcb.getString("CREATEUSER")); // 经办人
                            // 经办人部门
                            String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='"
                                    + rmGzcb.getString("CREATEUSER") + "'";
                            String strDeptId = DBSql.getString(strDeptSql);
                            String strPathName = SDK.getRuleAPI()
                                    .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                            boFkbxM.set("JBRBM", strPathName);
                            if(bdFkjehj.compareTo(BigDecimal.ZERO)==0){
                                boFkbxM.set("JSFS", "冲销"); // 结算方式
                            }else{
                                boFkbxM.set("JSFS", rmGzcb.getString("GZCB_FLD21")); // 结算方式
                            }

                            //获取合同单号
                            String HTDH=rmGzcb.getString("GZCB_FLD23");
                            //单号为空：人力成本
//                            if(HTDH==null||HTDH.isEmpty()){
                            String  DJBH=	SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
//                            boFkbxM.set("HTDH", DJBH); // 合同单号
                            boFkbxM.set("DJBH", DJBH);                            // 合同信息
//                            }else{
//                            //单号不为空走原本的逻辑
//                            String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                    + rmGzcb.getString("GZCB_FLD23") + "'";
//                            RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
////                            boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                            boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
//                            }
                            boFkbxM.set("SKDW", rmGzcb.getString("GZCB_FLD22")); // 收款单位
                            String strGysSql = "select UNIFIED_CD,GYSACCTNO from BO_TJ_GYS_DA where GYSNM='"
                                    + rmGzcb.getString("GZCB_FLD22") + "'";
                            RowMap rmGys = DBSql.getMap(strGysSql, new Object[]{});
                            boFkbxM.set("SKDW_PK", rmGys.getString("UNIFIED_CD")); // 收款单位PK
                            boFkbxM.set("SKYGZH", rmGys.getString("GYSACCTNO")); // 银行账号
                            if("工资奖金代发户".equals(boFkbxM.getString("SKDW"))){
                                boFkbxM.set("SKDWZH", "GZJJDFH"); // 银行账号
                            }
                            boFkbxM.set("FKDW", rmGzcb.getString("GZCB_FLD1")); // 付款单位
                            String strFrSql = "select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                                    + rmGzcb.getString("GZCB_FLD1") + "'";
                            String strFkdwPk = DBSql.getString(strFrSql);
                            boFkbxM.set("FKDW_PK", strFkdwPk); // 付款单位PK
                            if(bdFkjehj.compareTo(BigDecimal.ZERO)==0){
                                boFkbxM.set("FKTYPE", null); // 付款类型
                            }else{
                                boFkbxM.set("FKTYPE", "1"); // 付款类型
                            }
                            if(bdBxjehj.compareTo(BigDecimal.ZERO)==0){
                                boFkbxM.set("YFTYPE", null); // 报销类型
                            }else{
                                boFkbxM.set("YFTYPE", "1"); // 报销类型
                            }

                            boFkbxM.set("FKSY", "工资"); // 银行摘要
                            strTmpUser = rmGzcb.getString("CREATEUSER");
                        }
                    } else if (!oldFrdw.equals(rmGzcb.get("GZCB_FLD1"))) {
                        /* 报销冲账明细 */
                        strBxHsbmSql = "select BM.UNIFIED_CD,BM.DEPARTMENTNAME from BO_TJ_TJFRDW_DA DW,BO_TJ_TJFRBM_DA BM "
                                + " where DW.UNIFIED_CD=BM.PK_ORG and DW.DEPARTMENTNAME='"
                                + oldFrdw
                                + "' and BM.UNIFIED_CD like '%_ZHB999' group by BM.UNIFIED_CD,BM.DEPARTMENTNAME ";
                        RowMap rmBxHsbm = DBSql.getMap(strBxHsbmSql, new Object[]{});
                        // 大病
                        if (bdGzDb.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人医疗保险"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "SZ0411"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", bdGzDb.multiply(bdToFs)); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.subtract(bdGzDb);
                        }

                        // 养老
                        if (bdGzYl.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人养老保险"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "SZ0410"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", bdGzYl.multiply(bdToFs)); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.subtract(bdGzYl);
                        }

                        // 失业
                        if (bdGzSy.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人失业保险"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "SZ0412"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", bdGzSy.multiply(bdToFs)); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.subtract(bdGzSy);
                        }

                        // 其他保险
                        if (bdGzQt.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人其他社保"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "SZ0413"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", bdGzQt.multiply(bdToFs)); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.subtract(bdGzQt);
                        }

                        // 公积金
                        if (bdGzGjj.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人公积金"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "SZ0414"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", bdGzGjj.multiply(bdToFs)); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.subtract(bdGzGjj);
                        }

                        // 个人所得税
                        if (bdGzSds.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-工资个人所得税"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "SZ0415"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", bdGzSds.multiply(bdToFs)); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.subtract(bdGzSds);
                        }

                        // 其他扣款
                        if (bdGzYgwl.compareTo(bdZero) !=0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "员工往来-备用金"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "SZ0401"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", bdGzYgwl.multiply(bdToFs)); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.subtract(bdGzYgwl);

                            /* 社保员工往来(BO_TJ_GZCB_YGWL) */
                            String strYgwlSql = "select BINDID,YGWL_FLD1,YGWL_FLD2,YGWL_FLD3,YGWL_FLD4,YGWL_FLD5 "
                                    + " from BO_TJ_GZCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                                    + strUid + "' and YGWL_FLD1='" + oldFrdw
                                    + "' and YGWL_FLD2='" + oldSsyf + "'";
                            List<RowMap> lsYgwlData = DBSql.getMaps(strYgwlSql, new Object[]{});
                            if (lsYgwlData.size() > 0) {
                                for (RowMap rmYgwl : lsYgwlData) {
                                    BO boYgwl = new BO();
                                    String strYgwlFld5 = "0.00";
                                    if (!UtilString.isEmpty(rmYgwl.get("YGWL_FLD5"))) {
                                        strYgwlFld5 = rmYgwl.getString("YGWL_FLD5");
                                    }
                                    BigDecimal bdYgwlMx = new BigDecimal(strYgwlFld5);
                                    boYgwl.set("YGBH", rmYgwl.getString("YGWL_FLD3")); // 员工编号
                                    boYgwl.set("YGXM", rmYgwl.getString("YGWL_FLD4")); // 员工姓名
                                    boYgwl.set("MXJE", bdYgwlMx.multiply(bdToFs)); // 明细金额
                                    String strYgSql = "select EXT4 from ORGUSER where USERNO='"
                                            + rmYgwl.getString("YGWL_FLD3") + "'";
                                    String strSfzNo = DBSql.getString(strYgSql);
                                    boYgwl.set("SFZCD", strSfzNo); // 身份证号码
                                    lsYgwl.add(boYgwl);
                                    strYgwlDatas = strYgwlDatas + rmYgwl.getString("BINDID");
                                    strYgwlDatas = strYgwlDatas + ",";
                                }
                            }
                        }

                        /* 付款明细 */
                        if (bdTznYg.compareTo(bdZero) > 0) {
                            boFks = new BO();
                            boFks.set("FKYT", "发放工资"); // 用途
                            boFks.set("XMMC", "无"); // 项目名称
                            boFks.set("FKMXJE", bdTznYg); // 明细金额
                            boFks.set("FKYT_PK", "YT-LC3201-01"); // 用途PK
                            boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boFks.set("XJLMXXM", "工资"); // 业务类型
                            boFks.set("XJLMXXM_PK", "LC3201"); // 业务类型PK
                            lsFks.add(boFks);
                        }
                        if (bdYznYg.compareTo(bdZero) > 0) {
                            boFks = new BO();
                            boFks.set("FKYT", "发放工资"); // 用途
                            boFks.set("XMMC", "无"); // 项目名称
                            boFks.set("FKMXJE", bdYznYg); // 明细金额
                            boFks.set("FKYT_PK", "YT-LC3201-01"); // 用途PK
                            boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boFks.set("XJLMXXM", "工资"); // 业务类型
                            boFks.set("XJLMXXM_PK", "LC3201"); // 业务类型PK
                            lsFks.add(boFks);
                        }
                        if (bdTznJj.compareTo(bdZero) > 0) {
                            boFks = new BO();
                            boFks.set("FKYT", "发放工资"); // 用途
                            boFks.set("XMMC", "无"); // 项目名称
                            boFks.set("FKMXJE", bdTznJj); // 明细金额
                            boFks.set("FKYT_PK", "YT-LC3201-01"); // 用途PK
                            boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boFks.set("XJLMXXM", "年终奖"); // 业务类型
                            boFks.set("XJLMXXM_PK", "LC3202"); // 业务类型PK
                            lsFks.add(boFks);
                        }
                        if (bdYznJj.compareTo(bdZero) > 0) {
                            boFks = new BO();
                            boFks.set("FKYT", "发放工资"); // 用途
                            boFks.set("XMMC", "无"); // 项目名称
                            boFks.set("FKMXJE", bdYznJj); // 明细金额
                            boFks.set("FKYT_PK", "YT-LC3201-01"); // 用途PK
                            boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boFks.set("XJLMXXM", "年终奖"); // 业务类型
                            boFks.set("XJLMXXM_PK", "LC3202"); // 业务类型PK
                            lsFks.add(boFks);
                        }

                        if (boFkbxM != null) {
                            String title = "工资报销批量制单-" + oldFrdw;
                            String strJzbmId = "";
                            ProcessInstance processInstance = null;
                            if (UtilString.isEmpty(strBm)) {
                                processInstance = SDK.getProcessAPI().createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", strUid, title);
                            } else {
                                strJzbmId = fyglUtil.getJzbmidByBmqlj(strBm, strUid);
                                processInstance = SDK.getProcessAPI()
                                        .createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", strUid, strJzbmId, null, title, null);
                            }
                            TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks()
                                    .get(0);
                            SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                            SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                            boFkbxM.set("FKJEHJ", bdFkjehj); // 付款金额合计
                            boFkbxM.set("BXJEHJ", bdBxjehj); // 报销金额合计
                            SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", boFkbxM, processInstance, uc);

                            if (lsFks.size() > 0) {
                                SDK.getBOAPI().create("BO_TJ_YC_FK_S", lsFks, processInstance, uc);
                            }

                            if (lsBxs.size() > 0) {
                                SDK.getBOAPI().create("BO_TJ_YC_BX_S", lsBxs, processInstance, uc);
                            }
                            // 工资成本表是否制单状态更新
                            String strUpdMSql = "update BO_TJ_GZCB set GZCB_FLD24=1 where GZCB_FLD24=0 and CREATEUSER='"
                                    + strUid + "' and GZCB_FLD1='"
                                    + oldFrdw + "'";
                            DBSql.update(strUpdMSql);
                            if (lsYgwl.size() > 0) {
                                // 社保员工往来
                                SDK.getBOAPI().create("BO_TJ_YGWLMX", lsYgwl, processInstance, uc);
                                // 工资员工往来表是否制单状态更新
                                String strUpdDSql = "update BO_TJ_GZCB_YGWL set YGWL_FLD6=1 where YGWL_FLD6=0 and CREATEUSER='" + strUid + "' and YGWL_FLD1='"
                                        + oldFrdw + "'";
                                DBSql.update(strUpdDSql);
                            }
                            SDK.getTaskAPI().completeTask(taskInst.getId(), strTmpUser);
                        }
                        bdFkjehj = new BigDecimal("0.00");
                        bdBxjehj = new BigDecimal("0.00");
                        bdGzDb = new BigDecimal("0.00"); // 大病
                        bdGzYl = new BigDecimal("0.00"); // 养老
                        bdGzSy = new BigDecimal("0.00"); // 失业
                        bdGzQt = new BigDecimal("0.00"); // 其他保险
                        bdGzGjj = new BigDecimal("0.00"); // 公积金
                        bdGzSds = new BigDecimal("0.00"); // 个人所得税
                        bdGzYgwl = new BigDecimal("0.00"); // 其他扣款（包括未领工资、其他应收员工及其他扣款等）
                        bdGzSf = new BigDecimal("0.00"); // 实发工资
                        bdTznYg = new BigDecimal("0.00"); // 本年度实发工资
                        bdYznYg = new BigDecimal("0.00"); // 以前年度实发工资
                        bdTznJj = new BigDecimal("0.00"); // 年终奖
                        bdYznJj = new BigDecimal("0.00"); // 年终奖
                        oldFrdw = rmGzcb.getString("GZCB_FLD1");
                        oldSsyf = rmGzcb.getString("GZCB_FLD5");

                        boFkbxM = new BO();
                        lsFks = new ArrayList<BO>();
                        lsBxs = new ArrayList<BO>();
                        lsYgwl = new ArrayList<BO>();

                        String strYgwlJySql = "SELECT NVL(SUM(GZCB_FLD19),0) AS YGWL FROM BO_TJ_GZCB WHERE GZCB_FLD24=0 and CREATEUSER='"
                                + strUid + "' AND GZCB_FLD1='"
                                + rmGzcb.getString("GZCB_FLD1") + "'";
                        Double dYgwlJy = DBSql.getDouble(strYgwlJySql, "YGWL");
                        if (dYgwlJy > 0) {
                            String strYgSql = "SELECT COUNT(YGWL_FLD1) AS YGWL_CNT from BO_TJ_GZCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                                    + strUid + "' and YGWL_FLD1='"
                                    + rmGzcb.getString("GZCB_FLD1") + "' and YGWL_FLD2='" + rmGzcb.getString("GZCB_FLD5") + "'";
                            int iCzCnt = DBSql.getInt(strYgSql, "YGWL_CNT");
                            if (iCzCnt == 0) {
                                String strMsg = rmGzcb.getString("GZCB_FLD1") + "的员工往来数据未导入，导入后再制单";
                                throw new BPMNError("gzcbPlzd", strMsg);
                            }
                        }
                        int iYear = UtilDate.getYear(new Date());
                        String strMm = UtilDate.monthFormat(new Date());
                        if ("01".equals(strMm)) {
                            iYear = iYear - 1;
                        }
                        int iSsnd = rmGzcb.getInt("GZCB_FLD26"); // 所属年度
                        // 实发工资
                        String strGzSf = "0.00";
                        if (iYear == iSsnd) {
                            /* 报销冲账明细 */
                            String strXmmSql = "select XM_LV3_NM,XM_LV3_PK from BO_TJ_JTXM_DA where XM_LV1_NM='"
                                    + rmGzcb.getString("GZCB_FLD4") + "' and XM_LV2_NM='" + rmGzcb.getString("GZCB_FLD2")
                                    + "' and XM_LV3_NM='" + rmGzcb.getString("GZCB_FLD3") + "'";
                            RowMap rmXmm = DBSql.getMap(strXmmSql, new Object[]{});

                            // 应发工资
                            BigDecimal bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD9"))) {
                                bdTmpbx = new BigDecimal(rmGzcb.getString("GZCB_FLD9"));
                                boBxs = new BO();
//                                boBxs.set("FZLRMXXM", "工资"); // 业务类型
//                                boBxs.set("FZLRMXXM_PK", "LC3201"); // 业务类型PK
                                if ("工资".equals(rmGzcb.getString("GZCB_FLD28"))) {
                                    boBxs.set("FZLRMXXM", "工资"); // 业务类型
                                    boBxs.set("FZLRMXXM_PK", "LC3201"); // 业务类型PK
                                } else {
                                    boBxs.set("FZLRMXXM", "年终奖"); // 业务类型
                                    boBxs.set("FZLRMXXM_PK", "LC3202"); // 业务类型PK
                                }
                                boBxs.set("XMMC", "无"); // 项目名称
                                boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                boBxs.set("BXMXJE", rmGzcb.getString("GZCB_FLD9")); // 明细金额

                                strHsbm = rmGzcb.getString("GZCB_FLD3");
                                strBxHsbmSql = "select BM.UNIFIED_CD from BO_TJ_TJFRDW_DA DW,BO_TJ_TJFRBM_DA BM "
                                        + " where DW.UNIFIED_CD=BM.PK_ORG and DW.DEPARTMENTNAME='"
                                        + rmGzcb.get("GZCB_FLD1")
                                        + "' and BM.DEPARTMENTNAME='"
                                        + strHsbm
                                        + "' group by BM.UNIFIED_CD";
                                strHsbmPk = DBSql.getString(strBxHsbmSql);

                                boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                                boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK

                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }


                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD20"))) {
                                strGzSf = rmGzcb.getString("GZCB_FLD20");
                                if ("工资".equals(rmGzcb.getString("GZCB_FLD28"))) {
                                    bdTznYg = bdTznYg.add(new BigDecimal(strGzSf));
                                } else {
                                    bdTznJj = bdTznJj.add(new BigDecimal(strGzSf));
                                }
                                bdFkjehj = bdFkjehj.add(new BigDecimal(strGzSf));
                            }
                        } else {
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD20"))) {
                                strGzSf = rmGzcb.getString("GZCB_FLD20");
                                if ("工资".equals(rmGzcb.getString("GZCB_FLD28"))) {
                                    bdYznYg = bdYznYg.add(new BigDecimal(strGzSf));
                                } else {
                                    bdYznJj = bdYznJj.add(new BigDecimal(strGzSf));
                                }
                                bdFkjehj = bdFkjehj.add(new BigDecimal(strGzSf));
                            }

                        }

                        // 大病
                        String strGzDb = "0.00";
                        if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD10"))) {
                            strGzDb = rmGzcb.getString("GZCB_FLD10");
                        }
                        bdGzDb = bdGzDb.add(new BigDecimal(strGzDb));
                        // 养老
                        String strGzYl = "0.00";
                        if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD11"))) {
                            strGzYl = rmGzcb.getString("GZCB_FLD11");
                        }
                        bdGzYl = bdGzYl.add(new BigDecimal(strGzYl));
                        // 失业
                        String strGzSy = "0.00";
                        if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD12"))) {
                            strGzSy = rmGzcb.getString("GZCB_FLD12");
                        }
                        bdGzSy = bdGzSy.add(new BigDecimal(strGzSy));
                        // 其他保险
                        String strGzQt = "0.00";
                        if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD13"))) {
                            strGzQt = rmGzcb.getString("GZCB_FLD13");
                        }
                        bdGzQt = bdGzQt.add(new BigDecimal(strGzQt));
                        // 公积金
                        String strGzGjj = "0.00";
                        if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD14"))) {
                            strGzGjj = rmGzcb.getString("GZCB_FLD14");
                        }
                        bdGzGjj = bdGzGjj.add(new BigDecimal(strGzGjj));
                        // 个人所得税
                        String strGzSds = "0.00";
                        if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD17"))) {
                            strGzSds = rmGzcb.getString("GZCB_FLD17");
                        }
                        bdGzSds = bdGzSds.add(new BigDecimal(strGzSds));
                        // 其他扣款（包括未领工资、其他应收员工及其他扣款等）
                        String strGzYgwl = "0.00";
                        if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD19"))) {
                            strGzYgwl = rmGzcb.getString("GZCB_FLD19");
                        }
                        bdGzYgwl = bdGzYgwl.add(new BigDecimal(strGzYgwl));

                        /* 付款业务主表 */
                        strBm = rmGzcb.getString("GZCB_FLD27");
                        boFkbxM.set("JBR", rmGzcb.getString("CREATEUSER")); // 经办人
                        // 经办人部门
                        String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='"
                                + rmGzcb.getString("CREATEUSER") + "'";
                        String strDeptId = DBSql.getString(strDeptSql);
                        String strPathName = SDK.getRuleAPI()
                                .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                        boFkbxM.set("JBRBM", strPathName);
                        if(bdFkjehj.compareTo(BigDecimal.ZERO)==0){
                            boFkbxM.set("JSFS", "冲销"); // 结算方式
                        }else{
                            boFkbxM.set("JSFS", rmGzcb.getString("GZCB_FLD21")); // 结算方式
                        }
                        String HTDH=rmGzcb.getString("GZCB_FLD23");
                        if(HTDH==null||HTDH.isEmpty()){
                            String  DJBH=	SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
//                            boFkbxM.set("HTDH", DJBH); // 合同单号
                            boFkbxM.set("DJBH", DJBH);
                        }else{
//                             boFkbxM.set("HTDH", rmGzcb.getString("GZCB_FLD23")); // 合同单号
                            // 合同信息
                            String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
                                    + rmGzcb.getString("GZCB_FLD23") + "'";
                            RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
//                             boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
                            boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
                        }
                        boFkbxM.set("SKDW", rmGzcb.getString("GZCB_FLD22")); // 收款单位
                        String strGysSql = "select UNIFIED_CD,GYSACCTNO from BO_TJ_GYS_DA where GYSNM='"
                                + rmGzcb.getString("GZCB_FLD22") + "'";
                        RowMap rmGys = DBSql.getMap(strGysSql, new Object[]{});
                        boFkbxM.set("SKDW_PK", rmGys.getString("UNIFIED_CD")); // 收款单位PK
                        boFkbxM.set("SKYGZH", rmGys.getString("GYSACCTNO")); // 银行账号
                        if("工资奖金代发户".equals(boFkbxM.getString("SKDW"))){
                            boFkbxM.set("SKDWZH", "GZJJDFH"); // 银行账号
                        }
                        boFkbxM.set("FKDW", rmGzcb.getString("GZCB_FLD1")); // 付款单位
                        String strFrSql = "select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                                + rmGzcb.getString("GZCB_FLD1") + "'";
                        String strFkdwPk = DBSql.getString(strFrSql);
                        boFkbxM.set("FKDW_PK", strFkdwPk); // 付款单位PK
                        if(bdFkjehj.compareTo(BigDecimal.ZERO)==0){
                            boFkbxM.set("FKTYPE", null); // 付款类型
                        }else{
                            boFkbxM.set("FKTYPE", "1"); // 付款类型
                        }

                        if(bdBxjehj.compareTo(BigDecimal.ZERO)==0){
                            boFkbxM.set("YFTYPE", null); // 报销类型
                        }else{
                            boFkbxM.set("YFTYPE", "1"); // 报销类型
                        }
//                        String strHsbmSql = "select UNIFIED_CD,DEPARTMENTNAME from BO_TJ_TJFRBM_DA where INSTR(UNIFIED_CD,'ZHB999')>0 and PK_ORG='"
//                                + strFkdwPk + "' and ROWNUM=1";
//                        RowMap rmHsbm = DBSql.getMap(strHsbmSql, new Object[]{});
//                        boFkbxM.set("HSBM", rmHsbm.getString("DEPARTMENTNAME")); // 核算部门
//                        boFkbxM.set("HSBM_PK", rmHsbm.getString("UNIFIED_CD")); // 核算部门PK
                        boFkbxM.set("FKSY", "工资"); // 银行摘要
                        strTmpUser = rmGzcb.getString("CREATEUSER");
                    }
                    lsZbDatas.add(rmGzcb.getString("BINDID"));
                }

                /** 补写 **/
                /* 报销冲账明细 */
                strBxHsbmSql = "select BM.UNIFIED_CD,BM.DEPARTMENTNAME from BO_TJ_TJFRDW_DA DW,BO_TJ_TJFRBM_DA BM "
                        + " where DW.UNIFIED_CD=BM.PK_ORG and DW.DEPARTMENTNAME='"
                        + oldFrdw
                        + "' and BM.UNIFIED_CD like '%_ZHB999' group by BM.UNIFIED_CD,BM.DEPARTMENTNAME ";
                RowMap rmBxHsbm = DBSql.getMap(strBxHsbmSql, new Object[]{});
                // 大病
                if (bdGzDb.compareTo(bdZero) > 0) {
                    boBxs = new BO();
                    boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人医疗保险"); // 业务类型
                    boBxs.set("FZLRMXXM_PK", "SZ0411"); // 业务类型PK
                    boBxs.set("XMMC", "无"); // 项目名称
                    boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    boBxs.set("BXMXJE", bdGzDb.multiply(bdToFs)); // 明细金额
                    boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                    boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                    lsBxs.add(boBxs);
                    bdBxjehj = bdBxjehj.subtract(bdGzDb);
                }

                // 养老
                if (bdGzYl.compareTo(bdZero) > 0) {
                    boBxs = new BO();
                    boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人养老保险"); // 业务类型
                    boBxs.set("FZLRMXXM_PK", "SZ0410"); // 业务类型PK
                    boBxs.set("XMMC", "无"); // 项目名称
                    boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    boBxs.set("BXMXJE", bdGzYl.multiply(bdToFs)); // 明细金额
                    boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                    boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                    lsBxs.add(boBxs);
                    bdBxjehj = bdBxjehj.subtract(bdGzYl);
                }

                // 失业
                if (bdGzSy.compareTo(bdZero) > 0) {
                    boBxs = new BO();
                    boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人失业保险"); // 业务类型
                    boBxs.set("FZLRMXXM_PK", "SZ0412"); // 业务类型PK
                    boBxs.set("XMMC", "无"); // 项目名称
                    boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    boBxs.set("BXMXJE", bdGzSy.multiply(bdToFs)); // 明细金额
                    boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                    boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                    lsBxs.add(boBxs);
                    bdBxjehj = bdBxjehj.subtract(bdGzSy);
                }

                // 其他保险
                if (bdGzQt.compareTo(bdZero) > 0) {
                    boBxs = new BO();
                    boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人其他社保"); // 业务类型
                    boBxs.set("FZLRMXXM_PK", "SZ0413"); // 业务类型PK
                    boBxs.set("XMMC", "无"); // 项目名称
                    boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    boBxs.set("BXMXJE", bdGzQt.multiply(bdToFs)); // 明细金额
                    boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                    boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                    lsBxs.add(boBxs);
                    bdBxjehj = bdBxjehj.subtract(bdGzQt);
                }

                // 公积金
                if (bdGzGjj.compareTo(bdZero) > 0) {
                    boBxs = new BO();
                    boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人公积金"); // 业务类型
                    boBxs.set("FZLRMXXM_PK", "SZ0414"); // 业务类型PK
                    boBxs.set("XMMC", "无"); // 项目名称
                    boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    boBxs.set("BXMXJE", bdGzGjj.multiply(bdToFs)); // 明细金额
                    boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                    boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                    lsBxs.add(boBxs);
                    bdBxjehj = bdBxjehj.subtract(bdGzGjj);
                }

                // 个人所得税
                if (bdGzSds.compareTo(bdZero) > 0) {
                    boBxs = new BO();
                    boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-工资个人所得税"); // 业务类型
                    boBxs.set("FZLRMXXM_PK", "SZ0415"); // 业务类型PK
                    boBxs.set("XMMC", "无"); // 项目名称
                    boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    boBxs.set("BXMXJE", bdGzSds.multiply(bdToFs)); // 明细金额
                    boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                    boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                    lsBxs.add(boBxs);
                    bdBxjehj = bdBxjehj.subtract(bdGzSds);
                }

                // 其他扣款
                if (bdGzYgwl.compareTo(bdZero) !=0) {
                    boBxs = new BO();
                    boBxs.set("FZLRMXXM", "员工往来"); // 业务类型
                    boBxs.set("FZLRMXXM_PK", "LC040514"); // 业务类型PK
                    boBxs.set("XMMC", "无"); // 项目名称
                    boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    boBxs.set("BXMXJE", bdGzYgwl.multiply(bdToFs)); // 明细金额
                    boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                    boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                    lsBxs.add(boBxs);
                    bdBxjehj = bdBxjehj.subtract(bdGzYgwl);

                    /* 社保员工往来(BO_TJ_GZCB_YGWL) */
                    String strYgwlSql = "select BINDID,YGWL_FLD1,YGWL_FLD2,YGWL_FLD3,YGWL_FLD4,YGWL_FLD5 "
                            + " from BO_TJ_GZCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                            + strUid + "' and YGWL_FLD1='" + oldFrdw
                            + "' and YGWL_FLD2='" + oldSsyf + "'";
                    List<RowMap> lsYgwlData = DBSql.getMaps(strYgwlSql, new Object[]{});
                    if (lsYgwlData.size() > 0) {
                        for (RowMap rmYgwl : lsYgwlData) {
                            BO boYgwl = new BO();
                            String strYgwlFld5 = "0.00";
                            if (!UtilString.isEmpty(rmYgwl.get("YGWL_FLD5"))) {
                                strYgwlFld5 = rmYgwl.getString("YGWL_FLD5");
                            }
                            BigDecimal bdYgwlMx = new BigDecimal(strYgwlFld5);
                            boYgwl.set("YGBH", rmYgwl.getString("YGWL_FLD3")); // 员工编号
                            boYgwl.set("YGXM", rmYgwl.getString("YGWL_FLD4")); // 员工姓名
                            boYgwl.set("MXJE", bdYgwlMx.multiply(bdToFs)); // 明细金额
                            String strYgSql = "select EXT4 from ORGUSER where USERNO='"
                                    + rmYgwl.getString("YGWL_FLD3") + "'";
                            String strSfzNo = DBSql.getString(strYgSql);
                            boYgwl.set("SFZCD", strSfzNo); // 身份证号码
                            lsYgwl.add(boYgwl);
                            strYgwlDatas = strYgwlDatas + rmYgwl.getString("BINDID");
                            strYgwlDatas = strYgwlDatas + ",";
                        }
                    }
                }

                /* 付款明细 */
                if (bdTznYg.compareTo(bdZero) > 0) {
                    boFks = new BO();
                    boFks.set("FKYT", "发放工资"); // 用途
                    boFks.set("XMMC", "无"); // 项目名称
                    boFks.set("FKMXJE", bdTznYg); // 明细金额
                    boFks.set("FKYT_PK", "YT-LC3201-01"); // 用途PK
                    boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    boFks.set("XJLMXXM", "工资"); // 业务类型
                    boFks.set("XJLMXXM_PK", "LC3201"); // 业务类型PK
                    lsFks.add(boFks);
                }
                if (bdYznYg.compareTo(bdZero) > 0) {
                    boFks = new BO();
                    boFks.set("FKYT", "发放工资"); // 用途
                    boFks.set("XMMC", "无"); // 项目名称
                    boFks.set("FKMXJE", bdYznYg); // 明细金额
                    boFks.set("FKYT_PK", "YT-LC3201-01"); // 用途PK
                    boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    boFks.set("XJLMXXM", "工资"); // 业务类型
                    boFks.set("XJLMXXM_PK", "LC3201"); // 业务类型PK
                    lsFks.add(boFks);
                }
                if (bdTznJj.compareTo(bdZero) > 0) {
                    boFks = new BO();
                    boFks.set("FKYT", "发放工资"); // 用途
                    boFks.set("XMMC", "无"); // 项目名称
                    boFks.set("FKMXJE", bdTznJj); // 明细金额
                    boFks.set("FKYT_PK", "YT-LC3201-01"); // 用途PK
                    boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    boFks.set("XJLMXXM", "年终奖"); // 业务类型
                    boFks.set("XJLMXXM_PK", "LC3202"); // 业务类型PK
                    lsFks.add(boFks);
                }
                if (bdYznJj.compareTo(bdZero) > 0) {
                    boFks = new BO();
                    boFks.set("FKYT", "发放工资"); // 用途
                    boFks.set("XMMC", "无"); // 项目名称
                    boFks.set("FKMXJE", bdYznJj); // 明细金额
                    boFks.set("FKYT_PK", "YT-LC3201-01"); // 用途PK
                    boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    boFks.set("XJLMXXM", "年终奖"); // 业务类型
                    boFks.set("XJLMXXM_PK", "LC3202"); // 业务类型PK
                    lsFks.add(boFks);
                }

                if (boFkbxM != null) {
                    String title = "工资报销批量制单-" + oldFrdw;
                    String strJzbmId = "";
                    ProcessInstance processInstance = null;
                    if (UtilString.isEmpty(strBm)) {
                        processInstance = SDK.getProcessAPI().createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", strUid, title);
                    } else {
                        strJzbmId = fyglUtil.getJzbmidByBmqlj(strBm, strUid);
                        processInstance = SDK.getProcessAPI()
                                .createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", strUid, strJzbmId, null, title, null);
                    }
                    TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
                    SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                    SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                    boFkbxM.set("FKJEHJ", bdFkjehj); // 付款金额合计
                    boFkbxM.set("BXJEHJ", bdBxjehj); // 报销金额合计
                    SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", boFkbxM, processInstance, uc);

                    if (lsFks.size() > 0) {
                        SDK.getBOAPI().create("BO_TJ_YC_FK_S", lsFks, processInstance, uc);
                    }

                    if (lsBxs.size() > 0) {
                        SDK.getBOAPI().create("BO_TJ_YC_BX_S", lsBxs, processInstance, uc);
                    }

                    // 工资成本表是否制单状态更新
                    String strUpdMSql = "update BO_TJ_GZCB set GZCB_FLD24=1 where GZCB_FLD24=0 and CREATEUSER='"
                            + strUid + "' and GZCB_FLD1='"
                            + oldFrdw + "'";
                    DBSql.update(strUpdMSql);

                    if (lsYgwl.size() > 0) {
                        // 社保员工往来
                        SDK.getBOAPI().create("BO_TJ_YGWLMX", lsYgwl, processInstance, uc);
                        // 工资员工往来表是否制单状态更新
                        String strUpdDSql = "update BO_TJ_GZCB_YGWL set YGWL_FLD6=1 where YGWL_FLD6=0 and CREATEUSER='"
                                + strUid + "' and YGWL_FLD1='"
                                + oldFrdw + "'";
                        DBSql.update(strUpdDSql);
                    }
                    SDK.getTaskAPI().completeTask(taskInst.getId(), strTmpUser);
                }
            }
            if (lsZbDatas.size() > 0) {
                for (String strTmpBindid : lsZbDatas) {
                    // 将导入的数据迁移到台账表
                    SDK.getBOAPI().query("BO_TJ_GZCB").addQuery("BINDID=", strTmpBindid)
                            .copyTo("BO_TJ_GZCB_TZ", strTmpBindid).exec();
                    // 批量制单后，移除导入数据
                    SDK.getBOAPI().removeByBindId("BO_TJ_GZCB", strTmpBindid);
                }
            }
            if (strYgwlDatas.length() > 0) {
                strYgwlDatas = strYgwlDatas.substring(0, strYgwlDatas.length() - 1);
                String[] arrYgwlBindid = strYgwlDatas.split(",");
                for (String strYgwlTmdid : arrYgwlBindid) {
                    // 将导入的数据迁移到台账表
                    SDK.getBOAPI().query("BO_TJ_GZCB_YGWL").addQuery("BINDID=", strYgwlTmdid)
                            .copyTo("BO_TJ_GZCB_YGWL_TZ", strYgwlTmdid).exec();
                    SDK.getBOAPI().removeByBindId("BO_TJ_GZCB_YGWL", strYgwlTmdid);
                }
            }
            ro.ok("工资报销批量制单成功");
            ro.setData("");
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }

    /**
     * 社保报销批量制单
     *
     * @param uc
     * @param inParams
     * @return
     */
    @Mapping("com.tojoy.apps.fygl.fkyw.sbcbPlzd")
    public String sbcbPlzd(UserContext uc, String inParams) {
        ResponseObject ro = ResponseObject.newOkResponse();
        System.out.println("社保报销批量制单勾选:" + inParams);
        try {



            String dept=uc.getDepartmentModel().getPathNameI18NOfCache();
            String strUid = uc.getUID();
            String fkdw="SBCB_FLD1";
            String sql0="select "+fkdw+" from  BO_TJ_SBCB  where SBCB_FLD25=0 and CREATEUSER='" + strUid + "' ";
            String sql="";
            String ts="";

            String UNIFIED="DEPARTMENTNAME";
            System.out.println("com.tojoy.apps.fygl.fkyw.sbcbPlzd:"+dept);
            if(!dept.isEmpty()){
                if(dept.indexOf("企服总部")>-1||dept.indexOf("平台集团")>-1||dept.indexOf("网科集团")>-1){
                    sql="and "+fkdw+" in (select "+UNIFIED+"  from  BO_TJ_TJFRDW_DA  where JTNM <>'企服总部' and JTNM <>'平台集团'  and JTNM <>'网科集团' and  JTNM <>'开发集团' and JTNM <>'孵化集团'  )";
                    ts="为非上市法人单位";
                }else{
                    sql="and "+fkdw+" in (select "+UNIFIED+"  from  BO_TJ_TJFRDW_DA  where JTNM ='企服总部' or JTNM ='平台集团'  or JTNM ='网科集团'  or JTNM ='开发集团' or JTNM ='孵化集团' )";
                    ts="为上市法人单位";
                }
            }
            System.out.println("com.tojoy.apps.fygl.fkyw.sbcbPlzd_frdw:"+sql0+sql);
            //法人单位
            String  frdw= SDK.getRuleAPI().executeAtScript("@sqlSet("+sql0+sql+",|)");
            System.out.println("com.tojoy.apps.fygl.fkyw.sbcbPlzd_frdw:"+frdw);
            if(!frdw.isEmpty()){

                // DBSql.update("DELETE  FROM BO_TJ_GZCB WHERE  GZCB_FLD24=0 and CREATEUSER='" + strUid + "' ");
                ro.err("不允许发起非本组织制单！！！！");
                return ro.toString();
            }


            BigDecimal bdZero = new BigDecimal("0.00");
            BigDecimal bdToFs = new BigDecimal("-1");
            String strYgwlDatas = "";
            String strBm = "";
            List<String> lsZbDatas = new ArrayList<String>();
            /**员工往来数据是否导入校验**/
            String strYgwlCheckSql = "select SBCB_FLD1,SBCB_FLD5 from BO_TJ_SBCB where SBCB_FLD25=0 and SBCB_FLD17>0 and CREATEUSER='"
                    + strUid + "'";
            List<RowMap> lsCheckData = DBSql.getMaps(strYgwlCheckSql, new Object[]{});
            for (RowMap checkData : lsCheckData) {
                String strCkFld1 = checkData.getString("SBCB_FLD1");
                String strCkFld2 = checkData.getString("SBCB_FLD5");
                // 其他扣款大于0的情况下，获取工资员工往来数据
                String strYgSql = "SELECT COUNT(YGWL_FLD1) AS YGWL_CNT from BO_TJ_SBCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                        + strUid + "' and YGWL_FLD1='" + strCkFld1 + "' and YGWL_FLD2='" + strCkFld2 + "'";
                int iCzCnt = DBSql.getInt(strYgSql, "YGWL_CNT");
                if (iCzCnt == 0) {
                    String strMsg = strCkFld1 + "的员工往来数据未导入，导入后再制单";
                    ro.err(strMsg);
                    return ro.toString();
                }
            }
//            String[] arrInData = inParams.split(",");
//            List<String> lsIndata = new ArrayList<String>();
//            for (String strSlId : arrInData) {
//                lsIndata.add(strSlId);
//            }
//            String strCxtj = fyglUtil.getOracleSQLIn(lsIndata, lsIndata.size(), "BINDID");
            /** 社保成本 **/
            String strSql2 = "select BINDID,CREATEUSER,SBCB_FLD1,SBCB_FLD2,SBCB_FLD3,SBCB_FLD4,SBCB_FLD5,SBCB_FLD6,"
                    + "SBCB_FLD7,SBCB_FLD8,SBCB_FLD9,SBCB_FLD10,SBCB_FLD11,SBCB_FLD12,SBCB_FLD13,"
                    + "SBCB_FLD14,SBCB_FLD15,SBCB_FLD16,SBCB_FLD17,SBCB_FLD18,SBCB_FLD19,SBCB_FLD20,"
                    + "SBCB_FLD21,SBCB_FLD22,SBCB_FLD23,SBCB_FLD24,SBCB_FLD26 from BO_TJ_SBCB where SBCB_FLD25=0 and CREATEUSER='"
                    + strUid + "' ORDER BY SBCB_FLD1";
            System.out.println("社保报销批量制单SQL:" + strSql2);
            List<RowMap> lsSbcb = DBSql.getMaps(strSql2, new Object[]{});
            String strHsbm = "";
            String strHsbmPk = "";
            String strBxHsbmSql = "";
            if (lsSbcb.size() > 0) {
                BigDecimal bdFkjehj = new BigDecimal("0.00");
                BigDecimal bdBxjehj = new BigDecimal("0.00");
                String oldFrdw = "";
                String oldSsyf = "";
                String strTmpUser = "";
                BO boFkbxM = new BO();
                BO boFks = new BO();
                BO boBxs = new BO();
                List<BO> lsBxs = new ArrayList<BO>();
                List<BO> lsFks = new ArrayList<BO>();
                List<BO> lsYgwl = new ArrayList<BO>();

                BigDecimal bdSbYlgr = new BigDecimal("0.00"); // 养老个人
                BigDecimal bdSbSygr = new BigDecimal("0.00"); // 失业个人
                BigDecimal bdSbMtgr = new BigDecimal("0.00"); // 医疗个人
                BigDecimal bdSbQtgr = new BigDecimal("0.00"); // 其他保险个人
                BigDecimal bdSbQtys = new BigDecimal("0.00"); // 其他应收

                BigDecimal bdSbYldw = new BigDecimal("0.00"); // 养老单位
                BigDecimal bdSbSydw = new BigDecimal("0.00"); // 失业单位
                BigDecimal bdSbGsdw = new BigDecimal("0.00"); // 工伤保险
                BigDecimal bdSbMtdw = new BigDecimal("0.00"); // 医疗单位
                BigDecimal bdSbQtdw = new BigDecimal("0.00"); // 其他保险单位

                for (RowMap rmSbcb : lsSbcb) {
                    if (UtilString.isEmpty(oldFrdw) || oldFrdw.equals(rmSbcb.get("SBCB_FLD1"))) {
                        // 报销冲账明细
//                        String strXmmSql = "select XM_LV3_NM,XM_LV3_PK from BO_TJ_JTXM_DA where XM_LV1_NM='"
//                                + rmSbcb.getString("SBCB_FLD4") + "' and XM_LV2_NM='" + rmSbcb.getString("SBCB_FLD2")
//                                + "' and XM_LV3_NM='" + rmSbcb.getString("SBCB_FLD3") + "'";
//                        RowMap rmXmm = DBSql.getMap(strXmmSql, new Object[]{});
                        strHsbm = rmSbcb.getString("SBCB_FLD3");
                        strBxHsbmSql = "select BM.UNIFIED_CD from BO_TJ_TJFRDW_DA DW,BO_TJ_TJFRBM_DA BM "
                                + " where DW.UNIFIED_CD=BM.PK_ORG and DW.DEPARTMENTNAME='"
                                + rmSbcb.get("SBCB_FLD1")
                                + "' and BM.DEPARTMENTNAME='"
                                + strHsbm
                                + "' group by BM.UNIFIED_CD";
                        strHsbmPk = DBSql.getString(strBxHsbmSql);
                        // 养老单位
                        BigDecimal bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD8"))) {
                            bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD8"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "养老保险"); // 业务类型
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("FZLRMXXM_PK", "LC3206"); // 业务类型PK
                            boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD8")); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }

                        // 失业单位
                        bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD10"))) {
                            bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD10"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "失业保险"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3208"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD10")); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }

                        // 工伤保险
                        bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD12"))) {
                            bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD12"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "工伤保险"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3209"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD12")); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }

                        // 医疗单位
                        bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD13"))) {
                            bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD13"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "医疗保险"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3207"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD13")); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }

                        // 其他保险单位
                        bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD15"))) {
                            bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD15"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "其他社保"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3211"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD15")); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }
                        // 养老个人
                        String strSbYlgr = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD9"))) {
                            strSbYlgr = rmSbcb.getString("SBCB_FLD9");
                        }
                        bdSbYlgr = bdSbYlgr.add(new BigDecimal(strSbYlgr));
                        // 失业个人
                        String strSbSygr = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD11"))) {
                            strSbSygr = rmSbcb.getString("SBCB_FLD11");
                        }
                        bdSbSygr = bdSbSygr.add(new BigDecimal(strSbSygr));
                        // 医疗个人
                        String strSbMtgr = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD14"))) {
                            strSbMtgr = rmSbcb.getString("SBCB_FLD14");
                        }
                        bdSbMtgr = bdSbMtgr.add(new BigDecimal(strSbMtgr));
                        // 其他保险个人
                        String strSbQtgr = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD16"))) {
                            strSbQtgr = rmSbcb.getString("SBCB_FLD16");
                        }
                        bdSbQtgr = bdSbQtgr.add(new BigDecimal(strSbQtgr));
                        // 其他应收
                        String strSbQtys = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD17"))) {
                            strSbQtys = rmSbcb.getString("SBCB_FLD17");
                        }
                        bdSbQtys = bdSbQtys.add(new BigDecimal(strSbQtys));
                        // 养老单位
                        String strSbYldw = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD8"))) {
                            strSbYldw = rmSbcb.getString("SBCB_FLD8");
                        }
                        bdSbYldw = bdSbYldw.add(new BigDecimal(strSbYldw));
                        // 失业单位
                        String strSbSydw = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD10"))) {
                            strSbSydw = rmSbcb.getString("SBCB_FLD10");
                        }
                        bdSbSydw = bdSbSydw.add(new BigDecimal(strSbSydw));
                        // 工伤保险
                        String strSbGsdw = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD12"))) {
                            strSbGsdw = rmSbcb.getString("SBCB_FLD12");
                        }
                        bdSbGsdw = bdSbGsdw.add(new BigDecimal(strSbGsdw));
                        // 医疗单位
                        String strSbMtdw = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD13"))) {
                            strSbMtdw = rmSbcb.getString("SBCB_FLD13");
                        }
                        bdSbMtdw = bdSbMtdw.add(new BigDecimal(strSbMtdw));
                        // 其他保险单位
                        String strSbQtdw = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD15"))) {
                            strSbQtdw = rmSbcb.getString("SBCB_FLD15");
                        }
                        bdSbQtdw = bdSbQtdw.add(new BigDecimal(strSbQtdw));

                        if (UtilString.isEmpty(oldFrdw)) {
                            oldFrdw = rmSbcb.getString("SBCB_FLD1");
                            oldSsyf = rmSbcb.getString("SBCB_FLD5");
                            strBm = rmSbcb.getString("SBCB_FLD26");
                            /* 付款业务主表 */
                            boFkbxM = new BO();
                            boFkbxM.set("JBR", rmSbcb.getString("CREATEUSER")); // 经办人
                            // 经办人部门
                            String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='"
                                    + rmSbcb.getString("CREATEUSER") + "'";
                            String strDeptId = DBSql.getString(strDeptSql);
                            String strPathName = SDK.getRuleAPI()
                                    .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                            boFkbxM.set("JBRBM", strPathName);
                            boFkbxM.set("JSFS", rmSbcb.getString("SBCB_FLD22")); // 结算方式
                            boFkbxM.set("HTDH", rmSbcb.getString("SBCB_FLD24")); // 合同单号


                            String HTDH=rmSbcb.getString("SBCB_FLD24");
//                            if(HTDH==null||HTDH.isEmpty()){
                            String  DJBH= SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
//                                boFkbxM.set("HTDH", DJBH); // 合同单号
                            boFkbxM.set("DJBH", DJBH);
//                                }else{
////                                 boFkbxM.set("HTDH", HTDH); // 合同单号
//                                 // 合同信息
//                                 String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                         + rmSbcb.getString("SBCB_FLD24") + "'";
//                                 RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
////                                 boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                                 boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
//                                }
                            boFkbxM.set("SKDW", rmSbcb.getString("SBCB_FLD23")); // 收款单位
                            String strGysSql = "select UNIFIED_CD,GYSACCTNO from BO_TJ_GYS_DA where GYSNM='"
                                    + rmSbcb.getString("SBCB_FLD23") + "'";
                            RowMap rmGys = DBSql.getMap(strGysSql, new Object[]{});
                            boFkbxM.set("SKDW_PK", rmGys.getString("UNIFIED_CD")); // 收款单位PK
                            boFkbxM.set("SKYGZH", rmGys.getString("GYSACCTNO")); // 银行账号
                            if("社保扣款专户".equals(boFkbxM.getString("SKDW"))){
                                boFkbxM.set("SKDWZH", "SBKKZH"); // 银行账号
                            }
                            boFkbxM.set("FKDW", rmSbcb.getString("SBCB_FLD1")); // 付款单位
                            String strFrSql = "select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                                    + rmSbcb.getString("SBCB_FLD1") + "'";
                            String strFkdwPk = DBSql.getString(strFrSql);
                            boFkbxM.set("FKDW_PK", strFkdwPk); // 付款单位PK
                            boFkbxM.set("FKTYPE", "1"); // 付款类型
                            boFkbxM.set("YFTYPE", "1");// 报销类型
//                            String strHsbmSql = "select UNIFIED_CD,DEPARTMENTNAME from BO_TJ_TJFRBM_DA where INSTR(UNIFIED_CD,'ZHB999')>0 and PK_ORG='"
//                                    + strFkdwPk + "' and ROWNUM=1";
//                            RowMap rmHsbm = DBSql.getMap(strHsbmSql, new Object[]{});
//                            boFkbxM.set("HSBM", rmHsbm.getString("DEPARTMENTNAME")); // 核算部门
//                            boFkbxM.set("HSBM_PK", rmHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            boFkbxM.set("FKSY", "保险费"); // 银行摘要
                            strTmpUser = rmSbcb.getString("CREATEUSER");
                        }
                    } else if (!oldFrdw.equals(rmSbcb.get("SBCB_FLD1"))) {
                        /* 报销冲账明细 */
                        strBxHsbmSql = "select BM.UNIFIED_CD,BM.DEPARTMENTNAME from BO_TJ_TJFRDW_DA DW,BO_TJ_TJFRBM_DA BM "
                                + " where DW.UNIFIED_CD=BM.PK_ORG and DW.DEPARTMENTNAME='"
                                + oldFrdw
                                + "' and BM.UNIFIED_CD like '%_ZHB999' group by BM.UNIFIED_CD,BM.DEPARTMENTNAME ";
                        RowMap rmBxHsbm = DBSql.getMap(strBxHsbmSql, new Object[]{});
                        // 养老个人
                        if (bdSbYlgr.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人养老保险"); // 业务类型
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("FZLRMXXM_PK", "SZ0410"); // 业务类型PK
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", bdSbYlgr); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdSbYlgr);
                        }

                        // 失业个人
                        if (bdSbSygr.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人失业保险"); // 业务类型
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("FZLRMXXM_PK", "SZ0412"); // 业务类型PK
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", bdSbSygr); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdSbSygr);
                        }

                        // 医疗个人
                        if (bdSbMtgr.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人医疗保险"); // 业务类型
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("FZLRMXXM_PK", "SZ0411"); // 业务类型PK
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", bdSbMtgr); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdSbMtgr);
                        }

                        // 其他保险个人
                        if (bdSbQtgr.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人其他社保"); // 业务类型
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("FZLRMXXM_PK", "SZ0413"); // 业务类型PK
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", bdSbQtgr); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdSbQtgr);
                        }

                        // 其他应收
                        if (bdSbQtys.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "员工往来"); // 业务类型
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("FZLRMXXM_PK", "LC040514"); // 业务类型PK
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", bdSbQtys); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdSbQtys);

                            /* 社保员工往来(BO_TJ_SBCB_YGWL) */
                            String strYgwlSql = "select BINDID,YGWL_FLD1,YGWL_FLD2,YGWL_FLD3,YGWL_FLD4,YGWL_FLD5 "
                                    + " from BO_TJ_SBCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                                    + strUid + "' and YGWL_FLD1='" + oldFrdw
                                    + "' and YGWL_FLD2='" + oldSsyf + "'";
                            List<RowMap> lsYgwlData = DBSql.getMaps(strYgwlSql, new Object[]{});
                            if (lsYgwlData.size() > 0) {
                                for (RowMap rmYgwl : lsYgwlData) {
                                    BO boYgwl = new BO();
                                    boYgwl.set("YGBH", rmYgwl.getString("YGWL_FLD3")); // 员工编号
                                    boYgwl.set("YGXM", rmYgwl.getString("YGWL_FLD4")); // 员工姓名
                                    boYgwl.set("MXJE", rmYgwl.getString("YGWL_FLD5")); // 明细金额
                                    String strYgSql = "select EXT4 from ORGUSER where USERNO='"
                                            + rmYgwl.getString("YGWL_FLD3") + "'";
                                    String strSfzNo = DBSql.getString(strYgSql);
                                    boYgwl.set("SFZCD", strSfzNo); // 身份证号码
                                    lsYgwl.add(boYgwl);
                                    strYgwlDatas = strYgwlDatas + rmYgwl.getString("BINDID");
                                    strYgwlDatas = strYgwlDatas + ",";
                                }
                            }
                        }

                        /* 付款明细 */
                        // 付款单中的养老保险=养老单位+养老个人
                        BigDecimal bdSbYl = new BigDecimal("0.00");
                        bdSbYl = bdSbYlgr.add(bdSbYldw);
                        if (bdSbYl.compareTo(bdZero) > 0) {
                            boFks = new BO();
                            boFks.set("FKYT", "缴纳养老保险"); // 用途
                            boFks.set("XJLMXXM", "养老保险"); // 业务类型
                            boFks.set("XMMC", "无"); // 项目名称
                            boFks.set("FKMXJE", bdSbYl); // 明细金额
                            boFks.set("FKYT_PK", "YT-LC3206-01"); // 用途PK
                            boFks.set("XJLMXXM_PK", "LC3206"); // 业务类型PK
                            boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            lsFks.add(boFks);
                            bdFkjehj = bdFkjehj.add(bdSbYl);
                        }

                        // 付款单中的失业保险=失业单位+失业个人
                        BigDecimal bdSbSy = new BigDecimal("0.00");
                        bdSbSy = bdSbSydw.add(bdSbSygr);
                        if (bdSbSy.compareTo(bdZero) > 0) {
                            boFks = new BO();
                            boFks.set("FKYT", "缴纳失业保险"); // 用途
                            boFks.set("XJLMXXM", "失业保险"); // 业务类型
                            boFks.set("XMMC", "无"); // 项目名称
                            boFks.set("FKMXJE", bdSbSy); // 明细金额
                            boFks.set("FKYT_PK", "YT-LC3208-01"); // 用途PK
                            boFks.set("XJLMXXM_PK", "LC3208"); // 业务类型PK
                            boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            lsFks.add(boFks);
                            bdFkjehj = bdFkjehj.add(bdSbSy);
                        }

                        // 付款单中的工伤保险=工伤保险
                        if (bdSbGsdw.compareTo(bdZero) > 0) {
                            boFks = new BO();
                            boFks.set("FKYT", "缴纳工伤保险"); // 用途
                            boFks.set("XJLMXXM", "工伤保险"); // 业务类型
                            boFks.set("XMMC", "无"); // 项目名称
                            boFks.set("FKMXJE", bdSbGsdw); // 明细金额
                            boFks.set("FKYT_PK", "YT-LC3209-01"); // 用途PK
                            boFks.set("XJLMXXM_PK", "LC3209"); // 业务类型PK
                            boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            lsFks.add(boFks);
                            bdFkjehj = bdFkjehj.add(bdSbGsdw);
                        }

                        // 付款单中的医疗保险=医疗单位+医疗个人
                        BigDecimal bdSbMt = new BigDecimal("0.00");
                        bdSbMt = bdSbMtdw.add(bdSbMtgr);
                        if (bdSbMt.compareTo(bdZero) > 0) {
                            boFks = new BO();
                            boFks.set("FKYT", "缴纳医疗保险"); // 用途
                            boFks.set("XJLMXXM", "医疗保险"); // 业务类型
                            boFks.set("XMMC", "无"); // 项目名称
                            boFks.set("FKMXJE", bdSbMt); // 明细金额
                            boFks.set("FKYT_PK", "YT-LC3207-01"); // 用途PK
                            boFks.set("XJLMXXM_PK", "LC3207"); // 业务类型PK
                            boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            lsFks.add(boFks);
                            bdFkjehj = bdFkjehj.add(bdSbMt);
                        }

                        // 付款单中的其他保险=其他单位+其他个人
                        BigDecimal bdSbQt = new BigDecimal("0.00");
                        bdSbQt = bdSbQtdw.add(bdSbQtgr);
                        if (bdSbQt.compareTo(bdZero) > 0) {
                            boFks = new BO();
                            boFks.set("FKYT", "缴纳社保其他保险费用"); // 用途
                            boFks.set("XJLMXXM", "其他社保"); // 业务类型
                            boFks.set("XMMC", "无"); // 项目名称
                            boFks.set("FKMXJE", bdSbQt); // 明细金额
                            boFks.set("FKYT_PK", "YT-LC040517-01"); // 用途PK
                            boFks.set("XJLMXXM_PK", "LC3211"); // 业务类型PK
                            boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            lsFks.add(boFks);
                            bdFkjehj = bdFkjehj.add(bdSbQt);
                        }
                        boFkbxM.set("FKJEHJ", bdFkjehj); // 付款金额合计
                        boFkbxM.set("BXJEHJ", bdBxjehj); // 报销金额合计
                        // 付款单中的员工往来=员工往来，在冲销单时生成员工姓名辅助
                        if (boFkbxM != null) {
                            String title = "社保报销批量制单-" + oldFrdw;
                            ProcessInstance processInstance = null;
                            if (UtilString.isEmpty(strBm)) {
                                processInstance = SDK.getProcessAPI().createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", strUid, title);
                            } else {
                                String strJzbmId = fyglUtil.getJzbmidByBmqlj(strBm, strUid);
                                processInstance = SDK.getProcessAPI()
                                        .createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", strUid, strJzbmId, null, title, null);
                            }
                            TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks()
                                    .get(0);
                            SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                            SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                            // 付款业务主表
                            SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", boFkbxM, processInstance, uc);
                            // 社保成本表是否制单状态更新
                            String strUpdMSql = "update BO_TJ_SBCB set SBCB_FLD25=1 where SBCB_FLD25=0 and CREATEUSER='"
                                    + strUid + "' and SBCB_FLD1='"
                                    + oldFrdw + "'";
                            DBSql.update(strUpdMSql);

                            if (lsFks.size() > 0) {
                                // 付款明细
                                SDK.getBOAPI().create("BO_TJ_YC_FK_S", lsFks, processInstance, uc);
                            }
                            if (lsBxs.size() > 0) {
                                // 报销冲账明细
                                SDK.getBOAPI().create("BO_TJ_YC_BX_S", lsBxs, processInstance, uc);
                            }
                            if (lsYgwl.size() > 0) {
                                // 社保员工往来
                                SDK.getBOAPI().create("BO_TJ_YGWLMX", lsYgwl, processInstance, uc);
                                // 社保员工往来表是否制单状态更新
                                String strUpdDSql = "update BO_TJ_SBCB_YGWL set YGWL_FLD6=1 where YGWL_FLD6=0 and CREATEUSER='"
                                        + strUid + "' and YGWL_FLD1='"
                                        + oldFrdw + "'";
                                DBSql.update(strUpdDSql);
                            }
                            SDK.getTaskAPI().completeTask(taskInst.getId(), strTmpUser);
                        }
                        bdFkjehj = new BigDecimal("0.00");
                        bdBxjehj = new BigDecimal("0.00");
                        bdSbYlgr = new BigDecimal("0.00"); // 养老个人
                        bdSbSygr = new BigDecimal("0.00"); // 失业个人
                        bdSbMtgr = new BigDecimal("0.00"); // 医疗个人
                        bdSbQtgr = new BigDecimal("0.00"); // 其他保险个人
                        bdSbQtys = new BigDecimal("0.00"); // 其他应收

                        bdSbYldw = new BigDecimal("0.00"); // 养老单位
                        bdSbSydw = new BigDecimal("0.00"); // 失业单位
                        bdSbGsdw = new BigDecimal("0.00"); // 工伤保险
                        bdSbMtdw = new BigDecimal("0.00"); // 医疗单位
                        bdSbQtdw = new BigDecimal("0.00"); // 其他保险单位
                        oldFrdw = rmSbcb.getString("SBCB_FLD1");
                        oldSsyf = rmSbcb.getString("SBCB_FLD5");

                        boFkbxM = new BO();
                        lsBxs = new ArrayList<BO>();
                        lsFks = new ArrayList<BO>();
                        lsYgwl = new ArrayList<BO>();

                        String strYgwlJySql = "SELECT NVL(SUM(SBCB_FLD17),0) AS YGWL FROM BO_TJ_SBCB WHERE SBCB_FLD25=0 and CREATEUSER='"
                                + strUid + "' AND SBCB_FLD1='"
                                + rmSbcb.getString("SBCB_FLD1") + "'";
                        Double dYgwlJy = DBSql.getDouble(strYgwlJySql, "YGWL");
                        if (dYgwlJy > 0) {
                            String strYgSql = "SELECT COUNT(YGWL_FLD1) AS YGWL_CNT from BO_TJ_SBCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                                    + strUid + "' and YGWL_FLD1='"
                                    + rmSbcb.getString("SBCB_FLD1") + "' and YGWL_FLD2='" + rmSbcb.getString("SBCB_FLD5") + "'";
                            int iCzCnt = DBSql.getInt(strYgSql, "YGWL_CNT");
                            if (iCzCnt == 0) {
                                String strMsg = rmSbcb.getString("SBCB_FLD1") + "的员工往来数据未导入，导入后再制单";
                                throw new BPMNError("sbcbPlzd", strMsg);
                            }
                        }

                        // 报销冲账明细
//                        String strXmmSql = "select XM_LV3_NM,XM_LV3_PK from BO_TJ_JTXM_DA where XM_LV1_NM='"
//                                + rmSbcb.getString("SBCB_FLD4") + "' and XM_LV2_NM='" + rmSbcb.getString("SBCB_FLD2")
//                                + "' and XM_LV3_NM='" + rmSbcb.getString("SBCB_FLD3") + "'";
//                        RowMap rmXmm = DBSql.getMap(strXmmSql, new Object[]{});
                        strHsbm = rmSbcb.getString("SBCB_FLD3");
                        strBxHsbmSql = "select BM.UNIFIED_CD from BO_TJ_TJFRDW_DA DW,BO_TJ_TJFRBM_DA BM "
                                + " where DW.UNIFIED_CD=BM.PK_ORG and DW.DEPARTMENTNAME='"
                                + rmSbcb.get("SBCB_FLD1")
                                + "' and BM.DEPARTMENTNAME='"
                                + strHsbm
                                + "' group by BM.UNIFIED_CD";
                        strHsbmPk = DBSql.getString(strBxHsbmSql);
                        // 养老单位
                        BigDecimal bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD8"))) {
                            bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD8"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "养老保险"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3206"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD8")); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }

                        // 失业单位
                        bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD10"))) {
                            bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD10"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "失业保险"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3208"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD10")); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }

                        // 工伤保险
                        bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD12"))) {
                            bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD12"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "工伤保险"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3209"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD12")); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }

                        // 医疗单位
                        bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD13"))) {
                            bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD13"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "医疗保险"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3207"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD13")); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }

                        // 其他保险单位
                        bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD15"))) {
                            bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD15"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "其他社保"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3211"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD15")); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }
                        // 养老个人
                        String strSbYlgr = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD9"))) {
                            strSbYlgr = rmSbcb.getString("SBCB_FLD9");
                        }
                        bdSbYlgr = bdSbYlgr.add(new BigDecimal(strSbYlgr));
                        // 失业个人
                        String strSbSygr = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD11"))) {
                            strSbSygr = rmSbcb.getString("SBCB_FLD11");
                        }
                        bdSbSygr = bdSbSygr.add(new BigDecimal(strSbSygr));
                        // 医疗个人
                        String strSbMtgr = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD14"))) {
                            strSbMtgr = rmSbcb.getString("SBCB_FLD14");
                        }
                        bdSbMtgr = bdSbMtgr.add(new BigDecimal(strSbMtgr));
                        // 其他保险个人
                        String strSbQtgr = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD16"))) {
                            strSbQtgr = rmSbcb.getString("SBCB_FLD16");
                        }
                        bdSbQtgr = bdSbQtgr.add(new BigDecimal(strSbQtgr));
                        // 其他应收
                        String strSbQtys = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD17"))) {
                            strSbQtys = rmSbcb.getString("SBCB_FLD17");
                        }
                        bdSbQtys = bdSbQtys.add(new BigDecimal(strSbQtys));
                        // 养老单位
                        String strSbYldw = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD8"))) {
                            strSbYldw = rmSbcb.getString("SBCB_FLD8");
                        }
                        bdSbYldw = bdSbYldw.add(new BigDecimal(strSbYldw));
                        // 失业单位
                        String strSbSydw = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD10"))) {
                            strSbSydw = rmSbcb.getString("SBCB_FLD10");
                        }
                        bdSbSydw = bdSbSydw.add(new BigDecimal(strSbSydw));
                        // 工伤保险
                        String strSbGsdw = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD12"))) {
                            strSbGsdw = rmSbcb.getString("SBCB_FLD12");
                        }
                        bdSbGsdw = bdSbGsdw.add(new BigDecimal(strSbGsdw));
                        // 医疗单位
                        String strSbMtdw = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD13"))) {
                            strSbMtdw = rmSbcb.getString("SBCB_FLD13");
                        }
                        bdSbMtdw = bdSbMtdw.add(new BigDecimal(strSbMtdw));
                        // 其他保险单位
                        String strSbQtdw = "0.00";
                        if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD15"))) {
                            strSbQtdw = rmSbcb.getString("SBCB_FLD15");
                        }
                        bdSbQtdw = bdSbQtdw.add(new BigDecimal(strSbQtdw));

                        /* 付款业务主表 */
                        strBm = rmSbcb.getString("SBCB_FLD26");
                        boFkbxM.set("JBR", rmSbcb.getString("CREATEUSER")); // 经办人
                        // 经办人部门
                        String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='"
                                + rmSbcb.getString("CREATEUSER") + "'";
                        String strDeptId = DBSql.getString(strDeptSql);
                        String strPathName = SDK.getRuleAPI()
                                .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                        boFkbxM.set("JBRBM", strPathName);
                        boFkbxM.set("JSFS", rmSbcb.getString("SBCB_FLD22")); // 结算方式
//                        boFkbxM.set("HTDH", rmSbcb.getString("SBCB_FLD24")); // 合同单号


                        String HTDH=rmSbcb.getString("SBCB_FLD24");
//                        if(HTDH==null||HTDH.isEmpty()){
                        String  DJBH= SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
//                            boFkbxM.set("HTDH", DJBH); // 合同单号
                        boFkbxM.set("DJBH", DJBH);
//                            }else{
////                             boFkbxM.set("HTDH", HTDH); // 合同单号
//                             // 合同信息
//                             String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                     + rmSbcb.getString("SBCB_FLD24") + "'";
//                             RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
////                             boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                             boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
//                            }

                        boFkbxM.set("SKDW", rmSbcb.getString("SBCB_FLD23")); // 收款单位
                        String strGysSql = "select UNIFIED_CD,GYSACCTNO from BO_TJ_GYS_DA where GYSNM='"
                                + rmSbcb.getString("SBCB_FLD23") + "'";
                        RowMap rmGys = DBSql.getMap(strGysSql, new Object[]{});
                        boFkbxM.set("SKDW_PK", rmGys.getString("UNIFIED_CD")); // 收款单位PK
                        boFkbxM.set("SKYGZH", rmGys.getString("GYSACCTNO")); // 银行账号
                        if("社保扣款专户".equals(boFkbxM.getString("SKDW"))){
                            boFkbxM.set("SKDWZH", "SBKKZH"); // 银行账号
                        }
                        boFkbxM.set("FKDW", rmSbcb.getString("SBCB_FLD1")); // 付款单位
                        String strFrSql = "select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                                + rmSbcb.getString("SBCB_FLD1") + "'";
                        String strFkdwPk = DBSql.getString(strFrSql);
                        boFkbxM.set("FKDW_PK", strFkdwPk); // 付款单位PK
                        boFkbxM.set("FKTYPE", "1"); // 付款类型
                        boFkbxM.set("YFTYPE", "1"); // 报销类型
//                        String strHsbmSql = "select UNIFIED_CD,DEPARTMENTNAME from BO_TJ_TJFRBM_DA where INSTR(UNIFIED_CD,'ZHB999')>0 and PK_ORG='"
//                                + strFkdwPk + "' and ROWNUM=1";
//                        RowMap rmHsbm = DBSql.getMap(strHsbmSql, new Object[]{});
//                        boFkbxM.set("HSBM", rmHsbm.getString("DEPARTMENTNAME")); // 核算部门
//                        boFkbxM.set("HSBM_PK", rmHsbm.getString("UNIFIED_CD")); // 核算部门PK
                        boFkbxM.set("FKSY", "保险费"); // 银行摘要
                        strTmpUser = rmSbcb.getString("CREATEUSER");
                    }
                    lsZbDatas.add(rmSbcb.getString("BINDID"));
                }
                /** 补写 **/
                /* 报销冲账明细 */
                strBxHsbmSql = "select BM.UNIFIED_CD,BM.DEPARTMENTNAME from BO_TJ_TJFRDW_DA DW,BO_TJ_TJFRBM_DA BM "
                        + " where DW.UNIFIED_CD=BM.PK_ORG and DW.DEPARTMENTNAME='"
                        + oldFrdw
                        + "' and BM.UNIFIED_CD like '%_ZHB999' group by BM.UNIFIED_CD,BM.DEPARTMENTNAME ";
                RowMap rmBxHsbm = DBSql.getMap(strBxHsbmSql, new Object[]{});
                // 养老个人
                if (bdSbYlgr.compareTo(bdZero) > 0) {
                    boBxs = new BO();
                    boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人养老保险"); // 业务类型
                    boBxs.set("XMMC", "无"); // 项目名称
                    boBxs.set("FZLRMXXM_PK", "SZ0410"); // 业务类型PK
                    boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    boBxs.set("BXMXJE", bdSbYlgr); // 明细金额
                    boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                    boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                    lsBxs.add(boBxs);
                    bdBxjehj = bdBxjehj.add(bdSbYlgr);
                }

                // 失业个人
                if (bdSbSygr.compareTo(bdZero) > 0) {
                    boBxs = new BO();
                    boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人失业保险"); // 业务类型
                    boBxs.set("XMMC", "无"); // 项目名称
                    boBxs.set("FZLRMXXM_PK", "SZ0412"); // 业务类型PK
                    boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    boBxs.set("BXMXJE", bdSbSygr); // 明细金额
                    boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                    boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                    lsBxs.add(boBxs);
                    bdBxjehj = bdBxjehj.add(bdSbSygr);
                }

                // 医疗个人
                if (bdSbMtgr.compareTo(bdZero) > 0) {
                    boBxs = new BO();
                    boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人医疗保险"); // 业务类型
                    boBxs.set("XMMC", "无"); // 项目名称
                    boBxs.set("FZLRMXXM_PK", "SZ0411"); // 业务类型PK
                    boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    boBxs.set("BXMXJE", bdSbMtgr); // 明细金额
                    boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                    boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                    lsBxs.add(boBxs);
                    bdBxjehj = bdBxjehj.add(bdSbMtgr);
                }

                // 其他保险个人
                if (bdSbQtgr.compareTo(bdZero) > 0) {
                    boBxs = new BO();
                    boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人其他社保"); // 业务类型
                    boBxs.set("XMMC", "无"); // 项目名称
                    boBxs.set("FZLRMXXM_PK", "SZ0413"); // 业务类型PK
                    boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    boBxs.set("BXMXJE", bdSbQtgr); // 明细金额
                    boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                    boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                    lsBxs.add(boBxs);
                    bdBxjehj = bdBxjehj.add(bdSbQtgr);
                }

                // 其他应收
                if (bdSbQtys.compareTo(bdZero) > 0) {
                    boBxs = new BO();
                    boBxs.set("FZLRMXXM", "员工往来"); // 业务类型
                    boBxs.set("XMMC", "无"); // 项目名称
                    boBxs.set("FZLRMXXM_PK", "LC040514"); // 业务类型PK
                    boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    boBxs.set("BXMXJE", bdSbQtys); // 明细金额
                    boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                    boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                    lsBxs.add(boBxs);
                    bdBxjehj = bdBxjehj.add(bdSbQtys);

                    /* 社保员工往来(BO_TJ_SBCB_YGWL) */
                    String strYgwlSql = "select BINDID,YGWL_FLD1,YGWL_FLD2,YGWL_FLD3,YGWL_FLD4,YGWL_FLD5 "
                            + " from BO_TJ_SBCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                            + strUid + "' and YGWL_FLD1='" + oldFrdw
                            + "' and YGWL_FLD2='" + oldSsyf + "'";
                    List<RowMap> lsYgwlData = DBSql.getMaps(strYgwlSql, new Object[]{});
                    if (lsYgwlData.size() > 0) {
                        for (RowMap rmYgwl : lsYgwlData) {
                            BO boYgwl = new BO();
                            boYgwl.set("YGBH", rmYgwl.getString("YGWL_FLD3")); // 员工编号
                            boYgwl.set("YGXM", rmYgwl.getString("YGWL_FLD4")); // 员工姓名
                            boYgwl.set("MXJE", rmYgwl.getString("YGWL_FLD5")); // 明细金额
                            String strYgSql = "select EXT4 from ORGUSER where USERNO='"
                                    + rmYgwl.getString("YGWL_FLD3") + "'";
                            String strSfzNo = DBSql.getString(strYgSql);
                            boYgwl.set("SFZCD", strSfzNo); // 身份证号码
                            lsYgwl.add(boYgwl);
                            strYgwlDatas = strYgwlDatas + rmYgwl.getString("BINDID");
                            strYgwlDatas = strYgwlDatas + ",";
                        }
                    }
                }

                /* 付款明细 */
                // 付款单中的养老保险=养老单位+养老个人
                BigDecimal bdSbYl = new BigDecimal("0.00");
                bdSbYl = bdSbYlgr.add(bdSbYldw);
                if (bdSbYl.compareTo(bdZero) > 0) {
                    boFks = new BO();
                    boFks.set("FKYT", "缴纳养老保险"); // 用途
                    boFks.set("XJLMXXM", "养老保险"); // 业务类型
                    boFks.set("XMMC", "无"); // 项目名称
                    boFks.set("FKMXJE", bdSbYl); // 明细金额
                    boFks.set("FKYT_PK", "YT-LC3206-01"); // 用途PK
                    boFks.set("XJLMXXM_PK", "LC3206"); // 业务类型PK
                    boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    lsFks.add(boFks);
                    bdFkjehj = bdFkjehj.add(bdSbYl);
                }

                // 付款单中的失业保险=失业单位+失业个人
                BigDecimal bdSbSy = new BigDecimal("0.00");
                bdSbSy = bdSbSydw.add(bdSbSygr);
                if (bdSbSy.compareTo(bdZero) > 0) {
                    boFks = new BO();
                    boFks.set("FKYT", "缴纳失业保险"); // 用途
                    boFks.set("XJLMXXM", "失业保险"); // 业务类型
                    boFks.set("XMMC", "无"); // 项目名称
                    boFks.set("FKMXJE", bdSbSy); // 明细金额
                    boFks.set("FKYT_PK", "YT-LC3208-01"); // 用途PK
                    boFks.set("XJLMXXM_PK", "LC3208"); // 业务类型PK
                    boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    lsFks.add(boFks);
                    bdFkjehj = bdFkjehj.add(bdSbSy);
                }

                // 付款单中的工伤保险=工伤保险
                if (bdSbGsdw.compareTo(bdZero) > 0) {
                    boFks = new BO();
                    boFks.set("FKYT", "缴纳工伤保险"); // 用途
                    boFks.set("XJLMXXM", "工伤保险"); // 业务类型
                    boFks.set("XMMC", "无"); // 项目名称
                    boFks.set("FKMXJE", bdSbGsdw); // 明细金额
                    boFks.set("FKYT_PK", "YT-LC3209-01"); // 用途PK
                    boFks.set("XJLMXXM_PK", "LC3209"); // 业务类型PK
                    boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    lsFks.add(boFks);
                    bdFkjehj = bdFkjehj.add(bdSbGsdw);
                }

                // 付款单中的医疗保险=医疗单位+医疗个人
                BigDecimal bdSbMt = new BigDecimal("0.00");
                bdSbMt = bdSbMtdw.add(bdSbMtgr);
                if (bdSbMt.compareTo(bdZero) > 0) {
                    boFks = new BO();
                    boFks.set("FKYT", "缴纳医疗保险"); // 用途
                    boFks.set("XJLMXXM", "医疗保险"); // 业务类型
                    boFks.set("XMMC", "无"); // 项目名称
                    boFks.set("FKMXJE", bdSbMt); // 明细金额
                    boFks.set("FKYT_PK", "YT-LC3207-01"); // 用途PK
                    boFks.set("XJLMXXM_PK", "LC3207"); // 业务类型PK
                    boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    lsFks.add(boFks);
                    bdFkjehj = bdFkjehj.add(bdSbMt);
                }

                // 付款单中的其他保险=其他单位+其他个人
                BigDecimal bdSbQt = new BigDecimal("0.00");
                bdSbQt = bdSbQtdw.add(bdSbQtgr);
                if (bdSbQt.compareTo(bdZero) > 0) {
                    boFks = new BO();
                    boFks.set("FKYT", "缴纳社保其他保险费用"); // 用途
                    boFks.set("XJLMXXM", "其他社保"); // 业务类型
                    boFks.set("XMMC", "无"); // 项目名称
                    boFks.set("FKMXJE", bdSbQt); // 明细金额
                    boFks.set("FKYT_PK", "YT-LC040517-01"); // 用途PK
                    boFks.set("XJLMXXM_PK", "LC3211"); // 业务类型PK
                    boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    lsFks.add(boFks);
                    bdFkjehj = bdFkjehj.add(bdSbQt);
                }
                boFkbxM.set("FKJEHJ", bdFkjehj); // 付款金额合计
                boFkbxM.set("BXJEHJ", bdBxjehj); // 报销金额合计
                if (boFkbxM != null) {
                    String title = "社保报销批量制单-" + oldFrdw;
                    ProcessInstance processInstance = null;
                    if (UtilString.isEmpty(strBm)) {
                        processInstance = SDK.getProcessAPI().createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", strUid, title);
                    } else {
                        String strJzbmId = fyglUtil.getJzbmidByBmqlj(strBm, strUid);
                        processInstance = SDK.getProcessAPI()
                                .createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", strUid, strJzbmId, null, title, null);
                    }
                    TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
                    SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                    SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                    // 付款业务主表
                    SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", boFkbxM, processInstance, uc);
                    // 社保成本表是否制单状态更新
                    String strUpdMSql = "update BO_TJ_SBCB set SBCB_FLD25=1 where SBCB_FLD25=0 and CREATEUSER='"
                            + strUid + "' and SBCB_FLD1='"
                            + oldFrdw + "'";
                    DBSql.update(strUpdMSql);

                    if (lsFks.size() > 0) {
                        // 付款明细
                        SDK.getBOAPI().create("BO_TJ_YC_FK_S", lsFks, processInstance, uc);
                    }
                    if (lsBxs.size() > 0) {
                        // 报销冲账明细
                        SDK.getBOAPI().create("BO_TJ_YC_BX_S", lsBxs, processInstance, uc);
                    }
                    if (lsYgwl.size() > 0) {
                        // 社保员工往来
                        SDK.getBOAPI().create("BO_TJ_YGWLMX", lsYgwl, processInstance, uc);
                        // 社保员工往来表是否制单状态更新
                        String strUpdDSql = "update BO_TJ_SBCB_YGWL set YGWL_FLD6=1 where YGWL_FLD6=0 and CREATEUSER='"
                                + strUid + "' and YGWL_FLD1='"
                                + oldFrdw + "'";
                        DBSql.update(strUpdDSql);
                    }
                    SDK.getTaskAPI().completeTask(taskInst.getId(), strTmpUser);
                }
            }
            if (lsZbDatas.size() > 0) {
                for (String strTmpBindid : lsZbDatas) {
                    // 将导入的数据迁移到台账表
                    SDK.getBOAPI().query("BO_TJ_SBCB").addQuery("BINDID=", strTmpBindid)
                            .copyTo("BO_TJ_SBCB_TZ", strTmpBindid).exec();
                    // 批量制单后，移除导入数据
                    SDK.getBOAPI().removeByBindId("BO_TJ_SBCB", strTmpBindid);
                }
            }
            if (strYgwlDatas.length() > 0) {
                strYgwlDatas = strYgwlDatas.substring(0, strYgwlDatas.length() - 1);
                String[] arrYgwlBindid = strYgwlDatas.split(",");
                for (String strYgwlTmdid : arrYgwlBindid) {
                    // 将导入的数据迁移到台账表
                    SDK.getBOAPI().query("BO_TJ_SBCB_YGWL").addQuery("BINDID=", strYgwlTmdid)
                            .copyTo("BO_TJ_SBCB_YGWL_TZ", strYgwlTmdid).exec();
                    SDK.getBOAPI().removeByBindId("BO_TJ_SBCB_YGWL", strYgwlTmdid);
                }
            }
            ro.ok("社保报销批量制单成功");
            ro.setData("");
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }

    /**
     * 公积金报销批量制单
     *
     * @param uc
     * @param inParams
     * @return
     */
    @Mapping("com.tojoy.apps.fygl.fkyw.gjcbPlzd")
    public String gjcbPlzd(UserContext uc, String inParams) {
        ResponseObject ro = ResponseObject.newOkResponse();
        System.out.println("公积金报销批量制单勾选:" + inParams);
        try {



            String dept=uc.getDepartmentModel().getPathNameI18NOfCache();
            String strUid = uc.getUID();
            String fkdw="GJCB_FLD1";
            String sql0="select "+fkdw+" from  BO_TJ_GJCB where GJCB_FLD16=0 and CREATEUSER='" + strUid + "' ";
            String sql="";
            String ts="";

            String UNIFIED="DEPARTMENTNAME";
            System.out.println("com.tojoy.apps.fygl.fkyw.gjcbPlzd:"+dept);
            if(!dept.isEmpty()){
                if(dept.indexOf("企服总部")>-1||dept.indexOf("平台集团")>-1||dept.indexOf("网科集团")>-1){
                    sql="and "+fkdw+" in (select "+UNIFIED+"  from  BO_TJ_TJFRDW_DA  where JTNM <>'企服总部' and JTNM <>'平台集团'  and JTNM <>'网科集团' and  JTNM <>'开发集团' and JTNM <>'孵化集团'  )";
                    ts="为非上市法人单位";
                }else{
                    sql="and "+fkdw+" in (select "+UNIFIED+"  from  BO_TJ_TJFRDW_DA  where JTNM ='企服总部' or JTNM ='平台集团'  or JTNM ='网科集团'  or JTNM ='开发集团' or JTNM ='孵化集团' )";
                    ts="为上市法人单位";
                }
            }
            System.out.println("com.tojoy.apps.fygl.fkyw.gjcbPlzd_frdw:"+sql0+sql);
            //法人单位
            String  frdw= SDK.getRuleAPI().executeAtScript("@sqlSet("+sql0+sql+",|)");
            System.out.println("com.tojoy.apps.fygl.fkyw.gjcbPlzd_frdw:"+frdw);
            if(!frdw.isEmpty()){

                // DBSql.update("DELETE  FROM BO_TJ_GZCB WHERE  GZCB_FLD24=0 and CREATEUSER='" + strUid + "' ");
                ro.err("不允许发起非本组织制单！！！！");
                return ro.toString();
            }



            BigDecimal bdZero = new BigDecimal("0.00");
            BigDecimal bdToFs = new BigDecimal("-1");
            String strYgwlDatas = "";
            String strBm = "";
            List<String> lsZbDatas = new ArrayList<String>();
            /**员工往来数据是否导入校验**/
            String strYgwlCheckSql = "select GJCB_FLD1,GJCB_FLD5 from BO_TJ_GJCB where GJCB_FLD16=0 and GJCB_FLD10>0 and CREATEUSER='"
                    + strUid + "'";
            List<RowMap> lsCheckData = DBSql.getMaps(strYgwlCheckSql, new Object[]{});
            for (RowMap checkData : lsCheckData) {
                String strCkFld1 = checkData.getString("GJCB_FLD1");
                String strCkFld2 = checkData.getString("GJCB_FLD5");
                // 其他扣款大于0的情况下，获取工资员工往来数据
                String strYgSql = "SELECT COUNT(YGWL_FLD1) AS YGWL_CNT from BO_TJ_GJCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                        + strUid + "' and YGWL_FLD1='" + strCkFld1 + "' and YGWL_FLD2='" + strCkFld2 + "'";
                int iCzCnt = DBSql.getInt(strYgSql, "YGWL_CNT");
                if (iCzCnt == 0) {
                    String strMsg = strCkFld1 + "的员工往来数据未导入，导入后再制单";
                    ro.err(strMsg);
                    return ro.toString();
                }
            }
            /** 公积金成本 **/
            String strSql3 = "select BINDID,CREATEUSER,GJCB_FLD1,GJCB_FLD2,GJCB_FLD3,GJCB_FLD4,GJCB_FLD5,GJCB_FLD6,"
                    + "GJCB_FLD7,GJCB_FLD8,GJCB_FLD9,GJCB_FLD10,GJCB_FLD11,GJCB_FLD12,GJCB_FLD13,"
                    + "GJCB_FLD14,GJCB_FLD15,GJCB_FLD17 from BO_TJ_GJCB where GJCB_FLD16=0 and CREATEUSER='"
                    + strUid + "' ORDER BY GJCB_FLD1";
            System.out.println("公积金报销批量制单SQL:" + strSql3);
            List<RowMap> lsGjcb = DBSql.getMaps(strSql3, new Object[]{});
            String strHsbm = "";
            String strHsbmPk = "";
            String strBxHsbmSql = "";
            if (lsGjcb.size() > 0) {
                BigDecimal bdFkjehj = new BigDecimal("0.00");
                BigDecimal bdBxjehj = new BigDecimal("0.00");
                String oldFrdw = "";
                String oldSsyf = "";
                String strTmpUser = "";
                BO boFkbxM = new BO();
                BO boFks = new BO();
                BO boBxs = new BO();
                List<BO> lsBxs = new ArrayList<BO>();
                List<BO> lsYgwl = new ArrayList<BO>();
                BigDecimal bdGjGjgr = new BigDecimal("0.00"); // 公积金个人
                BigDecimal bdGjQtys = new BigDecimal("0.00"); // 其他应收
                BigDecimal bdGjHj = new BigDecimal("0.00"); // 公积金合计
                for (RowMap rmGjcb : lsGjcb) {
                    if (UtilString.isEmpty(oldFrdw) || oldFrdw.equals(rmGjcb.get("GJCB_FLD1"))) {
                        /* 报销冲账明细 */

                        // 公积金企业
                        BigDecimal bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmGjcb.get("GJCB_FLD8"))) {
                            bdTmpbx = new BigDecimal(rmGjcb.getString("GJCB_FLD8"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "住房公积金"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3212"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", rmGjcb.getString("GJCB_FLD8")); // 明细金额

                            strHsbm = rmGjcb.getString("GJCB_FLD3");
                            strBxHsbmSql = "select BM.UNIFIED_CD from BO_TJ_TJFRDW_DA DW,BO_TJ_TJFRBM_DA BM "
                                    + " where DW.UNIFIED_CD=BM.PK_ORG and DW.DEPARTMENTNAME='"
                                    + rmGjcb.get("GJCB_FLD1")
                                    + "' and BM.DEPARTMENTNAME='"
                                    + strHsbm
                                    + "' group by BM.UNIFIED_CD";
                            strHsbmPk = DBSql.getString(strBxHsbmSql);
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }
                        // 公积金个人
                        String strGjGjgr = "0.00";
                        if (!UtilString.isEmpty(rmGjcb.get("GJCB_FLD9"))) {
                            strGjGjgr = rmGjcb.getString("GJCB_FLD9");
                        }
                        bdGjGjgr = bdGjGjgr.add(new BigDecimal(strGjGjgr));
                        // 其他应收
                        String strGjQtys = "0.00";
                        if (!UtilString.isEmpty(rmGjcb.get("GJCB_FLD10"))) {
                            strGjQtys = rmGjcb.getString("GJCB_FLD10");
                        }
                        bdGjQtys = bdGjQtys.add(new BigDecimal(strGjQtys));
                        // 公积金合计
                        String strGjHj = "0.00";
                        if (!UtilString.isEmpty(rmGjcb.get("GJCB_FLD11"))) {
                            strGjHj = rmGjcb.getString("GJCB_FLD11");
                        }
                        bdGjHj = bdGjHj.add(new BigDecimal(strGjHj));

                        if (UtilString.isEmpty(oldFrdw)) {
                            oldFrdw = rmGjcb.getString("GJCB_FLD1");
                            oldSsyf = rmGjcb.getString("GJCB_FLD5");
                            strBm = rmGjcb.getString("GJCB_FLD17");
                            // 付款业务主表
                            boFkbxM = new BO();
                            boFkbxM.set("JBR", rmGjcb.getString("CREATEUSER")); // 经办人
                            // 经办人部门
                            String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='"
                                    + rmGjcb.getString("CREATEUSER") + "'";
                            String strDeptId = DBSql.getString(strDeptSql);
                            String strPathName = SDK.getRuleAPI()
                                    .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                            boFkbxM.set("JBRBM", strPathName);
                            boFkbxM.set("JSFS", rmGjcb.getString("GJCB_FLD13")); // 结算方式
                            String  HTDH=rmGjcb.getString("GJCB_FLD15");
//                            if(HTDH==null||HTDH.isEmpty()){
                            String  DJBH= SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
//                                boFkbxM.set("HTDH", DJBH); // 合同单号
                            boFkbxM.set("DJBH", DJBH);
//                            }else{
////                            boFkbxM.set("HTDH", rmGjcb.getString("GJCB_FLD15")); // 合同单号
//                            // 合同信息
//                            String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                    + rmGjcb.getString("GJCB_FLD15") + "'";
//                            RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
////                            boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                            boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
//                            }
                            boFkbxM.set("SKDW", rmGjcb.getString("GJCB_FLD14")); // 收款单位
                            String strGysSql = "select UNIFIED_CD,GYSACCTNO from BO_TJ_GYS_DA where GYSNM='"
                                    + rmGjcb.getString("GJCB_FLD14") + "'";
                            RowMap rmGys = DBSql.getMap(strGysSql, new Object[]{});
                            boFkbxM.set("SKDW_PK", rmGys.getString("UNIFIED_CD")); // 收款单位PK
                            boFkbxM.set("SKYGZH", rmGys.getString("GYSACCTNO")); // 银行账号
                            if("公积金扣款专户".equals(boFkbxM.getString("SKDW"))){
                                boFkbxM.set("SKDWZH", "GJJKKZH"); // 银行账号
                            }
                            boFkbxM.set("FKDW", rmGjcb.getString("GJCB_FLD1")); // 付款单位
                            String strFrSql = "select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                                    + rmGjcb.getString("GJCB_FLD1") + "'";
                            String strFkdwPk = DBSql.getString(strFrSql);
                            boFkbxM.set("FKDW_PK", strFkdwPk); // 付款单位PK
                            boFkbxM.set("FKTYPE", "1"); // 付款类型
                            boFkbxM.set("YFTYPE", "1"); // 报销类型
                            boFkbxM.set("FKSY", "住房公积金"); // 银行摘要
                            strTmpUser = rmGjcb.getString("CREATEUSER");
                        }
                    } else if (!oldFrdw.equals(rmGjcb.get("GJCB_FLD1"))) {
                        /* 报销冲账 */
                        strBxHsbmSql = "select BM.UNIFIED_CD,BM.DEPARTMENTNAME from BO_TJ_TJFRDW_DA DW,BO_TJ_TJFRBM_DA BM "
                                + " where DW.UNIFIED_CD=BM.PK_ORG and DW.DEPARTMENTNAME='"
                                + oldFrdw
                                + "' and BM.UNIFIED_CD like '%_ZHB999' group by BM.UNIFIED_CD,BM.DEPARTMENTNAME ";
                        RowMap rmBxHsbm = DBSql.getMap(strBxHsbmSql, new Object[]{});
                        // 公积金个人
                        if (bdGjGjgr.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人公积金"); // 业务类型
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("FZLRMXXM_PK", "SZ0414"); // 业务类型PK
                            boBxs.set("BXMXJE", bdGjGjgr); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdGjGjgr);
                        }

                        // 其他应收
                        if (bdGjQtys.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "员工往来"); // 业务类型
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("FZLRMXXM_PK", "LC040514"); // 业务类型PK
                            boBxs.set("BXMXJE", bdGjGjgr); // 明细金额
                            boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdGjGjgr);

                            /* 社保员工往来(BO_TJ_SBCB_YGWL) */
                            String strYgwlSql = "select BINDID,YGWL_FLD1,YGWL_FLD2,YGWL_FLD3,YGWL_FLD4,YGWL_FLD5 "
                                    + " from BO_TJ_GJCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                                    + strUid + "' and YGWL_FLD1='" + oldFrdw
                                    + "' and YGWL_FLD2='" + oldSsyf + "'";
                            List<RowMap> lsYgwlData = DBSql.getMaps(strYgwlSql, new Object[]{});
                            if (lsYgwlData.size() > 0) {
                                for (RowMap rmYgwl : lsYgwlData) {
                                    BO boYgwl = new BO();
                                    boYgwl.set("YGBH", rmYgwl.getString("YGWL_FLD3")); // 员工编号
                                    boYgwl.set("YGXM", rmYgwl.getString("YGWL_FLD4")); // 员工姓名
                                    boYgwl.set("MXJE", rmYgwl.getString("YGWL_FLD5")); // 明细金额
                                    String strYgSql = "select EXT4 from ORGUSER where USERNO='"
                                            + rmYgwl.getString("YGWL_FLD3") + "'";
                                    String strSfzNo = DBSql.getString(strYgSql);
                                    boYgwl.set("SFZCD", strSfzNo); // 身份证号码
                                    lsYgwl.add(boYgwl);
                                    strYgwlDatas = strYgwlDatas + rmYgwl.getString("BINDID");
                                    strYgwlDatas = strYgwlDatas + ",";
                                }
                            }
                        }

                        /* 付款明细 */
                        // 公积金合计
                        if (bdGjHj.compareTo(bdZero) > 0) {
                            boFks = new BO();
                            boFks.set("FKYT", "缴纳住房公积金"); // 用途
                            boFks.set("XJLMXXM", "住房公积金"); // 业务类型
                            boFks.set("XMMC", "无"); // 项目名称
                            boFks.set("FKMXJE", bdGjHj); // 明细金额
                            boFks.set("FKYT_PK", "YT-LC3212-01"); // 用途PK
                            boFks.set("XJLMXXM_PK", "LC3212"); // 业务类型PK
                            boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            bdFkjehj = bdFkjehj.add(bdGjHj);
                        }
                        boFkbxM.set("FKJEHJ", bdFkjehj); // 付款金额合计
                        boFkbxM.set("BXJEHJ", bdBxjehj); // 报销金额合计
                        if (boFkbxM != null) {
                            String title = "公积金报销批量制单-" + oldFrdw;
                            ProcessInstance processInstance = null;
                            if (UtilString.isEmpty(strBm)) {
                                processInstance = SDK.getProcessAPI().createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", strUid, title);
                            } else {
                                String strJzbmId = fyglUtil.getJzbmidByBmqlj(strBm, strUid);
                                processInstance = SDK.getProcessAPI()
                                        .createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", strUid, strJzbmId, null, title, null);
                            }
                            TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks()
                                    .get(0);
                            SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                            SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                            SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", boFkbxM, processInstance, uc);
                            // 公积金成本表是否制单状态更新
                            String strUpdMSql = "update BO_TJ_GJCB set GJCB_FLD16=1 where GJCB_FLD16=0 and CREATEUSER='"
                                    + strUid + "' and GJCB_FLD1='"
                                    + oldFrdw + "'";
                            DBSql.update(strUpdMSql);
                            if (boFks != null) {
                                SDK.getBOAPI().create("BO_TJ_YC_FK_S", boFks, processInstance, uc);
                            }
                            if (lsBxs.size() > 0) {
                                SDK.getBOAPI().create("BO_TJ_YC_BX_S", lsBxs, processInstance, uc);
                            }
                            if (lsYgwl.size() > 0) {
                                // 社保员工往来
                                SDK.getBOAPI().create("BO_TJ_YGWLMX", lsYgwl, processInstance, uc);
                                // 社保员工往来表是否制单状态更新
                                String strUpdDSql = "update BO_TJ_GJCB_YGWL set YGWL_FLD6=1 where YGWL_FLD6=0 and CREATEUSER='"
                                        + strUid + "' and YGWL_FLD1='"
                                        + oldFrdw + "'";
                                DBSql.update(strUpdDSql);
                            }
                            SDK.getTaskAPI().completeTask(taskInst.getId(), strTmpUser);
                        }
                        bdFkjehj = new BigDecimal("0.00");
                        bdBxjehj = new BigDecimal("0.00");
                        bdGjGjgr = new BigDecimal("0.00"); // 公积金个人
                        bdGjQtys = new BigDecimal("0.00"); // 其他应收
                        bdGjHj = new BigDecimal("0.00"); // 公积金合计
                        oldFrdw = rmGjcb.getString("GJCB_FLD1");
                        oldSsyf = rmGjcb.getString("GJCB_FLD5");

                        boFkbxM = new BO();
                        lsBxs = new ArrayList<BO>();
                        lsYgwl = new ArrayList<BO>();

                        String strYgwlJySql = "SELECT NVL(SUM(GJCB_FLD10),0) AS YGWL FROM BO_TJ_GJCB WHERE GJCB_FLD16=0 and CREATEUSER='"
                                + strUid + "' AND GJCB_FLD1='"
                                + rmGjcb.getString("GJCB_FLD1") + "'";
                        Double dYgwlJy = DBSql.getDouble(strYgwlJySql, "YGWL");
                        if (dYgwlJy > 0) {
                            String strYgSql = "SELECT COUNT(YGWL_FLD1) AS YGWL_CNT from BO_TJ_GJCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                                    + strUid + "' and YGWL_FLD1='"
                                    + rmGjcb.getString("GJCB_FLD1") + "' and YGWL_FLD2='" + rmGjcb.getString("GJCB_FLD5") + "'";
                            int iCzCnt = DBSql.getInt(strYgSql, "YGWL_CNT");
                            if (iCzCnt == 0) {
                                String strMsg = rmGjcb.getString("GJCB_FLD1") + "的员工往来数据未导入，导入后再制单";
                                throw new BPMNError("gjcbPlzd", strMsg);
                            }
                        }

                        /* 报销冲账明细 */
//                        String strXmmSql = "select XM_LV3_NM,XM_LV3_PK from BO_TJ_JTXM_DA where XM_LV1_NM='"
//                                + rmGjcb.getString("GJCB_FLD4") + "' and XM_LV2_NM='" + rmGjcb.getString("GJCB_FLD2")
//                                + "' and XM_LV3_NM='" + rmGjcb.getString("GJCB_FLD3") + "'";
//                        RowMap rmXmm = DBSql.getMap(strXmmSql, new Object[]{});

                        // 公积金企业
                        BigDecimal bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmGjcb.get("GJCB_FLD8"))) {
                            bdTmpbx = new BigDecimal(rmGjcb.getString("GJCB_FLD8"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "住房公积金"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3212"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("BXMXJE", rmGjcb.getString("GJCB_FLD8")); // 明细金额
                            strHsbm = rmGjcb.getString("GJCB_FLD3");
                            strBxHsbmSql = "select BM.UNIFIED_CD from BO_TJ_TJFRDW_DA DW,BO_TJ_TJFRBM_DA BM "
                                    + " where DW.UNIFIED_CD=BM.PK_ORG and DW.DEPARTMENTNAME='"
                                    + rmGjcb.get("GJCB_FLD1")
                                    + "' and BM.DEPARTMENTNAME='"
                                    + strHsbm
                                    + "' group by BM.UNIFIED_CD";
                            strHsbmPk = DBSql.getString(strBxHsbmSql);
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }
                        // 公积金个人
                        String strGjGjgr = "0.00";
                        if (!UtilString.isEmpty(rmGjcb.get("GJCB_FLD9"))) {
                            strGjGjgr = rmGjcb.getString("GJCB_FLD9");
                        }
                        bdGjGjgr = bdGjGjgr.add(new BigDecimal(strGjGjgr));
                        // 其他应收
                        String strGjQtys = "0.00";
                        if (!UtilString.isEmpty(rmGjcb.get("GJCB_FLD10"))) {
                            strGjQtys = rmGjcb.getString("GJCB_FLD10");
                        }
                        bdGjQtys = bdGjQtys.add(new BigDecimal(strGjQtys));
                        // 公积金合计
                        String strGjHj = "0.00";
                        if (!UtilString.isEmpty(rmGjcb.get("GJCB_FLD11"))) {
                            strGjHj = rmGjcb.getString("GJCB_FLD11");
                        }
                        bdGjHj = bdGjHj.add(new BigDecimal(strGjHj));

                        // 付款业务主表
                        strBm = rmGjcb.getString("GJCB_FLD17");
                        boFkbxM.set("JBR", rmGjcb.getString("CREATEUSER")); // 经办人
                        // 经办人部门
                        String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='"
                                + rmGjcb.getString("CREATEUSER") + "'";
                        String strDeptId = DBSql.getString(strDeptSql);
                        String strPathName = SDK.getRuleAPI()
                                .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                        boFkbxM.set("JBRBM", strPathName);
                        boFkbxM.set("JSFS", rmGjcb.getString("GJCB_FLD13")); // 结算方式
//                        boFkbxM.set("HTDH", rmGjcb.getString("GJCB_FLD15")); // 合同单号

                        String HTDH=rmGjcb.getString("GJCB_FLD15");
//                        if(HTDH==null||HTDH.isEmpty()){
                        String  DJBH= SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
//                            boFkbxM.set("HTDH", DJBH); // 合同单号
                        boFkbxM.set("DJBH", DJBH);
//                            }else{
////                             boFkbxM.set("HTDH", HTDH); // 合同单号
//                             // 合同信息
//                             String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                     + rmGjcb.getString("GJCB_FLD15") + "'";
//                             RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
////                             boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                             boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
//                            }

                        boFkbxM.set("SKDW", rmGjcb.getString("GJCB_FLD14")); // 收款单位
                        String strGysSql = "select UNIFIED_CD,GYSACCTNO from BO_TJ_GYS_DA where GYSNM='"
                                + rmGjcb.getString("GJCB_FLD14") + "'";
                        RowMap rmGys = DBSql.getMap(strGysSql, new Object[]{});
                        boFkbxM.set("SKDW_PK", rmGys.getString("UNIFIED_CD")); // 收款单位PK
                        boFkbxM.set("SKYGZH", rmGys.getString("GYSACCTNO")); // 银行账号
                        if("公积金扣款专户".equals(boFkbxM.getString("SKDW"))){
                            boFkbxM.set("SKDWZH", "GJJKKZH"); // 银行账号
                        }
                        boFkbxM.set("FKDW", rmGjcb.getString("GJCB_FLD1")); // 付款单位
                        String strFrSql = "select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                                + rmGjcb.getString("GJCB_FLD1") + "'";
                        String strFkdwPk = DBSql.getString(strFrSql);
                        boFkbxM.set("FKDW_PK", strFkdwPk); // 付款单位PK
                        boFkbxM.set("FKTYPE", "1"); // 付款类型
                        boFkbxM.set("YFTYPE", "1"); // 报销类型
//                        String strHsbmSql = "select UNIFIED_CD,DEPARTMENTNAME from BO_TJ_TJFRBM_DA where INSTR(UNIFIED_CD,'ZHB999')>0 and PK_ORG='"
//                                + strFkdwPk + "' and ROWNUM=1";
//                        RowMap rmHsbm = DBSql.getMap(strHsbmSql, new Object[]{});
//                        boFkbxM.set("HSBM", rmHsbm.getString("DEPARTMENTNAME")); // 核算部门
//                        boFkbxM.set("HSBM_PK", rmHsbm.getString("UNIFIED_CD")); // 核算部门PK
                        boFkbxM.set("FKSY", "住房公积金"); // 银行摘要
                        strTmpUser = rmGjcb.getString("CREATEUSER");
                    }
                    lsZbDatas.add(rmGjcb.getString("BINDID"));
                }
                /** 补写 **/
                /* 报销冲账 */
                strBxHsbmSql = "select BM.UNIFIED_CD,BM.DEPARTMENTNAME from BO_TJ_TJFRDW_DA DW,BO_TJ_TJFRBM_DA BM "
                        + " where DW.UNIFIED_CD=BM.PK_ORG and DW.DEPARTMENTNAME='"
                        + oldFrdw
                        + "' and BM.UNIFIED_CD like '%_ZHB999' group by BM.UNIFIED_CD,BM.DEPARTMENTNAME ";
                RowMap rmBxHsbm = DBSql.getMap(strBxHsbmSql, new Object[]{});
                // 公积金个人
                if (bdGjGjgr.compareTo(bdZero) > 0) {
                    boBxs = new BO();
                    boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人公积金"); // 业务类型
                    boBxs.set("XMMC", "无"); // 项目名称
                    boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    boBxs.set("FZLRMXXM_PK", "SZ0414"); // 业务类型PK
                    boBxs.set("BXMXJE", bdGjGjgr); // 明细金额
                    boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                    boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                    lsBxs.add(boBxs);
                    bdBxjehj = bdBxjehj.add(bdGjGjgr);
                }
                // 其他应收
                if (bdGjQtys.compareTo(bdZero) > 0) {
                    boBxs = new BO();
                    boBxs.set("FZLRMXXM", "员工往来"); // 业务类型
                    boBxs.set("XMMC", "无"); // 项目名称
                    boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    boBxs.set("FZLRMXXM_PK", "LC040514"); // 业务类型PK
                    boBxs.set("BXMXJE", bdGjGjgr); // 明细金额
                    boBxs.set("ACCOUNT_DEPARTMENT", rmBxHsbm.getString("DEPARTMENTNAME")); // 核算部门
                    boBxs.set("ACCOUNT_DEPARTMENT_PK", rmBxHsbm.getString("UNIFIED_CD")); // 核算部门PK
                    lsBxs.add(boBxs);
                    bdBxjehj = bdBxjehj.add(bdGjGjgr);

                    /* 社保员工往来(BO_TJ_SBCB_YGWL) */
                    String strYgwlSql = "select BINDID,YGWL_FLD1,YGWL_FLD2,YGWL_FLD3,YGWL_FLD4,YGWL_FLD5 "
                            + " from BO_TJ_GJCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                            + strUid + "' and YGWL_FLD1='" + oldFrdw
                            + "' and YGWL_FLD2='" + oldSsyf + "'";
                    List<RowMap> lsYgwlData = DBSql.getMaps(strYgwlSql, new Object[]{});
                    if (lsYgwlData.size() > 0) {
                        for (RowMap rmYgwl : lsYgwlData) {
                            BO boYgwl = new BO();
                            boYgwl.set("YGBH", rmYgwl.getString("YGWL_FLD3")); // 员工编号
                            boYgwl.set("YGXM", rmYgwl.getString("YGWL_FLD4")); // 员工姓名
                            boYgwl.set("MXJE", rmYgwl.getString("YGWL_FLD5")); // 明细金额
                            String strYgSql = "select EXT4 from ORGUSER where USERNO='"
                                    + rmYgwl.getString("YGWL_FLD3") + "'";
                            String strSfzNo = DBSql.getString(strYgSql);
                            boYgwl.set("SFZCD", strSfzNo); // 身份证号码
                            lsYgwl.add(boYgwl);
                            strYgwlDatas = strYgwlDatas + rmYgwl.getString("BINDID");
                            strYgwlDatas = strYgwlDatas + ",";
                        }
                    }
                }
                /* 付款明细 */
                // 公积金合计
                if (bdGjHj.compareTo(bdZero) > 0) {
                    boFks = new BO();
                    boFks.set("FKYT", "缴纳住房公积金"); // 用途
                    boFks.set("XJLMXXM", "住房公积金"); // 业务类型
                    boFks.set("XMMC", "无"); // 项目名称
                    boFks.set("FKMXJE", bdGjHj); // 明细金额
                    boFks.set("FKYT_PK", "YT-LC3212-01"); // 用途PK
                    boFks.set("XJLMXXM_PK", "LC3212"); // 业务类型PK
                    boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                    bdFkjehj = bdFkjehj.add(bdGjHj);
                }
                boFkbxM.set("FKJEHJ", bdFkjehj); // 付款金额合计
                boFkbxM.set("BXJEHJ", bdBxjehj); // 报销金额合计
                if (boFkbxM != null) {
                    String title = "公积金报销批量制单-" + oldFrdw;
                    ProcessInstance processInstance = null;
                    if (UtilString.isEmpty(strBm)) {
                        processInstance = SDK.getProcessAPI().createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", strUid, title);
                    } else {
                        String strJzbmId = fyglUtil.getJzbmidByBmqlj(strBm, strUid);
                        processInstance = SDK.getProcessAPI()
                                .createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", strUid, strJzbmId, null, title, null);
                    }
                    TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
                    SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                    SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                    SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", boFkbxM, processInstance, uc);
                    // 公积金成本表是否制单状态更新
                    String strUpdMSql = "update BO_TJ_GJCB set GJCB_FLD16=1 where GJCB_FLD16=0 and CREATEUSER='"
                            + strUid + "' and GJCB_FLD1='"
                            + oldFrdw + "'";
                    DBSql.update(strUpdMSql);
                    if (boFks != null) {
                        SDK.getBOAPI().create("BO_TJ_YC_FK_S", boFks, processInstance, uc);
                    }
                    if (lsBxs.size() > 0) {
                        SDK.getBOAPI().create("BO_TJ_YC_BX_S", lsBxs, processInstance, uc);
                    }
                    if (lsYgwl.size() > 0) {
                        // 社保员工往来
                        SDK.getBOAPI().create("BO_TJ_YGWLMX", lsYgwl, processInstance, uc);
                        // 公积金员工往来是否制单状态更新
                        String strUpdDSql = "update BO_TJ_GJCB_YGWL set YGWL_FLD6=1 where YGWL_FLD6=0 and CREATEUSER='"
                                + strUid + "' and YGWL_FLD1='"
                                + oldFrdw + "'";
                        DBSql.update(strUpdDSql);
                    }
                    SDK.getTaskAPI().completeTask(taskInst.getId(), strTmpUser);
                }
            }
            if (lsZbDatas.size() > 0) {
                for (String strTmpBindid : lsZbDatas) {
                    // 将导入的数据迁移到台账表
                    SDK.getBOAPI().query("BO_TJ_GJCB").addQuery("BINDID=", strTmpBindid)
                            .copyTo("BO_TJ_GJCB_TZ", strTmpBindid).exec();
                    // 批量制单后，移除导入数据
                    SDK.getBOAPI().removeByBindId("BO_TJ_GJCB", strTmpBindid);
                }
            }
            if (strYgwlDatas.length() > 0) {
                strYgwlDatas = strYgwlDatas.substring(0, strYgwlDatas.length() - 1);
                String[] arrYgwlBindid = strYgwlDatas.split(",");
                for (String strYgwlTmdid : arrYgwlBindid) {
                    // 将导入的数据迁移到台账表
                    SDK.getBOAPI().query("BO_TJ_GJCB_YGWL").addQuery("BINDID=", strYgwlTmdid)
                            .copyTo("BO_TJ_GJCB_YGWL_TZ", strYgwlTmdid).exec();
                    SDK.getBOAPI().removeByBindId("BO_TJ_GJCB_YGWL", strYgwlTmdid);
                }
            }
            ro.ok("公积金报销批量制单成功");
            ro.setData("");
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }

    /**
     * 工资计提批量制单
     *
     * @param uc
     * @param inParams
     * @return
     */
    @Mapping("com.tojoy.apps.fygl.fkyw.gzjtPlzd")
    public String gzjtPlzd(UserContext uc, String inParams, String dept) {
        ResponseObject ro = ResponseObject.newOkResponse();
        System.out.println("工资计提批量制单勾选:" + inParams);
        try {
            BigDecimal bdZero = new BigDecimal("0.00");
            BigDecimal bdToFs = new BigDecimal("-1");
            String strUid = uc.getUID();
            String strBm = "";
            List<String> lsZbDatas = new ArrayList<String>();
//            String[] arrInData = inParams.split(",");
//            List<String> lsIndata = new ArrayList<String>();
//            for (String strSlId : arrInData) {
//                lsIndata.add(strSlId);
//            }
//            String strCxtj = fyglUtil.getOracleSQLIn(lsIndata, lsIndata.size(), "BINDID");
            /** 工资计提 **/
            String strSql4 = "select BINDID,CREATEUSER,GZJT_FLD1,GZJT_FLD2,GZJT_FLD3,GZJT_FLD4,GZJT_FLD5,GZJT_FLD6,"
                    + "GZJT_FLD7,GZJT_FLD8,GZJT_FLD9,GZJT_FLD10,GZJT_FLD11,GZJT_FLD12,GZJT_FLD13,"
                    + "GZJT_FLD14,GZJT_FLD15,GZJT_FLD16,GZJT_FLD17,GZJT_FLD18,GZJT_FLD20 from BO_TJ_GZJT where GZJT_FLD19=0 and CREATEUSER='"
                    + strUid + "' ORDER BY GZJT_FLD1";
            System.out.println("工资计提批量制单SQL:" + strSql4);
            List<RowMap> lsGzjt = DBSql.getMaps(strSql4, new Object[]{});
            String strHsbm = "";
            String strHsbmPk = "";
            String strBxHsbmSql = "";
            if (lsGzjt.size() > 0) {
                BigDecimal bdBxjehj = new BigDecimal("0.00");
                String oldFrdw = "";
                String strTmpUser = "";
                BO boFkbxM = new BO();
                BO boBxs = new BO();
                List<BO> lsBxs = new ArrayList<BO>();
                for (RowMap rmGzjt : lsGzjt) {
                    if (UtilString.isEmpty(oldFrdw) || oldFrdw.equals(rmGzjt.get("GZJT_FLD1"))) {
                        /* 报销冲账明细 */
//                        String strXmmSql = "select XM_LV3_NM,XM_LV3_PK from BO_TJ_JTXM_DA where XM_LV1_NM='"
//                                + rmGzjt.getString("GZJT_FLD4") + "' and XM_LV2_NM='" + rmGzjt.getString("GZJT_FLD2")
//                                + "' and XM_LV3_NM='" + rmGzjt.getString("GZJT_FLD3") + "'";
//                        RowMap rmXmm = DBSql.getMap(strXmmSql, new Object[]{});
                        strHsbm = rmGzjt.getString("GZJT_FLD3");
                        strBxHsbmSql = "select BM.UNIFIED_CD from BO_TJ_TJFRDW_DA DW,BO_TJ_TJFRBM_DA BM "
                                + " where DW.UNIFIED_CD=BM.PK_ORG and DW.DEPARTMENTNAME='"
                                + rmGzjt.get("GZJT_FLD1")
                                + "' and BM.DEPARTMENTNAME='"
                                + strHsbm
                                + "' group by BM.UNIFIED_CD";
                        strHsbmPk = DBSql.getString(strBxHsbmSql);
                        // 应发工资
                        BigDecimal bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD9"))) {
                            bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD9"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "工资"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3201"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD9")); // 明细金额
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }
                        // 养老单位（16%）
                        bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD10"))) {
                            bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD10"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "养老保险"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3206"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD10")); // 明细金额
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }
                        // 失业单位（0.5%）
                        bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD11"))) {
                            bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD11"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "失业保险"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3208"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD11")); // 明细金额
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }
                        // 工伤保险（0.4%）
                        bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD12"))) {
                            bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD12"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "工伤保险"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3209"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD12")); // 明细金额
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }
                        // 医疗单位（9.8%）
                        bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD13"))) {
                            bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD13"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "医疗保险"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3207"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD13")); // 明细金额
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }
                        // 公积金企业
                        bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD14"))) {
                            bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD14"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "住房公积金"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3212"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD14")); // 明细金额
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }
                        if (UtilString.isEmpty(oldFrdw)) {
                            oldFrdw = rmGzjt.getString("GZJT_FLD1");
                            strBm = rmGzjt.getString("GZJT_FLD20");
                            /* 付款业务主表 */
                            boFkbxM = new BO();
                            boFkbxM.set("JBR", rmGzjt.getString("CREATEUSER")); // 经办人
                            // 经办人部门
                            String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='"
                                    + rmGzjt.getString("CREATEUSER") + "'";
                            String strDeptId = DBSql.getString(strDeptSql);
                            String strPathName = SDK.getRuleAPI()
                                    .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                            boFkbxM.set("JBRBM", strPathName);
                            boFkbxM.set("JSFS", rmGzjt.getString("GZJT_FLD16")); // 结算方式

                            String  HTDH=rmGzjt.getString("GZJT_FLD18");
//                            if(HTDH==null||HTDH.isEmpty()){
                            String  DJBH= SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
//                                boFkbxM.set("HTDH", DJBH); // 合同单号
                            boFkbxM.set("DJBH", DJBH);
//                            }else{
////                            boFkbxM.set("HTDH", rmGzjt.getString("GZJT_FLD18")); // 合同单号
//                            // 合同信息
//                            String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                    + rmGzjt.getString("GZJT_FLD18") + "'";
//                            RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
////                            boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                            boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
//                            }
                            boFkbxM.set("SKDW", rmGzjt.getString("GZJT_FLD17")); // 收款单位
                            String strGysSql = "select UNIFIED_CD,GYSACCTNO from BO_TJ_GYS_DA where GYSNM='"
                                    + rmGzjt.getString("GZJT_FLD17") + "'";
                            RowMap rmGys = DBSql.getMap(strGysSql, new Object[]{});
                            boFkbxM.set("SKDW_PK", rmGys.getString("UNIFIED_CD")); // 收款单位PK
                            boFkbxM.set("SKYGZH", rmGys.getString("GYSACCTNO")); // 银行账号
                            boFkbxM.set("FKDW", rmGzjt.getString("GZJT_FLD1")); // 付款单位
                            String strFrSql = "select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                                    + rmGzjt.getString("GZJT_FLD1") + "'";
                            String strFkdwPk = DBSql.getString(strFrSql);
                            boFkbxM.set("FKDW_PK", strFkdwPk); // 付款单位PK
                            boFkbxM.set("YFTYPE", "1"); // 报销类型
//                            String strHsbmSql = "select UNIFIED_CD,DEPARTMENTNAME from BO_TJ_TJFRBM_DA where INSTR(UNIFIED_CD,'ZHB999')>0 and PK_ORG='"
//                                    + strFkdwPk + "' and ROWNUM=1";
//                            RowMap rmHsbm = DBSql.getMap(strHsbmSql, new Object[]{});
//                            boFkbxM.set("HSBM", rmHsbm.getString("DEPARTMENTNAME")); // 核算部门
//                            boFkbxM.set("HSBM_PK", rmHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            boFkbxM.set("FKSY", "工资"); // 银行摘要
                            strTmpUser = rmGzjt.getString("CREATEUSER");
                        }
                    } else if (!oldFrdw.equals(rmGzjt.get("GZJT_FLD1"))) {
                        boFkbxM.set("BXJEHJ", bdBxjehj); // 报销金额合计
                        if (boFkbxM != null) {
                            String title = "工资计提批量制单" + oldFrdw;
                            ProcessInstance processInstance = SDK.getProcessAPI().createProcessInstance(
                                    "obj_fd6a8933299e4d4481e7dbd75ed0dadc", uc.getUID(), title);
                            TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks()
                                    .get(0);
                            SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                            SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                            SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", boFkbxM, processInstance, uc);
                            // 工资计提表是否制单状态更新
                            String strUpdMSql = "update BO_TJ_GZJT set GZJT_FLD19=1 where GZJT_FLD19=0 and CREATEUSER='"
                                    + strUid + "' and GZJT_FLD1='"
                                    + oldFrdw + "'";
                            DBSql.update(strUpdMSql);
                            if (lsBxs.size() > 0) {
                                SDK.getBOAPI().create("BO_TJ_YC_BX_S", lsBxs, processInstance, uc);
                            }
                            SDK.getTaskAPI().completeTask(taskInst.getId(), strTmpUser);
                        }
                        bdBxjehj = new BigDecimal("0.00");
                        oldFrdw = rmGzjt.getString("GZJT_FLD1");

                        boFkbxM = new BO();
                        lsBxs = new ArrayList<BO>();

                        /* 报销冲账明细 */
//                        String strXmmSql = "select XM_LV3_NM,XM_LV3_PK from BO_TJ_JTXM_DA where XM_LV1_NM='"
//                                + rmGzjt.getString("GZJT_FLD4") + "' and XM_LV2_NM='" + rmGzjt.getString("GZJT_FLD2")
//                                + "' and XM_LV3_NM='" + rmGzjt.getString("GZJT_FLD3") + "'";
//                        RowMap rmXmm = DBSql.getMap(strXmmSql, new Object[]{});
                        strHsbm = rmGzjt.getString("GZJT_FLD3");
                        strBxHsbmSql = "select BM.UNIFIED_CD from BO_TJ_TJFRDW_DA DW,BO_TJ_TJFRBM_DA BM "
                                + " where DW.UNIFIED_CD=BM.PK_ORG and DW.DEPARTMENTNAME='"
                                + rmGzjt.get("GZJT_FLD1")
                                + "' and BM.DEPARTMENTNAME='"
                                + strHsbm
                                + "' group by BM.UNIFIED_CD";
                        strHsbmPk = DBSql.getString(strBxHsbmSql);
                        // 应发工资
                        BigDecimal bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD9"))) {
                            bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD9"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "工资"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3201"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD9")); // 明细金额
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }
                        // 养老单位（16%）
                        bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD10"))) {
                            bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD10"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "养老保险"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3206"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD10")); // 明细金额
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }
                        // 失业单位（0.5%）
                        bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD11"))) {
                            bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD11"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "失业保险"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3208"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD11")); // 明细金额
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }
                        // 工伤保险（0.4%）
                        bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD12"))) {
                            bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD12"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "工伤保险"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3209"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD12")); // 明细金额
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }
                        // 医疗单位（9.8%）
                        bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD13"))) {
                            bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD13"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "医疗保险"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3207"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD13")); // 明细金额
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }
                        // 公积金企业
                        bdTmpbx = new BigDecimal("0.00");
                        if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD14"))) {
                            bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD14"));
                        }
                        if (bdTmpbx.compareTo(bdZero) > 0) {
                            boBxs = new BO();
                            boBxs.set("FZLRMXXM", "住房公积金"); // 业务类型
                            boBxs.set("FZLRMXXM_PK", "LC3212"); // 业务类型PK
                            boBxs.set("XMMC", "无"); // 项目名称
                            boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                            boBxs.set("ACCOUNT_DEPARTMENT", strHsbm); // 核算部门
                            boBxs.set("ACCOUNT_DEPARTMENT_PK", strHsbmPk); // 核算部门PK
                            boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD14")); // 明细金额
                            lsBxs.add(boBxs);
                            bdBxjehj = bdBxjehj.add(bdTmpbx);
                        }

                        /* 付款业务主表 */
                        boFkbxM.set("JBR", rmGzjt.getString("CREATEUSER")); // 经办人
                        // 经办人部门
                        String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='"
                                + rmGzjt.getString("CREATEUSER") + "'";
                        String strDeptId = DBSql.getString(strDeptSql);
                        String strPathName = SDK.getRuleAPI()
                                .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                        boFkbxM.set("JBRBM", strPathName);
                        boFkbxM.set("JSFS", rmGzjt.getString("GZJT_FLD16")); // 结算方式
//                        boFkbxM.set("HTDH", rmGzjt.getString("GZJT_FLD18")); // 合同单号

                        String HTDH=rmGzjt.getString("GZJT_FLD18");
//                        if(HTDH==null||HTDH.isEmpty()){
                        String  DJBH= SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
//                            boFkbxM.set("HTDH", DJBH); // 合同单号
                        boFkbxM.set("DJBH", DJBH);
//                            }else{
////                             boFkbxM.set("HTDH", HTDH); // 合同单号
//                             // 合同信息
//                             String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                     + rmGzjt.getString("GZJT_FLD18") + "'";
//                             RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
////                             boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                             boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
//                            }

//                        // 合同信息
//                        String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                + rmGzjt.getString("GZJT_FLD18") + "'";
//                        RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
//                        boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                        boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
                        boFkbxM.set("SKDW", rmGzjt.getString("GZJT_FLD17")); // 收款单位
                        String strGysSql = "select UNIFIED_CD,GYSACCTNO from BO_TJ_GYS_DA where GYSNM='"
                                + rmGzjt.getString("GZJT_FLD17") + "'";
                        RowMap rmGys = DBSql.getMap(strGysSql, new Object[]{});
                        boFkbxM.set("SKDW_PK", rmGys.getString("UNIFIED_CD")); // 收款单位PK
                        boFkbxM.set("SKYGZH", rmGys.getString("GYSACCTNO")); // 银行账号
                        boFkbxM.set("FKDW", rmGzjt.getString("GZJT_FLD1")); // 付款单位
                        String strFrSql = "select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                                + rmGzjt.getString("GZJT_FLD1") + "'";
                        String strFkdwPk = DBSql.getString(strFrSql);
                        boFkbxM.set("FKDW_PK", strFkdwPk); // 付款单位PK
                        boFkbxM.set("YFTYPE", "1"); // 报销类型
//                        String strHsbmSql = "select UNIFIED_CD,DEPARTMENTNAME from BO_TJ_TJFRBM_DA where INSTR(UNIFIED_CD,'ZHB999')>0 and PK_ORG='"
//                                + strFkdwPk + "' and ROWNUM=1";
//                        RowMap rmHsbm = DBSql.getMap(strHsbmSql, new Object[]{});
//                        boFkbxM.set("HSBM", rmHsbm.getString("DEPARTMENTNAME")); // 核算部门
//                        boFkbxM.set("HSBM_PK", rmHsbm.getString("UNIFIED_CD")); // 核算部门PK
                        boFkbxM.set("FKSY", "工资"); // 银行摘要
                        strTmpUser = rmGzjt.getString("CREATEUSER");
                    }
                    lsZbDatas.add(rmGzjt.getString("BINDID"));
                }
                boFkbxM.set("BXJEHJ", bdBxjehj); // 报销金额合计
                if (boFkbxM != null) {
                    String title = "工资计提批量制单" + oldFrdw;
                    ProcessInstance processInstance = null;
                    if (UtilString.isEmpty(strBm)) {
                        processInstance = SDK.getProcessAPI().createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", strUid, title);
                    } else {
                        String strJzbmId = fyglUtil.getJzbmidByBmqlj(strBm, strUid);
                        processInstance = SDK.getProcessAPI()
                                .createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", strUid, strJzbmId, null, title, null);
                    }
                    TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
                    SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                    SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                    SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", boFkbxM, processInstance, uc);
                    // 工资计提表是否制单状态更新
                    String strUpdMSql = "update BO_TJ_GZJT set GZJT_FLD19=1 where GZJT_FLD19=0 and CREATEUSER='"
                            + strUid + "' and GZJT_FLD1='"
                            + oldFrdw + "'";
                    DBSql.update(strUpdMSql);
                    if (lsBxs.size() > 0) {
                        SDK.getBOAPI().create("BO_TJ_YC_BX_S", lsBxs, processInstance, uc);
                    }
                    SDK.getTaskAPI().completeTask(taskInst.getId(), strTmpUser);
                }
            }
            if (lsZbDatas.size() > 0) {
                for (String strTmpBindid : lsZbDatas) {
                    // 将导入的数据迁移到台账表
                    SDK.getBOAPI().query("BO_TJ_GZJT").addQuery("BINDID=", strTmpBindid)
                            .copyTo("BO_TJ_GZJT_TZ", strTmpBindid).exec();
                    // 批量制单后，移除导入数据
                    SDK.getBOAPI().removeByBindId("BO_TJ_GZJT", strTmpBindid);
                }
            }

            ro.put("res", "工资计提批量制单成功");
            ro.setData("");
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }

    /**
     * 人力成本核算批量制单
     *
     * @param uc
     * @param zdType 成本核算类型(1:工资成本、2:社保成本、3:公积金成本、4:工资计提)
     * @return
     * @author zhangzhidong
     */
    @Mapping("com.tojoy.apps.fygl.fkyw.rlcbHsPlzd")
    public String rlcbHsPlzd(UserContext uc, String zdType, String dept) {
        ResponseObject ro = ResponseObject.newOkResponse();
        try {

            String strUid = uc.getUID();
            String sql0="select GZCB_FLD1 from  BO_TJ_GZCB  where GZCB_FLD24=0 and CREATEUSER='" + strUid + "' ";
            String sql="";
            String ts="";
            String fkdw="GZCB_FLD1";
            String UNIFIED="DEPARTMENTNAME";
            System.out.println("com.tojoy.apps.fygl.fkyw.rlcbHsPlzd_dept:"+dept);
            if(!dept.isEmpty()){
                if(dept.indexOf("企服总部")>-1||dept.indexOf("平台集团")>-1||dept.indexOf("网科集团")>-1){
                    sql=fkdw+" in (select "+UNIFIED+"  from  BO_TJ_TJFRDW_DA  where JTNM <>'企服总部' and JTNM <>'平台集团'  and JTNM <>'网科集团' and  JTNM <>'开发集团' and JTNM <>'孵化集团'  )";
                    ts="为非上市法人单位";
                }else{
                    sql=fkdw+" in (select "+UNIFIED+"  from  BO_TJ_TJFRDW_DA  where JTNM ='企服总部' or JTNM ='平台集团'  or JTNM ='网科集团'  or JTNM ='开发集团' or JTNM ='孵化集团' )";
                    ts="为上市法人单位";
                }
            }
            //法人单位
            String  frdw= SDK.getRuleAPI().executeAtScript("@sqlSet("+sql0+sql+",|)");
            if(!frdw.isEmpty()){

                DBSql.update("DELETE  FROM BO_TJ_GZCB WHERE  GZCB_FLD24=0 and CREATEUSER='" + strUid + "' ");
                ro.put("res","法人单位为："+frdw+" "+ts+"请删除后再次制单！！！！");
                return ro.toString();
            }



            BigDecimal bdZero = new BigDecimal("0.00");
            BigDecimal bdToFs = new BigDecimal("-1");
            if ("1".equals(zdType)) {
                /** 工资成本 **/
                String strSql1 = "select CREATEUSER,GZCB_FLD1,GZCB_FLD2,GZCB_FLD3,GZCB_FLD4,GZCB_FLD5,"
                        + "GZCB_FLD6,GZCB_FLD7,GZCB_FLD8,GZCB_FLD9,GZCB_FLD10,GZCB_FLD11,"
                        + "GZCB_FLD12,GZCB_FLD13,GZCB_FLD14,GZCB_FLD15,GZCB_FLD16,GZCB_FLD17,"
                        + "GZCB_FLD18,GZCB_FLD19,GZCB_FLD20,GZCB_FLD21,GZCB_FLD22,GZCB_FLD23,GZCB_FLD24 "
                        + " from BO_TJ_GZCB where GZCB_FLD24=0 and CREATEUSER='" + strUid + "' ORDER BY GZCB_FLD1";
                List<RowMap> lsGzcb = DBSql.getMaps(strSql1, new Object[]{});
                if (lsGzcb.size() > 0) {
                    BigDecimal bdFkjehj = new BigDecimal("0.00");
                    BigDecimal bdBxjehj = new BigDecimal("0.00");
                    String oldFrdw = "";
                    String oldSsyf = "";
                    String strTmpUser = "";
                    BO boFkbxM = new BO();
                    BO boFks = new BO();
                    BO boBxs = new BO();
                    List<BO> lsBxs = new ArrayList<BO>();
                    List<BO> lsYgwl = new ArrayList<BO>();

                    BigDecimal bdGzDb = new BigDecimal("0.00"); // 大病
                    BigDecimal bdGzYl = new BigDecimal("0.00"); // 养老
                    BigDecimal bdGzSy = new BigDecimal("0.00"); // 失业
                    BigDecimal bdGzQt = new BigDecimal("0.00"); // 其他保险
                    BigDecimal bdGzGjj = new BigDecimal("0.00"); // 公积金
                    BigDecimal bdGzSds = new BigDecimal("0.00"); // 个人所得税
                    BigDecimal bdGzYgwl = new BigDecimal("0.00"); // 其他扣款（包括未领工资、其他应收员工及其他扣款等）
                    BigDecimal bdGzSf = new BigDecimal("0.00"); // 实发工资
                    for (RowMap rmGzcb : lsGzcb) {
                        if (UtilString.isEmpty(oldFrdw) || oldFrdw.equals(rmGzcb.get("GZCB_FLD1"))) {
                            /* 报销冲账明细 */
                            String strXmmSql = "select XM_LV3_NM,XM_LV3_PK from BO_TJ_JTXM_DA where XM_LV1_NM='"
                                    + rmGzcb.getString("GZCB_FLD4") + "' and XM_LV2_NM='" + rmGzcb.getString("GZCB_FLD2")
                                    + "' and XM_LV3_NM='" + rmGzcb.getString("GZCB_FLD3") + "'";
                            RowMap rmXmm = DBSql.getMap(strXmmSql, new Object[]{});

                            // 应发工资
                            BigDecimal bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD9"))) {
                                bdTmpbx = new BigDecimal(rmGzcb.getString("GZCB_FLD9"));
                            }

                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "工资"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "LC3201"); // 业务类型PK
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmGzcb.getString("GZCB_FLD9")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }

                            // 大病
                            String strGzDb = "0.00";
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD10"))) {
                                strGzDb = rmGzcb.getString("GZCB_FLD10");
                            }
                            bdGzDb = bdGzDb.add(new BigDecimal(strGzDb));
                            // 养老
                            String strGzYl = "0.00";
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD11"))) {
                                strGzYl = rmGzcb.getString("GZCB_FLD11");
                            }
                            bdGzYl = bdGzYl.add(new BigDecimal(strGzYl));
                            // 失业
                            String strGzSy = "0.00";
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD12"))) {
                                strGzSy = rmGzcb.getString("GZCB_FLD12");
                            }
                            bdGzSy = bdGzSy.add(new BigDecimal(strGzSy));
                            // 其他保险
                            String strGzQt = "0.00";
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD13"))) {
                                strGzQt = rmGzcb.getString("GZCB_FLD13");
                            }
                            bdGzQt = bdGzQt.add(new BigDecimal(strGzQt));
                            // 公积金
                            String strGzGjj = "0.00";
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD14"))) {
                                strGzGjj = rmGzcb.getString("GZCB_FLD14");
                            }
                            bdGzGjj = bdGzGjj.add(new BigDecimal(strGzGjj));
                            // 个人所得税
                            String strGzSds = "0.00";
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD17"))) {
                                strGzSds = rmGzcb.getString("GZCB_FLD17");
                            }
                            bdGzSds = bdGzSds.add(new BigDecimal(strGzSds));
                            // 其他扣款（包括未领工资、其他应收员工及其他扣款等）
                            String strGzYgwl = "0.00";
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD19"))) {
                                strGzYgwl = rmGzcb.getString("GZCB_FLD19");
                            }
                            bdGzYgwl = bdGzYgwl.add(new BigDecimal(strGzYgwl));
                            // 实发工资
                            String strGzSf = "0.00";
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD20"))) {
                                strGzSf = rmGzcb.getString("GZCB_FLD20");
                            }
                            bdGzSf = bdGzSf.add(new BigDecimal(strGzSf));

                            if (UtilString.isEmpty(oldFrdw)) {
                                String strYgwlJySql = "SELECT NVL(SUM(GZCB_FLD19),0) AS YGWL FROM BO_TJ_GZCB WHERE GZCB_FLD24=0 and CREATEUSER='"
                                        + strUid + "' AND GZCB_FLD1='"
                                        + rmGzcb.getString("GZCB_FLD1") + "'";
                                Double dYgwlJy = DBSql.getDouble(strYgwlJySql, "YGWL");
                                if (dYgwlJy > 0) {
                                    String strYgSql = "SELECT COUNT(YGWL_FLD1) AS YGWL_CNT from BO_TJ_GZCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                                            + strUid + "' and YGWL_FLD1='"
                                            + rmGzcb.getString("GZCB_FLD1") + "' and YGWL_FLD2='" + rmGzcb.getString("GZCB_FLD5") + "'";
                                    int iCzCnt = DBSql.getInt(strYgSql, "YGWL_CNT");
                                    if (iCzCnt == 0) {
                                        String strMsg = rmGzcb.getString("GZCB_FLD1") + "的员工往来数据未导入，导入后再制单";
                                        throw new BPMNError("rlcbHsPlzd", strMsg);
                                    }
                                }

                                oldFrdw = rmGzcb.getString("GZCB_FLD1");
                                oldSsyf = rmGzcb.getString("GZCB_FLD5");
                                /* 付款业务主表 */
                                boFkbxM = new BO();
                                boFkbxM.set("JBR", rmGzcb.getString("CREATEUSER")); // 经办人
                                // 经办人部门
                                String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='"
                                        + rmGzcb.getString("CREATEUSER") + "'";
                                String strDeptId = DBSql.getString(strDeptSql);
                                String strPathName = SDK.getRuleAPI()
                                        .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                                boFkbxM.set("JBRBM", strPathName);
                                boFkbxM.set("JSFS", rmGzcb.getString("GZCB_FLD21")); // 结算方式
                                String  HTDH=rmGzcb.getString("GZCB_FLD23");
//                                if(HTDH==null||HTDH.isEmpty()){
                                String  DJBH= SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
//                                    boFkbxM.set("HTDH", DJBH); // 合同单号
                                boFkbxM.set("DJBH", DJBH);
//                                }else{
//
////                                boFkbxM.set("HTDH", rmGzcb.getString("GZCB_FLD23")); // 合同单号
//                                // 合同信息
//                                String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                        + rmGzcb.getString("GZCB_FLD23") + "'";
//                                RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
////                                boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                                boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
//                                    }
                                boFkbxM.set("SKDW", rmGzcb.getString("GZCB_FLD22")); // 收款单位
                                String strGysSql = "select UNIFIED_CD,GYSACCTNO from BO_TJ_GYS_DA where GYSNM='"
                                        + rmGzcb.getString("GZCB_FLD22") + "'";
                                RowMap rmGys = DBSql.getMap(strGysSql, new Object[]{});
                                boFkbxM.set("SKDW_PK", rmGys.getString("UNIFIED_CD")); // 收款单位PK
                                boFkbxM.set("SKYGZH", rmGys.getString("GYSACCTNO")); // 银行账号
                                if("工资奖金代发户".equals(boFkbxM.getString("SKDW"))){
                                    boFkbxM.set("SKDWZH", "GZJJDFH"); // 银行账号
                                }else if("社保扣款专户".equals(boFkbxM.getString("SKDW"))){
                                    boFkbxM.set("SKDWZH", "SBKKZH"); // 银行账号
                                }else  if("公积金扣款专户".equals(boFkbxM.getString("SKDW"))){
                                    boFkbxM.set("SKDWZH", "GJJKKZH"); // 银行账号
                                }
                                boFkbxM.set("FKDW", rmGzcb.getString("GZCB_FLD1")); // 付款单位
                                String strFrSql = "select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                                        + rmGzcb.getString("GZCB_FLD1") + "'";
                                String strFkdwPk = DBSql.getString(strFrSql);
                                boFkbxM.set("FKDW_PK", strFkdwPk); // 付款单位PK
                                boFkbxM.set("FKTYPE", "1"); // 付款类型
                                boFkbxM.set("YFTYPE", "1"); // 报销类型
                                String strHsbmSql = "select UNIFIED_CD,DEPARTMENTNAME from BO_TJ_TJFRBM_DA where INSTR(UNIFIED_CD,'ZHB999')>0 and PK_ORG='"
                                        + strFkdwPk + "' and ROWNUM=1";
                                RowMap rmHsbm = DBSql.getMap(strHsbmSql, new Object[]{});
                                boFkbxM.set("HSBM", rmHsbm.getString("DEPARTMENTNAME")); // 核算部门
                                boFkbxM.set("HSBM_PK", rmHsbm.getString("UNIFIED_CD")); // 核算部门PK
                                boFkbxM.set("FKSY", "工资"); // 银行摘要
                                strTmpUser = rmGzcb.getString("CREATEUSER");
                            }
                        } else if (!oldFrdw.equals(rmGzcb.get("GZCB_FLD1"))) {
                            /* 报销冲账明细 */
                            // 大病
                            if (bdGzDb.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人医疗保险"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "SZ0411"); // 业务类型PK
                                boBxs.set("XMMC", "无"); // 项目名称
                                boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                boBxs.set("BXMXJE", bdGzDb.multiply(bdToFs)); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.subtract(bdGzDb);
                            }

                            // 养老
                            if (bdGzYl.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人养老保险"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "SZ0410"); // 业务类型PK
                                boBxs.set("XMMC", "无"); // 项目名称
                                boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                boBxs.set("BXMXJE", bdGzYl.multiply(bdToFs)); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.subtract(bdGzYl);
                            }

                            // 失业
                            if (bdGzSy.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人失业保险"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "SZ0412"); // 业务类型PK
                                boBxs.set("XMMC", "无"); // 项目名称
                                boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                boBxs.set("BXMXJE", bdGzSy.multiply(bdToFs)); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.subtract(bdGzSy);
                            }

                            // 其他保险
                            if (bdGzQt.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人其他社保"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "SZ0413"); // 业务类型PK
                                boBxs.set("XMMC", "无"); // 项目名称
                                boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                boBxs.set("BXMXJE", bdGzQt.multiply(bdToFs)); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.subtract(bdGzQt);
                            }

                            // 公积金
                            if (bdGzGjj.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人公积金"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "SZ0414"); // 业务类型PK
                                boBxs.set("XMMC", "无"); // 项目名称
                                boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                boBxs.set("BXMXJE", bdGzGjj.multiply(bdToFs)); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.subtract(bdGzGjj);
                            }

                            // 个人所得税
                            if (bdGzSds.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-工资个人所得税"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "SZ0415"); // 业务类型PK
                                boBxs.set("XMMC", "无"); // 项目名称
                                boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                boBxs.set("BXMXJE", bdGzSds.multiply(bdToFs)); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.subtract(bdGzSds);
                            }

                            // 其他扣款
                            if (bdGzYgwl.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "员工往来"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "LC040514"); // 业务类型PK
                                boBxs.set("XMMC", "无"); // 项目名称
                                boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                boBxs.set("BXMXJE", bdGzYgwl.multiply(bdToFs)); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.subtract(bdGzYgwl);

                                /* 社保员工往来(BO_TJ_GZCB_YGWL) */
                                String strYgwlSql = "select YGWL_FLD1,YGWL_FLD2,YGWL_FLD3,YGWL_FLD4,YGWL_FLD5 "
                                        + " from BO_TJ_GZCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                                        + strUid + "' and YGWL_FLD1='" + oldFrdw
                                        + "' and YGWL_FLD2='" + oldSsyf + "'";
                                List<RowMap> lsYgwlData = DBSql.getMaps(strYgwlSql, new Object[]{});
                                if (lsYgwlData.size() > 0) {
                                    for (RowMap rmYgwl : lsYgwlData) {
                                        BO boYgwl = new BO();
                                        String strYgwlFld5 = "0.00";
                                        if (!UtilString.isEmpty(rmYgwl.get("YGWL_FLD5"))) {
                                            strYgwlFld5 = rmYgwl.getString("YGWL_FLD5");
                                        }
                                        BigDecimal bdYgwlMx = new BigDecimal(strYgwlFld5);
                                        boYgwl.set("YGBH", rmYgwl.getString("YGWL_FLD3")); // 员工编号
                                        boYgwl.set("YGXM", rmYgwl.getString("YGWL_FLD4")); // 员工姓名
                                        boYgwl.set("MXJE", bdYgwlMx.multiply(bdToFs)); // 明细金额
                                        String strYgSql = "select EXT4 from ORGUSER where USERNO='"
                                                + rmYgwl.getString("YGWL_FLD3") + "'";
                                        String strSfzNo = DBSql.getString(strYgSql);
                                        boYgwl.set("SFZCD", strSfzNo); // 身份证号码
                                        lsYgwl.add(boYgwl);
                                    }
                                }
                            }

                            /* 付款明细 */
                            // 实发工资
                            if (bdGzSf.compareTo(bdZero) > 0) {
                                boFks = new BO();
                                boFks.set("FKYT", "发放工资"); // 用途
                                boFks.set("XJLMXXM", "工资"); // 业务类型
                                boFks.set("XMMC", "无"); // 项目名称
                                boFks.set("FKMXJE", bdGzSf); // 明细金额
                                boFks.set("FKYT_PK", "YT-LC3201-01"); // 用途PK
                                boFks.set("XJLMXXM_PK", "LC3201"); // 业务类型PK
                                boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                bdFkjehj = bdFkjehj.add(bdGzSf);
                            }
                            boFkbxM.set("FKJEHJ", bdFkjehj); // 付款金额合计
                            boFkbxM.set("BXJEHJ", bdBxjehj); // 报销金额合计
                            if (boFkbxM != null) {
                                String title = "工资报销批量制单-" + oldFrdw;
                                ProcessInstance processInstance = SDK.getProcessAPI().createProcessInstance(
                                        "obj_fd6a8933299e4d4481e7dbd75ed0dadc", uc.getUID(), title);
                                TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks()
                                        .get(0);
                                SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                                SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                                SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", boFkbxM, processInstance, uc);
                                // 工资成本表是否制单状态更新
                                String strUpdMSql = "update BO_TJ_GZCB set GZCB_FLD24=1 where GZCB_FLD24=0 and CREATEUSER='"
                                        + strUid + "' and GZCB_FLD1='"
                                        + oldFrdw + "'";
                                DBSql.update(strUpdMSql);

                                if (boFks != null) {
                                    SDK.getBOAPI().create("BO_TJ_YC_FK_S", boFks, processInstance, uc);
                                }
                                if (lsBxs.size() > 0) {
                                    SDK.getBOAPI().create("BO_TJ_YC_BX_S", lsBxs, processInstance, uc);
                                }
                                if (lsYgwl.size() > 0) {
                                    // 社保员工往来
                                    SDK.getBOAPI().create("BO_TJ_YGWLMX", lsYgwl, processInstance, uc);
                                    // 工资员工往来表是否制单状态更新
                                    String strUpdDSql = "update BO_TJ_GZCB_YGWL set YGWL_FLD6=1 where YGWL_FLD6=0 and CREATEUSER='" + strUid + "' and YGWL_FLD1='"
                                            + oldFrdw + "'";
                                    DBSql.update(strUpdDSql);
                                }
                                // 通过Id完成任务，任务类型可以是普通人工任务、服务任务、子流程任务及 加签这类的特殊任务。如果评估可以达成向后推进的条件，自动向下推进。
//                                SDK.getTaskAPI().completeTask(taskInst.getId(), rmGzcb.getString("CREATEUSER"));
                            }
                            bdFkjehj = new BigDecimal("0.00");
                            bdBxjehj = new BigDecimal("0.00");
                            bdGzDb = new BigDecimal("0.00"); // 大病
                            bdGzYl = new BigDecimal("0.00"); // 养老
                            bdGzSy = new BigDecimal("0.00"); // 失业
                            bdGzQt = new BigDecimal("0.00"); // 其他保险
                            bdGzGjj = new BigDecimal("0.00"); // 公积金
                            bdGzSds = new BigDecimal("0.00"); // 个人所得税
                            bdGzYgwl = new BigDecimal("0.00"); // 其他扣款（包括未领工资、其他应收员工及其他扣款等）
                            bdGzSf = new BigDecimal("0.00"); // 实发工资
                            oldFrdw = rmGzcb.getString("GZCB_FLD1");
                            oldSsyf = rmGzcb.getString("GZCB_FLD5");

                            boFkbxM = new BO();
                            lsBxs = new ArrayList<BO>();
                            lsYgwl = new ArrayList<BO>();

                            String strYgwlJySql = "SELECT NVL(SUM(GZCB_FLD19),0) AS YGWL FROM BO_TJ_GZCB WHERE GZCB_FLD24=0 and CREATEUSER='"
                                    + strUid + "' AND GZCB_FLD1='"
                                    + rmGzcb.getString("GZCB_FLD1") + "'";
                            Double dYgwlJy = DBSql.getDouble(strYgwlJySql, "YGWL");
                            if (dYgwlJy > 0) {
                                String strYgSql = "SELECT COUNT(YGWL_FLD1) AS YGWL_CNT from BO_TJ_GZCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                                        + strUid + "' and YGWL_FLD1='"
                                        + rmGzcb.getString("GZCB_FLD1") + "' and YGWL_FLD2='" + rmGzcb.getString("GZCB_FLD5") + "'";
                                int iCzCnt = DBSql.getInt(strYgSql, "YGWL_CNT");
                                if (iCzCnt == 0) {
                                    String strMsg = rmGzcb.getString("GZCB_FLD1") + "的员工往来数据未导入，导入后再制单";
                                    throw new BPMNError("rlcbHsPlzd", strMsg);
                                }
                            }

                            /* 报销冲账明细 */
                            String strXmmSql = "select XM_LV3_NM,XM_LV3_PK from BO_TJ_JTXM_DA where XM_LV1_NM='"
                                    + rmGzcb.getString("GZCB_FLD4") + "' and XM_LV2_NM='" + rmGzcb.getString("GZCB_FLD2")
                                    + "' and XM_LV3_NM='" + rmGzcb.getString("GZCB_FLD3") + "'";
                            RowMap rmXmm = DBSql.getMap(strXmmSql, new Object[]{});

                            // 应发工资
                            BigDecimal bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD9"))) {
                                bdTmpbx = new BigDecimal(rmGzcb.getString("GZCB_FLD9"));
                            }

                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "工资"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "LC3201"); // 业务类型PK
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmGzcb.getString("GZCB_FLD9")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }

                            // 大病
                            String strGzDb = "0.00";
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD10"))) {
                                strGzDb = rmGzcb.getString("GZCB_FLD10");
                            }
                            bdGzDb = bdGzDb.add(new BigDecimal(strGzDb));
                            // 养老
                            String strGzYl = "0.00";
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD11"))) {
                                strGzYl = rmGzcb.getString("GZCB_FLD11");
                            }
                            bdGzYl = bdGzYl.add(new BigDecimal(strGzYl));
                            // 失业
                            String strGzSy = "0.00";
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD12"))) {
                                strGzSy = rmGzcb.getString("GZCB_FLD12");
                            }
                            bdGzSy = bdGzSy.add(new BigDecimal(strGzSy));
                            // 其他保险
                            String strGzQt = "0.00";
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD13"))) {
                                strGzQt = rmGzcb.getString("GZCB_FLD13");
                            }
                            bdGzQt = bdGzQt.add(new BigDecimal(strGzQt));
                            // 公积金
                            String strGzGjj = "0.00";
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD14"))) {
                                strGzGjj = rmGzcb.getString("GZCB_FLD14");
                            }
                            bdGzGjj = bdGzGjj.add(new BigDecimal(strGzGjj));
                            // 个人所得税
                            String strGzSds = "0.00";
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD17"))) {
                                strGzSds = rmGzcb.getString("GZCB_FLD17");
                            }
                            bdGzSds = bdGzSds.add(new BigDecimal(strGzSds));
                            // 其他扣款（包括未领工资、其他应收员工及其他扣款等）
                            String strGzYgwl = "0.00";
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD19"))) {
                                strGzYgwl = rmGzcb.getString("GZCB_FLD19");
                            }
                            bdGzYgwl = bdGzYgwl.add(new BigDecimal(strGzYgwl));
                            // 实发工资
                            String strGzSf = "0.00";
                            if (!UtilString.isEmpty(rmGzcb.get("GZCB_FLD20"))) {
                                strGzSf = rmGzcb.getString("GZCB_FLD20");
                            }
                            bdGzSf = bdGzSf.add(new BigDecimal(strGzSf));

                            /* 付款业务主表 */
                            boFkbxM.set("JBR", rmGzcb.getString("CREATEUSER")); // 经办人
                            // 经办人部门
                            String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='"
                                    + rmGzcb.getString("CREATEUSER") + "'";
                            String strDeptId = DBSql.getString(strDeptSql);
                            String strPathName = SDK.getRuleAPI()
                                    .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                            boFkbxM.set("JBRBM", strPathName);
                            boFkbxM.set("JSFS", rmGzcb.getString("GZCB_FLD21")); // 结算方式
                            String  HTDH=rmGzcb.getString("GZCB_FLD23");
//                            if(HTDH==null||HTDH.isEmpty()){
                            String  DJBH=SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
//                                boFkbxM.set("HTDH", DJBH); // 合同单号
                            boFkbxM.set("DJBH", DJBH);
//                                }else{
////                                boFkbxM.set("HTDH", rmGzcb.getString("GZCB_FLD23")); // 合同单号
//                            // 合同信息
//                            String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                    + rmGzcb.getString("GZCB_FLD23") + "'";
//                            RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
////                            boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                            boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
//                                }
                            boFkbxM.set("SKDW", rmGzcb.getString("GZCB_FLD22")); // 收款单位
                            String strGysSql = "select UNIFIED_CD,GYSACCTNO from BO_TJ_GYS_DA where GYSNM='"
                                    + rmGzcb.getString("GZCB_FLD22") + "'";
                            RowMap rmGys = DBSql.getMap(strGysSql, new Object[]{});
                            boFkbxM.set("SKDW_PK", rmGys.getString("UNIFIED_CD")); // 收款单位PK
                            boFkbxM.set("SKYGZH", rmGys.getString("GYSACCTNO")); // 银行账号
                            if("工资奖金代发户".equals(boFkbxM.getString("SKDW"))){
                                boFkbxM.set("SKDWZH", "GZJJDFH"); // 银行账号
                            }else if("社保扣款专户".equals(boFkbxM.getString("SKDW"))){
                                boFkbxM.set("SKDWZH", "SBKKZH"); // 银行账号
                            }else  if("公积金扣款专户".equals(boFkbxM.getString("SKDW"))){
                                boFkbxM.set("SKDWZH", "GJJKKZH"); // 银行账号
                            }
                            boFkbxM.set("FKDW", rmGzcb.getString("GZCB_FLD1")); // 付款单位
                            String strFrSql = "select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                                    + rmGzcb.getString("GZCB_FLD1") + "'";
                            String strFkdwPk = DBSql.getString(strFrSql);
                            boFkbxM.set("FKDW_PK", strFkdwPk); // 付款单位PK
                            boFkbxM.set("FKTYPE", "1"); // 付款类型
                            boFkbxM.set("YFTYPE", "1");// 报销类型
                            String strHsbmSql = "select UNIFIED_CD,DEPARTMENTNAME from BO_TJ_TJFRBM_DA where INSTR(UNIFIED_CD,'ZHB999')>0 and PK_ORG='"
                                    + strFkdwPk + "' and ROWNUM=1";
                            RowMap rmHsbm = DBSql.getMap(strHsbmSql, new Object[]{});
                            boFkbxM.set("HSBM", rmHsbm.getString("DEPARTMENTNAME")); // 核算部门
                            boFkbxM.set("HSBM_PK", rmHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            boFkbxM.set("FKSY", "工资"); // 银行摘要
                            strTmpUser = rmGzcb.getString("CREATEUSER");
                        }
                    }

                    /** 补写 **/
                    /* 报销冲账明细 */
                    // 大病
                    if (bdGzDb.compareTo(bdZero) > 0) {
                        boBxs = new BO();
                        boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人医疗保险"); // 业务类型
                        boBxs.set("FZLRMXXM_PK", "SZ0411"); // 业务类型PK
                        boBxs.set("XMMC", "无"); // 项目名称
                        boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        boBxs.set("BXMXJE", bdGzDb.multiply(bdToFs)); // 明细金额
                        lsBxs.add(boBxs);
                        bdBxjehj = bdBxjehj.subtract(bdGzDb);
                    }

                    // 养老
                    if (bdGzYl.compareTo(bdZero) > 0) {
                        boBxs = new BO();
                        boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人养老保险"); // 业务类型
                        boBxs.set("FZLRMXXM_PK", "SZ0410"); // 业务类型PK
                        boBxs.set("XMMC", "无"); // 项目名称
                        boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        boBxs.set("BXMXJE", bdGzYl.multiply(bdToFs)); // 明细金额
                        lsBxs.add(boBxs);
                        bdBxjehj = bdBxjehj.subtract(bdGzYl);
                    }

                    // 失业
                    if (bdGzSy.compareTo(bdZero) > 0) {
                        boBxs = new BO();
                        boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人失业保险"); // 业务类型
                        boBxs.set("FZLRMXXM_PK", "SZ0412"); // 业务类型PK
                        boBxs.set("XMMC", "无"); // 项目名称
                        boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        boBxs.set("BXMXJE", bdGzSy.multiply(bdToFs)); // 明细金额
                        lsBxs.add(boBxs);
                        bdBxjehj = bdBxjehj.subtract(bdGzSy);
                    }

                    // 其他保险
                    if (bdGzQt.compareTo(bdZero) > 0) {
                        boBxs = new BO();
                        boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人其他社保"); // 业务类型
                        boBxs.set("FZLRMXXM_PK", "SZ0413"); // 业务类型PK
                        boBxs.set("XMMC", "无"); // 项目名称
                        boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        boBxs.set("BXMXJE", bdGzQt.multiply(bdToFs)); // 明细金额
                        lsBxs.add(boBxs);
                        bdBxjehj = bdBxjehj.subtract(bdGzQt);
                    }

                    // 公积金
                    if (bdGzGjj.compareTo(bdZero) > 0) {
                        boBxs = new BO();
                        boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人公积金"); // 业务类型
                        boBxs.set("FZLRMXXM_PK", "SZ0414"); // 业务类型PK
                        boBxs.set("XMMC", "无"); // 项目名称
                        boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        boBxs.set("BXMXJE", bdGzGjj.multiply(bdToFs)); // 明细金额
                        lsBxs.add(boBxs);
                        bdBxjehj = bdBxjehj.subtract(bdGzGjj);
                    }

                    // 个人所得税
                    if (bdGzSds.compareTo(bdZero) > 0) {
                        boBxs = new BO();
                        boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-工资个人所得税"); // 业务类型
                        boBxs.set("FZLRMXXM_PK", "SZ0415"); // 业务类型PK
                        boBxs.set("XMMC", "无"); // 项目名称
                        boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        boBxs.set("BXMXJE", bdGzSds.multiply(bdToFs)); // 明细金额
                        lsBxs.add(boBxs);
                        bdBxjehj = bdBxjehj.subtract(bdGzSds);
                    }

                    // 其他扣款
                    if (bdGzYgwl.compareTo(bdZero) > 0) {
                        boBxs = new BO();
                        boBxs.set("FZLRMXXM", "员工往来"); // 业务类型
                        boBxs.set("FZLRMXXM_PK", "LC040514"); // 业务类型PK
                        boBxs.set("XMMC", "无"); // 项目名称
                        boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        boBxs.set("BXMXJE", bdGzYgwl.multiply(bdToFs)); // 明细金额
                        lsBxs.add(boBxs);
                        bdBxjehj = bdBxjehj.subtract(bdGzYgwl);

                        /* 社保员工往来(BO_TJ_GZCB_YGWL) */
                        String strYgwlSql = "select YGWL_FLD1,YGWL_FLD2,YGWL_FLD3,YGWL_FLD4,YGWL_FLD5 "
                                + " from BO_TJ_GZCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                                + strUid + "' and YGWL_FLD1='" + oldFrdw
                                + "' and YGWL_FLD2='" + oldSsyf + "'";
                        List<RowMap> lsYgwlData = DBSql.getMaps(strYgwlSql, new Object[]{});
                        if (lsYgwlData.size() > 0) {
                            for (RowMap rmYgwl : lsYgwlData) {
                                BO boYgwl = new BO();
                                String strYgwlFld5 = "0.00";
                                if (!UtilString.isEmpty(rmYgwl.get("YGWL_FLD5"))) {
                                    strYgwlFld5 = rmYgwl.getString("YGWL_FLD5");
                                }
                                BigDecimal bdYgwlMx = new BigDecimal(strYgwlFld5);
                                boYgwl.set("YGBH", rmYgwl.getString("YGWL_FLD3")); // 员工编号
                                boYgwl.set("YGXM", rmYgwl.getString("YGWL_FLD4")); // 员工姓名
                                boYgwl.set("MXJE", bdYgwlMx.multiply(bdToFs)); // 明细金额
                                String strYgSql = "select EXT4 from ORGUSER where USERNO='"
                                        + rmYgwl.getString("YGWL_FLD3") + "'";
                                String strSfzNo = DBSql.getString(strYgSql);
                                boYgwl.set("SFZCD", strSfzNo); // 身份证号码
                                lsYgwl.add(boYgwl);
                            }
                        }
                    }

                    /* 付款明细 */
                    // 实发工资
                    if (bdGzSf.compareTo(bdZero) > 0) {
                        boFks = new BO();
                        boFks.set("FKYT", "发放工资"); // 用途
                        boFks.set("XJLMXXM", "工资"); // 业务类型
                        boFks.set("XMMC", "无"); // 项目名称
                        boFks.set("FKMXJE", bdGzSf); // 明细金额
                        boFks.set("FKYT_PK", "YT-LC3201-01"); // 用途PK
                        boFks.set("XJLMXXM_PK", "LC3201"); // 业务类型PK
                        boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        bdFkjehj = bdFkjehj.add(bdGzSf);
                    }
                    boFkbxM.set("FKJEHJ", bdFkjehj); // 付款金额合计
                    boFkbxM.set("BXJEHJ", bdBxjehj); // 报销金额合计
                    if (boFkbxM != null) {
                        String title = "工资报销批量制单-" + oldFrdw;
                        ProcessInstance processInstance = SDK.getProcessAPI()
                                .createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", uc.getUID(), title);
                        TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
                        SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                        SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                        SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", boFkbxM, processInstance, uc);
                        // 工资成本表是否制单状态更新
                        String strUpdMSql = "update BO_TJ_GZCB set GZCB_FLD24=1 where GZCB_FLD24=0 and CREATEUSER='"
                                + strUid + "' and GZCB_FLD1='"
                                + oldFrdw + "'";
                        DBSql.update(strUpdMSql);

                        if (boFks != null) {
                            SDK.getBOAPI().create("BO_TJ_YC_FK_S", boFks, processInstance, uc);
                        }
                        if (lsBxs.size() > 0) {
                            SDK.getBOAPI().create("BO_TJ_YC_BX_S", lsBxs, processInstance, uc);
                        }
                        if (lsYgwl.size() > 0) {
                            // 社保员工往来
                            SDK.getBOAPI().create("BO_TJ_YGWLMX", lsYgwl, processInstance, uc);
                            // 工资员工往来表是否制单状态更新
                            String strUpdDSql = "update BO_TJ_GZCB_YGWL set YGWL_FLD6=1 where YGWL_FLD6=0 and CREATEUSER='"
                                    + strUid + "' and YGWL_FLD1='"
                                    + oldFrdw + "'";
                            DBSql.update(strUpdDSql);
                        }
                        // 通过Id完成任务，任务类型可以是普通人工任务、服务任务、子流程任务及 加签这类的特殊任务。如果评估可以达成向后推进的条件，自动向下推进。
//                        SDK.getTaskAPI().completeTask(taskInst.getId(), strTmpUser);
                    }
                }
            } else if ("2".equals(zdType)) {
                /** 社保成本 **/
                String strSql2 = "select CREATEUSER,SBCB_FLD1,SBCB_FLD2,SBCB_FLD3,SBCB_FLD4,SBCB_FLD5,SBCB_FLD6,"
                        + "SBCB_FLD7,SBCB_FLD8,SBCB_FLD9,SBCB_FLD10,SBCB_FLD11,SBCB_FLD12,SBCB_FLD13,"
                        + "SBCB_FLD14,SBCB_FLD15,SBCB_FLD16,SBCB_FLD17,SBCB_FLD18,SBCB_FLD19,SBCB_FLD20,"
                        + "SBCB_FLD21,SBCB_FLD22,SBCB_FLD23,SBCB_FLD24 from BO_TJ_SBCB where SBCB_FLD25=0 and CREATEUSER='"
                        + strUid + "' ORDER BY SBCB_FLD1";
                List<RowMap> lsSbcb = DBSql.getMaps(strSql2, new Object[]{});
                if (lsSbcb.size() > 0) {
                    BigDecimal bdFkjehj = new BigDecimal("0.00");
                    BigDecimal bdBxjehj = new BigDecimal("0.00");
                    String oldFrdw = "";
                    String oldSsyf = "";
                    String strTmpUser = "";
                    BO boFkbxM = new BO();
                    BO boFks = new BO();
                    BO boBxs = new BO();
                    List<BO> lsBxs = new ArrayList<BO>();
                    List<BO> lsFks = new ArrayList<BO>();
                    List<BO> lsYgwl = new ArrayList<BO>();

                    BigDecimal bdSbYlgr = new BigDecimal("0.00"); // 养老个人
                    BigDecimal bdSbSygr = new BigDecimal("0.00"); // 失业个人
                    BigDecimal bdSbMtgr = new BigDecimal("0.00"); // 医疗个人
                    BigDecimal bdSbQtgr = new BigDecimal("0.00"); // 其他保险个人
                    BigDecimal bdSbQtys = new BigDecimal("0.00"); // 其他应收

                    BigDecimal bdSbYldw = new BigDecimal("0.00"); // 养老单位
                    BigDecimal bdSbSydw = new BigDecimal("0.00"); // 失业单位
                    BigDecimal bdSbGsdw = new BigDecimal("0.00"); // 工伤保险
                    BigDecimal bdSbMtdw = new BigDecimal("0.00"); // 医疗单位
                    BigDecimal bdSbQtdw = new BigDecimal("0.00"); // 其他保险单位

                    for (RowMap rmSbcb : lsSbcb) {
                        if (UtilString.isEmpty(oldFrdw) || oldFrdw.equals(rmSbcb.get("SBCB_FLD1"))) {
                            // 报销冲账明细
                            String strXmmSql = "select XM_LV3_NM,XM_LV3_PK from BO_TJ_JTXM_DA where XM_LV1_NM='"
                                    + rmSbcb.getString("SBCB_FLD4") + "' and XM_LV2_NM='" + rmSbcb.getString("SBCB_FLD2")
                                    + "' and XM_LV3_NM='" + rmSbcb.getString("SBCB_FLD3") + "'";
                            RowMap rmXmm = DBSql.getMap(strXmmSql, new Object[]{});

                            // 养老单位
                            BigDecimal bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD8"))) {
                                bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD8"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "养老保险"); // 业务类型
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("FZLRMXXM_PK", "LC3206"); // 业务类型PK
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD8")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }

                            // 失业单位
                            bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD10"))) {
                                bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD10"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "失业保险"); // 业务类型
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("FZLRMXXM_PK", "LC3208"); // 业务类型PK
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD10")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }

                            // 工伤保险
                            bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD12"))) {
                                bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD12"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "工伤保险"); // 业务类型
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("FZLRMXXM_PK", "LC3209"); // 业务类型PK
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD12")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }

                            // 医疗单位
                            bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD13"))) {
                                bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD13"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "医疗保险"); // 业务类型
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("FZLRMXXM_PK", "LC3207"); // 业务类型PK
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD13")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }

                            // 其他保险单位
                            bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD15"))) {
                                bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD15"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "其他社保"); // 业务类型
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("FZLRMXXM_PK", "LC3211"); // 业务类型PK
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD15")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }
                            // 养老个人
                            String strSbYlgr = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD9"))) {
                                strSbYlgr = rmSbcb.getString("SBCB_FLD9");
                            }
                            bdSbYlgr = bdSbYlgr.add(new BigDecimal(strSbYlgr));
                            // 失业个人
                            String strSbSygr = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD11"))) {
                                strSbSygr = rmSbcb.getString("SBCB_FLD11");
                            }
                            bdSbSygr = bdSbSygr.add(new BigDecimal(strSbSygr));
                            // 医疗个人
                            String strSbMtgr = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD14"))) {
                                strSbMtgr = rmSbcb.getString("SBCB_FLD14");
                            }
                            bdSbMtgr = bdSbMtgr.add(new BigDecimal(strSbMtgr));
                            // 其他保险个人
                            String strSbQtgr = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD16"))) {
                                strSbQtgr = rmSbcb.getString("SBCB_FLD16");
                            }
                            bdSbQtgr = bdSbQtgr.add(new BigDecimal(strSbQtgr));
                            // 其他应收
                            String strSbQtys = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD17"))) {
                                strSbQtys = rmSbcb.getString("SBCB_FLD17");
                            }
                            bdSbQtys = bdSbQtys.add(new BigDecimal(strSbQtys));
                            // 养老单位
                            String strSbYldw = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD8"))) {
                                strSbYldw = rmSbcb.getString("SBCB_FLD8");
                            }
                            bdSbYldw = bdSbYldw.add(new BigDecimal(strSbYldw));
                            // 失业单位
                            String strSbSydw = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD10"))) {
                                strSbSydw = rmSbcb.getString("SBCB_FLD10");
                            }
                            bdSbSydw = bdSbSydw.add(new BigDecimal(strSbSydw));
                            // 工伤保险
                            String strSbGsdw = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD12"))) {
                                strSbGsdw = rmSbcb.getString("SBCB_FLD12");
                            }
                            bdSbGsdw = bdSbGsdw.add(new BigDecimal(strSbGsdw));
                            // 医疗单位
                            String strSbMtdw = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD13"))) {
                                strSbMtdw = rmSbcb.getString("SBCB_FLD13");
                            }
                            bdSbMtdw = bdSbMtdw.add(new BigDecimal(strSbMtdw));
                            // 其他保险单位
                            String strSbQtdw = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD15"))) {
                                strSbQtdw = rmSbcb.getString("SBCB_FLD15");
                            }
                            bdSbQtdw = bdSbQtdw.add(new BigDecimal(strSbQtdw));

                            if (UtilString.isEmpty(oldFrdw)) {
                                String strYgwlJySql = "SELECT NVL(SUM(SBCB_FLD17),0) AS YGWL FROM BO_TJ_SBCB WHERE SBCB_FLD25=0 and CREATEUSER='"
                                        + strUid + "' AND SBCB_FLD1='"
                                        + rmSbcb.getString("SBCB_FLD1") + "'";
                                Double dYgwlJy = DBSql.getDouble(strYgwlJySql, "YGWL");
                                if (dYgwlJy > 0) {
                                    String strYgSql = "SELECT COUNT(YGWL_FLD1) AS YGWL_CNT from BO_TJ_SBCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                                            + strUid + "' and YGWL_FLD1='"
                                            + rmSbcb.getString("SBCB_FLD1") + "' and YGWL_FLD2='" + rmSbcb.getString("SBCB_FLD5") + "'";
                                    int iCzCnt = DBSql.getInt(strYgSql, "YGWL_CNT");
                                    if (iCzCnt == 0) {
                                        String strMsg = rmSbcb.getString("SBCB_FLD1") + "的员工往来数据未导入，导入后再制单";
                                        throw new BPMNError("rlcbHsPlzd", strMsg);
                                    }
                                }

                                oldFrdw = rmSbcb.getString("SBCB_FLD1");
                                oldSsyf = rmSbcb.getString("SBCB_FLD5");
                                /* 付款业务主表 */
                                boFkbxM = new BO();
                                boFkbxM.set("JBR", rmSbcb.getString("CREATEUSER")); // 经办人
                                // 经办人部门
                                String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='"
                                        + rmSbcb.getString("CREATEUSER") + "'";
                                String strDeptId = DBSql.getString(strDeptSql);
                                String strPathName = SDK.getRuleAPI()
                                        .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                                boFkbxM.set("JBRBM", strPathName);
                                boFkbxM.set("JSFS", rmSbcb.getString("SBCB_FLD22")); // 结算方式
//                                boFkbxM.set("HTDH", rmSbcb.getString("SBCB_FLD24")); // 合同单号

                                String HTDH=rmSbcb.getString("SBCB_FLD24");
//                                if(HTDH==null||HTDH.isEmpty()){
                                String  DJBH= SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
//                                    boFkbxM.set("HTDH", DJBH); // 合同单号
                                boFkbxM.set("DJBH", DJBH);
//                                    }else{
////                                     boFkbxM.set("HTDH", HTDH); // 合同单号
//                                     // 合同信息
//                                     String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                             + rmSbcb.getString("SBCB_FLD24") + "'";
//                                     RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
////                                     boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                                     boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
//                                    }
//                                // 合同信息
//                                String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                        + rmSbcb.getString("SBCB_FLD24") + "'";
//                                RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
//                                boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                                boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
                                boFkbxM.set("SKDW", rmSbcb.getString("SBCB_FLD23")); // 收款单位
                                String strGysSql = "select UNIFIED_CD,GYSACCTNO from BO_TJ_GYS_DA where GYSNM='"
                                        + rmSbcb.getString("SBCB_FLD23") + "'";
                                RowMap rmGys = DBSql.getMap(strGysSql, new Object[]{});
                                boFkbxM.set("SKDW_PK", rmGys.getString("UNIFIED_CD")); // 收款单位PK
                                boFkbxM.set("SKYGZH", rmGys.getString("GYSACCTNO")); // 银行账号
                                if("工资奖金代发户".equals(boFkbxM.getString("SKDW"))){
                                    boFkbxM.set("SKDWZH", "GZJJDFH"); // 银行账号
                                }else if("社保扣款专户".equals(boFkbxM.getString("SKDW"))){
                                    boFkbxM.set("SKDWZH", "SBKKZH"); // 银行账号
                                }else  if("公积金扣款专户".equals(boFkbxM.getString("SKDW"))){
                                    boFkbxM.set("SKDWZH", "GJJKKZH"); // 银行账号
                                }
                                boFkbxM.set("FKDW", rmSbcb.getString("SBCB_FLD1")); // 付款单位
                                String strFrSql = "select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                                        + rmSbcb.getString("SBCB_FLD1") + "'";
                                String strFkdwPk = DBSql.getString(strFrSql);
                                boFkbxM.set("FKDW_PK", strFkdwPk); // 付款单位PK
                                boFkbxM.set("FKTYPE", "1"); // 付款类型
                                boFkbxM.set("YFTYPE", "1");// 报销类型
                                String strHsbmSql = "select UNIFIED_CD,DEPARTMENTNAME from BO_TJ_TJFRBM_DA where INSTR(UNIFIED_CD,'ZHB999')>0 and PK_ORG='"
                                        + strFkdwPk + "' and ROWNUM=1";
                                RowMap rmHsbm = DBSql.getMap(strHsbmSql, new Object[]{});
                                boFkbxM.set("HSBM", rmHsbm.getString("DEPARTMENTNAME")); // 核算部门
                                boFkbxM.set("HSBM_PK", rmHsbm.getString("UNIFIED_CD")); // 核算部门PK
                                boFkbxM.set("FKSY", "保险费"); // 银行摘要
                                strTmpUser = rmSbcb.getString("CREATEUSER");
                            }
                        } else if (!oldFrdw.equals(rmSbcb.get("SBCB_FLD1"))) {
                            /* 报销冲账明细 */
                            // 养老个人
                            if (bdSbYlgr.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人养老保险"); // 业务类型
                                boBxs.set("XMMC", "无"); // 项目名称
                                boBxs.set("FZLRMXXM_PK", "SZ0410"); // 业务类型PK
                                boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                boBxs.set("BXMXJE", bdSbYlgr); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdSbYlgr);
                            }

                            // 失业个人
                            if (bdSbSygr.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人失业保险"); // 业务类型
                                boBxs.set("XMMC", "无"); // 项目名称
                                boBxs.set("FZLRMXXM_PK", "SZ0412"); // 业务类型PK
                                boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                boBxs.set("BXMXJE", bdSbSygr); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdSbSygr);
                            }

                            // 医疗个人
                            if (bdSbMtgr.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人医疗保险"); // 业务类型
                                boBxs.set("XMMC", "无"); // 项目名称
                                boBxs.set("FZLRMXXM_PK", "SZ0411"); // 业务类型PK
                                boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                boBxs.set("BXMXJE", bdSbMtgr); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdSbMtgr);
                            }

                            // 其他保险个人
                            if (bdSbQtgr.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人其他社保"); // 业务类型
                                boBxs.set("XMMC", "无"); // 项目名称
                                boBxs.set("FZLRMXXM_PK", "SZ0413"); // 业务类型PK
                                boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                boBxs.set("BXMXJE", bdSbQtgr); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdSbQtgr);
                            }

                            // 其他应收
                            if (bdSbQtys.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "员工往来"); // 业务类型
                                boBxs.set("XMMC", "无"); // 项目名称
                                boBxs.set("FZLRMXXM_PK", "LC040514"); // 业务类型PK
                                boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                boBxs.set("BXMXJE", bdSbQtys); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdSbQtys);

                                /* 社保员工往来(BO_TJ_SBCB_YGWL) */
                                String strYgwlSql = "select YGWL_FLD1,YGWL_FLD2,YGWL_FLD3,YGWL_FLD4,YGWL_FLD5 "
                                        + " from BO_TJ_SBCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                                        + strUid + "' and YGWL_FLD1='" + oldFrdw
                                        + "' and YGWL_FLD2='" + oldSsyf + "'";
                                List<RowMap> lsYgwlData = DBSql.getMaps(strYgwlSql, new Object[]{});
                                if (lsYgwlData.size() > 0) {
                                    for (RowMap rmYgwl : lsYgwlData) {
                                        BO boYgwl = new BO();
                                        boYgwl.set("YGBH", rmYgwl.getString("YGWL_FLD3")); // 员工编号
                                        boYgwl.set("YGXM", rmYgwl.getString("YGWL_FLD4")); // 员工姓名
                                        boYgwl.set("MXJE", rmYgwl.getString("YGWL_FLD5")); // 明细金额
                                        String strYgSql = "select EXT4 from ORGUSER where USERNO='"
                                                + rmYgwl.getString("YGWL_FLD3") + "'";
                                        String strSfzNo = DBSql.getString(strYgSql);
                                        boYgwl.set("SFZCD", strSfzNo); // 身份证号码
                                        lsYgwl.add(boYgwl);
                                    }
                                }
                            }

                            /* 付款明细 */
                            // 付款单中的养老保险=养老单位+养老个人
                            BigDecimal bdSbYl = new BigDecimal("0.00");
                            bdSbYl = bdSbYlgr.add(bdSbYldw);
                            if (bdSbYl.compareTo(bdZero) > 0) {
                                boFks = new BO();
                                boFks.set("FKYT", "缴纳养老保险"); // 用途
                                boFks.set("XJLMXXM", "养老保险"); // 业务类型
                                boFks.set("XMMC", "无"); // 项目名称
                                boFks.set("FKMXJE", bdSbYl); // 明细金额
                                boFks.set("FKYT_PK", "YT-LC3206-01"); // 用途PK
                                boFks.set("XJLMXXM_PK", "LC3206"); // 业务类型PK
                                boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                lsFks.add(boFks);
                                bdFkjehj = bdFkjehj.add(bdSbYl);
                            }

                            // 付款单中的失业保险=失业单位+失业个人
                            BigDecimal bdSbSy = new BigDecimal("0.00");
                            bdSbSy = bdSbSydw.add(bdSbSygr);
                            if (bdSbSy.compareTo(bdZero) > 0) {
                                boFks = new BO();
                                boFks.set("FKYT", "缴纳失业保险"); // 用途
                                boFks.set("XJLMXXM", "失业保险"); // 业务类型
                                boFks.set("XMMC", "无"); // 项目名称
                                boFks.set("FKMXJE", bdSbSy); // 明细金额
                                boFks.set("FKYT_PK", "YT-LC3208-01"); // 用途PK
                                boFks.set("XJLMXXM_PK", "LC3208"); // 业务类型PK
                                boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                lsFks.add(boFks);
                                bdFkjehj = bdFkjehj.add(bdSbSy);
                            }

                            // 付款单中的工伤保险=工伤保险
                            if (bdSbGsdw.compareTo(bdZero) > 0) {
                                boFks = new BO();
                                boFks.set("FKYT", "缴纳工伤保险"); // 用途
                                boFks.set("XJLMXXM", "工伤保险"); // 业务类型
                                boFks.set("XMMC", "无"); // 项目名称
                                boFks.set("FKMXJE", bdSbGsdw); // 明细金额
                                boFks.set("FKYT_PK", "YT-LC3209-01"); // 用途PK
                                boFks.set("XJLMXXM_PK", "LC3209"); // 业务类型PK
                                boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                lsFks.add(boFks);
                                bdFkjehj = bdFkjehj.add(bdSbGsdw);
                            }

                            // 付款单中的医疗保险=医疗单位+医疗个人
                            BigDecimal bdSbMt = new BigDecimal("0.00");
                            bdSbMt = bdSbMtdw.add(bdSbMtgr);
                            if (bdSbMt.compareTo(bdZero) > 0) {
                                boFks = new BO();
                                boFks.set("FKYT", "缴纳医疗保险"); // 用途
                                boFks.set("XJLMXXM", "医疗保险"); // 业务类型
                                boFks.set("XMMC", "无"); // 项目名称
                                boFks.set("FKMXJE", bdSbMt); // 明细金额
                                boFks.set("FKYT_PK", "YT-LC3207-01"); // 用途PK
                                boFks.set("XJLMXXM_PK", "LC3207"); // 业务类型PK
                                boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                lsFks.add(boFks);
                                bdFkjehj = bdFkjehj.add(bdSbMt);
                            }

                            // 付款单中的其他保险=其他单位+其他个人
                            BigDecimal bdSbQt = new BigDecimal("0.00");
                            bdSbQt = bdSbQtdw.add(bdSbQtgr);
                            if (bdSbQt.compareTo(bdZero) > 0) {
                                boFks = new BO();
                                boFks.set("FKYT", "缴纳社保其他保险费用"); // 用途
                                boFks.set("XJLMXXM", "其他社保"); // 业务类型
                                boFks.set("XMMC", "无"); // 项目名称
                                boFks.set("FKMXJE", bdSbQt); // 明细金额
                                boFks.set("FKYT_PK", "YT-LC040517-01"); // 用途PK
                                boFks.set("XJLMXXM_PK", "LC3211"); // 业务类型PK
                                boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                lsFks.add(boFks);
                                bdFkjehj = bdFkjehj.add(bdSbQt);
                            }
                            boFkbxM.set("FKJEHJ", bdFkjehj); // 付款金额合计
                            boFkbxM.set("BXJEHJ", bdBxjehj); // 报销金额合计
                            // 付款单中的员工往来=员工往来，在冲销单时生成员工姓名辅助
                            if (boFkbxM != null) {
                                String title = "社保报销批量制单-" + oldFrdw;
                                ProcessInstance processInstance = SDK.getProcessAPI().createProcessInstance(
                                        "obj_fd6a8933299e4d4481e7dbd75ed0dadc", uc.getUID(), title);
                                TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks()
                                        .get(0);
                                SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                                SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                                // 付款业务主表
                                SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", boFkbxM, processInstance, uc);
                                // 社保成本表是否制单状态更新
                                String strUpdMSql = "update BO_TJ_SBCB set SBCB_FLD25=1 where SBCB_FLD25=0 and CREATEUSER='"
                                        + strUid + "' and SBCB_FLD1='"
                                        + oldFrdw + "'";
                                DBSql.update(strUpdMSql);

                                if (lsFks.size() > 0) {
                                    // 付款明细
                                    SDK.getBOAPI().create("BO_TJ_YC_FK_S", lsFks, processInstance, uc);
                                }
                                if (lsBxs.size() > 0) {
                                    // 报销冲账明细
                                    SDK.getBOAPI().create("BO_TJ_YC_BX_S", lsBxs, processInstance, uc);
                                }
                                if (lsYgwl.size() > 0) {
                                    // 社保员工往来
                                    SDK.getBOAPI().create("BO_TJ_YGWLMX", lsYgwl, processInstance, uc);
                                    // 社保员工往来表是否制单状态更新
                                    String strUpdDSql = "update BO_TJ_SBCB_YGWL set YGWL_FLD6=1 where YGWL_FLD6=0 and CREATEUSER='"
                                            + strUid + "' and YGWL_FLD1='"
                                            + oldFrdw + "'";
                                    DBSql.update(strUpdDSql);
                                }

                                // 通过Id完成任务，任务类型可以是普通人工任务、服务任务、子流程任务及 加签这类的特殊任务。如果评估可以达成向后推进的条件，自动向下推进。
//                                SDK.getTaskAPI().completeTask(taskInst.getId(), rmSbcb.getString("CREATEUSER"));
                            }
                            bdFkjehj = new BigDecimal("0.00");
                            bdBxjehj = new BigDecimal("0.00");
                            bdSbYlgr = new BigDecimal("0.00"); // 养老个人
                            bdSbSygr = new BigDecimal("0.00"); // 失业个人
                            bdSbMtgr = new BigDecimal("0.00"); // 医疗个人
                            bdSbQtgr = new BigDecimal("0.00"); // 其他保险个人
                            bdSbQtys = new BigDecimal("0.00"); // 其他应收

                            bdSbYldw = new BigDecimal("0.00"); // 养老单位
                            bdSbSydw = new BigDecimal("0.00"); // 失业单位
                            bdSbGsdw = new BigDecimal("0.00"); // 工伤保险
                            bdSbMtdw = new BigDecimal("0.00"); // 医疗单位
                            bdSbQtdw = new BigDecimal("0.00"); // 其他保险单位
                            oldFrdw = rmSbcb.getString("SBCB_FLD1");
                            oldSsyf = rmSbcb.getString("SBCB_FLD5");

                            boFkbxM = new BO();
                            lsBxs = new ArrayList<BO>();
                            lsFks = new ArrayList<BO>();
                            lsYgwl = new ArrayList<BO>();

                            String strYgwlJySql = "SELECT NVL(SUM(SBCB_FLD17),0) AS YGWL FROM BO_TJ_SBCB WHERE SBCB_FLD25=0 and CREATEUSER='"
                                    + strUid + "' AND SBCB_FLD1='"
                                    + rmSbcb.getString("SBCB_FLD1") + "'";
                            Double dYgwlJy = DBSql.getDouble(strYgwlJySql, "YGWL");
                            if (dYgwlJy > 0) {
                                String strYgSql = "SELECT COUNT(YGWL_FLD1) AS YGWL_CNT from BO_TJ_SBCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                                        + strUid + "' and YGWL_FLD1='"
                                        + rmSbcb.getString("SBCB_FLD1") + "' and YGWL_FLD2='" + rmSbcb.getString("SBCB_FLD5") + "'";
                                int iCzCnt = DBSql.getInt(strYgSql, "YGWL_CNT");
                                if (iCzCnt == 0) {
                                    String strMsg = rmSbcb.getString("SBCB_FLD1") + "的员工往来数据未导入，导入后再制单";
                                    throw new BPMNError("rlcbHsPlzd", strMsg);
                                }
                            }

                            // 报销冲账明细
                            String strXmmSql = "select XM_LV3_NM,XM_LV3_PK from BO_TJ_JTXM_DA where XM_LV1_NM='"
                                    + rmSbcb.getString("SBCB_FLD4") + "' and XM_LV2_NM='" + rmSbcb.getString("SBCB_FLD2")
                                    + "' and XM_LV3_NM='" + rmSbcb.getString("SBCB_FLD3") + "'";
                            RowMap rmXmm = DBSql.getMap(strXmmSql, new Object[]{});

                            // 养老单位
                            BigDecimal bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD8"))) {
                                bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD8"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "养老保险"); // 业务类型
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("FZLRMXXM_PK", "LC3206"); // 业务类型PK
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD8")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }

                            // 失业单位
                            bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD10"))) {
                                bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD10"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "失业保险"); // 业务类型
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("FZLRMXXM_PK", "LC3208"); // 业务类型PK
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD10")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }

                            // 工伤保险
                            bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD12"))) {
                                bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD12"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "工伤保险"); // 业务类型
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("FZLRMXXM_PK", "LC3209"); // 业务类型PK
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD12")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }

                            // 医疗单位
                            bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD13"))) {
                                bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD13"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "医疗保险"); // 业务类型
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("FZLRMXXM_PK", "LC3207"); // 业务类型PK
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD13")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }

                            // 其他保险单位
                            bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD15"))) {
                                bdTmpbx = new BigDecimal(rmSbcb.getString("SBCB_FLD15"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "其他社保"); // 业务类型
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("FZLRMXXM_PK", "LC3211"); // 业务类型PK
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmSbcb.getString("SBCB_FLD15")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }
                            // 养老个人
                            String strSbYlgr = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD9"))) {
                                strSbYlgr = rmSbcb.getString("SBCB_FLD9");
                            }
                            bdSbYlgr = bdSbYlgr.add(new BigDecimal(strSbYlgr));
                            // 失业个人
                            String strSbSygr = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD11"))) {
                                strSbSygr = rmSbcb.getString("SBCB_FLD11");
                            }
                            bdSbSygr = bdSbSygr.add(new BigDecimal(strSbSygr));
                            // 医疗个人
                            String strSbMtgr = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD14"))) {
                                strSbMtgr = rmSbcb.getString("SBCB_FLD14");
                            }
                            bdSbMtgr = bdSbMtgr.add(new BigDecimal(strSbMtgr));
                            // 其他保险个人
                            String strSbQtgr = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD16"))) {
                                strSbQtgr = rmSbcb.getString("SBCB_FLD16");
                            }
                            bdSbQtgr = bdSbQtgr.add(new BigDecimal(strSbQtgr));
                            // 其他应收
                            String strSbQtys = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD17"))) {
                                strSbQtys = rmSbcb.getString("SBCB_FLD17");
                            }
                            bdSbQtys = bdSbQtys.add(new BigDecimal(strSbQtys));
                            // 养老单位
                            String strSbYldw = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD8"))) {
                                strSbYldw = rmSbcb.getString("SBCB_FLD8");
                            }
                            bdSbYldw = bdSbYldw.add(new BigDecimal(strSbYldw));
                            // 失业单位
                            String strSbSydw = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD10"))) {
                                strSbSydw = rmSbcb.getString("SBCB_FLD10");
                            }
                            bdSbSydw = bdSbSydw.add(new BigDecimal(strSbSydw));
                            // 工伤保险
                            String strSbGsdw = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD12"))) {
                                strSbGsdw = rmSbcb.getString("SBCB_FLD12");
                            }
                            bdSbGsdw = bdSbGsdw.add(new BigDecimal(strSbGsdw));
                            // 医疗单位
                            String strSbMtdw = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD13"))) {
                                strSbMtdw = rmSbcb.getString("SBCB_FLD13");
                            }
                            bdSbMtdw = bdSbMtdw.add(new BigDecimal(strSbMtdw));
                            // 其他保险单位
                            String strSbQtdw = "0.00";
                            if (!UtilString.isEmpty(rmSbcb.get("SBCB_FLD15"))) {
                                strSbQtdw = rmSbcb.getString("SBCB_FLD15");
                            }
                            bdSbQtdw = bdSbQtdw.add(new BigDecimal(strSbQtdw));

                            /* 付款业务主表 */
                            boFkbxM.set("JBR", rmSbcb.getString("CREATEUSER")); // 经办人
                            // 经办人部门
                            String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='"
                                    + rmSbcb.getString("CREATEUSER") + "'";
                            String strDeptId = DBSql.getString(strDeptSql);
                            String strPathName = SDK.getRuleAPI()
                                    .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                            boFkbxM.set("JBRBM", strPathName);
                            boFkbxM.set("JSFS", rmSbcb.getString("SBCB_FLD22")); // 结算方式
//                            boFkbxM.set("HTDH", rmSbcb.getString("SBCB_FLD24")); // 合同单号


                            String HTDH=rmSbcb.getString("SBCB_FLD24");
//                            if(HTDH==null||HTDH.isEmpty()){
                            String  DJBH= SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
//                                boFkbxM.set("HTDH", DJBH); // 合同单号
                            boFkbxM.set("DJBH", DJBH);
//                                }else{
////                                 boFkbxM.set("HTDH", HTDH); // 合同单号
//                                 // 合同信息
//                                 String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                         + rmSbcb.getString("SBCB_FLD24") + "'";
//                                 RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
////                                 boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                                 boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
//                                }
                            // 合同信息
//                            String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                    + rmSbcb.getString("SBCB_FLD24") + "'";
//                            RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
//                            boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                            boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
                            boFkbxM.set("SKDW", rmSbcb.getString("SBCB_FLD23")); // 收款单位
                            String strGysSql = "select UNIFIED_CD,GYSACCTNO from BO_TJ_GYS_DA where GYSNM='"
                                    + rmSbcb.getString("SBCB_FLD23") + "'";
                            RowMap rmGys = DBSql.getMap(strGysSql, new Object[]{});
                            boFkbxM.set("SKDW_PK", rmGys.getString("UNIFIED_CD")); // 收款单位PK
                            boFkbxM.set("SKYGZH", rmGys.getString("GYSACCTNO")); // 银行账号
                            if("工资奖金代发户".equals(boFkbxM.getString("SKDW"))){
                                boFkbxM.set("SKDWZH", "GZJJDFH"); // 银行账号
                            }else if("社保扣款专户".equals(boFkbxM.getString("SKDW"))){
                                boFkbxM.set("SKDWZH", "SBKKZH"); // 银行账号
                            }else  if("公积金扣款专户".equals(boFkbxM.getString("SKDW"))){
                                boFkbxM.set("SKDWZH", "GJJKKZH"); // 银行账号
                            }
                            boFkbxM.set("FKDW", rmSbcb.getString("SBCB_FLD1")); // 付款单位
                            String strFrSql = "select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                                    + rmSbcb.getString("SBCB_FLD1") + "'";
                            String strFkdwPk = DBSql.getString(strFrSql);
                            boFkbxM.set("FKDW_PK", strFkdwPk); // 付款单位PK
                            boFkbxM.set("FKTYPE", "1"); // 付款类型
                            boFkbxM.set("YFTYPE", "1"); // 报销类型
                            String strHsbmSql = "select UNIFIED_CD,DEPARTMENTNAME from BO_TJ_TJFRBM_DA where INSTR(UNIFIED_CD,'ZHB999')>0 and PK_ORG='"
                                    + strFkdwPk + "' and ROWNUM=1";
                            RowMap rmHsbm = DBSql.getMap(strHsbmSql, new Object[]{});
                            boFkbxM.set("HSBM", rmHsbm.getString("DEPARTMENTNAME")); // 核算部门
                            boFkbxM.set("HSBM_PK", rmHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            boFkbxM.set("FKSY", "保险费"); // 银行摘要
                            strTmpUser = rmSbcb.getString("CREATEUSER");
                        }
                    }
                    /** 补写 **/
                    /* 报销冲账明细 */
                    // 养老个人
                    if (bdSbYlgr.compareTo(bdZero) > 0) {
                        boBxs = new BO();
                        boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人养老保险"); // 业务类型
                        boBxs.set("XMMC", "无"); // 项目名称
                        boBxs.set("FZLRMXXM_PK", "SZ0410"); // 业务类型PK
                        boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        boBxs.set("BXMXJE", bdSbYlgr); // 明细金额
                        lsBxs.add(boBxs);
                        bdBxjehj = bdBxjehj.add(bdSbYlgr);
                    }

                    // 失业个人
                    if (bdSbSygr.compareTo(bdZero) > 0) {
                        boBxs = new BO();
                        boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人失业保险"); // 业务类型
                        boBxs.set("XMMC", "无"); // 项目名称
                        boBxs.set("FZLRMXXM_PK", "SZ0412"); // 业务类型PK
                        boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        boBxs.set("BXMXJE", bdSbSygr); // 明细金额
                        lsBxs.add(boBxs);
                        bdBxjehj = bdBxjehj.add(bdSbSygr);
                    }

                    // 医疗个人
                    if (bdSbMtgr.compareTo(bdZero) > 0) {
                        boBxs = new BO();
                        boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人医疗保险"); // 业务类型
                        boBxs.set("XMMC", "无"); // 项目名称
                        boBxs.set("FZLRMXXM_PK", "SZ0411"); // 业务类型PK
                        boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        boBxs.set("BXMXJE", bdSbMtgr); // 明细金额
                        lsBxs.add(boBxs);
                        bdBxjehj = bdBxjehj.add(bdSbMtgr);
                    }

                    // 其他保险个人
                    if (bdSbQtgr.compareTo(bdZero) > 0) {
                        boBxs = new BO();
                        boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人其他社保"); // 业务类型
                        boBxs.set("XMMC", "无"); // 项目名称
                        boBxs.set("FZLRMXXM_PK", "SZ0413"); // 业务类型PK
                        boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        boBxs.set("BXMXJE", bdSbQtgr); // 明细金额
                        lsBxs.add(boBxs);
                        bdBxjehj = bdBxjehj.add(bdSbQtgr);
                    }

                    // 其他应收
                    if (bdSbQtys.compareTo(bdZero) > 0) {
                        boBxs = new BO();
                        boBxs.set("FZLRMXXM", "员工往来"); // 业务类型
                        boBxs.set("XMMC", "无"); // 项目名称
                        boBxs.set("FZLRMXXM_PK", "LC040514"); // 业务类型PK
                        boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        boBxs.set("BXMXJE", bdSbQtys); // 明细金额
                        lsBxs.add(boBxs);
                        bdBxjehj = bdBxjehj.add(bdSbQtys);

                        /* 社保员工往来(BO_TJ_SBCB_YGWL) */
                        String strYgwlSql = "select YGWL_FLD1,YGWL_FLD2,YGWL_FLD3,YGWL_FLD4,YGWL_FLD5 "
                                + " from BO_TJ_SBCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                                + strUid + "' and YGWL_FLD1='" + oldFrdw
                                + "' and YGWL_FLD2='" + oldSsyf + "'";
                        List<RowMap> lsYgwlData = DBSql.getMaps(strYgwlSql, new Object[]{});
                        if (lsYgwlData.size() > 0) {
                            for (RowMap rmYgwl : lsYgwlData) {
                                BO boYgwl = new BO();
                                boYgwl.set("YGBH", rmYgwl.getString("YGWL_FLD3")); // 员工编号
                                boYgwl.set("YGXM", rmYgwl.getString("YGWL_FLD4")); // 员工姓名
                                boYgwl.set("MXJE", rmYgwl.getString("YGWL_FLD5")); // 明细金额
                                String strYgSql = "select EXT4 from ORGUSER where USERNO='"
                                        + rmYgwl.getString("YGWL_FLD3") + "'";
                                String strSfzNo = DBSql.getString(strYgSql);
                                boYgwl.set("SFZCD", strSfzNo); // 身份证号码
                                lsYgwl.add(boYgwl);
                            }
                        }
                    }

                    /* 付款明细 */
                    // 付款单中的养老保险=养老单位+养老个人
                    BigDecimal bdSbYl = new BigDecimal("0.00");
                    bdSbYl = bdSbYlgr.add(bdSbYldw);
                    if (bdSbYl.compareTo(bdZero) > 0) {
                        boFks = new BO();
                        boFks.set("FKYT", "缴纳养老保险"); // 用途
                        boFks.set("XJLMXXM", "养老保险"); // 业务类型
                        boFks.set("XMMC", "无"); // 项目名称
                        boFks.set("FKMXJE", bdSbYl); // 明细金额
                        boFks.set("FKYT_PK", "YT-LC3206-01"); // 用途PK
                        boFks.set("XJLMXXM_PK", "LC3206"); // 业务类型PK
                        boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        lsFks.add(boFks);
                        bdFkjehj = bdFkjehj.add(bdSbYl);
                    }

                    // 付款单中的失业保险=失业单位+失业个人
                    BigDecimal bdSbSy = new BigDecimal("0.00");
                    bdSbSy = bdSbSydw.add(bdSbSygr);
                    if (bdSbSy.compareTo(bdZero) > 0) {
                        boFks = new BO();
                        boFks.set("FKYT", "缴纳失业保险"); // 用途
                        boFks.set("XJLMXXM", "失业保险"); // 业务类型
                        boFks.set("XMMC", "无"); // 项目名称
                        boFks.set("FKMXJE", bdSbSy); // 明细金额
                        boFks.set("FKYT_PK", "YT-LC3208-01"); // 用途PK
                        boFks.set("XJLMXXM_PK", "LC3208"); // 业务类型PK
                        boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        lsFks.add(boFks);
                        bdFkjehj = bdFkjehj.add(bdSbSy);
                    }

                    // 付款单中的工伤保险=工伤保险
                    if (bdSbGsdw.compareTo(bdZero) > 0) {
                        boFks = new BO();
                        boFks.set("FKYT", "缴纳工伤保险"); // 用途
                        boFks.set("XJLMXXM", "工伤保险"); // 业务类型
                        boFks.set("XMMC", "无"); // 项目名称
                        boFks.set("FKMXJE", bdSbGsdw); // 明细金额
                        boFks.set("FKYT_PK", "YT-LC3209-01"); // 用途PK
                        boFks.set("XJLMXXM_PK", "LC3209"); // 业务类型PK
                        boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        lsFks.add(boFks);
                        bdFkjehj = bdFkjehj.add(bdSbGsdw);
                    }

                    // 付款单中的医疗保险=医疗单位+医疗个人
                    BigDecimal bdSbMt = new BigDecimal("0.00");
                    bdSbMt = bdSbMtdw.add(bdSbMtgr);
                    if (bdSbMt.compareTo(bdZero) > 0) {
                        boFks = new BO();
                        boFks.set("FKYT", "缴纳医疗保险"); // 用途
                        boFks.set("XJLMXXM", "医疗保险"); // 业务类型
                        boFks.set("XMMC", "无"); // 项目名称
                        boFks.set("FKMXJE", bdSbMt); // 明细金额
                        boFks.set("FKYT_PK", "YT-LC3207-01"); // 用途PK
                        boFks.set("XJLMXXM_PK", "LC3207"); // 业务类型PK
                        boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        lsFks.add(boFks);
                        bdFkjehj = bdFkjehj.add(bdSbMt);
                    }

                    // 付款单中的其他保险=其他单位+其他个人
                    BigDecimal bdSbQt = new BigDecimal("0.00");
                    bdSbQt = bdSbQtdw.add(bdSbQtgr);
                    if (bdSbQt.compareTo(bdZero) > 0) {
                        boFks = new BO();
                        boFks.set("FKYT", "缴纳社保其他保险费用"); // 用途
                        boFks.set("XJLMXXM", "其他社保"); // 业务类型
                        boFks.set("XMMC", "无"); // 项目名称
                        boFks.set("FKMXJE", bdSbQt); // 明细金额
                        boFks.set("FKYT_PK", "YT-LC040517-01"); // 用途PK
                        boFks.set("XJLMXXM_PK", "LC3211"); // 业务类型PK
                        boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        lsFks.add(boFks);
                        bdFkjehj = bdFkjehj.add(bdSbQt);
                    }
                    boFkbxM.set("FKJEHJ", bdFkjehj); // 付款金额合计
                    boFkbxM.set("BXJEHJ", bdBxjehj); // 报销金额合计
                    if (boFkbxM != null) {
                        String title = "社保报销批量制单-" + oldFrdw;
                        ProcessInstance processInstance = SDK.getProcessAPI()
                                .createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", uc.getUID(), title);
                        TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
                        SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                        SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                        // 付款业务主表
                        SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", boFkbxM, processInstance, uc);
                        // 社保成本表是否制单状态更新
                        String strUpdMSql = "update BO_TJ_SBCB set SBCB_FLD25=1 where SBCB_FLD25=0 and CREATEUSER='"
                                + strUid + "' and SBCB_FLD1='"
                                + oldFrdw + "'";
                        DBSql.update(strUpdMSql);

                        if (lsFks.size() > 0) {
                            // 付款明细
                            SDK.getBOAPI().create("BO_TJ_YC_FK_S", lsFks, processInstance, uc);
                        }
                        if (lsBxs.size() > 0) {
                            // 报销冲账明细
                            SDK.getBOAPI().create("BO_TJ_YC_BX_S", lsBxs, processInstance, uc);
                        }
                        if (lsYgwl.size() > 0) {
                            // 社保员工往来
                            SDK.getBOAPI().create("BO_TJ_YGWLMX", lsYgwl, processInstance, uc);
                            // 社保员工往来表是否制单状态更新
                            String strUpdDSql = "update BO_TJ_SBCB_YGWL set YGWL_FLD6=1 where YGWL_FLD6=0 and CREATEUSER='"
                                    + strUid + "' and YGWL_FLD1='"
                                    + oldFrdw + "'";
                            DBSql.update(strUpdDSql);
                        }
                        // 通过Id完成任务，任务类型可以是普通人工任务、服务任务、子流程任务及 加签这类的特殊任务。如果评估可以达成向后推进的条件，自动向下推进。
//                        SDK.getTaskAPI().completeTask(taskInst.getId(), strTmpUser);
                    }
                }
            } else if ("3".equals(zdType)) {
                /** 公积金成本 **/
                String strSql3 = "select CREATEUSER,GJCB_FLD1,GJCB_FLD2,GJCB_FLD3,GJCB_FLD4,GJCB_FLD5,GJCB_FLD6,"
                        + "GJCB_FLD7,GJCB_FLD8,GJCB_FLD9,GJCB_FLD10,GJCB_FLD11,GJCB_FLD12,GJCB_FLD13,"
                        + "GJCB_FLD14,GJCB_FLD15 from BO_TJ_GJCB where GJCB_FLD16=0 and CREATEUSER='"
                        + strUid + "' ORDER BY GJCB_FLD1";
                List<RowMap> lsGjcb = DBSql.getMaps(strSql3, new Object[]{});
                if (lsGjcb.size() > 0) {
                    BigDecimal bdFkjehj = new BigDecimal("0.00");
                    BigDecimal bdBxjehj = new BigDecimal("0.00");
                    String oldFrdw = "";
                    String oldSsyf = "";
                    String strTmpUser = "";
                    BO boFkbxM = new BO();
                    BO boFks = new BO();
                    BO boBxs = new BO();
                    List<BO> lsBxs = new ArrayList<BO>();
                    List<BO> lsYgwl = new ArrayList<BO>();
                    BigDecimal bdGjGjgr = new BigDecimal("0.00"); // 公积金个人
                    BigDecimal bdGjQtys = new BigDecimal("0.00"); // 其他应收
                    BigDecimal bdGjHj = new BigDecimal("0.00"); // 公积金合计
                    for (RowMap rmGjcb : lsGjcb) {
                        if (UtilString.isEmpty(oldFrdw) || oldFrdw.equals(rmGjcb.get("GJCB_FLD1"))) {
                            /* 报销冲账明细 */
                            String strXmmSql = "select XM_LV3_NM,XM_LV3_PK from BO_TJ_JTXM_DA where XM_LV1_NM='"
                                    + rmGjcb.getString("GJCB_FLD4") + "' and XM_LV2_NM='" + rmGjcb.getString("GJCB_FLD2")
                                    + "' and XM_LV3_NM='" + rmGjcb.getString("GJCB_FLD3") + "'";
                            RowMap rmXmm = DBSql.getMap(strXmmSql, new Object[]{});

                            // 公积金企业
                            BigDecimal bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmGjcb.get("GJCB_FLD8"))) {
                                bdTmpbx = new BigDecimal(rmGjcb.getString("GJCB_FLD8"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "住房公积金"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "LC3212"); // 业务类型PK
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmGjcb.getString("GJCB_FLD8")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }
                            // 公积金个人
                            String strGjGjgr = "0.00";
                            if (!UtilString.isEmpty(rmGjcb.get("GJCB_FLD9"))) {
                                strGjGjgr = rmGjcb.getString("GJCB_FLD9");
                            }
                            bdGjGjgr = bdGjGjgr.add(new BigDecimal(strGjGjgr));
                            // 其他应收
                            String strGjQtys = "0.00";
                            if (!UtilString.isEmpty(rmGjcb.get("GJCB_FLD10"))) {
                                strGjQtys = rmGjcb.getString("GJCB_FLD10");
                            }
                            bdGjQtys = bdGjQtys.add(new BigDecimal(strGjQtys));
                            // 公积金合计
                            String strGjHj = "0.00";
                            if (!UtilString.isEmpty(rmGjcb.get("GJCB_FLD11"))) {
                                strGjHj = rmGjcb.getString("GJCB_FLD11");
                            }
                            bdGjHj = bdGjHj.add(new BigDecimal(strGjHj));

                            if (UtilString.isEmpty(oldFrdw)) {
                                String strYgwlJySql = "SELECT NVL(SUM(GJCB_FLD10),0) AS YGWL FROM BO_TJ_GJCB WHERE GJCB_FLD16=0 and CREATEUSER='"
                                        + strUid + "' AND GJCB_FLD1='"
                                        + rmGjcb.getString("GJCB_FLD1") + "'";
                                Double dYgwlJy = DBSql.getDouble(strYgwlJySql, "YGWL");
                                if (dYgwlJy > 0) {
                                    String strYgSql = "SELECT COUNT(YGWL_FLD1) AS YGWL_CNT from BO_TJ_GJCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                                            + strUid + "' and YGWL_FLD1='"
                                            + rmGjcb.getString("GJCB_FLD1") + "' and YGWL_FLD2='" + rmGjcb.getString("GJCB_FLD5") + "'";
                                    int iCzCnt = DBSql.getInt(strYgSql, "YGWL_CNT");
                                    if (iCzCnt == 0) {
                                        String strMsg = rmGjcb.getString("GJCB_FLD1") + "的员工往来数据未导入，导入后再制单";
                                        throw new BPMNError("rlcbHsPlzd", strMsg);
                                    }
                                }

                                oldFrdw = rmGjcb.getString("GJCB_FLD1");
                                oldSsyf = rmGjcb.getString("GJCB_FLD5");
                                // 付款业务主表
                                boFkbxM = new BO();
                                boFkbxM.set("JBR", rmGjcb.getString("CREATEUSER")); // 经办人
                                // 经办人部门
                                String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='"
                                        + rmGjcb.getString("CREATEUSER") + "'";
                                String strDeptId = DBSql.getString(strDeptSql);
                                String strPathName = SDK.getRuleAPI()
                                        .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                                boFkbxM.set("JBRBM", strPathName);
                                boFkbxM.set("JSFS", rmGjcb.getString("GJCB_FLD13")); // 结算方式
//                                boFkbxM.set("HTDH", rmGjcb.getString("GJCB_FLD15")); // 合同单号
                                String HTDH=rmGjcb.getString("GJCB_FLD15");
//                                if(HTDH==null||HTDH.isEmpty()){
                                String  DJBH= SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
//                                    boFkbxM.set("HTDH", DJBH); // 合同单号
                                boFkbxM.set("DJBH", DJBH);
//                                    }else{
////                                     boFkbxM.set("HTDH", HTDH); // 合同单号
//                                     // 合同信息
//                                     String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                             + rmGjcb.getString("GJCB_FLD15") + "'";
//                                     RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
////                                     boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                                     boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
//                                    }
                                // 合同信息
//                                String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                        + rmGjcb.getString("GJCB_FLD15") + "'";
//                                RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
//                                boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                                boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
                                boFkbxM.set("SKDW", rmGjcb.getString("GJCB_FLD14")); // 收款单位
                                String strGysSql = "select UNIFIED_CD,GYSACCTNO from BO_TJ_GYS_DA where GYSNM='"
                                        + rmGjcb.getString("GJCB_FLD14") + "'";
                                RowMap rmGys = DBSql.getMap(strGysSql, new Object[]{});
                                boFkbxM.set("SKDW_PK", rmGys.getString("UNIFIED_CD")); // 收款单位PK
                                boFkbxM.set("SKYGZH", rmGys.getString("GYSACCTNO")); // 银行账号
                                if("工资奖金代发户".equals(boFkbxM.getString("SKDW"))){
                                    boFkbxM.set("SKDWZH", "GZJJDFH"); // 银行账号
                                }else if("社保扣款专户".equals(boFkbxM.getString("SKDW"))){
                                    boFkbxM.set("SKDWZH", "SBKKZH"); // 银行账号
                                }else  if("公积金扣款专户".equals(boFkbxM.getString("SKDW"))){
                                    boFkbxM.set("SKDWZH", "GJJKKZH"); // 银行账号
                                }
                                boFkbxM.set("FKDW", rmGjcb.getString("GJCB_FLD1")); // 付款单位
                                String strFrSql = "select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                                        + rmGjcb.getString("GJCB_FLD1") + "'";
                                String strFkdwPk = DBSql.getString(strFrSql);
                                boFkbxM.set("FKDW_PK", strFkdwPk); // 付款单位PK
                                boFkbxM.set("FKTYPE", "1"); // 付款类型
                                boFkbxM.set("YFTYPE", "1"); // 报销类型
                                String strHsbmSql = "select UNIFIED_CD,DEPARTMENTNAME from BO_TJ_TJFRBM_DA where INSTR(UNIFIED_CD,'ZHB999')>0 and PK_ORG='"
                                        + strFkdwPk + "' and ROWNUM=1";
                                RowMap rmHsbm = DBSql.getMap(strHsbmSql, new Object[]{});
                                boFkbxM.set("HSBM", rmHsbm.getString("DEPARTMENTNAME")); // 核算部门
                                boFkbxM.set("HSBM_PK", rmHsbm.getString("UNIFIED_CD")); // 核算部门PK
                                boFkbxM.set("FKSY", "住房公积金"); // 银行摘要
                                strTmpUser = rmGjcb.getString("CREATEUSER");
                            }
                        } else if (!oldFrdw.equals(rmGjcb.get("GJCB_FLD1"))) {
                            /* 报销冲账 */
                            // 公积金个人
                            if (bdGjGjgr.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人公积金"); // 业务类型
                                boBxs.set("XMMC", "无"); // 项目名称
                                boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                boBxs.set("FZLRMXXM_PK", "SZ0414"); // 业务类型PK
                                boBxs.set("BXMXJE", bdGjGjgr); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdGjGjgr);
                            }

                            // 其他应收
                            if (bdGjQtys.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "员工往来"); // 业务类型
                                boBxs.set("XMMC", "无"); // 项目名称
                                boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                boBxs.set("FZLRMXXM_PK", "LC040514"); // 业务类型PK
                                boBxs.set("BXMXJE", bdGjGjgr); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdGjGjgr);

                                /* 社保员工往来(BO_TJ_SBCB_YGWL) */
                                String strYgwlSql = "select YGWL_FLD1,YGWL_FLD2,YGWL_FLD3,YGWL_FLD4,YGWL_FLD5 "
                                        + " from BO_TJ_GJCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                                        + strUid + "' and YGWL_FLD1='" + oldFrdw
                                        + "' and YGWL_FLD2='" + oldSsyf + "'";
                                List<RowMap> lsYgwlData = DBSql.getMaps(strYgwlSql, new Object[]{});
                                if (lsYgwlData.size() > 0) {
                                    for (RowMap rmYgwl : lsYgwlData) {
                                        BO boYgwl = new BO();
                                        boYgwl.set("YGBH", rmYgwl.getString("YGWL_FLD3")); // 员工编号
                                        boYgwl.set("YGXM", rmYgwl.getString("YGWL_FLD4")); // 员工姓名
                                        boYgwl.set("MXJE", rmYgwl.getString("YGWL_FLD5")); // 明细金额
                                        String strYgSql = "select EXT4 from ORGUSER where USERNO='"
                                                + rmYgwl.getString("YGWL_FLD3") + "'";
                                        String strSfzNo = DBSql.getString(strYgSql);
                                        boYgwl.set("SFZCD", strSfzNo); // 身份证号码
                                        lsYgwl.add(boYgwl);
                                    }
                                }
                            }

                            /* 付款明细 */
                            // 公积金合计
                            if (bdGjHj.compareTo(bdZero) > 0) {
                                boFks = new BO();
                                boFks.set("FKYT", "缴纳住房公积金"); // 用途
                                boFks.set("XJLMXXM", "住房公积金"); // 业务类型
                                boFks.set("XMMC", "无"); // 项目名称
                                boFks.set("FKMXJE", bdGjHj); // 明细金额
                                boFks.set("FKYT_PK", "YT-LC3212-01"); // 用途PK
                                boFks.set("XJLMXXM_PK", "LC3212"); // 业务类型PK
                                boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                                bdFkjehj = bdFkjehj.add(bdGjHj);
                            }
                            boFkbxM.set("FKJEHJ", bdFkjehj); // 付款金额合计
                            boFkbxM.set("BXJEHJ", bdBxjehj); // 报销金额合计
                            if (boFkbxM != null) {
                                String title = "公积金报销批量制单-" + oldFrdw;
                                ProcessInstance processInstance = SDK.getProcessAPI().createProcessInstance(
                                        "obj_fd6a8933299e4d4481e7dbd75ed0dadc", uc.getUID(), title);
                                TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks()
                                        .get(0);
                                SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                                SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                                SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", boFkbxM, processInstance, uc);
                                // 公积金成本表是否制单状态更新
                                String strUpdMSql = "update BO_TJ_GJCB set GJCB_FLD16=1 where GJCB_FLD16=0 and CREATEUSER='"
                                        + strUid + "' and GJCB_FLD1='"
                                        + oldFrdw + "'";
                                DBSql.update(strUpdMSql);
                                if (boFks != null) {
                                    SDK.getBOAPI().create("BO_TJ_YC_FK_S", boFks, processInstance, uc);
                                }
                                if (lsBxs.size() > 0) {
                                    SDK.getBOAPI().create("BO_TJ_YC_BX_S", lsBxs, processInstance, uc);
                                }
                                if (lsYgwl.size() > 0) {
                                    // 社保员工往来
                                    SDK.getBOAPI().create("BO_TJ_YGWLMX", lsYgwl, processInstance, uc);
                                    // 社保员工往来表是否制单状态更新
                                    String strUpdDSql = "update BO_TJ_GJCB_YGWL set YGWL_FLD6=1 where YGWL_FLD6=0 and CREATEUSER='"
                                            + strUid + "' and YGWL_FLD1='"
                                            + oldFrdw + "'";
                                    DBSql.update(strUpdDSql);
                                }
                                // 通过Id完成任务，任务类型可以是普通人工任务、服务任务、子流程任务及 加签这类的特殊任务。如果评估可以达成向后推进的条件，自动向下推进。
//                                SDK.getTaskAPI().completeTask(taskInst.getId(), rmGjcb.getString("CREATEUSER"));
                            }
                            bdFkjehj = new BigDecimal("0.00");
                            bdBxjehj = new BigDecimal("0.00");
                            bdGjGjgr = new BigDecimal("0.00"); // 公积金个人
                            bdGjQtys = new BigDecimal("0.00"); // 其他应收
                            bdGjHj = new BigDecimal("0.00"); // 公积金合计
                            oldFrdw = rmGjcb.getString("GJCB_FLD1");
                            oldSsyf = rmGjcb.getString("GJCB_FLD5");

                            boFkbxM = new BO();
                            lsBxs = new ArrayList<BO>();
                            lsYgwl = new ArrayList<BO>();

                            String strYgwlJySql = "SELECT NVL(SUM(GJCB_FLD10),0) AS YGWL FROM BO_TJ_GJCB WHERE GJCB_FLD16=0 and CREATEUSER='"
                                    + strUid + "' AND GJCB_FLD1='"
                                    + rmGjcb.getString("GJCB_FLD1") + "'";
                            Double dYgwlJy = DBSql.getDouble(strYgwlJySql, "YGWL");
                            if (dYgwlJy > 0) {
                                String strYgSql = "SELECT COUNT(YGWL_FLD1) AS YGWL_CNT from BO_TJ_GJCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                                        + strUid + "' and YGWL_FLD1='"
                                        + rmGjcb.getString("GJCB_FLD1") + "' and YGWL_FLD2='" + rmGjcb.getString("GJCB_FLD5") + "'";
                                int iCzCnt = DBSql.getInt(strYgSql, "YGWL_CNT");
                                if (iCzCnt == 0) {
                                    String strMsg = rmGjcb.getString("GJCB_FLD1") + "的员工往来数据未导入，导入后再制单";
                                    throw new BPMNError("rlcbHsPlzd", strMsg);
                                }
                            }

                            /* 报销冲账明细 */
                            String strXmmSql = "select XM_LV3_NM,XM_LV3_PK from BO_TJ_JTXM_DA where XM_LV1_NM='"
                                    + rmGjcb.getString("GJCB_FLD4") + "' and XM_LV2_NM='" + rmGjcb.getString("GJCB_FLD2")
                                    + "' and XM_LV3_NM='" + rmGjcb.getString("GJCB_FLD3") + "'";
                            RowMap rmXmm = DBSql.getMap(strXmmSql, new Object[]{});

                            // 公积金企业
                            BigDecimal bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmGjcb.get("GJCB_FLD8"))) {
                                bdTmpbx = new BigDecimal(rmGjcb.getString("GJCB_FLD8"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "住房公积金"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "LC3212"); // 业务类型PK
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmGjcb.getString("GJCB_FLD8")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }
                            // 公积金个人
                            String strGjGjgr = "0.00";
                            if (!UtilString.isEmpty(rmGjcb.get("GJCB_FLD9"))) {
                                strGjGjgr = rmGjcb.getString("GJCB_FLD9");
                            }
                            bdGjGjgr = bdGjGjgr.add(new BigDecimal(strGjGjgr));
                            // 其他应收
                            String strGjQtys = "0.00";
                            if (!UtilString.isEmpty(rmGjcb.get("GJCB_FLD10"))) {
                                strGjQtys = rmGjcb.getString("GJCB_FLD10");
                            }
                            bdGjQtys = bdGjQtys.add(new BigDecimal(strGjQtys));
                            // 公积金合计
                            String strGjHj = "0.00";
                            if (!UtilString.isEmpty(rmGjcb.get("GJCB_FLD11"))) {
                                strGjHj = rmGjcb.getString("GJCB_FLD11");
                            }
                            bdGjHj = bdGjHj.add(new BigDecimal(strGjHj));

                            // 付款业务主表
                            boFkbxM.set("JBR", rmGjcb.getString("CREATEUSER")); // 经办人
                            // 经办人部门
                            String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='"
                                    + rmGjcb.getString("CREATEUSER") + "'";
                            String strDeptId = DBSql.getString(strDeptSql);
                            String strPathName = SDK.getRuleAPI()
                                    .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                            boFkbxM.set("JBRBM", strPathName);
                            boFkbxM.set("JSFS", rmGjcb.getString("GJCB_FLD13")); // 结算方式
//                            boFkbxM.set("HTDH", rmGjcb.getString("GJCB_FLD15")); // 合同单号


                            String HTDH=rmGjcb.getString("GJCB_FLD15");
//                            if(HTDH==null||HTDH.isEmpty()){
                            String  DJBH= SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
//                                boFkbxM.set("HTDH", DJBH); // 合同单号
                            boFkbxM.set("DJBH", DJBH);
//                                }else{
////                                 boFkbxM.set("HTDH", HTDH); // 合同单号
//                                 // 合同信息
//                                 String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                         + rmGjcb.getString("GJCB_FLD15") + "'";
//                                 RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
////                                 boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                                 boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
//                                }
                            // 合同信息
//                            String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                    + rmGjcb.getString("GJCB_FLD15") + "'";
//                            RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
//                            boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                            boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
                            boFkbxM.set("SKDW", rmGjcb.getString("GJCB_FLD14")); // 收款单位
                            String strGysSql = "select UNIFIED_CD,GYSACCTNO from BO_TJ_GYS_DA where GYSNM='"
                                    + rmGjcb.getString("GJCB_FLD14") + "'";
                            RowMap rmGys = DBSql.getMap(strGysSql, new Object[]{});
                            boFkbxM.set("SKDW_PK", rmGys.getString("UNIFIED_CD")); // 收款单位PK
                            boFkbxM.set("SKYGZH", rmGys.getString("GYSACCTNO")); // 银行账号
                            if("工资奖金代发户".equals(boFkbxM.getString("SKDW"))){
                                boFkbxM.set("SKDWZH", "GZJJDFH"); // 银行账号
                            }else if("社保扣款专户".equals(boFkbxM.getString("SKDW"))){
                                boFkbxM.set("SKDWZH", "SBKKZH"); // 银行账号
                            }else  if("公积金扣款专户".equals(boFkbxM.getString("SKDW"))){
                                boFkbxM.set("SKDWZH", "GJJKKZH"); // 银行账号
                            }
                            boFkbxM.set("FKDW", rmGjcb.getString("GJCB_FLD1")); // 付款单位
                            String strFrSql = "select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                                    + rmGjcb.getString("GJCB_FLD1") + "'";
                            String strFkdwPk = DBSql.getString(strFrSql);
                            boFkbxM.set("FKDW_PK", strFkdwPk); // 付款单位PK
                            boFkbxM.set("FKTYPE", "1"); // 付款类型
                            boFkbxM.set("YFTYPE", "1"); // 报销类型
                            String strHsbmSql = "select UNIFIED_CD,DEPARTMENTNAME from BO_TJ_TJFRBM_DA where INSTR(UNIFIED_CD,'ZHB999')>0 and PK_ORG='"
                                    + strFkdwPk + "' and ROWNUM=1";
                            RowMap rmHsbm = DBSql.getMap(strHsbmSql, new Object[]{});
                            boFkbxM.set("HSBM", rmHsbm.getString("DEPARTMENTNAME")); // 核算部门
                            boFkbxM.set("HSBM_PK", rmHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            boFkbxM.set("FKSY", "住房公积金"); // 银行摘要
                            strTmpUser = rmGjcb.getString("CREATEUSER");
                        }
                    }
                    /** 补写 **/
                    /* 报销冲账 */
                    // 公积金个人
                    if (bdGjGjgr.compareTo(bdZero) > 0) {
                        boBxs = new BO();
                        boBxs.set("FZLRMXXM", "职工薪酬代扣代缴-个人公积金"); // 业务类型
                        boBxs.set("XMMC", "无"); // 项目名称
                        boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        boBxs.set("FZLRMXXM_PK", "SZ0414"); // 业务类型PK
                        boBxs.set("BXMXJE", bdGjGjgr); // 明细金额
                        lsBxs.add(boBxs);
                        bdBxjehj = bdBxjehj.add(bdGjGjgr);
                    }
                    // 其他应收
                    if (bdGjQtys.compareTo(bdZero) > 0) {
                        boBxs = new BO();
                        boBxs.set("FZLRMXXM", "员工往来"); // 业务类型
                        boBxs.set("XMMC", "无"); // 项目名称
                        boBxs.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        boBxs.set("FZLRMXXM_PK", "LC040514"); // 业务类型PK
                        boBxs.set("BXMXJE", bdGjGjgr); // 明细金额
                        lsBxs.add(boBxs);
                        bdBxjehj = bdBxjehj.add(bdGjGjgr);

                        /* 社保员工往来(BO_TJ_SBCB_YGWL) */
                        String strYgwlSql = "select YGWL_FLD1,YGWL_FLD2,YGWL_FLD3,YGWL_FLD4,YGWL_FLD5 "
                                + " from BO_TJ_GJCB_YGWL where YGWL_FLD6=0 and CREATEUSER='"
                                + strUid + "' and YGWL_FLD1='" + oldFrdw
                                + "' and YGWL_FLD2='" + oldSsyf + "'";
                        List<RowMap> lsYgwlData = DBSql.getMaps(strYgwlSql, new Object[]{});
                        if (lsYgwlData.size() > 0) {
                            for (RowMap rmYgwl : lsYgwlData) {
                                BO boYgwl = new BO();
                                boYgwl.set("YGBH", rmYgwl.getString("YGWL_FLD3")); // 员工编号
                                boYgwl.set("YGXM", rmYgwl.getString("YGWL_FLD4")); // 员工姓名
                                boYgwl.set("MXJE", rmYgwl.getString("YGWL_FLD5")); // 明细金额
                                String strYgSql = "select EXT4 from ORGUSER where USERNO='"
                                        + rmYgwl.getString("YGWL_FLD3") + "'";
                                String strSfzNo = DBSql.getString(strYgSql);
                                boYgwl.set("SFZCD", strSfzNo); // 身份证号码
                                lsYgwl.add(boYgwl);
                            }
                        }
                    }
                    /* 付款明细 */
                    // 公积金合计
                    if (bdGjHj.compareTo(bdZero) > 0) {
                        boFks = new BO();
                        boFks.set("FKYT", "缴纳住房公积金"); // 用途
                        boFks.set("XJLMXXM", "住房公积金"); // 业务类型
                        boFks.set("XMMC", "无"); // 项目名称
                        boFks.set("FKMXJE", bdGjHj); // 明细金额
                        boFks.set("FKYT_PK", "YT-LC3212-01"); // 用途PK
                        boFks.set("XJLMXXM_PK", "LC3212"); // 业务类型PK
                        boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        bdFkjehj = bdFkjehj.add(bdGjHj);
                    }
                    boFkbxM.set("FKJEHJ", bdFkjehj); // 付款金额合计
                    boFkbxM.set("BXJEHJ", bdBxjehj); // 报销金额合计
                    if (boFkbxM != null) {
                        String title = "公积金报销批量制单-" + oldFrdw;
                        ProcessInstance processInstance = SDK.getProcessAPI()
                                .createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", uc.getUID(), title);
                        TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
                        SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                        SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                        SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", boFkbxM, processInstance, uc);
                        // 公积金成本表是否制单状态更新
                        String strUpdMSql = "update BO_TJ_GJCB set GJCB_FLD16=1 where GJCB_FLD16=0 and CREATEUSER='"
                                + strUid + "' and GJCB_FLD1='"
                                + oldFrdw + "'";
                        DBSql.update(strUpdMSql);
                        if (boFks != null) {
                            SDK.getBOAPI().create("BO_TJ_YC_FK_S", boFks, processInstance, uc);
                        }
                        if (lsBxs.size() > 0) {
                            SDK.getBOAPI().create("BO_TJ_YC_BX_S", lsBxs, processInstance, uc);
                        }
                        if (lsYgwl.size() > 0) {
                            // 社保员工往来
                            SDK.getBOAPI().create("BO_TJ_YGWLMX", lsYgwl, processInstance, uc);
                            // 公积金员工往来是否制单状态更新
                            String strUpdDSql = "update BO_TJ_GJCB_YGWL set YGWL_FLD6=1 where YGWL_FLD6=0 and CREATEUSER='"
                                    + strUid + "' and YGWL_FLD1='"
                                    + oldFrdw + "'";
                            DBSql.update(strUpdDSql);
                        }
                        // 通过Id完成任务，任务类型可以是普通人工任务、服务任务、子流程任务及 加签这类的特殊任务。如果评估可以达成向后推进的条件，自动向下推进。
//                        SDK.getTaskAPI().completeTask(taskInst.getId(), strTmpUser);
                    }
                }
            } else {
                /** 工资计提 **/
                String strSql4 = "select CREATEUSER,GZJT_FLD1,GZJT_FLD2,GZJT_FLD3,GZJT_FLD4,GZJT_FLD5,GZJT_FLD6,"
                        + "GZJT_FLD7,GZJT_FLD8,GZJT_FLD9,GZJT_FLD10,GZJT_FLD11,GZJT_FLD12,GZJT_FLD13,"
                        + "GZJT_FLD14,GZJT_FLD15,GZJT_FLD16,GZJT_FLD17,GZJT_FLD18 from BO_TJ_GZJT where GZJT_FLD19=0 and CREATEUSER='"
                        + strUid + "' ORDER BY GZJT_FLD1";
                List<RowMap> lsGzjt = DBSql.getMaps(strSql4, new Object[]{});
                if (lsGzjt.size() > 0) {
                    BigDecimal bdBxjehj = new BigDecimal("0.00");
                    String oldFrdw = "";
                    String strTmpUser = "";
                    BO boFkbxM = new BO();
                    BO boBxs = new BO();
                    List<BO> lsBxs = new ArrayList<BO>();
                    for (RowMap rmGzjt : lsGzjt) {
                        if (UtilString.isEmpty(oldFrdw) || oldFrdw.equals(rmGzjt.get("GZJT_FLD1"))) {
                            /* 报销冲账明细 */
                            String strXmmSql = "select XM_LV3_NM,XM_LV3_PK from BO_TJ_JTXM_DA where XM_LV1_NM='"
                                    + rmGzjt.getString("GZJT_FLD4") + "' and XM_LV2_NM='" + rmGzjt.getString("GZJT_FLD2")
                                    + "' and XM_LV3_NM='" + rmGzjt.getString("GZJT_FLD3") + "'";
                            RowMap rmXmm = DBSql.getMap(strXmmSql, new Object[]{});
                            // 应发工资
                            BigDecimal bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD9"))) {
                                bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD9"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "工资"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "LC3201"); // 业务类型PK
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD9")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }
                            // 养老单位（16%）
                            bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD10"))) {
                                bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD10"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "养老保险"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "LC3206"); // 业务类型PK
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD10")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }
                            // 失业单位（0.5%）
                            bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD11"))) {
                                bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD11"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "失业保险"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "LC3208"); // 业务类型PK
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD11")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }
                            // 工伤保险（0.4%）
                            bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD12"))) {
                                bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD12"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "工伤保险"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "LC3209"); // 业务类型PK
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD12")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }
                            // 医疗单位（9.8%）
                            bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD13"))) {
                                bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD13"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "医疗保险"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "LC3207"); // 业务类型PK
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD13")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }
                            // 公积金企业
                            bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD14"))) {
                                bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD14"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "住房公积金"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "LC3212"); // 业务类型PK
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD14")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }
                            if (UtilString.isEmpty(oldFrdw)) {
                                oldFrdw = rmGzjt.getString("GZJT_FLD1");
                                /* 付款业务主表 */
                                boFkbxM = new BO();
                                boFkbxM.set("JBR", rmGzjt.getString("CREATEUSER")); // 经办人
                                // 经办人部门
                                String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='"
                                        + rmGzjt.getString("CREATEUSER") + "'";
                                String strDeptId = DBSql.getString(strDeptSql);
                                String strPathName = SDK.getRuleAPI()
                                        .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                                boFkbxM.set("JBRBM", strPathName);
                                boFkbxM.set("JSFS", rmGzjt.getString("GZJT_FLD16")); // 结算方式
//                                boFkbxM.set("HTDH", rmGzjt.getString("GZJT_FLD18")); // 合同单号

                                String HTDH=rmGzjt.getString("GZJT_FLD18");
//                                if(HTDH==null||HTDH.isEmpty()){
                                String  DJBH= SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
//                                    boFkbxM.set("HTDH", DJBH); // 合同单号
                                boFkbxM.set("DJBH", DJBH);
//                                    }else{
////                                     boFkbxM.set("HTDH", HTDH); // 合同单号
//                                     // 合同信息
//                                     String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                             + rmGzjt.getString("GZJT_FLD18") + "'";
//                                     RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
////                                     boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                                     boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
//                                    }

                                // 合同信息
//                                String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                        + rmGzjt.getString("GZJT_FLD18") + "'";
//                                RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
//                                boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                                boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
                                boFkbxM.set("SKDW", rmGzjt.getString("GZJT_FLD17")); // 收款单位
                                String strGysSql = "select UNIFIED_CD,GYSACCTNO from BO_TJ_GYS_DA where GYSNM='"
                                        + rmGzjt.getString("GZJT_FLD17") + "'";
                                RowMap rmGys = DBSql.getMap(strGysSql, new Object[]{});
                                boFkbxM.set("SKDW_PK", rmGys.getString("UNIFIED_CD")); // 收款单位PK
                                boFkbxM.set("SKYGZH", rmGys.getString("GYSACCTNO")); // 银行账号
                                if("工资奖金代发户".equals(boFkbxM.getString("SKDW"))){
                                    boFkbxM.set("SKDWZH", "GZJJDFH"); // 银行账号
                                }else if("社保扣款专户".equals(boFkbxM.getString("SKDW"))){
                                    boFkbxM.set("SKDWZH", "SBKKZH"); // 银行账号
                                }else  if("公积金扣款专户".equals(boFkbxM.getString("SKDW"))){
                                    boFkbxM.set("SKDWZH", "GJJKKZH"); // 银行账号
                                }
                                boFkbxM.set("FKDW", rmGzjt.getString("GZJT_FLD1")); // 付款单位
                                String strFrSql = "select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                                        + rmGzjt.getString("GZJT_FLD1") + "'";
                                String strFkdwPk = DBSql.getString(strFrSql);
                                boFkbxM.set("FKDW_PK", strFkdwPk); // 付款单位PK
                                boFkbxM.set("YFTYPE", "1"); // 报销类型
                                String strHsbmSql = "select UNIFIED_CD,DEPARTMENTNAME from BO_TJ_TJFRBM_DA where INSTR(UNIFIED_CD,'ZHB999')>0 and PK_ORG='"
                                        + strFkdwPk + "' and ROWNUM=1";
                                RowMap rmHsbm = DBSql.getMap(strHsbmSql, new Object[]{});
                                boFkbxM.set("HSBM", rmHsbm.getString("DEPARTMENTNAME")); // 核算部门
                                boFkbxM.set("HSBM_PK", rmHsbm.getString("UNIFIED_CD")); // 核算部门PK
                                boFkbxM.set("FKSY", "工资"); // 银行摘要
                                strTmpUser = rmGzjt.getString("CREATEUSER");
                            }
                        } else if (!oldFrdw.equals(rmGzjt.get("GZJT_FLD1"))) {
                            boFkbxM.set("BXJEHJ", bdBxjehj); // 报销金额合计
                            if (boFkbxM != null) {
                                String title = "工资计提批量制单" + oldFrdw;
                                ProcessInstance processInstance = SDK.getProcessAPI().createProcessInstance(
                                        "obj_fd6a8933299e4d4481e7dbd75ed0dadc", uc.getUID(), title);
                                TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks()
                                        .get(0);
                                SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                                SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                                SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", boFkbxM, processInstance, uc);
                                // 工资计提表是否制单状态更新
                                String strUpdMSql = "update BO_TJ_GZJT set GZJT_FLD19=1 where GZJT_FLD19=0 and CREATEUSER='"
                                        + strUid + "' and GZJT_FLD1='"
                                        + oldFrdw + "'";
                                DBSql.update(strUpdMSql);
                                if (lsBxs.size() > 0) {
                                    SDK.getBOAPI().create("BO_TJ_YC_BX_S", lsBxs, processInstance, uc);
                                }
                                // 通过Id完成任务，任务类型可以是普通人工任务、服务任务、子流程任务及 加签这类的特殊任务。如果评估可以达成向后推进的条件，自动向下推进。
//                                SDK.getTaskAPI().completeTask(taskInst.getId(), rmGzjt.getString("CREATEUSER"));
                            }
                            bdBxjehj = new BigDecimal("0.00");
                            oldFrdw = rmGzjt.getString("GZJT_FLD1");

                            boFkbxM = new BO();
                            lsBxs = new ArrayList<BO>();

                            /* 报销冲账明细 */
                            String strXmmSql = "select XM_LV3_NM,XM_LV3_PK from BO_TJ_JTXM_DA where XM_LV1_NM='"
                                    + rmGzjt.getString("GZJT_FLD4") + "' and XM_LV2_NM='" + rmGzjt.getString("GZJT_FLD2")
                                    + "' and XM_LV3_NM='" + rmGzjt.getString("GZJT_FLD3") + "'";
                            RowMap rmXmm = DBSql.getMap(strXmmSql, new Object[]{});
                            // 应发工资
                            BigDecimal bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD9"))) {
                                bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD9"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "工资"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "LC3201"); // 业务类型PK
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD9")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }
                            // 养老单位（16%）
                            bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD10"))) {
                                bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD10"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "养老保险"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "LC3206"); // 业务类型PK
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD10")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }
                            // 失业单位（0.5%）
                            bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD11"))) {
                                bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD11"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "失业保险"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "LC3208"); // 业务类型PK
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD11")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }
                            // 工伤保险（0.4%）
                            bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD12"))) {
                                bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD12"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "工伤保险"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "LC3209"); // 业务类型PK
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD12")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }
                            // 医疗单位（9.8%）
                            bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD13"))) {
                                bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD13"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "医疗保险"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "LC3207"); // 业务类型PK
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD13")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }
                            // 公积金企业
                            bdTmpbx = new BigDecimal("0.00");
                            if (!UtilString.isEmpty(rmGzjt.get("GZJT_FLD14"))) {
                                bdTmpbx = new BigDecimal(rmGzjt.getString("GZJT_FLD14"));
                            }
                            if (bdTmpbx.compareTo(bdZero) > 0) {
                                boBxs = new BO();
                                boBxs.set("FZLRMXXM", "住房公积金"); // 业务类型
                                boBxs.set("FZLRMXXM_PK", "LC3212"); // 业务类型PK
                                boBxs.set("XMMC", rmXmm.getString("XM_LV3_NM")); // 项目名称
                                boBxs.set("XMMC_PK", rmXmm.getString("XM_LV3_PK")); // 项目名称PK
                                boBxs.set("BXMXJE", rmGzjt.getString("GZJT_FLD14")); // 明细金额
                                lsBxs.add(boBxs);
                                bdBxjehj = bdBxjehj.add(bdTmpbx);
                            }

                            /* 付款业务主表 */
                            boFkbxM.set("JBR", rmGzjt.getString("CREATEUSER")); // 经办人
                            // 经办人部门
                            String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='"
                                    + rmGzjt.getString("CREATEUSER") + "'";
                            String strDeptId = DBSql.getString(strDeptSql);
                            String strPathName = SDK.getRuleAPI()
                                    .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                            boFkbxM.set("JBRBM", strPathName);
                            boFkbxM.set("JSFS", rmGzjt.getString("GZJT_FLD16")); // 结算方式
//                            boFkbxM.set("HTDH", rmGzjt.getString("GZJT_FLD18")); // 合同单号

                            String HTDH=rmGzjt.getString("GZJT_FLD18");
//                            if(HTDH==null||HTDH.isEmpty()){
                            String  DJBH= SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
//                                boFkbxM.set("HTDH", DJBH); // 合同单号
                            boFkbxM.set("DJBH", DJBH);
//                                }else{
////                                 boFkbxM.set("HTDH", HTDH); // 合同单号
//                                 // 合同信息
//                                 String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                         + rmGzjt.getString("GZJT_FLD18") + "'";
//                                 RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
////                                 boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                                 boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
//                                }
                            // 合同信息
//                            String strHtSql = "select ID,ZFKZJE,KPKZJE,CON_AMT from BO_TJ_HTSQJL where CON_NO='"
//                                    + rmGzjt.getString("GZJT_FLD18") + "'";
//                            RowMap rmHt = DBSql.getMap(strHtSql, new Object[]{});
//                            boFkbxM.set("HTJE", rmHt.getString("CON_AMT")); // 合同金额
//                            boFkbxM.set("HTSQID", rmHt.getString("ID")); // 合同申请单ID
                            boFkbxM.set("SKDW", rmGzjt.getString("GZJT_FLD17")); // 收款单位
                            String strGysSql = "select UNIFIED_CD,GYSACCTNO from BO_TJ_GYS_DA where GYSNM='"
                                    + rmGzjt.getString("GZJT_FLD17") + "'";
                            RowMap rmGys = DBSql.getMap(strGysSql, new Object[]{});
                            boFkbxM.set("SKDW_PK", rmGys.getString("UNIFIED_CD")); // 收款单位PK
                            boFkbxM.set("SKYGZH", rmGys.getString("GYSACCTNO")); // 银行账号
                            if("工资奖金代发户".equals(boFkbxM.getString("SKDW"))){
                                boFkbxM.set("SKDWZH", "GZJJDFH"); // 银行账号
                            }else if("社保扣款专户".equals(boFkbxM.getString("SKDW"))){
                                boFkbxM.set("SKDWZH", "SBKKZH"); // 银行账号
                            }else  if("公积金扣款专户".equals(boFkbxM.getString("SKDW"))){
                                boFkbxM.set("SKDWZH", "GJJKKZH"); // 银行账号
                            }
                            boFkbxM.set("FKDW", rmGzjt.getString("GZJT_FLD1")); // 付款单位
                            String strFrSql = "select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME='"
                                    + rmGzjt.getString("GZJT_FLD1") + "'";
                            String strFkdwPk = DBSql.getString(strFrSql);
                            boFkbxM.set("FKDW_PK", strFkdwPk); // 付款单位PK
                            boFkbxM.set("YFTYPE", "1"); // 报销类型
                            String strHsbmSql = "select UNIFIED_CD,DEPARTMENTNAME from BO_TJ_TJFRBM_DA where INSTR(UNIFIED_CD,'ZHB999')>0 and PK_ORG='"
                                    + strFkdwPk + "' and ROWNUM=1";
                            RowMap rmHsbm = DBSql.getMap(strHsbmSql, new Object[]{});
                            boFkbxM.set("HSBM", rmHsbm.getString("DEPARTMENTNAME")); // 核算部门
                            boFkbxM.set("HSBM_PK", rmHsbm.getString("UNIFIED_CD")); // 核算部门PK
                            boFkbxM.set("FKSY", "工资"); // 银行摘要
                            strTmpUser = rmGzjt.getString("CREATEUSER");
                        }
                    }
                    boFkbxM.set("BXJEHJ", bdBxjehj); // 报销金额合计
                    if (boFkbxM != null) {
                        String title = "工资计提批量制单" + oldFrdw;
                        ProcessInstance processInstance = SDK.getProcessAPI()
                                .createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", uc.getUID(), title);
                        TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
                        SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                        SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                        SDK.getBOAPI().create("BO_TJ_YC_FKBX_M", boFkbxM, processInstance, uc);
                        // 工资计提表是否制单状态更新
                        String strUpdMSql = "update BO_TJ_GZJT set GZJT_FLD19=1 where GZJT_FLD19=0 and CREATEUSER='"
                                + strUid + "' and GZJT_FLD1='"
                                + oldFrdw + "'";
                        DBSql.update(strUpdMSql);
                        if (lsBxs.size() > 0) {
                            SDK.getBOAPI().create("BO_TJ_YC_BX_S", lsBxs, processInstance, uc);
                        }
                        // 通过Id完成任务，任务类型可以是普通人工任务、服务任务、子流程任务及 加签这类的特殊任务。如果评估可以达成向后推进的条件，自动向下推进。
//                        SDK.getTaskAPI().completeTask(taskInst.getId(), strTmpUser);
                    }
                }
            }
            ro.ok("人力成本核算批量制单处理成功");
            ro.setData("");
        } catch (Exception ex) {
            ro.err(ex);
        }

        return ro.toString();
    }
}
