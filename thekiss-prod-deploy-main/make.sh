#!/bin/bash

export REGION=eu-central-1
export ACCOUNT_ID=212924773603
export IAM_USER=arteq
export CONFIG_PROFILE=${ACCOUNT_ID}_${IAM_USER}
export CLUSTER=thekiss-prod
export EKS_CLUSTER_ROLE=eksClusterRole
export EKS_NODE_ROLE=eksNodeRole

arg=$1
res="${arg//[^-]}"
if [ ${#res} -lt 1 ]; then echo "invalid argument"; exit
else
    project=$(echo $arg | cut -d'-' -f1)
    makeTarget=${arg#"${project}-"}

    echo "Running '$makeTarget' for project '$project' ..."
    make $makeTarget -f Makefile.$project
fi
