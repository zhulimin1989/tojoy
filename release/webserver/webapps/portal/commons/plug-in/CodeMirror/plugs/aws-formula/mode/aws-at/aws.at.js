// CodeMirror, copyright (c) by Marijn Haverbeke and others
// Distributed under an MIT license: http://codemirror.net/LICENSE

(function(mod) {
    if (typeof exports == "object" && typeof module == "object") // CommonJS
        mod(require("../../lib/codemirror"));
    else if (typeof define == "function" && define.amd) // AMD
        define(["../../lib/codemirror"], mod);
    else // Plain browser env
        mod(CodeMirror);
})(function(CodeMirror) {
    "use strict";

    CodeMirror.defineMode("atformula", function(config, parserConfig) {
        "use strict";

        var client         = parserConfig.client || {},
            atoms          = parserConfig.atoms || {"false": true, "true": true, "null": true},
            builtin        = parserConfig.builtin || {},
            keywords       = parserConfig.keywords || {},
            atKeywords     = parserConfig.atKeywords || {},
            operatorChars  = parserConfig.operatorChars || /^[*+\-%<>!=&|~^]/,
            support        = parserConfig.support || {},
            hooks          = parserConfig.hooks || {},
            dateSQL        = parserConfig.dateSQL || {"date" : true, "time" : true, "timestamp" : true},
            backslashStringEscapes = parserConfig.backslashStringEscapes !== false,
            brackets       = parserConfig.brackets || /^[\{}\(\)\[\]]/,
            punctuation    = parserConfig.punctuation || /^[;.,:]/,
			bokeys         = parserConfig.bokeys || {}

        function tokenBase(stream, state) {
            var ch = stream.next();

            if (support.hexNumber &&
                ((ch == "0" && stream.match(/^[xX][0-9a-fA-F]+/))
                    || (ch == "x" || ch == "X") && stream.match(/^'[0-9a-fA-F]+'/))) {
                // hex
                // ref: http://dev.mysql.com/doc/refman/5.5/en/hexadecimal-literals.html
                return "number";
            // } else if (support.binaryNumber &&
            //     (((ch == "b" || ch == "B") && stream.match(/^'[01]+'/))
            //         || (ch == "0" && stream.match(/^b[01]+/)))) {
            //     // bitstring
            //     // ref: http://dev.mysql.com/doc/refman/5.5/en/bit-field-literals.html
            //     return "number";
            // } else if (ch.charCodeAt(0) > 47 && ch.charCodeAt(0) < 58) {
            //     // numbers
            //     // ref: http://dev.mysql.com/doc/refman/5.5/en/number-literals.html
            //     stream.match(/^[0-9]*(\.[0-9]+)?([eE][-+]?[0-9]+)?/);
            //     support.decimallessFloat && stream.match(/^\.(?!\.)/);
            //     return "number";
            // } else if (ch == "?" && (stream.eatSpace() || stream.eol() || stream.eat(";"))) {
            //     // placeholders
            //     return "variable-3";
            // } else if (ch == "'" || (ch == '"' && support.doubleQuote)) {
            //     // strings
            //     // ref: http://dev.mysql.com/doc/refman/5.5/en/string-literals.html
            //     state.tokenize = tokenLiteral(ch);
            //     return state.tokenize(stream, state);
            // } else if ((((support.nCharCast && (ch == "n" || ch == "N"))
            //     || (support.charsetCast && ch == "_" && stream.match(/[a-z][a-z0-9]*/i)))
            //     && (stream.peek() == "'" || stream.peek() == '"'))) {
            //     // charset casting: _utf8'str', N'str', n'str'
            //     // ref: http://dev.mysql.com/doc/refman/5.5/en/string-literals.html
            //     return "keyword";
            // } else if (support.commentSlashSlash && ch == "/" && stream.eat("/")) {
            //     // 1-line comment
            //     stream.skipToEnd();
            //     return "comment";
            // } else if ((support.commentHash && ch == "#")
            //     || (ch == "-" && stream.eat("-") && (!support.commentSpaceRequired || stream.eat(" ")))) {
            //     // 1-line comments
            //     // ref: https://kb.askmonty.org/en/comment-syntax/
            //     stream.skipToEnd();
            //     return "comment";
            // } else if (ch == "/" && stream.eat("*")) {
            //     // multi-line comments
            //     // ref: https://kb.askmonty.org/en/comment-syntax/
            //     state.tokenize = tokenComment(1);
            //     return state.tokenize(stream, state);
            // } else if (ch == ".") {
            //     // .1 for 0.1
            //     if (support.zerolessFloat && stream.match(/^(?:\d+(?:e[+-]?\d+)?)/i))
            //         return "number";
            //     if (stream.match(/^\.+/))
            //         return null
            //     // .table_name (ODBC)
            //     // // ref: http://dev.mysql.com/doc/refman/5.6/en/identifier-qualifiers.html
            //     if (support.ODBCdotTable && stream.match(/^[\w\d_]+/))
            //         return "variable-2";
            // } else if (operatorChars.test(ch)) {
            //     // operators
            //     stream.eatWhile(operatorChars);
            //     return "operator";
            } else if (brackets.test(ch)) {
                // brackets
                stream.eatWhile(brackets);
                return "bracket";
            } else if (punctuation.test(ch)) {
                // punctuation
                stream.eatWhile(punctuation);
                return "punctuation";
            // } else if (ch == '{' &&
            //     (stream.match(/^( )*(d|D|t|T|ts|TS)( )*'[^']*'( )*}/) || stream.match(/^( )*(d|D|t|T|ts|TS)( )*"[^"]*"( )*}/))) {
            //     // dates (weird ODBC syntax)
            //     // ref: http://dev.mysql.com/doc/refman/5.5/en/date-and-time-literals.html
            //     return "number";
            } else {
                stream.eatWhile(/^[_\w\d]/);
                // var word = stream.current().toLowerCase();
                //取消转换为小写 add by zl on 2020-05-08 17:35:51
                var word = stream.current();
                // dates (standard SQL syntax)
                // ref: http://dev.mysql.com/doc/refman/5.5/en/date-and-time-literals.html
                if (dateSQL.hasOwnProperty(word) && (stream.match(/^( )+'[^']*'/) || stream.match(/^( )+"[^"]*"/)))
                    return "number";
                if (atoms.hasOwnProperty(word)) return "atom";
                if (builtin.hasOwnProperty(word)) return "builtin";
                if (keywords.hasOwnProperty(word)) return "keyword";
                if (atKeywords.hasOwnProperty(word)) return "keyword";
                if (bokeys.hasOwnProperty(word)) return "param";
                return "test";
            }
        }

        // 'string', with char specified in quote escaped by '\'
        function tokenLiteral(quote) {
            return function(stream, state) {
                var escaped = false, ch;
                while ((ch = stream.next()) != null) {
                    if (ch == quote && !escaped) {
                        state.tokenize = tokenBase;
                        break;
                    }
                    escaped = backslashStringEscapes && !escaped && ch == "\\";
                }
                return "string";
            };
        }
        function tokenComment(depth) {
            return function(stream, state) {
                var m = stream.match(/^.*?(\/\*|\*\/)/)
                if (!m) stream.skipToEnd()
                else if (m[1] == "/*") state.tokenize = tokenComment(depth + 1)
                else if (depth > 1) state.tokenize = tokenComment(depth - 1)
                else state.tokenize = tokenBase
                return "comment"
            }
        }

        function pushContext(stream, state, type) {
            state.context = {
                prev: state.context,
                indent: stream.indentation(),
                col: stream.column(),
                type: type
            };
        }

        function popContext(state) {
            state.indent = state.context.indent;
            state.context = state.context.prev;
        }

        return {
            startState: function() {
                return {tokenize: tokenBase, context: null};
            },

            token: function(stream, state) {
                if (stream.sol()) {
                    if (state.context && state.context.align == null)
                        state.context.align = false;
                }
                if (state.tokenize == tokenBase && stream.eatSpace()) return null;

                var style = state.tokenize(stream, state);
                if (style == "comment") return style;

                if (state.context && state.context.align == null)
                    state.context.align = true;

                var tok = stream.current();
                if (tok == "(")
                    pushContext(stream, state, ")");
                else if (tok == "[")
                    pushContext(stream, state, "]");
                else if (state.context && state.context.type == tok)
                    popContext(state);
                return style;
            },

            indent: function(state, textAfter) {
                var cx = state.context;
                if (!cx) return CodeMirror.Pass;
                var closing = textAfter.charAt(0) == cx.type;
                if (cx.align) return cx.col + (closing ? 0 : 1);
                else return cx.indent + (closing ? 0 : config.indentUnit);
            },

            blockCommentStart: "/*",
            blockCommentEnd: "*/",
            lineComment: support.commentSlashSlash ? "//" : support.commentHash ? "#" : "--",
            closeBrackets: "()[]{}''\"\"``"
        };
    });

    (function() {
        "use strict";

        // these keywords are used by all SQL dialects (however, a mode can still overwrite it)
        var defaultAtExpressKeywords = "@AWS5SessionId() @AWS5WebURL(*url) @TaskSameHuman(*nextUserTaskDefId,isPerformer,taskInstId) @abs(*num) @activityDefDurationTime(taskInstId) @activityDefExt(taskInstId) @activityDefId(taskInstId) @activityDefName(taskInstId) @activityDefNo(taskInstId) @activityDefWarningTime(taskInstId) @and(*logical1,*logical2,logical3,logical4,logical5) @ascii(*str) @boItemPropVal(*boName,*fieldName,*prop) @calc(*expression) @char(*ascii) @clientIp @companyExt1(contextType,contextId) @companyExt2(contextType,contextId) @companyExt3(contextType,contextId) @companyExt4(contextType,contextId) @companyExt5(contextType,contextId) @companyId(contextType,contextId) @companyName(contextType,contextId) @companyNo(contextType,contextId) @companyType(contextType,contextId) @date() @date2Chinese(*date) @dateAdd(*datepart,*number,*date) @datetime() @dayOfMonth(date) @dayOfYear(date) @decode(*str) @departmentExt1(contextType,contextId) @departmentExt2(contextType,contextId) @departmentExt3(contextType,contextId) @departmentExt4(contextType,contextId) @departmentExt5(contextType,contextId) @departmentId(contextType,contextId) @departmentManager(isIgnoreMe,contextType,contextId) @departmentName(contextType,contextId) @departmentNo(contextType,contextId) @departmentPathId(contextType,contextId) @departmentPathName(contextType,contextId) @departmentType(contextType,contextId) @departmentZone(contextType,contextId) @deviceType() @dictValue(*dictKey,*itemNo,fieldName) @encode(*str) @equals(*str1,*str2) @execJXPath(*jxpath) @execJavaBean(*appId,*className,param) @form(*boName,*fieldName,processInstId) @formDefId() @formItemDefId() @formTheme @getAppName(appId) @getDWCondition(*fieldName,*fieldValue) @getHistoryTaskNum(@uid) @getJgdwType @getMyCreateTaskNum(@uid) @getProperty(*name,appId) @getTodoTaskNum(@uid) @gridAvg(*boName,*fieldName,sqlClause,processInstId) @gridCount(*boName,sqlClause,processInstId) @gridFirst(*boName,*fieldName,sqlClause,processInstId) @gridLast(*boName,*fieldName,sqlClause,processInstId) @gridMax(*boName,*fieldName,sqlClause,processInstId) @gridMin(*boName,*fieldName,sqlClause,processInstId) @gridSum(*boName,*fieldName,sqlClause,processInstId) @hour(datetime) @i18n(*key,*appId,lang) @if(*logical,*valueTrue,*valueFalse) @in(*str1,*str2,str3,str4,str5) @indexOf(*str1,*str2) @isActive(*appId) @isDepartmentManager(contextType,contextId) @isLeapYear(date) @isProcessEnd(contextType,contextId) @isSubProcess(contextType,contextId) @isTaskEnd(taskInstId) @lang() @lastIndexOf(*str1,*str2) @len(*str) @lessThan(*num1,*num2) @loadFile(*appId,*fileName) @lower(*str) @lpad(*str,*len,padStr) @max(*num1,*num2,num3,num4,num5) @md5(*str) @min(*num1,*num2,num3,num4,num5) @minute(datetime) @mod(*num1,*num2) @month(date) @monthBegin(date) @monthEnd(date) @nextDate(date) @nullValue(*str1,*str2) @numAdd(*num1,*num2,num3,num4,num5) @numDiv(*num1,*num2,scale) @numMul(*num1,*num2) @numSub(*num1,*num2,num3,num4,num5) @or(*logical1,*logical2,logical3,logical4,logical5) @parentForm(*boName,*parentBoName,*parentFieldName) @phonetic(*str) @portalUrl() @preDate(date) @processBusinessKey(contextType,contextId) @processComment(*activityId,*policy,contextType,contextId) @processCostTime(contextType,contextId) @processCreateTime(contextType,contextId) @processCreateUser(contextType,contextId) @processDefAppId(contextType,contextId) @processDefDurationTime(contextType,contextId) @processDefGroupId(contextType,contextId) @processDefGroupName(contextType,contextId) @processDefId(contextType,contextId) @processDefName(contextType,contextId) @processDefVersionId(contextType,contextId) @processDefWarningTime(contextType,contextId) @processEndTime(contextType,contextId) @processExpireTime(contextType,contextId) @processExt1(contextType,contextId) @processExt2(contextType,contextId) @processExt3(contextType,contextId) @processExt4(contextType,contextId) @processExt5(contextType,contextId) @processExt6(contextType,contextId) @processExt7(contextType,contextId) @processExt8(contextType,contextId) @processId(businessKey) @processParentId(contextType,contextId) @processParentTaskId(contextType,contextId) @processStartTime(contextType,contextId) @processStatus(contextType,contextId) @processTitle(contextType,contextId) @processVar(*varName,contextType,contextId) @quarter(date) @quarterBegin(date) @quarterEnd(date) @replace(*str,*oldStr,*newStr) @rmb(*num) @roleExt1(contextType,contextId) @roleExt2(contextType,contextId) @roleExt3(contextType,contextId) @roleExt4(contextType,contextId) @roleExt5(contextType,contextId) @roleName(contextType,contextId) @roleNameKey(contextType,contextId) @roleNoUsers(*no,delimiter) @roleUsers(*roleId,delimiter) @round(*num,scale) @rpad(*str,*len,padStr) @second(datetime) @sequence(varName,padLen,padStr) @sequenceMonth(varName,padLen,padStr) @sequenceYear(varName,padLen,padStr) @serverInstance() @serverProperty(*name) @sha256(*str,*password) @sid() @sqlClauseOfManager(*fieldName,isSubDepartment) @sqlSet(*sql,separator,cc) @sqlValue(*sql,cc) @strAdd(str1,str2) @substring(*str,begin,end) @sysProperty(name) @taskBeginTime(taskInstId) @taskCostTime(taskInstId) @taskDueTime(taskInstId) @taskEndTime(taskInstId) @taskExpireTime(taskInstId) @taskExt1(taskInstId) @taskExt2(taskInstId) @taskExt3(taskInstId) @taskExt4(taskInstId) @taskExt5(taskInstId) @taskExt6(taskInstId) @taskExt7(taskInstId) @taskExt8(taskInstId) @taskHumanType(taskInstId) @taskId() @taskOwner(taskInstId) @taskPreHumanTaskId(taskInstId) @taskPreTaskId(taskInstId) @taskPriority(taskInstId) @taskReadTime(taskInstId) @taskStatus(taskInstId) @taskTarget(taskInstId) @taskTitle(taskInstId) @teamUsers(*teamId,delimiter) @time(datetime) @timestemp() @trim(*str) @uid(uidAliasName,delimiter) @upper(*str) @urlDecode(*str) @urlEncode(*str,charset) @user(key,uidAliasName,delimiter) @userEmail(uidAliasName,delimiter) @userExt1(uidAliasName,delimiter) @userExt2(uidAliasName,delimiter) @userExt3(uidAliasName,delimiter) @userExt4(uidAliasName,delimiter) @userExt5(uidAliasName,delimiter) @userManager(uidAliasName,type,delimiter,includeSelf) @userMobile(uidAliasName,delimiter) @userName(uidAliasName,delimiter) @userNo(uidAliasName,delimiter) @userPhoto(uidAliasName) @userPositionLayer(uidAliasName,delimiter) @userPositionName(uidAliasName,delimiter) @userPositionNo(uidAliasName,delimiter) @userTel(uidAliasName,delimiter) @userUniqueId(uidAliasName,delimiter) @uuid() @weekDay(date) @weekOfYear(date) @year(date) ";
		var keywords = "SUM MAX MIN AVG COUNT ";
		if(typeof window.atExpressKeywords !== 'undefined') {
			defaultAtExpressKeywords = window.atExpressKeywords;
		}else{
			keywords += defaultAtExpressKeywords.replace(/\(.*?\)/g, "");
		}
		
		// bo table,cell auto hint
		var boKeywords = "";
		var atParams = "";
		if(typeof window.boExpressKeywords !== 'undefined') {
			boKeywords = window.boExpressKeywords;
		}
		if(typeof window.atExpressParams !== 'undefined') {
			atParams = window.atExpressParams;
		}
		
        // turn a space-separated list into an array
        function set(str) {
            var obj = {}, words = str.split(" ");
            for (var i = 0; i < words.length; ++i) obj[words[i]] = true;
            return obj;
        }
		function getKeyWords(){
			var obj = {};
			var jsonArr = {};
			if (window.atExpressKeywords){
				jsonArr = $.parseJSON(defaultAtExpressKeywords);
				$.each(jsonArr,function(index,value){
					obj[value.key] = value;
					keywords += value.key.replace(/\(.*?\)/g, " ");
				});
			} else{
				obj = set(defaultAtExpressKeywords);
			}
			
			for (var i = 0; i < boKeywords.length; i++) {
				obj[boKeywords[i].id] = boKeywords[i];
				keywords += boKeywords[i].id + " ";
				if (boKeywords[i].id.indexOf(".") > -1) keywords += boKeywords[i].id.split(".")[1] + " ";
			}
			return obj;
		}
	
		CodeMirror.defineMIME("awsAt", {
			name: "atformula",
			keywords: getKeyWords(),
			atKeywords: set(keywords),
			atoms: set("false true null unknown"),
			operatorChars: /^[*+\-%<>!=&|^]/,
			bokeys: set(atParams),
		});

    }());

});