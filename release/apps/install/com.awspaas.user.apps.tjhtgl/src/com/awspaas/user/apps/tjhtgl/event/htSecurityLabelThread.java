package com.awspaas.user.apps.tjhtgl.event;

import com.awspaas.user.apps.tjhtgl.util.tjhtglUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * 单次为电子合同 PDF 添加防伪条码。原实现循环重复盖章，现改为每次运行只处理一次。
 */
public class htSecurityLabelThread implements Runnable {

    private static final Logger log = LoggerFactory.getLogger(htSecurityLabelThread.class);

    private volatile boolean isStop;
    private volatile boolean success;
    private volatile Throwable lastError;
    private final String filePathNm;
    private final String barCode;

    public htSecurityLabelThread(String fileNm, String barCode) {
        this.filePathNm = fileNm;
        this.barCode = barCode;
    }

    public void run() {
        if (isStop) {
            return;
        }
        try {
            tjhtglUtil.addSecurityFlg(this.barCode, this.filePathNm);
            this.success = true;
        } catch (Throwable ex) {
            this.lastError = ex;
            log.error("电子合同添加防伪条码失败 file={} barCode={}", this.filePathNm, this.barCode, ex);
        }
    }

    public void stopThread(boolean isStop) {
        this.isStop = isStop;
    }

    public boolean isSuccess() {
        return success;
    }

    public Throwable getLastError() {
        return lastError;
    }

    /**
     * 启动子线程并等待其完成（有超时），最多执行一次条码写入，返回是否成功。
     */
    public static boolean applyWithTimeout(String fileNm, String barCode, long timeoutMs) {
        htSecurityLabelThread runnable = new htSecurityLabelThread(fileNm, barCode);
        Thread thread = new Thread(runnable, "电子合同添加防伪条码子线程");
        thread.setDaemon(true);
        thread.start();
        try {
            thread.join(timeoutMs);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            log.warn("等待电子合同添加防伪条码线程被中断 file={}", fileNm);
        }
        runnable.stopThread(true);
        if (thread.isAlive()) {
            thread.interrupt();
            log.error("电子合同添加防伪条码超时 file={} timeoutMs={}", fileNm, timeoutMs);
            return false;
        }
        return runnable.isSuccess();
    }
}
