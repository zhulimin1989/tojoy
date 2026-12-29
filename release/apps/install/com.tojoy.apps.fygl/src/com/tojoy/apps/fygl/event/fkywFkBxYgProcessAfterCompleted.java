package com.tojoy.apps.fygl.event;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.api.LogAPI;
import com.tojoy.apps.fygl.plzd.LedgerIdUtils;
import com.tojoy.apps.fygl.plzd.RetryUtils;
import com.tojoy.apps.fygl.plzd.SdkPlzdGateway;
import com.tojoy.apps.fygl.util.DeptArchiveUtils;
import com.tojoy.apps.fygl.util.OrgUserUtils;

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

	private static BO newXjlHeader(BO boFkbxM, String strJt) {
		BO boXjl = new BO();
		// 经办人账号
		boXjl.set("JBR_ID", boFkbxM.getString("JBR"));
		// 经办人
		boXjl.set("JBR", OrgUserUtils.findUserName(boFkbxM.getString("JBR")));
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
		boXjl.set("JSFS", boFkbxM.getString("JSFS"));
		// 事由
		boXjl.set("ZFSY", boFkbxM.getString("FKSY"));
		// 付款单位
		boXjl.set("FKDW", boFkbxM.getString("FKDW"));
		// 核算部门三级
		boXjl.set("HSBM_LV3", boFkbxM.getString("HSBM"));
		// 核算部门二级、一级
		DeptArchiveUtils.fillHsbmLevels(boXjl, boFkbxM.getString("HSBM_PK"));
		// 付款集团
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
		boXjl.set("FKRQ", boFkbxM.get("ZFRQ"));
		return boXjl;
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
				String strJtSql = "select JTNM from BO_TJ_TJFRDW_DA where UNIFIED_CD=?";
				String strJt = DBSql.getString(strJtSql, new Object[]{boFkbxM.getString("FKDW_PK")});
				String processDefId = ctx.getProcessInstance().getProcessDefId();

				List<BO> lsboFk = ctx.getBOQuery("BO_TJ_YC_FK_S").list();
				if (lsboFk != null && !lsboFk.isEmpty()) {
					for (BO boFk : lsboFk) {
						// 每条付款明细生成独立台账BO，不能在循环中复用同一对象
						BO boXjl = newXjlHeader(boFkbxM, strJt);
						boXjl.set("ID", LedgerIdUtils.rowId(LedgerIdUtils.SOURCE_YC, boFk.getId()));
						boXjl.set("PROCESSDEFID", processDefId);
						// 用途
						boXjl.set("FKYT", boFk.getString("FKYT"));
						// 明细金额
						boXjl.set("MXJE", boFk.getString("FKMXJE"));
						// 业务类型三级
						boXjl.set("YWLX_LV3", boFk.getString("XJLMXXM"));

						String strYwLv3Pk = boFk.getString("XJLMXXM_PK");
						if (!UtilString.isEmpty(strYwLv3Pk)) {
							String strYwLvSql = "select XL_LV1_NM,XL_LV2_NM,CBXT from BO_TJ_XJLLXM_DA where XL_LV3_PK=?";
							RowMap rmLvYw = DBSql.getMap(strYwLvSql, new Object[]{strYwLv3Pk});
							if (rmLvYw != null) {
								// 业务类型二级
								boXjl.set("YWLX_LV2", rmLvYw.getString("XL_LV2_NM"));
								// 业务类型一级
								boXjl.set("YWLX_LV1", rmLvYw.getString("XL_LV1_NM"));
								// 成本性态
								boXjl.set("CBXT", rmLvYw.getString("CBXT"));
							}
						}

						// 项目名称三级
						boXjl.set("XMMC_LV3", boFk.getString("XMMC"));

						String strXmLv3Pk = boFk.getString("XMMC_PK");
						if (!UtilString.isEmpty(strXmLv3Pk)) {
							String strXmLvSql = "select XM_LV1_NM,XM_LV2_NM from BO_TJ_JTXM_DA where XM_LV3_PK=?";
							RowMap rmLvXm = DBSql.getMap(strXmLvSql, new Object[]{strXmLv3Pk});
							if (rmLvXm != null) {
								// 项目名称二级
								boXjl.set("XMMC_LV2", rmLvXm.getString("XM_LV2_NM"));
								// 项目名称一级
								boXjl.set("XMMC_LV1", rmLvXm.getString("XM_LV1_NM"));
							}
						}

						lsbXjl.add(boXjl);
					}
				}
				if (!lsbXjl.isEmpty()) {
					try {
						final List<List<BO>> groups = new ArrayList<List<BO>>();
						groups.add(lsbXjl);
						final String bindId = boFkbxM.getBindId();
						// 确定性行ID + 单据级DJBH幂等，短重试后仍失败则跳过，由后台任务/手动同步补录
						RetryUtils.run("流程结束写入现金流台账", 2, new Runnable() {
							@Override
							public void run() {
								new SdkPlzdGateway().insertLedgerGroups(groups, Collections.singletonList(bindId), "admin");
							}
						});
					} catch (RuntimeException ex) {
						LogAPI.getLogger(this.getClass()).error("事件写入现金流支付台账失败，跳过本次，由后台任务补录: " + ex.getMessage(), ex);
					}
				}
			}
		}
	}

}
