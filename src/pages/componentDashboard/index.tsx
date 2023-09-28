import { Box, Card, OutlinedInput, styled } from '@mui/material'
import { DarkPaper, InputWrapper, RadioButtons } from 'src/components'

export default function ComponentDashboard() {
    return (
        <StyledBox>
            <Card>This is Card</Card>
            <Card
                sx={{ p: 4, gap: 4, flexDirection: 'column', display: 'flex' }}
            >
                <RadioButtons
                    label="InputWrapper row"
                    row
                    options={[
                        { label: 'hi', value: 'hello' },
                        { label: 'hey', value: 'hey' },
                    ]}
                />

                <RadioButtons
                    label="InputWrapper  vertical"
                    options={[
                        { label: 'hi', value: 'hello' },
                        { label: 'hey', value: 'hey' },
                    ]}
                />
            </Card>
            <Card sx={{ padding: 4 }}>
                <DarkPaper>DarkPaper</DarkPaper>
            </Card>
            <Card sx={{ padding: 4 }}>
                <InputWrapper label="InputWrapper">
                    <OutlinedInput />
                </InputWrapper>
                <InputWrapper error label="InputWrapper with error">
                    <OutlinedInput />
                </InputWrapper>
            </Card>
        </StyledBox>
    )
}
const StyledBox = styled(Box)(({ theme }) => ({
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: theme.spacing(2),

    padding: theme.spacing(2),
    '& > *': {
        flex: 1,
        border: '1px solid',
        aspectRatio: '1/1',
    },
}))
