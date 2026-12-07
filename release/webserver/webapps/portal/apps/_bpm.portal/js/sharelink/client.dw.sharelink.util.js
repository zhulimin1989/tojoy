/**
 * 表单外链工具类JS
 */
var ShareLinkUtil = {
	/**
	 * 初始化外链数据列表
	 */
	initShareLinkData : function(linkData,type){
		renderShareLinkData(linkData,type);
	},
	/**
	 * 创建外链
	 * @param type 类型：0外链填写Tab；1外链查询Tab
	 */
	addShareLineEvent : function (type) {
		appendShareLink(type);
	},
	/**
	 * 删除全部
	 * @param type 类型：0外链填写Tab；1外链查询Tab
	 */
	deleteShareLineEvent : function (type) {
		deleteAllShareLink(type);
	},
	/**
	 * 高级设置
	 * @param type 类型：0外链填写Tab；1外链查询Tab
	 */
	advancedSetting : function (type) {
		openSettingDlg("",type);
	},
	/**
	 * 复制
	 * @param type 类型：0外链填写Tab；1外链查询Tab
	 * @constructor
	 */
	ShareLinkCopy : function (type) {
	
	},
	/**
	 * 打开
	 * @param type 类型：0外链填写Tab；1外链查询Tab
	 * @constructor
	 */
	ShareLinkOpen : function (type) {
	
	},
	/**
	 * @param type 类型：0外链填写Tab；1外链查询Tab
	 * 二维码
	 * @constructor
	 */
	ShareLinkQRCode : function (type,url) {
		qrcodePopbox(url);
	},
	/**
	 * 日志
	 * @param type 类型：0外链填写Tab；1外链查询Tab
	 * @constructor
	 */
	ShareLinkLog : function (type) {
	
	},
	/**
	 * 初始化At公式编辑器
	 */
	initAt : function () {
		$('.awsui-at').each(function () {
			var objId = $(this).attr("id");
			if (window[objId + "_Codemirror"] == null) {
				var contextData = {};
				contextData.data = [];
				contextData.appId = appId;
				contextData.processDefId = processDefId;
				var option = {
					sid: parent.$("#sid").val(),
					defaultValue: $(this).val(),
					contextData: contextData,
					id: objId
				}
				$(this).awsFormula(option);
			}
		});
	}
	
};

function renderShareLinkData(linkData,type) {
	var container = $(".sharelink_manage_items");
	container.empty();
	if(typeof (linkData)!="undefined" && linkData!=null && linkData.length>0){
		for(var i=0;i<linkData.length;i++){
			var linkModel = linkData[i];
			var item = $('<div class="sharelink_manage_item"></div>');
			var name = $('<div class="sharelink_name"></div>');
			var wrapper = $('<span class="awsui-input-wrapper"></span>');
			var prefix = $('<span class="awsui-input-prefix"></span>');
			var iconfont = $('<i class="awsui-iconfont">&#xe613;</i>');
			var name_input = $('<input type="text" class="awsui-input" placeholder="http://wwww...com" value="'+linkModel.name+'"/>');
			var readonly  = $('<div class="sharelink_readonly"><input type="text" value="param1,param2" readonly class="awsui-input"/></div>');
			var setting = $('<div class="sharelink_setting" onclick="openSettingDlg(\''+linkModel.id+'\',\''+type+'\');">高级设置</div>');
			var copy = $('<div class="sharelink_copy">复制</div>');
			var open = $('<div class="sharelink_open">打开</div>');
			var code = $('<div class="sharelink_code"><i class=" awsui-iconfont" onclick="ShareLinkUtil.ShareLinkQRCode(\''+type+'\',\''+linkModel.name+'\');">&#xe77f;</i></div>');
			var log = $('<div class="sharelink_log">日志</div>');
			var deleteBtn = $('<div class="sharelink_delete" onclick="deleteShareLinkItem(this);"><i class=" awsui-iconfont">&#xe626;</i></div>');
			name.append(wrapper.append(prefix.append(iconfont)).append(name_input));
			item.append(name).append(readonly).append(setting).append(copy).append(open).append(code).append(log).append(deleteBtn);
			container.append(item);
		}
	}
}
function appendShareLink(type) {
	var container = $(".sharelink_manage_items");
	var item = $('<div class="sharelink_manage_item"></div>');
	var name = $('<div class="sharelink_name" style="width:calc(100% - 320px)"></div>');
	var wrapper = $('<span class="awsui-input-wrapper"></span>');
	var prefix = $('<span class="awsui-input-prefix"></span>');
	var iconfont = $('<i class="awsui-iconfont">&#xe613;</i>');
	var name_input = $('<input type="text" class="awsui-input" placeholder="http://wwww...com" value=""/>');
	var setting = $('<div class="sharelink_setting" onclick="openSettingDlg(\'\',\''+type+'\');">高级设置</div>');
	var copy = $('<div class="sharelink_copy">复制</div>');
	var open = $('<div class="sharelink_open">打开</div>');
	var code = $('<div class="sharelink_code"><i class=" awsui-iconfont" onclick="ShareLinkUtil.ShareLinkQRCode("");">&#xe77f;</i></div>');
	var log = $('<div class="sharelink_log">日志</div>');
	var deleteBtn = $('<div class="sharelink_delete"><i class=" awsui-iconfont">&#xe626;</i></div>');
	name.append(wrapper.append(prefix.append(iconfont)).append(name_input));
	item.append(name).append(setting).append(copy).append(open).append(code).append(log).append(deleteBtn);
	container.append(item);
}

