export interface ISaveReviewLogData {
    rating: string
    reviewtext: string | undefined
    idvalue: string
    reviewfor: string
    userid: string
    proposaluniqueid: string
}
export interface IAgentData {
    productLOB: string
    productName: string
    userId: string
    userName: string
}

export interface ReviewLog {
    reviewid: number
    idvalue: string
    rating: string
    reviewtext: string
    reviewfor: string
    createdon: string
    isdeleted: boolean
    userid: string
    ratingtitle: string
}
export interface IGetReviewLogData {
    ratingCategory: string
    ratingPer: string
    ratingTotalPer: string
    ratingGraph: string
    totalRatingThisMonth: string
    lstReviewLogs: ReviewLog[]
}
