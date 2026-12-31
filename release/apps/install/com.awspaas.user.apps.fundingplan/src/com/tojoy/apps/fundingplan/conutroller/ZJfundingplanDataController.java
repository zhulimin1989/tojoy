package com.tojoy.apps.fundingplan.conutroller;


import java.util.List;

import net.sf.json.JSONObject;
import org.quartz.JobExecutionException;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fundingplan.util.YsBaseUtil;
import com.tojoy.apps.fundingplan.util.baseUtil;
import com.tojoy.apps.fundingplan.util.publicBaseUtil;

@Controller
public class ZJfundingplanDataController {

    //生成数据表

    public String zxhtordjChange(UserContext me, String BindId) {
        String strAccount = me.getUID();
        ResponseObject ro = ResponseObject.newOkResponse();
//		   Calendar cal = Calendar.getInstance();  // 获取当前时间的Calendar实例
//		   int SSYF = cal.get(Calendar.MONTH)+1;  // 获取月份
//		   String sql="SELECT COUNT(*) FROM BO_EU_ZXJTB_M WHERE EXTRACT(YEAR FROM CREATEDATE) = EXTRACT(YEAR FROM SYSDATE)"+
//"AND EXTRACT(MONTH FROM CREATEDATE) = EXTRACT(MONTH FROM SYSDATE) and SSYF='"+SSYF+"' and CREATEUSER='"+strAccount+"' and LCZT<>'2'";
//			String  state=DBSql.getString(sql);
//			
//			System.out.println("com.awspaas.user.apps.fundingplan.zxtbhz_sql:"+sql);
//			if(!state.equals("0")){
//				 ro.err("本月已经提过中心提报，如需重新提交请作废该提报方可重新发起本月提报。");
//	        	 return ro.toString();
//			}


        String strTitle = me.getUserName() + "业务线提报数据表";
        String strProcessdefid = "obj_acdfb41453874e2fbdfb2440e0fd64c4";
        ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
                strTitle);
        TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
        SDK.getTaskAPI().setTrash(taskInst.getId(), false);
        SDK.getProcessAPI().setTrash(processInst.getId(), false);

        SDK.getBOAPI().query("BO_EU_YWXTB_M").bindId(BindId).copyTo("BO_EU_YWXTB_M", processInst).exec();
        SDK.getBOAPI().query("BO_EU_YWXTB_Z").bindId(BindId).copyTo("BO_EU_YWXTB_Z", processInst).exec();

        String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
                1, "", "", "");
        JSONObject joUrl = new JSONObject();
        joUrl.put("formUrl", strFormUrl);
        ro.ok("中心提报发起成功!");
        ro.setData(joUrl);
        return ro.toString();
    }

    //集团提报
    @Mapping("com.awspaas.user.apps.fundingplan.zj_jttbhz")
    public String htordjChange(UserContext me, String bind, String SSYF, String SSJT) {

        String strTitle = me.getUserName() + "发起的提报流程";
        String strProcessdefid = "obj_c00edeba24aa4540acf86560bc796f93";
        String strAccount = "admin";


        ResponseObject ro = ResponseObject.newOkResponse();
        String sql = "SELECT COUNT(*) FROM BO_EU_JTTB_M WHERE SSYF like '" + SSYF + "%'  and SSJT='" + SSJT + "' and LCZT<>'2' and SFYS='0'";
        String state = DBSql.getString(sql);
        if (!state.equals("0")) {
            ro.err("本月已经提过集团提报，如需重新提交请作废该提报方可重新发起提报。");
            return ro.toString();
        }

        bind = bind.replaceAll("&#39;", "'");
        ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
                strTitle);
        TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
        SDK.getTaskAPI().setTrash(taskInst.getId(), false);
        SDK.getProcessAPI().setTrash(processInst.getId(), false);


        // 去掉首尾括号
        String trimmed = bind.substring(1, bind.length() - 1);

        // 使用逗号分隔字符串
        String[] uuids = trimmed.split(",");

        // 遍历并打印每个 UUID
        for (String uuid : uuids) {
            // 去掉每个 UUID 两端的单引号
            String cleanedUuid = uuid.trim().replace("'", "");
            System.out.println("提取到的 UUID: " + cleanedUuid);
            zxhtordjChange(me, cleanedUuid);


        }


        String BindId = DBSql.getString("select bindid  from  BO_EU_TBFJMB where JTTBMB='0' ORDER BY CREATEDATE DESC ");
        SDK.getBOAPI().query("BO_EU_TBMBMX").bindId(BindId).copyTo("BO_EU_JTTB_Z", processInst).exec();
        //获取bindId
        String bindId = processInst.getId();


        DBSql.update("update BO_EU_JTTB_M    set SSYF='" + SSYF + "'  where   bindid='" + bindId + "'  ");
        DBSql.update("update BO_EU_JTTB_M    set SSJT='" + SSJT + "'  where   bindid='" + bindId + "'  ");
        DBSql.update("update BO_EU_JTTB_M    set SFYS='0'  where   bindid='" + bindId + "'  ");
        BO boFkbxm = new BO();
        boFkbxm.set("SSYF", SSYF); // 所属月份
        boFkbxm.set("SSJT", SSJT); // 所属月份
