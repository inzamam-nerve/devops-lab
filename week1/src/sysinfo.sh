#!/bin/bash
echo "The current user: $(whoami)"
echo "Date: $(date)"
echo "Number of file in Home: $(find ~ -maxdepth 1 -type f | wc -l)"
echo "Memory free: $(free -h | awk '/^Mem:/ {print $2}')"
