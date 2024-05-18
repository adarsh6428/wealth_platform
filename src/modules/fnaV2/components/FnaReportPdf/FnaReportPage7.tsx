import { useTheme } from '@mui/material'
import { useEffect, useState } from 'react'
import { useAgentContext } from 'src/providers'
import { UrlToBase64 } from 'src/utilities'
import { ReportFooter } from './ReportFooter'

export const FnaReportPage7 = () => {
    const theme = useTheme()
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                backgroundColor: '#000',
                minHeight: 900,
                height: '100%',
                width: 640,
                aspectRatio: '1 / 1.414',
            }}
        >
            <Header />
            <div
                style={{
                    // padding: '20px',
                    zIndex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    // marginTop: '-185px',
                    height: '100%',
                    // backgroundImage: 'url(/assets/images/report_bg.png)',
                    backgroundSize: '391px 65px',
                    backgroundPositionX: 'left',
                    backgroundPositionY: 'bottom',
                    backgroundRepeat: 'no-repeat',
                    gap: 24,
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        margin: '0 20px',
                        padding: '20px',
                        gap: '8px',
                        backgroundColor: theme.palette.background.default,
                        borderRadius: '14px',
                        border: `2px solid ${theme.palette.common.lightThemeBlue}`,
                    }}
                >
                    <p style={{ margin: 0, fontSize: 36, fontWeight: 900 }}>
                        We&apos;re here to help!
                    </p>
                    <p style={{ margin: 0, fontSize: 16, fontWeight: 400 }}>
                        <span
                            style={{
                                color: theme.palette.common.lightThemeBlue,
                            }}
                        >
                            Recognizing the challenges{' '}
                        </span>
                        you might face in addressing these,
                        <span
                            style={{
                                color: theme.palette.common.lightThemeBlue,
                            }}
                        >
                            {' '}
                            WealthRight is here to simplify{' '}
                        </span>
                        the process and help you seize opportunities.
                    </p>
                </div>
                <AgentDetails />
            </div>
            <div
                style={{
                    borderTop: '1px solid #fff',
                    padding: '20px',
                    backgroundColor: theme.palette.background.default,
                }}
            >
                <p style={{ fontSize: '9px', fontWeight: 400, opacity: 0.5 }}>
                    The information contained in this financial report is
                    provided for general informational purposes only. While
                    every effort has been made to ensure the accuracy and
                    completeness of the information presented, WealthRight makes
                    no representations or warranties of any kind, express or
                    implied, about the accuracy, reliability, suitability, or
                    availability of the information contained herein.
                    <br /> This financial report is not intended to be a
                    comprehensive or exhaustive analysis of WealtRight&apos;s
                    financial status, and readers are encouraged to seek
                    professional financial advice before making any decisions
                    based on the information provided in this report. <br />
                    <br />
                    WealtRight shall not be liable for any loss or damage,
                    including but not limited to indirect or consequential loss
                    or damage, arising out of or in connection with the use of
                    this financial report.
                    <br /> This report may contain forward-looking statements,
                    which involve risks and uncertainties. Actual results may
                    differ materially from those expressed or implied in such
                    statements.
                    <br /> WealtRight reserves the right to update, amend, or
                    supplement the information in this financial report at any
                    time without notice.
                </p>
            </div>
            <ReportFooter page={7} />
        </div>
    )
}
const Header = () => {
    const theme = useTheme()
    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '160px',
                zIndex: 0,
                backgroundImage:
                    'url(/assets/images/report-logo.png), linear-gradient(180deg, rgba(0, 0, 0, 0.00) 0%, #000 100%)',
                backgroundSize: 'contain',
                backgroundPositionX: 'right',
                backgroundRepeat: 'no-repeat',
                backgroundColor: theme.palette.common.darkBlue,
            }}
        >
            <img
                src="/assets/images/fna-report-agent.png"
                alt="agent"
                style={{ marginTop: '100px' }}
            />
        </div>
    )
}

const AgentDetails = () => {
    const { agentDetails, agentProfilePhoto } = useAgentContext()
    const theme = useTheme()
    const [profilePhotoBase64, setProfilePhotoBase64] = useState<string>()

    useEffect(() => {
        if (!agentProfilePhoto) return
        ;(async () => {
            try {
                const base64Image = await UrlToBase64(agentProfilePhoto)
                if (!base64Image) return
                setProfilePhotoBase64(base64Image)
            } catch (error) {
                console.log(error)
            }
        })()
    }, [agentProfilePhoto])

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '20px',
                gap: '16px',
            }}
        >
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
                    }}
                >
                    <p
                        style={{
                            margin: 0,
                            color: theme.palette.info.light,
                            fontSize: 16,
                            fontWeight: 700,
                        }}
                    >
                        YOUR PERSONAL FINANCIAL ADVISOR
                    </p>
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'row',
                            gap: '12px',
                        }}
                    >
                        <img
                            src={
                                profilePhotoBase64 ||
                                '/assets/images/addLead.png'
                            }
                            alt="agent"
                            style={{
                                alignSelf: 'center',
                                objectFit: 'cover',
                                height: 60,
                                width: 60,
                                borderRadius: '50%',
                            }}
                        />
                        <div
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                            }}
                        >
                            <div
                                style={{
                                    display: 'flex',
                                    flexDirection: 'row',
                                    gap: '12px',
                                }}
                            >
                                <p
                                    style={{
                                        margin: 0,
                                        display: 'flex',
                                        fontSize: '24px',
                                        fontWeight: 800,
                                    }}
                                >
                                    {agentDetails?.firstName}{' '}
                                    {agentDetails?.lastName}
                                </p>
                                <img
                                    alt="verified"
                                    src="/assets/icons/new_releases.svg"
                                />
                            </div>
                            <p
                                style={{
                                    margin: 0,
                                    display: 'flex',
                                    fontSize: '16px',
                                    fontWeight: 700,
                                }}
                            >
                                {agentDetails?.mobileNumber
                                    ? `+91 ${agentDetails?.mobileNumber}`
                                    : ''}
                            </p>
                            <p
                                style={{
                                    margin: 0,
                                    display: 'flex',
                                    fontSize: '16px',
                                    fontWeight: 700,
                                }}
                            >
                                {agentDetails?.emailId}
                            </p>
                        </div>
                    </div>
                </div>
                <img alt="logo" src="/assets/images/logo.png" />
            </div>
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'row',
                    gap: '8px',
                    flexWrap: 'wrap',
                }}
            >
                {[
                    'Tier 1: Black Belt',
                    '10 years of experience ',
                    'Amongst the Top 5 highly rated agents',
                    'Solopreneur',
                    'Previously Regional Head at HDFC Sales',
                ].map((label) => (
                    <div
                        key={label}
                        style={{
                            padding: '4px 8px',
                            backgroundColor: theme.palette.primary.dark,
                            borderRadius: '65px',
                        }}
                    >
                        <p
                            style={{
                                fontSize: 12,
                                margin: 0,
                                fontWeight: 400,
                            }}
                        >
                            {label}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}
