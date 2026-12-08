package com.tojoy.apps.fundingplan.event;
import java.util.Calendar;

import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.dw.design.event.DataWindowBeforeLoadEventInterface;
import com.actionsoft.bpms.dw.exec.component.DataView;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

/**
 * 视图加载前的触发器
 *
 * @return 格式化好的sql语句 说明： 1.必须实现类 com.actionsoft.bpms.dw.design.event.DataWindowBeforeLoadEventInterface 2.此示例实现的是 : admin用户不能查看此视图
 */
public class DataWindowBeforeLoadEvent implements DataWindowBeforeLoadEventInterface {
  public boolean excute(UserContext me, DataView view) {
	    
      Calendar calendar = Calendar.getInstance();
      int month = calendar.get(Calendar.MONTH) + 2;
      System.out.println("当前月份是：" + month);
      int year = calendar.get(Calendar.YEAR) ;
      if(month==13){
    	  month=1;
    	  year=year+1;
      }
      String df="";
      if(month<10){
    	  df=year+"-0"+month;
      }else{
          df=year+"-"+month;
      }
      //所属月份
//      String SSYF=DBSql.getString("select  SSYF from  BO_EU_ZJJHJT_HZ where   BM='0'");
      String sgy="";
      String bn="";
      String yn="ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE";
      String yf="";
      if(month==12){
    	  sgy="FOUR+TWO+THREE";
    	  bn="ONE+TWO+THREE+FOUR+FIVE+SIX";
    	  yf="TWELVE";
      }
      if(month==1){
    	  sgy="FOUR+FIVE+THREE";
    	  bn="SEVEN+TWO+THREE+FOUR+FIVE+SIX";
    	  yf="ONE";
      }
      
      if(month==2){
    	  sgy="FOUR+FIVE+SIX";
    	  bn="SEVEN+EIGHT+THREE+FOUR+FIVE+SIX";
    	  yf="TWO";
      }
      if(month==3){
    	  sgy="SEVEN+FIVE+SIX";
    	  bn="SEVEN+EIGHT+NINE+FOUR+FIVE+SIX";
    	  yf="THREE";
      }
      if(month==4){
    	  sgy="SEVEN+EIGHT+SIX";
    	  bn="SEVEN+EIGHT+NINE+TEN+FIVE+SIX";
    	  yf="FOUR";
      }
      if(month==5){
    	  sgy="SEVEN+EIGHT+NINE";
    	  bn="SEVEN+EIGHT+NINE+TEN+ELEVEN+SIX";
    	  yf="FIVE";
      }
      if(month==6){
    	  sgy="TEN+EIGHT+NINE";
    	  bn="SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE";
    	  yf="SIX";
      }
      if(month==7){
    	  sgy="TEN+ELEVEN+NINE";
    	  bn="ONE+EIGHT+NINE+TEN+ELEVEN+TWELVE";
    	  yf="SEVEN";
      }
      
      if(month==8){
    	  sgy="TEN+ELEVEN+TWELVE";
    	  bn="ONE+TWO+NINE+TEN+ELEVEN+TWELVE";
    	  yf="EIGHT";
      }
      if(month==9){
    	  sgy="ONE+ELEVEN+TWELVE";
    	  bn="ONE+TWO+THREE+TEN+ELEVEN+TWELVE";
    	  yf="NINE";
      }
      if(month==10){
    	  sgy="ONE+TWO+TWELVE";
    	  bn="ONE+TWO+THREE+FOUR+ELEVEN+TWELVE";
    	  yf="TEN";
      }
      
      if(month==11){
    	  sgy="ONE+TWO+THREE";
    	  bn="ONE+TWO+THREE+FOUR+FIVE+TWELVE";
    	  yf="ELEVEN";
      }
    
      
//      String ID=DBSql.getString("select  id from  BO_EU_ZJJHJT_HZ where   BM='0'");
//  	  Date date=new Date();
//	  SimpleDateFormat  sdf = new SimpleDateFormat("yyyyMM");
//	  publicBaseUtil  PB=new publicBaseUtil();
//	  String df= PB.mounthP(sdf.format(date));
//      if(!SSYF.equals(month+"")){
//    	  Calendar cal = Calendar.getInstance();  // 获取当前时间的Calendar实例
//          int year = cal.get(Calendar.YEAR);  // 获取年份
//          System.out.println("当前年份：" + year);
//          String WLYY=  PB.mounthP(df);
//          String WLLY=  PB.mounthP(WLYY);
//          String WLSY=  PB.mounthP(WLLY);
//          String WLSIY=  PB.mounthP(WLSY);
//          String WLWY=  PB.mounthP(WLSIY);
//          String WLLIY=  PB.mounthP(WLWY);
//          String WLQY=  PB.mounthP(WLLIY);
//          String WLBY=  PB.mounthP(WLQY);
//          String WLJY=  PB.mounthP(WLBY);
//          String WLTENY=  PB.mounthP(WLJY);
//          String WLSYY=  PB.mounthP(WLTENY);
//          String WLSEY=  PB.mounthP(WLSYY);
//          
//          BO boHtqsf = new BO();
//          boHtqsf.set("BM", "0");
//          boHtqsf.set("ID",ID);
////          boHtqsf.set("SSYZX", df+"月份执行数");
////          boHtqsf.set("SSYHJ", df+"月份合计");
////          boHtqsf.set("SSYLX", df+"月份新立项");
////          boHtqsf.set("SSYYLX", df+"月份已立项");
////          boHtqsf.set("SSYZJ", df+"月份资金计划外");
////          boHtqsf.set("SSYSM", month+"月份编制说明 ");
//          boHtqsf.set("WLYY", WLYY);
//          boHtqsf.set("SSYF", month);
//          boHtqsf.set("WLLY", WLLY);
//          boHtqsf.set("WLSY", WLSY);
//          boHtqsf.set("WLSIY", WLSIY);
//          boHtqsf.set("WLWY", WLWY);
//          boHtqsf.set("WLLIY", WLLIY);
//          boHtqsf.set("WLQY", WLQY);
//          boHtqsf.set("WLBY", WLBY);
//          boHtqsf.set("WLJY", WLJY);
//          boHtqsf.set("WLTENY", WLTENY);
//          boHtqsf.set("WLSYY", WLSYY);
//          boHtqsf.set("WLSEY", WLSEY);
//         
//          boHtqsf.set("WLSYSM", "未来三个月 ");
//          boHtqsf.set("WLSYSM", "未来半年 ");
//          boHtqsf.set("WLSYSM", "未来一年 ");
//          boHtqsf.set("WLSYSM", "未来三个月编制说明 ");
//          SDK.getBOAPI().update("BO_EU_ZJJHJT_HZ", boHtqsf);
//                                      
//          
//          
//          //DBSql.update("update BO_EU_ZJJHJT_HZ  set  SSYSM='"+month+"月份编制说明 ',WLYY='"+WLYY+"',WLLY='"+WLLY+"',WLSY='"+WLSY+"',WLSIY='"+WLSIY+"',WLWY='"+WLWY+"',WLLIY='"+WLLIY+"',WLQY='"+WLQY+"',WLBY='"+WLBY+"',WLJY='"+WLJY+"',WLTENY='"+WLTENY+"',WLSYY='"+WLSYY+"',WLSEY='"+WLSEY+"',df='"+month+"'    where  bm='0'   ");
//          //System.out.println("updatesql：" + "update BO_EU_ZJJHJT_HZ  set  SSYSM='"+month+"月份编制说明 ',WLYY='"+WLYY+"',WLLY='"+WLLY+"',WLSY='"+WLSY+"',WLSIY='"+WLSIY+"',WLWY='"+WLWY+"',WLLIY='"+WLLIY+"',WLQY='"+WLQY+"',WLBY='"+WLBY+"',WLJY='"+WLJY+"',WLTENY='"+WLTENY+"',WLSYY='"+WLSYY+"',WLSEY='"+WLSEY+"',df='"+month+"'    where  bm='0'   ");
//      }
      
      String bindid=DBSql.getString("select  bindid from  BO_EU_ZJJHJT_HZ   where  TATUE='1' ");
      if(bindid.isEmpty()){
       	  
    	  String strTitle = me.getUserName() + "发起的提报流程";
          String strProcessdefid = "obj_bcda5162a8ed438eaa377564b8738f3f";
          String strAccount = "admin";
          ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
                  strTitle);
          TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
          SDK.getTaskAPI().setTrash(taskInst.getId(), false);
          SDK.getProcessAPI().setTrash(processInst.getId(), false);
          bindid=processInst.getId();
          
          String  BindId=DBSql.getString("select bindid  from  BO_EU_TBFJMB   ORDER BY CREATEDATE DESC ");
          SDK.getBOAPI().query("BO_EU_TBMBMX").bindId(BindId).copyTo("BO_EU_ZJJHJT_HZ", processInst.getId()).addNewData("TATUE", "1").exec();
      }
      
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  ONE= (select  sum(ONE)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TWO= (select  sum(TWO)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  THREE= (select  sum(THREE)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  FOUR= (select  sum(FOUR)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  FIVE= (select  sum(FIVE)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  SIX= (select  sum(SIX)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  SEVEN= (select  sum(SEVEN)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  EIGHT= (select  sum(EIGHT)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  NINE= (select  sum(NINE)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TEN= (select  sum(TEN)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  ELEVEN= (select  sum(ELEVEN)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TWELVE= (select  sum(TWELVE)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
//      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  WLBY= (select  sum(WLBY)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
//      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  WLJY= (select  sum(WLJY)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
//      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  WLTENY= (select  sum(WLTENY)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
//      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  WLSYY= (select  sum(WLSYY)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
//      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  WLSEY= (select  sum(WLSEY)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
//      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  WLSGY= (select  sum(WLSGY)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
//      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  WLYJDSM= (select  sum(WLYJDSM)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
//      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  WLYNSM= (select  sum(WLYNSM)  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    ) where zz.TATUE='1'  and   zz.BM<>'2'   ");
    
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  KLHJ= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='3c53bcc2-4821-44bb-8573-8e637dbad404' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  KLJTSW= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='3c53bcc2-4821-44bb-8573-8e637dbad404' and jm.TBZX='康旅-非业务线收支')  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  KLJDYY= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='3c53bcc2-4821-44bb-8573-8e637dbad404' and jm.TBZX='酒店运营')  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  KLJDLS= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='3c53bcc2-4821-44bb-8573-8e637dbad404' and jm.TBZX='酒店新零售')  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  KLSLCX= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='3c53bcc2-4821-44bb-8573-8e637dbad404' and jm.TBZX='商旅出行')  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      
      
      
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  THHJ= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb' )  where zz.TATUE='1'  and   zz.BM<>'2' ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  THJT= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb' and jm.TBZX='通航-非业务线收支' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  THHGSY= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb' and jm.TBZX='共享庄园' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  THWRJ= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb' and jm.TBZX='无人机' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  THXS= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb' and jm.TBZX='公务机' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  THYLT= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb' and jm.TBZX='氧疗堂' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  YJT= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb' and jm.TBZX='氧灸堂' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  THGWJ= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb' and jm.TBZX='公务机' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  THZJ= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb' and jm.TBZX='专机运营' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  THJJZB= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb' and jm.TBZX='低空经济总部基地' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
     
      
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  KLBHJ= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='716ce3c2-a37c-432d-8de6-872220aed5da' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  KLBJTSW= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='e8a64bb4-4922-4016-92cc-87aa51f4e554' and jm.TBZX='康老板集团事务' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  KLBSC= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='e8a64bb4-4922-4016-92cc-87aa51f4e554' and jm.TBZX='康老板商城' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  KLBBJBYY= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='e8a64bb4-4922-4016-92cc-87aa51f4e554' and jm.TBZX='百嘉百-互联网医院' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  KLBBJB= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='e8a64bb4-4922-4016-92cc-87aa51f4e554' and jm.TBZX='百嘉百-百岁计划' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      
      
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  SKHJ= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='0f4276d2-c490-4fd0-9146-f3b0311fc98e' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
     
      
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  JSHJ= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='e8a64bb4-4922-4016-92cc-87aa51f4e554' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  JSJT= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='e8a64bb4-4922-4016-92cc-87aa51f4e554' and jm.TBZX='锦上-非业务线收支' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  JSJKW= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='e8a64bb4-4922-4016-92cc-87aa51f4e554' and jm.TBZX='健康小屋' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  GJHZZX= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.TBZX='战略合作中心' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TJZBHJ= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and (jm.SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e' or jm.TBZX='战略合作中心') )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TJRLZX= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e' and jm.TBZX='人力资源中心' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TJSJ= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e' and jm.TBZX='审计监察中心' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TJXZ= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e' and jm.TBZX='行政管理中心' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TJPP= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e' and jm.TBZX='品牌管理中心' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TJFZ= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e' and jm.TBZX='创新发展中心' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TJZXB= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e' and jm.TBZX='资源池' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TJSCYX= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e' and jm.TBZX='市场营销中心' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TJFW= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e' and jm.TBZX='法务与合规中心' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TJZBJY= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'     and jm.SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e' and jm.TBZX='资本经营中心' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TJCW= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'       and jm.SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e' and jm.TBZX='财务管理中心' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  JJDT= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'       and jm.SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e' and jm.TBZX='九九洞天' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TJZLJY= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'     and jm.SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e' and jm.TBZX='战略与经管中心' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TJFKFW= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'     and jm.SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e' and jm.TBZX='风控法务中心' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TJTSFHY= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e' and jm.TBZX='创业天使孵化营' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TJDSJ= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e' and jm.TBZX='董事局' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TJJTSW= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e' and jm.TBZX='集团事务' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  GJHJ= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='3fae933b-adcf-4c07-b810-666e79bc937b' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  GJJTSW= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='3fae933b-adcf-4c07-b810-666e79bc937b' and jm.TBZX='国际集团事务' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  GJYW= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='3fae933b-adcf-4c07-b810-666e79bc937b' and jm.TBZX='国际业务' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  GJYWFZZX= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='3fae933b-adcf-4c07-b810-666e79bc937b' and jm.TBZX='业务发展中心' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
//      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  GJHZZX= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.TBZX='战略合作中心' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  JRHJ= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='25f0bd69-0c18-46bb-9f9d-d6933c238bb1' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      //DBSql.update("update BO_EU_ZJJHJT_HZ zz set  JRJTSW= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='25f0bd69-0c18-46bb-9f9d-d6933c238bb1' and jm.TBZX='金融业务' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
   // DBSql.update("update BO_EU_ZJJHJT_HZ zz set  JRYW= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='25f0bd69-0c18-46bb-9f9d-d6933c238bb1' and jm.TBZX='金融业务' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      
	  System.out.println("com.tojoy.apps.fundingplan.event_updatesql：" + "update BO_EU_ZJJHJT_HZ zz set  JRYW= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='25f0bd69-0c18-46bb-9f9d-d6933c238bb1' and jm.TBZX='金融业务' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
	  DBSql.update("update BO_EU_ZJJHJT_HZ zz set  JRYW= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='25f0bd69-0c18-46bb-9f9d-d6933c238bb1' and jm.TBZX='金融业务' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
	
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  ZHQF= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT='7e004371-dbf1-4129-a685-140d50924720' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");

      
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  WLSGY= (select  sum("+sgy+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'      )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  WLYJDSM= (select  sum("+bn+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  WLYNSM= (select  sum("+yn+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'   )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      DBSql.update("update BO_EU_ZJJHJT_HZ zz set  TJHJ= (select  sum("+yf+")  from  BO_EU_YWXTB_Z jz,BO_EU_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1' and SSYF like '"+df+"%' and zz.BM=jz.bm  and  jz.bm<>'0'   and  jz.PROCESSDEFID='obj_21cecbb834b64aba8650e652dd9d1555'    and jm.SSJT<>'7e004371-dbf1-4129-a685-140d50924720' )  where zz.TATUE='1'  and   zz.BM<>'2'  ");
      
      
    return true;
  }
}