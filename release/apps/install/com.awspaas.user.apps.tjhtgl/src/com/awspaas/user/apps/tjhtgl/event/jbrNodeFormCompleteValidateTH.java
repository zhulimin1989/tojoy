  package com.awspaas.user.apps.tjhtgl.event;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;

public class jbrNodeFormCompleteValidateTH extends InterruptListener implements InterruptListenerInterface {
    @Override
    public String getDescription() {
        return "经办人提交时进行流程表单办理前校验";
    }

    @Override
    public String getProvider() {
        return "梁雪冬";
    }

    @Override
    public String getVersion() {
        return "3.0";
    }

    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        BO boHtzb = ctx.getBO("BO_EU_TJHTGLP_SPD");
        //审核单位PK
        String REV_COMP_PK = boHtzb.getString("REV_COMP_PK");
        //获取bindId 
        String bindId = ctx.getProcessInstance().getId();
        
        
      
        
        
        //审核单位
        String REV_COMP = boHtzb.getString("REV_COMP");
        int REV_COMP_sql1=Integer.parseInt(DBSql.getString("select  count(*)  from BO_EU_TJHTGLS_QSF where bindid='"+bindId+"' and CUST_NM='"+REV_COMP+"'"));	
        if(REV_COMP_sql1<1){
	  		throw new BPMNError("请填写履约方！");
	  	}
         REV_COMP_sql1=Integer.parseInt(DBSql.getString("select  count(*)  from BO_EU_TJHTGLS_QSF where bindid='"+bindId+"'"));	
        if(REV_COMP_sql1<2){
        	throw new BPMNError("请填写履约方！");
        }
//        String strBindId = ctx.getProcessInstance().getId();
//        //经办人部门全路径 
//        String OPERATOR_DEPARTMENT = boHtzb.getString("RESP_DEPT");
//       
//        //付款单位pk
//        String dictSql = "select PAYEE_PK from BO_EU_TJHTGLS_ZFP where bindid='"+strBindId+"'";
//        List<RowMap> dictRowMaps = DBSql.getMaps(dictSql);
//        if  (dictRowMaps != null && dictRowMaps.size() > 0) {
//        for (RowMap boData : dictRowMaps) {
//        String	PAYMENT_UNIT_PK=boData.getString("PAYEE_PK");
//        String sqljy="select count(*) from BO_TJ_TJFRDW_DA  where  UNIFIED_CD='"+PAYMENT_UNIT_PK+"' "; 
//       // 6136e7c5-d76e-474f-8d50-d67e482b2a7d 7e004371-dbf1-4129-a685-140d50924720   17de9839-fb56-4b8a-adab-4620b0ceef44
//        
//        if(OPERATOR_DEPARTMENT.indexOf("6136e7c5-d76e-474f-8d50-d67e482b2a7d")>-1||OPERATOR_DEPARTMENT.indexOf("7e004371-dbf1-4129-a685-140d50924720")>-1||OPERATOR_DEPARTMENT.indexOf("17de9839-fb56-4b8a-adab-4620b0ceef44")>-1){
//        	sqljy=sqljy+" and UNIFIED_CD in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where JTNM ='企服总部' or JTNM ='平台集团'  or JTNM ='网科集团'  or JTNM ='开发集团' or JTNM ='孵化集团' )";
//    	}else{
//    		sqljy=sqljy+" and UNIFIED_CD in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where JTNM <>'企服总部' and JTNM <>'平台集团'  and JTNM <>'网科集团' and  JTNM <>'开发集团' and JTNM <>'孵化集团'  )";
//    	}
//        
//        String  sate=DBSql.getString(sqljy);
//        if(sate.equals("0")){
//        	throw new BPMNError("当前经办人无该法人单位使用权限！");	
//        }
//      }
//    } 
 
        String strHtamt = "";
        BigDecimal bdZero = new BigDecimal("0.00");
        //合同金额CON_AMT
        if (UtilString.isEmpty(boHtzb.get("CON_AMT"))) {
            strHtamt = "0";
        } else {
            strHtamt = boHtzb.getString("CON_AMT");
        }
        //单据分类
        String CON_TYPE_NM = boHtzb.getString("CON_TYPE_NM");
        //单据分类
        String JBRBMNM = boHtzb.getString("JBRBMNM");
        //申请类型
        String APPLY_TYPE = boHtzb.getString("APPLY_TYPE");
        //业务线
        String YWX = boHtzb.getString("YWX");
        
