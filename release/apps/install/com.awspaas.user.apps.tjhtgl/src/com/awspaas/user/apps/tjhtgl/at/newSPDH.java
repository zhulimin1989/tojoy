package com.awspaas.user.apps.tjhtgl.at;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;
import com.awspaas.user.apps.tjhtgl.util.tjhtglUtil;

public class newSPDH extends AbstExpression {
    public String getDescription() {
        return "根据二合一合同bindid，判断审批单号是否重复如果重复重新生成";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public newSPDH(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
    	String strMacono="";
        String bindid = getParameter(s, 1);//bindid
        if(bindid.isEmpty()){
        	 return "bindid:"+bindid;
        }
        String count  = DBSql.getString("SELECT COUNT(*)  FROM  BO_EU_TJHTGLP_SPD  WHERE BINDID<>'"+bindid+"' AND MA_CON_NO = (SELECT MA_CON_NO FROM BO_EU_TJHTGLP_SPD WHERE BINDID='"+bindid+"') AND APPLY_TYPE='0'  ");
        String APPLY_TYPE=DBSql.getString("SELECT APPLY_TYPE from   BO_EU_TJHTGLP_SPD  where BINDID='"+bindid+"'"); 
        
        
        if(count==null||APPLY_TYPE==null||count.isEmpty()||APPLY_TYPE.isEmpty()){
        	
       	 return "";
       }
        if(!count.equals("0")&&APPLY_TYPE.equals("0")){
        	 String MA_CON_NO=DBSql.getString("SELECT MA_CON_NO from   BO_EU_TJHTGLP_SPD  where BINDID='"+bindid+"'"); 
        	 String strFdate=MA_CON_NO.substring(0,MA_CON_NO.length() - 5);
             String strDjbhCntSql = "SELECT MA_CON_NO FROM  (SELECT  MA_CON_NO from  BO_EU_TJHTGLP_SPD WHERE MA_CON_NO like '%"+ strFdate+"%'   ORDER BY MA_CON_NO DESC ) where ROWNUM=1";
             String strMaxDjbh = DBSql.getString(strDjbhCntSql);
           
                 strMaxDjbh = strMaxDjbh.substring(strMaxDjbh.length() - 5);
                 int iMaxDjbh = Integer.parseInt(strMaxDjbh);
                 String strTmpno = String.format("%05d", iMaxDjbh + 1);
                 strMacono =  strFdate + strTmpno;
            DBSql.update("UPDATE  BO_EU_TJHTGLP_SPD  set MA_CON_NO='"+strMacono+"' where BINDID='"+bindid+"'  ");
        }
        return strMacono;
    }
}
