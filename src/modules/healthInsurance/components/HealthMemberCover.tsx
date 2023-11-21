import { yupResolver } from '@hookform/resolvers/yup'
import { CopyAllOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Checkbox,
    Container,
    FormControlLabel,
    Switch,
    TextField,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { TextInput } from 'src/components'
import {
    EHealthInsuranceMemberSteps,
    useHealthInsuranceMemberContext,
} from 'src/providers/health'
import { insurerCoverMemberSchema } from 'src/utilities/validation/insurerMember.resolver'
import { insureGroup, insureGroupAllowDuplicate } from '../health.constants'
// import { HealthInsuranceMemberSteps } from '.'

export function HealthMemberCover() {
    const navigate = useNavigate()
    const theme = useTheme()
    const [reload, setReload] = useState(1)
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
        <Container sx={{ paddingX: 0 }}>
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
                            backgroundColor: theme.palette.primary.main,
                            padding: 1,
                            borderRadius: 2,
                            margin: 1,
                        }}
                    >
                        <Box width="10%">
                            <Checkbox checked />
                        </Box>
                        <Box width="30%">Rohan</Box>
                        <Box width="50%">
                            <TextField
                                variant="filled"
                                placeholder="Age"
                                value="46Y"
                                size="small"
                                sx={{ backgroundColor: 'black' }}
                            />
                        </Box>
                    </Box>
                    <Box
                        key="insurer-2"
                        display="flex"
                        alignItems="center"
                        gap={1}
                        sx={{
                            backgroundColor: theme.palette.primary.main,
                            padding: 1,
                            borderRadius: 2,
                            margin: 1,
                        }}
                    >
                        <Box width="10%">
                            <Checkbox />
                        </Box>
                        <Box width="30%">Spouse</Box>
                        <Box width="50%">
                            <TextField
                                variant="filled"
                                placeholder="Age"
                                value="46Y"
                                size="small"
                                sx={{ backgroundColor: 'black' }}
                            />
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
                                    <Box
                                        key={member.memberType}
                                        display="flex"
                                        alignItems="center"
                                        gap={1}
                                        sx={{
                                            backgroundColor:
                                                theme.palette.primary.main,
                                            padding: 1,
                                            borderRadius: 2,
                                            marginY: 1,
                                            paddingX: 2,
                                        }}
                                    >
                                        <Box flexShrink={1}>
                                            <Checkbox
                                                {...form.register(
                                                    `insurerMemberGroup.${index}.insurerMember.${i}.isActive`
                                                )}
                                                name={`insurerMemberGroup.${index}.insurerMember.${i}.isActive`}
                                                checked={member.isActive}
                                            />
                                        </Box>
                                        <Box flexGrow={1}>{member.label}</Box>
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
                                    </Box>
                                ))}
                        </>
                    ))}
                </Box>
            </FormProvider>
            <Box mt={1}>
                <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    onClick={handleOfferSelected}
                >
                    Next
                </Button>
            </Box>
        </Container>
    )
}

const SwitchStyle = styled(Switch)(({ theme }) => ({
    size: 'small',
    '& .MuiSwitch-track': {
        borderRadius: 26 / 2,
        opacity: 1,
        border: '1px solid #fff',
        transition: theme.transitions.create(['background-color'], {
            duration: 500,
        }),
    },
}))
