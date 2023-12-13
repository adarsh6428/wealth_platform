import { yupResolver } from '@hookform/resolvers/yup'
import { CopyAllOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Checkbox,
    Container,
    FormControlLabel,
    Stack,
    Switch,
    Typography,
    styled,
} from '@mui/material'
import { Fragment } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { DateInput } from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    EHealthInsuranceMemberSteps,
    useHealthInsuranceMemberContext,
} from 'src/providers'
import { insurerCoverMemberSchema } from 'src/utilities/validation/insurerMember.resolver'
import { insureGroup, insureGroupAllowDuplicate } from '../health.constants'
import { calculateAge, useHealthApiValues } from '../hooks'

export function HealthMemberCover() {
    const { isDesktop } = useViewPort()

    const updateObject = useHealthApiValues()

    const form = useForm({
        resolver: yupResolver(insurerCoverMemberSchema),
        defaultValues: {
            insurerMemberGroup: insureGroup,
        },
    })

    const handleDuplicate = (index: number, i: number) => {
        const currentValues = form.getValues('insurerMemberGroup')
        if (currentValues) {
            for (let ii = 0; ii < currentValues.length; ii += 1) {
                const currentGroup = currentValues[ii]
                if (ii === index) {
                    const currentMembers = currentGroup.insurerMember
                    if (currentMembers) {
                        for (let j = 0; j < currentMembers.length; j += 1) {
                            const member = currentMembers[j]
                            if (j === i) {
                                const tmpNewSet = {
                                    memberType: `${member.memberType}-${
                                        currentMembers.length + 1
                                    }`,
                                    label: member.label,
                                    isActive: true,
                                    dob: '',
                                }
                                currentMembers.push(tmpNewSet)
                            }
                        }
                    }
                }
            }
        }

        form.setValue('insurerMemberGroup', currentValues)
    }

    const { setActiveStep } = useHealthInsuranceMemberContext()

    interface InsuredInput {
        key: string
        value: string | undefined
    }

    interface SelectedCheckbox {
        InsuredInputs: InsuredInput[]
    }

    const handleOfferSelected = form.handleSubmit(() => {
        const selectedCheckboxes: SelectedCheckbox[] = []
        const insurerMemberGroup = form.watch('insurerMemberGroup')
        if (insurerMemberGroup) {
            insurerMemberGroup.forEach((group) => {
                if (group.isActive && group.insurerMember) {
                    group.insurerMember.forEach((member) => {
                        if (member.isActive) {
                            const age = calculateAge(member.dob)
                            const dob = member.dob ? new Date(member.dob) : null
                            const formattedDOB = dob
                                ? `${dob.getDate()}/${
                                      dob.getMonth() + 1
                                  }/${dob.getFullYear()}`
                                : ''

                            const insuredInputs: InsuredInput[] = [
                                {
                                    key: '@INSUREDDOB',
                                    value: formattedDOB,
                                },
                                {
                                    key: '@INSUREDGENDER',
                                    value:
                                        member.memberType === 'gmother' ||
                                        member.memberType === 'mother' ||
                                        member.memberType === 'daughter' ||
                                        member.memberType === 'motherinlaw'
                                            ? 'F'
                                            : 'M',
                                },
                                {
                                    key: '@INSUREDCATEGORY',
                                    value: age < 18 ? 'C' : 'A',
                                },
                                {
                                    key: '@INSUREDRELATIONSHIP',
                                    value:
                                        group.label === 'User'
                                            ? 'SELF'
                                            : group.label,
                                },
                            ]

                            selectedCheckboxes.push({
                                InsuredInputs: insuredInputs,
                            })
                        }
                    })
                }
            })
        }
        updateObject('InsuredDetails', selectedCheckboxes)
        setActiveStep(EHealthInsuranceMemberSteps.otherDetails)
    })

    return (
        <MemberCoverStyle>
            <Container sx={{ paddingX: 0, marginBottom: isDesktop ? 0 : 10 }}>
                <FormProvider {...form}>
                    <Box pt={2} key="insurer-main">
                        <Typography className="heading-title">
                            Members to be insured?
                        </Typography>
                    </Box>
                    <Box key="insurer-opt" className="cover-form-container">
                        {form
                            .watch('insurerMemberGroup')
                            ?.map((group, index) =>
                                group.label === 'User' ? (
                                    group.insurerMember?.map((member, i) => (
                                        <Card
                                            key={member.memberType}
                                            className="form-title-card"
                                        >
                                            <FormControlLabel
                                                className="form-radio-element"
                                                control={
                                                    <Checkbox
                                                        {...form.register(
                                                            `insurerMemberGroup.${index}.insurerMember.${i}.isActive`
                                                        )}
                                                        name={`insurerMemberGroup.${index}.insurerMember.${i}.isActive`}
                                                        checked={
                                                            member.isActive
                                                        }
                                                    />
                                                }
                                                label={member.label}
                                            />

                                            {group.insurerCategory && (
                                                <DateInput
                                                    name={`insurerMemberGroup.${index}.insurerMember.${i}.dob`}
                                                    disabled={!member.isActive}
                                                    value={
                                                        member.dob
                                                            ? new Date(
                                                                  member.dob
                                                              )
                                                            : null
                                                    }
                                                    className="date-group"
                                                    placeholder="Date of Birth"
                                                    closeOnSelect
                                                    disableFuture
                                                />
                                            )}
                                        </Card>
                                    ))
                                ) : (
                                    <Fragment key={group.insurerCategory}>
                                        <Box
                                            key={group.insurerCategory}
                                            borderTop={1}
                                            className="form-group-title"
                                        >
                                            <Box flexGrow={1}>
                                                <Typography>
                                                    Insured {group.label}?
                                                </Typography>
                                            </Box>
                                            <Box flexShrink={1} p={1}>
                                                <FormControlLabel
                                                    {...form.register(
                                                        `insurerMemberGroup.${index}.isActive`
                                                    )}
                                                    id={group.insurerCategory}
                                                    name={group.insurerCategory}
                                                    control={
                                                        <SwitchStyle
                                                            id={
                                                                group.insurerCategory
                                                            }
                                                            name={`insurerMemberGroup.${index}.isActive`}
                                                            checked={
                                                                group.isActive
                                                            }
                                                        />
                                                    }
                                                    label=""
                                                />
                                            </Box>
                                        </Box>
                                        {group.isActive &&
                                            group.insurerMember?.map(
                                                (member, i) => (
                                                    <Card
                                                        key={member.memberType}
                                                        className="form-title-card"
                                                    >
                                                        <FormControlLabel
                                                            className="form-radio-element"
                                                            control={
                                                                <Checkbox
                                                                    {...form.register(
                                                                        `insurerMemberGroup.${index}.insurerMember.${i}.isActive`
                                                                    )}
                                                                    name={`insurerMemberGroup.${index}.insurerMember.${i}.isActive`}
                                                                    checked={
                                                                        member.isActive
                                                                    }
                                                                />
                                                            }
                                                            label={member.label}
                                                        />

                                                        <Box
                                                            display="flex"
                                                            justifyContent="flex-end"
                                                            alignItems="center"
                                                            gap={2}
                                                        >
                                                            {group.insurerCategory &&
                                                                member.isActive && (
                                                                    <DateInput
                                                                        name={`insurerMemberGroup.${index}.insurerMember.${i}.dob`}
                                                                        disabled={
                                                                            !member.isActive
                                                                        }
                                                                        placeholder="Date of Birth"
                                                                        disableFuture
                                                                        closeOnSelect
                                                                        className="date-group"
                                                                        value={
                                                                            member.dob
                                                                                ? new Date(
                                                                                      member.dob
                                                                                  )
                                                                                : null
                                                                        }
                                                                    />
                                                                )}
                                                            {group.insurerCategory &&
                                                                member.isActive &&
                                                                insureGroupAllowDuplicate.includes(
                                                                    group.insurerCategory
                                                                ) && (
                                                                    <CopyAllOutlined
                                                                        onClick={() =>
                                                                            handleDuplicate(
                                                                                index,
                                                                                i
                                                                            )
                                                                        }
                                                                    />
                                                                )}
                                                        </Box>
                                                    </Card>
                                                )
                                            )}
                                    </Fragment>
                                )
                            )}

                        {form.formState.errors.insurerMemberGroup?.root
                            ?.message ? (
                            <Typography className="error-text">
                                {
                                    form.formState.errors.insurerMemberGroup
                                        ?.root?.message
                                }
                            </Typography>
                        ) : null}

                        <Stack className="footer-next-button">
                            <Button
                                sx={{ flex: 1 }}
                                variant="contained"
                                color="info"
                                onClick={() => handleOfferSelected()}
                            >
                                Next
                            </Button>
                        </Stack>
                    </Box>
                </FormProvider>
            </Container>
        </MemberCoverStyle>
    )
}

