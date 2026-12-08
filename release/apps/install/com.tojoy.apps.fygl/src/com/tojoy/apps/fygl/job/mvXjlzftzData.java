package com.tojoy.apps.fygl.job;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.util.UtilString;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

public class mvXjlzftzData implements IJob {
	public String getDescription() {
		return "将流程已完结的付款数据生成现金流支付台账数据";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	@Override
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
//		String strMvSql = "select DISTINCT MX.ID,M.BINDID,M.PROCESSDEFID,M.CREATEDATE,M.JBR,M.JBRBM,M.HTDH,"
//				+ "M.SKDW,M.SKYG,M.DJBH,M.JSFS,M.FKSY,M.FKDW,M.HSBM,M.HSBM_PK,M.FKJEHJ,M.FKTYPE,M.FKDW_PK,"
//				+ "M.ZFRQ,MX.FKYT,MX.FKMXJE,MX.XJLMXXM,MX.XJLMXXM_PK,MX.XMMC,MX.XMMC_PK "
//				+ " from BO_TJ_YC_FKBX_M M,WFC_PROCESS WP,BO_TJ_YC_FK_S MX "
//				+ " where M.BINDID=WP.ID and M.BINDID=MX.BINDID and " +
//				" (WP.CONTROLSTATE='end' OR (WP.CONTROLSTATE='active' and WP.ISPROCESS='0')) " +
//				" and M.JSFS!='冲销' "
//				+ " and M.DJBH not in (select DJBH from BO_TJ_XJL_ZFTZ)";
		String strMvSql = "SELECT * FROM (" +
				" SELECT DISTINCT MX.ID,M.YWX,M.BINDID,M.PROCESSDEFID,M.CREATEDATE,M.JBR,M.JBRBM," +
				" M.HTDH,M.SKDW,M.SKYG,M.DJBH,M.JSFS,M.FKSY,M.FKDW,M.HSBM,M.HSBM_PK," +
				" M.FKJEHJ,M.FKTYPE,M.FKDW_PK,M.ZFRQ,MX.FKYT,MX.FKMXJE,MX.XJLMXXM," +
				" MX.XJLMXXM_PK,MX.XMMC,MX.XMMC_PK,M.YWX" +
				" FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS WP,BO_TJ_YC_FK_S MX" +
				" WHERE M.BINDID = WP.ID" +
				" AND M.BINDID = MX.BINDID" +
				" AND WP.CONTROLSTATE = 'end'" +
				" AND (M.PROCESSDEFID = 'obj_fd6a8933299e4d4481e7dbd75ed0dadc'" +
				" OR M.PROCESSDEFID = 'obj_e01618d9927f4978a5d03501f43ab0fa'" +
				" OR M.PROCESSDEFID = 'obj_96282a6b77f04fb79ad725dd04f43b3a')" +
                " OR M.PROCESSDEFID  in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9','obj_38af3ac728c4486a984d1f07b21f7be9')    " +
                " OR m.PROCESSDEFID = 'obj_6078c19f550143a19e936e40ca95f464')" +
                " AND M.JSFS != '冲销' UNION ALL" +
				" SELECT DISTINCT MX.ID,M.BINDID,M.YWX,M.PROCESSDEFID,M.CREATEDATE,M.OPERATOR AS JBR," +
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
				" SELECT DISTINCT MX.ID,M.BINDID,M.YWX,M.PROCESSDEFID,M.CREATEDATE,M.OPERATOR AS JBR," +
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
//		String strMvSql = "SELECT * FROM (" +
//				" SELECT DISTINCT MX.ID,M.YWX,M.BINDID,M.PROCESSDEFID,M.CREATEDATE,M.JBR,M.JBRBM," +
//				" M.HTDH,M.SKDW,M.SKYG,M.DJBH,M.JSFS,M.FKSY,M.FKDW,M.HSBM,M.HSBM_PK," +
//				" M.FKJEHJ,M.FKTYPE,M.FKDW_PK,M.ZFRQ,MX.FKYT,MX.FKMXJE,MX.XJLMXXM," +
//				" MX.XJLMXXM_PK,MX.XMMC,MX.XMMC_PK,M.YWX" +
//				" FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS WP,BO_TJ_YC_FK_S MX" +
//				" WHERE M.BINDID = WP.ID" +
//				" AND M.BINDID = MX.BINDID" +
//				" AND WP.CONTROLSTATE = 'end'" +
//				" AND (M.PROCESSDEFID = 'obj_fd6a8933299e4d4481e7dbd75ed0dadc'" +
//				" OR M.PROCESSDEFID = 'obj_e01618d9927f4978a5d03501f43ab0fa'" +
//				" OR M.PROCESSDEFID = 'obj_96282a6b77f04fb79ad725dd04f43b3a')" +
//				" OR M.PROCESSDEFID  in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')    " +
//				" OR m.PROCESSDEFID = 'obj_6078c19f550143a19e936e40ca95f464')" +
//				" AND M.JSFS != '冲销' UNION ALL" +
//				" SELECT DISTINCT MX.ID,M.BINDID,M.YWX,M.PROCESSDEFID,M.CREATEDATE,M.OPERATOR AS JBR," +
//				" M.OPERATOR_DEPARTMENT AS JBRBM,M.CONTRACT_NUMBER AS HTDH,M.PAYEE AS SKDW," +
//				" NULL AS SKYG,M.DOCUMENT_NUMBER AS DJBH,M.SETTLEMENT_METHOD AS JSFS," +
//				" M.ABSTRACT AS FKSY,M.PAYMENT_UNIT AS FKDW,NULL AS HSBM,NULL AS HSBM_PK," +
//				" M.TOTAL_PAYMENT AS FKJEHJ,M.PAYMENT_TYPE AS FKTYPE,M.PAYMENT_UNIT_PK AS FKDW_PK," +
//				" M.PAYMENT_DATE AS ZFRQ,MX.PURPOSE AS FKYT,MX.DETAILED_AMOUNT AS FKMXJE," +
//				" MX.BUSINESS_TYPE AS XJLMXXM,MX.BUSINESS_TYPE_PK AS XJLMXXM_PK," +
//				" MX.ENTRY_NAME AS XMMC,MX.ENTRY_NAME_PK AS XMMC_PK,M.YWX" +
//				" FROM BO_EU_APMGT_DGM M,WFC_PROCESS WP,BO_EU_APMGT_DGPD MX" +
//				" WHERE M.BINDID = WP.ID AND M.BINDID = MX.BINDID AND WP.CONTROLSTATE = 'end'" +
//				" AND M.SETTLEMENT_METHOD != '冲销' UNION ALL" +
//				" SELECT DISTINCT MX.ID,M.BINDID,M.YWX,M.PROCESSDEFID,M.CREATEDATE,M.OPERATOR AS JBR," +
//				" M.OPERATOR_DEPARTMENT AS JBRBM,NULL AS HTDH,NULL AS SKDW,M.PAYEE AS SKYG," +
//				" M.DOCUMENT_NUMBER AS DJBH,M.SETTLEMENT_METHOD AS JSFS,M.ABSTRACT AS FKSY," +
//				" M.PAYMENT_UNIT AS FKDW,NULL AS HSBM,NULL AS HSBM_PK,M.TOTAL_PAYMENT AS FKJEHJ," +
//				" M.PAYMENT_TYPE AS FKTYPE,M.PAYMENT_UNIT_PK AS FKDW_PK,M.PAYMENT_DATE AS ZFRQ," +
//				" MX.PURPOSE AS FKYT,MX.DETAILED_AMOUNT AS FKMXJE,MX.BUSINESS_TYPE AS XJLMXXM," +
//				" MX.BUSINESS_TYPE_PK AS XJLMXXM_PK,MX.ENTRY_NAME AS XMMC,MX.ENTRY_NAME_PK AS XMMC_PK,M.YWX" +
//				" FROM BO_EU_APMGT_YGM M,WFC_PROCESS WP,BO_EU_APMGT_YGPD MX " +
//				" WHERE M.BINDID = WP.ID AND M.BINDID = MX.BINDID AND WP.CONTROLSTATE = 'end'" +
//				" AND M.SETTLEMENT_METHOD != '冲销' )" +
//				" WHERE DJBH NOT IN (SELECT DJBH FROM BO_TJ_XJL_ZFTZ)";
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
	}

}
