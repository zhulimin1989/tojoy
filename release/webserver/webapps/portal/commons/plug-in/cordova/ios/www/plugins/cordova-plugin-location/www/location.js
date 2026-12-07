cordova.define("cordova-plugin-location.GaoDeLocation", function(require, exports, module) {
var exec = require('cordova/exec');

function GaoDeLocation(){
	
}

GaoDeLocation.prototype.getCurrentPosition = function (successCallback, errorCallback) {
    if (errorCallback == null) {
        errorCallback = function () {
        };
    }
    exec(successCallback, errorCallback, 'AMapLocation', 'getCurrentPosition',[]);
};

GaoDeLocation.prototype.watchPosition = function (successCallback, errorCallback) {
    if (errorCallback == null) {
        errorCallback = function () {
        };
    }
    exec(successCallback, errorCallback, 'AMapLocation', 'watchPosition',[]);
};

var location = new GaoDeLocation();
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
