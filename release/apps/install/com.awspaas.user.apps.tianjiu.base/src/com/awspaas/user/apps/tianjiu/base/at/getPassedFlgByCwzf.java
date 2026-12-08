package com.awspaas.user.apps.tianjiu.base.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.RuleAPI;
import java.io.PrintStream;
import java.math.BigDecimal;
import java.util.List;

public class getPassedFlgByCwzf extends AbstExpression
{
    public String getDescription()
    {
        return "按配置的财务决策权限和财务支付审批规则判断是否经办当前审批节点";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getPassedFlgByCwzf(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    public String execute(String expression)
            throws AWSExpressionException
    {
        String strSlId = getParameter(expression, 1);
        String strJcwd = getParameter(expression, 2);
        String strSpNode = getParameter(expression, 3);
        String strDgGr = getParameter(expression, 4);
        String strFkmSql = "";
        System.out.println("getPassedFlgByCwzf==111==========" + strSlId);
        if ("1".equals(strDgGr))
            strFkmSql = "select OPERATOR,TOTAL_PAYMENT from BO_EU_APMGT_DGM where BINDID='" + strSlId + "'";
        else {
            strFkmSql = "select OPERATOR,TOTAL_PAYMENT from BO_EU_APMGT_YGM where BINDID='" + strSlId + "'";
        }
        RowMap rmFkm = DBSql.getMap(strFkmSql, new Object[0]);
        String strJbr = rmFkm.getString("OPERATOR");
        String strFkhj = rmFkm.getString("TOTAL_PAYMENT");
        String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID = '" + strJbr + "'";
        String strDepId = DBSql.getString(strDeptSql);

        // 部门Id路径
        String strDeptPath = SDK.getRuleAPI().executeAtScript("@departmentPathId(" + "org," + strDepId + ")");
        System.out.println("com.awspaas.user.apps.tianjiu.base.at.getPassedFlgByCwzf_strDeptPath:"+strDeptPath);
        String strDeptPathDept = SDK.getRuleAPI().executeAtScript("@departmentPathName(" + "org," + strDepId + ")");
        System.out.println("com.awspaas.user.apps.tianjiu.base.at.getPassedFlgByCwzf_strDeptPathDept:"+strDeptPathDept);
        String[] arrDepPathId = strDeptPath.split("/");
        String strJtId = arrDepPathId[0];
        String strYjId = "";
        if (arrDepPathId.length > 1) {
            strYjId = arrDepPathId[1];
        }
        String  strFqrJtSql="";
        if(strDeptPathDept.indexOf("企服总部")!=-1&&strDeptPathDept.indexOf("网科集团")!=-1){
            strFqrJtSql = "select id from ORGDEPARTMENT where  DEPARTMENTNAME='网科集团' and parentdepartmentid <>'0'";
            strYjId=DBSql.getString(strFqrJtSql);
            strJtId = arrDepPathId[1];
            if (arrDepPathId.length > 2) {
                strYjId = arrDepPathId[2];
            }
        }
        if(strDeptPathDept.indexOf("企服总部")!=-1&&strDeptPathDept.indexOf("平台集团")!=-1){
            strFqrJtSql = "select id from ORGDEPARTMENT where  DEPARTMENTNAME='平台集团' and  parentdepartmentid <>'0'";
            strYjId=DBSql.getString(strFqrJtSql);
            strJtId = arrDepPathId[1];
            if (arrDepPathId.length > 3) {
                strYjId = arrDepPathId[3];
            }
        }

        System.out.println("getPassedFlgByCwzf==222==========" + strSlId);
        System.out.println("com.awspaas.user.apps.tianjiu.base.at.getPassedFlgByCwzf-strYjId：" + strYjId);
        String strZgSql = "";
        String strZfSql = "";
        String strTtpk = "";

        if ("1".equals(strDgGr)) {
            strZgSql = "select PURPOSE_PK from BO_EU_APMGT_DGPD where BINDID='" + strSlId + "'";
        }
        else
        {
            strZgSql = "select PURPOSE_PK from BO_EU_APMGT_YGPD where BINDID='" + strSlId + "'";
        }

        System.out.println("getPassedFlgByCwzf==333==========" + strSlId);
        List<RowMap> lsYtData = DBSql.getMaps(strZgSql, new Object[0]);

        for (RowMap rmYtData : lsYtData) {
            strTtpk = rmYtData.getString("PURPOSE_PK");
            String strNodeSql = "select GZYWXBM,YTSP_NODE from BO_EU_CWZFGZ where GZJTNO='" + strJtId + "' and GZYTPK='" + strTtpk + "' and INSTR(YTSP_NODE,'" + strSpNode + "')>0";

            List<RowMap> lsGz = DBSql.getMaps(strNodeSql, new Object[0]);
            boolean isPassedFlg = false;
            System.out.println("getPassedFlgByCwzf==444==========" + strNodeSql);
            if (lsGz.size() > 0) {
                for (RowMap rmTmp : lsGz) {
                    System.out.println("getPassedFlgByCwzf==555==========" + rmTmp.get("GZYWXBM") + "===" + strYjId);
                    if (UtilString.isEmpty(rmTmp.get("GZYWXBM"))) {
                        isPassedFlg = true;
                    }
                    else if (strYjId.equals(rmTmp.getString("GZYWXBM"))) {
                        isPassedFlg = true;
                    }
                }
            }

            if (isPassedFlg)
            {
                String strJcSql = "";
                if ("JCWD01".equals(strJcwd)) {
                    strJcSql = "select D.JCJE from BO_EU_CWJCQX_M M,BO_EU_CWJCQX_D D  where M.BINDID=D.BINDID and D.JCWD='JCWD01' and M.JCJTNO='" + strJtId + "' and M.JCGNMK='ZTGN002' and JCJS='" + strSpNode + "'";
                }
                else
                {
                    strJcSql = "select D.JCJE from BO_EU_CWJCQX_M M,BO_EU_CWJCQX_D D  where M.BINDID=D.BINDID and D.JCWD='JCWD02' and M.JCJTNO='" + strJtId + "' and M.JCGNMK='ZTGN002' and JCBMNO='" + strYjId + "' and JCJS='" + strSpNode + "'";
                }

                String strJcje = DBSql.getString(strJcSql);
                System.out.println("strJcje============" + strJcje);
                System.out.println("strFkhj============" + strFkhj);
                System.out.println("com.awspaas.user.apps.tianjiu.base.at.getPassedFlgByCwzf——strJcSql============" + strJcSql);
                if (UtilString.isNotEmpty(strJcje))
                {
                    BigDecimal bdJcje = new BigDecimal(strJcje);
                    BigDecimal bdFkhj = new BigDecimal(strFkhj);
                    if (bdFkhj.compareTo(bdJcje) >= 0) {
                        return "1";
                    }
                    System.out.println("bdFkhj.compareTo(bdJcje) ============" + bdFkhj.compareTo(bdJcje));
                }
            }
        }

        return "0";
    }
}