 //修改用户密码
 function execMyCommand(form,mycmd){
	if (form.pwd1.value==""){
		 $.simpleAlert("[旧口令]不能为空","info",2000,{model:true});
		return false;
	}
	if (form.pwd2.value==""){
		 $.simpleAlert("[新口令]不能为空","info",2000,{model:true});
		return false;
	}
	if (form.pwd3.value==""){
		 $.simpleAlert("[确认口令]不能为空","info",2000,{model:true});
		return false;
	}
	if (form.pwd2.value!=form.pwd3.value){
		 $.simpleAlert("[新口令与确认口令]不符","info",2000,{model:true});
		return false;
	}
	awsui.MessageBox.confirm("提示", "确认要修改口令吗?\n请牢记新口令为：" + form.pwd2.value,
			function() {
				form.cmd.value = mycmd;
				form.submit();
				disableAll(form);
				return false;

			})
 }