        String dictSql = "select * from BO_EU_TJHTGLS_QSF where bindid='"+bindId+"' and (JE IS NULL OR DKM IS NULL )";     
        List<RowMap> dictRowMaps = DBSql.getMaps(dictSql);
        if  (dictRowMaps != null && dictRowMaps.size() > 0) {
        	
       
            if(CON_TYPE_NM.indexOf("收款业务-锦上收入")!=-1||CON_TYPE_NM.equals("收款业务-电商收入")||CON_TYPE_NM.equals("收款业务-健康收入")||CON_TYPE_NM.equals("收款业务-康旅收入")){
            	 throw new BPMNError("金额,对款码不能为空！");
           }
            if(YWX.equals("专机运营")&&CON_TYPE_NM.equals("收款业务-通航收入")){
            	throw new BPMNError("金额,对款码不能为空！");
            }
      }
        //资金计划无合同
        String SFFHTJH = boHtzb.getString("SFFHTJH");
//        BigDecimal bdHtamt = new BigDecimal(strHtamt);
        double bdHtamt =Double.parseDouble(strHtamt);
        String type="";
        if(CON_TYPE_NM.indexOf(",")!=-1){
        	 throw new BPMNError("业务类型只能选择一个，请确认业务类型！");
        }
        
        if(CON_TYPE_NM.indexOf("付款业务")!=-1){
        	if(JBRBMNM.indexOf("企服总部")!=-1){
        		throw new BPMNError("财务中台-企服合同-付款业务已经停止使用，请转到BIP填报、审批！");
        	}
        	type="付款方";
        	
        }else if(CON_TYPE_NM.indexOf("收款合同")!=-1){
        	type="收款方";
        }else{
        	type="非资金";
        }
        //如果不是开口合同并且合同名称不为空
        if ( !UtilString.isEmpty(boHtzb.get("CON_NM"))&& CON_TYPE_NM.indexOf("保密")==-1) {
            //如果金额为0
//        	if (bdHtamt == 0) {
//                throw new BPMNError("合同金额未录入，请确认并补录合同金额！");
//            }
            String strZfphjamt = "";
            //如果支付总额为空置换为0
            if (UtilString.isEmpty(boHtzb.get("ZFPHJ_AMT"))) {
                strZfphjamt = "0";
            } else {
                strZfphjamt = boHtzb.getString("ZFPHJ_AMT");
            }
            double bdZfphjamt =Double.parseDouble(strZfphjamt);
            //当单据分类不等于收入合同资金计划时校验合同金额与支付金额
//            if (bdZfphjamt>bdHtamt&&CON_TYPE_NM.indexOf("收款业务")==-1&&CON_TYPE_NM.indexOf("开发项目类")==-1&&!SFFHTJH.equals("1")&&!APPLY_TYPE.equals("2")) {
//                throw new BPMNError("资金计划的支付总额不能超过合同金额，请确认并订正资金计划！");
//            }
        }
        
     
        
        //获取合同信息子表
        BO enterpriseBo1 = SDK.getBOAPI().query("BO_EU_TJHTGLS_QSF").bindId(bindId).detail();
        String NumenterpriseBo1=DBSql.getString("select  count(*)  from BO_EU_TJHTGLS_QSF where bindid='"+bindId+"'");
        //获取资金计划
        BO enterpriseBo2 = SDK.getBOAPI().query("BO_EU_TJHTGLS_ZFP").bindId(bindId).detail();
        BO enterpriseBo3 = SDK.getBOAPI().query("BO_EU_TJHTGLS_SKP").bindId(bindId).detail();
        //合同名称
        String CON_NM = boHtzb.getString("CON_NM");
        //合同文本
        String ORIG_FILE = boHtzb.getString("ORIG_FILE");
        
