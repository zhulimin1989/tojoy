package com.awspaas.user.apps.tianjiu.base.webservice;

import com.actionsoft.sdk.local.api.LogAPI;

import java.util.Collections;
import java.util.Set;
import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.ThreadFactory;
import java.util.concurrent.ThreadPoolExecutor;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;

public class AsyncExecutor {
    private static final int CORE_POOL_SIZE = 4;
    private static final int MAX_POOL_SIZE = 10;
    private static final int QUEUE_CAPACITY = 200;
    // 正在排队/执行的任务去重键
    private static final Set<String> IN_FLIGHT_KEYS =
            Collections.newSetFromMap(new ConcurrentHashMap<String, Boolean>());

    private static final ThreadPoolExecutor EXECUTOR = new ThreadPoolExecutor(
            CORE_POOL_SIZE,
            MAX_POOL_SIZE,
            60L,
            TimeUnit.SECONDS,
            new ArrayBlockingQueue<Runnable>(QUEUE_CAPACITY),
            new ThreadFactory() {
                private final AtomicInteger threadNumber = new AtomicInteger(1);

                @Override
                public Thread newThread(Runnable r) {
                    Thread t = new Thread(r, "tianjiu-base-async-" + threadNumber.getAndIncrement());
                    t.setDaemon(true);
                    return t;
                }
            },
            new ThreadPoolExecutor.AbortPolicy());

    static {
        EXECUTOR.allowCoreThreadTimeOut(true);
    }

    public static void submit(Runnable task) {
        if (task == null) {
            return;
        }
        try {
            EXECUTOR.execute(task);
        } catch (RejectedExecutionException ex) {
            LogAPI.getLogger(AsyncExecutor.class).error("异步任务队列已满,任务被拒绝", ex);
        }
    }

    /**
     * 带去重键提交异步任务。
     *
     * @param dedupKey 相同键在排队/执行期间只保留一个任务
     * @param task     任务
     * @return true 表示已接受或相同任务正在处理中；false 表示队列已满被拒绝
     */
    public static boolean submit(String dedupKey, final Runnable task) {
        if (task == null) {
            return false;
        }
        final String key = (dedupKey == null || dedupKey.length() == 0) ? null : dedupKey;
        if (key != null && !IN_FLIGHT_KEYS.add(key)) {
            // 已有相同任务在处理中，视为幂等接受
            return true;
        }
        Runnable wrapper = new Runnable() {
            @Override
            public void run() {
                try {
                    task.run();
                } finally {
                    if (key != null) {
                        IN_FLIGHT_KEYS.remove(key);
                    }
                }
            }
        };
        try {
            EXECUTOR.execute(wrapper);
            return true;
        } catch (RejectedExecutionException ex) {
            if (key != null) {
                IN_FLIGHT_KEYS.remove(key);
            }
            LogAPI.getLogger(AsyncExecutor.class).error("异步任务队列已满,任务被拒绝,key=" + key, ex);
            return false;
        }
    }
}
