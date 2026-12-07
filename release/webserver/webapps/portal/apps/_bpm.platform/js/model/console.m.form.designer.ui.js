String.prototype.colorHex = function(){
	var that = this;
		var aColor = that.split(",");
		var strHex = "#";
		for(var i=0; i<aColor.length; i++){
			var hex = Number(aColor[i]).toString(16);
			if(hex === "0"){
				hex += hex;	
			}
			strHex += hex;
		}
		if(strHex.length !== 7){
			strHex = that;	
		}
		return strHex;
};

var UI = {
	init : function() {
		$(".diagram_title").bind("click", function() {
			if ($(this).hasClass("readonly")) {
				return;
			}
			var f = $(this).text();
			$(this).hide();
			$("#title_container").append("<input type='text'/>");
			$("#title_container").children("input").val(f).select();
			$("#title_container").children("input").bind("blur", function() {
				d();
			}).bind("keydown", function(g) {
				if (g.keyCode == 13) {
					d()
				}
			});
		});
		function d() {
			var i = $.trim($("#title_container").children("input").val());
			var g = $(".diagram_title").text();
			if (i != g && chartId != "") {
				var f = {
					action : "changeTitle",
					title : i
				};
				CLB.send(f);
			}
			var h = i != "" ? i : g;
			$("title").text(h + " - ProcessOn");
			$(".diagram_title").text(h).show();
			$("#title_container").children("input").remove()
		}
		$("#bar_undo").button({
			onClick : function() {
				tinymce.get('designer').execCommand('Undo');
				addTipEvent();
			}
		});
		$("#bar_redo").button({
			onClick : function() {
				tinymce.get('designer').execCommand('Redo');
				addTipEvent();
			}
			
		});
		$("#bar_brush").button({
			onClick : function() {
				if ($("#bar_brush").button("isSelected")) {
					$("#bar_brush").button("unselect");
					$("#designer_op_help").hide();
					$(document).unbind("keydown.cancelbrush");
					Utils.selectCallback = null;
				} else {
					Designer.clipboard.brush();
				}
			}
		});
		$("#bar_font_family").button({
			onMousedown : function() {
				$("#font_list").dropdown({
					target : $("#bar_font_family"),
					onSelect : function(h) {
						var g = h.text();
						//alert(g);
						tinymce.get('designer').execCommand('FontName', false, g);
						$("#bar_font_family").button("setText", g);
					}
				});
				var f = $("#bar_font_family").text().trim();
				$("#font_list").children().each(function() {
					if ($(this).text() == f) {
						$("#font_list").dropdown("select", $(this));
						return false
					}
				});
			}
		});
		$("#bar_font_size").spinner({
			min : 12,
			max : 100,
			step : 1,
			unit : "px",
			onChange : function(f) {
				tinymce.get('designer').execCommand('FontSize', false, f+"px");
			}
		});
		$("#bar_font_size").spinner("setValue", "13px");
		$("#bar_font_bold").button({
			onClick : function() {
				var f = !$("#bar_font_bold").button("isSelected");
				tinymce.get('designer').execCommand('Bold');
			}
		});
		$("#bar_font_italic").button({
			onClick : function() {
				var f = !$("#bar_font_italic").button("isSelected");
				tinymce.get('designer').execCommand('Italic');
				//$("#bar_font_italic").toggleClass("selected")
			}
		});
		$("#bar_font_underline").button({
			onClick : function() {
				var f = !$("#bar_font_underline").button("isSelected");
				//Designer.setFontStyle({
				//	underline : f
				//});
				tinymce.get('designer').execCommand('Underline');
				//$("#bar_font_underline").toggleClass("selected")
			}
		});
		$("#bar_font_color").button({
			onMousedown : function() {
				if ($("#colorschemes").is(":visible")) {
					$("#colorschemes").hide();
					$("#toolbar-scheme").removeClass("selected");
				}
				if ($("#themes").is(":visible")) {
					$("#themes").hide();
					$("#toolbar-theme").removeClass("selected");
				}
				var f = $("#bar_font_color").button("getColor");
				$.colorpicker({
					target : $("#bar_font_color"),
					onSelect : function(g) {
						var gg= g.colorHex();
						tinymce.get('designer').execCommand('ForeColor',false,gg);
						$("#bar_font_color").button("setColor", g);
					},
					color : f
				});
			}
		});
		$("#bar_bg_color").button({
			onMousedown : function() {
				if ($("#colorschemes").is(":visible")) {
					$("#colorschemes").hide();
					$("#toolbar-scheme").removeClass("selected");
				}
				if ($("#themes").is(":visible")) {
					$("#themes").hide();
					$("#toolbar-theme").removeClass("selected");
				}
				var f = $("#bar_bg_color").button("getColor");
				$.colorpicker({
					target : $("#bar_bg_color"),
					onSelect : function(g) {
						var gg= g.colorHex();
						tinymce.get('designer').execCommand('BackColor',false,gg);
						$("#bar_bg_color").button("setColor", g);
					},
					color : f
				});
			}
		});
		$("#bar_font_align").button({
			onMousedown : function() {
				$("#font_align_list").dropdown({
					target : $("#bar_font_align"),
					onSelect : function(f) {
						var g = {};
						g[f.attr("cate")] = f.attr("al");
						//Designer.setFontStyle(g)
						var align=f.attr("al");
						var aligncmd="JustifyLeft";
						if(align=="left"){
							aligncmd="JustifyLeft";
						}else if(align=="right"){
							aligncmd="JustifyRight";
						}else if(align=="center"){
							aligncmd="JustifyCenter";
						}else if(align=="top"){
							aligncmd="JustifyTop";
						}else if(align=="middle"){
							aligncmd="JustifyMiddle";
						}else if(align=="bottom"){
							aligncmd="JustifyBottom";
						}
						tinymce.get('designer').execCommand(aligncmd,false,align);
					}
				});
			}
		});
		
	},
	update : function() {
		var f = Utils.getSelectedIds();
		var d = f.length;
		var k = Utils.getSelectedLinkerIds();
		var a = k.length;
		var c = Utils.getSelectedShapeIds();
		var j = c.length;
		var i = Utils.getSelectedLockedIds().length;
		var h = Utils.getSelectedGroups().length;
		var b = $("#bar_list_arrange");
		if (d == 0) {
			$(".toolbar").find(".selected").removeClass("selected");
			if ($("#designer_op_help").is(":visible")) {
				$("#bar_brush").button("enable");
				$("#bar_brush").button("select");
			} else {
				$("#bar_brush").button("disable");
			}
			$("#bar_font_family").button("disable");
			$("#bar_font_size").button("disable");
			$("#bar_font_bold").button("disable");
			$("#bar_font_italic").button("disable");
			$("#bar_font_underline").button("disable");
			$("#bar_font_color").button("disable");
			$("#bar_font_align").button("disable");
			$("#bar_line_color").button("disable");
			$("#bar_line_width").button("disable");
			$("#bar_line_style").button("disable");
			$("#bar_front").button("disable");
			$("#bar_back").button("disable");
			$("#bar_lock").button("disable");
			var g = $("#bar_list_edit");
			g.children("li[ac=cut]").menuitem("disable");
			g.children("li[ac=copy]").menuitem("disable");
			g.children("li[ac=duplicate]").menuitem("disable");
			g.children("li[ac=brush]").menuitem("disable");
			g.children("li[ac=delete]").menuitem("disable");
			b.children("li[ac=front]").menuitem("disable");
			b.children("li[ac=back]").menuitem("disable");
			b.children("li[ac=forward]").menuitem("disable");
			b.children("li[ac=backward]").menuitem("disable");
			b.children("li[ac=lock]").menuitem("disable");
		} else {
			$("#bar_brush").button("enable");
			if ($("#designer_op_help").is(":visible")) {
				$("#bar_brush").button("select");
			}
			$("#bar_font_family").button("enable");
			$("#bar_font_size").button("enable");
			$("#bar_font_bold").button("enable");
			$("#bar_font_italic").button("enable");
			$("#bar_font_underline").button("enable");
			$("#bar_font_color").button("enable");
			$("#bar_font_align").button("enable");
			$("#bar_line_color").button("enable");
			$("#bar_line_width").button("enable");
			$("#bar_line_style").button("enable");
			$("#bar_front").button("enable");
			$("#bar_back").button("enable");
			$("#bar_lock").button("enable");
			var g = $("#bar_list_edit");
			g.children("li[ac=cut]").menuitem("enable");
			g.children("li[ac=copy]").menuitem("enable");
			g.children("li[ac=duplicate]").menuitem("enable");
			g.children("li[ac=brush]").menuitem("enable");
			g.children("li[ac=delete]").menuitem("enable");
			b.children("li[ac=front]").menuitem("enable");
			b.children("li[ac=back]").menuitem("enable");
			b.children("li[ac=forward]").menuitem("enable");
			b.children("li[ac=backward]").menuitem("enable");
			b.children("li[ac=lock]").menuitem("enable");
			var e = Model.getShapeById(f[0]);
			$("#bar_font_family").button("setText", e.fontStyle.fontFamily);
			$("#bar_font_size").spinner("setValue", e.fontStyle.size + "px");
			if (e.fontStyle.bold) {
				//$("#bar_font_bold").button("select")
			} else {
				//$("#bar_font_bold").button("unselect")
			}
			if (e.fontStyle.italic) {
				//$("#bar_font_italic").button("select")
			} else {
				//$("#bar_font_italic").button("unselect")
			}
			if (e.fontStyle.underline) {
			//	$("#bar_font_underline").button("select")
			} else {
				//$("#bar_font_underline").button("unselect")
			}
			$("#bar_font_color").button("setColor", e.fontStyle.color);
			$("#bar_line_color").button("setColor", e.lineStyle.lineColor);
		}
		if (d == 0) {
			$("#toolbar-data-attr").button("disable");
			$("#toolbar-data-attr").unbind("click");
		} else {
			$("#toolbar-data-attr").button("enable");
			$("#toolbar-data-attr").bind("click", function() {
			});
		}
		if (j == 0) {
			$("#bar_fill").button("disable");
		} else {
			$("#bar_fill").button("enable");
			var e = Model.getShapeById(c[0]);
			if (e.fillStyle.type == "solid") {
				$("#bar_fill").button("setColor", e.fillStyle.color);
			} else {
				if (e.fillStyle.type == "gradient") {
					$("#bar_fill").button("setColor", e.fillStyle.endColor);
				}
			}
		}
		if (j != 1) {
			$("#bar_link").button("disable");
		} else {
			$("#bar_link").button("enable");
		}
		if (a == 0) {
			$("#bar_linkertype").button("disable");
			$("#bar_beginarrow").button("disable");
			$("#bar_endarrow").button("disable");
		} else {
			$("#bar_linkertype").button("enable");
			$("#bar_beginarrow").button("enable");
			$("#bar_endarrow").button("enable");
			var e = Model.getShapeById(k[0]);
			$("#bar_linkertype").children("div:eq(0)").attr("class", "ico linkertype_" + e.linkerType.toLowerCase());
			$("#bar_beginarrow").children("div:eq(0)").attr("class", "ico ico_arrow larrow_" + e.lineStyle.beginArrowStyle.toLowerCase());
			$("#bar_endarrow").children("div:eq(0)").attr("class", "ico ico_arrow rarrow_" + e.lineStyle.endArrowStyle.toLowerCase());
		}
		if (i == 0) {
			$("#bar_unlock").button("disable");
			b.children("li[ac=unlock]").menuitem("disable");
		} else {
			$("#bar_unlock").button("enable");
			b.children("li[ac=unlock]").menuitem("enable");
		}
		if (d < 2) {
			b.children("li[ac=group]").menuitem("disable");
			$("#bar_arrange_align").menuitem("disable");
		} else {
			b.children("li[ac=group]").menuitem("enable");
			$("#bar_arrange_align").menuitem("enable");
		}
		if (j < 2) {
			$("#bar_arrange_match").menuitem("disable");
		} else {
			$("#bar_arrange_match").menuitem("enable");
		}
		if (d < 3) {
			$("#bar_arrange_dist").menuitem("disable");
		} else {
			$("#bar_arrange_dist").menuitem("enable");
		}
		if (h == 0) {
			b.children("li[ac=ungroup]").menuitem("disable");
		} else {
			b.children("li[ac=ungroup]").menuitem("enable");
		}
	}
};

