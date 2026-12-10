package com.awspaas.user.apps.tjapmgt.util;

import java.io.BufferedReader;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.math.BigDecimal;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.text.SimpleDateFormat;
import java.util.Base64;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import net.sf.json.JSONArray;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.formfile.model.delegate.FormFile;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.fs.DCContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONObject;
import com.alipay.sofa.common.profile.StringUtil;
import com.fasterxml.jackson.databind.ObjectMapper;

public class publicBaseUtil {
	
	 
	public static void main(String[] args) throws Exception {
		
		String body="{\"appKey\":\"MCvYh9Kq3XkhXJ6sqZPcI8Df\", \"appSecret\":\"wm1D1gA3D7cBMy1zbnXBNH2Z\"}";
		String tokenadressurl="https://sandbox.ele-cloud.com/api/authen/token";
		JSONObject jsoUserData = JSON.parseObject(syncSqdData(body,tokenadressurl,"POST"));
		System.out.println("jsoUserData:"+jsoUserData.toString());
		String access_token = jsoUserData.getString("access_token"); // 返回状态码
	    System.out.println("access_token:"+access_token);
	    
	    
	    String adressurl="https://sandbox.ele-cloud.com/api/ocr-service/rest/RecoImg/v1/ocr?access_token="+access_token;
	    
	    
// String filePath = "http://bpm.tjos.com:8088/r/df?groupValue=0a0c27a8-3ee0-4a9b-9deb-cbdc8ff8eb76&fileValue=FP&sid=722d6e0b-57f0-4723-acc9-ebff71d4d82b&repositoryName=%21form-ui-file-&appId=com.awspaas.user.apps.tjapmgt&attachment=true&fileName=25770.pdf&lastModified=1788329427663";
// String picture="";      
// URL url = new URL(filePath);
//try (InputStream inputStream = url.openStream()) {
//    ByteArrayOutputStream buffer = new ByteArrayOutputStream();
//    byte[] data = new byte[4096];
//    int nRead;
//    while ((nRead = inputStream.read(data, 0, data.length)) != -1) {
//        buffer.write(data, 0, nRead);
//    }
//    buffer.flush();
//    byte[] imageBytes = buffer.toByteArray();
//    picture=Base64.getEncoder().encodeToString(imageBytes);
//    // 后续操作
//} catch (Exception e) {
//    System.out.println("访问远程资源失败：" + e.getMessage());
//    e.printStackTrace();
//}

		String picture="";   
		String  filePath="D:\\公司-嘿大福打车-发票-10.7元.pdf";
		// 正确做法：使用 File 对象
		File file = new File(filePath);
		
		if (file.exists()) {
			System.out.println("文件存在，大小: " + file.length() + " bytes");
			// 如果需要输入流
			try {
				byte[] imageBytes = Files.readAllBytes(Paths.get(filePath));
				
//              System.out.println("imageBytes:"+Base64.getEncoder().encodeToString(imageBytes));
				picture=Base64.getEncoder().encodeToString(imageBytes);
				// 处理数据...
			} catch (Exception e) {
				e.printStackTrace();
			}
		} else {
			System.out.println("文件不存在");
		}
        String uuid = UUID.randomUUID().toString();
    	String contentbody="{\"uuid\":\""+uuid+"\", \"picture\":\""+picture+"\"}";
    	String content=Base64.getEncoder().encodeToString(contentbody.getBytes(StandardCharsets.UTF_8));
    	
    	
    	 // 1. 构建数据对象
        Map<String, Object> data = new HashMap<>();
        data.put("zipCode", "0");
        data.put("encryptCode", "0");
        data.put("dataExchangeId", generateRandom32Char()); // 生成32位随机数
        data.put("entCode", "91110105335497258Y"); // 示例企业税号
        data.put("content", content); // 示例：原本就是base64的内容
        // 2. 将对象转换为 JSON 字符串
        ObjectMapper objectMapper = new ObjectMapper();
        String jsonString = objectMapper.writeValueAsString(data);
        
        System.out.println("原始 JSON: " + jsonString);
    	
		JSONObject returnStateInfo = JSON.parseObject(syncSqdData(jsonString,adressurl,"POST"));
		JSONObject adjsoUserData = JSON.parseObject(returnStateInfo.getString("returnStateInfo"));
		
		 System.out.println("adjsoUserData000000000000: " + adjsoUserData);
	     
	       // 1. 解码为字节数组
	        byte[] decodedBytes = Base64.getDecoder().decode(adjsoUserData.getString("returnMessage"));
	        
	        // 2. 转换为字符串（注意指定 UTF-8 编码，因为原文是中文）
	        String result = new String(decodedBytes, StandardCharsets.UTF_8);
	        
	        System.out.println("解码结果000000000000: " + result);
	     
	        
	        decodedBytes= Base64.getDecoder().decode(returnStateInfo.getString("content"));
	        result = new String(decodedBytes, StandardCharsets.UTF_8);
	        System.out.println("result000000000000: " + result);
	        JSONObject resultUserData = JSON.parseObject(result);
	     // 解析为 JSONArray
	        com.alibaba.fastjson.JSONArray jsonArray = JSON.parseArray(resultUserData.getString("invoice"));
	        System.out.println("jsonArray000000000000: " + jsonArray.toString());
	        String jym = "";       // 校验码
            String fpzl = "";     // 发票种类 (注意：原数据中可能为空或不存在，需确认字段名是否准确，原数据中未见FPZL，可能在其他位置或为空)
            String fpdm = "";     // 发票代码
            String kprq = "";     // 开票日期
            String fphm = "";     // 发票号码
            String fpje = "";     // 发票金 额（含税/不含税）

	        
	        if (jsonArray != null && !jsonArray.isEmpty()) {
                // 2. 获取第一个对象
	        	JSONObject rootObj = jsonArray.getJSONObject(0);
	        	
	        	  fpzl = rootObj.getString("FPLXDM");     // 发票种类 (注意：原数据中可能为空或不存在，需确认字段名是否准确，原数据中未见FPZL，可能在其他位置或为空)
	        	 // 3. 获取 data 节点
                JSONObject dataObj = rootObj.getJSONObject("data");
                if (dataObj != null) {
                    // 4. 获取指定字段的值
                    // getString 方法在字段不存在时会返回 null，避免报错
                     jym = dataObj.getString("JYM");       // 校验码
//                     fpzl = dataObj.getString("FPLXDM");     // 发票种类 (注意：原数据中可能为空或不存在，需确认字段名是否准确，原数据中未见FPZL，可能在其他位置或为空)
                     fpdm = dataObj.getString("FPDM");     // 发票代码
                     kprq = dataObj.getString("KPRQ");     // 开票日期
                     fphm = dataObj.getString("FPHM");     // 发票号码
                     System.out.println("fpzl000000000000: " + fpzl);
                    
                    if (fpzl == null || fpzl.isEmpty()) {
                        return ;
                    }
                    
                    // 根据发票类型代码确定计算规则
                    switch (fpzl) {
                        case "01": // 增值税专用发票/电子发票（纸质专票）
                        case "02": // 增值税专用发票（可能的历史类型）
                        case "08": // 增值税电子专用发票
                        case "16": // 区块链电子发票
                            // 使用不含税金额（HJJE）
                            String hjje = dataObj.getString("HJJE");
                            if (hjje != null && !hjje.isEmpty()) {
                                // 对于16类型，需要校验码和不含税金额，金额与票面保持一致
                                if ("16".equals(fpdm)) {
                                    // 这里可以添加校验码验证逻辑
                                    System.out.println("发票类型16：校验码=" + jym + ", 不含税金额=" + hjje);
                                }
                                fpje= formatAmount(hjje);
                            }
                            break;
                            
                        case "03": // 机动车销售统一发票/电子发票（纸质机动车销售统一发票）
                            // 需要区分是纸质版还是电子版
                            String dzbz = dataObj.getString("DZBZ"); // 电子标志
                            String fpbt = dataObj.getString("FPBT"); // 发票标题
                            
                            if ("1".equals(dzbz) || (fpbt != null && fpbt.contains("电子发票"))) {
                                // 电子发票（机动车销售统一发票）→ 使用价税合计
                                String jshj = dataObj.getString("JSHJ");
                                if (jshj != null && !jshj.isEmpty()) {
                                	fpje= formatAmount(jshj);
                                }
                            } else {
                                // 纸质机动车销售统一发票 → 使用不含税金额
                                String hjje03 = dataObj.getString("HJJE");
                                if (hjje03 != null && !hjje03.isEmpty()) {
                                	fpje= formatAmount(hjje03);
                                }
                            }
                            break;
                            
                        case "15": // 二手车销售统一发票/电子发票（纸质二手车销售统一发票）
                            // 填写发票车价合计（价税合计）
                            String jshj15 = dataObj.getString("JSHJ");
                            if (jshj15 != null && !jshj15.isEmpty()) {
                            	fpje= formatAmount(jshj15);
                            }
                            break;
                            
                        case "21": // 全电发票（专用发票）
                        case "22": // 全电发票（普通发票）
                        case "72": // 全电发票（普通发票）-通行费
                            // 填写发票价税合计金额
                            String jshj212272 = dataObj.getString("JSHJ");
                            if (jshj212272 != null && !jshj212272.isEmpty()) {
                            	fpje= formatAmount(jshj212272);
                            }
                            break;
                            
                        case "61": // 可报销其他发票（根据文档2.2.7节）
                            // 填写总金额（价税合计金额）
                            String jshj61 = dataObj.getString("JSHJ");
                            if (jshj61 != null && !jshj61.isEmpty()) {
                            	fpje= formatAmount(jshj61);
                            }
                            break;
                            
                        case "83": // 火车票退票费（根据文档2.2.7节）
                            // 填写票价金额，需要从明细中获取
                            com.alibaba.fastjson.JSONArray fpmx = JSON.parseArray(dataObj.getString("FPMX"));
                            if (fpmx != null && !fpmx.isEmpty()) {
                                // 通常火车票退票费只有一个明细项
                                JSONObject firstItem = fpmx.getJSONObject(0);
                                String je = firstItem.getString("JE"); // 金额
                                if (je != null && !je.isEmpty()) {
                                	fpje= formatAmount(je);
                                }
                            }
                            // 如果没有明细，尝试从ZE字段获取（总额）
                            String ze = dataObj.getString("ZE");
                            if (ze != null && !ze.isEmpty()) {
                            	fpje= formatAmount(ze);
                            }
                            break;
                            
                        default:
                            // 其他票种，金额为空（除16已在上面处理）
                        	fpje="";
                    }
                    
                    
                }
	        
	        }
	        
	        System.out.println("fpje111111111111111111111:"+fpje);
	        String  yzdz="https://sandbox.ele-cloud.com/api/open-recipt/V1/CheckInvoiceSingle";
	      	String yzdzcontentbody="{\"jym\":\""+jym+"\", \"fpje\":\""+fpje+"\", \"fpdm\":\""+fpdm+"\", \"kprq\":\""+kprq+"\", \"fphm\":\""+fphm+"\", \"fpzl\":\""+fpzl+"\"}";
	        System.out.println("yzdzcontentbody111111111111111111111:"+yzdzcontentbody);
	        String yzcontent=Base64.getEncoder().encodeToString(yzdzcontentbody.getBytes(StandardCharsets.UTF_8));
	        

	    	 // 1. 构建数据对象
	        data = new HashMap<>();
	        data.put("zipCode", "0");
	        data.put("encryptCode", "0");
	        data.put("dataExchangeId", generateRandom32Char()); // 生成32位随机数
	        data.put("entCode", "91110105335497258Y"); // 示例企业税号
	        data.put("content", yzcontent); // 示例：原本就是base64的内容
	        // 2. 将对象转换为 JSON 字符串
	         objectMapper = new ObjectMapper();
	         jsonString = objectMapper.writeValueAsString(data);
			JSONObject yzjsoUserData = JSON.parseObject(syncSqdData(jsonString,yzdz+"?access_token="+access_token,"POST"));
			System.out.println("yzjsoUserData:"+yzjsoUserData);
			
			
	    	
//			JSONObject yzadjsoUserData = JSON.parseObject(yzjsoUserData.getString("content"));
		    System.out.println("yzadjsoUserData111111111111: " + yzjsoUserData.getString("content"));
		       // 1. 解码为字节数组
		        byte[] yzdecodedBytes = Base64.getDecoder().decode(yzjsoUserData.getString("content"));
		        
		        // 2. 转换为字符串（注意指定 UTF-8 编码，因为原文是中文）
		        String yzresult = new String(yzdecodedBytes, StandardCharsets.UTF_8);
		        
		        System.out.println("解码结果111111111111: " + yzresult);
		        
		        
		        JSONObject rootObj = JSONObject.parseObject(yzresult);
		        JSONObject dataObj = rootObj.getJSONObject("data");
		        String cyjg = dataObj.getString("cyjg");
		        String cyjgxx = dataObj.getString("cyjgxx");
		        String fpje1 = dataObj.getString("fpje");
		        System.out.println("cyjg：" + cyjg);
		        System.out.println("cyjgxx：" + cyjgxx);
		        System.out.println("fpje：" + fpje1);
		        
		       
	  // 获取 URL 安全解码器
//	        Base64.Decoder decoder = Base64.getUrlDecoder();
	        
//	        byte[] decodedBytes = decoder.decode(returnMessage);
//	        String decodedString = new String(decodedBytes, StandardCharsets.UTF_8);
//	        System.out.println("URL安全解码结果: " + decodeSafe(returnMessage));
//		
		
		        
	}
	
