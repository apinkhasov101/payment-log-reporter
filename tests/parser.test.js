const lineParser = require('../src/utils/parser');

test('lineParser returns all strings except donationAmount which must be a num', () => {
    // dummy data for input
    const line = "Apr  8 01:07:11 payments1007 gravy_gateway_payment_init: 245979408:245979408.1  FINAL STATUS: 'complete:process' - , paypal, US, en.wikipedia.org, vw_1371~vh_724~otherAmt_0~ptf_1~time_25, 31.20, USD,"

    // call the function to test
    const result = lineParser(line)
   
    // check the result
    expect(typeof result.paymentStatus).toBe('string')
    expect(typeof result.paymentMethod).toBe('string')
    expect(typeof result.paymentProcessor).toBe('string')
    expect(typeof result.country).toBe('string')
    expect(typeof result.campaign).toBe('string')
    expect(typeof result.donationAmount).toBe('number')
    expect(typeof result.donationCurrency).toBe('string')
    expect(typeof result.hourOfCampaign).toBe('string')
})
