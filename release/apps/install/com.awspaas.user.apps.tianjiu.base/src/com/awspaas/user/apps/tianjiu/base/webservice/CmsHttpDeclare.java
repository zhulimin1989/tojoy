package com.awspaas.user.apps.tianjiu.base.webservice;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.formfile.model.delegate.FormFile;
import com.actionsoft.bpms.server.SSOUtil;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.HandlerType;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.server.bind.annotation.Param;
import com.actionsoft.bpms.server.fs.DCContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.actionsoft.sdk.local.api.cc.RDSAPI;
import com.awspaas.user.apps.tianjiu.base.util.tianjiuBaseConst;
import net.sf.json.JSONArray;
import net.sf.json.JSONObject;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.List;

@Controller(type = HandlerType.OPENAPI, apiName = "CmsApiForHttp", desc = "合约管理系统查询API")
public class CmsHttpDeclare {

	/**
	 * 供应商信息查询接口
	 * 
	 * @param start_date 开始时间
	 * @param end_date   结束时间
	 * @return
	 */
	@Mapping(value = "CmsApiForHttp.getSupplierData")
	public String getSupplierData(@Param(value = "start_date", desc = "开始时间", required = false) String start_date,
			@Param(value = "end_date", desc = "结束时间", required = false) String end_date) {
		JSONObject jsonObj = new JSONObject();	
		JSONArray jsonArr = new JSONArray();
		JSONObject rtnJsonObj = new JSONObject();
		String str = "select ID,field0012,field0013,field0014,field0015,field0016,field0017,field0018,field0019,field0020,field0021,field0022,field0023,field0024,field0025,field0026,field0027,field0028,field0029,field0040 from formmain_9753 ";
		SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
		try {
			RDSAPI rds = SDK.getCCAPI().getRDSAPI(tianjiuBaseConst.OARDSAPIID);

			if (!UtilString.isEmpty(start_date) && !UtilString.isEmpty(end_date)) {
				if (sdf.parse(end_date).before(sdf.parse(start_date))) {
					return "{\"result\":{},\"issuccess\":false,\"msg\":\"输入参数设置错误!\"}";
				}

				str = str + "where start_date >= CONVERT(datetime,'" + start_date
						+ "',20) and start_date <= CONVERT(datetime,'" + end_date + "',20)";
			} else if (!UtilString.isEmpty(start_date) && UtilString.isEmpty(end_date)) {
				return "{\"result\":{},\"issuccess\":false,\"msg\":\"输入参数设置错误!\"}";
			} else if (UtilString.isEmpty(start_date) && !UtilString.isEmpty(end_date)) {
				return "{\"result\":{},\"issuccess\":false,\"msg\":\"输入参数设置错误!\"}";
			}

			List<RowMap> lsData = rds.getMaps(str, new Object[0]);

			for (int i = 0; i < lsData.size(); i++) {
				jsonObj = new JSONObject();
				jsonObj.put("pk_supplier", lsData.get(i).getString("ID")); // 供应商主键
				jsonObj.put("supplier_professional_category", lsData.get(i).getString("field0012")); // 供应商专业类别
				jsonObj.put("company_name", lsData.get(i).getString("field0013")); // 单位名称
				jsonObj.put("legal_representative", lsData.get(i).getString("field0014")); // 法定代表人
				jsonObj.put("registered_address", lsData.get(i).getString("field0015")); // 注册地址
				jsonObj.put("registered_capital", lsData.get(i).getString("field0016")); // 注册资本金
				jsonObj.put("qualification_level", lsData.get(i).getString("field0017")); // 资质等级
				jsonObj.put("bank_deposit", lsData.get(i).getString("field0018")); // 开户银行
				jsonObj.put("account_number", lsData.get(i).getString("field0019")); // 账号
				jsonObj.put("business_scope", lsData.get(i).getString("field0020")); // 经营范围
				jsonObj.put("total_employees", lsData.get(i).getString("field0021")); // 员工总人数
				jsonObj.put("senior_management", lsData.get(i).getString("field0022")); // 高层管理人员
				jsonObj.put("supervisory_engineering_staff", lsData.get(i).getString("field0023")); // 技术管理人员
				jsonObj.put("project_manager", lsData.get(i).getString("field0024")); // 项目经理
				jsonObj.put("contact_name", lsData.get(i).getString("field0025")); // 联系人姓名
				jsonObj.put("mobile", lsData.get(i).getString("field0026")); // 手机号
				jsonObj.put("telephone", lsData.get(i).getString("field0027")); // 固定电话
				jsonObj.put("business_address", lsData.get(i).getString("field0028")); // 经营地址
				jsonObj.put("website", lsData.get(i).getString("field0029")); // 网址
				jsonObj.put("unified_social_credit_code", lsData.get(i).getString("field0040")); // 统一社会信用代码
				jsonArr.add(jsonObj);
			}
			rtnJsonObj.put("result", jsonArr);
			rtnJsonObj.put("issuccess", "true");
			rtnJsonObj.put("msg", "信息查询成功!");
		} catch (Exception ex) {
			return "{\"result\":{},\"issuccess\":false,\"msg\":\"信息查询失败!" + ex.getMessage() + "\"}";
		}

		JSONObject jsonObject = JSONObject.fromObject(rtnJsonObj);
		// System.out.println(jsonObject.toString());
		return jsonObject.toString();
	}

