package com.awspaas.user.apps.tjhtgl.event;

import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.dw.design.event.DataWindowBeforeLoadEventInterface;
import com.actionsoft.bpms.dw.exec.component.DataView;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import java.util.List;

public class htfr_FORM_BEFORE_LOAD implements DataWindowBeforeLoadEventInterface {

    public htfr_FORM_BEFORE_LOAD() {
    }

    public String getDescription() {
        return "数据加载前检查数据库bindid是否存在";
    }

    public String getVersion() {
        return "1.0";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public boolean excute(UserContext arg0, DataView arg1) {
        String dictSql = "SELECT ID ,UNIFIED_CD FROM BO_TJ_TJFRDW_DA t1 where BINDID is null AND  t1.rowid IN (select min(rowid) from BO_TJ_TJFRDW_DA t2 where t1.UNIFIED_CD=t2.UNIFIED_CD )";
        List<RowMap> dictRowMaps = DBSql.getMaps(dictSql, new Object[0]);
        if (dictRowMaps != null && dictRowMaps.size() > 0) {
            for(RowMap dictRowMap : dictRowMaps) {
                ProcessInstance boProcessInstance = SDK.getProcessAPI().createBOProcessInstance("obj_f9d3abf5fee147a3a056826b953d9aff", "admin", "bindid管理");
                String sql = "update BO_TJ_TJFRDW_DA  set bindid='" + boProcessInstance.getId() + "'  where id='" + dictRowMap.getString("ID") + "'";
                DBSql.update(sql);
            }
        }

        return true;
    }
}
