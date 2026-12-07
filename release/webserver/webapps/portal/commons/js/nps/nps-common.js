/**
 * 封装 NPS通用API
 * @type {{npsCode: (string)}}
 */
var npsAPI={

    baseUrl:'https://nps.yijingcloud.com',

    /**
     * 判断是否是空
     * @param val
     * @returns {boolean}
     */
    isNotEmpty:function (val) {
      if( typeof val != "undefined" && val!="" && val!=null){
          return true;
      }else {
          return false;
      }
    },
    /**
     * 获取浏览器名称
     * @returns {string}
     */
    getBrowserName:function (){
        var UserAgent = navigator.userAgent.toLowerCase();
        if(window.ActiveXObject || "ActiveXObject" in window){
           return "IE"
        }
        if(UserAgent.indexOf('chrome') > -1 && UserAgent.indexOf('safari') > -1){
           return "Chrome"
        }
        if(UserAgent.indexOf('firefox') > -1){
            return "Firefox"
        }
        if(UserAgent.indexOf('opera') > -1){
            return "Opera"
        }
        if(UserAgent.indexOf('safari') > -1 && UserAgent.indexOf('chrome') == -1){
            return "Safari"
        }
        if(UserAgent.indexOf('edge') > -1){
            return "Edge"
        }
        if(/qqbrowser/.test(UserAgent)){
            return "QQBrowser"
        }
        if(/MicroMessenger/i.test(UserAgent)){
            return "WeixinBrowser"
        }
    },
    /**
     * 获取浏览器版本
     * @returns {string}
     */
    getBrowserVersion:function (browserName) {
        var UserAgent = navigator.userAgent.toLowerCase();
        var versions = '';
        if (browserName == 'IE') {
            versions = UserAgent.match(/(msie\s|trident.*rv:)([\w.]+)/)[2];
        } else if (browserName == 'Chrome') {
            for (var mt in navigator.mimeTypes) {
                //检测是否是360浏览器(测试只有pc端的360才起作用)
                if (navigator.mimeTypes[mt]['type'] == 'application/360softmgrplugin') {
                    browserName = '360';
                }
            }
            versions = UserAgent.match(/chrome\/([\d.]+)/)[1];
        } else if (browserName == 'Firefox') {
            versions = UserAgent.match(/firefox\/([\d.]+)/)[1];
        } else if (browserName == 'Opera') {
            versions = UserAgent.match(/opera\/([\d.]+)/)[1];
        } else if (browserName == 'Safari') {
            versions = UserAgent.match(/version\/([\d.]+)/)[1];
        } else if (browserName == 'Edge') {
            versions = UserAgent.match(/edge\/([\d.]+)/)[1];
        } else if (browserName == 'QQBrowser') {
            versions = UserAgent.match(/qqbrowser\/([\d.]+)/)[1];
        }
       return versions;
    },

    /**
     * BASE64 编码用utf-16 后端传递数据用uft-8 导致中文乱码
     * @param s
     * @returns {string}
     */
    utf8ToUtf16:function (s) {
        if (!s) {
            return;
        }
        var i, codes, bytes, ret = [], len = s.length;
        for (i = 0; i < len; i++) {
            codes = [];
            codes.push(s.charCodeAt(i));
            if (((codes[0] >> 7) & 0xff) == 0x0) {
                //单字节  0xxxxxxx
                ret.push(s.charAt(i));
            } else if (((codes[0] >> 5) & 0xff) == 0x6) {
                //双字节  110xxxxx 10xxxxxx
                codes.push(s.charCodeAt(++i));
                bytes = [];
                bytes.push(codes[0] & 0x1f);
                bytes.push(codes[1] & 0x3f);
                ret.push(String.fromCharCode((bytes[0] << 6) | bytes[1]));
            } else if (((codes[0] >> 4) & 0xff) == 0xe) {
                //三字节  1110xxxx 10xxxxxx 10xxxxxx
                codes.push(s.charCodeAt(++i));
                codes.push(s.charCodeAt(++i));
                bytes = [];
                bytes.push((codes[0] << 4) | ((codes[1] >> 2) & 0xf));
                bytes.push(((codes[1] & 0x3) << 6) | (codes[2] & 0x3f));
                ret.push(String.fromCharCode((bytes[0] << 8) | bytes[1]));
            }
        }
        return ret.join('');
    },

    /**
     *NPS 加密数据转换成NPS对象
     */
    changeNPSObj(){
        // 是否有前端置入参数  有 返回给nps组件
        if(window.npsContentJsonData){
           return  JSON.parse(npsAPI.utf8ToUtf16(window.BASE64.decoder(window.npsContentJsonData.npsValue)))
        }
    },

}