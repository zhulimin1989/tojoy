cordova.define("cordova-plugin-user.user",
    function(require, exports, module) {
        var exec = require("cordova/exec");

function User() {

};

User.prototype.getUid = function (successCallback, errorCallback) {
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

    exec(successCallback, errorCallback, 'UserManager', 'getUser',[]);
};

var user = new User();
module.exports = user;
});