	public static String fpAmount(String filePath) throws IOException {
		
		String  appKey =DBSql.getString("select  APPKEY  from  BO_EU_FPMS  ");
		String  appSecret =DBSql.getString("select  APPSECRET  from  BO_EU_FPMS  ");
		
		String body="{\"appKey\":\""+appKey+"\", \"appSecret\":\""+appSecret+"\"}";
		String tokenadressurl="https://sandbox.ele-cloud.com/api/authen/token";
		JSONObject jsoUserData = JSON.parseObject(syncSqdData(body,tokenadressurl,"POST"));
		System.out.println("jsoUserData:"+jsoUserData.toString());
		String access_token = jsoUserData.getString("access_token"); // 返回状态码
		System.out.println("access_token:"+access_token);
		
		
		String adressurl="https://sandbox.ele-cloud.com/api/ocr-service/rest/RecoImg/v1/ocr?access_token="+access_token;
		
		
//		String picture="";      
//		// 正确做法：使用 File 对象
//		File file = new File(filePath);
//		
//		if (file.exists()) {
//			System.out.println("文件存在，大小: " + file.length() + " bytes");
//			// 如果需要输入流
//			try {
//				byte[] imageBytes = Files.readAllBytes(Paths.get(filePath));
//				
////              System.out.println("imageBytes:"+Base64.getEncoder().encodeToString(imageBytes));
//				picture=Base64.getEncoder().encodeToString(imageBytes);
//				// 处理数据...
//			} catch (Exception e) {
//				e.printStackTrace();
//			}
//		} else {
//			System.out.println("文件不存在");
//		}
		
		
		 String picture="";      
		 URL url = new URL(filePath);
		try (InputStream inputStream = url.openStream()) {
		    ByteArrayOutputStream buffer = new ByteArrayOutputStream();
		    byte[] data = new byte[4096];
		    int nRead;
		    while ((nRead = inputStream.read(data, 0, data.length)) != -1) {
		        buffer.write(data, 0, nRead);
		    }
		    buffer.flush();
		    byte[] imageBytes = buffer.toByteArray();
		    picture=Base64.getEncoder().encodeToString(imageBytes);
		    // 后续操作
		} catch (Exception e) {
		    System.out.println("访问远程资源失败：" + e.getMessage());
		    e.printStackTrace();
		}
		
		String uuid = UUID.randomUUID().toString();
		String contentbody="{\"uuid\":\""+uuid+"\", \"picture\":\""+picture+"\"}";
		String content=Base64.getEncoder().encodeToString(contentbody.getBytes(StandardCharsets.UTF_8));
		
		
		// 1. 构建数据对象
		Map<String, Object> data = new HashMap<>();
		data.put("zipCode", "0");
		data.put("encryptCode", "0");
		data.put("dataExchangeId", generateRandom32Char()); // 生成32位随机数
		data.put("entCode", "91110105335497258Y"); // 示例企业税号
		data.put("content", content); // 示例：原本就是base64的内容
		// 2. 将对象转换为 JSON 字符串
		ObjectMapper objectMapper = new ObjectMapper();
		String jsonString = objectMapper.writeValueAsString(data);
		
		System.out.println("原始 JSON: " + jsonString);
		
		JSONObject returnStateInfo = JSON.parseObject(syncSqdData(jsonString,adressurl,"POST"));
		JSONObject adjsoUserData = JSON.parseObject(returnStateInfo.getString("returnStateInfo"));
		
		// 1. 解码为字节数组
		byte[] decodedBytes = Base64.getDecoder().decode(adjsoUserData.getString("returnMessage"));
		
		// 2. 转换为字符串（注意指定 UTF-8 编码，因为原文是中文）
		String result = new String(decodedBytes, StandardCharsets.UTF_8);
		
		System.out.println("解码结果000000000000: " + result);
		
		
		decodedBytes= Base64.getDecoder().decode(returnStateInfo.getString("content"));
		result = new String(decodedBytes, StandardCharsets.UTF_8);
		System.out.println("result000000000000: " + result);
		JSONObject resultUserData = JSON.parseObject(result);
		// 解析为 JSONArray
		com.alibaba.fastjson.JSONArray jsonArray = JSON.parseArray(resultUserData.getString("invoice"));
		System.out.println("jsonArray000000000000: " + jsonArray.toString());
		String jym = "";       // 校验码
		String fpzl = "";     // 发票种类 (注意：原数据中可能为空或不存在，需确认字段名是否准确，原数据中未见FPZL，可能在其他位置或为空)
		String fpdm = "";     // 发票代码
		String kprq = "";     // 开票日期
		String fphm = "";     // 发票号码
		String fpje = "";     // 发票金 额（含税/不含税）
		
		
		if (jsonArray != null && !jsonArray.isEmpty()) {
			// 2. 获取第一个对象
			JSONObject rootObj = jsonArray.getJSONObject(0);
			
			fpzl = rootObj.getString("FPLXDM");     // 发票种类 (注意：原数据中可能为空或不存在，需确认字段名是否准确，原数据中未见FPZL，可能在其他位置或为空)
			// 3. 获取 data 节点
			JSONObject dataObj = rootObj.getJSONObject("data");
			if (dataObj != null) {
				// 4. 获取指定字段的值
				// getString 方法在字段不存在时会返回 null，避免报错
				jym = dataObj.getString("JYM");       // 校验码
//                     fpzl = dataObj.getString("FPLXDM");     // 发票种类 (注意：原数据中可能为空或不存在，需确认字段名是否准确，原数据中未见FPZL，可能在其他位置或为空)
				fpdm = dataObj.getString("FPDM");     // 发票代码
				kprq = dataObj.getString("KPRQ");     // 开票日期
				fphm = dataObj.getString("FPHM");     // 发票号码
				System.out.println("fpzl000000000000: " + fpzl);
				
				if (fpzl == null || fpzl.isEmpty()) {
					return "fpzl";
				}
				
				// 根据发票类型代码确定计算规则
				switch (fpzl) {
				case "01": // 增值税专用发票/电子发票（纸质专票）
				case "02": // 增值税专用发票（可能的历史类型）
				case "08": // 增值税电子专用发票
				case "16": // 区块链电子发票
					// 使用不含税金额（HJJE）
					String hjje = dataObj.getString("HJJE");
					if (hjje != null && !hjje.isEmpty()) {
						// 对于16类型，需要校验码和不含税金额，金额与票面保持一致
						if ("16".equals(fpdm)) {
							// 这里可以添加校验码验证逻辑
							System.out.println("发票类型16：校验码=" + jym + ", 不含税金额=" + hjje);
						}
						fpje= formatAmount(hjje);
					}
					break;
					
				case "03": // 机动车销售统一发票/电子发票（纸质机动车销售统一发票）
					// 需要区分是纸质版还是电子版
					String dzbz = dataObj.getString("DZBZ"); // 电子标志
					String fpbt = dataObj.getString("FPBT"); // 发票标题
					
					if ("1".equals(dzbz) || (fpbt != null && fpbt.contains("电子发票"))) {
						// 电子发票（机动车销售统一发票）→ 使用价税合计
						String jshj = dataObj.getString("JSHJ");
						if (jshj != null && !jshj.isEmpty()) {
							fpje= formatAmount(jshj);
						}
					} else {
						// 纸质机动车销售统一发票 → 使用不含税金额
						String hjje03 = dataObj.getString("HJJE");
						if (hjje03 != null && !hjje03.isEmpty()) {
							fpje= formatAmount(hjje03);
						}
					}
					break;
					
				case "15": // 二手车销售统一发票/电子发票（纸质二手车销售统一发票）
					// 填写发票车价合计（价税合计）
					String jshj15 = dataObj.getString("JSHJ");
					if (jshj15 != null && !jshj15.isEmpty()) {
						fpje= formatAmount(jshj15);
					}
					break;
					
				case "21": // 全电发票（专用发票）
				case "22": // 全电发票（普通发票）
				case "72": // 全电发票（普通发票）-通行费
					// 填写发票价税合计金额
					String jshj212272 = dataObj.getString("JSHJ");
					if (jshj212272 != null && !jshj212272.isEmpty()) {
						fpje= formatAmount(jshj212272);
					}
					break;
					
				case "61": // 可报销其他发票（根据文档2.2.7节）
					// 填写总金额（价税合计金额）
					String jshj61 = dataObj.getString("JSHJ");
					if (jshj61 != null && !jshj61.isEmpty()) {
						fpje= formatAmount(jshj61);
					}
					break;
					
				case "83": // 火车票退票费（根据文档2.2.7节）
					// 填写票价金额，需要从明细中获取
					com.alibaba.fastjson.JSONArray fpmx = JSON.parseArray(dataObj.getString("FPMX"));
					if (fpmx != null && !fpmx.isEmpty()) {
						// 通常火车票退票费只有一个明细项
						JSONObject firstItem = fpmx.getJSONObject(0);
						String je = firstItem.getString("JE"); // 金额
						if (je != null && !je.isEmpty()) {
							fpje= formatAmount(je);
						}
					}
					// 如果没有明细，尝试从ZE字段获取（总额）
					String ze = dataObj.getString("ZE");
					if (ze != null && !ze.isEmpty()) {
						fpje= formatAmount(ze);
					}
					break;
					
				default:
					// 其他票种，金额为空（除16已在上面处理）
					fpje="";
				}
				
				
			}
			
		}
		
		String state =DBSql.getString("select  count(*)  from  BO_EU_FPTZ  where  FPID='"+jym+"'");
		
		String yzresult="";
		if(state.equals("0")){
		
//		System.out.println("fpje111111111111111111111:"+fpje);
		String  yzdz="https://sandbox.ele-cloud.com/api/open-recipt/V1/CheckInvoiceSingle";
		String yzdzcontentbody="{\"jym\":\""+jym+"\", \"fpje\":\""+fpje+"\", \"fpdm\":\""+fpdm+"\", \"kprq\":\""+kprq+"\", \"fphm\":\""+fphm+"\", \"fpzl\":\""+fpzl+"\"}";
//		System.out.println("yzdzcontentbody111111111111111111111:"+yzdzcontentbody);
		String yzcontent=Base64.getEncoder().encodeToString(yzdzcontentbody.getBytes(StandardCharsets.UTF_8));
		
		
		// 1. 构建数据对象
		data = new HashMap<>();
		data.put("zipCode", "0");
		data.put("encryptCode", "0");
		data.put("dataExchangeId", generateRandom32Char()); // 生成32位随机数
		data.put("entCode", "91110105335497258Y"); // 示例企业税号
		data.put("content", yzcontent); // 示例：原本就是base64的内容
		// 2. 将对象转换为 JSON 字符串
		objectMapper = new ObjectMapper();
		jsonString = objectMapper.writeValueAsString(data);
		JSONObject yzjsoUserData = JSON.parseObject(syncSqdData(jsonString,yzdz+"?access_token="+access_token,"POST"));
		
		
		
//			JSONObject yzadjsoUserData = JSON.parseObject(yzjsoUserData.getString("content"));
		System.out.println("yzadjsoUserData111111111111: " + yzjsoUserData.getString("content"));
		// 1. 解码为字节数组
		byte[] yzdecodedBytes = Base64.getDecoder().decode(yzjsoUserData.getString("content"));
		
		// 2. 转换为字符串（注意指定 UTF-8 编码，因为原文是中文）
		 yzresult = new String(yzdecodedBytes, StandardCharsets.UTF_8);
		
		System.out.println("解码结果111111111111: " + yzresult);
		}else{
			
			String fphm1 =DBSql.getString("select  FPID  from  BO_EU_FPTZ  where  FPID='"+jym+"'");
			String fpje1 =DBSql.getString("select  FPJE  from  BO_EU_FPTZ  where  FPID='"+jym+"'");
			String gmfmc =DBSql.getString("select  PAYMENT_UNIT  from  BO_EU_FPTZ  where  FPID='"+jym+"'");
			String gmfsbh =DBSql.getString("select  PAYMENT_UNIT_ID  from  BO_EU_FPTZ  where  FPID='"+jym+"'");
			String PAYEE =DBSql.getString("select  PAYEE  from  BO_EU_FPTZ  where  FPID='"+jym+"'");
			String PAYEE_ID =DBSql.getString("select  PAYEE_ID  from  BO_EU_FPTZ  where  FPID='"+jym+"'");
			String BZ =DBSql.getString("select  BZ  from  BO_EU_FPTZ  where  FPID='"+jym+"'");
			// 1. 构建数据
	        Map<String, Object> datas = new HashMap<>();
	        datas.put("fphm", fphm1);
	        datas.put("cyjg", "SSS");
	        datas.put("fpje", fpje1);
	        datas.put("gmfmc", gmfmc);
	        datas.put("gmfsbh", gmfsbh);
	        datas.put("xhfmc", PAYEE);
	        datas.put("xhfsbh", PAYEE_ID);
	        datas.put("bz", BZ);
	        
	        Map<String, Object> results = new HashMap<>();
	        results.put("success", true);
	        results.put("code", "0000");
	        results.put("message", "default success");
	        results.put("data", data);
			
		}
		
//		JSONObject rootObj = JSONObject.parseObject(yzresult);
//		JSONObject dataObj = rootObj.getJSONObject("data");
//		String cyjg = dataObj.getString("cyjg");
//		String cyjgxx = dataObj.getString("cyjgxx");
//		System.out.println("cyjg：" + cyjg);
//		System.out.println("cyjgxx：" + cyjgxx);
		
		
		// 获取 URL 安全解码器
//	        Base64.Decoder decoder = Base64.getUrlDecoder();
		
//	        byte[] decodedBytes = decoder.decode(returnMessage);
//	        String decodedString = new String(decodedBytes, StandardCharsets.UTF_8);
//	        System.out.println("URL安全解码结果: " + decodeSafe(returnMessage));
//		
		
		return yzresult;
	}
	
	
	
	
	/**
     * 格式化金额，确保格式正确
     * @param amount 原始金额字符串
     * @return 格式化后的金额
     */
    private static String formatAmount(String amount) {
        if (amount == null || amount.isEmpty()) {
            return "0.00";
        }
        
        try {
            // 移除可能存在的逗号分隔符
            amount = amount.replace(",", "");
            // 转换为BigDecimal确保精度
            BigDecimal decimal = new BigDecimal(amount);
            // 保留两位小数
            return decimal.setScale(2, BigDecimal.ROUND_HALF_UP).toString();
        } catch (Exception e) {
            // 如果解析失败，返回原始值
            return amount;
        }
    }
	   // 生成32位随机字符串示例
    private static String generateRandom32Char() {
        return java.util.UUID.randomUUID().toString().replace("-", "");
    }
	
