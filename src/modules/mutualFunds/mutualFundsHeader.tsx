import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { Box, IconButton, Stack, Typography, styled } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useCustomerContext } from 'src/providers'

interface MFHeaderProps {
    showShareIcon?: boolean
    shareTransactionsCallback?: () => void
    pageName?: string
}

export function MutualFundsHeader({
    showShareIcon = false,
    shareTransactionsCallback,
    pageName,
    ...props
}: MFHeaderProps) {
    const navigate = useNavigate()
    const { customerData } = useCustomerContext()
    return (
        <MFHeaderStyled>
            <IconButton onClick={() => navigate(-1)} aria-label="arrowback-btn">
                <ArrowBackIcon />
            </IconButton>

            <Stack className="header-container">
                {pageName === 'mfDetails' ? (
                    <Typography variant="h6" className="text-content">
                        Mutual Fund Details
                    </Typography>
                ) : (
                    <>
                        <Typography variant="h6" className="text-content">
                            {customerData?.fullName ?? 'Customer'}
                        </Typography>
                        <Typography variant="caption" className="sub-heading">
                            Mutual Fund Portfolio
                        </Typography>
                    </>
                )}
            </Stack>
            {showShareIcon ? (
                <IconButton>
                    <Box
                        component="img"
                        src="/assets/icons/share.svg"
                        width="24px"
                        height="24px"
                        onClick={() => {
                            if (shareTransactionsCallback)
                                shareTransactionsCallback()
                        }}
                        alt="share-icon"
                    />
                </IconButton>
            ) : null}
        </MFHeaderStyled>
    )
}

const MFHeaderStyled = styled(Box)(({ theme }) => ({
    height: theme.spacing(7),
    position: 'sticky',
    top: 0,
    zIndex: 1,
    paddingRight: theme.spacing(5),
    paddingLeft: theme.spacing(2),
    paddingTop: '3px',
    backgroundColor: 'black',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing(2),
    img: {
        width: theme.spacing(4),
        aspectRatio: '1/1',
        objectFit: 'contain',
    },
    '.grey-color': {
        color: theme.palette.grey[300],
    },
    '.light-grey-color': {
        color: theme.palette.common.lightgrey,
    },
    '.header-container': {
        flex: 1,
        justifyContent: 'space-around',
        alignItems: 'center',
        textAlign: 'center',
    },
    '.text-content': {
        fontSize: theme.spacing(2),
        fontWeight: '500',
        letterSpacing: '0em',
    },
    '.sub-heading': {
        lineHeight: 1.35,
    },
}))
