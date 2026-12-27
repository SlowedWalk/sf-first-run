#!/bin/sh
set -- --test-reporter=spec --test-reporter-destination=stdout
if [ -n "$SF_REPORTS" ]; then
  set -- "$@" --test-reporter=junit --test-reporter-destination="$SF_REPORTS/tests.xml"
fi
exec node --test "$@" "test/*.test.mjs"
