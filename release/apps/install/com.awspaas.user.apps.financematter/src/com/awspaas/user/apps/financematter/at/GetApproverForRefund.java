package com.awspaas.user.apps.financematter.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

public class GetApproverForRefund extends AbstExpression {
    public GetApproverForRefund(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    /**
     * 按部门找审批人逻辑
     **/
    private String getApproverByDept(String dept, String roleId) {
        String strByApprover = "";
        String strSql = "";
        Map<String, Object> mapByDirector = null;
        List<RowMap> lsByDirector = null;
        strSql = "SELECT USERID FROM ORGUSERMAP WHERE DEPARTMENTID='" + dept + "' AND ROLEID='" + roleId + "'";
        lsByDirector = DBSql.getMaps(strSql, mapByDirector);
        if (lsByDirector.size() > 0) {
            for (int j = 0; j < lsByDirector.size(); j++) {
                if (j == 0) {
                    strByApprover += ((RowMap) lsByDirector.get(j)).getString("USERID");
                } else {
                    strByApprover += " " + ((RowMap) lsByDirector.get(j)).getString("USERID");
                }
            }
        }
        return strByApprover;
    }

    /**
     * 按退款类别找审批人逻辑
     **/
    private String getPartTimeInfo(String category, String roleId, String procsDef) {
        String strPtiApprover = "";
        Map<String, Object> mapPtiDirector = null;
        List<RowMap> lsPtiDirector = null;
        String partTimeSql = "SELECT USERID FROM BO_EU_REFUND_APPROVER WHERE REFUND_CATEGORY='" + category
                + "' AND REFUND_ROLE='" + roleId + "' AND REFUND_PROCESSDEFID='" + procsDef + "'";
        System.out.println("按退款类别找审批人逻辑SQL" + partTimeSql);
        lsPtiDirector = DBSql.getMaps(partTimeSql, mapPtiDirector);
        if (lsPtiDirector.size() > 0) {
            for (int j = 0; j < lsPtiDirector.size(); j++) {
                if (j == 0) {
                    strPtiApprover += ((RowMap) lsPtiDirector.get(j)).getString("USERID");
                } else {
                    strPtiApprover += " " + ((RowMap) lsPtiDirector.get(j)).getString("USERID");
                }
            }
        }

        return strPtiApprover;
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        String strBindId = getParameter(s, 1); // 退款流程实例ID
        String strRole = getParameter(s, 2); // 角色

        String strDefId = SDK.getProcessAPI().getVariable(strBindId, "refundDefid").toString(); // 退款流程定义ID
        String strRefundProcess = SDK.getProcessAPI().getVariable(strBindId, "refundProcess").toString(); // 退款流程
        String strRefundAmount = SDK.getProcessAPI().getVariable(strBindId, "refundAmount").toString(); // 退款金额
//		String strFrDwId = SDK.getProcessAPI().getVariable(strBindId, "dueCompanyId").toString(); // 法人单位PK
        String strApplicant = SDK.getProcessAPI().getVariable(strBindId, "applicantId").toString(); // 申请人
        String strAssoAccNo = SDK.getProcessAPI().getVariable(strBindId, "assoManagerAccountNo").toString(); // 联营经理账号
        // 退款金额转换
        BigDecimal bgRefundAmount = new BigDecimal(strRefundAmount);
        // 获取经办人部门数据
        String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID = '" + strApplicant + "'";
        String strDepId = DBSql.getString(strDeptSql); // 经办人部门ID
        String[] arrDepPathId;
        // 部门Id路径
        String strDeptPath = SDK.getRuleAPI().executeAtScript("@departmentPathId(" + "org," + strDepId + ")");
        arrDepPathId = strDeptPath.split("/");
        String strJtId = ""; // 集团ID
        String strZxId = ""; // 中心ID
        String strApprover = "";
        List<RowMap> lsDirector = null;
        Map<String, Object> mapDirector = null;

        int i = 0;
        for (String strDep : arrDepPathId) {
            if (i == 0) {
                strJtId = strDep;
            }
            if (i == 1) {
                strZxId = strDep;
            }
            i++;
        }
        /**
         * 客服经理(RFD001) 财务官(RFD002) 联营经理(RFD003) 运营总监(RFD004) 运营总经理(RFD005) 业绩经理(RFD006)
         * 产品线总经理、销售方总经理(RFD007) 股权核算(RFD008) 产品线总裁、销售方总裁(RFD009) 销售方CEO(RFD010)
         * 产品线董事长、销售方董事长(RFD011) 财务负责人(RFD012) 出纳(RFD013) 客户中心总经理(RFD014) 综合管理岗(RFD015)
         * 供应链总经理(RFD016) 财务经理(RFD017)
         **/
        if ("RFD003".equals(strRole)) {
            strApprover = strAssoAccNo;
//		} else if ("RFD002".equals(strRole) || "RFD012".equals(strRole)) {
//			/* 按退款的法人单位为规则找审批人 */
//			String strRoleId1 = "";
//			if ("RFD002".equals(strRole)) {
//				strRoleId1 = "07c2498b-2377-4c26-a2e9-e9c9aa7395bf";
//			} else {
//				strRoleId1 = "1b73a042-0a2d-429e-9ceb-7c5779221698";
//			}
//			String strSql = "SELECT USERID FROM ORGDEPARTMENT,ORGUSERMAP WHERE ORGDEPARTMENT.ID=ORGUSERMAP.DEPARTMENTID AND ROLEID='"
//					+ strRoleId1 + "' AND EXT2='4' AND DEPARTMENTNO='" + strFrDwId + "'";
//			lsDirector = DBSql.getMaps(strSql, mapDirector);
//			if (lsDirector.size() > 0) {
//				for (int j = 0; j < lsDirector.size(); j++) {
//					if (j == 0) {
//						strApprover += ((RowMap) lsDirector.get(j)).getString("USERID");
//					} else {
//						strApprover += " " + ((RowMap) lsDirector.get(j)).getString("USERID");
//					}
//				}
//			}
        } else if ("RFD009".equals(strRole) || "RFD010".equals(strRole) || "RFD011".equals(strRole)) {
            /* 按组织架构为规则找审批人 */
            String strRoleId2 = "";
            if ("RFD009".equals(strRole)) {
                strRoleId2 = "d05c949c-904f-46f8-b2ff-fc2572b807fd";
            } else if ("RFD010".equals(strRole)) {
                strRoleId2 = "e098d6ac-797e-4da7-bf8e-f038d46e75b8";
            } else {
                strRoleId2 = "b42a9cb7-4997-4afc-ac8f-f79212a7a265";
            }
            String strAuthSql = "SELECT AUTHORIZED_AMOUNT FROM BO_EU_REFUND_AMT_AUTH WHERE REFUND_CATEGORY='"
                    + strRefundProcess + "' AND REFUND_PROCESSDEFID='" + strDefId + "' AND REFUND_ROLE='" + strRole
                    + "'";
            System.out.println("strAuthSql:" + strAuthSql);
            String strAuthAmt = DBSql.getString(strAuthSql);
            System.out.println("strAuthAmt:" + strAuthAmt);
            boolean bGetFlg = false;
            if (UtilString.isNotEmpty(strAuthAmt)) {
                BigDecimal bgBaseAmount = new BigDecimal(strAuthAmt);
                System.out.print(bgRefundAmount + "|" + bgBaseAmount);
                if (bgRefundAmount.compareTo(bgBaseAmount) >= 0) {
                    bGetFlg = true;
                } else {
                    bGetFlg = false;
                }
            } else {
                bGetFlg = true;
            }
            if (bGetFlg) {
                System.out.println("strJtId:" + strJtId);
                System.out.println("strRoleId2:" + strRoleId2);
                strApprover = getApproverByDept(strJtId, strRoleId2);
            }
        } else if ("RFD007".equals(strRole)) {
            /* 按一级单位为规则找产品线总经理、销售方总经理 */
            String strSql = "";
            strSql += "SELECT USERID FROM ORGUSER WHERE ISMANAGER = '1' AND DEPARTMENTID='" + strZxId + "' ";
            strSql += " UNION ALL ";
            strSql += "SELECT USERID FROM ORGUSERMAP WHERE ISMANAGER = '1' AND DEPARTMENTID='" + strZxId + "'";

            lsDirector = DBSql.getMaps(strSql, mapDirector);
            if (lsDirector.size() > 0) {
                for (int j = 0; j < lsDirector.size(); j++) {
                    if (j == 0) {
                        strApprover += ((RowMap) lsDirector.get(j)).getString("USERID");
                    } else {
                        strApprover += " " + ((RowMap) lsDirector.get(j)).getString("USERID");
                    }
                }
            }
        } else {
            /* 按BO_EU_REFUND_APPROVER中配置规则找审批人 */
            strApprover = getPartTimeInfo(strRefundProcess, strRole, strDefId);
        }

        return strApprover;
    }
}
