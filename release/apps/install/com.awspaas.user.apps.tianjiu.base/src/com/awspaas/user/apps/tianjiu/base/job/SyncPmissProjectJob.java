package com.awspaas.user.apps.tianjiu.base.job;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.awspaas.user.apps.tianjiu.base.po.pmissProjPojo;
import okhttp3.*;
import org.dom4j.Document;
import org.dom4j.DocumentException;
import org.dom4j.DocumentHelper;
import org.dom4j.Element;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.*;

public class SyncPmissProjectJob implements IJob {
	static SimpleDateFormat df3 = new SimpleDateFormat("yyyy-MM-dd 02:20:00");

	public static List<pmissProjPojo> getProjectInfoData(String beginDate, String endDate)
			throws IOException, DocumentException {
		List<pmissProjPojo> jsonAllList = new ArrayList<pmissProjPojo>();
		int i = 1;
		boolean bLoop = true;
		while (bLoop) {
			OkHttpClient client = new OkHttpClient().newBuilder().build();
			MediaType mediaType = MediaType.parse("text/xml;charset=utf-8");
			RequestBody body = RequestBody.create(mediaType,
					"<soap:Envelope xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xmlns:xsd=\"http://www.w3.org/2001/XMLSchema\" xmlns:soap=\"http://schemas.xmlsoap.org/soap/envelope/\">\r\n  "
							+ "<soap:Body>\r\n    <GetProjects xmlns=\"http://tempuri.org/\">\r\n      <start>"
							+ beginDate + "</start>\r\n      <end>" + endDate + "</end>\r\n      <pageIndex>" + i
							+ "</pageIndex>\r\n    </GetProjects>\r\n  </soap:Body>\r\n</soap:Envelope>\r\n");
			Request request = new Request.Builder()
					.url("https://pmis.tojoy.com/WebServices/Outward/ProjectRecordService.asmx?wsdl")
					.method("POST", body).addHeader("Content-Type", "text/xml;charset=utf-8").build();
			Response response = client.newCall(request).execute();
			String xmlData = response.body().string();
			Document xmlDocument = DocumentHelper.parseText(xmlData);
			String jsonData = "";
			if (xmlDocument != null) {
				// 获取根节点
				Element rootElement = xmlDocument.getRootElement();
				// 显示根节点的名字
				// 获取根节点下的直接子节点的个数和名字
				Element e2 = rootElement.element("Body");
				Element e3 = e2.element("GetProjectsResponse");
				Element e4 = e3.element("GetProjectsResult");
				jsonData = e4.getText();
			}
			JSONObject jsoUserData = JSONObject.parseObject(jsonData);
			String strTotal = jsoUserData.getString("Total");
			if ("0".equals(strTotal)) {
				bLoop = false;
			} else {
				JSONArray jaUserData = JSON.parseArray(JSON.toJSONString(jsoUserData.get("data")));
				if (jaUserData.size() > 0) {
					for (int j = 0; j < jaUserData.size(); j++) {
						JSONObject jsData = jaUserData.getJSONObject(j);
						pmissProjPojo objProj = new pmissProjPojo();
						objProj.setChangeTime(jsData.getString("ChangeTime"));
						objProj.setCode(jsData.getString("Code"));
						objProj.setDepartmentGroup(jsData.getString("DepartmentGroup"));
						objProj.setProjectName(jsData.getString("ProjectName"));
						objProj.setStateName(jsData.getString("StateName"));
						jsonAllList.add(objProj);
					}
				} else {
					bLoop = false;
				}
			}
			i++;
		}
		return jsonAllList;
	}

	@Override
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
		SimpleDateFormat df1 = new SimpleDateFormat("yyyy-MM-dd 00:00:00");
		SimpleDateFormat df2 = new SimpleDateFormat("yyyy-MM-dd 02:20:00");
		String beginDate = "";
		String endDate = "";

		String sql_date = "select BEGIN_DATE,END_DATE FROM BO_EU_START";
		Map<String, Object> map_date = DBSql.getMap(sql_date, new Object[] {});

		if (map_date != null) {
			// 手工执行
			beginDate = "";
			endDate = "";
		} else {
			// 系统定时执行
			Calendar nowDate = Calendar.getInstance();
			Date nDate = nowDate.getTime(); // 当天日期

			endDate = df2.format(nDate);

			nowDate.add(Calendar.DATE, -1);
			Date bDate = nowDate.getTime(); // 前7天日期
			beginDate = df1.format(bDate);
		}

		try {
			System.err.println("PMISS項目信息同步服务========开始");
			System.err.println("同步开始时间:" + beginDate);
			System.err.println("同步结束时间:" + endDate);
			/** 1.执行PMISS項目信息同步定时任务 **/
			executePmissJob(beginDate, endDate);
			System.err.println("PMISS項目信息同步服务========结束");
		} catch (Exception e) {
			LogAPI.getLogger(this.getClass()).error("PMISS項目信息同步服务异常", e);
		}
	}

	private void executePmissJob(String beginDate, String endDate) throws IOException, DocumentException {
		List<pmissProjPojo> projJson = null; // 获取项目信息
		projJson = getProjectInfoData(beginDate, endDate);
		if (UtilString.isEmpty(projJson)) {
			return;
		}
		List<BO> lsBoProj = new ArrayList<BO>();
		for (pmissProjPojo objData : projJson) {
			String strProjPk = objData.getCode(); // 项目编号
			String strProJNm = objData.getProjectName(); // 项目名称
			String strKfjt = objData.getDepartmentGroup(); // 项目所属集团（人力系统主键）
			String strState = objData.getStateName(); // 项目状态
			int strClosed = 0;
			if ("已终止".equals(strState) || "已退出".equals(strState)) {
				strClosed = 1;
			}
			String strDepSql = "select DEPARTMENTNAME from ORGDEPARTMENT where DEPARTMENTNO='" + strKfjt + "'";
			String strDepNm = DBSql.getString(strDepSql);
			BO boXmzd = SDK.getBOAPI().query("BO_TJ_XMZD").addQuery("PRJ_CODE=", strProjPk).detail();
			BO boTmp = new BO();
			if (boXmzd == null) {
				boTmp.set("PRJ_CODE", strProjPk);
				boTmp.set("PRJ_NM_LVL1", "开发项目");
				boTmp.set("PRJ_NM_LVL2", strDepNm);
				boTmp.set("PRJ_NM_LVL3", strProJNm);
				boTmp.set("IS_ACTIVE", strClosed);
				boTmp.set("PRJ_BZ", strKfjt);
				lsBoProj.add(boTmp);
			} else {
				boTmp.setId(boXmzd.getId());
				boTmp.set("PRJ_NM_LVL2", strDepNm);
				boTmp.set("PRJ_NM_LVL3", strProJNm);
				boTmp.set("IS_ACTIVE", strClosed);
				boTmp.set("PRJ_BZ", strKfjt);
				SDK.getBOAPI().update("BO_TJ_XMZD", boTmp);
			}
		}
		if (lsBoProj.size() > 0) {
			UserContext uc = UserContext.fromUID("admin");
			SDK.getBOAPI().createDataBO("BO_TJ_XMZD", lsBoProj, uc);
		}
	}
}
