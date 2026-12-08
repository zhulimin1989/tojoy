package com.tojoy.apps.fygl.at;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

public class jgfzJyForFysq extends AbstExpression {
	public String getDescription() {
		return "根据配置的费用审批规则判断当前流程是否经过此节点";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	public jgfzJyForFysq(ExpressionContext atContext, String expressionValue) {
		super(atContext, expressionValue);
		// TODO Auto-generated constructor stub
	}

	/**
	 * 节点规则序号
	 * 0:直属上级|1:单位负责人|2:专业管理岗|3:出纳|4:财务稽核|5:财务负责人|6:事业部总裁|7:分管领导|8:总裁|9:CEO|10:董事长
	 */
	@Override
	public String execute(String arg0) throws AWSExpressionException {
		String strRtn = "0";
		String strNodeId = getParameter(arg0, 1); // 节点规则序号
		String strBindId = getParameter(arg0, 2); // 流程实例ID
		BO boFkm = SDK.getBOAPI().getByProcess("BO_TJ_YC_FKBX_M", strBindId);
		
		// 获取申请人发起流程的身份所在的集团和一级单位
		String strFqrDept = SDK.getProcessAPI().getInstanceById(strBindId).getCreateUserDeptId();
		String strFqrLoca = SDK.getProcessAPI().getInstanceById(strBindId).getCreateUserLocation();
		String strFqrJtSql = "select id from ORGDEPARTMENT where COMPANYID in ("
				+ "select COMPANYID from ORGDEPARTMENT where id ='" + strFqrDept
				+ "') and PARENTDEPARTMENTID='0' and INSTR('" + strFqrLoca + "', DEPARTMENTNAME)>0";
		String strJtId = DBSql.getString(strFqrJtSql); // 集团
		String strFqrDwSql = "select id from ORGDEPARTMENT where COMPANYID in ("
				+ "select COMPANYID from ORGDEPARTMENT where id ='" + strFqrDept + "') and PARENTDEPARTMENTID='"
				+ strJtId + "' and INSTR('" + strFqrLoca + "', DEPARTMENTNAME)>0";
		String strYjdw = DBSql.getString(strFqrDwSql); // 一级单位
		
		// BigDecimal bdZero = new BigDecimal("0.00");
		BigDecimal bdFkjehj = new BigDecimal(boFkm.getString("FKJEHJ")); // 付款金额合计
		List<BO> lsFks = SDK.getBOAPI().query("BO_TJ_YC_FK_S").addQuery("BINDID=", strBindId).list();
		if (lsFks.size() > 0) {
			// 循环获取付款明细的用途，判断是否需要经过该节点审批
			for (BO boFks : lsFks) {
				if (boFks.get("FKYT_PK") != null) {
					// 该集团下是否存在特殊的业务线审批
					String strTsSql = "select GZ_NODE from BO_TJ_FYSPRULE " + " where GZ_YWXYW=1 and GZ_JT='" + strJtId
							+ "' and GZ_YWXDW='" + strYjdw + "' and GZ_YTPK='" + boFks.getString("FKYT_PK") + "'";
					String strTsJd = DBSql.getString(strTsSql);
					if (strTsJd.length() > 0) {
						if (strTsJd.indexOf(strNodeId) != -1) {
							strRtn = "1";
							break;
						} else {
							strRtn = "0";
							break;
						}
					} else {
						// 根据集团和用途获取配置的付款业务审批规则
						String stPtSql = "select GZ_NODE,GZ_JE1,GZ_JE2,GZ_JE3,GZ_JE4,GZ_JE5,GZ_JE6,GZ_JE7 "
								+ " from BO_TJ_FYSPRULE where (GZ_YWXYW IS NULL OR GZ_YWXYW=0) and GZ_JT='" + strJtId
								+ "' and GZ_YTPK='" + boFks.getString("FKYT_PK") + "'";
						List<RowMap> lsGz = DBSql.getMaps(stPtSql, new Object[] {});
						if (lsGz.size() == 0) {
							strRtn = "1";
							break;
						} else {
							for (RowMap boGz : lsGz) {
								String strGzNode = boGz.getString("GZ_NODE");
								if (strGzNode.indexOf(strNodeId) != -1) {
									BigDecimal bdJe = new BigDecimal("0.00");
									// 根据当前节点获取配置的授权金额
									if ("1".equals(strNodeId)) {
										bdJe = new BigDecimal(boGz.getString("GZ_JE1")); // 单位负责人授权金额
									} else if ("5".equals(strNodeId)) {
										bdJe = new BigDecimal(boGz.getString("GZ_JE2")); // 财务负责人授权金额
									} else if ("6".equals(strNodeId)) {
										bdJe = new BigDecimal(boGz.getString("GZ_JE3")); // 事业部总裁授权金额
									} else if ("7".equals(strNodeId)) {
										bdJe = new BigDecimal(boGz.getString("GZ_JE4")); // 分管领导授权金额
									} else if ("8".equals(strNodeId)) {
										bdJe = new BigDecimal(boGz.getString("GZ_JE5")); // 总裁授权金额
									} else if ("9".equals(strNodeId)) {
										bdJe = new BigDecimal(boGz.getString("GZ_JE6")); // CEO授权金额
									} else if ("10".equals(strNodeId)) {
										bdJe = new BigDecimal(boGz.getString("GZ_JE7")); // 董事长授权金额
									} else {
										strRtn = "1";
										break;
									}
									if (bdFkjehj.compareTo(bdJe) >= 0) {
										strRtn = "1";
										break;
									} else {
										strRtn = "0";
										break;
									}
								} else {
									strRtn = "0";
									break;
								}
							}
							break;
						}
					}
				} else {
					strRtn = "0";
					break;
				}
			}
		} else {
			strRtn = "1";
		}
		return strRtn;
	}
}