(function(c) {
	c.fn.button = function(e) {
		if ( typeof e == "string") {
			if (e == "disable") {
				c(this).addClass("disabled");
				c(this).find("input").attr("disabled", true);
			} else {
				if (e == "enable") {
					c(this).removeClass("disabled");
					c(this).find("input").attr("disabled", false);
				} else {
					if (e == "isDisabled") {
						return c(this).hasClass("disabled");
					} else {
						if (e == "isSelected") {
							return c(this).hasClass("selected");
						} else {
							if (e == "unselect") {
								c(this).removeClass("selected");
							} else {
								if (e == "select") {
									c(this).addClass("selected");
								} else {
									if (e == "setText") {
										c(this).children(".text_content").html(arguments[1]);
									} else {
										if (e == "setColor") {
											c(this).children(".btn_color").css("background-color", "rgb(" + arguments[1] + ")");
										} else {
											if (e == "getColor") {
												var d = c(this).children(".btn_color").css("background-color").replace(/\s/g, "");
												return d.substring(4, d.length - 1);
											}
										}
									}
								}
							}
						}
					}
				}
			}
			return c(this);
		}
		var f = c(this);
		f.unbind("click");
		f.unbind("mousedown");
		if (e.onClick) {
			f.bind("click", function() {
				if (f.button("isDisabled")) {
					return;
				}
				isSave = false;
				e.onClick();
			});
		}
		if (e.onMousedown) {
			f.bind("mousedown", function(g) {
				if (f.button("isDisabled")) {
					return;
				}
				e.onMousedown();
				g.stopPropagation();
			});
		}
	};
	var b = null;
	c.fn.dropdown = function(e) {
		var i = c(this);
		if ( typeof e == "string") {
			if (e == "close") {
				i.hide();
				b.target.removeClass("selected");
				c(document).unbind("mousedown.ui_dropdown");
				b = null;
			} else {
				if (e == "select") {
					arguments[1].prepend("<div class='ico ico_selected'></div>");
				}
			}
			return;
		}
		i.find(".ico_selected").remove();
		if (b != null) {
			b.menu.dropdown("close");
		}
		var i = c(this);
		var d = e.target;
		b = {
			target : d,
			menu : i
		};
		var h = d.offset();
		d.addClass("selected");
		i.show();
		var g;
		if (e.position == "center") {
			g = h.left + d.outerWidth() / 2 - i.outerWidth() / 2;
		} else {
			if (e.position == "right") {
				g = h.left + d.outerWidth() - i.outerWidth();
			} else {
				g = h.left;
			}
		}
		var f = h.top + d.outerHeight();
		if (f + i.outerHeight() > c(window).height()) {
			f = c(window).height() - i.outerHeight();
		}
		i.css({
			top : f,
			left : g,
			zIndex:9999
		});
		if ( typeof e.zindex != "undefined") {
			i.css("z-index", e.zindex);
		}
		i.unbind("mousedown").bind("mousedown", function(j) {
			j.stopPropagation();
		});
		if ( typeof e.bind == "undefined" || e.bind == true) {
			i.find("li:not(.devider,.menu_text)").unbind().bind("click", function() {
				isSave = false;
				var j = c(this);
				if (!j.menuitem("isDisabled") && j.children(".extend_menu").length == 0) {
					if (e.onSelect) {
						e.onSelect(j);
					}
					i.dropdown("close");
				}
			});
		}
		c(document).bind("mousedown.ui_dropdown", function() {
			i.dropdown("close");
		});
	};
	c.colorpicker = function(e) {
		var d = c("#color_picker");
		d.find(".selected").removeClass("selected");
		if (!d.attr("init")) {
			d.find("div").each(function() {
				var g = c(this).css("background-color");
				g = g.replace(/\s/g, "");
				g = g.substring(4, g.length - 1);
				c(this).attr("col", g);
			});
			d.attr("init", true);
		}
		var f = c.extend({}, e, {
			bind : false
		});
		d.dropdown(f);
		d.children(".color_items").children("div").unbind().bind("click", function() {
			if (e.onSelect) {
				isSave = false;
				var g = c(this).css("background-color");
				g = g.replace(/\s/g, "");
				g = g.substring(4, g.length - 1);
				e.onSelect(g)
			}
			c("#color_picker").dropdown("close");
		});
		if (e.color) {
			d.find("div[col='" + e.color + "']").addClass("selected");
		}
		c("#color_picker").children(".color_extend").remove();
		if (e.extend) {
			c("#color_picker").append("<div class='color_extend'>" + e.extend + "</div>");
		}
	};
	c.fn.colorButton = function(e) {
		var d = c(this);
		if ( typeof e == "string") {
			if (e == "setColor") {
				d.children(".picker_btn_holder").css("background-color", "rgb(" + arguments[1] + ")");
			}
			return;
		}
		d.html("<div class='picker_btn_holder'></div><div class='ico ico_colordrop'></div>");
		d.bind("mousedown", function(h) {
			if (d.button("isDisabled")) {
				return;
			}
			h.stopPropagation();
			var g = c.extend({}, e);
			g.target = d;
			g.onSelect = function(i) {
				d.colorButton("setColor", i);
				if (e.onSelect) {
					e.onSelect(i);
				}
			};
			var f = c(this).children(".picker_btn_holder").css("background-color");
			f = f.replace(/\s/g, "");
			f = f.substring(4, f.length - 1);
			g.color = f;
			c.colorpicker(g);
		});
	};
	c.fn.spinner = function(g) {
		var i = c(this);
		if ( typeof g == "string") {
			if (g == "getValue") {
				var d = i.find("input").val();
				d = parseFloat(d);
				return d
			} else {
				if (g == "setValue") {
					i.find("input").val(arguments[1]);
					i.attr("old", arguments[1])
				}
			}
			return;
		}
		i.html("<div class='spinner_input'><input readonly/></div><div class='buttons'><div class='spinner_up'></div><div class='spinner_down'></div></div>");
		var h = {
			min : 0,
			max : Number.MAX_VALUE,
			step : 1,
			unit : ""
		};
		g = c.extend(h, g);
		var e = i.children(".spinner_input");
		var f = e.find("input");
		i.spinner("setValue", g.min + g.unit);
		i.find(".spinner_up").bind("click", function() {
			if (i.button("isDisabled")) {
				return;
			}
			isSave = false;
			var k = i.spinner("getValue");
			var j = k + g.step;
			a(i, j, g);
		});
		i.find(".spinner_down").bind("click", function() {
			if (i.button("isDisabled")) {
				return;
			}
			isSave = false;
			var k = i.spinner("getValue");
			var j = k - g.step;
			a(i, j, g);
		});
		f.bind("keydown", function(k) {
			if (k.keyCode == 13) {
				var j = parseInt(c(this).val());
				if (isNaN(j)) {
					j = g.min;
				}
				a(i, j, g);
			}
		}).bind("focus", function(k) {
			c(this).select();
			c(this).bind("mouseup", function(l) {
				l.preventDefault();
				c(this).unbind("mouseup");
			});
			var j = c(this).parent().parent();
			if (!j.hasClass("active")) {
				j.addClass("active inset");
			}
		}).bind("blur", function(k) {
			var j = c(this).parent().parent();
			if (j.hasClass("inset")) {
				j.removeClass("active inset");
			}
		});
	};
	function a(h, f, e) {
		if (f > e.max) {
			f = e.max;
		}
		if (f < e.min) {
			f = e.min;
		}
		var d = h.attr("old");
		var g = f + e.unit;
		if (d != g) {
			if (e.onChange) {
				e.onChange(f);
			}
		}
		h.spinner("setValue", f + e.unit);
	}
	c.fn.menuitem = function(d) {
		var e = c(this);
		if ( typeof d == "string") {
			if (d == "disable") {
				e.addClass("disabled");
			} else {
				if (d == "enable") {
					e.removeClass("disabled");
				} else {
					if (d == "isDisabled") {
						return e.hasClass("disabled");
					} else {
						if (d == "isSelected") {
							return e.children(".ico_selected").length > 0;
						} else {
							if (d == "unselect") {
								return e.children(".ico_selected").remove();
							} else {
								if (d == "select") {
									return e.prepend("<div class='ico ico_selected'></div>");
								}
							}
						}
					}
				}
			}
		}
	};

})(jQuery); 