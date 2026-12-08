package com.tojoy.apps.fygl.at;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

public class getFyspzg extends AbstExpression {
	public String getDescription() {
		return "根据经办人所属的集团和付款业务用途获取系统已经配置的审批专岗";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	public getFyspzg(ExpressionContext atContext, String expressionValue) {
		super(atContext, expressionValue);
		// TODO Auto-generated constructor stub
	}

	@Override
	public String execute(String arg0) throws AWSExpressionException {
		String rtnSpr = "";
		String strBindid = getParameter(arg0, 1);

		// 获取申请人发起流程的身份所在的集团和一级单位
		String strFqrDept = SDK.getProcessAPI().getInstanceById(strBindid).getCreateUserDeptId();
		//部门全路径
		String strFqrLoca = SDK.getProcessAPI().getInstanceById(strBindid).getCreateUserLocation();
		System.out.println("com.tojoy.apps.fygl.at.getFyspzg_strFqrLoca:"+strFqrLoca);
		System.out.println("com.tojoy.apps.fygl.at.getFyspzg_strFqrDept:"+strFqrDept);
		String strFqrJtSql = "select id from ORGDEPARTMENT where COMPANYID in ("
				+ "select COMPANYID from ORGDEPARTMENT where id ='" + strFqrDept
				+ "') and PARENTDEPARTMENTID='0' and INSTR('" + strFqrLoca + "', DEPARTMENTNAME)>0";
		
		if(strFqrLoca.indexOf("企服总部")!=-1&&strFqrLoca.indexOf("网科集团")!=-1){
			strFqrJtSql = "select id from ORGDEPARTMENT where  DEPARTMENTNAME='网科集团'";
		}
		if(strFqrLoca.indexOf("企服总部")!=-1&&strFqrLoca.indexOf("平台集团")!=-1){
			strFqrJtSql = "select id from ORGDEPARTMENT where  DEPARTMENTNAME='平台集团'";
		}
		
		String strJtId = DBSql.getString(strFqrJtSql); // 集团

		List<BO> lsboFk = SDK.getBOAPI().query("BO_TJ_YC_FK_S").addQuery("BINDID=", strBindid).list();
		for (BO boFk : lsboFk) {
			String strYt = boFk.getString("FKYT_PK");
			if (UtilString.isNotEmpty(strYt)) {
				BO boZgpz = SDK.getBOAPI().query("BO_TJ_FYSPRULE").addQuery("GZ_JT=", strJtId)
						.addQuery("GZ_YTPK=", strYt).detail();
				if (boZgpz != null) {
					rtnSpr = boZgpz.getString("GZ_ZG_USER");
					break;
				}
			}
		}
		if (rtnSpr.length() <= 0) {
			rtnSpr = "admin";
		}
		return rtnSpr;
	}
}
