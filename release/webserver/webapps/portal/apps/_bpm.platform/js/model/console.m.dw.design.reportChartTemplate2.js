$.extend(true, dataManager, {
	coordinateSystem : {
		replaceSpecilStr : function(str) {
			return str.replace(/awsui-checkboxtemp/g, "awsui-checkbox").replace(/awsui-radiotemp/g, "awsui-radio").replace(/awsui-selecttemp/g, "awsui-select");
		},
		appendTemplate : function(dialog, type, nodeSetting) {
			var data = nodeSetting.coordinateData;
			var coorTbody = dialog.find("#coordinate");
			this.coorTbody = coorTbody;
			this.type = type;
			var template = $("#coordinateSystem div[name=" + type + "]").html();
			coorTbody.html(this.replaceSpecilStr(template.replace(/<tr><td>replaceHold<\/td><\/tr>/g,$("#itemStyleDialog tbody[name=item_textStyle]").html().replace(/<#ehide>/g,"display:none;"))));
			this.bindEvent();
			if (type == "2d") {
				if(dataManager.line.defaultTool == null){
					dataManager.line.defaultTool  =  new  dataManager.getDefaultParams(dataManager.line.defaultVal);
				}
				var defaultTool = dataManager.line.defaultTool;
				coorTbody.find("#width").val(defaultTool.getValue(data, "width"));
				coorTbody.find("#height").val(defaultTool.getValue(data, "height"));
				coorTbody.find("#top").val(defaultTool.getValue(data, "top"));
				coorTbody.find("#left").val(defaultTool.getValue(data, "left"));
				coorTbody.find("input[name=xname]").val(unescape(defaultTool.getValue(data, "xname")));
				coorTbody.find("input[name=yname]").val(unescape(defaultTool.getValue(data, "yname")));
				coorTbody.find("#xposition").customSelect(defaultTool.getValue(data, "xposition"));
				coorTbody.find("#yposition").customSelect(defaultTool.getValue(data, "yposition"));
				coorTbody.find("#rotatex").val(defaultTool.getValue(getVarByPath(data,"xAxis,axisLabel"), "rotate"));
				coorTbody.find("#marginx").val(defaultTool.getValue(getVarByPath(data,"xAxis,axisLabel"), "margin"));
				coorTbody.find("#rotatey").val(defaultTool.getValue(getVarByPath(data,"yAxis,axisLabel"), "rotate"));
				coorTbody.find("#marginy").val(defaultTool.getValue(getVarByPath(data,"yAxis,axisLabel"), "margin"));
				coorTbody.find("#inverse").check("option", "checked", defaultTool.getValue(data, "inverse"));
				if (defaultTool.getValue(data, "rotate") == "v"){
					coorTbody.find("#rov").check("option", "checked", true);
				}
			}
			if (type == "map") {
				if(dataManager.map.defaultTool == null){
					dataManager.map.defaultTool  =  new  dataManager.getDefaultParams(dataManager.map.defaultVal);
				}
				var defaultTool = dataManager.map.defaultTool;
				coorTbody.find("#width").val(defaultTool.getValue(data, "width"));
				coorTbody.find("#height").val(defaultTool.getValue(data, "height"));
				coorTbody.find("#top").val(defaultTool.getValue(data, "top"));
				coorTbody.find("#left").val(defaultTool.getValue(data, "left"));
				coorTbody.find("#color").val(defaultTool.getValue(data, "color"));
				coorTbody.find("#roam").check("option", "checked", defaultTool.getValue(data, "roam"));
				coorTbody.find("#mapJSPath").select2({
					tags : true
				});
				setSelect2Val(coorTbody.find("#mapJSPath"), defaultTool.getValue(data, "mapJSPath"));
			}
			if (type == "radar") {
				if(dataManager.radar.defaultTool == null){
					dataManager.radar.defaultTool  =  new  dataManager.getDefaultParams(dataManager.radar.defaultVal);
				}
				var defaultTool = dataManager.radar.defaultTool;
				coorTbody.find("#radius").val(defaultTool.getValue(data, "radius"));
				var center = defaultTool.getValue(data, "center");
				coorTbody.find("#centerh").val(center[0]);
				coorTbody.find("#centerv").val(center[1]);
				coorTbody.find("#shape").customSelect(defaultTool.getValue(data, "shape"));
				coorTbody.find("#splitNumber").val(defaultTool.getValue(data, "splitNumber"));
				coorTbody.find("#startAngle").val(defaultTool.getValue(data, "startAngle"));
				coorTbody.find("#max").val(defaultTool.getValue(data, "max"));
				//

				//radius : "55%",
				//center : [ "50%", "50%" ]
				//coorTbody.find("#roam").check("option", "checked", defaultTool.getValue(data, "roam"));
			}

		},
		bindEvent : function() {
			this.coorTbody.find(".awsui-checkbox,.awsui-radio").check();
			this.coorTbody.find(".awsui-select").customSelect();
			if (this.type == "2d") {

			}
			if (this.type == "map") {

			}
			// this.dialog.find("#coordinate");
		},
		getCoordJson : function() {
			var coorTbody = this.coorTbody;
			var coor = {};
			if (this.type == "2d") {
				var rotate = coorTbody.find("#roh").prop("checked") ? "h" : "v";
				var defaultTool = dataManager.line.defaultTool;
				var axisLabelx = defaultTool.setParam({
					setNumValue:{
						rotate : coorTbody.find("#rotatex").val(),
						margin : coorTbody.find("#marginx").val()
					}
				});
				var axisLabely = defaultTool.setParam({
					setNumValue:{
						rotate : coorTbody.find("#rotatey").val(),
						margin : coorTbody.find("#marginy").val()
					}
				});
				var values = defaultTool.setParam({
					setValue:{
						width : defaultTool.getStrValue(coorTbody.find("#width").val(), "width"),
						height : defaultTool.getStrValue(coorTbody.find("#height").val(), "height"),
						top : defaultTool.getStrValue(coorTbody.find("#top").val(), "top"),
						left : defaultTool.getStrValue(coorTbody.find("#left").val(), "left"),
						xname : defaultTool.getStrValue(coorTbody.find("#xname").val(), "xname"),
						yname : defaultTool.getStrValue(coorTbody.find("#yname").val(), "yname"),
						xposition : coorTbody.find("#xposition").val(),
						yposition : coorTbody.find("#yposition").val(),
						inverse : coorTbody.find("#inverse").prop("checked"),
						rotate : rotate
					}
				});

				if(axisLabelx != null){
					values.xAxis = {
							axisLabel:axisLabelx
					}
				}
				if(axisLabely != null){
					values.yAxis = {
							axisLabel:axisLabely
					}
				}
				return {coordinateData:values};
			}
			if (this.type == "map") {
				var defaultTool = dataManager.map.defaultTool;
				var mapType = $(coorTbody.find("#mapJSPath").select2('data')[0].element).attr("mapType");
				var mapJSPath = defaultTool.getStrValue(coorTbody.find("#mapJSPath").val(), "mapJSPath");
				var values = {
					width : defaultTool.getStrValue(coorTbody.find("#width").val(), "width"),
					height : defaultTool.getStrValue(coorTbody.find("#height").val(), "height"),
					top : defaultTool.getStrValue(coorTbody.find("#top").val(), "top"),
					left : defaultTool.getStrValue(coorTbody.find("#left").val(), "left"),
					roam : coorTbody.find("#roam").prop("checked"),
					color : coorTbody.find("#color").val(),
					mapJSPath : mapJSPath,
					mapType : mapType
				}
				return {coordinateData:values};
			}

			if (this.type == "radar") {
				var defaultTool = dataManager.radar.defaultTool;
				var centerh = coorTbody.find("#centerh").val();
				var centerv = coorTbody.find("#centerv").val();
				var center = defaultTool.getStrValue(null, "center");
				center = [ centerh != "" ? centerh : center[0], centerv != "" ? centerv : center[1] ];
				var values = {
					radius : defaultTool.getStrValue(coorTbody.find("#radius").val(), "radius"),
					center : center,
					shape:defaultTool.getStrValue(coorTbody.find("#shape").val(), "shape"),
					splitNumber:defaultTool.getStrValue(coorTbody.find("#splitNumber").val(), "splitNumber"),
					startAngle:defaultTool.getStrValue(coorTbody.find("#startAngle").val(), "startAngle"),
					max:defaultTool.getStrValue(coorTbody.find("#max").val(), "max")
				}
				return {coordinateData:values};
			}

		}
	},
	// 散点图开始
	scatter : {
		type : "scatter",
		typeDialog : "scatterSetDialog",
		nodeParam : "scatterParam",
		init : function() {
			if (!this.once) {
				var extendPie = {};
				$.extend(true, extendPie, dataManager.pie);
				this.once = true;
				$.extend(true, extendPie, dataManager.scatter);
				var newObj = dataManager.scatter = extendPie;
				return newObj;
			}
		},
		bindEvent : function(data) {
			var node = $("div[name=nodes]:last");
			node.find(".awsui-select").customSelect();
			var defaultVal;
			if (data != null) {
				defaultVal = data.zAxisColumn;
			}
			var select2o = node.find("select[name=z]");
			// dataManager.renderCombox(node.find("input[name=y]"));
			select2o.select2();
			setSelect2Val(select2o, defaultVal);
		},
		defaultVal : {
			stack : "",
			width : "85%",
			height : "78%",
			left : "8%",
			symbolSize : 16,
			top : "12%"
		},
		buildNodeParam:function(nodeSetting,button,nodeParam,node){
			var that = this;
			itemStyleManager.init({
				obj : nodeParam,
				type : this.type,
				elements : [],
				nodeSetting : nodeSetting
			});
			var baseParam = nodeParam.find("div[name=base]");
			var coordinate = node.find("select[name=coordinateSystem]").val() ;
			if(coordinate =="cartesian2d"){
				dataManager.coordinateSystem.appendTemplate(baseParam, "2d", nodeSetting);
			}else if(coordinate== "map"){
				dataManager.coordinateSystem.appendTemplate(baseParam, "map", nodeSetting);
			}
			var select2o = baseParam.find("#category");
			select2o.html(dataManager.buildOptionHtml(showValues,1));
			select2o.select2();
			setSelect2Val(select2o, this.defaultTool.getValue(nodeSetting, "category"));
			baseParam.find("#symbolSize").val( this.defaultTool.getHtmlStrByObj(nodeSetting.symbolSize,"symbolSize"));
			
			baseParam.find("textarea[name=extendJSON]").val(unescape(this.defaultTool.getValue(nodeSetting, "extendJSON")));
			if (!(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth)) {
				button[0].getValue = function (baseParam, that) {
					var values = dataManager.coordinateSystem.getCoordJson();
					var cates = getSelect2Val(baseParam.find("#category"), "id");
					var symbolSize = that.defaultTool.buildObjByHtml(baseParam.find("#symbolSize"));
					cates = cates.length == 0 ? null : cates.join(",");
					$.extend(true, values, {
						symbolSize: symbolSize,
						category: cates,
						extendJSON: that.defaultTool.getStrValue(escape(baseParam.find("textarea[name=extendJSON]").val()), "extendJSON")
					});
					return values;
				}
			}
		},
		template : function(data) {
			var seriesName, xAxisColumn, yAxisColumn, zAxisColumn,seriesCategory,coordinateSystem;
			if (data != null) {
				seriesName = data.seriesName, yAxisColumn = data.yAxisColumn, xAxisColumn = data.xAxisColumn, zAxisColumn = data.zAxisColumn,seriesCategory=data.seriesCategory,coordinateSystem=data.coordinateSystem;
			}
			var index = $("div[name=nodes]").length + 1;
			var first = "";
			if (index == 1) {
				first = "first";
			}
			if (seriesName == "" || seriesName == null) {
				seriesName = "数据" + index;
			}

			
			
			var html = "<div name = \"nodes\" class=\"series " + first + "\" type=\"" + this.type + "\" index=\"" + index + "\">";
			html += "	<div class=\"stitle\">";
			html += "		<div class='titleText' onclick=\"dataManager.pie.clickName(this)\" >" + seriesName + "</div>";
			html += "		<input   class=\"awsui-input\" maxlength=\"10\" onblur=\"dataManager.pie.blurName(this)\"  type=\"text\" style=\"\"  name=\"seriesName\"  value=\"" + seriesName + "\" />";
			html +=  this.buildButton(index);
			html += "	</div>";
			html += "	<div class=\"node\">";
			html += "		<table  width=\"100%\" cellspacing=0 cellpadding=0>";
			html += "			<tr>";
			html += "				<td>";
			html += "					<div class=\"param first\">";
			html += "						<div class=\"pLable\">坐标系</div>";
			html += "						<div class=\"pValue\">";
			html += "						     <select   class=\"awsui-select awsui-select-nofit\"  style=\"width:180px;\"  name=\"coordinateSystem\">";
			html += "						     	<option value=\"cartesian2d\" "+(coordinateSystem=="cartesian2d"?"selected":"")+">二维直角坐标系</option>";
			html += "						     	<option value=\"map\" "+(coordinateSystem=="map"?"selected":"")+">地理坐标系</option>";
			html += "							</select>";
			html += "						</div>";
			html += "					</div>";
			html += "				</td>";
			html += "			</tr>";
			html += "			<tr>";
			html += "				<td>";
			html += "					<div class=\"param first\">";
			html += "						<div class=\"pLable\" title='配置X纵轴坐标值'>X横轴</div>";
			html += "						<div class=\"pValue\">";
			html += "							 <select   class=\"awsui-select\" awsui-select-nofit  style=\"width:180px;\"  name=\"x\">";
			html += dataManager.buildOptionHtml(getValues,2, xAxisColumn);
			html += dataManager.buildOptionHtml(showValues,1, xAxisColumn);
			html += "							 </select> ";
			//html += "						     <img style=\"cursor:pointer;float:right;margin-top: 5px;\"  onclick=\"dataManager.pie.otherSetting(this,0)\"  src=\"../commons/js/jquery/themes/default/ui/images/menu_report.png\">";
			html += "						</div>";
			html += "					</div>";
			html += "				</td>";
			html += "			</tr>";
			html += "			<tr>";
			html += "				<td>";
			html += "					<div class=\"param\">";
			html += "						<div class=\"pLable\" title='配置Y纵轴坐标值'>Y纵轴</div>";
			html += "						<div class=\"pValue\">";
			html += "						     <select   class=\"awsui-select awsui-select-nofit\"  style=\"width:180px;\"  name=\"y\">";
			html += dataManager.buildOptionHtml(getValues,2, yAxisColumn);
			html += dataManager.buildOptionHtml(showValues,1, yAxisColumn);
			html += "							</select>";
			// html += "<input type=\"text\" class=\"awsui-combobox\" style=\"width:180px;\" name=\"y\"/>";
			//html += "						     <img style=\"cursor:pointer;float:right;margin-top: 5px;\"  onclick=\"dataManager.pie.otherSetting(this,1)\"  src=\"../commons/js/jquery/themes/default/ui/images/menu_report.png\">";
			html += "						</div>";
			html += "					</div>";
			html += "				</td>";
			html += "			</tr>";
			html += "			<tr>";
			html += "				<td>";
			html += "					<div class=\"param\">";
			html += "						<div class=\"pLable\" title='配置值'>Z辅轴</div>";
			html += "						<div class=\"pValue\">";

			html += "						     <select   class=\"js-example-basic-multiple\"  multiple=\"multiple\"  style=\"width:180px;\"  name=\"z\">";
			html += dataManager.buildOptionHtml(getValues,2, zAxisColumn);
			html += "							</select>";
			
			//html += "						     <img style=\"cursor:pointer;float:right;margin-top: 5px;\"  onclick=\"dataManager.pie.otherSetting(this,1)\"  src=\"../commons/js/jquery/themes/default/ui/images/menu_report.png\">";
			html += "						</div>";
			html += "					</div>";
			html += "				</td>";
			html += "			</tr>";
			html += "			<tr>";
			html += "				<td>";
			html += "					<div class=\"param\">";
			html += "						<div class=\"pLable\" title='配置分类'>系列分类</div>";
			html += "						<div class=\"pValue\">";
			html += "						     <select   class=\"awsui-select awsui-select-nofit\"  style=\"width:180px;\"  name=\"seriesCategory\">";
			html += "						     <option value=\"\">不分类</option>";
			html += dataManager.buildOptionHtml(showValues,1, seriesCategory);
			html += "							</select>";
			html += "						     <svg class=\"icon\" style=\"margin-top: 5px;\"  for=\"seriesCategory\"  onclick=\"dataManager.pie.otherSetting(this)\"><use xlink:href=\"#icon-menu\"/></svg>";
			html += "						</div>";
			html += "					</div>";
			html += "				</td>";
			html += "			</tr>";
			html += "		</table>";
			html += "	</div>";
			html += "</div>";
			return html;
		},
		getJson : function(node) {
			//cartesian2d二维的直角坐标系
//			refreshCoordinate:function(node){
//				var coordinateSystems = $("select[name=coordinateSystem]");
//				if(coordinateSystems > 0){
//					var html = "";
//					$("option[pub=true]") 
//					coordinateSystems.each(function(i){
//						var pub = $(this).find("option[value="+$(this).val()+"]").attr("pub");
//						if(!pub){
//							
//							html += "<option pub=true value=\""+i+"\">与第"+(i+1)+"个共用坐标系</option>";
//						}
//					});
//				}
//				var html = "";
//				$("#dataArea div[name=nodes]").each(function(i){
//					html += "<option public=true value=\""+i+"\">与第"+(i+1)+"个共用坐标系</option>";
//				});
//			}
			var z = getSelect2Val(node.find("select[name=z]"),"id");
			return {
				coordinateSystem : node.find("select[name=coordinateSystem]").val(),
				xAxisColumn : node.find("select[name=x]").val(),
				yAxisColumn : node.find("select[name=y]").val(),
				zAxisColumn : z.join(","),
				seriesCategory : node.find("select[name=seriesCategory]").val()
			}
		}
	},
// 散点图结束
// 雷达图开始
	radar : {
		type : "radar",
		typeDialog : "radarSetDialog",
		nodeParam : "radarParam",
		init : function() {
			if (!this.once) {
				var extendPie = {};
				$.extend(true, extendPie, dataManager.pie);
				this.once = true;
				$.extend(true, extendPie, dataManager.radar);
				var newObj = dataManager.radar = extendPie;
				return newObj;
			}
		},
		bindEvent : function(data) {
			var node = $("div[name=nodes]:last");
			node.find(".awsui-select").customSelect();
			var defaultVal;
			if (data != null) {
				defaultVal = data.yAxisColumn;
			}
			var select2o = node.find("select[name=y]");
			// dataManager.renderCombox(node.find("input[name=y]"));
			select2o.select2();
			setSelect2Val(select2o, defaultVal);
			select2o.on('select2:unselecting', function(evt) {
				if (select2o.select2('data').length < 2) {
					$.simpleAlert("至少选中一个值不能删除", "info", 1000)
					return false;
				}
				return true;
			});
		},
		defaultVal : {
			radius : "55%",
			shape : "polygon",
			splitNumber:5,
			startAngle:90,
			center : [ "50%", "50%" ]
		},
		buildNodeParam:function(nodeSetting,button,nodeParam){
			var that = this;
			itemStyleManager.init({
				obj : nodeParam,
				type : this.type,
				elements : [],
				nodeSetting : nodeSetting
			});
			var baseParam = nodeParam.find("div[name=base]");
			dataManager.coordinateSystem.appendTemplate(baseParam, "radar", nodeSetting);
			baseParam.find("textarea[name=extendJSON]").val(unescape(this.defaultTool.getValue(nodeSetting, "extendJSON")));
			if (!(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth)) {
				button[0].getValue = function (baseParam, that) {
					var values = dataManager.coordinateSystem.getCoordJson();
					$.extend(true, values, {
						extendJSON: that.defaultTool.getStrValue(escape(baseParam.find("textarea[name=extendJSON]").val()), "extendJSON")
					});
					return values;
				}
			}
		},
		template : function(data) {
			var seriesName, xAxisColumn, yAxisColumn, zAxisColumn,seriesCategory,coordinateSystem;
			if (data != null) {
				seriesName = data.seriesName, yAxisColumn = data.yAxisColumn, xAxisColumn = data.xAxisColumn, zAxisColumn = data.zAxisColumn,seriesCategory=data.seriesCategory,coordinateSystem=data.coordinateSystem;
			}
			var index = $("div[name=nodes]").length + 1;
			var first = "";
			if (index == 1) {
				first = "first";
			}
			if (seriesName == "" || seriesName == null) {
				seriesName = "数据" + index;
			}

			
			
			var html = "<div name = \"nodes\" class=\"series " + first + "\" type=\"" + this.type + "\" index=\"" + index + "\">";
			html += "	<div class=\"stitle\">";
			html += "		<div class='titleText' onclick=\"dataManager.pie.clickName(this)\" >" + seriesName + "</div>";
			html += "		<input   class=\"awsui-input\" maxlength=\"10\" onblur=\"dataManager.pie.blurName(this)\"  type=\"text\" style=\"\"  name=\"seriesName\"  value=\"" + seriesName + "\" />";
			html +=  this.buildButton(index);
			html += "	</div>";
			html += "	<div class=\"node\">";
			html += "		<table  width=\"100%\" cellspacing=0 cellpadding=0>";
			html += "			<tr>";
			html += "				<td>";
			html += "					<div class=\"param first\">";
			html += "						<div class=\"pLable\" title='配置数据分类（以此作为分组字段）'>数据分类</div>";
			html += "						<div class=\"pValue\">";
			html += "							 <select   class=\"awsui-select\" awsui-select-nofit  style=\"width:180px;\"  name=\"x\">";
			html += dataManager.buildOptionHtml(showValues,1, xAxisColumn);
			html += "							 </select> ";
			//html += "						     <img style=\"cursor:pointer;float:right;margin-top: 5px;\"  onclick=\"dataManager.pie.otherSetting(this,0)\"  src=\"../commons/js/jquery/themes/default/ui/images/menu_report.png\">";
			html += "						</div>";
			html += "					</div>";
			html += "				</td>";
			html += "			</tr>";
			html += "			<tr>";
			html += "				<td>";
			html += "					<div class=\"param\">";
			html += "						<div class=\"pLable\" title='配置值'>值</div>";
			html += "						<div class=\"pValue\">";
			html += "						     <select   class=\"js-example-basic-multiple\"  multiple=\"multiple\"  style=\"width:180px;\"  name=\"y\">";
			html += dataManager.buildOptionHtml(getValues,2, yAxisColumn,true);
			html += "							</select>";
			html += "						     <svg class=\"icon\" style=\"margin-top: 5px;\"  for=\"yAxisColumn\"  onclick=\"dataManager.pie.otherSetting(this)\"><use xlink:href=\"#icon-menu\"/></svg>";
			html += "						</div>";
			html += "					</div>";
			html += "				</td>";
			html += "			</tr>";
			
			//如果不能生成多个坐标系，意义不大
//			html += "			<tr>";
//			html += "				<td>";
//			html += "					<div class=\"param\">";
//			html += "						<div class=\"pLable\" title='配置条件分类（以此分类作为条件）'>Z辅轴</div>";
//			html += "						<div class=\"pValue\">";
//
//			html += "							 <select   class=\"awsui-select\" awsui-select-nofit  style=\"width:180px;\"  name=\"z\">";
//			html += dataManager.buildOptionHtml(showValues,1, xAxisColumn);
//			html += "							 </select> ";
//			
//			html += "						     <img style=\"cursor:pointer;float:right;margin-top: 5px;\"  onclick=\"dataManager.pie.otherSetting(this,1)\"  src=\"../commons/js/jquery/themes/default/ui/images/menu_report.png\">";
//			html += "						</div>";
//			html += "					</div>";
//			html += "				</td>";
//			html += "			</tr>";
			html += "		</table>";
			html += "	</div>";
			html += "</div>";
			return html;
		},
		getJson : function(node) {
			var y = getSelect2Val(node.find("select[name=y]"),"id");
			return {
				xAxisColumn : node.find("select[name=x]").val(),
				yAxisColumn :  y.join(","),
				zAxisColumn : node.find("select[name=z]").val()
			}
		}
	},
// 雷达图结束
// 矩阵树图开始
treemap : {
			type : "treemap",
			typeDialog : "treemapSetDialog",
			nodeParam : "treemapParam",
			init : function() {
				if (!this.once) {
					var extendPie = {};
					$.extend(true, extendPie, dataManager.pie);
					this.once = true;
					$.extend(true, extendPie, dataManager.treemap);
					var newObj = dataManager.treemap = extendPie;
					return newObj;
				}
			},
			bindEvent : function(data) {
				var node = $("div[name=nodes]:last");
				node.find(".awsui-select").customSelect();
				var select2o = node.find("select[name=otherParam]");
				select2o.select2();
				setSelect2Val(select2o, data != null ? data.otherParam : null);
				select2o = node.find("select[name=getValue]");
				select2o.select2({tags:true});
				setSelect2Val(select2o,  data != null ? data.getValue.replace(/(^\$\[)|(\]$)/g,"") : null);
			},
			defaultVal : {
				height:"",
				width:"",
				left:"",
				top:"",
				leafDepth:"",
				visibleMin:""
			},
			buildNodeParam:function(nodeSetting,button,nodeParam){
				var that = this;
				itemStyleManager.init({
					obj : nodeParam,
					type : this.type,
					elements : [],
					nodeSetting : nodeSetting
				});
				var baseParam = nodeParam.find("div[name=base]");
				baseParam.find("#width").val(this.defaultTool.getValue(nodeSetting, "width"));
				baseParam.find("#height").val(this.defaultTool.getValue(nodeSetting, "height"));
				baseParam.find("#top").val(this.defaultTool.getValue(nodeSetting, "top"));
				baseParam.find("#left").val(this.defaultTool.getValue(nodeSetting, "left"));
				baseParam.find("#leafDepth").customSelect(this.defaultTool.getValue(nodeSetting, "leafDepth"));
				baseParam.find("#visibleMin").val(this.defaultTool.getValue(nodeSetting, "visibleMin"));
				baseParam.find("textarea[name=extendJSON]").val(unescape(this.defaultTool.getValue(nodeSetting, "extendJSON")));
				if (!(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth)) {
					button[0].getValue = function (baseParam, that) {
						var values = {
							width: that.defaultTool.getStrValue(baseParam.find("#width").val(), "width"),
							height: that.defaultTool.getStrValue(baseParam.find("#height").val(), "height"),
							top: that.defaultTool.getStrValue(baseParam.find("#top").val(), "top"),
							left: that.defaultTool.getStrValue(baseParam.find("#left").val(), "left"),
							leafDepth: that.defaultTool.getStrValue(baseParam.find("#leafDepth").val(), "leafDepth"),
							visibleMin: that.defaultTool.getStrValue(baseParam.find("#visibleMin").val(), "visibleMin"),
							extendJSON: that.defaultTool.getStrValue(escape(baseParam.find("textarea[name=extendJSON]").val()), "extendJSON")
						};
						return values;
					}
				}
			},
//			treemapHelp : function(indx){
//				$.confirm({
//					title : "提示",
//					content : "此操作会覆盖原有数据的配置，是否继续？",
//					model : true,
//					onConfirm : function() {
//						var node = $("#dataArea div[index="+indx+"]");
//						node.find
//					}
//				});
//			},
			template : function(data) {
				var seriesName, xAxisColumn, yAxisColumn, rootCondition="",getValue,otherParam,showName;
				if (data != null) {
					seriesName = data.seriesName, yAxisColumn = data.yAxisColumn,getValue = data.getValue.replace(/(^\$\[)|(\]$)/g,""), xAxisColumn = data.xAxisColumn, rootCondition = data.rootCondition,otherParam=data.otherParam,showName = data.showName;
				}
				var index = $("div[name=nodes]").length + 1;
				var first = "";
				if (index == 1) {
					first = "first";
				}
				if (seriesName == "" || seriesName == null) {
					seriesName = "数据" + index;
				}

				
				
				var html = "<div name = \"nodes\" class=\"series " + first + "\" type=\"" + this.type + "\" index=\"" + index + "\">";
				html += "	<div class=\"stitle\">";
				html += "		<div class='titleText' onclick=\"dataManager.pie.clickName(this)\" >" + seriesName + "</div>";
				html += "		<input   class=\"awsui-input\" maxlength=\"10\" onblur=\"dataManager.pie.blurName(this)\"  type=\"text\" style=\"\"  name=\"seriesName\"  value=\"" + seriesName + "\" />";
				html +=  this.buildButton(index);
				html += "	</div>";
				html += "	<div class=\"node\">";
				html += "		<table  width=\"100%\" cellspacing=0 cellpadding=0>";
				html += "			<tr>";
				html += "				<td>";
				html += "					<div class=\"param first\">";
				html += "						<div class=\"pLable\" title='把[子数据字段名的值 = 父数据字段名的值]条件作为父子关系'>父数据字段名</div>";//&nbsp;<img onclick=\"dataManager.treemap.treemapHelp("+index+")\" src=\"../commons/img/help_16.png\" style=\"cursor: help;\" awsui-qtip=\"重置一个部门表的示例（运行需要在数据源中选择SQL数据源并配置ORGDEPARTMENT表）\">
				html += "						<div class=\"pValue\">";
				html += "							 <select   class=\"awsui-select awsui-select-nofit\"  style=\"width:180px;\"  name=\"x\">";
				html += dataManager.buildColumnsOptionHtml(xAxisColumn);
				html += "							 </select> ";
				//html += "						     <img style=\"cursor:pointer;float:right;margin-top: 5px;\"  onclick=\"dataManager.pie.otherSetting(this,0)\"  src=\"../commons/js/jquery/themes/default/ui/images/menu_report.png\">";
				html += "						</div>";
				html += "					</div>";
				html += "				</td>";
				html += "			</tr>";
				html += "			<tr>";
				html += "				<td>";
				html += "					<div class=\"param\">";
				html += "						<div class=\"pLable\" title='把[子数据字段名的值 = 父数据字段名的值]条件作为父子关系'>子数据字段名</div>";
				html += "						<div class=\"pValue\">";
				html += "						     <select    class=\"awsui-select awsui-select-nofit\"   style=\"width:180px;\"  name=\"y\">";
				html += dataManager.buildColumnsOptionHtml(yAxisColumn);
				html += "							</select>";
				//html += "						     <img style=\"cursor:pointer;float:right;margin-top: 5px;\"  onclick=\"dataManager.pie.otherSetting(this,1)\"  src=\"../commons/js/jquery/themes/default/ui/images/menu_report.png\">";
				html += "						</div>";
				html += "					</div>";
				html += "				</td>";
				html += "			</tr>";

				html += "			<tr>";
				html += "				<td>";
				html += "					<div class=\"param\">";
				html += "						<div class=\"pLable\" title='输入一个sql条件，使此条件的数据作为根数据'>根节点条件</div>";
				html += "						<div class=\"pValue\">";
	
				html += "							 <input   class=\"awsui-textbox\" awsui-select-nofit  style=\"width:170px;\"  name=\"rootCondition\" value=\""+rootCondition+"\">";
				
				html += "						</div>";
				html += "					</div>";
				html += "				</td>";
				html += "			</tr>";
				html += "			<tr>";
				html += "				<td>";
				html += "					<div class=\"param\">";
				html += "						<div class=\"pLable\">显示名称</div>";
				html += "						<div class=\"pValue\">";
				html += "						     <select    class=\"awsui-select awsui-select-nofit\"   style=\"width:180px;\"  name=\"showName\">";
				html += dataManager.buildColumnsOptionHtml(showName);
				html += "							</select>";
				html += "						     <svg class=\"icon\" style=\"margin-top: 5px;\"  for=\"showName\"  onclick=\"dataManager.pie.otherSetting(this)\"><use xlink:href=\"#icon-menu\"/></svg>";
				html += "						</div>";
				html += "					</div>";
				html += "				</td>";
				html += "			</tr>";
				html += "			<tr>";
				html += "				<td>";
				html += "					<div class=\"param\">";
				html += "						<div class=\"pLable\" title=\"选择一个字段的值（数值），或输入一条sql语句来获取，例如：SELECT COUNT(ID) as value FROM ORGUSER WHERE DEPARTMENTID = '$[ID]'；（其中$[ID]表示查询结果中获取字段ID的值，<font color =red>注：值必须指定为【as value】</font>）\">值</div>";
				html += "						<div class=\"pValue\">";
				html += "						     <select   class=\"js-example-basic-multiple\"     style=\"width:180px;\"  name=\"getValue\">";
				html += dataManager.buildColumnsOptionHtml(getValue);
				html += "							</select>";
				//html += "						     <img style=\"cursor:pointer;float:right;margin-top: 5px;\"  onclick=\"dataManager.pie.otherSetting(this,1)\"  src=\"../commons/js/jquery/themes/default/ui/images/menu_report.png\">";
				html += "						</div>";
				html += "					</div>";
				html += "				</td>";
				html += "			</tr>";
				html += "			<tr style='display:none;'>";
				html += "				<td>";
				html += "					<div class=\"param\">";
				html += "						<div class=\"pLable\" >附加属性</div>";
				html += "						<div class=\"pValue\">";

				html += "						     <select   class=\"js-example-basic-multiple\"  multiple=\"multiple\"  style=\"width:180px;\"  name=\"otherParam\">";
				html += dataManager.buildColumnsOptionHtml(otherParam);
				html += "							</select>";
				
				html += "						</div>";
				html += "					</div>";
				html += "				</td>";
				html += "			</tr>";
				html += "		</table>";
				html += "	</div>";
				html += "</div>";
				return html;
			},
			getJson : function(node) {
				var otherParam = getSelect2Val(node.find("select[name=otherParam]"),"id");
				var  getVs = node.find("select[name=getValue]").select2('data')
				var getValue;
				for(var i=0,size=getVs.length;i<size;i++){
					var val = getVs[i];
					if(!$(val.element).attr("data-select2-tag")){
						getValue = "$["+val.id+"]";
					}else{
						getValue = val.id;
					}
				}
				return {
					xAxisColumn : node.find("select[name=x]").val(),
					yAxisColumn :  node.find("select[name=y]").val(),
					rootCondition : node.find("input[name=rootCondition]").val(),
					showName : node.find("select[name=showName]").val(),
					getValue : getValue,
					otherParam : otherParam.join(",")
				}
			}
		}
	// 矩阵树图结束
});