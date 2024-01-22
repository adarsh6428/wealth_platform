import { Box, Divider, Fab, Stack, Typography } from '@mui/material'
import { useFormContext } from 'react-hook-form'
import { useCountryContext, useCustomerContext } from 'src/providers'
import {
    IFNAGroup,
    IInvestingAttitudeGroup,
    IRetirementData,
    IRiskAppetiteOptions,
    Nullable,
    TFNAGroupName,
} from 'src/utilities'
import {
    FnaV2Constants,
    RetirementQuestions,
} from '../constants/fnaV2.constants'

interface IFNAPreviewProps {
    retirementData: Nullable<IRetirementData>
}

export const FnaPreview = ({ retirementData }: IFNAPreviewProps) => {
    const { watch } = useFormContext()
    const { customerData } = useCustomerContext()
    const fnaQuestions = Object.entries(FnaV2Constants(customerData)) as [
        TFNAGroupName,
        IFNAGroup | IInvestingAttitudeGroup,
    ][]

    const { symbol } = useCountryContext()

    return (
        <Stack direction="column" gap={2}>
            <Stack
                direction="row"
                bgcolor="primary.dark"
                p={2}
                gap={2}
                borderRadius={2}
            >
                <Box
                    component="img"
                    src="/assets/icons/person_alert_icon.svg"
                />
                <Typography variant="h6" fontWeight={400}>
                    {' '}
                    Please ask {customerData?.fullName} to cross-check all of
                    his details here once.
                </Typography>
            </Stack>
            {fnaQuestions.map(([key, fna], index) => (
                <Stack key={fna.value} gap={1}>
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
                                {fna.fields.length} Questions
                            </Typography>
                        </Stack>
                    </Stack>

                    {fna.fields.map((question) => (
                        <Stack key={question.value} p={0.7}>
                            <Typography
                                color="common.lightgrey"
                                variant="body1"
                            >
                                {question.label}
                            </Typography>

                            <Typography variant="h6" mt={0.5}>
                                {question.type === 'currencyInput' && symbol}
                                {(
                                    question?.options?.find(
                                        (q) =>
                                            q.value.toString() ===
                                            watch(question.value).toString()
                                    ) as IRiskAppetiteOptions
                                )?.riskLevel ?? null}
                                {(question.options
                                    ? question.options?.find(
                                          (q) =>
                                              q.value.toString() ===
                                              watch(question.value).toString()
                                      )?.label
                                    : watch(question.value)) ?? 'None'}
                            </Typography>
                        </Stack>
                    ))}

                    {!!retirementData && key === 'financialSafeguards' && (
                        <>
                            <Divider sx={{ mt: 2, mb: 2 }} />
                            <Stack direction="column" gap={2} p={0.7}>
                                <Stack direction="row" gap={2}>
                                    <Box
                                        component="img"
                                        src="/assets/icons/play_shapes_icon.svg"
                                    />
                                    <Typography variant="h5" fontWeight={800}>
                                        Retirement Details
                                    </Typography>
                                </Stack>
                                {RetirementQuestions?.fields?.map((item) => (
                                    <Stack key={item.value}>
                                        <Typography
                                            color="common.lightgrey"
                                            variant="body1"
                                        >
                                            {item.label}
                                        </Typography>
                                        <Typography variant="h6" mt={0.5}>
                                            {item.type === 'currencyInput' &&
                                                symbol}
                                            {item.options
                                                ? item.options?.find(
                                                      (q) =>
                                                          q.value ===
                                                          retirementData
                                                              .formValues[
                                                              item.value as keyof IRetirementData['formValues']
                                                          ]
                                                  )?.label
                                                : retirementData.formValues[
                                                      item.value as keyof IRetirementData['formValues']
                                                  ] ?? 'None'}
                                        </Typography>
                                    </Stack>
                                ))}
                            </Stack>
                        </>
                    )}
                </Stack>
            ))}
        </Stack>
    )
}
