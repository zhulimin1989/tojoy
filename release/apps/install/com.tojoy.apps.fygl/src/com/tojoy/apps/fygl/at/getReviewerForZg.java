package com.tojoy.apps.fygl.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;

import java.util.List;

public class getReviewerForZg extends AbstExpression {
    public String getDescription() {
        return "根据所属集团和合同分类获取专岗审批人";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getReviewerForZg(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
        // TODO Auto-generated constructor stub
    }

    @Override
    public String execute(String arg0) throws AWSExpressionException {
        String strOrgId = getParameter(arg0, 1); // 所属集团
        String strHtfl = getParameter(arg0, 2); // 合同分类
        String strJtfl = "";
        if (strOrgId.indexOf("天九总部") >= 0) {
            strJtfl = "QX";
        }
        if (strOrgId.indexOf("通航集团") >= 0) {
            strJtfl = "TH";
        }
        if (strOrgId.indexOf("数科集团") >= 0) {
            strJtfl = "SK";
        }
        if (strOrgId.indexOf("康旅科技") >= 0) {
            strJtfl = "YB";
        }
        if (strOrgId.indexOf("健康管理集团") >= 0) {
            strJtfl = "JK";
        }
        if (strOrgId.indexOf("企服总部") >= 0) {
            if (strOrgId.indexOf("开发集团-") >= 0) {
                strJtfl = "KF";
            } else {
                strJtfl = "QF";
            }
        }

        if (strOrgId.indexOf("网科集团") >= 0) {
            strJtfl = "WK";
        }
        if (strOrgId.indexOf("平台集团") >= 0) {
            strJtfl = "PT";
        }
        if (strOrgId.indexOf("电商集团") >= 0 || strOrgId.indexOf("康老板健康科技集团") >= 0) {
            if (strOrgId.indexOf("锦上公司") >= 0) {
                strJtfl = "JS";
            } else if (strOrgId.indexOf("氧吧酒店事业部") >= 0 || strOrgId.indexOf("康旅科技") >= 0) {
                strJtfl = "YB";
            } else {
                strJtfl = "DS";
            }
        }
        if (strOrgId.indexOf("锦上") >= 0) {
            strJtfl = "JS";
        }
        String strSql = "select ZGSPR from BO_TJ_HT_JTJCPZ where (HTFL='" + strHtfl + "'  or DJ_TYPE_NM='" + strHtfl + "') and JTFL='" + strJtfl
                + "'";
        List<RowMap> lsZgData = DBSql.getMaps(strSql, new Object[]{});
        if (lsZgData.size() > 0) {
            String strZguser = "";
            for (RowMap rmZg : lsZgData) {
                strZguser = rmZg.getString("ZGSPR");
                break;
            }
            return strZguser;
        } else {
            return "admin";
        }
    }
}
