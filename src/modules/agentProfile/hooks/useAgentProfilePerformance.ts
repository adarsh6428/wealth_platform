import { useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentContext, useLoginStore } from 'src/providers'
import { IMasterProfilePerformance, TBeltName } from 'src/utilities'

export const useAgentProfileBeltPerformance = () => {
    const [anchorProspectEl, setAnchorProspectEl] =
        useState<null | HTMLElement>(null)
    const [profilePerformanceRes, setProfilePerformanceRes] =
        useState<IMasterProfilePerformance | null>(null)
    const handleProspectMeunClick = (
        event: React.MouseEvent<HTMLButtonElement>
    ) => {
        setAnchorProspectEl(event.currentTarget)
    }
    const { loggedInData } = useLoginStore()
    const { agentDetails } = useAgentContext()
    const prospectMenuOpen = Boolean(anchorProspectEl)
    const [contentShow, setContentShow] = useState<boolean>(false)
    const apiBeltData =
        profilePerformanceRes?.userPerformanceDetails.performanceType ??
        'White-Belt'
    const [currentMenuItem, setCurrentMenuItem] =
        useState<TBeltName>('White-Belt')

    const handleProspectMenuClose = () => {
        setAnchorProspectEl(null)
    }
    const handleProspectMenuSelect = (
        val: 'White-Belt' | 'Black-Belt' | 'Green-Belt' | 'Yellow-Belt'
    ) => {
        setCurrentMenuItem(val)
        handleProspectMenuClose()
    }
    const handleContentShow = () => {
        setContentShow((contentShow) => !contentShow)
    }

    // const now = new Date()
    // const createdDate = new Date(agentDetails?.createdon ?? 0)

    // const [date, setDate] = useState(() => ({
    //     month: now.getMonth(),
    //     year: now.getFullYear(),
    // }))

    // const handleNextMonth = () => {
    //     setDate((prevDate) => {
    //         let { month, year } = prevDate
    //         if (month === 11) {
    //             month = 0
    //             year += 1
    //         } else {
    //             month += 1
    //         }
    //         const nextDate = new Date(year, month)
    //         if (nextDate > now) {
    //             return prevDate
    //         }
    //         return { month, year }
    //     })
    // }

    // const monthNames = [
    //     'January',
    //     'February',
    //     'March',
    //     'April',
    //     'May',
    //     'June',
    //     'July',
    //     'August',
    //     'September',
    //     'October',
    //     'November',
    //     'December',
    // ]

    // const handlePreviousMonth = () => {
    //     setDate((prevDate) => {
    //         let { month, year } = prevDate
    //         if (month === 0) {
    //             month = 11
    //             year -= 1
    //         } else {
    //             month -= 1
    //         }
    //         const prevDateObj = new Date(year, month)
    //         console.log(prevDateObj, createdDate)
    //         if (prevDateObj < createdDate) {
    //             return prevDate // Do not update if the previous date is before the created date
    //         }
    //         return { month, year }
    //     })
    // }

    const marks = [
        {
            value: 0,
            label: 'White',
        },
        {
            value: 40,
            label: 'Green',
        },
        {
            value: 60,
            label: 'Yellow',
        },
        {
            value: 80,
            label: 'Black',
        },
    ]

    const beltNameMap = {
        'White-Belt': {
            name: 'White Belt',
            color: '#FFFFFF',
        },
        'Green-Belt': {
            name: 'Green Belt',
            color: '#75FF93',
        },
        'Yellow-Belt': {
            name: 'Yellow Belt',
            color: '#EBE31C',
        },
        'Black-Belt': {
            name: 'Black Belt',
            color: '#33BADD',
        },
    }
    const beltName = beltNameMap[currentMenuItem].name

    const getBgColor = (comp: number, target: number) => {
        let backgroundColor

        if (comp / target < 0.4) {
            backgroundColor = 'common.redWarning'
        } else if (comp / target < 0.6) {
            backgroundColor = 'warning.light'
        } else {
            backgroundColor = 'success.light'
        }
        return backgroundColor
    }

    const dataTierBenefits = [
        {
            name: 'Performance Bonuses',
            info: 'Eligible for lucrative performance bonuses on top of your regular commissions.',
            applicable: [
                'White-Belt',
                'Green-Belt',
                'Yellow-Belt',
                'Black-Belt',
            ],
        },
        {
            name: 'Higher commission rates',
            info: 'You enjoy a high commission structure that rewards your hard work and dedication.',
            applicable: ['Green-Belt', 'Yellow-Belt', 'Black-Belt'],
        },
        {
            name: 'Health and Wellness Programs',
            info: 'Take advantage of our wellness initiatives, including gym memberships, fitness classes, and health screenings, all designed to support your overall health.',
            applicable: ['Yellow-Belt', 'Black-Belt'],
        },
        {
            name: 'Company-sponsored Retreats or Events',
            info: 'Foster camaraderie with your team through company-sponsored retreats, social events, and conferences. Build strong connections while enjoying exclusive experiences.',
            applicable: ['Black-Belt'],
        },
    ]

    const getUserProfilePerformance = useQuery(
        ['getUserProfilePerformance'],
        () =>
            authAxios.get(
                getApiUrl('getUserProfilePerformance', {
                    userId: loggedInData?.userid ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                setProfilePerformanceRes(res.data.response)
            },
            enabled: !!loggedInData?.userid,
        }
    )

    // TODO: For parameter info
    const getPerformanceParameterInfo = useQuery(
        ['getUserProfilePerformance'],
        () =>
            authAxios.get(
                getApiUrl('getUserProfilePerformance', {
                    userId: loggedInData?.userid ?? '',
                })
            ),
        {
            onSuccess: () => {
                console.log('test')
            },
        }
    )

    return {
        marks,
        beltName,
        getBgColor,
        contentShow,
        apiBeltData,
        beltNameMap,
        agentDetails,
        currentMenuItem,
        dataTierBenefits,
        anchorProspectEl,
        prospectMenuOpen,
        handleContentShow,
        setCurrentMenuItem,
        profilePerformanceRes,
        handleProspectMeunClick,
        handleProspectMenuClose,
        handleProspectMenuSelect,
        getUserProfilePerformance,
    }
}