	 public static byte[] decodeSafe(String base64Str) {
	        if (base64Str == null || base64Str.isEmpty()) {
	            return null ;
	        }

	        // 1. 去除 Data URL 前缀 (如果存在)
	        if (base64Str.contains(",")) {
	            int index = base64Str.indexOf(",");
	            // 简单判断是否是 data URI 格式
	            if (index < 100 && base64Str.substring(0, index).contains("base64")) {
	                base64Str = base64Str.substring(index + 1);
	            }
	        }

	        // 2. 去除所有空白字符 (空格, 换行, 制表符等)
	        base64Str = base64Str.replaceAll("\\s+", "");

	        // 3. 检查并修正填充符 '='
	        // 标准 Base64 只允许 A-Za-z0-9+/=
	        // URL Safe Base64 只允许 A-Za-z0-9-_=
	        // 这里假设是标准 Base64，如果不是，请根据业务调整正则或解码器
	        int paddingNeeded = (4 - (base64Str.length() % 4)) % 4;
	        if (paddingNeeded > 0) {
	            base64Str += "====".substring(0, paddingNeeded);
	        }
	        
	        // 4. 尝试解码
	        try {
	            // 优先尝试标准解码器
	            return Base64.getDecoder().decode(base64Str);
	        } catch (IllegalArgumentException e) {
	            // 如果标准解码失败，可能是 URL Safe 编码，尝试 URL Safe 解码器
	            try {
	                return Base64.getUrlDecoder().decode(base64Str);
	            } catch (IllegalArgumentException ex) {
	                throw new IllegalArgumentException("Invalid Base64 input: " + ex.getMessage(), ex);
	            }
	        }
	    }
     
	 public static boolean  NumberCheck (String fpje) {
		 boolean isRain = false;

		        try {
		            // 1. 将字符串转换为 double 类型
		            double number = Double.parseDouble(fpje);

		            // 2. 判断正负
		            if (number > 0) {
		                System.out.println(fpje + " 是正数");
		                isRain = true;
		            } else if (number < 0) {
		                System.out.println(fpje + " 是负数");
		            } else {
		                System.out.println(fpje + " 是零");
		            }
		        } catch (NumberFormatException e) {
		            // 如果字符串不是合法的数字格式（如 "abc"），会进入这里
		            System.out.println("字符串格式错误，无法转换为数字: " + e.getMessage());
		        }
		        return  isRain;
		}

	 
	 
	 public boolean execute(ProcessExecutionContext ctx) throws Exception {
	        JSONObject joFkbxMData = new JSONObject();


	        BO boFkbxM = ctx.getBO("BO_EU_APMGT_DGM");
	        String uuid= boFkbxM.getString("DOCUMENT_NUMBER");
	        // 附件
	        JSONArray jaFjs = new JSONArray();
	        List<FormFile> lsFF = SDK.getBOAPI().getFiles(boFkbxM.getId(), "ATTACHMENT_NAME");
	        if (lsFF.size() > 0) {
	            for (int m = 0; m < lsFF.size(); m++) {
	                JSONObject joFjData = new JSONObject();
	                FormFile iform = lsFF.get(m);
	                DCContext dccFile = SDK.getBOAPI().getFileDCContext(iform);
//	                joFjData.put("filename", boFkbxM.get("ATTACHMENT_NAME")); // 附件名称
	                joFjData.put("filename", "单据_"+dccFile.getFileName()); // 附件名称
	                joFjData.put("fileurl", dccFile.getDownloadURL().substring(1));
	                String Url = "D:/64dce2c6-4369-4754-9496-f0296f3ed400.png";
	                URL url = new URL(Url);
	                
//	                File url = new File(Url);
	                try (InputStream inputStream = url.openStream();
	                     ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream()) {
	                    
	                    byte[] buffer = new byte[4096];
	                    int bytesRead;
	                    while ((bytesRead = inputStream.read(buffer)) != -1) {
	                        byteArrayOutputStream.write(buffer, 0, bytesRead);
	                    }
	                    
	                    byte[] imageBytes = byteArrayOutputStream.toByteArray();
	                
	                   System.out.println("imageBytes:"+Base64.getEncoder().encodeToString(imageBytes));
	                
	            }
	        }

	        joFkbxMData.put("annexs", jaFjs); // 附件信息

	        JSONObject joParaData = new JSONObject();
	        joParaData.put("data", joFkbxMData);
	        joParaData.put("billtype", "yf");
	        // 调用UCR识别接口
	        String strCode="";
//	         strCode = syncSqdData(joParaData.toString());
	        if ("0".equals(strCode)) {
	            return true;
	        } else {
	            throw new Exception(strCode);
	         }
	        }
			return false; 
	    }
	
	 
	    private static final int MAX_RETRIES = 3;
	    private static final long BASE_DELAY_MS = 1000; // 初始等待1秒
	
