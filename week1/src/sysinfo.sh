#!/bin/bash
echo "The current user: $(whoami)"
echo "Date: $(date)"
echo "Number of file in Home: $(ls ~ | wc -l)"
echo "Memory free: $(free -h)"
