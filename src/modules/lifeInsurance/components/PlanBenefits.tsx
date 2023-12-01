import { Check } from '@mui/icons-material'
import { Stack, Typography } from '@mui/material'
import { IProdContent } from '../lifeInsurance.type'

export const PlanBenefits = ({ benefits }: { benefits: IProdContent[] }) =>
    benefits.map((benefit) => (
        <Stack key={benefit.content} direction="row" gap={1}>
            <Check />
            <Stack gap={0.5}>
                <Typography variant="h6">
                    {benefit.contentSubHeading}
                </Typography>
                <Typography variant="body2" fontSize={11}>
                    {benefit.content}
                </Typography>
            </Stack>
        </Stack>
    ))
