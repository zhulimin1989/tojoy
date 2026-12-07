document.write("<link rel=\"stylesheet\" href=\"../commons/plug-in/CodeMirror/5.58.3/lib/codemirror.css\" />");
document.write("<link rel=\"stylesheet\" href=\"../commons/plug-in/CodeMirror/5.58.3/theme/eclipse.css\">");
document.write("<link rel=\"stylesheet\" href=\"../commons/plug-in/CodeMirror/5.58.3/theme/seti.css\">");
document.write("<link rel=\"stylesheet\" href=\"../commons/plug-in/CodeMirror/5.58.3/theme/dracula.css\">");
document.write("<script src=\"../commons/plug-in/CodeMirror/5.58.3/lib/codemirror.js\"></script>");
document.write("<script src=\"../commons/plug-in/CodeMirror/5.58.3/addon/edit/matchbrackets.js\"></script>");
document.write("<script src=\"../commons/plug-in/CodeMirror/5.58.3/addon/selection/active-line.js\"></script>");
document.write("<script src=\"../commons/plug-in/CodeMirror/5.58.3/mode/sql/sql.js\"></script>");
document.write("<link rel=\"stylesheet\" href=\"../commons/plug-in/CodeMirror/5.58.3/addon/hint/show-hint.css\" />");
document.write("<script src=\"../commons/plug-in/CodeMirror/5.58.3/addon/hint/show-hint.js\"></script>");
document.write("<script src=\"../commons/plug-in/CodeMirror/5.58.3/addon/hint/sql-hint.js\"></script>");
(function ($) {
	$.fn.awsfullsql = function () {
		var tempFull = $(this);
		//@公式
		var atsource = {
			atm: [tempFull.atFormula({
				sid: frmMain.sid.value
			})]
		};
		var defaults = {
			mode: 'text/x-mariadb',
			styleActiveLine: true, // 当前行背景高亮
			autofocus: true,
			smartIndent: true,
			lineNumbers:true,
			theme:"dracula",
			lineWrapping:true,
			foldGutter: true,
			fullScreen:false,
			matchBrackets:true,
			extraKeys: {"Ctrl": "autocomplete"},
			//hintOptions: {tables: atsource}

			hintOptions: {tables: {
					users: ["name", "score", "birthDate"],
					countries: ["name", "population", "size"]
				}}
			// 自动提示配置
		};


		var tempId = tempFull.attr("id");
		var initWidth = tempFull.width();
		var initSqlTextArea = "<div style='position: relative;width: 100%;height: 120px;'>";
		initSqlTextArea+="<div class='leftDiv' style='float: left;'><textarea  id='"+tempId+"awssql' name='"+tempId+"awssql'  value='' class='awsui-textarea awsui-at'></textarea></div>";
		initSqlTextArea+="<div class='rightDiv' style='float: right;z-index: 4;position: relative;right: 7px;top: -27px;'><img title='全屏' class='fullscreen' src='../commons/js/jquery/themes/default/ui/images/fullScreen_dw.png'/></div>";
		initSqlTextArea+="</div>";
		tempFull.after(initSqlTextArea);
		tempFull.hide();
		var sqlfulleditor;
		var sqlArea = $("#"+tempId+'awssql');
		sqlfulleditor=CodeMirror.fromTextArea(sqlArea[0], defaults);


		sqlfulleditor.on("keyup", function (cm, event) {
			//所有的字母和'$','{','.'在键按下之后都将触发自动完成
			if (!cm.state.completionActive &&
				((event.keyCode >= 65 && event.keyCode <= 90 ) || event.keyCode == 52 || event.keyCode == 219 || event.keyCode == 190)) {
				CodeMirror.commands.autocomplete(cm, null, {completeSingle: false});
			}
			//smallEditor.setValue(smallEditor.getValue());
			tempFull.val(sqlfulleditor.getValue());
		});
		if(tempFull.val()){
			sqlfulleditor.setValue(tempFull.val());
		}
		$('.fullscreen').click(function() {
			var width = $(window).width()+700;
			var height = $(window).height() - 100;
			isFullScreen=true;
			var dlg =window.top.FrmDialog.open({
				width:width,
				height:height,
				id:"aws_sql_fullscreen_open",
				closable:false,
				url: './w',
				data: {
					sid: $("#sid").val(),
					cmd: "CONSOLE_COMMON_SQL_FULLSCREEN",
					sqlVal:sqlfulleditor.getValue()
				},
				buttons:[
					{text:'退出全屏',cls:"blue",handler:function(){
							tempFull.val($(dlg.wrap).find('iframe').contents().find('#bigSql').val());
							sqlfulleditor.setValue($(dlg.wrap).find('iframe').contents().find('#bigSql').val());
							dlg.close();
						}
					}
				]

			});

		});
		//更改初始化高度
		sqlfulleditor.setSize(initWidth,'120px');


	};
	$.fn.sqlBigfullscreen = function() {
		var defaults ={
			mode:'text/x-mariadb',
			styleActiveLine: true, // 当前行背景高亮
			autofocus: true,
			smartIndent: true,
			lineNumbers:true,
			theme:"dracula",
			lineWrapping:true,
			foldGutter: true,
			fullScreen:false,
			matchBrackets:true,
			extraKeys: {"Ctrl": "autocomplete"},
			hintOptions: {tables: {
					users: ["name", "score", "birthDate"],
					countries: ["name", "population", "size"]
				}}
			// 自动提示配置
		};
		var tempFull = $(this);
		var tempId = tempFull.attr("id");
		var initWidth = tempFull.width();
		var initSqlTextArea = "<div>";
		initSqlTextArea+="<div class='leftDiv'><textarea  id='"+tempId+"awssql' name='"+tempId+"awssql'  value='' class='awsui-textarea awsui-at'></textarea></div>";
		initSqlTextArea+="</div>";
		tempFull.after(initSqlTextArea);
		tempFull.hide();
		var sqlfulleditor;
		var sqlArea = $("#"+tempId+'awssql');
		sqlfulleditor=CodeMirror.fromTextArea(sqlArea[0], defaults);
		sqlfulleditor.on("keyup", function (cm, event) {
			//所有的字母和'$','{','.'在键按下之后都将触发自动完成
			if (!cm.state.completionActive &&
				((event.keyCode >= 65 && event.keyCode <= 90 ) || event.keyCode == 52 || event.keyCode == 219 || event.keyCode == 190)) {
				CodeMirror.commands.autocomplete(cm, null, {completeSingle: false});
			}
			//smallEditor.setValue(smallEditor.getValue());
			tempFull.val(sqlfulleditor.getValue());
		});
		if(tempFull.val()){
			sqlfulleditor.setValue(tempFull.val());
		}
		//更改初始化高度
		sqlfulleditor.setSize(initWidth,'120px');
	};
})(jQuery);