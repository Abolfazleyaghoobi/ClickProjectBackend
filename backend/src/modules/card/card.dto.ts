export interface CARD_CREATE_DTO {
    name: string;
    card_number: string;
}

export interface CARD_UPDATE_DTO {
    name?: string;
    card_number?: string;
}
