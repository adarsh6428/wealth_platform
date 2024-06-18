import { Box } from '@mui/material'

export const getActivityIcon = (activityName: string) => {
    switch (activityName) {
        case 'NEW_LEARNING_MATERIAL':
            return <Box component="img" src="/assets/icons/Learning.svg" />
        case 'NEW_LEADS_ASSIGNED':
            return <Box component="img" src="/assets/icons/person_add.svg" />
        case 'PITCH_PRODUCT':
            return <Box component="img" src="/assets/icons/category.svg" />
        case 'COMPLETE_FNA_GOAL':
            return (
                <Box
                    component="img"
                    src="/assets/icons/assignment_turned_in.svg"
                />
            )
        case 'RETAKE_FNA_GOAL':
            return <Box component="img" src="/assets/icons/reset_image.svg" />
        case 'COLLECT_PAYMENT':
            return (
                <Box
                    component="img"
                    src="/assets/icons/shopping_cart_checkout.svg"
                />
            )
        case 'COLLECT_FAILED_PAYMENT':
            return <Box component="img" src="/assets/icons/credit_score.svg" />
        case 'CLIENT_REGISTRATION_FAILED':
            return <Box component="img" src="/assets/icons/person_alert.svg" />
        case 'REGISTER_MANDATE':
            return (
                <Box component="img" src="/assets/icons/app_registration.svg" />
            )
        case 'MANDATE_REGISTRATION_FAILED':
            return <Box component="img" src="/assets/icons/data_alert.svg" />
        case 'MANDATE_APPROVAL_FAILED':
            return <Box component="img" src="/assets/icons/data_alert.svg" />
        case 'MUTUAL_FUND_TRANSACTION_FAILED':
            return <Box component="img" src="/assets/icons/data_alert.svg" />
        case 'UPSELL_CROSS_SELL':
            return <Box component="img" src="/assets/icons/storefront.svg" />
        case 'COMPLETE_APPLICATION':
            return <Box component="img" src="/assets/icons/beenhere.svg" />
        case 'ADDITIONAL_INVESTMENT':
            return <Box component="img" src="/assets/icons/add_card.svg" />
        case 'NFO':
            return <Box component="img" src="/assets/icons/add_business.svg" />
        case 'APPROVE_MF_TRADE':
            return <Box component="img" src="/assets/icons/fact_check.svg" />
        case 'MEETING':
            return <Box component="img" src="/assets/icons/group.svg" />
        case 'RENEWAL_PAYMENT_COLLECTION':
            return <Box component="img" src="/assets/icons/history.svg" />
        case 'RENEWAL_PAYMENT_NOTICE':
            return <Box component="img" src="/assets/icons/restart_alt.svg" />
        case 'RENEWAL_OF_SIP':
            return <Box component="img" src="/assets/icons/rotate_left.svg" />
        case 'BIRTHDAY_GREETINGS':
            return <Box component="img" src="/assets/icons/cake.svg" />
        case 'ANNIVERSARY_WISHESH':
            return (
                <Box component="img" src="/assets/icons/bookmark_heart.svg" />
            )
        case 'MARRIAGE_WISHESH':
            return <Box component="img" src="/assets/icons/celebration.svg" />
        case 'GENERAL_CATCH_UP':
            return <Box component="img" src="/assets/icons/waving_hand.svg" />
        case 'CERTIFICATION_RENEWAL':
            return (
                <Box component="img" src="/assets/icons/developer_guide.svg" />
            )
        case 'REGULATORY_TRAINING':
            return <Box component="img" src="/assets/icons/local_library.svg" />
        case 'PRODUCT_TRAINING':
            return <Box component="img" src="/assets/icons/school.svg" />
        case 'SKILL_DEVELOPMENT':
            return (
                <Box
                    component="img"
                    src="/assets/icons/cast_for_education.svg"
                />
            )
        default:
            return ''
    }
}
