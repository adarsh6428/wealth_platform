import { MoreVert } from '@mui/icons-material'
import {
    Box,
    Card,
    Checkbox,
    Container,
    FormControl,
    MenuItem,
    Select,
    Typography,
    useTheme,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { diseases } from '../health.constants'

export function HealthCoverage() {
    const theme = useTheme()
    const navigate = useNavigate()
    return (
        <Container sx={{ backgroundColor: theme.palette.background.default }}>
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
                    },
                }}
            />
            <Card
                sx={{
                    pt: 1,
                    gap: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    backgroundColor: theme.palette.background.default,
                }}
            >
                <Typography component="div">Proposer & Insured</Typography>
                <FormControl
                    fullWidth
                    style={{
                        backgroundColor: theme.palette.primary.main,
                        borderRadius: '10px',
                        padding: '5px',
                        paddingLeft: '15px',
                        paddingRight: '15px',
                    }}
                >
                    <Select variant="standard" defaultValue={1}>
                        <MenuItem value={1} selected>
                            TestUser (self)
                        </MenuItem>
                    </Select>
                </FormControl>
                <Typography component="div" mt={1}>
                    To-be insured member suffering from any of the following
                    diseases?
                </Typography>
                <Box
                    style={{ backgroundColor: theme.palette.primary.main }}
                    p={1}
                    borderRadius={2}
                >
                    {diseases.map((dis, i) => (
                        <Box
                            key={dis.value}
                            display="flex"
                            alignItems="center"
                            borderTop={i === 0 ? 0 : 1}
                            p={0.5}
                        >
                            <Box flexShrink={1}>
                                <Checkbox value={dis.value} />
                            </Box>
                            <Box flexGrow={1}>{dis.label}</Box>
                        </Box>
                    ))}
                </Box>
            </Card>
        </Container>
    )
}
