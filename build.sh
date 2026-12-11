#!/bin/sh
# Builds a-tan-for-thunderbird.xpi from addon/
set -e
cd "$(dirname "$0")"
rm -f a-tan-for-thunderbird.xpi
(cd addon && zip -q -X -r ../a-tan-for-thunderbird.xpi .)
echo "Built a-tan-for-thunderbird.xpi"
