import { Stack, Typography, alpha, useTheme } from '@mui/material'
import { format, getYear } from 'date-fns'
import { TNomineeSchema } from 'src/utilities'
import { emailPhoneBelongsToMasters } from 'src/utilities/masters'

export const NomineeCard = ({
    nominee,
    index,
}: {
    nominee: TNomineeSchema
    index: number
}) => {
    const theme = useTheme()
    return (
        <Stack
            bgcolor="background.paper"
            borderRadius={3}
            key={nominee.id}
            direction="column"
            p={2}
            gap={1}
        >
            <Typography pb={2} variant="h5" fontWeight={800}>
                Nominee {index + 1}
            </Typography>
            <Typography
                variant="body1"
                color={alpha(theme.palette.common.white, 0.6)}
            >
                Name
            </Typography>
            <Typography variant="h6">{nominee.name}</Typography>

            <Typography
                variant="body1"
                color={alpha(theme.palette.common.white, 0.6)}
            >
                Relationship
            </Typography>
            <Typography variant="h6">
                {
                    emailPhoneBelongsToMasters.find(
                        (option) => option.value === nominee.relation
                    )?.label
                }
            </Typography>

            <Typography
                variant="body1"
                color={alpha(theme.palette.common.white, 0.6)}
            >
                Applicable
            </Typography>
            <Typography variant="h6">{nominee.share}%</Typography>

            <Typography
                variant="body1"
                color={alpha(theme.palette.common.white, 0.6)}
            >
                Date of Birth
            </Typography>
            <Typography variant="h6">
                {format(nominee.dob, 'dd/MM/yyyy')}
            </Typography>

            <Typography
                variant="body1"
                color={alpha(theme.palette.common.white, 0.6)}
            >
                PAN
            </Typography>
            <Typography variant="h6">{nominee.pan}</Typography>

            <Typography
                variant="body1"
                color={alpha(theme.palette.common.white, 0.6)}
            >
                Minor?
            </Typography>
            <Typography variant="h6">
                {getYear(nominee.dob) > 18 ? 'No' : 'Yes'}
            </Typography>
        </Stack>
    )
}
