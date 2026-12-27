/**
 * 公共module
 */
var patCommonMod = (function () {
    var processDefId = parent.$('#processDefId').val() || '';

    /**
     * 下载
     * @param url
     */
    function download(url) {
        //下载iframe
        var downloadIframeJQ = $('#downloadIframe');
        if (downloadIframeJQ.length === 0) {
            $(document.body).append('<iframe id="downloadIframe" style="display: none;"></iframe>');
            $('#downloadIframe').attr('src', url);
        } else {
            downloadIframeJQ.attr('src', url);
        }
    }

    //模块返回object
    return {
        processDefId: processDefId,
        download: download
    };
})();