//            SDK.getBOAPI().create("BO_EU_JTTB_M", boFkbxm, bindId, "");
        SDK.getBOAPI().create("BO_EU_JTTB_M", boFkbxm, processInst, me);

        DBSql.update("update BO_EU_JTTB_Z tgt   set ONE=(select NVL(sum(ONE), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in " + bind + " and BM<>'0')  where bindid='" + bindId + "' and BM<>'0' ");
        DBSql.update("update BO_EU_JTTB_Z tgt   set TWO=(select NVL(sum(TWO), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in " + bind + " and BM<>'0')  where bindid='" + bindId + "' and BM<>'0' ");
        DBSql.update("update BO_EU_JTTB_Z tgt   set THREE=(select NVL(sum(THREE), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in " + bind + " and BM<>'0')  where bindid='" + bindId + "' and BM<>'0' ");
        DBSql.update("update BO_EU_JTTB_Z tgt   set FOUR=(select NVL(sum(FOUR), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in " + bind + " and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
        DBSql.update("update BO_EU_JTTB_Z tgt   set FIVE=(select NVL(sum(FIVE), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in " + bind + " and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");

        DBSql.update("update BO_EU_JTTB_Z tgt   set SIX=(select NVL(sum(SIX), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in " + bind + " and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
        DBSql.update("update BO_EU_JTTB_Z tgt   set SEVEN=(select NVL(sum(SEVEN), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in " + bind + " and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
        DBSql.update("update BO_EU_JTTB_Z tgt   set EIGHT=(select NVL(sum(EIGHT), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in " + bind + " and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
        DBSql.update("update BO_EU_JTTB_Z tgt   set NINE=(select NVL(sum(NINE), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in " + bind + " and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
        DBSql.update("update BO_EU_JTTB_Z tgt   set TEN=(select NVL(sum(TEN), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in " + bind + " and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
        DBSql.update("update BO_EU_JTTB_Z tgt   set ELEVEN=(select NVL(sum(ELEVEN), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in " + bind + " and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");
        DBSql.update("update BO_EU_JTTB_Z tgt   set TWELVE=(select NVL(sum(TWELVE), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in " + bind + " and BM<>'0')  where bindid='" + bindId + "'  and BM<>'0'");


        DBSql.update("update BO_EU_JTTB_Z set  HJ=ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE  where  BINDID='" + bindId + "'");
//		        
//		        String HJywjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//		        DBSql.update("update BO_EU_JTTB_Z set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//		        
//		        String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//		        DBSql.update("update BO_EU_JTTB_Z set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");
//	        
        String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
                1, "", "", "");
        JSONObject joUrl = new JSONObject();
        joUrl.put("formUrl", strFormUrl);
        ro.ok("集团提报发起成功!");
        ro.setData(joUrl);


        SDK.getProcessAPI().cancelById(processInst.getId(), "admin");
        return ro.toString();
    }


    public void zxhtordjUp(String bindId) throws Exception {


        //获取bindId
        String BindId = DBSql.getString("select bindid  from  BO_EU_TBFJMB where JTTBMB='1' ORDER BY CREATEDATE DESC ");
        String s = DBSql.getString("select count(*) from  BO_EU_YWXTB_Z where bindid='" + bindId + "'");
        if ("0".equals(s)) {
            SDK.getBOAPI().query("BO_EU_TBMBMX").bindId(BindId).copyTo("BO_EU_YWXTB_Z", bindId).exec();

        }

        //收支类型
        String SZLX = DBSql.getString("select SZLX  from  BO_EU_YWXTB_M  where  bindid='" + bindId + "'");
        String BM = "";
        if ("到款".equals(SZLX)) {
            BM = "2.1";
        } else {
            BM = "2.2";

        }


        DBSql.update("update   BO_EU_YWXTB_Z z  set HJ=(select   SUM(JE)  from  BO_EU_ZJYWTB_S s where  z.ZBMC=s.ZBMC  and s.bindid=z.bindid and s.BM  like '" + BM + "%')  where  z.bindid='" + bindId + "' ");


//	         publicBaseUtil.saveAfterZX(bindId,"BO_EU_YWXTB_Z");

    }


    //回写指定月份的数据
    @Mapping("com.awspaas.user.apps.fundingplan.fjthxzx")
    public String fjthxzx(UserContext me) throws Exception {
        ResponseObject ro = ResponseObject.newOkResponse();
        String strGzjfSql = "select * from BO_EU_ZXSHX_YSZX where STATU='0'";
        List<RowMap> dataList0 = DBSql.getMaps(strGzjfSql);
        if (dataList0 != null && dataList0.size() > 0) {
            for (RowMap rowMap : dataList0) {
                String SSYF = rowMap.getString("ZXSJ"); // 执行时间
                String bindid = rowMap.getString("BINDID"); // 流程实例ID
                DBSql.update("update  BO_EU_ZXSHX_YSZX   set  STATU='3'   where  bindid='" + bindid + "'");
                boolean hxSuccess = true;
                try {
                    String BO_EU_ZXHX_sql = " SELECT * from  BO_EU_ZXHX  WHERE bindid='" + bindid + "' ";
                    List<RowMap> dataList = DBSql.getMaps(BO_EU_ZXHX_sql);

                    if (dataList != null && dataList.size() > 0) {
                        for (RowMap rowMap1 : dataList) {
                            String SSJT = rowMap1.getString("SSJT");
                            //预算对公开始
                            System.out.println("预算回写对公开始！！！！");
                            YsBaseUtil.YSDGywx(SSYF, SSJT);
                            YsBaseUtil.YSDGywxOld(SSYF, SSJT);
                            System.out.println("预算回写对公结束！！！！");
                            System.out.println("预算回写员工开始！！！！");
                            YsBaseUtil.YsSK(SSYF, SSJT);
                            System.out.println("预算回写员工结束！！！！");
                            System.out.println("预算回写收款开始！！！！");
                            YsBaseUtil.YSyg(SSYF, SSJT);
                            System.out.println("预算回写收款结束！！！！");
                            System.out.println("预算经营分摊开始！！！！");
                            YsBaseUtil.YSyy(SSYF, SSJT);
                            System.out.println("预算经营分摊收款结束！！！！");
                        }
                    }


                } catch (Exception e) {
                    hxSuccess = false;
                    e.printStackTrace();
                }

                YsBaseUtil.sumYSJt();
                String sql = "";
//	           	String sql=" SELECT * from  BO_EU_YS_YWXTB_M  WHERE ISEND='1' ";
//			    List<RowMap> dataList1 = DBSql.getMaps(sql);
//			    
//			    if  (dataList1 != null && dataList1.size() > 0) {
//					 for (RowMap rowMap1 : dataList1) {
//						 String bid=rowMap1.getString("BINDID"); 
//						 
//						 try {
//							publicBaseUtil.saveAfterZX(bid,"BO_EU_YS_YWXTB_Z");
//						} catch (Exception e) {
//							// TODO Auto-generated catch block
//							e.printStackTrace();
//						}
//					    }
//					 }

                System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:" + "对公业务线汇总计算回写补偿开始");
                sql = "select  bindid from  BO_EU_YS_YWXTB_M where  isend='1'  ";
                List<RowMap> dataList = DBSql.getMaps(sql);

                if (dataList != null && dataList.size() > 0) {
                    for (RowMap rowMap1 : dataList) {
                        String fkbid = rowMap1.getString("bindid");
                        try {
                            baseUtil.saveAfterZXHX(fkbid, "BO_EU_YS_YWXTB_Z");
                            publicBaseUtil.saveAfterZX(fkbid, "BO_EU_YS_YWXTB_Z");
                        } catch (Exception e) {
                            hxSuccess = false;
                            e.printStackTrace();
                        }
                    }
                }
                DBSql.update(" update BO_EU_YS_YWXTB_Z set  HJM=NVL(ONEM, 0) + NVL(TWOM, 0) + NVL(THREEM, 0) + NVL(FOURM, 0) + NVL(FIVEM, 0) + NVL(SIXM, 0) + NVL(SEVENM, 0) + NVL(EIGHTM, 0) + NVL(NINEM, 0) + NVL(TENM, 0) + NVL(ELEVENM, 0) + NVL(TWELVEM, 0) where bindid in (select bindid from BO_EU_YS_YWXTB_M where isend='1')");
                if (hxSuccess) {
                    DBSql.update("update  BO_EU_ZXSHX_YSZX   set  STATU='1'  where  bindid='" + bindid + "'");
                } else {
                    DBSql.update("update  BO_EU_ZXSHX_YSZX   set  STATU='0'  where  bindid='" + bindid + "'");
                }

            }

        } else {
            ro.ok("当前没有待回写的数据！");
            return ro.toString();
        }

        JSONObject joUrl = new JSONObject();
        ro.ok("执行回写功能发起成功!");
        ro.setData(joUrl);

        return ro.toString();


    }

}

