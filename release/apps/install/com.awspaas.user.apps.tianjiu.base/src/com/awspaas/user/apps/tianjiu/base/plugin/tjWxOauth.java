package com.awspaas.user.apps.tianjiu.base.plugin;

import com.actionsoft.bpms.commons.oauth.AbstractOauth;
import com.actionsoft.bpms.server.RequestParams;

import java.io.IOException;

public class tjWxOauth extends AbstractOauth {
    @Override
    public boolean hasOauthPage() {
        return false;
    }

    @Override
    public String getOauthPage(RequestParams requestParams) {
        return null;
    }

    @Override
    public String validate(RequestParams requestParams) throws IOException {
        String uid = requestParams.get("userno");
        return uid;
    }
}
