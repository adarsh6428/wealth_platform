import { LoadingButton } from '@mui/lab'
import {
    Box,
    Card,
    Container,
    Divider,
    FormControlLabel,
    FormGroup,
    Radio,
    RadioGroup,
    Stack,
    Typography,
} from '@mui/material'
import { differenceInYears } from 'date-fns'
import { useState } from 'react'
import {
    FormProvider,
    useController,
    useFormContext,
    useWatch,
} from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import {
    ButtonContainer,
    CheckboxInput,
    Header,
    RadioButtons,
} from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    IClientInfo,
    useCountryContext,
    useCustomerContext,
} from 'src/providers'
import { useMFSetupFormContext } from 'src/providers/mutualFunds'
import { IBseClientOption, Nullable } from 'src/utilities'
import { countryMasters, stateMasters } from 'src/utilities/masters'
import { AccountDetailsCard, MinorAccountSetup } from '.'
import {
    InvestingAccountSchema,
    useMFAccountSetup,
} from '../hooks/MFAccountSetup/useMFAccountSetup'

const investingForOptions = [
    {
        label: 'Self',
        value: 'self',
    },
    {
        label: 'Minor',
        value: 'minor',
    },
    {
        label: 'Jointly',
        value: 'joint',
    },
]

export const MutualFundsAccountSetup = () => {
    const {
        investingAccountForm,
        activeStep,
        setActiveStep,
        handleAccountSetupSubmit,
        postInvestingAccountDetails,
        availableJointHolders,
    } = useMFAccountSetup()

    const { customerData } = useCustomerContext()
    const { minorDetails, toggleIsSetupStatusOpen, jointAccountHolderDetails } =
        useMFSetupFormContext()
    const [isAddingForMinor, setIsAddingForMinor] = useState(false)
    const [searchParams, setSearchParams] = useSearchParams()

    const selectedBseId = investingAccountForm?.watch('bseId')
    // const isJointHolderSelected = Object.values(
    //     investingAccountForm?.watch('jointHolders')
    // ).some(Boolean)
    const { isDesktop } = useViewPort()
    return (
        <Container
            disableGutters
            sx={{
                display: 'flex',
                flexDirection: 'column',
                minHeight: '100dvh',
            }}
        >
            <Header
                options={{
                    icon: {
                        secondary: (
                            <Box
                                component="img"
                                src="/assets/icons/encrypted_icon.svg"
                                alt="encrypted"
                            />
                        ),
                    },
                    iconAction: {
                        primary: () => {
                            toggleIsSetupStatusOpen(true, undefined, {
                                replace: true,
                            })
                        },
                    },
                    text: {
                        title: 'Investing Account Details',
                        subtitle: customerData?.fullName,
                    },
                }}
            />
            <MinorAccountSetup
                activeStep={activeStep}
                setActiveStep={setActiveStep}
                isAddingForMinor={isAddingForMinor}
                setIsAddingForMinor={setIsAddingForMinor}
            />

            <Stack p={2} flex={1} direction="column" gap={2}>
                <Card
                    sx={{
                        p: 2,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderRadius: 4,
                    }}
                >
                    <Typography variant="body2">Main Account Type</Typography>
                    <Typography variant="h6">Individual</Typography>
                </Card>
                <FormProvider {...investingAccountForm}>
                    <RadioButtons
                        label="Investing For?"
                        options={investingForOptions}
                        variant="light"
                        name="investingFor"
                        divider
                        sx={{
                            gap: 1,
                            padding: 2,
                        }}
                        onChange={(e) => {
                            investingAccountForm?.setValue(
                                'investingFor',
                                e.target.value
                            )
                            const params = new URLSearchParams(searchParams)
                            params.set('investingFor', e.target.value)
                            setSearchParams(params, { replace: true })
                        }}
                    />
                    {searchParams.get('investingFor') === 'joint' && (
                        <UCCOptions
                            availableJointHolders={availableJointHolders}
                        />
                    )}
                    {searchParams.get('investingFor') === 'minor' && (
                        <MinorCard />
                    )}
                </FormProvider>

                <AccountDetailsCard setIsAddingForMinor={setIsAddingForMinor} />
            </Stack>
            <ButtonContainer
                sx={{
                    justifyContent: isDesktop
                        ? 'flex-end!important'
                        : 'inherit',
                }}
            >
                <LoadingButton
                    loading={postInvestingAccountDetails.isLoading}
                    disabled={
                        (investingAccountForm?.watch('investingFor') ===
                            'minor' &&
                            !minorDetails) ||
                        (investingAccountForm?.watch('investingFor') ===
                            'joint' &&
                            !jointAccountHolderDetails?.length &&
                            !selectedBseId)
                    }
                    fullWidth
                    variant="contained"
                    onClick={handleAccountSetupSubmit}
                    sx={{
                        maxWidth: isDesktop ? '250px' : 'inherit',
                    }}
                >
                    Save Progress
                </LoadingButton>
            </ButtonContainer>
        </Container>
    )
}

