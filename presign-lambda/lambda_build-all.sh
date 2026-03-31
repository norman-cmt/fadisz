#!/bin/zsh
set -v

rm -rf ./lambda_output
mkdir ./lambda_output

./lambda_build-deps-zip.sh
./lambda_build-func-zip.sh