	/**
	 * 合同信息查询接口
	 * 
	 * @param contractno       合同编号
	 * @param contract_type    合同分类
	 * @param ifmoney          有无金额
	 * @param payment_received 收付款
	 * @param approval_status  合同审批状态
	 * @param start_date       开始时间
	 * @param end_date         结束时间
	 * @return
	 */
	@Mapping(value = "CmsApiForHttp.getContractInfo")
	public String getContractInfo(@Param(value = "contractno", desc = "合同编号", required = false) String contractno,
			@Param(value = "contract_type", desc = "合同分类", required = false) String contract_type,
			@Param(value = "ifmoney", desc = "有无金额", required = false) String ifmoney,
			@Param(value = "payment_received", desc = "收付款", required = false) String payment_received,
			@Param(value = "approval_status", desc = "合同审批状态", required = false) String approval_status,
			@Param(value = "start_date", desc = "开始时间", required = false) String start_date,
			@Param(value = "end_date", desc = "结束时间", required = false) String end_date) {
		String str = "";
		JSONObject jsonObj = new JSONObject();
		JSONArray jsonArr = new JSONArray();
		JSONObject jsParties = new JSONObject();
		JSONArray jsonPartArr = new JSONArray();
		JSONObject rtnJsonObj = new JSONObject();
		String depNmSql = "";
		String depNm = "";
		String xmNameSql = "";
		String xmName = "";
		String httzSql = "";
		String strStatus = "";
		String partiesSql = "";
		SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");

		str = "SELECT CONTRACTNO,USERID,TO_CHAR(APPLYDATE,'YYYY-MM-DD') AS APPLYDATE,HTFL,PROCESSDEFID,CONTRACTNAME,IFMONEY,SHOUORFU,AMOUNT,"
				+ "PAYTYPE,FYZFDWMC,FYZFBMMC,JBRID,HTFS,YNLX,MEMO,YSCDDW,YSCDBM,COST_BEARING_COMPANY_NM,TO_CHAR(BEGINDATE,'YYYY-MM-DD') AS BEGINDATE,"
				+ "TO_CHAR(ENDDATE,'YYYY-MM-DD') AS ENDDATE,KEYWORD,PRO_NAME_1,PRO_NAME_2,PRO_NAME2_ID,PRO_NAME_3,SSGS,SSYWTD,SSYXRY,LYQY,LYQYDS,"
				+ "LYQYQX,QYJJE,FQYJJE,JSBL,GQBL,BINDID FROM BO_EU_HT_MAIN WHERE IFLAST = '1'";
		try {
			// 合同编号
			if (!UtilString.isEmpty(contractno)) {
				String[] cameraIds = contractno.split(",");
				StringBuffer sbSqlIn = new StringBuffer();
				sbSqlIn.append(" ( CONTRACTNO IN ( ");
				for (int i = 0; i < cameraIds.length; i++) {
					sbSqlIn.append("'").append(cameraIds[i].toString() + "',");
					if ((i + 1) % 900 == 0 && (i + 1) < cameraIds.length) {
						sbSqlIn.deleteCharAt(sbSqlIn.length() - 1); // 去掉最后的逗号
						sbSqlIn.append(" ) OR ").append("CONTRACTNO").append(" IN (");
					}
				}
				sbSqlIn.deleteCharAt(sbSqlIn.length() - 1); // 去掉最后的逗号
				sbSqlIn.append(" ) ) ");

				str = str + " AND " + sbSqlIn.toString();
			}

			// 合同分类
			if (!UtilString.isEmpty(contract_type)) {
				String[] cameraCts = contract_type.split(",");
				StringBuffer sbCtSqlIn = new StringBuffer();
				sbCtSqlIn.append(" ( PROCESSDEFID IN ( ");
				for (int i = 0; i < cameraCts.length; i++) {
					sbCtSqlIn.append("'").append(cameraCts[i].toString() + "',");
					if ((i + 1) % 900 == 0 && (i + 1) < cameraCts.length) {
						sbCtSqlIn.deleteCharAt(sbCtSqlIn.length() - 1); // 去掉最后的逗号
						sbCtSqlIn.append(" ) OR ").append("PROCESSDEFID").append(" IN (");
					}
				}
				sbCtSqlIn.deleteCharAt(sbCtSqlIn.length() - 1); // 去掉最后的逗号
				sbCtSqlIn.append(" ) ) ");

				str = str + " AND " + sbCtSqlIn.toString();
			}

			// 有无金额
			if (!UtilString.isEmpty(ifmoney)) {
				str = str + " AND IFMONEY = '" + ifmoney + "'";
			}

			// 收付款
			if (!UtilString.isEmpty(payment_received)) {
				str = str + " AND SHOUORFU = '" + payment_received + "'";
			}

			// 开始时间、结束时间
			if (!UtilString.isEmpty(start_date) && !UtilString.isEmpty(end_date)) {
				if (sdf.parse(end_date).before(sdf.parse(start_date))) {
					return "{\"result\":{},\"issuccess\":false,\"msg\":\"输入参数设置错误!\"}";
				}
				str = str + " AND APPLYDATE >= TO_DATE('" + start_date + "','YYYY-MM-DD HH24:mi:ss')";
				str = str + " AND APPLYDATE <= TO_DATE('" + end_date + "','YYYY-MM-DD HH24:mi:ss')";
			} else if (!UtilString.isEmpty(start_date) && UtilString.isEmpty(end_date)) {
				return "{\"result\":{},\"issuccess\":false,\"msg\":\"输入参数设置错误!\"}";
			} else if (UtilString.isEmpty(start_date) && !UtilString.isEmpty(end_date)) {
				return "{\"result\":{},\"issuccess\":false,\"msg\":\"输入参数设置错误!\"}";
			}

			List<RowMap> lsData = DBSql.getMaps(str, new Object[0]);
			for (int i = 0; i < lsData.size(); i++) {
				jsonObj = new JSONObject();
				jsonObj.put("bindid", lsData.get(i).getString("BINDID")); // 合同记录主键
				jsonObj.put("contractno", lsData.get(i).getString("CONTRACTNO")); // 合同编号
				jsonObj.put("applicant", lsData.get(i).getString("USERID")); // 申请人
				jsonObj.put("application_date", lsData.get(i).getString("APPLYDATE")); // 申请日期
				jsonObj.put("contract_type", lsData.get(i).getString("PROCESSDEFID")); // 合同分类
				jsonObj.put("contract_type_name", lsData.get(i).getString("HTFL")); // 合同分类名称
				jsonObj.put("contract_name", lsData.get(i).getString("CONTRACTNAME")); // 合同名称
				jsonObj.put("ifmoney", lsData.get(i).getString("IFMONEY")); // 有无金额
				jsonObj.put("payment_received", lsData.get(i).getString("SHOUORFU")); // 收付款
				jsonObj.put("amount", lsData.get(i).getString("AMOUNT")); // 合同总金额(元)
				jsonObj.put("settlement_method", lsData.get(i).getString("PAYTYPE")); // 结算方式
				jsonObj.put("pk_review_group", lsData.get(i).getString("FYZFDWMC")); // 合同审核集团主键
				depNmSql = "";
				depNm = "";
				depNmSql = "SELECT DEPARTMENTNAME FROM ORGDEPARTMENT WHERE ID = '" + lsData.get(i).getString("FYZFDWMC")
						+ "'";
				depNm = DBSql.getString(depNmSql);
				jsonObj.put("review_group", depNm); // 合同审核集团
				jsonObj.put("pk_review_department", lsData.get(i).getString("FYZFBMMC")); // 合同审核部门主键
				depNmSql = "";
				depNm = "";
				depNmSql = "SELECT DEPARTMENTNAME FROM ORGDEPARTMENT WHERE ID = '" + lsData.get(i).getString("FYZFBMMC")
						+ "'";
				depNm = DBSql.getString(depNmSql);
				jsonObj.put("review_group", depNm); // 合同审核部门
				jsonObj.put("operator", lsData.get(i).getString("JBRID")); // 经办人
				jsonObj.put("contract_copies", lsData.get(i).getString("HTFS")); // 合同份数
				jsonObj.put("seal_type", lsData.get(i).getString("YNLX")); // 合同用印类型
				jsonObj.put("comments", lsData.get(i).getString("MEMO")); // 备注
				jsonObj.put("pk_budget_unit", lsData.get(i).getString("YSCDDW")); // 预算承担单位主键
				depNmSql = "";
				depNm = "";
				depNmSql = "SELECT DEPARTMENTNAME FROM ORGDEPARTMENT WHERE ID = '" + lsData.get(i).getString("YSCDDW")
						+ "'";
				depNm = DBSql.getString(depNmSql);
				jsonObj.put("budget_unit", depNm); // 预算承担单位
				jsonObj.put("pk_budget_department", lsData.get(i).getString("YSCDBM")); // 预算承担部门主键
				depNmSql = "";
				depNm = "";
				depNmSql = "SELECT DEPARTMENTNAME FROM ORGDEPARTMENT WHERE ID = '" + lsData.get(i).getString("YSCDBM")
						+ "'";
				depNm = DBSql.getString(depNmSql);
				jsonObj.put("budget_department", depNm); // 预算承担部门
				jsonObj.put("pk_cost_group", lsData.get(i).getString("COST_BEARING_COMPANY_NM")); // 收/付款单位主键
				depNmSql = "";
				depNm = "";
				depNmSql = "SELECT DEPARTMENTNAME FROM ORGDEPARTMENT WHERE ID = '"
						+ lsData.get(i).getString("COST_BEARING_COMPANY_NM") + "'";
				depNm = DBSql.getString(depNmSql);
				jsonObj.put("cost_group", depNm); // 收/付款单位
				jsonObj.put("effective_start", lsData.get(i).getString("BEGINDATE")); // 协议有效起始日
				jsonObj.put("effective_end", lsData.get(i).getString("ENDDATE")); // 协议有效截止日
				jsonObj.put("key_clauses", lsData.get(i).getString("KEYWORD")); // 关键条款
				jsonObj.put("pk_project_level1_name", lsData.get(i).getString("PRO_NAME_1")); // 项目名称(一级)主键
				xmNameSql = "";
				xmName = "";
				xmNameSql = "SELECT XMNAME FROM BO_EU_HT_XM WHERE XMID = '" + lsData.get(i).getString("PRO_NAME_1")
						+ "'";
				xmName = DBSql.getString(xmNameSql);
				jsonObj.put("project_level1_name", xmName); // 项目名称(一级)
				jsonObj.put("pk_project_level2_name", lsData.get(i).getString("PRO_NAME2_ID")); // 项目名称(二级)主键
				jsonObj.put("project_level2_name", lsData.get(i).getString("PRO_NAME_2")); // 项目名称(二级)
				jsonObj.put("pk_project_level3_name", lsData.get(i).getString("PRO_NAME_3")); // 项目名称(三级)主键
				xmNameSql = "";
				xmName = "";
				xmNameSql = "SELECT XMNAME FROM BO_EU_HT_XM WHERE XMID = '" + lsData.get(i).getString("PRO_NAME_3")
						+ "'";
				xmName = DBSql.getString(xmNameSql);
				jsonObj.put("project_level3_name", xmName); // 项目名称(三级)
				jsonObj.put("pk_performance_company", lsData.get(i).getString("SSGS")); // 业绩所属公司主键
				depNmSql = "";
				depNm = "";
				depNmSql = "SELECT DEPARTMENTNAME FROM ORGDEPARTMENT WHERE ID = '" + lsData.get(i).getString("SSGS")
						+ "'";
				depNm = DBSql.getString(depNmSql);
				jsonObj.put("performance_company", depNm); // 业绩所属公司
				jsonObj.put("pk_business_team", lsData.get(i).getString("SSYWTD")); // 所属业务团队主键
				depNmSql = "";
				depNm = "";
				depNmSql = "SELECT DEPARTMENTNAME FROM ORGDEPARTMENT WHERE ID = '" + lsData.get(i).getString("SSYWTD")
						+ "'";
				depNm = DBSql.getString(depNmSql);
				jsonObj.put("business_team", depNm); // 所属业务团队
				jsonObj.put("business_personnel", lsData.get(i).getString("SSYXRY")); // 所属业务人员
				jsonObj.put("associated_province", lsData.get(i).getString("LYQY")); // 联营区域(省)
				jsonObj.put("associated_city", lsData.get(i).getString("LYQYDS")); // 联营区域(市)
				jsonObj.put("associated_county", lsData.get(i).getString("LYQYQX")); // 联营区域(县)
				jsonObj.put("platform_service_cost", lsData.get(i).getString("QYJJE")); // 平台服务费
				jsonObj.put("nonequity_operating_expenses", lsData.get(i).getString("FQYJJE")); // 非权益金类运营费
				jsonObj.put("settlement_proportion", lsData.get(i).getString("JSBL")); // 服务费结算比例
				jsonObj.put("equity_ratio", lsData.get(i).getString("GQBL")); // 股权协议-股权比例
				httzSql = "";
				strStatus = "";
				httzSql = "SELECT STATUS FROM BO_EU_HTTZ_MAIN WHERE HTDLBINDID = '" + lsData.get(i).getString("BINDID")
						+ "'";
				strStatus = DBSql.getString(httzSql);
				String tmpStatus = "";
				if (("").equals(strStatus) || null == strStatus) {
					jsonObj.put("approval_status", "1"); // 合同审批状态
					tmpStatus = "1";
				} else if (("10").equals(strStatus)) {
					jsonObj.put("approval_status", "3"); // 合同审批状态
					tmpStatus = "3";
				} else {
					jsonObj.put("approval_status", "2"); // 合同审批状态
					tmpStatus = "2";
				}
				partiesSql = "";
				partiesSql = "SELECT ID,MAIN_NAME,HTDFLX,CUSTNAME,CORPORATION,SOCIALCODE,BANK,BANK_ACCOUNT FROM BO_EU_CONTRACT_CUST_INFO WHERE BINDID ='"
						+ lsData.get(i).getString("BINDID") + "'";
				List<RowMap> lsPartData = DBSql.getMaps(partiesSql, new Object[0]);
				jsonPartArr = new JSONArray();
				for (int j = 0; j < lsPartData.size(); j++) {
					jsParties = new JSONObject();
					jsParties.put("pk_contract_party", lsPartData.get(j).getString("ID")); // 合同方主键
					jsParties.put("contract_party", lsPartData.get(j).getString("MAIN_NAME")); // 合同方
					jsParties.put("contract_party_type", lsPartData.get(j).getString("HTDFLX")); // 合同方类型
					jsParties.put("contract_party_name", lsPartData.get(j).getString("CUSTNAME")); // 单位名称或个人
					jsParties.put("legal_person_name", lsPartData.get(j).getString("CORPORATION")); // 法人姓名
					jsParties.put("unified_social_credit_code", lsPartData.get(j).getString("SOCIALCODE")); // 统一社会信用代码
					jsParties.put("bank_deposit", lsPartData.get(j).getString("BANK")); // 开户行
					jsParties.put("account_number", lsPartData.get(j).getString("BANK_ACCOUNT")); // 银行账号
					jsonPartArr.add(jsParties);
				}
				jsonObj.put("contract_party_info", jsonPartArr); // 合同方信息列表

				// 合同审批状态
				if (!UtilString.isEmpty(approval_status)) {
					if (tmpStatus.equals(approval_status)) {
						jsonArr.add(jsonObj);
					}
				} else {
					jsonArr.add(jsonObj);
				}
			}
			rtnJsonObj.put("result", jsonArr);
			rtnJsonObj.put("issuccess", "true");
			rtnJsonObj.put("msg", "信息查询成功!");
		} catch (Exception ex) {
			return "{\"result\":{},\"issuccess\":false,\"msg\":\"信息查询失败!" + ex.getMessage() + "\"}";
		}
		JSONObject jsonObject = JSONObject.fromObject(rtnJsonObj);
		// System.out.println(jsonObject.toString());
		return jsonObject.toString();
	}
	
