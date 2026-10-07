#!/bin/bash
# The line above is the "shebang". It tells the system to use Bash to run this file.

echo "========================================="
echo " STARTING BEGINNER LINUX COMMANDS SCRIPT"
echo "========================================="

# 1. NAVIGATION & WHERE AM I?
echo -e "\n--- 1. Navigation & System Identity ---"
echo "Current working directory (pwd):"
pwd

echo "Who is currently logged in (whoami):"
whoami

# 2. LISTING FILES
echo -e "\n--- 2. Listing Files ---"
echo "Listing files in the current folder (ls -l):"
ls -l

# 3. CREATING FILES AND DIRECTORIES
echo -e "\n--- 3. Creating Things ---"
echo "Creating a folder named 'learning_bash'..."
mkdir -p learning_bash

echo "Creating an empty file named 'note.txt' inside that folder..."
touch learning_bash/note.txt

echo "Writing text into note.txt using redirection (echo > file)..."
echo "Linux is awesome!" > learning_bash/note.txt

# 4. VIEWING FILE CONTENT
echo -e "\n--- 4. Viewing File Content ---"
echo "Reading the contents of note.txt (cat):"
cat learning_bash/note.txt

# 5. COPYING, MOVING & RENAMING
echo -e "\n--- 5. Copying & Moving ---"
echo "Copying note.txt to backup.txt..."
cp learning_bash/note.txt learning_bash/backup.txt

echo "Renaming backup.txt to old_note.txt (mv)..."
mv learning_bash/backup.txt learning_bash/old_note.txt

# 6. SYSTEM UTILITIES
echo -e "\n--- 6. System Quick Info ---"
echo "Today's date and time (date):"
date

echo "System uptime (how long the computer has been running):"
uptime

# 7. CLEANING UP (Optional / Commented out so you can see the files first)
# To delete the files we made, you would uncomment the lines below:
# rm learning_bash/note.txt
# rm learning_bash/old_note.txt
# rmdir learning_bash

echo -e "\n========================================="
echo "             SCRIPT COMPLETE"
echo "========================================="
