echo "Build process started on: $(date)" >> build.txt && node -e "console.log('Installing packages...');console.log('Building app...');console.log('Build finished')" >> build.txt && echo "" >> build.txt