	/**
	 * 下载合同附件
	 * 
	 * @param account
	 * @param ip
	 * @param contractno
	 * @return
	 */
	@Mapping(value = "CmsApiForHttp.downloadAttachment")
	public String downloadAttachment(@Param(value = "account", required = true, desc = "账户名") String account,
			@Param(value = "ip", required = true, desc = "ip地址") String ip,
			@Param(value = "contractno", desc = "合同编号", required = true) String contractno,
			@Param(value = "version", desc = "版本号", required = true) String version) {
		JSONObject tmpJsonObj = new JSONObject();
		JSONObject rtnJsonObj = new JSONObject();
		SSOUtil ssoUtil = new SSOUtil();
		try {
			String sid = ssoUtil.registerClientSessionNoPassword(account, "cn", ip, "pc");
			List<BO> lsHttz = SDK.getBOAPI().query("BO_EU_HT_MAIN").addQuery("BINDID = ", version).addQuery("IFXN = ", "0")
					.addQuery("CONTRACTNO = ", contractno).list();
			for (int i = 0; i < lsHttz.size();) {
				tmpJsonObj = new JSONObject();
				BO tmpBo = lsHttz.get(i);
				List<FormFile> lsFF = SDK.getBOAPI().getFiles(tmpBo.getId(), "FILES");
				FormFile iform = lsFF.get(0);
				DCContext dcc = SDK.getBOAPI().getFileDCContext(iform);

				dcc.setSession(UserContext.fromSessionId(sid));
				String idcPath = dcc.getDownloadURL();
				tmpJsonObj.put("filename", tmpBo.getString("FILES"));
				tmpJsonObj.put("url", tianjiuBaseConst.WEBSERVER + idcPath.substring(1));
				break;
			}
			rtnJsonObj.put("data", tmpJsonObj);
			rtnJsonObj.put("issuccess", "true");
			rtnJsonObj.put("msg", "信息查询成功!");
		} catch (Exception ex) {
			tmpJsonObj.put("filename", "");
			tmpJsonObj.put("url", "");
			rtnJsonObj.put("data", tmpJsonObj);
			rtnJsonObj.put("issuccess", "false");
			rtnJsonObj.put("msg", ex.getMessage());
		}
		JSONObject jsonObject = JSONObject.fromObject(rtnJsonObj);
		return jsonObject.toString();
	}
	
