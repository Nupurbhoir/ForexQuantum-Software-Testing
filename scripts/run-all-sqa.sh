#!/usr/bin/env bash
set -euo pipefail

APP_PORT=4173
BASE_URL="http://127.0.0.1:${APP_PORT}"

echo "============================================================"
echo " ForexQuantum - Full SQA Suite Runner (Nupur Vijay Bhoir)"
echo "============================================================"

echo "[1/5] Building ForexQuantum React application..."
npm run build

echo "[2/5] Starting ForexQuantum preview server on ${BASE_URL}..."
npx vite preview --port "${APP_PORT}" --host 127.0.0.1 > /tmp/forexquantum-preview.log 2>&1 &
SERVER_PID=$!

cleanup() {
  echo "Stopping preview server (PID: ${SERVER_PID})..."
  kill "${SERVER_PID}" 2>/dev/null || true
}
trap cleanup EXIT

for i in $(seq 1 30); do
  if curl -sf "${BASE_URL}" > /dev/null; then
    echo "Preview server is ready."
    break
  fi
  sleep 1
done

echo "[3/5] Running Selenium POM TestNG Suite (6 scenarios)..."
(cd selenium-tests && mvn test -DbaseUrl="${BASE_URL}" -Dheadless=true)

echo "[4/5] Running Cypress E2E Test..."
env -u ELECTRON_RUN_AS_NODE NO_PROXY=127.0.0.1,localhost no_proxy=127.0.0.1,localhost ./node_modules/.bin/cypress run --browser chrome --headless --config baseUrl="${BASE_URL}"

echo "[5/5] Running 3 JMeter Performance Load Tests..."
JMETER_BIN="$(command -v jmeter || echo "${HOME}/.local/tools/apache-jmeter-5.6.3/bin/jmeter")"
mkdir -p jmeter/results
rm -rf jmeter/results/*
"${JMETER_BIN}" -n -t jmeter/scenario1_baseline_load.jmx -Jhost=127.0.0.1 -Jport="${APP_PORT}" -l jmeter/results/scenario1.jtl -e -o jmeter/results/scenario1-html
"${JMETER_BIN}" -n -t jmeter/scenario2_spike_stress.jmx -Jhost=127.0.0.1 -Jport="${APP_PORT}" -l jmeter/results/scenario2.jtl -e -o jmeter/results/scenario2-html
"${JMETER_BIN}" -n -t jmeter/scenario3_endurance_soak.jmx -Jhost=127.0.0.1 -Jport="${APP_PORT}" -l jmeter/results/scenario3.jtl -e -o jmeter/results/scenario3-html

echo "============================================================"
echo " ALL SQA CHECKS COMPLETE!"
echo " - Extent Report: selenium-tests/target/extent-reports/ForexQuantum-ExtentReport.html"
echo " - Logs:          selenium-tests/target/logs/selenium-execution.log"
echo " - Cypress Shots: cypress/screenshots/"
echo " - JMeter HTML:   jmeter/results/scenario{1,2,3}-html/index.html"
echo "============================================================"