function deleteShareLinkItem(item) {
	var options = {
		title : "提示",
		content:"确定要删除吗?",
		onConfirm: function(){
			$(item).parent().remove();
		},
		onCancel : function(){}
	};
	$.confirm(options);
}
function deleteAllShareLink() {
	var options = {
		title : "提示",
		content:"确定要删除全部吗?",
		onConfirm: function(){
			var container = $(".sharelink_manage_items");
			container.empty();
		},
		onCancel : function(){}
	};
	$.confirm(options);
}

function openSettingDlg(id,type) {
	$("#settingDlg").dialog({
		height:520,
		buttons:[
			{
				text:'确定',cls:"blue",handler:function(){ //具体要实现什么操作请自行实现
					saveShareLinkConfig(id,type);
					$("#settingDlg").dialog("close");
				}
			},
			{
				text:'取消',handler:function(){ //具体要实现什么操作请自行实现
					$("#settingDlg").dialog("close");
				}
			}
		]
	});
}

function saveShareLinkConfig(id,type) {
	var linkType = "SubmitData";
	var processDefId = "";
	var processInstId = "";
	var formDefId = "";
	var taskInstId = "";
	var passWd = "";
	var expiryDate = "";
	var mappingDef = [];
	var policyDef = [];
	if(type==0){
		processDefId = processDefId;
		formDefId = formDefId;
	} else if(type==1){
		processDefId = processDefId;
		linkType = "QueryData";
	} else {
		linkType = "FormData";
	}
	var params = {};
	params.id=id;
	params.linkType = linkType;
	params.processDefId = processDefId;
	params.processInstId = processInstId;
	params.formDefId = formDefId;
	params.taskInstId = taskInstId;
	params.passWd = passWd;
	params.expiryDate = expiryDate;
	params.mappingDef = mappingDef;
	params.policyDef = policyDef;
	
	awsui.ajax.request({
		url : "./jd",
		method : "POST",
		data : {
			sid:sid,
			cmd:"CLIENT_DW_SHARE_LINK_CONFIG_SAVE",
			params:JSON.stringify(params)
		},
		ok : function(r) {
		
		},
		err:function(r){
		}
	});
}

//二维码
function qrcodePopbox(url) {
	$("#sharelink_code").empty();
	new QRCode(document.getElementById("sharelink_code"), {
		text: url,
		width: 150,
		height: 150,
		colorDark: "#000000",
		colorLight: "#ffffff",
		correctLevel: QRCode.CorrectLevel.H
	});
	$("#sharelink_code").find("img").width(150).height(150);
	$(".sharelink_code").each(function (index,ele) {
		$(ele).click(function (e) {
			$(ele).popBox({
				title:'扫描二维码，分享此链接',
				hide: true,
				trigger: 'no',
				content: $("#sharelink_code"),
				width: 150,
				height: 182,
				callback:function(item){
					if($(item).find("button").length==0){
						$(item).find("#sharelink_code").append($('<div class="codeBtn"><button class="awsui-btn awsui-btn-sm">下载</button></div>'));
					}
				}
			});
			e.stopPropagation();
		});
	});
}