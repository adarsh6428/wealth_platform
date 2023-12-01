import { Container, Stack, Typography } from '@mui/material'
import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { DropDown } from 'src/components'
import { useLifePolicyContext } from 'src/providers/lifeInsurancePolicy'
import { useLifeInsuranceQuotationContext } from 'src/providers/lifeInsuranceQuotation'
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
    } = useLifeInsuranceQuotationContext()
    const navigate = useNavigate()
    const { lifeInsuranceOffers } = useLifePolicyContext()
    const { policyId } = useParams()
    const selectedPolicy = useMemo(
        () =>
            lifeInsuranceOffers.find(
                (policy) => policy.productId.toString() === policyId
            ),
        [lifeInsuranceOffers, policyId]
    )

    return (
        <Container sx={{ p: 0, height: '100dvh' }}>
            <Stack mx={2} my={2}>
                <Stack p={2} bgcolor="background.paper" borderRadius={4}>
                    <Typography mb={1.5} variant="h5">
                        Plan Details
                    </Typography>
                    {sequencedFields?.map((props) => (
                        <GenericPlanFields key={props.id} {...props} />
                    ))}
                    {fundsTableData && (
                        <FundsTable
                            fundsTableData={fundsTableData}
                            totalFund={totalFund}
                        />
                    )}
                    {!!fundStrategyOptions.length && (
                        <DropDown
                            label="Fund Strategy"
                            name="ddlFundStrategy"
                            options={fundStrategyOptions}
                            // check onchange functionality FuddlFundStrategye();
                        />
                    )}
                    {reverseCalcFields && (
                        <ReverseCalFields
                            reverseCalFields={reverseCalcFields}
                        />
                    )}
                    {staticFields?.map((props) => (
                        <GenericPlanFields key={props.id} {...props} />
                    ))}
                </Stack>
                <Riders />
            </Stack>
            <QuotationFooter
                amount={selectedPolicy?.modalPremWithTax}
                onClick={() => navigate('summary')}
            />
        </Container>
    )
}
