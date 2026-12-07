$(document).ready(function () {
	
	pane.initLayoutBtn();//初始化布局按钮
	$(".iconpanel").css("left", ($(".entity_div").width() - 66) / 2);
	$(".iconpanel").css("top", ($(".entity_div").height() - 65) / 2);
	var isSuperMaster = $("#isSuperMaster").val();
	if(isSuperMaster=="true"){
		$("#layoutContent>li").on({
			mouseover:function(){
				//$(this).find('.affiliate').css('display','none');
				$(this).find('.hover_operates').css('display','block');
				
			},
			mouseout:function(){
				//$(this).find('.affiliate').css('display','block');
				$(this).find('.hover_operates').css('display','none');
			}
		});
	}
	
	
	$(".operate_pane_popbox").on("click",function(){
		var addOnsId = $(this).attr("id");
		getTeamNameUser(addOnsId);
		renderMemberList();
		$("#addOnsPopBox").popbox({
			target:$(this),
			width:420,
			position:'bottom',
			delay:0
		});
		
	})
});
function openAddons(id) {
	$("#addonsMainFrame").height($(window).height() - $("#toolbar").height() - 43);
	$("#addonsMainFrame").attr("src", "./w?sid="+$("#sid").val()+"&cmd=CONSOLE_ADDONS_OPEN&id="+id);
	$("#addonsMain").show();
	$("#addonsList").hide();
	$("#toolbarText").hide();
	$("#returnButton").show();
	var name = $("li[onclick*='"+id+"']").find("li.title").text();
	$("#addonName").show().html(name);
}
function goBack() {
	$("#addonsMainFrame").attr("src", "../commons/wait.htm");
	$("#addonsMain").hide();
	$("#addonsList").show();
	$("#toolbarText").show();
	$("#returnButton").hide();
	$("#addonName").hide();
	$("#addonsHomeBody").css("overflow","auto");
}

