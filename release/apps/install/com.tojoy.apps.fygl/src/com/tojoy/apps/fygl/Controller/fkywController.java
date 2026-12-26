package com.tojoy.apps.fygl.Controller;

import net.sf.json.JSONArray;
import net.sf.json.JSONObject;

import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.tojoy.apps.fygl.plzd.GjcbFlow;
import com.tojoy.apps.fygl.plzd.GzcbFlow;
import com.tojoy.apps.fygl.plzd.GzjtFlow;
import com.tojoy.apps.fygl.plzd.LsDataCxService;
import com.tojoy.apps.fygl.plzd.PlzdFlow;
import com.tojoy.apps.fygl.plzd.PlzdGateway;
import com.tojoy.apps.fygl.plzd.RlcbFlow;
import com.tojoy.apps.fygl.plzd.SbcbFlow;
import com.tojoy.apps.fygl.plzd.SdkPlzdGateway;
import com.tojoy.apps.fygl.plzd.ZftzService;

/**
 * 费用业务 Controller。
 * 具体逻辑见 com.tojoy.apps.fygl.plzd 包：
 * - ZftzService：费用查询/现金流支付台账同步、员工往来判断
 * - LsDataCxService：历史借款冲销单据发起
 * - PlzdFlow 及各子类：工资/社保/公积金/工资计提/人力成本核算批量制单
 */
@Controller
public class fkywController {

	private static PlzdGateway gateway() {
		return new SdkPlzdGateway();
	}

	private static boolean blank(String s) {
		return s == null || s.trim().isEmpty();
	}

	private static String errorMessage(Throwable ex) {
		if (ex == null) {
			return "";
		}
		String msg = ex.getMessage();
		return msg == null ? "" : msg.replaceAll("\\s*\\(errorCode='[^']*'\\)\\s*$", "");
	}

	private static String deptPath(UserContext uc) {
		try {
			return uc.getDepartmentModel().getPathNameI18NOfCache();
		} catch (Exception ex) {
			return "";
		}
	}

	/**
	 * 费用查询同步台账
	 */
	@Mapping("com.tojoy.apps.fygl.fkyw.ReshFYTZH")
	public String ReshFYTZH(UserContext uc, String djBindId) {
		ResponseObject ro = ResponseObject.newOkResponse();
		try {
			new ZftzService(gateway()).reshFytzh();
		} catch (Exception ex) {
			ro.err(errorMessage(ex));
		}
		return ro.toString();
	}

	/**
	 * 现金流支付台账同步
	 */
	@Mapping("com.tojoy.apps.fygl.fkyw.ReshTZH")
	public String ReshTZH(UserContext uc, String djBindId) {
		ResponseObject ro = ResponseObject.newOkResponse();
		try {
			new ZftzService(gateway()).reshTzh();
			ro.setData("同步成功！");
		} catch (Exception ex) {
			ro.err(errorMessage(ex));
		}
		return ro.toString();
	}

	/**
	 * 获取当前单据是否包含员工往来业务
	 */
	@Mapping("com.tojoy.apps.fygl.fkyw.IsDgYgwl")
	public String IsDgYgwl(UserContext uc, String djBindId) {
		ResponseObject ro = ResponseObject.newOkResponse();
		try {
			ro.setData(new ZftzService(gateway()).isDgYgwl(djBindId));
		} catch (Exception ex) {
			ro.err(errorMessage(ex));
		}
		return ro.toString();
	}

	/**
	 * 发起历史借款的冲销单据
	 */
	@Mapping("com.tojoy.apps.fygl.fkyw.lsdatacx")
	public String lsdatacx(UserContext uc, String jkdata) {
		ResponseObject ro = ResponseObject.newOkResponse();
		try {
			String url = new LsDataCxService(gateway()).start(uc.getUID(), uc.getUserName(), uc.getSessionId(), uc, jkdata);
			JSONObject joUrl = new JSONObject();
			JSONArray jsaUrl = new JSONArray();
			joUrl.put("formUrl", url);
			jsaUrl.add(joUrl);
			ro.ok("历史借款的冲销单据发起成功");
			ro.setData(jsaUrl);
		} catch (Exception ex) {
			ro.err(errorMessage(ex));
		}
		return ro.toString();
	}

	/**
	 * 工资报销批量制单
	 */
	@Mapping("com.tojoy.apps.fygl.fkyw.gzcbPlzd")
	public String gzcbPlzd(UserContext uc, String inParams) {
		ResponseObject ro = ResponseObject.newOkResponse();
		try {
			String msg = new GzcbFlow(gateway()).run(uc.getUID(), deptPath(uc), uc);
			ro.ok(msg);
			ro.setData("");
		} catch (Exception ex) {
			ro.err(errorMessage(ex));
		}
		return ro.toString();
	}

	/**
	 * 社保报销批量制单
	 */
	@Mapping("com.tojoy.apps.fygl.fkyw.sbcbPlzd")
	public String sbcbPlzd(UserContext uc, String inParams) {
		ResponseObject ro = ResponseObject.newOkResponse();
		try {
			String msg = new SbcbFlow(gateway()).run(uc.getUID(), deptPath(uc), uc);
			ro.ok(msg);
			ro.setData("");
		} catch (Exception ex) {
			ro.err(errorMessage(ex));
		}
		return ro.toString();
	}

	/**
	 * 公积金报销批量制单
	 */
	@Mapping("com.tojoy.apps.fygl.fkyw.gjcbPlzd")
	public String gjcbPlzd(UserContext uc, String inParams) {
		ResponseObject ro = ResponseObject.newOkResponse();
		try {
			String msg = new GjcbFlow(gateway()).run(uc.getUID(), deptPath(uc), uc);
			ro.ok(msg);
			ro.setData("");
		} catch (Exception ex) {
			ro.err(errorMessage(ex));
		}
		return ro.toString();
	}

	/**
	 * 工资计提批量制单
	 */
	@Mapping("com.tojoy.apps.fygl.fkyw.gzjtPlzd")
	public String gzjtPlzd(UserContext uc, String inParams, String dept) {
		ResponseObject ro = ResponseObject.newOkResponse();
		try {
			String msg = new GzjtFlow(gateway()).run(uc.getUID(), blank(dept) ? deptPath(uc) : dept, uc);
			ro.ok(msg);
			ro.setData("");
		} catch (Exception ex) {
			ro.err(errorMessage(ex));
		}
		return ro.toString();
	}

	/**
	 * 人力成本核算批量制单
	 */
	@Mapping("com.tojoy.apps.fygl.fkyw.rlcbHsPlzd")
	public String rlcbHsPlzd(UserContext uc, String zdType, String dept) {
		ResponseObject ro = ResponseObject.newOkResponse();
		try {
			String d = blank(dept) ? deptPath(uc) : dept;
			PlzdFlow flow = new RlcbFlow(gateway(), zdType);
			String msg = flow.run(uc.getUID(), d, uc);
			ro.ok(msg);
			ro.setData("");
		} catch (Exception ex) {
			ro.err(errorMessage(ex));
		}
		return ro.toString();
	}
}
