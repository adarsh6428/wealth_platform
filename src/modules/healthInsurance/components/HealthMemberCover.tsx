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
import { FormProvider, useFormContext } from 'react-hook-form'
import { DateInput } from 'src/components'
import { useViewPort } from 'src/hooks'
import { EHealthInsuranceMemberSteps, useHealthContext } from 'src/providers'
import { calculateAge } from 'src/utilities'
import { insureGroup, insureGroupAllowDuplicate } from '../health.constants'
import { useHealthApiValues } from '../hooks'

export function HealthMemberCover() {
    const { isDesktop } = useViewPort()
    const updateHealthObject = useHealthApiValues()

    const form = useFormContext()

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

    const { setActiveStep } = useHealthContext()

    interface InsuredInput {
        key: string
        value: string | undefined
    }

    interface SelectedCheckbox {
        InsuredInputs: InsuredInput[]
    }

    const handleOfferSelected = async () => {
        const triggerSuccessInsurerMember =
            await form.trigger('insurerMemberGroup')
        if (triggerSuccessInsurerMember) {
            const selectedCheckboxes: SelectedCheckbox[] = []
            const insurerMemberGroup = form.watch(
                'insurerMemberGroup'
            ) as typeof insureGroup
            if (insurerMemberGroup) {
                insurerMemberGroup.forEach((group) => {
                    if (group.isActive && group.insurerMember) {
                        group.insurerMember.forEach((member) => {
                            if (member.isActive) {
                                const age = calculateAge(member.dob)
                                const dob = member.dob
                                    ? new Date(member.dob)
                                    : null
                                const formattedDOB = dob
                                    ? `${dob.getDate()}-${
                                          dob.getMonth() + 1
                                      }-${dob.getFullYear()}`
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
                                        // TODO: New Object is not having the 'INSUREDRELATIONSHIP' to be replaced with @INSURED_RD_CI_SA
                                        key: '@INSURED_RD_CI_SA',
                                        value: '',
                                        // group.label === 'User'
                                        //     ? 'SELF'
                                        //     : group.label,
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
            // TODO: test the selectedCheckboxes data
            updateHealthObject('InsuredDetails', selectedCheckboxes)
            setActiveStep(EHealthInsuranceMemberSteps.otherDetails)
        }
    }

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
                        {(
                            form.watch(
                                'insurerMemberGroup'
                            ) as typeof insureGroup
                        )?.map((group, index) =>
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
                                                    checked={member.isActive}
                                                />
                                            }
                                            label={member.label}
                                        />

                                        {/* // TODO: Min Date for Members? */}
                                        {group.insurerCategory && (
                                            <DateInput
                                                name={`insurerMemberGroup.${index}.insurerMember.${i}.dob`}
                                                disabled={!member.isActive}
                                                value={
                                                    member.dob
                                                        ? new Date(member.dob)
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
                                    <Stack
                                        key={group.insurerCategory}
                                        className="form-group-title"
                                    >
                                        <Box flexGrow={1}>
                                            <Typography>
                                                Insured {group.label}?
                                            </Typography>
                                        </Box>
                                        <Box
                                            sx={{
                                                flexShrink: 1,
                                                p: 1,
                                            }}
                                        >
                                            <FormControlLabel
                                                {...form.register(
                                                    `insurerMemberGroup.${index}.isActive`
                                                )}
                                                id={group.insurerCategory}
                                                name={group.insurerCategory}
                                                control={
                                                    <Switch
                                                        color="secondary"
                                                        id={
                                                            group.insurerCategory
                                                        }
                                                        name={`insurerMemberGroup.${index}.isActive`}
                                                        checked={group.isActive}
                                                    />
                                                }
                                                label=""
                                            />
                                        </Box>
                                    </Stack>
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

                        {form.formState.errors.insurerMemberGroup?.message ? (
                            <Typography className="error-text">
                                {
                                    form.formState.errors.insurerMemberGroup
                                        ?.message as string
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
        padding: theme.spacing(0, 2),
        fontSize: theme.spacing(2.5),
        fontWeight: '700',
    },
    '.form-title-card': {
        gap: theme.spacing(1),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'none',
        borderRadius: theme.spacing(2),
        margin: theme.spacing(1, 0),
        padding: theme.spacing(1, 2),
    },
    '.date-group': {
        maxWidth: '200px',
    },
    '.form-group-title': {
        borderTop: `1px solid ${theme.palette.common.white}`,
        padding: theme.spacing(1),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    '.form-radio-element': {
        '& .MuiButtonBase-root': {
            color: theme.palette.common.white,
        },
    },
    '.cover-form-container': {
        marginTop: theme.spacing(2),
        padding: theme.spacing(0, 2),
    },
    '.error-text': {
        color: '#ED4D46',
        fontSize: theme.spacing(1.75),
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
