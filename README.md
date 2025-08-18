### Laravel + React (TypeScript) User Roles App


This application allows you to register users with multiple roles and display them grouped by role.

#### Built with:

 - Laravel 8 (API backend)
 - React 17 + TypeScript
 - Laravel Sail

#### Requirements
 - Docker
 - Node.js & NPM
 - Composer

#### Setup Instructions
 1. Clone the repository
```
git clone https://github.com/your-username/your-repo.git
cd your-repo
```
 2. Setup Laravel Sail
```
composer install
cp .env.example .env
php artisan key:generate
```
 3. Start Laravel Sail
```
./vendor/bin/sail up -d
```
 4. Run Migrations
```
./vendor/bin/sail artisan migrate
```
5. Install NPM Dependencies
```
./vendor/bin/sail npm install
```
6. Compile React App
```
./vendor/bin/sail npm run dev
```
7. Access the App
```
Visit: http://localhost
```