    /**
     * 大象云接口调用
     *
     * @author 梁雪冬
     * @param strRequestData
     * @return
     * @throws IOException
     */
    private static String syncSqdData(String jsonInputString,String urlStr,String setRequestMethod) throws IOException {
    	String returnMessage="";
        try {

            URL url = new URL(urlStr);
            HttpURLConnection con = (HttpURLConnection) url.openConnection();
            
            con.setRequestMethod(setRequestMethod);
            con.setRequestProperty("Content-Type", "application/json; utf-8");
            con.setRequestProperty("Accept", "application/json");
            con.setDoOutput(true);
            
            
            
            System.out.println("con: " + con.toString());
            try (OutputStream os = con.getOutputStream()) {
                byte[] input = jsonInputString.getBytes(StandardCharsets.UTF_8);
                os.write(input, 0, input.length);
            }

            int status = con.getResponseCode();
            System.out.println("Status Code: " + status);

            try (BufferedReader br = new BufferedReader(new InputStreamReader(con.getInputStream(), StandardCharsets.UTF_8))) {
                StringBuilder response = new StringBuilder();
                String responseLine;
                while ((responseLine = br.readLine()) != null) {
                    response.append(responseLine.trim());
                }
                returnMessage=response.toString();
                System.out.println("Response: " + response.toString());
            }

        } catch (Exception e) {
            e.printStackTrace();
        }
     return returnMessage;
}
       
	
	
