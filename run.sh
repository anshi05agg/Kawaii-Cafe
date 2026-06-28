#!/bin/bash
set -e

# Define Node version and directory
NODE_VERSION="v20.11.0"
NODE_DIST="node-$NODE_VERSION-darwin-arm64"
BIN_DIR="$PWD/.bin"

export PATH="$BIN_DIR/$NODE_DIST/bin:$PATH"

echo "Starting server..."
npm run dev
