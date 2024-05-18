import { ArrowBack, Close, PostAdd, Search } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Container,
    Dialog,
    DialogTitle,
    Drawer,
    FormControl,
    FormControlLabel,
    IconButton,
    MenuItem,
    Radio,
    RadioGroup,
    Select,
    SelectChangeEvent,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useState } from 'react'
import { DarkPaper } from 'src/components'
import { useViewPort } from 'src/hooks'
import { PortfolioList } from '.'
import { currentAndPastRecord } from './dummyData'

export function Service() {
    const { isMobile } = useViewPort()
    const [dialogOpen, setDialogOpen] = useState(false)
    const [shortBy, setShortBy] = useState(false)
    const [age, setAge] = useState('')
    const [fillterDialogOpen, setFillterDialogOpen] = useState(false)
    const [dialogFilterPage, setdialogFilterPage] = useState('All')

    const handleChange = (event: SelectChangeEvent) => {
        setAge(event.target.value)
    }

    return (
        <Container sx={{ px: 0 }}>
            <ServiceStyled>
                <Card className="headerCardSection">
                    <Box>
                        <Typography fontSize={24} fontWeight={800}>
                            New Service Request?
                        </Typography>
                    </Box>
                    <Box
                        className="post-add-card"
                        onClick={() => {
                            setDialogOpen(true)
                            setdialogFilterPage('ALL')
                        }}
                    >
                        <PostAdd />
                        <Typography fontWeight={700}>
                            Select from all plans
                        </Typography>
                    </Box>
                </Card>
                <Box sx={{ px: 2 }}>
                    <Box sx={{ pt: 2 }}>
                        <Typography fontSize={24} fontWeight={800}>
                            New Service Request?
                        </Typography>
                    </Box>
                    <Box sx={{ padding: '10px 0' }}>
                        <Typography>Search</Typography>
                        <Card
                            sx={{
                                padding: '10px',
                                marginTop: '5px',
                            }}
                        >
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                            >
                                <Typography>Client Name</Typography>
                                <Search />
                            </Stack>
                        </Card>
                    </Box>
                    {currentAndPastRecord?.map((ele) => (
                        <Card
                            sx={{ borderRadius: '18px', p: 2, my: 2 }}
                            onClick={() => {
                                setDialogOpen(true)
                                setdialogFilterPage('Renewal')
                            }}
                            key={ele?.label}
                        >
                            <Box component="img" src={ele.icon} />
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                            >
                                <Typography fontWeight={700}>
                                    {ele.label}
                                </Typography>
                                <Typography>{ele.value}</Typography>
                            </Stack>
                        </Card>
                    ))}
                </Box>
                <Dialog
                    maxWidth="md"
                    fullScreen={isMobile}
                    fullWidth
                    PaperComponent={DarkPaper}
                    open={dialogOpen}
                >
                    <DialogTitle
                        component={Stack}
                        direction="row"
                        alignItems="center"
                        gap={2}
                        justifyContent="space-between"
                        position="sticky"
                        top={0}
                        zIndex={100}
                        border={0}
                        sx={{ background: '#0F172A', px: 2 }}
                    >
                        <IconButton onClick={() => setDialogOpen(false)}>
                            <ArrowBack />
                        </IconButton>
                        <Typography variant="h6" className="text-content">
                            Your Portfolio
                        </Typography>
                        <IconButton />
                    </DialogTitle>
                    <Box>
                        <PortfolioList dialogFilterPage={dialogFilterPage} />
                    </Box>
                    <Box sx={{ width: '100%', bottom: '0' }}>
                        <Stack
                            flexDirection="row"
                            justifyContent="space-between"
                            p={2}
                            sx={{ background: '#0F172A' }}
                        >
                            <Box
                                width="50%"
                                textAlign="center"
                                borderRight="1px solid #CBD5E1"
                                onClick={() => setFillterDialogOpen(true)}
                            >
                                <Typography fontWeight={700}>FILTER</Typography>
                            </Box>
                            <Box
                                width="50%"
                                textAlign="center"
                                onClick={() => setShortBy(true)}
                            >
                                <Typography fontWeight={700}>SORT</Typography>
                            </Box>
                        </Stack>
                    </Box>
                </Dialog>

                <Drawer
                    open={shortBy}
                    onClose={() => setShortBy(false)}
                    anchor="bottom"
                    sx={{
                        zIndex: '1500',
                    }}
                    PaperProps={{
                        style: {
                            borderRadius: '20px',
                            margin: '16px',
                        },
                    }}
                >
                    <Box p={2}>
                        <Stack
                            flexDirection="row"
                            justifyContent="space-between"
                        >
                            <Box>
                                <Typography
                                    sx={{
                                        fontWeight: '800',
                                        fontSize: '20px',
                                        paddingTop: '4px',
                                    }}
                                >
                                    Sort By
                                </Typography>
                            </Box>
                            <IconButton onClick={() => setShortBy(false)}>
                                <Close />
                            </IconButton>
                        </Stack>
                        <FormControl>
                            <RadioGroup
                                aria-labelledby="demo-radio-buttons-group-label"
                                defaultValue="female"
                                name="radio-buttons-group"
                            >
                                <FormControlLabel
                                    value="Sold On - Recent to Oldest"
                                    control={<Radio />}
                                    label="Sold On - Recent to Oldest"
                                />
                                <FormControlLabel
                                    value="Sold On - Oldest to Recent"
                                    control={<Radio />}
                                    label="Sold On - Oldest to Recent"
                                />
                            </RadioGroup>
                        </FormControl>
                    </Box>
                </Drawer>

                <Dialog
                    maxWidth="md"
                    fullScreen={isMobile}
                    fullWidth
                    PaperComponent={DarkPaper}
                    open={fillterDialogOpen}
                >
                    <DialogTitle
                        component={Stack}
                        direction="row"
                        alignItems="center"
                        gap={2}
                        justifyContent="space-between"
                        position="sticky"
                        top={0}
                        zIndex={100}
                        border={0}
                        sx={{ background: '#0F172A' }}
                    >
                        <Typography variant="h6" className="text-content">
                            Filter - Clients
                        </Typography>
                        <IconButton onClick={() => setFillterDialogOpen(false)}>
                            <Close />
                        </IconButton>
                    </DialogTitle>
                    <Box>
                        <Typography p={2} fontWeight={700}>
                            Sold During
                        </Typography>
                        <FormControl sx={{ width: '100%' }}>
                            <Select
                                value={age}
                                onChange={handleChange}
                                displayEmpty
                                inputProps={{ 'aria-label': 'Without label' }}
                                sx={{ mx: 2, background: '#1A2A30' }}
                            >
                                <MenuItem value="">
                                    <em>None</em>
                                </MenuItem>
                                <MenuItem value={10}>Ten</MenuItem>
                                <MenuItem value={20}>Twenty</MenuItem>
                                <MenuItem value={30}>Thirty</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>
                    <Box>
                        <Typography p={2} fontWeight={700}>
                            Product
                        </Typography>
                        <FormControl sx={{ width: '100%' }}>
                            <Select
                                value={age}
                                onChange={handleChange}
                                displayEmpty
                                inputProps={{ 'aria-label': 'Without label' }}
                                sx={{ mx: 2, background: '#1A2A30' }}
                            >
                                <MenuItem value="">
                                    <em>None</em>
                                </MenuItem>
                                <MenuItem value={10}>Ten</MenuItem>
                                <MenuItem value={20}>Twenty</MenuItem>
                                <MenuItem value={30}>Thirty</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>
                    <Box>
                        <Typography p={2} fontWeight={700}>
                            Status
                        </Typography>
                        <FormControl sx={{ width: '100%' }}>
                            <Select
                                value={age}
                                onChange={handleChange}
                                displayEmpty
                                inputProps={{ 'aria-label': 'Without label' }}
                                sx={{ mx: 2, background: '#1A2A30' }}
                            >
                                <MenuItem value="">
                                    <em>None</em>
                                </MenuItem>
                                <MenuItem value={10}>Ten</MenuItem>
                                <MenuItem value={20}>Twenty</MenuItem>
                                <MenuItem value={30}>Thirty</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>
                    <Box
                        sx={{
                            width: '100%',
                            position: 'absolute',
                            bottom: '0',
                        }}
                    >
                        <Stack
                            flexDirection="row"
                            justifyContent="space-between"
                            p={2}
                            sx={{ background: '#0F172A' }}
                        >
                            <Button>RESET FILTERS</Button>
                            <Button>SEE RESULTS</Button>
                        </Stack>
                    </Box>
                </Dialog>
            </ServiceStyled>
        </Container>
    )
}
const ServiceStyled = styled(Stack)(({ theme }) => ({
    '.headerCardSection': {
        padding: '15px',
    },
    '.post-add-card': {
        background: '#1B4753',
        borderRadius: '18px',
        padding: '15px',
        marginTop: '5px',
    },
}))
