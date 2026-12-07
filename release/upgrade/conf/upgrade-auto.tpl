#!/bin/sh

SCRIPT_DIR=$(cd $(dirname $0) && pwd)   
echo "SCRIPT_DIR:$SCRIPT_DIR"
cd $SCRIPT_DIR

#JAVA_HOME='../jdk1.8/jre'

/data/awsinst/jdk1.8/bin/java -jar ../bin/bootstrap.jar -r -lib "./lib" Upgrade $filename $versionid 
