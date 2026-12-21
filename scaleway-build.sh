#!/bin/bash

set -euxo pipefail

NODE_ENV=development npm ci # install deps
rm -rf dist # clear prior build
npm run build # build app

# prepare dependencies
cp -r src/assets package*.json ./dist/
pushd ./dist
NODE_ENV=production npm ci --omit=dev --omit=optional
popd
