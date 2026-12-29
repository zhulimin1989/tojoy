package com.awspaas.user.apps.tjhtgl.util;

import com.actionsoft.exception.BPMNError;
import com.lowagie.text.Image;
import com.lowagie.text.pdf.PdfContentByte;
import com.lowagie.text.pdf.PdfReader;
import com.lowagie.text.pdf.PdfStamper;

import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.Closeable;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import javax.imageio.ImageIO;

import org.apache.commons.lang3.StringUtils;
import org.jbarcode.JBarcode;
import org.jbarcode.encode.Code128Encoder;
import org.jbarcode.paint.BaseLineTextPainter;
import org.jbarcode.paint.WideRatioCodedPainter;

public class tjhtglUtil {
    public tjhtglUtil() {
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
            size = len / count + 1;
        }

        StringBuilder builder = new StringBuilder();

        for (int i = 0; i < size; ++i) {
            int fromIndex = i * count;
            int toIndex = Math.min(fromIndex + count, len);
            String productId = (String) StringUtils.defaultIfEmpty(StringUtils.join(ids.subList(fromIndex, toIndex), "','"), "");
            if (i != 0) {
                builder.append(" OR ");
            }

            builder.append(field).append(" IN ('").append(productId).append("')");
        }

        return (String) StringUtils.defaultIfEmpty(builder.toString(), field + " IN ('')");
    }

    public static String dateToyyyymmdd() {
        Date date = new Date();
        SimpleDateFormat sdf = new SimpleDateFormat("yyyyMMdd");
        return sdf.format(date);
    }

    private static final Object BARCODE_LOCK = new Object();

    /**
     * 将字符串安全转换为金额，空值、非法值按 0 处理，避免解析异常和空指针。
     */
    public static BigDecimal toBigDecimal(Object value) {
        if (value == null) {
            return BigDecimal.ZERO;
        }
        String s = String.valueOf(value).trim();
        if (s.length() == 0 || "null".equalsIgnoreCase(s)) {
            return BigDecimal.ZERO;
        }
        try {
            return new BigDecimal(s.replace(",", ""));
        } catch (NumberFormatException ex) {
            return BigDecimal.ZERO;
        }
    }

    /**
     * 金额转字符串，使用普通计数法避免科学计数法，空值返回 0。
     */
    public static String amountToString(BigDecimal value) {
        return value == null ? "0" : value.toPlainString();
    }

    /**
     * SQL 字符串字面量转义（单引号翻倍）。
     */
    public static String sqlEscape(String value) {
        return value == null ? "" : value.replace("'", "''");
    }

    /**
     * 判断字符串是否为 null、空串或纯空白。
     */
    public static boolean isEmpty(String value) {
        return value == null || value.trim().length() == 0;
    }

    /**
     * 在 PDF 右上角添加防伪条码。所有文件流、PdfReader、PdfStamper 均在 finally 中关闭；
     * 先完整读取源文件再生成新 PDF 后写回，避免读写交错；使用私有锁对象串行化对同一物理文件的并发修改。
     */
    public static void addSecurityFlg(String conNo, String filepathnm) {
        if (conNo == null || conNo.trim().length() == 0) {
            throw new BPMNError("addSecurityFlg001", "条码内容为空");
        }
        if (filepathnm == null || filepathnm.trim().length() == 0) {
            throw new BPMNError("addSecurityFlg001", "文件路径为空");
        }
        File file = new File(filepathnm);
        if (!file.isFile()) {
            throw new BPMNError("addSecurityFlg001", "文件不存在:" + filepathnm);
        }
        synchronized (BARCODE_LOCK) {
            BufferedImage localBufferedImage = null;
            JBarcode jbcode = null;
            InputStream is = null;
            OutputStream os = null;
            PdfReader prf = null;
            PdfStamper psf = null;
            ByteArrayOutputStream bao = null;
            ByteArrayOutputStream pdfOut = null;
            ByteArrayOutputStream stampedOut = null;
            try {
                jbcode = new JBarcode(Code128Encoder.getInstance(), WideRatioCodedPainter.getInstance(), BaseLineTextPainter.getInstance());
                localBufferedImage = jbcode.createBarcode(conNo);
                bao = new ByteArrayOutputStream();
                ImageIO.write(localBufferedImage, "png", bao);
                Image img = Image.getInstance(bao.toByteArray());
                img.setAlignment(1);
                img.scalePercent(60.0F);

                // 先完整读入源文件，再在内存中生成带条码的新 PDF，最后一次性写回，避免读写同一文件交错
                is = new FileInputStream(file);
                pdfOut = new ByteArrayOutputStream();
                byte[] buffer = new byte[8192];
                int n;
                while ((n = is.read(buffer)) >= 0) {
                    pdfOut.write(buffer, 0, n);
                }
                closeQuietly(is);
                is = null;

                prf = new PdfReader(pdfOut.toByteArray());
                stampedOut = new ByteArrayOutputStream();
                psf = new PdfStamper(prf, stampedOut);
                PdfContentByte contentByte = null;
                for (int i = 1; i <= prf.getNumberOfPages(); ++i) {
                    contentByte = psf.getOverContent(i);
                    float _fw = psf.getImportedPage(prf, i).getBoundingBox().getWidth();
                    float _ft = psf.getImportedPage(prf, i).getBoundingBox().getTop();
                    img.setAbsolutePosition(_fw - 250.0F, _ft - 40.0F);
                    contentByte.addImage(img);
                }
                psf.close();
                psf = null;
                prf.close();
                prf = null;

                os = new FileOutputStream(file);
                stampedOut.writeTo(os);
                os.flush();
                closeQuietly(os);
                os = null;
            } catch (BPMNError ex) {
                throw ex;
            } catch (Exception ex) {
                throw new BPMNError("addSecurityFlg001", ex.toString());
            } finally {
                closeQuietly(os);
                closeQuietly(is);
                if (psf != null) {
                    try {
                        psf.close();
                    } catch (Exception ignore) {
                        // ignore
                    }
                }
                if (prf != null) {
                    try {
                        prf.close();
                    } catch (Exception ignore) {
                        // ignore
                    }
                }
                closeQuietly(bao);
                closeQuietly(pdfOut);
                closeQuietly(stampedOut);
            }
        }
    }

    private static void closeQuietly(Closeable closeable) {
        if (closeable != null) {
            try {
                closeable.close();
            } catch (Exception ignore) {
                // ignore
            }
        }
    }

    public static void main(String[] args) {
        System.out.println("jkahjksh:" + dateToyyyymmdd());
    }

}
