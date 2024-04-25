import { Close, MailOutline, SmsOutlined, WhatsApp } from '@mui/icons-material'
import {
    Button,
    ButtonGroup,
    Dialog,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { useEffect, useState } from 'react'
import { Document, Page } from 'react-pdf'
import { Link } from 'react-router-dom'
import { ButtonContainer, DarkPaper, Header } from 'src/components'
import { useCustomerContext } from 'src/providers'
import { handleDownloadFile } from 'src/utilities'

export const PhysicalMandateForm = ({
    isAddingPhysicalMandate,
    setIsAddingPhysicalMandate,
    formLink,
}: {
    isAddingPhysicalMandate: boolean
    setIsAddingPhysicalMandate: React.Dispatch<React.SetStateAction<boolean>>
    formLink: string
}) => {
    const { customerData } = useCustomerContext()
    const [pdfBlob, setPdfBlob] = useState<Blob>()
    // const pdfBlob = new Blob(
    //     [
    //         'https://drive.google.com/file/d/1ArxFPevI12ClLw8P79e6R_S-YnpHylIc/view?usp=sharing',
    //     ],
    //     { type: 'application/pdf' }
    // )

    useEffect(() => {
        const getPdf = async () => {
            await fetch(formLink, {
                method: 'GET',
            })
                .then(async (res) => {
                    const temp = await res.blob()
                    const url = URL.createObjectURL(temp)
                    setPdfBlob(temp)
                })
                .catch((err) => console.log(err))
        }
        getPdf()
    }, [formLink])

    const handleDownload = async () => {
        if (!pdfBlob) return
        handleDownloadFile(pdfBlob, 'mandate-form')
    }

    return (
        <Dialog
            open={isAddingPhysicalMandate}
            fullScreen
            PaperComponent={DarkPaper}
        >
            <Header
                centerAligned={false}
                disableBack
                options={{
                    icon: {
                        secondary: <Close />,
                    },
                    text: {
                        title: 'Share Form (Physical Mandate)',
                        subtitle: `${customerData?.fullName}`,
                    },
                    iconAction: {
                        secondary: () => setIsAddingPhysicalMandate(false),
                    },
                }}
            />
            <Stack direction="column" height="100%" gap={12}>
                {/* <embed
                    src={formLink}
                    // type="application/pdf"
                    width="100%"
                    title="demoPDF"
                    height="80%"
                    style={{ zIndex: 1000 }}
                /> */}
                <Stack height={500} width="100%" overflow="hidden">
                    <Document file={pdfBlob}>
                        <Page scale={0.7} pageNumber={1} />
                    </Document>
                </Stack>
            </Stack>
            <ButtonContainer
                sx={{
                    justifyContent: 'center',
                    background: 'transparent',
                    alignItems: 'center',
                }}
                noBackground
            >
                <Stack width="100%" direction="column" gap={2}>
                    <Typography variant="h5" fontWeight={800}>
                        Share form with {customerData?.fullName}
                    </Typography>
                    <ButtonGroup
                        fullWidth
                        variant="outlined"
                        aria-label="text button group"
                        sx={{
                            p: 1,
                            backgroundColor: 'primary.dark',
                            borderRadius: 10,
                        }}
                    >
                        <IconButton sx={{ flex: 1 }}>
                            <MailOutline />
                        </IconButton>
                        <Divider orientation="vertical" flexItem />
                        <IconButton sx={{ flex: 1 }}>
                            <WhatsApp />
                        </IconButton>
                        <Divider orientation="vertical" flexItem />
                        <IconButton sx={{ flex: 1 }}>
                            <SmsOutlined />
                        </IconButton>
                    </ButtonGroup>
                    <Stack direction="row" alignItems="center" gap={1}>
                        <Divider sx={{ color: 'common.white', flex: 1 }} />
                        <Divider sx={{ color: 'common.white', flex: 1 }} />
                        <Typography variant="body1">or</Typography>
                        <Divider sx={{ color: 'common.white', flex: 1 }} />
                        <Divider sx={{ color: 'common.white', flex: 1 }} />
                    </Stack>
                    <Link
                        to={formLink}
                        target="_blank"
                        style={{
                            textDecoration: 'none',
                            width: '100%',
                        }}
                    >
                        <Button
                            variant="text"
                            fullWidth
                            onClick={handleDownload}
                        >
                            Download to your device
                        </Button>
                    </Link>
                </Stack>
            </ButtonContainer>
        </Dialog>
    )
}
