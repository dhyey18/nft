#!/bin/bash

echo "sending to $1 ..."
aws ses send-templated-email --source "The Kiss NFT Support <support@thekiss.art>" --destination "ToAddresses=$1" --template NEWSLETTER_Extraordinary_collection --template-data {}
sleep 0.1
