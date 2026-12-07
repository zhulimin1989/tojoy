/** 该js中存放与业务相关的方法*/
/**
 * 当前选择的节点，全局变量
 */
var node;
var createNewVersionFlag = false;
var createNewVersion_afterSaveCallback;
var createNewVersion_op;
var curentErrors = "";
var lastedErrors = "";
var lastFormDefId="";
//uuid-color|uuid-color
var hashMap = new HashMap();
var passedLinkerArray = new Array();
var currentNode;//用于锁定的时候存放节点


window.addEventListener('message', function(e) {
	var action = e.data;
	if (action == "true") {
		$("#bar_save").trigger("click")
	}
}, false);
var BPMNBiz = {
	intervalInd: 0,
	createDefaultProcessNode:function(){
		//是否是新建 如果是新建流程 就行创建默认流程节点 否则不执行
		if(operateType=="new"){
			//查询当前模型是否存在多个表单
			var formDefId="";
			awsui.ajax.request({
				url : './jd',
				method : 'POST',
				data : {
					cmd : 'CONSOLE_M_COMPONENT_APP_MODEL_MANAGE_LIST',
					sid : (typeof(awsDesignerVersion) != "undefined" && awsDesignerVersion ==2)?settingParam.sessionId:$("#sid").val(),
					modelType : 'BMFormCategory',
					appId : (typeof(awsDesignerVersion) != "undefined" && awsDesignerVersion ==2)?settingParam.appId:$("#appId").val(),
					categoryName : categoryName,
					filterParam : '{}',
				},
				success : function(r) {
					if(r.result=="ok"&&r.data.list.length==1){
						formDefId=r.data.list[0].id;
					}
					BPMNBiz.openDefaultProcessNode(formDefId);
				}
			});
		}
	},
	openDefaultProcessNode:function(formDefId){
		try {
			if(formDefId==""){
				//获取易鲸云情况下需要关连的表单id
				if (typeof parent.parent.getRelevanceModelId == "function") {
					var formList=parent.parent.getRelevanceModelId('form')
					if(formList.length>0){
						formDefId=formList[0];
					}
				}
		    }
		}catch (e) {
		}
		let defaultFormValue="%7B%22customUniqueId%22%3A%22%22%2C%22commentPosition%22%3A0%2C%22isCommentsLib%22%3Afalse%2C%22monitorings%22%3A%5B%5D%2C%22isDynamicJump%22%3Afalse%2C%22ignoreTask%22%3Afalse%2C%22formSets%22%3A%5B%7B%22formId%22%3A%22<#formDefId>%22%2C%22boPropertys%22%3A%5B%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22DICTNAME%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%22e42783d7-89ea-48a2-b216-0a673a140709%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_6a1a14dabfe6496b9602eaf55fdfa34c%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22DICTKEY%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%22e42783d7-89ea-48a2-b216-0a673a140709%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_2793a472069045cb8b5896c2df2f5f28%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22DICTCATEGORY%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%22e42783d7-89ea-48a2-b216-0a673a140709%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_b219ce3d457c412db9a574c1b01ce653%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22APPID%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%22e42783d7-89ea-48a2-b216-0a673a140709%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_1ce4a6c05ec54aeb8859bc4a211799bd%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22ISCACHE%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%22e42783d7-89ea-48a2-b216-0a673a140709%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_e97498fbdd7d4fc88a896ab6da34c123%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22ISSYS%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%22e42783d7-89ea-48a2-b216-0a673a140709%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_038890759d38465f964717bd1f842daf%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22ISTREE%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%22e42783d7-89ea-48a2-b216-0a673a140709%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_fb53eac39b974bf8a2b8bdb3c53d234a%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22MEMO%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%22e42783d7-89ea-48a2-b216-0a673a140709%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_e01eda24b5c34f0cbcaa3a2b851d7d17%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22DICTMETA%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%22e42783d7-89ea-48a2-b216-0a673a140709%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_5f1fd22b6e924bff8cedd310f4be317f%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22COMPONENTSETTING%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%22e42783d7-89ea-48a2-b216-0a673a140709%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_c686636a016d459794ca27fdef7bf869%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22ITEMNO%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_4f03468bfb154267b9bdeb50ca111876%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22CNNAME%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_358e04fb21574b7dbb33dd9abbd0943b%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22ENNAME%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_14653e34e2cc47c0a343e2fb4bde42c1%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22BIG5NAME%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_519a30c629b74075a917e55acc4e35f0%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTTEXT1%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_929867c3f69d4cdb9bc4e796289bbedf%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTTEXT2%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_9455de0f937040e48f14b8ee3fafdbc2%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTTEXT3%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_30ccea5008a74bcc8f3dcf6a4a17da18%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTTEXT4%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_bdcaf366bc144a0b8adf67ade4a9b943%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTTEXT5%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_f1ccc3e586e7430d98543d2d62f6c4bd%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTTEXT6%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_79e696d65832468eb8d3905f3c6d9445%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTTEXT7%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_5d2e85f43af64b61ba2cd6082b2952a8%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTTEXT8%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_af4585c2fd8e44c583e3d30801e66cd9%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTTEXT9%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_8220fad4c4644f4ea1d00ee080dbcb89%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTTEXT10%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_14a10cfc4b2f4338934195bc37f5fbd9%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTINT1%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_d0b71cd1b1cd44599ca6d69e390574d4%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTINT2%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_b32c3cc1201249c9a51507783527b71f%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTINT3%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_64dbfd721ab24a709913151d2092588c%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTINT4%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_ef167590be144442bf8d3952ffd1e9d9%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTINT5%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_8a5955dfffaa4f529a627b77a4386b70%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTDOUBLE1%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_85f1e8914d554909ae6149a2ba2f002d%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTDOUBLE2%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_da9df0da47f34a28bbfc52b628fbbe7f%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTDOUBLE3%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_273407fb6da447a9a68f7d5b703c0aeb%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTDATE1%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_c43b1233b4ff4ae9a094d18fa07fd666%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22EXTDATE2%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_18f58aa28cc04657852642b6677c5540%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22ORDERINDEX%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_4c1d90754f2a475da184fcce160a3a10%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22ISACTIVE%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_a83e91288a064e42bc3aba437a853712%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22ISSYS%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_b46c2fb224f4491ca8e26377aab781eb%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22DICTKEY%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_a20bf4dbf5054fceaccadd0a1c673558%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22PNO%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_e77c05e8e77944749e405c701e475a36%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%2C%7B%22modify%22%3Atrue%2C%22fieldName%22%3A%22ISLEAF%22%2C%22isACSetting%22%3Afalse%2C%22display%22%3Atrue%2C%22boDefId%22%3A%226e3db9bd-fe36-410a-af63-dfd5dea6419c%22%2C%22aCSetting%22%3Afalse%2C%22id%22%3A%22obj_c75d1eed3e124c818e0bdcd2b52754ae%22%2C%22isModify%22%3Atrue%2C%22isDisplay%22%3Atrue%7D%5D%2C%22historyConfig%22%3A%22%22%2C%22orderIndex%22%3A0%2C%22copyConfig%22%3A%22%22%2C%22id%22%3A%22obj_a777e0595fe44b57a3c2a3d45ec78626%22%2C%22shareLinkConfig%22%3A%22%22%7D%5D%2C%22removeUser%22%3Afalse%2C%22shortMessageNotify%22%3Afalse%2C%22supplyComment%22%3Atrue%2C%22isForCompensation%22%3Afalse%2C%22addressConfig%22%3A%22eyJmaWx0ZXIiOnsicmVhZG9ubHkiOmZhbHNlLCJhZGRyZXNzU2V0dGluZyI6eyJyb290RGV0cElkIjoiIiwibGF5ZXJGcm9tIjoiIiwibGF5ZXJUbyI6IiIsImlzRGlzcGxheU1hcCI6ZmFsc2UsImlzRGlzcGxheU90aGVyTWFwIjpmYWxzZSwicmFuZ2UiOiJkZXBhcnRtZW50fHJvbGV8dGVhbSIsImZpbHRlckNsYXNzIjoiIiwic291cmNlRGF0YUNsYXNzIjoiIn19LCJmb3JSYW5nZSI6ImFkcl9jY3xhZHJfZGVsfGFkcl9zaWdufGFkcl90ZWFtIn0%3D%22%2C%22id%22%3A%22obj_c99af9ec6b90000131de1ca013103500%22%2C%22isPrintForm%22%3Afalse%2C%22humanPerformerName%22%3A%22%u4EFB%u610F%u6307%u5B9A%22%2C%22isBatchComplete%22%3Afalse%2C%22opinionOption%22%3A0%2C%22branchGatewayType%22%3A%22Parallel%22%2C%22CCTask%22%3Afalse%2C%22ccTaskButtonLabel%22%3A%22%u4F20%u9605%22%2C%22timeDuration%22%3A0%2C%22isSupplyUnusualTransfer%22%3Afalse%2C%22routeClazzName%22%3A%22com.actionsoft.bpms.commons.performer.impl.user.DynamicUsers%22%2C%22routeTxt%22%3A%7B%22multiSelectDisabledCheckBox%22%3Afalse%2C%22includeSelf%22%3Atrue%2C%22addressSetting%22%3A%7B%7D%2C%22customRuleVal%22%3A%22%22%2C%22ignoreOptionVal%22%3A%22auto%22%2C%22routeType%22%3A%22com.actionsoft.bpms.commons.performer.impl.user.DynamicUsers%22%2C%22isHistoryRoute%22%3Atrue%2C%22userOrderPolicy%22%3A%22none%22%2C%22multiSelect%22%3Atrue%2C%22ignoreOptions%22%3A%22%22%7D%2C%22dynamicBehaviorType%22%3A%22%22%2C%22formImpExps%22%3A%5B%5D%2C%22humanPerformerId%22%3A%22obj_2bd3494ae5c54309b7f2ea452921790b%22%2C%22multiSelect%22%3Atrue%2C%22defaultSequenceFlow%22%3A%22%22%2C%22wariningTimeDuration%22%3A0%2C%22loopCardinality%22%3A1%2C%22historyRoute%22%3Atrue%2C%22isDelegateTask%22%3Afalse%2C%22isDynamicTask%22%3Atrue%2C%22isCCTask%22%3Afalse%2C%22potentialOwnerModel%22%3A%7B%22name%22%3A%22%22%2C%22id%22%3A%22obj_35c26ad9f87947b4801600dcdd072b13%22%7D%2C%22printFormMaxTimes%22%3A-1%2C%22refActivityDefId%22%3A%22%22%2C%22commentsLibFilter%22%3A%22%22%2C%22commentsCycleCoverRule%22%3A%22%22%2C%22transferRestrictionType%22%3A0%2C%22commentsStyle%22%3A%22%22%2C%22isShortMessageNotify%22%3Afalse%2C%22multiSelectDisabledCheckBox%22%3Afalse%2C%22isShareOpinion%22%3Atrue%2C%22roleIds%22%3A%22%22%2C%22isAddUser%22%3Afalse%2C%22addUser%22%3Afalse%2C%22wariningTimeDurationText%22%3A%22%22%2C%22performerOwner%22%3A%22%22%2C%22isClaimTask%22%3Afalse%2C%22formToKMSOption%22%3A%22%7B%5C%22cardName%5C%22%3A%5C%22%5C%22%2C%5C%22cardCreateUser%5C%22%3A%5C%22@uid%5C%22%2C%5C%22dimensionIdJsonArray%5C%22%3A%5B%5D%2C%5C%22option%5C%22%3A%5C%22none%5C%22%7D%22%2C%22extendProperty%22%3A%22%22%2C%22processDefId%22%3A%22obj_7d246f14037e4a4eb8f32bfeb108c887%22%2C%22dynamicJump%22%3Afalse%2C%22commentsLib%22%3Afalse%2C%22incoming%22%3A%5B%7B%22processElemenetType%22%3A%22sequenceFlow%22%2C%22conditionItem%22%3A%5B%5D%2C%22processDefinition%22%3A%7B%7D%2C%22name%22%3A%22%22%2C%22orderIndex%22%3A1%2C%22id%22%3A%22obj_c99af9eee250000117861c8b1f3514df%22%2C%22processDefId%22%3A%22obj_7d246f14037e4a4eb8f32bfeb108c887%22%2C%22compensateSQL%22%3A%22%22%7D%5D%2C%22shareOpinion%22%3Atrue%2C%22isIgnoreTask%22%3Afalse%2C%22potentialOwnerName%22%3A%22%22%2C%22transferRestriction%22%3A%22%22%2C%22completeButtonLabel%22%3A%22%u529E%u7406%22%2C%22delegateTaskButtonLabel%22%3A%22%u8F6C%u529E%22%2C%22commentModels%22%3A%5B%7B%22compensateSQL%22%3A%22%22%2C%22isValidateForm%22%3Atrue%2C%22actionType%22%3A%22%22%2C%22default%22%3Atrue%2C%22isDefault%22%3Atrue%2C%22msgRequired%22%3A-1%2C%22defaultMsg%22%3A%22%22%2C%22targetDefId%22%3A%22%22%2C%22validateForm%22%3Atrue%2C%22remindClazz%22%3A%22%22%2C%22orderIndex%22%3A1%2C%22id%22%3A%22obj_4cbacc051822442d90db0b70a6291395%22%2C%22actionName%22%3A%22%u63D0%u4EA4%22%2C%22remindType%22%3A%22%22%7D%2C%7B%22compensateSQL%22%3A%22%22%2C%22isValidateForm%22%3Atrue%2C%22actionType%22%3A%22END_EVENT%22%2C%22default%22%3Afalse%2C%22isDefault%22%3Afalse%2C%22msgRequired%22%3A-1%2C%22defaultMsg%22%3A%22%22%2C%22targetDefId%22%3A%22%22%2C%22validateForm%22%3Atrue%2C%22remindClazz%22%3A%22%22%2C%22orderIndex%22%3A2%2C%22id%22%3A%22obj_f6f91ab5f5fe4b658278bba38a004a1c%22%2C%22actionName%22%3A%22%u4F5C%u5E9F%22%2C%22remindType%22%3A%22%22%7D%5D%2C%22potentialOwnerId%22%3A%22obj_35c26ad9f87947b4801600dcdd072b13%22%2C%22delegateTask%22%3Afalse%2C%22executionListeners%22%3A%5B%5D%2C%22name%22%3A%22%u586B%u5199%22%2C%22incomingGatewayType%22%3A%22Parallel%22%2C%22notifyPolicys%22%3A%5B%5D%2C%22routeJSONObject%22%3A%7B%22multiSelectDisabledCheckBox%22%3Afalse%2C%22includeSelf%22%3Atrue%2C%22addressSetting%22%3A%7B%7D%2C%22customRuleVal%22%3A%22%22%2C%22ignoreOptionVal%22%3A%22auto%22%2C%22routeType%22%3A%22com.actionsoft.bpms.commons.performer.impl.user.DynamicUsers%22%2C%22isHistoryRoute%22%3Atrue%2C%22userOrderPolicy%22%3A%22none%22%2C%22multiSelect%22%3Atrue%2C%22ignoreOptions%22%3A%22%22%7D%2C%22emailNotifyType%22%3A0%2C%22isSupplyComment%22%3Atrue%2C%22no%22%3A1%2C%22outgoing%22%3A%5B%7B%22processElemenetType%22%3A%22sequenceFlow%22%2C%22conditionItem%22%3A%5B%5D%2C%22processDefinition%22%3A%7B%7D%2C%22name%22%3A%22%22%2C%22orderIndex%22%3A2%2C%22id%22%3A%22obj_c99af9ef22e0000195a678901b887fe0%22%2C%22processDefId%22%3A%22obj_7d246f14037e4a4eb8f32bfeb108c887%22%2C%22compensateSQL%22%3A%22%22%7D%5D%2C%22printConfig%22%3A%22%7B%5C%22printCommentControl%5C%22%3A%5C%22%5C%22%2C%5C%22printTemplateFormDefId%5C%22%3A%5C%22%5C%22%2C%5C%22optionName%5C%22%3A%5C%22%u4E0D%u6307%u5B9A%5C%22%2C%5C%22printPageSize%5C%22%3A%5C%22%5C%22%7D%22%2C%22sequential%22%3A-1%2C%22IOBD%22%3A%22%22%2C%22supplyUnusualTransfer%22%3Afalse%2C%22printForm%22%3Afalse%2C%22processElemenetType%22%3A%22userTask%22%2C%22humanPerformer%22%3A%7B%22name%22%3A%22%u4EFB%u610F%u6307%u5B9A%22%2C%22resourceAssignmentExpressionModel%22%3A%7B%22formalExpression%22%3A%22%22%7D%2C%22id%22%3A%22obj_2bd3494ae5c54309b7f2ea452921790b%22%7D%2C%22routeRef%22%3A%22%22%2C%22IOC%22%3A%22%22%2C%22routeType%22%3A0%2C%22isRemoveUser%22%3Afalse%2C%22buttons%22%3A%5B%5D%2C%22traceOpinion%22%3Atrue%2C%22dynamicJumpNums%22%3A%22%22%2C%22processDefinition%22%3A%7B%7D%2C%22claimTask%22%3Afalse%2C%22emailNotifyTemplate%22%3A%22%22%2C%22dwAppSchemaPolicy%22%3A%22%22%2C%22notifyMessageTpl%22%3A%22%22%2C%22timeDurationText%22%3A%22%22%2C%22IOS%22%3A%22%22%2C%22IOR%22%3A%22%22%2C%22notifyConfig%22%3A%22%7B%5C%22taskReceived%5C%22%3A%5B%5D%2C%5C%22taskCC%5C%22%3A%5B%7B%5C%22notifyType%5C%22%3A%5C%22enterpriseWechat%5C%22%7D%2C%7B%5C%22notifyType%5C%22%3A%5C%22dingTalk%5C%22%7D%5D%7D%22%2C%22dynamicTask%22%3Atrue%2C%22completionCondition%22%3A1.0%2C%22operatingAuthorization%22%3A%22%5B%7B%5C%22mainFormID%5C%22%3A%5C%22<#formDefId>%5C%22%2C%5C%221b7692bb-1f0e-48ee-b100-2bd4fdf4d8e4%5C%22%3A%7B%5C%22isFIRefBtn%5C%22%3Afalse%2C%5C%22isFormDataRemove%5C%22%3Atrue%2C%5C%22isFISaveMainWhenAdded%5C%22%3Afalse%2C%5C%22isFormDataAdd%5C%22%3Atrue%7D%2C%5C%22<#formDefId>%5C%22%3A%7B%5C%22isFormDataSnapshot%5C%22%3Afalse%2C%5C%22isFormDataRemove%5C%22%3Atrue%2C%5C%22isFormDataModify%5C%22%3Atrue%2C%5C%22isFormDataSnapshotList%5C%22%3Afalse%2C%5C%22isFormDataAdd%5C%22%3Atrue%2C%5C%22isEditSecurity%5C%22%3Afalse%2C%5C%22isSaveRequired%5C%22%3Atrue%7D%7D%5D%22%2C%22isTraceOpinion%22%3Atrue%2C%22batchComplete%22%3Afalse%7D";
		awsui.ajax.request({
				url : './jd',
				method : 'POST',
				data : {
					cmd : 'CONSOLE_M_PROCESS_GET_DEFAULT_PROCESS_NODE',
					sid : (typeof(awsDesignerVersion) != "undefined" && awsDesignerVersion ==2)?settingParam.sessionId:$("#sid").val(),
					sourceAppId:'_bpm.platform',
					sourceProcessDefId:'obj_7d246f14037e4a4eb8f32bfeb108c887',//默认流程定义ID
					processDefId:$("#processDefId").val(),
					processName:process.title
				},
				alert:false,
				success : function(r) {
					if(r.result=="ok"){
						var data=r.data;
						var elements =data.elements;
						for( ele in elements ){
							if(elements[ele].bpmnName=="verticalPool"){
							    elements[ele].text=data.processName,
							    elements[ele].title=data.processName
							}
						}
						var defaultProcessFormJson="";
						if(formDefId!==""){
							var reg = new RegExp("<#formDefId>","g")
							var defaultProcessForm=unescape(defaultFormValue.replace(reg,formDefId));
							defaultProcessFormJson=JSON.parse(defaultProcessForm);
						}
						//var elements =data.elements;
						for( ele in elements ){
							if(elements[ele].name=="userTask"){
								var dataAttributes=elements[ele].dataAttributes
								for (let i = 0; i < dataAttributes.length; i++) {
									if(dataAttributes[i].name=="AWSProperties"){
										//解析URL 编码
										var decodeValue=unescape(dataAttributes[i].value)
										var JSONValue= JSON.parse(decodeValue)
										//解析出来的 绑定表单
										if(defaultProcessFormJson!==""){
											JSONValue.formSets=defaultProcessFormJson.formSets;
										}
										var commentModels= JSONValue.commentModels;
										if(commentModels.length>0){
											 for (var j=0;j<commentModels.length;j++){
												 var commentModel= commentModels[j];
												 var newuuid = "obj_" + new UUID();
												 commentModel.id=newuuid;
											 }
										}
										JSONValue.commentModels=commentModels;
										dataAttributes[i].value=escape(JSON.stringify(JSONValue));
										break;
									}
								}
							}
						}
						lastFormDefId=formDefId;
						Designer.open(data);
					}
				}
			});
	},
	lastFormDefFun:function(shape,maxShape){
		if(shape.name=="userTask"){
			var maxFormDefId="";
			var maxShapeDataAttributes=	maxShape.dataAttributes;
			for (let i = 0; i < maxShapeDataAttributes.length; i++) {
				if(maxShapeDataAttributes[i].name=="AWSProperties"){
					var decodeValue=unescape(maxShapeDataAttributes[i].value)
					var JSONValue= JSON.parse(decodeValue)
					var commentModels= [];
                    var defaultSubmitComment = {
                        "isBackToAll": false,
                        "backToAll": false,
                        "back": false,
                        "compensateSQL": "",
                        "isValidateForm": true,
                        "actionType": "",
                        "isBack": false,
                        "isDefault": true,
                        "defaultMsg": "",
                        "targetDefId": "",
                        "validateForm": true,
                        "remindClazz": "",
                        "orderIndex": 1,
                        "id": "obj_" + new UUID(),
                        "actionName": "提交",
                        "remindType": ""
                    };
                    var defaultCancelComment = {
                        "isBackToAll":false,
                        "backToAll":false,
                        "back":false,
                        "compensateSQL":"",
                        "isValidateForm":true,
                        "actionType":"END_EVENT",
                        "isBack":false,
                        "isDefault":false,
                        "defaultMsg":"",
                        "targetDefId":"",
                        "validateForm":true,
                        "remindClazz":"",
                        "orderIndex":2,
                        "id":"obj_" + new UUID(),
                        "actionName":"作废",
                        "remindType":""
                    }
                    commentModels.push(defaultSubmitComment);
                    commentModels.push(defaultCancelComment);
					JSONValue.commentModels=commentModels;
					//maxShapeDataAttributes[i].value=escape(JSON.stringify(JSONValue));
					maxFormDefId=escape(JSON.stringify(JSONValue));
					break;
				}
			}
		    var dataAttributes=	shape.dataAttributes;
			for (let i = 0; i < dataAttributes.length; i++) {
				if(dataAttributes[i].name=="AWSProperties"){
					dataAttributes[i].value=maxFormDefId
					break;
				}
			}
		}
	},
	showPropertiesDialog: function (isProcess, node, activeTabId,type) {
		if (parent.guide!==undefined && parent.guide) {
			$("#not_start_permission_tip").hide();
			$("#not_start_permission_tip").removeClass();
			$(".introjs-tooltipReferenceLayer").hide();
			$(".introjs-overlay").hide();
		}
		if ($("#dialog_properties").is(":visible")) {//如果已经打开则直接跳出
			if (type == "openHideGateway") {
				$("#dialog_properties").dialog('close');
			} else {
				return;
			}
		}
		var width;
		var height;
		var css;
		var url;
		var title;
		$("#dialog_properties .dlg_buttons").show();
		var processProperties = Model.define.processProperties;
		var schemaName;
		var elementId;
		var elementName;
		var extendParamJson;
		var url = './w';
		var html = '';
		var nodes = Utils.getSelected();
		if (nodes.length == 0 && node != undefined) {
			currentNode = node;
			nodes.push(node);
		}
		var processDefId = process.processDefId;
		var processDefTitle = process.title;
		var isNoBorder = false;
		var getMaxWidth = function () {
			var widht;
			if ($.browser.msie) {
				width = window.screen.availWidth < 1100 ? (window.screen.availWidth - 90) : (window.screen.availWidth - 200);
			} else {
				width = $(window).width() - ($(window).width() > 1000 ? 200 : 50);
			}
			width = width > 1200 ? 1200 : width;
			return width;
		};
		//获取选中的节点图形
		if (!isProcess && nodes.length > 1) {
			$.simpleAlert(请选择一个图形, "info", 2000);
			return;
		} else if (nodes.length == 0 || isProcess) {
			width = getMaxWidth();
			height = $(window).height() - 50;
			schemaName = "process";
			elementId = process.processDefId;
			var nodeList = BPMNBiz.getTasksList();
			extendParamJson = JSON.stringify({
				processDefId: processDefId,
				processName: processDefTitle,
				processProperties: processProperties,
				nodeList: nodeList
			});
			title = 流程;
			isNoBorder = true;
		} else if (nodes.length == 1) {
			var dataAttrs = [];
			var awsProperties;
			var index = -1;
			dataAttrs = nodes[0].dataAttributes;
			//获取该节点的所有aws属性
			for (var i = 0; i < dataAttrs.length; i++) {
				var attr = dataAttrs[i];
				var name = attr.name;
				if (name == "AWSProperties") {
					awsProperties = attr;
					break;
				}
			}
			var elementProperties;
			if (awsProperties) {
				elementProperties = awsProperties.value;
			}
			var noProp = function (elementId) {
				if(schemaName == "horizontalLane" || schemaName == "verticalLane"){ //泳道 verticalLane
					title = horizontalLaneText;
				}if(schemaName == "horizontalPool" || schemaName == "verticalPool"){ //泳池 horizontalPool verticalPool
					title = horizontalPoolText;
				}if(schemaName == "eventBasedGateway"){
					title =eventBasedGatewayText;
				}
				if(isManageProperties){
					$("#dialog_manger_properties_area").css('height', $(window).height() - 240);
					$("#dialog_manger_properties_frame").attr("src", '');
					$("#dialog_manger_properties").dialog({
						model:false,
						width: getMaxWidth()-40,
						title: title + 管理要素,
					});
					BPMNBiz.showManagePropertiesDialog(processDefId,elementId,schemaName);
				}else {
					$.simpleAlert(无属性 + '\n<input type="text" class="IDInput" onclick="$(this).select();" readonly="readonly" value="' + elementId + '">', 'info', 'no');
				}
			}
			node = nodes[0];
			schemaName = node.name;
			//bpmnName
			elementId = node.id;
			elementName = node.text;
			var outLinkerOrderIndex = BPMNBiz.getOutLinkerOrderIndex(node,type);
			var outLinkers = BPMNBiz.getNodeOutLinker(node);
			var inLinkers = BPMNBiz.getNodeInLinker(node);
			if(type == "openHideGateway"){
				schemaName = BPMN_TYPE_EXCLUSIVE_GATEWAY;
			}else if(schemaName.startWith(BPMN_TYPE_SERVICE_TASK)){
				schemaName = BPMN_TYPE_SERVICE_TASK;
			}
			switch (schemaName) {
				case AWS_ELEMENT_START_EVENT_MESSAGE_EVENT_DEFINITION:
					var nodeList = BPMNBiz.getTasksList();
					title = messageStartEventText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						nodeList: nodeList
					});
					isNoBorder = true;
					break;
				case AWS_ELEMENT_START_EVENT_SIGNAL_EVENT_DEFINITION:
					var nodeList = BPMNBiz.getTasksList();
					title = signalStartEventText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						nodeList: nodeList
					});
					isNoBorder = true;
					break;
				case AWS_ELEMENT_INTERMEDIATE_CATCH_EVENT_SIGNAL_EVENT_DEFINITION:
					var nodeList = BPMNBiz.getTasksList();
					title = signalIntermediateCatchEventText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						nodeList: nodeList
					});
					isNoBorder = true;
					break;
				case AWS_ELEMENT_INTERMEDIATE_THROW_EVENT_SIGNAL_EVENT_DEFINITION:
					var nodeList = BPMNBiz.getTasksList();
					title = signalIntermediateThrowingEventText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						nodeList: nodeList
					});
					isNoBorder = true;
					break;
				case AWS_ELEMENT_BOUNDARY_EVENT_SIGNAL_EVENT_DEFINITION:
					var nodeList = BPMNBiz.getTasksList();
					title = signalBoundaryInterrputingEventText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						nodeList: nodeList
					});
					isNoBorder = true;
					break;
				case AWS_ELEMENT_END_EVENT_SIGNAL_EVENT_DEFINITION:
					var nodeList = BPMNBiz.getTasksList();
					title = signalEndEventText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						nodeList: nodeList
					});
					isNoBorder = true;
					break;
				case AWS_ELEMENT_START_EVENT_TIMER_EVENT_DEFINITION:
					title = timerStartEventText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties
					});
					break;
				case AWS_ELEMENT_INTERMEDIATE_CATCH_EVENT_TIMER_EVENT_DEFINITION:
					title = timerIntermediateCatchEventText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						outLinkers: outLinkers,
						inLinkers: inLinkers,
						elementProperties: elementProperties
					});
					break;
				case AWS_ELEMENT_BOUNDARY_EVENT_TIMER_EVENT_DEFINITION:
					title = timerBoundaryInterrputingEventText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties
					});
					break;
				case AWS_ELEMENT_BOUNDARY_EVENT_COMPENSATE_EVENT_DEFINITION:
					noProp(elementId);
					return;
					break;
				case AWS_ELEMENT_INTERMEDIATE_CATCH_EVENT_MESSAGE_EVENT_DEFINITION:
					var nodeList = BPMNBiz.getTasksList();
					title = messageIntermediateCatchEventText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						nodeList: nodeList
					});
					isNoBorder = true;
					break;
				case AWS_ELEMENT_INTERMEDIATE_THROW_EVENT_MESSAGE_EVENT_DEFINITION:
					var nodeList = BPMNBiz.getTasksList();
					title = messageIntermediateThrowingEventText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						nodeList: nodeList
					});
					isNoBorder = true;
					break;
				case BPMN_TYPE_INTERMEDIATE_CATCH_EVENT:
					title = intermediateCatchEventText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties
					});
					break;
				case AWS_ELEMENT_END_EVENT_COMPENSATE_EVENT_DEFINITION:
					var nodeList = BPMNBiz.getTasksList();
					title = AWS_ELEMENT_END_EVENT_COMPENSATE_EVENT_DEFINITION_TITLE;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						nodeList: nodeList
					});
					isNoBorder = true;
					break;
				case AWS_ELEMENT_INTERMEDIATE_THROW_EVENT_COMPENSATE_EVENT_DEFINITION:
					var nodeList = BPMNBiz.getTasksList();
					title = compensateIntermediateThrowingEventText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						nodeList: nodeList
					});
					isNoBorder = true;
					break;
				case AWS_ELEMENT_BOUNDARY_EVENT_ERROR_EVENT_DEFINITION:
					title = errorBoundaryInterrputingEventText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties
					});
					isNoBorder = true;
					break;
				case AWS_ELEMENT_BOUNDARY_EVENT_MESSAGE_EVENT_DEFINITION:
					var nodeList = BPMNBiz.getTasksList();
					title = messageBoundaryInterrputingEventText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						nodeList: nodeList
					});
					isNoBorder = true;
					break;
				case BPMN_TYPE_END_EVENT:
					title = endEventText;//该变量定义来自designer.extend.userdefine.js
					width = 900;
					height = $(window).height() * 0.8;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties
					});
					break;
				case AWS_ELEMENT_END_EVENT_TERMINATE_EVENT_DEFINITION:
					title = terminateEndEventText;//该变量定义来自designer.extend.userdefine.js
					width = 900;
					height = $(window).height() * 0.8;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties
					});
					break;
				case AWS_ELEMENT_END_EVENT_MESSAGE_EVENT_DEFINITION:
					var nodeList = BPMNBiz.getTasksList();
					title = messageEndEventText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						nodeList: nodeList
					});
					isNoBorder = true;
					break;
				case AWS_ELEMENT_END_EVENT_ERROR_EVENT_DEFINITION:
					title = errorEndEventText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties
					});
					break;
				case BPMN_TYPE_GATEWAY:
					title = gatewayText;
					// width = getMaxWidth();
					// height = $(window).height() - 10;
					width = 700;
					height = 500;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties
					});
					break;
				case BPMN_TYPE_EXCLUSIVE_GATEWAY:
					title = exclusiveGatewayText;//该变量定义来自designer.extend.userdefine.js
					// width = getMaxWidth();
					// height = $(window).height() - 10;
					// width = 700;
					width = 730;
					height = 430;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						array: outLinkerOrderIndex,
						defaultSequenceFlow: node.defaultLine
					});
					break;
				case BPMN_TYPE_INCLUSIVE_GATEWAY:
					title = inclusiveGatewayText;//该变量定义来自designer.extend.userdefine.js
					// width = getMaxWidth();
					// height = $(window).height() - 10;
					width = 700;
					height = 500;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						array: outLinkerOrderIndex,
						defaultSequenceFlow: node.defaultLine
					});
					break;
				case BPMN_TYPE_PARALLEL_GATEWAY:
					title = parallelGatewayText;//该变量定义来自designer.extend.userdefine.js
					// width = getMaxWidth();
					// height = $(window).height() - 10;
					width = 700;
					height = 500;
					noProp(elementId);
					return;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties
					});
					break;
				case BPMN_TYPE_COMPLEX_GATEWAY:
					//$.simpleAlert('无属性','info',500);
					//return;
					title = complexGatewayText;//该变量定义来自designer.extend.userdefine.js
					// width = getMaxWidth();
					// height = $(window).height() - 10;
					width = 700;
					height = 500;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						array: outLinkerOrderIndex,
						defaultSequenceFlow: node.defaultLine
					});
					break;
				case BPMN_TYPE_EVENTBASED_GATEWAY:
					noProp(elementId);
					title = eventBasedGatewayText;//该变量定义来自designer.extend.userdefine.js
					// width = getMaxWidth();
					// height = $(window).height() - 10;
					width = 700;
					height = 500;
					return;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties
					});
					break;
				case BPMN_TYPE_TASK:
					title = taskText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties
					});
					break;
				case BPMN_TYPE_BUSINESSRULE_TASK:
					title = businessRuleTaskText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						outLinkers: outLinkers,
						inLinkers: inLinkers,
						elementProperties: elementProperties
					});
					isNoBorder = true;
					break;
				case BPMN_TYPE_SEND_TASK:
					title = sendTaskText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					noProp(elementId);
					return;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties
					});
					break;
				case BPMN_TYPE_RECEIVE_TASK:
					title = receiveTaskText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					noProp(elementId);
					return;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties
					});
					break;
				case BPMN_TYPE_SCRIPT_TASK:
					var nodeList = BPMNBiz.getTasksList();
					title = scriptTaskText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						outLinkers: outLinkers,
						inLinkers: inLinkers,
						no: node.orderIndex,
						nodeList: nodeList
					});
					isNoBorder = true;
					break;
				case BPMN_TYPE_MANUAL_TASK:
					title = manualTaskText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						outLinkers: outLinkers,
						inLinkers: inLinkers,
						no: node.orderIndex
					});
					break;
				case BPMN_TYPE_USER_TASK:
					var nodeList = BPMNBiz.getTasksList();
					title = "[" + elementName + "]" + userTaskText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 50;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						nodeList: nodeList,
						no: node.orderIndex,
						outLinkers: outLinkers,
						inLinkers: inLinkers,
						type: 'process'
					});
					isNoBorder = true;
					break;
				case BPMN_TYPE_SERVICE_TASK:
					var nodeList = BPMNBiz.getTasksList();
					title = serviceTaskText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						nodeList: nodeList,
						outLinkers: outLinkers,
						inLinkers: inLinkers,
						no: node.orderIndex
					});
					isNoBorder = true;
					break;
				case BPMN_TYPE_CALL_ACTIVITY_CALLING_PROCESS:
					var nodeList = BPMNBiz.getTasksList();
					title = callActivityCallingProcessText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 60;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties,
						nodeList: nodeList,
						no: node.orderIndex
					});
					isNoBorder = true;
					break;
				case BPMN_TYPE_SUB_PROCESS:
					title = subProcessText;//该变量定义来自designer.extend.userdefine.js
					width = getMaxWidth();
					height = $(window).height() - 10;
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						processProperties: processProperties,
						elementProperties: elementProperties
					});
					break;
				case BPMN_TYPE_SEQUENCE_FLOW:
					title = 连线条件;
					width = 850;
					height = $(window).height() - 10;
					var isUsertaskOrExclusiveGateway = false;
					var targetId = node.to.id;
					var sourceId = node.from.id;
					//如果该连线是孤立的、连线的target是注释、Group、事务块、泳道(当前无法连接泳道)，不提供属性窗口
					if ((targetId == null && sourceId == null)) {
						$.simpleAlert(无属性, 'info', 500);
						return;
					}
					var targetElement = Model.getShapeById(targetId);
					if (targetElement != null && (targetElement.name == 'textAnnotation' || targetElement.name == 'group' || targetElement.name == 'transaction')) {
						$.simpleAlert(无属性, 'info', 500);
						return;
					}
					var nodeList = new Array();
					var sourceElement = Model.getShapeById(sourceId);
					passedLinkerArray = [];
					if (sourceElement != null && (sourceElement.name == 'exclusiveGateway' || sourceElement.name == 'inclusiveGateway' || sourceElement.name == 'callActivityCallingProcess' || sourceElement.name == 'userTask')) {
						isUsertaskOrExclusiveGateway = true;
						var userTaskListJson = BPMNBiz.getTasksList();
						var validUsertaskIdArray = new Array();
						if (sourceElement.bpmnName == 'userTask') {
							validUsertaskIdArray.push(sourceElement.id);
						}
						BPMNBiz.pushValidUsertaskIdsArray(validUsertaskIdArray, sourceElement);
						for (var i = 0; i < userTaskListJson.length; i++) {
							var userTask = userTaskListJson[i];
							if (validUsertaskIdArray.inArray(userTask.id)) {
								nodeList.push(userTask);
							}
						}
					}
					extendParamJson = JSON.stringify({
						processDefId: processDefId,
						processName: processDefTitle,
						elementName: elementName,
						sourceId: node.from,
						targetId: node.to,
						processProperties: processProperties,
						elementProperties: elementProperties,
						nodeList: nodeList,
						isUsertaskOrExclusiveGateway: isUsertaskOrExclusiveGateway,
						orderIndex: node.orderIndex
					});
					break;
				default:
					title =startEventText;
					width = getMaxWidth();
					height = $(window).height() - 10;
					noProp(elementId);
					return;
			}
		}
		$("#dialog_properties .dlg-info").html("<span class='IDSpan'>ID:<input type='text' class='IDInput' onclick='$(this).select();' readonly='readonly' value='" + elementId + "' /></span>");
		if ((width + 40) > $(window).width()) {
			width = $(window).width() - 50;
		}
		if (height + 40 > $(window).height()) {
			height = $(window).height() - 50;
		}
		css = {
			height: (height - (window.screen.availHeight < 900 ? 90 : 150)) + "px"
		};
		$("#dialog_properties_area").css(css);
		$("#dialog_properties").dialog({
			width: width,
			title: title + 属性,
			onClose: function () {
				$("#properties_frame").attr("src", "");
			}
		});
		if (isNoBorder) {
			$(".awsui-dialog .dlg-content").css({
				"borderWidth": "0"
			});
		} else {
			$(".awsui-dialog .dlg-content").css({
				"borderWidth": "1px",
				"borderColor": "#D9D9D9",
				"borderStyle": "solid",
				"marginTop": "20px"
			});
		}
		html += '<html>';
		html += '<head>';
		html += '<title>loading...</title>';
		html += '<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">';
		html += '<body style="overflow:hidden;">';
		html += '<div id="propertiesMaker" style="position:absolute;top:0px;left:0px;height:100%;width:100%;background-color: #fff;z-index:789;user-select: none;"><div style="position: absolute;top: 45%;left: 47%;"><img src=\'../commons/img/waiting.gif\' style="width:60px;"/></div></div>'
		html += "<form action='" + url + "' method='post' target='_self' id='postData_form'>";
		html += "<input id='appId' name='appId' type='hidden' value='" + jQuery("#appId").val() + "'/>";
		html += "<input id='sid' name='sid' type='hidden' value='" + sessionId + "'/>";
		html += "<input id='cmd' name='cmd' type='hidden' value='CONSOLE_M_PROCESS_DESIGNER_PROPERTIES_PAGE'/>";
		html += "<input id='propertyType' name='propertyType' type='hidden' value='" + schemaName + "'/>";
		html += "<input id='operateType' name='operateType' type='hidden' value='" + operateType + "'/>";
		html += "<input id='processDefId' name='processDefId' type='hidden' value='" + process.processDefId + "'/>";
		html += "<input id='elementId' name='elementId' type='hidden' value='" + elementId + "'/>";
		html += "<input id='extendParamJson' name='extendParamJson' type='hidden' value='" + escape(extendParamJson) + "'/>";
		if (!activeTabId) {
			activeTabId = "";
		}
		html += "<input id='activeTabId' name='activeTabId' type='hidden' value='" + activeTabId + "'/>";
		html += "</form>";
		html += '</body>';
		html += '</html>';
		document.getElementById('properties_frame').contentWindow.document.write(html);
		try {
			if (isReadOnlyAppAuth != undefined && isReadOnlyAppAuth) {
				$("#setproperties_submit").remove();
			}
		} catch (e) {
		}
		try{
			if(!isManageProperties){
				$("#setproperties_manager").hide();
			}else {
				$("#setproperties_manager").off('click').on('click',function () {
					$("#dialog_manger_properties_area").css(css);
					$("#dialog_manger_properties_frame").attr("src", '');
					$("#dialog_manger_properties").dialog({
						model:false,
						width: width,
						title: title + 管理要素,
					});
					BPMNBiz.showManagePropertiesDialog(processDefId,elementId,schemaName);
				});
			}
		}catch (e) {

		}
		setTimeout(function () {
			document.getElementById('properties_frame').contentWindow.document.getElementById('postData_form').submit();
		}, 100);
	},
	showManagePropertiesDialog: function (processDefId, elementId, propertyType) {
		var url = "./w?sid=" + sessionId + "&cmd=com.actionsoft.apps.coe.pal.approvalhelper_modeling_main_page&processDefId=" + processDefId + "&elementId=" + elementId + "&propertyType=" + propertyType;
		$("#dialog_manger_properties .dlg-info").html("<span class='IDSpan'>ID:<input type='text' class='IDInput' onclick='$(this).select();' readonly='readonly' value='" + elementId + "' /></span>");
		$("#dialog_manger_properties_frame").attr("src", url);
	},
	copyToAllCommonFun: function (node, type) {
		var hasOtherUserTaskFlag = false;
		for (var shapeId in Model.define.elements) {
			if (shapeId != node.id) {
				var shape = Model.getShapeById(shapeId);
				if (shape.bpmnName == BPMN_TYPE_USER_TASK) {
					hasOtherUserTaskFlag = true;
					break;
				}
			}
		}
		if (!hasOtherUserTaskFlag) {
			return "false";
		}
		var dialogId = "copyFormDialog";
		var dialogGridId = "copyFormGrid";
		var dataName = "formSets";
		var title = 已绑定表单;
		var dialogTitle = 复用当前表单配置到;
		if ("comments" == type) {
			var dialogId = "copyCommentsDialog";
			var dialogGridId = "copyCommentsGrid";
			dataName = "commentModels";
			title = 已存在审核菜单;
			dialogTitle = 复用当前审核菜单配置到;
		} else if ("event" == type) {
			var dialogId = "copyEventTriggerDialog";
			var dialogGridId = "copyEventTriggerGrid";
			dataName = "executionListeners";
			title = 已存在事件触发器;
			dialogTitle = 复用当前事件触发器配置到;
		}
		$(document.body).append('<div title="' + dialogTitle + '..." style="height:300px;display:none;" id="' + dialogId + '"></div>');
		$("#" + dialogId).append('<div id="' + dialogGridId + '" style="height:218px;"></div>');
		var copyCommonGridData = new Array();
		var index = 0;
		for (var shapeId in Model.define.elements) {
			if (shapeId != node.id) {
				var shape = Model.getShapeById(shapeId);
				if (shape.bpmnName == BPMN_TYPE_USER_TASK && shape.locked == false) {
					var copyCommonGridItem = new Array();
					copyCommonGridItem[1] = shape.text;
					//判断当前节点是否绑定了表单
					var awsPropertiesObj = Designer.getNodeDataAttrByName(shapeId, "AWSProperties");
					var awsPropertiesValue = unescape(awsPropertiesObj.value);
					if (awsPropertiesValue == "" || awsui.decode(awsPropertiesValue)[dataName].length == 0) {
						copyCommonGridItem[2] = 否;
					} else {
						copyCommonGridItem[2] = 是;
					}
					copyCommonGridItem[3] = shape.id;
					copyCommonGridData[index] = copyCommonGridItem;
					index++;
				}
			}
		}
		var copyCommonGridConfig = {
			width: 423,
			height: 218,
			flexWidth: false,
			flexHeight: false,
			wrap: false,
			nowrapTitle: false,
			topVisible: false,
			bottomVisible: false,
			editModel: {
				clicksToEdit: 0
			},
			scrollModel: {
				horizontal: false,
				vertical: true
			}
		};
		copyCommonGridConfig.colModel = [{
			title: "",
			checkbox: true,
			resizable: false,
			align: "center",
			width: 30,
			id: "",
			dataIndx: "0"
		}, {
			title: 节点名称,
			width: 240,
			resizable: false,
			align: 'left',
			sortable: true,
			dataType: "string"
		}, {
			title: title,
			width: 114,
			resizable: false,
			align: 'center',
			sortable: true,
			dataType: "string"
		}];
		copyCommonGridConfig.dataModel = {
			data: copyCommonGridData,
			location: "local",
			sorting: "local",
			paging: "",
			sortIndx: "2", //默认按那一列来排序
			sortDir: "up" //排序规则
		};
		return copyCommonGridConfig;
	},
	copyToAllCommonOK: function (type, selectedRows, node) {
		var processDefId = process.processDefId;
		//取grid中选中的人工节点
		if (selectedRows != null && selectedRows.length > 0) {//如果选中继续执行，否则空跑
			var userTaskDefIds = "";
			$.each(selectedRows, function (i, row) {
				userTaskDefIds += row[3] + "|";
			});
			if (userTaskDefIds.indexOf("|") >= 0) {
				userTaskDefIds = userTaskDefIds.substring(0, userTaskDefIds.lastIndexOf("|"));
			}
			var awsPropertiesStr = unescape(Designer.getNodeDataAttrByName(node.id, "AWSProperties").value);
			//取出表单数据
			var commentModels = new Array();
			var executionListeners = new Array();
			var formSets = new Array();
			var formImpExps = new Array();
			var operatingAuthorization;
			if (awsPropertiesStr == "") {//新建的usertask的AWSProperties属性为空值
				operatingAuthorization = "";
			} else {
				if ("comments" == type) {
					commentModels = awsui.decode(awsPropertiesStr).commentModels;
				} else if ("event" == type) {
					executionListeners = awsui.decode(awsPropertiesStr).executionListeners;
				} else {
					formSets = awsui.decode(awsPropertiesStr).formSets;
					formImpExps = awsui.decode(awsPropertiesStr).formImpExps;
					operatingAuthorization = awsui.decode(awsPropertiesStr).operatingAuthorization;
				}
			}
			var params = {
				sid: document.getElementById('sid').value,
				cmd: 'CONSOLE_M_PROCESS_USERTASK_ACTIVEAPP_COPYTOALL_SAVE',
				userTaskDefIds: userTaskDefIds,
				commentModels: awsui.encode(commentModels),
				executionListeners: awsui.encode(executionListeners),
				formSets: awsui.encode(formSets),
				formImpExps: awsui.encode(formImpExps),
				type: type
			};
			jQuery.ajax({
				type: "POST",
				url: './jd',
				data: params,
				success: function (data) {
					//将返回的数据写入的Designer中
					var da = data;
					var impExpData;
					if (type == 'form') {
						da = data.formSetsAllJO;
						impExpData = data.impExpJOO;
					}
					for (var userTaskId in da) {
						var tempComment = da[userTaskId];
						var nodeOther = Model.getShapeById(userTaskId);
						var dataAttrs = nodeOther.dataAttributes;
						var awsPropertiesObj = Designer.getNodeDataAttrByName(nodeOther.id, "AWSProperties");
						var awsPropertiesValue = unescape(awsPropertiesObj.value);
						if (awsPropertiesValue == "") {
							jQuery.ajax({
								type: "POST",
								url: './jd',
								async: false,
								data: {
									sid: document.getElementById('sid').value,
									cmd: 'CONSOLE_M_PROCESS_USERTASK_DEFAULT_PROPERTIES_JSON',
									userTaskDefId: userTaskId
								},
								success: function (data1) {
									awsPropertiesValue = awsui.encode(data1);
								}
							});
						}
						var awsPropertiesValueObj = awsui.decode(awsPropertiesValue);
						if ("comments" == type) {
							awsPropertiesValueObj.commentModels = tempComment;
						} else if ("event" == type) {
							awsPropertiesValueObj.executionListeners = tempComment;
						} else {
							var tmpExp = impExpData[userTaskId];
							awsPropertiesValueObj.formSets = tempComment;
							awsPropertiesValueObj.formImpExps = tmpExp;
							awsPropertiesValueObj.operatingAuthorization = operatingAuthorization;
						}
						awsPropertiesObj.value = escape(awsui.encode(awsPropertiesValueObj));
						if (dataAttrs.length == 0) {
							Designer.addDataAttributeById(userTaskId, awsPropertiesObj);
						} else {
							Designer.updateDataAttributeById(userTaskId, awsPropertiesObj);
						}
					}
					BPMNBiz.saveDesigner();
				}
			});
		}
	},
	copyCommentsToAllFun: function () {
		var node = Utils.getSelected()[0];
		var copyCommentsGridConfig = BPMNBiz.copyToAllCommonFun(node, "comments");
		if (copyCommentsGridConfig == "false") {
			$.simpleAlert(没有其他人工节点, "info", 1500);
			return false;
		} else {
			$("#copyCommentsDialog").dialog({
				buttons: [{
					text: 确定,
					cls: "blue",
					handler: function () {
						var processDefId = process.processDefId;
						//取grid中选中的人工节点
						var selectedRows = copyCommentsGrid.awsGrid("getRows");
						BPMNBiz.copyToAllCommonOK("comments", selectedRows, node);
						$("#copyCommentsDialog").dialog("close");
					}
				}, {
					text: 取消,
					handler: function () {
						$("#copyCommentsDialog").dialog("close");
					}
				}],
				onClose: function () {
					$("#copyCommentsDialog").remove();
				}
			});
			var copyCommentsGrid = $("#copyCommentsGrid").awsGrid(copyCommentsGridConfig);
		}
	},
	copyEventTriggerToAllFun: function () {
		var node = Utils.getSelected()[0];
		var copyEventTriggerGridConfig = BPMNBiz.copyToAllCommonFun(node, "event");
		if (copyEventTriggerGridConfig == "false") {
			$.simpleAlert(没有其他人工节点, "info", 1500);
			return false;
		} else {
			$("#copyEventTriggerDialog").dialog({
				buttons: [{
					text: 确定,
					cls: "blue",
					handler: function () {
						var processDefId = process.processDefId;
						//取grid中选中的人工节点
						var selectedRows = copyEventTriggerGrid.awsGrid("getRows");
						BPMNBiz.copyToAllCommonOK("event", selectedRows, node);
						$("#copyEventTriggerDialog").dialog("close");
					}
				}, {
					text: 取消,
					handler: function () {
						$("#copyEventTriggerDialog").dialog("close");
					}
				}],
				onClose: function () {
					$("#copyEventTriggerDialog").remove();
				}
			});
			var copyEventTriggerGrid = $("#copyEventTriggerGrid").awsGrid(copyEventTriggerGridConfig);
		}
	},
	copyFormToAllFunc: function () {
		var node = Utils.getSelected()[0];
		//检查是否有其他人工节点
		var copyFormGridConfig = BPMNBiz.copyToAllCommonFun(node, "form");
		if (copyFormGridConfig == "false") {
			$.simpleAlert(没有其他人工节点, "info", 1500);
			return false;
		} else {
			$("#copyFormDialog").dialog({
				buttons: [{
					text: 确定,
					cls: "blue",
					handler: function () {
						var processDefId = process.processDefId;
						//取grid中选中的人工节点
						var selectedRows = copyFormGrid.awsGrid("getRows");
						BPMNBiz.copyToAllCommonOK("form", selectedRows, node);
						$("#copyFormDialog").dialog("close");
					}
				}, {
					text: 取消,
					handler: function () {
						$("#copyFormDialog").dialog("close");
					}
				}],
				onClose: function () {
					$("#copyFormDialog").remove();
				}
			});
			var copyFormGrid = $("#copyFormGrid").awsGrid(copyFormGridConfig);
		}
	},
	pushValidUsertaskIdsArray: function (validUsertaskIdArray, sourceElement) {
		var isMatch = false;
		//递归往前找节点，找到一个为止
		if (sourceElement.name.indexOf("Gateway") > -1) {
			isMatch = true;
		} else if (sourceElement.name.indexOf("IntermediateCatchEvent") > -1) {
			isMatch = true;
		} else if (sourceElement.name.indexOf("IntermediateThrowingEvent") > -1) {
			isMatch = true;
		} else if (sourceElement.name != "userTask" && (sourceElement.name.indexOf("Task") > -1 || sourceElement.name.indexOf("callActivity") > -1)) {
			isMatch = true;
		}
		if (sourceElement != null && isMatch) {
			var inlinkers = BPMNBiz.getInLinkerOrderIndex(sourceElement);
			if (inlinkers.length != 0) {
				for (var i = 0; i < inlinkers.length; i++) {
					var inlinkerId = inlinkers[i].id;
					if (passedLinkerArray.inArray(inlinkerId)) {
						break;
					} else {
						passedLinkerArray.push(inlinkerId);
					}
					var inlinkerElement = Model.getShapeById(inlinkerId);
					sourceElement = Model.getShapeById(inlinkerElement.from.id);
					if (sourceElement.bpmnName == 'userTask') {
						if (!validUsertaskIdArray.inArray(sourceElement.id)) {
							validUsertaskIdArray.push(sourceElement.id);
						}
					} else {
						//如果没有继续向前查找
						BPMNBiz.pushValidUsertaskIdsArray(validUsertaskIdArray, sourceElement);
					}
				}
			}
		}
	},
	getTasksList: function (filterNames) {
		var filterNode = [];
		var nodes = Model.define.elements;
		if (filterNames == undefined) {
			return BPMNBiz.getALLTasksList();
		}
		var filterNameArr = [];
		if (filterNames.indexOf(",") > -1) {
			filterNameArr = filterNames.split(",");
		} else {
			filterNameArr = [filterNames];
		}
		for (var shapeId in Model.define.elements) {
			var node = Model.getShapeById(shapeId);
			// var node=nodes[i];
			if (node.name) {
				if (node.name != "linker") {
					for (var i = 0; i < filterNameArr.length; i++) {
						var nodeName = filterNameArr[i];
						if (node.name == nodeName) {
							filterNode.push(node);
						}
					}
				}
			}
		}
		return filterNode;
	},
	getALLTasksList: function () {
		var filterNode = [];
		for (var shapeId in Model.define.elements) {
			var node = Model.getShapeById(shapeId);
			if (node.bpmnName) {
				if (node.bpmnName != "linker") {
					if (node.bpmnName.indexOf("Task") > -1) {
						filterNode.push(node);
					}
				}
			}
		}
		return filterNode;
	},
	getALLTasksListAndActivity: function () {
		var filterNode = [];
		for (var shapeId in Model.define.elements) {
			var node = Model.getShapeById(shapeId);
			if (node.bpmnName) {
				if (node.name != "linker") {
					if (node.bpmnName.indexOf("Task") > -1 || node.bpmnName.indexOf("Activity") > -1) {
						filterNode.push(node);
					}
				}
			}
		}
		return filterNode;
	},
	getValidateInfoHTML: function (jsonList) {
		var info = '';
		for (var i = 0; i < jsonList.length; i++) {
			var jsonObj = jsonList[i];
			var uuid = jsonObj.id;
			var name = jsonObj.name;
			var serror = jsonObj.errorMes;
			var errorSuggest;
			var error;
			if (serror.indexOf("&nbsp;&nbsp;") > -1) {
				error = serror.split("&nbsp;&nbsp;")[0];
				errorSuggest = serror.split("&nbsp;&nbsp;")[1];
			} else {
				error = serror;
			}
			var errorCode = jsonObj.errorCode;
			var img = "";
			var icon = "";
			if (name != "") {
				//name = name + " : ";
			}
			if (errorCode.indexOf('ERROR') > -1) {
				icon = "delete1_16.png";
			} else if (errorCode.indexOf('WARNING') > -1) {
				icon = "warning_16.gif";
			} else if (errorCode.indexOf('INFO') > -1) {
				icon = "info_16.png";
			}
			if (icon != "") {
				img = "<img src='../commons/img/" + icon + "'/>";
			}
			info += '<table width="100%" border="0" cellspacing="1" cellpadding="1" style="padding-top:2px;border-bottom:1px solid #dddddd;">';
			if (name != "") {
				info += '<tr>';
				info += '<td width="16">' + img + '</td>';
				info += '<td align="left">' + name + '</td>';
				info += '</tr>';
				if (error != "") {
					info += '<tr>';
					info += '<td width="16">&nbsp;</td>';
					info += '<td>' + error + '</td>';
					info += '</tr>';
				}
			} else {
				info += '<tr>';
				info += '<td width="16">' + img + '</td>';
				info += '<td>' + error + '</td>';
				info += '</tr>';
			}
			if (errorSuggest && errorSuggest != " ") {
				info += '<tr>';
				info += '<td>&nbsp;</td>';
				info += '<td>' + errorSuggest + '</td>';
				info += '</tr>';
			}
			info += '</table>';
			//向map中put当前uuid
			if (uuid != "") {
				BPMNBiz.setLastedUUidAndColor(uuid);
			}
		}
		return info;
	},
	saveDesigner: function (callback, isMask, op, isOnlySave) {
		if (typeof (isMask) == 'undefined' || isMask != false) {
            if(typeof production == "undefined"){
                $.simpleAlert(正在保存, "loading", "no", {
                    model: true
                });
            }
		}
        if(typeof(awsDesignerVersion) != "undefined" && awsDesignerVersion ==2){
            window.validateSuccessEvent();
        }
		var sid = $("#sid").val();
		var processProperties = Model.define.processProperties;
		if (typeof processProperties == "string") {
			processProperties = JSON.parse(processProperties);
		}
		processProperties.processGroupName = processGroupName;
		processProperties.processGroupId = processGroupId;
		//添加流程组属性
		processProperties.categoryName = categoryName;
		Model.define.processProperties = JSON.stringify(processProperties);
		Model.define.processName = process.title;
		//添加分类属性
		var messagesStr = "[]";
		if (processDefVersionId != "" && operateType.indexOf("|") == -1) {
			operateType = operateType + "|" + processDefVersionId;
		}
		var define = Model.define;
		messagesStr = JSON.stringify(define);
        try {
            wpsNpsEvent('click', '', wpsNpsFuncParam, 'save', '', wpsNpsModuleParam, wpsNpsKey2Param);
        } catch (e) {
        }
		var data = {
			sid: sid,
			cmd: "CONSOLE_M_PROCESS_DESIGNER_SAVE",
			processDefId: (typeof (op) == 'undefined') ? process.processDefId : "",
			define: messagesStr,
			op: (typeof (op) == 'undefined') ? operateType : op,
			isAjax: true,
			message: JSON.stringify(myMessage),
			appId: $("#appId").val(),
			oldDataTrigger: process.oldDataTrigger ? process.oldDataTrigger : ""
		};
        $.post({
            url:(typeof production !== "undefined" && production === false ? axiosBaseUrl : "./" ) + "jd",
            dataType: 'json',
            data: data,
            success: function (r) {
                $.simpleAlert("close");
                if(r.result == "error"){
                    if(typeof(awsDesignerVersion) != "undefined" && awsDesignerVersion ==2){
                        window.vueSimpleAlert("error",r.data.desc);
                        return ;
                    }else {
                        $.simpleAlert(r.data.desc, "error", 2000);
                        return ;
                    }
                }
                var data = r.data;
                try {
                    wpsNpsEvent('success', '', wpsNpsFuncParam, 'save', '', wpsNpsModuleParam, wpsNpsKey2Param);
                } catch (e) {
                }
                if (data.result == "notexists") {
                    if(typeof production == "undefined"){
                        $.simpleAlert(流程定义文件不存在或已经被删除, "error", 2000);
                    }else{
                        if(typeof(awsDesignerVersion) != "undefined" && awsDesignerVersion ==2){
                            window.vueSimpleAlert("error",流程定义文件不存在或已经被删除);
                        }
                    }
                } else if (data.result == "success") {
                    try {
                        if (isOnlySave == undefined) {
                            BPMNBiz.closeErrorWin();
                        }
                    } catch (e) {
                    }
                    if (typeof (op) != 'undefined' && op.indexOf("new") == 0) {
                        var ver = op.split("|")[2];
                        if (ver == undefined) {
                            ver = 0;
                        }
                        processVersion = parseInt(ver) + 1;
                        operateType = "edit";
                    }
                    var tempOperateType = operateType;
                    if (operateType == "new") {
                        operateType = "edit";
                    }
                    process.processDefId = data.processDefId;
                    process.versionStatus = data.versionStatus;
                    process.version = data.version;
                    processGroupId = data.processGroupId;
                    processDefVersionId = data.processDefVersionId;
                    //将服务器返回的完整流程属性赋值回去
                    Model.define.processProperties = data.processProperties;
                    $("#dialog_wf_version .dlg-info").html("<span class='IDSpan'>Version ID:<input type='text' class='IDInput' readonly='readonly' value='" + processDefVersionId + "' /></span>");
                    //检出信息
                    if(data.checkOutUser){
                        checkoutuser = data.checkOutUser;
                    }
                    //修改标题名
                    try{
                        if (typeof (awsDesignerVersion) != "undefined" && awsDesignerVersion == 2) {
                            var currentTabUrl = "./w?sid=" + settingParam.sessionId + "&cmd=CONSOLE_M_PROCESS_DESIGNER_PORTAL&processDefId=" + process.processDefId
                                + "&processName=" + encodeURI(process.title) + "&processGroupName=" + encodeURI(processGroupName)
                                + "&categoryName=" + encodeURI(process.categoryName) + "&isSupport=true" + "&appId=" + settingParam.appId
                                + "&processGroupId=" + processGroupId;
                            if (tempOperateType && tempOperateType == "new") {
                                parent.setCurrentTabName(data.processShowTitle, BPMNBiz.processIconFontObj().code, BPMNBiz.processIconFontObj().color,currentTabUrl);
                            }else {
                                parent.setTabNameByIndex(process.processDefId, data.processShowTitle, BPMNBiz.processIconFontObj().code, BPMNBiz.processIconFontObj().color,currentTabUrl);
                            }
                            setProcessPoolName(process.title);
                        } else {
                            parent.setTabNameByIndex(process.processDefId, data.processShowTitle);
                        }
                    }catch(e){}
                    //创建新版本时不提示此信息
                    if ((typeof (op) != 'undefined' && op.indexOf("new") == 0) == false) {
                        if(typeof production == "undefined"){
                            $.simpleAlert(保存成功, "ok", 200);
                        }else{
                            if(typeof(awsDesignerVersion) != "undefined" && awsDesignerVersion ==2){
                                window.vueSimpleAlert("success","保存成功",2000);
                            }
                        }
                        try {
                            window.processNpsInstance.npsCode = 'NPS20213';//弹出nps页面
                        } catch (e) {
                        }
                        if (parent.guide!==undefined && parent.guide) {
                            $("#not_start_permission_tip").show();
                            setTimeout(() => {
                                introJs().refresh().setOptions({
                                    prevLabel: '上一步',
                                    nextLabel: '下一步',
                                    //skipLabel: '<i class="awsui-iconfont">&#xe6fe;</i>',
                                    doneLabel: '下一步',
                                    hidePrev: true,
                                    exitOnEsc: false,/* 是否使用键盘Esc退出 */
                                    exitOnOverlayClick: false,/* 是否允许点击空白处退出 */
                                    showStepNumbers: false,/* 是否显示说明的数据步骤*/
                                    keyboardNavigation: false,/* 是否允许键盘来操作 */
                                    showBullets:false,
                                    showProgress: false,
                                    steps: [
                                        {
                                            title: '设置流程启动权限',
                                            element: '#not_start_permission_tip',
                                            intro: '<div class="introjs-stepnumber" style="margin-top:-10px;">第19步（共37步）</div>',
                                            tooltipClass: 'intro-default-tooltip intro-no-tooltext',
                                            highlightClass: 'intro-dialog-default-highlight',
                                            position: 'bottom-middle-aligned'
                                        }
                                    ]
                                }).onbeforechange((targetElement) => {
                                    $("#bar_save").removeClass('animate-pulse');
                                    $("#designer").css('z-index','');
                                    document.getElementById('designer_layout').classList.remove('intro-pointer-events');
                                    if(targetElement.id === 'not_start_permission_tip') {
                                        $("#not_start_permission_tip").addClass('animate-pulse');
                                    }
                                }).start();
                            },300);
                        }
                    }
                    myMessage = undefined;
                    //重置消息缓存
                    if (isOnlySave == undefined) {
                        BPMNBiz.closeErrorWin();
                    }
                    BPMNBiz.refreshNavAndList();
                    isSave = true;
                    if (data.isStartPermission) {
                        if (typeof (awsDesignerVersion) != "undefined" && awsDesignerVersion == 2) {
                            window.startPermissionTipDisplay(true, "未设置启动权限，暂时不能提交申请");
                        } else {
                            $("#not_start_permission_tip").show();
                            $("#start_permission_tip_context").html("未设置启动权限，暂时不能提交申请")
                        }
                    }
                    if (data.hasSelfStartPermission) {
                        if (typeof (awsDesignerVersion) != "undefined" && awsDesignerVersion == 2) {
                            window.startPermissionTipDisplay(true, "当前流程启动仅自己可见，点击设置更多授权");
                        } else {
                            $("#not_start_permission_tip").show();
                            $("#start_permission_tip_context").html("当前流程启动仅自己可见，点击设置更多授权")
                        }
                    }
                    try {
                        if(typeof parent.setRelevanceProcessId =="function"){
                            parent.setRelevanceProcessId(process.processDefId);
                        }
                    } catch (e) {
                    }
                    window.parent.postMessage("saveSuccess","*");
                    if (callback) {
                        callback();
                    }
                } else if (data.result == "failure") {
                    if (data.processDefId) {
                        process.processDefId = data.processDefId;
                    }
                    if (data.processDefVersionId) {
                        processDefVersionId = data.processDefVersionId;
                    }
                    if (data.validate) {
                        if (parent.guide!==undefined && parent.guide) {
                            $("#designer").css('z-index','2100');
                            document.getElementById('designer_layout').classList.add('intro-pointer-events');
                            if(typeof production == "undefined"){
                                $.simpleAlert('流程连接不成功，请把它们连接起来', "info",'5000');
                            }else{
                                if(typeof(awsDesignerVersion) != "undefined" && awsDesignerVersion ==2){
                                    window.vueSimpleAlert("error",'流程连接不成功，请把它们连接起来');
                                }
                            }
                        } else {
                            if(typeof(awsDesignerVersion) != "undefined" && awsDesignerVersion ==2){
                                window.vueSimpleAlert("error",'文件校验失败');
                                window.validateEventSave();
                            }else {
                                $.simpleAlert(文件校验失败请查看右侧校验信息列表, "error", "no");
                                //弹出验证的信息窗口
                                var info = '';
                                var jsonList = data.jsonList;
                                //设置为原来的颜色
                                BPMNBiz.setColorForOriginalColor();
                                //根据错误信息构造html片段
                                info = BPMNBiz.getValidateInfoHTML(jsonList);
                                BPMNBiz.showValidateDock(info, jsonList.length);
                            }
                        }
                        return false;
                    } else {
                        if(typeof production == "undefined"){
                            $.simpleAlert(data.errorInfo, "error", "no");
                        }else{
                            if(typeof(awsDesignerVersion) != "undefined" && awsDesignerVersion ==2){
                                window.vueSimpleAlert("error",data.errorInfo);
                            }
                        }
                    }
                }
            }
        });
	},
    processIconFontObj: function () {
        var processIconFontObj = {"color": "#73abec", "code": "&#58981;"};
        var currentProcessColor = "#73abec";
        var currentProcessCode = "&#58981;";
        var currentProcessProperties = Model.define.processProperties;
        if (typeof (currentProcessProperties) != "undefined" && typeof (currentProcessProperties) == "object") {
            currentProcessColor = currentProcessProperties.iconFontColor + "";
            currentProcessCode = currentProcessProperties.iconFontCode + "";
        } else if (typeof (currentProcessProperties) != "undefined" && typeof (currentProcessProperties) == "string") {
            currentProcessColor = JSON.parse(currentProcessProperties).iconFontColor + "";
            currentProcessCode = JSON.parse(currentProcessProperties).iconFontCode + "";
        }
        processIconFontObj.color = currentProcessColor == "" ? "#73abec" : currentProcessColor;
        processIconFontObj.code = currentProcessCode == "" ? "&#58981;" : currentProcessCode;
        return processIconFontObj;
    },
	runProcess: function () {
		var sessionId = $("#sid").val();
		var url = encodeURI("./w?sid=" + sessionId + "&cmd=CLIENT_BPM_WORKLIST_MAIN&processGroupId=" + processGroupId + "&boxTitle=" + processGroupName);
		if (processGroupId.length == "") {
            if(typeof(awsDesignerVersion) != "undefined" && awsDesignerVersion ==2) {
                window.vueSimpleAlert("info","请先保存流程");
            }else {
                $.simpleAlert("请先保存流程", "info", "2000");
            }
			return;
		}
		try {
            if(typeof(awsDesignerVersion) != "undefined" && awsDesignerVersion ==2){
                parent.createViewTab(processGroupId, processGroupName, {code:"&#59526;",color:"#656565"}, url);
            }else {
                parent.createViewTab(processGroupId, "<i class='awsui-iconfont'>&#59526;</i> " + processGroupName, "", url, "WorkFlowRunFrame_" + process.processDefId, true);
            }
		} catch (e) {
            if(typeof(awsDesignerVersion) != "undefined" && awsDesignerVersion ==2){
                window.vueSimpleAlert("info",当前设计窗口不支持该操作);
            }else {
                $.simpleAlert(当前设计窗口不支持该操作, "info", "2000");
            }
		}
	},
	showWfVersionDialog: function () {
		var url = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_PROCESS_VERSION_MANAGER_PAGE&processDefId=" + process.processDefId + "&appId=" + jQuery("#appId").val();
		$("#wf_version_frame").attr("src", url);
		$("#dialog_wf_version").dialog({
			title: 流程版本管理,
			onClose: function () {
				$("#wf_version_frame").attr("src", "");
			}
		});
	},
	showBPMNTextDialog: function () {
		$.simpleAlert(正在加载文件请稍候 + "...", "loading", "no");
		var width = $(window).width() * 0.9;
		var height = $(window).height() - 80;
		var css = {
			width: (width) + "px",
			height: (height) + "px"
		};
		var css2 = {
			height: (height - 100) + "px"
		};
		$("#dialog_bpmn").css(css);
		$("#dialog_bpmn_area").css(css2);
		var define = JSON.stringify(Model.define);
		var params = {
			appId: jQuery("#appId").val(),
			sid: sessionId,
			cmd: "CONSOLE_M_PROCESS_DESIGNER_VIEW_BPMN_DATA_XML",
			processDefId: process.processDefId,
			define: define
		};
		Util.ajax({
			url: "./jd",
			data: params,
			success: function (r) {
				if (r.result == "ok") {
					$("#dialog_bpmn").dialog({
						title: BPMN文件,
						onClose: function () {
							document.getElementById("dialog_bpmn_area").innerHTML = "";
							return true;
						}
					});
					var txt = '<textarea id="code" name="code" style="height:' + height + 'px;"></textarea>';
					document.getElementById("dialog_bpmn_area").innerHTML = txt;
					document.getElementById("code").value = r.data.xml;
					var editor = CodeMirror.fromTextArea(document.getElementById("code"), {
						lineNumbers: true,
						matchBrackets: true,
						mode: {
							name: "xml",
							alignCDATA: false
						},
						readOnly: true,
						tabSize: 4,
						theme: "rubyblue"
					});
					editor.setSize(width - 40, height - 100);
					$.simpleAlert("close");
				} else {
					$.simpleAlert("close");
					$.simpleAlert(r.msg, r.result, "no");
				}
			},
			error: function () {
				$.simpleAlert("close");
			}
		});
	},
	showWfDocDialog: function () {
		var width = $(window).width() - 200;
		if (width < 930) {
			width = 930;
		}
		width = width > 1200 ? 1200 : width;
		var height = $(window).height() - 60 - 50;
		var css = {
			width: (width) + "px"
		};
		var css2 = {
			height: (height - 40) + "px"
		};
		var css3 = {
			height: (height - 88) + "px"
		};
		$("#dialog_wf_doc").css(css);
		$("#dialog_wf_doc_area").css(css2);
		$("#dialog_properties_area_doc").css(css3);
		var url = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_PROCESS_DOC_TAB_OPEN&processDefId=" + process.processDefId;
		$("#wf_doc_frame").attr("src", url);
		$("#dialog_wf_doc").dialog({
			title: 流程文档,
			onClose: function () {
				$("#wf_doc_frame").attr("src", "");
			}
		});
	},
	createNewVersion: function (processDefId, versionId, ver, beforeSaveCallback, afterSaveCallback) {
		BPMNBiz.clearIntervalRefresh();
		var operateType = "newversion|" + versionId + "|" + ver + "|" + processDefId;
		Util.get((typeof production !== "undefined" && production === false ? axiosBaseUrl : "./" ) + "jd", {
			appId: jQuery("#appId").val(),
			sid: sessionId,
			cmd: "CONSOLE_M_PROCESS_DESIGNER_DEFINE_DATA_JSON",
			processDefId: processDefId,
			operateType: operateType,
			t: Math.random()
		}, function (r) {
			var data = r.data;
			if (data.error) {
				$.simpleAlert(data.errorInfo, "error", "no");
			} else if (data != "") {
				$.mask();
				createNewVersionFlag = true;
				Designer.open(data);
				setTimeout(function () {
					if (beforeSaveCallback) {
						beforeSaveCallback();
					}
					if (versionId == "") {
						operateType = "new";
					}
					BPMNBiz.saveDesigner(afterSaveCallback, false, operateType);
				}, 2000);
			}
		});
	},
	restoreVersion: function (processDefId, versionId, versionNo, beforeSaveCallback, afterSaveCallback) {
		var operateType = "restoreversion|" + versionId + "|" + versionNo;
		Util.get("./jd", {
			sid: sessionId,
			cmd: "CONSOLE_M_PROCESS_DESIGNER_HISTORY_RESTORE_VERSION",
			appId: $("#appId").val(),
			processDefId: process.processDefId,
			operateType: operateType,
			t: Math.random()
		}, function (r) {
			var data = r.data;
			if (data.error) {
				$.simpleAlert(data.errorInfo, "error", "no");
			} else if (data != "") {
				$.mask();
				$.simpleAlert(正在使用该历史版本创建新版本 + "...", "loading", "no");
				setTimeout(function () {
					if (beforeSaveCallback) {
						beforeSaveCallback();
					}
					if (afterSaveCallback) {
						afterSaveCallback();
					}
				}, 1000);
			}
		});
	},
	setDesignerStatus: function (status) {
		if (status == "running") {
			role = "running";
		}
		Designer.status = status;
		if (status == "readonly") {
			Designer.setReadonly(true);
		}
		Designer.init();
		UI.init();
		Dock.init();
		Navigator.init();
	},
	validateBPMN: function (isSave) {
		$.mask();
		$.simpleAlert(开始校验 + "...", "loading", "no");
		$(".dock_view_validate").css("right", '45px');
		var define = JSON.stringify(Model.define);
		if (define == "") {
			$.simpleAlert(获取设计器数据定义时出现异常请关闭后打开重试, "error", "no");
			return;
		}
		var url = "./jd";
		var params = {
			appId: jQuery("#appId").val(),
			sid: sessionId,
			cmd: "CONSOLE_M_PROCESS_DESIGNER_VALIDATE",
			processDefId: (typeof (op) == 'undefined') ? process.processDefId : "",
			define: define
		};
		Util.ajax({
			url: url,
			data: params,
			success: function (r) {
				var data = r.data;
				//data = JSON.parse(data);
				if (data.result == "failure") {
					$.mask("close");
					$.simpleAlert("close");
					process.processDefId = data.processDefId;
					processDefVersionId = data.processDefVersionId;
					if (data.validate) {
						curentErrors = "";
						if (isSave) {
							$.simpleAlert(r.msg, r.result, 2000);
						}
						//弹出验证的信息窗口
						var info = '';
						var jsonList = data.jsonList;
						//设置为原来的颜色
						BPMNBiz.setColorForOriginalColor();
						//根据错误信息构造html片段
						info = BPMNBiz.getValidateInfoHTML(jsonList);
						BPMNBiz.showValidateDock(info, jsonList.length);
					}
					if (!data.validate) {
						$.simpleAlert(data.errorInfo, "error", 5000);
					}
				} else if (data.result == "success") {
					$.mask("close");
					$.simpleAlert("close");
					var time = 1500;
					$.simpleAlert(r.msg, r.result, time);
					BPMNBiz.closeErrorWin();
				}
			}
		});
	},
	setLastedUUidAndColor: function (uuid) {
		var color = BPMNBiz.getNodeStyle('line', uuid);
		//调用设计器获取图形的颜色信息
		hashMap.put(uuid, color);
	},
	showValidateDock: function (info, count) {
		$("#validate_count").html(AWS_DESIGNER_错误个数 + "：<b>" + count + "</b>");
		$("#validate_container").html(info);
		Dock.showView('validate');
	},
	closeErrorWin: function () {
		BPMNBiz.setColorForOriginalColor();
		//将颜色设置为原始色
		$("#validate_count").html("");
		$("#validate_container").html("");
		Dock.showView('navigator');
	},
	setColorForOriginalColor: function () {
		var keys = hashMap.keys();
		for (var i = 0; i < keys.length; i++) {
			var key = keys[i];
			var color = hashMap.get(key);
			BPMNBiz.setNodeStyle('line', color, key);
		}
	},
	getNodeStyle: function (styleCategory, uuid) {
		var color = "";
		if (typeof (uuid) == "undefined") {
			uuid = "";
		}
		var shape = Model.getShapeById(uuid);
		if (styleCategory == "fill") {
			color = shape.fillStyle;
		} else if (styleCategory == "line") {
			color = shape.lineStyle;
		}
		return color;
	},
	setNodeStyle: function (styleCategory, value, uuid,isValidate) {
		if (typeof (uuid) == "undefined") {
			uuid = "";
		}
		if (styleCategory == "fill") {
			Designer.setFillStyleById(uuid, value);
		} else if (styleCategory == "line") {
			Designer.setLineStyleById(uuid, value,isValidate,Model.getShapeById(uuid));
		}
	},
	selectElement: function (elementId) {
		//设置为原来的颜色
		BPMNBiz.setColorForOriginalColor();
		var shape = Model.getShapeById(elementId);
		Designer.op.shapeSelectable(shape);
        BPMNBiz.setNodeStyle('line', {
            'lineStyle': 'Solid',
            'lineWidth': 2,
            'lineColor': '255,51,51',
            'beginArrowStyle': 'none',
            'endArrowStyle': 'solidArrow'
        }, elementId, true);
	},
	setTitle: function (t) {
		var title = $("#title_edit_field").val();
		if (typeof (t) == "undefined") {
			if (title == "") {
				$("#title_edit_field").focus();
				return;
			}
		}
		if (t) {
			title = t;
		}
		if (!checkValue(title, 流程名称不能包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, false)) {
			return;
		}
		if (title.length > 64) {
			alert(流程名不能过长);
			return;
		}
		process.title = title;
		Model.define.title = title;
		$("#title_field").text(title);
		if (typeof (t) == "undefined") {
			$("#dlg_titleedit").dialog("close");
		}
	},
	getPools: function () {
		var pools = [];
		for (var shapeId in Model.define.elements) {
			var node = Model.getShapeById(shapeId);
			if (node.name && node.name != "linker") {
				if (node.name == "verticalPool" || node.name == "horizontalPool") {
					pools.push(node);
				}
			}
		}
		return pools;
	},
	setPoolName: function (shape) {
		//如果是泳池，让第一个泳池的名称是流程名称
		if (shape.name == "verticalPool" || shape.name == "horizontalPool") {
			var pools = this.getPools();
			if (pools.length == 0) {
				shape.text = shape.title = process.title;
			}
		}
	},
	setDesignerModifyStatus: function () {
		//设为修改
		$(".toolbar-tabs").show();
		if (role == "viewer") {
			$("#canvas").css({
				height: $("#canvas").height() - 133
			});
		}
		$(".header-bar").show();
		$(".header-right").show();
		$("#toolbar-slide").show();
		$("#toolbar-showgrid").show();
		$("#toolbar-func-collapse").show();
		$("#title_field").css("cursor", "pointer").unbind("click").bind("click", function () {
			showTitleEdit();
		});
		role = "owner";
	},
	getOutLinkerOrderIndex: function (targetNode,type) {
		var array = [];
		if (targetNode.name.indexOf("Gateway") > -1 || type=="openHideGateway") {//当前节点为网关
			var nodes = Model.define.elements;
			for (var shapeId in nodes) {
				var node = Model.getShapeById(shapeId);
				if (node.name == "linker") {
					if (targetNode.id == node.from.id) {//当前元素为gateway的出线
						var uuid = node.id;
						var title = node.text;
						var orderIndex = node.orderIndex;
						var AWSProperties = "";
						var dataAttributes = node.dataAttributes;
						for (var i = 0; i < dataAttributes.length; i++) {
							var dataElement = dataAttributes[i];
							if (dataElement.name == "AWSProperties") {
								AWSProperties = dataElement.value;
							}
						}
						var toShape = Model.getShapeById(node.to.id);
						if (toShape) {
							if (toShape.name == "textAnnotation") {
								continue;
							}
							var toNodeModelID = toShape.id;
							var toNodeModelTitle = toShape.text;
							var item = {
								AWSProperties: AWSProperties,
								orderIndex: orderIndex,
								title: title,
								uuid: uuid,
								toNodeModelID: toNodeModelID,
								toNodeModelTitle: toNodeModelTitle
							};
							array.push(item);
						}
					}
				}
			}
		}
		return array;
	},
	//返回节点的出线
	getNodeOutLinker: function (targetNode) {
		var array = [];
		var nodes = Model.define.elements;
		for (var shapeId in nodes) {
			var node = Model.getShapeById(shapeId);
			if (node.name == "linker") {
				if (targetNode.id == node.from.id) {//当前元素为gateway的出线
					var toShape = Model.getShapeById(node.to.id);
					array.push(node);
				}
			}
		}
		return array;
	},
	//返回节点的入线
	getNodeInLinker: function (targetNode) {
		var array = [];
		var nodes = Model.define.elements;
		for (var shapeId in nodes) {
			var node = Model.getShapeById(shapeId);
			if (node.name == "linker") {
				if (targetNode.id == node.to.id) {//当前元素为gateway的出线
					array.push(node);
				}
			}
		}
		return array;
	},
	saveProcessDocument: function () {
		isSave = false;
		jQuery('#wf_doc_frame').contents().find('#process_doc_frame')[0].contentWindow.saveWfDocument();
		$('#dialog_wf_doc').dialog('close');
	},
	getInLinkerOrderIndex: function (targetNode) {
		var array = [];
		var nodes = Model.define.elements;
		for (var shapeId in nodes) {
			var node = Model.getShapeById(shapeId);
			if (node.name == "linker") {
				if (targetNode.id == node.to.id) {//当前元素为目标节点的入线
					var id = node.id;
					var title = node.text;
					var orderIndex = node.orderIndex;
					var AWSProperties = "";
					var dataAttributes = node.dataAttributes;
					for (var i = 0; i < dataAttributes.length; i++) {
						var dataElement = dataAttributes[i];
						if (dataElement.name == "AWSProperties") {
							AWSProperties = dataElement.value;
						}
					}
					var fromShape = Model.getShapeById(node.from.id);
					var fromNodeModelID = fromShape.id;
					var fromNodeModelTitle = fromShape.text;
					var item = {
						AWSProperties: AWSProperties,
						orderIndex: orderIndex,
						title: title,
						id: id,
						fromNodeModelID: fromNodeModelID,
						fromNodeModelTitle: fromNodeModelTitle
					};
					array.push(item);
				}
			}
		}
		return array;
	},
	setDefaultLine: function (elementId, defaultSequenceFlow) {
		var element = Model.define.elements[elementId];
		element.defaultLine = defaultSequenceFlow;
		Model.update(element);
	},
	setLinkerOrderIndex: function (elementId, orderIndex) {
		var element = Model.define.elements[elementId];
		element.orderIndex = orderIndex;
		Model.update(element);
	},
	saveAWSProperties: function () {
		if (parent.guide!==undefined && parent.guide) {
			$('#designer').parent('body').removeAttr('id');
			$('#designer').find('#shape_panel').removeClass('intro-pointer-events-none');
			window.parent.parent['onRenderIntroStep']();
		}
		$("#properties_frame")[0].contentWindow.saveProperties();
	},
	refreshNavAndList: function () {
		try {
			parent.refreshNavAndList();
		} catch (e) {
		}
	},
	refreshVersion: function (versionNo, versionStatus) {
		if (versionNo != 0) {
			jQuery('#toolbar_wfversion_info_no').html('V' + versionNo);
		}
		var versionText = '';
		if (versionStatus == '-1') {
			versionText = 停用;
		} else if (versionStatus == '0') {
			versionText = 设计;
		} else if (versionStatus == '1') {
			versionText = 运行;
		}
		jQuery('#toolbar_wfversion_info_status').html(versionText);
		jQuery('#toolbar_wfversion_info_status').removeClass();
		jQuery('#toolbar_wfversion_info_status').addClass("versioninfo version" + versionStatus);
		process.version = versionNo;
        Model.define.processProperties.versionNo = versionNo;
        var name = process.title + " v" + process.version + ".0(" + versionText + ")";
		try {
			parent.setTabNameByIndex(process.processDefId, name);
		}catch(e){}
	},
	downLoadBigImg: function () {
		$.simpleAlert(开始下载 + "...", "loading", "no");
		var params = {
			appId: jQuery("#appId").val(),
			sid: sessionId,
			cmd: "CONSOLE_M_PROCESS_DESIGNER_PNG_URL_QUERY",
			processDefId: process.processDefId,
			versionId: ""
		};
		Util.ajax({
			url: "./w",
			data: params,
			success: function (data) {
				$.simpleAlert("close");
				$.simpleAlert(下载成功, "ok", 2000);
				var iframe = $("#downloadImgIframe");
				iframe.attr("src", "./" + data);
			}
		});
	},
	//导入文件
	importProcess: function () {
		$('#importProcessDialog').dialog();
	},
	activityNoDialog: function () {
		//创建Dialog的DOM，关闭时销毁
		var dialogHTML = '';
		/*计算dialog高度，规则
		   1、最小值340
		   2、每行26px，1条件出现纵向滚动条时（行>8），需要根据高度行数扩大
		   3、最大window.height-40
		 */
		//获取当前节点号数组
		var filterNames = 'timerIntermediateCatchEvent,messageIntermediateCatchEvent,signalIntermediateCatchEvent,messageIntermediateThrowingEvent,signalIntermediateThrowingEvent,compensateIntermediateThrowingEvent,userTask,serviceTask,scriptTask,manualTask,businessRuleTask,sendTask,receiveTask,callActivityCallingProcess,';
		var taskList = BPMNBiz.getTasksList(filterNames);
		var dialogHeight = 340;
		if (taskList.length > 8) {
			dialogHeight = 340 + (taskList.length - 8) * 26
		}
		if (dialogHeight > ($(window).height() - 80)) {
			dialogHeight = ($(window).height() - 80);
		}
		dialogHTML += '<div title="' + 节点批量设置 + '" style="width:320px;height:' + dialogHeight + 'px;display:none;" id="activityNoDialog">';
		dialogHTML += '<div id="activityNoGrid"></div>';
		dialogHTML += '<div style="position: relative;top: 6px;">' + 提示拖动排序确定后请保存设计器 + '</div>';
		dialogHTML += '</div>';
		$(document.body).append(dialogHTML);
		//显示Dialog
		$("#activityNoDialog").dialog({
			onClose: function () {
				$('#activityNoDialog').remove();
				$('#row-drag-obj').remove();//grid拖动时产生的行，鼠标拖动到document外时，该div一直显示
			},
			buttons: [
				{
					text: 确定, cls: "blue",
					handler: function () {
						//将节点号设置回缓存
						var allRows = activityNoGrid.awsGrid('getAllRows');
						var taskList = BPMNBiz.getTasksList(filterNames);
						for (var i = 0; i < allRows.length; i++) {
							for (var j = 0; j < taskList.length; j++) {
								if (taskList[j].id === allRows[i].id) {
									taskList[j].orderIndex = allRows[i].no;
									break;
								}
							}
						}
						$("#activityNoDialog").dialog('close');
					}
				},
				{
					text: 取消, handler: function () {
						$("#activityNoDialog").dialog('close');
					}
				}
			]
		});
		var activityNoArr = [];//JSON数组
		for (var i = 0; i < taskList.length; i++) {
			var task = taskList[i];
			var activityNoObj = {};
			activityNoObj.id = task.id;
			activityNoObj.keyID = processVersionID + "_" + task.id;
			if (task.text) {
				activityNoObj.name = task.text;
			} else {
				activityNoObj.name = '（' + 无名称 + '）' + task.title;
			}
			activityNoObj.no = task.orderIndex;
			activityNoArr[i] = activityNoObj;
		}
		//渲染Grid
		var activityNoGridOptions = {
			width: 317,
			height: dialogHeight - 100,
			flexWidth: false,
			flexHeight: false,
			resizable: false,
			selectionModel: {
				type: "none",
				model: "single"
			},
			scrollModel: {
				vertical: true,
				horizontal: false
			},
			bottomVisible: false,
			rowDrag: true
		};
		if (processVersionID != '') {
			activityNoGridOptions.colModel = [
				{
					title: 名称, width: 200, align: 'left', dataType: 'string', dataIndx: 'name', resizable: false, sortable: false,
					i18n: {
						sid: $("#sid").val(),
						appId: $("#appId").val(),
						keyColumn: "keyID",
						css: {"z-index": 171},
						metadataType: $.awsui.i18nHelp.metadataType.META_TYPE_PROCESSNODE_NAME
					}
				},
				{title: 节点号, width: 80, align: 'center', dataType: 'integer', dataIndx: 'no', resizable: false, sortable: false}
			];
		} else {
			activityNoGridOptions.colModel = [
				{
					title: 名称, width: 200, align: 'left', dataType: 'string', dataIndx: 'name', resizable: false, sortable: false,
				},
				{title: 节点号, width: 80, align: 'center', dataType: 'integer', dataIndx: 'no', resizable: false, sortable: false}
			];
		}
		activityNoGridOptions.dataModel = {
			data: activityNoArr,
			location: "local",
			sorting: "local",
			sortIndx: "no",
			sortDir: "up"
		};
		var activityNoGrid = $("#activityNoGrid").awsGrid(activityNoGridOptions);
		activityNoGrid.awsGrid('option', 'rowDragCallback', function (source, target) {
			return true;
		});
		activityNoGrid.awsGrid('option', 'rowDragSuccessCallback', function (source, target) {
			//重新排列序号
			var allRows = activityNoGrid.awsGrid('getAllRows');
			for (var i = 0; i < allRows.length; i++) {
				allRows[i].no = (i + 1);
			}
			activityNoGrid.awsGrid('refreshDataAndView');
		});
	},
	//强行获取编辑权
	getCheckoutRight: function () {
		var data = {
			appId: jQuery("#appId").val(),
			sid: sessionId,
			cmd: "CONSOLE_M_PROCESS_DESIGNER_GET_CHECKOUT_RIGHT",
			processDefId: process.processDefId
		};
		Util.ajax({
			url: "./w",
			data: data,
			success: function (data) {
				if (data == "1") {
                    if(typeof(awsDesignerVersion) != "undefined" && awsDesignerVersion ==2){
                        BPMNBiz.refreshVueDesigner();
                    }else {
                        BPMNBiz.refreshDesigner();
                    }
				}
			}
		});
	},
    refreshDesigner: function () {
        //刷新当前页面
        var iframes = parent.document.getElementsByTagName("iframe");
        var iframe;
        for (var i = 0; i < iframes.length; i++) {
            try {
                iframe = iframes[i];
                var defDom = iframe.contentWindow.document.getElementById("processDefId");
                if (defDom) {
                    var defId = defDom.value;
                    if (defId == process.processDefId) {
                        var appId = document.getElementById("appId").value;
                        if (appId == "appId") {
                            appId = "";
                        }
                        var newsrc = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_PROCESS_DESIGNER_PORTAL";
                        newsrc += "&processDefId=" + process.processDefId;
                        newsrc += "&categoryName=" + encodeURI(categoryName);
                        newsrc += "&processGroupId=" + processGroupId;
                        newsrc += "&processGroupName=" + encodeURI(processGroupName);
                        newsrc += "&isSupport=true";
                        newsrc += "&appId=" + appId;
                        iframe.src = newsrc;
                    }
                }
            } catch (e) {
            }
        }
    },
    refreshVueDesigner: function () {
        //刷新当前页面
        var iframes = parent.document.getElementsByTagName("iframe");
        var iframe;
        for (var i = 0; i < iframes.length; i++) {
            try {
                iframe = iframes[i];
                var defDom = iframe.contentWindow.document.getElementById("processDefId");
                if (defDom) {
                    var defId = defDom.value;
                    if (defId == process.processDefId) {
                        var appId = document.getElementById("appId").value;
                        if (appId == "appId") {
                            appId = "";
                        }
                        var newsrc = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_PROCESS_DESIGNER_HOME";
                        newsrc += "&processDefId=" + process.processDefId;
                        newsrc += "&categoryName=" + encodeURI(categoryName);
                        newsrc += "&processGroupId=" + processGroupId;
                        newsrc += "&processGroupName=" + encodeURI(processGroupName);
                        newsrc += "&isSupport=true";
                        newsrc += "&appId=" + appId;
                        iframe.src = newsrc;
                    }
                }
            } catch (e) {
            }
        }
    },
	//定时刷新
	intervalRefresh: function () {
		//每隔5秒发送请求 检查当前用户是否发生变化
		BPMNBiz.intervalInd = setInterval(function () {
			//console.log(发送一次请求+new Date());
			var data = {
				appId: jQuery("#appId").val(),
				sid: sessionId,
				cmd: "CONSOLE_M_PROCESS_DESIGNER_GET_CHECKOUT_INFO",
				processDefId: process.processDefId
			};
			Util.ajax({
				url: (typeof production !== "undefined" && production === false ? axiosBaseUrl : "./" ) + "jd",
				data: data,
				dataType: "json",
				alert: false,
				success: function (r) {
					var data = r.data;
					//data=JSON.parse(data);
					var checkoutJson = data.checkoutJSON;
					var versionStatus = data.versionStatus;
					if (checkoutJson) {
						var fileUser = checkoutJson.CheckOutUser;
						var checkOutState = checkoutJson.CheckOutState;
						//从文件中获取的用户名
						//如果发生变动提示文件被xxx强行检出刷新页面进入只读
						if (fileUser != undefined) {
							if (fileUser != "" && checkoutuser != "") {
								if (fileUser.indexOf("DOC") == -1) {
									if (fileUser != checkoutuser) {
										//alert(文件被+fileUser+强行检出);
                                        if(typeof(awsDesignerVersion) != "undefined" && awsDesignerVersion ==2){
                                            BPMNBiz.refreshVueDesigner();
                                        }else {
                                            BPMNBiz.refreshDesigner();
                                        }
									}
								}
							}
							if (fileUser == "" && checkOutState == "IDLE") {
                                if(typeof(awsDesignerVersion) != "undefined" && awsDesignerVersion ==2){
                                    BPMNBiz.refreshVueDesigner();
                                }else {
                                    BPMNBiz.refreshDesigner();
                                }
							}
						}
					}
				}
			});
		}, 5000);
	},
	clearIntervalRefresh: function () {
		clearInterval(BPMNBiz.intervalInd);
	},
	setUserTaskNoteDataAttributes: function (elementId, loopType) {
		var attr;
		//无
		attr = Designer.getDefaultDataAttrByName("loopCharacteristics");
		attr.value = "";
		Dock.saveBPMNAttr(elementId, attr);
		attr = Designer.getDefaultDataAttrByName("isSequantial");
		attr.value = "false";
		Dock.saveBPMNAttr(elementId, attr);
		//顺序
		if (loopType == 0) {
			attr = Designer.getDefaultDataAttrByName("loopCharacteristics");
			attr.value = "MultipleLoopCharacteristics";
			Dock.saveBPMNAttr(elementId, attr);
			attr = Designer.getDefaultDataAttrByName("isSequantial");
			attr.value = "true";
			Dock.saveBPMNAttr(elementId, attr);
		}
		//并行
		if (loopType == 1) {
			attr = Designer.getDefaultDataAttrByName("loopCharacteristics");
			attr.value = "MultipleLoopCharacteristics";
			Dock.saveBPMNAttr(elementId, attr);
			attr = Designer.getDefaultDataAttrByName("isSequantial");
			attr.value = "false";
			Dock.saveBPMNAttr(elementId, attr);
		}
	},
	setNoteDataAttributes: function (elementId, loopType) {
		var attr;
		//无
		attr = Designer.getDefaultDataAttrByName("loopCharacteristics");
		attr.value = "";
		Dock.saveBPMNAttr(elementId, attr);
		attr = Designer.getDefaultDataAttrByName("isSequantial");
		attr.value = "false";
		Dock.saveBPMNAttr(elementId, attr);
		//顺序
		if (loopType == 0) {
			attr = Designer.getDefaultDataAttrByName("loopCharacteristics");
			attr.value = "MultipleLoopCharacteristics";
			Dock.saveBPMNAttr(elementId, attr);
			attr = Designer.getDefaultDataAttrByName("isSequantial");
			attr.value = "true";
			Dock.saveBPMNAttr(elementId, attr);
		}
		//并行
		if (loopType == 1) {
			attr = Designer.getDefaultDataAttrByName("loopCharacteristics");
			attr.value = "MultipleLoopCharacteristics";
			Dock.saveBPMNAttr(elementId, attr);
			attr = Designer.getDefaultDataAttrByName("isSequantial");
			attr.value = "false";
			Dock.saveBPMNAttr(elementId, attr);
		}
	},
	addNoteIcon: function (elementId, iconUrl) {
		var attr = Designer.getNodeDataAttrByName(elementId, elementId + "_icon");
		if (attr) {
			Designer.deleteDataAttribute(attr.id);
		}
		var newAttr = {
			w: 16,
			h: 16,
			textw: 20,
			texth: 17,
			imgT: 0,
			name: elementId + "_icon",
			type: "string",
			value: elementId,
			category: "custom",
			icon: iconUrl,
			showName: false,
			showType: "icon",
			type: "string",
			horizontal: "left",
			vertical: "mosttop"
		};
		Designer.addDataAttributeById(elementId, newAttr);
	},
	setNoteLink: function (elementId, link) {
		var shape = Model.getShapeById(elementId);
		shape.link = link;
		Model.update(shape);
	},
	extendBPMNDesigner: function () {
		Designer.setReadonly(true);
		$("#navigation_view").hide();
		this.clearIntervalRefresh();
		try {
			parent.extendBPMNDesigner();
		} catch (e) {
		}
	},
	openSubProcess: function (node) {
		var dataAttributes = node.dataAttributes;
		var AWSProperties;
		for (var i = 0; i < dataAttributes.length; i++) {
			var attr = dataAttributes[i];
			if (attr.name == "AWSProperties") {
				AWSProperties = attr.value;
				break;
			}
		}
		if (AWSProperties) {
			AWSProperties = unescape(AWSProperties);
			AWSProperties = awsui.decode(AWSProperties);
			var extension = AWSProperties["extension"];
			if (extension) {
				var subProcessDefId = extension.subProcessDefId;
				if (subProcessDefId) {
					Util.ajax({
						url: "./jd",
						data: {
							sid: sessionId,
							cmd: "CONSOLE_M_PROCESS_DESIGNER_DESIGN_SUBPROCESS",
							subProcessDefId: subProcessDefId
						},
						dataType: "json",
						success: function (r) {
							if (r.result == "ok") {
								var frameName = "AWS_BM_Tab_WF" + subProcessDefId;
								var htmlSrc = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_PROCESS_DESIGNER_PORTAL&appId=" + r.data.appId + "&processDefId=" + subProcessDefId;
                                try {
                                    parent.createViewTab(subProcessDefId, "<img src='../commons/img/model/biz/process16.png' width='16'> " + r.data.name, "", htmlSrc, frameName);
                                } catch (e) {
                                    var item = {};
                                    item.appId = r.data.appId;
                                    item.id = subProcessDefId;
                                    item.typeId = "process";
                                    if(r.data.name.indexOf(" ") > -1){
                                        item.name = r.data.name.substr(0, r.data.name.lastIndexOf(" "));
                                    }else {
                                        item.name = r.data.name;
                                    }
                                    parent.changeModelByTypeForYijing(item,"process");
                                }
							} else {
								$.simpleAlert(r.msg, r.result);
							}
						}
					});
				}
			}
		} else {
			$.simpleAlert(未设置子流程信息, "info");
		}
	}
};

