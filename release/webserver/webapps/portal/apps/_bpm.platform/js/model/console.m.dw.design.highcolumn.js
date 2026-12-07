// CodeMirror, copyright (c) by Marijn Haverbeke and others
// Distributed under an MIT license: http://codemirror.net/LICENSE
(function (mod) {
	if (typeof exports == "object" && typeof module == "object") // CommonJS
		mod(require("../../lib/codemirror"), require("../htmlmixed/htmlmixed"),
			require("../../addon/mode/overlay"));
	else if (typeof define == "function" && define.amd) // AMD
		define(["../../lib/codemirror", "../htmlmixed/htmlmixed",
			"../../addon/mode/overlay"], mod);
	else // Plain browser env
		mod(CodeMirror);
})(function (CodeMirror) {
	"use strict";
	CodeMirror.defineMode("dwcolumn:inner", function () {
		var type;
		function ret(style, tp) {
			type = tp;
			return style;
		}
		
		function tokenBase(stream, state) {
			var count = $.dwccount = $.dwccount ?$.dwccount : {};
			var  k = stream.match(/\[#.*?\]/);
			if (k) {
				var columnName = k[0].replace(/(^\[#)|(\]$)/g,"");
				var c = 0;
				if(count[columnName] != null){
					c = ++count[columnName];
				}else{
					count[columnName] = 0;
				}
				return ret("DW-Column DW-"+c+"-"+columnName, "");
			}
			var ch = stream.next();
			while (ch != null) {
				if (stream.match("[#", false)) {
					return null;
				}
				ch = stream.next();
			}
			return null;
		}
		
		return {
			startState: function (sss) {
				return {tokenize: tokenBase};
			},
			token: function (stream, state) {
				return state.tokenize(stream, state);
			}
		};
	});
	CodeMirror.defineMode("dwcolumn", function (config) {
		var htmlBase = CodeMirror.getMode(config, "text/html");
		var djangoInner = CodeMirror.getMode(config, "dwcolumn:inner");
		return CodeMirror.overlayMode(htmlBase, djangoInner);
	});
	CodeMirror.defineMIME("text/dwcolumn", "dwcolumn");
});