const MemberCoverStyle = styled(Box)(({ theme }) => ({
    '.heading-title': {
        paddingLeft: theme.spacing(2),
        paddingRight: theme.spacing(2),
        fontSize: '20px',
        fontWeight: '700',
    },
    '.form-title-card': {
        gap: theme.spacing(1),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '',
        padding: theme.spacing(1),
        borderRadius: theme.spacing(2),
        marginTop: theme.spacing(1),
        marginBottom: theme.spacing(1),
        paddingLeft: theme.spacing(2),
        paddingRight: theme.spacing(2),
    },
    '.date-group': {
        maxWidth: '200px',
    },
    '.form-group-title': {
        borderTop: `1px solid ${theme.palette.common.white}`,
        padding: theme.spacing(1),
        display: 'flex',
        alignItems: 'center',
    },
    '.form-radio-element': {
        '& .MuiButtonBase-root': {
            color: theme.palette.common.white,
        },
    },
    '.cover-form-container': {
        marginTop: theme.spacing(2),
        paddingLeft: theme.spacing(2),
        paddingRight: theme.spacing(2),
    },
    '.error-text': {
        color: '#ED4D46',
        fontSize: '14px',
    },
    '.footer-next-button': {
        position: 'fixed',
        bottom: 0,
        width: '100%',
        left: 0,
        right: 0,
        padding: theme.spacing(2),
        background: theme.palette.common.black,
        [theme.breakpoints.up('md')]: {
            position: 'relative',
        },
    },
}))

const SwitchStyle = styled(Switch)(({ theme }) => ({
    size: 'small',
    '& .MuiSwitch-track': {
        borderRadius: 13,
        opacity: 1,
        border: `1px solid ${theme.palette.common.white}`,
        transition: theme.transitions.create(['backgroundColor'], {
            duration: 500,
        }),
    },
}))
