#!/bin/bash
set -e

# Define Node version and directory
NODE_VERSION="v20.11.0"
NODE_DIST="node-$NODE_VERSION-darwin-arm64"
NODE_URL="https://nodejs.org/dist/$NODE_VERSION/$NODE_DIST.tar.gz"
BIN_DIR="$PWD/.bin"

mkdir -p "$BIN_DIR"
cd "$BIN_DIR"

if [ ! -d "$NODE_DIST" ]; then
    echo "Downloading Node.js..."
    curl -O "$NODE_URL"
    echo "Extracting Node.js..."
    tar -xzf "$NODE_DIST.tar.gz"
    rm "$NODE_DIST.tar.gz"
fi

export PATH="$BIN_DIR/$NODE_DIST/bin:$PATH"

echo "Node version: $(node -v)"
echo "NPM version: $(npm -v)"

cd ..

echo "Installing dependencies..."
npm install

echo "Starting server..."
npm run dev
