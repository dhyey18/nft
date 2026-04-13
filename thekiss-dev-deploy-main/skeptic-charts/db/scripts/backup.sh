#!/bin/bash

namespace=$1
kubeconfig=$2
s3Bucket=$3
env=$4
mongoUsername=$5
mongoPassword=$6
region=$7
db=$8
collectionsStr=$9
collections=$(echo $collectionsStr | sed 's/,/\n/g')
configProfile=${10}

dateStr=`date -u +"%Y_%m_%d__%H_%M_%S_GMT"`
backupDir="${namespace}_${db}_${env}_backup_${dateStr}"

aws="aws --profile $configProfile --region $region"

echo
echo "--------------------------------"
echo "namespace: $namespace"
echo "kubeconfig: $kubeconfig"
echo "s3Bucket: $s3Bucket"
echo "env: $env"
echo "mongoUsername: $mongoUsername"
echo "mongoPassword: $mongoPassword"
echo "region: $region"
echo "db: $db"
echo "collectionsStr: $collectionsStr"
echo "collections: $collections"
echo "configProfile: $configProfile"
echo "dateStr: $dateStr"
echo "backupDir: $backupDir"
echo "aws: $aws"
echo "--------------------------------"
echo

mkdir -p $backupDir
echo "backup dir: $backupDir"

for col in $collections
do
    echo "exporting $col ..."
    kubectl -n $namespace --kubeconfig $kubeconfig exec -it \
        `kubectl -n $namespace --kubeconfig $kubeconfig get pods | grep mongo | grep -v express | cut -d' ' -f1` \
        > $backupDir/$col.json \
        -- mongoexport --username=$mongoUsername --password=$mongoPassword --host=127.0.0.1 --port=27017 --authenticationDatabase=admin --db=$db --collection=$col --jsonArray
done

echo "creating the bucket ..."
$aws s3 mb s3://$s3Bucket
echo "uploading the backup dir to s3 ..."
$aws s3 cp $backupDir s3://$s3Bucket/$backupDir --recursive
$aws s3 ls s3://$s3Bucket
echo 'uplaod is complete'

echo "removing old backup files ... Keeping only the lates 5 backups ..."
backups=$($aws s3 ls s3://$s3Bucket | grep PRE | awk '{$1=$1;print}' | cut -d' ' -f2)
nrOfBackups=$(wc -w <<< "$backups")
backupCounter=1
for backup in $backups
do
    if [ $((backupCounter + 5)) -le $nrOfBackups ]; then
        echo "removing $backup ..."
        $aws s3 rm s3://$s3Bucket/$backup --recursive
    fi
    backupCounter=$((backupCounter + 1))
done
echo "old backup files are removed"
$aws s3 ls s3://$s3Bucket

rm -rf $backupDir
