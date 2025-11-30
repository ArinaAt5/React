const AppRoute= {
    Main : '/',
    LoginPage : '/login',
    FavoritesPage : '/favorites',
    OfferPage : '/offer/:id'
} as const;

const Setting = {
    rentOffersCount: 312,  
} as const;

const AuthorizationStatus = {
    Auth : 'AUTH',
    NoAuth : 'NO_AUTH',
    UnKnown: 'UNKNOWN',
} as const;

export {Setting, AppRoute, AuthorizationStatus};