import {
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
} from '@mui/material'
import { TextInput } from 'src/components'
import { IFundsTableData } from 'src/providers/lifeInsuranceQuotation'

interface IFundsTableProps {
    fundsTableData: IFundsTableData
    totalFund: number
}

export const FundsTable = ({ fundsTableData, totalFund }: IFundsTableProps) => (
    <Stack my={3} gap={1}>
        <Typography variant="h5"> Funds Choice </Typography>
        <TableContainer component={Paper} title={fundsTableData.title}>
            <Table aria-label="simple table">
                <TableHead>
                    <TableRow>
                        {fundsTableData.headers.map(({ field, headerName }) => (
                            <TableCell key={field}>{headerName}</TableCell>
                        ))}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {fundsTableData.data.map(
                        ({
                            fundAllocationId: fundAllocation,
                            fundUIN,
                            id,
                            fundName,
                        }) => (
                            <TableRow
                                key={id}
                                sx={{
                                    '&:last-child td, &:last-child th': {
                                        border: 0,
                                    },
                                }}
                            >
                                <TableCell>{fundName}</TableCell>
                                <TableCell>
                                    <TextInput
                                        name={fundAllocation}
                                        type="number"
                                    />
                                </TableCell>
                                {/* <TableCell>{fundUIN}</TableCell> */}
                            </TableRow>
                        )
                    )}
                </TableBody>
            </Table>
        </TableContainer>
        <Typography textAlign="center">
            Total{' '}
            <Typography
                fontWeight="bold"
                component="span"
                color={totalFund !== 100 ? 'error' : ''}
            >
                {totalFund}%
            </Typography>
        </Typography>
        <Typography fontWeight="bold" textAlign="center">
            Total must be 100%
        </Typography>
    </Stack>
)
