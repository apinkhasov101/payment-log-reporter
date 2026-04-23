const createReport = require('../src/utils/report');

test('createReport returns expected substrings - like section headers', () => {
    // dummy data for input that createReport would expect
    const arg1 = { successfulPayments: 1, failedPayments: 1, pendingPayments: 2 }
    const arg2 = { US: { USD: 6069 }, PT: { EUR: 310 } }
    const arg3 = {
        givequickflow: { pending: 1, failed: 1 },
        wikLyfe: { pending: 1 },
        wikiTimne: { success: 1 }}
    const arg4 = {
        '11': { success: 1 },
        '03': { pending: 1, failed: 1 },
        '02': { pending: 1 }}
    const arg5 = {
            google: { pending: 1, failed: 1 },
            apple: { pending: 1 },
            paypal: { success: 1 }}
    const arg6 = {
        visa: { pending: 1, failed: 1 },
        mc: { pending: 1 },
        discover: { success: 1 }}
    
    

    // apply createReport func onto each line
    const result = createReport(arg1, arg2, arg3, arg4, arg5, arg6)
   
    // check the result
    expect(result).toContain('# Payment Reporting')
    expect(result).toContain('## Payment Statuses')
    expect(result).toContain('## Campaign Insights')
    expect(result).toContain('## Hourly Insights')
    expect(result).toContain('## Donation Details')
    // new reports added for test
    expect(result).toContain('## Payment Method Insights')
    expect(result).toContain('## Payment Processor Insights')
    // also checking data values appear somewhere in string
    expect(result).toContain('|1|1|2|')
    // newly added for value parseInt conversion fix
    expect(result).toContain('60.69')
    expect(result).toContain('3.10')
})