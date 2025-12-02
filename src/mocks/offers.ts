import { FullOffer } from '../types/offer';

const offers: FullOffer[] = [
  {
    'id': 'bbb86a0e-3f92-446d-9a68-cb64b5d38e2b',
    'title': 'Wood and stone place',
    'description': 'A new spacious villa, one floor. All commodities, jacuzzi and beautiful scenery. Ideal for families or friends.',
    'type': 'apartment',
    'price': 370,
    'images': [
      'img/apartment-01.jpg',
      'img/apartment-02.jpg',
      'img/apartment-03.jpg',
      'img/room.jpg',
      'img/studio-01.jpg',
      'img/apartment-01.jpg'
    ],
    'city': {
      'name': 'Amsterdam',
      'location': {
        'latitude': 52.37454,
        'longitude': 4.897976,
        'zoom': 13
      },
    },
    'location': {
      'latitude': 52.3909553943508,
      'longitude': 4.85309666406198,
      'zoom': 16
    },
    'goods': [
      'Heating',
      'Wi-Fi',
      'Fridge',
      'Laptop friendly workspace',
      'Baby seat',
      'Air conditioning',
      'Washer',
      'Towels',
      'Dishwasher',
      'Kitchen',
      'Washing machine',
      'Breakfast',
      'Coffee machine'
    ],
    'host': {
      'isPro': true,
      'name': 'Angelina',
      'avatarUrl': 'img/avatar-angelina.jpg'
    },
    'isPremium': false,
    'isFavorite': true,
    'rating': 4.9,
    'bedrooms': 2,
    'maxAdults': 3
  },
  {
    'id': 'ccc86a0e-3f92-446d-9a68-cb64b5d38e2c',
    'title': 'Beautiful & luxurious studio',
    'description': 'Discover daily local life in city center, friendly neighborhood, clandestine casino, karaoke, old-style artisans, art gallery and artist studio downstairs.',
    'type': 'room',
    'price': 120,
    'images': [
      'img/room.jpg',
      'img/apartment-01.jpg',
      'img/apartment-02.jpg',
      'img/apartment-03.jpg',
      'img/studio-01.jpg',
      'img/room.jpg'
    ],
    'city': {
      'name': 'Amsterdam',
      'location': {
        'latitude': 52.37454,
        'longitude': 4.897976,
        'zoom': 13
      },
    },
    'location': {
      'latitude': 52.3609553943508,
      'longitude': 4.85309666406198,
      'zoom': 16
    },
    'goods': [
      'Wi-Fi',
      'Heating',
      'Kitchen',
      'Fridge',
      'Washing machine',
      'Coffee machine',
      'Dishwasher',
      'Towels',
      'Baby seat',
      'Cabel TV',
      'Laptop friendly workspace'
    ],
    'host': {
      'isPro': true,
      'name': 'Max',
      'avatarUrl': 'img/avatar-max.jpg'
    },
    'isPremium': true,
    'isFavorite': false,
    'rating': 4.8,
    'bedrooms': 1,
    'maxAdults': 2
  },
  {
    'id': 'ddd86a0e-3f92-446d-9a68-cb64b5d38e2d',
    'title': 'Nice, cozy, warm big bed apartment',
    'description': 'Relax, rejuvenate and unplug in this ultimate rustic getaway experience in the country. In our beautiful screened Pondhouse, you can gaze at the stars and listen to the sounds of nature from your cozy warm bed.',
    'type': 'house',
    'price': 250,
    'images': [
      'img/apartment-02.jpg',
      'img/apartment-03.jpg',
      'img/room.jpg',
      'img/apartment-01.jpg',
      'img/studio-01.jpg',
      'img/apartment-02.jpg'
    ],
    'city': {
      'name': 'Amsterdam',
      'location': {
        'latitude': 52.37454,
        'longitude': 4.897976,
        'zoom': 13
      },
    },
    'location': {
      'latitude': 52.3909553943508,
      'longitude': 4.929309666406198,
      'zoom': 16
    },
    'goods': [
      'Heating',
      'Wi-Fi',
      'Kitchen',
      'Fridge',
      'Washing machine',
      'Coffee machine',
      'Dishwasher',
      'Towels',
      'Baby seat',
      'Cabel TV',
      'Laptop friendly workspace',
      'Parking',
      'Air conditioning'
    ],
    'host': {
      'isPro': false,
      'name': 'Oliver',
      'avatarUrl': 'img/avatar.svg'
    },
    'isPremium': false,
    'isFavorite': true,
    'rating': 4.5,
    'bedrooms': 3,
    'maxAdults': 4
  },
  {
    'id': 'eee86a0e-3f92-446d-9a68-cb64b5d38e2e',
    'title': 'Canal View Prinsengracht',
    'description': 'A new spacious villa, one floor. All commodities, jacuzzi and beautiful scenery. Ideal for families or friends.',
    'type': 'hotel',
    'price': 180,
    'images': [
      'img/apartment-03.jpg',
      'img/room.jpg',
      'img/apartment-01.jpg',
      'img/apartment-02.jpg',
      'img/studio-01.jpg',
      'img/apartment-03.jpg'
    ],
    'city': {
      'name': 'Amsterdam',
      'location': {
        'latitude': 52.37454,
        'longitude': 4.897976,
        'zoom': 13
      },
    },
    'location': {
      'latitude': 52.3809553943508,
      'longitude': 4.939309666406198,
      'zoom': 16
    },
    'goods': [
      'Heating',
      'Wi-Fi',
      'Kitchen',
      'Fridge',
      'Washing machine',
      'Coffee machine',
      'Dishwasher',
      'Towels',
      'Baby seat',
      'Cabel TV',
      'Breakfast',
      'Air conditioning'
    ],
    'host': {
      'isPro': true,
      'name': 'Angelina',
      'avatarUrl': 'img/avatar-angelina.jpg'
    },
    'isPremium': true,
    'isFavorite': false,
    'rating': 4.7,
    'bedrooms': 2,
    'maxAdults': 3
  }
];

export { offers };