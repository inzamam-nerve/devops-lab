#!/bin/bash

echo "Backup Started"
date
mkdir -p backups
cp settings.txt backups/settings.txt
