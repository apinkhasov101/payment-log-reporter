// helper functions to populate markdown with relevant data
const countryData = (donationDetails) => {
    let rows = ''
    // iterate through the country keys in donationDetails
    for (const country of Object.keys(donationDetails)) {
        // iterate through the nested currency keys
        for (const currency of Object.keys(donationDetails[country])) {
            // declare a value for the currency's amount 
            const amount = (donationDetails[country][currency] / 100).toFixed(2) // convert amount back to dollars for accurate value reporting
            // populate the rows for the donation details table
            rows += `| ${country} | ${currency} | ${amount} |\n`
        }
    }
    return rows
}

// helper function to populate campaign data
const campaignData = (campaignStats) => {
    let rows = ''
    // iterate through the campaign keys in campaignStats
    for (const campaign of Object.keys(campaignStats)) {
            // check if campaign field has value and store it to a variable
            const success = campaignStats[campaign].success || 0
            const pending = campaignStats[campaign].pending || 0
            const failed = campaignStats[campaign].failed || 0

    
            // populate the rows for the donation details table
            rows += `| ${campaign} | ${success} | ${pending} | ${failed} |\n`
    }
    return rows
}

// helper function to populate hourly data
const hourlyData = (hourlyStats) => {
    let rows = ''
    // iterate through the campaign keys in campaignStats
    for (const hourOfCampaign of Object.keys(hourlyStats).sort((a, b) => a - b)) { // sort keys in hourlyStats to display hours in chronological order on the report
            // check if campaign field has value and store it to a variable
            const success = hourlyStats[hourOfCampaign].success || 0
            const pending = hourlyStats[hourOfCampaign].pending || 0
            const failed = hourlyStats[hourOfCampaign].failed || 0

    
            // populate the rows for the donation details table
            rows += `| ${hourOfCampaign} | ${success} | ${pending} | ${failed} |\n`
    }
    return rows
}

// helper function to populate payment Processor data
const payProcessorData = (payProcessorStats) => {
    let rows = ''
    // iterate through the campaign keys in campaignStats
    for (const paymentProcessor of Object.keys(payProcessorStats).sort((a, b) => a - b)) { // sort keys in payProcessorStats to display hours in chronological order on the report
            // check if campaign field has value and store it to a variable
            const success = payProcessorStats[paymentProcessor].success || 0
            const pending = payProcessorStats[paymentProcessor].pending || 0
            const failed = payProcessorStats[paymentProcessor].failed || 0

    
            // populate the rows for the donation details table
            rows += `| ${paymentProcessor} | ${success} | ${pending} | ${failed} |\n`
    }
    return rows
}


// helper function to populate paymentMethod data
const payMethodData = (payMethodStats) => {
    let rows = ''
    // iterate through the campaign keys in campaignStats
    for (const paymentMethod of Object.keys(payMethodStats).sort((a, b) => a - b)) { // sort keys in payMethodStats to display hours in chronological order on the report
            // check if campaign field has value and store it to a variable
            const success = payMethodStats[paymentMethod].success || 0
            const pending = payMethodStats[paymentMethod].pending || 0
            const failed = payMethodStats[paymentMethod].failed || 0

    
            // populate the rows for the donation details table
            rows += `| ${paymentMethod} | ${success} | ${pending} | ${failed} |\n`
    }
    return rows
}


const createReport = (paymentStatuses, donationDetails, campaignStats, hourlyStats, payProcessorStats, payMethodStats) => {
    
    const report =`
# Payment Reporting
Generated on ${new Date().toUTCString()}

## Payment Statuses
| Successes | Failures | Pending |
|-----------|----------|---------|
|${paymentStatuses.successfulPayments}|${paymentStatuses.failedPayments}|${paymentStatuses.pendingPayments}|


## Donation Details
| Country | Currency | Total |
|-----------|----------|---------|
${countryData(donationDetails)}

## Campaign Insights
| Campaign Name | Success | Pending | Failure |
|-----------|----------|---------|---------|
${campaignData(campaignStats)}

## Hourly Insights
| Hour of Payment | Success | Pending | Failure |
|-----------|----------|---------|---------|
${hourlyData(hourlyStats)}

## Payment Method Insights
| Method of Payment | Success | Pending | Failure |
|-----------|----------|---------|---------|
${payMethodData(payMethodStats)}

## Payment Processor Insights
| Processor of Payment | Success | Pending | Failure |
|-----------|----------|---------|---------|
${payProcessorData(payProcessorStats)}
`
    return report
}

 module.exports = createReport