    public String htEHYtb(String BINDID) {
        ResponseObject ro = ResponseObject.newOkResponse();
        
    	String sqls="";
    	String sqls1="";
        try {
    		
       					 sqls=" AND NVL( CON_NO ,MA_CON_NO )  in (select SPDH from BO_EU_ZXTB_Z   where bindid='"+BINDID+"'  )";
       					sqls1=" AND SPDH in (select SPDH from BO_EU_ZXTB_Z   where bindid='"+BINDID+"'  )";
       				lshttb(sqls,sqls1);
       		  
       	
        } catch (Exception ex) {
            ro.err(ex);
        }
        
        return ro.toString();
        
        
    }
    
    
    
    
    public  void  lshttb(String sqls,String sqls1){
		
        //执行跟踪的补偿事件
		
		String sql="";
		List<RowMap> dataList=null;
		
		//获取需要补偿的合同
		 sql="SELECT NVL( CON_NO ,MA_CON_NO ) AS HTDH,ID,BINDID  from BO_TJ_HTSQJL  where  BINDID in (SELECT ID FROM  WFC_PROCESS WHERE CONTROLSTATE = 'end' or  CONTROLSTATE = 'active'  ) "+sqls;
		System.out.println("获取需要补偿的合同:"+sql);
        dataList = DBSql.getMaps(sql);
        if  (dataList != null && dataList.size() > 0) {
			 for (RowMap rowMap : dataList) {
				 String strHtbh=rowMap.getString("HTDH"); //审批单号
				 String BINDID=rowMap.getString("BINDID");//流程实例Id
			        //已付累计金额
			     String strJehjSql = DBSql.getString("SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
		                   " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
		                   " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
		                   " WHERE M.BINDID = P.ID" +
		                   " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
		                   " AND M.HTDH = '" + strHtbh + "'" +
		                   " GROUP BY M.HTDH" +
		                   " UNION ALL" +
		                   " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
		                   " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
		                   " WHERE M.BINDID = P.ID" +
		                   " AND  P.CONTROLSTATE = 'end'    " +
		                   " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
		                   " GROUP BY M.CONTRACT_NUMBER )");
			     //已付累计金额员工
			     String strJehjSqlYG = DBSql.getString("SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
			    		 " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
			    		 " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
			    		 " WHERE M.BINDID = P.ID" +
			    		 " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
			    		 " AND M.HTDH = '" + strHtbh + "'" +
			    		 " GROUP BY M.HTDH" +
			    		 " UNION ALL" +
			    		 " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
			    		 " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
			    		 " WHERE M.BINDID = P.ID" +
			    		 " AND  P.CONTROLSTATE = 'end'    " +
			    		 " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
			    		 " GROUP BY M.CONTRACT_NUMBER )");
		         //冲销总额
				     String cxJehjSql = DBSql.getString("SELECT SUM(BXJEHJ) AS BXJEHJ FROM (" +
		                       " SELECT SUM( CASE WHEN M.YFTYPE = '1' THEN M.BXJEHJ ELSE ( - 1 * M.BXJEHJ ) END ) AS BXJEHJ" +
		                       " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
		                       " WHERE M.BINDID = P.ID" +
		                       " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
		                       " AND M.HTDH = '" + strHtbh + "'" +
		                       " GROUP BY M.HTDH" +
		                       " UNION ALL" +
		                       " SELECT SUM( CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE ( - 1 * M.TOTAL_REIMBURSEMENT ) END ) AS BXJEHJ" +
		                       " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
		                       " WHERE M.BINDID = P.ID" +
		                       " AND  P.CONTROLSTATE = 'end'   " +
		                       " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
		                       " GROUP BY M.CONTRACT_NUMBER )");
				     //冲销总额
				     String cxJehjSqlYG = DBSql.getString("SELECT SUM(BXJEHJ) AS BXJEHJ FROM (" +
				    		 " SELECT SUM( CASE WHEN M.YFTYPE = '1' THEN M.BXJEHJ ELSE ( - 1 * M.BXJEHJ ) END ) AS BXJEHJ" +
				    		 " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
				    		 " WHERE M.BINDID = P.ID" +
				    		 " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
				    		 " AND M.HTDH = '" + strHtbh + "'" +
				    		 " GROUP BY M.HTDH" +
				    		 " UNION ALL" +
				    		 " SELECT SUM( CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE ( - 1 * M.TOTAL_REIMBURSEMENT ) END ) AS BXJEHJ" +
				    		 " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
				    		 " WHERE M.BINDID = P.ID" +
				    		 " AND  P.CONTROLSTATE = 'end'   " +
				    		 " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
				    		 " GROUP BY M.CONTRACT_NUMBER )");
		        
		        String strJehjYG="";
		        String cxJehjYG="";
		        if(strJehjSql==null||strJehjSql.isEmpty()){
		        	strJehjSql="0";
		        }
		        if(cxJehjSql==null||cxJehjSql.isEmpty()){
		        	cxJehjSql="0";
		        }
		        if(strJehjSqlYG==null||strJehjSqlYG.isEmpty()){
		        	strJehjYG="0";
		        }
		        if(cxJehjSqlYG==null||cxJehjSqlYG.isEmpty()){
		        	cxJehjYG="0";
		        }
		        
		        BigDecimal bdTmp1 = new BigDecimal(strJehjSql);
		        BigDecimal bdTmp2 = new BigDecimal(strJehjYG);
		        BigDecimal bdTmp3=bdTmp1.add(bdTmp2);
		        strJehjSql=bdTmp3+"";
		         bdTmp1 = new BigDecimal(cxJehjSql);
		         bdTmp2 = new BigDecimal(cxJehjYG);
		         bdTmp3=bdTmp1.add(bdTmp2);
		         cxJehjSql=bdTmp3+"";
			    
			    	 
			     	 System.out.println("UpdateExecutionTrackingPassJob: 历史补偿开始        审批单号（strHtbh）："+strHtbh+"   BINDID："+BINDID);
			    
			    	 if(strJehjSql!=null&&!strJehjSql.equals("null")&&!strJehjSql.isEmpty()){
			    		 
			    		 System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_strJehjSql:"+strJehjSql);
			    	 DBSql.update("update  BO_TJ_HTSQJL  set OCCURRED_AMT='"+strJehjSql+"' where BINDID='"+BINDID+"'");
			    	 //冲销总额
			    	 DBSql.update("update  BO_TJ_HTSQJL  set INVOICE_AMT='"+cxJehjSql+"' where BINDID='"+BINDID+"'");
			    	//已付累计金额
			    	 Double OCCURRED_AMT=Double.parseDouble(strJehjSql);
			    	  //冲销总额
			    	 Double INVOICE_AMT=Double.parseDouble(cxJehjSql);
			    	 //应冲金额
			    	 Double UNINVOICED_AMT=OCCURRED_AMT-INVOICE_AMT;
			    	 DBSql.update("update  BO_TJ_HTSQJL  set YSLJ_AMT='"+UNINVOICED_AMT+"' where BINDID='"+BINDID+"'");
			    
                        //资金计划金额
			    	 
			    	 String  CON_AMTSql=DBSql.getString("SELECT NVL(SUM(FK_AMT), 0)  from  BO_TJ_FK_PLAN  where BINDID='"+BINDID+"'");
			    	 Double CON_AMT=Double.parseDouble(StringUtil.isNotEmpty(CON_AMTSql)?CON_AMTSql:"0");
			    	 //可用金额
			    	 Double KYYE=CON_AMT-OCCURRED_AMT;
			    	 DBSql.update("update  BO_TJ_HTSQJL  set KYYE='"+KYYE+"' where BINDID='"+BINDID+"'");
			    	 }else{
			    		 strJehjSql="0";
			    		 System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_strJehjSql:"+strJehjSql);
				    	 DBSql.update("update  BO_TJ_HTSQJL  set OCCURRED_AMT='"+strJehjSql+"' where BINDID='"+BINDID+"'");
				    	 //冲销总额
				    	 DBSql.update("update  BO_TJ_HTSQJL  set INVOICE_AMT='"+cxJehjSql+"' where BINDID='"+BINDID+"'");
				    	//已付累计金额
				    	 Double OCCURRED_AMT=Double.parseDouble(strJehjSql);
				    	  //冲销总额
				    	 Double INVOICE_AMT=Double.parseDouble(cxJehjSql);
				    	 //应冲金额
				    	 Double UNINVOICED_AMT=OCCURRED_AMT-INVOICE_AMT;
				    	 DBSql.update("update  BO_TJ_HTSQJL  set YSLJ_AMT='"+UNINVOICED_AMT+"' where BINDID='"+BINDID+"'");
				    	 
	                        //资金计划金额
				    	 
				    	 String  CON_AMTSql=DBSql.getString("SELECT NVL(SUM(FK_AMT), 0)  from  BO_TJ_FK_PLAN  where BINDID='"+BINDID+"'");
				    	 Double CON_AMT=Double.parseDouble(StringUtil.isNotEmpty(CON_AMTSql)?CON_AMTSql:"0");
				    	 //可用金额
				    	 Double KYYE=CON_AMT-OCCURRED_AMT;
				    	 DBSql.update("update  BO_TJ_HTSQJL  set KYYE='"+KYYE+"' where BINDID='"+BINDID+"'");
				    	 //更新
				         DBSql.update(" update BO_EU_HTMX_Z set CON_AMT='"+CON_AMT+"' ,ZFPHJ_AMT='"+OCCURRED_AMT+"' ,INVOICE_AMT='"+INVOICE_AMT+"' where HTBINDID='"+BINDID+"'");
			    	 }
			    	 
			    	 
			         String ETSql = "SELECT CREATEDATE,FKJEHJ,BXJEHJ,DJBH FROM (" +
		                        " SELECT M.CREATEDATE,M.FKJEHJ,M.BXJEHJ,M.DJBH" +
		                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
		                        " WHERE M.BINDID = P.ID" +
		                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
		                        " AND M.HTDH = '" + strHtbh + "'" +
		                        " " +
		                        " UNION ALL" +
		                        " SELECT  M.CREATEDATE,M.TOTAL_PAYMENT AS FKJEHJ,M.TOTAL_REIMBURSEMENT AS BXJEHJ,M.DOCUMENT_NUMBER AS DJBH" +
		                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
		                        " WHERE M.BINDID = P.ID" +
		                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
		                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
		                        ")";
			         
			         
			         
			         List<RowMap> dataLists = DBSql.getMaps(ETSql);
			         System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_dataLists:"+dataLists);
			         if  (dataLists != null && dataLists.size() > 0) {
			 			 for (RowMap rowMaps : dataLists) {
			 				   
			 				 System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_DJBH:"+rowMaps.getString("DJBH"));
			 		    	 BO boSjfkjl = new BO();
			 				    String DJBH=rowMaps.getString("DJBH");
			 				    String DJBHSTATE=DBSql.getString("SELECT  COUNT(*)  from  BO_TJ_SJFKJL where DJBH='"+DJBH+"' and BINDID='"+BINDID+"'");
			 				    if(DJBHSTATE.equals("0")){
			
			    	//获取对公付款主表信息
			         boSjfkjl.set("DJBH", rowMaps.getString("DOCUMENT_NUMBER"));
			         boSjfkjl.set("FKJEHJ", rowMaps.getString("TOTAL_PAYMENT"));
			         boSjfkjl.set("BXJEHJ", rowMaps.getString("TOTAL_REIMBURSEMENT"));
			         
			        
			           SDK.getBOAPI().create("BO_TJ_SJFKJL", boSjfkjl, BINDID, "admin");
			         } 
			     }	 				    
			    }  
			 }
		}
        System.out.println("UpdateExecutionTrackingPassJob: 四月份以前旧的流程补偿结束  ");
		
		
		
		//获取需要补偿的合同
		 sql="SELECT  SPDH,ID,BINDID  from BO_EU_TJHTGLP_SPD  where  BINDID in (SELECT ID FROM  WFC_PROCESS WHERE CONTROLSTATE = 'end' or  CONTROLSTATE = 'active'  ) "+sqls1;
		System.out.println("获取需要补偿的合同:"+sql);
        dataList = DBSql.getMaps(sql);
        if  (dataList != null && dataList.size() > 0) {
			 for (RowMap rowMap : dataList) {
				 String strHtbh=rowMap.getString("SPDH"); //审批单号
				 String BINDID=rowMap.getString("BINDID");//流程实例Id
			        //已付累计金额
			     String strJehjSql = DBSql.getString("SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
		                   " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
		                   " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
		                   " WHERE M.BINDID = P.ID" +
		                   " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
		                   " AND M.HTDH = '" + strHtbh + "'" +
		                   " GROUP BY M.HTDH" +
		                   " UNION ALL" +
		                   " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
		                   " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
		                   " WHERE M.BINDID = P.ID" +
		                   " AND  P.CONTROLSTATE = 'end'    " +
		                   " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
		                   " GROUP BY M.CONTRACT_NUMBER )");
			     //已付累计金额员工
			     String strJehjSqlYG = DBSql.getString("SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
			    		 " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
			    		 " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
			    		 " WHERE M.BINDID = P.ID" +
			    		 " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
			    		 " AND M.HTDH = '" + strHtbh + "'" +
			    		 " GROUP BY M.HTDH" +
			    		 " UNION ALL" +
			    		 " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
			    		 " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
			    		 " WHERE M.BINDID = P.ID" +
			    		 " AND  P.CONTROLSTATE = 'end'    " +
			    		 " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
			    		 " GROUP BY M.CONTRACT_NUMBER )");
		         //冲销总额
				     String cxJehjSql = DBSql.getString("SELECT SUM(BXJEHJ) AS BXJEHJ FROM (" +
		                       " SELECT SUM( CASE WHEN M.YFTYPE = '1' THEN M.BXJEHJ ELSE ( - 1 * M.BXJEHJ ) END ) AS BXJEHJ" +
		                       " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
		                       " WHERE M.BINDID = P.ID" +
		                       " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
		                       " AND M.HTDH = '" + strHtbh + "'" +
		                       " GROUP BY M.HTDH" +
		                       " UNION ALL" +
		                       " SELECT SUM( CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE ( - 1 * M.TOTAL_REIMBURSEMENT ) END ) AS BXJEHJ" +
		                       " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
		                       " WHERE M.BINDID = P.ID" +
		                       " AND  P.CONTROLSTATE = 'end'   " +
		                       " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
		                       " GROUP BY M.CONTRACT_NUMBER )");
				     //冲销总额
				     String cxJehjSqlYG = DBSql.getString("SELECT SUM(BXJEHJ) AS BXJEHJ FROM (" +
				    		 " SELECT SUM( CASE WHEN M.YFTYPE = '1' THEN M.BXJEHJ ELSE ( - 1 * M.BXJEHJ ) END ) AS BXJEHJ" +
				    		 " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
				    		 " WHERE M.BINDID = P.ID" +
				    		 " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
				    		 " AND M.HTDH = '" + strHtbh + "'" +
				    		 " GROUP BY M.HTDH" +
				    		 " UNION ALL" +
				    		 " SELECT SUM( CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE ( - 1 * M.TOTAL_REIMBURSEMENT ) END ) AS BXJEHJ" +
				    		 " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
				    		 " WHERE M.BINDID = P.ID" +
				    		 " AND  P.CONTROLSTATE = 'end'   " +
				    		 " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
				    		 " GROUP BY M.CONTRACT_NUMBER )");
		        
		        String strJehjYG="";
		        String cxJehjYG="";
		        if(strJehjSql==null||strJehjSql.isEmpty()){
		        	strJehjSql="0";
		        }
		        if(cxJehjSql==null||cxJehjSql.isEmpty()){
		        	cxJehjSql="0";
		        }
		        if(strJehjSqlYG==null||strJehjSqlYG.isEmpty()){
		        	strJehjYG="0";
		        }
		        if(cxJehjSqlYG==null||cxJehjSqlYG.isEmpty()){
		        	cxJehjYG="0";
		        }
		        
		        BigDecimal bdTmp1 = new BigDecimal(strJehjSql);
		        BigDecimal bdTmp2 = new BigDecimal(strJehjYG);
		        BigDecimal bdTmp3=bdTmp1.add(bdTmp2);
		        strJehjSql=bdTmp3+"";
		         bdTmp1 = new BigDecimal(cxJehjSql);
		         bdTmp2 = new BigDecimal(cxJehjYG);
		         bdTmp3=bdTmp1.add(bdTmp2);
		         cxJehjSql=bdTmp3+"";
			     
			    	 
			    	 System.out.println("UpdateExecutionTrackingPassJob: 补偿开始        审批单号（strHtbh）："+strHtbh+"   BINDID："+BINDID);
			    	
			    	 if(strJehjSql!=null&&!strJehjSql.equals("null")&&!strJehjSql.isEmpty()){
			    		 
			    		 System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_strJehjSql:"+strJehjSql);
			    	 DBSql.update("update  BO_EU_TJHTGLP_SPD  set OCCURRED_AMT='"+strJehjSql+"' where BINDID='"+BINDID+"'");
			    	 //冲销总额
			    	 DBSql.update("update  BO_EU_TJHTGLP_SPD  set INVOICE_AMT='"+cxJehjSql+"' where BINDID='"+BINDID+"'");
			    	 //已付累计金额
			    	 Double OCCURRED_AMT=Double.parseDouble(strJehjSql);
			    	
			    	 //应冲金额
			    	 Double UNINVOICED_AMT=OCCURRED_AMT-OCCURRED_AMT;
			    	 DBSql.update("update  BO_EU_TJHTGLP_SPD  set UNINVOICED_AMT='"+UNINVOICED_AMT+"' where BINDID='"+BINDID+"'");
			    	//资金计划金额
			    	 
			    	 String  CON_AMTSql=DBSql.getString("SELECT CON_AMT  from  BO_EU_TJHTGLP_SPD  where BINDID='"+BINDID+"'");
			    	 Double CON_AMT=Double.parseDouble(StringUtil.isNotEmpty(CON_AMTSql)?CON_AMTSql:"0");
			    	 //可用金额
			    	 Double KYYE=CON_AMT-OCCURRED_AMT;
			    	 DBSql.update("update  BO_EU_TJHTGLP_SPD  set KYYE='"+KYYE+"' where BINDID='"+BINDID+"'");
			    	 
			    	 
			         String ETSql = "SELECT CREATEDATE,FKJEHJ,BXJEHJ,DJBH FROM (" +
		                        " SELECT M.CREATEDATE,M.FKJEHJ,M.BXJEHJ,M.DJBH" +
		                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
		                        " WHERE M.BINDID = P.ID" +
		                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
		                        " AND M.HTDH = '" + strHtbh + "'" +
		                        " " +
		                        " UNION ALL" +
		                        " SELECT  M.CREATEDATE,M.TOTAL_PAYMENT AS FKJEHJ,M.TOTAL_REIMBURSEMENT AS BXJEHJ,M.DOCUMENT_NUMBER AS DJBH" +
		                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
		                        " WHERE M.BINDID = P.ID" +
		                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
		                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
		                        " UNION ALL " +
		                        " SELECT  M.CREATEDATE,M.TOTAL_PAYMENT AS FKJEHJ,M.TOTAL_REIMBURSEMENT AS BXJEHJ,M.DOCUMENT_NUMBER AS DJBH" +
		                        " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
		                        " WHERE M.BINDID = P.ID" +
		                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
		                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
		                        ")";
			         
			         
			         
			         List<RowMap> dataLists = DBSql.getMaps(ETSql);
			         System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_dataLists:"+dataLists);
			         if  (dataLists != null && dataLists.size() > 0) {
			 			 for (RowMap rowMaps : dataLists) {
			 				   
			 				 System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_DJBH:"+rowMaps.getString("DJBH"));
			 				 BO boZfr = new BO();
			 				    String DJBH=rowMaps.getString("DJBH");
			 				    String DJBHSTATE=DBSql.getString("SELECT  COUNT(*)  from  BO_EU_TJHTGLS_ZFR where DJBH='"+DJBH+"' and BINDID='"+BINDID+"'");
			 				    if(DJBHSTATE.equals("0")){
			                    boZfr.set("DJBH", rowMaps.getString("DJBH"));
			                    boZfr.set("FKJEHJ", rowMaps.getString("FKJEHJ"));
			                    boZfr.set("BXJEHJ", rowMaps.getString("BXJEHJ"));
			                    boZfr.set("FK_DATE", rowMaps.getString("CREATEDATE"));
			                    boZfr.set("STATE", "T");
			                    SDK.getBOAPI().create("BO_EU_TJHTGLS_ZFR", boZfr, BINDID, "admin");
			 				    }
			 			    }
			 			 }
			         
			     }else{
			    	 
			    	 strJehjSql="0";
		    		 System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_strJehjSql:"+strJehjSql);
		    	 DBSql.update("update  BO_EU_TJHTGLP_SPD  set OCCURRED_AMT='"+strJehjSql+"' where BINDID='"+BINDID+"'");
		    	 //冲销总额
		    	 DBSql.update("update  BO_EU_TJHTGLP_SPD  set INVOICE_AMT='"+cxJehjSql+"' where BINDID='"+BINDID+"'");
		    	 //已付累计金额
		    	 Double OCCURRED_AMT=Double.parseDouble(strJehjSql);
		    	
		    	 //应冲金额
		    	 Double UNINVOICED_AMT=OCCURRED_AMT-OCCURRED_AMT;
		    	 DBSql.update("update  BO_EU_TJHTGLP_SPD  set UNINVOICED_AMT='"+UNINVOICED_AMT+"' where BINDID='"+BINDID+"'");
		    	//资金计划金额
		    	 
		    	 String  CON_AMTSql=DBSql.getString("SELECT CON_AMT  from  BO_EU_TJHTGLP_SPD  where BINDID='"+BINDID+"'");
		    	 Double CON_AMT=Double.parseDouble(StringUtil.isNotEmpty(CON_AMTSql)?CON_AMTSql:"0");
		    	 //可用金额
		    	 Double KYYE=CON_AMT-OCCURRED_AMT;
		    	 DBSql.update("update  BO_EU_TJHTGLP_SPD  set KYYE='"+KYYE+"' where BINDID='"+BINDID+"'");
		    	 
		    	 DBSql.update(" update BO_EU_HTMX_Z set CON_AMT='"+CON_AMT+"' ,ZFPHJ_AMT='"+OCCURRED_AMT+"' ,INVOICE_AMT='"+cxJehjSql+"' where HTBINDID='"+BINDID+"'");
		         String ETSql = "SELECT CREATEDATE,FKJEHJ,BXJEHJ,DJBH FROM (" +
	                        " SELECT M.CREATEDATE,M.FKJEHJ,M.BXJEHJ,M.DJBH" +
	                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
	                        " WHERE M.BINDID = P.ID" +
	                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
	                        " AND M.HTDH = '" + strHtbh + "'" +
	                        " " +
	                        " UNION ALL" +
	                        " SELECT  M.CREATEDATE,M.TOTAL_PAYMENT AS FKJEHJ,M.TOTAL_REIMBURSEMENT AS BXJEHJ,M.DOCUMENT_NUMBER AS DJBH" +
	                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
	                        " WHERE M.BINDID = P.ID" +
	                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
	                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
	                        " UNION ALL " +
	                        " SELECT  M.CREATEDATE,M.TOTAL_PAYMENT AS FKJEHJ,M.TOTAL_REIMBURSEMENT AS BXJEHJ,M.DOCUMENT_NUMBER AS DJBH" +
	                        " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
	                        " WHERE M.BINDID = P.ID" +
	                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
	                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
	                        ")";
		         
		         
		         List<RowMap> dataLists = DBSql.getMaps(ETSql);
		         System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_dataLists:"+dataLists);
		         if  (dataLists != null && dataLists.size() > 0) {
		 			 for (RowMap rowMaps : dataLists) {
		 				   
		 				 System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_DJBH:"+rowMaps.getString("DJBH"));
		 				 BO boZfr = new BO();
		 				    String DJBH=rowMaps.getString("DJBH");
		 				    String DJBHSTATE=DBSql.getString("SELECT  COUNT(*)  from  BO_EU_TJHTGLS_ZFR where DJBH='"+DJBH+"' and BINDID='"+BINDID+"'");
		 				    if(DJBHSTATE.equals("0")){
		                    boZfr.set("DJBH", rowMaps.getString("DJBH"));
		                    boZfr.set("FKJEHJ", rowMaps.getString("FKJEHJ"));
		                    boZfr.set("BXJEHJ", rowMaps.getString("BXJEHJ"));
		                    boZfr.set("FK_DATE", rowMaps.getString("CREATEDATE"));
		                    boZfr.set("STATE", "T");
		                    SDK.getBOAPI().create("BO_EU_TJHTGLS_ZFR", boZfr, BINDID, "admin");
		 				    }
		 			    }
		 			 }
		         
		     
			     }
			 }
		}
        System.out.println("UpdateExecutionTrackingPassJob: 四月份开始新的流程补偿结束  ");
	}

	
	
