package com.awspaas.user.apps.tianjiu.base;

import com.actionsoft.bpms.commons.wechat.oauth.WechatUserTransfer;
import com.actionsoft.bpms.util.DBSql;

public class QYWX_Change implements WechatUserTransfer {

	@Override
	public String getAWSUidFromWechatUser(String ags0) {
		// System.err.println("根据企业微信账号获取aws账号 aws账号是" + ags0);
		String userid = "";
		// 以下代码是需要走转换逻辑
		userid = DBSql.getString("SELECT USERID FROM ORGUSER WHERE EXT3 = '" + ags0 + "'");
		
		// 判断是不是属于微信号与人力账号不一致
		/*
		if (UtilString.isEmpty(userid)) {
			String USERNO = DBSql
					.getString("select  USERNO  from  WEIXIN_RELATION  where  WEIXIN_LOGINID =  '" + ags0 + "'");
			if (!UtilString.isEmpty(USERNO)) {
				userid = DBSql.getString("select  userid  from  orguser  where  userno =  '" + USERNO + "'");
			}
		}
		System.err.println("返回的企业微信账号是" + userid);*/

		return userid;
	}

	@Override
	public String getWechatUidFromAWSUser(String ags0) {
		//System.err.println("  根据aws账号找企业微信账号。。。。。。。   aws账号是" + ags0);
		// 根据合约系统账号找到
		String USERNO = DBSql.getString("SELECT EXT3 FROM ORGUSER WHERE USERID = '" + ags0 + "'");

		// 判断是不是属于微信号与人力账号不一致
		/*
		if (!UtilString.isEmpty(USERNO)) {
			String WEIXIN_LOGINID = DBSql
					.getString("select  WEIXIN_LOGINID  from  WEIXIN_RELATION  where  USERNO =  '" + USERNO + "'");
			if (!UtilString.isEmpty(WEIXIN_LOGINID)) {

				System.err.println("返回的企业微信账号是" + WEIXIN_LOGINID);
				return WEIXIN_LOGINID;
			}
		}*/
		return USERNO;
	}
}
