function downloadLMA(){
 awsui.ajax.request({
            type: 'POST',
            url: './jd?sid='+sid+'&cmd=CONSOLE_ADMIN_LMA_DOWNLOAD',
            success: function(msg){
            	downfileFrame.location = msg.data.url; 
            	//window.open(msg.data.url);
            }
        });//end ajax   	
}