	//根据所传的字符串转化为日期 月份加1
	public static String mounthP(String dateString){
		  
	    SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM");
	    String newDateString="";
	    
	    try {
	        // 将字符串转换为日期
	        Date date = sdf.parse(dateString);
	        
	        // 使用Calendar来增加月份
	        Calendar calendar = Calendar.getInstance();
	        calendar.setTime(date);
	        calendar.add(Calendar.MONTH, 1); // 增加1个月
	        
	        // 将增加月份后的日期转换回字符串
	         newDateString = sdf.format(calendar.getTime());
	        System.out.println("新的日期字符串: " + newDateString);
	        
	    } catch (Exception e) {
	        e.printStackTrace();
	    }
		return newDateString;
	}
	
	public static String MINGANWZ(String FK_WHERE,String ts){
    if (!UtilString.isEmpty(FK_WHERE)) {
      	String strSy = FK_WHERE;
      	String strMgzfSql = "select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0";
      	List<RowMap> lsMgzf = DBSql.getMaps(strMgzfSql, new Object[]{});
      	String strMgzfMsg = "";
      	for (RowMap rmMgzf : lsMgzf) {
      		String strMgzf = rmMgzf.getString("MINGANWZ");
      		if (strSy.indexOf(strMgzf) != -1) {
      			strMgzfMsg = strMgzfMsg + strMgzf;
      			strMgzfMsg = strMgzfMsg + "、";
      		}
      	}
      	if (strMgzfMsg.length() > 0) {
      		strMgzfMsg = strMgzfMsg.substring(0, strMgzfMsg.length() - 1);
      		strMgzfMsg = ts+"字段包含“" + strMgzfMsg + "”等敏感文字，删除后再提交！";
      		throw new BPMNError(strMgzfMsg);
      	}
      }
	return FK_WHERE;
	}
	
	
	 public static void saveAfterZX( String bindId,String tableName) throws Exception {
	        
	      
	       
		 
		 //未来一个月
	        String ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来两个月
	        String TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来三个月
	        String THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来四个月
	        String FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来五个月
	        String FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来六个月
	        String SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来七个月
	        String SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来八个月
	        String EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来九个月
	        String NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来十个月
	        String TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来十一个月
	        String ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来十二个月
	        String TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.3' ");
	        

	 
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.4' ");
	        
	       

	        //未来一个月
	    	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来两个月
	    	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来三个月
	    	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来四个月
	    	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来五个月
	    	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来六个月
	    	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来七个月
	    	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来八个月
	    	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来九个月
	    	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来十个月
	    	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来十一个月
	    	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来十二个月
	    	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.5' "); 
	                
	    	        //未来一个月
	   	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来两个月
	   	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来三个月
	   	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来四个月
	   	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来五个月
	   	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来六个月
	   	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来七个月
	   	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来八个月
	   	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来九个月
	   	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来十个月
	   	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来十一个月
	   	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来十二个月
	   	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.6' ");
	   	
	   	     //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.7' ");
		
		        
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.1' ");
		        
      //未来一个月
      ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来两个月
      TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来三个月
      THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来四个月
      FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来五个月
      FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来六个月
      SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来七个月
      SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来八个月
      EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来九个月
      NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来十个月
      TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来十一个月
      ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来十二个月
      TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.2' ");
     
		 //未来一个月
		 ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来两个月
		 TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来三个月
		 THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来四个月
		 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来五个月
		 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来六个月
		 SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来七个月
		 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来八个月
		 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来九个月
		 NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来十个月
		 TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来十一个月
		 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来十二个月
		 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.3' ");
		 
		
		        //未来一个月
		 ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来两个月
		 TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来三个月
		 THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来四个月
		 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来五个月
		 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来六个月
		 SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来七个月
		 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来八个月
		 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来九个月
		 NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来十个月
		 TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来十一个月
		 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来十二个月
		 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.4' ");
      
		        //未来一个月
		 ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来两个月
		 TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来三个月
		 THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来四个月
		 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来五个月
		 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来六个月
		 SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来七个月
		 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来八个月
		 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来九个月
		 NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来十个月
		 TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来十一个月
		 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来十二个月
		 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.5' ");

		
		        //未来一个月
		 ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来两个月
		 TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来三个月
		 THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来四个月
		 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来五个月
		 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来六个月
		 SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来七个月
		 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来八个月
		 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来九个月
		 NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来十个月
		 TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来十一个月
		 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来十二个月
		 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.6' ");
     
		
		        //未来一个月
		    ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来两个月
		    TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来三个月
		    THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来四个月
		    FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来五个月
		    FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来六个月
		    SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来七个月
		    SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来八个月
		    EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来九个月
		    NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来十个月
		    TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来十一个月
		    ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来十二个月
		    TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8' ");
		   
		   
		           //未来一个月
		    ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9','2.1.7','2.1.8','2.1.9')");
		   //未来两个月
		    TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来三个月
		    THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来四个月
		    FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来五个月
		    FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来六个月
		    SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来七个月
		    SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来八个月
		    EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来九个月
		    NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来十个月
		    TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来十一个月
		    ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来十二个月
		    TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1' ");
		   
	         //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.2.1.1' ");
	       
	           //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.2.1.2' ");
			        
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.1') ");
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.2') ");
			        
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.3') ");
			        
			        
                 //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.4') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.5') ");

            
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.6') ");
	         
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.1') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.2') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.3') ");
	        
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.4') ");
	        
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2') ");
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.1') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.2') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.3') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        
	         DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.4') ");
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.5') ");
	      
	         
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.6') ");
	        
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.7') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.8') ");
	        
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.9') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.10') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.11') ");
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.12') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.13') ");
	       
	        //未来一个月
	        ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
	        //未来两个月
	        TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
	        //未来三个月
	        THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
	        //未来四个月
	        FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
	        //未来五个月
	        FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
	        //未来六个月
	        SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
	        //未来七个月
	        SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
	        //未来八个月
	        EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
	        //未来九个月
	        NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
	        //未来十个月
	        TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
	        //未来十一个月
	        ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
	        //未来十二个月
	        TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.14') ");
	        
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3') ");
	        
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.1') ");
	        
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.2') ");
	        
	        
					        
				            //未来一个月
				     ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来两个月
				     TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来三个月
				     THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来四个月
				     FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来五个月
				     FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来六个月
				     SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来七个月
				     SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来八个月
				     EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来九个月
				     NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来十个月
				     TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来十一个月
				     ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来十二个月
				     TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.3') ");
				    
				    
				    
				  //未来一个月
				    ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来两个月
				    TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来三个月
				    THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来四个月
				    FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来五个月
				    FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来六个月
				    SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来七个月
				    SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来八个月
				    EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来九个月
				    NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来十个月
				    TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来十一个月
				    ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来十二个月
				    TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4') ");
				   
				 //未来一个月
				   ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来两个月
				   TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来三个月
				   THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来四个月
				   FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来五个月
				   FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来六个月
				   SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来七个月
				   SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来八个月
				   EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来九个月
				   NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来十个月
				   TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来十一个月
				   ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来十二个月
				   TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3') ");
				  
				  //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1') ");
			        
			        
			           //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.2') ");
			        
			        
			      //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.3') ");
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.4') ");
			        
			        
			      //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.5') ");
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.1') ");
			   
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.2') ");
			   
				 
			      //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.3') ");
			   
				

			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.4') ");
			   
				
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.5') ");
			   
				
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.6') ");
			   
				

			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6') ");
			   
				


			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2') ");
			   
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2') ");
			        
			        DBSql.update("UPDATE   "+tableName+"  SET ONE= (SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET TWO= (SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWO)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET THREE= (SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(THREE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");    
			        DBSql.update("UPDATE   "+tableName+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FOUR)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FIVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET SIX= (SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SIX)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(EIGHT)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET NINE= (SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(NINE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET TEN= (SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWELVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
		        
			        DBSql.update("update "+tableName+" set  HJ=ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE  where  BINDID='"+bindId+"'");
		        
		        
		        DBSql.update("UPDATE "+tableName+"  SET HJ = (SELECT HJ FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT HJ FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET ONE = (SELECT ONE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ONE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET TWO = (SELECT TWO FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWO FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET THREE = (SELECT THREE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT THREE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET FOUR = (SELECT FOUR FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FOUR FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET FIVE = (SELECT FIVE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FIVE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET SIX = (SELECT SIX FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SIX FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET SEVEN = (SELECT SEVEN FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SEVEN FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET EIGHT = (SELECT EIGHT FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT EIGHT FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET NINE = (SELECT NINE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT NINE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET TEN = (SELECT TEN FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TEN FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET ELEVEN = (SELECT ELEVEN FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ELEVEN FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET TWELVE = (SELECT TWELVE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWELVE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
                
		        System.out.println("com.tojoy.apps.fundingplan.util.publicBaseUtil.saveAfterZX:"+"UPDATE   "+tableName+"  SET ONE= (SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
		        
//
//                DBSql.update("UPDATE   "+tableName+"  SET ONE= (SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//				DBSql.update("UPDATE   "+tableName+"  SET TWO= (SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWO)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//				DBSql.update("UPDATE   "+tableName+"  SET THREE= (SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(THREE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");    
//				DBSql.update("UPDATE   "+tableName+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FOUR)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//				DBSql.update("UPDATE   "+tableName+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FIVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//				DBSql.update("UPDATE   "+tableName+"  SET SIX= (SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SIX)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//				DBSql.update("UPDATE   "+tableName+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//				DBSql.update("UPDATE   "+tableName+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(EIGHT)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//				DBSql.update("UPDATE   "+tableName+"  SET NINE= (SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(NINE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//				DBSql.update("UPDATE   "+tableName+"  SET TEN= (SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//				DBSql.update("UPDATE   "+tableName+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//				DBSql.update("UPDATE   "+tableName+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWELVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//				
	        
	        DBSql.update("UPDATE "+tableName+"  SET HJM = (SELECT HJM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT HJM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
	        DBSql.update("UPDATE "+tableName+"  SET ONE = (SELECT ONE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ONE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
	        DBSql.update("UPDATE "+tableName+"  SET TWO = (SELECT TWO FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWO FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
	        DBSql.update("UPDATE "+tableName+"  SET THREE = (SELECT THREE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT THREE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
	        DBSql.update("UPDATE "+tableName+"  SET FOUR = (SELECT FOUR FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FOUR FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
	        DBSql.update("UPDATE "+tableName+"  SET FIVE = (SELECT FIVE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FIVE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
	        DBSql.update("UPDATE "+tableName+"  SET SIX = (SELECT SIX FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SIX FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
	        DBSql.update("UPDATE "+tableName+"  SET SEVEN = (SELECT SEVEN FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SEVEN FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
	        DBSql.update("UPDATE "+tableName+"  SET EIGHT = (SELECT EIGHT FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT EIGHT FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
	        DBSql.update("UPDATE "+tableName+"  SET NINE = (SELECT NINE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT NINE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
	        DBSql.update("UPDATE "+tableName+"  SET TEN = (SELECT TEN FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TEN FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
	        DBSql.update("UPDATE "+tableName+"  SET ELEVEN = (SELECT ELEVEN FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ELEVEN FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
	        DBSql.update("UPDATE "+tableName+"  SET TWELVE = (SELECT TWELVE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWELVE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");

	        
	        DBSql.update("UPDATE   "+tableName+"  SET ONE= (SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(ONE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
			DBSql.update("UPDATE   "+tableName+"  SET TWO= (SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TWO)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
			DBSql.update("UPDATE   "+tableName+"  SET THREE= (SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(THREE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");    
			DBSql.update("UPDATE   "+tableName+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(FOUR)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
			DBSql.update("UPDATE   "+tableName+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(FIVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
			DBSql.update("UPDATE   "+tableName+"  SET SIX= (SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(SIX)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
			DBSql.update("UPDATE   "+tableName+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(SEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
			DBSql.update("UPDATE   "+tableName+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(EIGHT)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
			DBSql.update("UPDATE   "+tableName+"  SET NINE= (SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(NINE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
			DBSql.update("UPDATE   "+tableName+"  SET TEN= (SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
			DBSql.update("UPDATE   "+tableName+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
			DBSql.update("UPDATE   "+tableName+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TWELVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
			
		      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('3.11') ");
        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('3.13') ");
        
	        
	                    DBSql.update("UPDATE   "+tableName+"  SET ONE= (SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(ONE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
	    				DBSql.update("UPDATE   "+tableName+"  SET TWO= (SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TWO)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
	    				DBSql.update("UPDATE   "+tableName+"  SET THREE= (SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(THREE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");    
	    				DBSql.update("UPDATE   "+tableName+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(FOUR)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
	    				DBSql.update("UPDATE   "+tableName+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(FIVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
	    				DBSql.update("UPDATE   "+tableName+"  SET SIX= (SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(SIX)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
	    				DBSql.update("UPDATE   "+tableName+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(SEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
	    				DBSql.update("UPDATE   "+tableName+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(EIGHT)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
	    				DBSql.update("UPDATE   "+tableName+"  SET NINE= (SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(NINE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
	    				DBSql.update("UPDATE   "+tableName+"  SET TEN= (SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
	    				DBSql.update("UPDATE   "+tableName+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
	    				DBSql.update("UPDATE   "+tableName+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TWELVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
	    				
	    			    DBSql.update("UPDATE   "+tableName+"  SET ONE= (SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(ONE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
	    				DBSql.update("UPDATE   "+tableName+"  SET TWO= (SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(TWO)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
	    				DBSql.update("UPDATE   "+tableName+"  SET THREE= (SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(THREE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");    
	    				DBSql.update("UPDATE   "+tableName+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(FOUR)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
	    				DBSql.update("UPDATE   "+tableName+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(FIVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
	    				DBSql.update("UPDATE   "+tableName+"  SET SIX= (SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(SIX)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
	    				DBSql.update("UPDATE   "+tableName+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(SEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
	    				DBSql.update("UPDATE   "+tableName+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(EIGHT)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
	    				DBSql.update("UPDATE   "+tableName+"  SET NINE= (SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(NINE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
	    				DBSql.update("UPDATE   "+tableName+"  SET TEN= (SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(TEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
	    				DBSql.update("UPDATE   "+tableName+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
	    				DBSql.update("UPDATE   "+tableName+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(TWELVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
	    				
		        
		        
		        
		        
		        DBSql.update("update "+tableName+" set  ONE='0',TWO='0',THREE='0',FOUR='0',FIVE='0',SIX='0',SEVEN='0',EIGHT='0',NINE='0',TEN='0',ELEVEN='0',TWELVE='0',HJ='0' where  BINDID='"+bindId+"' and BM in ('2','1','3','4') ");
		        
//			    String HJywjh =DBSql.getString("SELECT sum(HJ)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//			    DBSql.update("update "+tableName+" set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//			    String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//			    DBSql.update("update "+tableName+" set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");
			    	   	 															        
			    	   	 															     
			    	   	 															        
			    	   	 															        
	    }
	 public static void saveAfterJT( String bindId, String tableName, String tableNameM) throws Exception {
		 

		//未来一个月
	        String ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来两个月
	        String TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来三个月
	        String THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来四个月
	        String FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来五个月
	        String FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来六个月
	        String SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来七个月
	        String SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来八个月
	        String EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来九个月
	        String NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来十个月
	        String TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来十一个月
	        String ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来十二个月
	        String TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.3' ");
	        

	 
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.4' ");
	        
	       

	        //未来一个月
	    	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来两个月
	    	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来三个月
	    	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来四个月
	    	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来五个月
	    	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来六个月
	    	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来七个月
	    	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来八个月
	    	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来九个月
	    	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来十个月
	    	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来十一个月
	    	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来十二个月
	    	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.5' "); 
	                
	    	        //未来一个月
	   	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来两个月
	   	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来三个月
	   	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来四个月
	   	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来五个月
	   	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来六个月
	   	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来七个月
	   	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来八个月
	   	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来九个月
	   	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来十个月
	   	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来十一个月
	   	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来十二个月
	   	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.6' ");
	   	
	   	     //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.7' ");
		
		        
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.1' ");
		        
   //未来一个月
   ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来两个月
   TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来三个月
   THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来四个月
   FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来五个月
   FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来六个月
   SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来七个月
   SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来八个月
   EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来九个月
   NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来十个月
   TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来十一个月
   ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来十二个月
   TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.2' ");
  
		 //未来一个月
		 ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来两个月
		 TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来三个月
		 THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来四个月
		 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来五个月
		 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来六个月
		 SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来七个月
		 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来八个月
		 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来九个月
		 NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来十个月
		 TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来十一个月
		 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		//未来十二个月
		 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
		DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.3' ");
		 
		
		        //未来一个月
		 ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来两个月
		 TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来三个月
		 THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来四个月
		 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来五个月
		 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来六个月
		 SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来七个月
		 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来八个月
		 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来九个月
		 NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来十个月
		 TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来十一个月
		 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来十二个月
		 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.4' ");
   
		        //未来一个月
		 ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来两个月
		 TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来三个月
		 THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来四个月
		 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来五个月
		 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来六个月
		 SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来七个月
		 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来八个月
		 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来九个月
		 NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来十个月
		 TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来十一个月
		 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来十二个月
		 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.5' ");

		
		        //未来一个月
		 ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来两个月
		 TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来三个月
		 THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来四个月
		 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来五个月
		 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来六个月
		 SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来七个月
		 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来八个月
		 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来九个月
		 NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来十个月
		 TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来十一个月
		 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来十二个月
		 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.6' ");
  
		
		        //未来一个月
		    ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来两个月
		    TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来三个月
		    THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来四个月
		    FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来五个月
		    FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来六个月
		    SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来七个月
		    SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来八个月
		    EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来九个月
		    NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来十个月
		    TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来十一个月
		    ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来十二个月
		    TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8' ");
		   
		   
		           //未来一个月
		    ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9','2.1.7','2.1.8','2.1.9')");
		   //未来两个月
		    TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来三个月
		    THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来四个月
		    FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来五个月
		    FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来六个月
		    SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来七个月
		    SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来八个月
		    EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来九个月
		    NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来十个月
		    TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来十一个月
		    ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来十二个月
		    TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1' ");
		   
	         //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.2.1.1' ");
	       
	           //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.2.1.2' ");
			        
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.1') ");
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.2') ");
			        
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.3') ");
			        
			        
              //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.4') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.5') ");

         
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.6') ");
	         
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.1') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.2') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.3') ");
	        
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.4') ");
	        
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2') ");
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.1') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.2') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.3') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        
	         DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.4') ");
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.5') ");
	      
	         
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.6') ");
	        
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.7') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.8') ");
	        
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.9') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.10') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.11') ");
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.12') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.13') ");
	        
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3') ");
	        
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.1') ");
	        
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.2') ");
	        
	        
					        
				            //未来一个月
				     ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来两个月
				     TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来三个月
				     THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来四个月
				     FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来五个月
				     FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来六个月
				     SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来七个月
				     SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来八个月
				     EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来九个月
				     NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来十个月
				     TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来十一个月
				     ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来十二个月
				     TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.3') ");
				    
				    
				    
				  //未来一个月
				    ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来两个月
				    TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来三个月
				    THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来四个月
				    FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来五个月
				    FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来六个月
				    SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来七个月
				    SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来八个月
				    EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来九个月
				    NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来十个月
				    TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来十一个月
				    ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来十二个月
				    TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4') ");
				   
				 //未来一个月
				   ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来两个月
				   TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来三个月
				   THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来四个月
				   FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来五个月
				   FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来六个月
				   SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来七个月
				   SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来八个月
				   EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来九个月
				   NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来十个月
				   TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来十一个月
				   ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来十二个月
				   TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3') ");
				  
				  //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1') ");
			        
			        
			           //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.2') ");
			        
			        
			      //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.3') ");
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.3') ");
			        
			        
			      //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.3') ");
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.1') ");
			   
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.2') ");
			   
				 
			      //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.3') ");
			   
				

			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.4') ");
			   
				
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.5') ");
			   
				
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.6') ");
			   
				

			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6') ");
			   
				


			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2') ");
			   
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2') ");
		       
			        
			        
			        
			        
			        
			        System.out.println("UPDATE   "+tableName+"  SET ONE= (SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        
			        DBSql.update("UPDATE   "+tableName+"  SET ONE= (SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET TWO= (SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWO)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET THREE= (SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(THREE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");    
			        DBSql.update("UPDATE   "+tableName+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FOUR)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FIVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET SIX= (SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SIX)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(EIGHT)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET NINE= (SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(NINE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET TEN= (SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWELVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        
			        DBSql.update("UPDATE "+tableNameM+"  SET HJ = (SELECT HJ FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT HJ FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET ONE = (SELECT ONE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ONE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET TWO = (SELECT TWO FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWO FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET THREE = (SELECT THREE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT THREE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET FOUR = (SELECT FOUR FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FOUR FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET FIVE = (SELECT FIVE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FIVE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET SIX = (SELECT SIX FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SIX FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET SEVEN = (SELECT SEVEN FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SEVEN FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET EIGHT = (SELECT EIGHT FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT EIGHT FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET NINE = (SELECT NINE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT NINE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET TEN = (SELECT TEN FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TEN FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET ELEVEN = (SELECT ELEVEN FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ELEVEN FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET TWELVE = (SELECT TWELVE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWELVE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("update "+tableNameM+" set  HJ=ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE  where  BINDID='"+bindId+"'");

		      

	                DBSql.update("UPDATE   "+tableNameM+"  SET ONE= (SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableNameM+"  SET TWO= (SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWO)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableNameM+"  SET THREE= (SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(THREE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");    
					DBSql.update("UPDATE   "+tableNameM+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableNameM+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableNameM+"  SET SIX= (SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SIX)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableNameM+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableNameM+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableNameM+"  SET NINE= (SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(NINE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableNameM+"  SET TEN= (SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableNameM+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableNameM+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					
		        
		        DBSql.update("UPDATE "+tableNameM+"  SET HJM = (SELECT HJM FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT HJM FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableNameM+"  SET ONE = (SELECT ONE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ONE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableNameM+"  SET TWO = (SELECT TWO FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWO FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableNameM+"  SET THREE = (SELECT THREE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT THREE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableNameM+"  SET FOUR = (SELECT FOUR FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FOUR FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableNameM+"  SET FIVE = (SELECT FIVE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FIVE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableNameM+"  SET SIX = (SELECT SIX FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SIX FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableNameM+"  SET SEVEN = (SELECT SEVEN FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SEVEN FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableNameM+"  SET EIGHT = (SELECT EIGHT FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT EIGHT FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableNameM+"  SET NINE = (SELECT NINE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT NINE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableNameM+"  SET TEN = (SELECT TEN FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TEN FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableNameM+"  SET ELEVEN = (SELECT ELEVEN FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ELEVEN FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableNameM+"  SET TWELVE = (SELECT TWELVE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWELVE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");

		        
		        DBSql.update("UPDATE   "+tableNameM+"  SET ONE= (SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(ONE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableNameM+"  SET TWO= (SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TWO)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableNameM+"  SET THREE= (SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(THREE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");    
				DBSql.update("UPDATE   "+tableNameM+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableNameM+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableNameM+"  SET SIX= (SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(SIX)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableNameM+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableNameM+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableNameM+"  SET NINE= (SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(NINE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableNameM+"  SET TEN= (SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableNameM+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableNameM+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				
			      //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('3.11') ");
	        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('3.13') ");
	        
		        
		                    DBSql.update("UPDATE   "+tableNameM+"  SET ONE= (SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(ONE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET TWO= (SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TWO)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET THREE= (SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(THREE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");    
		    				DBSql.update("UPDATE   "+tableNameM+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET SIX= (SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(SIX)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET NINE= (SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(NINE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET TEN= (SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				
		    			    DBSql.update("UPDATE   "+tableNameM+"  SET ONE= (SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(ONE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET TWO= (SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(TWO)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET THREE= (SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(THREE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");    
		    				DBSql.update("UPDATE   "+tableNameM+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET SIX= (SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(SIX)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET NINE= (SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(NINE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET TEN= (SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(TEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableNameM+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				
			    
			    
			    
			    
			    
			    DBSql.update("update "+tableNameM+" set  ONE='0',TWO='0',THREE='0',FOUR='0',FIVE='0',SIX='0',SEVEN='0',EIGHT='0',NINE='0',TEN='0',ELEVEN='0',TWELVE='0',HJ='0' where  BINDID='"+bindId+"' and BM in ('2','1','3','4') ");
			        
			        
		        DBSql.update("update "+tableNameM+" set  HJ=ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE  where  BINDID='"+bindId+"'");
			        
			        
//			        //未来一个月
//			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来两个月
//			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来三个月
//			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来四个月
//			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来五个月
//			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来六个月
//			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来七个月
//			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来八个月
//			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来九个月
//			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来十个月
//			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来十一个月
//			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来十二个月
//			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2') ");
//			   
			        
		   
//		   
//		        DBSql.update("update "+tableNameM+" set  HJ=ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE  where  BINDID='"+bindId+"'");
//			    String HJywjh =DBSql.getString("SELECT sum(HJ)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//			    DBSql.update("update "+tableNameM+" set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//			    String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//			    DBSql.update("update "+tableNameM+" set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");					        
	 }

}
