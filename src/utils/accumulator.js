// the starting state
const createAccumulator = () => ({
    paymentStatuses: {
    successfulPayments: 0,
    failedPayments: 0,
    pendingPayments: 0},

// start state: objects below get built with each log
 donationDetails: {},

 campaignStats: {},

 hourlyStats: {},

 payProcessorStats: {},

 payMethodStats: {}
})

// func to build out the above objects
const accumulateMetrics = (state, parsedLine) =>{
    // check status of payment
    if(parsedLine.paymentStatus === "success"){
        state.paymentStatuses.successfulPayments++
    }
    else if (parsedLine.paymentStatus === "failed"){
        state.paymentStatuses.failedPayments++
    }
    else if (parsedLine.paymentStatus === "pending"){
        state.paymentStatuses.pendingPayments++
    }
    
    // if country doesn't exist in obj as key, create a new space for it to also hold currency
    state.donationDetails[parsedLine.country] ||= {}
    // if currency doesn't exist in obj as key, create it and set the value to 0
    state.donationDetails[parsedLine.country][parsedLine.donationCurrency] ||= 0
    // country and currency exist, so add the donationAmount from lineParser to this as a value
    state.donationDetails[parsedLine.country][parsedLine.donationCurrency] += Math.round(parsedLine.donationAmount * 100) // converting dollar amount to cents for better math and no floating errors
    
    
    // build campaign stats to see success/fail/pending per campaign
    // if campaign name doesn't exist as key
    state.campaignStats[parsedLine.campaign] ||= {}
    state.campaignStats[parsedLine.campaign][parsedLine.paymentStatus] ||= 0
    state.campaignStats[parsedLine.campaign][parsedLine.paymentStatus]++
    
    // build hourlyStats to count total payments per hour (attempts and successes)
    // if hour doesn't exist in obj as key, declare it
    state.hourlyStats[parsedLine.hourOfCampaign] ||= {}
    state.hourlyStats[parsedLine.hourOfCampaign][parsedLine.paymentStatus] ||= 0
    state.hourlyStats[parsedLine.hourOfCampaign][parsedLine.paymentStatus]++


    state.payProcessorStats[parsedLine.paymentProcessor] ||= {}
    state.payProcessorStats[parsedLine.paymentProcessor][parsedLine.paymentStatus] ||= 0
    state.payProcessorStats[parsedLine.paymentProcessor][parsedLine.paymentStatus]++

    state.payMethodStats[parsedLine.paymentMethod] ||= {}
    state.payMethodStats[parsedLine.paymentMethod][parsedLine.paymentStatus] ||= 0
    state.payMethodStats[parsedLine.paymentMethod][parsedLine.paymentStatus]++
}

module.exports = {accumulateMetrics, createAccumulator} // exporting func per commonjs style