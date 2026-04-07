#!/bin/bash

# Define colors for echo
RED="\033[0;31m"
GREEN="\033[0;32m"
YELLOW="\033[0;33m"
RESET="\033[0m"

# Function to run a command and check its exit status
run_command() {
    local cmd=$1
    local description=$2

    echo -e "${YELLOW}Running: ${description}${RESET}"
    eval $cmd

    if [ $? -ne 0 ]; then
    echo -e "${RED}FAILED: ${description}${RESET}"
    exit 1
else
    echo -e "${GREEN}SUCCESS: ${description}${RESET}"
    fi
}

# Run commands
run_command "pnpm lint:check" "Linting with pnpm lint:check"
run_command "pnpm prettier:check" "Checking code formatting with pnpm prettier:check"

# Final success message
echo -e "${GREEN}All checks passed successfully!${RESET}"

exit 0
