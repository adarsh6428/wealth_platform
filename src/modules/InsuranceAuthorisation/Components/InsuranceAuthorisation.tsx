import { Box } from '@mui/material'
import { LobList } from 'src/utilities'
import { OTPForm, ProposalDocumentFormData, VerificationSuccessful } from '.'
import { useHandleInsuranceAuth, useProposalCustomerData } from '../Hooks'
import { InsuranceAuthFooter } from './Footer'
import { InsuranceAuthHeader } from './Header'

export const InsuranceAuthorisation = () => {
    const {
        pages,
        isLoading,
        proposalId,
        customerData,
        tokenDetails,
        agentDetails,
        quotationDetails,
        formattedSectionsInput,
        uploadedDocumentsData,
        groupAndRepeaterByPage,
    } = useProposalCustomerData()

    const {
        otp,
        setOtp,
        authForm,
        isOtpSent,
        setIsOtpSent,
        handleSendOTP,
        timeRemaining,
        handleVerifyOTP,
        setTimeRemaining,
    } = useHandleInsuranceAuth(
        proposalId ?? '',
        tokenDetails,
        customerData?.mobileNo ?? null,
        customerData?.firstName ?? null
    )

    const customerName = `${customerData?.firstName ?? ''} ${customerData?.lastName ?? ''}`
    const agentName = `${agentDetails?.firstName ?? ''} ${agentDetails?.lastName ?? ''}`

    return (
        <Box sx={{ maxWidth: '600px', margin: 'auto' }}>
            <InsuranceAuthHeader customerName={customerName} />

            {!isOtpSent ? (
                <ProposalDocumentFormData
                    customerData={customerData}
                    agentDetails={agentDetails}
                    isLoading={isLoading}
                    uploadedDocumentsData={uploadedDocumentsData}
                    lobName={
                        LobList?.[
                            quotationDetails?.quotationdetailList?.[0]
                                ?.lob as keyof typeof LobList
                        ]
                    }
                    pages={pages}
                    groupAndRepeaterByPage={groupAndRepeaterByPage}
                    formattedSectionsInput={formattedSectionsInput}
                />
            ) : (
                <OTPForm
                    otp={otp}
                    setOtp={setOtp}
                    authForm={authForm}
                    setIsOtpSent={setIsOtpSent}
                    timeRemaining={timeRemaining}
                    setTimeRemaining={setTimeRemaining}
                    handleSendOTP={handleSendOTP}
                    phoneNumber={customerData?.mobileNo ?? ''}
                    customerName={customerName}
                    agentName={agentName}
                />
            )}

            <InsuranceAuthFooter
                isOtpSent={isOtpSent}
                handleSendOTP={handleSendOTP}
                handleVerifyOTP={handleVerifyOTP}
                otp={otp}
                agentName={agentName}
                agentId={agentDetails?.userId ?? ''}
            />

            <VerificationSuccessful />
        </Box>
    )
}
