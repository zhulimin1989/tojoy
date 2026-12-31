package com.awspaas.user.apps.tianjiu.base;

import com.actionsoft.bpms.commons.wechat.oauth.WechatUserTransfer;
import com.actionsoft.bpms.util.DBSql;

public class QYWX_Change implements WechatUserTransfer {

    @Override
    public String getAWSUidFromWechatUser(String ags0) {
        // System.err.println("根据企业微信账号获取aws账号 aws账号是" + ags0);
        // 以下代码是需要走转换逻辑
        return DBSql.getString("SELECT USERID FROM ORGUSER WHERE EXT3 = '" + ags0 + "'");
    }

    @Override
    public String getWechatUidFromAWSUser(String ags0) {
        //System.err.println("  根据aws账号找企业微信账号。。。。。。。   aws账号是" + ags0);
        // 根据合约系统账号找到
        return DBSql.getString("SELECT EXT3 FROM ORGUSER WHERE USERID = '" + ags0 + "'");
    }

}
