import { yupResolver } from '@hookform/resolvers/yup'
import { MoreVert } from '@mui/icons-material'
import {
    Box,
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
import { Header } from 'src/components'
import { insurerCoverMemberSchema } from 'src/utilities/validation/insurerMember.resolver'
import { insureGroup } from '../health.constants'

interface insuranceGroup {
    groupName: string
    isChecked: boolean
}

export function HealthMemberCover() {
    const navigate = useNavigate()
    const theme = useTheme()
    const [insuranceGroup, setInsuranceGroup] = useState<insuranceGroup[]>()
    const [reload, setReload] = useState(1)
    const [ageEnabled, setAgeEnabled] = useState<Record<string, string>[]>([])
    const [insurerData, setInsurerData] = useState(insureGroup)

    const form = useForm({
        resolver: yupResolver(insurerCoverMemberSchema),
        defaultValues: {
            insurerMemberGroup: insureGroup,
        },
    })
    console.log(form.watch('insurerMemberGroup'))
    return (
        <Container sx={{ paddingX: 0 }}>
            <Header
                options={{
                    icon: {
                        secondary: <MoreVert />,
                    },
                    iconAction: {
                        secondary: () => navigate(-1),
                    },
                    text: {
                        title: 'Indemnity Health Coverage',
                        subtitle: 'Rohan Sharma - 32M - Mumbai',
                    },
                }}
            />
            <FormProvider {...form}>
                <Box
                    key="header-tab-pins"
                    display="flex"
                    alignItems="flex-start"
                    justifyContent="center"
                    textAlign="center"
                    fontSize={12}
                    gap={2}
                    sx={{
                        backgroundColor: '#003A4A',
                        paddingTop: 1,
                        paddingX: 2,
                    }}
                >
                    <Box width="50%">
                        <Box
                            p={1}
                            sx={{
                                borderTop: 5,
                                borderColor: 'orangered',
                            }}
                        >
                            Members to Insure
                        </Box>
                    </Box>
                    <Box width="50%">
                        <Box
                            p={1}
                            sx={{
                                borderTop: 5,
                                borderColor: 'black',
                            }}
                        >
                            Other Details
                        </Box>
                    </Box>
                </Box>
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
                <Box key="insurer-opt" mt={2}>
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
                                        id={group.insurerCategory}
                                        name={group.insurerCategory}
                                        control={
                                            <SwitchStyle
                                                id={group.insurerCategory}
                                            />
                                        }
                                        label=""
                                    />
                                </Box>
                            </Box>
                            {group.isActive &&
                                group.insurerMember?.map((member, i) => (
                                    <Box key={member.memberType}>
                                        {member.label}
                                    </Box>
                                    // <SingleInsurerNode
                                    //     displayLabel={member.label}

                                    // />
                                ))}
                        </>
                    ))}
                </Box>
            </FormProvider>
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
