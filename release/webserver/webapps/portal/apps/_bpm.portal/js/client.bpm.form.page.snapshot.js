var AWSFormSnapshotList = {
	init : function() {
		if (window.isSnapshotPage === true || $("#isMobile").val() == "true") {
			$("#ActionsoftSnapshotList").hide();
			return;
		} else {
			AWSFormSnapshotList.getSnapshotListHtml();
		}
	},

	getSnapshotListHtml : function() {
		for (var i = 0; i < snapshotList.length; i++) {
			var snapshot = snapshotList[i];
			var tbody = $('#AWS_SNAPSHOT_TABLE').children("tbody");
			tbody.append('<tr id="tr' + i + '"></tr>');
			tbody.find('#tr' + i).attr("versionId", snapshot.id);
			tbody.find('#tr' + i).attr("processInstId", snapshot.processInstId);
			tbody.find('#tr' + i).append('<td align="center">' + snapshot.authorName + '</td>');
			tbody.find('#tr' + i).append('<td align="center">' + snapshot.recordTime + '</td>');
			tbody.find('#tr' + i).append('<td align="center"><a href="#" onclick="openSnapshot(\''+snapshot.processInstId+'\',\''+snapshot.id+'\');return false;">' + snapshot.versionName + '</a></td>');
		}
	}
};

function openSnapshot(processInstId, versionId) {
	console.log(processInstId, versionId);
	var newWin = versionId.replace("-", "");
	var windowWidth = window.screen.availWidth;
	var windowHeight = window.screen.availHeight;
	var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_PAGE_SNAPSHOT_OPEN&processInstId=" + processInstId + "&versionId=" + versionId;
	var win = window.open(url, newWin, 'location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=no,left=0,top=0,width=' + windowWidth + ' height=' + windowHeight);
	win.moveTo(0, 0);
	win.resizeTo(windowWidth, windowHeight);
	return false;
}
