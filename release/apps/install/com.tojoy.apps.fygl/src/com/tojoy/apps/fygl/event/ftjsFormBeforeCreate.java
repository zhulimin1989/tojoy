package com.tojoy.apps.fygl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import org.apache.commons.lang.StringUtils;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

public class ftjsFormBeforeCreate extends InterruptListener implements InterruptListenerInterface {

    @Override
    public String getDescription() {
        return "经营分摊结算导入后提交前补充后台字段";
    }

    @Override
    public String getProvider() {
        return "聂超妹";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    @Override
    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        BO boM = ctx.getBO("BO_TJ_FTJS_M");
        String bindId = ctx.getProcessInstance().getId();
        //表头单据日期如果为空 说明经办人导入时没有填，则默认当前日期
        Object DJRQ = boM.get("DJRQ");
        if (DJRQ == null || StringUtils.isEmpty(DJRQ.toString())) {
            SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd");
            DJRQ = dateFormat.format(new Date());
        }
        //表头结入方单位PK
        String JRFDW = boM.getString("JRFDW");
        String JRFDW_PK_SQL = "SELECT DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where CLOSED=0 and  DEPARTMENTNAME='" + JRFDW + "'";
        String JRFDW_PK = DBSql.getString(JRFDW_PK_SQL);
        //表头结入方部门PK
        String jrfBm = boM.getString("JRFBM");
        jrfBm = jrfBm.replace("\\s*", "");
        String[] arrBms = jrfBm.split("/");
        int iCnt = 0;
        String strJrfBmid = "";
        String strPid = "";
        for (String strTmpBm : arrBms) {
            if (iCnt == 0) {
                String strChkSql = "SELECT ID FROM ORGDEPARTMENT WHERE DEPARTMENTNAME='" + strTmpBm + "'";
                strPid = DBSql.getString(strChkSql);
                strJrfBmid = strJrfBmid + strPid + "/";
            }
            if (iCnt > 0) {
                String strChkSql = "SELECT ID,PARENTDEPARTMENTID FROM ORGDEPARTMENT WHERE DEPARTMENTNAME='"
                        + strTmpBm + "' AND PARENTDEPARTMENTID='" + strPid + "'";
                RowMap rmBmData = DBSql.getMap(strChkSql, new Object[]{});
                strPid = rmBmData.getString("ID");
                strJrfBmid = strJrfBmid + strPid + "/";
            }
            iCnt++;
        }

        String JESQL = "select sum(JSJE) as  JSJEHJ from BO_TJ_FTJS_MX where bindid='" + bindId + "'";
        Double JSJEHJ = DBSql.getDouble(JESQL, "JSJEHJ");

        //业务类型
        String JRYWLX = boM.getString("JRYWLX");
        String JRYWLX_SQL = "select XL_LV1_NM,XL_LV2_NM,XL_LV3_NM,XL_LV3_PK,XL_LV2_PK,XL_LV1_PK from BO_TJ_XJLLXM_DA where CLOSED=0 and  SFQY='1' and XL_LV3_NM='" + JRYWLX + "'";
        RowMap JRYWLX_Data = DBSql.getMap(JRYWLX_SQL, new Object[]{});

        //表头update补充pk字段
        String mUpdateSql = "update  BO_TJ_FTJS_M set " +
                " DJRQ=TO_DATE('" + DJRQ + "', 'yyyy-MM-dd'), " +
                " JRFDW_PK='" + JRFDW_PK + "'," +
                " JRFBM_PK='" + strJrfBmid + "'," +
                " JRYWLX_PK='" + JRYWLX_Data.getString("XL_LV3_PK") + "'," +//表体业务类型末级PK
                " JRYWLX2='" + JRYWLX_Data.getString("XL_LV2_NM") + "'," +//表体业务类型二级名称
                " JRYWLX1='" + JRYWLX_Data.getString("XL_LV1_NM") + "'," +//表体业务类型一级名称
                " JRYWLX2_PK='" + JRYWLX_Data.getString("XL_LV2_PK") + "'," +//表体业务类型二级PK
                " JRYWLX1_PK='" + JRYWLX_Data.getString("XL_LV1_PK") + "'," +//表体业务类型一级PK
                " JSJEHJ=" + JSJEHJ +
                " where bindid='" + bindId + "'";
        DBSql.update(mUpdateSql);

        //表体
        String strMxSql = "SELECT * FROM BO_TJ_FTJS_MX WHERE BINDID='" + bindId + "'";
        List<RowMap> lsBoMxsData = DBSql.getMaps(strMxSql, new Object[]{});
        if (lsBoMxsData.size() > 0) {
            for (RowMap boMxs : lsBoMxsData) {
                //表体结出方PK
                String JCFDW = boMxs.getString("JCFDW");
                String JCFDW_PK_SQL = "select DISTINCT UNIFIED_CD  from BO_TJ_TJFRDW_DA where CLOSED=0 and  DEPARTMENTNAME='" + JCFDW + "'";
                String JCFDW_PK = DBSql.getString(JCFDW_PK_SQL);

                //业务类型
                String FTYWLX = boMxs.getString("FTYWLX");
                String FTYWLX_SQL = "select XL_LV1_NM,XL_LV2_NM,XL_LV3_NM,XL_LV3_PK,XL_LV2_PK,XL_LV1_PK from BO_TJ_XJLLXM_DA where CLOSED=0 and  SFQY='1' and (INSTR(XL_LV3_PK,'LC')>0 or INSTR(XL_LV3_PK,'SZ')>0) and XL_LV3_NM='" + FTYWLX + "'";
                RowMap FTYWLX_Data = DBSql.getMap(FTYWLX_SQL, new Object[]{});

                //项目名称
                String FTXMM = boMxs.getString("FTXMM");
                String FTXMM_SQL = "select XM_LV1_NM,XM_LV2_NM,XM_LV3_NM,XM_LV3_PK,XM_LV2_PK,XM_LV1_PK from BO_TJ_JTXM_DA where CLOSED=0 and XM_LV3_NM='" + FTXMM + "'";
                RowMap FTXMM_Data = DBSql.getMap(FTXMM_SQL, new Object[]{});

                //结出方部门
                String jcfBm = boMxs.getString("JCFBM");
                jcfBm = jcfBm.replace("\\s*", "");
                String[] arrJCBms = jcfBm.split("/");
                int iCntJC = 0;
                String strJcfBmid = "";

                for (String strTmpBm : arrJCBms) {
                    if (iCntJC == 0) {
                        String strChkSql = "SELECT ID FROM ORGDEPARTMENT WHERE DEPARTMENTNAME='" + strTmpBm + "'";
                        strPid = DBSql.getString(strChkSql);
                        strJcfBmid = strJcfBmid + strPid + "/";
                    }
                    if (iCntJC > 0) {
                        String strChkSql = "SELECT ID,PARENTDEPARTMENTID FROM ORGDEPARTMENT WHERE DEPARTMENTNAME='"
                                + strTmpBm + "' AND PARENTDEPARTMENTID='" + strPid + "'";
                        RowMap rmBmData = DBSql.getMap(strChkSql, new Object[]{});
                        if ((rmBmData != null) && (rmBmData.get("ID") != null) && (!"".equals(rmBmData.getString("ID")))) {
                            strPid = rmBmData.getString("ID");
                            strJcfBmid = strJcfBmid + strPid + "/";
                        }
                    }
                    iCntJC++;
                }
                //表体update补充pk字段
                String mxUpdateSQL = "update BO_TJ_FTJS_MX set " +
                        " JCFDW_PK='" + JCFDW_PK + "', " +//表体结出方PK
                        " JCFBM_PK='" + strJcfBmid + "'," +//表体结出方部门PK
                        " FTYWLX_PK='" + FTYWLX_Data.getString("XL_LV3_PK") + "'," +//表体业务类型末级PK
                        " FTYWLX2='" + FTYWLX_Data.getString("XL_LV2_NM") + "'," +//表体业务类型二级名称
                        " FTYWLX1='" + FTYWLX_Data.getString("XL_LV1_NM") + "'," +//表体业务类型一级名称
                        " FTYWLX2_PK='" + FTYWLX_Data.getString("XL_LV2_PK") + "'," +//表体业务类型二级PK
                        " FTYWLX1_PK='" + FTYWLX_Data.getString("XL_LV1_PK") + "'," +//表体业务类型一级PK
                        " FTXMM_PK='" + FTXMM_Data.getString("XM_LV3_PK") + "'," +//表体项目名称末级PK
                        " FTXMM2='" + FTXMM_Data.getString("XM_LV2_NM") + "'," +//表体项目名称二级名称
                        " FTXMM1='" + FTXMM_Data.getString("XM_LV1_NM") + "'," +//表体项目名称一级名称
                        " FTXMM2_PK='" + FTXMM_Data.getString("XM_LV2_PK") + "'," +//表体项目名称二级PK
                        " FTXMM1_PK='" + FTXMM_Data.getString("XM_LV1_PK") + "'" +//表体项目名称一级PK
                        " where ID='" + boMxs.getString("ID") + "'";
                DBSql.update(mxUpdateSQL);
            }
        }
        return true;
    }
}
