/**
 * 自定义jquery插件：预览
 *
 * <p>支持在parent的iframe预览</p>
 *
 * author：wangshibao
 */
(function ($) {
    var defaults = {
        context: window
    };
    $.previewReport = function (options) {
        //检查参数
        if (Object.prototype.toString.call(options) !== '[object Object]') {
            throw new TypeError('参数类型错误');
        }
        if (!options.previewURL) {
            throw new TypeError('预览url不能为空');
        }
        if (!options.downloadURL) {
            throw new TypeError('下载url不能为空');
        }
        if (!options.authorURL) {
            throw new TypeError('作者头像不能为空');
        }
        if (!options.authorUserId) {
            throw new TypeError('作者不能为空');
        }
        options = $.extend({}, defaults, options);
        if (options.context.$('#previewReportDiv').length === 0) {
            var html = '';
            html += '<div id="previewReportDiv" style="display: none;position: fixed;top: 0;bottom: 0;left: 0;right: 0;z-index: 400;background-color: #ffffff">';
            html += '   <div style="width: calc(100% - 60px);height: 100%;float: left;">';
            html += '       <iframe frameBorder="0" style="width: 100%;height: 100%;display: block;border: 0px;overflow: auto;"></iframe>';
            html += '   </div>';
            html += '   <div style="background-color: #d2dcdf;width: 60px;height: 100%;opacity: 0.7;float: right;">';
            html += '       <div style="height: 40px;line-height: 40px;">';
            html += '           <img name="authorPhoto" class="awsui-user-profile" style="border-radius: 40px;height: 40px;width: 40px;vertical-align: middle;margin-top:10px;margin-left: 10px;position: relative;top: -2px;">';
            html += '       </div>';
            html += '       <div id="closePreviewReportDiv" name="close" title="关闭" style="width: 26px;height: 26px;margin: 10px 17px;margin-top:20px;background: url(../apps/com.actionsoft.apps.addons.pat/img/closePreview.png) no-repeat;cursor: pointer;background-size: 26px;">';
            html += '       </div>';
            html += '       <div name="download" title="下载" style="width: 26px;height: 26px;margin: 10px 17px;background: url(../apps/com.actionsoft.apps.addons.pat/img/downloadPreview.png) no-repeat;cursor: pointer;background-size: 26px;">';
            html += '       </div>';
            html += '       <div name="print" title="打印" style="width: 26px;height: 26px;margin: 10px 17px;background: url(../apps/com.actionsoft.apps.addons.pat/img/print.png) no-repeat;cursor: pointer;background-size: 26px;">';
            html += '       </div>';
            html += '       <div name="remarks" title="显示/关闭（备注）" style="width: 26px;height: 26px;margin: 10px 17px;background: url(../apps/com.actionsoft.apps.addons.pat/img/remarks-x-y.png) no-repeat;cursor: pointer;background-size: 26px;">';
            html += '       </div>';
            html += '   </div>';
            html += '</div>';
            $(options.context.document.body).append(html);
            //关闭
            options.context.$('#previewReportDiv div[name=close]').off('click').on('click', function () {
                options.context.$('#previewReportDiv').hide();
                //清空src
                options.context.$('#previewReportDiv iframe').attr('src', '');
            });
            //下载
            options.context.$('#previewReportDiv div[name=download]').off('click').on('click', function () {
                options.context.$('#previewReportDiv iframe').attr('src', options.downloadURL);
            });
            //打印
            options.context.$('#previewReportDiv div[name=print]').off('click').on('click', function () {
                options.context.$('#previewReportDiv iframe')[0].contentWindow.print();
            });
            //切换备注显示关闭
            options.context.$('#previewReportDiv div[name=remarks]').off('click').on('click', function () {
                var display = options.context.$('#previewReportDiv iframe')[0].contentWindow.document.getElementsByName('remarksName')[0].style.display;
                var nodeList = options.context.$('#previewReportDiv iframe')[0].contentWindow.document.getElementsByName('remarksName');
                for (var i = 0; i < nodeList.length; i++) {
                    if (display === '') {
                        nodeList[i].style.display = 'none';
                    } else {
                        nodeList[i].style.display = '';
                    }
                }
            });
        }
        options.context.$('#previewReportDiv img[name=authorPhoto]').attr('src', options.authorURL);
        options.context.$('#previewReportDiv img[name=authorPhoto]').attr('userId', options.authorUserId);
        options.context.$('#previewReportDiv iframe').attr('src', options.previewURL);
        options.context.$('#previewReportDiv iframe').off('load').on('load', function () {
            this.contentWindow.focus();
        });
        options.context.$('#previewReportDiv').show();
    }
})(jQuery);