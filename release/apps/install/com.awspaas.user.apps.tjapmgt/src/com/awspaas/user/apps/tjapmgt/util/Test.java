package com.awspaas.user.apps.tjapmgt.util;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.util.Base64;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

import okhttp3.MediaType;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.RequestBody;
import okhttp3.Response;

import com.actionsoft.sdk.local.api.LogAPI;
import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONObject;
import com.google.gson.Gson;

public class Test {
	
	public static void main(String[] args) throws Exception {
//        String filePath = "D:\\64dce2c6-4369-4754-9496-f0296f3ed400.png";
//        
//        // 1. 直接读取文件为字节数组
//        byte[] encodedBytes  = Files.readAllBytes(new File(filePath).toPath());
//        
//        // 2. 转换为 Base64
//        String base64String = Base64.getEncoder().encodeToString(encodedBytes);
//        
//        System.out.println("imageBytes:" + base64String);
//        String uuid = UUID.randomUUID().toString();
//        
//        Map<String, String> data = new HashMap<>();
//        data.put("uuid", uuid);
//        data.put("picture", base64String);
//        String json = new Gson().toJson(data);
//        syncSqdData(json);
        
   	 HashSet<Integer> set = new HashSet<>();
   	 set.add(1);
   	 set.add(1);
   	 set.add(1);
   	 set.add(3);
//   	    int[] result = new int[set.size()];
//           int index = 0;
//           for (int num : set) {
//               result[index++] = num;
//           }
           
           System.out.println("result:::::::::::::"+set.size());
		
         }
	
    private static String syncSqdData(String strRequestData) throws IOException {
//      System.out.println("SyncAbstractServlet入参" + strRequestData);
        OkHttpClient client = new OkHttpClient().newBuilder()
                .connectTimeout(tjapmgtConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .writeTimeout(tjapmgtConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .readTimeout(tjapmgtConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();
        MediaType mediaType = MediaType.parse("aplication/x-www-form-urlencoded");
        RequestBody body = RequestBody.create(mediaType, strRequestData);
        Request request = new Request.Builder().url("https://sandbox.ele-cloud.com/api/ocr-service/rest/RecoImg/v1/ocr").method("POST", body)
                .addHeader("Content-Type", "application/x-www-form-urlencoded").build();
        Response response = client.newCall(request).execute();
        String jsonData = response.body().string();
        JSONObject jsoUserData = JSON.parseObject(jsonData);
        System.out.println("SyncAbstractServlet返回" + jsoUserData);
        String code = jsoUserData.getString("returnStateInfo"); // 返回状态码
        System.out.println("code:"+code);
//        if (!"0".equals(code)) {
//            LogAPI.getLogger(this.getClass()).error("SyncAbstractServlet调用异常" + jsoUserData.getString("message"));
//            code = jsoUserData.getString("message");
//        }
        return code;
    }
	

}
