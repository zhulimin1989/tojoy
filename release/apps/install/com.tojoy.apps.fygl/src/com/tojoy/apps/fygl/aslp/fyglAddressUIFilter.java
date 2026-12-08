package com.tojoy.apps.fygl.aslp;

import com.actionsoft.bpms.org.model.CompanyModel;
import com.actionsoft.bpms.org.model.DepartmentModel;
import com.actionsoft.bpms.org.model.UserModel;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.ui.dict.address.base.AddressUIFilterInterface;
import com.actionsoft.bpms.ui.dict.address.model.AdvancedAddressModel;

public class fyglAddressUIFilter implements AddressUIFilterInterface {

	@Override
	public boolean addressUIFlexCompanyFilter(UserContext arg0, CompanyModel arg1, AdvancedAddressModel arg2) {
		// TODO Auto-generated method stub
		return false;
	}

	@Override
	public boolean addressUIFlexDepartmentFilter(UserContext arg0, DepartmentModel arg1, AdvancedAddressModel arg2) {
		String strType = arg0.getDepartmentModel().getExt5(); // 部门属性
		if ("上市".equals(strType)) {
			return true;
		} else {
			return false;
		}
	}

	@Override
	public boolean addressUIFlexUserFilter(UserContext arg0, UserModel arg1, AdvancedAddressModel arg2) {
		// TODO Auto-generated method stub
		return false;
	}

}
