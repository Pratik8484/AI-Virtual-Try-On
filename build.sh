#!/usr/bin/env bash
set -e

echo "=== Installing frontend dependencies ==="
cd look-and-try-main
npm install

echo "=== Building frontend ==="
npm run build

echo "=== Copying frontend build to backend ==="
rm -rf ../backend/frontend_dist
cp -r dist ../backend/frontend_dist

echo "=== Installing backend dependencies ==="
cd ../backend
pip install -r requirements.txt

echo "=== Build complete ==="
