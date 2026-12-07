$(document).ready(function () {
	UIConfig.initConfigJson();
});
var UIConfig = {
	getConfigJson: function () {
		var configJson = {
			abc: "123"
		};
		return awsui.encode(configJson);
	},
	initConfigJson: function () {
	}
}