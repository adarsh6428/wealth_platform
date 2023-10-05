import DeleteIcon from '@mui/icons-material/Delete'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Container,
    IconButton,
    TextField,
    Typography,
} from '@mui/material'
import MenuItem from '@mui/material/MenuItem'
import Select, { SelectChangeEvent } from '@mui/material/Select'
import { DatePicker } from '@mui/x-date-pickers'
import React, { useState } from 'react'
import { useGoalsContext } from 'src/providers'
import NextButton from './NextButton'

interface GoalDetailsProps {
    isDesktop: boolean
    onNextStep: () => void
}

const initialState = {
    isCollapsed: false,
    isDreamHouseCollapsed: false,
    isCustomGoalsCollapsed: false,
    isChildrenEducationCollapsed: false,
    isRetirementPlanningCollapsed: false,
    isVacationPlanningCollapsed: false,
    isWealthCreationsCollapsed: false,
    isChildrenMarriageCollapsed: false,
    isSelfEducationCollapsed: false,
}

export const GoalDetails: React.FC<GoalDetailsProps> = ({
    isDesktop,
    onNextStep,
}) => {
    const { selectedGoalValues, setSelectedGoalValues } = useGoalsContext()

    const [selectNoOfChild, setSelectNoOfChild] = useState('1')
    const [state, setState] = useState(initialState)
    const noOfChildChange = (event: SelectChangeEvent<string>) => {
        setSelectNoOfChild(event.target.value)
    }

    const handleToggle = (key: keyof typeof initialState) => {
        setState((prevState) => ({
            ...prevState,
            [key]: !prevState[key],
        }))
    }
    const { car, handleCarChange, setcar } = useGoalsContext()
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        console.log('Input Value:', car)

        onNextStep()
    }

    return (
        <form onSubmit={handleSubmit}>
            <Container
                maxWidth="md"
                sx={{
                    marginTop: '16px',
                    marginBottom: isDesktop ? '' : '85px',
                }}
            >
                {/* Dream Car */}
                {selectedGoalValues.includes('DC') && (
                    <Accordion
                        expanded={!state.isCollapsed}
                        sx={{
                            borderRadius: '20px',
                            marginTop: '10px',
                            '&:before': {
                                display: 'none',
                            },
                        }}
                    >
                        <AccordionSummary
                            expandIcon={
                                <ExpandMoreIcon style={{ color: '#FFFFFF' }} />
                            }
                            onClick={() => handleToggle('isCollapsed')}
                            sx={{
                                padding: '10px',
                            }}
                        >
                            <img
                                src="/public/assets/images/Dream_Car_ICON.png"
                                alt="Dream Car"
                                style={{
                                    maxWidth: '100px',
                                    height: 'auto',
                                    marginRight: '16px',
                                }}
                            />

                            <Typography
                                textAlign="center"
                                variant="body1"
                                sx={{
                                    flexGrow: 1,
                                    fontSize: 'small',
                                    paddingTop: '12px',
                                }}
                            >
                                Dream Car
                                {state.isCollapsed ? (
                                    <Typography
                                        textAlign="center"
                                        sx={{
                                            textDecorationLine: 'underline',
                                            fontWeight: 700,
                                            fontSize: '16px',
                                        }}
                                    >
                                        ENTER DETAILS
                                    </Typography>
                                ) : (
                                    <Typography
                                        textAlign="center"
                                        sx={{
                                            textDecorationLine: 'underline',
                                            fontWeight: 700,
                                            fontSize: '16px',
                                        }}
                                    >
                                        SKIP FOR NOW
                                    </Typography>
                                )}
                            </Typography>

                            <IconButton
                                onClick={(e) => {
                                    e.stopPropagation()
                                }}
                            >
                                <DeleteIcon style={{ color: '#FFFFFF' }} />
                            </IconButton>
                        </AccordionSummary>

                        <AccordionDetails
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                            }}
                        >
                            <Typography>I have Savings Worth?</Typography>
                            <TextField
                                value={car}
                                onChange={(e) =>
                                    handleCarChange(Number(e.target.value))
                                }
                                placeholder="Enter Savings Worth"
                                variant="outlined"
                                type="number"
                                fullWidth
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                            <Typography>I Want To Buy a Car Worth?</Typography>
                            <TextField
                                placeholder="Enter  Car Worth"
                                variant="outlined"
                                type="number"
                                fullWidth
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                            <Typography>Buy The Year ?</Typography>
                            <TextField
                                placeholder="Enter Year"
                                variant="outlined"
                                type="number"
                                fullWidth
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                        </AccordionDetails>
                    </Accordion>
                )}

                {/* Dream House */}
                {selectedGoalValues.includes('DH') && (
                    <Accordion
                        expanded={!state.isDreamHouseCollapsed}
                        sx={{
                            borderRadius: '20px',
                            marginTop: '10px',
                            '&:before': {
                                display: 'none',
                            },
                        }}
                    >
                        <AccordionSummary
                            expandIcon={
                                <ExpandMoreIcon style={{ color: '#FFFFFF' }} />
                            }
                            onClick={() =>
                                handleToggle('isDreamHouseCollapsed')
                            }
                            sx={{
                                padding: '10px',
                            }}
                        >
                            <img
                                src="/public/assets/images/Dream_House_ICON.png"
                                alt="Dream Car"
                                style={{
                                    maxWidth: '100px',
                                    height: 'auto',
                                    marginRight: '16px',
                                }}
                            />

                            <Typography
                                textAlign="center"
                                variant="body1"
                                sx={{
                                    flexGrow: 1,
                                    fontSize: 'small',
                                    paddingTop: '25px',
                                }}
                            >
                                Dream House
                                {state.isDreamHouseCollapsed ? (
                                    <Typography
                                        textAlign="center"
                                        sx={{
                                            textDecorationLine: 'underline',
                                            fontWeight: 700,
                                            fontSize: '16px',
                                        }}
                                    >
                                        ENTER DETAILS
                                    </Typography>
                                ) : (
                                    <Typography
                                        textAlign="center"
                                        sx={{
                                            textDecorationLine: 'underline',
                                            fontWeight: 700,
                                            fontSize: '16px',
                                        }}
                                    >
                                        SKIP FOR NOW
                                    </Typography>
                                )}
                            </Typography>

                            <IconButton
                                onClick={(e) => {
                                    e.stopPropagation()
                                }}
                            >
                                <DeleteIcon style={{ color: '#FFFFFF' }} />
                            </IconButton>
                        </AccordionSummary>

                        <AccordionDetails
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                            }}
                        >
                            <Typography>I have Savings Worth?</Typography>
                            <TextField
                                placeholder="Enter House Price"
                                variant="outlined"
                                type="number"
                                fullWidth
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                            <Typography>
                                I Want To Buy a House Worth?
                            </Typography>
                            <TextField
                                placeholder="Enter Purchase Year"
                                variant="outlined"
                                type="number"
                                fullWidth
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                            <Typography>Buy The Year ?</Typography>
                            <DatePicker format="yyyy" sx={{ width: '100%' }} />
                        </AccordionDetails>
                    </Accordion>
                )}

                {/* Custom Goal */}
                {selectedGoalValues.includes('CG') && (
                    <Accordion
                        expanded={!state.isCustomGoalsCollapsed}
                        sx={{
                            borderRadius: '20px',
                            marginTop: '10px',
                            '&:before': {
                                display: 'none',
                            },
                        }}
                    >
                        <AccordionSummary
                            expandIcon={
                                <ExpandMoreIcon style={{ color: '#FFFFFF' }} />
                            }
                            onClick={() =>
                                handleToggle('isCustomGoalsCollapsed')
                            }
                            sx={{
                                padding: '10px',
                            }}
                        >
                            <img
                                src="/public/assets/images/CustomGoal_ICON.png"
                                alt="Dream Car"
                                style={{
                                    maxWidth: '100px',
                                    height: 'auto',
                                    marginRight: '16px',
                                }}
                            />

                            <Typography
                                textAlign="center"
                                variant="body1"
                                sx={{
                                    flexGrow: 1,
                                    fontSize: 'small',
                                    paddingTop: '25px',
                                }}
                            >
                                Custom Goal
                                {state.isCustomGoalsCollapsed ? (
                                    <Typography
                                        textAlign="center"
                                        sx={{
                                            textDecorationLine: 'underline',
                                            fontWeight: 700,
                                            fontSize: '16px',
                                        }}
                                    >
                                        ENTER DETAILS
                                    </Typography>
                                ) : (
                                    <Typography
                                        textAlign="center"
                                        sx={{
                                            textDecorationLine: 'underline',
                                            fontWeight: 700,
                                            fontSize: '16px',
                                        }}
                                    >
                                        SKIP FOR NOW
                                    </Typography>
                                )}
                            </Typography>

                            <IconButton
                                onClick={(e) => {
                                    e.stopPropagation()
                                }}
                            >
                                <DeleteIcon style={{ color: '#FFFFFF' }} />
                            </IconButton>
                        </AccordionSummary>

                        <AccordionDetails>
                            <Typography>What can we name this goal?</Typography>
                            <TextField
                                placeholder="Enter Goal Name"
                                variant="outlined"
                                fullWidth
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                            <Typography>
                                What is the sum required to fulfil this goal as
                                of today?
                            </Typography>
                            <TextField
                                placeholder="Enter Goal Horizon"
                                variant="outlined"
                                fullWidth
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                            <Typography>
                                What is the sum required to fulfil this goal as
                                of today?
                            </Typography>
                            <TextField
                                placeholder="Enter Goal Amount"
                                variant="outlined"
                                type="number"
                                fullWidth
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                            <Typography>Any notes for self?</Typography>
                            <TextField
                                placeholder="Enter Note"
                                variant="outlined"
                                fullWidth
                                multiline
                                rows={4}
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                        </AccordionDetails>
                    </Accordion>
                )}

                {/* Children Education */}
                {selectedGoalValues.includes('CE') && (
                    <Accordion
                        expanded={!state.isChildrenEducationCollapsed}
                        sx={{
                            marginTop: '10px',
                            borderRadius: '20px',
                            '&:before': {
                                display: 'none',
                            },
                        }}
                    >
                        <AccordionSummary
                            expandIcon={
                                <ExpandMoreIcon style={{ color: '#FFFFFF' }} />
                            }
                            onClick={() =>
                                handleToggle('isChildrenEducationCollapsed')
                            }
                            sx={{
                                padding: '10px',
                            }}
                        >
                            <img
                                src="/public/assets/images/Childs_Education_ICON.png"
                                alt="Children Education"
                                style={{
                                    maxWidth: '100px',
                                    height: 'auto',
                                    marginRight: '16px',
                                }}
                            />

                            <Typography
                                textAlign="center"
                                variant="body1"
                                sx={{
                                    flexGrow: 1,
                                    fontSize: 'small',
                                    paddingTop: '25px',
                                }}
                            >
                                Children Education
                                {state.isChildrenEducationCollapsed ? (
                                    <Typography
                                        textAlign="center"
                                        sx={{
                                            textDecorationLine: 'underline',
                                            fontWeight: 700,
                                            fontSize: '16px',
                                        }}
                                    >
                                        ENTER DETAILS
                                    </Typography>
                                ) : (
                                    <Typography
                                        textAlign="center"
                                        sx={{
                                            textDecorationLine: 'underline',
                                            fontWeight: 700,
                                            fontSize: '16px',
                                        }}
                                    >
                                        SKIP FOR NOW
                                    </Typography>
                                )}
                            </Typography>

                            <IconButton
                                onClick={(e) => {
                                    e.stopPropagation()
                                }}
                            >
                                <DeleteIcon style={{ color: '#FFFFFF' }} />
                            </IconButton>
                        </AccordionSummary>

                        <AccordionDetails>
                            <Typography>
                                How many Children do You have?
                            </Typography>

                            <Select
                                sx={{ my: 1, width: '100%' }}
                                labelId="demo-select-small-label"
                                id="demo-select-small"
                                value={selectNoOfChild}
                                label="selectNoOfChild"
                                onChange={noOfChildChange}
                            >
                                <MenuItem value="1">1</MenuItem>
                                <MenuItem value="2">2</MenuItem>
                            </Select>

                            {selectNoOfChild === '1' ? (
                                <div>
                                    <Typography>Child age ?</Typography>
                                    <TextField
                                        placeholder="Enter Age"
                                        variant="outlined"
                                        type="number"
                                        fullWidth
                                        sx={{
                                            marginBottom: '16px',
                                            '& .MuiOutlinedInput-root': {
                                                background: '#000000',
                                                '&:hover fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                                '&.Mui-focused fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                            },
                                            '& .MuiInputLabel-root': {
                                                color: '#333',
                                            },
                                        }}
                                    />
                                </div>
                            ) : (
                                <div>
                                    <Typography>Elder one of age ?</Typography>
                                    <TextField
                                        placeholder="Enter Age"
                                        variant="outlined"
                                        type="number"
                                        fullWidth
                                        sx={{
                                            marginBottom: '16px',
                                            '& .MuiOutlinedInput-root': {
                                                background: '#000000',
                                                '&:hover fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                                '&.Mui-focused fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                            },
                                            '& .MuiInputLabel-root': {
                                                color: '#333',
                                            },
                                        }}
                                    />
                                </div>
                            )}

                            <Typography>Will go to college at age?</Typography>

                            <TextField
                                placeholder="Enter Age"
                                variant="outlined"
                                type="number"
                                fullWidth
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />

                            <Typography>Whose college fee is ?</Typography>

                            <TextField
                                placeholder="Enter Fees"
                                variant="outlined"
                                type="number"
                                fullWidth
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />

                            {selectNoOfChild === '1' ? (
                                ''
                            ) : (
                                <div>
                                    <Typography>
                                        Younger one of age ?
                                    </Typography>
                                    <TextField
                                        placeholder="Enter Age"
                                        variant="outlined"
                                        type="number"
                                        fullWidth
                                        sx={{
                                            marginBottom: '16px',
                                            '& .MuiOutlinedInput-root': {
                                                background: '#000000',
                                                '&:hover fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                                '&.Mui-focused fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                            },
                                            '& .MuiInputLabel-root': {
                                                color: '#333',
                                            },
                                        }}
                                    />
                                </div>
                            )}

                            {selectNoOfChild === '1' ? (
                                ''
                            ) : (
                                <div>
                                    <Typography>
                                        Will go to college at age?
                                    </Typography>

                                    <TextField
                                        placeholder="Enter Age"
                                        variant="outlined"
                                        type="number"
                                        fullWidth
                                        sx={{
                                            marginBottom: '16px',
                                            '& .MuiOutlinedInput-root': {
                                                background: '#000000',
                                                '&:hover fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                                '&.Mui-focused fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                            },
                                            '& .MuiInputLabel-root': {
                                                color: '#333',
                                            },
                                        }}
                                    />
                                </div>
                            )}

                            {selectNoOfChild === '1' ? (
                                ''
                            ) : (
                                <div>
                                    <Typography>
                                        Whose college fee is ?
                                    </Typography>

                                    <TextField
                                        placeholder="Enter Fees"
                                        variant="outlined"
                                        type="number"
                                        fullWidth
                                        sx={{
                                            marginBottom: '16px',
                                            '& .MuiOutlinedInput-root': {
                                                background: '#000000',
                                                '&:hover fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                                '&.Mui-focused fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                            },
                                            '& .MuiInputLabel-root': {
                                                color: '#333',
                                            },
                                        }}
                                    />
                                </div>
                            )}

                            <Typography>
                                How much you have already saved ?
                            </Typography>
                            <TextField
                                placeholder="Enter "
                                variant="outlined"
                                type="number"
                                fullWidth
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                        </AccordionDetails>
                    </Accordion>
                )}

                {/* Retirement Planning */}
                {selectedGoalValues.includes('RE') && (
                    <Accordion
                        expanded={!state.isRetirementPlanningCollapsed}
                        sx={{
                            borderRadius: '20px',
                            marginTop: '10px',
                            '&:before': {
                                display: 'none',
                            },
                        }}
                    >
                        <AccordionSummary
                            expandIcon={
                                <ExpandMoreIcon style={{ color: '#FFFFFF' }} />
                            }
                            onClick={() =>
                                handleToggle('isRetirementPlanningCollapsed')
                            }
                            sx={{
                                padding: '10px',
                            }}
                        >
                            <img
                                src="/public/assets/images/Retirement_ICON.png"
                                alt="Retirement Plan"
                                style={{
                                    maxWidth: '100px',
                                    height: 'auto',
                                    marginRight: '16px',
                                }}
                            />

                            <Typography
                                textAlign="center"
                                variant="body1"
                                sx={{
                                    flexGrow: 1,
                                    fontSize: 'small',
                                    paddingTop: '20px',
                                }}
                            >
                                Retirement
                                {state.isRetirementPlanningCollapsed ? (
                                    <Typography
                                        textAlign="center"
                                        sx={{
                                            textDecorationLine: 'underline',
                                            fontWeight: 700,
                                            fontSize: '16px',
                                        }}
                                    >
                                        ENTER DETAILS
                                    </Typography>
                                ) : (
                                    <Typography
                                        textAlign="center"
                                        sx={{
                                            textDecorationLine: 'underline',
                                            fontWeight: 700,
                                            fontSize: '16px',
                                        }}
                                    >
                                        SKIP FOR NOW
                                    </Typography>
                                )}
                            </Typography>

                            <IconButton
                                onClick={(e) => {
                                    e.stopPropagation()
                                }}
                            >
                                <DeleteIcon style={{ color: '#FFFFFF' }} />
                            </IconButton>
                        </AccordionSummary>

                        <AccordionDetails>
                            <Typography>What is your age?</Typography>
                            <TextField
                                placeholder="Enter Age"
                                variant="outlined"
                                type="number"
                                fullWidth
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                            <Typography>Type of Invester</Typography>

                            <Select
                                sx={{ my: 1, width: '100%' }}
                                labelId="demo-select-small-label"
                                id="demo-select-small"
                                // value={age}
                                label="Age"
                                // onChange={handleChange}
                            >
                                <MenuItem value="">None</MenuItem>
                                <MenuItem value="Regular">Regular</MenuItem>
                                <MenuItem value="Inregular">Inregular</MenuItem>
                            </Select>

                            <Typography>When do you want to retire?</Typography>
                            <DatePicker format="yyyy" sx={{ width: '100%' }} />

                            <Typography>
                                What is your annual expenses?
                            </Typography>
                            <TextField
                                placeholder="Enter Expenses"
                                variant="outlined"
                                fullWidth
                                rows={4}
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                            <Typography>
                                How much you will save in PF Monthely?
                            </Typography>
                            <TextField
                                placeholder="Enter monthely saving"
                                variant="outlined"
                                type="number"
                                fullWidth
                                rows={4}
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                            <Typography>
                                How much you have save in PF?
                            </Typography>
                            <TextField
                                placeholder="Enter PF Saving"
                                variant="outlined"
                                type="number"
                                fullWidth
                                rows={4}
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                            <Typography>
                                How much you have other investments worth?
                            </Typography>
                            <TextField
                                placeholder="Enter Investments Worth"
                                variant="outlined"
                                type="number"
                                fullWidth
                                rows={4}
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                        </AccordionDetails>
                    </Accordion>
                )}

                {/* Vacation Planning */}
                {selectedGoalValues.includes('DV') && (
                    <Accordion
                        expanded={!state.isVacationPlanningCollapsed}
                        sx={{
                            borderRadius: '20px',
                            marginTop: '10px',
                            '&:before': {
                                display: 'none',
                            },
                        }}
                    >
                        <AccordionSummary
                            expandIcon={
                                <ExpandMoreIcon style={{ color: '#FFFFFF' }} />
                            }
                            onClick={() =>
                                handleToggle('isVacationPlanningCollapsed')
                            }
                            sx={{
                                padding: '10px',
                            }}
                        >
                            <img
                                src="/public/assets/images/Travel_Abroad_ICON.png"
                                alt="Dream Vacation"
                                style={{
                                    maxWidth: '100px',
                                    height: 'auto',
                                    marginRight: '16px',
                                }}
                            />

                            <Typography
                                textAlign="center"
                                variant="body1"
                                sx={{
                                    flexGrow: 1,
                                    fontSize: 'small',
                                    paddingTop: '25px',
                                }}
                            >
                                Dream Vacation
                                {state.isVacationPlanningCollapsed ? (
                                    <Typography
                                        textAlign="center"
                                        sx={{
                                            textDecorationLine: 'underline',
                                            fontWeight: 700,
                                            fontSize: '16px',
                                        }}
                                    >
                                        ENTER DETAILS
                                    </Typography>
                                ) : (
                                    <Typography
                                        textAlign="center"
                                        sx={{
                                            textDecorationLine: 'underline',
                                            fontWeight: 700,
                                            fontSize: '16px',
                                        }}
                                    >
                                        SKIP FOR NOW
                                    </Typography>
                                )}
                            </Typography>

                            <IconButton
                                onClick={(e) => {
                                    e.stopPropagation()
                                }}
                            >
                                <DeleteIcon style={{ color: '#FFFFFF' }} />
                            </IconButton>
                        </AccordionSummary>

                        <AccordionDetails>
                            <Typography>
                                How Much Money You have kept aside?
                            </Typography>
                            <TextField
                                placeholder="Enter Money"
                                variant="outlined"
                                type="number"
                                fullWidth
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />

                            <Typography>
                                Planning a vacation in year?
                            </Typography>
                            <DatePicker sx={{ width: '100%' }} format="yyyy" />
                            <Typography>What will be Vacation Cost?</Typography>
                            <TextField
                                placeholder="Enter Vacation Cost"
                                variant="outlined"
                                type="number"
                                fullWidth
                                rows={4}
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                        </AccordionDetails>
                    </Accordion>
                )}

                {/* Wealth Creations => Secure Family's Future */}
                {selectedGoalValues.includes('SF') && (
                    <Accordion
                        expanded={!state.isWealthCreationsCollapsed}
                        sx={{
                            borderRadius: '20px',
                            marginTop: '10px',
                            '&:before': {
                                display: 'none',
                            },
                        }}
                    >
                        <AccordionSummary
                            expandIcon={
                                <ExpandMoreIcon style={{ color: '#FFFFFF' }} />
                            }
                            onClick={() =>
                                handleToggle('isWealthCreationsCollapsed')
                            }
                            sx={{
                                padding: '10px',
                            }}
                        >
                            <img
                                src="/public/assets/images/Secure_Family_Futu_ICON.png"
                                alt="Secure Family's Future"
                                style={{
                                    maxWidth: '100px',
                                    height: 'auto',
                                    marginRight: '16px',
                                }}
                            />

                            <Typography
                                textAlign="center"
                                variant="body1"
                                sx={{
                                    flexGrow: 1,
                                    fontSize: 'small',
                                    paddingTop: '18px',
                                }}
                            >
                                Secure Family&apos;s Future
                                {state.isWealthCreationsCollapsed ? (
                                    <Typography
                                        textAlign="center"
                                        sx={{
                                            textDecorationLine: 'underline',
                                            fontWeight: 700,
                                            fontSize: '16px',
                                        }}
                                    >
                                        ENTER DETAILS
                                    </Typography>
                                ) : (
                                    <Typography
                                        textAlign="center"
                                        sx={{
                                            textDecorationLine: 'underline',
                                            fontWeight: 700,
                                            fontSize: '16px',
                                        }}
                                    >
                                        SKIP FOR NOW
                                    </Typography>
                                )}
                            </Typography>

                            <IconButton
                                onClick={(e) => {
                                    e.stopPropagation()
                                }}
                            >
                                <DeleteIcon style={{ color: '#FFFFFF' }} />
                            </IconButton>
                        </AccordionSummary>

                        <AccordionDetails>
                            <Typography>
                                How Much Money You have Saved?
                            </Typography>
                            <TextField
                                placeholder="Enter Saved Money"
                                variant="outlined"
                                type="number"
                                fullWidth
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />

                            <Typography>
                                What is your wish to have Money?
                            </Typography>
                            <TextField
                                placeholder="Enter wish Money"
                                variant="outlined"
                                type="number"
                                fullWidth
                                rows={4}
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />

                            <Typography>Investing For Years?</Typography>
                            <TextField
                                placeholder="Enter wish Money"
                                variant="outlined"
                                type="number"
                                fullWidth
                                rows={4}
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                        </AccordionDetails>
                    </Accordion>
                )}

                {/* Children Marriage */}
                {selectedGoalValues.includes('CM') && (
                    <Accordion
                        expanded={!state.isChildrenMarriageCollapsed}
                        sx={{
                            borderRadius: '20px',
                            marginTop: '10px',
                            '&:before': {
                                display: 'none',
                            },
                        }}
                    >
                        <AccordionSummary
                            expandIcon={
                                <ExpandMoreIcon style={{ color: '#FFFFFF' }} />
                            }
                            onClick={() =>
                                handleToggle('isChildrenMarriageCollapsed')
                            }
                            sx={{
                                padding: '10px',
                            }}
                        >
                            <img
                                src="/public/assets/images/Destination_Wedding_ICON.png"
                                alt="Children Marriage"
                                style={{
                                    maxWidth: '100px',
                                    height: 'auto',
                                    marginRight: '16px',
                                }}
                            />

                            <Typography
                                textAlign="center"
                                variant="body1"
                                sx={{
                                    flexGrow: 1,
                                    fontSize: 'small',
                                    paddingTop: '23px',
                                }}
                            >
                                Children&apos;s Marriage
                                {state.isChildrenMarriageCollapsed ? (
                                    <Typography
                                        textAlign="center"
                                        sx={{
                                            textDecorationLine: 'underline',
                                            fontWeight: 700,
                                            fontSize: '16px',
                                        }}
                                    >
                                        ENTER DETAILS
                                    </Typography>
                                ) : (
                                    <Typography
                                        textAlign="center"
                                        sx={{
                                            textDecorationLine: 'underline',
                                            fontWeight: 700,
                                            fontSize: '16px',
                                        }}
                                    >
                                        SKIP FOR NOW
                                    </Typography>
                                )}
                            </Typography>

                            <IconButton
                                onClick={(e) => {
                                    e.stopPropagation()
                                }}
                            >
                                <DeleteIcon style={{ color: '#FFFFFF' }} />
                            </IconButton>
                        </AccordionSummary>

                        <AccordionDetails>
                            <Typography>
                                How many Children do You have?
                            </Typography>

                            <Select
                                sx={{ my: 1, width: '100%' }}
                                labelId="demo-select-small-label"
                                id="demo-select-small"
                                value={selectNoOfChild}
                                label="selectNoOfChild"
                                onChange={noOfChildChange}
                            >
                                <MenuItem value="1">1</MenuItem>
                                <MenuItem value="2">2</MenuItem>
                            </Select>

                            {selectNoOfChild === '1' ? (
                                <div>
                                    <Typography>Child age ?</Typography>
                                    <TextField
                                        placeholder="Enter Age"
                                        variant="outlined"
                                        type="number"
                                        fullWidth
                                        sx={{
                                            marginBottom: '16px',
                                            '& .MuiOutlinedInput-root': {
                                                background: '#000000',
                                                '&:hover fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                                '&.Mui-focused fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                            },
                                            '& .MuiInputLabel-root': {
                                                color: '#333',
                                            },
                                        }}
                                    />
                                </div>
                            ) : (
                                <div>
                                    <Typography>Elder one of age ?</Typography>
                                    <TextField
                                        placeholder="Enter Age"
                                        variant="outlined"
                                        type="number"
                                        fullWidth
                                        sx={{
                                            marginBottom: '16px',
                                            '& .MuiOutlinedInput-root': {
                                                background: '#000000',
                                                '&:hover fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                                '&.Mui-focused fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                            },
                                            '& .MuiInputLabel-root': {
                                                color: '#333',
                                            },
                                        }}
                                    />
                                </div>
                            )}

                            <Typography>Will get married at age?</Typography>

                            <TextField
                                placeholder="Enter Age"
                                variant="outlined"
                                type="number"
                                fullWidth
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />

                            <Typography>
                                Whose marriage expense will be?
                            </Typography>

                            <TextField
                                placeholder="Enter expense"
                                variant="outlined"
                                type="number"
                                fullWidth
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />

                            {selectNoOfChild === '1' ? (
                                ''
                            ) : (
                                <div>
                                    <Typography>
                                        Younger one of age ?
                                    </Typography>
                                    <TextField
                                        placeholder="Enter Age"
                                        variant="outlined"
                                        type="number"
                                        fullWidth
                                        sx={{
                                            marginBottom: '16px',
                                            '& .MuiOutlinedInput-root': {
                                                background: '#000000',
                                                '&:hover fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                                '&.Mui-focused fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                            },
                                            '& .MuiInputLabel-root': {
                                                color: '#333',
                                            },
                                        }}
                                    />
                                </div>
                            )}

                            {selectNoOfChild === '1' ? (
                                ''
                            ) : (
                                <div>
                                    <Typography>
                                        Will get married at age?
                                    </Typography>

                                    <TextField
                                        placeholder="Enter Age"
                                        variant="outlined"
                                        type="number"
                                        fullWidth
                                        sx={{
                                            marginBottom: '16px',
                                            '& .MuiOutlinedInput-root': {
                                                background: '#000000',
                                                '&:hover fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                                '&.Mui-focused fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                            },
                                            '& .MuiInputLabel-root': {
                                                color: '#333',
                                            },
                                        }}
                                    />
                                </div>
                            )}

                            {selectNoOfChild === '1' ? (
                                ''
                            ) : (
                                <div>
                                    <Typography>
                                        Whose marriage expense will be?
                                    </Typography>

                                    <TextField
                                        placeholder="Enter expense"
                                        variant="outlined"
                                        type="number"
                                        fullWidth
                                        sx={{
                                            marginBottom: '16px',
                                            '& .MuiOutlinedInput-root': {
                                                background: '#000000',
                                                '&:hover fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                                '&.Mui-focused fieldset': {
                                                    borderColor: '#ccc',
                                                },
                                            },
                                            '& .MuiInputLabel-root': {
                                                color: '#333',
                                            },
                                        }}
                                    />
                                </div>
                            )}

                            <Typography>
                                How much you have already saved ?
                            </Typography>
                            <TextField
                                placeholder="Enter Saved Money"
                                variant="outlined"
                                type="number"
                                fullWidth
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                        </AccordionDetails>
                    </Accordion>
                )}

                {/* Self Education */}
                {selectedGoalValues.includes('SE') && (
                    <Accordion
                        expanded={!state.isSelfEducationCollapsed}
                        sx={{
                            borderRadius: '20px',
                            marginTop: '10px',
                            '&:before': {
                                display: 'none',
                            },
                        }}
                    >
                        <AccordionSummary
                            expandIcon={
                                <ExpandMoreIcon style={{ color: '#FFFFFF' }} />
                            }
                            onClick={() =>
                                handleToggle('isSelfEducationCollapsed')
                            }
                            sx={{
                                padding: '10px',
                            }}
                        >
                            <img
                                src="/public/assets/images/Childs_Education_ICON.png"
                                alt="Self Education"
                                style={{
                                    maxWidth: '100px',
                                    height: 'auto',
                                    marginRight: '16px',
                                }}
                            />

                            <Typography
                                textAlign="center"
                                variant="body1"
                                sx={{
                                    flexGrow: 1,
                                    fontSize: 'small',
                                    paddingTop: '25px',
                                }}
                            >
                                Self Education
                                {state.isSelfEducationCollapsed ? (
                                    <Typography
                                        textAlign="center"
                                        sx={{
                                            textDecorationLine: 'underline',
                                            fontWeight: 700,
                                            fontSize: '16px',
                                        }}
                                    >
                                        ENTER DETAILS
                                    </Typography>
                                ) : (
                                    <Typography
                                        textAlign="center"
                                        sx={{
                                            textDecorationLine: 'underline',
                                            fontWeight: 700,
                                            fontSize: '16px',
                                        }}
                                    >
                                        SKIP FOR NOW
                                    </Typography>
                                )}
                            </Typography>

                            <IconButton
                                onClick={(e) => {
                                    e.stopPropagation()
                                }}
                            >
                                <DeleteIcon style={{ color: '#FFFFFF' }} />
                            </IconButton>
                        </AccordionSummary>

                        <AccordionDetails>
                            <Typography>
                                How Much Money You have already Saved?
                            </Typography>
                            <TextField
                                placeholder="Enter Saved Money"
                                variant="outlined"
                                type="number"
                                fullWidth
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />

                            <Typography>Your college fee will be?</Typography>
                            <TextField
                                placeholder="Enter Fee"
                                variant="outlined"
                                type="number"
                                fullWidth
                                rows={4}
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />

                            <Typography>
                                How many year after you have to pay?
                            </Typography>
                            <TextField
                                placeholder="Enter Years"
                                variant="outlined"
                                type="number"
                                fullWidth
                                rows={4}
                                sx={{
                                    marginBottom: '16px',
                                    '& .MuiOutlinedInput-root': {
                                        background: '#000000',
                                        '&:hover fieldset': {
                                            borderColor: '#ccc',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#ccc',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: '#333',
                                    },
                                }}
                            />
                        </AccordionDetails>
                    </Accordion>
                )}
            </Container>
            <NextButton isDesktop={isDesktop} onButtonClick={handleSubmit} />
        </form>
    )
}
