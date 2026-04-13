#!/bin/bash

for code in `tail -n +2 ticket-vouchers/ticket-vouchers-batch-1.csv | cut -d';' -f3`; do
    echo ">>>> $code ..."
    echo "INSERT INTO ticket_vouchers (code, valid_from_ts, expire_ts) VALUES ('$code', 1656547200, 1688083199)" | ./make.sh thekiss-prod-psql
done
