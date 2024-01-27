import { Close } from '@mui/icons-material'
import {
    Box,
    Button,
    CircularProgress,
    Dialog,
    Divider,
    Stack,
    Typography,
} from '@mui/material'
import { AxiosResponse } from 'axios'
import { useMemo, useState } from 'react'
import { UseQueryResult } from 'react-query'
import { ButtonContainer, DarkPaper, Header } from 'src/components'
import {
    EFundSetupSteps,
    useCustomerContext,
    useMFSetupFormContext,
} from 'src/providers'
import { INomineeAuthenticationDetails, TNomineeSchema } from 'src/utilities'
import { NomineeAuthStatus, NomineeCard, OtpVerification } from '.'

interface INomineeAuthenticationProps {
    nomineeDetails: TNomineeSchema[]
    openNomineeAuthentication: boolean
    setOpenNomineeAuthentication: React.Dispatch<React.SetStateAction<boolean>>
    getCustomerNominees: UseQueryResult<AxiosResponse, unknown>
    authenticationDetails?: INomineeAuthenticationDetails[]
}
export const NomineeAuthentication = ({
    nomineeDetails,
    openNomineeAuthentication,
    setOpenNomineeAuthentication,
    getCustomerNominees,
    authenticationDetails,
}: INomineeAuthenticationProps) => {
    const { customerData } = useCustomerContext()
    const { jointAccountHolderDetails, bseClientDetails } =
        useMFSetupFormContext()
    const { setActiveFundSetupStep, setIsFundSetupStatusOpen } =
        useMFSetupFormContext()
    const [showNomineeAuthStatus, setShowNomineeAuthStatus] = useState(false)

    const onNext = async () => {
        getCustomerNominees.refetch().then((res) => {
            setShowNomineeAuthStatus(true)
        })
    }

    const nomineesAuthenticated = useMemo(
        () =>
            authenticationDetails?.every((item) => !!item.isAuthenticated) ??
            false,
        [authenticationDetails]
    )

    const usersForNomineeAuth = useMemo(
        () => [
            {
                name: customerData?.fullName,
                applicantNumber: 'Primary Applicant',
                customerId: customerData?.customerId,
                isAuthenticated:
                    authenticationDetails?.find(
                        ({ customerId }) =>
                            customerId === customerData?.customerId
                    )?.isAuthenticated ?? false,
            },
            ...((bseClientDetails?.investingFor?.toUpperCase() === 'JOINT' &&
                jointAccountHolderDetails?.map((jointHolder, index) => ({
                    name: jointHolder?.fullName ?? 'N/A',
                    applicantNumber: `Applicant ${index === 0 ? 'One' : 'Two'}`,
                    customerId: jointHolder?.customerId,
                    isAuthenticated:
                        authenticationDetails?.find(
                            ({ customerId }) =>
                                customerId === jointHolder?.customerId
                        )?.isAuthenticated ?? false,
                }))) ||
                []),
        ],
        [
            authenticationDetails,
            bseClientDetails?.investingFor,
            customerData?.customerId,
            customerData?.fullName,
            jointAccountHolderDetails,
        ]
    )

    const onAuthStatusClose = () => {
        setShowNomineeAuthStatus(false)
        setOpenNomineeAuthentication(false)
        setIsFundSetupStatusOpen(true)
        setActiveFundSetupStep(EFundSetupSteps.fatcaRegistration)
    }

    return (
        <Dialog
            open={openNomineeAuthentication}
            fullScreen
            PaperComponent={DarkPaper}
        >
            <NomineeAuthStatus
                open={showNomineeAuthStatus}
                isCompleted={nomineesAuthenticated}
                setOpen={setShowNomineeAuthStatus}
                onClose={onAuthStatusClose}
            />

            <Header
                centerAligned={false}
                disableBack
                variant="secondary"
                options={{
                    text: {
                        title: 'Nominee Authentication',
                        subtitle: `Nominee - ${customerData?.fullName}`,
                    },
                    icon: {
                        primary: (
                            <Box
                                component="img"
                                src="/assets/icons/encrypted_icon.svg"
                            />
                        ),
                        secondary: <Close />,
                    },
                    iconAction: {
                        secondary: () => setOpenNomineeAuthentication(false),
                    },
                }}
            />
            {getCustomerNominees.isFetching && (
                <CircularProgress
                    sx={{ my: 4, mx: 'auto' }}
                    color="secondary"
                />
            )}
            {!getCustomerNominees.isFetching && (
                <>
                    <Stack direction="column" p={2} gap={3}>
                        {nomineeDetails.map((nominee, index) => (
                            <NomineeCard
                                key={nominee.id + nominee.pan}
                                index={index}
                                nominee={nominee}
                            />
                        ))}
                        <Button
                            variant="outlined"
                            onClick={() => setOpenNomineeAuthentication(false)}
                        >
                            Add more nominees
                        </Button>
                        <Divider />
                        <Typography variant="h5">
                            Nominee selection&apos;s authentication by all
                            account holders
                        </Typography>
                        {usersForNomineeAuth.map((user) => (
                            <OtpVerification
                                key={user.customerId}
                                name={user.name ?? 'N/A'}
                                applicantNumber={user.applicantNumber}
                                customerId={user.customerId ?? ''}
                                isAuthenticated={user.isAuthenticated}
                            />
                        ))}
                    </Stack>
                    <ButtonContainer>
                        <Button onClick={onNext} variant="contained" fullWidth>
                            Save Progress
                        </Button>
                    </ButtonContainer>
                </>
            )}
        </Dialog>
    )
}