const UCCOptions = ({
    availableJointHolders,
}: {
    availableJointHolders: Record<string, IClientInfo>
}) => {
    const { bseClientOptions, jointAccountHolderDetails } =
        useMFSetupFormContext()

    const bseOptions =
        bseClientOptions?.filter(
            ({ investingFor }) => investingFor?.toUpperCase() === 'JOINT'
        ) ?? []

    const { customerData } = useCustomerContext()

    const { control, register, setValue } =
        useFormContext<InvestingAccountSchema>()
    const { field } = useController({ name: 'bseId', control })
    return (
        <Stack
            direction="column"
            gap={2}
            py={bseClientOptions?.length ? 2 : 0} // temp fix will be removed after select holders is released
        >
            {!!bseClientOptions?.length && (
                <>
                    <Typography variant="h5">
                        Select the relevant UCC
                    </Typography>
                    <RadioGroup
                        {...register('bseId')}
                        onBlur={field.onBlur}
                        value={field.value ?? null}
                        onChange={(e, v) => {
                            field.onChange(v)
                            setValue('jointHolders', {})
                        }}
                        sx={{ gap: 2 }}
                    >
                        {bseOptions.map((item) => (
                            <Card
                                key={item.bseRegistrationId}
                                sx={{ borderRadius: 4, p: 2 }}
                            >
                                <FormControlLabel
                                    className="radio-button dark"
                                    value={item.bseRegistrationId}
                                    label={
                                        <UccCard
                                            {...item}
                                            customerName={
                                                customerData?.fullName
                                            }
                                            jointLife1Customer={
                                                availableJointHolders[
                                                    item.jointLife1CustomerId ??
                                                        ''
                                                ]?.fullName
                                            }
                                            jointLife2Customer={
                                                availableJointHolders[
                                                    item.jointLife2CustomerId ??
                                                        ''
                                                ]?.fullName
                                            }
                                        />
                                    }
                                    control={
                                        <Radio
                                            sx={{
                                                alignSelf: 'flex-start',
                                                py: 0,
                                            }}
                                            color="info"
                                        />
                                    }
                                />
                            </Card>
                        ))}
                        {!!jointAccountHolderDetails?.length && (
                            <Divider>
                                <Typography
                                    variant="body2"
                                    sx={{ opacity: 0.7 }}
                                >
                                    OR
                                </Typography>
                            </Divider>
                        )}
                        {!!jointAccountHolderDetails?.length && (
                            <Stack gap={2}>
                                <Stack gap={0.5} direction="row">
                                    <FormControlLabel
                                        value=""
                                        className="radio-button dark"
                                        label={
                                            <Typography variant="h5">
                                                Add Joint Holders
                                            </Typography>
                                        }
                                        control={
                                            <Radio
                                                sx={{
                                                    alignSelf: 'flex-start',
                                                    py: 0,
                                                }}
                                                color="info"
                                            />
                                        }
                                    />
                                </Stack>
                            </Stack>
                        )}
                    </RadioGroup>
                </>
            )}

            {/* {!!bseClientOptions?.length &&
                !!Object.keys(availableJointHolders)?.length && (
                    <Divider>
                        <Typography variant="body2" sx={{ opacity: 0.7 }}>
                            OR
                        </Typography>
                    </Divider>
                )}
            {!!Object.keys(availableJointHolders)?.length && (
                <Stack gap={2}>
                    <Stack gap={0.5}>
                        <Typography variant="h5">
                            Select Joint Holders
                        </Typography>
                        <Typography variant="body2">
                            (Up to 2 joint holders can be selected)
                        </Typography>
                    </Stack>
                    <Card sx={{ borderRadius: 4, p: 2 }}>
                        <JointHolderOptions
                            availableJointHolders={availableJointHolders}
                        />
                    </Card>
                </Stack>
            )} */}
        </Stack>
    )
}

