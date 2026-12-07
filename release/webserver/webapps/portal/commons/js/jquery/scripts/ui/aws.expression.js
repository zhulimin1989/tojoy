var 等于 = "等于";
var 不等于 = "不等于";
var 大于 = "大于";
var 大于等于 = "大于等于";
var 小于 = "小于";
var 小于等于 = "小于等于";
var 包含 = "包含";
var 不包含 = "不包含";
var 开头匹配 = "开头匹配";
var 结尾匹配 = "结尾匹配";
document.write("<link rel=\"stylesheet\" href=\"../commons/js/jquery/scripts/ui/expression/aws.expression.css\"/>");
/**
 * 表达式设置
 */
// var exp;
// $(document).ready(function () {
// 	exp = new expressionPlug().init(
// 		{
// 			target: $("#domId"),
// 			height: 600,
// 			fieldDicts: [{
// 				id: "NAME",
// 				text: "名称"
// 			}, {
// 				id: "NUM",
	//              type : "number",
// 				text: "数值"
// 			}, {
// 				id: "DATE",
// 				text: "日期"
// 			}],
// 			datas: {"rp": "or", "children": [{"field": "NUM", "rule": ">", "value": "23434"}]}
// 		}
// 	);
// 	//说明
// 	//取值
// 	//1.
// 	$.expression.getValue($("#domId"));
// 	//2.
// 	exp.getVal();
// 	//设置值
// 	//
// 	$.expression.setValue($("#domId"),datas);
// });
var expressionPlug = (function ($) {
	var expression = {
		groupIdParams: {}, //仅用于事件绑定
		defaultVal: {rp: "and", children: [{}]},
		validataInfo: [],
		init: function (opt) {
			var $target = this.$target = $(opt.target);
			$target.addClass("exp_dom");
			if (opt.height) {
				$target.height(opt.height);
			}
			this.UIObj = opt.UIObj ? opt.UIObj : customObj;
			this.UIObj.expression = this;
			if (this.UIObj.init) {
				this.UIObj.init(opt);
			}
			this.addGroups({
				type: "html",
				dom: $target,
				datas: opt.datas
			});
			$target.data("expression", this);
			return this;
		},
		resizeHeight: function (targets) {
			targets = targets ? targets : this.$target.find("> .exp_group");
			var that = this;
			targets.each(function () {
				var $this = $(this);
				var ec = $this.find(".exp_group_contents:first"), ecChildren = ec.find("> .exp_group");
				if (ecChildren.length > 0) {
					that.resizeHeight(ecChildren);
				}
				$this.find(".exp_group_brackets:first").height(ec.height() - 5);
			});
		},
		addGroups: function (obj) {
			var datas = obj.datas == null ? this.defaultVal : obj.datas;
			var html = this.buildGroup({
				datas: datas
			});
			if (obj.type == "html") {
				obj.dom.html(html);
			} else if (obj.type == "before") {
			} else if (obj.type == "after") {
				obj.dom.after(html);
			} else if (obj.type == "replace") {
				obj.dom.replaceWith(html);
			} else {
				obj.dom.append(html);
			}
			this.addGroupAfter();
			this.resizeHeight();
		},
		buildGroup: function (obj) {
			var html = [], key = $.expression.tool.getKey(), datas = obj.datas, rp = datas.rp ? datas.rp : "and";
			this.groupIdParams[key] = datas;
			var isRoot = false;
			if (!this.rootKey) {
				this.rootKey = key;
				isRoot = true;
			}
			html.push("<div id='" + key + "' ", isRoot ? "" : "draggable='true'", "  name='exp_node' class=\"exp_group\" r='" + rp + "'>");
			html.push("<table cellpadding='0' cellspacing='0'>");
			html.push("<tr>");
			html.push("<td>");
			html.push("<div class=\"exp_group_brackets exp_" + rp + "\">");
			html.push("<i  class=\"awsui-iconfont add_ele exp_group_btn_hide\" awsui-qtip=\"text:'添加条件', position:'right'\">&#xe623;</i>");
			html.push("<i  class=\"awsui-iconfont add_group exp_group_btn_hide\" awsui-qtip=\"text:'添加条件组', position:'right'\">&#xe846;</i>");
			html.push("<div class='exp_group_toolbar", isRoot ? "Root" : "", "'>");
			// if (!isRoot) {
			// 	html.push("<div  awsui-qtip=\"text:'向上创建表达式', position:'top'\" name='exp_add_ele_up' class=\"temp_icon  exp_group_btn_hide\"><div class=\"temp_icon_left\"><i   class=\"awsui-iconfont \">&#xe623;</i></div>\n<div  class=\"temp_icon_right\"><i  class=\"awsui-iconfont \">&#xe70f;</i></div></div>");
			// 	html.push("<i   awsui-qtip=\"text:'向上创建组', position:'top'\" name='exp_add_group_up' class=\"awsui-iconfont   exp_group_btn_hide\">&#xe62d;</i>");
			// 	html.push("<div style='height:3px;width:1px;' class='exp_group_btn_spe'></div>");
			// }
			if (!isRoot) {
				html.push("<i  class=\"awsui-iconfont groupDel exp_group_btn_hide\" awsui-qtip=\"text:'删除此条件组', position:'bottom'\">&#58918;</i>");
			}
			html.push("<div class='exp_group_change' awsui-qtip=\"text:'更改组条件', position:'right'\">", rp.toUpperCase() == "AND" ? "且" : "或", "</div>");
			//if (!isRoot) {
			//	html.push("<i  class=\"awsui-iconfont groupDel exp_group_btn_hide\" awsui-qtip=\"text:'删除此条件组', position:'bottom'\">&#58918;</i>");
			// html.push("<div style='height:3px;width:1px;' class='exp_group_btn_spe'></div>");
			// html.push("<div  awsui-qtip=\"text:'向下创建表达式', position:'bottom'\" name='exp_add_ele_down' class=\"temp_icon exp_group_btn_hide\"><div class=\"temp_icon_left\"><i   class=\"awsui-iconfont \">&#xe623;</i></div>\n<div  class=\"temp_icon_right\"><i  class=\"awsui-iconfont \">&#xe707;</i></div></div>");
			// html.push("<i  awsui-qtip=\"text:'向下创建组', position:'bottom'\" name='exp_add_group_up' class=\"awsui-iconfont   exp_group_btn_hide\">&#xe62d;</i>");
			// html.push("</div>");
			//}
			html.push("</div>");
			html.push("</td>");
			html.push("<td>");
			html.push("<div class=\"exp_group_contents\">");
			for (var i = 0, size_i = datas.children.length; i < size_i; i++) {
				var child = datas.children[i];
				if (child.rp) {
					html.push(this.buildGroup({
						datas: child
					}));
				} else {
					html.push(elementManager.execAddEle({data: child}));
				}
			}
			html.push("</div>");
			html.push("</td>");
			html.push("</tr>");
			html.push("</table>");
			html.push("</div>");
			return html.join("");
		},
		addGroupAfter: function () {
			this.bindGroupEvent();
			elementManager.execAddEleAfter();
		},
		bindGroupEvent: function () {
			var that = this;
			for (var k in this.groupIdParams) {
				//处理绑定逻辑
				var $idk = $("#" + k), $egb = $idk.find(".exp_group_brackets:first");
				(function doit($idk, key, egb) {
					var $id = $idk, $exp_group_brackets = egb;
					$exp_group_brackets.find(".groupDel").click(function () {
						that.removeEle($(this));
					});
					$exp_group_brackets.find(".exp_group_change").click(function () {
						if ($id.attr("r") == "and") {
							$id.attr("r", "or");
							$exp_group_brackets.removeClass("exp_and").addClass("exp_or");
							$(this).text("或");
						} else {
							$id.attr("r", "and");
							$exp_group_brackets.removeClass("exp_or").addClass("exp_and");
							$(this).text("且");
						}
					});
					$exp_group_brackets.find(".add_ele").click(function () {
						elementManager.addEle({
							dom: $id.find(".exp_group_contents:first"),
							type: "append",
							resize: true
						});
					});
					$exp_group_brackets.find(".add_group").click(function () {
						that.addGroups({dom: $id.find(".exp_group_contents:first"), type: "append"});
					});
					elementManager.dragHelper.init({node: $id, isRoot: key == that.rootKey, isGroup: true});
				})($idk, k, $egb);
			}
			this.groupIdParams = {};
		},
		removeEle: function ($obj) {
			var that = this;
			$.confirm({
				title: "提示",
				content: "确定删除此" + ($obj.hasClass("groupDel") ? "条件组" : "条件"),
				model: true,
				onConfirm: function () {
					$.expression.tool.findParentObj($obj, "[name=exp_node]").remove();
					if (!$obj.hasClass("groupDel")) {
						that.delEmpty();
					}
					that.resizeHeight();
				},
				onCancel: function () {
					return true;
				},
				onClose: function () {
					return true;
				}
			});
		},
		setVal: function (datas) {
			this.rootKey = null;
			this.addGroups({
				type: "html",
				dom: this.$target,
				datas: datas
			});
		},
		getVal: function () {
			this.getEleObj().quitEditAll();
			if (this.getEleObj().validata) {
				return this._buildVal(this.$target.find(">.exp_group"));
			} else {
				return false;
			}
		},
		_buildVal: function ($t) {
			var that = this;
			$t = $t ? $t : this.$target.find(">.exp_group");
			if ($t.length > 0) {
				if ($t.is(".exp_group_ele")) {
					return this.UIObj.getValue($t, false);
				} else if ($t.is(".exp_group")) {
					var datas = {};
					datas.rp = $t.attr("r");
					datas.children = [];
					$t.find(".exp_group_contents:first > [name=exp_node]").each(function () {
						datas.children.push(that._buildVal($(this)));
					});
					return datas;
				}
			}
		},
		getEleObj: function () {
			return elementManager;
		},
		delEmpty: function () {
			if ($(".exp_group_contents:empty").length > 0 && $.expression.tool.findParentObj($(".exp_group_contents:empty"), "[name=exp_node]").attr("id") != expression.rootKey) {
				$.expression.tool.findParentObj($(".exp_group_contents:empty"), ".exp_group").remove();
				this.delEmpty();
			}
		}
	}
	var elementManager = {
		elementIdParams: {}, //仅用于事件绑定
		addEle: function (obj) {
			if (obj.type == "append") {
				obj.dom.append(this.execAddEle(obj));
			} else if (obj.type == "after") {
				obj.dom.after(this.execAddEle(obj));
			} else {
				//replace
				obj.dom.replaceWith(this.execAddEle(obj));
			}
			this.execAddEleAfter();
			if (obj.resize) {
				expression.resizeHeight();
			}
		},
		execAddEle: function (obj) {
			var key = $.expression.tool.getKey();
			obj.isEdit = obj.isEdit == null ? expression.UIObj.isEdit(obj) : obj.isEdit;
			obj.key = key;
			this.elementIdParams[key] = obj;
			var html = [];
			html.push("<div name='exp_node' ", "draggable='true'", " class=\"exp_group_ele\">");
			html.push(expression.UIObj.buildObj(obj));
			html.push("</div>");
			return html.join("");
		},
		execAddEleAfter: function () {
			//最后调用
			for (var k in this.elementIdParams) {
				//处理绑定逻辑
				this.bindEvent(k, this.elementIdParams[k]);
			}
			this.elementIdParams = {}; //清空
		},
		bindEvent: function (id, obj) {
			var that = this;
			var $id = $("#" + id);
			var $idP = $id.parent();
			if (obj.isEdit) {
				expression.UIObj.editorEvent(id, obj);
				$idP.attr("isEdit", true);
			} else {
				expression.UIObj.renderEvent(id, obj);
				//enter editor
				$idP.attr("isEdit", false);
				$id.on("click", function () {
					that.enterEdit($(this));
				});
			}
			this.dragHelper.init({
				isRoot: id == expression.rootKey,
				node: $idP
			})
		},
		quitEditAll: function () {
			var that = this;
			that.validata = true;
			$("[isEdit=true]").each(function () {
				if (expression.UIObj.validata($(this)) !== false) {
					that.quitEdit($(this));
				} else {
					that.validata = false;
				}
			});
		},
		quitEdit: function ($target, data) {
			//$obj.parent().attr("isEdit") == "true"
			data = data == null ? expression.UIObj.getValue($target, true) : data
			this.addEle({data: data, isEdit: false, dom: $target});
		},
		enterEdit: function ($target, data) {
			var data = data == null ? $target.data("data") : data;
			this.addEle({data: data, isEdit: true, dom: $target.parent()});
		},
		eleRemove: function (obj) {
		},
		dragHelper: {
			init: function (opt) {
				var node = opt.node;
				var isRoot = opt.isRoot;
				this.bindEvent(node, isRoot, opt.isGroup);
			},
			bindEvent: function (node, isRoot, isGroup) {
				var that = this;
				if (!isRoot) {
					node.on("dragstart", function (e) {
						that.dragStart(e);
					}).on("dragend", function (e) {
						// if ($(e.toElement).attr("name") == "exp_node") {
						// 	return false;
						// }
						that.drop(e);
						//$("#exp_drag_spe_9812").remove();
						//expression.resizeHeight();
					});
				}
				//exp_group_brackets
				if (isRoot) {
					return false;
				}
				if (isGroup) {
					node = node.find(".exp_group_brackets");
				}
				node.on("dragover", function (e) {
					that.dragOver(e);
				});
				node.on("drop", function (e) {
					that.drop(e);
				});
			},
			dragStart: function (e) {
				this.fromTarget = $(e.currentTarget);
				var speId = "exp_drag_spe_9812";
				this.exp_drag_spe = $("<div id='" + speId + "' class='exp_drap_spe'><div></div></div>");
				this.closeSelect2 = false;
				var that = this;
				this.exp_drag_spe.on("dragover", function (e) {
					e.preventDefault();
				}).on("drop", function (e) {
					that.drop(e);
				});
				e.stopPropagation();
			},
			dragOver: function (e) {
				if (!this.closeSelect2) {
					var $select2 = $(".select2-container--open:first").prev();
					if ($select2.length > 0) {
						$select2.data("select2").trigger("close");
					}
					this.closeSelect2 = true;
				}
				var $to = $(e.currentTarget);
				if ($to.is(this.fromTarget)) {
					return false;
				}
				if (this.fromTarget.hasClass("exp_group")) {
					var pgroup = $.expression.tool.findParentObj($to, ".exp_group");
					if (this.fromTarget.is(pgroup)) {
						return false;
					}
				}
				var height = $to.height();
				var $vEle;
				var position = "down";
				if (height / 2 < e.offsetY) {
					//下方
					$vEle = $to.next();
				} else {
					//上方
					position = "up";
					$vEle = $to.prev();
				}
				if ($vEle.is(this.fromTarget)) {
					return false;
				}
				if ($to.attr("id") == this.exp_drag_spe.attr("id")) {
					return false;
				}
				var exp_drag_spe = this.exp_drag_spe;
				if ($to.hasClass("exp_group_brackets")) {
					$to = $.expression.tool.findParentObj($to, "[name=exp_node]");
				}
				this.fromTarget.hide();
				expression.resizeHeight();
				if (position == "down") {
					$to.after(exp_drag_spe);
				} else {
					$to.before(exp_drag_spe);
				}
				expression.resizeHeight();
			},
			drop: function (e) {
				e.preventDefault();
				$("#exp_drag_spe_9812").replaceWith(this.fromTarget);
				this.fromTarget.show();
				expression.delEmpty();
				expression.resizeHeight();
			},
			cancelDrag: function () {
				$("#exp_drag_spe_9812").remove();
			}
		}
	}
	$.expression = {
		getValue: function (target) {
			return target.data("expression").getVal();
		},
		getContent: function (target) {
			return target.data("expression");
		},
		setValue: function (target, datas) {
			target.data("expression").setVal(datas);
		},
		tool: {
			keyIndex: 0,
			getKey: function () {
				return "e_x_p_" + this.keyIndex++;
			},
			findParentObj: function (thisObj, parentSelector, index) {
				index = index == null ? 0 : index;
				if (thisObj.is(parentSelector)) {
					return thisObj;
				} else {
					index++;
					if (index < 20) {
						return this.findParentObj(thisObj.parent(), parentSelector, index);
					} else {
						return null;
					}
				}
			}
		}
	}
	return function () {
		return expression
	};
})($);
var customObj = {
	calcRule: {
		all: [
			["=", 等于],
			["!=", 不等于],
			[">", 大于],
			[">=", 大于等于],
			["<", 小于],
			["<=", 小于等于],
			["like", 包含],
			["notLike", 不包含],
			["startWith", 开头匹配],
			["endWith", 结尾匹配]
		],
		num: [
			{id: "=", text: 等于},
			{id: "!=", text: 不等于},
			{id: ">", text: 大于},
			{id: ">=", text: 大于等于},
			{id: "<", text: 小于},
			{id: "<=", text: 小于等于}
		],
		str: [
			{id: "=", text: 等于},
			{id: "!=", text: 不等于},
			{id: "like", text: 包含},
			{id: "notLike", text: 不包含},
			{id: "startWith", text: 开头匹配},
			{id: "endWith", text: 结尾匹配}
		]
	},
	//must
	init: function (opt) {
		this.fieldDicts = opt.fieldDicts;
		this.fieldDictsMap = {};
		for (var i = 0, size_i = this.fieldDicts.length; i < size_i; i++) {
			var fieldDict = this.fieldDicts[i];
			var children = fieldDict.children;
			if(children != null && children.length > 0){
				for (var j = 0, size_j = children.length; j < size_j; j++) {
					var f = children[j];
					this.fieldDictsMap[f.id] = f.text;
				}
			}else{
				this.fieldDictsMap[fieldDict.id] = fieldDict.text;
			}
		}
		this.calcRuleMap = {};
		for (var i = 0, size_i = this.calcRule.all.length; i < size_i; i++) {
			var calcRuleElement = this.calcRule.all[i];
			this.calcRuleMap[calcRuleElement[0]] = calcRuleElement[1];
		}
	},
	//must
	isEdit: function (obj) {
		if (obj.data == null || $.isEmptyObject(obj.data)) {
			return true;
		}
		return false;
	},
	//must
	buildObj: function (obj) {
		//如果编辑
		return obj.isEdit ? this.editor(obj) : this.render(obj);
	},
	render: function (obj) {
		return this.renderObj.build(obj);
	},
	//must
	renderEvent: function (id, obj) {
		return this.renderObj.renderEvent(id, obj);
	},
	editor: function (obj) {
		return this.editorObj.build(obj);
	},
	//must
	editorEvent: function (id, obj) {
		return this.editorObj.editorEvent(id, obj);
	},
	renderObj: {
		build: function (obj) {
			var key = obj.key;
			var field = customObj.fieldDictsMap[obj.data.field], rule = customObj.calcRuleMap[obj.data.rule], val = obj.data.value;
			var html = [];
			html.push("<div  width=\"auto\" class='exp_ele_render' id='" + key + "'>");
			html.push(field, " ", rule, " ", val);
			html.push("</div>");
			return html.join("");
		},
		renderEvent: function (id, obj) {
			var $id = $("#" + id);
			$id.data(obj);
		},
	},
	editorObj: {
		build: function (obj) {
			var key = obj.key;
			var html = [];
			html.push("<table  width=\"auto\" id='" + key + "' cellpadding='0' cellspacing='0'>");
			html.push("<tr>");
			html.push("<td class='exp_ele_td'>");
			html.push(this.buildField());
			html.push("</td>");
			html.push("<td class='exp_ele_td'>");
			html.push(this.buildRule(obj));
			html.push("</td>");
			html.push("<td class='exp_ele_td'>");
			html.push(this.buildVal());
			html.push("</td>");
			html.push("<td class='exp_ele_td' style='width:60px;'>");
			html.push(customObj.buildBtn());
			html.push("</td>");
			html.push("</tr>");
			html.push("</table>");
			return html.join("");
		},
		buildField: function () {
			var fieldDicts = customObj.fieldDicts;
			var html = [];
			html.push("<select name=\"field\" style='width:100px;'>");
			for (var i = 0, size_i = fieldDicts.length; i < size_i; i++) {
				var te = fieldDicts[i],children = te.children;
				if(children != null && children.length > 0){
					html.push("<optgroup label='",te.text,"'>");
					for (var j = 0, size_j = children.length; j < size_j; j++) {
						var f = children[j];
						html.push("<option value=\"" + f.id + "\" t='", f.type ? f.type : "str", "'>" + f.text + "</option>");
					}
					html.push("</optgroup>");
				}else{
					html.push("<option value=\"" + te.id + "\" t='", te.type ? te.type : "str", "'>" + te.text + "</option>");
				}
			}
			html.push("</select>");
			return html.join("");
		},
		buildRule: function (obj) {
			var html = [];
			html.push("<select name=\"rule\" style='width:78px;'>");
			// for (var i = 0, size_i = customObj.calcRule.all.length; i < size_i; i++) {
			// 	var te = customObj.calcRule.all[i];
			// 	html.push("<option value=\"" + te[0] + "\">" + te[1] + "</option>");
			// }
			html.push("</select>");
			return html.join("");
		},
		buildVal: function () {
			var html = [];
			html.push("<input name=\"value\" draggable='true' type=\"value\" class=\"awsui-input\" style='width:100px;'>");
			return html.join("");
		},
		editorEvent: function (id, obj) {
			var that = this;
			var $table = $("#" + id);
			var data = obj.data ? obj.data : {};
			var $field = $table.find("select[name=field]"), $rule = $table.find("select[name=rule]"), $input = $table.find("input[name=value]");
			$field.on("change", function () {
				var data = $(this).data("select2").data();
				var type = data != null && data.length > 0 ? $(data[0].element).attr("t") : "str";
				$rule.empty();
				$rule.select2({
					matcher: select2MatchCustom,
					data: type == "number" ? customObj.calcRule.num : customObj.calcRule.str
				});
				$input.attr("type", type == "number" ? "number" : "");
			});
			$field.select2({matcher: select2MatchCustom});
			$field.val(data.field == null ? $field.find("option:first").attr("value") : data.field).trigger("change");
			if (data.rule) {
				$rule.val(data.rule).trigger("change.select2");
			}
			$input.on("dragstart", function (e) {
				e.stopPropagation();
				e.preventDefault();
				return false;
			});
			if (data.value) {
				$input.val(data.value);
			}
			customObj.bindBtnEvent($table);
		}
	},
	buildBtn: function () {
		var html = [];
		html.push("<table cellpadding='0' cellspacing='0'><tr>")
		// html.push("<td>");
		// html.push("<div class='exp_btn exp_btn_menu'>");
		// html.push("<div class='exp_btn_extend'><i   awsui-qtip=\"text:'向上创建组', position:'bottom'\" name='exp_add_group_up' class=\"awsui-iconfont  \">&#xe62d;</i></div>");
		// html.push("<div  awsui-qtip=\"text:'向上创建表达式', position:'top'\" name='exp_add_ele_up' class=\"temp_icon \"><div class=\"temp_icon_left\"><i   class=\"awsui-iconfont \">&#xe623;</i></div>\n<div  class=\"temp_icon_right\"><i  class=\"awsui-iconfont \">&#xe70f;</i></div></div>");
		// html.push("</div>");
		// html.push("</td>");
		html.push("<td>");
		html.push("<div class='exp_btn exp_btn_menu'>");
		html.push("<div class='exp_btn_extend'><i  awsui-qtip=\"text:'向下创建组', position:'bottom'\" name='exp_add_group_down' class=\"awsui-iconfont  \">&#xe846;</i></div>");
		html.push("<div  awsui-qtip=\"text:'向下创建表达式', position:'bottom'\" name='exp_add_ele_down' class=\"temp_icon \"><div class=\"temp_icon_left\"><i   class=\"awsui-iconfont \">&#xe623;</i></div>\n<div  class=\"temp_icon_right\"><i  class=\"awsui-iconfont \">&#xe707;</i></div></div>");
		html.push("</div>");
		html.push("</td>");
		html.push("<td style='padding-left:2px;'><i  title=\"删除此表达式\" class=\"awsui-iconfont exp_btn ruleDel\">&#58918;</i></td>");
		html.push("</tr></table>")
		return html.join("");
	},
	bindBtnEvent: function ($obj) {
		$obj.find(".ruleDel").on("click", function () {
			customObj.expression.removeEle($(this));
		});
		$obj.find("[name=exp_add_group_down]").click(function () {
			customObj.expression.addGroups({
				dom: $.expression.tool.findParentObj($(this), "[name=exp_node]"),
				type: "after",
				resize: true
			});
		});
		$obj.find("[name=exp_add_ele_down]").click(function () {
			customObj.expression.getEleObj().addEle({
				data: {},
				isEdit: true,
				dom: $.expression.tool.findParentObj($(this), "[name=exp_node]"),
				type: "after",
				resize: true
			});
		});
	},
	//must
	getValue: function ($obj, isEdit) {
		if (isEdit) {
			var val = $obj.find("select[name=field]").val();
			return {
				field: val,
				name: this.fieldDictsMap[val],
				rule: $obj.find("select[name=rule]").val(),
				value: $obj.find("input[name=value]").val()
			}
		}
		return $obj.is(".exp_ele_render") ? $obj.data("data") : $obj.find(".exp_ele_render").data("data");
	},
	//must
	validata: function ($obj) {
		var $input = $obj.find("input[name=value]");
		$input.off("keyup").removeClass("exp_validata_error");
		if ($.trim($input.val()) == "") {
			$input.addClass("exp_validata_error");
			$input.keyup(function () {
				if ($.trim($(this).val()) != "") {
					$(this).removeClass("exp_validata_error");
				} else {
					$(this).addClass("exp_validata_error");
				}
			});
			return false;
		}
		return true;
	}
}
