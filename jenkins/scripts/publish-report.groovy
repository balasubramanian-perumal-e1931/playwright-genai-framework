def call() {
    sh '''
        if [ -d "playwright-report" ]; then
            echo "Publishing Playwright HTML report..."
            ls -la playwright-report/
        else
            echo "No playwright-report directory found."
        fi
    '''

    publishHTML([
        allowMissing: true,
        alwaysLinkToLastBuild: true,
        keepAll: true,
        reportDir: 'playwright-report',
        reportFiles: 'index.html',
        reportName: 'Playwright Test Report',
        reportTitles: 'Playwright Report'
    ])
}

return this
