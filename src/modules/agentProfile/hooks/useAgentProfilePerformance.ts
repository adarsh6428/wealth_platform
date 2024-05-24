import { useState } from 'react'
import { useAgentProfile } from './useAgentProfile'

type TBeltName = 'White-Belt' | 'Black-Belt' | 'Green-Belt' | 'Yellow-Belt'
export const useAgentProfilePerf = () => {
    const [anchorProspectEl, setAnchorProspectEl] =
        useState<null | HTMLElement>(null)
    const handleProspectMeunClick = (
        event: React.MouseEvent<HTMLButtonElement>
    ) => {
        setAnchorProspectEl(event.currentTarget)
    }
    const prospectMenuOpen = Boolean(anchorProspectEl)
    const [contentShow, setContentShow] = useState<boolean>(false)
    const { profilePerformanceRes } = useAgentProfile()
    const apiBeltData = profilePerformanceRes?.userPerformanceDetails
        .performanceType as TBeltName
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

    const handleContentShow = () => {
        setContentShow((contentShow) => !contentShow)
    }
    const beltNameMap: Record<TBeltName, string> = {
        'White-Belt': 'White Belt',
        'Black-Belt': 'Black Belt',
        'Green-Belt': 'Green Belt',
        'Yellow-Belt': 'Yellow Belt',
    }
    const beltNameColor: Record<TBeltName, string> = {
        'White-Belt': 'white',
        'Black-Belt': '#33BADD',
        'Green-Belt': 'green',
        'Yellow-Belt': 'yellow',
    }
    const beltName = beltNameMap[currentMenuItem]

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
            applicable: ['White-Belt'],
        },
        {
            name: 'Higher commission rates',
            info: 'You enjoy a high commission structure that rewards your hard work and dedication.',
            applicable: ['Green-Belt', 'Yellow-Belt', 'Black-Belt'],
        },
        {
            name: 'Performance Bonuses',
            info: 'Eligible for lucrative performance bonuses on top of your regular commissions.',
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

    return {
        marks,
        beltName,
        getBgColor,
        contentShow,
        apiBeltData,
        beltNameMap,
        beltNameColor,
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
    }
}
