package com.awspaas.user.apps.tianjiu.base.webservice;

import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class AsyncExecutor {
    private static final ExecutorService executor = Executors.newFixedThreadPool(10); // 根据实际需求调整线程池大小

    public static void submit(Runnable task) {
        executor.submit(task);
    }
}