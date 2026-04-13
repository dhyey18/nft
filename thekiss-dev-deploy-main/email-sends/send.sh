while read line; do ./send-email.sh $line; done < $1
