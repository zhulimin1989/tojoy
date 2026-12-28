package com.awspaas.user.apps.tjapmgt.event;

import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.ui.dict.address.base.AddressUISourceDataAbs;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;

/**
 * 对公付款与报销流程 - 核算部门主键(ACCOUNT_DEPARTMENT_PK) 部门地址簿 数据过滤
 * 只查询自己所在集团(或所在的兼职部门的单位)的全部单位数据
 */
public class DgAddressUIDataFilter extends AddressUISourceDataAbs {

    @Override
    public JSONArray getOrgTreeData(String appId, JSONObject config, UserContext userContext) {
        return AddressUIDataFilterSupport.getOrgTreeData(appId, config, userContext);
    }

    @Override
    public JSONArray getSubJsonData(String appId, JSONObject config, UserContext userContext,
                                    String pid, String pType) {
        return AddressUIDataFilterSupport.getSubJsonData(appId, config, userContext, pid, pType);
    }

    @Override
    public JSONObject search(String appId, JSONObject config, UserContext userContext,
                             String sourceField, String type, String keyWord, int limit, int offset) {
        return AddressUIDataFilterSupport.search(appId, config, userContext,
                sourceField, type, keyWord, limit, offset);
    }

    @Override
    public JSONObject addressDisplayValue(String appId, JSONObject config, UserContext userContext, String value) {
        return AddressUIDataFilterSupport.addressDisplayValue(appId, config, userContext, value);
    }

    @Override
    public JSONObject getParentTreeNode(String appId, JSONObject config, UserContext userContext,
                                        String id, String type) {
        return AddressUIDataFilterSupport.getParentTreeNode(appId, config, userContext, id, type);
    }
}
