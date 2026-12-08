package com.awspaas.user.apps.tjhtgl.util;

import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import javax.imageio.ImageIO;

import org.apache.commons.lang3.StringUtils;
import org.jbarcode.JBarcode;
import org.jbarcode.encode.Code128Encoder;
import org.jbarcode.paint.BaseLineTextPainter;
import org.jbarcode.paint.WideRatioCodedPainter;

import com.actionsoft.exception.BPMNError;
import com.lowagie.text.Image;
import com.lowagie.text.pdf.PdfContentByte;
import com.lowagie.text.pdf.PdfReader;
import com.lowagie.text.pdf.PdfStamper;

public class tjhtglUtil {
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

    public static String dateToyyyymmdd() {
//        LocalDate currentDate = LocalDate.now();
//        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMMdd");
    	
    	Date date=new Date();
    	SimpleDateFormat  sdf = new SimpleDateFormat("yyyyMMdd");
        return sdf.format(date);
    }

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
                img.setAbsolutePosition(_fw - 250, _ft - 40);
                contentByte.addImage(img);
            }
            _psf.close();
            _prf.close();
        } catch (Exception ex) {
            throw new BPMNError("addSecurityFlg001", ex.toString());
        }
    }
    
    public static void main(String[] args) {
		System.out.println("jkahjksh:"+dateToyyyymmdd());
	}
}
