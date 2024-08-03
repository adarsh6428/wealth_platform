import { Box } from '@mui/material'

export const getActivityIcon = (activityName: string) => {
    switch (activityName) {
        case 'NEW_LEARNING_MATERIAL':
            return (
                <Box
                    component="img"
                    src="/assets/icons/Learning.svg"
                    alt="learning"
                />
            )
        case 'NEW_LEADS_ASSIGNED':
            return (
                <Box
                    component="img"
                    src="/assets/icons/person_add.svg"
                    alt="person_add"
                />
            )
        case 'PITCH_PRODUCT':
            return (
                <Box
                    component="img"
                    src="/assets/icons/category.svg"
                    alt="category"
                />
            )
        case 'COMPLETE_FNA_GOAL':
            return (
                <Box
                    component="img"
                    src="/assets/icons/assignment_turned_in.svg"
                    alt="assignment_turned_in"
                />
            )
        case 'RETAKE_FNA_GOAL':
            return (
                <Box
                    component="img"
                    src="/assets/icons/reset_image.svg"
                    alt="reset_image"
                />
            )
        case 'COLLECT_PAYMENT':
            return (
                <Box
                    component="img"
                    src="/assets/icons/shopping_cart_checkout.svg"
                    alt="shopping_cart_checkout"
                />
            )
        case 'COLLECT_FAILED_PAYMENT':
            return (
                <Box
                    component="img"
                    src="/assets/icons/credit_score.svg"
                    alt="credit_score"
                />
            )
        case 'CLIENT_REGISTRATION_FAILED':
            return (
                <Box
                    component="img"
                    src="/assets/icons/person_alert.svg"
                    alt="person_alert"
                />
            )
        case 'REGISTER_MANDATE':
            return (
                <Box
                    component="img"
                    src="/assets/icons/app_registration.svg"
                    alt="app_registration"
                />
            )
        case 'MANDATE_REGISTRATION_FAILED':
            return (
                <Box
                    component="img"
                    src="/assets/icons/data_alert.svg"
                    alt="data_alert"
                />
            )
        case 'MANDATE_APPROVAL_FAILED':
            return (
                <Box
                    component="img"
                    src="/assets/icons/data_alert.svg"
                    alt="data_alert"
                />
            )
        case 'MUTUAL_FUND_TRANSACTION_FAILED':
            return (
                <Box
                    component="img"
                    src="/assets/icons/data_alert.svg"
                    alt="data_alert"
                />
            )
        case 'UPSELL_CROSS_SELL':
            return (
                <Box
                    component="img"
                    src="/assets/icons/storefront.svg"
                    alt="storefront"
                />
            )
        case 'COMPLETE_APPLICATION':
            return (
                <Box
                    component="img"
                    src="/assets/icons/beenhere.svg"
                    alt="beenhere"
                />
            )
        case 'ADDITIONAL_INVESTMENT':
            return (
                <Box
                    component="img"
                    src="/assets/icons/add_card.svg"
                    alt="add_card"
                />
            )
        case 'NFO':
            return (
                <Box
                    component="img"
                    src="/assets/icons/add_business.svg"
                    alt="add_business"
                />
            )
        case 'APPROVE_MF_TRADE':
            return (
                <Box
                    component="img"
                    src="/assets/icons/fact_check.svg"
                    alt="fact_check"
                />
            )
        case 'MEETING':
            return (
                <Box
                    component="img"
                    src="/assets/icons/group.svg"
                    alt="group"
                />
            )
        case 'RENEWAL_PAYMENT_COLLECTION':
            return (
                <Box
                    component="img"
                    src="/assets/icons/history.svg"
                    alt="history"
                />
            )
        case 'RENEWAL_PAYMENT_NOTICE':
            return (
                <Box
                    component="img"
                    src="/assets/icons/restart_alt.svg"
                    alt="restart_alt"
                />
            )
        case 'RENEWAL_OF_SIP':
            return (
                <Box
                    component="img"
                    src="/assets/icons/rotate_left.svg"
                    alt="rotate_left"
                />
            )
        case 'BIRTHDAY_GREETINGS':
            return (
                <Box component="img" src="/assets/icons/cake.svg" alt="cake" />
            )
        case 'ANNIVERSARY_WISHESH':
            return (
                <Box
                    component="img"
                    src="/assets/icons/bookmark_heart.svg"
                    alt="bookmark_heart"
                />
            )
        case 'MARRIAGE_WISHESH':
            return (
                <Box
                    component="img"
                    src="/assets/icons/celebration.svg"
                    alt="celebration"
                />
            )
        case 'GENERAL_CATCH_UP':
            return (
                <Box
                    component="img"
                    src="/assets/icons/waving_hand.svg"
                    alt="waving_hand"
                />
            )
        case 'CERTIFICATION_RENEWAL':
            return (
                <Box
                    component="img"
                    src="/assets/icons/developer_guide.svg"
                    alt="developer_guide"
                />
            )
        case 'REGULATORY_TRAINING':
            return (
                <Box
                    component="img"
                    src="/assets/icons/local_library.svg"
                    alt="local_library"
                />
            )
        case 'PRODUCT_TRAINING':
            return (
                <Box
                    component="img"
                    src="/assets/icons/school.svg"
                    alt="school"
                />
            )
        case 'SKILL_DEVELOPMENT':
            return (
                <Box
                    component="img"
                    src="/assets/icons/cast_for_education.svg"
                    alt="cast_for_education"
                />
            )
        default:
            return ''
    }
}