	/**
	 * 支付状态返回接口
	 * @param bindid
	 * @return
	 */
	@Mapping(value = "CmsApiForHttp.setPaymentStatus")
	public String setPaymentStatus(
			@Param(value = "processinstid", required = true, desc = "流程实例ID") String processinstid,
			@Param(value = "paymentStatusCode", required = true, desc = "付款状态编码") String paymentStatusCode,
			@Param(value = "paymentStatusMessage", required = true, desc = "付款状态详细") String paymentStatusMessage) {
//		System.out.println("流程实例ID:"+processinstid);
//		System.out.println("付款状态编码:"+paymentStatusCode);
//		System.out.println("付款状态详细:"+paymentStatusMessage);
		JSONObject rtnJsonObj = new JSONObject();
		//JSONObject jsonObject = JSONObject.fromObject(rtnJsonObj);
		try {
			if (UtilString.isNotEmpty(processinstid)) {
				// 获取流程实例最新的任务实例
				String sqlStr1 = "SELECT ID FROM WFC_TASK WHERE PROCESSINSTID='" + processinstid + "'";
				// 执行查询sql,并将查询结果赋值给任务实例ID(taskInstId);
				String taskInstId = DBSql.getString(sqlStr1);
				// 判断当前是否处于银企直连节点
				String queryStr0 = "SELECT ACTIVITYDEFID FROM WFC_TASK where ID = '" + taskInstId + "'";
				String ACTIVITYDEFID = DBSql.getString(queryStr0);
				if (!tianjiuBaseConst.PAYMENT_ACTIVITYDEFID.equals(ACTIVITYDEFID)) {
					rtnJsonObj.put("issuccess", "false");
					rtnJsonObj.put("msg", "当前任务不在银企直连节点,不允许提交,请联系工作流引擎管理员确认");
					return rtnJsonObj.toString();
				}
				// 将获取的任务实例ID进行非空判断
				if (UtilString.isNotEmpty(taskInstId)) {
					// 找到该任务实例
					TaskInstance taskInstance = SDK.getTaskAPI().getInstanceById(taskInstId);
					if (UtilString.isEmpty(taskInstance)) {
						rtnJsonObj.put("issuccess", "false");
						rtnJsonObj.put("msg", "找到该任务实例,不允许提交,请联系工作流引擎管理员确认");
					}
					if ("3".equals(paymentStatusCode)) {
						SDK.getProcessAPI().setVariable(processinstid, "FLOWDIRECTION", "0");
					} else {
						SDK.getProcessAPI().setVariable(processinstid, "FLOWDIRECTION", "1");
					}
					// 当前任务实例提交给系统自动流转
					SDK.getTaskAPI().completeTask(taskInstId, "admin");
					if ("4".equals(paymentStatusCode)) {
						SDK.getTaskAPI().commitComment(taskInstId, "admin", "退回", "收款单位、收款银行、收款账户有误,请联系NC系统管理员确认",
								true);
						
						String strSumSql = "SELECT SUM(PMT_SHARE_AMT) FROM BO_EU_PMT_APRV_DETAIL WHERE BINDID='" + processinstid
								+ "' GROUP BY BINDID";
						String strSum = DBSql.getString(strSumSql);
						BigDecimal bgTotalPaymentAmount = new BigDecimal(strSum);
						BO pmtBO = SDK.getBOAPI().getByProcess("BO_EU_PMT_APRV_BILL", processinstid);
						String strSql2 = "SELECT TOTAL_PAY FROM BO_EU_HTTZ_MAIN WHERE IFLAST='1' AND CONTRACTNO='"
								+ pmtBO.getString("CONTRACTNO") + "'";
						String tzTotalPay = DBSql.getString(strSql2);
						BigDecimal bdTotalPay = new BigDecimal(tzTotalPay);
						BigDecimal dgxTotalPay = bdTotalPay.subtract(bgTotalPaymentAmount);
						String upSql1 = "UPDATE BO_EU_HT_MAIN SET TOTAL_PAY='" + dgxTotalPay + "' WHERE IFLAST='1' AND CONTRACTNO='"
								+ pmtBO.getString("CONTRACTNO") + "'";
						DBSql.update(upSql1);
						String upSql2 = "UPDATE BO_EU_HTTZ_MAIN SET TOTAL_PAY='" + dgxTotalPay + "' WHERE IFLAST='1' AND CONTRACTNO='"
								+ pmtBO.getString("CONTRACTNO") + "'";
						DBSql.update(upSql2);
						LogAPI.getLogger(this.getClass()).info(paymentStatusMessage);
					}
					String updateSql = "UPDATE BO_EU_PMT_APRV_BILL SET RETURNZT='" + paymentStatusCode + "' WHERE BINDID='" + processinstid + "'";
					DBSql.update(updateSql);
				}
			}
			rtnJsonObj.put("issuccess", "true");
			rtnJsonObj.put("msg", "支付状态返回接口调用成功!");
		} catch (Exception ex) {
			rtnJsonObj.put("issuccess", "false");
			rtnJsonObj.put("msg", ex.getMessage());
		}
		return rtnJsonObj.toString();
	}
	
