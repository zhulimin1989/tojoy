package com.tojoy.apps.fundingplan.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

public class getDateInterval‌ extends AbstExpression {
    public String getDescription() {
        return "获取预算时间区间";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public getDateInterval‌(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        // 获取当前日期
        LocalDate currentDate = LocalDate.now();
    	 int currentYear = currentDate.getYear();
    	 int currentMonth = currentDate.getMonthValue();
        String result="";
        if (currentMonth < 3) {
            // 如果当前月份小于3，输出（当前年-1）'03'-'当前年' '02'
            String startYear = String.valueOf(currentYear - 1);
            result = startYear + "03-" + currentYear + "02";
        } else {
            // 如果当前月份大于3，输出'2026' '03'-'2027' '02'
            String startYear = String.valueOf(currentYear);
            String endYear = String.valueOf(currentYear + 1);
            result = startYear + "03-" + endYear + "02";
        }
        return result;
    }
}
