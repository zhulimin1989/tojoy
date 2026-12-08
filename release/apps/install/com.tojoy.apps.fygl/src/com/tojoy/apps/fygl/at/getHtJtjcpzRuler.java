package com.tojoy.apps.fygl.at;

import java.math.BigDecimal;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

public class getHtJtjcpzRuler extends AbstExpression {
    public String getDescription() {
        return "判断当前合同是否需要集团决策审批";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getHtJtjcpzRuler(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
        // TODO Auto-generated constructor stub
    }

    @Override
    public String execute(String arg0) throws AWSExpressionException {
    	//合同分类
        String strHtfl = getParameter(arg0, 1);
        //集团分类
        String strJtfl = getParameter(arg0, 2);
        String strRuler = getParameter(arg0, 3);
        String strHtje = getParameter(arg0, 4);
        BigDecimal bdHtje = new BigDecimal(strHtje);
        String strIsOrNo = "0";
        BO boRuler = SDK.getBOAPI().query("BO_TJ_HT_JTJCPZ").addQuery("HTFL=", strHtfl).addQuery("JTFL=", strJtfl)
                .detail();
        if (boRuler == null) {
            strIsOrNo = "0";
        } else {
            if ("GZ0".equals(strRuler)) {
                if (boRuler.get("CWFZR") == null) {
                    strIsOrNo = "0";
                } else {
                    if ("1".equals(boRuler.getString("CWFZR"))) {
                        strIsOrNo = "1";
                    } else {
                        strIsOrNo = "0";
                    }
                }
            }
            if ("GZ1".equals(strRuler)) {
                if (boRuler.get("EXT1") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT1");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ2".equals(strRuler)) {
                if (boRuler.get("EXT2") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT2");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ3".equals(strRuler)) {
                if (boRuler.get("EXT3") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT3");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ4".equals(strRuler)) {
                if (boRuler.get("EXT4") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT4");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ5".equals(strRuler)) {
                if (boRuler.get("EXT5") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT5");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ6".equals(strRuler)) {
                if (boRuler.get("EXT6") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT6");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ7".equals(strRuler)) {
                if (boRuler.get("EXT7") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT7");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ8".equals(strRuler)) {
                if (boRuler.get("EXT8") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT8");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ9".equals(strRuler)) {
                if (boRuler.get("EXT9") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT9");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ10".equals(strRuler)) {
                if (boRuler.get("EXT10") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT10");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ11".equals(strRuler)) {
                if (boRuler.get("EXT11") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT11");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ12".equals(strRuler)) {
                if (boRuler.get("EXT12") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT12");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ13".equals(strRuler)) {
                if (boRuler.get("EXT13") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT13");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ14".equals(strRuler)) {
                if (boRuler.get("EXT14") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT14");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ15".equals(strRuler)) {
                if (boRuler.get("EXT15") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT15");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ16".equals(strRuler)) {
                if (boRuler.get("EXT16") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT16");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ17".equals(strRuler)) {
                if (boRuler.get("EXT17") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT17");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ18".equals(strRuler)) {
                if (boRuler.get("EXT18") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT18");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ19".equals(strRuler)) {
                if (boRuler.get("EXT19") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT19");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ20".equals(strRuler)) {
                if (boRuler.get("EXT20") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT20");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ21".equals(strRuler)) {
                if (boRuler.get("EXT21") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT21");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ22".equals(strRuler)) {
                if (boRuler.get("EXT22") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT22");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
            if ("GZ23".equals(strRuler)) {
                if (boRuler.get("EXT23") == null) {
                    strIsOrNo = "0";
                } else {
                    String strJe = boRuler.getString("EXT23");
                    if ("0".equals(strJe)) {
                        strIsOrNo = "0";
                    } else {
                        BigDecimal bdJe = new BigDecimal(strJe);
                        if (bdHtje.compareTo(bdJe) >= 0) {
                            strIsOrNo = "1";
                        }
                    }
                }
            }
        }

        return strIsOrNo;
    }

}
