package com.tojoy.apps.fygl.dw;

import java.util.List;
import java.util.Map;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.dw.exec.event.ideimport.DataWindowAfterImport;
import com.actionsoft.bpms.dw.exec.imp.model.ImportModel;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;

public class dkDataImportAfterEvent extends DataWindowAfterImport {

	@Override
	public String getDescription() {
		return "到款数据导入后，更新每条数据的责任财务官和核算会计";
	}

	@Override
	public String getProvider() {
		return "张志东";
	}

	@Override
	public String getVersion() {
		return "1.0";
	}

	@Override
	/**
	 *
	 * 导入后事件
	 *
	 * @param me           用户上下文
	 * @param processDefId 流程定义id
	 * @param formDefId    表单定义id
	 * @param importModels 导入的数据
	 * @param type         导入类型（add 新增 update 更新）
	 * @param extendParams 预留扩展参数
	 *
	 */
	public void excute(UserContext me, String processDefId, String formDefId, List<ImportModel> importModels,
			String type, Map<String, Object> extendParams) {
		Map<String, Object> moData = null;
		String strDkSql = "select ID,DZDW from BO_TJ_XMDKSJ where BINDID='" + processDefId + "'";
		List<RowMap> lsrData = DBSql.getMaps(strDkSql, moData);
		for (RowMap rmData : lsrData) {
			String strId = rmData.getString("ID");
			String strDzdw = rmData.getString("DZDW");
			String strCwSql = "select CWBP,CWKJ from BO_TJ_REVIEWER_FR where FRDW_NM=TRIM('" + strDzdw + "')";
			RowMap rmCwData = DBSql.getMap(strCwSql, new Object[] {});
			String strCwbp = rmCwData.getString("CWBP");
			String strCwkj = rmCwData.getString("CWKJ");
			String strUpdSql = "update BO_TJ_XMDKSJ set CWBP='" + strCwbp + "',SSKJ='" + strCwkj + "' where ID='"
					+ strId + "'";
			DBSql.update(strUpdSql);
		}
	}

}