$(function () {
    try {
        if (extend && extend.extendType) {
            BPMNBiz.extendBPMNDesigner();
        }
        BPMNBiz.createDefaultProcessNode();
    } catch (e) {
    }
});
function showModelProperties() {
    if(typeof(awsDesignerVersion) != "undefined" && awsDesignerVersion ==2){
        window.openProcessProperties();
    }else {
        BPMNBiz.showPropertiesDialog(true);
    }
}

function closeDeploy() {
	$("#not_start_permission_tip").hide()
}

function deploy() {
}

$(function () {
	//parent.trackDebugger = true;
	try {
		if (parent.formInfo.trackDebugger) {
			//方便了解各个流程图activityDefId，以便快速定位，仅debugger用
			$(".shape_box").each(function () {
				var id = $(this).attr("id").replace(/.*(.{5})$/, "$1")
				var offset = $(this).offset();
				var showInfo = $("<div style='z-index:888;position: absolute;padding: 0px 5px;'>" + id + "</div>");
				if ($(this).hasClass("linker_box")) {
					showInfo.css({
						"color": "white",
						"background-color": "rgba(14, 119, 202, 0.82)",
						"top": offset.top + 5,
						"left": offset.left
					});
				} else {
					showInfo.css({
						"color": "white",
						"background-color": "rgba(13, 138, 31, 0.78)",
						"top": offset.top - 10,
						"left": offset.left + 10
					});
				}
				$("body").append(showInfo);
			});
		}
	} catch (e) {
	}
	$("#not_start_permission_tip").find(".awsui-public-box-close").off("click").on('click', function (e) {
		$("#not_start_permission_tip").hide();
		e.stopPropagation();
	});
    if(typeof(awsDesignerVersion) != "undefined" && awsDesignerVersion ==2){
        BPMNBiz.intervalRefresh();
    }
});