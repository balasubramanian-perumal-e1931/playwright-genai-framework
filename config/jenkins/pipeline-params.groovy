/**
 * Shared Jenkins pipeline parameter definitions.
 * Import or copy into Jenkinsfile as needed.
 */
def call() {
    return [
        choice(name: 'TEST_ENV', choices: ['dev', 'staging', 'prod'], description: 'Target environment'),
        choice(name: 'SUITE', choices: ['smoke', 'regression', 'all'], description: 'Test suite tag filter'),
        choice(name: 'TYPE', choices: ['ui', 'api', 'all'], description: 'Test type to run'),
        string(name: 'SHARD', defaultValue: '1/1', description: 'Shard index/total e.g. 1/4'),
        string(name: 'PROJECT', defaultValue: 'ui-chromium', description: 'Playwright project name'),
        booleanParam(name: 'PUBLISH_REPORT', defaultValue: true, description: 'Archive HTML report'),
    ]
}

return this
