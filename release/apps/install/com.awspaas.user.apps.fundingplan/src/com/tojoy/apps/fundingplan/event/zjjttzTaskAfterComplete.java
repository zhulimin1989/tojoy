package com.tojoy.apps.fundingplan.event;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.tojoy.apps.fundingplan.util.publicBaseUtil;

public class zjjttzTaskAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "资金计划调整任务结束后回写数据";
    }

    @Override
    public String getProvider() {
        return "梁雪冬";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    public void execute(ProcessExecutionContext ctx) throws Exception {
        
//    	BO boHtzb = ctx.getBO("BO_EU_ZJTZ_M");
//    	//获取bindId 
//        String bindId = ctx.getProcessInstance().getId();
//        //所属月份
//        String SSYF=boHtzb.getString("SSYF");
//        //所属集团
//        String SSJT=boHtzb.getString("SSJT");
//        //提报中心
//        String TBZX=boHtzb.getString("TBZX");
//        //关联中心级提报流程
//        String zxbindid=DBSql.getString("select bindid from   BO_EU_ZXJTB_M  where  SSYF like '"+SSYF.substring(0,SSYF.length() - 3)+"%' and TBZX='"+TBZX+"'");
//        
//        //关联集团级提报流程
//        String jtbindid=DBSql.getString("select bindid from   BO_EU_JTTB_M  where  SSYF like '"+SSYF.substring(0,SSYF.length() - 3)+"%' and SSJT='"+SSJT+"'");
//        
//        String dictSql = "select * from BO_EU_ZJTZ_Z where bindid='"+bindId+"'";
//        List<RowMap> dictRowMaps = DBSql.getMaps(dictSql);
//        if  (dictRowMaps != null && dictRowMaps.size() > 0) {
//        for (RowMap boData : dictRowMaps) {
//        	//调整业务类型
//        	String YWLX=boData.getString("YWLX");
//        	//立项
//        	String LX=boData.getString("LX");
//        	
//        	String Cname="";
//        	if(LX.equals("1")){
//        		//新立项
//        		Cname="SSYLX";
//        	}else{
//        		//已立项
//        		Cname="SSYYLX";
//        	}
//        	if(YWLX.equals("财产租赁个人所得税")){
//        		YWLX="商品采购成本";
//        	}
//        	if(YWLX.equals("以前年度工资")||YWLX.equals("工资个人所得税")){
//        		YWLX="本年工资";
//        	}
//        	if(YWLX.equals("工伤保险")||YWLX.equals("其他社保")||YWLX.equals("商业保险")||YWLX.equals("生育保险")||YWLX.equals("失业保险")||YWLX.equals("养老保险")||YWLX.equals("医疗保险")){
//        		YWLX="社会保险";
//        	}
//        	if(YWLX.equals("国际管理劳务个人所得税")){
//        		YWLX="国际管理劳务";
//        	}
//        	if(YWLX.equals("项目合作劳务费")){
//        		YWLX="项目合作劳务费个人所得税";
//        	}
//        	if(YWLX.equals("会议劳务个人所得税")){
//        		YWLX="会议费支出";
//        	}
//        	if(YWLX.equals("渠道合作劳务费个人所得税")){
//        		YWLX="渠道合作劳务费";
//        	}
//        	if(YWLX.equals("利息支出个人所得税")){
//        		YWLX="筹资利息";
//        	}
//        	if(YWLX.equals("外聘劳务个人所得税")||YWLX.equals("国内管理劳务个人所得税")){
//        		YWLX="国内管理劳务";
//        	}
//        	if(YWLX.equals("股东分红个人所得税")||YWLX.equals("股权转让个人所得税")){
//        		YWLX="股利支出";
//        	}
//        	double ZBMC=DBSql.getDouble("select NVL("+Cname+", 0) from  BO_EU_ZXJTB_Z where ZBMC='"+YWLX+"'  and bindid ='"+zxbindid+"'", Cname);
//        	double SQJE=Double.parseDouble(boData.getString("SQJE"));
//        	double sumZBMC=0;
//        	if(SQJE>0){
//        		sumZBMC=ZBMC+SQJE;
//        	}else{
//        		sumZBMC += ZBMC;
//        	}
//        	
//        	DBSql.update("update  BO_EU_ZXJTB_Z  set  "+Cname+"='"+sumZBMC+"' where ZBMC='"+YWLX+"'  and bindid ='"+zxbindid+"'");
//        	DBSql.update("update  BO_EU_JTTB_Z  set  "+Cname+"='"+sumZBMC+"' where ZBMC='"+YWLX+"'  and bindid ='"+jtbindid+"'");
//        }
//      }
//        
//        
//        publicBaseUtil.saveAfterZX(bindId,SSYF);
//        publicBaseUtil.saveAfterJT(bindId,SSYF);
//        
    }
}
