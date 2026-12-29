package com.tojoy.apps.fygl.plzd;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import net.sf.json.JSONArray;
import net.sf.json.JSONObject;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.exception.BPMNError;
import com.tojoy.apps.fygl.util.AmountUtils;
import com.tojoy.apps.fygl.util.OrgUserUtils;
import com.tojoy.apps.fygl.util.ValueUtils;

/**
 * 发起历史借款的冲销单据（lsdatacx）。
 */
public class LsDataCxService {

	private static final String CX_DEF_ID = "obj_d17385dfb16c4783889739d6cf319a0f";

	private final PlzdGateway gw;

	public LsDataCxService(PlzdGateway gw) {
		this.gw = gw;
	}

	/**
	 * @return 新流程首环节的表单地址
	 */
	public String start(String uid, String userName, String sid, Object uc, String jkdata) {
		if (ValueUtils.blank(jkdata)) {
			throw new BPMNError("fygl", "未选择历史借款单据");
		}
		JSONArray jsaData;
		try {
			jsaData = JSONArray.fromObject(jkdata);
		} catch (RuntimeException ex) {
			throw new BPMNError("fygl", "历史借款数据格式错误");
		}
		if (jsaData == null || jsaData.isEmpty()) {
			throw new BPMNError("fygl", "未选择历史借款单据");
		}

		// 先校验全部借款单据都存在且不重复，再创建流程，避免产生半成品流程或重复冲销
		List<String> djbhs = new ArrayList<String>();
		List<BO> jkDatas = new ArrayList<BO>();
		List<BO> lsCxData = new ArrayList<BO>();
		JSONArray jsaJkbh = new JSONArray();
		JSONArray jsaCxmx = new JSONArray();
		BO boFkbxm = new BO();
		BigDecimal total = BigDecimal.ZERO;
		for (int i = 0; i < jsaData.size(); i++) {
			Object elem = jsaData.get(i);
			if (!(elem instanceof JSONObject)) {
				throw new BPMNError("fygl", "历史借款数据格式错误");
			}
			JSONObject jsoData = (JSONObject) elem;
			Object jkObj = jsoData.get("jkbh");
			String strDjbh = jkObj == null ? "" : String.valueOf(jkObj).trim();
			if (strDjbh.isEmpty()) {
				throw new BPMNError("fygl", "历史借款单据编号不能为空");
			}
			if (djbhs.contains(strDjbh)) {
				throw new BPMNError("fygl", "历史借款单据[" + strDjbh + "]重复选择，请勿重复提交");
			}
			BO boJkData = gw.queryBoDetail("BO_TJ_DCLSJK", "DJBH", strDjbh);
			if (boJkData == null) {
				throw new BPMNError("fygl", "未找到历史借款单据[" + strDjbh + "]");
			}
			BO boBx = new BO();
			BigDecimal wcye;
			try {
				wcye = AmountUtils.dec(boJkData.get("WCYE"));
			} catch (BPMNError ex) {
				throw new BPMNError("fygl", "历史借款单据[" + strDjbh + "]未冲余额格式错误:[" + boJkData.get("WCYE") + "]");
			}
			// 余额为0/负数的历史数据沿用原逻辑允许冲销，金额仍按 NUMBER(16,2) 精度校验
			djbhs.add(strDjbh);
			jkDatas.add(boJkData);
			boBx.set("BXMXJE", wcye);
			lsCxData.add(boBx);
			jsaJkbh.add(strDjbh);
			JSONObject joCxmx = new JSONObject();
			joCxmx.put("jkbh", strDjbh);
			joCxmx.put("cxje", wcye);
			jsaCxmx.add(joCxmx);
			total = total.add(wcye);
			if (i == 0) {
				boFkbxm.set("FKDW", boJkData.getString("FKDW"));
				boFkbxm.set("SKDW", boJkData.getString("SKDW"));
				boFkbxm.set("FKDW_PK", boJkData.getString("FKDW_PK"));
				boFkbxm.set("SKDW_PK", boJkData.getString("SKDW_PK"));
				boFkbxm.set("YFTYPE", "1");
			}
		}
		total = AmountUtils.checkAmountRange(total, "历史借款冲销合计");

		Object handle = gw.startProcess(CX_DEF_ID, uid, null, userName + "发起的历史借款冲销审批");
		// 保存全部历史借款编号及逐笔冲销金额，避免循环覆盖变量只剩最后一笔
		gw.setProcessVariable(handle, "lsdjbh", jsaJkbh.toString());
		gw.setProcessVariable(handle, "lscxmx", jsaCxmx.toString());
		boFkbxm.set("JBR", uid);
		String deptId = OrgUserUtils.findDeptId(gw, uid);
		if (!ValueUtils.blank(deptId)) {
			boFkbxm.set("JBRBM", gw.departmentPathName(deptId));
		}
		boFkbxm.set("BXJEHJ", total);
		gw.createBoByProcess("BO_TJ_YC_FKBX_M", boFkbxm, handle, uc);
		gw.createBoListByProcess("BO_TJ_YC_BX_S", lsCxData, handle, uc);
		return gw.getFormUrl(handle, sid);
	}
}
