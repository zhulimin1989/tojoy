package com.tojoy.apps.fundingplan.event;

import org.apache.poi.ss.usermodel.Workbook;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExcelTransformListener;
import com.actionsoft.bpms.bpmn.engine.listener.ListenerConst;
import com.actionsoft.bpms.util.DBSql;

public class zxtbFormExcelTransform  extends ExcelTransformListener {
	@Override
	public String getDescription() {
		return "子表导入前删除子表数据防止数据重复导入";
	}

	@Override
	public String getProvider() {
		return "梁雪冬";
	}

	@Override
	public String getVersion() {
		return "1.0";
	}

	@Override
	public Workbook fixExcel(ProcessExecutionContext ctx, Workbook wb) {
		// TODO Auto-generated method stub
		  ctx.getUserContext();// 用户上下文对象
		  
		//获取bindId 
	        String bindId = ctx.getProcessInstance().getId();
		  // 时间点的常量见上表
	     String timeState = ctx.getParameterOfString(ListenerConst.FORM_EVENT_PARAM_EXCEL_TIMESTATE);// 通过该值判断当前事件所处的时间点
	     // 判断方式
	        if (ListenerConst.FORM_EXCEL_TIMESTATE_IMPORT_BEFORE.equals(timeState)) {
	            // ...
	        	
	        	System.out.println("导入前事件。。。。。。。。。。。。。。。。。。。。。。。。。。"+"DELETE FROM BO_EU_ZXJTB_Z  where bindid='"+bindId+"'");
	        	DBSql.update("DELETE FROM BO_EU_YWXTB_Z  where bindid='"+bindId+"'"); 
	        	DBSql.update("DELETE FROM BO_EU_JTTB_Z  where bindid='"+bindId+"'"); 
	        	DBSql.update("DELETE FROM BO_EU_YS_YWXTB_Z  where bindid='"+bindId+"'"); 
	        }
	        
	        if (ListenerConst.FORM_EXCEL_TIMESTATE_IMPORT_AFTER.equals(timeState)) {
	            // ...
	        	
	        	System.out.println("导入前事件。。。。。。。。。。。。。。。。。。。。。。。。。。"+ DBSql.update("update BO_EU_YWXTB_Z set  ONEM='0',TWOM='0',THREEM='0',FOURM='0',FIVEM='0',SIXM='0',SEVENM='0',EIGHTM='0',NINEM='0',TENM='0',ELEVENM='0',TWELVEM='0' where  BINDID='"+bindId+"'  "));
	        	 DBSql.update("update BO_EU_YWXTB_Z set  ONEM='0',TWOM='0',THREEM='0',FOURM='0',FIVEM='0',SIXM='0',SEVENM='0',EIGHTM='0',NINEM='0',TENM='0',ELEVENM='0',TWELVEM='0' where  BINDID='"+bindId+"'  ");
	        }
	     
	     return wb;
	}

}
