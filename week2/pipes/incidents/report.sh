#!/bin/bash

file=$1

if [ -z $file ]; then 
echo -e "You missed file" >&2
exit 1
fi

echo "Total requests: $(wc -l "$file")"
echo "Total requests failed with status code 500: $(awk '{if($5 == 500) print}' "$file" | wc -l)"
echo -e "Pages which are failing with the times and the order is biggest first\n$(awk '{if($5 == 500) print}' "$file" | awk '{print $4}' | sort | uniq -c | sort -rn)"
echo "Minute when the failure started: $(awk '{if($5 == 500) print}' "$file" | head -1 | awk '{print $1}')"
echo "Address which sent the most requests: $(awk '{print $2}' "$file" | sort | uniq -c | sort -rn | head -1)"
echo "Page which has the requests slower than 2000 ms: $(awk '{if($6 > 2000) print}' "$file" | awk '{print $4}' | sort | uniq -c)"

