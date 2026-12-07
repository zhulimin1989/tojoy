cordova.define("cordova-plugin-network.network",
    function(require, exports, module) {
        var exec = require("cordova/exec");
		function Net() {

   
};

function Net() {

};

Net.prototype.getNetworkInfo = function (successCallback, errorCallback) {
    if (errorCallback == null) {
        errorCallback = function () {
        };
    }

    if (typeof errorCallback != "function") {
        return;
    }

    if (typeof successCallback != "function") {
        return;
    }

    exec(successCallback, errorCallback, 'NetworkInfoManager', 'getNetworkInfo',[]);
};

var net = new Net();
module.exports = net;
});