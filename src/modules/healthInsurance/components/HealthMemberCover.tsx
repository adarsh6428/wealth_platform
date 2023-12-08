import { yupResolver } from '@hookform/resolvers/yup'
import { CopyAllOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Checkbox,
    Container,
    FormControlLabel,
    OutlinedInput,
    Stack,
    Switch,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { FormProvider, useForm } from 'react-hook-form'
import { InputWrapper, TextInput } from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    EHealthInsuranceMemberSteps,
    useHealthInsuranceMemberContext,
} from 'src/providers/health'
import { insurerCoverMemberSchema } from 'src/utilities/validation/insurerMember.resolver'
import { insureGroup, insureGroupAllowDuplicate } from '../health.constants'
// import { HealthInsuranceMemberSteps } from '.'

export function HealthMemberCover() {
    const { isDesktop } = useViewPort()
    const theme = useTheme()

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
                                    ageValue: '',
                                }
                                currentMembers.push(tmpNewSet)
                            }
                        }
                    }
                }
            }
        }
        // console.log('updated currentValues', currentValues);
        form.setValue('insurerMemberGroup', currentValues)
    }

    const { setActiveStep } = useHealthInsuranceMemberContext()

    const handleOfferSelected = () => {
        setActiveStep(EHealthInsuranceMemberSteps.otherDetails)
    }

    return (
        <Container
            sx={{
                paddingX: 0,
                marginBottom: isDesktop ? 0 : 10,
            }}
        >
            <FormProvider {...form}>
                <Box pt={2} key="insurer-main">
                    <Typography
                        component="div"
                        sx={{ paddingX: 2 }}
                        fontSize={20}
                        fontWeight="fontWeightBold"
                    >
                        Members to be insured?
                    </Typography>
                    <Box
                        key="insurer-1"
                        display="flex"
                        alignItems="center"
                        gap={1}
                        sx={{
                            padding: 1,
                            borderRadius: 2,
                            margin: 1,
                            background: theme.palette.background.paper,
                        }}
                    >
                        <Box width="10%">
                            <Checkbox />
                        </Box>
                        <Box width="30%">Rohan</Box>
                        <Box width="50%">
                            <InputWrapper>
                                <OutlinedInput
                                    type="text"
                                    sx={{
                                        backgroundColor: 'common.black',
                                        borderRadius: 1.5,
                                    }}
                                    placeholder="Age"
                                />
                            </InputWrapper>
                        </Box>
                    </Box>
                    <Box
                        key="insurer-2"
                        display="flex"
                        alignItems="center"
                        gap={1}
                        sx={{
                            padding: 1,
                            borderRadius: 2,
                            margin: 1,
                            background: theme.palette.background.paper,
                        }}
                    >
                        <Box width="10%">
                            <Checkbox />
                        </Box>
                        <Box width="30%">Spouse</Box>
                        <Box width="50%">
                            <InputWrapper>
                                <OutlinedInput
                                    type="text"
                                    sx={{
                                        backgroundColor: 'common.black',
                                        borderRadius: 1.5,
                                    }}
                                    placeholder="Age"
                                />
                            </InputWrapper>
                        </Box>
                    </Box>
                </Box>
                <Box key="insurer-opt" mt={2} paddingX={2}>
                    {form.watch('insurerMemberGroup')?.map((group, index) => (
                        <>
                            <Box
                                key={group.insurerCategory}
                                borderTop={1}
                                py={1}
                                display="flex"
                                p={1}
                                alignItems="center"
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
                                                id={group.insurerCategory}
                                                name={`insurerMemberGroup.${index}.isActive`}
                                                checked={group.isActive}
                                            />
                                        }
                                        label=""
                                    />
                                </Box>
                            </Box>
                            {group.isActive &&
                                group.insurerMember?.map((member, i) => (
                                    <Card
                                        key={member.memberType}
                                        sx={{
                                            gap: 1,
                                            display: 'flex',
                                            alignItems: 'center',
                                            backgroundColor: '',
                                            padding: 1,
                                            borderRadius: 2,
                                            marginY: 1,
                                            paddingX: 2,
                                        }}
                                    >
                                        <FormControlLabel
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

                                        {group.insurerCategory &&
                                            member.isActive && (
                                                <Box flexGrow={1}>
                                                    <TextInput
                                                        {...form.register(
                                                            `insurerMemberGroup.${index}.insurerMember.${i}.ageValue`
                                                        )}
                                                        name={`insurerMemberGroup.${index}.insurerMember.${i}.ageValue`}
                                                        disabled={
                                                            !member.isActive
                                                        }
                                                        placeholder="Age"
                                                    />
                                                </Box>
                                            )}
                                        {group.insurerCategory &&
                                            member.isActive &&
                                            insureGroupAllowDuplicate.includes(
                                                group.insurerCategory
                                            ) && (
                                                <Box flexShrink={1}>
                                                    <CopyAllOutlined
                                                        onClick={() =>
                                                            handleDuplicate(
                                                                index,
                                                                i
                                                            )
                                                        }
                                                    />
                                                </Box>
                                            )}
                                    </Card>
                                ))}
                        </>
                    ))}
                </Box>
            </FormProvider>
            <Stack
                sx={{
                    position: isDesktop ? 'relative' : 'fixed',
                    bottom: 0,
                    width: '100%',
                    left: 0,
                    right: 0,
                    padding: 2,
                    background: theme.palette.common.black,
                }}
            >
                <Button
                    sx={{ flex: 1 }}
                    variant="contained"
                    color="info"
                    onClick={handleOfferSelected}
                >
                    Next
                </Button>
            </Stack>
        </Container>
    )
}

const SwitchStyle = styled(Switch)(({ theme }) => ({
    size: 'small',
    '& .MuiSwitch-track': {
        borderRadius: 26 / 2,
        opacity: 1,
        border: `1px solid ${theme.palette.common.white}`,
        transition: theme.transitions.create(['background-color'], {
            duration: 500,
        }),
    },
}))
