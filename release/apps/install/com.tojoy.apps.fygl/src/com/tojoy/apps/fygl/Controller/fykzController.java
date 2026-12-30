package com.tojoy.apps.fygl.Controller;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;

import net.sf.json.JSONArray;
import net.sf.json.JSONObject;

@Controller
public class fykzController {
	/**
	 * 获取历史合同审批单地址
	 * @author 张志东
	 * @param uc
	 * @param bindid
	 * @return
	 */
	@Mapping("com.tojoy.apps.fygl.fykz.htsplsdj")
	public String htsplsdj(UserContext uc, String bindid) {
		ResponseObject ro = ResponseObject.newOkResponse();
		String url = SDK.getFormAPI().getFormURL("", uc.getSessionId(), bindid, "", 0, "", "", "");
		ro.put("info", "ok");
		ro.put("url", url);
		return ro.toString();
	}

	/**
	 * 发起合同印花税流程并初始化部分数据
	 * @author 张志东
	 * @param uc
	 * @param yhs
	 * @return
	 */
	@Mapping("com.tojoy.apps.fygl.fykz.htyhs")
	public String htyhs(UserContext uc, String yhs) {
		ResponseObject ro = ResponseObject.newOkResponse();
		List<YhsRow> lsRows = parseYhsRows(yhs);
		YhsRow first = lsRows.get(0);
		String strTitle = uc.getUserName() + "发起的" + first.conno + "合同印花税申请";

		ProcessInstance processInst = null;
		try {
			processInst = SDK.getProcessAPI()
					.createBOProcessInstance("obj_e0475e40919b4cf8a044b297de5c136f", uc.getUID(), strTitle);
			List<TaskInstance> lsTasks = SDK.getProcessAPI().start(processInst).fetchActiveTasks();
			if (lsTasks == null || lsTasks.isEmpty()) {
				throw new RuntimeException("合同印花税申请流程启动后未生成待办任务！");
			}
			TaskInstance taskInst = lsTasks.get(0);
			SDK.getProcessAPI().setTrash(processInst.getId(), false);
			SDK.getTaskAPI().setTrash(taskInst.getId(), false);

			String strCustnm = first.custnm;
			RowMap rmDw = DBSql.getMap("select DEPARTMENTNAME from BO_TJ_TJFRDW_DA where UNIFIED_CD=?",
					new Object[] { first.pkcust });
			if (rmDw != null && UtilString.isNotEmpty(rmDw.getString("DEPARTMENTNAME"))) {
				strCustnm = rmDw.getString("DEPARTMENTNAME");
			}

			BO boJnyhsjl = new BO();
			boJnyhsjl.set("WFDW", strCustnm); // 我方单位
			boJnyhsjl.set("YHSM", first.yhsm); // 适用印花税税目
			boJnyhsjl.set("JSJE", first.jsje); // 计税金额(元)
			boJnyhsjl.set("YHSL", first.yhsl); // 税率
			boJnyhsjl.set("YJSE", first.bdYjse); // 应交税额(元)
			boJnyhsjl.set("YHSGX_ID", first.id); // 印花税更新标识
			boJnyhsjl.set("CON_NO", first.conno); // 合同编号
			boJnyhsjl.set("CON_PTY", first.conpty); // 签约方
			boJnyhsjl.set("CON_AMT", first.conamt);
			boJnyhsjl.set("SIGN_DT", first.signdt);
			SDK.getBOAPI().create("BO_TJ_JNYHSJL", boJnyhsjl, processInst, uc);

			// 为每一份选中的合同创建明细行
			List<BO> lsJnyhsHt = new ArrayList<>();
			for (YhsRow row : lsRows) {
				BO boJnyhsHt = new BO();
				boJnyhsHt.set("CON_NO", row.conno);
				boJnyhsHt.set("JSJE", row.jsje);
				boJnyhsHt.set("CON_PTY", row.conpty);
				boJnyhsHt.set("YHSGX_ID", row.id);
				lsJnyhsHt.add(boJnyhsHt);
			}
			SDK.getBOAPI().create("BO_TJ_JNYHS_HT", lsJnyhsHt, processInst, uc);

			// 合同印花税申请单据URL
			String url = SDK.getFormAPI().getFormURL("", uc.getSessionId(), processInst.getId(), taskInst.getId(), 1, "", "", "");
			ro.put("info", "ok");
			ro.put("url", url);
			return ro.toString();
		} catch (Exception ex) {
			if (processInst != null) {
				try {
					SDK.getProcessAPI().deleteById(processInst.getId(), uc.getUID());
				} catch (Exception e) {
					// 清理流程实例失败时忽略，保留原始异常
				}
			}
			ro.err(ex);
			return ro.toString();
		}
	}

