cordova.define("cordova-location-amap.AMapLocation", function(require, exports, module) {
var exec = require('cordova/exec');

function AMapLocation(){
	
}

AMapLocation.prototype.getCurrentPosition = function (successCallback, errorCallback) {
    if (errorCallback == null) {
        errorCallback = function () {
        };
    }
    exec(successCallback, errorCallback, 'AMapLocation', 'getCurrentPosition',[]);
};

AMapLocation.prototype.watchPosition = function (successCallback, errorCallback) {
    if (errorCallback == null) {
        errorCallback = function () {
        };
    }
    exec(successCallback, errorCallback, 'AMapLocation', 'watchPosition',[]);
};

var location = new AMapLocation();
module.exports = location;

//exports.getCurrentPosition = function(config, success, error) {
//    exec(success, error, "AMapLocation", "getCurrentPosition", [config]);
//};
//
//exports.watchPosition = function(interval, success, error) {
//    exec(success, error, "AMapLocation", "watchPosition", [interval]);
//};
//
//exports.clearWatch = function(success, error) {
//    exec(success, error, "AMapLocation", "clearWatch", []);
//};

});
