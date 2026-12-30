package com.awspaas.user.apps.tjapmgt.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;

public class getMangerByDeptid extends AbstExpression {

    public String getDescription() {
        return "根据部门id找部门管理者";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public getMangerByDeptid(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
    	String strRtn="";
        String strUserId = getParameter(s, 1);//部门ID
        String level = getParameter(s, 2);//向上寻找的层级（0 为一直往上找）
        String uid = getParameter(s, 3);// 需要查找的人员
        
        	strRtn=DBSql.getString("SELECT REPORTTO from ORGUSER WHERE  USERID='"+uid+"'");
        	//没有配置直属上级  准备组织机构循序找主管
        	if(strRtn==null||strRtn.isEmpty()){
        		strRtn=DBSql.getString("SELECT USERID from ORGUSER WHERE  DEPARTMENTID='"+strUserId+"' AND  ISMANAGER='1'");
        	} 
        	
        	int j=0; 
        	//当前部门没有找到 开始循环查询
        	if(level.equals("0")){
        		j=10;
        	}else{
        		j=Integer.parseInt(level);
        	}
        	if(strRtn==null||strRtn.isEmpty()){
        	for(int i = 0;  i < j;    i++) {
        		strUserId=DBSql.getString("SELECT PARENTDEPARTMENTID  from  ORGDEPARTMENT where ID='"+strUserId+"' ");
        		if(strUserId.equals("0")){
        			break;
        		}
        		strRtn=DBSql.getString("SELECT USERID from ORGUSER WHERE  DEPARTMENTID='"+strUserId+"' AND  ISMANAGER='1'");
        		if(strRtn!=null&&!strRtn.isEmpty()){
        			break;
        		} 
        	  }
        	}
        

        return strRtn;
    }
}