	/**
	 * 发起非合同印花税流程并初始化部分数据
	 * @author 梁雪冬
	 * @param uc
	 * @param yhs
	 * @return
	 */
	@Mapping("com.tojoy.apps.fygl.fykz.Nhtyhs")
	public String Nhtyhs(UserContext uc, String yhs) {
		ResponseObject ro = ResponseObject.newOkResponse();
		List<YhsRow> lsRows = parseYhsRows(yhs);
		YhsRow first = lsRows.get(0);
		String strTitle = uc.getUserName() + "发起的" + first.conno + "合同印花税申请";

		ProcessInstance processInst = null;
		try {
			processInst = SDK.getProcessAPI()
					.createBOProcessInstance("obj_b87ac6e2cece4e178ff5b9287ac49b79", uc.getUID(), strTitle);
			List<TaskInstance> lsTasks = SDK.getProcessAPI().start(processInst).fetchActiveTasks();
			if (lsTasks == null || lsTasks.isEmpty()) {
				throw new RuntimeException("非合同印花税申请流程启动后未生成待办任务！");
			}
			TaskInstance taskInst = lsTasks.get(0);
			SDK.getProcessAPI().setTrash(processInst.getId(), false);
			SDK.getTaskAPI().setTrash(taskInst.getId(), false);

			String strCustnm = first.custnm;
			String HSDW_SHORT_CD = "";
			RowMap rmDw = DBSql.getMap("select DEPARTMENTNAME,HSDW_SHORT_CD from BO_TJ_TJFRDW_DA where UNIFIED_CD=?",
					new Object[] { first.pkcust });
			if (rmDw != null) {
				if (UtilString.isNotEmpty(rmDw.getString("DEPARTMENTNAME"))) {
					strCustnm = rmDw.getString("DEPARTMENTNAME");
				}
				HSDW_SHORT_CD = rmDw.getString("HSDW_SHORT_CD") == null ? "" : rmDw.getString("HSDW_SHORT_CD");
			}

			// 为每一份选中的合同创建一条非合同印花税记录
			List<BO> lsQtyhssjl = new ArrayList<>();
			for (YhsRow row : lsRows) {
				BO boJnyhsjl = new BO();
				boJnyhsjl.set("OUR_COMPANY_NAME", strCustnm); // 我方单位
				boJnyhsjl.set("HSDW_SHORT_CD", HSDW_SHORT_CD); // 单位简码
				boJnyhsjl.set("STAMP_TAX_ITEM", row.yhsm); // 适用印花税税目
				boJnyhsjl.set("TAX_PAYABLE", row.jsje); // 计税金额(元)
				boJnyhsjl.set("TAX_RATE", row.yhsl); // 税率
				boJnyhsjl.set("TAX_AMOUNT", row.bdYjse); // 应交税额(元)
				boJnyhsjl.set("YHSGX_ID", row.id); // 印花税更新标识
				boJnyhsjl.set("OPPOSITE_COMPANY_NAME", row.conpty); // 签约方
				boJnyhsjl.set("AMT", row.conamt);
				boJnyhsjl.set("ZZNM", row.connm);
				boJnyhsjl.set("QDRQ", row.signdt);
				lsQtyhssjl.add(boJnyhsjl);
			}
			SDK.getBOAPI().create("BO_TJ_QTYHSSJL", lsQtyhssjl, processInst, uc);

			// 合同印花税申请单据URL
			String url = SDK.getFormAPI().getFormURL("", uc.getSessionId(), processInst.getId(), taskInst.getId(), 1, "", "", "");
			ro.put("info", "ok");
			ro.put("url", url);
			return ro.toString();
		} catch (Exception ex) {
			if (processInst != null) {
				try {
					SDK.getProcessAPI().deleteById(processInst.getId(), uc.getUID());
				} catch (Exception e) {
					// 清理流程实例失败时忽略，保留原始异常
				}
			}
			ro.err(ex);
			return ro.toString();
		}
	}

