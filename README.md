User Registration Platform

	Backend service for the User Registration Platform, built with NestJS, TypeScript, and PostgreSQL.
	It provides RESTful APIs for user registration, validation, and reference data.

Used Stack
	1. Node.js
	2. NestJS
	3. TypeScript
	4. PostgreSQL
	5. TypeORM
	6. Docker & Docker Compose


API Design Principles
	RESTful conventions
	Proper HTTP methods & status codes
	JSON request/response format
	Consistent error response structure
	Input validation with meaningful error messages (mirrors frontend rules)
	Strong TypeScript typing

API Endpoints
	1.Registration
		Method	Endpoint	Description
		POST	/api/registrations	
		GET	/api/registrations/:id	
	2.Validation
		Method	Endpoint	Description
		POST	/api/validate/email	
	3.Reference Data
		Method	Endpoint	Description
		GET	/api/reference/job-titles	
		GET	/api/reference/industries	
		GET	/api/reference/skills	
		GET	/api/reference/career-goals	
		GET	/api/reference/timezones	
Database
	PostgreSQL
	Normalized schema based on registration structure
	Managed via TypeORM migrations
	Seed scripts for reference data: Job titles, Industries, Skills, Career goals, Timezones

Docker Setup (PostgreSQL)
	A docker-compose.yml is included for local development.
	docker-compose up --build //for first setup
	PostgreSQL will be available on port 5432.

Environment Configuration

The project requires two environment files to correctly differentiate application modes. For production, an additional .env.production file will be added.
  
  1. .env.development
  2. .env

Those files attached to Backend Documentation.

Make sure both files exist before running the app.

Project Setup
	1. Clone the repository
	
	git clone git@github.com:luizaavet/user-registration-platform-backend.git
	cd user-registration-platform-backend

	2. Install dependencies
	
	npm i

	3. Start PostgreSQL (Docker)
	
	docker-compose up --build

	4. Run database migrations
	
	npm run migration:run

	5. Start the application  //in case docker is running you can skip this step
	
	npm run start:dev


The API will be available at:

	http://localhost:3000/api

And will accept queries from:

	http://localhost:4200

Notes

	Run migrations after every fresh clone
	Reference data is required before using registration endpoints
	
	
	
	
	