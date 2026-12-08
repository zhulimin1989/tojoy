package com.awspaas.user.apps.tjhtgl.event;

import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;

import javax.imageio.ImageIO;

import org.jbarcode.JBarcode;
import org.jbarcode.encode.Code128Encoder;
import org.jbarcode.paint.BaseLineTextPainter;
import org.jbarcode.paint.WideRatioCodedPainter;

import com.actionsoft.exception.BPMNError;
import com.awspaas.user.apps.tjhtgl.util.tjhtglUtil;
import com.lowagie.text.Image;
import com.lowagie.text.pdf.PdfContentByte;
import com.lowagie.text.pdf.PdfReader;
import com.lowagie.text.pdf.PdfStamper;

public class htSecurityLabelThreads implements Runnable {
    private volatile boolean isStop;
    private String filePathNm = "";
    private String barCode = "";

    public htSecurityLabelThreads(String fileNm, String barCode) {
        this.filePathNm = fileNm;
        this.barCode = barCode;
    }

    public void run() {
        while (!isStop) {
            synchronized (htSecurityLabelThreads.class) {
                try {
                    Thread.sleep(1500);
                    // 右上角添加条码
                    System.out.println("barCodeSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS:"+this.barCode);
                   addSecurityFlgs(this.barCode, this.filePathNm);
                } catch (Exception ex) {
                    throw new BPMNError("addSecurityFlg001", ex.toString());
                }
            }
        }
    }

    public void stopThread(boolean isStop) {
        this.isStop = isStop;
    }
    
    
    public static void addSecurityFlgs(String conNo, String filepathnm) {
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

}
