# Frontend Selection Task

I decided to build the application around a Formula 1 theme simply because I'm a big fan of the sport.

The app is built using the latest Angular and Angular Material. I focused on keeping the architecture clean and the code easy to read.

## Features Implemented

- **CRUD Operations (Comments):** The required CRUD functionality is implemented as a commenting system. Users can browse iconic F1 seasons and leave comments under the season descriptions.
- **Authentication (Bonus):** I implemented a fake login and registration flow. The application uses protected routes to prevent unauthenticated access.
- **Permissions:** Only the owner of a comment can edit and delete it.
- **Storage:** All data, including users, auth state, and comments, is persisted using `localStorage` as required.
- **Clear Storage:** I understand that you are reviewing a bunch of other test tasks, so I decided to create a tag for the `localStorage` data stored by this application and add a "Reset all data" button to the profile menu. This way, you can reset it without losing all your other `localStorage` records.
- **Responsive layout:** I also implemented a fully responsive layout, so the application looks good on all screen sizes.

## Delivery

As requested, the repository includes the full source code and a working build in the `dist/` folder.