	/**
	 * 根据合同申请ID返回对应的申请单地址（校验当前用户对该合同申请单的查看权限）
	 *
	 * @author 张志东
	 * @param uc
	 * @param htsqid
	 * @return
	 */
	@Mapping("com.tojoy.apps.fygl.fykz.htsqcklj")
	public String htsqcklj(UserContext uc, String htsqid) {
		ResponseObject ro = ResponseObject.newOkResponse();
		try {
			if (UtilString.isEmpty(htsqid)) {
				ro.err("缺少合同申请单ID，无法打开！");
				return ro.toString();
			}
			BO boHtsq = SDK.getBOAPI().query("BO_TJ_HTSQJL").addQuery("ID=", htsqid).detail();
			if (boHtsq == null) {
				ro.err("未找到对应的合同申请单！");
				return ro.toString();
			}
			if (!hasHtsqckPermission(boHtsq, uc.getUID())) {
				ro.err("您没有查看该合同申请单的权限！");
				return ro.toString();
			}
			String strInstId = boHtsq.getString("BINDID");
			if (UtilString.isEmpty(strInstId)) {
				ro.err("该合同申请单尚未生成流程实例，无法打开！");
				return ro.toString();
			}
			String formUrl = SDK.getFormAPI().getFormURL("", uc.getSessionId(), strInstId, "", 1, "", "", "");
			ro.setData(formUrl);
		} catch (Exception ex) {
			ro.err(ex);
		}
		return ro.toString();
	}

	/**
	 * 解析并校验全部印花税合同行（先校验后启动流程）
	 */
	private List<YhsRow> parseYhsRows(String yhs) {
		JSONArray jaYhsData;
		try {
			jaYhsData = JSONArray.fromObject(yhs);
		} catch (Exception e) {
			throw new BPMNError("htyhs000", "选择的合同数据格式不正确，请重新选择后再提交！");
		}
		if (jaYhsData == null || jaYhsData.isEmpty()) {
			throw new BPMNError("htyhs000", "请选择需要申请印花税的合同！");
		}
		List<YhsRow> lsRows = new ArrayList<>();
		String strOldCustnm = null;
		String strOldYhsm = null;
		String strOldPkcust = null;
		for (Object element : jaYhsData) {
			JSONObject joYhsData = JSONObject.fromObject(element);
			YhsRow row = new YhsRow();
			row.id = trim(joYhsData.optString("id", ""));
			row.conno = trim(joYhsData.optString("conno", ""));
			row.custnm = trim(joYhsData.optString("custnm", ""));
			row.conpty = trim(joYhsData.optString("conpty", ""));
			row.jsje = trim(joYhsData.optString("jsje", ""));
			row.yhsm = trim(joYhsData.optString("yhsm", ""));
			row.yhsl = trim(joYhsData.optString("yhsl", ""));
			row.conamt = trim(joYhsData.optString("conamt", ""));
			row.signdt = trim(joYhsData.optString("signdt", ""));
			row.pkcust = trim(joYhsData.optString("pkcust", ""));
			row.connm = trim(joYhsData.optString("connm", ""));
			if (row.id.isEmpty() || row.conno.isEmpty() || row.pkcust.isEmpty() || row.yhsm.isEmpty()) {
				throw new BPMNError("htyhs003", "选择的合同数据不完整（缺少合同标识、合同编号、我方单位或印花税税目），请重新选择后再提交！");
			}
			if (strOldCustnm != null && !row.custnm.equals(strOldCustnm)) {
				throw new BPMNError("htyhs001", "选择的合同的我方单位不同，请修改为相同的我方单位后再提交！");
			}
			if (strOldYhsm != null && !row.yhsm.equals(strOldYhsm)) {
				throw new BPMNError("htyhs002", "选择的合同的适用印花税税目不同，请修改为相同的适用印花税税目后再提交！");
			}
			if (strOldPkcust != null && !row.pkcust.equals(strOldPkcust)) {
				throw new BPMNError("htyhs004", "选择的合同的我方单位不一致，请修改为相同的我方单位后再提交！");
			}
			try {
				row.bdJsje = new BigDecimal(row.jsje);
				row.bdYhsl = new BigDecimal(row.yhsl);
			} catch (NumberFormatException e) {
				throw new BPMNError("htyhs005", "合同[" + row.conno + "]的计税金额或税率格式不正确，请确认后再提交！");
			}
			if (row.bdJsje.compareTo(BigDecimal.ZERO) < 0 || row.bdYhsl.compareTo(BigDecimal.ZERO) < 0) {
				throw new BPMNError("htyhs006", "合同[" + row.conno + "]的计税金额或税率不能为负数，请确认后再提交！");
			}
			row.bdYjse = row.bdJsje.multiply(row.bdYhsl);
			strOldCustnm = row.custnm;
			strOldYhsm = row.yhsm;
			strOldPkcust = row.pkcust;
			lsRows.add(row);
		}
		return lsRows;
	}

