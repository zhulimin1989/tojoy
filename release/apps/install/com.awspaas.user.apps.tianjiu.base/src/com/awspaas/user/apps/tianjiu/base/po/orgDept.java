package com.awspaas.user.apps.tianjiu.base.po;

/**
 * 部门
 * 
 * @author lingyun.zhang
 * @date 2021-8-18 创建
 */
public class orgDept {
	public String ceo;
	public String ceo_workno;
	public String dept_child_name;
	public String dept_father_name;
	public String dept_level;
	public String dept_hierarchy_level_id;
	public String dept_hierarchy_level_name;
	public String dsz;
	public String dsz_workno;
	public String fgld;
	public String fgld_workno;
	public String fifthcharg;
	public String fifthcharg_workno;
	public String firstcharg;
	public String firstcharg_workno;
	public String fourthcharg;
	public String fourthcharg_workno;
	public String hrbp;
	public String hrbp_workno;
	public String hrbpzj;
	public String hrbpzj_workno;
	public String id;
	public String longName;
	public String name;
	public String orgType;
	public String orgcode;
	public String parentId;
	public String parentName;
	public String pk_dept_child;
	public String pk_dept_father;
	public String pk_org;
	public String postcode;
	public String principal;
	public String principal_name;
	public String secondcharg;
	public String secondcharg_workno;
	public String status;
	public String supOrgCode;
	public String thirdcharg;
	public String thirdcharg_workno;
	public String updateTime;
	public String zc;
	public String zc_workno;
	public String getCeo() {
		return ceo;
	}
	public void setCeo(String ceo) {
		this.ceo = ceo;
	}
	public String getCeo_workno() {
		return ceo_workno;
	}
	public void setCeo_workno(String ceo_workno) {
		this.ceo_workno = ceo_workno;
	}
	public String getDept_child_name() {
		return dept_child_name;
	}
	public void setDept_child_name(String dept_child_name) {
		this.dept_child_name = dept_child_name;
	}
	public String getDept_father_name() {
		return dept_father_name;
	}
	public void setDept_father_name(String dept_father_name) {
		this.dept_father_name = dept_father_name;
	}
	//add by ncm 20260129 添加人力系统部门层级 start
	public String getDept_hierarchy_level_id() {
		return dept_hierarchy_level_id;
	}
	public void setDept_hierarchy_level_id(String dept_hierarchy_level_id) {
		this.dept_hierarchy_level_id = dept_hierarchy_level_id;
	}
	public String getDept_hierarchy_level_name() {
		return dept_hierarchy_level_name;
	}
	public void setDept_hierarchy_level_name(String dept_hierarchy_level_name) {
		this.dept_hierarchy_level_name = dept_hierarchy_level_name;
	}
	//add by ncm 20260129 添加人力系统部门层级 end

