const { accumulateMetrics, createAccumulator } = require('../src/utils/accumulator')

test('accumulateMetrics returns all answers properly formatted', () => { // mapped obj for paymentStatuses, nested obj for everything else
  // put inside the test function, otherwise in module scope of test file, SAME ISSUE
  const state = createAccumulator() // fresh state for this test only
  
  // dummy data to iterate over
    const line = 
    [{ paymentStatus: "failed", campaign: 'givequickflow', hourOfCampaign: '03', country: "US", donationCurrency: "USD", donationAmount: 25.00 },
    { paymentStatus: "success", campaign: 'wikiTimne', country: "US", hourOfCampaign: '11', donationCurrency: "USD", donationAmount: 10.00 },
    { paymentStatus: 'pending', paymentMethod: 'visa',paymentProcessor: 'cc',country: 'US',campaign: 'givequickflow',donationAmount: 25.69,donationCurrency: 'USD',hourOfCampaign: '03'},
    { paymentStatus: "pending", campaign: 'wikLyfe', country: "PT", hourOfCampaign: '02', donationCurrency: "EUR", donationAmount: 3.10 }]

    // apply accumulateMetrics func onto each line
    line.forEach(line => accumulateMetrics(state, line))
   
    // check the result
    expect(state.paymentStatuses).toEqual({ successfulPayments: 1, failedPayments: 1, pendingPayments: 2 })
    expect(state.donationDetails).toEqual({ US: { USD: 6069 }, PT: { EUR: 310 } })
    expect(state.campaignStats).toEqual({
        givequickflow: { pending: 1, failed: 1 },
        wikLyfe: { pending: 1 },
        wikiTimne: { success: 1 }
})
    expect(state.hourlyStats).toEqual({
  '11': { success: 1 },
  '03': { pending: 1, failed: 1 },
  '02': { pending: 1 }
})
})