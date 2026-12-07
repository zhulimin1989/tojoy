/**
 * <I18N#表单设计器的布局模板变量定义>
 */

//Div容器
var container = "<div id='container' style='margin:0 auto;width:100%;height:100%;'>&nbsp;</div>";
//var divContainer = "<div style='height:330px;width:300px;'><p></p></div><p></p>";
var tabContainer = "<div class='aws-form-ux-tab' contentid='tabcontent_' id='aws-form-ux-tab_' name='aws-form-ux-tab_' cookie='true' onbeforechange='AWSFormEvent.tabBeforeChangeEvent' onchange='AWSFormEvent.tabChangeEvent'>";
tabContainer += "<span class='formtab_prev hide' ></span>";
tabContainer += "<a tit='tab1' class='active'><span>&nbsp;Tab1</span></a>";
tabContainer += "<a tit='tab2'>&nbsp;Tab2</a>";
tabContainer += "<a tit='tab3'>&nbsp;Tab3</a>";
// tabContainer += "<span type='button' class='addbtn'>&nbsp;</span>";
// tabContainer += "<span type='button' class='delbtn'>&nbsp;</span>";
tabContainer += "<span class='formtab_next hide'></span>";
tabContainer += "</div>";
tabContainer += "<div id='tabcontent_' class='aws-form-ux-tab-content'>";
tabContainer += "    <div tit='tab1' class='aws-form-ux-tab-item'>";
tabContainer += "        <p class='tabP focus-Hightlight'>Tab1</p>";
tabContainer += "    </div>";
tabContainer += "    <div tit='tab2' class='aws-form-ux-tab-item tab-display'>";
tabContainer += "        <p class='tabP'>Tab2</p>";
tabContainer += "    </div>";
tabContainer += "    <div tit='tab3' class='aws-form-ux-tab-item tab-display'>";
tabContainer += "        <p class='tabP'>Tab3</p>";
tabContainer += "    </div>";
tabContainer += "</div>";
tabContainer += "<p></p>";
tabContainer += "<script id='script_tabcontent' type='text/javascript'>\n";
tabContainer += "initAWSUITab('tabcontent_');\n";
tabContainer += "</script>";
//布局
//<I18N#手风琴>
var accordion = "<div class='aws-form-ux-accordion-container' onexpand='AWSFormEvent.accordionExpandEvent'>";
accordion += "    <div id='accordion_1' class='aws-form-ux-accordion'><a tit='' class='aws-form-ux-accordion-title' for='accordion_title_1'>" + 标题 + "1</a>";
accordion += "        <div class='aws-form-ux-accordion-content'>";
accordion += "            <div class='aws-form-ux-accordion-item focus-Hightlight' for='accordion_title_1'>" + 子项 + "1</div>";
accordion += "        </div><a tit='' class='aws-form-ux-accordion-title' for='accordion_title_2'>" + 标题 + "2</a>";
accordion += "        <div class='aws-form-ux-accordion-content'>";
accordion += "            <div class='aws-form-ux-accordion-item' for='accordion_title_2'>" + 子项 + "2</div>";
accordion += "        </div><a tit='' class='aws-form-ux-accordion-title' for='accordion_title_3' >" + 标题 + "3</a>";
accordion += "        <div class='aws-form-ux-accordion-content'>";
accordion += "            <div class='aws-form-ux-accordion-item' for='accordion_title_3'>" + 子项 + "3</div>";
accordion += "        </div>";
accordion += "    </div>";
accordion += "</div>";
accordion += "<script id='script_accordion'>\n";
accordion += "$('#accordion_1').accordion({\n";
accordion += "    showIcon: false,\n";
accordion += "    autoHeight: true\n";
accordion += "});\n";
accordion += "</script>\n";
//"<div class='aws-form-ux-accordion-container'><div id='accordion_1' class='aws-form-ux-accordion'><a tit='' class='aws-form-ux-accordion-title' for='accordion_title_1'>标题1</a><div class='aws-form-ux-accordion-content'><div class='aws-form-ux-accordion-item'  for='accordion_title_1' >子项1</div></div><a tit='' for='accordion_title_2'>标题2</a><div><div for='accordion_title_2' style='margin:10px;'>子项2</div></div><a tit='' for='accordion_title_3'>标题3</a><div><div style='margin:10px;' for='accordion_title_3'>子项3</div></div></div></div><script>$('#accordion_1').accordion({showIcon:false});</script>";
//一行一列
var columnOne = getTable(5, 1);
//一行两列
var columnTow = getTable(5, 2);
//一行三列
var columnThree = getTable(5, 3);
//一行四列
var columnFour = getTable(5, 4);
//混合排列(简单布局)
var columnComplex = "<table id='aws-form-table_' class='aws-form-ux-table'>";
columnComplex += "	<colgroup>";
columnComplex += "		<col class='aws-form-ux-title'></col>";
columnComplex += "		<col style='width:50%'></col>";
columnComplex += "		<col class='aws-form-ux-title'></col>";
columnComplex += "		<col style='width:50%'></col>";
columnComplex += "	</colgroup>";
columnComplex += "	<tr>";
columnComplex += "		<td class='aws-form-ux-title'></td>";
columnComplex += "		<td colspan='3'></td>";
columnComplex += "	</tr>";
columnComplex += "	<tr>";
columnComplex += "		<td class='aws-form-ux-title'></td>";
columnComplex += "		<td></td>";
columnComplex += "		<td class='aws-form-ux-title'></td>";
columnComplex += "		<td></td>";
columnComplex += "	</tr>";
columnComplex += "	<tr>";
columnComplex += "		<td class='aws-form-ux-title'></td>";
columnComplex += "		<td colspan='3'></td>";
columnComplex += "	</tr>";
columnComplex += "	<tr>";
columnComplex += "		<td class='aws-form-ux-title'></td>";
columnComplex += "		<td></td>";
columnComplex += "		<td class='aws-form-ux-title'></td>";
columnComplex += "		<td></td>";
columnComplex += "	</tr>";
columnComplex += "	<tr>";
columnComplex += "		<td class='aws-form-ux-title'></td>";
columnComplex += "		<td colspan='3'></td>";
columnComplex += "	</tr>";
columnComplex += "</table>";
//分组布局(复杂布局)
var columnGroup = "<table id='aws-form-title-table_' class='aws-form-ux-title-table'><tr><td><fieldset class='aws-form-ux-title-table-fieldset'><legend class='aws-form-ux-title-table-legend'>" + 此处为分组标题 + "</legend><table class='aws-form-ux-table'><tr><td class='aws-form-ux-title'></td><td></td>	<td class='aws-form-ux-title'></td>	<td></td></tr><tr>	<td class='aws-form-ux-title'></td>	<td colspan='3'></td></tr><tr>	<td class='aws-form-ux-title'></td>	<td></td>	<td class='aws-form-ux-title'></td>	<td></td></tr><tr>	<td class='aws-form-ux-title'></td>	<td colspan='3'></td></tr>	</table></fieldset></td></tr></table><table class='aws-form-ux-title-table'><tr><td><fieldset class='aws-form-ux-title-table-fieldset'><legend class='aws-form-ux-title-table-legend'>" + 此处为分组标题 + "</legend><table class='aws-form-ux-table'><tr><td class='aws-form-ux-title'></td><td></td>	<td class='aws-form-ux-title'></td>	<td></td></tr><tr>	<td class='aws-form-ux-title'></td>	<td colspan='3'></td></tr><tr><td class='aws-form-ux-title'></td>	<td></td>	<td class='aws-form-ux-title'></td>	<td></td></tr><tr>	<td class='aws-form-ux-title'></td>	<td colspan='3'></td></tr>	</table></fieldset></td></tr></table>";
//tips
var tipsDiv = "<div class='tips' style='display: block;width: 100%;background-color: #fff467;'><div class='tipsheader' style='color: #cc6600;'><span>" + 标题 + "</span></div><div  class='tipcontent'><p>" + 这里可以是自己的任意内容 + "</p></div></div>";
//分组容器
var groupDiv = "<fieldset class='aws-form-ux-title-table-fieldset'><legend class='aws-form-ux-title-table-legend'>" + 此处为分组标题 + "</legend><p class='focus-Hightlight'>&nbsp;</p></fieldset>";
//背景块
var bgBlock = "<div class='bgBlock focus-Hightlight' style='width:100%;background:#FFFFFF'><div  class='bgBlockContent'><p>" + 这里是标题盒子的任意内容 + "</p></div></div>";
var columnOne_Up = getMobileTable(5, 1);
//移动端头像区域组件
var headIconZone = "";
headIconZone += "<div class='form-head-icon-zone icon-container focus-Hightlight'>";
headIconZone += "	<div class='form-head-icon-zone left'>";
headIconZone += "		<img src='@userPhoto(@processCreateUser)'>";
headIconZone += "	</div>";
headIconZone += "	<div class='form-head-icon-zone right'>";
headIconZone += "		<div class='form-head-icon-zone name'>";
headIconZone += "			@userName(@processCreateUser)";
headIconZone += "		</div>";
headIconZone += "		<div class='form-head-icon-zone info'>";
headIconZone += "			@companyName(process)/@departmentPathName(process)";
headIconZone += "		</div><div class='form-head-icon-zone designer-show-info'>@companyName(process)...</div>";
headIconZone += "		<div class='form-head-icon-zone time'>";
headIconZone += 申请日期 + "			：@processCreateTime";
headIconZone += "		</div>";
headIconZone += "	</div>";
headIconZone += "</div>";
headIconZone += "<div class='form-grid-mobile-separator'></div>";
//隐藏字段用的容器
var hiddenFieldDiv = "";
hiddenFieldDiv += "<div class='form-hidden-field-content'>";
hiddenFieldDiv += "</div>";
//<I18N#分割线容器>
var segmentLine = "";
segmentLine += "<div class='form-segmenting-line'>";
segmentLine += "<div class='segment-title segment-line-solid focus-Hightlight' >" + 标题 + "</div>";
segmentLine += "<div class='segment-content focus-Hightlight'>" + 内容描述 + "</div>";
segmentLine += "</div>";
//分割容器
var segmentTr = "<div class='segmenttr'></div>";
//frame容器
var urlFrameContainerTy = "<div class='urlFrameContainer' ><span class='dwTempContent'>DW" + 视图窗口 + "</span><iframe></iframe></div>";
//表单数据修改 时间轴
var formDataHistory = "<div class='formDataHistory' limit=30><span class='init_history desc'>表单留痕</span><div class='icon'><i class=\"awsui-iconfont\">&#59025;</i></div></div>";
//二维码数据链
var qrCodeDataLink = "";
qrCodeDataLink += "<div class='qrCodeDataLink' style='text-align:center;height:100px;width:100px;display:inline-block;border:1px dashed #e8e8e8;'>";
qrCodeDataLink += "<i class='itemicon awsui-iconfont'  style='color:#ffffff;font-size: 100px;line-height:100px;'>&#xe77f;</i>";
qrCodeDataLink += "</div>";
/*****布局结束****/
