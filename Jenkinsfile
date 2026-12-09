pipeline {
    agent any

    tools {
        maven 'Maven-3'
        nodejs 'NodeJS-22'
    }

    environment {
        APP_PORT   = '4173'
        BASE_URL   = "http://localhost:${APP_PORT}"
        SERVER_PID = ''
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                echo 'Checked out ForexQuantum repository successfully.'
            }
        }

        stage('Install & Build React App') {
            steps {
                sh '''
                    npm ci
                    npm run typecheck
                    npm run build
                '''
            }
        }

        stage('Start ForexQuantum Preview Server') {
            steps {
                sh '''
                    npx vite preview --port ${APP_PORT} --host 127.0.0.1 > preview-server.log 2>&1 &
                    echo $! > .preview.pid
                    for i in $(seq 1 30); do
                        if curl -sf ${BASE_URL} > /dev/null; then
                            echo "ForexQuantum server ready at ${BASE_URL}"
                            exit 0
                        fi
                        sleep 1
                    done
                    echo "Server failed to start" && exit 1
                '''
            }
        }

        stage('Selenium POM Test Suite (6 Scenarios)') {
            steps {
                dir('selenium-tests') {
                    sh "mvn clean test -DbaseUrl=${BASE_URL} -Dheadless=true"
                }
            }
        }

        stage('Cypress E2E Automation') {
            steps {
                sh 'env -u ELECTRON_RUN_AS_NODE NO_PROXY=127.0.0.1,localhost no_proxy=127.0.0.1,localhost npx cypress run --browser chrome --headless --config baseUrl=${BASE_URL}'
            }
        }

        stage('JMeter Performance Testing (3 Scenarios)') {
            steps {
                sh '''
                    JMETER_BIN="$(command -v jmeter || echo "${HOME}/.local/tools/apache-jmeter-5.6.3/bin/jmeter")"
                    mkdir -p jmeter/results
                    rm -rf jmeter/results/*

                    "${JMETER_BIN}" -n -t jmeter/scenario1_baseline_load.jmx -Jhost=127.0.0.1 -Jport=${APP_PORT} \
                        -l jmeter/results/scenario1.jtl -e -o jmeter/results/scenario1-html

                    "${JMETER_BIN}" -n -t jmeter/scenario2_spike_stress.jmx -Jhost=127.0.0.1 -Jport=${APP_PORT} \
                        -l jmeter/results/scenario2.jtl -e -o jmeter/results/scenario2-html

                    "${JMETER_BIN}" -n -t jmeter/scenario3_endurance_soak.jmx -Jhost=127.0.0.1 -Jport=${APP_PORT} \
                        -l jmeter/results/scenario3.jtl -e -o jmeter/results/scenario3-html
                '''
            }
        }
    }

    post {
        always {
            sh '''
                if [ -f .preview.pid ]; then
                    kill $(cat .preview.pid) || true
                    rm -f .preview.pid
                fi
            '''
            archiveArtifacts artifacts: 'selenium-tests/target/extent-reports/**, selenium-tests/target/logs/**, cypress/screenshots/**, jmeter/results/**', allowEmptyArchive: true
            junit allowEmptyResults: true, testResults: 'selenium-tests/target/surefire-reports/*.xml'
        }
        success {
            echo 'ForexQuantum SQA CI/CD Pipeline PASSED!'
        }
        failure {
            echo 'ForexQuantum SQA CI/CD Pipeline FAILED! Inspect archived ExtentReports, Screenshots, and JMeter dashboards.'
        }
    }
}