	private String trim(String str) {
		return str == null ? "" : str.trim();
	}

	/**
	 * 合同申请单查看权限：管理员、经办人、合同审批人(HTSPRS)、合同查询授权(BO_TJ_HTCXSQ)
	 */
	private boolean hasHtsqckPermission(BO boHtsq, String strUid) {
		if (boHtsq == null || UtilString.isEmpty(strUid)) {
			return false;
		}
		if ("admin".equals(strUid)) {
			return true;
		}
		if (strUid.equals(boHtsq.getString("OPERATOR"))) {
			return true;
		}
		if (containsUserToken(boHtsq.getString("HTSPRS"), strUid)) {
			return true;
		}
		if ("草稿".equals(boHtsq.getString("APV_ST"))) {
			return false;
		}
		List<RowMap> lsSq = DBSql.getMaps(
				"select SQTYPE,OWNERSHIP,CON_PTY,CON_TYPE_LVL1,CON_TYPE_LVL2,CON_TYPE_LVL3 from BO_TJ_HTCXSQ where SQUSERID=?",
				new Object[] { strUid });
		if (lsSq == null || lsSq.isEmpty()) {
			return false;
		}
		for (RowMap mSq : lsSq) {
			if ("1".equals(mSq.getString("SQTYPE"))) {
				return true;
			}
		}
		for (RowMap mSq : lsSq) {
			boolean bOk = true;
			if ("2".equals(mSq.getString("SQTYPE"))) {
				if (UtilString.isNotEmpty(mSq.getString("OWNERSHIP"))) {
					bOk = matchTokenList(mSq.getString("OWNERSHIP"), boHtsq.getString("OWNERSHIP"));
				}
			} else {
				if (UtilString.isNotEmpty(mSq.getString("CON_PTY"))) {
					bOk = containsAnyToken(boHtsq.getString("CON_PTY"), mSq.getString("CON_PTY"));
				}
			}
			if (bOk && UtilString.isNotEmpty(mSq.getString("CON_TYPE_LVL1"))) {
				bOk = matchTokenList(mSq.getString("CON_TYPE_LVL1"), boHtsq.getString("CON_TYPE_LVL1"));
			}
			if (bOk && UtilString.isNotEmpty(mSq.getString("CON_TYPE_LVL2"))) {
				bOk = matchTokenList(mSq.getString("CON_TYPE_LVL2"), boHtsq.getString("CON_TYPE_LVL2"));
			}
			if (bOk && UtilString.isNotEmpty(mSq.getString("CON_TYPE_LVL3"))) {
				bOk = matchTokenList(mSq.getString("CON_TYPE_LVL3"), boHtsq.getString("CON_TYPE_LVL3"));
			}
			if (bOk) {
				return true;
			}
		}
		return false;
	}

	private boolean containsUserToken(String strUsers, String strUid) {
		if (UtilString.isEmpty(strUsers) || UtilString.isEmpty(strUid)) {
			return false;
		}
		String[] arrUsers = strUsers.split(",");
		for (String strUser : arrUsers) {
			if (strUid.equals(strUser.trim())) {
				return true;
			}
		}
		return false;
	}

	private boolean matchTokenList(String strConfigList, String strValue) {
		if (UtilString.isEmpty(strConfigList) || UtilString.isEmpty(strValue)) {
			return false;
		}
		String[] arrConfig = strConfigList.split(",");
		for (String strTmp : arrConfig) {
			if (strValue.equals(strTmp.trim())) {
				return true;
			}
		}
		return false;
	}

	private boolean containsAnyToken(String strFieldValue, String strConfigList) {
		if (UtilString.isEmpty(strFieldValue) || UtilString.isEmpty(strConfigList)) {
			return false;
		}
		String[] arrConfig = strConfigList.split(",");
		for (String strTmp : arrConfig) {
			if (UtilString.isNotEmpty(strTmp) && strFieldValue.contains(strTmp.trim())) {
				return true;
			}
		}
		return false;
	}

	private static class YhsRow {
		String id;
		String conno;
		String custnm;
		String conpty;
		String jsje;
		String yhsm;
		String yhsl;
		String conamt;
		String signdt;
		String pkcust;
		String connm;
		BigDecimal bdJsje;
		BigDecimal bdYhsl;
		BigDecimal bdYjse;
	}
}
