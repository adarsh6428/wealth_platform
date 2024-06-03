import { format, formatDistance, isToday } from 'date-fns'
import {
    IActivityDetails,
    ICustomerAllDetails,
    IGetMandateDetailsById,
    Nullable,
} from 'src/utilities'

export const cardActivityTitle = (activityType: string, name: string) => {
    switch (activityType) {
        case 'NEW_LEADS_ASSIGNED':
            return `Contact this new lead - ${name}, assigned to you recently.`
        case 'PITCH_PRODUCT':
            return `Advise these life insurance products to your new customer.`
        case 'COMPLETE_FNA_GOAL':
            return `Complete ${name}'s Financial Profile Assessment & Goal Planning.`
        case 'RETAKE_FNA_GOAL':
            return `Renew ${name}'s Financial Profile Assessment.`
        case 'COLLECT_PAYMENT':
            return `Collect pending payment from ${name}!`
        case 'COLLECT_FAILED_PAYMENT':
            return `Collect failed payment from ${name}.`
        case 'CLIENT_REGISTRATION_FAILED':
            return `${name}'s registration at BSE has failed. Retry again.`
        case 'REGISTER_MANDATE':
            return `Close ${name}'s pending mutual fund mandate.`
        case 'MANDATE_REGISTRATION_FAILED':
            return `Mutual Fund mandate registration Failed for ${name}`
        case 'MUTUAL_FUND_TRANSACTION_FAILED':
            return `${name}'s mandate registration has failed. Please retry.`
        case 'UPSELL_CROSS_SELL':
            return `New cross-sell opportunity to ${name}.`
        case 'COMPLETE_APPLICATION':
            return `Close ongoing application from ${name}.`
        case 'ADDITIONAL_INVESTMENT':
            return `Recommended more investments to ${name}.`
        case 'APPROVE_MF_TRADE':
            return `${name}'s approval on Mutual Fund transactions is pending.`
        case 'RENEWAL_PAYMENT_COLLECTION':
            return `Time to collect premium from ${name} for his renewal.`
        case 'RENEWAL_PAYMENT_NOTICE':
            return `Inform ${name} about their upcoming renewal, well in advance.`
        case 'RENEWAL_OF_SIP':
            return `${name}'s SIP renewal is pending.`
        case 'BIRTHDAY_GREETINGS':
            return `Don't miss out on wishing ${name} for their birthday!`
        case 'WEDDING ANNIVERSARY':
            return `It was ${name}'s wedding anniversary recently.`
        case 'MARRIAGE_WISHESH':
            return `Your client - ${name}, entered a new life stage recently.`
        case 'GENERAL_CATCH_UP':
            return `It's time for a quick catchup with your client - ${name}.`
        case 'MEETING':
            return `Detailed discussion with ${name}.`
        case 'MANDATE_APPROVAL_FAILED':
            return `Mutual Fund mandate Approval Failed for ${name}`
        default:
            return `Unexpected Error`
    }
}

export const cardActivityDesText = (activityType: string, name: string) => {
    switch (activityType) {
        case 'NEW_LEADS_ASSIGNED':
            return `Please contact the customer and try to take an online/offline assignment to discuss it further.`
        case 'PITCH_PRODUCT':
            return `You have recently completed all analysis for your new customer ${name}. Discuss a suitable product with him with to improve his FNA score.`
        case 'COMPLETE_FNA_GOAL':
            return `You have not yet completed the required analysis activities for your new customer. Please work with them to get a holistic picture of their finances.`
        case 'RETAKE_FNA_GOAL':
            return `${name}'s previous assessment was more than 365 days ago. It's time to re-assess his finances.`
        case 'COLLECT_PAYMENT':
            return `${name}'s previous assessment was more than 365 days ago. It's time to re-assess his finances.`
        case 'COLLECT_FAILED_PAYMENT':
            return `${name}'s payment for his life insurance application didn't go through. You can ask them to retry payment or collect a different record of payment made.`
        case 'CLIENT_REGISTRATION_FAILED':
            return `Reach out to the client and retry with fresh details.`
        case 'REGISTER_MANDATE':
            return `Mandate was not recorded even after 7 days of initial account onboarding.`
        case 'MANDATE_REGISTRATION_FAILED':
            return `Reach out to the client and retry with the mandate registration.`
        case 'MUTUAL_FUND_TRANSACTION_FAILED':
            return `You can retry mandate registration with different details this time for better chances for success.`
        case 'UPSELL_CROSS_SELL':
            return `With the recent <product> that has been purchased by ${name} yesterday, we feel this <product> can be a perfect additional buy.`
        case 'COMPLETE_APPLICATION':
            return `Payment for Life Insurance application is collected 2 days ago. Submission of the final form is still pending.`
        case 'ADDITIONAL_INVESTMENT':
            return `Feasible market conditions call for additional investments by all types of investors.`
        case 'APPROVE_MF_TRADE':
            return `${name} has not approved the transaction yet on the link that was shared with them.`
        case 'RENEWAL_PAYMENT_COLLECTION':
            return `Advise client to pay their renewal fee to avoid their policy from getting lapsed.`
        case 'RENEWAL_PAYMENT_NOTICE':
            return `Inform client about their renewal in advance so that they can manage their expenses.`
        case 'RENEWAL_OF_SIP':
            return `${name} has not approved the transaction yet on the link that was shared with them.`
        case 'BIRTHDAY_GREETINGS':
            return `It's important to communicate with clients on special occasions.`
        case 'WEDDING ANNIVERSARY':
            return `It's important to communicate with clients on special occasions.`
        case 'MARRIAGE_WISHESH':
            return `It's important to communicate with clients on special occasions.`
        case 'GENERAL_CATCH_UP':
            return `Have a general talk with ${name} about their experience with WealthRight, and if they are looking for any financial advisory or needs.`
        case 'MEETING':
            return `You have a detailed discussion planned for today with ${name}.`
        case 'MANDATE_APPROVAL_FAILED':
            return `Reach out to the client and recreate a new Mandate`
        default:
            return `Unexcepted Error`
    }
}

export const cardActivitymoreText1 = (
    activity: IActivityDetails,
    customerData: ICustomerAllDetails,
    mandateDetails?: Nullable<IGetMandateDetailsById>
) => {
    switch (activity.activityName) {
        case 'NEW_LEADS_ASSIGNED':
            return `Assigned On: ${format(new Date(customerData?.addedOn ?? 0), 'dd-MMM-yy')} (${formatDistance(new Date(customerData?.addedOn ?? 0), new Date())} ago)`
        case 'MEETING': {
            const startDate = activity?.startDate ?? ''
            const formattedDate = startDate
                ? `${format(new Date(startDate), 'H:mm a')} (${isToday(new Date(startDate)) ? 'Today' : format(new Date(startDate), 'do MMM')})`
                : ''
            return formattedDate
        }
        case 'MANDATE_APPROVAL_FAILED': {
            return `Mandate Name: ${mandateDetails?.mandatename}`
        }
        default:
            return `Unexcepted Error`
    }
}

export const cardActivitymoreText2 = (
    activity: IActivityDetails,
    mandateDetails?: Nullable<IGetMandateDetailsById>
) => {
    switch (activity.activityName) {
        case 'MANDATE_APPROVAL_FAILED': {
            return `Mandate Amount: ${mandateDetails?.amount}`
        }
        default:
            return ``
    }
}
