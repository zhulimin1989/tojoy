@echo off

set JAVA_HOME=..\jdk1.8


%JAVA_HOME%\bin\java -jar ../bin/bootstrap.jar -r -lib "./lib" Upgrade

pause