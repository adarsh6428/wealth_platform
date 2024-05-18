import { useTheme } from '@mui/material'
import {
    GoalsSchema,
    LifeStageOptions,
} from 'src/modules/goalsV2/goals.constants'
import { useFnaGoalContext } from 'src/providers'
import { ReportFooter } from '.'

export const FnaReportPage6 = () => {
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
                    padding: '20px',
                    zIndex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    marginTop: '-185px',
                    height: '100%',
                    backgroundImage: 'url(/assets/images/report_bg.png)',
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
                        gap: 16,
                    }}
                >
                    <p
                        style={{
                            margin: 0,
                            fontSize: 36,
                            fontWeight: 900,
                        }}
                    >
                        It&apos;s important to
                        <span
                            style={{
                                color: theme.palette.common.lightThemeBlue,
                            }}
                        >
                            {' '}
                            start planning{' '}
                        </span>
                        for
                        <span
                            style={{
                                color: theme.palette.common.lightThemeBlue,
                            }}
                        >
                            {' '}
                            upcoming goals{' '}
                        </span>
                        too.
                    </p>
                </div>
                <GoalsLookForward />
                <OtherGoals />
            </div>
            <ReportFooter page={6} />
        </div>
    )
}

const Header = () => {
    const theme = useTheme()
    return (
        <div
            style={{
                height: '185px',
                zIndex: 0,
                backgroundImage: 'url(/assets/images/report-logo.png)',
                backgroundSize: 'contain',
                backgroundPositionX: 'right',
                backgroundRepeat: 'no-repeat',
                backgroundColor: theme.palette.common.darkBlue,
            }}
        />
    )
}

const GoalsLookForward = () => {
    const theme = useTheme()

    const goalsData = [GoalsSchema.CE, GoalsSchema.DH]

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'row',
                borderRadius: 14,
                gap: 12,
                padding: 20,
                backgroundColor: theme.palette.background.default,
            }}
        >
            <img
                style={{ alignSelf: 'flex-start', marginTop: 18 }}
                src="/assets/icons/highlight_mouse_cursor.svg"
                alt="icon"
            />
            <div
                style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <p
                    style={{
                        margin: 0,
                        fontSize: 24,
                        fontWeight: 800,
                    }}
                >
                    Based on your life stage,
                </p>
                <p
                    style={{
                        margin: 0,
                        fontSize: 16,
                        fontWeight: 400,
                        opacity: 0.5,
                    }}
                >
                    We suggest you should start thinking towards..
                </p>
                <div
                    style={{
                        marginTop: '24px',
                        display: 'flex',
                        gap: 20,
                    }}
                >
                    {goalsData.map((goal) => (
                        <div
                            key={goal.title}
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 12,
                            }}
                        >
                            <div
                                style={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    borderRadius: 65,
                                    height: 75,
                                    width: 125,
                                    backgroundColor: theme.palette.info.dark,
                                }}
                            >
                                <img
                                    src={goal.image}
                                    alt="goal"
                                    style={{
                                        maxHeight: '48px',
                                        objectFit: 'contain',
                                        objectPosition: 'center',
                                    }}
                                />
                            </div>
                            <p
                                style={{
                                    margin: 0,
                                    fontSize: 16,
                                    fontWeight: 700,
                                }}
                            >
                                {goal.title}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

const OtherGoals = () => {
    const theme = useTheme()
    const { selectedLifeStage } = useFnaGoalContext()
    const otherGoalIds = (
        LifeStageOptions.find(({ value }) => value === selectedLifeStage) ??
        LifeStageOptions[0]
    ).goalOptions
    const { CE, DH, ...otherGoalsData } = GoalsSchema
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                marginTop: '8px',
            }}
        >
            <p
                style={{
                    margin: 0,
                    fontSize: 24,
                    fontWeight: 800,
                }}
            >
                Or, you could also have something else in mind like,
            </p>
            <div
                style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 16,
                }}
            >
                {Object.values(otherGoalsData)?.map(({ title }) => (
                    <div
                        key={title}
                        style={{
                            padding: '4px 16px',
                            borderRadius: '54px',
                            backgroundColor: theme.palette.background.paper,
                        }}
                    >
                        <p
                            style={{
                                display: 'inline',
                                margin: 0,
                                fontSize: 16,
                                fontWeight: 400,
                            }}
                        >
                            {title}
                        </p>
                    </div>
                ))}
            </div>
            <hr
                style={{
                    width: '100%',
                    borderColor: theme.palette.common.lightThemeBlue,
                }}
            />
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                <img src="/assets/icons/long.svg" alt="star" />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <p
                        style={{
                            margin: 0,
                            fontSize: '24px',
                            fontWeight: 800,
                            color: theme.palette.common.lightThemeBlue,
                        }}
                    >
                        The best part?
                    </p>
                    <p
                        style={{
                            margin: 0,
                            fontSize: '20px',
                            fontWeight: 800,
                        }}
                    >
                        Our advisor has{' '}
                        <span
                            style={{
                                margin: 0,
                                color: theme.palette.common.lightThemeBlue,
                            }}
                        >
                            top-notch tools
                        </span>{' '}
                        for planning your financial goals with optimal returns.
                    </p>
                </div>
            </div>
        </div>
    )
}
