import { ArrowBackIos, ArrowForwardIos } from '@mui/icons-material'
import { Box, BoxProps, IconButton, styled } from '@mui/material'
import 'keen-slider/keen-slider.min.css'
import { KeenSliderOptions, useKeenSlider } from 'keen-slider/react'
import { Fragment, useEffect, useMemo, useState } from 'react'
import { Autoplay, ScrollControl } from './plugins'

interface Props<T = never> extends Omit<BoxProps, 'children' | 'ref'> {
    data: T[]
    carouselOptions?: KeenSliderOptions
    showControls?: boolean
    showIndicators?: boolean
    indicatorClassName?: string
    autoplay?: boolean
    interval?: number
    disableScroll?: boolean
    renderItem: ({
        item,
        index,
        props,
    }: {
        item: T
        index: number
        props: { className: BoxProps['className'] }
    }) => JSX.Element
}

export const Carousel = <T,>({
    data,
    renderItem,
    carouselOptions = {},
    className,
    showControls,
    showIndicators,
    indicatorClassName,
    disableScroll,
    autoplay,
    interval = 3000,
    ...rest
}: Props<T>) => {
    const [currentSlide, setCurrentSlide] = useState(0)
    const [loaded, setLoaded] = useState(false)
    const options: KeenSliderOptions = useMemo(
        () => ({
            mode: 'free-snap',
            selector: `.${className ?? 'keen-slider'} > .keen-slider__slide`,
            slideChanged(slider) {
                setCurrentSlide(slider.track.details.rel)
            },
            created() {
                setLoaded(true)
            },
            ...(carouselOptions ?? {}),
        }),
        [carouselOptions, className]
    )

    const [sliderRef, instanceRef] = useKeenSlider(options, [
        !disableScroll ? ScrollControl : () => {},
        autoplay && data?.length > 1 ? Autoplay({ interval }) : () => {},
    ])
    useEffect(() => {
        const timmer = setTimeout(() => {
            instanceRef?.current?.update({ ...options, ...carouselOptions })
        }, 1)
        return () => clearTimeout(timmer)
    }, [carouselOptions, instanceRef, options])

    return (
        <CarouselStyle
            ref={sliderRef}
            className={`keen-slider ${className}`}
            {...rest}
        >
            {data?.map((item, index) => (
                // eslint-disable-next-line react/no-array-index-key
                <Fragment key={index}>
                    {renderItem({
                        item,
                        index,
                        props: { className: 'keen-slider__slide slide' },
                    })}
                </Fragment>
            ))}
            {data?.length > 0 &&
                showControls &&
                loaded &&
                instanceRef.current && (
                    <>
                        {!carouselOptions?.loop && currentSlide === 0 ? null : (
                            <IconButton
                                color="primary"
                                className="leftArrow"
                                onClick={(e) => {
                                    e.stopPropagation()
                                    instanceRef.current?.prev()
                                }}
                                aria-label="back"
                            >
                                <ArrowBackIos fontSize="large" />
                            </IconButton>
                        )}
                        {!carouselOptions?.loop &&
                        currentSlide ===
                            (instanceRef?.current?.track?.details?.slides
                                ?.length ?? 0) -
                                1 ? null : (
                            <IconButton
                                color="primary"
                                className="rightArrow"
                                onClick={(e) => {
                                    e.stopPropagation()
                                    instanceRef.current?.next()
                                }}
                                aria-label="forward"
                            >
                                <ArrowForwardIos fontSize="large" />
                            </IconButton>
                        )}
                    </>
                )}
            {showIndicators &&
                data?.length > 1 &&
                loaded &&
                instanceRef.current && (
                    <Box
                        className={`indicator-container ${indicatorClassName}`}
                    >
                        {[
                            ...Array(
                                instanceRef?.current?.track?.details?.slides
                                    ?.length ?? 0
                            ).fill(null),
                        ].map((_, idx) => (
                            <IconButton
                                // eslint-disable-next-line react/no-array-index-key
                                key={idx}
                                aria-label="indicator"
                                onClick={() => {
                                    instanceRef.current?.moveToIdx(idx)
                                }}
                                className={`indicator ${
                                    currentSlide === idx ? 'active' : ''
                                }`}
                            />
                        ))}
                    </Box>
                )}
        </CarouselStyle>
    )
}

const CarouselStyle = styled(Box)(({ theme }) => ({
    position: 'relative',
    '.leftArrow': {
        position: 'absolute',
        top: '50%',
        left: theme.spacing(2),
        transform: 'translateY(-50%)',
    },
    '.rightArrow': {
        position: 'absolute',
        top: '50%',
        right: theme.spacing(2),
        transform: 'translateY(-50%)',
    },
    '.indicator-container': {
        display: 'flex',
        gap: theme.spacing(1),
        position: 'absolute',
        transform: 'translate(-50%,-50%)',
        left: '50%',
        bottom: theme.spacing(2),
        '.indicator': {
            transition: 'all 0.3s ease-in-out',
            backgroundColor: theme.palette.grey['900'],
            borderRadius: theme.spacing(1),
            width: theme.spacing(2),
            '&.active': {
                width: theme.spacing(4),
            },
        },
    },
}))