        if(ORIG_FILE.indexOf("&")!=-1||ORIG_FILE.indexOf("?")!=-1){
        	throw new BPMNError("合同附件不能包含特殊字符，请修改名称后重新上传！");
        	
        }
        System.out.println("CON_NM:"+CON_NM+CON_NM.isEmpty()+"  ORIG_FILE:"+ORIG_FILE+ORIG_FILE.isEmpty()+" enterpriseBo1:"+enterpriseBo1+" enterpriseBo2:"+enterpriseBo2+" enterpriseBo3:"+enterpriseBo3);
        if(!APPLY_TYPE.equals("2")){
//        	if(enterpriseBo3==null&&!APPLY_TYPE.equals("2")&&SFFHTJH.equals("0")){
        	if(enterpriseBo1==null||CON_NM.isEmpty()||ORIG_FILE.isEmpty()||enterpriseBo2==null){
        		if(enterpriseBo2==null&&bdHtamt == 0&&"0".equals(boHtzb.getString("IS_KAIKOU"))&&"0".equals(boHtzb.getString("SFFHTJH"))){
        	
        		}else  if((enterpriseBo2==null&&enterpriseBo3==null)&&CON_TYPE_NM.indexOf("开发项目类")==-1&&CON_TYPE_NM.indexOf("保密")==-1){
        			
//        			throw new BPMNError("资金计划未填写！");
        		}
        	}
        	if((enterpriseBo1==null||CON_NM.isEmpty()||ORIG_FILE.isEmpty())&&SFFHTJH.equals("0")){
            throw new BPMNError("合同信息未填写！");
        	}

        }
        if (!UtilString.isEmpty(boHtzb.get("CON_NM"))&&enterpriseBo1!=null&&!APPLY_TYPE.equals("2")) {
        	String hySql=DBSql.getString("select count(*)  from  BO_EU_TJHTGLS_QSF  where CUST_CODE = '"+REV_COMP_PK+"'");
//            if(hySql.equals("0")&&!APPLY_TYPE.equals("2")){
//            	 throw new BPMNError("履约方缺少业务单位！");
//            }
            
            if(type.equals("付款方")&&!APPLY_TYPE.equals("2")){
          		 String REV_COMP_sql=DBSql.getString("select  count(*)  from BO_EU_TJHTGLS_QSF where bindid='"+bindId+"' and CUST_CODE in (select PAYEE_PK from BO_EU_TJHTGLS_ZFP where  bindid='"+bindId+"')  and   F_QXDCQ97K='收款方' ");	
           	  	
            	   if(REV_COMP_sql.equals("0")&&"0".equals(boHtzb.getString("IS_KAIKOU"))&&bdHtamt == 0){
            	  	}else  if(REV_COMP_sql.equals("0")){
//            	  		throw new BPMNError("资金计划未填写对应的收付款单位。！");
            	  	}
            	   
          	   
             }
              if(!type.equals("非资金")&&!APPLY_TYPE.equals("2")){
             	   
           	   String	 REV_COMP_sql="";
           	 if(type.equals("付款方")){
           		REV_COMP_sql=DBSql.getString("select  count(*)  from BO_EU_TJHTGLS_ZFP where bindid='"+bindId+"' and PAYEE_PK in (select CUST_CODE from BO_EU_TJHTGLS_QSF where  bindid='"+bindId+"')");	
           	 }
           	 
        	 if(type.equals("收款方")){
                REV_COMP_sql=DBSql.getString("select  count(*)  from BO_EU_TJHTGLS_SKP where bindid='"+bindId+"' and PAYEE_PK in (select CUST_CODE from BO_EU_TJHTGLS_QSF where  bindid='"+bindId+"')");	
            	 }
           	   if(REV_COMP_sql.equals("0")&&"0".equals(boHtzb.getString("IS_KAIKOU"))&&bdHtamt == 0){
           	  	}else if((REV_COMP_sql.equals("0"))&&CON_TYPE_NM.indexOf("开发项目类")==-1){
//           	  		throw new BPMNError("签署方未填写对应的收付款单位。！");
           	  		
           	  	}
           	   
              }
        }
        
        System.out.println("com.awspaas.user.apps.tjhtgl.event.jbrNodeFormCompleteValidate_enterpriseBo3:"+enterpriseBo3+" CON_NM:"+CON_NM+" ORIG_FILE:"+ORIG_FILE+" NumenterpriseBo1:"+NumenterpriseBo1);
        if(enterpriseBo3!=null||!CON_NM.isEmpty()||!ORIG_FILE.isEmpty()){
        	
        	if((NumenterpriseBo1.equals("1")||NumenterpriseBo1.equals("0"))&&(SFFHTJH.equals("0"))){
            throw new BPMNError("缺少履约方！");
        	}else{
        	 String REV_COMP_sql=DBSql.getString("select  count(*)  from BO_EU_TJHTGLS_QSF where bindid='"+bindId+"' and CUST_NM='"+REV_COMP+"'");	
        	  	
        	   if(REV_COMP_sql.equals("0")&&!CON_TYPE_NM.equals("联营模板协议")&&SFFHTJH.equals("0")){
        	  		throw new BPMNError("签署方漏填业务单元单位！");
        	  	}
        	  
        	}
        }
        
 
        if (!UtilString.isEmpty(CON_NM)) {
            String strSy = CON_NM;
            String strMgzfSql = "select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0";
            List<RowMap> lsMgzf = DBSql.getMaps(strMgzfSql, new Object[]{});
            String strMgzfMsg = "";
            for (RowMap rmMgzf : lsMgzf) {
                String strMgzf = rmMgzf.getString("MINGANWZ");
                if (strSy.indexOf(strMgzf) != -1) {
                    strMgzfMsg = strMgzfMsg + strMgzf;
                    strMgzfMsg = strMgzfMsg + "、";
                }
            }
            if (strMgzfMsg.length() > 0) {
                strMgzfMsg = strMgzfMsg.substring(0, strMgzfMsg.length() - 1);
                strMgzfMsg = "合同名称字段包含“" + strMgzfMsg + "”等敏感文字，删除后再提交！";
                throw new BPMNError(strMgzfMsg);
            }
        }
        String  KEY_CLAUSES=boHtzb.getString("KEY_CLAUSES");
        if (!UtilString.isEmpty(KEY_CLAUSES)) {
        	String strSy = KEY_CLAUSES;
        	String strMgzfSql = "select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0";
        	List<RowMap> lsMgzf = DBSql.getMaps(strMgzfSql, new Object[]{});
        	String strMgzfMsg = "";
        	for (RowMap rmMgzf : lsMgzf) {
        		String strMgzf = rmMgzf.getString("MINGANWZ");
        		if (strSy.indexOf(strMgzf) != -1) {
        			strMgzfMsg = strMgzfMsg + strMgzf;
        			strMgzfMsg = strMgzfMsg + "、";
        		}
        	}
        	if (strMgzfMsg.length() > 0) {
        		strMgzfMsg = strMgzfMsg.substring(0, strMgzfMsg.length() - 1);
        		strMgzfMsg = "关键条款字段包含“" + strMgzfMsg + "”等敏感文字，删除后再提交！";
        		throw new BPMNError(strMgzfMsg);
        	}
        }
        
