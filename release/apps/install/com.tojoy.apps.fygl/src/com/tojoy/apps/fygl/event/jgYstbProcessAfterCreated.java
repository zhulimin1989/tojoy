package com.tojoy.apps.fygl.event;

import java.util.ArrayList;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.sdk.local.SDK;

public class jgYstbProcessAfterCreated extends ExecuteListener {

	@Override
	public String getDescription() {
		return "经管预算编报流程创建后，自动生成经营预算明细数据";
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
	public void execute(ProcessExecutionContext ctx) throws Exception {
		String strBindId = ctx.getProcessInstance().getId();
		String strVerNo = SDK.getRuleAPI().executeAtScript("@date()");
		List<BO> lsYsxm = SDK.getBOAPI().query("BO_TJ_JG_YSXM").addQuery("ISVALID=", "1").orderBy("LVNO").asc().list();
		List<BO> lsJgYss = new ArrayList<>();
		for (BO boYsxm : lsYsxm) {
			BO boJgyss = new BO();
			boJgyss.set("VERNO", strVerNo); // 预算版本
			boJgyss.set("SUBJECTNO", boYsxm.getString("SUBJECTNO")); // 编码
			boJgyss.set("SUBJECTNAME", boYsxm.getString("SUBJECTNAME")); // 项目名
			// 可编辑
			if ("1".equals(boYsxm.getString("ISLAST"))) {
				boJgyss.set("ISEDIT", "1");
			} else {
				boJgyss.set("ISEDIT", "0");
			}
			boJgyss.set("SUBJECTPNO", boYsxm.getString("SUBJECTPNO")); // 上级编码
			boJgyss.set("LVNO", boYsxm.getString("LVNO")); // 层级
			boJgyss.set("ISROOT", boYsxm.getString("ISROOT")); // 是否根级
			boJgyss.set("ISLAST", boYsxm.getString("ISLAST")); // 是否末级
			boJgyss.set("ISMOBILE", boYsxm.getString("ISMOBILE")); // 移动端显示
			boJgyss.set("CARRIER", 0); // 预算
			boJgyss.set("CENGJI", boYsxm.getString("CENGJI")); // 层级
			lsJgYss.add(boJgyss);
		}
		// 创建经营预算明细数据
		SDK.getBOAPI().create("BO_TJ_JG_YSBM", lsJgYss, strBindId, "admin");
	}

}
