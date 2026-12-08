package com.tojoy.apps.fygl.Controller;

import java.math.BigDecimal;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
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
		String strOldCustnm = "";
		String strOldYhsm = "";
		JSONArray jaYhsData = JSONArray.fromObject(yhs);
		for (Object element : jaYhsData) {
			JSONObject joYhsData = JSONObject.fromObject(element);
			String strCustnm = joYhsData.getString("custnm");
			String strYhsm = joYhsData.getString("yhsm");
			if (UtilString.isNotEmpty(strOldCustnm) && !strCustnm.equals(strOldCustnm)) {
				throw new BPMNError("htyhs001", "选择的合同的我方单位不同，请修改为相同的我方单位后再提交！");
			}
			if (UtilString.isNotEmpty(strOldYhsm) && !strYhsm.equals(strOldYhsm)) {
				throw new BPMNError("htyhs002", "选择的合同的适用印花税税目不同，请修改为相同的适用印花税税目后再提交！");
			}
			strOldCustnm = strCustnm;
			strOldYhsm = strYhsm;
		}

		JSONObject joYhsData = JSONObject.fromObject(jaYhsData.get(0));
		String strId = joYhsData.getString("id");
		String strConno = joYhsData.getString("conno");
		String strCustnm = joYhsData.getString("custnm");
		String strConpty = joYhsData.getString("conpty");
		String strJsje = joYhsData.getString("jsje");
		String strYhsm = joYhsData.getString("yhsm");
		String strYhsl = joYhsData.getString("yhsl");
		String strConamt = joYhsData.getString("conamt");
		String strSigndt = joYhsData.getString("signdt");
		String strpkcust = joYhsData.getString("pkcust");

		String strTitle = uc.getUserName() + "发起的" + strConno + "合同印花税申请";

		ProcessInstance processInst = SDK.getProcessAPI()
				.createBOProcessInstance("obj_e0475e40919b4cf8a044b297de5c136f", uc.getUID(), strTitle);
		TaskInstance taskInst = SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
		SDK.getProcessAPI().setTrash(processInst.getId(), false);
		SDK.getTaskAPI().setTrash(taskInst.getId(), false);

		BigDecimal bgJsje = new BigDecimal(strJsje);
		BigDecimal bgYhsl = new BigDecimal(strYhsl);
		BigDecimal bgYjse = bgJsje.multiply(bgYhsl);


		strCustnm=DBSql.getString("select  DEPARTMENTNAME  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+strpkcust+"'");
		BO boJnyhsjl = new BO();
		boJnyhsjl.set("WFDW", strCustnm); // 我方单位
		boJnyhsjl.set("YHSM", strYhsm); // 适用印花税税目
		boJnyhsjl.set("JSJE", strJsje); // 计税金额(元)
		boJnyhsjl.set("YHSL", strYhsl); // 税率
		boJnyhsjl.set("YJSE", bgYjse); // 应交税额(元)
		boJnyhsjl.set("YHSGX_ID", strId); // 印花税更新标识
		boJnyhsjl.set("CON_NO", strConno); // 合同编号
		boJnyhsjl.set("CON_PTY", strConpty); // 签约方
		boJnyhsjl.set("CON_AMT", strConamt);
		boJnyhsjl.set("SIGN_DT", strSigndt);
		SDK.getBOAPI().create("BO_TJ_JNYHSJL", boJnyhsjl, processInst, uc);

//		for (int i = 0; i < jaYhsData.size(); i++) {
//			joYhsData = JSONObject.fromObject(jaYhsData.get(i));
//			String strId = joYhsData.getString("id");
//			String strConno = joYhsData.getString("conno");
//			String strCustnm = joYhsData.getString("custnm");
//			String strConpty = joYhsData.getString("conpty");
//			String strJsje = joYhsData.getString("jsje");
//			String strYhsm = joYhsData.getString("yhsm");
//			String strYhsl = joYhsData.getString("yhsl");
//			if (i == 0) {
//				BigDecimal bgJsje = new BigDecimal(strJsje);
//				BigDecimal bgYhsl = new BigDecimal(strYhsl);
//				BigDecimal bgYjse = bgJsje.multiply(bgYhsl);
//				BO boJnyhsjl = new BO();
//				boJnyhsjl.set("WFDW", strCustnm);
//				boJnyhsjl.set("YHSM", strYhsm);
//				boJnyhsjl.set("JSJE", strJsje);
//				boJnyhsjl.set("YHSL", strYhsl);
//				boJnyhsjl.set("YJSE", bgYjse);
//				SDK.getBOAPI().create("BO_TJ_JNYHSJL", boJnyhsjl, processInst, uc);
//			}
//			BO boJnyhsHt = new BO();
//			boJnyhsHt.set("CON_NO", strConno);
//			boJnyhsHt.set("JSJE", strJsje);
//			boJnyhsHt.set("CON_PTY", strConpty);
//			boJnyhsHt.set("YHSGX_ID", strId);
//			SDK.getBOAPI().create("BO_TJ_JNYHS_HT", boJnyhsHt, processInst, uc);
//		}

		// 合同印花税申请单据URL
		String url = SDK.getFormAPI().getFormURL("", uc.getSessionId(), processInst.getId(), taskInst.getId(), 1, "",
				"", "");
		ro.put("info", "ok");
		ro.put("url", url);
		return ro.toString();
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
		String strOldCustnm = "";
		String strOldYhsm = "";
		JSONArray jaYhsData = JSONArray.fromObject(yhs);
		for (Object element : jaYhsData) {
			JSONObject joYhsData = JSONObject.fromObject(element);
			String strCustnm = joYhsData.getString("custnm");
			String strYhsm = joYhsData.getString("yhsm");
			if (UtilString.isNotEmpty(strOldCustnm) && !strCustnm.equals(strOldCustnm)) {
				throw new BPMNError("htyhs001", "选择的合同的我方单位不同，请修改为相同的我方单位后再提交！");
			}
			if (UtilString.isNotEmpty(strOldYhsm) && !strYhsm.equals(strOldYhsm)) {
				throw new BPMNError("htyhs002", "选择的合同的适用印花税税目不同，请修改为相同的适用印花税税目后再提交！");
			}
			strOldCustnm = strCustnm;
			strOldYhsm = strYhsm;
		}

		JSONObject joYhsData = JSONObject.fromObject(jaYhsData.get(0));
		String strId = joYhsData.getString("id");
		String strConno = joYhsData.getString("conno");
		String strCustnm = joYhsData.getString("custnm");
		String strConpty = joYhsData.getString("conpty");
		String strJsje = joYhsData.getString("jsje");
		String strYhsm = joYhsData.getString("yhsm");
		String strYhsl = joYhsData.getString("yhsl");
		String strConamt = joYhsData.getString("conamt");
		String strSigndt = joYhsData.getString("signdt");
		String strpkcust = joYhsData.getString("pkcust");
		String connm = joYhsData.getString("connm");

		String strTitle = uc.getUserName() + "发起的" + strConno + "合同印花税申请";

		ProcessInstance processInst = SDK.getProcessAPI()
				.createBOProcessInstance("obj_b87ac6e2cece4e178ff5b9287ac49b79", uc.getUID(), strTitle);
		TaskInstance taskInst = SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
		SDK.getProcessAPI().setTrash(processInst.getId(), false);
		SDK.getTaskAPI().setTrash(taskInst.getId(), false);

		BigDecimal bgJsje = new BigDecimal(strJsje);
		BigDecimal bgYhsl = new BigDecimal(strYhsl);
		BigDecimal bgYjse = bgJsje.multiply(bgYhsl);


		strCustnm=DBSql.getString("select  DEPARTMENTNAME  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+strpkcust+"'");
		String	HSDW_SHORT_CD=DBSql.getString("select  HSDW_SHORT_CD  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+strpkcust+"'");
		BO boJnyhsjl = new BO();
		boJnyhsjl.set("OUR_COMPANY_NAME", strCustnm); // 我方单位
		boJnyhsjl.set("HSDW_SHORT_CD", HSDW_SHORT_CD); // 单位简码
		boJnyhsjl.set("STAMP_TAX_ITEM", strYhsm); // 适用印花税税目
		boJnyhsjl.set("TAX_PAYABLE", strJsje); // 计税金额(元)
		boJnyhsjl.set("TAX_RATE", strYhsl); // 税率
		boJnyhsjl.set("TAX_AMOUNT", bgYjse); // 应交税额(元)
		boJnyhsjl.set("YHSGX_ID", strId); // 印花税更新标识
		boJnyhsjl.set("OPPOSITE_COMPANY_NAME", strConpty); // 签约方
		boJnyhsjl.set("AMT", strConamt);
		boJnyhsjl.set("ZZNM", connm);
		boJnyhsjl.set("QDRQ", strSigndt);
		SDK.getBOAPI().create("BO_TJ_QTYHSSJL", boJnyhsjl, processInst, uc);


		// 合同印花税申请单据URL
		String url = SDK.getFormAPI().getFormURL("", uc.getSessionId(), processInst.getId(), taskInst.getId(), 1, "",
				"", "");
		ro.put("info", "ok");
		ro.put("url", url);
		return ro.toString();
	}

	/**
	 * 根据合同申请ID返回对应的申请单地址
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
			String strHtSql = "select BINDID from BO_TJ_HTSQJL where ID='" + htsqid + "'";
			String strInstId = DBSql.getString(strHtSql);
			String formUrl = SDK.getFormAPI().getFormURL("", uc.getSessionId(), strInstId, "", 1, "", "", "");
			// ro.ok("合同申请单Url获取处理成功");
			ro.setData(formUrl);
		} catch (Exception ex) {
			ro.err(ex);
		}
		return ro.toString();
	}
}
