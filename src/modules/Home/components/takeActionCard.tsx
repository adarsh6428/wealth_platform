import {
    Button,
    CircularProgress,
    Divider,
    Drawer,
    Stack,
    Typography,
} from '@mui/material'
import { Fragment } from 'react'
import { useViewPort } from 'src/hooks'
import { TakeActionMasters } from 'src/utilities'

interface TakeActionCardProps {
    open: boolean
    setOpen: React.Dispatch<React.SetStateAction<boolean>>
    name: string
    takeActionMasters: TakeActionMasters
    status: string
    loading: boolean
}

export const TakeActionCard = ({
    open,
    setOpen,
    name,
    takeActionMasters,
    status,
    loading,
}: TakeActionCardProps) => {
    const { isMobile } = useViewPort()
    return (
        <Drawer
            open={open}
            onClose={() => setOpen(false)}
            anchor="bottom"
            sx={{
                zIndex: '1500',
            }}
            PaperProps={{
                sx: {
                    borderRadius: 4,
                    m: 2,
                    marginLeft: isMobile ? 2 : 'auto',
                    right: !isMobile ? '138px' : '',
                    width: !isMobile ? 'fit-content' : 'inherit',
                    mr: 2,
                },
            }}
        >
            <Stack
                bgcolor="background.paper"
                textAlign="center"
                gap={2}
                p={2}
                direction="column"
            >
                <Typography variant="h5">Take Action</Typography>
                <Stack direction="column" gap={1}>
                    {loading && name === 'MANDATE_APPROVAL_FAILED' ? (
                        <CircularProgress />
                    ) : (
                        takeActionMasters[
                            name as keyof typeof takeActionMasters
                        ]?.map((item, index) =>
                            (status === 'REQUEST_RESCHEDULE' ||
                                status === 'REQUEST_CLOSURE') &&
                            (item.label.toLowerCase() ===
                                'request rescheduling' ||
                                item.label.toLowerCase() ===
                                    'request closure') ? (
                                ''
                            ) : (
                                <Fragment key={item.label}>
                                    {index !== 0 && <Divider />}
                                    <Button
                                        variant="text"
                                        onClick={item.action}
                                        sx={{
                                            p: 0,
                                            color:
                                                item.label === 'Close Activity'
                                                    ? 'error.main'
                                                    : 'info.light',
                                        }}
                                    >
                                        {item.label}
                                    </Button>
                                </Fragment>
                            )
                        )
                    )}
                </Stack>
            </Stack>
        </Drawer>
    )
}
