package com.tojoy.apps.fygl.event;

import java.util.Map;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.dw.exec.event.ideimport.DataWindowValidateImport;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.UtilString;
import com.tojoy.apps.fygl.util.ImportValidateUtils;

public class gzjtDataValidateEvent extends DataWindowValidateImport {

	public String getDescription() {
		return "工资计提数据导入校验事件";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	@Override
	public BO excute(UserContext me, BO bo, String boName, Map<String, String> errorMsg, String type,
			Map<String, Object> extendParams) {
		String strUid = me.getUID();
		ImportValidateUtils.checkFrdwAndDept(bo, "GZJT_FLD1", "GZJT_FLD3", errorMsg);
		ImportValidateUtils.checkPartTimeDept(strUid, bo, "GZJT_FLD20", errorMsg);
		return bo;
	}

}
