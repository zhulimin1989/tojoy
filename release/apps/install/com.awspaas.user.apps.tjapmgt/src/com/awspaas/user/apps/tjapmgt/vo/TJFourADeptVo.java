package com.awspaas.user.apps.tjapmgt.vo;

import java.io.Serializable;

/**
 * 4A 部门层级信息。
 */
public class TJFourADeptVo implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 4A 部门ID（按业务口径取 ORGDEPARTMENT.DEPARTMENTNO）。
     */
    private String fourADeptId;

    /**
     * 4A 部门名称。
     */
    private String fourADeptName;

    /**
     * 4A 上级部门ID。
     */
    private String fourADeptPid;

    /**
     * 4A 上级部门名称。
     */
    private String fourADeptPName;

    /**
     * 部门费用属性: 01管理费用 02销售费用 03研发费用 04主营业务成本
     */
    private String deptExpenseAttribute;

    public String getFourADeptId() {
        return fourADeptId;
    }

    public void setFourADeptId(String fourADeptId) {
        this.fourADeptId = fourADeptId;
    }

    public String getFourADeptName() {
        return fourADeptName;
    }

    public void setFourADeptName(String fourADeptName) {
        this.fourADeptName = fourADeptName;
    }

    public String getFourADeptPid() {
        return fourADeptPid;
    }

    public void setFourADeptPid(String fourADeptPid) {
        this.fourADeptPid = fourADeptPid;
    }

    public String getFourADeptPName() {
        return fourADeptPName;
    }

    public void setFourADeptPName(String fourADeptPName) {
        this.fourADeptPName = fourADeptPName;
    }

    public String getDeptExpenseAttribute() {
        return deptExpenseAttribute;
    }

    public void setDeptExpenseAttribute(String deptExpenseAttribute) {
        this.deptExpenseAttribute = deptExpenseAttribute;
    }
}
