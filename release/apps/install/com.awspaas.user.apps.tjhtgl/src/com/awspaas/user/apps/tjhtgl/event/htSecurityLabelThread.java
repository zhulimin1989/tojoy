package com.awspaas.user.apps.tjhtgl.event;

import com.actionsoft.exception.BPMNError;
import com.awspaas.user.apps.tjhtgl.util.tjhtglUtil;

public class htSecurityLabelThread implements Runnable {
    private volatile boolean isStop;
    private String filePathNm = "";
    private String barCode = "";

    public htSecurityLabelThread(String fileNm, String barCode) {
        this.filePathNm = fileNm;
        this.barCode = barCode;
    }

    public void run() {
        while (!isStop) {
            synchronized (htSecurityLabelThread.class) {
                try {
                    Thread.sleep(1500L);
                    // 右上角添加条码
                    tjhtglUtil.addSecurityFlg(this.barCode, this.filePathNm);
                } catch (Exception ex) {
                    throw new BPMNError("addSecurityFlg001", ex.toString());
                }
            }
        }
    }

    public void stopThread(boolean isStop) {
        this.isStop = isStop;
    }
}
