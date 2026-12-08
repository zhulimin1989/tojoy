package com.tojoy.apps.fygl.event;

import java.util.ArrayList;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

public class fkywFkBxYgProcessAfterCompleted extends ExecuteListener {
	@Override
	public String getDescription() {
		return "员工借款与报销审批流完成后，生成现金流支付台账数据";
	}

	@Override
	public String getProvider() {
		return "张志东";
	}

	@Override
	public String getVersion() {
		return "1.0";
	}

	@Override
	public void execute(ProcessExecutionContext ctx) throws Exception {
		String strState = ctx.getProcessInstance().getControlState();
		if ("end".equals(strState)) {
			BO boFkbxM = ctx.getBO("BO_TJ_YC_FKBX_M");
			// 银行付款|线下已付|冲销
			String strJsfs = boFkbxM.getString("JSFS");
			if (!"冲销".equals(strJsfs)) {
				List<BO> lsbXjl = new ArrayList<BO>();
				BO boXjl = new BO();
				// 经办人账号
				boXjl.set("JBR_ID", boFkbxM.getString("JBR"));
				// 经办人
				String strNmSql = "select USERNAME from ORGUSER where USERID='" + boFkbxM.getString("JBR") + "'";
				String strJbr = DBSql.getString(strNmSql);
				boXjl.set("JBR", strJbr);
				// 经办人部门
				boXjl.set("JBRBM", boFkbxM.getString("JBRBM"));

				boXjl.set("DJLX", "员工借款");
				// 收款员工
				boXjl.set("SKYG", boFkbxM.getString("SKYG"));
				// 单据日期
				boXjl.set("DJRQ", boFkbxM.getCreateDate());
				// 单据编号
				boXjl.set("DJBH", boFkbxM.getString("DJBH"));
				// 结算方式
				boXjl.set("JSFS", strJsfs);
				// 事由
				boXjl.set("ZFSY", boFkbxM.getString("FKSY"));
				// 付款单位
				boXjl.set("FKDW", boFkbxM.getString("FKDW"));
				// 核算部门三级
				boXjl.set("HSBM_LV3", boFkbxM.getString("HSBM"));
				// 核算部门二级
				String strHsSql1 = "select PARENT_ID from BO_TJ_TJFRBM_DA where UNIFIED_CD='"
						+ boFkbxM.getString("HSBM_PK") + "'";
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
				String strJtSql = "select JTNM from BO_TJ_TJFRDW_DA where UNIFIED_CD='" + boFkbxM.getString("FKDW_PK")
						+ "'";
				String strJt = DBSql.getString(strJtSql);
				boXjl.set("FKJT", strJt);
				// 付款金额合计
				boXjl.set("FKJEHJ", boFkbxM.getString("FKJEHJ"));
				// 付款类型
				if ("1".equals(boFkbxM.getString("FKTYPE"))) {
					boXjl.set("FKLX", "付款");
				} else {
					boXjl.set("FKLX", "还款");
				}
				// 付款日期
				boXjl.set("FKRQ", boFkbxM.getString("ZFRQ"));

				List<BO> lsboFk = ctx.getBOQuery("BO_TJ_YC_FK_S").list();
				if (lsboFk.size() > 0) {
					for (BO boFk : lsboFk) {
						// 用途
						boXjl.set("FKYT", boFk.getString("FKYT"));
						// 明细金额
						boXjl.set("MXJE", boFk.getString("FKMXJE"));
						// 业务类型三级
						boXjl.set("YWLX_LV3", boFk.getString("XJLMXXM"));

						String strYwLv3Pk = boFk.getString("XJLMXXM_PK");
						String strYwLvSql = "select XL_LV1_NM,XL_LV2_NM,CBXT from BO_TJ_XJLLXM_DA where XL_LV3_PK='"
								+ strYwLv3Pk + "'";
						RowMap rmLvYw = DBSql.getMap(strYwLvSql, new Object[] {});
						// 业务类型二级
						boXjl.set("YWLX_LV2", rmLvYw.getString("XL_LV2_NM"));
						// 业务类型一级
						boXjl.set("YWLX_LV1", rmLvYw.getString("XL_LV1_NM"));
						// 成本性态
						boXjl.set("CBXT", rmLvYw.getString("CBXT"));

						// 项目名称三级
						boXjl.set("XMMC_LV3", boFk.getString("XMMC"));

						String strXmLv3Pk = boFk.getString("XMMC_PK");
						String strXmLvSql = "select XM_LV1_NM,XM_LV2_NM from BO_TJ_JTXM_DA where XM_LV3_PK='"
								+ strXmLv3Pk + "'";
						RowMap rmLvXm = DBSql.getMap(strXmLvSql, new Object[] {});
						// 项目名称二级
						boXjl.set("XMMC_LV2", rmLvXm.getString("XM_LV2_NM"));
						// 项目名称一级
						boXjl.set("XMMC_LV1", rmLvXm.getString("XM_LV1_NM"));

						lsbXjl.add(boXjl);
					}
				}
				SDK.getBOAPI().create("BO_TJ_XJL_ZFTZ", lsbXjl, boFkbxM.getBindId(), "admin");
			}
		}
	}

}
