package com.tojoy.apps.fygl.util;

import java.awt.image.BufferedImage;
import java.io.BufferedReader;
import java.io.ByteArrayOutputStream;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.io.OutputStreamWriter;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.List;

import javax.imageio.ImageIO;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import org.apache.commons.lang3.StringUtils;
import org.jbarcode.JBarcode;
import org.jbarcode.encode.Code128Encoder;
import org.jbarcode.paint.BaseLineTextPainter;
import org.jbarcode.paint.WideRatioCodedPainter;
import org.json.JSONException;
import org.json.JSONObject;

import com.actionsoft.exception.BPMNError;
import com.itextpdf.text.Image;
import com.itextpdf.text.pdf.PdfContentByte;
import com.itextpdf.text.pdf.PdfReader;
import com.itextpdf.text.pdf.PdfStamper;

public class fyglUtil {
    /**
     * 文档右上角添加防伪标识
     *
     * @param conNo
     * @param filepathnm
     */
    public static void addSecurityFlg(String conNo, String filepathnm) {
        BufferedImage localBufferedImage = null;
        JBarcode jbcode = null;
        try {
            jbcode = new JBarcode(Code128Encoder.getInstance(), WideRatioCodedPainter.getInstance(),
                    BaseLineTextPainter.getInstance());

            localBufferedImage = jbcode.createBarcode(conNo);
            ByteArrayOutputStream bao = new ByteArrayOutputStream();
            ImageIO.write(localBufferedImage, "png", bao);
            Image img = Image.getInstance(bao.toByteArray());

            img.setAlignment(1);
            img.scalePercent(60.0F);

            InputStream _isf = new FileInputStream(filepathnm);
            PdfReader _prf = new PdfReader(_isf);
            OutputStream _osf = new FileOutputStream(filepathnm);
            PdfStamper _psf = new PdfStamper(_prf, _osf);
            PdfContentByte contentByte = null;
            for (int i = 1; i <= _prf.getNumberOfPages(); i++) {
                contentByte = _psf.getOverContent(i);
                float _fw = _psf.getImportedPage(_prf, i).getBoundingBox().getWidth();
                float _ft = _psf.getImportedPage(_prf, i).getBoundingBox().getTop();
                img.setAbsolutePosition(_fw - 160, _ft - 40);
                contentByte.addImage(img);
            }
            _psf.close();
            _prf.close();
        } catch (Exception ex) {
            throw new BPMNError("addSecurityFlg001", ex.toString());
        }
    }

    /**
     * @param url
     * @return
     * @throws IOException
     * @throws JSONException
     */
    public static String getMethod(String url) throws IOException, JSONException {
        URL restURL = new URL(url);

        HttpURLConnection conn = (HttpURLConnection) restURL.openConnection();

        conn.setRequestMethod("GET"); // POST GET PUT DELETE
        conn.setRequestProperty("Accept", "application/json");

        BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream()));
        String line;
        StringBuffer jsonString = new StringBuffer();

        while ((line = br.readLine()) != null) {
            jsonString.append(line);
        }
        br.close();
        JSONObject jsonObect = new JSONObject(new String(jsonString));
        return (String) jsonObect.get("id");
    }

    /**
     * @param url
     * @param query
     * @return
     * @throws IOException
     * @throws JSONException
     */
    public static String postMethod(String url, String query) throws IOException, JSONException {
        URL restURL = new URL(url);

        HttpURLConnection conn = (HttpURLConnection) restURL.openConnection();
        conn.setRequestMethod("POST");
        conn.setRequestProperty("Content-Type", "application/json");
        conn.setDoOutput(true);

        OutputStreamWriter osw = new OutputStreamWriter(conn.getOutputStream(), "utf-8");
        osw.write(query);
        osw.flush();

        BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream()));
        String line;
        StringBuffer jsonString = new StringBuffer();

        while ((line = br.readLine()) != null) {
            jsonString.append(line);
        }
        br.close();
        return new String(jsonString);
    }

    /**
     * 处理oracle sql 语句in子句中（where id in (1, 2, ..., 1000, 1001)）
     *
     * @param ids   in语句中的集合对象
     * @param count in语句中出现的条件个数
     * @param field in语句对应的数据库查询字段
     * @return field in (...) or field in (...) 字符串
     */
    public static String getOracleSQLIn(List<String> ids, int count, String field) {
        count = Math.min(count, 1000);
        int len = ids.size();
        int size = len % count;
        if (size == 0) {
            size = len / count;
        } else {
            size = (len / count) + 1;
        }
        StringBuilder builder = new StringBuilder();
        for (int i = 0; i < size; i++) {
            int fromIndex = i * count;
            int toIndex = Math.min(fromIndex + count, len);
            String productId = StringUtils.defaultIfEmpty(StringUtils.join(ids.subList(fromIndex, toIndex), "','"), "");
            if (i != 0) {
                builder.append(" OR ");
            }
            builder.append(field).append(" IN ('").append(productId).append("')");
        }
        return StringUtils.defaultIfEmpty(builder.toString(), field + " IN ('')");
    }

    /**
     * 获取登录用户的兼职部门ID
     *
     * @param strBm
     * @param strUid
     * @return
     */
    public static String getJzbmidByBmqlj(String strBm, String strUid) {
        strBm = strBm.replace("\\s*", "");
        String[] arrBms = strBm.split("/");
        int iCnt = 0;
        String strJzbmid = "";
        String strPid = "";
        for (String strTmpBm : arrBms) {
            if (iCnt == 1) {
                String strChkSql = "SELECT ID FROM ORGDEPARTMENT WHERE DEPARTMENTNAME='" + strTmpBm + "'";
                strPid = DBSql.getString(strChkSql);
            }
            if (iCnt > 1) {
                String strChkSql = "SELECT ID,PARENTDEPARTMENTID FROM ORGDEPARTMENT WHERE DEPARTMENTNAME='"
                        + strTmpBm + "' AND PARENTDEPARTMENTID='" + strPid + "'";
                RowMap rmBmData = DBSql.getMap(strChkSql, new Object[]{});
                if (!UtilString.isEmpty(rmBmData.get("ID"))) {
                    strJzbmid = rmBmData.getString("ID");
                    strPid = rmBmData.getString("ID");
                }
            }
            iCnt++;
        }
        return strJzbmid;
    }
}
