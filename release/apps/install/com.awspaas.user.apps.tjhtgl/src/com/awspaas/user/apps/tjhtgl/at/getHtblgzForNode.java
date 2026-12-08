package com.awspaas.user.apps.tjhtgl.at;

import java.math.BigDecimal;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

public class getHtblgzForNode extends AbstExpression {
    public String getDescription() {
        return "获取配置的合同办理审批规则并返回是否经过当前审批节点的标识";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getHtblgzForNode(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        String bindId = getParameter(s, 1);
        String strNodeId = getParameter(s, 2); //

        //BO boHtandZfSqd = SDK.getBOAPI().get("BO_EU_TJHTGLP_SPD", strBindId);
        BO boHtandZfSqd = SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").detailByBindId(bindId);
        //部门全路径
        String JBRBMNM = boHtandZfSqd.getString("JBRBMNM");
        
        System.out.println("getHtblgzForNode:"+"SELECT ITEMNO FROM (SELECT  ITEMNO from  BO_ACT_DICT_KV_ITEM  where  INSTR('"+JBRBMNM+"',CNNAME)>0 ORDER BY ORDERINDEX  DESC )WHERE ROWNUM = 1");
        //集团分类
        String strJtNo=DBSql.getString("SELECT ITEMNO FROM (SELECT  ITEMNO from  BO_ACT_DICT_KV_ITEM  where  INSTR('"+JBRBMNM+"',CNNAME)>0 ORDER BY ORDERINDEX  DESC )WHERE ROWNUM = 1");
        String strIsOrNo = "0";

      
        
        //单据分类
        String DJ_TYPE_NM = boHtandZfSqd.getString("CON_TYPE_NM");
   
        BO boRuler = SDK.getBOAPI().query("BO_TJ_HT_JTJCPZ").addQuery("DJ_TYPE_NM=", DJ_TYPE_NM).addQuery("JTFL=", strJtNo)
                .detail();
        if (boRuler == null) {
            strIsOrNo = "0";
        } else {
        	 //单据类型
        	 String strDjlx = boHtandZfSqd.getString("CON_CATEGORY");
        	 //合同金额
        	   String strSqjeSrc = "0";
             if ("0".equals(strDjlx) || "3".equals(strDjlx)) {
                 strSqjeSrc = boHtandZfSqd.getString("ZFPHJ_AMT");
             } else if ("1".equals(strDjlx) || "2".equals(strDjlx)) {
                 strSqjeSrc = boHtandZfSqd.getString("CON_AMT");
             } else {
                 strSqjeSrc = "0";
             }
             BigDecimal bdHtje = new BigDecimal(strSqjeSrc);
        
             String strJe=boRuler.getString(strNodeId);
             System.out.println("strJe:"+"__strJe:"+strJe+"_strNodeId:"+strNodeId);
        	
             if (strJe == null||strJe.isEmpty()) {
                 strIsOrNo = "0";
             } else { 
            	 
              if ("0".equals(strJe)) {
                 strIsOrNo = "0";
             } else {
                 BigDecimal bdJe = new BigDecimal(strJe);
                 System.out.println("getHtblgzForNode:"+"__bdJe:"+bdJe+"_bdHtje:"+bdHtje);
                 System.out.println("=============================================================================================================");
                 System.out.println(bdHtje.compareTo(bdJe) >= 0);
                 if (bdHtje.compareTo(bdJe) >= 0) {
                     strIsOrNo = "1";
                 }
               }
             }
        }

        return strIsOrNo;
    }

  
    
 
}
