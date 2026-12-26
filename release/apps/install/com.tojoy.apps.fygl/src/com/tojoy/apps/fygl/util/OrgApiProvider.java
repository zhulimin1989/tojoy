package com.tojoy.apps.fygl.util;

import com.actionsoft.sdk.local.api.ORGAPI;

/**
 * 为 {@link SqlQuery} 实现类提供 ORGAPI。
 * 生产环境 DBSqlQuery/SdkPlzdGateway 返回 SDK.getORGAPI()，测试环境可注入替身。
 */
public interface OrgApiProvider {

	ORGAPI getOrgAPI();
}