	//下面这个是原有的部门物理层级
	public String getDept_level() {
		return dept_level;
	}
	public void setDept_level(String dept_level) {
		this.dept_level = dept_level;
	}
	public String getDsz() {
		return dsz;
	}
	public void setDsz(String dsz) {
		this.dsz = dsz;
	}
	public String getDsz_workno() {
		return dsz_workno;
	}
	public void setDsz_workno(String dsz_workno) {
		this.dsz_workno = dsz_workno;
	}
	public String getFgld() {
		return fgld;
	}
	public void setFgld(String fgld) {
		this.fgld = fgld;
	}
	public String getFgld_workno() {
		return fgld_workno;
	}
	public void setFgld_workno(String fgld_workno) {
		this.fgld_workno = fgld_workno;
	}
	public String getFifthcharg() {
		return fifthcharg;
	}
	public void setFifthcharg(String fifthcharg) {
		this.fifthcharg = fifthcharg;
	}
	public String getFifthcharg_workno() {
		return fifthcharg_workno;
	}
	public void setFifthcharg_workno(String fifthcharg_workno) {
		this.fifthcharg_workno = fifthcharg_workno;
	}
	public String getFirstcharg() {
		return firstcharg;
	}
	public void setFirstcharg(String firstcharg) {
		this.firstcharg = firstcharg;
	}
	public String getFirstcharg_workno() {
		return firstcharg_workno;
	}
	public void setFirstcharg_workno(String firstcharg_workno) {
		this.firstcharg_workno = firstcharg_workno;
	}
	public String getFourthcharg() {
		return fourthcharg;
	}
	public void setFourthcharg(String fourthcharg) {
		this.fourthcharg = fourthcharg;
	}
	public String getFourthcharg_workno() {
		return fourthcharg_workno;
	}
	public void setFourthcharg_workno(String fourthcharg_workno) {
		this.fourthcharg_workno = fourthcharg_workno;
	}
	public String getHrbp() {
		return hrbp;
	}
	public void setHrbp(String hrbp) {
		this.hrbp = hrbp;
	}
	public String getHrbp_workno() {
		return hrbp_workno;
	}
	public void setHrbp_workno(String hrbp_workno) {
		this.hrbp_workno = hrbp_workno;
	}
	public String getHrbpzj() {
		return hrbpzj;
	}
	public void setHrbpzj(String hrbpzj) {
		this.hrbpzj = hrbpzj;
	}
	public String getHrbpzj_workno() {
		return hrbpzj_workno;
	}
	public void setHrbpzj_workno(String hrbpzj_workno) {
		this.hrbpzj_workno = hrbpzj_workno;
	}
	public String getId() {
		return id;
	}
	public void setId(String id) {
		this.id = id;
	}
	public String getLongName() {
		return longName;
	}
	public void setLongName(String longName) {
		this.longName = longName;
	}
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public String getOrgType() {
		return orgType;
	}
	public void setOrgType(String orgType) {
		this.orgType = orgType;
	}
	public String getOrgcode() {
		return orgcode;
	}
	public void setOrgcode(String orgcode) {
		this.orgcode = orgcode;
	}
	public String getParentId() {
		return parentId;
	}
	public void setParentId(String parentId) {
		this.parentId = parentId;
	}
	public String getParentName() {
		return parentName;
	}
	public void setParentName(String parentName) {
		this.parentName = parentName;
	}
	public String getPk_dept_child() {
		return pk_dept_child;
	}
	public void setPk_dept_child(String pk_dept_child) {
		this.pk_dept_child = pk_dept_child;
	}
	public String getPk_dept_father() {
		return pk_dept_father;
	}
	public void setPk_dept_father(String pk_dept_father) {
		this.pk_dept_father = pk_dept_father;
	}
	public String getPk_org() {
		return pk_org;
	}
	public void setPk_org(String pk_org) {
		this.pk_org = pk_org;
	}
	public String getPostcode() {
		return postcode;
	}
	public void setPostcode(String postcode) {
		this.postcode = postcode;
	}
	public String getPrincipal() {
		return principal;
	}
	public void setPrincipal(String principal) {
		this.principal = principal;
	}
	public String getPrincipal_name() {
		return principal_name;
	}
	public void setPrincipal_name(String principal_name) {
		this.principal_name = principal_name;
	}
	public String getSecondcharg() {
		return secondcharg;
	}
	public void setSecondcharg(String secondcharg) {
		this.secondcharg = secondcharg;
	}
	public String getSecondcharg_workno() {
		return secondcharg_workno;
	}
	public void setSecondcharg_workno(String secondcharg_workno) {
		this.secondcharg_workno = secondcharg_workno;
	}
	public String getStatus() {
		return status;
	}
	public void setStatus(String status) {
		this.status = status;
	}
	public String getSupOrgCode() {
		return supOrgCode;
	}
	public void setSupOrgCode(String supOrgCode) {
		this.supOrgCode = supOrgCode;
	}
	public String getThirdcharg() {
		return thirdcharg;
	}
	public void setThirdcharg(String thirdcharg) {
		this.thirdcharg = thirdcharg;
	}
	public String getThirdcharg_workno() {
		return thirdcharg_workno;
	}
	public void setThirdcharg_workno(String thirdcharg_workno) {
		this.thirdcharg_workno = thirdcharg_workno;
	}
	public String getUpdateTime() {
		return updateTime;
	}
	public void setUpdateTime(String updateTime) {
		this.updateTime = updateTime;
	}
	public String getZc() {
		return zc;
	}
	public void setZc(String zc) {
		this.zc = zc;
	}
	public String getZc_workno() {
		return zc_workno;
	}
	public void setZc_workno(String zc_workno) {
		this.zc_workno = zc_workno;
	}
}
