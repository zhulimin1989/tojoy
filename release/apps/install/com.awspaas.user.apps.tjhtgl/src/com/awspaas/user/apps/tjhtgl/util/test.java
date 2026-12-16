package com.awspaas.user.apps.tjhtgl.util;

import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.alibaba.fastjson.JSONException;

public class test {

    @Mapping("com.awspaas.user.apps.gblc.QXGL_LIST")
    public String getGetPeoList(String CompanyDefId, String phone) throws JSONException {
        return phone;
    }

}
