def call(Map params) {
    def shardParts = params.SHARD.split('/')
    def shardIndex = shardParts[0]
    def shardTotal = shardParts.length > 1 ? shardParts[1] : '1'

    def grepFlag = ''
    switch (params.SUITE) {
        case 'smoke':
            grepFlag = '--grep @smoke'
            break
        case 'regression':
            grepFlag = '--grep @regression'
            break
        default:
            grepFlag = ''
    }

    sh """
        npx playwright test \\
            --project=${params.PROJECT} \\
            ${grepFlag} \\
            --shard=${shardIndex}/${shardTotal}
    """
}

return this