var pane={
	initLayoutBtn : function() {
		$(".icons-group span").on("click.icon", function() {
			var $self = $(this), TILECONST = "icon-tiles", call, isCurrent = $self
				.attr("class").indexOf("current") != -1, isTile = $self
				.children("i").attr("class") == TILECONST;
			if (isCurrent) {
				return;
			}
			$self.removeClass("default").addClass("current").siblings()
				.removeClass("current").addClass("default");
			call = isTile ? pane.tilelayout : pane.listlayout;
			call();
		});
		$("#layoutContent").show();
		if ($("#layoutContent li").length == 0) {
			$("#no-content").css("top", (window.innerHeight - 150) * 0.4)
			$("#no-content").show();
		}
	}
};
function openAdmin(adminName,adminId,addOnsId) {

}
function openGroup(addOnsId) {
	
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		data: {
			sid: $("#sid").val(),
			cmd: "CONSOLE_ADDONS_GET_APPTEAM_USER",
			addOnsId: addOnsId
		},
		success: function (r) {
			addOnsArrays = r.data.addOnsArray;
			/*$("#addOnsPopBox").popBox({
				target:$("#operate_org_"+addOnsId),
				width:320,
				position:'bottom',
				delay:0
			});
			renderMemberList();*/
		}
	});
}
function managerGroup(addOnsId) {
	var dlg=FrmDialog.open({
		width:600,
		height:400,
		title:"开发小组",
		url: './w',
		data: {
			sid: $("#sid").val(),
			cmd: "CONSOLE_ADDONS_GET_APPTEAM",
			addOnsId:addOnsId
		},
		buttons:[
			{text:'确定',cls:"blue",handler:function(){
					var addOnsSelect = $("#id-awsui-win-frm-2013-frm", window.document);
					var checkTeamIds = [];
					var unCheckTeamIds = [];
					$(addOnsSelect).contents().find("input[name='addOnsTeam']").each(function () {
						var teamId = $(this).attr("id");
						if ($(this).is(":checked")) {
							checkTeamIds.push(teamId);
						}else {
							unCheckTeamIds.push(teamId);
						}
					});
					addOnsToTeam(checkTeamIds,unCheckTeamIds,addOnsId);
				}
			},
			{text:'取消',handler:function(){
					FrmDialog.close();
				}
			}
		]
	});
}
function addOnsToTeam(checkTeamIds,unCheckTeamIds,addOnsId) {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		data: {
			sid: $("#sid").val(),
			cmd: "CONSOLE_ADMIN_AMC_APPLICATION_DEVELOP_ADD_ADDONS_TEAM",
			checkTeamIds:awsui.encode(checkTeamIds),
			unCheckTeamIds:awsui.encode(unCheckTeamIds),
			addOnsId:addOnsId
		},
		success: function (r) {
			if(r.result=="ok"){
				var count  = r.data.count;
				if(count>0){
					$("#"+$.escapeSelector(addOnsId)).css('display','block');
					$("#"+$.escapeSelector(addOnsId)).text("("+count+")");
					//$("#"+$.escapeSelector(addOnsId)).attr("awsui-qtip",count+"个小组可见");
				}
				else {
					$("#"+$.escapeSelector(addOnsId)).css('display','none');
				}
				FrmDialog.close();
			}
		}
	});
}
function renderMemberList(){
	var listHtml="";
	$("#addOnsPopBox").empty();
	if(addOnsArrays.length>0) {
		for(var key in addOnsArrays){
			var addOnsTeam = addOnsArrays[key].teamName;
			var addOnsTeamUser = addOnsArrays[key].teamUser;
			listHtml+='<table class="member-table member-table-m" width="420" border="0" cellspacing="0" cellpadding="0">';
			listHtml+='<tr class="each-memeber-row" style="">';
			listHtml+='<td align="left" colspan="2" class="headertext">'+addOnsTeam+':</td>';
			listHtml+='<tr class="each-memeber-row" style="display:none;">';
			listHtml+='<td align="left" width="30%">姓名</td>';
			//listHtml+='<td align="left" width="40%">账号</td>';
			listHtml+='<td align="left" width="70%">部门</td>';
			listHtml+='</tr>';
			var tableLegth = addOnsTeamUser.length-1;
			for (var i = 0;i < addOnsTeamUser.length;i++){
				var memberInfo =  addOnsTeamUser[i];
				var name = memberInfo["userName"];
				var uid = memberInfo["userId"];
				var deptName = memberInfo["depName"];
				listHtml+='<tr class="each-memeber-row">';
				listHtml+='<td class="td1" align="left"><div class="ellipsistext td1text"><span userid="'+uid+'" style="color:#333333;" class="awsui-user-profile">'+name+'</span></div></td>';
				//listHtml+='<td class="td2" align="left"><div class="ellipsistext td2text">'+uid+'</div></td>';
				listHtml+='<td class="td3" align="left"><div class="ellipsistext td3text" awsui-qtip="'+deptName+'">'+deptName+'</div></td>';
				listHtml+='</tr>';
				/*if(i==0){
					listHtml+='<tr class="each-memeber-row">';
					listHtml+='<td class="td1" align="left"><div class="ellipsistext td1text"><span userid="'+uid+'" style="color:#333333;" class="awsui-user-profile">'+name+'</span></div></td>';
					//listHtml+='<td class="td2" align="left"><div class="ellipsistext td2text">'+uid+'</div></td>';
					listHtml+='<td class="td3" align="left"><div class="ellipsistext td3text" awsui-qtip="'+deptName+'">'+deptName+'</div></td>';
					listHtml+='</tr>';
				}
				if(i==tableLegth){
					listHtml+='<tr class="each-memeber-row">';
					listHtml+='<td class="td1" align="left"><div class="ellipsistext td1text"><span userid="'+uid+'" style="color:#333333;" class="awsui-user-profile">'+name+'</span></div></td>';
					//listHtml+='<td class="td2" align="left"><div class="ellipsistext td2text">'+uid+'</div></td>';
					listHtml+='<td class="td3" align="left"><div class="ellipsistext td3text" awsui-qtip="'+deptName+'">'+deptName+'</div></td>';
					listHtml+='</tr>';
				}
				else if(i!=0||i!=tableLegth)
				{
					listHtml+='<tr class="each-memeber-row">';
					listHtml+='<td class="td1" align="left"><div class="ellipsistext td1text"><span userid="'+uid+'" style="color:#333333;" class="awsui-user-profile">'+name+'</span></div></td>';
					//listHtml+='<td class="td2" align="left"><div class="ellipsistext td2text">'+uid+'</div></td>';
					listHtml+='<td class="td3" align="left"><div class="ellipsistext td3text" awsui-qtip="'+deptName+'">'+deptName+'</div></td>';
					listHtml+='</tr>';
				}*/
				
				
			}
			listHtml+='</table>';
		}
	}else {
		listHtml = "暂无小组及小组成员";
	}
	//return listHtml;
	$("#addOnsPopBox").append(listHtml);
	$("#popbox-dom").height();
	
}
function getTeamNameUser(addOnsId) {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		async:false,
		data: {
			sid: $("#sid").val(),
			cmd: "CONSOLE_ADDONS_GET_APPTEAM_USER",
			addOnsId: addOnsId
		},
		success: function (r) {
			addOnsArrays = r.data.addOnsArray;
		}
	});
}