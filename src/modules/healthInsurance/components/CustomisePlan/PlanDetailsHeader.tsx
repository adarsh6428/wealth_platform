import {
    Box,
    Card,
    Divider,
    FormControlLabel,
    Radio,
    RadioGroup,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { Fragment, useState } from 'react'
import { useFormContext } from 'react-hook-form'

const RadioOptionLabel = ({
    term,
    premium,
    discount,
}: {
    term: string
    premium: string
    discount?: string
}) => (
    <>
        <Typography variant="body1">{term}</Typography>
        <Typography variant="body1" fontWeight={700} mt={1}>
            {`₹${parseInt(premium, 10).toLocaleString('en-IN')}`}
        </Typography>
        <Typography variant="body2" sx={{ fontSize: '11px' }}>
            Lumpsum
        </Typography>
        {discount ? (
            <Typography variant="body2" sx={{ fontSize: '11px' }}>
                {`₹${parseInt(discount, 10).toLocaleString('en-IN')} OFF`}
            </Typography>
        ) : null}
    </>
)

interface IPlanDetailsHeader {
    modalValuesPrPt: {
        value: number
        year: string
    }[]
}

export const PlanDetailsHeader = ({ modalValuesPrPt }: IPlanDetailsHeader) => {
    const theme = useTheme()
    const form = useFormContext()

    const [currenPR, setCurrentPr] = useState<string>(form.watch('@PR_PT'))

    const handlePrPtChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = event.target as HTMLInputElement
        form.setValue('@PR_PT', value)
        setCurrentPr(value)
    }

    return (
        <Card className="customise-plan-card">
            <Typography variant="h4" className="customise-plan-card-title">
                Plan Details
            </Typography>

            <Typography variant="body1" fontWeight={700}>
                Plan Term
            </Typography>
            <CustomTermPlanStyles>
                <RadioGroup
                    className="plan-term-container"
                    name="@PR_PT"
                    value={currenPR}
                    onChange={handlePrPtChange}
                >
                    {modalValuesPrPt?.map((prPt, index) => (
                        <Fragment key={prPt?.value}>
                            <FormControlLabel
                                control={<Radio color="secondary" />}
                                value={prPt?.year}
                                label={
                                    <RadioOptionLabel
                                        term={`${prPt?.year} Year`}
                                        premium={prPt?.value?.toString()}
                                        // discount="30"
                                    />
                                }
                                sx={{ flex: 1, m: 0 }}
                                labelPlacement="bottom"
                            />
                            {index !== (modalValuesPrPt?.length ?? 0) - 1 && (
                                <Divider
                                    flexItem
                                    sx={{
                                        background: theme.palette.divider,
                                        borderWidth: '1px',
                                    }}
                                />
                            )}
                        </Fragment>
                    ))}
                </RadioGroup>
            </CustomTermPlanStyles>
        </Card>
    )
}

const CustomTermPlanStyles = styled(Box)(({ theme }) => ({
    '.plan-term-container': {
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'nowrap',
        textAlign: 'center',
        gap: theme.spacing(0.5),
        padding: theme.spacing(1.5),
        marginTop: theme.spacing(1),
        borderRadius: theme.spacing(1),
        backgroundColor: theme.palette.primary.dark,
    },
}))
