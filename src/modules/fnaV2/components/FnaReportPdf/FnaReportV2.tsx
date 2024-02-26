import {
    FnaReportPage1,
    FnaReportPage3,
    FnaReportPage4,
    FnaReportPage7,
} from '.'
import { FnaReportPage2 } from './FnaReportPage2'
import { FnaReportPage5 } from './FnaReportPage5'
import { FnaReportPage6 } from './FnaReportPage6'

export const FnaReportV2 = () => (
    <div
        style={{
            display: 'flex',
            flexDirection: 'column',
        }}
    >
        <FnaReportPage1 />
        <FnaReportPage2 />
        <FnaReportPage3 />
        <FnaReportPage4 />
        <FnaReportPage5 />
        <FnaReportPage6 />
        <FnaReportPage7 />
    </div>
)