	/**
	 * 查看付款附件参考信息
	 * @param account
	 * @param ip
	 * @param contractno
	 * @param version
	 * @return
	 */
	@Mapping(value = "CmsApiForHttp.paymentAttachment")
	public String paymentAttachment(@Param(value = "account", required = true, desc = "账户名") String account,
			@Param(value = "ip", required = true, desc = "ip地址") String ip,
			@Param(value = "contractno", desc = "合同编号", required = true) String contractno,
			@Param(value = "version", desc = "版本号", required = true) String version) {
		JSONArray jsonArr = new JSONArray();
		JSONObject tmpJsonObj = new JSONObject();
		JSONObject tmpJsonObj1 = new JSONObject();
		JSONObject rtnJsonObj = new JSONObject();
		SSOUtil ssoUtil = new SSOUtil();
		try {
			String sid = ssoUtil.registerClientSessionNoPassword(account, "cn", ip, "pc");
			List<BO> lsFkInfo = SDK.getBOAPI().query("BO_EU_PMT_APRV_BILL").addQuery("BINDID = ", version).list();
			for (int i = 0; i < lsFkInfo.size(); i++) {
				tmpJsonObj = new JSONObject();
				BO tmpBo = lsFkInfo.get(i);
				List<FormFile> lsFF = SDK.getBOAPI().getFiles(tmpBo.getId(), "INVOICE_ATTACHMENT");
				if (lsFF.size() > 0) {
					for (int m = 0; m < lsFF.size(); m++) {
						FormFile iform = lsFF.get(m);
						DCContext dcc = SDK.getBOAPI().getFileDCContext(iform);

						dcc.setSession(UserContext.fromSessionId(sid));
						String idcPath = dcc.getDownloadURL();
						tmpJsonObj.put("filename", iform.getFileName());
						tmpJsonObj.put("url", tianjiuBaseConst.WEBSERVER + idcPath.substring(1));
						jsonArr.add(tmpJsonObj);
					}
//					FormFile iform = lsFF.get(0);
//					DCContext dcc = SDK.getBOAPI().getFileDCContext(iform);
//
//					dcc.setSession(UserContext.fromSessionId(sid));
//					String idcPath = dcc.getDownloadURL();
//					tmpJsonObj.put("filename", tmpBo.getString("INVOICE_ATTACHMENT"));
//					tmpJsonObj.put("url", tianjiuBaseConst.WEBSERVER + idcPath.substring(1));
//					jsonArr.add(tmpJsonObj);
				}
			}

			List<BO> lsHt = SDK.getBOAPI().query("BO_EU_HT_MAIN").addQuery("CONTRACTNO = ", contractno)
					.addQuery("IFLAST = ", "1").list();
			for (int j = 0; j < lsHt.size(); j++) {
				tmpJsonObj1 = new JSONObject();
				BO tmpBo1 = lsHt.get(j);
				List<FormFile> lsFF1 = SDK.getBOAPI().getFiles(tmpBo1.getId(), "HTSMJ");
				if (lsFF1.size() > 0) {
					FormFile iform1 = lsFF1.get(0);
					DCContext dcc1 = SDK.getBOAPI().getFileDCContext(iform1);

					dcc1.setSession(UserContext.fromSessionId(sid));
					String idcPath1 = dcc1.getDownloadURL();
					tmpJsonObj1.put("filename", tmpBo1.getString("FILES"));
					tmpJsonObj1.put("url", tianjiuBaseConst.WEBSERVER + idcPath1.substring(1));
					jsonArr.add(tmpJsonObj1);
				}
			}

			rtnJsonObj.put("data", jsonArr);
			rtnJsonObj.put("issuccess", "true");
			rtnJsonObj.put("msg", "信息查询成功!");
		} catch (Exception ex) {
			tmpJsonObj.put("filename", "");
			tmpJsonObj.put("url", "");
			rtnJsonObj.put("data", jsonArr);
			rtnJsonObj.put("issuccess", "false");
			rtnJsonObj.put("msg", ex.getMessage());
		}
		JSONObject jsonObject = JSONObject.fromObject(rtnJsonObj);
		return jsonObject.toString();
	}
}