       dictSql = "select PAYEE_PK from BO_EU_TJHTGLS_ZFP where bindid='"+bindId+"'";
       dictRowMaps = DBSql.getMaps(dictSql);
      if  (dictRowMaps != null && dictRowMaps.size() > 0) {
      for (RowMap boData : dictRowMaps) {
    	  //付款条件
          String	FK_WHERE=boData.getString("FK_WHERE");
          
          if (!UtilString.isEmpty(FK_WHERE)) {
          	String strSy = FK_WHERE;
          	String strMgzfSql = "select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0";
          	List<RowMap> lsMgzf = DBSql.getMaps(strMgzfSql, new Object[]{});
          	String strMgzfMsg = "";
          	for (RowMap rmMgzf : lsMgzf) {
          		String strMgzf = rmMgzf.getString("MINGANWZ");
          		if (strSy.indexOf(strMgzf) != -1) {
          			strMgzfMsg = strMgzfMsg + strMgzf;
          			strMgzfMsg = strMgzfMsg + "、";
          		}
          	}
          	if (strMgzfMsg.length() > 0) {
          		strMgzfMsg = strMgzfMsg.substring(0, strMgzfMsg.length() - 1);
          		strMgzfMsg = "付款条件字段包含“" + strMgzfMsg + "”等敏感文字，删除后再提交！";
          		throw new BPMNError(strMgzfMsg);
          	}
          }
         }
      }
      String strZfphjamt = "";
      //如果支付总额为空置换为0
//      if (UtilString.isEmpty(enterpriseBo1.get("ZFPHJ_AMT"))) {
//          strZfphjamt = "0";
//      } else {
//          strZfphjamt = enterpriseBo1.getString("ZFPHJ_AMT");
//      }
      
      strZfphjamt=DBSql.getString("select  NVL(ZFPHJ_AMT , 0) from   BO_EU_TJHTGLP_SPD  where  bindid='"+bindId+"'");
      //资金计划总额
      double bdZfphjamt =Double.parseDouble(strZfphjamt);
      
      
      String OCCURRED_AMTamt = "";
      
      OCCURRED_AMTamt=DBSql.getString("select  NVL(OCCURRED_AMT , 0) from   BO_EU_TJHTGLP_SPD  where  bindid='"+bindId+"'");
//      //如果金额总额为空置换为0
//      if (UtilString.isEmpty(enterpriseBo1.get("OCCURRED_AMT"))) {
//      	OCCURRED_AMTamt = "0";
//      } else {
//      	OCCURRED_AMTamt = enterpriseBo1.getString("OCCURRED_AMT");
//      }
      //已付累计金额
      double OCCURRED_AMT =Double.parseDouble(OCCURRED_AMTamt);
      
      //可用余额=资金计划总额-已付累计金额
      double KYYE=bdZfphjamt-OCCURRED_AMT;
      DBSql.update("update BO_EU_TJHTGLP_SPD set KYYE='"+KYYE+"' where  bindid='"+bindId+"'   ");
      
        if (UtilString.isEmpty(boHtzb.get("CON_CATEGORY"))
                || UtilString.isEmpty(boHtzb.get("REV_COMP_PK"))
                || UtilString.isEmpty(boHtzb.get("REV_COMP_JC"))
                || UtilString.isEmpty(boHtzb.get("REV_COMP_JCID"))
                || UtilString.isEmpty(boHtzb.get("RESP_DEPT"))) {
            throw new BPMNError("合同和支付审批单的流程驱动用字段为空，请使用谷歌或者edge浏览器，或联系管理员确认！");
        }
  
        return true;
    }
}
