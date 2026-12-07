(function ($) {
    function ellipsis($elem, options) {
        var max = options.maxCount,
            ellipsis_char = options.ellipsisChar;
        var text = $.trim($elem.text()).replace(' ','　'); //for fix white-space bug　
        if (text.length>10)  {
            var temp_str = text.substring(0,max) + ellipsis_char;
            $elem.text(temp_str.replace('　',' '));
        }
    }
    var defaults = {
        maxWidth: 0,
        maxCount: 10,
        ellipsisChar:'...'
    };
    $.fn.ellipsis = function (options) {
        return this.each(function () {
            var $elem = $(this);
            var opts = $.extend({}, defaults, options);
            ellipsis($elem, opts);
        });
    };
    $.fn.ellipsis.options = defaults;
})(jQuery);