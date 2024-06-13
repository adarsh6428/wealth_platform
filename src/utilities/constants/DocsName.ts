export interface DocumentNames {
    PAN: string
    ACS: string
    Voter: string
    APP: string
    IGRP: string
    IC: string
    MT: string
    other: string
    [key: string]: string
}

export const documentName: DocumentNames = {
    PAN: 'PAN Card',
    ACS: 'Aadhaar Card',
    Voter: 'Voter ID Card',
    APP: 'Profile Photo',
    IGRP: 'IRDAI Agent Pre-Licensing Certificate',
    IC: 'IC-38 Certification',
    MT: 'Motor Insurance Agent Exam (MIAE)',
    other: 'Other Certificate',
}