const UccCard = (
    props: IBseClientOption & {
        customerName?: string
        jointLife1Customer: string
        jointLife2Customer: string
    }
) => (
    <Stack gap={1}>
        <Typography variant="h6"># UCC: {props.bseRegistrationId}</Typography>
        <Typography variant="body2" sx={{ opacity: 0.7 }}>
            {props.customerName}
        </Typography>
        {props.jointLife1Customer && (
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
                {props.jointLife1Customer}
            </Typography>
        )}
        {props.jointLife2Customer && (
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
                {props.jointLife2Customer}
            </Typography>
        )}
    </Stack>
)

const JointHolderOptions = ({
    availableJointHolders,
}: {
    availableJointHolders: Record<string, IClientInfo>
}) => {
    const form = useFormContext<InvestingAccountSchema>()
    const jointHolders: Record<string, boolean> = useWatch({
        name: 'jointHolders',
    })
    const selectedCount = jointHolders
        ? Object.values(jointHolders).filter(Boolean).length
        : 0
    const { setValue } = form

    return (
        <Stack>
            <FormGroup sx={{ gap: 2 }}>
                {Object.values(availableJointHolders).map((jointHolder) => {
                    const isDisabled =
                        selectedCount >= 2 &&
                        !jointHolders[jointHolder?.customerId ?? '']
                    return (
                        <CheckboxInput
                            disabled={isDisabled}
                            sx={{ alignSelf: 'flex-start', py: 0 }}
                            name={`jointHolders.${jointHolder?.customerId ?? ''}`}
                            value={
                                !!jointHolders[jointHolder?.customerId ?? '']
                            }
                            checked={
                                !!jointHolders[jointHolder?.customerId ?? '']
                            }
                            key={jointHolder?.customerId}
                            label={
                                <JointHolderCard
                                    {...jointHolder}
                                    disabled={isDisabled}
                                />
                            }
                            onChange={(e) => {
                                form.register('jointHolders').onChange(e)
                                setValue('bseId', '')
                            }}
                        />
                    )
                })}
            </FormGroup>
        </Stack>
    )
}

const JointHolderCard = (
    customer: Nullable<IClientInfo> & { disabled: boolean }
) => {
    const { dialCode } = useCountryContext()
    return (
        <Card
            sx={{
                display: 'grid',
                gap: 1,
                px: 0.5,
                opacity: customer?.disabled ? 0.5 : 1,
            }}
        >
            <Stack direction="row" justifyContent="space-between">
                <Typography variant="h6">{customer?.fullName}</Typography>
                {/* {isEdit && (
                    <Box
                        component="img"
                        src="/assets/icons/deleteIcon.svg"
                        onClick={() => {
                            if (!jointAccountHolderDetails) return null
                            setJointAccountHolderDetails((prev) => {
                                if (!prev) return null

                                return prev?.filter(
                                    (p) => p?.customerId !== item?.customerId
                                )
                            })
                        }}
                    />
                )} */}
            </Stack>
            <Typography variant="body2">
                {differenceInYears(
                    new Date(),
                    new Date(customer?.dob ?? new Date())
                )}
                {customer?.gender?.toUpperCase()} |{' '}
                {countryMasters?.find(
                    (country) =>
                        country?.value ===
                        customer?.customerAddresses?.[0]?.countryName
                )?.label ?? customer?.customerAddresses?.[0]?.countryName}
                ,
                {
                    stateMasters.find(
                        (state) =>
                            state.value ===
                            customer?.customerAddresses?.[0]?.stateName
                    )?.label
                }
            </Typography>
            <Typography variant="body2">
                {dialCode} {customer?.mobileNo}
            </Typography>
            <Typography variant="body2">{customer?.emailId}</Typography>
        </Card>
    )
}

const MinorCard = () => {
    const { availableMinorHolders } = useMFAccountSetup()
    const minorHoldersArray = Object.values(availableMinorHolders)

    return minorHoldersArray.length > 0
        ? minorHoldersArray.map((ele: IClientInfo) => (
              <Card
                  sx={{ borderRadius: 4, p: 2, display: 'grid', gap: 1 }}
                  key={ele.customerId}
              >
                  <Typography variant="h6">{ele.fullName}</Typography>
                  <Typography variant="h6">
                      {ele.parentRelationship?.toUpperCase()}
                  </Typography>
                  <Typography variant="body2">
                      {differenceInYears(new Date(), new Date(ele.dob))}{' '}
                      {ele.gender?.toUpperCase()} |{' '}
                      {countryMasters?.find(
                          (country) => country?.value === ele.countryOfResidence
                      )?.label ?? ele.countryOfResidence}
                  </Typography>
              </Card>
          ))
        : null
}
