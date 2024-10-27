export interface SimpleTicketTier {
    id: string,
    ticketLimit: number,
    expires: Date,
    currencyId: number,
    remaining: number,
    price: number,
    label: string,
    description: string,
}