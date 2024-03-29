// ! Deprecated File

import { HelpOutlineOutlined } from '@mui/icons-material'
import { Drawer } from '@mui/material'
import { useSearchParams } from 'react-router-dom'
import { Header } from 'src/components'
import { IActivityDetails, Nullable } from 'src/utilities'
import { ActivityContent } from '..'

interface ActivityDetailsProps {
    allActivities: Nullable<IActivityDetails[]>
}

export const AgentActivityDetails = ({
    allActivities,
}: ActivityDetailsProps) => {
    const [searchParam, setSearchParam] = useSearchParams()

    const handleClose = () => {
        const params = new URLSearchParams(searchParam)
        params.delete('agent-activity')
        setSearchParam(params)
    }

    const activity = allActivities?.find(
        (item) => item.id === searchParam.get('agent-activity')
    )

    // console.log(activity)

    return (
        <Drawer
            PaperProps={{
                sx: {
                    width: '100%',
                    maxWidth: '600px',
                    backgroundColor: 'background.default',
                },
            }}
            open={!!searchParam.get('agent-activity')}
            onClose={() => handleClose()}
            anchor="right"
            sx={{
                '& > .MuiBackdrop-root': {
                    background: 'none',
                },
            }}
        >
            <Header
                options={{
                    text: {
                        title: activity?.taskHeading ?? 'Activity Details',
                    },
                    iconAction: {
                        primary: () => handleClose(),
                    },
                    icon: {
                        secondary: <HelpOutlineOutlined />,
                    },
                }}
            />

            <ActivityContent activity={activity as IActivityDetails} />
        </Drawer>
    )
}
