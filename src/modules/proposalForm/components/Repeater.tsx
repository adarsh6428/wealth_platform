import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material'
import { useFormContext } from 'react-hook-form'
import { useProposalContext } from 'src/providers/proposal'
import { IPForm } from 'src/providers/proposal/types'

export const Repeater = ({ ControlId, Caption }: IPForm) => {
    const { fieldsByParentId } = useProposalContext()
    const repeaterFields = fieldsByParentId?.[ControlId]
    const form = useFormContext()
    if (!repeaterFields) return

    return (
        <TableContainer component={Paper} title={Caption ?? ''}>
            <Table aria-label="simple table">
                <TableHead>
                    <TableRow>
                        {repeaterFields.map(({ ControlId, Caption }) => (
                            <TableCell key={ControlId}>{Caption}</TableCell>
                        ))}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {[].map((item) => (
                        <TableRow
                            key={item}
                            sx={{
                                '&:last-child td, &:last-child th': {
                                    border: 0,
                                },
                            }}
                        >
                            {repeaterFields.map((field) => (
                                <TableCell key={field.ControlId}>
                                    {form.watch(field.ControlId)}
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
}
