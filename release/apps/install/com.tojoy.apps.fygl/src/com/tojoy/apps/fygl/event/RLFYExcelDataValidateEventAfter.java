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

public class RLFYExcelDataValidateEventAfter extends DataWindowAfterImport {

    public String getDescription() {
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
     * @param dateStr 字符串日期
     *
     */
    public static boolean isValidDate(String dateStr) {
        try {
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
            LocalDate.parse(dateStr, formatter);
            return true;
        } catch (DateTimeParseException e) {
            return false;
        }
    }

    @Override
    public void excute(UserContext arg0, String arg1, String arg2,
                       List<ImportModel> arg3, String arg4, Map<String, Object> arg5) {
        baseUtil.hxzxsDR();

    }
}