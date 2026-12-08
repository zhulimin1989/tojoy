package com.awspaas.user.apps.tjapmgt.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

public class getMangerByRoleid extends AbstExpression {
    public String getDescription() {
        return "根据角色id找人";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public getMangerByRoleid(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
    	String strRtn="";
        String strRoleId = getParameter(s, 1);//角色ID
        String strDeptId = getParameter(s, 2);//部门ID
        //按照主职找
        String  strorg=SDK.getRuleAPI().executeAtScript("@sqlSet(SELECT USERID from ORGUSER WHERE ROLEID='"+strRoleId+"' and DEPARTMENTID='"+strDeptId+"' , )");
        //按照兼职找
        String  strorgMap=SDK.getRuleAPI().executeAtScript("@sqlSet(SELECT USERID from ORGUSERMAP WHERE ROLEID='"+strRoleId+"'and DEPARTMENTID='"+strDeptId+"', )");
        
        //对主职遍历递归
        String strorgdept=strDeptId; 
    	if(strorg==null||strorg.isEmpty()){
        	for(int i = 0;  i < 10;    i++) {
        	String	PARENTDEPARTMENTID=DBSql.getString("SELECT PARENTDEPARTMENTID  from  ORGDEPARTMENT where ID='"+strorgdept+"' ");
        		
        	    strorg=SDK.getRuleAPI().executeAtScript("@sqlSet(SELECT USERID from ORGUSER WHERE ROLEID='"+strRoleId+"' and DEPARTMENTID='"+PARENTDEPARTMENTID+"', )");
        		if(strorg!=null&&!strorg.isEmpty()){
        			break;
        		} 
        		strorgdept=PARENTDEPARTMENTID;
        	  }
        	}
    	 //对兼职职遍历递归
        String strorgMapdept=strDeptId; 

    	if(strorgMap==null||strorgMap.isEmpty()){
        	for(int i = 0;  i < 10;    i++) {
        	String	PARENTDEPARTMENTID=DBSql.getString("SELECT PARENTDEPARTMENTID  from  ORGDEPARTMENT where ID='"+strorgMapdept+"' ");
        	strorgMap=SDK.getRuleAPI().executeAtScript("@sqlSet(SELECT USERID from ORGUSERMAP WHERE ROLEID='"+strRoleId+"'and DEPARTMENTID='"+PARENTDEPARTMENTID+"', )");
        		if(strorgMap!=null&&!strorgMap.isEmpty()){
        			break;
        		} 
        		strorgMapdept=PARENTDEPARTMENTID;
        	  }
        	}
        strRtn=strorg+" "+strorgMap;
        return strRtn;
    }
}
