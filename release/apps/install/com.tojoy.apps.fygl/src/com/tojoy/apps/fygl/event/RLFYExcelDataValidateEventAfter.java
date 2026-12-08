package com.tojoy.apps.fygl.event;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.Map;

import com.actionsoft.bpms.dw.exec.event.ideimport.DataWindowAfterImport;
import com.actionsoft.bpms.dw.exec.imp.model.ImportModel;
import com.actionsoft.bpms.server.UserContext;
import com.tojoy.apps.fygl.util.baseUtil;

public class RLFYExcelDataValidateEventAfter extends DataWindowAfterImport 
{
  public String getDescription()
  {
    return "人力成本及成本费用支出通用导入后事件";
  }

  public String getProvider() {
    return "梁雪冬";
  }

  public String getVersion() {
    return "1.0";
  }

  /**
   * 导入后事件
   * 
   * @param me 用户上下文
   * @param processDefId 流程定义id
   * @param formDefId 表单定义id
   * @param importModels 导入的数据
  * @param type 导入类型，add 新增 update 更新
  * @param extendParams 预留扩展参数
   * 说明： 1.必须继承类 com.actionsoft.bpms.dw.exec.event.ideimport.DataWindowAfterImport 
   *
   */
 
  
  public static boolean isValidDate(String dateStr) {
      DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
      try {
          LocalDate.parse(dateStr, formatter); // 尝试解析日期字符串
          return true; // 如果不抛出异常，则日期格式有效
      } catch (DateTimeParseException e) {
          return false; // 抛出异常，则日期格式无效
      }
  }

@Override
public void excute(UserContext arg0, String arg1, String arg2,
		List<ImportModel> arg3, String arg4, Map<String, Object> arg5) {
	// TODO Auto-generated method stub
	
	baseUtil.hxzxsDR();
	
   }
}