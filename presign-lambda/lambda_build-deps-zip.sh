#!/bin/zsh
set -v

# empty zip for now
# echo UEsFBgAAAAAAAAAAAAAAAAAAAAAAAA==  | openssl enc -d -base64 > ./lambda_output/deps.zip

# pip install \
#   --platform=manylinux2014_x86_64 \
#   --target=./python/lib/python3.12/site-packages \
#   --only-binary=:all: \
#   -r ./requirements.txt

# zip -r ./lambda_output/deps.zip python
# rm -rf python
