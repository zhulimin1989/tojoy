package com.tojoy.apps.fygl.event;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.Map;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.dw.exec.event.ideimport.DataWindowValidateImport;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;

public class RLFYExcelDataValidateEvent extends DataWindowValidateImport
{
  public String getDescription()
  {
    return "人力成本及成本费用支出通用导入校验事件";
  }

  public String getProvider() {
    return "梁雪冬";
  }

  public String getVersion() {
    return "1.0";
  }

  public BO excute(UserContext me, BO bo, String boName, Map<String, String> errorMsg, String type, Map<String, Object> extendParams) {
   
	  
	  bo.set("JBR",me.getUID());  
	  bo.set("JBRBM",me.getDepartmentModel().getName());  
	  
//	  
//	  String SKDWNM = bo.getString("SKDW");
//	    String skdwChkSql = "select COUNT(UNIFIED_CD) AS skdwcount from VIEW_TJ_SKGYS_DA where  GYSNM='" + SKDWNM + "'";
//	    int skdwcount = DBSql.getInt(skdwChkSql, "skdwcount");
//	    if (skdwcount == 0) {
//	      errorMsg.put("SKDW", "收款单位在财务中台的客商中不存在！");
//	    }
	  
//	String FKDW = bo.getString("FKDW");
//    String fkdwChkSql = "select distinct UNIFIED_CD from BO_TJ_TJFRDW_DA where  CLOSED=0 and DEPARTMENTNAME='" + FKDW + "'";
//    String UNIFIED_CD = DBSql.getString(fkdwChkSql, "UNIFIED_CD");
//    if ((UNIFIED_CD == null) || ("".equals(UNIFIED_CD))) {
//      errorMsg.put("FKDW", "付款单位在财务中台的法人单位中不存在！");
//    }
    String FKRQ = bo.getString("FKRQ");
    
    if (!isValidDate(FKRQ)) {
    	errorMsg.put("FKRQ", "付款日期格式有误！");
    }
    
    String SYX = bo.getString("SYX");
    String fkYWXdwChkSql = "select distinct ywx from BO_EU_YWXWH where   YWXFW='1' and ywx='" + SYX + "'";
    String SYX_CD = DBSql.getString(fkYWXdwChkSql, "ywx");
    if ((SYX_CD == null) || ("".equals(SYX_CD))) {
    	errorMsg.put("SYX", "业务线在业务线档案中不存在！");
    }
    
    String  FKJT = "select distinct  SSJTID from BO_EU_YWXWH  where  YWXFW='1' and ywx='" + SYX + "'";
    bo.set("FKJT",DBSql.getString(FKJT)); 
    
    String YWLX = "";
    int ytcount =0;
    
//    String YT = bo.getString("YT");
//
//      String YWLX = "select COUNT(ID) AS ytcount from BO_TJ_FKYWYT_DA  where CLOSED=0 and FKYWYT_NM='" + YT + "'";
//      int ytcount = DBSql.getInt(YWLX, "ytcount");
//      if (ytcount == 0) {
//        errorMsg.put("YT", "用途在财务中台的用途档案中不存在！");
//      }


//    if((bo.get("MXJE") == null) && ("".equals(bo.getString("MXJE")))){
//		errorMsg.put("MXJE", "明细金额不能为空！");
//	}
//    
//    BigDecimal MONEY = new BigDecimal(bo.getString("MXJE"));
//    String formattedValue = String.format("%.2f", MONEY);
//    // 如果格式化后的字符串与原始值相同，则说明原始值本身就是两位小数
//    if (formattedValue.equals(String.format("%.2f", Double.parseDouble(formattedValue)))) {
//        System.out.println("The number has exactly two decimal places.");
//    } else {
//    	 errorMsg.put("MXJE", "明细金额需要为两位小数！");
//    }
//    
//    if ((MONEY.compareTo(BigDecimal.ZERO) == 0) || (MONEY.compareTo(BigDecimal.ZERO) < 0)) {
//        errorMsg.put("MXJE", "明细金额不能为负数！");
//      }

    String YWLXSJ = bo.getString("YWLXSJ");
      YWLX = "select COUNT(ID) AS ytcount from BO_TJ_XJLLXM_DA  where  SFQY='1' and closed=0 and XL_LV3_NM='" + YWLXSJ + "'";
      ytcount = DBSql.getInt(YWLX, "ytcount");
    if (ytcount == 0||YWLXSJ.equals("品牌和营销费用")||YWLX.equals("品牌和营销费用")) {
      errorMsg.put("YWLXSJ", "业务类型三级在业务类型档案中不存在！");
    }
  
    
    String  XL_LV2_NM = "select XL_LV2_NM from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0 and XL_LV3_NM='" + YWLXSJ + "'";
    bo.set("YWLXEJ",DBSql.getString(XL_LV2_NM));  
    
    String XMMCSJ = bo.getString("XMMCSJ");
    YWLX = "select COUNT(PRJNM3) AS ytcount from VIEW_TJ_FYXM_DA  where PRJNM3='" + XMMCSJ + "'";
    ytcount = DBSql.getInt(YWLX, "ytcount");
    if (ytcount == 0) {
      errorMsg.put("XMMCSJ", "项目名称三级在项目名称档案中不存在！");
    }
    String  PRJNM2 = "select PRJNM2 from VIEW_TJ_FYXM_DA  where PRJNM3='" + XMMCSJ + "'";
    bo.set("XMMCEJ",DBSql.getString(PRJNM2)); 
    String  PRJNM1 = "select PRJNM1 from VIEW_TJ_FYXM_DA  where PRJNM3='" + XMMCSJ + "'   and  PRJNM2='"+DBSql.getString(PRJNM2)+"' ";
    bo.set("XMMCYJ",DBSql.getString(PRJNM1)); 
    bo.set("ZT","0"); 

    return bo;
  }
  
  
  public static boolean isValidDate(String dateStr) {
      DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
      try {
          LocalDate.parse(dateStr, formatter); // 尝试解析日期字符串
          return true; // 如果不抛出异常，则日期格式有效
      } catch (DateTimeParseException e) {
          return false; // 抛出异常，则日期格式无效
      }
  }
}