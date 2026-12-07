const l=[{title:"\u8FDC\u7A0B\u8BF7\u6C42\u6570\u636E",desc:"",insertCode:`formApi.api.awsuiaxios.post({
  url: "jd",
  data: {
    sid: "sid",
    cmd: 'CMD',
    p1: "",
    p2: "",
  }
}).then((r)=>{
 console.log("\u83B7\u53D6\u5230\u7684\u6570\u636E\uFF1A",r)
});`},{title:"\u83B7\u53D6\u5F53\u524D\u8BBE\u5907\u73AF\u5883\u72B6\u6001",desc:"",insertCode:`//\u5224\u65AD\u662F\u5426\u4E3Amobile
formApi.api.getDeviceInfo().device == "mobile"
//\u5224\u65AD\u662F\u5426\u4E3Achrome\u6D4F\u89C8\u5668
formApi.api.getDeviceInfo().entry.isChrome == true`},{title:"\u52A0\u8F7D\u516C\u5171JS",desc:"",insertCode:'formApi.api.loadJS("JS\u6587\u4EF6\u8DEF\u5F84",()=>{console.log("\u52A0\u8F7D\u540E\u6267\u884C")});'},{title:"\u52A0\u8F7D\u516C\u5171CSS",desc:"",insertCode:'formApi.api.loadCSS("CSS\u6587\u4EF6\u8DEF\u5F84",()=>{console.log("\u52A0\u8F7D\u540E\u6267\u884C")});'},{title:"\u4FDD\u5B58\u8868\u5355\u6570\u636E",desc:`{ showMsg:boolean | \u652F\u6301\u63D0\u793A\uFF0C\u9ED8\u8BA4true
isTransact:boolean | \u6D41\u7A0B\u529E\u7406\uFF0C\u9ED8\u8BA4false(\u5B50\u8868\u8868\u5355\u6B64\u53C2\u6570\u65E0\u6548)
isValidate:boolean | \u652F\u6301\u6821\u9A8C\uFF0C\u9ED8\u8BA4true
saveCallBack:(context:any)=>void |  \u4EC5\u4FDD\u5B58\u6210\u529F\u540E\u56DE\u8C03
callBack:()=>void | \u6267\u884C\u540E\u56DE\u8C03\uFF08\u4EFB\u4F55\u60C5\u51B5\uFF09}`,insertCode:`this.api.saveData({
callBack:()=>console.log("\u65E0\u8BBA\u5931\u8D25\u4E0E\u5426\u6267\u884C\u5B8C\u6BD5"),
saveCallBack:()=>console.log("\u6267\u884C\u6210\u529F\u540Edo something")
})`}],r=[{title:"\u6D88\u606F\u63D0\u793A",desc:'formApi.feedback.msg({type:"info",message:"\u63D0\u793A"})<br/><pre>\u529F\u80FD:<br>   \u63D0\u793A\u4E00\u6761\u4FE1\u606F\u3002<br>\u53C2\u6570:<br>   message:\u63D0\u793A\u5185\u5BB9<br>   type:\u7C7B\u578B\uFF08info\uFF0Csuccess\uFF0Cwarning\uFF0Cerror\uFF09<br>',insertCode:'formApi.feedback.msg("\u8FD9\u662F\u4E00\u6761\u6D88\u606F","info");'},{title:"\u786E\u5B9A\u6846\u63D0\u793A",desc:"",insertCode:`formApi.feedback.msgBox({
	title:"\u6807\u9898",
	message:"\u6D88\u606F",
	ok:()=>{
    	formApi.feedback.info("\u2B50I\u2018m OK\u2B50");
	},
	cancel:()=>{
    	formApi.feedback.warning("\u2B50you're  cool\u{1F349}");
	}
})`},{title:"\u5BF9\u8BDD\u6846\u4EA4\u4E92",desc:"",insertCode:`const {ref} = formApi.api.Vue;
const val = ref("1");
formApi.feedback.dialog({
    title: "\u6807\u9898",
    extendParams: {width: "500px"},
    contextRender: ({h, resolve}) => {
      return [
            h("div", "\u5206\u914D\u4EBA\u5458\uFF1A"),
            h(resolve("AwsuiRadio"), {
                    modelValue: val.value,
                    'onUpdate:modelValue': value =>{val.value = value;},
             		 label:"1"
            },()=>"\u663E\u793A\u7684\u503C1" ),
            h(resolve("AwsuiRadio"), {
                    modelValue: val.value,
                    'onUpdate:modelValue': value =>{val.value = value;},
             		 label:"2"
            },()=>"\u663E\u793A\u7684\u503C2" ),
            h("br"),
            h(resolve("AwsuiButton"), {onClick: e => alert(val.value)}, () => "\u663E\u793A\u503C"+val.value)
        ];
    },
    buttons: [{
        text: "\u5173\u95ED\u6B64\u6309\u94AE", click: () => {
            alert("\u70B9\u51FB\u6B64\u6309\u94AE\u5C31\u5173\u95ED");
            formApi.feedback.dialog("close")
        }, type: "danger"
    }]
}) `},{title:"\u4FA7\u8FB9\u680F\u4EA4\u4E92",desc:"",insertCode:`formApi.feedback.drawer({
    extendParams:{size:"70%",position:"right",style:{height:"100%",minWidth:'80%'}},
    contextRender: ({h, resolve}) => {
        return [
            h("span","\u5206\u914D\u4EBA\u5458222\uFF1A"),
            h(resolve("AwsuiButton"), {onClick: e => alert(231)}, ()=>"\u6309\u94AE\u793A\u4F8B333")
        ]
    }
})`},{title:"\u6A2A\u5E45\u63D0\u793A",desc:"",insertCode:`formApi.feedback.bannerMsg([{
  extendParams: {type: "success", center: true, closable: true},
  contextRender: ({h, resolve}) => {
    return [
      h("span", {innerText: "\u8FD9\u662F\u4E00\u4E2A\u6D4B\u8BD5"}),
      h(resolve("AwsuiButton"), {onClick: e => alert(231)}, () => "\u6309\u94AE\u793A\u4F8B")
    ]
  },
}, {
  extendParams: {type: "warning", closable: false},
  html: "\u652F\u6301HTML<br>\u53EF\u4EE5\u652F\u6301"
}, {
  extendParams: {type: "error", center: true, closable: true},
  message: "\u666E\u901A<div>\u6587\u672C</div>"
}])`}],s=[{id:"1",category:"\u53CD\u9988",content:r}],i={change:[s[0],{id:"2",category:"\u529F\u80FD\u65B9\u6CD5",content:[{title:"\u83B7\u53D6\u6570\u636E",insertCode:"this.ui().getVal()",desc:""},{title:"\u8BBE\u7F6E\u6570\u636E",insertCode:'this.ui().setVal("")',desc:""}]}]},n=t=>{const u=i[t]?i[t]:s,e=[].concat(u);return e.push({id:"095218",category:"\u9AD8\u7EA7",content:l}),e},c=(t,u,e,a)=>{u==null&&(u=t.boDefId);const o=t.event.relation;if(o[u]&&o[u][e]&&o[u][e][a])return o[u][e][a]};export{n as buildHelpModelByType,c as findEventVAction};
