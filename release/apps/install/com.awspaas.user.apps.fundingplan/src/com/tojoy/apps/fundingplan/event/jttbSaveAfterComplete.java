package com.tojoy.apps.fundingplan.event;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fundingplan.util.publicBaseUtil;

public class jttbSaveAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "集团资金计算表单中数据";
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
    	//获取bindId 
        String bindId = ctx.getProcessInstance().getId();
//        //所属月份
//        String SSYF=DBSql.getString("select  SSYF from  BO_EU_JTTB_M where  bindid='"+bindId+"'");
//        
//        DBSql.update("DELETE FROM BO_EU_JTTB_Z  where   BM='"+0+"'");        
//
//        
//        Calendar cal = Calendar.getInstance();  // 获取当前时间的Calendar实例
//        int year = cal.get(Calendar.YEAR);  // 获取年份
//        System.out.println("当前年份：" + year);
//        String WLYY=  mounthP(year+"-"+SSYF);
//        String WLLY=  mounthP(WLYY);
//        String WLSY=  mounthP(WLLY);
//        String WLSIY=  mounthP(WLSY);
//        String WLWY=  mounthP(WLSIY);
//        String WLLIY=  mounthP(WLWY);
//        String WLQY=  mounthP(WLLIY);
//        String WLBY=  mounthP(WLQY);
//        String WLJY=  mounthP(WLBY);
//        String WLTENY=  mounthP(WLJY);
//        String WLSYY=  mounthP(WLTENY);
//        String WLSEY=  mounthP(WLSYY);
//        
//        BO boHtqsf = new BO();
//        boHtqsf.set("BM", "0");
////        boHtqsf.set("SSYZX", SSYF+"月份执行数");
////        boHtqsf.set("SSYHJ", SSYF+"月份合计");
////        boHtqsf.set("SSYLX", SSYF+"月份新立项");
////        boHtqsf.set("SSYYLX", SSYF+"月份已立项");
////        boHtqsf.set("SSYZJ", SSYF+"月份资金计划外");
//        boHtqsf.set("SSYSM", SSYF+"月份编制说明 ");
//        boHtqsf.set("WLYY", WLYY);
//        boHtqsf.set("WLLY", WLLY);
//        boHtqsf.set("WLSY", WLSY);
//        boHtqsf.set("WLSIY", WLSIY);
//        boHtqsf.set("WLWY", WLWY);
//        boHtqsf.set("WLLIY", WLLIY);
//        boHtqsf.set("WLQY", WLQY);
//        boHtqsf.set("WLBY", WLBY);
//        boHtqsf.set("WLJY", WLJY);
//        boHtqsf.set("WLTENY", WLTENY);
//        boHtqsf.set("WLSYY", WLSYY);
//        boHtqsf.set("WLSEY", WLSEY);
//       
//        boHtqsf.set("WLSYSM", "未来三个月 ");
//        boHtqsf.set("WLSYSM", "未来半年 ");
//        boHtqsf.set("WLSYSM", "未来一年 ");
//        boHtqsf.set("WLSYSM", "未来三个月编制说明 ");
//       
//
//        //采购成本
//        //采购成本本月执行数
//       // String D74ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        String D74ZX="0";
//        //采购成本本月合计
//        String D74HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        //采购成本本月新立项
//        String D74XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        //采购成本本月已立项
//        String D74YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        //采购成本本月资金计划外
//        String D74ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        
//        //未来一个月
//        String D74WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        //未来两个月
//        String D74WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        //未来三个月
//        String D74WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        //未来四个月
//        String D74WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        //未来五个月
//        String D74WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        //未来六个月
//        String D74WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        //未来七个月
//        String D74WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        //未来八个月
//        String D74WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        //未来九个月
//        String D74WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        //未来十个月
//        String D74WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        //未来十一个月
//        String D74WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        //未来十二个月
//        String D74WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D74ZX+"',SSYHJ='"+D74HJ+"',SSYLX='"+D74XLX+"',SSYYLX='"+D74YLX+"',SSYZJ='"+D74ZJW+"',WLYY='"+D74WLYYS+"',WLLY='"+D74WLLYS+"',WLSY='"+D74WLSYS+"',WLSIY='"+D74WLSIYS+"',WLWY='"+D74WLWYS+"',WLLIY='"+D74WLLIYS+"',WLQY='"+D74WLQYS+"',WLBY='"+D74WLBYS+"',WLJY='"+D74WLJYS+"',WLTENY='"+D74WLTENYS+"',WLSYY='"+D74WLSYYS+"',WLSEY='"+D74WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.1','2.1.1','2.1.1.1') ");
//        
//        String D74WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        String D74WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        String D74WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.1.1.1.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D74WLSGY+"',WLYJDSM='"+D74WLYJDSM+"',WLYNSM='"+D74WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.1','2.1.1','2.1.1.1') ");
//        
//        //销售税金
//        //销售税金本月执行数
//        //String D82ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        String D82ZX="0";
//        //销售税金本月合计
//        String D82HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        //销售税金本月新立项
//        String D82XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        //销售税金本月已立项
//        String D82YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        //销售税金本月资金计划外
//        String D82ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        
//        //未来一个月
//        String D82WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        //未来两个月
//        String D82WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        //未来三个月
//        String D82WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        //未来四个月
//        String D82WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        //未来五个月
//        String D82WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        //未来六个月
//        String D82WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        //未来七个月
//        String D82WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        //未来八个月
//        String D82WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        //未来九个月
//        String D82WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        //未来十个月
//        String D82WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        //未来十一个月
//        String D82WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        //未来十二个月
//        String D82WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D82ZX+"',SSYHJ='"+D82HJ+"',SSYLX='"+D82XLX+"',SSYYLX='"+D82YLX+"',SSYZJ='"+D82ZJW+"',WLYY='"+D82WLYYS+"',WLLY='"+D82WLLYS+"',WLSY='"+D82WLSYS+"',WLSIY='"+D82WLSIYS+"',WLWY='"+D82WLWYS+"',WLLIY='"+D82WLLIYS+"',WLQY='"+D82WLQYS+"',WLBY='"+D82WLBYS+"',WLJY='"+D82WLJYS+"',WLTENY='"+D82WLTENYS+"',WLSYY='"+D82WLSYYS+"',WLSEY='"+D82WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.2') ");
//        
//        String D82WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        String D82WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        String D82WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.2.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D82WLSGY+"',WLYJDSM='"+D82WLYJDSM+"',WLYNSM='"+D82WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.2') ");
//        
//        //本年工资
//        //本年工资本月执行数
//       // String D89_ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//         String D89_ZX="0";
//        //本年工资本月合计
//        String D89_HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        //本年工资本月新立项
//        String D89_LX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        //本年工资本月已立项
//        String D89_YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        //本年工资本月资金计划外
//        String D89_ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D89_ZX+"',SSYHJ='"+D89_HJ+"',SSYLX='"+D89_LX+"',SSYYLX='"+D89_YLX+"',SSYZJ='"+D89_ZJW+"' where  BINDID='"+bindId+"' and BM in ('2.3.1.1') ");
//        
//        //本年工资
//        //本年工资本月执行数
//        //String D89ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        String D89ZX="0";
//        //本年工资本月合计
//        String D89HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        //本年工资本月新立项
//        String D89XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        //本年工资本月已立项
//        String D89YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        //本年工资本月资金计划外
//        String D89ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        
//        //未来一个月
//        String D89WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        //未来两个月
//        String D89WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        //未来三个月
//        String D89WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        //未来四个月
//        String D89WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        //未来五个月
//        String D89WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        //未来六个月
//        String D89WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        //未来七个月
//        String D89WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        //未来八个月
//        String D89WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        //未来九个月
//        String D89WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        //未来十个月
//        String D89WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        //未来十一个月
//        String D89WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        //未来十二个月
//        String D89WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D89ZX+"',SSYHJ='"+D89HJ+"',SSYLX='"+D89XLX+"',SSYYLX='"+D89YLX+"',SSYZJ='"+D89ZJW+"',WLYY='"+D89WLYYS+"',WLLY='"+D89WLLYS+"',WLSY='"+D89WLSYS+"',WLSIY='"+D89WLSIYS+"',WLWY='"+D89WLWYS+"',WLLIY='"+D89WLLIYS+"',WLQY='"+D89WLQYS+"',WLBY='"+D89WLBYS+"',WLJY='"+D89WLJYS+"',WLTENY='"+D89WLTENYS+"',WLSYY='"+D89WLSYYS+"',WLSEY='"+D89WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.1.1') ");
//        
//        String D89WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        String D89WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        String D89WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.1.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D89WLSGY+"',WLYJDSM='"+D89WLYJDSM+"',WLYNSM='"+D89WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.1.1') ");
//         
//        //职工福利
//        //职工福利本月执行数
//        //String D99ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        String D99ZX="0";
//        //职工福利本月合计
//        String D99HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        //职工福利本月新立项
//        String D99XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        //职工福利本月已立项
//        String D99YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        //职工福利本月资金计划外
//        String D99ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        
//        //未来一个月
//        String D99WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        //未来两个月
//        String D99WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        //未来三个月
//        String D99WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        //未来四个月
//        String D99WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        //未来五个月
//        String D99WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        //未来六个月
//        String D99WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        //未来七个月
//        String D99WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        //未来八个月
//        String D99WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        //未来九个月
//        String D99WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        //未来十个月
//        String D99WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        //未来十一个月
//        String D99WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        //未来十二个月
//        String D99WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D99ZX+"',SSYHJ='"+D99HJ+"',SSYLX='"+D99XLX+"',SSYYLX='"+D99YLX+"',SSYZJ='"+D99ZJW+"',WLYY='"+D99WLYYS+"',WLLY='"+D99WLLYS+"',WLSY='"+D99WLSYS+"',WLSIY='"+D99WLSIYS+"',WLWY='"+D99WLWYS+"',WLLIY='"+D99WLLIYS+"',WLQY='"+D99WLQYS+"',WLBY='"+D99WLBYS+"',WLJY='"+D99WLJYS+"',WLTENY='"+D99WLTENYS+"',WLSYY='"+D99WLSYYS+"',WLSEY='"+D99WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.1.3') ");
//        
//        String D99WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        String D99WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        String D99WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.3.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D99WLSGY+"',WLYJDSM='"+D99WLYJDSM+"',WLYNSM='"+D99WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.1.3') ");
//        
//        //招聘解聘费
//        //招聘解聘费本月执行数
//        //String D110ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        String D110ZX="0";
//        //招聘解聘费本月合计
//        String D110HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        //招聘解聘费本月新立项
//        String D110XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        //招聘解聘费本月已立项
//        String D110YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        //招聘解聘费本月资金计划外
//        String D110ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        
//        //未来一个月
//        String D110WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        //未来两个月
//        String D110WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        //未来三个月
//        String D110WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        //未来四个月
//        String D110WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        //未来五个月
//        String D110WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        //未来六个月
//        String D110WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        //未来七个月
//        String D110WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        //未来八个月
//        String D110WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        //未来九个月
//        String D110WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        //未来十个月
//        String D110WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        //未来十一个月
//        String D110WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        //未来十二个月
//        String D110WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D110ZX+"',SSYHJ='"+D110HJ+"',SSYLX='"+D110XLX+"',SSYYLX='"+D110YLX+"',SSYZJ='"+D110ZJW+"',WLYY='"+D110WLYYS+"',WLLY='"+D110WLLYS+"',WLSY='"+D110WLSYS+"',WLSIY='"+D110WLSIYS+"',WLWY='"+D110WLWYS+"',WLLIY='"+D110WLLIYS+"',WLQY='"+D110WLQYS+"',WLBY='"+D110WLBYS+"',WLJY='"+D110WLJYS+"',WLTENY='"+D110WLTENYS+"',WLSYY='"+D110WLSYYS+"',WLSEY='"+D110WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.1.4') ");
//        
//        String D110WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        String D110WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        String D110WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.4.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D110WLSGY+"',WLYJDSM='"+D110WLYJDSM+"',WLYNSM='"+D110WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.1.4') ");
//        
//        //项目合作费
//        //项目合作费本月执行数
//        //String D115ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        String D115ZX="0";
//        //项目合作费本月合计
//        String D115HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        //项目合作费本月新立项
//        String D115XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        //项目合作费本月已立项
//        String D115YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        //项目合作费本月资金计划外
//        String D115ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        
//        //未来一个月
//        String D115WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        //未来两个月
//        String D115WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        //未来三个月
//        String D115WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        //未来四个月
//        String D115WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        //未来五个月
//        String D115WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        //未来六个月
//        String D115WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        //未来七个月
//        String D115WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        //未来八个月
//        String D115WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        //未来九个月
//        String D115WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        //未来十个月
//        String D115WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        //未来十一个月
//        String D115WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        //未来十二个月
//        String D115WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D115ZX+"',SSYHJ='"+D115HJ+"',SSYLX='"+D115XLX+"',SSYYLX='"+D115YLX+"',SSYZJ='"+D115ZJW+"',WLYY='"+D115WLYYS+"',WLLY='"+D115WLLYS+"',WLSY='"+D115WLSYS+"',WLSIY='"+D115WLSIYS+"',WLWY='"+D115WLWYS+"',WLLIY='"+D115WLLIYS+"',WLQY='"+D115WLQYS+"',WLBY='"+D115WLBYS+"',WLJY='"+D115WLJYS+"',WLTENY='"+D115WLTENYS+"',WLSYY='"+D115WLSYYS+"',WLSEY='"+D115WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.1.5') ");
//        
//        String D115WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        String D115WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        String D115WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.5.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D115WLSGY+"',WLYJDSM='"+D115WLYJDSM+"',WLYNSM='"+D115WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.1.5') ");
//        
//        //劳务费
//        //劳务费本月执行数
//        //String D96ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        String D96ZX="0";
//        //劳务费本月合计
//        String D96HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        //劳务费本月新立项
//        String D96XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        //劳务费本月已立项
//        String D96YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        //劳务费本月资金计划外
//        String D96ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        
//        //未来一个月
//        String D96WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        //未来两个月
//        String D96WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        //未来三个月
//        String D96WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        //未来四个月
//        String D96WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        //未来五个月
//        String D96WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        //未来六个月
//        String D96WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        //未来七个月
//        String D96WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        //未来八个月
//        String D96WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        //未来九个月
//        String D96WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        //未来十个月
//        String D96WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        //未来十一个月
//        String D96WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        //未来十二个月
//        String D96WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D96ZX+"',SSYHJ='"+D96HJ+"',SSYLX='"+D96XLX+"',SSYYLX='"+D96YLX+"',SSYZJ='"+D96ZJW+"',WLYY='"+D96WLYYS+"',WLLY='"+D96WLLYS+"',WLSY='"+D96WLSYS+"',WLSIY='"+D96WLSIYS+"',WLWY='"+D96WLWYS+"',WLLIY='"+D96WLLIYS+"',WLQY='"+D96WLQYS+"',WLBY='"+D96WLBYS+"',WLJY='"+D96WLJYS+"',WLTENY='"+D96WLTENYS+"',WLSYY='"+D96WLSYYS+"',WLSEY='"+D96WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.1.2') ");
//        
//        String D96WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        String D96WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        String D96WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.1.2.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D96WLSGY+"',WLYJDSM='"+D96WLYJDSM+"',WLYNSM='"+D96WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.1.2') ");
//        
//        
//        //广告宣传
//        //广告宣传本月执行数
//       // String D121ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        String D121ZX="0";
//        //广告宣传本月合计
//        String D121HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        //广告宣传本月新立项
//        String D121XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        //广告宣传本月已立项
//        String D121YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        //广告宣传本月资金计划外
//        String D121ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        
//        //未来一个月
//        String D121WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        //未来两个月
//        String D121WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        //未来三个月
//        String D121WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        //未来四个月
//        String D121WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        //未来五个月
//        String D121WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        //未来六个月
//        String D121WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        //未来七个月
//        String D121WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        //未来八个月
//        String D121WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        //未来九个月
//        String D121WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        //未来十个月
//        String D121WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        //未来十一个月
//        String D121WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        //未来十二个月
//        String D121WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D121ZX+"',SSYHJ='"+D121HJ+"',SSYLX='"+D121XLX+"',SSYYLX='"+D121YLX+"',SSYZJ='"+D121ZJW+"',WLYY='"+D121WLYYS+"',WLLY='"+D121WLLYS+"',WLSY='"+D121WLSYS+"',WLSIY='"+D121WLSIYS+"',WLWY='"+D121WLWYS+"',WLLIY='"+D121WLLIYS+"',WLQY='"+D121WLQYS+"',WLBY='"+D121WLBYS+"',WLJY='"+D121WLJYS+"',WLTENY='"+D121WLTENYS+"',WLSYY='"+D121WLSYYS+"',WLSEY='"+D121WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.2.2.1') ");
//        
//        String D121WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        String D121WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        String D121WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.1.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D121WLSGY+"',WLYJDSM='"+D121WLYJDSM+"',WLYNSM='"+D121WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.2.2.1') ");
//        
//        
//        //品牌建设费
//        //品牌建设费本月执行数
//       // String D123ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        String D123ZX="0";
//        //品牌建设费本月合计
//        String D123HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        //品牌建设费本月新立项
//        String D123XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        //品牌建设费本月已立项
//        String D123YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        //品牌建设费本月资金计划外
//        String D123ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        
//        //未来一个月
//        String D123WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        //未来两个月
//        String D123WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        //未来三个月
//        String D123WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        //未来四个月
//        String D123WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        //未来五个月
//        String D123WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        //未来六个月
//        String D123WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        //未来七个月
//        String D123WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        //未来八个月
//        String D123WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        //未来九个月
//        String D123WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        //未来十个月
//        String D123WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        //未来十一个月
//        String D123WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        //未来十二个月
//        String D123WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D123ZX+"',SSYHJ='"+D123HJ+"',SSYLX='"+D123XLX+"',SSYYLX='"+D123YLX+"',SSYZJ='"+D123ZJW+"',WLYY='"+D123WLYYS+"',WLLY='"+D123WLLYS+"',WLSY='"+D123WLSYS+"',WLSIY='"+D123WLSIYS+"',WLWY='"+D123WLWYS+"',WLLIY='"+D123WLLIYS+"',WLQY='"+D123WLQYS+"',WLBY='"+D123WLBYS+"',WLJY='"+D123WLJYS+"',WLTENY='"+D123WLTENYS+"',WLSYY='"+D123WLSYYS+"',WLSEY='"+D123WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.2.2.2') ");
//        
//        String D123WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        String D123WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        String D123WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.2.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D123WLSGY+"',WLYJDSM='"+D123WLYJDSM+"',WLYNSM='"+D123WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.2.2.2') ");
//        
//        
//        //渠道合作费
//        //渠道合作费本月执行数
//        //String D128ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        String D128ZX="0";
//        //渠道合作费本月合计
//        String D128HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        //渠道合作费本月新立项
//        String D128XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        //渠道合作费本月已立项
//        String D128YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        //渠道合作费本月资金计划外
//        String D128ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        
//        //未来一个月
//        String D128WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        //未来两个月
//        String D128WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        //未来三个月
//        String D128WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        //未来四个月
//        String D128WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        //未来五个月
//        String D128WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        //未来六个月
//        String D128WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        //未来七个月
//        String D128WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        //未来八个月
//        String D128WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        //未来九个月
//        String D128WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        //未来十个月
//        String D128WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        //未来十一个月
//        String D128WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        //未来十二个月
//        String D128WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D128ZX+"',SSYHJ='"+D128HJ+"',SSYLX='"+D128XLX+"',SSYYLX='"+D128YLX+"',SSYZJ='"+D128ZJW+"',WLYY='"+D128WLYYS+"',WLLY='"+D128WLLYS+"',WLSY='"+D128WLSYS+"',WLSIY='"+D128WLSIYS+"',WLWY='"+D128WLWYS+"',WLLIY='"+D128WLLIYS+"',WLQY='"+D128WLQYS+"',WLBY='"+D128WLBYS+"',WLJY='"+D128WLJYS+"',WLTENY='"+D128WLTENYS+"',WLSYY='"+D128WLSYYS+"',WLSEY='"+D128WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.2.2.3') ");
//        
//        String D128WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        String D128WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        String D128WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.3.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D128WLSGY+"',WLYJDSM='"+D128WLYJDSM+"',WLYNSM='"+D128WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.2.2.3') ");
//        
//        
//        //市场营销费
//        //市场营销费本月执行数
//        //String D131ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        String D131ZX="0";
//        //市场营销费本月合计
//        String D131HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        //市场营销费本月新立项
//        String D131XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        //市场营销费本月已立项
//        String D131YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        //市场营销费本月资金计划外
//        String D131ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        
//        //未来一个月
//        String D131WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        //未来两个月
//        String D131WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        //未来三个月
//        String D131WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        //未来四个月
//        String D131WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        //未来五个月
//        String D131WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        //未来六个月
//        String D131WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        //未来七个月
//        String D131WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        //未来八个月
//        String D131WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        //未来九个月
//        String D131WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        //未来十个月
//        String D131WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        //未来十一个月
//        String D131WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        //未来十二个月
//        String D131WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D131ZX+"',SSYHJ='"+D131HJ+"',SSYLX='"+D131XLX+"',SSYYLX='"+D131YLX+"',SSYZJ='"+D131ZJW+"',WLYY='"+D131WLYYS+"',WLLY='"+D131WLLYS+"',WLSY='"+D131WLSYS+"',WLSIY='"+D131WLSIYS+"',WLWY='"+D131WLWYS+"',WLLIY='"+D131WLLIYS+"',WLQY='"+D131WLQYS+"',WLBY='"+D131WLBYS+"',WLJY='"+D131WLJYS+"',WLTENY='"+D131WLTENYS+"',WLSYY='"+D131WLSYYS+"',WLSEY='"+D131WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.2.2.4') ");
//        
//        String D131WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        String D131WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        String D131WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.4.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D131WLSGY+"',WLYJDSM='"+D131WLYJDSM+"',WLYNSM='"+D131WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.2.2.4') ");
//        
//        
//        //协会会费
//        //协会会费本月执行数
//        //String D148ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        String D148ZX="0";
//        //协会会费本月合计
//        String D148HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        //协会会费本月新立项
//        String D148XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        //协会会费本月已立项
//        String D148YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        //协会会费本月资金计划外
//        String D148ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        
//        //未来一个月
//        String D148WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        //未来两个月
//        String D148WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        //未来三个月
//        String D148WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        //未来四个月
//        String D148WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        //未来五个月
//        String D148WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        //未来六个月
//        String D148WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        //未来七个月
//        String D148WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        //未来八个月
//        String D148WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        //未来九个月
//        String D148WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        //未来十个月
//        String D148WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        //未来十一个月
//        String D148WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        //未来十二个月
//        String D148WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D148ZX+"',SSYHJ='"+D148HJ+"',SSYLX='"+D148XLX+"',SSYYLX='"+D148YLX+"',SSYZJ='"+D148ZJW+"',WLYY='"+D148WLYYS+"',WLLY='"+D148WLLYS+"',WLSY='"+D148WLSYS+"',WLSIY='"+D148WLSIYS+"',WLWY='"+D148WLWYS+"',WLLIY='"+D148WLLIYS+"',WLQY='"+D148WLQYS+"',WLBY='"+D148WLBYS+"',WLJY='"+D148WLJYS+"',WLTENY='"+D148WLTENYS+"',WLSYY='"+D148WLSYYS+"',WLSEY='"+D148WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.2.2.5') ");
//        
//        String D148WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        String D148WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        String D148WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.2.5.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D148WLSGY+"',WLYJDSM='"+D148WLYJDSM+"',WLYNSM='"+D148WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.2.2.5') ");
//          
//        
//        //商品销售费用
//        //商品销售费用本月执行数
//        //String D150ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        String D150ZX="0";
//        //商品销售费用本月合计
//        String D150HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        //商品销售费用本月新立项
//        String D150XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        //商品销售费用本月已立项
//        String D150YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        //商品销售费用本月资金计划外
//        String D150ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        
//        //未来一个月
//        String D150WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        //未来两个月
//        String D150WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        //未来三个月
//        String D150WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        //未来四个月
//        String D150WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        //未来五个月
//        String D150WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        //未来六个月
//        String D150WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        //未来七个月
//        String D150WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        //未来八个月
//        String D150WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        //未来九个月
//        String D150WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        //未来十个月
//        String D150WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        //未来十一个月
//        String D150WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        //未来十二个月
//        String D150WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D150ZX+"',SSYHJ='"+D150HJ+"',SSYLX='"+D150XLX+"',SSYYLX='"+D150YLX+"',SSYZJ='"+D150ZJW+"',WLYY='"+D150WLYYS+"',WLLY='"+D150WLLYS+"',WLSY='"+D150WLSYS+"',WLSIY='"+D150WLSIYS+"',WLWY='"+D150WLWYS+"',WLLIY='"+D150WLLIYS+"',WLQY='"+D150WLQYS+"',WLBY='"+D150WLBYS+"',WLJY='"+D150WLJYS+"',WLTENY='"+D150WLTENYS+"',WLSYY='"+D150WLSYYS+"',WLSEY='"+D150WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.2.3') ");
//        
//        String D150WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        String D150WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        String D150WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.2.3.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D150WLSGY+"',WLYJDSM='"+D150WLYJDSM+"',WLYNSM='"+D150WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.2.3') ");
//        
//        
//        //办公场地费
//        //办公场地费本月执行数
//       //String D163ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        String D163ZX="0";
//        //办公场地费本月合计
//        String D163HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        //办公场地费本月新立项
//        String D163XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        //办公场地费本月已立项
//        String D163YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        //办公场地费本月资金计划外
//        String D163ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        
//        //未来一个月
//        String D163WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        //未来两个月
//        String D163WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        //未来三个月
//        String D163WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        //未来四个月
//        String D163WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        //未来五个月
//        String D163WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        //未来六个月
//        String D163WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        //未来七个月
//        String D163WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        //未来八个月
//        String D163WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        //未来九个月
//        String D163WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        //未来十个月
//        String D163WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        //未来十一个月
//        String D163WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        //未来十二个月
//        String D163WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D163ZX+"',SSYHJ='"+D163HJ+"',SSYLX='"+D163XLX+"',SSYYLX='"+D163YLX+"',SSYZJ='"+D163ZJW+"',WLYY='"+D163WLYYS+"',WLLY='"+D163WLLYS+"',WLSY='"+D163WLSYS+"',WLSIY='"+D163WLSIYS+"',WLWY='"+D163WLWYS+"',WLLIY='"+D163WLLIYS+"',WLQY='"+D163WLQYS+"',WLBY='"+D163WLBYS+"',WLJY='"+D163WLJYS+"',WLTENY='"+D163WLTENYS+"',WLSYY='"+D163WLSYYS+"',WLSEY='"+D163WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.1.1') ");
//        
//        String D163WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        String D163WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        String D163WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.1.1.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D163WLSGY+"',WLYJDSM='"+D163WLYJDSM+"',WLYNSM='"+D163WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.1.1','2.3.3.1') ");
//        
//        
//        //捐赠类支出
//        //捐赠类支出本月执行数
//        //String D179ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        String D179ZX="0";
//        //捐赠类支出本月合计
//        String D179HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        //捐赠类支出本月新立项
//        String D179XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        //捐赠类支出本月已立项
//        String D179YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        //捐赠类支出本月资金计划外
//        String D179ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        
//        //未来一个月
//        String D179WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        //未来两个月
//        String D179WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        //未来三个月
//        String D179WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        //未来四个月
//        String D179WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        //未来五个月
//        String D179WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        //未来六个月
//        String D179WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        //未来七个月
//        String D179WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        //未来八个月
//        String D179WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        //未来九个月
//        String D179WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        //未来十个月
//        String D179WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        //未来十一个月
//        String D179WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        //未来十二个月
//        String D179WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D179ZX+"',SSYHJ='"+D179HJ+"',SSYLX='"+D179XLX+"',SSYYLX='"+D179YLX+"',SSYZJ='"+D179ZJW+"',WLYY='"+D179WLYYS+"',WLLY='"+D179WLLYS+"',WLSY='"+D179WLSYS+"',WLSIY='"+D179WLSIYS+"',WLWY='"+D179WLWYS+"',WLLIY='"+D179WLLIYS+"',WLQY='"+D179WLQYS+"',WLBY='"+D179WLBYS+"',WLJY='"+D179WLJYS+"',WLTENY='"+D179WLTENYS+"',WLSYY='"+D179WLSYYS+"',WLSEY='"+D179WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.2.1','2.3.3.2') ");
//        
//        String D179WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        String D179WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        String D179WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.2.1.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D179WLSGY+"',WLYJDSM='"+D179WLYJDSM+"',WLYNSM='"+D179WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.2.1','2.3.3.2') ");
//        
//        
//        //互联网运营费用
//        //互联网运营费用本月执行数
//        //String D187ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        String D187ZX="0";
//        //互联网运营费用本月合计
//        String D187HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        //互联网运营费用本月新立项
//        String D187XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        //互联网运营费用本月已立项
//        String D187YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        //互联网运营费用本月资金计划外
//        String D187ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        
//        //未来一个月
//        String D187WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        //未来两个月
//        String D187WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        //未来三个月
//        String D187WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        //未来四个月
//        String D187WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        //未来五个月
//        String D187WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        //未来六个月
//        String D187WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        //未来七个月
//        String D187WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        //未来八个月
//        String D187WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        //未来九个月
//        String D187WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        //未来十个月
//        String D187WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        //未来十一个月
//        String D187WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        //未来十二个月
//        String D187WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D187ZX+"',SSYHJ='"+D187HJ+"',SSYLX='"+D187XLX+"',SSYYLX='"+D187YLX+"',SSYZJ='"+D187ZJW+"',WLYY='"+D187WLYYS+"',WLLY='"+D187WLLYS+"',WLSY='"+D187WLSYS+"',WLSIY='"+D187WLSIYS+"',WLWY='"+D187WLWYS+"',WLLIY='"+D187WLLIYS+"',WLQY='"+D187WLQYS+"',WLBY='"+D187WLBYS+"',WLJY='"+D187WLJYS+"',WLTENY='"+D187WLTENYS+"',WLSYY='"+D187WLSYYS+"',WLSEY='"+D187WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.3.1','2.3.3.3') ");
//        
//        String D187WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        String D187WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        String D187WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.1.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D187WLSGY+"',WLYJDSM='"+D187WLYJDSM+"',WLYNSM='"+D187WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.3.1','2.3.3.3') ");
//         
//        
//        //网络充值费用
//        //网络充值费用本月执行数
//       // String D190ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        String D190ZX="0";
//        //网络充值费用本月合计
//        String D190HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        //网络充值费用本月新立项
//        String D190XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        //网络充值费用本月已立项
//        String D190YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        //网络充值费用本月资金计划外
//        String D190ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        
//        //未来一个月
//        String D190WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        //未来两个月
//        String D190WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        //未来三个月
//        String D190WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        //未来四个月
//        String D190WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        //未来五个月
//        String D190WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        //未来六个月
//        String D190WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        //未来七个月
//        String D190WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        //未来八个月
//        String D190WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        //未来九个月
//        String D190WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        //未来十个月
//        String D190WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        //未来十一个月
//        String D190WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        //未来十二个月
//        String D190WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D190ZX+"',SSYHJ='"+D190HJ+"',SSYLX='"+D190XLX+"',SSYYLX='"+D190YLX+"',SSYZJ='"+D190ZJW+"',WLYY='"+D190WLYYS+"',WLLY='"+D190WLLYS+"',WLSY='"+D190WLSYS+"',WLSIY='"+D190WLSIYS+"',WLWY='"+D190WLWYS+"',WLLIY='"+D190WLLIYS+"',WLQY='"+D190WLQYS+"',WLBY='"+D190WLBYS+"',WLJY='"+D190WLJYS+"',WLTENY='"+D190WLTENYS+"',WLSYY='"+D190WLSYYS+"',WLSEY='"+D190WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.3.2') ");
//        
//        String D190WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        String D190WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        String D190WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.2.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D190WLSGY+"',WLYJDSM='"+D190WLYJDSM+"',WLYNSM='"+D190WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.3.2') ");
//        
//        //网络直播费
//        //网络直播费本月执行数
//        //String D192ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        String D192ZX="0";
//        //网络直播费本月合计
//        String D192HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        //网络直播费本月新立项
//        String D192XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        //网络直播费本月已立项
//        String D192YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        //网络直播费本月资金计划外
//        String D192ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        
//        //未来一个月
//        String D192WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        //未来两个月
//        String D192WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        //未来三个月
//        String D192WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        //未来四个月
//        String D192WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        //未来五个月
//        String D192WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        //未来六个月
//        String D192WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        //未来七个月
//        String D192WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        //未来八个月
//        String D192WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        //未来九个月
//        String D192WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        //未来十个月
//        String D192WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        //未来十一个月
//        String D192WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        //未来十二个月
//        String D192WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D192ZX+"',SSYHJ='"+D192HJ+"',SSYLX='"+D192XLX+"',SSYYLX='"+D192YLX+"',SSYZJ='"+D192ZJW+"',WLYY='"+D192WLYYS+"',WLLY='"+D192WLLYS+"',WLSY='"+D192WLSYS+"',WLSIY='"+D192WLSIYS+"',WLWY='"+D192WLWYS+"',WLLIY='"+D192WLLIYS+"',WLQY='"+D192WLQYS+"',WLBY='"+D192WLBYS+"',WLJY='"+D192WLJYS+"',WLTENY='"+D192WLTENYS+"',WLSYY='"+D192WLSYYS+"',WLSEY='"+D192WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.3.3') ");
//        
//        String D192WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        String D192WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        String D192WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.3.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D192WLSGY+"',WLYJDSM='"+D192WLYJDSM+"',WLYNSM='"+D192WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.3.3') ");
//        
//        
//        
//        //云服务器租赁费用
//        //云服务器租赁费用本月执行数
//        //String D197ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        String D197ZX="0";
//        //云服务器租赁费用本月合计
//        String D197HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        //云服务器租赁费用本月新立项
//        String D197XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        //云服务器租赁费用本月已立项
//        String D197YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        //云服务器租赁费用本月资金计划外
//        String D197ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        
//        //未来一个月
//        String D197WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        //未来两个月
//        String D197WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        //未来三个月
//        String D197WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        //未来四个月
//        String D197WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        //未来五个月
//        String D197WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        //未来六个月
//        String D197WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        //未来七个月
//        String D197WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        //未来八个月
//        String D197WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        //未来九个月
//        String D197WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        //未来十个月
//        String D197WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        //未来十一个月
//        String D197WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        //未来十二个月
//        String D197WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D197ZX+"',SSYHJ='"+D197HJ+"',SSYLX='"+D197XLX+"',SSYYLX='"+D197YLX+"',SSYZJ='"+D197ZJW+"',WLYY='"+D197WLYYS+"',WLLY='"+D197WLLYS+"',WLSY='"+D197WLSYS+"',WLSIY='"+D197WLSIYS+"',WLWY='"+D197WLWYS+"',WLLIY='"+D197WLLIYS+"',WLQY='"+D197WLQYS+"',WLBY='"+D197WLBYS+"',WLJY='"+D197WLJYS+"',WLTENY='"+D197WLTENYS+"',WLSYY='"+D197WLSYYS+"',WLSEY='"+D197WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.3.4') ");
//        
//        String D197WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        String D197WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        String D197WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.3.4.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D197WLSGY+"',WLYJDSM='"+D197WLYJDSM+"',WLYNSM='"+D197WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.3.4') ");
//        
//        
//        //技术研发支出
//        //技术研发支出本月执行数
//        //String D199ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        String D199ZX="0";
//        //技术研发支出本月合计
//        String D199HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        //技术研发支出本月新立项
//        String D199XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        //技术研发支出本月已立项
//        String D199YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        //技术研发支出本月资金计划外
//        String D199ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        
//        //未来一个月
//        String D199WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        //未来两个月
//        String D199WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        //未来三个月
//        String D199WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        //未来四个月
//        String D199WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        //未来五个月
//        String D199WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        //未来六个月
//        String D199WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        //未来七个月
//        String D199WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        //未来八个月
//        String D199WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        //未来九个月
//        String D199WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        //未来十个月
//        String D199WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        //未来十一个月
//        String D199WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        //未来十二个月
//        String D199WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D199ZX+"',SSYHJ='"+D199HJ+"',SSYLX='"+D199XLX+"',SSYYLX='"+D199YLX+"',SSYZJ='"+D199ZJW+"',WLYY='"+D199WLYYS+"',WLLY='"+D199WLLYS+"',WLSY='"+D199WLSYS+"',WLSIY='"+D199WLSIYS+"',WLWY='"+D199WLWYS+"',WLLIY='"+D199WLLIYS+"',WLQY='"+D199WLQYS+"',WLBY='"+D199WLBYS+"',WLJY='"+D199WLJYS+"',WLTENY='"+D199WLTENYS+"',WLSYY='"+D199WLSYYS+"',WLSEY='"+D199WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.4','2.3.3.4.1') ");
//        
//        String D199WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        String D199WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        String D199WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.4.1.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D199WLSGY+"',WLYJDSM='"+D199WLYJDSM+"',WLYNSM='"+D199WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.4','2.3.3.4.1') ");
//        
//        
//        //咨询服务费用
//        //咨询服务费用本月执行数
//        //String D204ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        String D204ZX="0";
//        //咨询服务费用本月合计
//        String D204HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        //咨询服务费用本月新立项
//        String D204XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        //咨询服务费用本月已立项
//        String D204YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        //咨询服务费用本月资金计划外
//        String D204ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        
//        //未来一个月
//        String D204WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        //未来两个月
//        String D204WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        //未来三个月
//        String D204WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        //未来四个月
//        String D204WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        //未来五个月
//        String D204WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        //未来六个月
//        String D204WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        //未来七个月
//        String D204WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        //未来八个月
//        String D204WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        //未来九个月
//        String D204WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        //未来十个月
//        String D204WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        //未来十一个月
//        String D204WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        //未来十二个月
//        String D204WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D204ZX+"',SSYHJ='"+D204HJ+"',SSYLX='"+D204XLX+"',SSYYLX='"+D204YLX+"',SSYZJ='"+D204ZJW+"',WLYY='"+D204WLYYS+"',WLLY='"+D204WLLYS+"',WLSY='"+D204WLSYS+"',WLSIY='"+D204WLSIYS+"',WLWY='"+D204WLWYS+"',WLLIY='"+D204WLLIYS+"',WLQY='"+D204WLQYS+"',WLBY='"+D204WLBYS+"',WLJY='"+D204WLJYS+"',WLTENY='"+D204WLTENYS+"',WLSYY='"+D204WLSYYS+"',WLSEY='"+D204WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.4','2.3.3.5','2.3.3.5.1') ");
//        
//        String D204WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        String D204WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        String D204WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.5.1.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D204WLSGY+"',WLYJDSM='"+D204WLYJDSM+"',WLYNSM='"+D204WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.4','2.3.3.5','2.3.3.5.1') ");
//        
//        
//        
//        //日常办公费用
//        //日常办公费用本月执行数
//        //String D214ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        String D214ZX="0";
//        //日常办公费用本月合计
//        String D214HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        //日常办公费用本月新立项
//        String D214XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        //日常办公费用本月已立项
//        String D214YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        //日常办公费用本月资金计划外
//        String D214ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        
//        //未来一个月
//        String D214WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        //未来两个月
//        String D214WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        //未来三个月
//        String D214WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        //未来四个月
//        String D214WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        //未来五个月
//        String D214WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        //未来六个月
//        String D214WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        //未来七个月
//        String D214WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        //未来八个月
//        String D214WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        //未来九个月
//        String D214WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        //未来十个月
//        String D214WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        //未来十一个月
//        String D214WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        //未来十二个月
//        String D214WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D214ZX+"',SSYHJ='"+D214HJ+"',SSYLX='"+D214XLX+"',SSYYLX='"+D214YLX+"',SSYZJ='"+D214ZJW+"',WLYY='"+D214WLYYS+"',WLLY='"+D214WLLYS+"',WLSY='"+D214WLSYS+"',WLSIY='"+D214WLSIYS+"',WLWY='"+D214WLWYS+"',WLLIY='"+D214WLLIYS+"',WLQY='"+D214WLQYS+"',WLBY='"+D214WLBYS+"',WLJY='"+D214WLJYS+"',WLTENY='"+D214WLTENYS+"',WLSYY='"+D214WLSYYS+"',WLSEY='"+D214WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.6','2.3.3.6.1') ");
//        
//        String D214WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        String D214WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        String D214WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.1.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D214WLSGY+"',WLYJDSM='"+D214WLYJDSM+"',WLYNSM='"+D214WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.6','2.3.3.6.1') ");
//        
//        
//        
//        
//        //车辆使用费
//        //车辆使用费本月执行数
//        //String D221ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        String D221ZX="0";
//        //车辆使用费本月合计
//        String D221HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        //车辆使用费本月新立项
//        String D221XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        //车辆使用费本月已立项
//        String D221YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        //车辆使用费本月资金计划外
//        String D221ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        
//        //未来一个月
//        String D221WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        //未来两个月
//        String D221WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        //未来三个月
//        String D221WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        //未来四个月
//        String D221WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        //未来五个月
//        String D221WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        //未来六个月
//        String D221WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        //未来七个月
//        String D221WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        //未来八个月
//        String D221WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        //未来九个月
//        String D221WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        //未来十个月
//        String D221WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        //未来十一个月
//        String D221WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        //未来十二个月
//        String D221WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D221ZX+"',SSYHJ='"+D221HJ+"',SSYLX='"+D221XLX+"',SSYYLX='"+D221YLX+"',SSYZJ='"+D221ZJW+"',WLYY='"+D221WLYYS+"',WLLY='"+D221WLLYS+"',WLSY='"+D221WLSYS+"',WLSIY='"+D221WLSIYS+"',WLWY='"+D221WLWYS+"',WLLIY='"+D221WLLIYS+"',WLQY='"+D221WLQYS+"',WLBY='"+D221WLBYS+"',WLJY='"+D221WLJYS+"',WLTENY='"+D221WLTENYS+"',WLSYY='"+D221WLSYYS+"',WLSEY='"+D221WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.6.2') ");
//        
//        String D221WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        String D221WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        String D221WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.2.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D221WLSGY+"',WLYJDSM='"+D221WLYJDSM+"',WLYNSM='"+D221WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.6.2') ");
//        
//        
//        
//        //罚款滞纳金
//        //罚款滞纳金本月执行数
//        //String D230ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        String D230ZX="0";
//        //罚款滞纳金本月合计
//        String D230HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        //罚款滞纳金本月新立项
//        String D230XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        //罚款滞纳金本月已立项
//        String D230YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        //罚款滞纳金本月资金计划外
//        String D230ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        
//        //未来一个月
//        String D230WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        //未来两个月
//        String D230WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        //未来三个月
//        String D230WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        //未来四个月
//        String D230WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        //未来五个月
//        String D230WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        //未来六个月
//        String D230WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        //未来七个月
//        String D230WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        //未来八个月
//        String D230WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        //未来九个月
//        String D230WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        //未来十个月
//        String D230WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        //未来十一个月
//        String D230WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        //未来十二个月
//        String D230WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D230ZX+"',SSYHJ='"+D230HJ+"',SSYLX='"+D230XLX+"',SSYYLX='"+D230YLX+"',SSYZJ='"+D230ZJW+"',WLYY='"+D230WLYYS+"',WLLY='"+D230WLLYS+"',WLSY='"+D230WLSYS+"',WLSIY='"+D230WLSIYS+"',WLWY='"+D230WLWYS+"',WLLIY='"+D230WLLIYS+"',WLQY='"+D230WLQYS+"',WLBY='"+D230WLBYS+"',WLJY='"+D230WLJYS+"',WLTENY='"+D230WLTENYS+"',WLSYY='"+D230WLSYYS+"',WLSEY='"+D230WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.6.3') ");
//        
//        String D230WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        String D230WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        String D230WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.3.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D230WLSGY+"',WLYJDSM='"+D230WLYJDSM+"',WLYNSM='"+D230WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.6.3') ");
//        
//        
//        
//        //日常办公费
//        //日常办公费本月执行数
//        //String D233ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        String D233ZX="0";
//        //日常办公费本月合计
//        String D233HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        //日常办公费本月新立项
//        String D233XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        //日常办公费本月已立项
//        String D233YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        //日常办公费本月资金计划外
//        String D233ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        
//        //未来一个月
//        String D233WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        //未来两个月
//        String D233WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        //未来三个月
//        String D233WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        //未来四个月
//        String D233WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        //未来五个月
//        String D233WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        //未来六个月
//        String D233WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        //未来七个月
//        String D233WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        //未来八个月
//        String D233WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        //未来九个月
//        String D233WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        //未来十个月
//        String D233WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        //未来十一个月
//        String D233WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        //未来十二个月
//        String D233WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D233ZX+"',SSYHJ='"+D233HJ+"',SSYLX='"+D233XLX+"',SSYYLX='"+D233YLX+"',SSYZJ='"+D233ZJW+"',WLYY='"+D233WLYYS+"',WLLY='"+D233WLLYS+"',WLSY='"+D233WLSYS+"',WLSIY='"+D233WLSIYS+"',WLWY='"+D233WLWYS+"',WLLIY='"+D233WLLIYS+"',WLQY='"+D233WLQYS+"',WLBY='"+D233WLBYS+"',WLJY='"+D233WLJYS+"',WLTENY='"+D233WLTENYS+"',WLSYY='"+D233WLSYYS+"',WLSEY='"+D233WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.6.4') ");
//        
//        String D233WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        String D233WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        String D233WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.6.4.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D233WLSGY+"',WLYJDSM='"+D233WLYJDSM+"',WLYNSM='"+D233WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.6.4') ");
//        
//        
//        
//        //差旅费
//        //差旅费本月执行数
//        //String D245ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        String D245ZX="0";
//        //差旅费本月合计
//        String D245HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        //差旅费本月新立项
//        String D245XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        //差旅费本月已立项
//        String D245YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        //差旅费本月资金计划外
//        String D245ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        
//        //未来一个月
//        String D245WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        //未来两个月
//        String D245WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        //未来三个月
//        String D245WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        //未来四个月
//        String D245WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        //未来五个月
//        String D245WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        //未来六个月
//        String D245WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        //未来七个月
//        String D245WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        //未来八个月
//        String D245WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        //未来九个月
//        String D245WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        //未来十个月
//        String D245WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        //未来十一个月
//        String D245WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        //未来十二个月
//        String D245WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D245ZX+"',SSYHJ='"+D245HJ+"',SSYLX='"+D245XLX+"',SSYYLX='"+D245YLX+"',SSYZJ='"+D245ZJW+"',WLYY='"+D245WLYYS+"',WLLY='"+D245WLLYS+"',WLSY='"+D245WLSYS+"',WLSIY='"+D245WLSIYS+"',WLWY='"+D245WLWYS+"',WLLIY='"+D245WLLIYS+"',WLQY='"+D245WLQYS+"',WLBY='"+D245WLBYS+"',WLJY='"+D245WLJYS+"',WLTENY='"+D245WLTENYS+"',WLSYY='"+D245WLSYYS+"',WLSEY='"+D245WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.7.1') ");
//        
//        String D245WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        String D245WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        String D245WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.1.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D245WLSGY+"',WLYJDSM='"+D245WLYJDSM+"',WLYNSM='"+D245WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.7.1') ");
//        
//        //市内交通费用
//        //市内交通费用本月执行数
//        //String D250ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        String D250ZX="0";
//        //市内交通费用本月合计
//        String D250HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        //市内交通费用本月新立项
//        String D250XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        //市内交通费用本月已立项
//        String D250YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        //市内交通费用本月资金计划外
//        String D250ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        
//        //未来一个月
//        String D250WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        //未来两个月
//        String D250WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        //未来三个月
//        String D250WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        //未来四个月
//        String D250WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        //未来五个月
//        String D250WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        //未来六个月
//        String D250WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        //未来七个月
//        String D250WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        //未来八个月
//        String D250WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        //未来九个月
//        String D250WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        //未来十个月
//        String D250WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        //未来十一个月
//        String D250WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        //未来十二个月
//        String D250WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D250ZX+"',SSYHJ='"+D250HJ+"',SSYLX='"+D250XLX+"',SSYYLX='"+D250YLX+"',SSYZJ='"+D250ZJW+"',WLYY='"+D250WLYYS+"',WLLY='"+D250WLLYS+"',WLSY='"+D250WLSYS+"',WLSIY='"+D250WLSIYS+"',WLWY='"+D250WLWYS+"',WLLIY='"+D250WLLIYS+"',WLQY='"+D250WLQYS+"',WLBY='"+D250WLBYS+"',WLJY='"+D250WLJYS+"',WLTENY='"+D250WLTENYS+"',WLSYY='"+D250WLSYYS+"',WLSEY='"+D250WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.7.2') ");
//        
//        String D250WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        String D250WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        String D250WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.2.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D250WLSGY+"',WLYJDSM='"+D250WLYJDSM+"',WLYNSM='"+D250WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.7.2') ");
//        
//        //业务招待费用
//        //业务招待费用本月执行数
//        //String D252ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        String D252ZX="0";
//        //业务招待费用本月合计
//        String D252HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        //业务招待费用本月新立项
//        String D252XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        //业务招待费用本月已立项
//        String D252YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        //业务招待费用本月资金计划外
//        String D252ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        
//        //未来一个月
//        String D252WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        //未来两个月
//        String D252WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        //未来三个月
//        String D252WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        //未来四个月
//        String D252WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        //未来五个月
//        String D252WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        //未来六个月
//        String D252WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        //未来七个月
//        String D252WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        //未来八个月
//        String D252WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        //未来九个月
//        String D252WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        //未来十个月
//        String D252WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        //未来十一个月
//        String D252WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        //未来十二个月
//        String D252WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D252ZX+"',SSYHJ='"+D252HJ+"',SSYLX='"+D252XLX+"',SSYYLX='"+D252YLX+"',SSYZJ='"+D252ZJW+"',WLYY='"+D252WLYYS+"',WLLY='"+D252WLLYS+"',WLSY='"+D252WLSYS+"',WLSIY='"+D252WLSIYS+"',WLWY='"+D252WLWYS+"',WLLIY='"+D252WLLIYS+"',WLQY='"+D252WLQYS+"',WLBY='"+D252WLBYS+"',WLJY='"+D252WLJYS+"',WLTENY='"+D252WLTENYS+"',WLSYY='"+D252WLSYYS+"',WLSEY='"+D252WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.7.3') ");
//        
//        String D252WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        String D252WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        String D252WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.3.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D252WLSGY+"',WLYJDSM='"+D252WLYJDSM+"',WLYNSM='"+D252WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.7.3') ");
//        
//        
//        //仰山餐厅
//        //仰山餐厅本月执行数
//        //String D254ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        String D254ZX="0";
//        //仰山餐厅本月合计
//        String D254HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        //仰山餐厅本月新立项
//        String D254XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        //仰山餐厅本月已立项
//        String D254YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        //仰山餐厅本月资金计划外
//        String D254ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        
//        //未来一个月
//        String D254WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        //未来两个月
//        String D254WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        //未来三个月
//        String D254WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        //未来四个月
//        String D254WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        //未来五个月
//        String D254WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        //未来六个月
//        String D254WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        //未来七个月
//        String D254WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        //未来八个月
//        String D254WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        //未来九个月
//        String D254WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        //未来十个月
//        String D254WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        //未来十一个月
//        String D254WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        //未来十二个月
//        String D254WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D254ZX+"',SSYHJ='"+D254HJ+"',SSYLX='"+D254XLX+"',SSYYLX='"+D254YLX+"',SSYZJ='"+D254ZJW+"',WLYY='"+D254WLYYS+"',WLLY='"+D254WLLYS+"',WLSY='"+D254WLSYS+"',WLSIY='"+D254WLSIYS+"',WLWY='"+D254WLWYS+"',WLLIY='"+D254WLLIYS+"',WLQY='"+D254WLQYS+"',WLBY='"+D254WLBYS+"',WLJY='"+D254WLJYS+"',WLTENY='"+D254WLTENYS+"',WLSYY='"+D254WLSYYS+"',WLSEY='"+D254WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.7.4') ");
//        
//        String D254WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        String D254WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        String D254WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.7.4.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D254WLSGY+"',WLYJDSM='"+D254WLYJDSM+"',WLYNSM='"+D254WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.7.4') ");
//        
//        
//        //固定资产购置
//        //固定资产购置本月执行数
//        //String D258ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        String D258ZX="0";
//        //固定资产购置本月合计
//        String D258HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        //固定资产购置本月新立项
//        String D258XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        //固定资产购置本月已立项
//        String D258YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        //固定资产购置本月资金计划外
//        String D258ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        
//        //未来一个月
//        String D258WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        //未来两个月
//        String D258WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        //未来三个月
//        String D258WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        //未来四个月
//        String D258WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        //未来五个月
//        String D258WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        //未来六个月
//        String D258WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        //未来七个月
//        String D258WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        //未来八个月
//        String D258WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        //未来九个月
//        String D258WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        //未来十个月
//        String D258WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        //未来十一个月
//        String D258WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        //未来十二个月
//        String D258WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D258ZX+"',SSYHJ='"+D258HJ+"',SSYLX='"+D258XLX+"',SSYYLX='"+D258YLX+"',SSYZJ='"+D258ZJW+"',WLYY='"+D258WLYYS+"',WLLY='"+D258WLLYS+"',WLSY='"+D258WLSYS+"',WLSIY='"+D258WLSIYS+"',WLWY='"+D258WLWYS+"',WLLIY='"+D258WLLIYS+"',WLQY='"+D258WLQYS+"',WLBY='"+D258WLBYS+"',WLJY='"+D258WLJYS+"',WLTENY='"+D258WLTENYS+"',WLSYY='"+D258WLSYYS+"',WLSEY='"+D258WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.8.1') ");
//        
//        String D258WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        String D258WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        String D258WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.1.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D258WLSGY+"',WLYJDSM='"+D258WLYJDSM+"',WLYNSM='"+D258WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.8.1') ");
//        
//        
//        //无形资产购置
//        //无形资产购置本月执行数
//        //String D263ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        String D263ZX="0";
//        //无形资产购置本月合计
//        String D263HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        //无形资产购置本月新立项
//        String D263XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        //无形资产购置本月已立项
//        String D263YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        //无形资产购置本月资金计划外
//        String D263ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        
//        //未来一个月
//        String D263WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        //未来两个月
//        String D263WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        //未来三个月
//        String D263WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        //未来四个月
//        String D263WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        //未来五个月
//        String D263WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        //未来六个月
//        String D263WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        //未来七个月
//        String D263WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        //未来八个月
//        String D263WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        //未来九个月
//        String D263WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        //未来十个月
//        String D263WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        //未来十一个月
//        String D263WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        //未来十二个月
//        String D263WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D263ZX+"',SSYHJ='"+D263HJ+"',SSYLX='"+D263XLX+"',SSYYLX='"+D263YLX+"',SSYZJ='"+D263ZJW+"',WLYY='"+D263WLYYS+"',WLLY='"+D263WLLYS+"',WLSY='"+D263WLSYS+"',WLSIY='"+D263WLSIYS+"',WLWY='"+D263WLWYS+"',WLLIY='"+D263WLLIYS+"',WLQY='"+D263WLQYS+"',WLBY='"+D263WLBYS+"',WLJY='"+D263WLJYS+"',WLTENY='"+D263WLTENYS+"',WLSYY='"+D263WLSYYS+"',WLSEY='"+D263WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.8.2') ");
//        
//        String D263WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        String D263WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        String D263WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.3.8.2.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D263WLSGY+"',WLYJDSM='"+D263WLYJDSM+"',WLYNSM='"+D263WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.8.2') ");
//       
//        
//        
//        //银行手续费用
//        //银行手续费用本月执行数
//        //String D272ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        String D272ZX="0";
//        //银行手续费用本月合计
//        String D272HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        //银行手续费用本月新立项
//        String D272XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        //银行手续费用本月已立项
//        String D272YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        //银行手续费用本月资金计划外
//        String D272ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        
//        //未来一个月
//        String D272WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        //未来两个月
//        String D272WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        //未来三个月
//        String D272WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        //未来四个月
//        String D272WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        //未来五个月
//        String D272WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        //未来六个月
//        String D272WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        //未来七个月
//        String D272WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        //未来八个月
//        String D272WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        //未来九个月
//        String D272WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        //未来十个月
//        String D272WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        //未来十一个月
//        String D272WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        //未来十二个月
//        String D272WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D272ZX+"',SSYHJ='"+D272HJ+"',SSYLX='"+D272XLX+"',SSYYLX='"+D272YLX+"',SSYZJ='"+D272ZJW+"',WLYY='"+D272WLYYS+"',WLLY='"+D272WLLYS+"',WLSY='"+D272WLSYS+"',WLSIY='"+D272WLSIYS+"',WLWY='"+D272WLWYS+"',WLLIY='"+D272WLLIYS+"',WLQY='"+D272WLQYS+"',WLBY='"+D272WLBYS+"',WLJY='"+D272WLJYS+"',WLTENY='"+D272WLTENYS+"',WLSYY='"+D272WLSYYS+"',WLSEY='"+D272WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.4.1') ");
//        
//        String D272WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        String D272WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        String D272WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.1.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D272WLSGY+"',WLYJDSM='"+D272WLYJDSM+"',WLYNSM='"+D272WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.4.1') ");
//        
//        
//        
//        //税费类支出
//        //税费类支出本月执行数
//       // String D275ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        String D275ZX="0";
//        //税费类支出本月合计
//        String D275HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        //税费类支出本月新立项
//        String D275XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        //税费类支出本月已立项
//        String D275YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        //税费类支出本月资金计划外
//        String D275ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        
//        //未来一个月
//        String D275WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        //未来两个月
//        String D275WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        //未来三个月
//        String D275WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        //未来四个月
//        String D275WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        //未来五个月
//        String D275WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        //未来六个月
//        String D275WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        //未来七个月
//        String D275WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        //未来八个月
//        String D275WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        //未来九个月
//        String D275WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        //未来十个月
//        String D275WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        //未来十一个月
//        String D275WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        //未来十二个月
//        String D275WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D275ZX+"',SSYHJ='"+D275HJ+"',SSYLX='"+D275XLX+"',SSYYLX='"+D275YLX+"',SSYZJ='"+D275ZJW+"',WLYY='"+D275WLYYS+"',WLLY='"+D275WLLYS+"',WLSY='"+D275WLSYS+"',WLSIY='"+D275WLSIYS+"',WLWY='"+D275WLWYS+"',WLLIY='"+D275WLLIYS+"',WLQY='"+D275WLQYS+"',WLBY='"+D275WLBYS+"',WLJY='"+D275WLJYS+"',WLTENY='"+D275WLTENYS+"',WLSYY='"+D275WLSYYS+"',WLSEY='"+D275WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.4.2','2.3.4.2.1') ");
//        
//        String D275WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        String D275WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        String D275WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.2.1.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D275WLSGY+"',WLYJDSM='"+D275WLYJDSM+"',WLYNSM='"+D275WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.4.2','2.3.4.2.1') ");
//        
//        
//        //筹资支出
//        //筹资支出本月执行数
//        //String D290ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        String D290ZX="0";
//        //筹资支出本月合计
//        String D290HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        //筹资支出本月新立项
//        String D290XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        //筹资支出本月已立项
//        String D290YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        //筹资支出本月资金计划外
//        String D290ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        
//        //未来一个月
//        String D290WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        //未来两个月
//        String D290WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        //未来三个月
//        String D290WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        //未来四个月
//        String D290WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        //未来五个月
//        String D290WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        //未来六个月
//        String D290WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        //未来七个月
//        String D290WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        //未来八个月
//        String D290WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        //未来九个月
//        String D290WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        //未来十个月
//        String D290WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        //未来十一个月
//        String D290WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        //未来十二个月
//        String D290WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D290ZX+"',SSYHJ='"+D290HJ+"',SSYLX='"+D290XLX+"',SSYYLX='"+D290YLX+"',SSYZJ='"+D290ZJW+"',WLYY='"+D290WLYYS+"',WLLY='"+D290WLLYS+"',WLSY='"+D290WLSYS+"',WLSIY='"+D290WLSIYS+"',WLWY='"+D290WLWYS+"',WLLIY='"+D290WLLIYS+"',WLQY='"+D290WLQYS+"',WLBY='"+D290WLBYS+"',WLJY='"+D290WLJYS+"',WLTENY='"+D290WLTENYS+"',WLSYY='"+D290WLSYYS+"',WLSEY='"+D290WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.4.3.1') ");
//        
//        String D290WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        String D290WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        String D290WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.1.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D290WLSGY+"',WLYJDSM='"+D290WLYJDSM+"',WLYNSM='"+D290WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.4.3.1') ");
//        
//        
//        
//        //筹资退出
//        //筹资退出本月执行数
//        //String D294ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        String D294ZX="0";
//        //筹资退出本月合计
//        String D294HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        //筹资退出本月新立项
//        String D294XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        //筹资退出本月已立项
//        String D294YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        //筹资退出本月资金计划外
//        String D294ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        
//        //未来一个月
//        String D294WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        //未来两个月
//        String D294WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        //未来三个月
//        String D294WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        //未来四个月
//        String D294WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        //未来五个月
//        String D294WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        //未来六个月
//        String D294WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        //未来七个月
//        String D294WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        //未来八个月
//        String D294WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        //未来九个月
//        String D294WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        //未来十个月
//        String D294WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        //未来十一个月
//        String D294WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        //未来十二个月
//        String D294WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D294ZX+"',SSYHJ='"+D294HJ+"',SSYLX='"+D294XLX+"',SSYYLX='"+D294YLX+"',SSYZJ='"+D294ZJW+"',WLYY='"+D294WLYYS+"',WLLY='"+D294WLLYS+"',WLSY='"+D294WLSYS+"',WLSIY='"+D294WLSIYS+"',WLWY='"+D294WLWYS+"',WLLIY='"+D294WLLIYS+"',WLQY='"+D294WLQYS+"',WLBY='"+D294WLBYS+"',WLJY='"+D294WLJYS+"',WLTENY='"+D294WLTENYS+"',WLSYY='"+D294WLSYYS+"',WLSEY='"+D294WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.4.3.2') ");
//        
//        String D294WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        String D294WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        String D294WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '2.3.4.3.2.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D294WLSGY+"',WLYJDSM='"+D294WLYJDSM+"',WLYNSM='"+D294WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.4.3.2') ");
//        
//        
//        //人力成本 =D89+D96+D99+D110+D115
//        //人力成本本月执行数
//        //String D88ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        String D88ZX="0";
//        //人力成本本月合计
//        String D88HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        //人力成本本月新立项
//        String D88XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        //人力成本本月已立项
//        String D88YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        //人力成本本月资金计划外
//        String D88ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        
//        //未来一个月
//        String D88WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        //未来两个月
//        String D88WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        //未来三个月
//        String D88WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        //未来四个月
//        String D88WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        //未来五个月
//        String D88WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        //未来六个月
//        String D88WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        //未来七个月
//        String D88WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        //未来八个月
//        String D88WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        //未来九个月
//        String D88WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        //未来十个月
//        String D88WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        //未来十一个月
//        String D88WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        //未来十二个月
//        String D88WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D88ZX+"',SSYHJ='"+D88HJ+"',SSYLX='"+D88XLX+"',SSYYLX='"+D88YLX+"',SSYZJ='"+D88ZJW+"',WLYY='"+D88WLYYS+"',WLLY='"+D88WLLYS+"',WLSY='"+D88WLSYS+"',WLSIY='"+D88WLSIYS+"',WLWY='"+D88WLWYS+"',WLLIY='"+D88WLLIYS+"',WLQY='"+D88WLQYS+"',WLBY='"+D88WLBYS+"',WLJY='"+D88WLJYS+"',WLTENY='"+D88WLTENYS+"',WLSYY='"+D88WLSYYS+"',WLSEY='"+D88WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.1') ");
//        
//        String D88WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        String D88WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        String D88WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1.1','2.3.1.2','2.3.1.3','2.3.1.4','2.3.1.5')");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D88WLSGY+"',WLYJDSM='"+D88WLYJDSM+"',WLYNSM='"+D88WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.1') ");
//        
//        
//        
//        //品牌和营销费用 =D121+D123+D128+D131+D148
//        //品牌和营销费用本月执行数
//        //String D120ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        String D120ZX="0";
//        //品牌和营销费用本月合计
//        String D120HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        //品牌和营销费用本月新立项
//        String D120XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        //品牌和营销费用本月已立项
//        String D120YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        //品牌和营销费用本月资金计划外
//        String D120ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        
//        //未来一个月
//        String D120WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        //未来两个月
//        String D120WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        //未来三个月
//        String D120WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        //未来四个月
//        String D120WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        //未来五个月
//        String D120WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        //未来六个月
//        String D120WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        //未来七个月
//        String D120WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        //未来八个月
//        String D120WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        //未来九个月
//        String D120WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        //未来十个月
//        String D120WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        //未来十一个月
//        String D120WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        //未来十二个月
//        String D120WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D120ZX+"',SSYHJ='"+D120HJ+"',SSYLX='"+D120XLX+"',SSYYLX='"+D120YLX+"',SSYZJ='"+D120ZJW+"',WLYY='"+D120WLYYS+"',WLLY='"+D120WLLYS+"',WLSY='"+D120WLSYS+"',WLSIY='"+D120WLSIYS+"',WLWY='"+D120WLWYS+"',WLLIY='"+D120WLLIYS+"',WLQY='"+D120WLQYS+"',WLBY='"+D120WLBYS+"',WLJY='"+D120WLJYS+"',WLTENY='"+D120WLTENYS+"',WLSYY='"+D120WLSYYS+"',WLSEY='"+D120WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.2.2') ");
//        
//        String D120WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        String D120WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        String D120WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.2.1','2.3.2.2.2','2.3.2.2.3','2.3.2.2.4','2.3.2.2.5')");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D120WLSGY+"',WLYJDSM='"+D120WLYJDSM+"',WLYNSM='"+D120WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.2.2') ");
//        
//        
//        
//        
//        //营销成本 =D119+D118+D150+D158
//        //营销成本本月执行数
//        //String D118ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        String D118ZX="0";
//        //营销成本本月合计
//        String D118HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        //营销成本本月新立项
//        String D118XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        //营销成本本月已立项
//        String D118YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        //营销成本本月资金计划外
//        String D118ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        
//        //未来一个月
//        String D118WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        //未来两个月
//        String D118WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        //未来三个月
//        String D118WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        //未来四个月
//        String D118WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        //未来五个月
//        String D118WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        //未来六个月
//        String D118WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        //未来七个月
//        String D118WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        //未来八个月
//        String D118WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        //未来九个月
//        String D118WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        //未来十个月
//        String D118WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        //未来十一个月
//        String D118WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        //未来十二个月
//        String D118WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D118ZX+"',SSYHJ='"+D118HJ+"',SSYLX='"+D118XLX+"',SSYYLX='"+D118YLX+"',SSYZJ='"+D118ZJW+"',WLYY='"+D118WLYYS+"',WLLY='"+D118WLLYS+"',WLSY='"+D118WLSYS+"',WLSIY='"+D118WLSIYS+"',WLWY='"+D118WLWYS+"',WLLIY='"+D118WLLIYS+"',WLQY='"+D118WLQYS+"',WLBY='"+D118WLBYS+"',WLJY='"+D118WLJYS+"',WLTENY='"+D118WLTENYS+"',WLSYY='"+D118WLSYYS+"',WLSEY='"+D118WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.2') ");
//        
//        String D118WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        String D118WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        String D118WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.2.1','2.3.2.2','2.3.2.3','2.3.2.4','2.3.2.5')");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D118WLSGY+"',WLYJDSM='"+D118WLYJDSM+"',WLYNSM='"+D118WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.2') ");
//        
//        
//        
//        
//        //差旅交通招待费用  =D245+D250+D252+D254
//        //差旅交通招待费用本月执行数
//        //String D244ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        String D244ZX="0";
//        //差旅交通招待费用本月合计
//        String D244HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        //差旅交通招待费用本月新立项
//        String D244XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        //差旅交通招待费用本月已立项
//        String D244YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        //差旅交通招待费用本月资金计划外
//        String D244ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        
//        //未来一个月
//        String D244WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        //未来两个月
//        String D244WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        //未来三个月
//        String D244WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        //未来四个月
//        String D244WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        //未来五个月
//        String D244WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        //未来六个月
//        String D244WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        //未来七个月
//        String D244WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        //未来八个月
//        String D244WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        //未来九个月
//        String D244WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        //未来十个月
//        String D244WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        //未来十一个月
//        String D244WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        //未来十二个月
//        String D244WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D244ZX+"',SSYHJ='"+D244HJ+"',SSYLX='"+D244XLX+"',SSYYLX='"+D244YLX+"',SSYZJ='"+D244ZJW+"',WLYY='"+D244WLYYS+"',WLLY='"+D244WLLYS+"',WLSY='"+D244WLSYS+"',WLSIY='"+D244WLSIYS+"',WLWY='"+D244WLWYS+"',WLLIY='"+D244WLLIYS+"',WLQY='"+D244WLQYS+"',WLBY='"+D244WLBYS+"',WLJY='"+D244WLJYS+"',WLTENY='"+D244WLTENYS+"',WLSYY='"+D244WLSYYS+"',WLSEY='"+D244WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.7') ");
//        
//        String D244WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        String D244WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        String D244WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.7.1','2.3.3.7.2','2.3.3.7.3','2.3.3.7.4')");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D244WLSGY+"',WLYJDSM='"+D244WLYJDSM+"',WLYNSM='"+D244WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3.7') ");  
//        
//        //筹资类支出  =D290+D294
//        //筹资类支出本月执行数
//        //String D289ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        String D289ZX="0";
//        //筹资类支出本月合计
//        String D289HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        //筹资类支出本月新立项
//        String D289XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        //筹资类支出本月已立项
//        String D289YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        //筹资类支出本月资金计划外
//        String D289ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        
//        //未来一个月
//        String D289WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        //未来两个月
//        String D289WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        //未来三个月
//        String D289WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        //未来四个月
//        String D289WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        //未来五个月
//        String D289WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        //未来六个月
//        String D289WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        //未来七个月
//        String D289WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        //未来八个月
//        String D289WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        //未来九个月
//        String D289WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        //未来十个月
//        String D289WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        //未来十一个月
//        String D289WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        //未来十二个月
//        String D289WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D289ZX+"',SSYHJ='"+D289HJ+"',SSYLX='"+D289XLX+"',SSYYLX='"+D289YLX+"',SSYZJ='"+D289ZJW+"',WLYY='"+D289WLYYS+"',WLLY='"+D289WLLYS+"',WLSY='"+D289WLSYS+"',WLSIY='"+D289WLSIYS+"',WLWY='"+D289WLWYS+"',WLLIY='"+D289WLLIYS+"',WLQY='"+D289WLQYS+"',WLBY='"+D289WLBYS+"',WLJY='"+D289WLJYS+"',WLTENY='"+D289WLTENYS+"',WLSYY='"+D289WLSYYS+"',WLSEY='"+D289WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.4.3') ");
//        
//        String D289WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        String D289WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        String D289WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.3.1','2.3.4.3.2','2.3.4.3.3','2.3.4.3.4','2.3.4.3.5')");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D289WLSGY+"',WLYJDSM='"+D289WLYJDSM+"',WLYNSM='"+D289WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.4.3') ");
//        
//        
//        
//        //财务成本  =D272+D275+D271
//        //财务成本本月执行数
//        //String D271ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        String D271ZX="0";
//        //财务成本本月合计
//        String D271HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        //财务成本本月新立项
//        String D271XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        //财务成本本月已立项
//        String D271YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        //财务成本本月资金计划外
//        String D271ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        
//        //未来一个月
//        String D271WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        //未来两个月
//        String D271WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        //未来三个月
//        String D271WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        //未来四个月
//        String D271WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        //未来五个月
//        String D271WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        //未来六个月
//        String D271WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        //未来七个月
//        String D271WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        //未来八个月
//        String D271WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        //未来九个月
//        String D271WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        //未来十个月
//        String D271WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        //未来十一个月
//        String D271WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        //未来十二个月
//        String D271WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D271ZX+"',SSYHJ='"+D271HJ+"',SSYLX='"+D271XLX+"',SSYYLX='"+D271YLX+"',SSYZJ='"+D271ZJW+"',WLYY='"+D271WLYYS+"',WLLY='"+D271WLLYS+"',WLSY='"+D271WLSYS+"',WLSIY='"+D271WLSIYS+"',WLWY='"+D271WLWYS+"',WLLIY='"+D271WLLIYS+"',WLQY='"+D271WLQYS+"',WLBY='"+D271WLBYS+"',WLJY='"+D271WLJYS+"',WLTENY='"+D271WLTENYS+"',WLSYY='"+D271WLSYYS+"',WLSEY='"+D271WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.4') ");
//        
//        String D271WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        String D271WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        String D271WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.4.1','2.3.4.2','2.3.4.3')");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D271WLSGY+"',WLYJDSM='"+D271WLYJDSM+"',WLYNSM='"+D271WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.4') ");
//        
//        
//        
//        
//        //运营成本  =D162+D179+D187+D199+D204+D214+D244+D257
//        //运营成本本月执行数
//        //String D161ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        String D161ZX="0";
//        //运营成本本月合计
//        String D161HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        //运营成本本月新立项
//        String D161XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        //运营成本本月已立项
//        String D161YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        //运营成本本月资金计划外
//        String D161ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        
//        //未来一个月
//        String D161WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        //未来两个月
//        String D161WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        //未来三个月
//        String D161WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        //未来四个月
//        String D161WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        //未来五个月
//        String D161WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        //未来六个月
//        String D161WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        //未来七个月
//        String D161WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        //未来八个月
//        String D161WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        //未来九个月
//        String D161WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        //未来十个月
//        String D161WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        //未来十一个月
//        String D161WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        //未来十二个月
//        String D161WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D161ZX+"',SSYHJ='"+D161HJ+"',SSYLX='"+D161XLX+"',SSYYLX='"+D161YLX+"',SSYZJ='"+D161ZJW+"',WLYY='"+D161WLYYS+"',WLLY='"+D161WLLYS+"',WLSY='"+D161WLSYS+"',WLSIY='"+D161WLSIYS+"',WLWY='"+D161WLWYS+"',WLLIY='"+D161WLLIYS+"',WLQY='"+D161WLQYS+"',WLBY='"+D161WLBYS+"',WLJY='"+D161WLJYS+"',WLTENY='"+D161WLTENYS+"',WLSYY='"+D161WLSYYS+"',WLSEY='"+D161WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3') ");
//        
//        String D161WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        String D161WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        String D161WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.3.1','2.3.3.2','2.3.3.3','2.3.3.4','2.3.3.5','2.3.3.6','2.3.3.7','2.3.3.8')");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D161WLSGY+"',WLYJDSM='"+D161WLYJDSM+"',WLYNSM='"+D161WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2.3.3') ");
//        
//        
//        //经营费用  =D88+D118+D87+D271
//        //经营费用本月执行数
//        //String D87ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1','2.3.2','2.3.3','2.3.4')");
//        String D87ZX="0";
//        //经营费用本月合计
//        String D87HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1','2.3.2','2.3.3','2.3.4')");
//        //经营费用本月新立项
//        String D87XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1','2.3.2','2.3.3','2.3.4')");
//        //经营费用本月已立项
//        String D87YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1','2.3.2','2.3.3','2.3.4')");
//        //经营费用本月资金计划外
//        String D87ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1','2.3.2','2.3.3','2.3.4')");
//        
//        //未来一个月
//        String D87WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1','2.3.2','2.3.3','2.3.4')");
//        //未来两个月
//        String D87WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1','2.3.2','2.3.3','2.3.4')");
//        //未来三个月
//        String D87WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1','2.3.2','2.3.3','2.3.4')");
//        //未来四个月
//        String D87WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1','2.3.2','2.3.3','2.3.4')");
//        //未来五个月
//        String D87WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1','2.3.2','2.3.3','2.3.4')");
//        //未来六个月
//        String D87WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1','2.3.2','2.3.3','2.3.4')");
//        //未来七个月
//        String D87WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1','2.3.2','2.3.3','2.3.4')");
//        //未来八个月
//        String D87WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1','2.3.2','2.3.3','2.3.4')");
//        //未来九个月
//        String D87WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1','2.3.2','2.3.3','2.3.4')");
//        //未来十个月
//        String D87WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1','2.3.2','2.3.3','2.3.4')");
//        //未来十一个月
//        String D87WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1','2.3.2','2.3.3','2.3.4')");
//        //未来十二个月
//        String D87WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.3.1','2.3.2','2.3.3','2.3.4')");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D87ZX+"',SSYHJ='"+D87HJ+"',SSYLX='"+D87XLX+"',SSYYLX='"+D87YLX+"',SSYZJ='"+D87ZJW+"',WLYY='"+D87WLYYS+"',WLLY='"+D87WLLYS+"',WLSY='"+D87WLSYS+"',WLSIY='"+D87WLSIYS+"',WLWY='"+D87WLWYS+"',WLLIY='"+D87WLLIYS+"',WLQY='"+D87WLQYS+"',WLBY='"+D87WLBYS+"',WLJY='"+D87WLJYS+"',WLTENY='"+D87WLTENYS+"',WLSYY='"+D87WLSYYS+"',WLSEY='"+D87WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2.3') ");
//        
//     
//        
//        //康老板科技、健康管理  
//        //康老板科技、健康管理本月执行数
//        //String D8ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        String D8ZX="0";
//        //康老板科技、健康管理本月合计
//        String D8HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        //康老板科技、健康管理本月新立项
//        String D8XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        //康老板科技、健康管理本月已立项
//        String D8YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        //康老板科技、健康管理本月资金计划外
//        String D8ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        
//        //未来一个月
//        String D8WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        //未来两个月
//        String D8WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        //未来三个月
//        String D8WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        //未来四个月
//        String D8WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        //未来五个月
//        String D8WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        //未来六个月
//        String D8WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        //未来七个月
//        String D8WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        //未来八个月
//        String D8WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        //未来九个月
//        String D8WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        //未来十个月
//        String D8WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        //未来十一个月
//        String D8WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        //未来十二个月
//        String D8WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D8ZX+"',SSYHJ='"+D8HJ+"',SSYLX='"+D8XLX+"',SSYYLX='"+D8YLX+"',SSYZJ='"+D8ZJW+"',WLYY='"+D8WLYYS+"',WLLY='"+D8WLLYS+"',WLSY='"+D8WLSYS+"',WLSIY='"+D8WLSIYS+"',WLWY='"+D8WLWYS+"',WLLIY='"+D8WLLIYS+"',WLQY='"+D8WLQYS+"',WLBY='"+D8WLBYS+"',WLJY='"+D8WLJYS+"',WLTENY='"+D8WLTENYS+"',WLSYY='"+D8WLSYYS+"',WLSEY='"+D8WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1.1.1.2') ");
//        
//        String D8WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        String D8WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        String D8WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.2.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D8WLSGY+"',WLYJDSM='"+D8WLYJDSM+"',WLYNSM='"+D8WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1.1.1.2') ");
//        
//        
//        //网科业务
//        //康老板科技、健康管理本月执行数
//        //String D13ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        String D13ZX="0";
//        //康老板科技、健康管理本月合计
//        String D13HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        //康老板科技、健康管理本月新立项
//        String D13XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        //康老板科技、健康管理本月已立项
//        String D13YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        //康老板科技、健康管理本月资金计划外
//        String D13ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        
//        //未来一个月
//        String D13WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        //未来两个月
//        String D13WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        //未来三个月
//        String D13WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        //未来四个月
//        String D13WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        //未来五个月
//        String D13WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        //未来六个月
//        String D13WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        //未来七个月
//        String D13WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        //未来八个月
//        String D13WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        //未来九个月
//        String D13WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        //未来十个月
//        String D13WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        //未来十一个月
//        String D13WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        //未来十二个月
//        String D13WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D13ZX+"',SSYHJ='"+D13HJ+"',SSYLX='"+D13XLX+"',SSYYLX='"+D13YLX+"',SSYZJ='"+D13ZJW+"',WLYY='"+D13WLYYS+"',WLLY='"+D13WLLYS+"',WLSY='"+D13WLSYS+"',WLSIY='"+D13WLSIYS+"',WLWY='"+D13WLWYS+"',WLLIY='"+D13WLLIYS+"',WLQY='"+D13WLQYS+"',WLBY='"+D13WLBYS+"',WLJY='"+D13WLJYS+"',WLTENY='"+D13WLTENYS+"',WLSYY='"+D13WLSYYS+"',WLSEY='"+D13WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1.1.1.3') ");
//        
//        String D13WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        String D13WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        String D13WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.3.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D13WLSGY+"',WLYJDSM='"+D13WLYJDSM+"',WLYNSM='"+D13WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1.1.1.3') ");
//        
//        //通航业务
//        //通航业务本月执行数
//        //String D15ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        String D15ZX="0";
//        //通航业务本月合计
//        String D15HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        //通航业务本月新立项
//        String D15XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        //通航业务本月已立项
//        String D15YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        //通航业务本月资金计划外
//        String D15ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        
//        //未来一个月
//        String D15WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        //未来两个月
//        String D15WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        //未来三个月
//        String D15WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        //未来四个月
//        String D15WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        //未来五个月
//        String D15WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        //未来六个月
//        String D15WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        //未来七个月
//        String D15WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        //未来八个月
//        String D15WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        //未来九个月
//        String D15WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        //未来十个月
//        String D15WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        //未来十一个月
//        String D15WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        //未来十二个月
//        String D15WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D15ZX+"',SSYHJ='"+D15HJ+"',SSYLX='"+D15XLX+"',SSYYLX='"+D15YLX+"',SSYZJ='"+D15ZJW+"',WLYY='"+D15WLYYS+"',WLLY='"+D15WLLYS+"',WLSY='"+D15WLSYS+"',WLSIY='"+D15WLSIYS+"',WLWY='"+D15WLWYS+"',WLLIY='"+D15WLLIYS+"',WLQY='"+D15WLQYS+"',WLBY='"+D15WLBYS+"',WLJY='"+D15WLJYS+"',WLTENY='"+D15WLTENYS+"',WLSYY='"+D15WLSYYS+"',WLSEY='"+D15WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1.1.1.4') ");
//        
//        String D15WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        String D15WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        String D15WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.4.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D15WLSGY+"',WLYJDSM='"+D15WLYJDSM+"',WLYNSM='"+D15WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1.1.1.4') ");
//        
//        //数科业务
//        //数科业务本月执行数
//        //String D23ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        String D23ZX="0";
//        //数科业务本月合计
//        String D23HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        //数科业务本月新立项
//        String D23XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        //数科业务本月已立项
//        String D23YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        //数科业务本月资金计划外
//        String D23ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        
//        //未来一个月
//        String D23WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        //未来两个月
//        String D23WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        //未来三个月
//        String D23WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        //未来四个月
//        String D23WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        //未来五个月
//        String D23WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        //未来六个月
//        String D23WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        //未来七个月
//        String D23WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        //未来八个月
//        String D23WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        //未来九个月
//        String D23WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        //未来十个月
//        String D23WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        //未来十一个月
//        String D23WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        //未来十二个月
//        String D23WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D23ZX+"',SSYHJ='"+D23HJ+"',SSYLX='"+D23XLX+"',SSYYLX='"+D23YLX+"',SSYZJ='"+D23ZJW+"',WLYY='"+D23WLYYS+"',WLLY='"+D23WLLYS+"',WLSY='"+D23WLSYS+"',WLSIY='"+D23WLSIYS+"',WLWY='"+D23WLWYS+"',WLLIY='"+D23WLLIYS+"',WLQY='"+D23WLQYS+"',WLBY='"+D23WLBYS+"',WLJY='"+D23WLJYS+"',WLTENY='"+D23WLTENYS+"',WLSYY='"+D23WLSYYS+"',WLSEY='"+D23WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1.1.1.5') ");
//        
//        String D23WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        String D23WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        String D23WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.5.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D23WLSGY+"',WLYJDSM='"+D23WLYJDSM+"',WLYNSM='"+D23WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1.1.1.5') ");
//        
//        SDK.getBOAPI().create("BO_EU_JTTB_Z", boHtqsf, bindId, "admin");
//        
//        
//        //康旅集团
//        //康旅集团本月执行数
//        //String D25ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        String D25ZX="0";
//        //康旅集团本月合计
//        String D25HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        //康旅集团本月新立项
//        String D25XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        //康旅集团本月已立项
//        String D25YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        //康旅集团本月资金计划外
//        String D25ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        
//        //未来一个月
//        String D25WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        //未来两个月
//        String D25WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        //未来三个月
//        String D25WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        //未来四个月
//        String D25WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        //未来五个月
//        String D25WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        //未来六个月
//        String D25WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        //未来七个月
//        String D25WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        //未来八个月
//        String D25WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        //未来九个月
//        String D25WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        //未来十个月
//        String D25WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        //未来十一个月
//        String D25WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        //未来十二个月
//        String D25WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D25ZX+"',SSYHJ='"+D25HJ+"',SSYLX='"+D25XLX+"',SSYYLX='"+D25YLX+"',SSYZJ='"+D25ZJW+"',WLYY='"+D25WLYYS+"',WLLY='"+D25WLLYS+"',WLSY='"+D25WLSYS+"',WLSIY='"+D25WLSIYS+"',WLWY='"+D25WLWYS+"',WLLIY='"+D25WLLIYS+"',WLQY='"+D25WLQYS+"',WLBY='"+D25WLBYS+"',WLJY='"+D25WLJYS+"',WLTENY='"+D25WLTENYS+"',WLSYY='"+D25WLSYYS+"',WLSEY='"+D25WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1.1.1.6') ");
//        
//        String D25WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        String D25WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        String D25WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.6.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D25WLSGY+"',WLYJDSM='"+D25WLYJDSM+"',WLYNSM='"+D25WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1.1.1.6') ");
//        
//        //锦上集团
//        //锦上集团本月执行数
//        //String D30ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        String D30ZX="0";
//        //锦上集团本月合计
//        String D30HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        //锦上集团本月新立项
//        String D30XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        //锦上集团本月已立项
//        String D30YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        //锦上集团本月资金计划外
//        String D30ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        
//        //未来一个月
//        String D30WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        //未来两个月
//        String D30WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        //未来三个月
//        String D30WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        //未来四个月
//        String D30WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        //未来五个月
//        String D30WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        //未来六个月
//        String D30WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        //未来七个月
//        String D30WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        //未来八个月
//        String D30WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        //未来九个月
//        String D30WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        //未来十个月
//        String D30WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        //未来十一个月
//        String D30WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        //未来十二个月
//        String D30WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D30ZX+"',SSYHJ='"+D30HJ+"',SSYLX='"+D30XLX+"',SSYYLX='"+D30YLX+"',SSYZJ='"+D30ZJW+"',WLYY='"+D30WLYYS+"',WLLY='"+D30WLLYS+"',WLSY='"+D30WLSYS+"',WLSIY='"+D30WLSIYS+"',WLWY='"+D30WLWYS+"',WLLIY='"+D30WLLIYS+"',WLQY='"+D30WLQYS+"',WLBY='"+D30WLBYS+"',WLJY='"+D30WLJYS+"',WLTENY='"+D30WLTENYS+"',WLSYY='"+D30WLSYYS+"',WLSEY='"+D30WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1.1.1.7') ");
//        
//        String D30WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        String D30WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        String D30WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.1.7.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D30WLSGY+"',WLYJDSM='"+D30WLYJDSM+"',WLYNSM='"+D30WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1.1.1.7') ");
//        
//        
//        //战略性到款
//        //战略性到款本月执行数
//        //String D34ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        String D34ZX="0";
//        //战略性到款本月合计
//        String D34HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //战略性到款本月新立项
//        String D34XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //战略性到款本月已立项
//        String D34YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //战略性到款本月资金计划外
//        String D34ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        
//        //未来一个月
//        String D34WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来两个月
//        String D34WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来三个月
//        String D34WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来四个月
//        String D34WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来五个月
//        String D34WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来六个月
//        String D34WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来七个月
//        String D34WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来八个月
//        String D34WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来九个月
//        String D34WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来十个月
//        String D34WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来十一个月
//        String D34WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来十二个月
//        String D34WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D34ZX+"',SSYHJ='"+D34HJ+"',SSYLX='"+D34XLX+"',SSYYLX='"+D34YLX+"',SSYZJ='"+D34ZJW+"',WLYY='"+D34WLYYS+"',WLLY='"+D34WLLYS+"',WLSY='"+D34WLSYS+"',WLSIY='"+D34WLSIYS+"',WLWY='"+D34WLWYS+"',WLLIY='"+D34WLLIYS+"',WLQY='"+D34WLQYS+"',WLBY='"+D34WLBYS+"',WLJY='"+D34WLJYS+"',WLTENY='"+D34WLTENYS+"',WLSYY='"+D34WLSYYS+"',WLSEY='"+D34WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1.1.2') ");
//        
//        String D34WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        String D34WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        String D34WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D34WLSGY+"',WLYJDSM='"+D34WLYJDSM+"',WLYNSM='"+D34WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1.1.2') ");
//        
//        
//        //经营性到款
//        //经营性到款本月执行数
//        //String D40ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        String D40ZX="0";
//        //经营性到款本月合计
//        String D40HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //经营性到款本月新立项
//        String D40XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //经营性到款本月已立项
//        String D40YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //经营性到款本月资金计划外
//        String D40ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        
//        //未来一个月
//        String D40WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来两个月
//        String D40WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来三个月
//        String D40WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来四个月
//        String D40WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来五个月
//        String D40WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来六个月
//        String D40WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来七个月
//        String D40WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来八个月
//        String D40WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来九个月
//        String D40WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来十个月
//        String D40WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来十一个月
//        String D40WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        //未来十二个月
//        String D40WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D40ZX+"',SSYHJ='"+D40HJ+"',SSYLX='"+D40XLX+"',SSYYLX='"+D40YLX+"',SSYZJ='"+D40ZJW+"',WLYY='"+D40WLYYS+"',WLLY='"+D40WLLYS+"',WLSY='"+D40WLSYS+"',WLSIY='"+D40WLSIYS+"',WLWY='"+D40WLWYS+"',WLLIY='"+D40WLLIYS+"',WLQY='"+D40WLQYS+"',WLBY='"+D40WLBYS+"',WLJY='"+D40WLJYS+"',WLTENY='"+D40WLTENYS+"',WLSYY='"+D40WLSYYS+"',WLSEY='"+D40WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1.1.2') ");
//        
//        String D40WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        String D40WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        String D40WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.1.2.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D40WLSGY+"',WLYJDSM='"+D40WLYJDSM+"',WLYNSM='"+D40WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1.1.2') ");
//        
//        
//        //康老板科技、健康管理
//        //康老板科技、健康管理本月执行数
//       // String D42ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        String D42ZX="0";
//        //康老板科技、健康管理本月合计
//        String D42HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        //康老板科技、健康管理本月新立项
//        String D42XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        //康老板科技、健康管理本月已立项
//        String D42YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        //康老板科技、健康管理本月资金计划外
//        String D42ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        
//        //未来一个月
//        String D42WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        //未来两个月
//        String D42WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        //未来三个月
//        String D42WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        //未来四个月
//        String D42WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        //未来五个月
//        String D42WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        //未来六个月
//        String D42WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        //未来七个月
//        String D42WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        //未来八个月
//        String D42WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        //未来九个月
//        String D42WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        //未来十个月
//        String D42WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        //未来十一个月
//        String D42WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        //未来十二个月
//        String D42WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D42ZX+"',SSYHJ='"+D42HJ+"',SSYLX='"+D42XLX+"',SSYYLX='"+D42YLX+"',SSYZJ='"+D42ZJW+"',WLYY='"+D42WLYYS+"',WLLY='"+D42WLLYS+"',WLSY='"+D42WLSYS+"',WLSIY='"+D42WLSIYS+"',WLWY='"+D42WLWYS+"',WLLIY='"+D42WLLIYS+"',WLQY='"+D42WLQYS+"',WLBY='"+D42WLBYS+"',WLJY='"+D42WLJYS+"',WLTENY='"+D42WLTENYS+"',WLSYY='"+D42WLSYYS+"',WLSEY='"+D42WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1.2.1.2') ");
//        
//        String D42WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        String D42WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        String D42WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.2.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D42WLSGY+"',WLYJDSM='"+D42WLYJDSM+"',WLYNSM='"+D42WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1.2.1.2') ");
//        
//        
//        //网科业务
//        //网科业务本月执行数
//        //String D47ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        String D47ZX="0";
//        //网科业务本月合计
//        String D47HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        //网科业务本月新立项
//        String D47XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        //网科业务本月已立项
//        String D47YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        //网科业务本月资金计划外
//        String D47ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        
//        //未来一个月
//        String D47WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        //未来两个月
//        String D47WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        //未来三个月
//        String D47WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        //未来四个月
//        String D47WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        //未来五个月
//        String D47WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        //未来六个月
//        String D47WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        //未来七个月
//        String D47WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        //未来八个月
//        String D47WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        //未来九个月
//        String D47WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        //未来十个月
//        String D47WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        //未来十一个月
//        String D47WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        //未来十二个月
//        String D47WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D47ZX+"',SSYHJ='"+D47HJ+"',SSYLX='"+D47XLX+"',SSYYLX='"+D47YLX+"',SSYZJ='"+D47ZJW+"',WLYY='"+D47WLYYS+"',WLLY='"+D47WLLYS+"',WLSY='"+D47WLSYS+"',WLSIY='"+D47WLSIYS+"',WLWY='"+D47WLWYS+"',WLLIY='"+D47WLLIYS+"',WLQY='"+D47WLQYS+"',WLBY='"+D47WLBYS+"',WLJY='"+D47WLJYS+"',WLTENY='"+D47WLTENYS+"',WLSYY='"+D47WLSYYS+"',WLSEY='"+D47WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1.2.1.3.1') ");
//        
//        String D47WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        String D47WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        String D47WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.3.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D47WLSGY+"',WLYJDSM='"+D47WLYJDSM+"',WLYNSM='"+D47WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1.2.1.3.1') ");
//        
//        
//        //通航业务
//        //通航业务本月执行数
//        //String D49ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        String D49ZX="0";
//        //通航业务本月合计
//        String D49HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        //通航业务本月新立项
//        String D49XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        //通航业务本月已立项
//        String D49YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        //通航业务本月资金计划外
//        String D49ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        
//        //未来一个月
//        String D49WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        //未来两个月
//        String D49WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        //未来三个月
//        String D49WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        //未来四个月
//        String D49WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        //未来五个月
//        String D49WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        //未来六个月
//        String D49WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        //未来七个月
//        String D49WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        //未来八个月
//        String D49WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        //未来九个月
//        String D49WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        //未来十个月
//        String D49WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        //未来十一个月
//        String D49WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        //未来十二个月
//        String D49WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D49ZX+"',SSYHJ='"+D49HJ+"',SSYLX='"+D49XLX+"',SSYYLX='"+D49YLX+"',SSYZJ='"+D49ZJW+"',WLYY='"+D49WLYYS+"',WLLY='"+D49WLLYS+"',WLSY='"+D49WLSYS+"',WLSIY='"+D49WLSIYS+"',WLWY='"+D49WLWYS+"',WLLIY='"+D49WLLIYS+"',WLQY='"+D49WLQYS+"',WLBY='"+D49WLBYS+"',WLJY='"+D49WLJYS+"',WLTENY='"+D49WLTENYS+"',WLSYY='"+D49WLSYYS+"',WLSEY='"+D49WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1.2.1.4') ");
//        
//        String D49WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        String D49WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        String D49WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.4.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D49WLSGY+"',WLYJDSM='"+D49WLYJDSM+"',WLYNSM='"+D49WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1.2.1.4') ");
//        
//        
//        //数科业务
//        //数科业务本月执行数
//        //String D57ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        String D57ZX="0";
//        //数科业务本月合计
//        String D57HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        //数科业务本月新立项
//        String D57XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        //数科业务本月已立项
//        String D57YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        //数科业务本月资金计划外
//        String D57ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        
//        //未来一个月
//        String D57WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        //未来两个月
//        String D57WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        //未来三个月
//        String D57WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        //未来四个月
//        String D57WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        //未来五个月
//        String D57WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        //未来六个月
//        String D57WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        //未来七个月
//        String D57WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        //未来八个月
//        String D57WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        //未来九个月
//        String D57WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        //未来十个月
//        String D57WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        //未来十一个月
//        String D57WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        //未来十二个月
//        String D57WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D57ZX+"',SSYHJ='"+D57HJ+"',SSYLX='"+D57XLX+"',SSYYLX='"+D57YLX+"',SSYZJ='"+D57ZJW+"',WLYY='"+D57WLYYS+"',WLLY='"+D57WLLYS+"',WLSY='"+D57WLSYS+"',WLSIY='"+D57WLSIYS+"',WLWY='"+D57WLWYS+"',WLLIY='"+D57WLLIYS+"',WLQY='"+D57WLQYS+"',WLBY='"+D57WLBYS+"',WLJY='"+D57WLJYS+"',WLTENY='"+D57WLTENYS+"',WLSYY='"+D57WLSYYS+"',WLSEY='"+D57WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1.2.1.5') ");
//        
//        String D57WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        String D57WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        String D57WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.5.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D57WLSGY+"',WLYJDSM='"+D57WLYJDSM+"',WLYNSM='"+D57WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1.2.1.5') ");
//        
//        
//        //康旅集团
//        //康旅集团本月执行数
//        //String D59ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        String D59ZX="0";
//        //康旅集团本月合计
//        String D59HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        //康旅集团本月新立项
//        String D59XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        //康旅集团本月已立项
//        String D59YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        //康旅集团本月资金计划外
//        String D59ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        
//        //未来一个月
//        String D59WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        //未来两个月
//        String D59WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        //未来三个月
//        String D59WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        //未来四个月
//        String D59WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        //未来五个月
//        String D59WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        //未来六个月
//        String D59WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        //未来七个月
//        String D59WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        //未来八个月
//        String D59WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        //未来九个月
//        String D59WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        //未来十个月
//        String D59WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        //未来十一个月
//        String D59WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        //未来十二个月
//        String D59WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D59ZX+"',SSYHJ='"+D59HJ+"',SSYLX='"+D59XLX+"',SSYYLX='"+D59YLX+"',SSYZJ='"+D59ZJW+"',WLYY='"+D59WLYYS+"',WLLY='"+D59WLLYS+"',WLSY='"+D59WLSYS+"',WLSIY='"+D59WLSIYS+"',WLWY='"+D59WLWYS+"',WLLIY='"+D59WLLIYS+"',WLQY='"+D59WLQYS+"',WLBY='"+D59WLBYS+"',WLJY='"+D59WLJYS+"',WLTENY='"+D59WLTENYS+"',WLSYY='"+D59WLSYYS+"',WLSEY='"+D59WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1.2.1.6') ");
//        
//        String D59WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        String D59WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        String D59WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.6.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D59WLSGY+"',WLYJDSM='"+D59WLYJDSM+"',WLYNSM='"+D59WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1.2.1.6') ");
//        
//        
//        //锦上集团
//        //锦上集团本月执行数
//        //String D64ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        String D64ZX="0";
//        //锦上集团本月合计
//        String D64HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        //锦上集团本月新立项
//        String D64XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        //锦上集团本月已立项
//        String D64YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        //锦上集团本月资金计划外
//        String D64ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        
//        //未来一个月
//        String D64WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        //未来两个月
//        String D64WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        //未来三个月
//        String D64WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        //未来四个月
//        String D64WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        //未来五个月
//        String D64WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        //未来六个月
//        String D64WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        //未来七个月
//        String D64WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        //未来八个月
//        String D64WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        //未来九个月
//        String D64WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        //未来十个月
//        String D64WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        //未来十一个月
//        String D64WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        //未来十二个月
//        String D64WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D64ZX+"',SSYHJ='"+D64HJ+"',SSYLX='"+D64XLX+"',SSYYLX='"+D64YLX+"',SSYZJ='"+D64ZJW+"',WLYY='"+D64WLYYS+"',WLLY='"+D64WLLYS+"',WLSY='"+D64WLSYS+"',WLSIY='"+D64WLSIYS+"',WLWY='"+D64WLWYS+"',WLLIY='"+D64WLLIYS+"',WLQY='"+D64WLQYS+"',WLBY='"+D64WLBYS+"',WLJY='"+D64WLJYS+"',WLTENY='"+D64WLTENYS+"',WLSYY='"+D64WLSYYS+"',WLSEY='"+D64WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1.2.1.7') ");
//        
//        String D64WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        String D64WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        String D64WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.1.7.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D64WLSGY+"',WLYJDSM='"+D64WLYJDSM+"',WLYNSM='"+D64WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1.2.1.7') ");
//        
//        
//        //战略性到款
//        //战略性到款本月执行数
//        //String D68ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        String D68ZX="0";
//        //战略性到款本月合计
//        String D68HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        //战略性到款本月新立项
//        String D68XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        //战略性到款本月已立项
//        String D68YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        //战略性到款本月资金计划外
//        String D68ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        
//        //未来一个月
//        String D68WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        //未来两个月
//        String D68WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        //未来三个月
//        String D68WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        //未来四个月
//        String D68WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        //未来五个月
//        String D68WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        //未来六个月
//        String D68WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        //未来七个月
//        String D68WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        //未来八个月
//        String D68WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        //未来九个月
//        String D68WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        //未来十个月
//        String D68WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        //未来十一个月
//        String D68WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        //未来十二个月
//        String D68WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D68ZX+"',SSYHJ='"+D68HJ+"',SSYLX='"+D68XLX+"',SSYYLX='"+D68YLX+"',SSYZJ='"+D68ZJW+"',WLYY='"+D68WLYYS+"',WLLY='"+D68WLLYS+"',WLSY='"+D68WLSYS+"',WLSIY='"+D68WLSIYS+"',WLWY='"+D68WLWYS+"',WLLIY='"+D68WLLIYS+"',WLQY='"+D68WLQYS+"',WLBY='"+D68WLBYS+"',WLJY='"+D68WLJYS+"',WLTENY='"+D68WLTENYS+"',WLSYY='"+D68WLSYYS+"',WLSEY='"+D68WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1.2.2') ");
//        
//        String D68WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        String D68WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        String D68WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM like '1.2.2.%'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D68WLSGY+"',WLYJDSM='"+D68WLYJDSM+"',WLYNSM='"+D68WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1.2.2') ");
//        
//        
//        //退款V5
//        //退款V5本月执行数
//        //String D39ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        String D39ZX="0";
//        //退款V5本月合计
//        String D39HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        //退款V5本月新立项
//        String D39XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        //退款V5本月已立项
//        String D39YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        String D39ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        
//        //未来一个月
//        String D39WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        //未来两个月
//        String D39WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        //未来三个月
//        String D39WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        //未来四个月
//        String D39WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        //未来五个月
//        String D39WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        //未来六个月
//        String D39WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        //未来七个月
//        String D39WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        //未来八个月
//        String D39WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        //未来九个月
//        String D39WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        //未来十个月
//        String D39WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        //未来十一个月
//        String D39WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        //未来十二个月
//        String D39WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D39ZX+"',SSYHJ='"+D39HJ+"',SSYLX='"+D39XLX+"',SSYYLX='"+D39YLX+"',SSYZJ='"+D39ZJW+"',WLYY='"+D39WLYYS+"',WLLY='"+D39WLLYS+"',WLSY='"+D39WLSYS+"',WLSIY='"+D39WLSIYS+"',WLWY='"+D39WLWYS+"',WLLIY='"+D39WLLIYS+"',WLQY='"+D39WLQYS+"',WLBY='"+D39WLBYS+"',WLJY='"+D39WLJYS+"',WLTENY='"+D39WLTENYS+"',WLSYY='"+D39WLSYYS+"',WLSEY='"+D39WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1.2') ");
//        
//        String D39WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        String D39WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        String D39WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.2.1','1.2.2')");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D39WLSGY+"',WLYJDSM='"+D39WLYJDSM+"',WLYNSM='"+D39WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1.2') ");
//        
//        
//        //经营性到款 =D7+D8+D13+D15+D23+D25+D30
//        //经营性到款本月执行数
//        //String D6ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        String D6ZX="0";
//        //经营性到款本月合计
//        String D6HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        //经营性到款本月新立项
//        String D6XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        //经营性到款本月已立项
//        String D6YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        //经营性到款本月资金计划外
//        String D6ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        
//        //未来一个月
//        String D6WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        //未来两个月
//        String D6WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        //未来三个月
//        String D6WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        //未来四个月
//        String D6WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        //未来五个月
//        String D6WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        //未来六个月
//        String D6WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        //未来七个月
//        String D6WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        //未来八个月
//        String D6WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        //未来九个月
//        String D6WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        //未来十个月
//        String D6WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        //未来十一个月
//        String D6WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        //未来十二个月
//        String D6WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D6ZX+"',SSYHJ='"+D6HJ+"',SSYLX='"+D6XLX+"',SSYYLX='"+D6YLX+"',SSYZJ='"+D6ZJW+"',WLYY='"+D6WLYYS+"',WLLY='"+D6WLLYS+"',WLSY='"+D6WLSYS+"',WLSIY='"+D6WLSIYS+"',WLWY='"+D6WLWYS+"',WLLIY='"+D6WLLIYS+"',WLQY='"+D6WLQYS+"',WLBY='"+D6WLBYS+"',WLJY='"+D6WLJYS+"',WLTENY='"+D6WLTENYS+"',WLSYY='"+D6WLSYYS+"',WLSEY='"+D6WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1.1.1') ");
//        
//        String D6WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        String D6WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        String D6WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1.1','1.1.1.2','1.1.1.3','1.1.1.4','1.1.1.5','1.1.1.6','1.1.1.7')");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D6WLSGY+"',WLYJDSM='"+D6WLYJDSM+"',WLYNSM='"+D6WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1.1.1') ");
//        
//        
//        
//        //到款V5 =D5+D34
//        //到款V5本月执行数
//        //String D5ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        String D5ZX="0";
//        //到款V5本月合计
//        String D5HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        //到款V5本月新立项
//        String D5XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        //到款V5本月已立项
//        String D5YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        //到款V5本月资金计划外
//        String D5ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        
//        //未来一个月
//        String D5WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        //未来两个月
//        String D5WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        //未来三个月
//        String D5WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        //未来四个月
//        String D5WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        //未来五个月
//        String D5WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        //未来六个月
//        String D5WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        //未来七个月
//        String D5WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        //未来八个月
//        String D5WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        //未来九个月
//        String D5WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        //未来十个月
//        String D5WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        //未来十一个月
//        String D5WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        //未来十二个月
//        String D5WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D5ZX+"',SSYHJ='"+D5HJ+"',SSYLX='"+D5XLX+"',SSYYLX='"+D5YLX+"',SSYZJ='"+D5ZJW+"',WLYY='"+D5WLYYS+"',WLLY='"+D5WLLYS+"',WLSY='"+D5WLSYS+"',WLSIY='"+D5WLSIYS+"',WLWY='"+D5WLWYS+"',WLLIY='"+D5WLLIYS+"',WLQY='"+D5WLQYS+"',WLBY='"+D5WLBYS+"',WLJY='"+D5WLJYS+"',WLTENY='"+D5WLTENYS+"',WLSYY='"+D5WLSYYS+"',WLSEY='"+D5WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1.1') ");
//        
//        String D5WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        String D5WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        String D5WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1.1','1.1.2')");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D5WLSGY+"',WLYJDSM='"+D5WLYJDSM+"',WLYNSM='"+D5WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1.1') ");
//        
//        
//        
//        // 第一大类
//        //第一大类本月执行数
//        //String D1ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        String D1ZX="0";
//        //第一大类本月合计
//        String D1HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        //第一大类本月新立项
//        String D1XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        //第一大类本月已立项
//        String D1YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        //第一大类本月资金计划外
//        String D1ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        
//        //未来一个月
//        String D1WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        //未来两个月
//        String D1WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        //未来三个月
//        String D1WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        //未来四个月
//        String D1WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        //未来五个月
//        String D1WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        //未来六个月
//        String D1WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        //未来七个月
//        String D1WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        //未来八个月
//        String D1WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        //未来九个月
//        String D1WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        //未来十个月
//        String D1WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        //未来十一个月
//        String D1WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        //未来十二个月
//        String D1WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D1ZX+"',SSYHJ='"+D1HJ+"',SSYLX='"+D1XLX+"',SSYYLX='"+D1YLX+"',SSYZJ='"+D1ZJW+"',WLYY='"+D1WLYYS+"',WLLY='"+D1WLLYS+"',WLSY='"+D1WLSYS+"',WLSIY='"+D1WLSIYS+"',WLWY='"+D1WLWYS+"',WLLIY='"+D1WLLIYS+"',WLQY='"+D1WLQYS+"',WLBY='"+D1WLBYS+"',WLJY='"+D1WLJYS+"',WLTENY='"+D1WLTENYS+"',WLSYY='"+D1WLSYYS+"',WLSEY='"+D1WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('1') ");
//        String D1WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        String D1WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        String D1WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D1WLSGY+"',WLYJDSM='"+D1WLYJDSM+"',WLYNSM='"+D1WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('1') ");  
//         
//        
//        
//        // 第二大类
//        //第二大类本月执行数
//        //String D2ZX=DBSql.getString("SELECT SUM(SSYZX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        String D2ZX="0";
//        //第二大类本月合计
//        String D2HJ=DBSql.getString("SELECT SUM(SSYHJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        //第二大类本月新立项
//        String D2XLX=DBSql.getString("SELECT SUM(SSYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        //第二大类本月已立项
//        String D2YLX=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        //第二大类本月资金计划外
//        String D2ZJW=DBSql.getString("SELECT SUM(SSYYLX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        
//        //未来一个月
//        String D2WLYYS=DBSql.getString("SELECT SUM(WLYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        //未来两个月
//        String D2WLLYS=DBSql.getString("SELECT SUM(WLLY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        //未来三个月
//        String D2WLSYS=DBSql.getString("SELECT SUM(WLSY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        //未来四个月
//        String D2WLSIYS=DBSql.getString("SELECT SUM(WLSIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        //未来五个月
//        String D2WLWYS=DBSql.getString("SELECT SUM(WLWY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        //未来六个月
//        String D2WLLIYS=DBSql.getString("SELECT SUM(WLLIY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        //未来七个月
//        String D2WLQYS=DBSql.getString("SELECT SUM(WLQY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        //未来八个月
//        String D2WLBYS=DBSql.getString("SELECT SUM(WLBY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        //未来九个月
//        String D2WLJYS=DBSql.getString("SELECT SUM(WLJY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        //未来十个月
//        String D2WLTENYS=DBSql.getString("SELECT SUM(WLTENY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        //未来十一个月
//        String D2WLSYYS=DBSql.getString("SELECT SUM(WLSYY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        //未来十二个月
//        String D2WLSEYS=DBSql.getString("SELECT SUM(WLSEY)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//     
//        
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZX='"+D2ZX+"',SSYHJ='"+D2HJ+"',SSYLX='"+D2XLX+"',SSYYLX='"+D2YLX+"',SSYZJ='"+D2ZJW+"',WLYY='"+D2WLYYS+"',WLLY='"+D2WLLYS+"',WLSY='"+D2WLSYS+"',WLSIY='"+D2WLSIYS+"',WLWY='"+D2WLWYS+"',WLLIY='"+D2WLLIYS+"',WLQY='"+D2WLQYS+"',WLBY='"+D2WLBYS+"',WLJY='"+D2WLJYS+"',WLTENY='"+D2WLTENYS+"',WLSYY='"+D2WLSYYS+"',WLSEY='"+D2WLSEYS+"'  where  BINDID='"+bindId+"' and BM in ('2') ");
//        DBSql.update("update BO_EU_JTTB_Z set  SSYZJ='0',SSYZX='0' where  BINDID='"+bindId+"'");
//       
//        
//        
//        
//        String D2WLSGY =DBSql.getString("SELECT WLYY+WLLY+WLSY as WLSGY   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        String D2WLYJDSM =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY as WLYJDSM   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        String D2WLYNSMS =DBSql.getString("SELECT WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY as WLYNSMS   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4')");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY='"+D2WLSGY+"',WLYJDSM='"+D2WLYJDSM+"',WLYNSM='"+D2WLYNSMS+"'  where  BINDID='"+bindId+"' and BM in ('2') ");  
//         
//        DBSql.update("update BO_EU_JTTB_Z set  SSYHJ=(SSYLX+SSYYLX+SSYZJ)  where  BINDID='"+bindId+"'");
//        
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY=(WLYY+WLLY+WLSY)  where  BINDID='"+bindId+"'");
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY=(WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY)  where  BINDID='"+bindId+"'");
//        DBSql.update("update BO_EU_JTTB_Z set  WLSGY=(WLYY+WLLY+WLSY+WLSIY+WLWY+WLLIY+WLQY+WLBY+WLJY+WLTENY+WLSYY+WLSEY)  where  BINDID='"+bindId+"'");
//        
        
        
    	publicBaseUtil.saveAfterJT(bindId,"BO_EU_YWXTB_Z","BO_EU_YWXTB_M");
    }
    public static String mounthP(String dateString){
  	  
        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM");
        String newDateString="";
        
        try {
            // 将字符串转换为日期
            Date date = sdf.parse(dateString);
            
            // 使用Calendar来增加月份
            Calendar calendar = Calendar.getInstance();
            calendar.setTime(date);
            calendar.add(Calendar.MONTH, 1); // 增加1个月
            
            // 将增加月份后的日期转换回字符串
             newDateString = sdf.format(calendar.getTime());
            System.out.println("新的日期字符串: " + newDateString);
            
        } catch (Exception e) {
            e.printStackTrace();
        }
		return newDateString;
    }
    
}
