import { Review } from '../types/review';

const reviews: Review[] = [
  {
    'id': '463623e8-eecc-42a2-b2fc-797a299b5239',
    'comment': 'The room was spacious and clean. The pool looked nothing like the photos',
    'date': '2023-06-29T21:00:00.465Z',
    'rating': 4,
    'user': {
      'name': 'Isaac',
      'avatarUrl': 'img/avatar-angelina.jpg',
      'isPro': true
    }
  },
  {
    'id': 'b67d0d7b-96b3-4c6b-9f55-3a4a2d7e8f1c',
    'comment': 'Great location and friendly staff. The breakfast was amazing!',
    'date': '2023-07-15T14:30:00.000Z',
    'rating': 5,
    'user': {
      'name': 'Emma',
      'avatarUrl': 'img/avatar-max.jpg',
      'isPro': false
    }
  },
  {
    'id': 'f9a8b7c6-d5e4-4f3a-8b2c-1d0e9f8a7b6c',
    'comment': 'The view was breathtaking but the room could use some updates.',
    'date': '2023-07-10T09:15:00.000Z',
    'rating': 3,
    'user': {
      'name': 'Michael',
      'avatarUrl': 'img/avatar.svg',
      'isPro': true
    }
  },
  {
    'id': 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d',
    'comment': 'Perfect for a weekend getaway. Would definitely come back!',
    'date': '2023-07-20T18:45:00.000Z',
    'rating': 5,
    'user': {
      'name': 'Sophia',
      'avatarUrl': 'img/avatar.svg',
      'isPro': false
    }
  },
  {
    'id': 'c5d6e7f8-a9b0-4b1c-8d2e-3f4a5b6c7d8e',
    'comment': 'Good value for money but the Wi-Fi was quite slow.',
    'date': '2023-07-05T12:00:00.000Z',
    'rating': 3,
    'user': {
      'name': 'David',
      'avatarUrl': 'img/avatar.svg',
      'isPro': false
    }
  }
];

export { reviews };