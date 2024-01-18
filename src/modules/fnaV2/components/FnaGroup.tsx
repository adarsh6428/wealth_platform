import { Divider, Fab, Stack, Typography } from '@mui/material'
import { IFNAGroup, IInvestingAttitudeGroup } from 'src/utilities'
import { FnaQuestionFields } from '.'

interface IFnaGroupProps {
    fna: IFNAGroup | IInvestingAttitudeGroup
    index: number
}
export const FnaGroup = ({ fna, index }: IFnaGroupProps) => (
    <Stack key={fna.value} gap={2}>
        {index !== 0 && <Divider sx={{ mt: 2, mb: 2 }} />}

        <Stack direction="row" alignItems="center" gap={2}>
            <Fab
                sx={{
                    zIndex: 0,
                    backgroundColor: 'info.dark',
                    height: 40,
                    width: 40,
                }}
            >
                <Typography variant="h6" fontWeight={800}>
                    {index + 1}
                </Typography>
            </Fab>
            <Stack direction="column">
                <Typography variant="h5" fontWeight={800}>
                    {fna.label}
                </Typography>
                <Typography variant="subtitle1" fontSize={11}>
                    {fna.fields?.length} Questions
                </Typography>
            </Stack>
        </Stack>
        {fna.fields?.map((question) => {
            // TODO: fix this ts issue
            if (question.type === 'radioWithIcon')
                return (
                    <FnaQuestionFields
                        label={question.label}
                        type={question.type}
                        value={question.value}
                        key={question.value}
                        options={question.options}
                    />
                )
            return (
                <FnaQuestionFields
                    label={question.label}
                    type={question.type}
                    value={question.value}
                    key={question.value}
                    options={question.options}
                    placeholder={question.placeholder}
                />
            )
        })}
    </Stack>
)
