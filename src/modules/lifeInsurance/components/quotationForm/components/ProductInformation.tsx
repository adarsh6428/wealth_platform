import { CircularProgress, Container, Stack, Typography } from '@mui/material'
import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { DropDown } from 'src/components'
import { useLifePolicyContext } from 'src/providers/lifeInsurancePolicy'
import { useLifeInsuranceQuotationContext } from 'src/providers/lifeInsuranceQuotation'
import { IGenerateBI } from 'src/providers/lifeInsuranceQuotation/generateBI.type'
import { QuotationFooter } from '.'
import { FundsTable } from './FundsTable'
import { GenericPlanFields } from './GenericPlanFields'
import { ReverseCalFields } from './ReverseCalFields'
import { Riders } from './Riders'

export const ProductInformation = () => {
    const {
        sequencedFields,
        fundsTableData,
        totalFund,
        fundStrategyOptions,
        reverseCalcFields,
        staticFields,
        postGenerateBI,
        generateBIError,
        setShowSummary,
    } = useLifeInsuranceQuotationContext()
    const { lifeInsuranceOffers } = useLifePolicyContext()
    const { policyId } = useParams()
    const selectedPolicy = useMemo(
        () =>
            lifeInsuranceOffers.find(
                (policy) => policy.productId.toString() === policyId
            ),
        [lifeInsuranceOffers, policyId]
    )
    const handleNext = () => {
        postGenerateBI?.mutate(undefined, {
            onSuccess: (res) => {
                const { response }: { response: IGenerateBI } = res.data
                if (response?.status === 'Success') {
                    setShowSummary(true)
                }
            },
        })
    }
    return (
        <Container
            sx={{
                p: 0,
                height: '100dvh',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <Stack mx={2} my={2} flex={1}>
                <Stack p={2} bgcolor="background.paper" borderRadius={4}>
                    <Typography mb={1.5} variant="h5">
                        Plan Details
                    </Typography>
                    {sequencedFields?.map((props) => (
                        <GenericPlanFields key={props.id} {...props} />
                    ))}
                    {reverseCalcFields && (
                        <ReverseCalFields
                            reverseCalFields={reverseCalcFields}
                        />
                    )}
                    {staticFields?.map((props) => (
                        <GenericPlanFields key={props.id} {...props} />
                    ))}
                    {fundStrategyOptions?.length > 1 && (
                        <DropDown
                            label="Fund Strategy"
                            name="ddlFundStrategy"
                            options={fundStrategyOptions}
                            variant="dark"

                            // check onchange functionality FuddlFundStrategye();
                        />
                    )}
                    {fundsTableData && (
                        <FundsTable
                            fundsTableData={fundsTableData}
                            totalFund={totalFund}
                        />
                    )}
                </Stack>
                <Riders />
                <Typography variant="body2" my={2} color="error">
                    {generateBIError.map((msg) => (
                        <>
                            {msg} <br />
                        </>
                    ))}
                </Typography>
            </Stack>
            <QuotationFooter
                btnContent={
                    postGenerateBI?.isLoading ? (
                        <CircularProgress
                            color="secondary"
                            size={20}
                            sx={{ mx: 2.5 }}
                        />
                    ) : (
                        'Next'
                    )
                }
                amount={selectedPolicy?.modalPremWithTax}
                onClick={!postGenerateBI?.isLoading ? handleNext : undefined}
            />
        </Container>
    )
}
