rem 压缩AWS平台的JavaScript文件
set JAVA=..\..\..\..\..\jdk1.8\bin
set target=../../../portal
set lib=.\yuicompressor-2.4.7.jar
%JAVA%\java -jar %lib% --type js --charset UTF-8 %target%/commons/js/jquery/scripts/ui/aws.address.debug.js -o %target%/commons/js/jquery/scripts/ui/aws.address.js
timeout 30